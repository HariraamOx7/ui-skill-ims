# IMS Cross-Module UI Design Standard

**Scope:** All new and redesigned NEC IMS web modules that must look and behave consistently with `Institute_management_system`.

**Independent modules** use this guide and the installed package. The following source paths identify the original design and are optional.

**Reference implementation:** `Institute_management_system/ims_frontend/src/design/`  
**Reference guide:** `Institute_management_system/DESIGN.md`  
**Component gallery:** `Institute_management_system/ims_frontend/src/design/UiKitPage.jsx` (route `/ui-kit`)  
**Document date:** 29 December 2026  
**Status:** Proposed cross-module standard, derived from the current local IMS source code. The reference repository has uncommitted design changes; agree on and release a common UI-kit revision before treating it as a frozen version.

## 1. Design intent

The Institute Management System is one institutional product, even when its features are delivered by different repositories and developers. A student, faculty member, administrator or other authorized user moving between modules should feel that they are using the same system.

The visual direction is a professional institutional register: college-blue mastheads, a light grey navigation menu, white content, thin dividers, restrained gold selection indicators, compact readable typography, and data-led layouts. Business functions and permissions differ between modules; the interface language does not.

### Required principles

1. **Consistency:** Reuse the same tokens, components, icons, spacing, interaction patterns and page templates.
2. **Clarity:** Put the page title and essential filters first; show useful information before secondary actions.
3. **Data-first:** Use meaningful graphs for comparisons and trends, then provide the exact records in tables.
4. **Restraint:** Avoid gradients, glass effects, decorative cards, oversized headings, colored icon tiles, excessive shadows, emojis and redundant descriptions.
5. **Reliability:** Treat loading, empty, error and success as different states. Never replace failed data with a false zero or empty result.
6. **Accessibility:** Provide labels, keyboard access, visible focus, adequate contrast, and responsive layouts.
7. **Security:** Server-side authorization determines access; menu hiding is not a permission check. No mock results or credentials in production UI.

## 2. Source-of-truth agreement

| Reference file | Responsibility |
| --- | --- |
| `DESIGN.md` | Design rules and component selection |
| `ims_frontend/src/design/design.css` | Exact visual styles, CSS tokens, responsive rules |
| `ims_frontend/src/design/theme.js` | Custom primary/secondary theme and contrast calculations |
| `ims_frontend/src/design/icons.jsx` | Canonical icon definitions |
| `ims_frontend/src/design/shell/` | Navigation, profile, settings and shell layout |
| `ims_frontend/src/design/UiKitPage.jsx` | Interactive examples and visual reference |
| `ims_frontend/src/design/*.jsx` | Reusable component behavior and markup |
| `ims_frontend/src/ui/` and `src/ui-theme.css` | Supporting toast, date-picker, route fallback and dialog theme |

If this document conflicts with the reference implementation, the agreed reference code wins. Update the document and all consumers together. Do not design independent variations to compensate for inconsistent source copies.

The original guide applies to signed-in IMS functionality rather than its public college website. Authentication screens use the designated auth components. Native mobile apps may adapt navigation and density to their platform, while preserving shared brand, semantics and components.

## 3. Design tokens

### 3.1 Brand, surfaces and text

Use CSS variables in component and page code, not literal hex colors. Hex values below are the current default fallbacks in `design.css` and are provided for implementation/reference only.

