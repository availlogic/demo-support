import React from 'react';

export const Topbar: React.FC = () => {
  return (
    <header className="topbar" data-testid="topbar">
      <div className="topbar-brand">
        <div className="topbar-logo">A</div>
        <span>AvailLogic</span>
        <span className="topbar-title">| Support Chat Demo</span>
      </div>
      <a
        href="https://availlogic.com"
        className="topbar-exit"
        target="_blank"
        rel="noopener noreferrer"
        data-testid="exit-link"
      >
        Exit Demo &rarr;
      </a>
    </header>
  );
};
