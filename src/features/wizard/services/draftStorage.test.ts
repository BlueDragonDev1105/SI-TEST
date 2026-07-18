import { beforeEach, describe, expect, it, vi } from 'vitest';
import { DRAFT_SCHEMA_VERSION, DRAFT_STORAGE_KEY } from '../model/constants';
import { clearDraft, readDraft, writeDraft } from './draftStorage';
import type { Draft } from '../model/types';

const draft: Draft = {
  schemaVersion: DRAFT_SCHEMA_VERSION,
  currentStep: 1,
  values: { fullName: '', contactNumber: '', email: '', services: [] },
  savedAt: new Date().toISOString(),
};
describe('draft storage boundary', () => {
  beforeEach(() => localStorage.clear());
  it('round-trips a versioned draft', () => {
    expect(writeDraft(draft)).toBe(true);
    expect(readDraft()).toEqual(draft);
  });
  it('removes corrupted JSON safely', () => {
    localStorage.setItem(DRAFT_STORAGE_KEY, '{oops');
    expect(readDraft()).toBeNull();
  });
  it('ignores unsupported versions', () => {
    localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify({ ...draft, schemaVersion: 99 }));
    expect(readDraft()).toBeNull();
  });
  it('handles storage exceptions', () => {
    const spy = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('quota');
    });
    expect(writeDraft(draft)).toBe(false);
    spy.mockRestore();
  });
  it('clears safely', () => {
    writeDraft(draft);
    expect(clearDraft()).toBe(true);
    expect(readDraft()).toBeNull();
  });
});
