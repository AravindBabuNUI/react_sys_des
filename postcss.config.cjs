module.exports = {
  plugins: [
    // Use the PostCSS wrapper package for Tailwind
    require('@tailwindcss/postcss'),
    // Autoprefixer adds vendor prefixes (like -webkit-, -moz-)
    require('autoprefixer'),
  ],
};
