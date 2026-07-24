import React from 'react';

interface QuickActionsProps {
  onSelectAction: (prompt: string) => void;
  disabled?: boolean;
}

const ACTION_PILLS = [
  { label: 'Check Order Status', prompt: 'Where is my order TG-12345?' },
  { label: 'Returns & Refunds', prompt: 'What is your return policy?' },
  { label: 'Product Questions', prompt: 'Tell me about the UltraSound Pro Headphones specs.' },
  { label: 'Contact Human Agent', prompt: 'I want to speak with a human support agent.' },
];

export const QuickActions: React.FC<QuickActionsProps> = ({ onSelectAction, disabled }) => {
  return (
    <div className="quick-actions" data-testid="quick-actions">
      {ACTION_PILLS.map((pill) => (
        <button
          key={pill.label}
          className="quick-action-pill"
          onClick={() => onSelectAction(pill.prompt)}
          disabled={disabled}
          type="button"
          data-testid={`quick-action-${pill.label.toLowerCase().replace(/\s+/g, '-')}`}
        >
          {pill.label}
        </button>
      ))}
    </div>
  );
};
