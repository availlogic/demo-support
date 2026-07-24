import { describe, it, expect, vi } from 'vitest';
import { onRequestPost } from '../../functions/api/chat';

describe('Cloudflare Pages Functions /api/chat Integration Test', () => {
  it('returns valid JSON response with reply and metadata for order status request', async () => {
    const requestPayload = {
      message: 'Where is my order TG-12345?',
      conversationHistory: [],
    };

    const mockRequest = new Request('https://support.availlogic.com/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(requestPayload),
    });

    const mockContext: any = {
      request: mockRequest,
      env: {}, // LLM_API_KEY omitted to trigger mock generator
    };

    const response = await onRequestPost(mockContext);
    expect(response.status).toBe(200);

    const body: any = await response.json();
    expect(body).toHaveProperty('reply');
    expect(body).toHaveProperty('metadata');
    expect(body.metadata.intent).toBe('Order Status');
    expect(body.reply).toContain('TG-12345');
    expect(body.reply).toContain('RM123456789GB');
  });

  it('returns escalation response with handoffSummary when human agent requested', async () => {
    const requestPayload = {
      message: 'I want to speak to a human agent please',
      conversationHistory: [],
    };

    const mockRequest = new Request('https://support.availlogic.com/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(requestPayload),
    });

    const mockContext: any = {
      request: mockRequest,
      env: {},
    };

    const response = await onRequestPost(mockContext);
    expect(response.status).toBe(200);

    const body: any = await response.json();
    expect(body.metadata.shouldEscalate).toBe(true);
    expect(body.metadata.handoffSummary).not.toBeNull();
    expect(body.metadata.handoffSummary).toHaveProperty('summary');
    expect(body.metadata.handoffSummary).toHaveProperty('keyIssue');
    expect(body.metadata.handoffSummary).toHaveProperty('suggestedAction');
  });

  it('returns HTTP 400 when message field is empty', async () => {
    const mockRequest = new Request('https://support.availlogic.com/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: '' }),
    });

    const mockContext: any = {
      request: mockRequest,
      env: {},
    };

    const response = await onRequestPost(mockContext);
    expect(response.status).toBe(400);
  });

  it('uses custom LLM_BASE_URL and LLM_MODEL_NAME when provided in env', async () => {
    const fetchSpy = vi.spyOn(global, 'fetch').mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: async () => ({
        content: [
          {
            text: JSON.stringify({
              reply: 'Custom LLM response',
              metadata: {
                intent: 'General',
                sentiment: 'neutral',
                escalationRisk: 'low',
                resolved: true,
                shouldEscalate: false,
                handoffSummary: null,
              },
            }),
          },
        ],
      }),
    } as Response);

    const mockRequest = new Request('https://support.availlogic.com/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: 'Hello' }),
    });

    const mockContext: any = {
      request: mockRequest,
      env: {
        LLM_API_KEY: 'test-key',
        LLM_BASE_URL: 'https://api.minimaxi.com/anthropic/v1/messages',
        LLM_MODEL_NAME: 'MiniMax-M3',
      },
    };

    const response = await onRequestPost(mockContext);
    expect(response.status).toBe(200);

    expect(fetchSpy).toHaveBeenCalledWith(
      'https://api.minimaxi.com/anthropic/v1/messages',
      expect.objectContaining({
        method: 'POST',
        headers: expect.objectContaining({
          'x-api-key': 'test-key',
        }),
        body: expect.stringContaining('"model":"MiniMax-M3"'),
      })
    );
  });
});

