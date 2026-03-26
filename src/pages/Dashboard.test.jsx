import React from 'react';
import { render, waitFor } from '@testing-library/react';
import { Provider } from '../context/AuthContext';
import Dashboard from './Dashboard';

describe('Dashboard', () => {
  it('renders the dashboard and shows logout button', async () => {
    const mockLogout = jest.fn();
    const { getByText, getByRole } = render(
      <Provider>
        <Dashboard />
      </Provider>
    );

    await waitFor(() => {
      expect(getByText(/welcome/i)).toBeInTheDocument();
      expect(getByRole('button', { name: /logout/i })).toBeInTheDocument();
    });
  });

  it('logs out the user and redirects to login page', async () => {
    const mockLogout = jest.fn();
    const { getByText, getByRole } = render(
      <Provider>
        <Dashboard />
      </Provider>
    );

    fireEvent.click(getByRole('button', { name: /logout/i }));

    await waitFor(() => {
      expect(mockLogout).toHaveBeenCalled();
      // Assuming the login page is at '/login'
      expect(window.location.pathname).toBe('/login');
    });
  });
});
