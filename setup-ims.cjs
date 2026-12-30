const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const name = 'ims-ui-review';
const archive = 'ims-ui-kit-0.1.3.tgz';
const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');
const normalize = text => text.replace(/\r\n/g, '\n');

function setup(root, skillsOnly, personal) {
  if (!path.isAbsolute(root) || root === path.parse(root).root)
    throw Error('Expected an absolute user or project directory.');
  if (personal && fs.existsSync(path.join(root, '.gemini/config/skills', name, 'SKILL.md')))
    console.warn('Antigravity already has a higher-priority personal copy. Check ~/.gemini/config/skills/ims-ui-review before use.');
  const files = new Map([
    ['references/DESIGN.md', read('DESIGN.md')],
    ...['SKILL.md', 'references/review.md', 'references/visual-tests.md',
      'assets/ims-ui.spec.cjs.example'].map(file => [file, read('skills/' + name + '/' + file)]),
  ]);
  const pending = [];
  // Preflight both locations before installing or creating anything.
  for (const agent of ['.agents', '.claude']) {
    for (const [file, body] of files) {
      const target = path.join(root, agent, 'skills', name, file);
      let current = root;
      for (const part of path.relative(root, target).split(path.sep)) {
        current = path.join(current, part);
        const stat = fs.lstatSync(current, { throwIfNoEntry: false });
        if (!stat) break;
        if (current === target ? !stat.isFile() : !stat.isDirectory())
          throw Error('Unexpected path or symlink at ' + current);
      }
      if (!fs.existsSync(target)) pending.push([target, body]);
      else if (normalize(fs.readFileSync(target, 'utf8')) !== normalize(body))
        throw Error('Different skill file already exists. Review and back it up before upgrading ' + target);
    }
  }
  if (!skillsOnly) {
    if (!fs.existsSync(path.join(root, 'package.json')) ||
        path.relative(root, __dirname) !== 'vendor' || !fs.existsSync(path.join(__dirname, archive)))
      throw Error('Extract the ZIP into vendor beside package.json and run node vendor/setup-ims.cjs from the frontend root.');
    const result = spawnSync('npm install ./vendor/' + archive, {
      cwd: root, stdio: 'inherit', shell: true,
    });
    if (result.error) throw result.error;
    if (result.status !== 0) throw Error('npm install failed. Skill files were left unchanged.');
  }
  for (const [target, body] of pending) {
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, body, { flag: 'wx' });
  }
  console.log((personal ? 'Personal skills ready in ' : 'Project skills ready in ') + root + ' (' + pending.length + ' files added).');
  console.log('Codex CLI/IDE $ims-ui-review | Claude Code and Antigravity /ims-ui-review');
}

if (require.main === module) {
  try {
    const args = process.argv.slice(2);
    if (args.length && (args.length !== 1 || !['--skills-only', '--global'].includes(args[0])))
      throw Error('Usage: node vendor/setup-ims.cjs [--skills-only | --global]');
    const personal = args[0] === '--global';
    setup(personal ? require('node:os').homedir() : process.cwd(), personal || args[0] === '--skills-only', personal);
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