| Token | Default | Use |
| --- | --- | --- |
| `--brand` | `#1d2560` | College blue: masthead, primary action, selected menu item |
| `--brand-hover` | `#161c48` | Brand hover |
| `--brand-tint` | `#e6e7ee` | Subtle interactive highlight |
| `--brand-tint-hover` | `#cdcfdc` | Stronger interactive highlight |
| `--brand-text` | `#1d2560` | Brand text, links, outline and focus |
| `--navigation` | `#161c48` | Sign-in identity panel |
| `--menu-bg` | `#e9ecf1` | Sidebar background |
| `--graph` | `#a5afe3` | Bar graph fill, a light shade of the college blue |
| `--graph-ink` | `#1d2560` | Values on graph bars and the trend line |
| `--on-brand` | `#ffffff` | Primary foreground on brand background |
| `--on-brand-label` | `#d8e4f8` | Secondary label on brand masthead |
| `--on-brand-menu` | `#e1e8f5` | Text on the sign-in panel |
| `--gold` | `#a67a27` | Current selection marker on light surface |
| `--gold-on-brand` | `#c59b45` | Current selection marker on brand fill |
| `--ink` | `#131a2a` | Main text and strong hierarchy |
| `--ink-2` | `#4c5870` | Secondary text and field labels |
| `--ink-3` | `#66728a` | Muted supporting text |
| `--paper` | `#f7f8fa` | Secondary surfaces, index, skeleton |
| `--sheet` | `#ffffff` | Main content surface |
| `--line` | `#dde3ec` | Thin dividers and table row lines |
| `--line-strong` | `#bcc6d6` | Strong divider or popover boundary |
| `--line-control` | `#7d8aa1` | Interactive control border |

**Gold rule:** gold communicates the current selection only. It is not a primary button, warning color, decorative accent or generic badge color.

### 3.2 Semantic status

| State | Foreground | Light surface | Examples |
| --- | --- | --- | --- |
| Success | `--success` · `#047857` | `--success-tint` · `#e7f4ec` | Approved, paid, completed, returned |
| Pending/warning | `--warning` · `#8a5a00` | `--warning-tint` · `#fcf3df` | Pending, due, awaiting review |
| Error/destructive | `--danger` · `#b3261e` | `--danger-tint` · `#fdeeec` | Rejected, failed, invalid |
| Neutral | `--ink-2` | `--paper` where appropriate | Draft, unknown, informational |

Always include a meaningful status label; do not encode the status only by color. Map module-specific status values to the common tones.

### 3.3 Theme behavior

- Default primary: `#1d2560` (college blue); default secondary selection color: `#c59b45`.
- `--menu-bg`, `--graph` and `--graph-ink` are fixed: they stay the same under every user theme.
- Use the `--theme-*` custom properties produced by `theme.js`; derived values are calculated for hover, foreground, tint and selection contrast.
- Do not hard-code blue or gold in page-level CSS. Changing a user theme must update the full interface consistently.
- For modules that do not share IMS's theme API yet, keep canonical defaults until a compatible preference integration is approved. Do not call an IMS-specific endpoint blindly.

## 4. Typography, spacing and visual measurements

| Property | Reference specification |
| --- | --- |
| Font family | `Archivo`, system-ui, sans-serif |
| Base text | 14px, line-height 1.5 |
| Page title | 26px, weight 600, line-height 1.2 |
| Section heading | 19px, weight 600, line-height 1.3 |
| Labels and table headings | 13px; labels weight 500, table headings weight 600 |
| Minimum data text | 13px |
| Key figure value | 26px, weight 600; tabular numbers |
| Shared spacing rhythm | 4, 8, 12, 16, 24, 32, 48px |
| Default radius | 6px; dialog uses the existing 8px radius |
| Standard button/input height | 40px |
| Compact button height | 32px |
| Icon-only standard button | 40 × 40px |
| Control horizontal padding | 12px inputs; 16px normal buttons |
| Masthead padding (desktop) | 24px vertical, 32px horizontal |
| Main content padding (desktop) | 24px top, 32px sides, 48px bottom |
| Focus indicator | 2px brand-text outline, 2px offset; compatible on dark surfaces |

Use actual typography and CSS from the reference instead of approximating its values with unrelated utility classes. Avoid a separate font family or default framework style for a module.

## 5. Shared application shell

### 5.1 Desktop structure

