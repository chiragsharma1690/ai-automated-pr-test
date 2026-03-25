import React from 'react';
import { render, screen } from '@testing-library/react';
import Dashboard from './Dashboard';

test('renders dashboard content', () => {
  render(<Dashboard />);
  const welcomeText = screen.getByText(/welcome/i);

  expect(welcomeText).toBeInTheDocument();
});
