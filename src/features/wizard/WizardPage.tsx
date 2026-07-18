import { Alert, Box, Container, Typography } from '@mui/material';
import { useEffect } from 'react';
import { useWizard } from './state/wizardContext';
import { WizardStepper } from './components/WizardStepper';
import { UserInfoStep } from './steps/UserInfoStep';
import { RequestConfigurationStep } from './steps/RequestConfigurationStep';
import { ReviewConfirmStep } from './steps/ReviewConfirmStep';
import { StickyActionBar } from '../../components/layout/StickyActionBar';
import { SubmissionStatus } from '../../components/feedback/SubmissionStatus';
import { useVisualViewportCssVariables } from './hooks/useVisualViewportCssVariables';
import { useFocusOnStepChange } from './hooks/useFocusOnStepChange';
import { useFocusedFieldVisibility } from './hooks/useFocusedFieldVisibility';

export function WizardPage() {
  const { state } = useWizard();
  useVisualViewportCssVariables();
  useFocusedFieldVisibility();
  const focusRef = useFocusOnStepChange(state.currentStep);
  useEffect(() => {
    if (state.draftRestored) {
      const timer = window.setTimeout(() => undefined, 0);
      return () => window.clearTimeout(timer);
    }
  }, [state.draftRestored]);
  const current =
    state.currentStep === 0 ? (
      <UserInfoStep />
    ) : state.currentStep === 1 ? (
      <RequestConfigurationStep />
    ) : (
      <ReviewConfirmStep />
    );
  return (
    <Box className="app-shell" sx={{ minHeight: 'var(--visual-viewport-height, 100dvh)' }}>
      <Box component="main" className="app-main">
        <Container className="content-wrap" disableGutters>
          <Box ref={focusRef} tabIndex={-1} className="step-anchor" sx={{ mb: 3 }}>
            <Typography
              component="p"
              variant="overline"
              color="primary"
              sx={{ fontWeight: 800, letterSpacing: '.08em' }}
            >
              APPLICATION & CONTRACT REQUEST
            </Typography>
            <Typography component="h1" sx={{ mt: 0.5, mb: 1 }}>
              Build your request
            </Typography>
            <Typography color="text.secondary">
              A short, secure intake for your application and contract needs.
            </Typography>
          </Box>
          <WizardStepper />
          {state.draftRestored && state.hydrationStatus === 'ready' && (
            <Alert severity="info" variant="outlined" sx={{ mb: 2 }} role="status">
              Saved draft restored.
            </Alert>
          )}
          <SubmissionStatus />
          <Box
            sx={{
              bgcolor: 'background.paper',
              borderRadius: 1,
              border: '1px solid',
              borderColor: 'divider',
              p: { xs: 2, sm: 3 },
              mb: 3,
            }}
          >
            {current}
          </Box>
        </Container>
      </Box>
      <StickyActionBar />
    </Box>
  );
}
