import React, { useEffect, useRef } from 'react';
import { Avatar, Button, SkeletonRows, usePopover } from './ui';
import { Icon } from './icons';

/*
 * columns: [{ key, header, cell(row) }]. A column with hideHeader keeps its header for screen readers only.
 * A last column with pinned stays in view while the table scrolls.
 * wide: many columns; the first stays in place while the rest scroll. Needs a label.
 * empty: shown when there are no rows. Leave it out when the request failed.
 * sort: { key, direction: 'asc' | 'desc' } with onSort(key), for columns marked sortable. The page orders the rows.
 * selection: { selected: Set of row keys, onToggle(key), onToggleAll(keys, checked), rowLabel(row) }.
 */
export function DataTable({ columns, rows, rowKey, loading, empty = null, wide, label, sort, onSort, selection }) {
  if (loading) return <SkeletonRows label="Loading records" />;
  if (rows.length === 0) return empty;
  const region = wide ? { tabIndex: 0, role: 'region', 'aria-label': label } : {};
  return (
    <div className="ds-scroll" {...region}>
      <table className={`ds-table ${wide ? 'ds-table-wide' : ''}`}>
        <thead>
          <tr>
            {selection && <th scope="col" className="ds-cell-check"><SelectAll rows={rows} rowKey={rowKey} selection={selection} /></th>}
            {columns.map((column) => {
              const direction = sort?.key === column.key ? sort.direction : undefined;
              return (
                <th key={column.key} scope="col" className={column.pinned ? 'ds-cell-pinned' : undefined} aria-sort={direction && (direction === 'asc' ? 'ascending' : 'descending')}>
                  {column.sortable && (
                    <button type="button" className="ds-sort" onClick={() => onSort(column.key)}>
                      {column.header}
                      <Icon name={direction ? (direction === 'asc' ? 'up' : 'down') : 'sort'} size={14} />
                    </button>
                  )}
                  {!column.sortable && (column.hideHeader ? <span className="sr-only">{column.header}</span> : column.header)}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={rowKey(row) ?? index}>
              {selection && (
                <td className="ds-cell-check">
                  <input
                    type="checkbox"
                    aria-label={`Select ${selection.rowLabel(row)}`}
                    checked={selection.selected.has(rowKey(row))}
                    onChange={() => selection.onToggle(rowKey(row))}
                  />
                </td>
              )}
              {columns.map((column) => <td key={column.key} className={column.pinned ? 'ds-cell-pinned' : undefined}>{column.cell(row)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function SelectAll({ rows, rowKey, selection }) {
  const ref = useRef(null);
  const keys = rows.map(rowKey);
  const count = keys.filter((key) => selection.selected.has(key)).length;

  useEffect(() => {
    if (ref.current) ref.current.indeterminate = count > 0 && count < keys.length;
  });

  return (
    <input
      ref={ref}
      type="checkbox"
      aria-label="Select all rows on this page"
      checked={keys.length > 0 && count === keys.length}
      onChange={(event) => selection.onToggleAll(keys, event.target.checked)}
    />
  );
}

export function PersonCell({ name, detail, photo, large }) {
  return (
    <div className="ds-person">
      <Avatar name={name} src={photo} large={large} />
      <div>
        {large ? <h2 className="ds-heading">{name}</h2> : <div className="ds-person-name">{name}</div>}
        <div className="ds-person-sub">{detail}</div>
      </div>
    </div>
  );
}

// fields: [{ id, name }]
export function ColumnPicker({ fields, selected, onToggle, onSelectAll, onClear }) {
  const { open, setOpen, ref } = usePopover();
  const count = fields.filter((field) => selected.includes(field.id)).length;
  return (
    <div className="ds-field" ref={ref}>
      <Button aria-expanded={open} disabled={fields.length === 0} onClick={() => setOpen(!open)}>
        <Icon name="columns" />
        Columns ({count} of {fields.length})
      </Button>
      {open && (
        <div className="ds-popover ds-popover-end">
          <div className="ds-popover-head">
            <button type="button" className="ds-link" onClick={onSelectAll}>Select all</button>
            <button type="button" className="ds-link" onClick={onClear}>Clear</button>
          </div>
          {fields.map((field) => (
            <label key={field.id} className="ds-option">
              <input type="checkbox" checked={selected.includes(field.id)} onChange={() => onToggle(field.id)} />
              {field.name}
            </label>
          ))}
        </div>
      )}
    </div>
  );
}
