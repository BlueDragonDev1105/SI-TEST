import { Box, Button, CircularProgress, Paper } from '@mui/material';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import { useWizard } from '../../features/wizard/state/wizardContext';
import { useStepNavigation } from '../../features/wizard/hooks/useStepNavigation';

export function StickyActionBar() {
  const { state } = useWizard();
  const { next, previous, submit } = useStepNavigation();
  const review = state.currentStep === 2;
  return (
    <Paper
      component="footer"
      data-sticky-action-bar
      elevation={8}
      sx={{
        position: 'sticky',
        bottom: 0,
        zIndex: 2,
        borderRadius: 0,
        borderTop: '1px solid',
        borderColor: 'divider',
        px: { xs: 2, sm: 3 },
        pt: 1.5,
        pb: 'calc(12px + env(safe-area-inset-bottom))',
      }}
    >
      <Box
        sx={{
          width: 'min(100%, 860px)',
          mx: 'auto',
          display: 'flex',
          justifyContent: 'space-between',
          gap: 1.5,
        }}
      >
        <Button
          type="button"
          variant="text"
          onClick={previous}
          disabled={state.currentStep === 0 || state.submissionStatus === 'submitting'}
          startIcon={<ArrowBackRoundedIcon />}
          sx={{ visibility: state.currentStep === 0 ? 'hidden' : 'visible' }}
        >
          Back
        </Button>
        {review ? (
          <Button
            type="button"
            variant="contained"
            onClick={submit}
            disabled={state.submissionStatus === 'submitting'}
            endIcon={
              state.submissionStatus === 'submitting' ? (
                <CircularProgress size={17} color="inherit" />
              ) : (
                <CheckRoundedIcon />
              )
            }
          >
            {state.submissionStatus === 'submitting' ? 'Submitting' : 'Submit request'}
          </Button>
        ) : (
          <Button
            type="button"
            variant="contained"
            onClick={next}
            endIcon={<ArrowForwardRoundedIcon />}
          >
            Continue
          </Button>
        )}
      </Box>
    </Paper>
  );
}
