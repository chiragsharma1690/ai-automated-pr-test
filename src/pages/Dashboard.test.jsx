import React from 'react';
import { render, screen } from '@testing-library/react';
import Dashboard from './Dashboard';

describe('Dashboard', () => {
  it('renders the dashboard with user information', () => {
    const mockUser = { email: 'test@example.com' };

    render(<Dashboard user={mockUser} />);

    expect(screen.getByText(/dashboard/i)).toBeInTheDocument();
    expect(screen.getByText(/user: test@example.com/i)).toBeInTheDocument();
  });

  it('renders a loading state if user is not provided', () => {
    render(<Dashboard user={null} />);

    expect(screen.getByText(/loading.../i)).toBeInTheDocument();
  });
});
