#!/usr/bin/env node
// Solver for puzzles with state: walks every state with BFS, finds the shortest solution, counts dead states, looks for shortcuts around the main idea.
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { realpathSync } from 'node:fs';
const HELP = `
solve.mjs - check puzzles with discrete rules

Usage:  node solve.mjs <rules.mjs> [--json] [--show] [--max 300000]
--show prints the board after every move of the shortest solution (needs the export "draw")

A rules file (see assets/sokoban.mjs, assets/ice-sokoban.mjs, assets/shadow-swap.mjs) exports:
  levels    array of { name, grid: [string, ...] }
  parse(l)  reads one level, returns { start, ...fixed parts }.  start = initial state
  moves(state, level, banned)   array of [moveName, newState].  banned = Set of rules currently banned
  isWin(state, level)           true if won
  key(state)            (optional) string that identifies a state, default JSON.stringify
  draw(state, level)    (optional) array of strings, for --show
  rules     (optional) names of rules to ban one at a time, for example ["swap", "pitBlocks"]

How to read the result:
  "Shortest"     counts every move, walking included. "Shortest solutions" counts routes, so the same pushes
                 reached by different walking paths are counted separately
  "Required"     banning this rule makes the level unsolvable, so every solution must use it
  "Avoidable"    still solvable when banned. If that rule is the level's main idea, the level has a shortcut
  "Unknown"      the search with this rule banned passed --max, so nothing can be concluded
  "Dead states"  reachable, but no path to a win is left. The count includes player positions, so it is large in any
                 pushing game. Look at "First fatal mistake" instead: if it is only a few moves in, or it is the
                 move most players try first, add undo and a restart button, or change the level
The machine does not know whether a level is good, only whether it is solvable and whether the idea can be avoided.`;

export function solve(R, level, banned = new Set(), max = 300000) {
  const key = R.key ?? (s => JSON.stringify(s)), k0 = key(level.start);
  const seen = new Map([[k0, { s: level.start, d: 0, parent: null, move: '', ways: 1n }]]), queue = [k0], reverse = new Map(), wins = [];
  for (let i = 0; i < queue.length; i++) {
    const k = queue[i], o = seen.get(k);
    if (R.isWin(o.s, level)) { wins.push(k); continue; }
    for (const [move, s] of R.moves(o.s, level, banned)) {
      const n = key(s); if (n === k) continue;
      if (!reverse.has(n)) reverse.set(n, new Set()); reverse.get(n).add(k);
      if (!seen.has(n)) { if (seen.size >= max) return { tooLarge: true, states: seen.size }; seen.set(n, { s, d: o.d + 1, parent: k, move, ways: 0n }); queue.push(n); }
      const x = seen.get(n); if (x.d === o.d + 1) x.ways += o.ways;
    }
  }
  if (!wins.length) return { solvable: false, states: seen.size };
  const alive = new Set(wins), stack = [...wins];
  for (const k of stack) for (const r of reverse.get(k) ?? []) if (!alive.has(r)) { alive.add(r); stack.push(r); }
  const d = seen.get(wins[0]).d, path = []; for (let k = wins[0]; seen.get(k).parent !== null; k = seen.get(k).parent) path.unshift(seen.get(k).move);
  const fatal = () => { for (const k of queue) if (!alive.has(k)) { const p = []; for (let x = k; seen.get(x).parent !== null; x = seen.get(x).parent) p.unshift(seen.get(x).move); return p; } return null; }; // queue is in BFS order
  return { solvable: true, length: d, solution: path, shortestSolutions: Number(wins.filter(k => seen.get(k).d === d).reduce((a, k) => a + seen.get(k).ways, 0n)), states: seen.size, deadStates: seen.size - alive.size, firstFatal: fatal() };
}
export function checkLevel(R, raw, max) {
  const level = R.parse(raw), r = { name: raw.name, ...solve(R, level, new Set(), max) };
  if (r.solvable && R.rules) { r.required = []; r.avoidable = []; r.unknown = []; for (const l of R.rules) { const s = solve(R, level, new Set([l]), max); (s.tooLarge ? r.unknown : s.solvable ? r.avoidable : r.required).push(l); } }
  return r;
}
if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href) {
  const a = process.argv.slice(2), i = a.indexOf('--max'), max = i >= 0 ? +a.splice(i, 2)[1] : 300000, json = a.includes('--json'), show = a.includes('--show'), f = a.find(x => !x.startsWith('--'));
  if (!f || a.includes('--help')) { console.log(HELP); process.exit(f || a.includes('--help') ? 0 : 1); }
  let R; try { R = await import(pathToFileURL(resolve(f)).href); } catch (e) { console.error('ERROR: could not load the rules file: ' + e.message); process.exit(1); }
  for (const x of ['levels', 'parse', 'moves', 'isWin']) if (!R[x]) { console.error(`ERROR: the rules file is missing the export "${x}".`); process.exit(1); }
  const results = R.levels.map(l => checkLevel(R, l, max));
  if (json) console.log(JSON.stringify(results, null, 1));
  else for (const r of results) {
    console.log(`\n${r.name}`);
    if (r.tooLarge) { console.log(`  More than ${r.states} states, no conclusion. Shrink the level or raise --max.`); continue; }
    if (!r.solvable) { console.log(`  UNSOLVABLE (all ${r.states} states searched).`); continue; }
    console.log(`  Shortest: ${r.length} moves: ${r.solution.join(' ')}`);
    console.log(`  Shortest solutions: ${r.shortestSolutions}. Dead states: ${r.deadStates}/${r.states}.`);
    if (r.firstFatal) console.log(`  First fatal mistake: ${r.firstFatal.length} moves in: ${r.firstFatal.join(' ')}`);
    if (r.required) console.log(`  Required: ${r.required.join(', ') || 'no rule'}. Avoidable: ${r.avoidable.join(', ') || 'no rule'}.${r.unknown.length ? ` Unknown (raise --max): ${r.unknown.join(', ')}.` : ''}`);
    if (show && R.draw) { const level = R.parse(R.levels[results.indexOf(r)]); let s = level.start; const print = m => console.log(`\n  ${m}\n` + R.draw(s, level).map(x => '    ' + x).join('\n')); print('start'); for (const m of r.solution) { s = R.moves(s, level, new Set()).find(x => x[0] === m)[1]; print(m); } }
  }
  if (show && !R.draw && !json) console.log('\n--show needs the rules file to export draw(state, level).');
  process.exit(results.every(r => r.solvable) ? 0 : 2);
}
