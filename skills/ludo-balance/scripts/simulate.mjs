#!/usr/bin/env node
// Monte Carlo for skirmishes, item drops (with pity) and dice.
import { start, fail, printTable, pct, num, makeRng, parseDice, roll, distribution, mean, stdDev, quantile, wilson } from './_lib.mjs';
const HELP = `
simulate.mjs - Monte Carlo simulation with a fixed seed (the same seed gives the same result)

Usage:  node simulate.mjs <file.json> [--seed N] [--json]      The "type" field selects one of three kinds:

"skirmish": two teams fight in rounds until one team is wiped out
  { "type":"skirmish", "battles":20000, "firstMover":"A"|"B"|"random"|"simultaneous", "targeting":"weakest"|"random", "maxRounds":200,
    "teamA":[{"name":"Knight","count":1,"health":30,"hitChance":0.65,"damage":"1d8+3","attacks":1,"critChance":0.05,"critMultiplier":2,"armor":0}],
    "teamB":[...],
    "variants":[{"name":"A hit +5%","teamA":{"hitChance":0.70}}] }     each variant overrides attributes for the whole team
  "hitChance" is the probability to hit, "armor" is subtracted flat from every hit (minimum 0).
  "simultaneous": both teams resolve their attacks at the same time, so draws are possible.
"loot": item drops, with soft and hard pity
  { "type":"loot", "rate":0.006, "softPity":{"fromTry":74,"increasePerTry":0.06}, "hardPity":90, "players":100000, "needed":1, "thresholds":[50,75,89],
    "variants":[{"name":"pity 80","hardPity":80},{"name":"no soft pity","softPity":null}] }
  "fromTry": from this try on, the rate goes up on every try. "hardPity": this try always drops. Leave out if there is no pity.
  "needed": how many copies one player wants. "thresholds": N means "still without the item AFTER N tries".
  To see who has to make try 90, use 89: with hard pity at 90, nobody is empty-handed after 90.
  "variants" (optional): each one overrides fields of the base and is compared with it in one table.
"dice": the distribution of an expression
  { "type":"dice", "expressions":["2d6","1d11+1"], "condition":">=9" }`;
const { d, json, seed } = start(HELP); const rng = makeRng(seed);
const intIn = (x, md, lo, hi, name) => { x = x ?? md; if (!Number.isInteger(x) || x < lo || x > hi) fail(`"${name}" must be an integer from ${lo} to ${hi}.`); return x; };
const prob = (x, name) => { if (typeof x !== 'number' || !(x >= 0 && x <= 1)) fail(`"${name}" must be a probability from 0 to 1.`); return x; };

