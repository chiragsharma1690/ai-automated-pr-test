import React from 'react';
import { render, screen } from '@testing-library/react';
import LogoutButton from '../components/LogoutButton';

describe('LogoutButton', () => {
  it('should handle logout', async () => {
    render(<LogoutButton />);
    const button = screen.getByText(/logout/i);

    fireEvent.click(button);

    expect(screen.getByText('Is Authenticated: No')).toBeInTheDocument();
    expect(screen.getByText('User Email: None')).toBeInTheDocument();
  });
});
