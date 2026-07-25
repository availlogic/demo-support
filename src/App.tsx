import React, { useState } from 'react';
import { Topbar } from './components/Topbar';
import { SceneHeader } from './components/SceneHeader';
import { ChatInterface } from './components/ChatInterface';
import { InsightsSidebar } from './components/InsightsSidebar';
import { useChat } from './hooks/useChat';
import { useViewport } from './hooks/useViewport';
import { useIframeAutoHeight } from './hooks/useIframeAutoHeight';

export const App: React.FC = () => {
  // 启用 iframe 高度自适应通信
  useIframeAutoHeight();

  const {
    messages,
    isLoading,
    isRateLimited,
    isEscalated,
    telemetry,
    sendMessage,
  } = useChat();

  const { isDesktop, isTablet, isMobile } = useViewport();
  const [showDrawer, setShowDrawer] = useState(false);

  return (
    <div className="app-container">
      <Topbar />
      <SceneHeader />

      <main className="main-content">
        <ChatInterface
          messages={messages}
          isLoading={isLoading}
          isRateLimited={isRateLimited}
          isEscalated={isEscalated}
          onSendMessage={sendMessage}
        />

        {isTablet && (
          <div style={{ padding: '0 16px' }}>
            <button
              className="drawer-toggle-btn"
              style={{ display: 'block', width: '100%', marginBottom: '16px' }}
              onClick={() => setShowDrawer(!showDrawer)}
              data-testid="toggle-insights-drawer"
            >
              {showDrawer ? 'Hide Insights Telemetry' : 'View Insights Telemetry'}
            </button>
            {showDrawer && <InsightsSidebar telemetry={telemetry} />}
          </div>
        )}

        {(isDesktop || isMobile) && (
          <div className="sidebar-section">
            <InsightsSidebar telemetry={telemetry} />
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
