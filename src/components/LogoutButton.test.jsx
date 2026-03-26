import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import { Provider } from '../context/AuthContext';
import LogoutButton from './LogoutButton';

describe('LogoutButton', () => {
  it('calls the logout function when clicked', () => {
    const mockLogout = jest.fn();
    const { getByText } = render(
      <Provider>
        <LogoutButton />
      </Provider>
    );

    fireEvent.click(getByText('Logout'));

    expect(mockLogout).toHaveBeenCalled();
  });
});
