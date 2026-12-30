import React, { useMemo, useState } from 'react';
import { Page, Masthead, Split, IndexNav, Toolbar, KeyFigures } from '../src/design/page';
import {
  Button, Field, Input, Select, Textarea, Checkbox, Toggle, SearchSelect,
  Chip, Avatar, Pager, LongText, EmptyState, ErrorState, Notice, StatusBadge, SkeletonRows, Loader,
} from '../src/design/ui';
import { DataTable, PersonCell, ColumnPicker } from '../src/design/table';
import { FormDialog, FormGrid, SaveBar, FileField } from '../src/design/form';
import { RecordDrawer, RecordSection, Facts } from '../src/design/record';
import { Bars, Share, Columns, Meter, MeterCell } from '../src/design/dashboard';
import { BarPanel, PiePanel, MonthPanel } from '../src/design/charts';
import { RegisterStrip, StripHead } from '../src/design/strip';
import { Icon, iconGroups } from '../src/design/icons';
import { confirmDialog, alertDialog } from '../src/design/dialogs';
import { DEFAULT_THEME, themeVars } from '../src/design/theme';
import { toast } from '../src/ui/toast';

const SECTIONS = [
  { id: 'overview', name: 'Overview & tokens' },
  { id: 'loading', name: 'Page loading states' },
  { id: 'buttons', name: 'Buttons & status' },
  { id: 'forms', name: 'Form controls' },
  { id: 'tables', name: 'Tables & records' },
  { id: 'charts', name: 'Charts & meters' },
  { id: 'overlays', name: 'Dialogs, drawers & toasts' },
  { id: 'icons', name: 'Icons' },
];

const TOKENS = [
  { name: '--brand', role: 'Primary brand surface & main action' },
  { name: '--brand-hover', role: 'Hover state for brand' },
  { name: '--brand-tint', role: 'Soft highlight surface' },
  { name: '--brand-text', role: 'Readable brand text/outline' },
  { name: '--gold', role: 'Current selection only' },
  { name: '--menu-bg', role: 'Sidebar background' },
  { name: '--graph', role: 'Bar graph fill' },
  { name: '--graph-ink', role: 'Graph values and trend line' },
  { name: '--ink', role: 'Primary text' },
  { name: '--ink-2', role: 'Secondary text' },
  { name: '--ink-3', role: 'Muted text' },
  { name: '--paper', role: 'Subtle fill / skeleton' },
  { name: '--sheet', role: 'Page background' },
  { name: '--line', role: 'Hairline row divider' },
  { name: '--line-strong', role: 'Emphasized divider' },
  { name: '--line-control', role: 'Control border' },
  { name: '--success', role: 'Success ink' },
  { name: '--success-tint', role: 'Success fill' },
  { name: '--warning', role: 'Pending / warning ink' },
  { name: '--warning-tint', role: 'Pending / warning fill' },
  { name: '--danger', role: 'Error / destructive ink' },
  { name: '--danger-tint', role: 'Error / destructive fill' },
];

const DEMO_ROWS = [
  { id: 'r1', name: 'Example Row One', code: 'EX-101', dept: 'Group A', status: 'success', pct: 86.4, count: 42 },
  { id: 'r2', name: 'Example Row Two', code: 'EX-102', dept: 'Group B', status: 'pending', pct: 71.0, count: 29 },
  { id: 'r3', name: 'Example Row Three', code: 'EX-103', dept: 'Group A', status: 'error', pct: 58.2, count: 14 },
  { id: 'r4', name: 'Example Row Four', code: 'EX-104', dept: 'Group C', status: 'neutral', pct: 92.5, count: 51 },
];

const DEMO_BARS = [
  { name: 'Category A', count: 120 },
  { name: 'Category B', count: 96 },
  { name: 'Category C', count: 68 },
  { name: 'Category D', count: 41 },
];

const DEMO_PIE = [
  { status: 'Approved', count: 82, tone: 'good' },
  { status: 'Pending', count: 24, tone: 'mid' },
  { status: 'Rejected', count: 9, tone: 'bad' },
  { status: 'Draft', count: 12, tone: 'none' },
];

const DEMO_MONTHS = [
  { month: 'Jan', count: 18 },
  { month: 'Feb', count: 26 },
  { month: 'Mar', count: 42 },
  { month: 'Apr', count: 31 },
  { month: 'May', count: 55 },
  { month: 'Jun', count: 48 },
];

