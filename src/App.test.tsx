import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

// WebGL scenes need a real browser; keep this test focused on mode navigation.
jest.mock('./components/control/Canvas', () => () => <div>Control scene</div>);
jest.mock('./components/random/Canvas', () => () => <div>Random scene</div>);

test('switches between control and random modes', () => {
  render(<App />);
  expect(screen.getByText('Control scene')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'RANDOM CLICK' }));
  expect(screen.getByText('Random scene')).toBeInTheDocument();
  expect(screen.queryByText('Control scene')).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'CONTROL' }));
  expect(screen.getByText('Control scene')).toBeInTheDocument();
  expect(screen.queryByText('Random scene')).not.toBeInTheDocument();
});
