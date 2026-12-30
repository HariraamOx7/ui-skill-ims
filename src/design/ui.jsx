import React, { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Icon } from './icons';
import './design.css';

export function Button({ variant = 'line', size, loading = false, disabled, className = '', children, ...props }) {
  return (
    <button
      type="button"
      className={`ds-btn ds-btn-${variant} ${size ? `ds-btn-${size}` : ''} ${className}`}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading && <ButtonLoader size={size === 'sm' ? 14 : 16} decorative />}
      {children}
    </button>
  );
}

// Wraps one control. Hint and error are announced with it.
export function Field({ label, hint, error, children }) {
  const noteId = useId();
  const note = error || hint;
  return (
    <div className="ds-field">
      <label>
        <span className="ds-label">{label}</span>
        {note && React.isValidElement(children)
          ? React.cloneElement(children, { 'aria-describedby': noteId, 'aria-invalid': error ? true : undefined })
          : children}
      </label>
      {note && <p id={noteId} role={error ? 'alert' : undefined} className={error ? 'ds-field-error' : 'ds-field-hint'}>{note}</p>}
    </div>
  );
}

export const Input = React.forwardRef(function Input({ className = '', ...props }, ref) {
  return <input ref={ref} className={`ds-control ${className}`} {...props} />;
});

export const Select = React.forwardRef(function Select({ className = '', ...props }, ref) {
  return <select ref={ref} className={`ds-control ${className}`} {...props} />;
});

export const Textarea = React.forwardRef(function Textarea({ className = '', rows = 4, ...props }, ref) {
  return <textarea ref={ref} rows={rows} className={`ds-control ds-textarea ${className}`} {...props} />;
});

export function Checkbox({ label, className = '', ...props }) {
  return (
    <label className={`ds-checkbox ${className}`}>
      <input type="checkbox" {...props} />
      {label}
    </label>
  );
}

// Open/close state for a popover that closes on outside click or Escape.
export function usePopover() {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (event) => {
      if (ref.current && !ref.current.contains(event.target)) setOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        const trigger = ref.current?.querySelector('button[aria-expanded], button[aria-haspopup]');
        trigger?.focus();
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return { open, setOpen, ref };
}

// Two to four choices side by side. options: [{ value, label }]
export function Toggle({ label, options, value, onChange, disabled, className = '' }) {
  return (
    <div className={`ds-toggle ${className}`} role="group" aria-label={label} style={{ height: 40, gridTemplateColumns: `repeat(${options.length}, 1fr)` }}>
      {options.map((option) => (
        <button key={option.value} type="button" disabled={disabled} aria-pressed={option.value === value} onClick={() => onChange(option.value)}>
          {option.label}
        </button>
      ))}
    </div>
  );
}

// A select for long lists, with type to find. options: [{ value, label }]
export function SearchSelect({ label, options, value, onChange, placeholder = 'Select', disabled }) {
  const { open, setOpen, ref } = usePopover();
  const [search, setSearch] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const labelId = useId();
  const listboxId = useId();
  const buttonRef = useRef(null);
  const current = options.find((option) => option.value === value);
  const query = search.trim().toLowerCase();
  const matches = options.filter((option) => String(option.label).toLowerCase().includes(query));
  const safeIndex = matches.length > 0 ? Math.min(activeIndex, matches.length - 1) : -1;
  const activeOptionId = safeIndex >= 0 ? `${listboxId}-${safeIndex}` : undefined;
  const pick = (option) => { onChange(option.value); setOpen(false); buttonRef.current?.focus(); };
  return (
    <div className="ds-field" ref={ref}>
      <span className="ds-label" id={labelId}>{label}</span>
      <button
        ref={buttonRef}
        type="button"
        className="ds-control ds-picker"
        aria-labelledby={`${labelId} ${labelId}-value`}
        aria-haspopup="listbox"
        aria-expanded={open}
        disabled={disabled}
        onClick={() => { setOpen(!open); setSearch(''); setActiveIndex(0); }}
      >
        <span className="truncate" id={`${labelId}-value`}>{current?.label ?? placeholder}</span>
        <Icon name="down" />
      </button>
      {open && (
        <div className="ds-popover">
          <Input
            autoFocus
            aria-label={`Search ${label.toLowerCase()}`}
            aria-controls={listboxId}
            aria-activedescendant={activeOptionId}
            placeholder="Search"
            value={search}
            onChange={(event) => { setSearch(event.target.value); setActiveIndex(0); }}
            onKeyDown={(event) => {
              if (event.key === 'ArrowDown') {
                event.preventDefault();
                if (matches.length > 0) setActiveIndex((i) => (i + 1) % matches.length);
              } else if (event.key === 'ArrowUp') {
                event.preventDefault();
                if (matches.length > 0) setActiveIndex((i) => (i - 1 + matches.length) % matches.length);
              } else if (event.key === 'Enter') {
                event.preventDefault();
                if (safeIndex >= 0 && matches[safeIndex]) pick(matches[safeIndex]);
              }
            }}
          />
          <div id={listboxId} role="listbox" aria-labelledby={labelId}>
            {matches.map((option, index) => (
              <button
                key={option.value}
                id={`${listboxId}-${index}`}
                type="button"
                role="option"
                aria-selected={option.value === value}
                data-active={index === safeIndex || undefined}
                className="ds-option"
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => pick(option)}
              >
                {option.label}
              </button>
            ))}
          </div>
          {matches.length === 0 && <p className="ds-option ds-muted">No matches</p>}
        </div>
      )}
    </div>
  );
}

