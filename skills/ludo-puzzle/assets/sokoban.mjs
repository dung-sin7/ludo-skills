// Adding a rule of your own? ice-sokoban.mjs shows how to declare it so that solve.mjs can test for shortcuts.
// Sokoban rules: push boxes ($) onto goals (.). Player @, wall #. Box on a goal *, player on a goal +.
export const levels = [
  { name: 'Straight push', grid: ['######', '#@$ .#', '######'] },
  { name: 'One move, many dead states', grid: ['#######', '#     #', '# .$@ #', '#     #', '#######'] },
  { name: 'Box in a corner (broken on purpose)', grid: ['#####', '#$ @#', '#  .#', '#####'] },
];
export function parse({ grid }) {
  const walls = new Set(), goals = new Set(), boxes = []; let player;
  grid.forEach((r, y) => [...r].forEach((c, x) => { const k = `${y},${x}`; if (!'# .$@*+'.includes(c)) throw new Error(`unknown character "${c}": add its rule to parse and moves`); if (c === '#') walls.add(k); if ('.*+'.includes(c)) goals.add(k); if ('$*'.includes(c)) boxes.push(k); if ('@+'.includes(c)) player = k; }));
  return { start: { player, boxes: boxes.sort() }, walls, goals };
}
const DIRS = { up: [-1, 0], down: [1, 0], left: [0, -1], right: [0, 1] };
const add = (k, [a, b]) => { const [y, x] = k.split(',').map(Number); return `${y + a},${x + b}`; };
export function moves(s, level) {
  const out = [];
  for (const [name, h] of Object.entries(DIRS)) {
    const n = add(s.player, h); if (level.walls.has(n)) continue;
    if (!s.boxes.includes(n)) { out.push([name, { player: n, boxes: s.boxes }]); continue; }
    const t = add(n, h); if (level.walls.has(t) || s.boxes.includes(t)) continue;
    out.push([name.toUpperCase(), { player: n, boxes: s.boxes.map(k => (k === n ? t : k)).sort() }]); // capitals = a push
  }
  return out;
}
export const isWin = (s, level) => s.boxes.every(k => level.goals.has(k));
export const draw = (s, level) => levelRows(level).map((r, y) => r.map((c, x) => { const k = `${y},${x}`, g = level.goals.has(k); return k === s.player ? (g ? '+' : '@') : s.boxes.includes(k) ? (g ? '*' : '$') : c; }).join(''));
function levelRows({ walls, goals }) { const p = [...walls].map(k => k.split(',').map(Number)), h = Math.max(...p.map(a => a[0])) + 1, w = Math.max(...p.map(a => a[1])) + 1; return Array.from({ length: h }, (_, y) => Array.from({ length: w }, (_, x) => { const k = `${y},${x}`; return walls.has(k) ? '#' : goals.has(k) ? '.' : ' '; })); }
