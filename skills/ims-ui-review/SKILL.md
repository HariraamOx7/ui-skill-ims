---
name: ims-ui-review
description: Build, refine or audit NEC IMS web pages using the shared IMS UI kit. Use for dashboards, registers, forms, approvals, responsive layout defects and visual inconsistencies across Fees, Library, Admission and other IMS web modules.
---

# IMS page review

Apply IMS conventions only to NEC IMS work or when explicitly requested. For other projects follow their own rules. Resolve references and assets relative to this skill directory. A personal installation supplies guidance only. Check the current project for the React package before importing it.

For an audit, report findings without edits. For implementation or repair, fix issues within the requested scope and repeat the affected checks. Preserve business rules, routes, authorization, records and working interactions.

## Establish the reference

1. Identify the route, role, primary task and expected outcome. Capture the current view before editing when possible. Use authorized test records and keep private screenshots out of version control.
2. Read the module instructions and the matching DESIGN.md. For project and personal installations, open references/DESIGN.md beside this skill first. In the main repo use the root guide and ims_frontend/src/design. In a consumer check the pinned ims-ui-kit version, its DESIGN.md and exports. The package guide is two levels above this file when read inside the kit. For an installed copy look in the frontend's node_modules/ims-ui-kit. Flag conflicting revisions before changing shared styling.
3. Compare with the closest working IMS page at the same width, theme and role. Use /ui-kit or the standalone gallery for individual components. If references are unavailable, record the limitation and use the documented template.

## Compose the page

Choose the template in section 7. For example, a Fees register needs filters, totals for the filtered records, a table and pagination. A payment detail view needs facts and record actions. Avoid carrying dashboard cards into every view.

Trace each mismatch to its source. Check stylesheet order, font loading and shell nesting first. Then inspect parent grid sizing, component props and local overrides. Reuse supported variants and tokens. Fix a module layout in its own container. If the same defect reproduces in the gallery, document the shared cause and change the kit only when in scope. Never edit generated bundles or installed dependencies.

## Inspect and verify

Use [the review checklist](references/review.md) for the applicable patterns. Render at 375, 768, 1280, 1440 and 1920 CSS pixels. Inspect screenshots and computed layout, then exercise the primary task with keyboard and pointer. Use a safe test environment for writes. Test relevant loading, empty, failed, restricted and populated states. Never bypass login or substitute production data.

When Playwright Test is available, use [the visual test template](assets/ims-ui.spec.cjs.example) following [the setup notes](references/visual-tests.md). Otherwise inspect manually in a browser. A passing screenshot comparison still requires checking usability. If rendering is blocked, continue static review and identify exactly what remains unverified.

Run applicable module tests and build. Recheck affected widths after fixes. Report findings in order of impact, giving route, role, width, observed problem, user impact, source and correction. Separate verified fixes from remaining issues. Include actual test results and intentional deviations. Never claim visual approval from source inspection alone.
