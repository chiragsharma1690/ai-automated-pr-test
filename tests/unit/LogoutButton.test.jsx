import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import LogoutButton from '../LogoutButton';

describe('LogoutButton', () => {
  it('renders correctly', () => {
    const { getByText } = render(<LogoutButton />);
    expect(getByText(/logout/i)).toBeInTheDocument();
  });

  it('handles logout click', () => {
    const mockLogout = jest.fn();
    const { getByText } = render(<LogoutButton onLogout={mockLogout} />);
    fireEvent.click(getByText(/logout/i));
    expect(mockLogout).toHaveBeenCalled();
  });
});
