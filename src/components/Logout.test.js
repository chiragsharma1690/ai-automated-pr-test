import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import Logout from './Logout';

describe('Logout Component', () => {
  it('renders correctly', () => {
    const { getByText } = render(<Logout />);
    expect(getByText(/logout/i)).toBeInTheDocument();
  });

  it('handles logout action', () => {
    const mockLogout = jest.fn();
    const { getByText } = render(<Logout onLogout={mockLogout} />);
    fireEvent.click(getByText(/logout/i));
    expect(mockLogout).toHaveBeenCalled();
  });
});
