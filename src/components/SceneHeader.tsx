import React from 'react';

export const SceneHeader: React.FC = () => {
  return (
    <div className="scene-header" data-testid="scene-header">
      <div className="scene-brand">
        <div className="scene-logo">TG</div>
        <div className="scene-info">
          <h1>TechGear Customer Support</h1>
          <p>Premium electronics, delivered fast.</p>
        </div>
      </div>
      <div className="status-badge" data-testid="status-badge">
        <span className="status-dot"></span>
        <span>Online</span>
      </div>
    </div>
  );
};
