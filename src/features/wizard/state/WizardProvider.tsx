import { useEffect, useReducer, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { WizardContext } from './wizardContext';
import { initialWizardState, wizardReducer } from './wizardReducer';
import { defaultValues } from '../model/defaultValues';
import { formSchema } from '../model/schemas';
import type { FormValues } from '../model/types';
import { readDraft } from '../services/draftStorage';
import { nearestValidStep } from '../utils/draftRecovery';

export function WizardProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(wizardReducer, initialWizardState);
  const [initial] = useState(() => {
    const draft = readDraft();
    if (!draft) return { values: defaultValues, step: 0, restored: false };
    return {
      values: draft.values,
      step: nearestValidStep(draft.values, draft.currentStep),
      restored: true,
    };
  });
  const form = useForm<FormValues>({
    defaultValues: initial.values,
    resolver: zodResolver(formSchema),
    mode: 'onBlur',
    reValidateMode: 'onChange',
    shouldFocusError: true,
  });
  useEffect(() => {
    dispatch({ type: 'HYDRATE', step: initial.step, restored: initial.restored });
  }, [initial]);
  return (
    <WizardContext.Provider value={{ state, dispatch }}>
      <FormProvider {...form}>{children}</FormProvider>
    </WizardContext.Provider>
  );
}
