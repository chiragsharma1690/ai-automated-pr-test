import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import LogoutButton from './LogoutButton';

test('renders logout button', () => {
  render(<LogoutButton />);
  const button = screen.getByText(/logout/i);
  expect(button).toBeInTheDocument();
});

test('handles click event', () => {
  const handleClick = jest.fn();

  render(<LogoutButton onClick={handleClick} />);
  fireEvent.click(screen.getByText(/logout/i));

  expect(handleClick).toHaveBeenCalledTimes(1);
});
