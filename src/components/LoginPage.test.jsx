import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import LoginPage from './LoginPage';

describe('LoginPage', () => {
  it('renders the login form with email and password fields', () => {
    const { getByLabelText, getByText } = render(<LoginPage />);
    expect(getByLabelText(/email/i)).toBeInTheDocument();
    expect(getByLabelText(/password/i)).toBeInTheDocument();
    expect(getByText(/login/i)).toBeInTheDocument();
  });

  it('calls onSubmit when the form is submitted', () => {
    const mockOnSubmit = jest.fn();
    const { getByLabelText, getByText } = render(<LoginPage onSubmit={mockOnSubmit} />);
    fireEvent.change(getByLabelText(/email/i), { target: { value: 'test@example.com' } });
    fireEvent.change(getByLabelText(/password/i), { target: { value: 'password123' } });
    fireEvent.click(getByText(/login/i));
    expect(mockOnSubmit).toHaveBeenCalledWith({ email: 'test@example.com', password: 'password123' });
  });

  it('displays an error message when onSubmit fails', () => {
    const mockOnSubmit = jest.fn().mockRejectedValue(new Error('Invalid credentials'));
    const { getByLabelText, getByText } = render(<LoginPage onSubmit={mockOnSubmit} />);
    fireEvent.change(getByLabelText(/email/i), { target: { value: 'test@example.com' } });
    fireEvent.change(getByLabelText(/password/i), { target: { value: 'password123' } });
    fireEvent.click(getByText(/login/i));
    expect(mockOnSubmit).toHaveBeenCalledWith({ email: 'test@example.com', password: 'password123' });
    const errorMessage = getByText(/invalid credentials/i);
    expect(errorMessage).toBeInTheDocument();
  });
});
