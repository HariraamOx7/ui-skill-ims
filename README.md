# NEC IMS UI Kit

Shared, versioned React UI package derived from the current `Institute_management_system` design system. It contains the original visual primitives, assets and interactive component gallery, with portable adapters for independent module repositories.

## Install the skill once for all local projects

Extract the team ZIP anywhere and open a terminal in the extracted folder. With Node.js installed, run:

```sh
node setup-ims.cjs --global
```

This offline command copies the skill and guide into your home folder under `.agents/skills/ims-ui-review` (Codex CLI/IDE and Antigravity) and `.claude/skills/ims-ui-review` (Claude Code). It leaves the current project and npm dependencies untouched. Each developer runs it once per user account on each computer. Start a fresh session and try `$ims-ui-review` in Codex CLI/IDE or `/ims-ui-review` in Claude Code or Antigravity.

If the skill is already available from a project, avoid installing another project copy. For the React components alone, keep the supplied archive in the frontend's vendor folder and run `npm install ./vendor/ims-ui-kit-0.1.3.tgz` there. Existing project copies or Antigravity's own personal copy can take precedence. Verify the active copy if instructions differ.

For upgrades, back up any changed copies outside the skill directories before replacing them. To uninstall, remove only the two personal ims-ui-review folders created by this installer. The installer preserves differing files and leaves unrelated skills alone.

## Install in a separate React 18 module

Extract the entire team ZIP directly into `vendor` beside the frontend's `package.json`. Leave the .tgz inside it unopened. From that frontend directory run one command.

```sh
node vendor/setup-ims.cjs
```

This installs `ims-ui-kit-0.1.3.tgz` through npm and adds the project skill in .agents/skills and .claude/skills. No IMS checkout or manual rules prompt is needed. npm requires the normal dependency registry or cache. For just the skill, run `node vendor/setup-ims.cjs --skills-only` instead. That works offline without npm or React.

Open this project in a new agent session. Use `$ims-ui-review` in Codex CLI or IDE, or `/ims-ui-review` in Claude Code and Antigravity. See [RULES.md](RULES.md) for examples and troubleshooting.

Commit both project skill directories, the vendor folder, `package.json` and `package-lock.json` together in your private module repository. Check that Git includes the archive even if your ignore rules exclude `*.tgz`. Other developers and CI can then run `npm ci` directly. For upgrades, follow the upgrade instructions in RULES.md.

