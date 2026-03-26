import React from 'react';
import { render, screen } from '@testing-library/react';
import routes from '../src/routes';

describe('routes', () => {
  it('renders the Dashboard component', () => {
    render(<div>{routes}</div>);
    expect(screen.getByText(/Dashboard/i)).toBeInTheDocument();
  });

  it('renders the ActivityList component', () => {
    render(<div>{routes}</div>);
    expect(screen.getByText(/Activity List/i)).toBeInTheDocument();
  });
});
