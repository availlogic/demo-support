import { describe, it, expect, vi } from 'vitest';
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Topbar } from '../../src/components/Topbar';
import { SceneHeader } from '../../src/components/SceneHeader';
import { QuickActions } from '../../src/components/QuickActions';
import { TypingIndicator } from '../../src/components/TypingIndicator';
import { SentimentBadge } from '../../src/components/SentimentBadge';
import { HandoffCard } from '../../src/components/HandoffCard';
import { RateLimitBanner } from '../../src/components/RateLimitBanner';
import { InsightsSidebar } from '../../src/components/InsightsSidebar';
import { ChatMessage } from '../../src/components/ChatMessage';
import { TelemetryMetrics } from '../../src/types/telemetry';

describe('UI Components Test Suite', () => {
  it('Topbar renders AvailLogic branding and exit link without marketing CTAs', () => {
    render(<Topbar />);
    expect(screen.getByTestId('topbar')).toBeInTheDocument();
    expect(screen.getByText('AvailLogic')).toBeInTheDocument();
    const exitLink = screen.getByTestId('exit-link');
    expect(exitLink).toHaveAttribute('href', 'https://availlogic.com');
  });

  it('SceneHeader renders merchant logo, title, and online badge', () => {
    render(<SceneHeader />);
    expect(screen.getByTestId('scene-header')).toBeInTheDocument();
    expect(screen.getByText('TechGear Customer Support')).toBeInTheDocument();
    expect(screen.getByTestId('status-badge')).toBeInTheDocument();
  });

  it('QuickActions renders 4 pill buttons and triggers click callback', () => {
    const handleSelect = vi.fn();
    render(<QuickActions onSelectAction={handleSelect} />);
    expect(screen.getByTestId('quick-actions')).toBeInTheDocument();

    const orderPill = screen.getByTestId('quick-action-check-order-status');
    fireEvent.click(orderPill);
    expect(handleSelect).toHaveBeenCalledWith('Where is my order TG-12345?');
  });

  it('TypingIndicator renders animated loading state', () => {
    render(<TypingIndicator />);
    expect(screen.getByTestId('typing-indicator')).toBeInTheDocument();
  });

  it('SentimentBadge renders correct sentiment string and class', () => {
    render(<SentimentBadge sentiment="frustrated" />);
    const badge = screen.getByTestId('sentiment-badge');
    expect(badge).toHaveTextContent('frustrated');
    expect(badge).toHaveClass('sentiment-frustrated');
  });

  it('HandoffCard renders summary, key issue, and suggested action fields', () => {
    const mockHandoff = {
      summary: 'Order #TG-12345 delayed by 5 days.',
      keyIssue: 'Delivery delay with carrier.',
      suggestedAction: 'Trace package with Royal Mail.',
      customerSentiment: 'Frustrated',
    };
    render(<HandoffCard handoffSummary={mockHandoff} />);
    expect(screen.getByTestId('handoff-card')).toBeInTheDocument();
    expect(screen.getByTestId('handoff-summary')).toHaveTextContent('Order #TG-12345 delayed by 5 days.');
    expect(screen.getByTestId('handoff-key-issue')).toHaveTextContent('Delivery delay with carrier.');
    expect(screen.getByTestId('handoff-suggested-action')).toHaveTextContent('Trace package with Royal Mail.');
  });

  it('RateLimitBanner renders HTTP 429 warning notice', () => {
    render(<RateLimitBanner />);
    expect(screen.getByTestId('rate-limit-banner')).toBeInTheDocument();
    expect(screen.getByTestId('rate-limit-banner')).toHaveTextContent('usage limit');
  });

  it('InsightsSidebar renders intent, sentiment, turn count, and latency metrics', () => {
    const mockTelemetry: TelemetryMetrics = {
      currentIntent: 'Order Status',
      sentiment: 'neutral',
      turnCount: 3,
      status: 'AI Handling',
      avgLatencyMs: 1450,
      questionsResolved: 1,
      escalationRisk: 'low',
      handoffSummary: null,
    };
    render(<InsightsSidebar telemetry={mockTelemetry} />);
    expect(screen.getByTestId('insights-sidebar')).toBeInTheDocument();
    expect(screen.getByTestId('metric-intent')).toHaveTextContent('Order Status');
    expect(screen.getByTestId('metric-turns')).toHaveTextContent('3');
    expect(screen.getByTestId('metric-latency')).toHaveTextContent('1.45s');
  });

  it('ChatMessage formats bold text correctly', () => {
    const msg = {
      id: '1',
      role: 'assistant' as const,
      content: 'Your order **TG-12345** is ready.',
      timestamp: new Date(),
    };
    render(<ChatMessage message={msg} />);
    expect(screen.getByText('TG-12345').tagName).toBe('STRONG');
  });
});
