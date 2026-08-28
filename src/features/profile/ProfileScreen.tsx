import { useEffect, useRef } from 'react';
import { fieldLabel, type ProfileField, type ProfileFieldId } from './profile';
import './profile.css';

export interface ProfileScreenProps {
  fields: ProfileField[];
  onEdit: (id: ProfileFieldId) => void;
  /** Field row that should receive focus, e.g. after returning from an editor. */
  focusFieldId?: ProfileFieldId | null;
}

export function ProfileScreen({
  fields,
  onEdit,
  focusFieldId = null,
}: ProfileScreenProps) {
  const rowRefs = useRef(new Map<ProfileFieldId, HTMLButtonElement>());

  useEffect(() => {
    if (focusFieldId) {
      rowRefs.current.get(focusFieldId)?.focus();
    }
  }, [focusFieldId]);

  return (
    <div className="screen">
      <header className="screen-header">
        <h1>Profile</h1>
      </header>
      <ul className="field-list">
        {fields.map((field) => (
          <li key={field.id}>
            <button
              type="button"
              className="field-row"
              ref={(element) => {
                if (element) {
                  rowRefs.current.set(field.id, element);
                } else {
                  rowRefs.current.delete(field.id);
                }
              }}
              onClick={() => onEdit(field.id)}
              aria-label={
                field.value
                  ? `Edit ${fieldLabel(field)}, ${field.value}`
                  : `Edit ${fieldLabel(field)}`
              }
            >
              <span className="field-text">
                <span className="field-label">{fieldLabel(field)}</span>
                {field.value ? (
                  <span className="field-value">{field.value}</span>
                ) : null}
              </span>
              <span className="field-chevron" aria-hidden="true">
                &rsaquo;
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
