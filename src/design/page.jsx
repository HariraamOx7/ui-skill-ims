import React, { useState } from 'react';
import { useKit, readUiPreference, writeUiPreference } from '../KitProvider';
import { Button } from './ui';
import { Icon } from './icons';

export function Page({ children }) {
  return <div className="ds ds-page">{children}</div>;
}

export function Masthead({ title, children }) {
  return (
    <div className="ds-masthead">
      <h1 className="ds-title">{title}</h1>
      {children}
    </div>
  );
}

// Main search of a page. Children are the fields.
export function FilterBar({ onSubmit, onReset, busy, children }) {
  return (
    <form className="ds-fields" onSubmit={(event) => { event.preventDefault(); onSubmit(); }}>
      {children}
      <Button type="submit" variant="main" disabled={busy}><Icon name="search" /> Search</Button>
      <Button variant="ondark" disabled={busy} onClick={onReset}>Reset</Button>
    </form>
  );
}

// Index beside the content. A new contentKey starts the content at the top again.
export function Split({ index, contentKey, children }) {
  return (
    <div className="ds-split">
      {index}
      <div className="ds-main" key={contentKey}>{children}</div>
    </div>
  );
}

// groups: [{ label, items: [{ id, name, count, title }] }]. A group without a label sits at the top.
// A short ungrouped list is a row of tabs above the content. Longer or grouped
// lists are a side panel that can be hidden; the choice is remembered.
const MAX_TABS = 6;
const HIDDEN_KEY = 'ims-panel-hidden';

export function IndexNav({ label, groups, value, onChange, disabled }) {
  const { namespace } = useKit();
  const storageKey = `${HIDDEN_KEY}:${String(label || 'default').toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
  const [hidden, setHidden] = useState(() => readUiPreference(namespace, storageKey) === 'true');
  const tabs = groups.every((group) => !group.label)
    && groups.reduce((total, group) => total + group.items.length, 0) <= MAX_TABS;
  const collapsed = !tabs && hidden;
  const toggle = () => {
    writeUiPreference(namespace, storageKey, String(!hidden));
    setHidden(!hidden);
  };

  return (
    <div role="navigation" className={`ds-index ${tabs ? 'ds-index-tabs' : ''}`} data-collapsed={collapsed || undefined} aria-label={label}>
      {!tabs && (
        <button
          type="button"
          className="ds-index-toggle"
          aria-label={collapsed ? `Show ${label}` : `Hide ${label}`}
          aria-expanded={!collapsed}
          title={collapsed ? 'Show panel' : 'Hide panel'}
          onClick={toggle}
        >
          <Icon name={collapsed ? 'right' : 'left'} size={18} />
        </button>
      )}
      {!collapsed && groups.map((group) => {
        const items = group.items.map((item) => (
          <button
            key={item.id}
            type="button"
            className="ds-index-item"
            aria-current={item.id === value}
            disabled={disabled}
            title={item.title}
            onClick={() => { if (item.id !== value) onChange(item.id); }}
          >
            <span>{item.name}</span>
            {item.count !== undefined && <span>{item.count}</span>}
          </button>
        ));
        if (!group.label) return <React.Fragment key="top">{items}</React.Fragment>;
        return (
          <div key={group.label} className="ds-index-group">
            <h2 className="ds-index-label">{group.label}</h2>
            {items}
          </div>
        );
      })}
    </div>
  );
}

export function Toolbar({ title, children }) {
  return (
    <div className="ds-toolbar">
      <h2 className="ds-heading">{title}</h2>
      <div className="ds-row">{children}</div>
    </div>
  );
}

// Content of a page without an index beside it.
export function Main({ children }) {
  return <div className="ds-main">{children}</div>;
}

// figures: [{ label, value, detail }]. A figure that could not be loaded has the value null.
export function KeyFigures({ figures }) {
  return (
    <dl className="ds-figures">
      {figures.map((figure) => (
        <div key={figure.label}>
          <dt>{figure.label}</dt>
          <dd>{figure.value ?? 'Not available'}</dd>
          {figure.detail && <dd className="ds-figure-detail">{figure.detail}</dd>}
        </div>
      ))}
    </dl>
  );
}
