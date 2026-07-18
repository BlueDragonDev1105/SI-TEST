import { useCallback } from 'react';
import { useFormContext } from 'react-hook-form';
import { useWizard } from '../state/wizardContext';
import { STEP_DEFINITIONS } from '../model/constants';
import type { FormValues } from '../model/types';
import { clearDraft } from '../services/draftStorage';
import { submitApplication } from '../services/mockSubmission';
import { useDraftPersistence } from './useDraftPersistence';

export function useStepNavigation() {
  const form = useFormContext<FormValues>();
  const { state, dispatch } = useWizard();
  const flushDraft = useDraftPersistence(form, state.currentStep);
  const next = useCallback(async () => {
    const fields = STEP_DEFINITIONS[state.currentStep].fields;
    const valid =
      fields.length === 0 || (await form.trigger(fields as never, { shouldFocus: true }));
    if (valid && state.currentStep < STEP_DEFINITIONS.length - 1) {
      flushDraft(state.currentStep + 1);
      dispatch({ type: 'GO_TO_STEP', step: state.currentStep + 1 });
    }
  }, [dispatch, flushDraft, form, state.currentStep]);
  const previous = useCallback(() => {
    if (state.currentStep > 0) {
      flushDraft(state.currentStep - 1);
      dispatch({ type: 'GO_TO_STEP', step: state.currentStep - 1 });
    }
  }, [dispatch, flushDraft, state.currentStep]);
  const submit = useCallback(async () => {
    if (state.submissionStatus === 'submitting') return;
    const valid = await form.trigger();
    if (!valid) {
      const first = document.querySelector<HTMLElement>('[aria-invalid="true"]');
      first?.focus();
      return;
    }
    dispatch({ type: 'SUBMIT_START' });
    try {
      const result = await submitApplication(form.getValues());
      clearDraft();
      dispatch({ type: 'SUBMIT_SUCCESS', reference: result.reference });
    } catch {
      dispatch({ type: 'SUBMIT_FAILURE' });
    }
  }, [dispatch, form, state.submissionStatus]);
  return { next, previous, submit };
}
