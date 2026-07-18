import { useEffect } from 'react';

export function useVisualViewportCssVariables() {
  useEffect(() => {
    const root = document.documentElement;
    const viewport = window.visualViewport;
    let frame = 0;
    const update = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const height = viewport?.height ?? window.innerHeight;
        const top = viewport?.offsetTop ?? 0;
        const bottomInset = Math.max(0, window.innerHeight - (top + height));
        root.style.setProperty('--visual-viewport-height', `${height}px`);
        root.style.setProperty('--visual-viewport-offset-top', `${top}px`);
        root.style.setProperty('--visual-viewport-bottom-inset', `${bottomInset}px`);
      });
    };
    update();
    if (!viewport) {
      window.addEventListener('resize', update);
      return () => {
        window.removeEventListener('resize', update);
        if (frame) window.cancelAnimationFrame(frame);
      };
    }
    viewport.addEventListener('resize', update);
    viewport.addEventListener('scroll', update);
    return () => {
      viewport.removeEventListener('resize', update);
      viewport.removeEventListener('scroll', update);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);
}
