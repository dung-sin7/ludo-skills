// Example that tests banning rules. The player P and the shadow S step together on one key; whichever is blocked stays put. X swaps the two.
// # wall blocks both | ~ pit blocks the player | * lit cell blocks the shadow | E the player's exit. No swap while the shadow is over a pit or the player is on a lit cell.
export const rules = ['swap', 'pitBlocks', 'wallBlocks', 'lightBlocks'];
export const levels = [
  { name: '1. Swap to cross the pit', grid: ['#########', '#P.~~S.E#', '#########'] },
  { name: '2. Send the shadow across first, then swap', grid: ['##########', '#P..S~~.E#', '##########'] },
  { name: '3. The pit edge holds the player, the shadow goes on', grid: ['###########', '#P.S~~~~.E#', '###########'] },
  { name: '4. A wall holds the player, steer the shadow another way', grid: ['#######', '#P.~S.#', '####~~#', '####.E#', '#######'] },
  { name: '5. Trade roles across the pit', grid: ['#######', '#P~E..#', '##....#', '#S#...#', '#######'] },
  { name: '6. No swapping while in the light', grid: ['########', '#P*~.SE#', '########'] },
  { name: '7. Take the shadow through the light as the player', grid: ['############', '#PS.*..~~.E#', '############'] },
  { name: '8. Everything together', grid: ['########', '#*P#..*#', '#~#.~.*#', '#...E#S#', '########'] },
];
export function parse({ grid }) {
  const g = grid.map(r => [...r]), v = {};
  g.forEach((r, y) => r.forEach((c, x) => { if ('PSE'.includes(c)) { v[c] = [y, x]; r[x] = '.'; } }));
  return { start: [v.P, v.S], exit: v.E, g };
}
const DIRS = { left: [0, -1], right: [0, 1], up: [-1, 0], down: [1, 0] };
export function moves([p, s], level, banned) {
  const at = q => level.g[q[0]]?.[q[1]] ?? '#', out = [];
  for (const [name, [dy, dx]] of Object.entries(DIRS)) {
    const p2 = [p[0] + dy, p[1] + dx], s2 = [s[0] + dy, s[1] + dx], cp = at(p2), cs = at(s2);
    if (banned.has('pitBlocks') && cp === '~') continue;            // ban every move that relies on being blocked by a pit
    if (banned.has('wallBlocks') && (cp === '#' || cs === '#')) continue;
    if (banned.has('lightBlocks') && cs === '*') continue;
    out.push([name, ['#~'.includes(cp) ? p : p2, '#*'.includes(cs) ? s : s2]]);
  }
  if (!banned.has('swap') && at(s) !== '~' && at(p) !== '*') out.push(['X', [s, p]]);
  return out;
}
export const isWin = ([p], level) => p[0] === level.exit[0] && p[1] === level.exit[1];
