import { useState, useCallback } from 'react';
import { ChatMessage, ChatState } from '../types/chat';
import { HandoffSummary, TelemetryMetrics, ChatMetadata } from '../types/telemetry';
import { sendChatMessage, RateLimitError } from '../utils/api';

const INITIAL_WELCOME_MESSAGE: ChatMessage = {
  id: 'msg-welcome',
  role: 'assistant',
  content:
    "Hi! I'm TechGear's AI assistant. I can help you with order tracking, returns, product questions, and more. What can I help you with today?",
  timestamp: new Date(),
};

const INITIAL_TELEMETRY: TelemetryMetrics = {
  currentIntent: 'General',
  sentiment: 'neutral',
  turnCount: 0,
  status: 'AI Handling',
  avgLatencyMs: 0,
  questionsResolved: 0,
  escalationRisk: 'low',
  handoffSummary: null,
};

export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_WELCOME_MESSAGE]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isRateLimited, setIsRateLimited] = useState(false);
  const [isEscalated, setIsEscalated] = useState(false);
  const [handoffSummary, setHandoffSummary] = useState<HandoffSummary | null>(null);
  const [telemetry, setTelemetry] = useState<TelemetryMetrics>(INITIAL_TELEMETRY);
  const [latencyHistory, setLatencyHistory] = useState<number[]>([]);

  const sendMessage = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || isLoading || isRateLimited) return;

      setError(null);
      setIsLoading(true);

      const userMsgId = `user-${Date.now()}`;
      const userMessage: ChatMessage = {
        id: userMsgId,
        role: 'user',
        content: trimmed,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, userMessage]);

      try {
        const currentHistory = [...messages, userMessage];
        const response = await sendChatMessage(trimmed, currentHistory);

        const botMsgId = `bot-${Date.now()}`;
        const botMessage: ChatMessage = {
          id: botMsgId,
          role: 'assistant',
          content: response.reply,
          timestamp: new Date(),
          metadata: response.metadata,
          handoffSummary: response.metadata.handoffSummary,
        };

        const newLatencies = [...latencyHistory, response.latencyMs];
        setLatencyHistory(newLatencies);
        const avgLat = Math.round(
          newLatencies.reduce((sum, val) => sum + val, 0) / newLatencies.length
        );

        setTelemetry((prev) => ({
          currentIntent: response.metadata.intent,
          sentiment: response.metadata.sentiment,
          turnCount: prev.turnCount + 1,
          status: response.metadata.shouldEscalate ? 'Escalated to Agent' : prev.status,
          avgLatencyMs: avgLat,
          questionsResolved: response.metadata.resolved
            ? prev.questionsResolved + 1
            : prev.questionsResolved,
          escalationRisk: response.metadata.escalationRisk,
          handoffSummary: response.metadata.shouldEscalate
            ? response.metadata.handoffSummary
            : prev.handoffSummary,
        }));

        const newMessagesList = [botMessage];

        if (response.metadata.shouldEscalate) {
          setIsEscalated(true);
          if (response.metadata.handoffSummary) {
            setHandoffSummary(response.metadata.handoffSummary);
          }
          const transferNotice: ChatMessage = {
            id: `notice-${Date.now()}`,
            role: 'assistant',
            content:
              "You've been connected to the next available agent. In a live system, a human agent would take over here with full context of our conversation.",
            timestamp: new Date(),
            isSystemNotice: true,
          };
          newMessagesList.push(transferNotice);
        }

        setMessages((prev) => [...prev, ...newMessagesList]);
      } catch (err) {
        if (err instanceof RateLimitError) {
          setIsRateLimited(true);
          setError(err.message);
        } else {
          setError("I'm having a temporary issue. Please try sending your message again.");
        }
      } finally {
        setIsLoading(false);
      }
    },
    [messages, isLoading, isRateLimited, latencyHistory]
  );

  return {
    messages,
    isLoading,
    error,
    isRateLimited,
    isEscalated,
    handoffSummary,
    telemetry,
    sendMessage,
  };
}
