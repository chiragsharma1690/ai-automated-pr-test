import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import LoginPage from '../components/LoginPage';

describe('LoginPage', () => {
  it('should handle successful login', async () => {
    render(<LoginPage />);
    const emailInput = screen.getByLabelText(/email/i);
    const passwordInput = screen.getByLabelText(/password/i);
    const submitButton = screen.getByText(/login/i);

    fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
    fireEvent.change(passwordInput, { target: { value: 'password' } });
    fireEvent.click(submitButton);

    expect(screen.getByText('Is Authenticated: Yes')).toBeInTheDocument();
    expect(screen.getByText('User Email: test@example.com')).toBeInTheDocument();
  });

  it('should handle invalid credentials', async () => {
    render(<LoginPage />);
    const emailInput = screen.getByLabelText(/email/i);
    const passwordInput = screen.getByLabelText(/password/i);
    const submitButton = screen.getByText(/login/i);

    fireEvent.change(emailInput, { target: { value: 'invalid@example.com' } });
    fireEvent.change(passwordInput, { target: { value: 'wrongpassword' } });
    fireEvent.click(submitButton);

    expect(screen.getByText('Is Authenticated: No')).toBeInTheDocument();
    expect(screen.getByText('User Email: None')).toBeInTheDocument();
  });

  it('should handle empty fields', async () => {
    render(<LoginPage />);
    const emailInput = screen.getByLabelText(/email/i);
    const passwordInput = screen.getByLabelText(/password/i);
    const submitButton = screen.getByText(/login/i);

    fireEvent.change(emailInput, { target: { value: '' } });
    fireEvent.change(passwordInput, { target: { value: '' } });
    fireEvent.click(submitButton);

    expect(screen.getByText('Is Authenticated: No')).toBeInTheDocument();
    expect(screen.getByText('User Email: None')).toBeInTheDocument();
  });
});
