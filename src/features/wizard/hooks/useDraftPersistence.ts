import { useCallback, useEffect, useRef } from 'react';
import type { UseFormReturn } from 'react-hook-form';
import { DRAFT_DEBOUNCE_MS, DRAFT_SCHEMA_VERSION } from '../model/constants';
import type { FormValues } from '../model/types';
import { writeDraft } from '../services/draftStorage';

export function useDraftPersistence(form: UseFormReturn<FormValues>, currentStep: number) {
  const latestValues = useRef(form.getValues());
  const timer = useRef<number | null>(null);
  const stepRef = useRef(currentStep);
  useEffect(() => {
    stepRef.current = currentStep;
  }, [currentStep]);
  const flush = useCallback((stepOverride?: number) => {
    const hasPendingWrite = timer.current !== null;
    if (!hasPendingWrite && stepOverride === undefined) return;
    if (timer.current !== null) {
      window.clearTimeout(timer.current);
      timer.current = null;
    }
    writeDraft({
      schemaVersion: DRAFT_SCHEMA_VERSION,
      currentStep: stepOverride ?? stepRef.current,
      values: latestValues.current,
      savedAt: new Date().toISOString(),
    });
  }, []);
  useEffect(() => {
    const subscription = form.subscribe({
      formState: { values: true },
      callback: ({ values }) => {
        latestValues.current = values as FormValues;
        if (timer.current !== null) window.clearTimeout(timer.current);
        timer.current = window.setTimeout(flush, DRAFT_DEBOUNCE_MS);
      },
    });
    const onVisibility = () => {
      if (document.visibilityState === 'hidden') flush();
    };
    const onPageHide = () => flush();
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('pagehide', onPageHide);
    return () => {
      subscription();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pagehide', onPageHide);
      if (timer.current !== null) window.clearTimeout(timer.current);
    };
  }, [flush, form]);
  return flush;
}
