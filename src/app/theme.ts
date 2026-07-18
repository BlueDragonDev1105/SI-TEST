import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    primary: { main: '#1d4ed8' },
    secondary: { main: '#0f766e' },
    background: { default: '#f4f7fb', paper: '#ffffff' },
    text: { primary: '#132238', secondary: '#526276' },
  },
  typography: {
    fontFamily:
      'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    h1: { fontSize: 'clamp(1.7rem, 4vw, 2.35rem)', fontWeight: 750 },
    h2: { fontSize: '1.2rem', fontWeight: 700 },
    h3: { fontSize: '1rem', fontWeight: 700 },
  },
  shape: { borderRadius: 8 },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { textTransform: 'none', borderRadius: 7, fontWeight: 700 } },
    },
    MuiTextField: { defaultProps: { fullWidth: true, size: 'small' } },
    MuiCard: {
      styleOverrides: {
        root: { border: '1px solid #dce4ee', boxShadow: '0 10px 28px rgba(21, 39, 65, 0.06)' },
      },
    },
  },
});
