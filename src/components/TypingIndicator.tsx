import React from 'react';

export const TypingIndicator: React.FC = () => {
  return (
    <div className="message-row assistant" data-testid="typing-indicator">
      <div className="avatar">AI</div>
      <div className="message-bubble">
        <div className="typing-dots">
          <div className="typing-dot"></div>
          <div className="typing-dot"></div>
          <div className="typing-dot"></div>
        </div>
      </div>
    </div>
  );
};
