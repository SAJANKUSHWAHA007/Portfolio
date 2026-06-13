'use client';
import * as React from 'react';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

// Create a context for theme mode toggling
export const ColorModeContext = React.createContext({ toggleColorMode: () => {} });

export default function ThemeRegistry({ children }) {
  const [mode, setMode] = React.useState('dark');

  const colorMode = React.useMemo(
    () => ({
      toggleColorMode: () => {
        setMode((prevMode) => (prevMode === 'light' ? 'dark' : 'light'));
      },
    }),
    []
  );

  const theme = React.useMemo(() => {
    return createTheme({
      palette: {
        mode,
        ...(mode === 'dark'
          ? {
              background: {
                default: '#050816',
                paper: 'rgba(10, 15, 30, 0.7)',
              },
              primary: {
                main: '#6366F1',
              },
              secondary: {
                main: '#8B5CF6',
              },
              accent: {
                main: '#06B6D4',
              },
              text: {
                primary: '#F8FAFC',
                secondary: '#94A3B8',
              },
            }
          : {
              background: {
                default: '#F8FAFC',
                paper: 'rgba(255, 255, 255, 0.7)',
              },
              primary: {
                main: '#4F46E5',
              },
              secondary: {
                main: '#7C3AED',
              },
              accent: {
                main: '#0891B2',
              },
              text: {
                primary: '#0F172A',
                secondary: '#64748B',
              },
            }),
      },
      typography: {
        fontFamily: 'var(--font-geist-sans), Inter, Arial, sans-serif',
        h1: {
          fontWeight: 800,
          letterSpacing: '-0.02em',
        },
        h2: {
          fontWeight: 700,
          letterSpacing: '-0.01em',
        },
        h3: {
          fontWeight: 700,
          letterSpacing: '-0.01em',
        },
        h4: {
          fontWeight: 600,
        },
        h5: {
          fontWeight: 600,
        },
        h6: {
          fontWeight: 600,
        },
        body1: {
          lineHeight: 1.6,
        },
        body2: {
          lineHeight: 1.6,
        },
      },
      components: {
        MuiCssBaseline: {
          styleOverrides: {
            body: {
              backgroundColor: mode === 'dark' ? '#050816' : '#F8FAFC',
              color: mode === 'dark' ? '#F8FAFC' : '#0F172A',
              transition: 'background-color 0.3s ease, color 0.3s ease',
              overflowX: 'hidden',
              margin: 0,
              padding: 0,
            },
            '*::selection': {
              backgroundColor: '#8B5CF6',
              color: '#FFFFFF',
            },
          },
        },
        MuiButton: {
          styleOverrides: {
            root: {
              textTransform: 'none',
              borderRadius: 24,
              fontWeight: 600,
              padding: '8px 22px',
              transition: 'all 0.3s ease',
            },
          },
        },
        MuiCard: {
          styleOverrides: {
            root: {
              borderRadius: 16,
              backdropFilter: 'blur(12px)',
              border: mode === 'dark' ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid rgba(0, 0, 0, 0.08)',
              boxShadow: mode === 'dark'
                ? '0 8px 32px 0 rgba(0, 0, 0, 0.37)'
                : '0 8px 32px 0 rgba(31, 38, 135, 0.05)',
            },
          },
        },
      },
    });
  }, [mode]);

  return (
    <AppRouterCacheProvider>
      <ColorModeContext.Provider value={colorMode}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          {children}
        </ThemeProvider>
      </ColorModeContext.Provider>
    </AppRouterCacheProvider>
  );
}
