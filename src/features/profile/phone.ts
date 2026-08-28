export interface DialCode {
  code: string;
  country: string;
  flag: string;
}

export const dialCodes: DialCode[] = [
  { code: '+43', country: 'Austria', flag: '\u{1F1E6}\u{1F1F9}' },
  { code: '+1', country: 'United States', flag: '\u{1F1FA}\u{1F1F8}' },
  { code: '+44', country: 'United Kingdom', flag: '\u{1F1EC}\u{1F1E7}' },
  { code: '+49', country: 'Germany', flag: '\u{1F1E9}\u{1F1EA}' },
  { code: '+91', country: 'India', flag: '\u{1F1EE}\u{1F1F3}' },
];

export const minPhoneDigits = 7;

export type VerificationChannel = 'whatsapp' | 'sms';

export function phoneDigits(value: string): string {
  return value.replace(/\D/g, '');
}

export function isSubmittablePhoneNumber(value: string): boolean {
  return phoneDigits(value).length >= minPhoneDigits;
}
