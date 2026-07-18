import { describe, expect, it } from 'vitest';
import { EMAIL_REGEX, PHONE_REGEX } from './constants';
import { formSchema } from './schemas';

describe('validation patterns', () => {
  it('accepts common email formats and rejects malformed values', () => {
    expect(EMAIL_REGEX.test('alex@example.com')).toBe(true);
    expect(EMAIL_REGEX.test('alex@')).toBe(false);
    expect(EMAIL_REGEX.test('alex example.com')).toBe(false);
  });
  it('accepts documented US phone formats only', () => {
    expect(PHONE_REGEX.test('(555) 123-4567')).toBe(true);
    expect(PHONE_REGEX.test('+1 555-123-4567')).toBe(true);
    expect(PHONE_REGEX.test('+84 90 123 4567')).toBe(false);
  });
  it('allows an empty service array', () => {
    expect(
      formSchema.safeParse({
        fullName: 'A',
        contactNumber: '5551234567',
        email: 'a@example.com',
        services: [],
      }).success,
    ).toBe(true);
  });
});
