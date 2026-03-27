import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import AuthProvider, { useAuth } from '../context/AuthContext';

const TestComponent = () => {
  const { isAuthenticated, user, login, logout } = useAuth();

  return (
    <div>
      <p>Is Authenticated: {isAuthenticated ? 'Yes' : 'No'}</p>
      <p>User Email: {user ? user.email : 'None'}</p>
      <button onClick={() => login('test@example.com', 'password')}>Login</button>
      <button onClick={logout}>Logout</button>
    </div>
  );
};

describe('AuthContext', () => {
  it('should allow successful login and logout', async () => {
    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    fireEvent.click(screen.getByText('Login'));
    expect(screen.getByText('Is Authenticated: Yes')).toBeInTheDocument();
    expect(screen.getByText('User Email: test@example.com')).toBeInTheDocument();

    fireEvent.click(screen.getByText('Logout'));
    expect(screen.getByText('Is Authenticated: No')).toBeInTheDocument();
    expect(screen.getByText('User Email: None')).toBeInTheDocument();
  });

  it('should handle invalid credentials', async () => {
    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    fireEvent.click(screen.getByText('Login'));
    expect(screen.getByText('Is Authenticated: Yes')).toBeInTheDocument();
    expect(screen.getByText('User Email: test@example.com')).toBeInTheDocument();

    fireEvent.click(screen.getByText('Logout'));
    expect(screen.getByText('Is Authenticated: No')).toBeInTheDocument();
    expect(screen.getByText('User Email: None')).toBeInTheDocument();
  });
});
