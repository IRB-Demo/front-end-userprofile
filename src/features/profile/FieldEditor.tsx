import { useId, useState } from 'react';
import { fieldLabel, type ProfileField } from './profile';
import './profile.css';

export interface FieldEditorProps {
  field: ProfileField;
  onCancel: () => void;
  onSubmit: (value: string) => void;
}

export function FieldEditor({ field, onCancel, onSubmit }: FieldEditorProps) {
  const [value, setValue] = useState(field.value);
  const inputId = useId();
  const headingId = useId();

  return (
    <div
      className="screen screen-dialog"
      role="dialog"
      aria-labelledby={headingId}
      aria-modal="true"
    >
      <header className="screen-header">
        <h1 id={headingId}>{field.label}</h1>
        <button type="button" className="icon-button" onClick={onCancel}>
          <span aria-hidden="true">&times;</span>
          <span className="visually-hidden">Close</span>
        </button>
      </header>

      <form
        className="field-form"
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit(value.trim());
        }}
      >
        <label className="phone-label" htmlFor={inputId}>
          {fieldLabel(field)}
        </label>
        <input
          id={inputId}
          className="text-input"
          type={field.inputType}
          value={value}
          onChange={(event) => setValue(event.target.value)}
        />
        <button type="submit" className="pill-button">
          Save
        </button>
      </form>
    </div>
  );
}
