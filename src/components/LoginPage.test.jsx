import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LoginPage from '../LoginPage';

jest.mock('../hooks/useAuth', () => ({
  useAuth: jest.fn(),
}));

describe('LoginPage', () => {
  beforeEach(() => {
    useAuth.mockReturnValue({
      login: jest.fn(),
      logout: jest.fn(),
    });
  });

  it('renders the form with email and password inputs', () => {
    render(<LoginPage />);
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument();
  });

  it('calls login on form submission with valid credentials', async () => {
    const user = userEvent.setup();
    render(<LoginPage />);
    await user.type(screen.getByLabelText(/email/i), 'test@example.com');
    await user.type(screen.getByLabelText(/password/i), 'password');
    await user.click(screen.getByRole('button', { name: /login/i }));
    expect(useAuth().login).toHaveBeenCalledWith('test@example.com', 'password');
  });

  it('displays error message for invalid credentials', async () => {
    const user = userEvent.setup();
    render(<LoginPage />);
    await user.type(screen.getByLabelText(/email/i), 'invalid@example.com');
    await user.type(screen.getByLabelText(/password/i), 'wrong-password');
    await user.click(screen.getByRole('button', { name: /login/i }));
    expect(useAuth().login).toHaveBeenCalledWith('invalid@example.com', 'wrong-password');
    expect(await screen.findByText(/Invalid credentials/)).toBeInTheDocument();
  });
});
