import { CssBaseline, ThemeProvider } from '@mui/material';
import { theme } from './theme';
import { WizardProvider } from '../features/wizard/state/WizardProvider';
import { WizardPage } from '../features/wizard/WizardPage';
import { ErrorBoundary } from '../components/feedback/ErrorBoundary';

export function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <ErrorBoundary>
        <WizardProvider>
          <WizardPage />
        </WizardProvider>
      </ErrorBoundary>
    </ThemeProvider>
  );
}
