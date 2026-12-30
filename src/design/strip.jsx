import React, { useState } from 'react';

const total = (groups) => groups.reduce((sum, group) => sum + group.items.length, 0);

/*
 * One mark per item, filled when a record exists. groups: [{ label, items: [name] }].
 * The strip is one Tab stop; arrow keys, Home and End move between filled marks.
 */
export function RegisterStrip({ label, groups, recorded, onOpen }) {
  const filled = groups.flatMap((group) => group.items).filter((name) => recorded.has(name));
  const [active, setActive] = useState(null);
  const current = filled.includes(active) ? active : filled[0];

  const onKeyDown = (event) => {
    const at = filled.indexOf(current);
    const next = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: filled.length - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const name = filled[Math.max(0, Math.min(next, filled.length - 1))];
    setActive(name);
    [...event.currentTarget.querySelectorAll('button')][filled.indexOf(name)]?.focus();
  };

  return (
    <div className="ds-strip" role="group" aria-label={`${label}: records in ${filled.length} of ${total(groups)} activities`} onKeyDown={onKeyDown}>
      {groups.map((group) => (
        <div key={group.label} className="ds-strip-group">
          {group.items.map((name) =>
            recorded.has(name) ? (
              <button
                key={name}
                type="button"
                className="ds-mark"
                title={name}
                aria-label={`Open ${name}`}
                tabIndex={name === current ? 0 : -1}
                onFocus={() => setActive(name)}
                onClick={() => onOpen(name)}
              />
            ) : (
              <span key={name} className="ds-mark" title={`${name}: no records`} />
            )
          )}
        </div>
      ))}
    </div>
  );
}

export function StripHead({ groups }) {
  return (
    <div className="ds-strip ds-strip-head" aria-hidden="true">
      {groups.map((group) => (
        <span key={group.label} style={{ width: `calc(${group.items.length} * (var(--mark) + 2px) - 2px)` }}>{group.label}</span>
      ))}
    </div>
  );
}
