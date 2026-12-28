// Sokoban plus ice, with shortcut checks. # wall | - floor | ~ ice | @ player | $ box | . goal on floor | o goal on ice.
// A pushed box slides over ice until a wall or a box stops it, or until the first cell that is not ice. The player walks on ice normally.
export const rules = ['slide', 'wallStops', 'boxStops', 'floorStops'];
export const levels = [
  { name: '1. Learn to slide', grid: ['#########', '#######.#', '#@$~~~~-#', '#-------#', '#########'] },
  { name: '2. Same goal, another direction', grid: ['#########', '#---#---#', '#@$~o~--#', '#--~~~--#', '#-------#', '#-------#', '#########'] },
  { name: '3. Borrow a box as a wall', grid: ['#########', '#--~~~.-#', '#--~o~--#', '#--$----#', '#---$---#', '#---@---#', '#########'] },
];
export function parse({ grid }) {
  const walls = new Set(), ice = new Set(), goals = new Set(), boxes = []; let player;
  grid.forEach((r, y) => [...r].forEach((c, x) => {
    const k = `${y},${x}`; if (!'#-~@$.o'.includes(c)) throw new Error(`unknown character "${c}"`);
    if (c === '#') walls.add(k); if ('~o'.includes(c)) ice.add(k); if ('.o'.includes(c)) goals.add(k); if (c === '$') boxes.push(k); if (c === '@') player = k;
  }));
  return { start: { player, boxes: boxes.sort() }, walls, ice, goals, grid };
}
const DIRS = { up: [-1, 0], down: [1, 0], left: [0, -1], right: [0, 1] };
const add = (k, [a, b]) => { const [y, x] = k.split(',').map(Number); return `${y + a},${x + b}`; };
export function moves(s, level, banned) {
  const out = [], free = k => !level.walls.has(k) && !s.boxes.includes(k);
  for (const [name, h] of Object.entries(DIRS)) {
    const n = add(s.player, h); if (level.walls.has(n)) continue;
    if (!s.boxes.includes(n)) { out.push([name, { player: n, boxes: s.boxes }]); continue; }
    let t = add(n, h), slid = false; if (!free(t)) continue;
    while (level.ice.has(t) && free(add(t, h))) { t = add(t, h); slid = true; }
    // Banning a rule = forbidding every move that relies on it
    if (slid && banned.has('slide')) continue;
    if (level.ice.has(t)) { if (banned.has(s.boxes.includes(add(t, h)) ? 'boxStops' : 'wallStops')) continue; } else if (slid && banned.has('floorStops')) continue;
    out.push([name.toUpperCase(), { player: n, boxes: s.boxes.map(k => (k === n ? t : k)).sort() }]); // capitals = a push
  }
  return out;
}
export const isWin = (s, level) => s.boxes.every(k => level.goals.has(k));
export const draw = (s, level) => level.grid.map((r, y) => [...r].map((c, x) => { const k = `${y},${x}`; return k === s.player ? '@' : s.boxes.includes(k) ? (level.goals.has(k) ? '*' : '$') : '@$'.includes(c) ? '-' : c; }).join(''));
