import React from 'react';
import { render } from '@testing-library/react';
import ActivityItem from '../src/ActivityItem';

describe('ActivityItem', () => {
  it('renders the activity name', () => {
    const activity = { id: 1, name: 'Activity 1' };
    render(<ActivityItem activity={activity} />);
    expect(screen.getByText(/Activity 1/i)).toBeInTheDocument();
  });
});
