import React from 'react';
import { CustomerSentiment } from '../types/telemetry';

interface SentimentBadgeProps {
  sentiment: CustomerSentiment;
}

export const SentimentBadge: React.FC<SentimentBadgeProps> = ({ sentiment }) => {
  return (
    <span
      className={`sentiment-badge sentiment-${sentiment}`}
      data-testid="sentiment-badge"
    >
      {sentiment}
    </span>
  );
};
