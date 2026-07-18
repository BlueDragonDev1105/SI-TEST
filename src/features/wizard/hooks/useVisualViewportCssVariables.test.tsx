import { afterEach, describe, expect, it, vi } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useVisualViewportCssVariables } from './useVisualViewportCssVariables';

describe('visual viewport hook', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    document.documentElement.style.removeProperty('--visual-viewport-height');
    document.documentElement.style.removeProperty('--visual-viewport-offset-top');
    document.documentElement.style.removeProperty('--visual-viewport-bottom-inset');
  });
  it('updates CSS variables and cleans listeners', () => {
    const resize = vi.fn();
    const scroll = vi.fn();
    const viewport = {
      height: 500,
      offsetTop: 12,
      addEventListener: (type: string, fn: EventListener) => {
        if (type === 'resize') resize.mockImplementation(fn);
        if (type === 'scroll') scroll.mockImplementation(fn);
      },
      removeEventListener: vi.fn(),
    };
    Object.defineProperty(window, 'visualViewport', { value: viewport, configurable: true });
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
      cb(1);
      return 1;
    });
    const { unmount } = renderHook(() => useVisualViewportCssVariables());
    expect(document.documentElement.style.getPropertyValue('--visual-viewport-height')).toBe(
      '500px',
    );
    expect(document.documentElement.style.getPropertyValue('--visual-viewport-offset-top')).toBe(
      '12px',
    );
    expect(document.documentElement.style.getPropertyValue('--visual-viewport-bottom-inset')).toBe(
      `${Math.max(0, window.innerHeight - 512)}px`,
    );
    unmount();
    expect(viewport.removeEventListener).toHaveBeenCalledTimes(2);
  });
});