```text
┌──────────────────┬────────────────────────────────────────────────────┐
│ Profile / role   │ Solid brand masthead                               │
│                  │ Page title                                          │
│ Module navigation│ Search / relevant filters                           │
│                  ├───────────────┬────────────────────────────────────┤
│ Current item     │ Optional index│ White main content                 │
│ Gold marker      │ Categories    │ Figures / graph / section toolbar  │
│                  │ Counts        │ Table or form                      │
│ Settings / exit  │               │ Pagination / save                  │
└──────────────────┴───────────────┴────────────────────────────────────┘
```

- Use `AppShell` once per signed-in layout. Its desktop menu is **256px** wide and collapses to **70px**.
- Sidebar background uses `--menu-bg` (light grey) with a white hover. The selected item is a solid `--brand` fill with `--on-brand` text and a **3px** gold selection marker. Subitems sit beside a thin guide line.
- Sidebar profile header is at least 80px high; default menu item min-height is 40px; subitems are 36px high.
- The optional in-page `IndexNav` is distinct from the global sidebar. Its desktop width is 236px (212px at widths up to 1400px), with paper background and a thin divider.
- Use meaningful navigation labels and distinct icons; show only menu entries the role can access.
- Keep shell, masthead and main/index aligned. Do not put another full-page navigation inside an existing shell.

### 5.2 Responsive rules

The existing web system is desktop-first.

| Width | Expected behavior |
| --- | --- |
| 1440px | Primary desktop design and visual comparison |
| 1280px, 1920px | Confirm clean layout, readable data and consistent spacing |
| 1024px and above | Fixed shell navigation with collapsible sidebar |
| Up to 1023px | 52px mobile shell bar, off-canvas menu; page index stacks or uses tabs; filters reflow |
| 768px and 375px | Check tablet and phone usability, readable content and accessible controls |

Never allow the whole page to scroll sideways. A wide table may scroll horizontally in its own labeled region. Preserve the primary identifier column where the reference `DataTable wide` pattern supports it. Keep dialogs, filters and controls usable on narrow screens; do not simply hide essential information.

## 6. Component contract

Use these canonical components or faithful equivalents when a module uses a different frontend technology. Do not replace them with a new visual library merely for convenience.

| Component group | Reference file | Required components and behaviors |
| --- | --- | --- |
| Page layout | `page.jsx` | `Page`, `Masthead`, `FilterBar`, `Split`, `IndexNav`, `Main`, `Toolbar`, `KeyFigures` |
| Controls | `ui.jsx` | `Button`, `Field`, `Input`, `Select`, `Textarea`, `Checkbox`, `SearchSelect`, `Toggle` |
| Feedback | `ui.jsx` | `Loader`, `SkeletonRows`, `ButtonLoader`, `EmptyState`, `ErrorState`, `Notice`, `StatusBadge` |
| List controls | `ui.jsx`, `table.jsx` | `Pager`, `Chip`, `ColumnPicker`, `DataTable`, `PersonCell` |
| Forms | `form.jsx` | `FormDialog`, `FormGrid`, `SaveBar`, `FileField` |
| Record details | `record.jsx` | `RecordDrawer`, `RecordSection`, `Facts`, `FileViewer` |
| Dashboard | `dashboard.jsx` | `Panel`, `PanelLink`, `ProfileHead`, `useLoad`, `Tally`, `Lines`, `Bars`, `Share`, `Columns`, `Meter`, `MeterCell` |
| Reports | `charts.jsx`, `strip.jsx` | `BarPanel`, `PiePanel`, `MonthPanel`, `RegisterStrip`, `StripHead` |
| Dialogs and messages | `dialogs.js`, `src/ui/toast` | `confirmDialog`, `alertDialog`, toast |
| Authentication | `auth.jsx` | `AuthPage`, `PasswordField`, `StatusPage` |
| Icons | `icons.jsx` | `<Icon name="..." />` |

### 6.1 Buttons and actions

