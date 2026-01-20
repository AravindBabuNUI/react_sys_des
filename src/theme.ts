// src/theme.js
import { createTheme } from '@mui/material/styles';

const customTheme = createTheme({
  palette: {
    // Define your primary color to align with your project's brand
    primary: {
      main: '#1976d2', // Example blue
    },
    secondary: {
      main: '#9c27b0', // Example purple
    },
  },
  typography: {
    // Ensure typography settings match your design system
    fontFamily: [
      'Roboto', // Default MUI font
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
    ].join(','),
  },
  // You can add component overrides here if needed
});

export default customTheme;