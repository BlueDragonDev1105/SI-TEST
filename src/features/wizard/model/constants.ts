export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Accepts North American-style numbers: 10 digits, optional leading +1, spaces, dots, or hyphens.
export const PHONE_REGEX = /^(?:\+1[ .-]?)?(?:\(?\d{3}\)?[ .-]?)\d{3}[ .-]?\d{4}$/;
export const DRAFT_STORAGE_KEY = 'si.application-contract-request.v1';
export const DRAFT_SCHEMA_VERSION = 1;
export const DRAFT_DEBOUNCE_MS = 500;
export const MIN_QUANTITY = 1;
export const MAX_QUANTITY = 999;
export const STEP_DEFINITIONS = [
  {
    id: 0,
    title: 'Your information',
    shortTitle: 'Information',
    fields: ['fullName', 'contactNumber', 'email'] as const,
  },
  { id: 1, title: 'Request configuration', shortTitle: 'Request', fields: ['services'] as const },
  { id: 2, title: 'Review & confirm', shortTitle: 'Review', fields: [] as const },
] as const;