export function Chip({ children, onRemove, removeLabel }) {
  return (
    <span className="ds-chip">
      {children}
      {onRemove && (
        <button type="button" onClick={onRemove} aria-label={removeLabel}>
          <Icon name="close" size={14} />
        </button>
      )}
    </span>
  );
}

export function Avatar({ name, src, large }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => { setFailed(false); }, [src]);
  const className = `ds-avatar ${large ? 'ds-avatar-lg' : ''}`;
  if (src && !failed) {
    return <img src={src} alt="" className={className} onError={() => setFailed(true)} />;
  }
  const initials = (name || '?').split(/[\s.]+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join('');
  return <span className={className} aria-hidden="true">{initials.toUpperCase()}</span>;
}

export function Pager({ page, totalPages, onChange, summary }) {
  return (
    <div className="ds-pager">
      <span className="ds-count" aria-live="polite">{summary}</span>
      {totalPages > 1 && (
        <div className="ds-row">
          <Button size="sm" disabled={page === 1} onClick={() => onChange(page - 1)}>Previous</Button>
          <span className="ds-count">Page {page} of {totalPages}</span>
          <Button size="sm" disabled={page === totalPages} onClick={() => onChange(page + 1)}>Next</Button>
        </div>
      )}
    </div>
  );
}

// Long text is cut at a word near the limit; More shows the rest.
export function LongText({ text, limit = 100 }) {
  const [expanded, setExpanded] = useState(false);
  if (text.length <= limit) return text;
  const cut = text.slice(0, limit);
  const lastSpace = cut.lastIndexOf(' ');
  const short = cut.slice(0, lastSpace > limit / 2 ? lastSpace : limit).trimEnd();
  return (
    <>
      <span className="ds-long-text">{expanded ? text : `${short}…`}</span>{' '}
      <button type="button" className="ds-link" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
        {expanded ? 'Less' : 'More'}
      </button>
    </>
  );
}

export function EmptyState({ title, children }) {
  return (
    <div className="ds-empty">
      <strong>{title}</strong>
      {children}
    </div>
  );
}

// A failed request. Never use EmptyState for this.
export function ErrorState({ title, onRetry, children }) {
  return (
    <div className="ds-empty" role="alert">
      <strong>{title}</strong>
      <div className="ds-row ds-empty-actions">
        {onRetry && <Button variant="main" onClick={onRetry}>Try again</Button>}
        {children}
      </div>
    </div>
  );
}

// A problem that leaves the rest of the page usable.
export function Notice({ action, children }) {
  return (
    <div className="ds-notice" role="alert">
      {children}
      {action}
    </div>
  );
}

const statusIcons = { success: 'success', pending: 'pending', error: 'error', neutral: 'info' };

export function StatusBadge({ status = 'neutral', children }) {
  return (
    <span className={`ds-status ds-status-${status}`}>
      <Icon name={statusIcons[status]} />
      {children}
    </span>
  );
}

const LOADER_ROW_WIDTHS = [
  ['74%', '62%'],
  ['58%', '84%'],
  ['86%', '50%'],
  ['66%', '76%'],
  ['52%', '68%'],
  ['78%', '56%'],
];

