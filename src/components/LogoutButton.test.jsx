import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LogoutButton from '../LogoutButton';

jest.mock('../hooks/useAuth', () => ({
  useAuth: jest.fn(),
}));

describe('LogoutButton', () => {
  beforeEach(() => {
    useAuth.mockReturnValue({
      login: jest.fn(),
      logout: jest.fn(),
    });
  });

  it('calls logout on button click', async () => {
    const user = userEvent.setup();
    render(<LogoutButton />);
    await user.click(screen.getByRole('button', { name: /logout/i }));
    expect(useAuth().logout).toHaveBeenCalled();
  });
});
