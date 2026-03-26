import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import AuthProvider from './authContext';

test('provides authentication context', () => {
  const TestComponent = () => {
    const { isAuthenticated, login, logout } = React.useContext(AuthProvider);

    return (
      <div>
        <p>Is Authenticated: {isAuthenticated ? 'Yes' : 'No'}</p>
        <button onClick={login}>Login</button>
        <button onClick={logout}>Logout</button>
      </div>
    );
  };

  render(
    <AuthProvider>
      <TestComponent />
    </AuthProvider>
  );

  expect(screen.getByText('Is Authenticated: No')).toBeInTheDocument();
  fireEvent.click(screen.getByText('Login'));
  expect(screen.getByText('Is Authenticated: Yes')).toBeInTheDocument();
  fireEvent.click(screen.getByText('Logout'));
  expect(screen.getByText('Is Authenticated: No')).toBeInTheDocument();
});
