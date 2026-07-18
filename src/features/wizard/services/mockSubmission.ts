import type { FormValues } from '../model/types';
export type SubmissionResult = { reference: string };
export type SubmissionService = (values: FormValues) => Promise<SubmissionResult>;
export function createMockSubmission(options?: {
  shouldFail?: boolean;
  delayMs?: number;
}): SubmissionService {
  return async (values) => {
    void values;
    await new Promise((resolve) => window.setTimeout(resolve, options?.delayMs ?? 450));
    if (options?.shouldFail) throw new Error('Mock submission failed');
    return { reference: `REQ-${Date.now().toString(36).toUpperCase()}` };
  };
}
export const submitApplication = createMockSubmission();
