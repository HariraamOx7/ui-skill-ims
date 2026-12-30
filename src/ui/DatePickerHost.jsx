// One calendar popover for every <input type="date"> in the app.
// The input stays the source of truth: picking a day writes input.value and fires
// input/change events, so React onChange handlers and plain forms keep working.
// Touch devices keep the native picker.
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Icon } from '../design/icons';

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const POPOVER_WIDTH = 260;

const pad = (n) => String(n).padStart(2, '0');
const toIso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parseIso = (value) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value || '');
  if (!m) return null;
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return Number.isNaN(d.getTime()) ? null : d;
};
const sameDay = (a, b) => a && b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const addMonths = (d, n) => {
  const target = new Date(d.getFullYear(), d.getMonth() + n, 1);
  const last = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
  return new Date(target.getFullYear(), target.getMonth(), Math.min(d.getDate(), last));
};

// Writes through the native setter so React sees the change.
function commitValue(input, value) {
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
  setter.call(input, value);
  input.dispatchEvent(new Event('input', { bubbles: true }));
  input.dispatchEvent(new Event('change', { bubbles: true }));
}

function placement(input) {
  const r = input.getBoundingClientRect();
  const height = 312;
  const gap = 6;
  const below = window.innerHeight - r.bottom - gap;
  const above = r.top - gap;
  let top;
  if (below >= height) top = r.bottom + gap;
  else if (above >= height) top = r.top - height - gap;
  else top = Math.max(8, window.innerHeight - height - 8);
  const left = Math.min(Math.max(8, r.left), window.innerWidth - POPOVER_WIDTH - 8);
  return { top, left, above: top < r.top };
}

function Calendar({ input, onClose }) {
  const selected = parseIso(input.value);
  const today = new Date();
  const min = parseIso(input.min);
  const max = parseIso(input.max);
  const [focus, setFocus] = useState(selected || today);
  const gridRef = useRef(null);
  const shouldFocusGridRef = useRef(true);
  const view = new Date(focus.getFullYear(), focus.getMonth(), 1);

  const disabled = (d) => (min && d < min) || (max && d > max);

  const days = [];
  const start = addDays(view, -view.getDay());
  for (let i = 0; i < 42; i += 1) days.push(addDays(start, i));

  useEffect(() => {
    if (!shouldFocusGridRef.current) return;
    shouldFocusGridRef.current = false;
    gridRef.current?.querySelector('[data-focus="true"]')?.focus();
  }, [focus]);

  const pick = (d) => {
    if (disabled(d)) return;
    commitValue(input, toIso(d));
    onClose(true);
  };

  const onKeyDown = (event) => {
    const moves = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
    if (moves[event.key] !== undefined) {
      event.preventDefault();
      shouldFocusGridRef.current = true;
      setFocus((d) => addDays(d, moves[event.key]));
    } else if (event.key === 'PageUp' || event.key === 'PageDown') {
      event.preventDefault();
      shouldFocusGridRef.current = true;
      setFocus((d) => addMonths(d, event.key === 'PageUp' ? -1 : 1));
    } else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      shouldFocusGridRef.current = true;
      setFocus((d) => addDays(d, event.key === 'Home' ? -d.getDay() : 6 - d.getDay()));
    }
  };

  const years = [];
  const minYear = min ? min.getFullYear() : today.getFullYear() - 80;
  const maxYear = max ? max.getFullYear() : today.getFullYear() + 10;
  for (let y = Math.min(minYear, focus.getFullYear()); y <= Math.max(maxYear, focus.getFullYear()); y += 1) years.push(y);

  return (
    <div>
      <div className="ds-dp-head">
        <button type="button" className="ds-dp-nav" aria-label="Previous month" onClick={() => setFocus((d) => addMonths(d, -1))}>
          <Icon name="left" size={14} />
        </button>
        <div className="ds-dp-selectors">
          <select
            aria-label="Month"
            className="ds-dp-select"
            value={focus.getMonth()}
            onChange={(e) => setFocus((d) => new Date(d.getFullYear(), Number(e.target.value), Math.min(d.getDate(), 28)))}
          >
            {MONTHS.map((m, i) => (
              <option key={m} value={i}>{m}</option>
            ))}
          </select>
          <select
            aria-label="Year"
            className="ds-dp-select"
            value={focus.getFullYear()}
            onChange={(e) => setFocus((d) => new Date(Number(e.target.value), d.getMonth(), Math.min(d.getDate(), 28)))}
          >
            {years.map((y) => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
        </div>
        <button type="button" className="ds-dp-nav" aria-label="Next month" onClick={() => setFocus((d) => addMonths(d, 1))}>
          <Icon name="right" size={14} />
        </button>
      </div>

      <div role="grid" aria-label={`${MONTHS[view.getMonth()]} ${view.getFullYear()}`} ref={gridRef} onKeyDown={onKeyDown}>
        <div role="row" className="ds-dp-weekdays">
          {WEEKDAYS.map((w) => (
            <span key={w} role="columnheader" className="ds-dp-weekday">{w}</span>
          ))}
        </div>
        <div className="ds-dp-days">
          {days.map((d) => {
            const outside = d.getMonth() !== view.getMonth();
            const isSelected = sameDay(d, selected);
            const isToday = sameDay(d, today);
            const isFocus = sameDay(d, focus);
            const off = disabled(d);
            return (
              <button
                key={d.toISOString()}
                type="button"
                role="gridcell"
                aria-selected={isSelected}
                aria-current={isToday ? 'date' : undefined}
                aria-label={d.toDateString()}
                disabled={off}
                tabIndex={isFocus ? 0 : -1}
                data-focus={isFocus}
                data-outside={outside || undefined}
                data-today={isToday || undefined}
                className="ds-dp-day"
                onClick={() => pick(d)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    pick(d);
                  }
                }}
              >
                {d.getDate()}
              </button>
            );
          })}
        </div>
      </div>

      <div className="ds-dp-foot">
        {!input.required ? (
          <button
            type="button"
            className="ds-btn ds-btn-plain ds-btn-sm"
            onClick={() => {
              commitValue(input, '');
              onClose(true);
            }}
          >
            Clear
          </button>
        ) : (
          <span />
        )}
        <button
          type="button"
          disabled={disabled(today)}
          className="ds-btn ds-btn-line ds-btn-sm"
          onClick={() => pick(new Date(today.getFullYear(), today.getMonth(), today.getDate()))}
        >
          Today
        </button>
      </div>
    </div>
  );
}