- Use `Button variant="main"` for the primary action, `line` for secondary actions, `ondark` on a dark masthead; use plain/link styles for lower-priority actions when appropriate.
- Prefer one primary action per action group. Use concise verbs such as `Add student`, `Save`, `Approve`, `Export`, `Search`, and `Retry`.
- Use `size="sm"` for compact actions and `size="icon"` only with an accessible name.
- Disabled actions have a real reason and cannot be activated; a write uses `loading` while pending.
- Destructive actions use the shared confirmation pattern and semantic danger tone when needed.

### 6.2 Forms and filters

- Place labels above fields; keep validation below the relevant field. Placeholder text does not replace a label.
- Use `Field` for labels, optional hints and error messages; only include hints that help prevent a mistake.
- Use filter bars in the masthead. Choose `SearchSelect` for long options and `Toggle` for a small set of mutually exclusive choices.
- Use `FormDialog` for manageable record edits and `FormGrid` to align controls; form fields reflow from a 220px minimum where space allows.
- Reference form dialog max width is 640px (with mobile margins). Use `SaveBar` for larger, editable sheets. Protect unsaved changes and preserve user input after validation failures.

### 6.3 Tables and record views

- Use `DataTable` with a clear header, 2px dark top register line, 1px dividers, normal white rows and a restrained hover effect.
- Reference header padding is 10px vertical; body cell padding is 14px vertical; normally 16px between columns.
- No zebra stripes, decorative outer card or heavy grid. Keep identifiers and action controls easy to locate.
- Support sorting, filtering, pagination, column selection or row selection only when they serve the task. Keep numeric values aligned using tabular numbers.
- Use `RecordDrawer` or appropriate record detail page for full records; a reference drawer is up to 1080px wide and fits narrow screens.
- An empty message belongs only to a successful request with zero results; render `ErrorState` outside a failed table.

### 6.4 Feedback and state transitions

| Situation | UI behavior |
| --- | --- |
| Fetching page/section | Canonical Register Ledger `Loader` or `SkeletonRows`; do not flash empty content |
| Submitting action | Inline `ButtonLoader`; prevent duplicate clicks and preserve context |
| Successful fetch, zero records | `EmptyState` with concise title and relevant action, if any |
| Failed fetch | `ErrorState` with appropriate retry; never show a false zero or empty state |
| Partial problem | `Notice`, while unaffected functionality remains available |
| Confirmed success | Shared toast or state update, based on server confirmation |
| Unauthorized | Use shared status page; do not reveal protected data |

Do not use `window.alert` or `window.confirm`. Confirmations identify the intended action and record and use concise action labels. Never report a save, payment or other persisted change until confirmed by the authoritative response.

### 6.5 Iconography

- Reuse the canonical `Icon` component and icon names from `icons.jsx`.
- The icon style is a 24px design grid, 1.7 stroke, simple shapes and one solid element where appropriate. Simple action icons use line style.
- Icons in one navigation or action group must have distinct meanings; do not reuse the same symbol for unrelated items.
- Do not import a different icon set in new matching pages. If a new symbol is needed, add it to the approved shared icon registry and use it in all relevant modules.

## 7. Page templates

| Template | Required structure | Suitable features |
| --- | --- | --- |
| Overview dashboard | Masthead or ProfileHead → KeyFigures → graph/Panel groups → filtered detail when relevant | Academic dashboard, fee summary, library statistics, hostel overview |
| Register/list | Masthead + FilterBar → optional IndexNav → Toolbar → relevant aggregate graph → DataTable → Pager | Students, books, payments, attendance records |
| Record book | Masthead → table → FormDialog for create/edit; import where supported | Activities, asset entries, fee heads |
| Entry sheet | Masthead and class/date selector → editable grid → SaveBar | Attendance, marks, bulk entry |
| Profile/detail | ProfileHead or title → IndexNav/sections → Facts → record actions | Student/staff profile, book/member details, transaction detail |
| Approval | Masthead → queue/filter → DataTable → RecordDrawer → approve/reject actions | Requests, corrections, administrative approvals |

