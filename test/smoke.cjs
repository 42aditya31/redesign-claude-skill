'use strict';
// Smoke test for the installer, the guard and the plugin files. Run with `npm test` or `node test/smoke.cjs`.
// It installs into temporary folders only. It never touches your real Claude Code settings.
const fs = require('node:fs');
const os = require('node:os');
const p = require('node:path');
const crypto = require('node:crypto');
const {spawnSync, execFileSync} = require('node:child_process');

const repo = p.resolve(__dirname, '..');
const {GUIDE_SHA, KNOWN, KNOWN_TEMPLATES} = require(p.join(repo, 'install.cjs'));
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
const lf = b => Buffer.from(b.toString('utf8').replace(/\r\n/g, '\n'));
// macOS keeps its temp folder behind a symlink (/var -> /private/var), which the installer refuses.
const tmp = fs.realpathSync.native(fs.mkdtempSync(p.join(os.tmpdir(), 'redesign-smoke-')));
let failures = 0;
function ok(cond, name, detail) {
  console.log((cond ? 'ok   ' : 'FAIL ') + name + (cond || !detail ? '' : '\n     ' + detail));
  if (!cond) failures++;
}
function node(args, opts = {}) {
  const r = spawnSync(process.execPath, args, {encoding: 'utf8', ...opts});
  return {code: r.status, out: (r.stdout || '') + (r.stderr || '')};
}
function install(config) {
  return node([p.join(repo, 'install.cjs')], {env: {...process.env, CLAUDE_CONFIG_DIR: config}});
}
function guard(file, event, plugin) {
  const r = spawnSync(process.execPath, [file].concat(plugin ? ['--plugin'] : []), {input: typeof event === 'string' ? event : JSON.stringify(event), encoding: 'utf8'});
  return {code: r.status, out: r.stdout || ''};
}
const denied = r => r.out.includes('"permissionDecision":"deny"');

// Versions and hashes stay in step.
const pkg = JSON.parse(fs.readFileSync(p.join(repo, 'package.json'), 'utf8'));
const plugin = JSON.parse(fs.readFileSync(p.join(repo, '.claude-plugin', 'plugin.json'), 'utf8'));
JSON.parse(fs.readFileSync(p.join(repo, '.claude-plugin', 'marketplace.json'), 'utf8'));
JSON.parse(fs.readFileSync(p.join(repo, 'hooks', 'hooks.json'), 'utf8'));
const skillSrc = fs.readFileSync(p.join(repo, 'skills', 'redesign', 'SKILL.md'), 'utf8');
ok(plugin.version === pkg.version, 'plugin.json and package.json versions match', plugin.version + ' vs ' + pkg.version);
ok(skillSrc.includes('version: "' + pkg.version + '"'), 'SKILL.md version matches package.json');
const readme = fs.readFileSync(p.join(repo, 'README.md'), 'utf8');
ok(readme.includes('npx github:42aditya31/redesign-claude-skill#v' + pkg.version) && readme.includes('· v' + pkg.version), 'README pins and shows the current version');
ok(/^agent: redesign:art-of-seeing-preview$/m.test(skillSrc), 'SKILL.md names the plugin agent');
const guardSrc = fs.readFileSync(p.join(repo, 'skills', 'redesign', 'guard.cjs'), 'utf8');
ok(guardSrc.includes("GUIDE_SHA = '" + GUIDE_SHA + "'"), 'guard.cjs and install.cjs share GUIDE_SHA');
const guideBuf = fs.readFileSync(p.join(repo, 'skills', 'redesign', 'references', 'The-Art-of-Seeing-Claude-Code.md'));
ok(sha(lf(guideBuf)) === GUIDE_SHA, 'GUIDE_SHA matches the bundled guide', 'guide is ' + sha(lf(guideBuf)));
const lastLine = lf(guideBuf).toString('utf8').trimEnd().split('\n');
ok(lastLine[lastLine.length - 1] === 'END OF FILE', 'guide ends with END OF FILE');
const endMatch = skillSrc.match(/`END OF FILE` at line (\d+)/);
ok(endMatch && Number(endMatch[1]) === lastLine.length, 'SKILL.md states the guide length', 'guide has ' + lastLine.length + ' lines');

// Fresh install, then a second run.
const config = p.join(tmp, 'claude-config');
let r = install(config);
ok(r.code === 0 && r.out.includes('Installed personal /redesign'), 'fresh install', r.out);
const dst = p.join(config, 'skills', 'redesign');
const installedSkill = fs.readFileSync(p.join(dst, 'SKILL.md'), 'utf8');
ok(/^agent: art-of-seeing-preview$/m.test(installedSkill), 'installed SKILL.md uses the personal agent name');
const agentFile = fs.readFileSync(p.join(config, 'agents', 'art-of-seeing-preview.md'), 'utf8');
ok(agentFile.includes(JSON.stringify(p.join(dst, 'guard.cjs'))), 'agent hook points at the installed guard');
r = install(config);
ok(r.code === 0 && r.out.includes('Already installed'), 'second run changes nothing', r.out);

