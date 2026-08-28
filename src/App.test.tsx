import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('App', () => {
  it('renders the profile screen with every field row', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { name: 'Profile', level: 1 }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', {
        name: 'Edit Phone number, 800-219-3010',
      }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole('button')).toHaveLength(5);
  });

  it('opens the phone number editor from the profile row and returns on close', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(
      screen.getByRole('button', {
        name: 'Edit Phone number, 800-219-3010',
      }),
    );

    const dialog = screen.getByRole('dialog', { name: 'Phone number' });
    expect(dialog).toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: 'Phone number' })).toHaveValue(
      '800-219-3010',
    );

    await user.click(screen.getByRole('button', { name: 'Close' }));

    expect(
      screen.getByRole('heading', { name: 'Profile', level: 1 }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', {
        name: 'Edit Phone number, 800-219-3010',
      }),
    ).toHaveFocus();
  });

  it('saves a new phone number back onto the profile row', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(
      screen.getByRole('button', {
        name: 'Edit Phone number, 800-219-3010',
      }),
    );
    await user.click(
      screen.getByRole('button', { name: 'Clear phone number' }),
    );
    for (const digit of '5551234') {
      await user.click(screen.getByRole('button', { name: digit }));
    }
    await user.click(screen.getByRole('button', { name: 'Send via SMS' }));

    expect(
      screen.getByRole('button', { name: 'Edit Phone number, 5551234' }),
    ).toBeInTheDocument();
  });

  it('edits an optional field through the generic editor', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(
      screen.getByRole('button', { name: 'Edit Email (optional)' }),
    );
    await user.type(
      screen.getByRole('textbox', { name: 'Email (optional)' }),
      'michael@example.com',
    );
    await user.click(screen.getByRole('button', { name: 'Save' }));

    expect(
      screen.getByRole('button', {
        name: 'Edit Email (optional), michael@example.com',
      }),
    ).toBeInTheDocument();
  });
});
