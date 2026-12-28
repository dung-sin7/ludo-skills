#!/usr/bin/env node
// Fit a cost curve and point out the items that are off it.
import { start, fail, printTable, num } from './_lib.mjs';
const HELP = `
cost-curve.mjs - check a cost curve, infer unknown weights, find items that are off the curve

Usage:  node cost-curve.mjs <file.json> [--json]
{
  "weights": {
    "cost":    { "base": 1, "mana": 1, "firstColored": 2 },   number = known,  "?" = let the script infer it
    "benefit": { "attack": 1, "defense": 1, "flying": "?" }
  },
  "base": true,                adds cost.base = 1 to every item (the price of existing)
  "threshold": 1,              report items that deviate by this much or more, in the same unit as cost
                               (leave out = 10% of the median cost)
  "items": [ { "name": "A", "cost": {"mana":3,"firstColored":1}, "benefit": {"attack":3,"defense":2,"flying":1} } ]
}
An item's "cost" can be a single number (a gold price, for example): it then counts at face value.
Deviation = total benefit - total cost.  Positive: above the curve (strong for its price).  Negative: below the curve.
"?" weights are fitted by least squares that reduces the influence of off-curve items (Huber).
At least one fixed non-zero weight (or a numeric cost) is needed as the unit of measurement.
The result depends on the attributes you put in. Run at least two models (for example DPS only, then DPS and damage per hit);
if an item moves from "ABOVE" to "ok" between the two runs, you cannot draw a conclusion yet.`;
const { d, json } = start(HELP);
const V = d.items; if (!Array.isArray(V) || !V.length) fail('an "items" array is required.');
const W = { cost: { ...(d.weights?.cost || {}) }, benefit: { ...(d.weights?.benefit || {}) } };
if (d.base && W.cost.base === undefined) W.cost.base = 1;
const unknowns = [], rows = [];
for (const side of ['cost', 'benefit']) for (const [k, w] of Object.entries(W[side])) {
  if (w === '?') unknowns.push({ side, k, sign: side === 'benefit' ? 1 : -1 }); else if (typeof w !== 'number') fail(`weight ${side}.${k} must be a number or "?".`);
}
for (const [i, v] of V.entries()) {
  const x = Array(unknowns.length).fill(0); let c = 0, l = 0; const name = v.name ?? `#${i + 1}`;
  for (const side of ['cost', 'benefit']) {
    let o = v[side] ?? {}; if (typeof o === 'number') { if (side === 'cost') { c += o; o = {}; } else { l += o; o = {}; } }
    if (side === 'cost' && d.base) o = { base: 1, ...o };
    for (const [k, q] of Object.entries(o)) {
      if (typeof q !== 'number') fail(`${name}: ${side}.${k} must be a number.`);
      const w = W[side][k]; if (w === undefined) fail(`${name}: no weight declared for ${side}.${k} (use a number or "?").`);
      if (w === '?') { const j = unknowns.findIndex(a => a.side === side && a.k === k); x[j] += unknowns[j].sign * q; } else if (side === 'cost') c += w * q; else l += w * q;
    }
  }
  rows.push({ name, x, c, l });
}
// Solve X w = y, y = c - l (so that benefit - cost = 0)
const y = rows.map(r => r.c - r.l); let w = [], undetermined = [];
function leastSquares(rowWeights) {
  const n = unknowns.length, G = Array.from({ length: n }, () => Array(n + 1).fill(0));
  rows.forEach((r, t) => { for (let i = 0; i < n; i++) { if (!r.x[i]) continue; for (let j = 0; j < n; j++) G[i][j] += rowWeights[t] * r.x[i] * r.x[j]; G[i][n] += rowWeights[t] * r.x[i] * y[t]; } });
  const pivotCols = [], ok = Array(n).fill(false); let h = 0;
  for (let j = 0; j < n && h < n; j++) {
    let p = h; for (let i = h; i < n; i++) if (Math.abs(G[i][j]) > Math.abs(G[p][j])) p = i;
    if (Math.abs(G[p][j]) < 1e-9) continue;
    [G[p], G[h]] = [G[h], G[p]]; const q = G[h][j]; for (let k = 0; k <= n; k++) G[h][k] /= q;
    for (let i = 0; i < n; i++) if (i !== h && G[i][j]) { const f = G[i][j]; for (let k = 0; k <= n; k++) G[i][k] -= f * G[h][k]; }
    pivotCols[h++] = j; ok[j] = true;
  }
  const s = Array(n).fill(0); for (let i = 0; i < h; i++) s[pivotCols[i]] = G[i][n];
  // undetermined unknowns: free columns, and every unknown that depends on a free column
  const undet = new Set(); for (let j = 0; j < n; j++) if (!ok[j]) { undet.add(j); for (let i = 0; i < h; i++) if (Math.abs(G[i][j]) > 1e-7) undet.add(pivotCols[i]); }
  return { s, undet: [...undet] };
}
const deviation = () => rows.map((r, t) => r.x.reduce((a, q, i) => a + q * w[i], 0) - y[t]);
if (unknowns.length) {
  if (y.every(v => Math.abs(v) < 1e-12)) fail('no unit of measurement: fix at least one non-zero weight.');
  let rowWeights = Array(V.length).fill(1);
  for (let iter = 0; iter < 60; iter++) {
    const k = leastSquares(rowWeights); w = k.s; undetermined = k.undet;
    const e = deviation().map(Math.abs), sorted = [...e].sort((a, b) => a - b), mad = Math.max(1.4826 * sorted[sorted.length >> 1], 1e-3 * (Math.max(...y.map(Math.abs)) || 1));
    rowWeights = e.map(v => (v <= mad ? 1 : mad / v));
  }
}
const L = deviation();
const counts = unknowns.map((_, i) => rows.filter(r => r.x[i]).length);
const totalCosts = rows.map(r => (r.c - r.x.reduce((a, q, i) => a + (unknowns[i].side === 'cost' ? q * w[i] : 0), 0))).sort((a, b) => a - b);
const limit = d.threshold ?? (totalCosts[totalCosts.length >> 1] * .1 || 1);
const out = rows.map((r, t) => {
  let c = r.c, l = r.l; r.x.forEach((q, i) => { if (unknowns[i].side === 'cost') c -= q * w[i]; else l += q * w[i]; });
  const singles = r.x.map((q, i) => (q && counts[i] === 1 ? unknowns[i].k : null)).filter(Boolean);
  return { name: r.name, cost: c, benefit: l, deviation: L[t], verdict: singles.length ? `cannot check: "${singles.join('", "')}" appears only here` : L[t] >= limit * 0.98 ? 'ABOVE the curve' : L[t] <= -limit * 0.98 ? 'BELOW the curve' : 'ok' };
});
const inferred = unknowns.map((a, i) => ({ ...a, value: w[i], samples: counts[i], determined: !undetermined.includes(i) }));
const warnings = [];
if (unknowns.length) {
  if (V.length < 3 * unknowns.length) warnings.push(`${V.length} items for ${unknowns.length} weights to infer: too few, the fit may be fitting noise. Aim for 3 or more items per weight.`);
  const m = totalCosts.reduce((a, v) => a + v, 0) / V.length, sst = totalCosts.reduce((a, v) => a + (v - m) ** 2, 0), sse = L.reduce((a, v) => a + v * v, 0), r2 = sst > 1e-9 ? 1 - sse / sst : null;
  if (r2 !== null && r2 < .5) warnings.push(`price barely follows these attributes (R² = ${r2.toFixed(2)}; negative means worse than guessing the mean price). Do not call anything strong or weak: an attribute may be missing, or prices were never set by power.`);
  if (inferred.some(a => a.determined && a.value < 0)) warnings.push('there is a negative weight: it is on the wrong side, or the model does not suit the data.');
}
if (json) { console.log(JSON.stringify({ warnings, threshold: limit, inferredWeights: inferred, items: out }, null, 1)); process.exit(0); }
if (inferred.length) {
  console.log('Inferred weights:');
  printTable(['Side', 'Attribute', 'Weight', 'Samples', 'Note'], inferred.map(a => [a.side, a.k, a.determined ? a.value.toFixed(2) : '?', a.samples, !a.determined ? 'UNDETERMINED: needs items that differ only in this' : a.samples === 1 ? 'one sample, do not trust it' : a.samples < 3 ? 'few samples' : a.value < 0 ? 'negative: may be on the wrong side' : '']));
  console.log('');
}
printTable(['Item', 'Cost', 'Benefit', 'Deviation', 'Verdict'], [...out].sort((a, b) => b.deviation - a.deviation).map(v => [v.name, num(v.cost), num(v.benefit), (v.deviation > 0.005 ? '+' : '') + v.deviation.toFixed(2), v.verdict]));
const flagged = out.filter(v => /the curve$/.test(v.verdict)).length;
console.log(`\n${flagged}/${out.length} items deviate by ${num(limit)} units or more. A deviation is a signal to look again, not a verdict: check situational value and combos before changing anything.`);
for (const c of warnings) console.log('WARNING: ' + c);
