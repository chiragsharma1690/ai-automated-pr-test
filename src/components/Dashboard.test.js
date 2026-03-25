import React from 'react';
import { render } from '@testing-library/react';
import Dashboard from './Dashboard';

describe('Dashboard Component', () => {
  it('renders correctly', () => {
    const { getByText } = render(<Dashboard />);
    expect(getByText(/dashboard/i)).toBeInTheDocument();
  });

  it('displays user information', () => {
    const userInfo = { name: 'Test User' };
    const { getByText } = render(<Dashboard userInfo={userInfo} />);
    expect(getByText(userInfo.name)).toBeInTheDocument();
  });
});
