import type { HydrationStatus, SubmissionStatus } from '../model/types';
export type WizardState = {
  currentStep: number;
  submissionStatus: SubmissionStatus;
  submissionReference: string | null;
  hydrationStatus: HydrationStatus;
  draftRestored: boolean;
};
export type WizardAction =
  | { type: 'GO_TO_STEP'; step: number }
  | { type: 'SUBMIT_START' }
  | { type: 'SUBMIT_SUCCESS'; reference: string }
  | { type: 'SUBMIT_FAILURE' }
  | { type: 'RESET' }
  | { type: 'HYDRATE'; step: number; restored: boolean };
export const initialWizardState: WizardState = {
  currentStep: 0,
  submissionStatus: 'idle',
  submissionReference: null,
  hydrationStatus: 'loading',
  draftRestored: false,
};
export function wizardReducer(state: WizardState, action: WizardAction): WizardState {
  switch (action.type) {
    case 'GO_TO_STEP':
      return { ...state, currentStep: action.step };
    case 'SUBMIT_START':
      return { ...state, submissionStatus: 'submitting' };
    case 'SUBMIT_SUCCESS':
      return { ...state, submissionStatus: 'success', submissionReference: action.reference };
    case 'SUBMIT_FAILURE':
      return { ...state, submissionStatus: 'failure' };
    case 'RESET':
      return { ...initialWizardState, hydrationStatus: 'ready' };
    case 'HYDRATE':
      return {
        ...state,
        currentStep: action.step,
        hydrationStatus: 'ready',
        draftRestored: action.restored,
      };
    default:
      return state;
  }
}
