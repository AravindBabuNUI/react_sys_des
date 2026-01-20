// src/stories/TestButton.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import Button from './Button';

const meta: Meta<typeof Button> = {
  title: 'Test/MUI + Tailwind Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    // You can define controls here
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Default: Story = {
  args: {
    label: 'Test Button',
  },
};

export const CustomLabel: Story = {
  args: {
    label: 'Button with Tailwind Styling Applied',
  },
};