The installed guide is `node_modules/ims-ui-kit/DESIGN.md`. See [review skill setup](#use-the-ims-ui-review-skill) below. The gallery and source development commands are optional for module developers.

## Connect the kit to your app

Add the original font to the document head so the typography matches the main IMS:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@75..125,400..700&display=swap" rel="stylesheet">
```

If the host cannot use an external font service, provide an approved local Archivo font with the same variable weight/width range.

Import the package stylesheet once, preferably after the host's base/reset CSS. It contains the canonical `.ds` scoped styles and the legacy global feedback theme from the IMS; review pre-existing global CSS conflicts during integration.

```jsx
import 'ims-ui-kit/styles.css';
import { KitProvider, FeedbackHost, AppShell, Page, Masthead, Main,
  Toolbar, Button, DataTable, EmptyState, ErrorState } from 'ims-ui-kit';
import { Link, useLocation } from 'react-router-dom';

function ModuleLayout({ user, authorizedNavigation, onLogout, children }) {
  const { pathname } = useLocation();
  return (
    <KitProvider namespace="nec:my-module" LinkComponent={Link}>
      <FeedbackHost />
      <AppShell user={user} roleLabel="Staff" nav={authorizedNavigation}
        currentPath={pathname} onLogout={onLogout}>
        {children}
      </AppShell>
    </KitProvider>
  );
}

function Register({ rows, loading, error, retry, onCreate }) {
  const columns = [
    { key: 'name', header: 'Name', cell: row => row.name },
    { key: 'reference', header: 'Reference', cell: row => row.reference },
  ];
  return <Page>
    <Masthead title="Register" />
    <Main>
      <Toolbar title="Records"><Button variant="main" onClick={onCreate}>Add record</Button></Toolbar>
      {error ? <ErrorState title="Could not load records" onRetry={retry} /> :
       <DataTable rows={rows} loading={loading} columns={columns} rowKey={row => row.id}
         empty={<EmptyState title="No records" />} />}
    </Main>
  </Page>;
}
```

The host must put `ModuleLayout` inside its router, load real records (`rows` is an array), and check access on the backend. The library never authenticates a person or grants a permission. For a host without React Router, omit `LinkComponent` and use normal href strings; the default link is an anchor. Supply a module-specific `namespace` so sidebar and index preferences do not conflict.

## Portable adapters

| Adapter / prop | What the host provides |
| --- | --- |
| `KitProvider` `LinkComponent` | Optional `forwardRef`-compatible router link accepting `to`, `state`, and normal link props |
| `KitProvider` `namespace` | Unique namespace for non-sensitive UI collapse preferences |
| `KitProvider` `resolvePhoto` | Optional function mapping profile image values to approved URLs |
| `AppShell` `nav` | Already-authorized menu entries `{ label, icon, to, badge? }` or groups `{ label, icon, items }` |
| `AppShell` `user` | Presentation-only user `{ name, photo }`; `username`, `userName`, `profileImage` also accepted |
| `AppShell` `currentPath` | Current pathname from the host router |
| `AppShell` `onLogout` | Host logout callback; omitted when unavailable |
| `AppShell` `theme`, `onThemeChange` | Host-owned saved theme (`{ primary, secondary }` or `null`) and async persistence callback; the theme dialog previews and rolls back on cancellation |
| `FeedbackHost` | Mount once, only if the host does not already mount matching feedback components. `datePicker={false}` disables the global date picker. |

The kit does not make any IMS API calls. Provide a saved theme only after validation as two six-digit hexadecimal colors; reject the callback if persistence fails. Use `applyTheme(null)` to reset, and keep the host's SSO/session and profile-image authorization independent.

## Source of truth and changes

- `src/design/design.css` is copied byte-for-byte from the IMS source as of 30 December 2026 (college-blue design).
- `src/design/theme.js`, `icons.jsx`, controls, charts, forms, record and table components preserve the reference implementation. The original campus and seal assets are included for matching institutional authentication screens; do not distribute them outside authorized IMS use.
- The shell, navigation, image resolution and UI preference storage are adapted for independent applications. The old application-specific routes, theme API, global legacy panel override, auth context and configuration are deliberately not included.
- `DESIGN.md` contains the shared design principles, layout and approval checklist. Some paths there refer to the original IMS repository for provenance; consume exports from this package instead of copying its internal imports.
- Reference HEAD: `bf9ff698782eafa8a447aa449c5dce150c6a59a0`. The extraction includes the local working-tree design changes, not just the committed files.

## Use the IMS UI review skill

Start with [RULES.md](RULES.md) for a reusable instruction, setup by agent capability and example prompts. The team ZIP includes a readable copy alongside the npm archive.

The installer copies the complete [ims-ui-review](skills/ims-ui-review/SKILL.md) skill and its design guide. A plain npm install only provides the library. Use the skill-only command if the library is already installed.

The [visual test guide](skills/ims-ui-review/references/visual-tests.md) explains how to compare five browser widths with reviewed baselines. These checks run separately from npm test.

## For maintainers with the source checkout

```powershell
cd ims-ui-kit
npm ci
npm run dev
```

Open the URL printed by Vite. The gallery uses example data for demonstration only. Production components receive real data and actions from the host.

```powershell
npm test
npm run build
npm run build:demo
```

The package runs with React 18. It does not require Tailwind in consuming applications. Tailwind is used only by the gallery during development. The `dist` folder is the packaged JavaScript/CSS; rebuild it whenever the source changes.

## Release checklist

Review the source and assets with the IMS maintainers. Run `npm test`, `npm run build`, `npm run build:demo`, and compare the gallery with the current main IMS across supported widths. Tag the reviewed version and pin it in each module. Change shared tokens/components here rather than forking them per repository. Do not use sample gallery records in production.

Internal project use only; this is not a public release or a replacement for application-level security checks.