function skirmish() {
  const N = intIn(d.battles, 20000, 100, 1e6, 'battles'), MAX = intIn(d.maxRounds, 200, 1, 10000, 'maxRounds');
  if (!['A', 'B', 'random', 'simultaneous', undefined].includes(d.firstMover)) fail('"firstMover" must be A, B, random or simultaneous.');
  const build = (list, overrides = {}) => {
    if (!Array.isArray(list) || !list.length) fail('"teamA" and "teamB" must be arrays of units.');
    return list.flatMap(u0 => { const u = { ...u0, ...overrides }; if (!(u.health > 0)) fail('every unit needs "health" > 0.');
      const x = { health: u.health, hitChance: prob(u.hitChance ?? 1, 'hitChance'), dmg: parseDice(u.damage ?? fail('missing "damage".')), attacks: intIn(u.attacks, 1, 1, 100, 'attacks'), crit: prob(u.critChance ?? 0, 'critChance'), critMul: u.critMultiplier ?? 2, armor: u.armor ?? 0 };
      return Array(intIn(u.count, 1, 1, 100, 'count')).fill(x); });
  };
  const runVariant = (name, sA, sB) => {
    const r = makeRng(seed), A = build(d.teamA, sA), B = build(d.teamB, sB); // same seed for every variant
    const rounds = [], left = [0, 0], wins = [0, 0, 0];
    for (let t = 0; t < N; t++) {
      const h = [A.map(u => u.health), B.map(u => u.health)], P = [A, B];
      const alive = p => h[p].some(x => x > 0);
      const attack = (p, before) => { const q = 1 - p;
        P[p].forEach((u, i) => { if (before[i] <= 0) return;
          for (let k = 0; k < u.attacks; k++) {
            let m = -1; if (d.targeting === 'random') { const s = []; h[q].forEach((x, j) => x > 0 && s.push(j)); if (s.length) m = s[Math.floor(r() * s.length)]; } else h[q].forEach((x, j) => { if (x > 0 && (m < 0 || x < h[q][m])) m = j; });
            if (m < 0) return; if (r() >= u.hitChance) continue;
            let g = roll(u.dmg, r); if (u.crit && r() < u.crit) g *= u.critMul; h[q][m] -= Math.max(0, g - u.armor);
          } }); };
      const first = d.firstMover === 'B' ? 1 : d.firstMover === 'random' || d.firstMover === undefined ? (r() < 0.5 ? 0 : 1) : 0;
      let n = 0; while (n < MAX && alive(0) && alive(1)) { n++;
        if (d.firstMover === 'simultaneous') { const a = h[0].slice(), b = h[1].slice(); attack(0, a); attack(1, b); }
        else { attack(first, h[first]); if (alive(1 - first)) attack(1 - first, h[1 - first]); } }
      const a = alive(0), b = alive(1), k = a && !b ? 0 : b && !a ? 1 : 2; wins[k]++; rounds.push(n);
      if (k < 2) left[k] += h[k].reduce((s, x) => s + Math.max(0, x), 0) / P[k].reduce((s, u) => s + u.health, 0);
    }
    return { name, winRateA: wins[0] / N, ci: wilson(wins[0], N), winRateB: wins[1] / N, drawRate: wins[2] / N, roundsMean: mean(rounds), roundsSD: stdDev(rounds), roundsP10: quantile(rounds, .1), roundsP90: quantile(rounds, .9), healthLeftA: wins[0] ? left[0] / wins[0] : 0, healthLeftB: wins[1] ? left[1] / wins[1] : 0 };
  };
  const result = [runVariant('Baseline', d.variants ? {} : undefined), ...(d.variants || []).map(b => runVariant(b.name ?? '?', b.teamA, b.teamB))];
  if (json) return result;
  console.log(`${N} battles per row, seed ${seed}`);
  printTable(['Variant', 'A wins', '95% CI', 'B wins', 'Draw/timeout', 'Mean rounds', 'SD', 'P10-P90', 'A health left', 'B health left'], result.map(k => [k.name, pct(k.winRateA), `${pct(k.ci[0])}-${pct(k.ci[1])}`, pct(k.winRateB), pct(k.drawRate), k.roundsMean.toFixed(2), k.roundsSD.toFixed(2), `${num(k.roundsP10)}-${num(k.roundsP90)}`, pct(k.healthLeftA, 0), pct(k.healthLeftB, 0)]));
  console.log('\nHealth left: mean share of the whole team\'s health when that team WINS. If the CIs of two rows overlap, you cannot draw a conclusion yet: raise "battles".');
}

function lootOne(c, quiet) {
  const p = prob(c.rate ?? fail('missing "rate".'), 'rate'), H = c.hardPity ?? null, N = intIn(c.players, 100000, 100, 1e6, 'players'), need = intIn(c.needed, 1, 1, 100, 'needed');
  if (H !== null) intIn(H, 0, 1, 1e6, 'hardPity'); if (!p && !H && !c.softPity) fail('with a rate of 0 and no pity the item never drops.');
  const rateAt = n => (H && n >= H ? 1 : Math.min(1, p + (c.softPity && n >= c.softPity.fromTry ? (n - c.softPity.fromTry + 1) * c.softPity.increasePerTry : 0)));
  // Exact distribution of the number of tries for ONE item
  const f = [0]; let s = 1; for (let n = 1; s > 1e-12 && n < 2e6; n++) { const q = rateAt(n); f.push(s * q); s *= 1 - q; }
  const meanOne = f.reduce((a, x, n) => a + n * x, 0);
  const cdf = []; f.reduce((a, x, n) => (cdf[n] = a + x), 0);
  const drawOne = () => { const u = rng() * cdf[cdf.length - 1]; let lo = 1, hi = cdf.length - 1; while (lo < hi) { const m = (lo + hi) >> 1; if (cdf[m] > u) hi = m; else lo = m + 1; } return lo; };
  const samples = new Float64Array(N); for (let i = 0; i < N; i++) for (let k = 0; k < need; k++) samples[i] += drawOne();
  const marks = c.thresholds ?? (H && need === 1 ? [...new Set([Math.round(H / 2), Math.round(meanOne), H - 1])].sort((a, b) => a - b).filter(n => n > 0) : [1, 2, 3].map(k => Math.round(k * meanOne * need)));
  const result = { exactMean: meanOne * need, effectiveRate: 1 / meanOne, simulated: { mean: mean(samples), median: quantile(samples, .5), p90: quantile(samples, .9), p99: quantile(samples, .99), unluckiest: samples.reduce((a, b) => Math.max(a, b)) }, hardPityHit: H && f[H] !== undefined ? f[H] : 0,
    beyondThresholds: marks.map(n => ({ tries: n, simulated: samples.reduce((a, x) => a + (x > n), 0) / N, ...(need === 1 ? { exact: Math.max(0, 1 - (cdf[Math.min(n, cdf.length - 1)] ?? 1)) } : {}) })) };
  if (json || quiet) return result;
  console.log(`Base rate ${pct(p, 2)}, ${need} item(s) needed. ${N} players, seed ${seed}`);
  printTable(['Metric', 'Tries'], [['Mean (exact)', result.exactMean.toFixed(3)], ['Mean (simulated)', result.simulated.mean.toFixed(3)], ['Median', num(result.simulated.median)], ['P90 (1/10 of players are unluckier)', num(result.simulated.p90)], ['P99 (1/100 of players are unluckier)', num(result.simulated.p99)], ['Unluckiest', num(result.simulated.unluckiest)]]);
  console.log(`\nEffective rate including pity: ${pct(result.effectiveRate, 3)}${H ? `. Items that drop exactly at hard pity: ${pct(result.hardPityHit, 2)}` : ''}`);
  printTable(['Still short after', 'Simulated', 'Exact', `Players out of ${N}`], result.beyondThresholds.map(v => [v.tries + ' tries', pct(v.simulated, 2), v.exact === undefined ? '-' : pct(v.exact, 2), Math.round((v.exact ?? v.simulated) * N)]));
}

