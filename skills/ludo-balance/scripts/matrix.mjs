#!/usr/bin/env node
// Solve a two-player zero-sum payoff matrix by linear programming with exact fractions.
import { start, fail, printTable, pct } from './_lib.mjs';
const HELP = `
matrix.mjs - find the equilibrium mixed strategy of an intransitive mechanic (rock-paper-scissors style)

Usage:  node matrix.mjs <file.json> [--json]
Only for TWO-sided, SIMULTANEOUS-decision, ZERO-SUM games. Results are exact fractions, nothing is random.

Way 1, enter the matrix directly (points the ROW side gets against the COLUMN side; numbers or strings such as "1/3"):
  { "rows": ["Rock","Paper","Scissors"], "cols": ["Rock","Paper","Scissors"],
    "matrix": [[0,-1,2],[1,0,-1],[-2,1,0]] }        (leave out "cols" if both sides have the same choices)
Way 2, generate the matrix from unit prices (partial wins):
  { "units": ["Knight","Archer","Flyer"], "prices": [50,75,100],
    "losses": [[1,0.2,1],[1,1,0.4],[0,1,1]] }   losses[i][j] = share of unit i lost when it meets j (1 is dead)
    points = price j * losses[j][i] - price i * losses[i][j]
Options:
  "actualFrequencies": {"Rock":0.5,"Paper":0.25,"Scissors":0.25}   what the COLUMN side is playing -> how to counter it
  "targets": {"Rock":0.3,...}                           desired frequencies for the ROW side -> deviation
  "sweep": {"cells":[["Rock","Scissors",1],["Scissors","Rock",-1]], "values":[1,2,3]}   set cell = factor * value, then solve again
Prints: dominated choices, game value, optimal frequencies, and the frequency RANGE when there are several solutions.`;

// ---- BigInt fractions ----
const gcd = (a, b) => { a = a < 0n ? -a : a; while (b) [a, b] = [b, a % b]; return a; };
const F = (n, d = 1n) => { if (d < 0n) { n = -n; d = -d; } const g = gcd(n, d < 0n ? -d : d) || 1n; return [n / g, d / g]; };
const add = (a, b) => F(a[0] * b[1] + b[0] * a[1], a[1] * b[1]);
const mul = (a, b) => F(a[0] * b[0], a[1] * b[1]);
const div = (a, b) => F(a[0] * b[1], a[1] * b[0]);
const neg = a => [-a[0], a[1]];
const sub = (a, b) => add(a, neg(b));
const cmp = (a, b) => { const x = a[0] * b[1] - b[0] * a[1]; return x < 0n ? -1 : x > 0n ? 1 : 0; };
const ZERO = [0n, 1n], ONE = [1n, 1n];
const toNumber = a => Number(a[0] * 10n ** 15n / a[1]) / 1e15;
const toText = a => (a[1] === 1n ? `${a[0]}` : a[1] < 100000n ? `${a[0]}/${a[1]}` : toNumber(a).toFixed(5));
function parseNumber(x) {
  if (typeof x === 'number' && !Number.isFinite(x)) fail('the matrix contains an invalid number');
  let s = String(x).trim(); if (/e/i.test(s)) s = Number(s).toFixed(18);
  const m = s.match(/^(-?\d+)\/(\d+)$/); if (m && BigInt(m[2]) !== 0n) return F(BigInt(m[1]), BigInt(m[2]));
  const k = s.match(/^(-?)(\d+)(?:\.(\d+))?$/); if (!k) fail(`cannot read the number "${x}"`);
  const f = k[3] || ''; return F(BigInt(k[1] + k[2] + f), 10n ** BigInt(f.length));
}

