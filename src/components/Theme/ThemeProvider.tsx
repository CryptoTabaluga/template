/**
 * Client-side Theme Provider component
 * Wraps MUI ThemeProvider for use in Next.js App Router
 */

'use client';

import { ThemeProvider as MUIThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

// Create theme on client side
// Color palette extracted from Torre.ai design system
const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#6C3BAA', // Torre.ai primary purple/violet
      light: '#cac4d0', // Light purple/lavender
      dark: '#4a2a75', // Darker purple
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#cddc39', // Torre.ai accent lime green
      light: '#e8f5a0',
      dark: '#9aaa00',
      contrastText: '#1c1d1f',
    },
    background: {
      default: '#383b40', // Gray 800 for all background
      paper: '#383b40', // Gray 800 for all cards
    },
    text: {
      primary: '#a9a9a9', // Gray 400 for all text
      secondary: '#a9a9a9', // Gray 400 for all text
    },
    error: {
      main: '#ef5350', // Red for errors
    },
    warning: {
      main: '#ffd54f', // Yellow for warnings
    },
    info: {
      main: '#5e626b', // Gray for info
    },
    success: {
      main: '#85AB3C', // Green for success
    },
    grey: {
      50: '#fafafa',
      100: '#f4f4f4',
      200: '#e1e1e1',
      300: '#e0e0e0',
      400: '#a9a9a9',
      500: '#757575',
      600: '#616161',
      700: '#5e626b',
      800: '#383b40',
      900: '#27292d',
    },
  },
  typography: {
    fontFamily: [
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
    ].join(','),
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          backgroundColor: '#cddc39', // Lime green accent
          color: '#1c1d1f', // Dark text for contrast
          '&:hover': {
            backgroundColor: '#cddc39', // Same color on hover (no hover effect)
          },
          '&.Mui-disabled': {
            backgroundColor: '#a9a9a9', // Gray when disabled
            color: '#757575',
          },
        },
        contained: {
          backgroundColor: '#cddc39',
          color: '#1c1d1f',
          '&:hover': {
            backgroundColor: '#cddc39', // No hover effect
          },
        },
        outlined: {
          borderColor: '#cddc39',
          color: '#cddc39',
          '&:hover': {
            borderColor: '#cddc39',
            backgroundColor: 'transparent', // No hover effect
          },
        },
        text: {
          color: '#cddc39',
          '&:hover': {
            backgroundColor: 'transparent', // No hover effect
          },
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          color: '#cddc39', // Lime green accent
          '&:hover': {
            backgroundColor: 'transparent', // No hover effect
          },
          '&.Mui-disabled': {
            color: '#a9a9a9', // Gray when disabled
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: '#383b40', // Gray 800
          // Custom shadow: left upper (#616161) to right bottom (#27292d)
          boxShadow: '4px 4px 8px #27292d, -2px -2px 4px #616161',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundColor: '#383b40', // Gray 800
          // Custom shadow: left upper (#616161) to right bottom (#27292d)
          boxShadow: '4px 4px 8px #27292d, -2px -2px 4px #616161',
        },
      },
    },
    MuiLink: {
      styleOverrides: {
        root: {
          backgroundColor: '#cddc39', // Lime green background
          color: '#1c1d1f', // Dark text for contrast
          padding: '4px 8px',
          borderRadius: '4px',
          textDecoration: 'none',
          display: 'inline-block',
          transition: 'background-color 0.2s',
          '&:hover': {
            backgroundColor: '#9aaa00', // Darker lime green on hover
            textDecoration: 'none',
          },
          '&:visited': {
            backgroundColor: '#cddc39',
            color: '#1c1d1f',
          },
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          color: '#e0e0e0', // Lighter gray (gray 300) for inactive tabs
          '&.Mui-selected': {
            color: '#cddc39', // Lime green text for active tab
            backgroundColor: 'transparent', // Keep gray background
          },
        },
      },
    },
    MuiTabs: {
      styleOverrides: {
        indicator: {
          backgroundColor: '#cddc39', // Lime green indicator
        },
      },
    },
  },
});

interface ThemeProviderProps {
  children: React.ReactNode;
}

export default function ThemeProvider({ children }: ThemeProviderProps) {
  return (
    <MUIThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </MUIThemeProvider>
  );
}

