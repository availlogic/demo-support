interface Env {
  RATE_LIMIT_KV?: {
    get: (key: string, type?: string) => Promise<any>;
    put: (key: string, value: string, options?: { expirationTtl?: number }) => Promise<void>;
  };
  RATE_LIMIT_MAX?: string;
}

type PagesFunction<Env = any> = (context: { request: Request; env: Env; next: () => Promise<Response> }) => Promise<Response>;

export const onRequest: PagesFunction<Env> = async (context) => {
  const { request, env, next } = context;

  // Handle CORS preflight
  if (request.method === 'OPTIONS') {
    return new Response(null, {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Accept',
      },
    });
  }

  // Rate limiting applies to /api/chat POST requests
  const url = new URL(request.url);
  if (url.pathname === '/api/chat' && request.method === 'POST' && env.RATE_LIMIT_KV) {
    try {
      // Extract client IP using Cloudflare header (CF-Connecting-IP)
      const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
      const key = `rate:${ip}`;
      const now = Date.now();
      const WINDOW_MS = 60 * 60 * 1000; // 1-hour sliding window
      const LIMIT = parseInt(env.RATE_LIMIT_MAX || '10', 10);

      const raw = await env.RATE_LIMIT_KV.get(key);
      let timestamps: number[] = raw ? JSON.parse(raw) : [];

      // CORE CLEANUP MECHANISM: Filter out timestamps older than 1 hour (WINDOW_MS).
      // Executed on every request to keep the timestamp log trimmed.
      timestamps = timestamps.filter((ts) => now - ts < WINDOW_MS);

      if (timestamps.length >= LIMIT) {
        // Calculate remaining seconds until the oldest timestamp falls outside the 1-hour window
        const retryAfter = Math.ceil((WINDOW_MS - (now - timestamps[0])) / 1000);
        
        // DO NOT write back to KV on 429 response so array length does not grow
        return new Response(
          JSON.stringify({
            error: 'Too Many Requests',
            message:
              'This demo has reached its usage limit. Visit availlogic.com to see how we can build this for your business.',
            retryAfter,
          }),
          {
            status: 429,
            headers: {
              'Content-Type': 'application/json',
              'Access-Control-Allow-Origin': '*',
              'Retry-After': String(retryAfter),
            },
          }
        );
      }

      timestamps.push(now);

      // KV expirationTtl (3600s) is strictly used as an automatic cleanup mechanism for inactive keys.
      // It does NOT clean up individual entries inside the timestamp array (which is handled by the filter above).
      // KNOWN TRADEOFFS:
      // 1. Eventual Consistency: KV writes may take up to several seconds to propagate across all Cloudflare edge nodes.
      // 2. Non-atomic Read-Modify-Write: High-concurrency requests within milliseconds might read stale arrays.
      await env.RATE_LIMIT_KV.put(key, JSON.stringify(timestamps), { expirationTtl: 3600 });
    } catch (err) {
      // FAIL-OPEN STRATEGY: If Cloudflare KV operations fail, log error and allow request to proceed
      console.error('Rate limiting KV error (failing open):', err);
    }
  }

  const response = await next();
  response.headers.set('Access-Control-Allow-Origin', '*');
  return response;
};

