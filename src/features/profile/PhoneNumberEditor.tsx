import { useId, useState } from 'react';
import { Keypad } from './Keypad';
import {
  dialCodes,
  isSubmittablePhoneNumber,
  minPhoneDigits,
  type VerificationChannel,
} from './phone';
import './profile.css';

export interface PhoneNumberEditorProps {
  initialValue: string;
  onCancel: () => void;
  onSubmit: (phoneNumber: string, channel: VerificationChannel) => void;
}

export function PhoneNumberEditor({
  initialValue,
  onCancel,
  onSubmit,
}: PhoneNumberEditorProps) {
  const [dialCode, setDialCode] = useState(dialCodes[0]!.code);
  const [phoneNumber, setPhoneNumber] = useState(initialValue);
  const inputId = useId();
  const dialCodeId = useId();

  const canSubmit = isSubmittablePhoneNumber(phoneNumber);

  return (
    <div
      className="screen screen-dialog"
      role="dialog"
      aria-labelledby="phone-editor-heading"
      aria-modal="true"
    >
      <header className="screen-header">
        <h1 id="phone-editor-heading">Phone number</h1>
        <button type="button" className="icon-button" onClick={onCancel}>
          <span aria-hidden="true">&times;</span>
          <span className="visually-hidden">Close</span>
        </button>
      </header>

      <p className="screen-description">
        We&rsquo;ll send you a verification code to secure your account.
        Standard message and data rates may apply.
      </p>

      <div className="phone-field">
        <label className="visually-hidden" htmlFor={dialCodeId}>
          Country calling code
        </label>
        <select
          id={dialCodeId}
          className="dial-code"
          value={dialCode}
          onChange={(event) => setDialCode(event.target.value)}
        >
          {dialCodes.map((option) => (
            <option key={option.code} value={option.code}>
              {option.flag} {option.code} {option.country}
            </option>
          ))}
        </select>

        <span className="phone-input-wrapper">
          <label className="phone-label" htmlFor={inputId}>
            Phone number
          </label>
          <input
            id={inputId}
            className="phone-input"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            value={phoneNumber}
            onChange={(event) => setPhoneNumber(event.target.value)}
          />
        </span>

        <button
          type="button"
          className="icon-button clear-button"
          onClick={() => setPhoneNumber('')}
        >
          <span aria-hidden="true">&otimes;</span>
          <span className="visually-hidden">Clear phone number</span>
        </button>
      </div>

      <p className="phone-hint" aria-live="polite">
        {canSubmit
          ? `Ready to verify ${dialCode} ${phoneNumber}`
          : `Enter at least ${minPhoneDigits} digits to continue.`}
      </p>

      <div className="channel-actions">
        <button
          type="button"
          className="pill-button"
          disabled={!canSubmit}
          onClick={() => onSubmit(phoneNumber, 'whatsapp')}
        >
          Send via WhatsApp
        </button>
        <button
          type="button"
          className="pill-button pill-button-muted"
          disabled={!canSubmit}
          onClick={() => onSubmit(phoneNumber, 'sms')}
        >
          Send via SMS
        </button>
      </div>

      <Keypad
        onDigit={(digit) => setPhoneNumber((current) => current + digit)}
        onBackspace={() => setPhoneNumber((current) => current.slice(0, -1))}
      />
    </div>
  );
}
