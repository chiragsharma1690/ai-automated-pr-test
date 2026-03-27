import React from 'react';
import { render, screen } from '@testing-library/react';
import Dashboard from '../pages/Dashboard';

describe('Dashboard', () => {
  it('should display dashboard content when authenticated', async () => {
    render(<Dashboard />);
    expect(screen.getByText(/welcome/i)).toBeInTheDocument();
    expect(screen.getByText(/logout/i)).toBeInTheDocument();
  });

  it('should handle loading state when not authenticated', async () => {
    render(<Dashboard />);
    expect(screen.getByText(/loading.../i)).toBeInTheDocument();
  });
});
