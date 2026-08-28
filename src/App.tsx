import { useState } from 'react';
import { FieldEditor } from './features/profile/FieldEditor';
import { PhoneNumberEditor } from './features/profile/PhoneNumberEditor';
import { ProfileScreen } from './features/profile/ProfileScreen';
import {
  initialProfile,
  toProfileFields,
  type Profile,
  type ProfileFieldId,
} from './features/profile/profile';

export default function App() {
  const [profile, setProfile] = useState<Profile>(initialProfile);
  const [editingId, setEditingId] = useState<ProfileFieldId | null>(null);
  const [lastEditedId, setLastEditedId] = useState<ProfileFieldId | null>(null);

  const fields = toProfileFields(profile);
  const editingField = fields.find((field) => field.id === editingId);

  function closeEditor(id: ProfileFieldId) {
    setEditingId(null);
    setLastEditedId(id);
  }

  function saveField(id: ProfileFieldId, value: string) {
    setProfile((current) => ({ ...current, [id]: value }));
    closeEditor(id);
  }

  if (editingField) {
    return (
      <main className="app">
        {editingField.id === 'phoneNumber' ? (
          <PhoneNumberEditor
            initialValue={editingField.value}
            onCancel={() => closeEditor(editingField.id)}
            onSubmit={(phoneNumber) => saveField('phoneNumber', phoneNumber)}
          />
        ) : (
          <FieldEditor
            field={editingField}
            onCancel={() => closeEditor(editingField.id)}
            onSubmit={(value) => saveField(editingField.id, value)}
          />
        )}
      </main>
    );
  }

  return (
    <main className="app">
      <ProfileScreen
        fields={fields}
        focusFieldId={lastEditedId}
        onEdit={(id) => {
          setLastEditedId(null);
          setEditingId(id);
        }}
      />
    </main>
  );
}
