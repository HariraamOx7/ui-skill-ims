import React from 'react';
import { Button, EmptyState, Loader, Overlay } from './ui';
import { Icon } from './icons';

export function RecordDrawer({ label, header, onClose, children }) {
  return (
    <Overlay label={label} onClose={onClose} className="ds-drawer">
      <div className="ds-dialog-head">
        {header}
        <Button size="icon" onClick={onClose} aria-label="Close"><Icon name="close" size={18} /></Button>
      </div>
      {children}
    </Overlay>
  );
}

export function RecordSection({ title, action, children }) {
  return (
    <section className="ds-section">
      <div className="ds-toolbar">
        <h2 className="ds-heading">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

// Every field of one entry. facts: [{ id, label, value }]
export function Facts({ number, facts }) {
  return (
    <article className="ds-record">
      <span className="ds-muted">{number}</span>
      <dl className="ds-facts">
        {facts.map((fact) => (
          <div key={fact.id}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}

// type: 'pdf', 'image' or anything else for no preview. fileName: name of the downloaded copy.
export function FileViewer({ title, source, type, fileName, loading, onClose }) {
  let preview;
  if (loading) preview = <Loader variant="page" label="Loading document" />;
  else if (type === 'pdf') preview = <iframe src={source} title={title} className="ds-file-pdf" />;
  else if (type === 'image') preview = <img src={source} alt={title} className="ds-file-image" />;
  else preview = <EmptyState title="No preview for this file type">Download it to open it.</EmptyState>;

  return (
    <Overlay label={title} onClose={onClose} center className="ds-dialog">
      <div className="ds-dialog-head">
        <h2 className="ds-heading truncate">{title}</h2>
        <div className="ds-row ds-row-fixed">
          <a className="ds-btn ds-btn-line" href={source} target="_blank" rel="noopener noreferrer">
            <Icon name="external" /> New tab
          </a>
          <a className="ds-btn ds-btn-line" href={source} download={fileName || true}>
            <Icon name="download" /> Download
          </a>
          <Button size="icon" onClick={onClose} aria-label="Close"><Icon name="close" size={18} /></Button>
        </div>
      </div>
      <div className="ds-dialog-body">{preview}</div>
    </Overlay>
  );
}
