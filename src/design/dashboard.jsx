import React, { useCallback, useEffect, useRef, useState } from 'react';
import { KitLink as Link, usePhoto } from '../KitProvider';
import { Icon } from './icons';
import { Toolbar } from './page';
import { Avatar, Button, ErrorState, SkeletonRows } from './ui';

// One part of a dashboard. A part that fails leaves the others usable. status: 'loading', 'ok' or 'failed'
export function useLoad(load, userId) {
  const [state, setState] = useState({ status: 'loading', data: null });
  const latest = useRef(0);
  const run = useCallback(async () => {
    const request = ++latest.current;
    setState({ status: 'loading', data: null });
    let next;
    try {
      next = { status: 'ok', data: await load(userId) };
    } catch (error) {
      console.error('Dashboard request failed:', error.message);
      next = { status: 'failed', data: null };
    }
    if (request === latest.current) setState(next);
  }, [load, userId]);

  useEffect(() => { if (userId) run(); }, [run, userId]);
  return { ...state, retry: run };
}

// A figure that is not loaded has no value.
export const figureOf = (part, value) => (part.status === 'loading' ? '…' : part.status === 'ok' ? value(part.data) : null);

export function Panel({ title, part, action, rows = 3, className, children }) {
  return (
    <section className={className}>
      <Toolbar title={title}>{action}</Toolbar>
      {part.status === 'loading' && <SkeletonRows rows={rows} label={`Loading ${title}`} />}
      {part.status === 'failed' && <ErrorState title={`${title} could not be loaded`} onRetry={part.retry} />}
      {part.status === 'ok' && children}
    </section>
  );
}

export const PanelLink = ({ to, children }) => <Link className="ds-btn ds-btn-line ds-btn-sm" to={to}>{children}</Link>;

// facts: [label, value]; one without a value is left out. initials: a person, when the name is a page title
export function ProfileHead({ name, initials = name, image, facts, part, children }) {
  const photo = usePhoto(image);
  return (
    <div className="ds-masthead ds-profile">
      <Avatar name={initials} src={photo} large />
      <div className="ds-profile-text">
        <h1 className="ds-title">{name}</h1>
        {part.status === 'failed'
          ? <Button size="sm" variant="ondark" onClick={part.retry}>Reload details</Button>
          : <dl>{facts.filter(([, value]) => value).map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>}
      </div>
      <div className="ds-row">{children}</div>
    </div>
  );
}

// items: { key, icon, name, to, count, unit, note }
export function Tally({ items }) {
  return (
    <ul className="ds-tally">
      {items.map(({ key, icon, name, to, count, unit = 'records', note }) => (
        <li key={key}>
          <Link to={to}>
            <Icon name={icon} size={22} />
            <span className="ds-tally-name">{name}</span>
            <span className="ds-tally-count" data-none={count === 0 || undefined}>{count}<span className="sr-only"> {unit}</span></span>
            {note && <span className="ds-tally-note">{note}</span>}
          </Link>
        </li>
      ))}
    </ul>
  );
}

// Label and value pairs. rows: [label, value]
export function Lines({ rows }) {
  return <dl className="ds-lines">{rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>;
}

// One bar per row, measured against max. rows: { key, label, value, text, to, state, low }
export function Bars({ rows, max = Math.max(1, ...rows.map((row) => row.value)) }) {
  return (
    <ul className="ds-bars">
      {rows.map(({ key, label, value, text = value, to, state, low }) => (
        <li key={key ?? label}>
          <span className="ds-bars-label">{to ? <Link className="ds-link" to={to} state={state}>{label}</Link> : label}</span>
          <strong>{text}</strong>
          <span className="ds-bars-track" data-low={low || undefined} aria-hidden="true"><span style={{ width: `${Math.min(100, (value / max) * 100)}%` }} /></span>
        </li>
      ))}
    </ul>
  );
}

// Parts of a whole in one bar, with their counts below. parts: { label, value, tone: 'good' | 'mid' | 'bad' | 'none' }
export function Share({ parts }) {
  return (
    <div className="ds-share">
      <div className="ds-share-bar" aria-hidden="true">
        {parts.filter((part) => part.value > 0).map((part) => <span key={part.label} data-tone={part.tone} style={{ flexGrow: part.value }} />)}
      </div>
      <dl>
        {parts.map((part) => <div key={part.label}><dt data-tone={part.tone}>{part.label}</dt><dd>{part.value}</dd></div>)}
      </dl>
    </div>
  );
}

// Upright bars side by side. items: { label, value (null when there is none), text, note, current }
export function Columns({ label, items, max = Math.max(1, ...items.map((item) => item.value || 0)) }) {
  return (
    <div className="ds-semesters ds-columns" role="img" aria-label={`${label}: ${items.map((item) => `${item.label} ${item.value === null ? 'none' : item.text ?? item.value}${item.note ? `, ${item.note}` : ''}`).join('; ')}`}>
      {items.map((item) => (
        <div key={item.label} className="ds-semester" data-current={item.current || undefined}>
          <span className="ds-semester-track" data-empty={item.value === null || undefined}>
            {item.value === 0 && <span className="ds-semester-zero">0</span>}
            {item.value > 0 && <span className="ds-semester-bar" style={{ height: `${Math.min(100, (item.value / max) * 100)}%` }}><strong>{item.text ?? item.value}</strong></span>}
          </span>
          <span className="ds-semester-name">{item.label}{item.note && <small>{item.note}</small>}</span>
        </div>
      ))}
    </div>
  );
}

// A percentage with a mark at the required level.
export function Meter({ percent, required }) {
  return (
    <div className="ds-meter" data-low={percent < required || undefined} aria-hidden="true">
      <span style={{ width: `${Math.min(percent, 100)}%` }} />
      <i style={{ left: `${required}%` }} />
    </div>
  );
}

// The same percentage inside a table cell.
export function MeterCell({ percent, required }) {
  return <div className="ds-meter-cell"><Meter percent={percent} required={required} /><strong data-low={percent < required || undefined}>{percent.toFixed(1)}%</strong></div>;
}
