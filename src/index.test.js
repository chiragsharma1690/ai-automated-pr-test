import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './index';

test('renders index component', () => {
  render(<App />);
  const title = screen.getByText(/welcome to the app/i);

  expect(title).toBeInTheDocument();
});
