import { useEffect } from 'react';

const FIELD_SELECTOR = 'input, textarea, select, [contenteditable="true"]';
const STICKY_FOOTER_SELECTOR = '[data-sticky-action-bar]';
const VIEWPORT_MARGIN = 12;

function findScrollContainer(element: HTMLElement): HTMLElement | Window {
  let parent = element.parentElement;

  while (parent && parent !== document.body) {
    const { overflowY } = window.getComputedStyle(parent);
    if (/(auto|scroll|overlay)/.test(overflowY) && parent.scrollHeight > parent.clientHeight) {
      return parent;
    }
    parent = parent.parentElement;
  }

  return window;
}

function keepFocusedFieldVisible() {
  const focused = document.activeElement;
  if (!(focused instanceof HTMLElement) || !focused.matches(FIELD_SELECTOR)) return;

  const viewport = window.visualViewport;
  const viewportTop = viewport?.offsetTop ?? 0;
  const viewportBottom = viewportTop + (viewport?.height ?? window.innerHeight);
  const footer = document.querySelector<HTMLElement>(STICKY_FOOTER_SELECTOR);
  const footerRect = footer?.getBoundingClientRect();
  const footerOverlapsViewport =
    footerRect && footerRect.top < viewportBottom && footerRect.bottom > viewportTop;
  const visibleBottom = Math.min(
    viewportBottom,
    footerOverlapsViewport ? footerRect.top : viewportBottom,
  );
  const fieldRect = focused.getBoundingClientRect();
  const topLimit = viewportTop + VIEWPORT_MARGIN;
  const bottomLimit = visibleBottom - VIEWPORT_MARGIN;

  let scrollAmount = 0;
  if (fieldRect.top < topLimit) {
    scrollAmount = fieldRect.top - topLimit;
  } else if (fieldRect.bottom > bottomLimit) {
    scrollAmount = fieldRect.bottom - bottomLimit;
  }

  if (!scrollAmount) return;

  const roundedScrollAmount = scrollAmount > 0 ? Math.ceil(scrollAmount) : Math.floor(scrollAmount);
  findScrollContainer(focused).scrollBy({ top: roundedScrollAmount, behavior: 'auto' });
}

export function useFocusedFieldVisibility() {
  useEffect(() => {
    const viewport = window.visualViewport;
    let frame = 0;

    const scheduleCheck = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        keepFocusedFieldVisible();
      });
    };

    document.addEventListener('focusin', scheduleCheck);
    window.addEventListener('resize', scheduleCheck);
    viewport?.addEventListener('resize', scheduleCheck);
    viewport?.addEventListener('scroll', scheduleCheck);

    return () => {
      document.removeEventListener('focusin', scheduleCheck);
      window.removeEventListener('resize', scheduleCheck);
      viewport?.removeEventListener('resize', scheduleCheck);
      viewport?.removeEventListener('scroll', scheduleCheck);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);
}
