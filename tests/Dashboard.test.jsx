import React from 'react';
import { render, screen } from '@testing-library/react';
import Dashboard from '../src/Dashboard.jsx';

describe('Dashboard', () => {
  it('renders the dashboard with user information', () => {
    const mockUser = { name: 'John Doe' };
    render(<Dashboard user={mockUser} />);
    expect(screen.getByText(/john doe/i)).toBeInTheDocument();
  });
});