export default function DatePickerHost() {
  const [input, setInput] = useState(null);
  const [pos, setPos] = useState(null);
  const panelRef = useRef(null);
  const lastPointer = useRef('mouse');

  const close = useCallback((returnFocus) => {
    setInput((current) => {
      if (returnFocus && current) current.focus({ preventScroll: true });
      return null;
    });
  }, []);

  useEffect(() => {
    const isDateInput = (el) =>
      el instanceof HTMLInputElement && el.type === 'date' && !el.disabled && !el.readOnly && !el.closest('[data-native-date]');

    const onPointerDown = (event) => {
      lastPointer.current = event.pointerType || 'mouse';
      if (panelRef.current?.contains(event.target)) return;
      if (!isDateInput(event.target)) setInput(null);
    };
    const onClick = (event) => {
      if (!isDateInput(event.target) || lastPointer.current === 'touch') return;
      event.preventDefault();
      setInput(event.target);
    };
    const onKeyDown = (event) => {
      const el = event.target;
      if (!isDateInput(el)) return;
      if ((event.altKey && event.key === 'ArrowDown') || event.key === 'F4' || (event.key === ' ' && !event.ctrlKey)) {
        event.preventDefault();
        setInput(el);
      }
    };
    document.addEventListener('pointerdown', onPointerDown, true);
    document.addEventListener('click', onClick, true);
    document.addEventListener('keydown', onKeyDown, true);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown, true);
      document.removeEventListener('click', onClick, true);
      document.removeEventListener('keydown', onKeyDown, true);
    };
  }, []);

  useLayoutEffect(() => {
    if (!input) return undefined;
    const update = () => {
      if (!input.isConnected) {
        setInput(null);
        return;
      }
      setPos(placement(input));
    };
    update();
    const onKey = (event) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        close(true);
      } else if (event.key === 'Tab' && panelRef.current) {
        const items = [...panelRef.current.querySelectorAll('button:not(:disabled), select:not(:disabled)')]
          .filter((item) => item.offsetParent && item.tabIndex !== -1);
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        const active = document.activeElement;
        if (event.shiftKey && active === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && active === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('resize', update);
    window.addEventListener('scroll', update, true);
    document.addEventListener('keydown', onKey, true);
    return () => {
      window.removeEventListener('resize', update);
      window.removeEventListener('scroll', update, true);
      document.removeEventListener('keydown', onKey, true);
    };
  }, [input, close]);

  return createPortal(
    input && pos ? (
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Choose date"
        data-above={pos.above || undefined}
        style={{ top: pos.top, left: pos.left }}
        className="ds ds-dp"
      >
        <Calendar key={input.value} input={input} onClose={close} />
      </div>
    ) : null,
    document.body,
  );
}
