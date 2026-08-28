export const profileFieldIds = [
  'name',
  'phoneNumber',
  'email',
  'birthday',
  'postalCode',
] as const;

export type ProfileFieldId = (typeof profileFieldIds)[number];

export interface ProfileField {
  id: ProfileFieldId;
  label: string;
  value: string;
  optional: boolean;
  inputType: 'text' | 'tel' | 'email' | 'date';
}

export type Profile = Record<ProfileFieldId, string>;

export const initialProfile: Profile = {
  name: 'Michael Smith',
  phoneNumber: '800-219-3010',
  email: '',
  birthday: '',
  postalCode: '',
};

const fieldDefinitions: Record<
  ProfileFieldId,
  Pick<ProfileField, 'label' | 'optional' | 'inputType'>
> = {
  name: { label: 'Name', optional: false, inputType: 'text' },
  phoneNumber: { label: 'Phone number', optional: false, inputType: 'tel' },
  email: { label: 'Email', optional: true, inputType: 'email' },
  birthday: { label: 'Birthday', optional: true, inputType: 'date' },
  postalCode: { label: 'Postal code', optional: true, inputType: 'text' },
};

export function toProfileFields(profile: Profile): ProfileField[] {
  return profileFieldIds.map((id) => ({
    id,
    value: profile[id],
    ...fieldDefinitions[id],
  }));
}

export function fieldLabel(field: ProfileField): string {
  return field.optional ? `${field.label} (optional)` : field.label;
}
