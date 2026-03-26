import React from 'react';
import { render, screen } from '@testing-library/react';
import ActivityList from '../src/ActivityList';

describe('ActivityList', () => {
  it('renders the component with activities', () => {
    const activities = [
      { id: 1, name: 'Activity 1' },
      { id: 2, name: 'Activity 2' }
    ];
    render(<ActivityList activities={activities} />);
    expect(screen.getByText(/Activity 1/i)).toBeInTheDocument();
    expect(screen.getByText(/Activity 2/i)).toBeInTheDocument();
  });
});
