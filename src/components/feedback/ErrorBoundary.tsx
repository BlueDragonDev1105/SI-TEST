import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Alert, Box, Button, Container, Typography } from '@mui/material';

type Props = { children: ReactNode };
type State = { hasError: boolean };

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };
  static getDerivedStateFromError(): State {
    return { hasError: true };
  }
  componentDidCatch(error: Error, info: ErrorInfo) {
    if (import.meta.env.DEV) console.error(error, info);
  }
  render() {
    return this.state.hasError ? (
      <Container maxWidth="sm">
        <Box sx={{ py: 8 }}>
          <Alert severity="error" sx={{ mb: 2 }}>
            Something went wrong while rendering this request.
          </Alert>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Your saved draft is left untouched. Reload to try again.
          </Typography>
          <Button variant="contained" onClick={() => window.location.reload()}>
            Reload
          </Button>
        </Box>
      </Container>
    ) : (
      this.props.children
    );
  }
}
