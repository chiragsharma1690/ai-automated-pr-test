import React from 'react';
import { render, screen } from '@testing-library/react';
import ActivityItem from '../src/ActivityItem';

describe('ActivityItem', () => {
  it('renders the component with activity details', () => {
    const activity = { id: 1, name: 'Activity 1' };
    render(<ActivityItem activity={activity} />);
    expect(screen.getByText(/Activity 1/i)).toBeInTheDocument();
  });
});
