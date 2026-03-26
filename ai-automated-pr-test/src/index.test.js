import React from 'react';
import { render } from '@testing-library/react';
import App from './index';

test('renders app component', () => {
  render(<App />);
  const appElement = screen.getByText(/app/i);
  expect(appElement).toBeInTheDocument();
});
