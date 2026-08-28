import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ProfileScreen } from './ProfileScreen';
import { initialProfile, toProfileFields } from './profile';

const fields = toProfileFields(initialProfile);

describe('ProfileScreen', () => {
  it('marks optional fields and hides empty values', () => {
    render(<ProfileScreen fields={fields} onEdit={vi.fn()} />);

    expect(
      screen.getByRole('button', { name: 'Edit Birthday (optional)' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Michael Smith')).toBeInTheDocument();
  });

  it('reports the field the user chose to edit', async () => {
    const user = userEvent.setup();
    const onEdit = vi.fn();
    render(<ProfileScreen fields={fields} onEdit={onEdit} />);

    await user.click(
      screen.getByRole('button', { name: 'Edit Name, Michael Smith' }),
    );

    expect(onEdit).toHaveBeenCalledExactlyOnceWith('name');
  });

  it('moves focus to the requested row', () => {
    render(
      <ProfileScreen
        fields={fields}
        onEdit={vi.fn()}
        focusFieldId="postalCode"
      />,
    );

    expect(
      screen.getByRole('button', { name: 'Edit Postal code (optional)' }),
    ).toHaveFocus();
  });
});
