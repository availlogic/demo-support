import { useState, useEffect } from 'react';

export interface ViewportState {
  width: number;
  isDesktop: boolean;
  isTablet: boolean;
  isMobile: boolean;
}

export function useViewport(): ViewportState {
  const [width, setWidth] = useState<number>(
    typeof window !== 'undefined' ? window.innerWidth : 1200
  );

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return {
    width,
    isDesktop: width >= 1024,
    isTablet: width >= 768 && width < 1024,
    isMobile: width < 768,
  };
}
