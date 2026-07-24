import React from 'react';

export const RateLimitBanner: React.FC = () => {
  return (
    <div className="rate-limit-banner" data-testid="rate-limit-banner">
      This demo has reached its usage limit (30 requests/hour). Visit{' '}
      <a
        href="https://availlogic.com"
        target="_blank"
        rel="noopener noreferrer"
        style={{ color: 'inherit', fontWeight: 'bold' }}
      >
        availlogic.com
      </a>{' '}
      to see how we can build this for your business.
    </div>
  );
};
