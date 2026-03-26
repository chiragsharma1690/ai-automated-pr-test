import React from 'react';
import { render } from '@testing-library/react';
import Dashboard from './Dashboard';

test('renders dashboard', () => {
  render(<Dashboard />);
  const heading = screen.getByText(/dashboard/i);
  expect(heading).toBeInTheDocument();
});
