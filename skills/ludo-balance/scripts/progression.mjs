#!/usr/bin/env node
// Progression curves (deterministic) and a multiplayer economy (seeded simulation).
import { start, fail, printTable, pct, num, makeRng, mean, quantile } from './_lib.mjs';
const HELP = `
progression.mjs - levelling time, value of each upgrade point, perceived difficulty; inflation and money sinks

Usage:  node progression.mjs <file.json> [--seed N] [--json]
Curves can be used wherever (c) is written, n = level, starting at 1:
  5  |  {"kind":"constant","value":5}  |  {"kind":"linear","base":100,"step":50}   base + step*(n-1)
  {"kind":"triangular","factor":100}  factor*n(n+1)/2   |  {"kind":"exponential","base":100,"factor":1.15}  base*factor^(n-1)
  {"kind":"power","factor":100,"exponent":2}  factor*n^exponent   |  {"kind":"table","values":[...]}
"progression":
  { "type":"progression", "levels":20, "required":(c) XP to pass level n, "reward":(c) XP per activity at level n,
    "minutesPerActivity":(c) minutes per activity, "upgradePoints":(c) points received on passing the level (optional),
    "enemyPower":(c), "enemySkill":(c), "playerPower":(c), "playerSkill":(c)  (optional, same unit),
    "maxMinutes":60, "maxJump":1.5 }
  Perceived difficulty = (skill demanded + power demanded) - (player skill + player power).
"economy":
  { "type":"economy", "days":180, "initialPlayers":200, "newPlayersPerDay":5, "dailyChurn":0.01, "startingGold":0,
    "income":(c) gold/day by "level" = 1 + weeks played, "variation":0.3,
    "sinks":{"fixed":10, "incomeShare":0.2, "wealthTax":0, "bigPurchase":{"price":5000,"chance":0.01}}, "itemPrice":500, "checkpoints":6 }
  "fixed" is paid every day (repairs, potions), "incomeShare" is the share of income drained, "wealthTax" is the share of wealth lost every day.`;
