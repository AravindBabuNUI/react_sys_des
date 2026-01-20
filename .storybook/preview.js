// .storybook/preview.js

// 1. Import your global Tailwind CSS file
import '../src/index.css'; 

// 2. Import MUI Dependencies
import { ThemeProvider, StyledEngineProvider } from '@mui/material/styles';
import GlobalStyles from '@mui/material/GlobalStyles';
import customTheme from '../src/theme'; // Adjust path if necessary

// 3. Define Global Styles with CSS Layering
// This is CRUCIAL for proper Tailwind and MUI style precedence.
// We enable CSS layers and define the order: utilities MUST be last
// to override any conflicting MUI styles.
const GlobalMuiStyles = (
  <GlobalStyles
    // The layer order ensures Tailwind utilities win:
    // theme, base, mui, components, utilities
    styles="@layer theme, base, mui, components, utilities;"
  />
);

export const parameters = {
  actions: { argTypesRegex: '^on[A-Z].*' },
  controls: {
    matchers: {
      color: /(background|color)$/i,
      date: /Date$/i,
    },
  },
};

/**
 * Storybook Decorators wrap every component (story) with providers.
 */
export const decorators = [
  (Story) => (
    // StyledEngineProvider enables CSS layering (enableCssLayer)
    // and injectFirst places MUI styles before your global CSS.
    <StyledEngineProvider injectFirst enableCssLayer>
      <ThemeProvider theme={customTheme}>
        {GlobalMuiStyles}
        {/* The actual component story goes here */}
        <Story />
      </ThemeProvider>
    </StyledEngineProvider>
  ),
];