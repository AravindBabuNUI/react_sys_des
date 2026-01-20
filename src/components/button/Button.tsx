// src/components/TestButton.tsx
import React from 'react';
import { Button } from '@mui/material';

interface TestButtonProps {
  label: string;
}

const TestButton: React.FC<TestButtonProps> = ({ label }) => {
  return (
    // Tailwind classes: 
    // - text-white: should override MUI's default text color
    // - rounded-full: should override MUI's default rounded corners
    // - p-6: adds extra padding for visual confirmation
    <Button
      variant="contained"
      color="primary"
      className="text-white rounded-full p-6 shadow-xl hover:bg-red-500 transition"
    >
      {label}
    </Button>
  );
};

export default TestButton;