const STRIP_GROUPS = [
  { label: 'Research', items: ['Journals', 'Conferences', 'Patents', 'Book chapters'] },
  { label: 'Events', items: ['Attended', 'Organized', 'Workshops'] },
  { label: 'Teaching', items: ['TLP', 'Courses', 'Mentoring'] },
];

export default function UiKitPage() {
  const [section, setSection] = useState('overview');
  const [primary, setPrimary] = useState(DEFAULT_THEME.primary);
  const [secondary, setSecondary] = useState(DEFAULT_THEME.secondary);

  // Interactive demo states
  const [toggleVal, setToggleVal] = useState('month');
  const [searchPick, setSearchPick] = useState('opt-2');
  const [demoFile, setDemoFile] = useState(null);
  const [chips, setChips] = useState(['Design tokens', 'Accessible', 'Responsive']);
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState({ key: 'name', direction: 'asc' });
  const [selected, setSelected] = useState(() => new Set(['r1']));
  const [cols, setCols] = useState(['item', 'dept', 'status', 'pct']);
  const [formOpen, setFormOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [btnBusy, setBtnBusy] = useState(false);

  const previewStyle = useMemo(
    () => ({ '--shell-pad': '0px', ...themeVars({ primary, secondary }) }),
    [primary, secondary],
  );

  const sortedRows = useMemo(() => {
    const dir = sort.direction === 'asc' ? 1 : -1;
    return [...DEMO_ROWS].sort((a, b) => {
      const av = a[sort.key];
      const bv = b[sort.key];
      if (typeof av === 'number' && typeof bv === 'number') return (av - bv) * dir;
      return String(av).localeCompare(String(bv)) * dir;
    });
  }, [sort]);

  const allColumns = [
    {
      key: 'item',
      header: 'Item',
      sortable: true,
      cell: (row) => <PersonCell name={row.name} detail={row.code} />,
    },
    { key: 'dept', header: 'Group', sortable: true, cell: (row) => row.dept },
    {
      key: 'status',
      header: 'Status',
      cell: (row) => <StatusBadge status={row.status}>{row.status}</StatusBadge>,
    },
    {
      key: 'pct',
      header: 'Progress',
      sortable: true,
      cell: (row) => <MeterCell percent={row.pct} required={75} />,
    },
  ];
  const visibleColumns = allColumns.filter((c) => cols.includes(c.key));
  const fieldDefs = allColumns.map((c) => ({ id: c.key, name: c.header }));

  const handleSort = (key) => {
    setSort((prev) => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc',
    }));
  };

  const toggleLoading = () => {
    setBtnBusy(true);
    setTimeout(() => setBtnBusy(false), 1400);
  };

  const show = (id) => section === 'overview' || section === id;

  return (
    <div style={previewStyle}>
      <Page>
        <Masthead title="NEC IMS UI Kit">
          <div className="ds-fields">
            <Field label="Primary token preview">
              <Input type="color" aria-label="Primary color" value={primary} onChange={(e) => setPrimary(e.target.value)} className="!w-20 !p-1" />
            </Field>
            <Field label="Selection accent preview">
              <Input type="color" aria-label="Selection accent color" value={secondary} onChange={(e) => setSecondary(e.target.value)} className="!w-20 !p-1" />
            </Field>
            <Button variant="ondark" onClick={() => { setPrimary(DEFAULT_THEME.primary); setSecondary(DEFAULT_THEME.secondary); }}>
              Reset theme
            </Button>
          </div>
        </Masthead>

        <Split
          contentKey={section}
          index={(
            <IndexNav
              label="UI Kit sections"
              groups={[{ items: SECTIONS }]}
              value={section}
              onChange={setSection}
            />
          )}
        >
          <p className="ds-muted mb-6">
            Live catalog of all shared components, tokens, states, and icons in <code>src/design/</code> and <code>src/ui/</code>.
            Values below are illustrative preview samples.
          </p>

          {/* 1. TOKENS & TYPOGRAPHY */}
          {section === 'overview' && (
            <>
              <RecordSection title="Color tokens">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {TOKENS.map((t) => (
                    <div
                      key={t.name}
                      className="flex items-center gap-3 rounded-[var(--radius)] border border-solid border-[var(--line)] p-3"
                    >
                      <span
                        aria-hidden="true"
                        className="size-10 shrink-0 rounded-[4px] border border-solid border-[var(--line-strong)]"
                        style={{ background: `var(${t.name})` }}
                      />
                      <div className="min-w-0">
                        <code className="block text-[13px] font-semibold">{t.name}</code>
                        <span className="ds-person-sub">{t.role}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </RecordSection>

              <RecordSection title="Typography & spacing scale">
                <div className="space-y-4">
                  <div>
                    <p className="ds-muted text-[13px]">Page title (.ds-title — 26px / 600 Archivo)</p>
                    <h1 className="ds-title !mb-0">Masthead heading sample</h1>
                  </div>
                  <div>
                    <p className="ds-muted text-[13px]">Section heading (.ds-heading — 19px / 600 Archivo)</p>
                    <h2 className="ds-heading">Section heading sample</h2>
                  </div>
                  <div>
                    <p className="ds-muted text-[13px]">Body & tabular numerals (14px / 400 Archivo)</p>
                    <p>Tabular figures align cleanly: 1,234.50 · 98.75% · 2026-12-27</p>
                  </div>
                  <div>
                    <p className="ds-muted text-[13px]">Spacing scale (4px base step)</p>
                    <div className="ds-row mt-2">
                      {[4, 8, 12, 16, 24, 32, 48].map((px) => (
                        <div key={px} className="flex flex-col items-center gap-1">
                          <span
                            aria-hidden="true"
                            className="block rounded-[2px] bg-[var(--brand)]"
                            style={{ width: px, height: 16 }}
                          />
                          <code className="ds-muted text-[12px]">{px}px</code>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </RecordSection>
            </>
          )}

          {/* 2. ALL PAGE LOADING STATES */}
          {show('loading') && (
            <RecordSection title="Page loading designs (unified)">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <div className="rounded-[var(--radius)] border border-solid border-[var(--line)] overflow-hidden">
                  <div className="border-b border-solid border-[var(--line)] px-4 py-2 font-semibold">
                    1. App boot splash (kept unchanged) — <code>index.html (.app-loading)</code>
                  </div>
                  <div className="relative h-56 overflow-hidden">
                    <div className="app-loading !absolute !inset-0">
                      <span className="app-loading-spinner" />
                      <span>Loading...</span>
                    </div>
                  </div>
                </div>

                <div className="rounded-[var(--radius)] border border-solid border-[var(--line)] overflow-hidden">
                  <div className="border-b border-solid border-[var(--line)] px-4 py-2 font-semibold">
                    2. Unified page loader — <code>{'<Loader variant="page" />'}</code>
                  </div>
                  <div className="flex h-56 items-center justify-center bg-[var(--sheet)]">
                    <Loader variant="page" label="Loading workspace" className="!min-h-0" />
                  </div>
                </div>

                <div className="rounded-[var(--radius)] border border-solid border-[var(--line)] p-4">
                  <p className="mb-3 font-semibold">
                    3. Unified section loader — <code>{'<Loader variant="section" />'}</code> / <code>SkeletonRows</code>
                  </p>
                  <SkeletonRows rows={4} label="Loading sample records" />
                </div>

                <div className="rounded-[var(--radius)] border border-solid border-[var(--line)] p-4 space-y-4">
                  <p className="font-semibold">
                    4. Inline button loader (separate) — <code>{'<ButtonLoader />'}</code>
                  </p>
                  <div className="ds-row">
                    <Button variant="main" loading>Saving</Button>
                    <Button loading>Loading</Button>
                    <Button variant="plain" loading>Refreshing</Button>
                    <Button size="sm" loading>Small</Button>
                    <Button variant="main" loading={btnBusy} onClick={toggleLoading}>
                      {btnBusy ? 'Working...' : 'Test loading'}
                    </Button>
                    <div className="rounded-[var(--radius)] bg-[var(--brand)] p-2">
                      <Button variant="ondark" loading>Syncing</Button>
                    </div>
                  </div>
                  <p className="rounded-[var(--radius)] border border-solid border-[var(--line)] bg-[var(--paper)] px-4 py-3 text-[13px] text-[var(--ink-2)]">
                    Pages and sections share the <strong>Register Ledger</strong> <code>{'<Loader />'}</code>, while buttons use a dedicated precision arc <code>{'<ButtonLoader />'}</code> at full readable contrast (<code>aria-busy</code> stays at 86% opacity).
                  </p>
                </div>
              </div>
            </RecordSection>
          )}

          {/* 3. BUTTONS, STATUS & STATES */}
          {show('buttons') && (
            <RecordSection title="Buttons, badges, chips & feedback states">
              <div className="space-y-6">
                <div>
                  <p className="ds-label mb-2">Button variants</p>
                  <div className="ds-row">
                    <Button variant="main">Main action</Button>
                    <Button>Line (default)</Button>
                    <Button variant="plain">Plain</Button>
                    <Button size="sm">Small</Button>
                    <Button size="icon" aria-label="Edit sample"><Icon name="edit" /></Button>
                    <Button disabled>Disabled</Button>
                    <Button variant="main" loading>Loading</Button>
                    <div className="rounded-[var(--radius)] bg-[var(--brand)] p-2">
                      <Button variant="ondark">On dark</Button>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="ds-label mb-2">Status badges</p>
                  <div className="ds-row">
                    <StatusBadge status="success">Approved</StatusBadge>
                    <StatusBadge status="pending">Pending</StatusBadge>
                    <StatusBadge status="error">Rejected</StatusBadge>
                    <StatusBadge status="neutral">Draft</StatusBadge>
                  </div>
                </div>

                <div>
                  <p className="ds-label mb-2">Chips, avatars & long text</p>
                  <div className="ds-row">
                    {chips.map((c) => (
                      <Chip
                        key={c}
                        removeLabel={`Remove ${c}`}
                        onRemove={() => setChips((prev) => prev.filter((x) => x !== c))}
                      >
                        {c}
                      </Chip>
                    ))}
                    {chips.length === 0 && (
                      <Button size="sm" onClick={() => setChips(['Design tokens', 'Accessible', 'Responsive'])}>
                        Restore chips
                      </Button>
                    )}
                    <Avatar name="Ananya Krishnan" />
                    <Avatar name="Dr. Ravi Kumar" large />
                  </div>
                  <p className="mt-3">
                    <LongText
                      text="Long text truncates cleanly at a word boundary so tables and drawers stay compact until the user explicitly chooses to read the full content inline."
                      limit={70}
                    />
                  </p>
                </div>

                <div className="space-y-3">
                  <Notice action={<Button size="sm">Action</Button>}>
                    Partial notice: leaves the rest of the page usable while flagging an issue.
                  </Notice>
                  <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                    <EmptyState title="No records to show">
                      <Button variant="main" size="sm">Add record</Button>
                    </EmptyState>
                    <ErrorState title="Request could not be loaded" onRetry={() => toast.info('Retry clicked')} />
                  </div>
                </div>
              </div>
            </RecordSection>
          )}

          {/* 4. FORM CONTROLS */}
          {show('forms') && (
            <RecordSection title="Form controls">
              <FormGrid>
                <Field label="Text input" hint="Short helper hint below input">
                  <Input placeholder="Enter text" />
                </Field>
                <Field label="Input with error" error="This field is required">
                  <Input defaultValue="" />
                </Field>
                <Field label="Select">
                  <Select defaultValue="a">
                    <option value="a">Option A</option>
                    <option value="b">Option B</option>
                    <option value="c">Option C</option>
                  </Select>
                </Field>
                <SearchSelect
                  label="Search select (keyboard arrows)"
                  value={searchPick}
                  onChange={setSearchPick}
                  options={[
                    { value: 'opt-1', label: 'Computer Science' },
                    { value: 'opt-2', label: 'Electronics & Communication' },
                    { value: 'opt-3', label: 'Mechanical Engineering' },
                    { value: 'opt-4', label: 'Civil Engineering' },
                    { value: 'opt-5', label: 'Information Technology' },
                  ]}
                />
                <Field label="Date (uses global DatePickerHost)">
                  <Input type="date" />
                </Field>
                <FileField
                  label="File upload"
                  file={demoFile}
                  onChange={setDemoFile}
                  hint={demoFile ? `Selected: ${demoFile.name}` : 'PDF or image'}
                />
                <Field label="Textarea">
                  <Textarea rows={3} placeholder="Notes or remarks" />
                </Field>
                <div className="space-y-4">
                  <Field label="Toggle">
                    <Toggle
                      label="Period view"
                      value={toggleVal}
                      onChange={setToggleVal}
                      options={[
                        { value: 'day', label: 'Day' },
                        { value: 'week', label: 'Week' },
                        { value: 'month', label: 'Month' },
                      ]}
                    />
                  </Field>
                  <div className="space-y-2">
                    <Checkbox label="Enable option one" defaultChecked />
                    <Checkbox label="Enable option two" />
                  </div>
                </div>
              </FormGrid>
              <SaveBar>
                <span className="ds-count mr-auto">Sticky save bar preview</span>
                <Button>Cancel</Button>
                <Button variant="main" onClick={() => toast.success('Saved preview')}>Save changes</Button>
              </SaveBar>
            </RecordSection>
          )}

          {/* 5. TABLES & RECORDS */}
          {show('tables') && (
            <RecordSection
              title="Data table, selection, sorting & facts"
              action={(
                <ColumnPicker
                  fields={fieldDefs}
                  selected={cols}
                  onToggle={(id) => setCols((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))}
                  onSelectAll={() => setCols(fieldDefs.map((f) => f.id))}
                  onClear={() => setCols(['item'])}
                />
              )}
            >
              <DataTable
                wide
                label="UI Kit sample table"
                columns={visibleColumns}
                rows={sortedRows}
                rowKey={(r) => r.id}
                sort={sort}
                onSort={handleSort}
                selection={{
                  selected,
                  rowLabel: (r) => r.name,
                  onToggle: (key) => setSelected((prev) => {
                    const next = new Set(prev);
                    if (next.has(key)) next.delete(key);
                    else next.add(key);
                    return next;
                  }),
                  onToggleAll: (keys, checked) => setSelected(checked ? new Set(keys) : new Set()),
                }}
              />
              <Pager
                page={page}
                totalPages={4}
                onChange={setPage}
                summary={`Showing ${(page - 1) * 4 + 1} to ${page * 4} of 16 preview rows`}
              />
              <div className="mt-8">
                <Toolbar title="Facts block" />
                <Facts
                  number="#1"
                  facts={[
                    { id: 'f1', label: 'Code', value: 'EX-101' },
                    { id: 'f2', label: 'Group', value: 'Group A' },
                    { id: 'f3', label: 'Status', value: <StatusBadge status="success">Approved</StatusBadge> },
                    { id: 'f4', label: 'Missing value', value: <span className="ds-muted">Not given</span> },
                  ]}
                />
              </div>
            </RecordSection>
          )}

          {/* 6. CHARTS & METERS */}
          {show('charts') && (
            <RecordSection title="Key figures, charts & meters">
              <KeyFigures
                figures={[
                  { label: 'Total items', value: 127, detail: 'Preview total' },
                  { label: 'Completed', value: 82 },
                  { label: 'Pending', value: 24 },
                  { label: 'Unavailable', value: null },
                ]}
              />

              <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
                <BarPanel
                  title="Counts by category"
                  rows={DEMO_BARS}
                  nameKey="name"
                  valueKey="count"
                  valueLabel="Count"
                  emptyText="No data"
                  columns={[
                    { key: 'name', header: 'Category', cell: (r) => r.name },
                    { key: 'count', header: 'Count', cell: (r) => r.count },
                  ]}
                />
                <PiePanel
                  title="Status breakdown"
                  rows={DEMO_PIE}
                  nameKey="status"
                  valueKey="count"
                  emptyText="No data"
                  columns={[
                    { key: 'status', header: 'Status', cell: (r) => r.status },
                    { key: 'count', header: 'Count', cell: (r) => r.count },
                  ]}
                />
              </div>

              <div className="mt-8">
                <MonthPanel rows={DEMO_MONTHS} />
              </div>

              <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
                <div>
                  <Toolbar title="Compact Bars" />
                  <Bars rows={DEMO_BARS.map((r) => ({ label: r.name, value: r.count }))} />
                </div>
                <div className="space-y-6">
                  <div>
                    <Toolbar title="Share bar" />
                    <Share
                      parts={[
                        { label: 'Approved', value: 82, tone: 'good' },
                        { label: 'Pending', value: 24, tone: 'mid' },
                        { label: 'Rejected', value: 9, tone: 'bad' },
                        { label: 'Draft', value: 12, tone: 'none' },
                      ]}
                    />
                  </div>
                  <div>
                    <Toolbar title="Meters (75% mark)" />
                    <div className="space-y-3">
                      <Meter percent={86} required={75} />
                      <MeterCell percent={64.5} required={75} />
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <Toolbar title="Columns" />
                <Columns
                  label="Semester values"
                  items={[
                    { label: 'Sem 1', value: 8.1, text: '8.1' },
                    { label: 'Sem 2', value: 7.6, text: '7.6' },
                    { label: 'Sem 3', value: 8.9, text: '8.9', current: true },
                    { label: 'Sem 4', value: null },
                    { label: 'Sem 5', value: 0 },
                  ]}
                  max={10}
                />
              </div>

              <div className="mt-8">
                <Toolbar title="Register strip (keyboard arrows)" />
                <StripHead groups={STRIP_GROUPS} />
                <RegisterStrip
                  label="Sample staff member"
                  groups={STRIP_GROUPS}
                  recorded={new Set(['Journals', 'Patents', 'Attended', 'TLP', 'Courses'])}
                  onOpen={(name) => toast.info(`Opened ${name}`)}
                />
              </div>
            </RecordSection>
          )}

          {/* 7. DIALOGS, DRAWERS & TOASTS */}
          {show('overlays') && (
            <RecordSection title="Dialogs, drawers & notifications">
              <div className="ds-row">
                <Button variant="main" onClick={() => setFormOpen(true)}>Open FormDialog</Button>
                <Button onClick={() => setDrawerOpen(true)}>Open RecordDrawer</Button>
                <Button
                  onClick={async () => {
                    const ok = await confirmDialog({
                      title: 'Delete preview item?',
                      text: 'Destructive confirmations default focus to Cancel.',
                      confirmText: 'Delete',
                      destructive: true,
                    });
                    toast.info(ok ? 'Confirmed' : 'Cancelled');
                  }}
                >
                  Confirm dialog
                </Button>
                <Button onClick={() => alertDialog({ title: 'Notice', text: 'Simple alert dialog preview.', icon: 'info' })}>
                  Alert dialog
                </Button>
              </div>
              <div className="ds-row mt-4">
                <Button size="sm" onClick={() => toast.success('Saved successfully')}>Toast: success</Button>
                <Button size="sm" onClick={() => toast.info('Updated preview')}>Toast: info</Button>
                <Button size="sm" onClick={() => toast.warning('Check required fields')}>Toast: warning</Button>
                <Button size="sm" onClick={() => toast.error('Request failed')}>Toast: error</Button>
              </div>
            </RecordSection>
          )}

          {/* 8. ICONS */}
          {show('icons') && (
            <RecordSection title="Icon set (src/design/icons.jsx)">
              <div className="space-y-6">
                {Object.entries(iconGroups).map(([groupName, icons]) => (
                  <div key={groupName}>
                    <h3 className="ds-label mb-3">{groupName}</h3>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
                      {Object.keys(icons).map((name) => (
                        <div
                          key={name}
                          className="flex flex-col items-center gap-2 rounded-[var(--radius)] border border-solid border-[var(--line)] p-3 text-center"
                        >
                          <Icon name={name} size={20} />
                          <code className="ds-muted text-[12px]">{name}</code>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </RecordSection>
          )}
        </Split>
      </Page>

      {formOpen && (
        <FormDialog
          title="Sample FormDialog"
          submitText="Save preview"
          onClose={() => setFormOpen(false)}
          onSubmit={() => { setFormOpen(false); toast.success('Form submitted'); }}
        >
          <FormGrid>
            <Field label="Title">
              <Input placeholder="Enter title" required />
            </Field>
            <Field label="Group">
              <Select defaultValue="a">
                <option value="a">Group A</option>
                <option value="b">Group B</option>
              </Select>
            </Field>
          </FormGrid>
        </FormDialog>
      )}

      {drawerOpen && (
        <RecordDrawer
          label="Sample record drawer"
          header={<PersonCell large name="Example Row One" detail="EX-101 · Group A" />}
          onClose={() => setDrawerOpen(false)}
        >
          <Facts
            number="#1"
            facts={[
              { id: 'd1', label: 'Status', value: <StatusBadge status="success">Approved</StatusBadge> },
              { id: 'd2', label: 'Progress', value: <MeterCell percent={86.4} required={75} /> },
              { id: 'd3', label: 'Notes', value: 'Slide-over drawer traps focus and closes on Escape.' },
            ]}
          />
        </RecordDrawer>
      )}
    </div>
  );
}