// ---- dictionary simplex, Bland's rule: max c.x, A x <= b, x >= 0. Returns {val, x} or null if there is no solution ----
function simplex(A, b, c) {
  const m = A.length, n = c.length;
  const N = [...Array(n).keys()], B = [...Array(m).keys()].map(i => n + i);
  let T = A.map(r => r.map(x => x)), q = b.slice(), z = c.slice(), v = ZERO;
  const pivot = (l, e) => {
    const p = T[l][e], old = T[l];
    T[l] = old.map((x, j) => (j === e ? div(ONE, p) : div(x, p))); q[l] = div(q[l], p);
    for (let i = 0; i < T.length; i++) if (i !== l && T[i][e][0] !== 0n) {
      const h = T[i][e]; T[i] = T[i].map((x, j) => (j === e ? neg(mul(h, T[l][e])) : sub(x, mul(h, T[l][j])))); q[i] = sub(q[i], mul(h, q[l]));
    }
    const h = z[e]; if (h[0] !== 0n) { v = add(v, mul(h, q[l])); z = z.map((x, j) => (j === e ? neg(mul(h, T[l][e])) : sub(x, mul(h, T[l][j])))); }
    [N[e], B[l]] = [B[l], N[e]];
  };
  const run = () => {
    for (;;) {
      let e = -1; for (let j = 0; j < N.length; j++) if (z[j][0] > 0n && (e < 0 || N[j] < N[e])) e = j;
      if (e < 0) return true;
      let l = -1, t; for (let i = 0; i < B.length; i++) if (T[i][e][0] > 0n) { const r = div(q[i], T[i][e]); if (l < 0 || cmp(r, t) < 0 || (cmp(r, t) === 0 && B[i] < B[l])) { l = i; t = r; } }
      if (l < 0) return false;
      pivot(l, e);
    }
  };
  let k = 0; for (let i = 1; i < m; i++) if (cmp(q[i], q[k]) < 0) k = i;
  if (q[k][0] < 0n) { // phase 1 with an auxiliary variable
    const AUX = n + m; T = T.map(r => [...r, neg(ONE)]); N.push(AUX);
    z = [...Array(n).fill(ZERO), neg(ONE)]; v = ZERO; pivot(k, n); run();
    if (v[0] !== 0n) return null;
    let i = B.indexOf(AUX); if (i >= 0) { const e = T[i].findIndex(x => x[0] !== 0n); if (e >= 0) pivot(i, e); }
    const j = N.indexOf(AUX); if (j >= 0) { N.splice(j, 1); T = T.map(r => r.filter((_, x) => x !== j)); }
    z = N.map(id => (id < n ? c[id] : ZERO)); v = ZERO;
    for (let r = 0; r < B.length; r++) if (B[r] < n && c[B[r]][0] !== 0n) { const h = c[B[r]]; v = add(v, mul(h, q[r])); z = z.map((x, y) => sub(x, mul(h, T[r][y]))); }
  }
  if (!run()) return null;
  const x = Array(n).fill(ZERO); B.forEach((id, i) => { if (id < n) x[id] = q[i]; });
  return { val: v, x };
}

// Optimal strategy for the row side: max v, sum x_i a_ij >= v. The matrix is shifted so that v is positive.
function solveRows(A) {
  const m = A.length, n = A[0].length; let low = ZERO; for (const r of A) for (const x of r) if (cmp(x, low) < 0) low = x;
  const d = add(neg(low), ONE), S = A.map(r => r.map(x => add(x, d)));
  const rb = [], b = [];
  for (let j = 0; j < n; j++) { rb.push([...S.map(r => neg(r[j])), ONE]); b.push(ZERO); }
  rb.push([...Array(m).fill(ONE), ZERO]); b.push(ONE);
  const k = simplex(rb, b, [...Array(m).fill(ZERO), ONE]);
  return { v: sub(k.val, d), x: k.x.slice(0, m) };
}
function range(A, v) { // min/max of each probability over the set of optimal solutions
  const m = A.length, n = A[0].length, rb = [], b = [];
  for (let j = 0; j < n; j++) { rb.push(A.map(r => neg(r[j]))); b.push(neg(v)); }
  rb.push(Array(m).fill(ONE)); b.push(ONE); rb.push(Array(m).fill(neg(ONE))); b.push(neg(ONE));
  return A.map((_, i) => { const e = A.map((_, k) => (k === i ? ONE : ZERO)); return [neg(simplex(rb, b, e.map(neg)).val), simplex(rb, b, e).val]; });
}
const transpose = A => A[0].map((_, j) => A.map(r => neg(r[j])));
function solve(A) {
  const h = solveRows(A), At = transpose(A), c = solveRows(At), smallEnough = A.length <= 14 && A[0].length <= 14;
  return { v: h.v, x: h.x, y: c.x, kx: smallEnough ? range(A, h.v) : null, ky: smallEnough ? range(At, c.v) : null };
}
function dominated(A, rows, cols) { // iterated removal of choices (weakly) dominated by ONE other choice
  const out = []; let R = rows.map((_, i) => i), C = cols.map((_, j) => j), changed = true;
  while (changed) {
    changed = false;
    outerRows: for (const i of R) for (const k of R) if (i !== k && C.every(j => cmp(A[k][j], A[i][j]) >= 0) && C.some(j => cmp(A[k][j], A[i][j]) > 0)) { out.push(`row side: "${rows[i]}" is dominated by "${rows[k]}"`); R = R.filter(x => x !== i); changed = true; break outerRows; }
    outerCols: for (const i of C) for (const k of C) if (i !== k && R.every(r => cmp(A[r][k], A[r][i]) <= 0) && R.some(r => cmp(A[r][k], A[r][i]) < 0)) { out.push(`column side: "${cols[i]}" is dominated by "${cols[k]}"`); C = C.filter(x => x !== i); changed = true; break outerCols; }
  }
  return out;
}

