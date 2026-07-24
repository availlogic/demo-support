import React from 'react';
import { HandoffSummary } from '../types/telemetry';
import { SentimentBadge } from './SentimentBadge';

interface HandoffCardProps {
  handoffSummary: HandoffSummary;
}

export const HandoffCard: React.FC<HandoffCardProps> = ({ handoffSummary }) => {
  return (
    <div className="handoff-card" data-testid="handoff-card">
      <div className="handoff-header">
        <span className="handoff-title">&mdash; Agent Handoff Summary Card</span>
        <SentimentBadge
          sentiment={
            handoffSummary.customerSentiment.toLowerCase().includes('frustrated')
              ? 'frustrated'
              : handoffSummary.customerSentiment.toLowerCase().includes('angry')
              ? 'angry'
              : 'neutral'
          }
        />
      </div>
      <div className="handoff-section">
        <div className="handoff-label">Conversation Summary</div>
        <div className="handoff-text" data-testid="handoff-summary">
          {handoffSummary.summary}
        </div>
      </div>
      <div className="handoff-section">
        <div className="handoff-label">Key Issue Identified</div>
        <div className="handoff-text" data-testid="handoff-key-issue">
          {handoffSummary.keyIssue}
        </div>
      </div>
      <div className="handoff-section">
        <div className="handoff-label">Suggested Agent Action</div>
        <div className="handoff-text" data-testid="handoff-suggested-action">
          {handoffSummary.suggestedAction}
        </div>
      </div>
    </div>
  );
};
