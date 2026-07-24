interface Env {
  RATE_LIMIT_KV?: {
    get: (key: string, type?: string) => Promise<any>;
    put: (key: string, value: string, options?: { expirationTtl?: number }) => Promise<void>;
  };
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

  // Only rate limit /api/chat POST requests
  const url = new URL(request.url);
  if (url.pathname === '/api/chat' && request.method === 'POST' && env.RATE_LIMIT_KV) {
    const ip =
      request.headers.get('CF-Connecting-IP') ||
      request.headers.get('X-Forwarded-For')?.split(',')[0] ||
      '127.0.0.1';

    const kvKey = `ratelimit:${ip}`;
    const rawData = await env.RATE_LIMIT_KV.get(kvKey);
    let record = rawData ? JSON.parse(rawData) : { count: 0 };

    if (record.count >= 30) {
      return new Response(
        JSON.stringify({
          error: 'Rate Limit Exceeded',
          message:
            'This demo has reached its usage limit. Visit availlogic.com to see how we can build this for your business.',
          resetInSeconds: 3600,
        }),
        {
          status: 429,
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
          },
        }
      );
    }

    record.count += 1;
    await env.RATE_LIMIT_KV.put(kvKey, JSON.stringify(record), { expirationTtl: 3600 });
  }

  const response = await next();
  response.headers.set('Access-Control-Allow-Origin', '*');
  return response;
};
