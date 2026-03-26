import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import LoginPage from '../LoginPage';

describe('LoginPage', () => {
  it('renders correctly', () => {
    const { getByText } = render(<LoginPage />);
    expect(getByText(/login/i)).toBeInTheDocument();
  });

  it('handles login submission', async () => {
    const mockLogin = jest.fn();
    const { getByLabelText, getByText } = render(<LoginPage onLogin={mockLogin} />);
    fireEvent.change(getByLabelText(/username/i), { target: { value: 'testuser' } });
    fireEvent.change(getByLabelText(/password/i), { target: { value: 'testpass' } });
    fireEvent.click(getByText(/login/i));
    expect(mockLogin).toHaveBeenCalledWith('testuser', 'testpass');
  });
});
