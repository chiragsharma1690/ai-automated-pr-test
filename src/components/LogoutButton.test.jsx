import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import LogoutButton from './LogoutButton';

describe('LogoutButton', () => {
  it('renders the logout button', () => {
    const { getByText } = render(<LogoutButton />);
    expect(getByText(/logout/i)).toBeInTheDocument();
  });

  it('calls onLogout when clicked', () => {
    const mockOnLogout = jest.fn();
    const { getByText } = render(<LogoutButton onLogout={mockOnLogout} />);
    fireEvent.click(getByText(/logout/i));
    expect(mockOnLogout).toHaveBeenCalled();
  });
});
