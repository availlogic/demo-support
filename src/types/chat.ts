import { ChatMetadata, HandoffSummary } from './telemetry';

export type MessageRole = 'user' | 'assistant';

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: Date;
  metadata?: ChatMetadata;
  handoffSummary?: HandoffSummary | null;
  isSystemNotice?: boolean;
}

export interface ChatState {
  messages: ChatMessage[];
  isLoading: boolean;
  error: string | null;
  isRateLimited: boolean;
  isEscalated: boolean;
  handoffSummary: HandoffSummary | null;
}
