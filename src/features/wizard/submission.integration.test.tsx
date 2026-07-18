import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from '../../app/App';
import { DRAFT_STORAGE_KEY } from './model/constants';
import { submitApplication } from './services/mockSubmission';

vi.mock('./services/mockSubmission', () => ({ submitApplication: vi.fn() }));
const mockedSubmit = vi.mocked(submitApplication);

async function reachReview(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByRole('textbox', { name: /full name/i }), 'Alex Morgan');
  await user.type(screen.getByRole('textbox', { name: /contact number/i }), '5551234567');
  await user.type(screen.getByRole('textbox', { name: /email address/i }), 'alex@example.com');
  await user.click(screen.getByRole('button', { name: /continue/i }));
  await user.click(screen.getByRole('button', { name: /continue/i }));
}

describe('submission workflow', () => {
  beforeEach(() => {
    localStorage.clear();
    mockedSubmit.mockReset();
  });
  afterEach(() => cleanup());
  it('clears a saved draft only after success', async () => {
    mockedSubmit.mockResolvedValue({ reference: 'REQ-TEST' });
    const user = userEvent.setup();
    render(<App />);
    await reachReview(user);
    await user.click(screen.getByRole('button', { name: /submit request/i }));
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('REQ-TEST'));
    expect(localStorage.getItem(DRAFT_STORAGE_KEY)).toBeNull();
    window.dispatchEvent(new Event('pagehide'));
    expect(localStorage.getItem(DRAFT_STORAGE_KEY)).toBeNull();
  });
  it('retains the draft after failure', async () => {
    mockedSubmit.mockRejectedValue(new Error('offline'));
    const user = userEvent.setup();
    render(<App />);
    await reachReview(user);
    expect(localStorage.getItem(DRAFT_STORAGE_KEY)).not.toBeNull();
    await user.click(screen.getByRole('button', { name: /submit request/i }));
    await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent(/could not submit/i));
    expect(localStorage.getItem(DRAFT_STORAGE_KEY)).not.toBeNull();
  });
  it('prevents duplicate rapid submissions', async () => {
    let resolve: (value: { reference: string }) => void = () => undefined;
    mockedSubmit.mockImplementation(
      () =>
        new Promise((res) => {
          resolve = res;
        }),
    );
    const user = userEvent.setup();
    render(<App />);
    await reachReview(user);
    const button = screen.getByRole('button', { name: /submit request/i });
    await user.click(button);
    fireEvent.click(button);
    expect(mockedSubmit).toHaveBeenCalledTimes(1);
    resolve({ reference: 'REQ-ONCE' });
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('REQ-ONCE'));
  });
});
