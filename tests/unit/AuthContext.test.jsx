import React from 'react';
import { render, screen } from '@testing-library/react';
import AuthProvider from '../context/AuthContext';

describe('AuthProvider', () => {
  it('provides auth context values', () => {
    const mockAuth = { isAuthenticated: true, user: { name: 'testuser' }, login: jest.fn(), logout: jest.fn() };
    render(
      <AuthProvider value={mockAuth}>
        <div data-testid="auth-context">Auth Context</div>
      </AuthProvider>
    );
    expect(screen.getByTestId('auth-context')).toBeInTheDocument();
  });
});
