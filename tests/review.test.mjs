import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('the published review workflow includes its instructions and linked resources', () => {
  const root = new URL('../', import.meta.url);
  const read = url => readFileSync(url, 'utf8');
  const pkg = JSON.parse(read(new URL('package.json', root)));
  assert.ok(pkg.files.includes('skills'));
  const skill = new URL('skills/ims-ui-review/SKILL.md', root);
  const main = read(skill);
  assert.match(main, /^---\r?\nname: ims-ui-review\r?\ndescription: .+\r?\n---/);
  for (const [, path] of main.matchAll(/\]\(([^)]+)\)/g)) {
    assert.ok(read(new URL(path, skill)).trim(), path);
  }
});
