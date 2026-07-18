import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useFocusedFieldVisibility } from './useFocusedFieldVisibility';

type ViewportListener = () => void;

function setRect(element: HTMLElement, top: number, bottom: number) {
  vi.spyOn(element, 'getBoundingClientRect').mockReturnValue({
    top,
    bottom,
    left: 0,
    right: 300,
    width: 300,
    height: bottom - top,
    x: 0,
    y: top,
    toJSON: () => undefined,
  });
}

describe('focused field visibility hook', () => {
  afterEach(() => {
    document.body.replaceChildren();
    vi.restoreAllMocks();
  });

  it('scrolls a focused field above an overlapping sticky footer', () => {
    let animationFrame: FrameRequestCallback | undefined;
    const listeners = new Map<string, ViewportListener>();
    const viewport = {
      height: 500,
      offsetTop: 0,
      addEventListener: (type: string, listener: ViewportListener) => listeners.set(type, listener),
      removeEventListener: vi.fn(),
    };
    Object.defineProperty(window, 'visualViewport', { value: viewport, configurable: true });
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((callback) => {
      animationFrame = callback;
      return 1;
    });
    const scrollBy = vi.spyOn(window, 'scrollBy').mockImplementation(() => undefined);
    const input = document.createElement('input');
    const footer = document.createElement('footer');
    footer.dataset.stickyActionBar = '';
    document.body.append(input, footer);
    setRect(input, 440, 480);
    setRect(footer, 420, 500);
    renderHook(() => useFocusedFieldVisibility());

    input.focus();
    act(() => animationFrame?.(1));

    expect(scrollBy).toHaveBeenCalledWith({ top: 72, behavior: 'auto' });
    expect(listeners.has('resize')).toBe(true);
    expect(listeners.has('scroll')).toBe(true);
  });

  it('does not scroll when the focused field is already unobstructed', () => {
    let animationFrame: FrameRequestCallback | undefined;
    Object.defineProperty(window, 'visualViewport', {
      value: {
        height: 500,
        offsetTop: 0,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      },
      configurable: true,
    });
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((callback) => {
      animationFrame = callback;
      return 1;
    });
    const scrollBy = vi.spyOn(window, 'scrollBy').mockImplementation(() => undefined);
    const input = document.createElement('input');
    const footer = document.createElement('footer');
    footer.dataset.stickyActionBar = '';
    document.body.append(input, footer);
    setRect(input, 300, 340);
    setRect(footer, 420, 500);
    renderHook(() => useFocusedFieldVisibility());

    input.focus();
    act(() => animationFrame?.(1));

    expect(scrollBy).not.toHaveBeenCalled();
  });
});
