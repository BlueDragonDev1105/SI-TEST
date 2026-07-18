import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from '../../app/App';

describe('wizard workflow', () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });
  it('blocks invalid progression and focuses the first invalid field', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: /continue/i }));
    const fullName = screen.getByRole('textbox', { name: /full name/i });
    expect(fullName).toHaveAttribute('aria-invalid', 'true');
    expect(fullName).toHaveFocus();
  });
  it('advances with valid information, supports an empty list, and keeps back data', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.type(screen.getByRole('textbox', { name: /full name/i }), 'Alex Morgan');
    await user.type(screen.getByRole('textbox', { name: /contact number/i }), '5551234567');
    await user.type(screen.getByRole('textbox', { name: /email address/i }), 'alex@example.com');
    await user.click(screen.getByRole('button', { name: /continue/i }));
    expect(screen.getByRole('heading', { name: /configure your request/i })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /continue/i }));
    expect(screen.getByRole('heading', { name: /review your request/i })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /^back$/i }));
    expect(screen.getByRole('heading', { name: /configure your request/i })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /^back$/i }));
    expect(screen.getByRole('textbox', { name: /full name/i })).toHaveValue('Alex Morgan');
  });
  it('adds, edits, and removes a service row', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.type(screen.getByRole('textbox', { name: /full name/i }), 'Alex Morgan');
    await user.type(screen.getByRole('textbox', { name: /contact number/i }), '5551234567');
    await user.type(screen.getByRole('textbox', { name: /email address/i }), 'alex@example.com');
    await user.click(screen.getByRole('button', { name: /continue/i }));
    await user.click(screen.getByRole('button', { name: /add service or item/i }));
    expect(screen.getByRole('textbox', { name: /service or item name/i })).toBeInTheDocument();
    await user.type(screen.getByRole('textbox', { name: /service or item name/i }), 'Consulting');
    await user.click(screen.getByRole('button', { name: /remove item 1/i }));
    expect(
      screen.queryByRole('textbox', { name: /service or item name/i }),
    ).not.toBeInTheDocument();
  });
});