For the canonical templates, study `src/records/pages/admin/AdminPanel.jsx`, `src/acadamic/pages/admin/Dashboard.jsx`, `src/records/pages/admin/StaffAnalyticsPage.jsx` and `src/records/pages/admin/StaffActivities.jsx` in the reference frontend. These paths are within `ims_frontend`.

## 8. Charts and data visualization

Show graphs where they answer a meaningful question. On overviews, dashboards and analytics pages, put graphs before detailed tables. On a register page, add a graph only if it adds useful context and represents the complete relevant dataset.

| Data purpose | Canonical component |
| --- | --- |
| Compare categories, departments or modules | `BarPanel` or `Bars` |
| Show meaningful parts of a whole | `PiePanel` (2–5 parts), `Share` for compact split bar |
| Compare ordered groups | `Columns` |
| Track monthly records | `MonthPanel` |
| Show percentage vs. a required threshold | `Meter` or `MeterCell` |
| Show which items have a record | `RegisterStrip` |
| Show one total | `KeyFigures`, not a decorative chart |

Use actual aggregated data, meaningful labels and accessible values or a table view. Do not chart only the currently loaded page of a paginated list as though it were the full dataset. Never use 3D charts, dual-axis decorative plots, fake analytics or invented counts. Bar graphs (`BarPanel`, `Bars`, `Columns`) use `--graph`; `MonthPanel` draws a `--graph-ink` line over a `--graph` fill. `Share`, `Meter` and toned `PiePanel` slices use green, amber and red for status; an untoned `PiePanel` keeps its own set of slice colors. Do not replace the common chart style with module-specific themes.

## 9. Authentication and interface language

Modules using a separate identity flow must retain the common authentication look while respecting the approved SSO flow. The canonical `AuthPage` uses a campus image and institutional identity panel on desktop (11:9 split), a white form area (max width 360px), approved college seal, Archivo typography and the shared controls. The existing layout stacks below 900px. Reuse approved campus/college assets; do not substitute a new logo or change the institution branding. Do not implement duplicate login mechanisms solely to match the design.

Use short, professional labels. Examples: `Students`, `Fee status`, `Books issued`, `Pending approvals`, `Save changes`, `No matching records`, `Could not load records`. Avoid promotional writing, unnecessary subtitles, emojis, artificial assistant narration, technical implementation details and instructions that only repeat the button label.

## 10. Integration for independent module repositories

### 10.1 Install the shared package

1. Place the supplied archive in the frontend's `vendor` folder and run `npm install ./vendor/ims-ui-kit-0.1.3.tgz`. See the bundled README.md for React 18 setup.
2. Track the archive and both npm manifests in your private repository. Use the same approved release across modules.
3. Reuse the CSS tokens and `.ds` scoped classes. Do not maintain conflicting copies of tokens or add global CSS overrides that change canonical components.
4. Reuse fonts, icons, signatures and layout patterns. Do not copy domain-specific pages or data. Port only approved UI assets and reusable primitives.
5. Keep module-specific data fetching, routes, role mapping and business rules local. Introduce small adapters where a reusable component currently imports IMS-specific services.
6. Submit changes to the common UI kit through review before upgrading all consuming modules together. A module should not silently fork the visual contract.

### 10.2 Portability notes

The package supplies compiled components and CSS. Use the adapters in README.md for routing, theme persistence, profile images and authorized navigation. Keep authentication and server access in your own module.

If a module is not React-based, implement equivalent markup and behavior from the agreed tokens, CSS/classes and component gallery. A native mobile implementation should preserve brand/semantic tokens and accessibility principles but may use platform-specific navigation when approved.

### 10.3 Representative React pattern

Use the actual shared component exports from the approved version. Example structure (illustrative; adapt import paths and data handling to the receiving module):

