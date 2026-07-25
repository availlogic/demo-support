import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useIframeAutoHeight } from '../../src/hooks/useIframeAutoHeight';

describe('useIframeAutoHeight hook', () => {
  const originalParent = window.parent;

  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    Object.defineProperty(window, 'parent', {
      writable: true,
      configurable: true,
      value: originalParent,
    });
  });

  it('does not send postMessage when not embedded in an iframe (window.parent === window)', () => {
    const postMessageSpy = vi.fn();
    Object.defineProperty(window, 'parent', {
      writable: true,
      configurable: true,
      value: window,
    });
    window.postMessage = postMessageSpy;

    renderHook(() => useIframeAutoHeight());

    expect(postMessageSpy).not.toHaveBeenCalled();
  });

  it('sends postMessage to parent window when embedded in an iframe', () => {
    const parentPostMessageSpy = vi.fn();
    const mockParentWindow = {
      postMessage: parentPostMessageSpy,
    } as unknown as Window;

    Object.defineProperty(window, 'parent', {
      writable: true,
      configurable: true,
      value: mockParentWindow,
    });

    renderHook(() => useIframeAutoHeight());

    expect(parentPostMessageSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        type: 'AVAILLOGIC_DEMO_RESIZE',
        height: expect.any(Number),
      }),
      '*'
    );
  });

  it('triggers sendHeight on resize event when in iframe', () => {
    const parentPostMessageSpy = vi.fn();
    const mockParentWindow = {
      postMessage: parentPostMessageSpy,
    } as unknown as Window;

    Object.defineProperty(window, 'parent', {
      writable: true,
      configurable: true,
      value: mockParentWindow,
    });

    renderHook(() => useIframeAutoHeight());
    parentPostMessageSpy.mockClear();

    window.dispatchEvent(new Event('resize'));

    expect(parentPostMessageSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        type: 'AVAILLOGIC_DEMO_RESIZE',
        height: expect.any(Number),
      }),
      '*'
    );
  });

  it('observes body with ResizeObserver and disconnects on unmount', () => {
    const parentPostMessageSpy = vi.fn();
    const mockParentWindow = {
      postMessage: parentPostMessageSpy,
    } as unknown as Window;

    Object.defineProperty(window, 'parent', {
      writable: true,
      configurable: true,
      value: mockParentWindow,
    });

    const observeSpy = vi.fn();
    const disconnectSpy = vi.fn();

    class MockResizeObserver {
      observe = observeSpy;
      disconnect = disconnectSpy;
      unobserve = vi.fn();
    }

    vi.stubGlobal('ResizeObserver', MockResizeObserver);

    const { unmount } = renderHook(() => useIframeAutoHeight());

    expect(observeSpy).toHaveBeenCalledWith(document.body);

    unmount();

    expect(disconnectSpy).toHaveBeenCalled();
  });
});
