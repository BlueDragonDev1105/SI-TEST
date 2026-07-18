import { describe, expect, it } from 'vitest';
import { clampStep, nearestValidStep } from './draftRecovery';
import type { FormValues } from '../model/types';

const values: FormValues = {
  fullName: 'Alex',
  contactNumber: '5551234567',
  email: 'a@example.com',
  services: [],
};
describe('draft recovery', () => {
  it('clamps invalid steps', () => {
    expect(clampStep(-2)).toBe(0);
    expect(clampStep(99)).toBe(2);
  });
  it('downgrades when prerequisites are invalid', () => {
    expect(nearestValidStep({ ...values, email: 'bad' }, 2)).toBe(0);
    expect(
      nearestValidStep({ ...values, services: [{ name: '', quantity: 1, notes: '' }] }, 2),
    ).toBe(1);
  });
  it('keeps a valid saved step', () => {
    expect(nearestValidStep(values, 2)).toBe(2);
  });
});
