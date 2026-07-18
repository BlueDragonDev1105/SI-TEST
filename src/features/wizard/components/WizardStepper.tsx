import { Box, Step, StepLabel, Stepper } from '@mui/material';
import { STEP_DEFINITIONS } from '../model/constants';
import { useWizard } from '../state/wizardContext';

export function WizardStepper() {
  const { state } = useWizard();
  return (
    <Box component="nav" aria-label="Application steps" sx={{ mb: 4 }}>
      <Stepper activeStep={state.currentStep} alternativeLabel>
        {STEP_DEFINITIONS.map((step) => (
          <Step key={step.id} completed={state.currentStep > step.id}>
            <StepLabel aria-current={state.currentStep === step.id ? 'step' : undefined}>
              {step.shortTitle}
            </StepLabel>
          </Step>
        ))}
      </Stepper>
    </Box>
  );
}
