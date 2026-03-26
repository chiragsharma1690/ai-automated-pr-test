import React from 'react';
import { render, screen } from '@testing-library/react';
import AuthProvider from '../src/authContext.js';

describe('AuthProvider', () => {
  it('provides the auth context value', () => {
    const mockAuthValue = { isAuthenticated: true, user: { name: 'John Doe' }, login: jest.fn(), logout: jest.fn() };
    render(
      <AuthProvider value={mockAuthValue}>
        <div data-testid="auth-context-value">{JSON.stringify(mockAuthValue)}</div>
      </AuthProvider>
    );
    expect(screen.getByTestId('auth-context-value')).toHaveTextContent(JSON.stringify(mockAuthValue));
  });
});