const { d, json, seed } = start(HELP);
const intIn = (x, md, lo, hi, name) => { x = x ?? md; if (!Number.isInteger(x) || x < lo || x > hi) fail(`"${name}" must be an integer from ${lo} to ${hi}.`); return x; };
function curve(c, name) {
  if (c === undefined) fail(`missing "${name}".`); if (typeof c === 'number') return () => c;
  const f = { constant: () => c.value, linear: n => c.base + c.step * (n - 1), triangular: n => c.factor * n * (n + 1) / 2, exponential: n => c.base * c.factor ** (n - 1), power: n => c.factor * n ** c.exponent, table: n => c.values[Math.min(n, c.values.length) - 1] }[c.kind];
  if (!f) fail(`"${name}": there is no curve kind "${c.kind}". Run --help.`);
  return n => { const v = f(n); if (!Number.isFinite(v)) fail(`"${name}" is missing a parameter or overflows at n=${n}.`); return v; };
}
function progression() {
  const K = intIn(d.levels, 20, 1, 1000, 'levels'), requiredAt = curve(d.required, 'required'), rewardAt = curve(d.reward, 'reward'), minutesAt = curve(d.minutesPerActivity ?? 1, 'minutesPerActivity');
  const pointsAt = d.upgradePoints === undefined ? null : curve(d.upgradePoints, 'upgradePoints');
  const diffKeys = ['enemyPower', 'enemySkill', 'playerPower', 'playerSkill'], hasDiff = diffKeys.some(k => d[k] !== undefined), diffCurves = diffKeys.map(k => curve(d[k] ?? 0, k));
  const limit = d.maxMinutes ?? Infinity, jump = d.maxJump ?? 1.5; let running = 0, prev = null, prevDiff = null; const out = [];
  for (let n = 1; n <= K; n++) {
    const t = rewardAt(n); if (!(t > 0)) fail(`"reward" at level ${n} must be greater than 0.`);
    const activities = requiredAt(n) / t, minutes = activities * minutesAt(n); running += minutes; const flags = [];
    if (minutes > limit) flags.push('over the limit'); if (prev && minutes / prev > jump) flags.push(`jump x${(minutes / prev).toFixed(1)}`); if (prev && minutes < prev / jump) flags.push('sudden drop');
    const k = hasDiff ? diffCurves[0](n) + diffCurves[1](n) - diffCurves[2](n) - diffCurves[3](n) : null;
    out.push({ level: n, required: requiredAt(n), activities, minutes, cumulative: running, ...(pointsAt ? { xpPerPoint: requiredAt(n) / pointsAt(n) } : {}), ...(hasDiff ? { difficulty: k, difficultyChange: prevDiff === null ? 0 : k - prevDiff } : {}), flags }); prev = minutes; prevDiff = k;
  }
  if (json) return out;
  const shown = K <= 30 ? out : out.filter((r, i) => i < 5 || i === K - 1 || r.level % Math.ceil(K / 20) === 0 || r.flags.some(c => c !== 'over the limit'));
  printTable(['Level', 'XP needed', 'Activities', 'Minutes', 'Cumulative (hours)', ...(pointsAt ? ['XP/point'] : []), ...(hasDiff ? ['Difficulty', 'Change'] : []), 'Flags'], shown.map(r => [r.level, num(r.required, 0), r.activities.toFixed(1), r.minutes.toFixed(1), (r.cumulative / 60).toFixed(1), ...(pointsAt ? [num(r.xpPerPoint)] : []), ...(hasDiff ? [num(r.difficulty), (r.difficultyChange > 0 ? '+' : '') + num(r.difficultyChange)] : []), r.flags.join(', ')]));
  let half = 0; while (out[half].cumulative < running * .5) half++;
  console.log(`\nTotal ${(running / 60).toFixed(1)} hours. The first half of the time covers ${half} levels, the second half ${K - half} levels. The last level takes ${(out[K - 1].minutes / out[0].minutes).toFixed(1)} times as long as the first.`);
}
function economy() {
  const rng = makeRng(seed), D = intIn(d.days, 180, 1, 2000, 'days'), joining = intIn(d.newPlayersPerDay, 0, 0, 1000, 'newPlayersPerDay'), churn = d.dailyChurn ?? 0, incomeAt = curve(d.income, 'income'), spread = d.variation ?? 0, H = d.sinks ?? {};
  let P = Array.from({ length: intIn(d.initialPlayers, 100, 1, 20000, 'initialPlayers') }, () => ({ v: d.startingGold ?? 0, t: 0 }));
  const step = Math.max(1, Math.floor(D / intIn(d.checkpoints, 6, 1, 100, 'checkpoints'))), out = []; let created = 0, drained = 0;
  for (let n = 1; n <= D; n++) {
    for (let i = 0; i < joining; i++) P.push({ v: d.startingGold ?? 0, t: 0 });
    if (P.length > 50000) fail('more than 50000 players; reduce the scale.');
    if (churn) P = P.filter(() => rng() >= churn);
    for (const p of P) {
      const earned = Math.max(0, incomeAt(1 + Math.floor(p.t / 7)) * (1 + spread * (2 * rng() - 1))); p.v += earned; created += earned; const before = p.v;
      p.v = Math.max(0, p.v - (H.fixed ?? 0) - earned * (H.incomeShare ?? 0)); p.v *= 1 - (H.wealthTax ?? 0);
      if (H.bigPurchase && p.v >= H.bigPurchase.price && rng() < H.bigPurchase.chance) p.v -= H.bigPurchase.price;
      drained += before - p.v; p.t++;
    }
    if (n % step === 0 || n === D) { const v = P.map(p => p.v).sort((a, b) => b - a), T = v.reduce((a, b) => a + b, 0), m = v.length ? T / v.length : 0;
      if (!v.length) fail(`day ${n}: no players left.`);
      out.push({ day: n, players: v.length, total: T, meanPerPlayer: m, median: quantile(v, .5), top10: T ? v.slice(0, Math.ceil(v.length / 10)).reduce((a, b) => a + b, 0) / T : 0, drainedOverCreated: created ? drained / created : 0 }); created = drained = 0; }
  }
  const base = out[0].meanPerPlayer || 1, price = d.itemPrice, net = incomeAt(1) * (1 - (H.incomeShare ?? 0)) - (H.fixed ?? 0);
  out.forEach(r => { r.priceIndex = r.meanPerPlayer / base; if (price) r.daysToBuyItem = net > 0 ? price * r.priceIndex / net : Infinity; });
  const a = out[Math.max(0, out.length - 3)].meanPerPlayer, z = out[out.length - 1].meanPerPlayer, growth = a ? z / a - 1 : 0;
  if (json) return { checkpoints: out, growthLastThreeCheckpoints: growth };
  printTable(['Day', 'Players', 'Total gold', 'Mean/player', 'Median', 'Top 10% hold', 'Drained/created', 'Price index', ...(price ? ['Days for a new player to buy the item'] : [])], out.map(r => [r.day, r.players, Math.round(r.total), r.meanPerPlayer.toFixed(0), r.median.toFixed(0), pct(r.top10, 0), pct(r.drainedOverCreated, 0), r.priceIndex.toFixed(2), ...(price ? [r.daysToBuyItem.toFixed(1)] : [])]));
  console.log(`\nMean gold per player changed by ${growth >= 0 ? '+' : ''}${pct(growth)} over the last three checkpoints: ${growth > .1 ? 'STILL INFLATING, add money sinks or cut the sources.' : growth < -.1 ? 'DEFLATING, the sinks drain too much.' : 'nearly stable.'}`);
  console.log('The price index assumes market prices are proportional to mean gold per player (an assumption of this script, not a measurement). Replace it with real prices when you have them.');
}
const run = { progression, economy }[d.type]; if (!run) fail('"type" must be progression or economy.');
const result = run(); if (json) console.log(JSON.stringify(result, null, 1));
