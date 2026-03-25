import React from 'react';
import { render } from '@testing-library/react';
import Dashboard from './Dashboard';

describe('Dashboard Component', () => {
  it('renders correctly', () => {
    const { getByText } = render(<Dashboard />);
    expect(getByText(/dashboard/i)).toBeInTheDocument();
  });
});
