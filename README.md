# IMS UI Review Skill & React UI Kit

Use `ims-ui-review` to check IMS screens for layout, accessibility and interaction problems. The optional React 18 package provides the shared components. You can use both without access to the main IMS repository.

## Install the skill once

With Git and Node.js installed, run these commands from the folder where you keep your projects.

```sh
git clone https://github.com/HariraamOx7/ui-skill-ims.git
cd ui-skill-ims
node setup-ims.cjs --global
```

**Already cloned or downloaded the ZIP?** Open the folder containing `setup-ims.cjs` and run only the last command. No `npm install` is needed for the skill. The installer copies the guide, checklist and test template to your personal skill folders. It leaves project dependencies unchanged.

## Try a review

Open your own module in a fresh agent session. Choose the command for your tool.

| Tool | Example prompt |
| --- | --- |
| Codex CLI or IDE | `$ims-ui-review Review the Fees dashboard at mobile and desktop widths. Report issues without editing files.` |
| Claude Code | `/ims-ui-review Check keyboard navigation in the admission form. Report issues without editing files.` |
| Antigravity | `/ims-ui-review Review the Library register at 375px. Check whether row actions are visible.` |

To request a fix, specify the page and what must stay unchanged. For example, ask the agent to fix clipped table actions while preserving the payment flow. See [RULES.md](RULES.md) for more examples.

### Installation scope and updates

- **Global** installs under `~/.agents/skills/ims-ui-review` for Codex and Antigravity and `~/.claude/skills/ims-ui-review` for Claude Code. Run once per user account on each computer.
- **One project only** uses the current working directory. From your module root, run `node ../ui-skill-ims/setup-ims.cjs --skills-only` if the two repositories are siblings. Adjust the script path if needed.
- **Update** by running `git pull --ff-only` in the clone and rerunning the installer. It preserves differing files. If a conflict is reported, review and move the old skill folders to a backup outside the discovery paths before retrying.
- **Uninstall** by removing only the two installed `ims-ui-review` folders. If a different version still appears, check for project copies or an Antigravity-specific copy.

## Optional React 18 components

The global skill provides design guidance. Install the component package separately in each frontend that imports it.

### From a GitHub clone

The clone and GitHub's automatic source ZIP contain the kit source. To create the npm archive from the checked-in build, run this in the repository root.

```sh
npm pack
```

Copy the resulting `ims-ui-kit-0.1.3.tgz` into your frontend's `vendor` folder beside `package.json`. From the frontend root, run the following command.

```sh
npm install ./vendor/ims-ui-kit-0.1.3.tgz
```

Keep the archive, package.json and package-lock.json together in the module repository so teammates and CI can run `npm ci`. Check that ignore rules allow the archive.

### From a prepared team ZIP

Use this option for a project-local skill plus the components. The prepared ZIP includes the npm archive. Extract its contents directly into the frontend's `vendor` folder. Confirm that `vendor/setup-ims.cjs` and `vendor/ims-ui-kit-0.1.3.tgz` exist. Run this from the frontend root, one level above `vendor`.

```sh
node vendor/setup-ims.cjs
```

If you already installed the global skill, use the npm command above to avoid duplicate skill copies.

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
cd ui-skill-ims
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
