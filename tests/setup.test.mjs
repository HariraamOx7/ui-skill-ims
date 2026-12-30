import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, mkdirSync, writeFileSync, existsSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const installer = fileURLToPath(new URL('../setup-ims.cjs', import.meta.url));
const roots = ['.agents', '.claude'].map(a => join(a, 'skills', 'ims-ui-review'));
function fixture(t) {
  const dir = mkdtempSync(join(tmpdir(), 'ims setup '));
  t.after(() => rmSync(dir, {recursive:true, force:true}));
  return { dir, run: (...args) => spawnSync(process.execPath,[installer,...args],{cwd:dir,encoding:'utf8'}) };
}
test('offline installer supplies both agents and reruns without changes', t => {
  const {dir,run} = fixture(t);
  const result = run('--skills-only');
  assert.equal(result.status,0,result.stderr);
  for (const root of roots) {
    const read = file => readFileSync(join(dir,root,file),'utf8');
    assert.match(read('SKILL.md'),/^---\r?\nname: ims-ui-review/);
    for (const file of ['references/DESIGN.md','references/review.md','references/visual-tests.md','assets/ims-ui.spec.cjs.example'])
      assert.ok(read(file).length);
  }
  assert.match(run('--skills-only').stdout,/0 files added/);
  assert.equal(existsSync(join(dir,'node_modules')),false);
});
test('installer preserves custom files without partially installing the other agent', t => {
  const {dir,run} = fixture(t);
  mkdirSync(join(dir,roots[1]),{recursive:true});
  const file = join(dir,roots[1],'SKILL.md');
  writeFileSync(file,'custom');
  assert.equal(run('--skills-only').status,1);
  assert.equal(readFileSync(file,'utf8'),'custom');
  assert.equal(existsSync(join(dir,roots[0])),false);
  assert.equal(run('--unknown').status,1);
});
test('global mode installs once outside the project and protects personal edits', t => {
  const {dir} = fixture(t);
  const home = join(dir,'test home');
  mkdirSync(home);
  const mock = join(dir,'home.cjs');
  writeFileSync(mock, "require('node:os').homedir = () => " + JSON.stringify(home));
  const globalRun = () => spawnSync(process.execPath,['--require',mock,installer,'--global'],{cwd:dir,encoding:'utf8'});
  const result = globalRun();
  assert.equal(result.status,0,result.stderr);
  for (const root of roots) {
    assert.equal(existsSync(join(dir,root)),false);
    assert.match(readFileSync(join(home,root,'SKILL.md'),'utf8'),/name: ims-ui-review/);
    assert.ok(existsSync(join(home,root,'references/DESIGN.md')));
  }
  assert.equal(existsSync(join(dir,'node_modules')),false);
  assert.match(globalRun().stdout,/0 files added/);
  const file = join(home,roots[0],'SKILL.md');
  writeFileSync(file,'personal changes');
  assert.equal(globalRun().status,1);
  assert.equal(readFileSync(file,'utf8'),'personal changes');
});
