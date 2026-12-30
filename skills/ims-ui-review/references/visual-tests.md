# Run the visual checks

Use the consuming frontend's Playwright Test setup with Chromium and a local test server. Copy assets/ims-ui.spec.cjs.example from this skill into its test directory as ims-ui.spec.cjs. Set use.baseURL in the Playwright configuration to the server origin. The initial case targets the standalone gallery served by npm run dev in the kit.

For a module, replace the gallery case. Give each route, role and state combination a distinct id. Choose a unique visible marker that appears when the intended data is ready. A generic page title can match a loading state. Use the project's authenticated test fixtures, fixed test records, stable fonts, browser version, OS and theme. Never commit session files or personal information.

Run `npx playwright test ims-ui.spec.cjs --workers=1`. On the first run, missing snapshots are expected. Inspect all five images against the approved reference and correct any defects. Only after review, create or refresh the intended baselines with `npx playwright test ims-ui.spec.cjs --workers=1 --update-snapshots`. Rerun without the update flag and inspect any differences. Never refresh baselines simply to clear a failure.

The test checks the ready marker, document overflow and screenshot drift. It cannot establish correct focus order, permissions, record accuracy or whether a layout is usable. Follow the manual checklist too.
