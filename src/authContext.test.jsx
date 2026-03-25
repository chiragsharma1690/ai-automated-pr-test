import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import AuthContext from './authContext';

describe('AuthContext', () => {
  it('should provide authentication context', () => {
    const { getByText } = render(
      <AuthContext.Provider value={{ isAuthenticated: true }}>
        <div>Authenticated</div>
      </AuthContext.Provider>
    );
    expect(getByText('Authenticated')).toBeInTheDocument();
  });

  it('should handle logout functionality', () => {
    const mockLogout = jest.fn();
    const { getByText } = render(
      <AuthContext.Provider value={{ isAuthenticated: true, logout: mockLogout }}>
        <button data-testid="logout-button">Logout</button>
      </AuthContext.Provider>
    );
    fireEvent.click(getByText('Logout'));
    expect(mockLogout).toHaveBeenCalled();
  });
});
//