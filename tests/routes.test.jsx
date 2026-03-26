import React from 'react';
import { render, screen } from '@testing-library/react';
import routes from '../src/routes';

describe('routes', () => {
  it('renders the correct number of routes', () => {
    const routeKeys = Object.keys(routes);
    expect(routeKeys.length).toBe(4); // Assuming there are 4 routes
  });

  it('renders the Dashboard component for the /dashboard path', () => {
    render(<routes.Dashboard />);
    expect(screen.getByText(/Dashboard/i)).toBeInTheDocument();
  });
});
