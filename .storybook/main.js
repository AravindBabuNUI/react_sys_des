// .storybook/main.js

/** @type { import('@storybook/react-vite').StorybookConfig } */
const config = {
  // 1. Where Storybook should look for your component stories
  stories: [
    "../src/**/*.mdx", 
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],

  // 2. Add-ons to extend Storybook functionality (controls, docs, etc.)
  addons: [
    "@storybook/addon-links",
    "@storybook/addon-essentials",
    "@storybook/addon-interactions",
  ],

  // 3. The framework and builder (Crucial for Vite/React setup)
  framework: {
    name: "@storybook/react-vite",
    options: {},
  },
  
  // 4. Document generator
  docs: {
    autodocs: "tag",
  },
};

export default config;