import React from 'react';
import { TelemetryMetrics } from '../types/telemetry';
import { SentimentBadge } from './SentimentBadge';
import { HandoffCard } from './HandoffCard';

interface InsightsSidebarProps {
  telemetry: TelemetryMetrics;
}

export const InsightsSidebar: React.FC<InsightsSidebarProps> = ({ telemetry }) => {
  return (
    <aside className="insights-sidebar" data-testid="insights-sidebar">
      <div className="sidebar-header">
        <h2 className="sidebar-title">Live Operations Telemetry</h2>
      </div>

      <div className="metrics-grid">
        <div className="metric-card" data-testid="metric-intent">
          <div className="metric-label">Classified Intent</div>
          <div className="metric-value">{telemetry.currentIntent}</div>
        </div>

        <div className="metric-card" data-testid="metric-sentiment">
          <div className="metric-label">Customer Sentiment</div>
          <div style={{ marginTop: '4px' }}>
            <SentimentBadge sentiment={telemetry.sentiment} />
          </div>
        </div>

        <div className="metric-card" data-testid="metric-turns">
          <div className="metric-label">Turn Count</div>
          <div className="metric-value">{telemetry.turnCount}</div>
        </div>

        <div className="metric-card" data-testid="metric-status">
          <div className="metric-label">Resolution Status</div>
          <div className="metric-value" style={{ fontSize: '14px' }}>
            {telemetry.status}
          </div>
        </div>

        <div className="metric-card" data-testid="metric-latency">
          <div className="metric-label">Avg Latency</div>
          <div className="metric-value">
            {telemetry.avgLatencyMs > 0
              ? `${(telemetry.avgLatencyMs / 1000).toFixed(2)}s`
              : '0.00s'}
          </div>
        </div>

        <div className="metric-card" data-testid="metric-risk">
          <div className="metric-label">Escalation Risk</div>
          <div
            className="metric-value"
            style={{
              color:
                telemetry.escalationRisk === 'high'
                  ? 'var(--color-red-500)'
                  : telemetry.escalationRisk === 'medium'
                  ? 'var(--color-amber-500)'
                  : 'var(--color-slate-900)',
            }}
          >
            {telemetry.escalationRisk.toUpperCase()}
          </div>
        </div>
      </div>

      {telemetry.handoffSummary && (
        <div style={{ marginTop: '12px' }}>
          <HandoffCard handoffSummary={telemetry.handoffSummary} />
        </div>
      )}
    </aside>
  );
};
