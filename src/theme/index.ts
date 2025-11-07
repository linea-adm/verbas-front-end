// src/theme/index.ts
import { createTheme } from '@mui/material/styles';
import '@mui/x-data-grid/themeAugmentation';

export const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
      dark: '#115293',
      light: '#42a5f5',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#f50057',
      dark: '#c51162',
      light: '#ff5983',
    },
    background: {
      default: '#f5f7fa',
      paper: '#ffffff',
    },
    text: {
      primary: '#1a1a1a',
      secondary: '#6b7280',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h4: {
      fontWeight: 700,
      fontSize: '1.875rem',
      letterSpacing: '-0.02em',
      color: '#1a1a1a',
    },
    h5: {
      fontWeight: 600,
      fontSize: '1.5rem',
    },
    h6: {
      fontWeight: 600,
      fontSize: '1.25rem',
    },
    body1: {
      fontSize: '0.9375rem',
      lineHeight: 1.6,
    },
    button: {
      fontWeight: 600,
      textTransform: 'none',
    },
  },
  shape: {
    borderRadius: 8,
  },
  shadows: [
    'none',
    '0px 1px 3px rgba(0, 0, 0, 0.08)',
    '0px 2px 6px rgba(0, 0, 0, 0.08)',
    '0px 4px 12px rgba(0, 0, 0, 0.08)',
    '0px 8px 16px rgba(0, 0, 0, 0.08)',
    '0px 12px 24px rgba(0, 0, 0, 0.1)',
    '0px 0px 0px rgba(0, 0, 0, 0)',
    '0px 0px 0px rgba(0, 0, 0, 0)',
    '0px 0px 0px rgba(0, 0, 0, 0)',
    '0px 0px 0px rgba(0, 0, 0, 0)',
    '0px 0px 0px rgba(0, 0, 0, 0)',
    '0px 0px 0px rgba(0, 0, 0, 0)',
    '0px 0px 0px rgba(0, 0, 0, 0)',
    '0px 0px 0px rgba(0, 0, 0, 0)',
    '0px 0px 0px rgba(0, 0, 0, 0)',
    '0px 0px 0px rgba(0, 0, 0, 0)',
    '0px 0px 0px rgba(0, 0, 0, 0)',
    '0px 0px 0px rgba(0, 0, 0, 0)',
    '0px 0px 0px rgba(0, 0, 0, 0)',
    '0px 0px 0px rgba(0, 0, 0, 0)',
    '0px 0px 0px rgba(0, 0, 0, 0)',
    '0px 0px 0px rgba(0, 0, 0, 0)',
    '0px 0px 0px rgba(0, 0, 0, 0)',
    '0px 0px 0px rgba(0, 0, 0, 0)',
    '0px 0px 0px rgba(0, 0, 0, 0)',
  ],
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 8,
          padding: '10px 24px',
          fontSize: '0.9375rem',
          fontWeight: 600,
          boxShadow: 'none',
          '&:hover': {
            boxShadow: '0px 4px 12px rgba(25, 118, 210, 0.2)',
          },
        },
        contained: {
          boxShadow: '0px 2px 6px rgba(25, 118, 210, 0.2)',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.06)',
        },
        elevation1: {
          boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.06)',
        },
        elevation2: {
          boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.08)',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 8,
            backgroundColor: '#ffffff',
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: '#1976d2',
            },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderWidth: 2,
            },
          },
        },
      },
    },
    MuiDataGrid: {
      styleOverrides: {
        root: {
          border: 'none',
          borderRadius: 12,
          '& .MuiDataGrid-columnHeaders': {
            backgroundColor: '#f8fafc',
            borderBottom: '2px solid #e5e7eb',
            fontWeight: 600,
            fontSize: '0.875rem',
            color: '#374151',
          },
          '& .MuiDataGrid-cell': {
            borderBottom: '1px solid #f0f0f0',
            '&:focus': {
              outline: 'none',
            },
            '&:focus-within': {
              outline: 'none',
            },
          },
          '& .MuiDataGrid-row': {
            '&:hover': {
              backgroundColor: '#f8fafc',
            },
            '&.Mui-selected': {
              backgroundColor: '#e3f2fd',
              '&:hover': {
                backgroundColor: '#e3f2fd',
              },
            },
          },
          '& .MuiDataGrid-footerContainer': {
            borderTop: '1px solid #e5e7eb',
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.06)',
          backgroundColor: '#ffffff',
          color: '#1a1a1a',
        },
      },
    },
  },
});