// Dedicated inline progress ring for buttons and compact controls.
export function ButtonLoader({ size = 16, label = 'Loading', decorative = false, className = '' }) {
  const statusProps = decorative
    ? { 'aria-hidden': true }
    : { role: 'status', 'aria-live': 'polite', 'aria-label': label };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      className={`ds-btn-loader ${className}`}
      {...statusProps}
    >
      <circle cx="10" cy="10" r="8" strokeWidth="2.2" className="ds-btn-loader-track" />
      <circle cx="10" cy="10" r="8" strokeWidth="2.2" strokeLinecap="round" className="ds-btn-loader-arc" />
    </svg>
  );
}

// Unified Register Ledger loader for pages and data sections.
// Matches the RegisterStrip / gold selection grammar of the NEC IMS design system.
export function Loader({ variant = 'page', label = 'Loading', rows = 6, fullScreen = false, decorative = false, className = '' }) {
  const statusProps = decorative
    ? { 'aria-hidden': true }
    : { role: 'status', 'aria-live': 'polite', 'aria-label': label };

  if (variant === 'section') {
    return (
      <div className={`ds ds-loader-section ${className}`} {...statusProps}>
        <div className="ds-loader-head" aria-hidden="true">
          <span className="ds-loader-bars ds-loader-bars-sm">
            <span />
            <span />
            <span />
            <span />
            <span />
          </span>
          <span>{label}</span>
        </div>
        {Array.from({ length: rows }, (_, i) => {
          const [primaryW, secondaryW] = LOADER_ROW_WIDTHS[i % LOADER_ROW_WIDTHS.length];
          return (
            <div key={i} className="ds-loader-row" aria-hidden="true">
              <div className="ds-loader-cell ds-loader-cell-avatar" />
              <div className="ds-loader-cell" style={{ width: primaryW }} />
              <div className="ds-loader-cell" style={{ width: secondaryW }} />
              <div className="ds-loader-cell ds-loader-cell-pill" />
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div
      className={`ds ds-loader-page ${fullScreen ? 'ds-loader-page-full' : ''} ${className}`}
      {...statusProps}
    >
      <div className="ds-loader-emblem" aria-hidden="true">
        <span className="ds-loader-bars">
          <span />
          <span />
          <span />
          <span />
          <span />
        </span>
        <span className="ds-loader-track">
          <span className="ds-loader-cursor" />
        </span>
      </div>
      <span className="ds-loader-label">{label}</span>
    </div>
  );
}

export function SkeletonRows({ rows = 6, label = 'Loading' }) {
  return <Loader variant="section" rows={rows} label={label} />;
}

const openLayers = [];
let pageOverflow = '';

// While open: the page does not scroll, focus moves in, stays in and returns to the opener.
// Escape closes only the top layer.
export function useModalLayer(isOpen, onClose, panelRef) {
  const closeRef = useRef(onClose);

  useEffect(() => {
    closeRef.current = onClose;
  });

  useEffect(() => {
    if (!isOpen) return undefined;
    const layer = {};
    const panel = panelRef.current;
    const opener = document.activeElement;
    if (openLayers.length === 0) pageOverflow = document.body.style.overflow;
    openLayers.push(layer);
    document.body.style.overflow = 'hidden';
    if (panel && !panel.contains(opener)) panel.focus();

    const onKeyDown = (event) => {
      if (openLayers[openLayers.length - 1] !== layer) return;
      // A confirmation on top handles its own keys.
      if (document.body.classList.contains('swal2-shown')) return;
      if (event.key === 'Escape') {
        closeRef.current?.();
      } else if (event.key === 'Tab' && panel) {
        const items = [...panel.querySelectorAll('a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), iframe, [tabindex="0"]')]
          .filter((item) => item.offsetParent);
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        const active = document.activeElement;
        if (event.shiftKey && (active === first || active === panel)) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && active === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      openLayers.splice(openLayers.indexOf(layer), 1);
      if (openLayers.length === 0) document.body.style.overflow = pageOverflow;
      if (!panel?.contains(opener)) opener?.focus?.();
    };
  }, [isOpen, panelRef]);
}

export function Overlay({ label, onClose, center, className, children }) {
  const panelRef = useRef(null);
  useModalLayer(true, onClose, panelRef);

  return createPortal(
    <div
      className={`ds ds-overlay ${center ? 'ds-overlay-center' : ''}`}
      onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <div ref={panelRef} role="dialog" aria-modal="true" aria-label={label} tabIndex={-1} className={className}>
        {children}
      </div>
    </div>,
    document.body
  );
}
