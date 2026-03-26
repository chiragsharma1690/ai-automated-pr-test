import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react';
import { Provider } from '../context/AuthContext';
import LoginPage from './LoginPage';

describe('LoginPage', () => {
  it('renders the login form and handles submission', async () => {
    const mockLogin = jest.fn();
    const { getByLabelText, getByText, getByRole } = render(
      <Provider>
        <LoginPage />
      </Provider>
    );

    fireEvent.change(getByLabelText(/email/i), { target: { value: 'example@example.com' } });
    fireEvent.change(getByLabelText(/password/i), { target: { value: 'password' } });
    fireEvent.click(getByText('Login'));

    await waitFor(() => {
      expect(mockLogin).toHaveBeenCalledWith('example@example.com', 'password');
    });
  });

  it('displays validation errors for empty fields', async () => {
    const { getByLabelText, getByText } = render(
      <Provider>
        <LoginPage />
      </Provider>
    );

    fireEvent.click(getByText('Login'));

    await waitFor(() => {
      expect(getByLabelText(/email/i).closest('.form-input').classList.contains('border-red-500')).toBe(true);
      expect(getByLabelText(/password/i).closest('.form-input').classList.contains('border-red-500')).toBe(true);
    });
  });

  it('displays validation error for invalid email', async () => {
    const { getByLabelText, getByText } = render(
      <Provider>
        <LoginPage />
      </Provider>
    );

    fireEvent.change(getByLabelText(/email/i), { target: { value: 'invalid-email' } });
    fireEvent.click(getByText('Login'));

    await waitFor(() => {
      expect(getByLabelText(/email/i).closest('.form-input').classList.contains('border-red-500')).toBe(true);
    });
  });
});
