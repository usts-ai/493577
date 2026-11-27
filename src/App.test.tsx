import React from 'react';
import { render } from '@testing-library/react';
import App from './App';

test('renders Pepites brand', () => {
  const { getAllByText } = render(<App />);
  expect(getAllByText(/Pépites/i).length).toBeGreaterThan(0);
});
