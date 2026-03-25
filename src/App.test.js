import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

describe('App Component', () => {
  it('renders correctly', () => {
    render(<App />);
    expect(screen.getByText(/welcome/i)).toBeInTheDocument();
  });

  it('navigates to dashboard on login success', () => {
    const mockLogin = jest.fn().mockResolvedValue({ token: 'testtoken' });
    render(<App onLogin={mockLogin} />);
    fireEvent.click(screen.getByText(/login/i));
    expect(mockLogin).toHaveBeenCalled();
    expect(screen.getByText(/dashboard/i)).toBeInTheDocument();
  });

  it('navigates to login on logout', () => {
    const mockLogout = jest.fn();
    render(<App onLogout={mockLogout} />);
    fireEvent.click(screen.getByText(/logout/i));
    expect(mockLogout).toHaveBeenCalled();
    expect(screen.getByText(/login/i)).toBeInTheDocument();
  });
});
