import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useChat } from '../../src/hooks/useChat';
import * as apiModule from '../../src/utils/api';

describe('useChat hook', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('initializes with default welcome AI disclosure greeting message', () => {
    const { result } = renderHook(() => useChat());
    expect(result.current.messages).toHaveLength(1);
    expect(result.current.messages[0].role).toBe('assistant');
    expect(result.current.messages[0].content).toContain("Hi! I'm TechGear's AI assistant");
    expect(result.current.isEscalated).toBe(false);
  });

  it('appends user message and updates state on successful message response', async () => {
    const mockResponse: apiModule.ChatApiResponse = {
      reply: 'Your order **TG-12345** is in transit.',
      metadata: {
        intent: 'Order Status',
        sentiment: 'neutral',
        escalationRisk: 'low',
        resolved: true,
        shouldEscalate: false,
        handoffSummary: null,
      },
      latencyMs: 1200,
    };

    vi.spyOn(apiModule, 'sendChatMessage').mockResolvedValueOnce(mockResponse);

    const { result } = renderHook(() => useChat());

    await act(async () => {
      await result.current.sendMessage('Where is my order TG-12345?');
    });

    expect(result.current.messages).toHaveLength(3); // Initial greeting + User msg + Bot msg
    expect(result.current.messages[1].role).toBe('user');
    expect(result.current.messages[1].content).toBe('Where is my order TG-12345?');
    expect(result.current.messages[2].role).toBe('assistant');
    expect(result.current.messages[2].content).toBe('Your order **TG-12345** is in transit.');
  });

  it('handles escalation trigger correctly by appending handoff summary and transfer message', async () => {
    const mockHandoff = {
      summary: 'Customer issue summary',
      keyIssue: 'Delivery delay',
      suggestedAction: 'Priority trace',
      customerSentiment: 'Frustrated',
    };

    const mockResponse: apiModule.ChatApiResponse = {
      reply: 'Connecting you to an agent...',
      metadata: {
        intent: 'Escalation',
        sentiment: 'frustrated',
        escalationRisk: 'high',
        resolved: false,
        shouldEscalate: true,
        handoffSummary: mockHandoff,
      },
      latencyMs: 1500,
    };

    vi.spyOn(apiModule, 'sendChatMessage').mockResolvedValueOnce(mockResponse);

    const { result } = renderHook(() => useChat());

    await act(async () => {
      await result.current.sendMessage('I want a human agent!');
    });

    expect(result.current.isEscalated).toBe(true);
    expect(result.current.handoffSummary).toEqual(mockHandoff);
    // Messages: Initial + User + Bot + System confirmation
    expect(result.current.messages.length).toBeGreaterThanOrEqual(4);
    const lastMsg = result.current.messages[result.current.messages.length - 1];
    expect(lastMsg.content).toContain('connected to the next available agent');
  });

  it('sets isRateLimited on RateLimitError', async () => {
    vi.spyOn(apiModule, 'sendChatMessage').mockRejectedValueOnce(
      new apiModule.RateLimitError('Demo limit reached')
    );

    const { result } = renderHook(() => useChat());

    await act(async () => {
      await result.current.sendMessage('Test rate limit');
    });

    expect(result.current.isRateLimited).toBe(true);
  });
});
