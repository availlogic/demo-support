import React from 'react';
import { ChatMessage as ChatMessageType } from '../types/chat';
import { parseBoldText } from '../utils/formatters';
import { HandoffCard } from './HandoffCard';

interface ChatMessageProps {
  message: ChatMessageType;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  if (message.isSystemNotice) {
    return (
      <div className="message-row system-notice" data-testid="system-notice-message">
        <div className="system-notice-bubble">{message.content}</div>
      </div>
    );
  }

  const isUser = message.role === 'user';
  const segments = parseBoldText(message.content);

  return (
    <div
      className={`message-row ${isUser ? 'user' : 'assistant'}`}
      data-testid={`message-${message.role}`}
    >
      <div className="avatar">{isUser ? 'You' : 'AI'}</div>
      <div className="message-bubble-wrapper" style={{ display: 'flex', flexDirection: 'column' }}>
        <div className="message-bubble" data-testid="message-content">
          {segments.map((segment, idx) =>
            segment.isBold ? <strong key={idx}>{segment.text}</strong> : segment.text
          )}
        </div>
        {message.handoffSummary && (
          <HandoffCard handoffSummary={message.handoffSummary} />
        )}
      </div>
    </div>
  );
};
