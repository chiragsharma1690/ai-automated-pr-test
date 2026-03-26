import React from 'react';
import { render, screen } from '@testing-library/react';
import ActivityItem from '../ActivityItem';

describe('ActivityItem', () => {
  it('renders the activity item component', () => {
    const activity = { id: 1, title: 'Activity 1' };
    render(<ActivityItem activity={activity} />);
    expect(screen.getByText(/activity 1/i)).toBeInTheDocument();
  });
});
