import { describe, it, expect, vi, beforeEach } from 'vitest';
import { sendChatMessage, RateLimitError, ApiError } from '../../src/utils/api';

describe('api utility', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('sendChatMessage measures latency and returns reply with metadata', async () => {
    const mockResponseBody = {
      reply: 'Order **TG-12345** is in transit.',
      metadata: {
        intent: 'Order Status',
        sentiment: 'neutral',
        escalationRisk: 'low',
        resolved: true,
        shouldEscalate: false,
        handoffSummary: null,
      },
    };

    vi.spyOn(global, 'fetch').mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: async () => mockResponseBody,
    } as Response);

    const result = await sendChatMessage('Where is my order TG-12345?', []);

    expect(result.reply).toBe('Order **TG-12345** is in transit.');
    expect(result.metadata.intent).toBe('Order Status');
    expect(typeof result.latencyMs).toBe('number');
  });

  it('throws RateLimitError on HTTP 429 status', async () => {
    vi.spyOn(global, 'fetch').mockResolvedValueOnce({
      ok: false,
      status: 429,
      json: async () => ({ error: 'Rate limit' }),
    } as Response);

    await expect(sendChatMessage('Hello', [])).rejects.toThrow(RateLimitError);
  });

  it('throws ApiError on HTTP 500 status', async () => {
    vi.spyOn(global, 'fetch').mockResolvedValueOnce({
      ok: false,
      status: 500,
      json: async () => ({ error: 'Server Error' }),
    } as Response);

    await expect(sendChatMessage('Hello', [])).rejects.toThrow(ApiError);
  });
});
