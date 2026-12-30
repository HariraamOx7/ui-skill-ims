# Review a rendered IMS page

Start with the primary task. Can a staff member find a record, act on it and tell whether the action succeeded? Prioritize inaccessible actions, misleading data and lost input over cosmetic drift.

| Inspect | Failure to look for | Correction to try |
| --- | --- | --- |
| Shell | Double masthead, mismatched selection, wrong font | Mount one shared shell, check the current route and verify Archivo loaded |
| Hierarchy | Repeated titles, competing primary buttons, decorative cards | Keep one clear heading and emphasize the next action in each context |
| Alignment | Filters and table edges drift, icons sit off centre | Compare container padding and control variants before adding margins |
| Register | Long names push actions off screen, amounts wrap, filters leave a stale page | Test long values and the last page, align amounts, keep scrolling local to the table and reset paging on filter changes |
| Entry sheet | Save bar covers the final row or keyboard focus | Check the last editable cell, reserve space for sticky controls and preserve edits on failure |
| Dialog or drawer | Focus escapes, errors vanish, action buttons fall below the viewport | Check labels, Tab and Shift+Tab, dismissal, focus return and scrolling at small heights |
| Overview | Chart totals disagree with filters or rely on colour alone | Verify the aggregation, units, legend and text equivalent against the same records |
| Approval | Selected record changes while a request is pending | Confirm record identity, prevent duplicate submission and show only server-confirmed outcomes |

## Measure against the current guide

Check sections 3–6 and 11 of DESIGN.md. Current reference values include 4/8/12/16/24/32/48px spacing, 26px page titles, 19px section titles, 14px body, 13px labels, 40px controls and 32px compact buttons. Use existing tokens and variants. Check focus visibility, 4.5:1 normal text contrast, accessible names, reduced motion and non-colour status cues.

At 375px open navigation, filters and dialogs. At 768px check the transition between collapsed and expanded layouts. At desktop widths compare gutters, line lengths, table density and whitespace. Check zoom and long values. Do not hide page overflow to conceal clipped controls.

Distinguish a failed load from an empty result and a permission denial. Check retry, pending submission, validation and partial failure where relevant. Verify that refreshing a successful change shows the saved result.
