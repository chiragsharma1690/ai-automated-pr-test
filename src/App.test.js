import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders app component', () => {
  render(<App />);
  const title = screen.getByText(/welcome to the app/i);

  expect(title).toBeInTheDocument();
});
