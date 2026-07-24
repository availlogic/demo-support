import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage as ChatMessageType } from '../types/chat';
import { ChatMessage } from './ChatMessage';
import { QuickActions } from './QuickActions';
import { TypingIndicator } from './TypingIndicator';
import { RateLimitBanner } from './RateLimitBanner';

interface ChatInterfaceProps {
  messages: ChatMessageType[];
  isLoading: boolean;
  isRateLimited: boolean;
  isEscalated: boolean;
  onSendMessage: (text: string) => void;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({
  messages,
  isLoading,
  isRateLimited,
  isEscalated,
  onSendMessage,
}) => {
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || isLoading || isRateLimited) return;
    onSendMessage(inputText);
    setInputText('');
  };

  const handleQuickAction = (prompt: string) => {
    if (isLoading || isRateLimited) return;
    onSendMessage(prompt);
  };

  return (
    <div className="chat-section" data-testid="chat-interface">
      <div className="messages-container" data-testid="messages-container">
        {messages.map((msg) => (
          <ChatMessage key={msg.id} message={msg} />
        ))}

        {messages.length === 1 && (
          <QuickActions
            onSelectAction={handleQuickAction}
            disabled={isLoading || isRateLimited}
          />
        )}

        {isLoading && <TypingIndicator />}

        {isRateLimited && <RateLimitBanner />}

        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input-area">
        <form onSubmit={handleSubmit} className="input-form">
          <input
            type="text"
            className="chat-input"
            placeholder={
              isRateLimited
                ? 'Demo usage limit reached...'
                : 'Type your question or order number...'
            }
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            maxLength={500}
            disabled={isLoading || isRateLimited}
            data-testid="chat-input"
          />
          <button
            type="submit"
            className="send-button"
            disabled={!inputText.trim() || isLoading || isRateLimited}
            data-testid="send-button"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
};
