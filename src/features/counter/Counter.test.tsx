import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Counter } from './Counter';

describe('Counter', () => {
  it('renders the label and initial value', () => {
    render(<Counter label="Visits" initialCount={3} />);

    expect(
      screen.getByRole('heading', { name: 'Visits', level: 2 }),
    ).toBeInTheDocument();
    expect(screen.getByText('Current value:')).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('3');
  });

  it('increments, decrements and resets by the configured step', async () => {
    const user = userEvent.setup();
    render(<Counter label="Visits" initialCount={0} step={2} />);
    const value = screen.getByRole('status');

    await user.click(screen.getByRole('button', { name: 'Increment' }));
    expect(value).toHaveTextContent('2');

    await user.click(screen.getByRole('button', { name: 'Decrement' }));
    expect(value).toHaveTextContent('0');

    await user.click(screen.getByRole('button', { name: 'Increment' }));
    await user.click(screen.getByRole('button', { name: 'Reset' }));
    expect(value).toHaveTextContent('0');
  });
});
