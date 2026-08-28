import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { PhoneNumberEditor } from './PhoneNumberEditor';

describe('PhoneNumberEditor', () => {
  it('disables both channels until enough digits are entered', async () => {
    const user = userEvent.setup();
    render(
      <PhoneNumberEditor
        initialValue=""
        onCancel={vi.fn()}
        onSubmit={vi.fn()}
      />,
    );

    const whatsapp = screen.getByRole('button', { name: 'Send via WhatsApp' });
    const sms = screen.getByRole('button', { name: 'Send via SMS' });
    expect(whatsapp).toBeDisabled();
    expect(sms).toBeDisabled();
    expect(
      screen.getByText('Enter at least 7 digits to continue.'),
    ).toBeInTheDocument();

    for (const digit of '800219') {
      await user.click(screen.getByRole('button', { name: digit }));
    }
    expect(whatsapp).toBeDisabled();

    await user.click(screen.getByRole('button', { name: '3' }));
    expect(whatsapp).toBeEnabled();
    expect(sms).toBeEnabled();
  });

  it('appends keypad digits, removes them with backspace and clears the field', async () => {
    const user = userEvent.setup();
    render(
      <PhoneNumberEditor
        initialValue="42"
        onCancel={vi.fn()}
        onSubmit={vi.fn()}
      />,
    );
    const input = screen.getByRole('textbox', { name: 'Phone number' });

    await user.click(screen.getByRole('button', { name: '7' }));
    expect(input).toHaveValue('427');

    await user.click(screen.getByRole('button', { name: 'Backspace' }));
    expect(input).toHaveValue('42');

    await user.click(
      screen.getByRole('button', { name: 'Clear phone number' }),
    );
    expect(input).toHaveValue('');
  });

  it('submits the entered number with the chosen channel', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(
      <PhoneNumberEditor
        initialValue="800-219-3010"
        onCancel={vi.fn()}
        onSubmit={onSubmit}
      />,
    );

    await user.selectOptions(
      screen.getByRole('combobox', { name: 'Country calling code' }),
      '+44',
    );
    await user.click(screen.getByRole('button', { name: 'Send via WhatsApp' }));

    expect(onSubmit).toHaveBeenCalledExactlyOnceWith(
      '800-219-3010',
      'whatsapp',
    );
  });

  it('cancels without submitting', async () => {
    const user = userEvent.setup();
    const onCancel = vi.fn();
    const onSubmit = vi.fn();
    render(
      <PhoneNumberEditor
        initialValue="800-219-3010"
        onCancel={onCancel}
        onSubmit={onSubmit}
      />,
    );

    await user.click(screen.getByRole('button', { name: 'Close' }));

    expect(onCancel).toHaveBeenCalledOnce();
    expect(onSubmit).not.toHaveBeenCalled();
  });
});
