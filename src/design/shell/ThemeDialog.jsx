import React, { useEffect, useRef, useState } from 'react';
import { FormDialog, FormGrid } from '../form';
import { Button, Field, Input } from '../ui';
import { applyTheme, DEFAULT_THEME } from '../theme';

// onSave is the host's persistence callback. Reject to show an error.
export function ThemeDialog({ theme, onSave, onClose }) {
  const [draft, setDraft] = useState(theme || DEFAULT_THEME);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const saved = useRef(theme || null);
  useEffect(() => () => applyTheme(saved.current), []);

  const change = (key) => (event) => {
    const next = { ...draft, [key]: event.target.value };
    setDraft(next);
    applyTheme(next);
  };
  const submit = async (value) => {
    setSaving(true);
    setError('');
    try {
      await onSave(value);
      saved.current = value;
      applyTheme(value);
      onClose();
    } catch {
      setError('Could not save colors');
    } finally {
      setSaving(false);
    }
  };

  return (
    <FormDialog title="Theme colors" onClose={onClose} onSubmit={() => submit(draft)} saving={saving} error={error}>
      <FormGrid>
        <Field label="Primary color">
          <Input type="color" className="ds-color" value={draft.primary} disabled={saving} onChange={change('primary')} />
        </Field>
        <Field label="Secondary color">
          <Input type="color" className="ds-color" value={draft.secondary} disabled={saving} onChange={change('secondary')} />
        </Field>
      </FormGrid>
      <div><Button disabled={saving} onClick={() => submit(null)}>Reset to default</Button></div>
    </FormDialog>
  );
}
