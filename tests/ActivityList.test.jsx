import React from 'react';
import { render, screen } from '@testing-library/react';
import ActivityList from '../src/ActivityList';

describe('ActivityList', () => {
  it('renders the correct number of activities', () => {
    const activities = [{ id: 1, name: 'Activity 1' }, { id: 2, name: 'Activity 2' }];
    render(<ActivityList activities={activities} />);
    expect(screen.getAllByText(/Activity/i).length).toBe(2);
  });
});
