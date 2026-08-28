import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('App', () => {
  it('renders the page heading and the counter feature', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { name: 'Front-End User Profile', level: 1 }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Interactions', level: 2 }),
    ).toBeInTheDocument();
  });
});
