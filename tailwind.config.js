/** @type {import('tailwindcss').Config} */
module.exports = {
  // CRITICAL: Ensure this path array includes all your source files 
  // where you use Tailwind classes, plus index.html.
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      // Add custom colors, fonts, spacing, etc., here
    },
  },
  // CRITICAL for Material UI integration: Disable Tailwind's preflight (base reset)
  // to prevent it from conflicting with MUI's default styles.
  corePlugins: {
    preflight: false,
  },
  plugins: [],
};