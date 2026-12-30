import React, { useEffect, useRef, useState } from 'react';
import { Button, Field, Input, Notice, Overlay } from './ui';
import { Icon } from './icons';
import { confirmDialog } from './dialogs';

/*
 * Add or edit form in a dialog. Children are Fields; put them in FormGrid for two columns.
 * `saving` locks the buttons, `error` is the reason the last save failed.
 * `dirty` overrides automatic tracking of edits to guard against accidental dismissal.
 */
export function FormDialog({ title, onSubmit, onClose, submitText = 'Save', saving, submitDisabled, error, wide, dirty, children }) {
  const [edited, setEdited] = useState(false);
  const confirmingRef = useRef(false);
  const isDirty = dirty ?? edited;

  const close = async () => {
    if (saving || confirmingRef.current) return;
    if (isDirty) {
      confirmingRef.current = true;
      try {
        const discard = await confirmDialog({
          title: 'Discard unsaved changes?',
          text: 'Changes made in this form will not be saved.',
          confirmText: 'Discard',
          cancelText: 'Keep editing',
          destructive: true,
        });
        if (!discard) return;
      } finally {
        confirmingRef.current = false;
      }
    }
    onClose();
  };

  const markEdited = () => { if (!saving && !edited) setEdited(true); };

  return (
    <Overlay label={title} onClose={close} center className={`ds-dialog ${wide ? '' : 'ds-dialog-form'}`}>
      <form
        className="ds-form"
        onInput={markEdited}
        onChange={markEdited}
        onSubmit={(event) => { event.preventDefault(); onSubmit(event); }}
      >
        <div className="ds-dialog-head">
          <h2 className="ds-heading">{title}</h2>
          <Button size="icon" disabled={saving} onClick={close} aria-label="Close"><Icon name="close" size={18} /></Button>
        </div>
        <div className="ds-form-body">
          {error && <Notice>{error}</Notice>}
          {children}
        </div>
        <div className="ds-form-foot">
          <Button disabled={saving} onClick={close}>Cancel</Button>
          <Button type="submit" variant="main" loading={saving} disabled={submitDisabled}>{submitText}</Button>
        </div>
      </form>
    </Overlay>
  );
}

export function FormGrid({ children }) {
  return <div className="ds-form-grid">{children}</div>;
}

// Save actions of a page, in view while the page scrolls. The last child of Main.
export function SaveBar({ children }) {
  return <div className="ds-save-bar">{children}</div>;
}

// One file. onChange gets the File, or null when the choice is cleared. Set `file` to null to empty the field.
export function FileField({ label, file, onChange, hint, error, ...props }) {
  const ref = useRef(null);
  useEffect(() => { if (!file && ref.current) ref.current.value = ''; }, [file]);
  return (
    <Field label={label} hint={hint} error={error}>
      <Input ref={ref} type="file" className="ds-file-input" onChange={(event) => onChange(event.target.files?.[0] || null)} {...props} />
    </Field>
  );
}
