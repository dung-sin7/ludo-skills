#!/usr/bin/env node
// Tests the solver on levels with known answers. Usage: node self-test.mjs
import { solve, checkLevel } from './solve.mjs';
import * as S from '../assets/sokoban.mjs';
import * as I from '../assets/ice-sokoban.mjs';
import * as W from '../assets/shadow-swap.mjs';
let failed = 0; const is = (name, a, b) => { const ok = JSON.stringify(a) === JSON.stringify(b); if (!ok) failed++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : `: got ${JSON.stringify(a)}, expected ${JSON.stringify(b)}`}`); };
const s = S.levels.map(l => checkLevel(S, l));
is('Sokoban straight push: 2 moves, 1 solution', [s[0].length, s[0].shortestSolutions], [2, 1]);
is('Sokoban push left: 1 move', s[1].length, 1);
is('Sokoban box in a corner: unsolvable', s[2].solvable, false);
// Empty 4x4 grid, one character: shortest path 6 moves, number of paths = C(6,3) = 20, no dead states
const G = { moves: ([y, x]) => [['u', [y - 1, x]], ['d', [y + 1, x]], ['l', [y, x - 1]], ['r', [y, x + 1]]].filter(([, [a, b]]) => a >= 0 && b >= 0 && a < 4 && b < 4), isWin: ([y, x]) => y === 3 && x === 3 };
const g = solve(G, { start: [0, 0] }); is('Empty 4x4 grid: 6 moves, C(6,3) = 20 ways, 0 dead states, 16 states', [g.length, g.shortestSolutions, g.deadStates, g.states], [6, 20, 0, 16]);
// One-way path with one dead end
const c = solve({ moves: t => (t === 0 ? [['a', 1], ['b', 9]] : t === 1 ? [['a', 2]] : []), isWin: t => t === 2 }, { start: 0 }); is('One dead end: counts exactly 1 dead state', [c.length, c.deadStates], [2, 1]);
is('Hitting the cap reports too large instead of guessing', solve({ moves: t => [['a', t + 1]], isWin: () => false }, { start: 0 }, new Set(), 50).tooLarge, true);
const w = W.levels.map(l => checkLevel(W, l));
is('Shadow swap: lengths of the 8 levels', w.map(x => x.length), W.levels.map((l, i) => [3, 5, 7, 4, 4, 2, 11, 8][i]));
is('Shadow swap: every level needs the swap', w.every(x => x.required.includes('swap')), true);
is('Shadow swap: level 3 needs pit blocking, 4 needs wall blocking, 6 needs light blocking', [w[2].required.includes('pitBlocks'), w[3].required.includes('wallBlocks'), w[5].required.includes('lightBlocks')], [true, true, true]);
const ice = I.levels.map(l => checkLevel(I, l));
is('Ice Sokoban: lengths 8, 11, 14 (confirmed by a second, separately written solver)', ice.map(x => x.length), [8, 11, 14]);
is('Ice Sokoban: level 2 needs the wall stop, level 3 needs the box stop', [ice[1].required.includes('wallStops'), ice[2].required.includes('boxStops')], [true, true]);
is('One dead end: the first fatal mistake is that one move', solve({ moves: s => (s === 0 ? [['a', 1], ['b', 9]] : s === 1 ? [['a', 2]] : []), isWin: s => s === 2 }, { start: 0 }).firstFatal, ['b']);
console.log(failed ? `\n${failed} tests failed` : '\nAll passed'); process.exit(failed ? 1 : 0);
