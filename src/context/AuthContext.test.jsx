import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import AuthProvider, { useAuth } from './AuthContext';

describe('AuthProvider', () => {
  it('provides the auth state and functions to child components', () => {
    const mockUser = { email: 'test@example.com' };
    const mockLogin = jest.fn();
    const mockLogout = jest.fn();

    function TestComponent() {
      const { user, login, logout } = useAuth();
      return (
        <div>
          <p>User: {user ? user.email : 'Not logged in'}</p>
          <button onClick={login}>Login</button>
          <button onClick={logout}>Logout</button>
        </div>
      );
    }

    render(
      <AuthProvider initialUser={mockUser} login={mockLogin} logout={mockLogout}>
        <TestComponent />
      </AuthProvider>
    );

    expect(getByText(/user: test@example.com/i)).toBeInTheDocument();
    fireEvent.click(getByText(/logout/i));
    expect(mockLogout).toHaveBeenCalled();
  });
});
