import { draftSchema } from '../model/schemas';
import { DRAFT_STORAGE_KEY } from '../model/constants';
import type { Draft } from '../model/types';

export function readDraft(): Draft | null {
  try {
    const raw = window.localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    const result = draftSchema.safeParse(parsed);
    if (!result.success) {
      window.localStorage.removeItem(DRAFT_STORAGE_KEY);
      return null;
    }
    return result.data;
  } catch {
    return null;
  }
}
export function writeDraft(draft: Draft): boolean {
  try {
    window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft));
    return true;
  } catch {
    return false;
  }
}
export function clearDraft(): boolean {
  try {
    window.localStorage.removeItem(DRAFT_STORAGE_KEY);
    return true;
  } catch {
    return false;
  }
}
