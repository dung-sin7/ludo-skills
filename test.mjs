// Checks the plugin: names, files the skills point to, links between skills, and the scripts.   node test.mjs
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const root = join(dirname(fileURLToPath(import.meta.url)), 'skills'), skills = readdirSync(root);
let failed = 0;
const test = (name, ok, more = '') => { if (!ok) { failed++; console.log('FAILED ' + name, more); } };
const files = d => readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? files(join(d, e.name)) : [join(d, e.name)]);

const plugin = JSON.parse(readFileSync(join(root, '../.claude-plugin/plugin.json'), 'utf8')), market = JSON.parse(readFileSync(join(root, '../.claude-plugin/marketplace.json'), 'utf8'));
test('plugin and marketplace use the same name', market.plugins[0].name === plugin.name);
for (const s of skills) {
  const md = readFileSync(join(root, s, 'SKILL.md'), 'utf8');
  test('name of ' + s, md.match(/^name:\s*([\w-]+)/m)?.[1] === s);
  for (const f of files(join(root, s)).filter(f => f.endsWith('.md'))) {
    const text = readFileSync(f, 'utf8');
    for (const [, other] of text.matchAll(/`(ludo-[a-z-]+)`/g)) test(`${f} names a skill that exists`, skills.includes(other), other);
    for (const [, p] of text.matchAll(/`((?:references|scripts|assets)\/[\w.-]+\.\w+)`/g)) test(`${f} points to a file that exists`, skills.some(x => existsSync(join(root, x, p))) && (!f.endsWith('SKILL.md') || existsSync(join(root, s, p))), p);
  }
  if (existsSync(join(root, s, 'scripts/self-test.mjs'))) {
    const r = spawnSync(process.execPath, ['scripts/self-test.mjs'], { cwd: join(root, s), encoding: 'utf8' });
    test('scripts of ' + s, r.status === 0, r.stdout + r.stderr);
  }
}
console.log(failed ? `${failed} failed` : `All good: ${skills.length} skills`);
process.exit(failed ? 1 : 0);
