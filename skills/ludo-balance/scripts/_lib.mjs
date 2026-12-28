// Shared functions for the ludo-balance scripts. Plain Node, no dependencies.
import { readFileSync } from 'node:fs';

export function fail(msg) { console.error('ERROR: ' + msg); process.exit(1); }

// Read the arguments: <file.json> [--seed N] [--json] [--help]
export function start(help) {
  const a = process.argv.slice(2);
  if (!a.length || a.includes('--help') || a.includes('-h')) { console.log(help.trim()); process.exit(a.length ? 0 : 1); }
  const o = { json: false, seed: undefined, file: undefined };
  for (let i = 0; i < a.length; i++) {
    if (a[i] === '--json') o.json = true;
    else if (a[i] === '--seed') { o.seed = Number(a[++i]); if (!Number.isInteger(o.seed)) fail('--seed needs an integer.'); }
    else if (a[i].startsWith('--')) fail(`unknown argument ${a[i]}. Run --help.`);
    else o.file = a[i];
  }
  if (!o.file) fail('missing JSON file. Run --help.');
  let txt; try { txt = readFileSync(o.file, 'utf8'); } catch { fail(`cannot read file ${o.file}`); }
  try { o.d = JSON.parse(txt.replace(/^\uFEFF/, '')); } catch (e) { fail(`invalid JSON: ${e.message}`); }
  o.seed = o.seed ?? o.d.seed ?? 12345;
  return o;
}

// mulberry32 PRNG: the same seed gives the same sequence
export function makeRng(seed) {
  let s = seed >>> 0;
  return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

// "2d6+1d4+3" -> [{n,m,sign}] and a constant
export function parseDice(expr) {
  const s = String(expr).replace(/\s+/g, '').toLowerCase();
  if (!/^[+-]?(\d*d\d+|\d+)([+-](\d*d\d+|\d+))*$/.test(s)) fail(`invalid dice expression: "${expr}" (valid example: 2d6+3)`);
  const r = { constant: 0, dice: [] };
  for (const t of s.match(/[+-]?[^+-]+/g)) {
    const sign = t[0] === '-' ? -1 : 1, u = t.replace(/^[+-]/, '');
    if (u.includes('d')) { const [n, m] = u.split('d'); if (+m < 1) fail('a die needs at least 1 side'); r.dice.push({ n: n === '' ? 1 : +n, m: +m, sign }); }
    else r.constant += sign * +u;
  }
  return r;
}
export function roll(x, rng) { let t = x.constant; for (const v of x.dice) for (let i = 0; i < v.n; i++) t += v.sign * (1 + Math.floor(rng() * v.m)); return t; }
// Exact distribution by convolution: Map(value -> probability)
export function distribution(x) {
  let p = new Map([[x.constant, 1]]);
  for (const v of x.dice) for (let i = 0; i < v.n; i++) {
    const q = new Map();
    for (const [k, pr] of p) for (let f = 1; f <= v.m; f++) { const z = k + v.sign * f; q.set(z, (q.get(z) || 0) + pr / v.m); }
    p = q;
  }
  return new Map([...p].sort((a, b) => a[0] - b[0]));
}

export const sum = a => a.reduce((x, y) => x + y, 0);
export const mean = a => sum(a) / a.length;
export const stdDev = a => { const m = mean(a); return Math.sqrt(sum(a.map(x => (x - m) ** 2)) / a.length); };
export function quantile(a, q) { const s = Float64Array.from(a).sort(); const i = (s.length - 1) * q, l = Math.floor(i); return s[l] + (s[Math.min(l + 1, s.length - 1)] - s[l]) * (i - l); }

// Wilson confidence interval for a proportion
export function wilson(k, n, z = 1.959964) {
  if (!n) return [0, 1];
  const p = k / n, d = 1 + z * z / n, c = (p + z * z / (2 * n)) / d, h = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / d;
  return [Math.max(0, c - h), Math.min(1, c + h)];
}
// Standard normal quantile (Acklam)
export function zQuantile(p) {
  const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716, 2.506628277459239];
  const b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572];
  const c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783];
  const d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416];
  if (p < 0.02425) { const q = Math.sqrt(-2 * Math.log(p)); return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
  if (p > 1 - 0.02425) return -zQuantile(1 - p);
  const q = p - 0.5, r = q * q;
  return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
}

export const pct = (x, n = 1) => (100 * x).toFixed(n) + '%';
export const num = (x, n = 2) => (Number.isInteger(x) ? String(x) : x.toFixed(n));
export function printTable(headers, rows) {
  const m = [headers, ...rows].map(r => r.map(x => String(x)));
  const w = headers.map((_, i) => Math.max(...m.map(r => [...(r[i] ?? '')].length)));
  const line = r => r.map((x, i) => (i ? ' '.repeat(w[i] - [...x].length) + x : x + ' '.repeat(w[i] - [...x].length))).join('  ');
  console.log(line(m[0])); console.log(w.map(x => '-'.repeat(x)).join('  ')); m.slice(1).forEach(r => console.log(line(r)));
}
