import { Alert, Box } from '@mui/material';
import { useFormContext } from 'react-hook-form';
import { useWizard } from '../../features/wizard/state/wizardContext';
import { defaultValues } from '../../features/wizard/model/defaultValues';
import type { FormValues } from '../../features/wizard/model/types';
import { clearDraft } from '../../features/wizard/services/draftStorage';
export function SubmissionStatus() {
  const { state, dispatch } = useWizard();
  const { reset } = useFormContext<FormValues>();
  const startNew = () => {
    clearDraft();
    reset(defaultValues);
    dispatch({ type: 'RESET' });
  };
  if (state.submissionStatus === 'success')
    return (
      <Alert severity="success" role="status" sx={{ mb: 2 }}>
        <Box component="span" sx={{ fontWeight: 700 }}>
          Request submitted.
        </Box>{' '}
        Reference {state.submissionReference}.{' '}
        <Box
          component="button"
          onClick={startNew}
          sx={{
            border: 0,
            background: 'none',
            color: 'inherit',
            textDecoration: 'underline',
            cursor: 'pointer',
            p: 0,
            ml: 1,
          }}
        >
          Start a new request
        </Box>
      </Alert>
    );
  if (state.submissionStatus === 'failure')
    return (
      <Alert severity="error" role="alert" sx={{ mb: 2 }}>
        We could not submit your request. Your draft is saved; try again.
      </Alert>
    );
  return null;
}