const { d, json } = start(HELP);
let rows, cols, A;
if (d.units) {
  rows = cols = d.units; const n = rows.length;
  if (d.prices?.length !== n || d.losses?.length !== n || d.losses.some(r => r.length !== n)) fail('"prices" and "losses" must match the number of units.');
  const g = d.prices.map(parseNumber), t = d.losses.map(r => r.map(parseNumber));
  A = rows.map((_, i) => cols.map((_, j) => sub(mul(g[j], t[j][i]), mul(g[i], t[i][j]))));
} else {
  if (!Array.isArray(d.rows) || !Array.isArray(d.matrix)) fail('"rows" and "matrix" are required (or "units", "prices", "losses"). Run --help.');
  rows = d.rows; cols = d.cols || d.rows;
  if (d.matrix.length !== rows.length || d.matrix.some(r => !Array.isArray(r) || r.length !== cols.length)) fail(`"matrix" must have ${rows.length} rows and ${cols.length} columns.`);
  A = d.matrix.map(r => r.map(parseNumber));
}
if (rows.length > 40 || cols.length > 40) fail('the limit is 40 choices per side; merge some.');
const result = solve(A), dom = dominated(A, rows, cols);
const symmetric = rows.length === cols.length && A.every((r, i) => r.every((x, j) => cmp(x, neg(A[j][i])) === 0));
const out = { value: toNumber(result.v), valueFraction: toText(result.v), symmetric, dominated: dom, rows: {}, cols: {} };
rows.forEach((t, i) => out.rows[t] = { frequency: toNumber(result.x[i]), fraction: toText(result.x[i]), range: result.kx?.[i].map(toNumber) });
cols.forEach((t, i) => out.cols[t] = { frequency: toNumber(result.y[i]), fraction: toText(result.y[i]), range: result.ky?.[i].map(toNumber) });
if (d.actualFrequencies) {
  const f = cols.map(t => Number(d.actualFrequencies[t] ?? 0)), s = f.reduce((a, b) => a + b, 0); if (!(s > 0)) fail('"actualFrequencies" must use the column side names and have a positive sum.');
  out.counters = rows.map((t, i) => ({ name: t, gain: A[i].reduce((a, x, j) => a + toNumber(x) * f[j] / s, 0) })).sort((a, b) => b.gain - a.gain);
}
if (d.sweep) {
  out.sweep = (d.sweep.values || fail('"sweep" needs "values".')).map(g => {
    const Q = A.map(r => r.slice());
    for (const [h, c, k = 1] of d.sweep.cells) { const i = rows.indexOf(h), j = cols.indexOf(c); if (i < 0 || j < 0) fail(`sweep cell does not exist: ${h} / ${c}`); Q[i][j] = mul(parseNumber(g), parseNumber(k)); }
    const r = solve(Q); return { value: g, game: toNumber(r.v), rows: r.x.map(toNumber), cols: r.y.map(toNumber) };
  });
}
if (json) { console.log(JSON.stringify(out, null, 1)); process.exit(0); }
console.log('Matrix (points for the row side):'); printTable(['', ...cols], rows.map((t, i) => [t, ...A[i].map(toText)]));
console.log(dom.length ? '\nDominated (iterated removal):\n  ' + dom.join('\n  ') : '\nNo choice is dominated by ONE other choice.');
console.log(`\nGame value for the row side: ${toText(result.v)} (${toNumber(result.v).toFixed(4)}) per round.${symmetric ? ' The game is symmetric, so 0 is correct.' : ''}`);
const printSide = (name, list, x, k) => {
  console.log(`\nOptimal frequencies, ${name} side:`);
  printTable(['Choice', 'Fraction', 'Share', 'Range', 'Note'], list.map((t, i) => {
    const lo = k?.[i][0], hi = k?.[i][1];
    return [t, toText(x[i]), pct(toNumber(x[i])), k ? (cmp(lo, hi) === 0 ? 'unique' : `${pct(toNumber(lo), 0)}-${pct(toNumber(hi), 0)}`) : '?', !k ? '' : hi[0] === 0n ? 'NEVER used' : lo[0] === 0n ? 'can be skipped' : ''];
  }));
};
printSide('row', rows, result.x, result.kx); if (!symmetric) printSide('column', cols, result.y, result.ky);
if (d.targets) { console.log('\nCompared with the design targets:'); printTable(['Choice', 'Target', 'Optimal', 'Deviation'], rows.map((t, i) => { const m = Number(d.targets[t] ?? 0), x = toNumber(result.x[i]); return [t, pct(m), pct(x), (x - m >= 0 ? '+' : '') + pct(x - m)]; })); }
if (out.counters) { console.log('\nCountering the actual frequencies of the column side:'); printTable(['Play', 'Expected gain/round'], out.counters.map(x => [x.name, x.gain.toFixed(4)])); }
if (out.sweep) { console.log('\nParameter sweep:'); printTable(['Value', 'Game', ...rows.map(t => t + ' (r)'), ...(symmetric ? [] : cols.map(t => t + ' (c)'))], out.sweep.map(r => [r.value, r.game.toFixed(3), ...r.rows.map(x => pct(x)), ...(symmetric ? [] : r.cols.map(x => pct(x)))])); }
