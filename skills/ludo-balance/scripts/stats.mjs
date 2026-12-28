#!/usr/bin/env node
// Read playtest/telemetry data without fooling yourself.
import { start, fail, printTable, pct, num, mean, stdDev, quantile, wilson, zQuantile } from './_lib.mjs';
const HELP = `
stats.mjs - statistics for balance data

Usage:  node stats.mjs <file.json> [--json]     The "type" field:
"choices": pick rate and win rate of each character, card, seat...
  { "type":"choices", "totalGames":1000, "expectedWinRate":0.5, "expectedPickRate":0.25,
    "data":[{"name":"Sword","picks":400,"wins":231}] }     picks = times chosen, wins = times won when chosen
  No win counts yet? Leave out "wins": the script then only checks the pick rate against "expectedPickRate".
  The CIs are widened for the number of choices (Bonferroni), because when you look at many things at once some will always be off by chance.
"sample": a series of measurements (minutes per level, scores...)      { "type":"sample", "values":[5,6,6.5,2], "target":5 }
"sampleSize": how many games you need to see a given deviation   { "type":"sampleSize", "baseline":0.5, "detect":0.55 }
"users": { "type":"users", "mau":3000, "dau":100, "revenue":500, "payers":20 }`;
const { d, json } = start(HELP);
const run = {
  choices() {
    const D = d.data; if (!Array.isArray(D) || !D.length) fail('a "data" array is required.'); if (!(d.totalGames > 0)) fail('"totalGames" must be > 0.');
    const z = zQuantile(1 - 0.05 / (2 * D.length)), g = d.expectedWinRate ?? .5, kd = d.expectedPickRate;
    const r = D.map(x => { const hasWins = x.wins !== undefined; if (!(x.picks >= 0 && x.picks <= d.totalGames)) fail(`${x.name}: 0 <= picks <= totalGames is required.`); if (hasWins && !(x.wins >= 0 && x.wins <= x.picks)) fail(`${x.name}: 0 <= wins <= picks is required.`);
      const pickInt = wilson(x.picks, d.totalGames, z), k = hasWins ? wilson(x.wins, x.picks, z) : null, w = hasWins && x.picks ? x.wins / x.picks : null, u = x.picks / d.totalGames, m = !k ? 0 : k[0] > g ? 1 : k[1] < g ? -1 : 0, p = kd === undefined ? 0 : pickInt[0] > kd ? 1 : pickInt[1] < kd ? -1 : 0;
      const y = !k ? (kd === undefined ? 'needs "expectedPickRate" to compare' : p > 0 ? 'picked more than expected; not known whether it is strong' : p < 0 ? 'picked less than expected; not known whether it is weak' : 'cannot be told apart from the expectation yet') : m > 0 ? (p < 0 ? 'strong but rarely used: hard to use or not discovered yet' : 'strong: check whether it causes the wins') : m < 0 ? (p > 0 ? 'weak but widely used: attractive for another reason' : 'weak or too expensive') : p < 0 ? 'normal win rate, neglected: complex or not fun?' : p > 0 ? 'normal win rate, very popular' : (k[1] - k[0] > .2 ? 'not enough data' : 'no deviation seen');
      return { name: x.name, pickRate: u, pickCi: pickInt, winRate: w, winCi: k, comment: y }; }).sort((a, b) => (b.winRate ?? -1) - (a.winRate ?? -1) || b.pickRate - a.pickRate);
    if (json) return r;
    printTable(['Choice', 'Picked', 'Pick CI', 'Won', 'Win CI', 'Comment'], r.map(x => [x.name, pct(x.pickRate), `${pct(x.pickCi[0])}-${pct(x.pickCi[1])}`, x.winCi ? pct(x.winRate) : '-', x.winCi ? `${pct(x.winCi[0])}-${pct(x.winCi[1])}` : '-', x.comment]));
    console.log('\nCorrelation with winning is not causation: players who are already winning may be the ones who buy it, or an earlier step may cause both.');
  },
  sample() {
    const a = d.values; if (!Array.isArray(a) || a.length < 2 || a.some(x => typeof x !== 'number')) fail('"values" needs at least 2 numbers.');
    const n = a.length, m = mean(a), sd = stdDev(a), md = quantile(a, .5), q1 = quantile(a, .25), q3 = quantile(a, .75), I = q3 - q1, outliers = a.filter(x => x < q1 - 1.5 * I || x > q3 + 1.5 * I), se = sd * Math.sqrt(n / (n - 1)) / Math.sqrt(n);
    const r = { n, mean: m, median: md, sd, meanCi: [m - 1.96 * se, m + 1.96 * se], outliers: outliers }; if (json) return r;
    printTable(['n', 'Mean', 'Median', 'SD', '95% CI of mean'], [[n, m.toFixed(2), md.toFixed(2), sd.toFixed(2), `${r.meanCi[0].toFixed(2)}-${r.meanCi[1].toFixed(2)}`]]);
    console.log(`Outliers (beyond 1.5 IQR): ${outliers.length ? outliers.join(', ') : 'none'}`);
    if (Math.abs(m - md) > .2 * sd) console.log(m > md ? 'The mean is HIGHER than the median: a few very large values pull it up; most are below the mean.' : 'The mean is LOWER than the median: a few people were very fast (a shortcut, skipped dialogue?); most took longer than the mean.');
    if (n < 30) console.log('Fewer than 30 samples: the CI above is only a rough estimate, do not use it to settle on a number.'); if (d.target !== undefined) console.log(`${pct(a.filter(x => x > d.target).length / n, 0)} of samples exceed the target ${d.target}.`);
  },
  sampleSize() {
    const p = d.baseline ?? .5, q = d.detect; if (!(p > 0 && p < 1 && q > 0 && q < 1) || p === q) fail('"baseline" and "detect" must be inside (0,1) and different.');
    const n = Math.ceil(((1.959964 * Math.sqrt(p * (1 - p)) + .841621 * Math.sqrt(q * (1 - q))) / (q - p)) ** 2); if (json) return { games: n };
    console.log(`About ${n} games are needed to tell a true rate of ${pct(q)} from ${pct(p)} (5% significance level, detected in 80% of cases).`);
  },
  users() {
    const { mau: M, dau: A, revenue: R, payers: T } = d; if (!(M > 0 && A > 0)) fail('"mau" and "dau" must be > 0.'); const t = M / A;
    const r = { mauOverDau: t, dauOverMau: A / M, ...(R !== undefined ? { ARPU: R / M } : {}), ...(R !== undefined && T ? { ARPPU: R / T, conversion: T / M } : {}) }; if (json) return r;
    console.log(`MAU/DAU = ${t.toFixed(2)} (1 = everyone logs in every day, about 30 = nobody comes back); DAU/MAU = ${pct(A / M)}`); if (t < 1 || t > 31) console.log('WARNING: a value outside 1-31 is impossible; the two figures cover different periods or are counted differently.');
    if (r.ARPU !== undefined) console.log(`ARPU ${num(r.ARPU)}${r.ARPPU ? `, ARPPU ${num(r.ARPPU)}, paying rate ${pct(r.conversion)}` : ''}`);
  } }[d.type];
if (!run) fail('"type" must be choices, sample, sampleSize or users.');
const result = run(); if (json) console.log(JSON.stringify(result, null, 1));