```jsx
import 'ims-ui-kit/styles.css';
import { Page, Masthead, Main, Toolbar, Button, EmptyState, ErrorState, DataTable } from 'ims-ui-kit';

export default function ModuleRegister({ rows, loading, error, retry, onCreate }) {
  const columns = [
    { key: 'reference', header: 'Reference', cell: (row) => row.reference },
    { key: 'name', header: 'Name', cell: (row) => row.name },
  ];

  return (
    <Page>
      <Masthead title="Records" />
      <Main>
        <Toolbar title="Records">
          <Button variant="main" onClick={onCreate}>Add record</Button>
        </Toolbar>
        {error ? <ErrorState title="Could not load records" onRetry={retry} /> : (
          <DataTable columns={columns} rows={rows} rowKey={(row) => row.id}
            loading={loading} empty={<EmptyState title="No records" />} />
        )}
      </Main>
    </Page>
  );
}
```

## 11. Acceptance checklist for every module

### Visual and interaction review

- [ ] Uses the agreed `Institute_management_system` design revision or compatible equivalent.
- [ ] Matches default colors, Archivo typography, spacing, control dimensions and icon style.
- [ ] Uses shared application shell, masthead, index pattern and selection indicators where appropriate.
- [ ] Uses shared form controls, table, loading, dialogs, toasts and status components rather than separately redesigned versions.
- [ ] Graphs use correct aggregate data, meaningful labels and common styling; no dummy values.
- [ ] Page-level code has no arbitrary hard-coded hex colors or unnecessary new styling library.
- [ ] No redundant headings, filler paragraphs, gradients, decorative tiles or heavy shadows.
- [ ] Default and custom themes preserve readable text, correct semantic states and consistent selection markers.
- [ ] Tested visual appearance at 1280, 1440, 1920, 768 and 375px; no whole-page horizontal overflow.
- [ ] Keyboard navigation, accessible field labels, focus indicators, contrast of at least 4.5:1 for normal text, readable errors and reduced-motion behavior checked.

### Functional and security review

- [ ] Loading, empty, error, permission-denied and populated states are distinct and verified.
- [ ] The backend enforces role and record ownership; UI restrictions do not substitute for authorization.
- [ ] Writes are confirmed by the server; duplicate submission is prevented and unsaved changes are handled.
- [ ] Production code contains no dummy records or credentials; failures are logged safely.
- [ ] Existing working functionality and routes are preserved.
- [ ] Module build and applicable tests pass; failures and unverified checks are reported truthfully.

### Cross-module approval

Compare against the installed kit rendered with the README example or the main IMS `/ui-kit` gallery when available. Review equivalent page templates side-by-side under the same viewport, theme and user-role context. Agree on intentional variations before merge. Matching feature data is not required; matching visual and interaction contracts is.

## 12. Ready-to-use instruction for developers and AI coding agents

Copy the following into the receiving module's developer instructions or give it to the coding agent before starting a UI task:

> Follow the installed ims-ui-kit DESIGN.md and skills/ims-ui-review/SKILL.md. Import the shared components and stylesheet from the package. Use Archivo typography, the canonical college-blue masthead, light grey sidebar with a solid blue selected item, light-blue bar graphs, gold only for current selection, thin register table dividers, 6px default radius, common buttons/forms/charts/dialogs/loading states and responsive page patterns. Keep module business logic, API routes and authorization independent. Adapt IMS-specific imports safely; do not copy credentials or assume another API's behavior. Preserve existing functionality and use real server data. Before delivery, compare equivalent screens at desktop/mobile widths, verify loading/empty/error/success states and run the module's build and applicable tests. Report any intentional differences or incomplete verification.

## 13. Reference provenance

- Reference repository: `Institute_management_system`.
- HEAD commit observed during inspection: `bf9ff698782eafa8a447aa449c5dce150c6a59a0`.
- The inspected working tree contains local changes to the design guide, visual components, CSS and UI-kit gallery. The current document describes those inspected files, **not** a certified immutable Git release. Pin a reviewed design-system version before distribution.
- This document defines shared UI standards only. It does not modify, build, deploy or visually certify any consuming module.
