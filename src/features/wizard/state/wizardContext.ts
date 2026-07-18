import { createContext, useContext } from 'react';
import type { WizardAction, WizardState } from './wizardReducer';
export const WizardContext = createContext<{
  state: WizardState;
  dispatch: React.Dispatch<WizardAction>;
} | null>(null);
export function useWizard() {
  const value = useContext(WizardContext);
  if (!value) throw new Error('useWizard must be used within WizardProvider');
  return value;
}
