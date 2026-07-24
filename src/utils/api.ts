import { ChatMessage } from '../types/chat';
import { ChatMetadata } from '../types/telemetry';

export class RateLimitError extends Error {
  constructor(message = 'Rate limit exceeded') {
    super(message);
    this.name = 'RateLimitError';
  }
}

export class ApiError extends Error {
  constructor(message = 'API error occurred') {
    super(message);
    this.name = 'ApiError';
  }
}

export interface ChatApiResponse {
  reply: string;
  metadata: ChatMetadata;
  latencyMs: number;
}

export async function sendChatMessage(
  message: string,
  history: ChatMessage[]
): Promise<ChatApiResponse> {
  const startTime = performance.now();

  const formattedHistory = history
    .filter((msg) => !msg.isSystemNotice)
    .map((msg) => ({
      role: msg.role,
      content: msg.content,
    }));

  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        message,
        conversationHistory: formattedHistory,
      }),
    });

    const endTime = performance.now();
    const latencyMs = Math.round(endTime - startTime);

    if (response.status === 429) {
      throw new RateLimitError(
        'This demo has reached its usage limit. Visit availlogic.com to see how we can build this for your business.'
      );
    }

    if (!response.ok) {
      throw new ApiError("I'm having a temporary issue. Please try sending your message again.");
    }

    const data = await response.json();
    return {
      reply: data.reply,
      metadata: data.metadata,
      latencyMs,
    };
  } catch (error) {
    if (error instanceof RateLimitError || error instanceof ApiError) {
      throw error;
    }
    throw new ApiError("I'm having a temporary issue. Please try sending your message again.");
  }
}
