import React from 'react';
import { renderHook } from '@testing-library/react-hooks';
import useAuth from '../hooks/useAuth';

describe('useAuth', () => {
  it('returns auth context values', () => {
    const mockAuth = { isAuthenticated: true, user: { name: 'testuser' }, login: jest.fn(), logout: jest.fn() };
    const { result } = renderHook(() => useAuth());
    expect(result.current).toEqual(mockAuth);
  });
});
