import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import Login from './Login';

describe('Login Component', () => {
  it('renders correctly', () => {
    const { getByText } = render(<Login />);
    expect(getByText(/login/i)).toBeInTheDocument();
  });

  it('handles login submission', () => {
    const mockSubmit = jest.fn();
    const { getByLabelText, getByText } = render(<Login onSubmit={mockSubmit} />);
    fireEvent.change(getByLabelText(/username/i), { target: { value: 'testuser' } });
    fireEvent.change(getByLabelText(/password/i), { target: { value: 'testpass' } });
    fireEvent.click(getByText(/login/i));
    expect(mockSubmit).toHaveBeenCalledWith({ username: 'testuser', password: 'testpass' });
  });
});
