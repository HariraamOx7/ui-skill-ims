import test from 'node:test';
import assert from 'node:assert/strict';
import { findCurrent } from '../src/design/shell/navigation.js';
import { DEFAULT_THEME, themeVars, contrast } from '../src/design/theme.js';

const nav = [{ label:'Home', to:'/' }, { label:'Records', items:[{ label:'Students', to:'/students' }, { label:'Reports', to:'/students/reports' }] }];

test('selects exact and most specific nested navigation', () => {
  assert.equal(findCurrent(nav, '/').to, '/');
  assert.equal(findCurrent(nav, '/students/reports/2026').to, '/students/reports');
  assert.equal(findCurrent(nav, '/students/12').group, 'Records');
  assert.deepEqual(findCurrent(nav, '/students2'), {});
});
test('default theme matches the source and overrides reset', () => {
  assert.deepEqual(DEFAULT_THEME, { primary:'#1d2560', secondary:'#c59b45' });
  assert.deepEqual(themeVars(DEFAULT_THEME), {});
  assert.ok(contrast(DEFAULT_THEME.primary, '#ffffff') >= 4.5);
});
test('custom themes derive legible foreground and selection markers', () => {
  const vars = themeVars({ primary: '#eedd88', secondary: '#eeeeee' });
  assert.ok(contrast(vars['--theme-brand'], vars['--theme-on-brand']) >= 4.5);
  assert.ok(contrast(vars['--theme-gold'], '#ffffff') >= 3);
});
