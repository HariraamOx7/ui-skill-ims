# IMS UI rules for AI coding agents

Use these rules for React web modules such as Fees, Library and Admission. Everything the agent needs for design review is in the supplied kit. Access to the main IMS repository is optional.

## Install the skill once for all local projects

Extract the team ZIP anywhere and open a terminal in the extracted folder. With Node.js installed, run:

```sh
node setup-ims.cjs --global
```

This offline command copies the skill and guide into your home folder under `.agents/skills/ims-ui-review` (Codex CLI/IDE and Antigravity) and `.claude/skills/ims-ui-review` (Claude Code). It leaves the current project and npm dependencies untouched. Each developer runs it once per user account on each computer. Start a fresh session and try `$ims-ui-review` in Codex CLI/IDE or `/ims-ui-review` in Claude Code or Antigravity.

If the skill is already available from a project, avoid installing another project copy. For the React components alone, keep the supplied archive in the frontend's vendor folder and run `npm install ./vendor/ims-ui-kit-0.1.3.tgz` there. Existing project copies or Antigravity's own personal copy can take precedence. Verify the active copy if instructions differ.

For upgrades, back up any changed copies outside the skill directories before replacing them. To uninstall, remove only the two personal ims-ui-review folders created by this installer. The installer preserves differing files and leaves unrelated skills alone.

## Quick start for native commands

Extract the ZIP directly into the frontend's vendor folder. Run `node vendor/setup-ims.cjs` in that frontend and open it in a fresh session. Try one of these prompts.

| Agent | Prompt |
| --- | --- |
| Codex CLI or IDE | `$ims-ui-review Review the Library register at 375px. Do not edit files.` |
| Claude Code | `/ims-ui-review Review the Library register at 375px. Do not edit files.` |
| Antigravity | `/ims-ui-review Review the Library register at 375px. Do not edit files.` |

Codex and Antigravity share `.agents/skills/ims-ui-review`. Claude Code uses `.claude/skills/ims-ui-review`. Both contain the same design guide, checklist and test template. Commit both folders to the module repository so teammates can invoke the skill immediately after cloning. No personal settings are changed.

For just the skill, run `node vendor/setup-ims.cjs --skills-only`. If your team opens the parent repository instead of the frontend, run the skill-only command from that root with the script path adjusted, for example `node frontend/vendor/setup-ims.cjs --skills-only`. The current directory determines the scope.

If the command is missing, verify the installed SKILL.md paths, reopen the workspace and check whether project skills are enabled. In Codex CLI or IDE try `/skills`. For upgrades, extract the new release into vendor and rerun setup. Identical files are preserved. If files differ, review local edits and move the two old ims-ui-review directories outside skill discovery paths as backups before retrying. Reapply intentional changes after review.

## Fallback for other agents

1. Install the archive following README.md. The kit folder is now `node_modules/ims-ui-kit` relative to the frontend. If the repository root contains a frontend subfolder, include that prefix in the instruction below.
2. If the agent ignores dependencies, copy DESIGN.md, RULES.md and the complete skills folder from the team ZIP to `docs/ims-ui` in the module. Keep the folder structure. Replace `node_modules/ims-ui-kit` with `docs/ims-ui` in the instruction. Refresh those files when upgrading the package.
3. Choose the method your agent supports. Preserve existing project instructions. A file named RULES.md alone does not guarantee automatic use.

| Agent capability | How to apply the rules |
| --- | --- |
| Project instructions | Append the block below to the project's instruction file, such as AGENTS.md or CLAUDE.md, or paste it into the workspace rules editor. Scope it to web UI tasks. |
| Native skills | Register the entire skills/ims-ui-review folder using the agent's skill setup. Request ims-ui-review explicitly and keep the project instruction for the location of DESIGN.md. |
| Chat with file access | Paste the block at the start of the task and point to the actual kit folder. |
| Chat without local file access | Attach DESIGN.md, skills/ims-ui-review/SKILL.md, references/review.md from that skill and relevant sanitized screenshots or code. Paste the block and tell the agent to use the attachments. Only share material the service is authorized to receive. |

## Copy into your agent

```text
For IMS web UI tasks, use the ims-ui-review skill. Read these files first
under node_modules/ims-ui-kit or use their supplied equivalents.
- DESIGN.md
- skills/ims-ui-review/SKILL.md
- skills/ims-ui-review/references/review.md

Identify the route, role, main task and matching page template. For review
requests, report findings without edits. For implementation requests, fix
issues within scope and recheck them. Preserve the module's existing API,
permissions, routes and business logic. Never edit node_modules or dist.

Use ims-ui-kit exports and its stylesheet. Reuse the shell, controls, icons,
spacing and typography. Check alignment, action hierarchy, long values,
table overflow, keyboard focus and error feedback. Avoid duplicate headings,
unnecessary cards and one-off overrides. Keep data and authentication local
to the module. Never put credentials or private records into prompts or tests.

Inspect the rendered page at 375, 768, 1280, 1440 and 1920 CSS pixels.
Check applicable loading, empty, error, restricted and populated states.
Exercise the main interaction with safe test data. Run relevant tests and
the module build. Report issues, changes, evidence and unverified checks.
If files or browser access are missing, state what is unavailable. Continue
with the available evidence and never infer a visual pass from a build.
```

## Check that the agent is using the skill

Start a new session and try this read-only request.

> Review our Library register using ims-ui-review. Before suggesting changes, name the files you actually read, the matching page template and its expected layout. Inspect how a long book title affects the actions at 375px. Report any checks you could not run. Do not edit files.

Expect the agent to identify the register/list template, cite a specific observation or explain the missing evidence, and leave the code unchanged. If it cannot find the files, use the docs copy or attachments above.

For a repair, try this request.

> Use ims-ui-review to fix the Fee Portal register's clipped actions on narrow screens. Keep the payment flow unchanged. Show the affected widths, what changed and the results of the checks you ran.

For repeatable screenshot tests, see skills/ims-ui-review/references/visual-tests.md. Replace the gallery example with a route in your own module and review new baselines before accepting them.