// Every installed file must be listed in KNOWN, so the next release can upgrade it.
for (const rel of Object.keys(KNOWN)) {
  const h = sha(lf(fs.readFileSync(p.join(dst, rel))));
  ok(KNOWN[rel].includes(h), 'KNOWN lists this release of ' + rel, "add '" + h + "', // v" + pkg.version + " to KNOWN['" + rel + "'] in install.cjs");
}
const tplHash = sha(lf(fs.readFileSync(p.join(repo, 'agent.template.md'))));
ok(KNOWN_TEMPLATES.includes(tplHash), 'KNOWN_TEMPLATES lists this release of agent.template.md', "add '" + tplHash + "'  // v" + pkg.version + " to KNOWN_TEMPLATES in install.cjs");

// An agent that points at an older Node (for example after switching Node versions) is refreshed.
const agentPath = p.join(config, 'agents', 'art-of-seeing-preview.md');
fs.writeFileSync(agentPath, agentFile.replace(JSON.stringify(process.execPath), () => JSON.stringify(p.join(tmp, 'old-node', 'node'))));
r = install(config);
ok(r.code === 0 && r.out.includes('Updated') && fs.readFileSync(agentPath, 'utf8') === agentFile, 'refreshes an agent with an old Node path', r.out);

// Upgrade a real v1.1.0 install, rebuilt from Git history (skipped without history).
let history = true;
try { execFileSync('git', ['-C', repo, 'cat-file', '-e', '92d0f81^{commit}'], {stdio: 'ignore'}); } catch { history = false; }
if (history) {
  const old = rel => execFileSync('git', ['-C', repo, 'show', '92d0f81:' + rel]);
  const config2 = p.join(tmp, 'claude-config-v110');
  const dst2 = p.join(config2, 'skills', 'redesign');
  fs.mkdirSync(p.join(dst2, 'references'), {recursive: true});
  fs.mkdirSync(p.join(config2, 'agents'), {recursive: true});
  fs.writeFileSync(p.join(dst2, 'SKILL.md'), old('redesign/SKILL.md'));
  fs.writeFileSync(p.join(dst2, 'guard.cjs'), old('redesign/guard.cjs'));
  // The v1.1.0 ZIP shipped the guide with CRLF line endings.
  fs.writeFileSync(p.join(dst2, 'references', 'The-Art-of-Seeing-Claude-Code.md'), old('redesign/references/The-Art-of-Seeing-Claude-Code.md').toString('utf8').replace(/\r?\n/g, '\r\n'));
  const tpl = old('agent.template.md').toString('utf8');
  fs.writeFileSync(p.join(config2, 'agents', 'art-of-seeing-preview.md'), tpl.replace('__NODE__', () => JSON.stringify(process.execPath)).replace('__GUARD__', () => JSON.stringify(p.join(dst2, 'guard.cjs'))));
  r = install(config2);
  ok(r.code === 0 && r.out.includes('Updated to v' + pkg.version), 'upgrades an unmodified v1.1.0 install', r.out);
  for (const rel of Object.keys(KNOWN))
    ok(fs.readFileSync(p.join(dst2, rel)).equals(fs.readFileSync(p.join(dst, rel))), 'upgraded ' + rel + ' matches a fresh install');
} else {
  console.log('skip upgrade test: Git history for v1.1.0 is not available');
}

// Upgrade a real v1.2.0 install, made by the v1.2.0 installer itself from Git history (skipped without history).
let v120 = true;
try { execFileSync('git', ['-C', repo, 'cat-file', '-e', 'af9cb98^{commit}'], {stdio: 'ignore'}); } catch { v120 = false; }
if (v120) {
  const rel120 = p.join(tmp, 'release-v120');
  for (const rel of ['install.cjs', 'package.json', 'agent.template.md', 'skills/redesign/SKILL.md', 'skills/redesign/guard.cjs', 'skills/redesign/references/The-Art-of-Seeing-Claude-Code.md']) {
    fs.mkdirSync(p.dirname(p.join(rel120, rel)), {recursive: true});
    fs.writeFileSync(p.join(rel120, rel), execFileSync('git', ['-C', repo, 'show', 'af9cb98:' + rel]));
  }
  const config3 = p.join(tmp, 'claude-config-v120');
  r = node([p.join(rel120, 'install.cjs')], {env: {...process.env, CLAUDE_CONFIG_DIR: config3}});
  ok(r.code === 0 && r.out.includes('v1.2.0'), 'v1.2.0 installer runs from history', r.out);
  r = install(config3);
  ok(r.code === 0 && r.out.includes('Updated to v' + pkg.version), 'upgrades an unmodified v1.2.0 install', r.out);
  ok(fs.readFileSync(p.join(config3, 'agents', 'art-of-seeing-preview.md'), 'utf8') === agentFile.replace(JSON.stringify(p.join(dst, 'guard.cjs')), () => JSON.stringify(p.join(config3, 'skills', 'redesign', 'guard.cjs'))), 'upgraded v1.2.0 agent matches a fresh install');
} else {
  console.log('skip upgrade test: Git history for v1.2.0 is not available');
}