function loot() {
  if (!d.variants) return lootOne(d);
  if (!Array.isArray(d.variants) || !d.variants.length) fail('"variants" must be a non-empty array.');
  const { variants, ...base } = d, first = lootOne(base, true), marks = first.beyondThresholds.map(x => x.tries);
  const rows = [{ name: 'base', ...first }, ...variants.map((v, k) => ({ name: v.name ?? `#${k + 1}`, ...lootOne({ ...base, thresholds: marks, ...v }, true) }))];
  // Fewer tries per item means less income per item at the same price; this is the volume or price rise that offsets it.
  const result = rows.map(r => ({ ...r, breakEvenIncrease: first.exactMean / r.exactMean - 1 }));
  if (json) return result;
  printTable(['Variant', 'Mean tries', 'P90', 'At hard pity', ...marks.map(n => `Short after ${n}`), 'Break-even rise'], result.map(r => [r.name, r.exactMean.toFixed(1), num(r.simulated.p90), pct(r.hardPityHit), ...marks.map(n => { const m = r.beyondThresholds.find(x => x.tries === n); return m ? pct(m.exact ?? m.simulated) : '-'; }), pct(r.breakEvenIncrease)]));
  console.log('\nBreak-even rise: how much more must be pulled in total, or charged per pull, for income to match the base if nothing else changes.');
}

function dice() {
  const N = intIn(d.rolls, 100000, 100, 5e6, 'rolls'), exprs = [].concat(d.expressions ?? fail('missing "expressions".'));
  let cond = null; if (d.condition) { const m = String(d.condition).match(/^\s*(>=|<=|>|<|==?)\s*(-?\d+)\s*$/); if (!m) fail('"condition" looks like ">=15".'); const v = +m[2]; cond = { '>=': x => x >= v, '<=': x => x <= v, '>': x => x > v, '<': x => x < v, '=': x => x === v, '==': x => x === v }[m[1]]; }
  const result = exprs.map(b => { const x = parseDice(b), ph = [...distribution(x)], m = ph.reduce((a, [k, p]) => a + k * p, 0), sd = Math.sqrt(ph.reduce((a, [k, p]) => a + p * (k - m) ** 2, 0));
    let c = 0, s = 0; for (let i = 0; i < N; i++) { const g = roll(x, rng); s += g; if (cond && cond(g)) c++; }
    return { expression: b, min: ph[0][0], max: ph[ph.length - 1][0], mean: m, sd, simulatedMean: s / N, ...(cond ? { probability: ph.reduce((a, [k, p]) => a + (cond(k) ? p : 0), 0), simulatedProbability: c / N } : {}) }; });
  if (json) return result;
  printTable(['Expression', 'Range', 'Mean', 'SD', 'SD/mean', 'Simulated mean', ...(cond ? [`P(${d.condition})`, 'simulated'] : [])], result.map(k => [k.expression, `${k.min}..${k.max}`, k.mean.toFixed(3), k.sd.toFixed(3), k.mean ? (k.sd / Math.abs(k.mean)).toFixed(2) : '-', k.simulatedMean.toFixed(3), ...(cond ? [pct(k.probability, 2), pct(k.simulatedProbability, 2)] : [])]));
}
const run = { skirmish, loot, dice }[d.type]; if (!run) fail('"type" must be skirmish, loot or dice.');
const result = run(); if (json) console.log(JSON.stringify(result, null, 1));
