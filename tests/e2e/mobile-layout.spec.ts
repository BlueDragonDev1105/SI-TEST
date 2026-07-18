import { expect, test } from '@playwright/test';
test('mobile shell has no horizontal overflow', async ({ page }) => {
  await page.goto('/');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(
    true,
  );
});

test('focused field stays above the mobile keyboard and sticky footer', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile');
  await page.addInitScript(() => {
    const viewport = Object.assign(new EventTarget(), {
      height: window.innerHeight,
      width: window.innerWidth,
      offsetLeft: 0,
      offsetTop: 0,
      pageLeft: 0,
      pageTop: 0,
      scale: 1,
    });
    Object.defineProperty(window, 'visualViewport', { value: viewport, configurable: true });
  });
  await page.goto('/');

  const email = page.getByRole('textbox', { name: 'Email address' });
  await email.focus();
  await page.evaluate(() => {
    const viewport = window.visualViewport as VisualViewport & { height: number };
    viewport.height = 300;
    viewport.dispatchEvent(new Event('resize'));
  });

  await expect
    .poll(() =>
      email.evaluate((field) => {
        const viewport = window.visualViewport;
        const viewportTop = viewport?.offsetTop ?? 0;
        const viewportBottom = viewportTop + (viewport?.height ?? window.innerHeight);
        const footer = document.querySelector<HTMLElement>('[data-sticky-action-bar]');
        const footerRect = footer?.getBoundingClientRect();
        const visibleBottom =
          footerRect && footerRect.top < viewportBottom && footerRect.bottom > viewportTop
            ? Math.min(viewportBottom, footerRect.top)
            : viewportBottom;
        return field.getBoundingClientRect().bottom <= visibleBottom - 12;
      }),
    )
    .toBe(true);
});
