import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter as Router } from 'react-router-dom';
import Routes from '../src/routes.js';

describe('Routes', () => {
  it('renders the login page when the route is /login', () => {
    render(
      <Router>
        <Routes />
      </Router>
    );
    expect(screen.getByText(/login/i)).toBeInTheDocument();
  });

  it('renders the dashboard page when the route is /dashboard', () => {
    render(
      <Router>
        <Routes />
      </Router>
    );
    expect(screen.getByText(/dashboard/i)).toBeInTheDocument();
  });
});
