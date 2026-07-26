import { describe, it, expect, vi, beforeEach } from 'vitest';
import { onRequest } from '../../functions/api/_middleware';

describe('_middleware rate limiting', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('allows request and records timestamp in KV under rate limit', async () => {
    const mockKv = {
      get: vi.fn().mockResolvedValue(null),
      put: vi.fn().mockResolvedValue(undefined),
    };

    const next = vi.fn().mockResolvedValue(new Response(JSON.stringify({ ok: true }), { status: 200 }));
    const request = new Request('https://support.availlogic.com/api/chat', {
      method: 'POST',
      headers: { 'CF-Connecting-IP': '203.0.113.5' },
    });

    const context: any = {
      request,
      env: { RATE_LIMIT_KV: mockKv, RATE_LIMIT_MAX: '10' },
      next,
    };

    const response = await onRequest(context);

    expect(response.status).toBe(200);
    expect(mockKv.get).toHaveBeenCalledWith('rate:203.0.113.5');
    expect(mockKv.put).toHaveBeenCalledTimes(1);
    expect(mockKv.put).toHaveBeenCalledWith(
      'rate:203.0.113.5',
      expect.any(String),
      { expirationTtl: 3600 }
    );

    const savedTimestamps = JSON.parse(mockKv.put.mock.calls[0][1]);
    expect(Array.isArray(savedTimestamps)).toBe(true);
    expect(savedTimestamps.length).toBe(1);
    expect(next).toHaveBeenCalledTimes(1);
  });

  it('filters out timestamps older than 1 hour (sliding window)', async () => {
    const now = Date.now();
    const twoHoursAgo = now - 2 * 60 * 60 * 1000;
    const halfHourAgo = now - 30 * 60 * 1000;
    const mockRawData = JSON.stringify([twoHoursAgo, halfHourAgo]);

    const mockKv = {
      get: vi.fn().mockResolvedValue(mockRawData),
      put: vi.fn().mockResolvedValue(undefined),
    };

    const next = vi.fn().mockResolvedValue(new Response(JSON.stringify({ ok: true }), { status: 200 }));
    const request = new Request('https://support.availlogic.com/api/chat', {
      method: 'POST',
      headers: { 'CF-Connecting-IP': '203.0.113.5' },
    });

    const context: any = {
      request,
      env: { RATE_LIMIT_KV: mockKv, RATE_LIMIT_MAX: '10' },
      next,
    };

    await onRequest(context);

    const savedTimestamps = JSON.parse(mockKv.put.mock.calls[0][1]);
    expect(savedTimestamps.length).toBe(2); // halfHourAgo + current timestamp (twoHoursAgo purged)
    expect(savedTimestamps).not.toContain(twoHoursAgo);
  });

  it('returns HTTP 429 with Retry-After header when rate limit threshold is reached', async () => {
    const now = Date.now();
    const tenMinutesAgo = now - 10 * 60 * 1000;
    // Fill array with 10 timestamps within the past hour
    const activeTimestamps = Array(10).fill(tenMinutesAgo);

    const mockKv = {
      get: vi.fn().mockResolvedValue(JSON.stringify(activeTimestamps)),
      put: vi.fn().mockResolvedValue(undefined),
    };

    const next = vi.fn();
    const request = new Request('https://support.availlogic.com/api/chat', {
      method: 'POST',
      headers: { 'CF-Connecting-IP': '203.0.113.5' },
    });

    const context: any = {
      request,
      env: { RATE_LIMIT_KV: mockKv, RATE_LIMIT_MAX: '10' },
      next,
    };

    const response = await onRequest(context);

    expect(response.status).toBe(429);
    expect(response.headers.get('Retry-After')).toBeDefined();
    expect(Number(response.headers.get('Retry-After'))).toBeGreaterThan(0);
    expect(mockKv.put).not.toHaveBeenCalled(); // Must NOT write back to KV on 429
    expect(next).not.toHaveBeenCalled();

    const body: any = await response.json();
    expect(body.error).toBe('Too Many Requests');
    expect(body.retryAfter).toBeDefined();
  });

  it('fails open when KV read throws an error', async () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const mockKv = {
      get: vi.fn().mockRejectedValue(new Error('KV Connection Failure')),
      put: vi.fn(),
    };

    const next = vi.fn().mockResolvedValue(new Response(JSON.stringify({ ok: true }), { status: 200 }));
    const request = new Request('https://support.availlogic.com/api/chat', {
      method: 'POST',
      headers: { 'CF-Connecting-IP': '203.0.113.5' },
    });

    const context: any = {
      request,
      env: { RATE_LIMIT_KV: mockKv },
      next,
    };

    const response = await onRequest(context);

    expect(response.status).toBe(200);
    expect(next).toHaveBeenCalledTimes(1);
    expect(consoleSpy).toHaveBeenCalled();
  });

  it('fails open when KV write throws an error', async () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const mockKv = {
      get: vi.fn().mockResolvedValue(null),
      put: vi.fn().mockRejectedValue(new Error('KV Write Failure')),
    };

    const next = vi.fn().mockResolvedValue(new Response(JSON.stringify({ ok: true }), { status: 200 }));
    const request = new Request('https://support.availlogic.com/api/chat', {
      method: 'POST',
      headers: { 'CF-Connecting-IP': '203.0.113.5' },
    });

    const context: any = {
      request,
      env: { RATE_LIMIT_KV: mockKv },
      next,
    };

    const response = await onRequest(context);

    expect(response.status).toBe(200);
    expect(next).toHaveBeenCalledTimes(1);
    expect(consoleSpy).toHaveBeenCalled();
  });
});
