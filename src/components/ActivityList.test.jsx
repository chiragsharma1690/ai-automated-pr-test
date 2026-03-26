import React from 'react';
import { render, screen } from '@testing-library/react';
import ActivityList from '../ActivityList';

describe('ActivityList', () => {
  it('renders the activity list component', () => {
    const activities = [
      { id: 1, title: 'Activity 1' },
      { id: 2, title: 'Activity 2' },
    ];
    render(<ActivityList activities={activities} />);
    expect(screen.getByText(/activity 1/i)).toBeInTheDocument();
    expect(screen.getByText(/activity 2/i)).toBeInTheDocument();
  });
});
