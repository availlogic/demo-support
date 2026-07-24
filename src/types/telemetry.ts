export type CustomerSentiment = 'neutral' | 'positive' | 'frustrated' | 'angry';
export type EscalationRisk = 'low' | 'medium' | 'high';
export type UserIntent = 'Order Status' | 'Return Request' | 'Product Inquiry' | 'Escalation' | 'General';

export interface HandoffSummary {
  summary: string;
  keyIssue: string;
  suggestedAction: string;
  customerSentiment: string;
}

export interface ChatMetadata {
  intent: UserIntent;
  sentiment: CustomerSentiment;
  escalationRisk: EscalationRisk;
  resolved: boolean;
  shouldEscalate: boolean;
  handoffSummary: HandoffSummary | null;
}

export interface TelemetryMetrics {
  currentIntent: UserIntent;
  sentiment: CustomerSentiment;
  turnCount: number;
  status: 'AI Handling' | 'Escalated to Agent';
  avgLatencyMs: number;
  questionsResolved: number;
  escalationRisk: EscalationRisk;
  handoffSummary: HandoffSummary | null;
}