// A customised install is left alone.
fs.appendFileSync(p.join(dst, 'SKILL.md'), '\n# my edit\n');
r = install(config);
ok(r.code === 1 && r.out.includes('Existing installation differs'), 'refuses to overwrite a customised file', r.out);
ok(fs.readFileSync(p.join(dst, 'SKILL.md'), 'utf8').endsWith('# my edit\n'), 'customised file is untouched');

// Guard behaviour.
const g = p.join(dst, 'guard.cjs');
const project = p.join(tmp, 'project');
fs.mkdirSync(p.join(project, 'src'), {recursive: true});
fs.writeFileSync(p.join(project, 'src', 'App.tsx'), 'export default function App(){return null}\n');
fs.writeFileSync(p.join(project, '.env'), 'TOKEN=not-a-real-secret\n');
const base = {hook_event_name: 'PreToolUse', cwd: project, session_id: 'smoke', agent_id: 'a1'};
const ev = (tool, input, extra) => ({...base, tool_name: tool, tool_input: input, ...extra});
ok(denied(guard(g, ev('Bash', {command: 'ls'}))), 'guard denies Bash');
ok(denied(guard(g, ev('Read', {file_path: p.join(project, '.env')}))), 'guard denies reading .env');
ok(denied(guard(g, ev('Read', {file_path: p.join(os.homedir(), '.ssh', 'id_ed25519')}))), 'guard denies reading an SSH key');
ok(denied(guard(g, ev('Read', {file_path: p.join(os.homedir(), '.claude', '.credentials.json')}))), 'guard denies reading Claude Code credentials');
ok(denied(guard(g, ev('Read', {file_path: p.join(project, 'config', 'my-app-firebase-adminsdk-x1y2.json')}))), 'guard denies reading a service-account key');
ok(denied(guard(g, ev('Read', {file_path: p.join(project, 'infra', 'terraform.tfstate')}))), 'guard denies reading Terraform state');
ok(denied(guard(g, ev('Grep', {pattern: 'TOKEN', glob: '.env*'}))), 'guard denies grepping .env files');
ok(guard(g, ev('Grep', {pattern: 'App'})).out === '', 'guard allows an ordinary Grep');
ok(guard(g, ev('Read', {file_path: p.join(project, 'src', 'App.tsx')})).out === '', 'guard allows reading source');
ok(guard(g, ev('Read', {file_path: p.join(project, '.env.example')})).out === '', 'guard allows .env.example');
ok(denied(guard(g, ev('Write', {file_path: p.join(project, 'src', 'App.tsx'), content: 'x'}))), 'guard denies writing into the project');
const ready = guard(g, ev('Read', {file_path: p.join(dst, 'references', 'The-Art-of-Seeing-Claude-Code.md'), offset: 1, limit: 350}));
ok(ready.out.includes('REDESIGN_READY'), 'guard validates the installed guide', ready.out.slice(0, 300));

// Plugin mode: silent for everyone except the plugin's preview agent.
const pg = p.join(repo, 'skills', 'redesign', 'guard.cjs');
ok(guard(pg, ev('Bash', {command: 'ls'}, {agent_type: 'general-purpose'}), true).out === '', 'plugin guard ignores other agents');
ok(guard(pg, ev('Write', {file_path: p.join(project, 'x'), content: 'x'}, {agent_id: undefined}), true).out === '', 'plugin guard ignores the main session');
let rr = guard(pg, 'not json', true);
ok(rr.code === 0 && rr.out === '', 'plugin guard ignores unreadable input');
ok(denied(guard(pg, ev('Bash', {command: 'ls'}, {agent_type: 'redesign:art-of-seeing-preview'}), true)), 'plugin guard denies Bash for the preview agent');
ok(denied(guard(pg, ev('Read', {file_path: p.join(project, '.env')}, {agent_type: 'redesign:art-of-seeing-preview'}), true)), 'plugin guard denies secret reads for the preview agent');
rr = guard(pg, ev('Read', {file_path: p.join(repo, 'skills', 'redesign', 'references', 'The-Art-of-Seeing-Claude-Code.md'), offset: 1}, {agent_type: 'redesign:art-of-seeing-preview'}), true);
ok(rr.out.includes('REDESIGN_READY'), 'plugin guard validates the bundled guide', rr.out.slice(0, 300));

fs.rmSync(tmp, {recursive: true, force: true});
console.log(failures ? '\n' + failures + ' check(s) failed.' : '\nAll checks passed.');
process.exitCode = failures ? 1 : 0;
