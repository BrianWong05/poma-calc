const test = require('node:test');
const assert = require('node:assert/strict');
const O = require('../calc-optimizer');
const E = require('../engine');
const M = require('../calc-model')(E);
const GM = require('../gear-model')(E, M);
const gym = require('../data/gym5');
const pair = require('../data/pairs/10250800000');
const slot = { pairId: pair.id, level: 200, moveLevel: 5, grid: [], extra: { spe: 12 } };
const run = (t, field = {}) => M.run({ gym, pairs: { [pair.id]: pair }, team: [null, t, null],
  leader: 'brock', round: 7, tickets: 3, field,
  config: { gearBonus: (...args) => O.gearBonus(GM, { tag: '格鬥' }, ...args) },
  actions: [{ slot: 1, key: 'm223', target: 'center' }] });

const cellsOf = (p, ids) => p.grid.filter(c => ids.includes(c.cell));
const energy = cells => cells.reduce((sum, c) => sum + (c.energy || 0), 0);
const touch = (a, b) => [[1, 0], [-1, 0], [0, 1], [0, -1], [1, -1], [-1, 1]].some(([x, z]) => a.x + x === b.x && a.z + z === b.z);
function isLinked(cells) {
  const found = [{ x: 0, z: 0 }];
  for (const at of found) found.push(...cells.filter(c => !found.includes(c) && touch(at, c)));
  return found.length === cells.length + 1;
}
const legal = (p, t, ids, budget) => {
  const cells = cellsOf(p, ids);
  return new Set(ids).size === ids.length && cells.length === ids.length && isLinked(cells) && energy(cells) <= budget && cells.every(c => !(c.moveLevel > t.moveLevel));
};
function solve(t, p, budget, keep, score) {
  const search = O.bestGrid(t, p, budget, keep);
  let step = search.next();
  while (!step.done) step = search.next(score({ ...t, ...step.value }));
  return step.value;
}

test('grid candidates remove one cell or add one with the cells that link it, within the budget', () => {
  const t = { ...slot, moveLevel: 1, grid: [pair.grid[0].cell] };
  const rows = [...O.grid(t, pair, 60)];
  assert.deepEqual(rows[0].patch.grid, []);
  assert.ok(rows.length < pair.grid.length);
  assert.deepEqual(t.grid, [pair.grid[0].cell]);
  assert.ok(rows.some(r => run({ ...t, ...r.patch }).total > run(t).total));
  const full = { ...slot, grid: [] }, all = [...O.grid(full, pair, 70)];
  for (const r of all) {
    assert.ok(legal(pair, full, r.patch.grid, 70), r.label);
    assert.equal(r.energy, energy(cellsOf(pair, r.patch.grid)));
  }
  assert.equal(all.length, pair.grid.length);
  const far = all.find(r => r.patch.grid.length > 2);
  assert.match(far.label, /（連同第 \d+(、\d+)* 格）$/);
  // picked cells are used as they are, and nothing is offered beyond the budget
  const more = [...O.grid({ ...slot, grid: far.patch.grid }, pair, energy(cellsOf(pair, far.patch.grid)) + 3)].filter(r => !r.selected);
  assert.ok(more.length > 0 && more.every(r => r.energy <= 3));
  for (const r of O.grid({ ...slot, grid: far.patch.grid }, pair, 70)) if (!r.selected) assert.ok(legal(pair, slot, r.patch.grid, 70), r.label);
});

test('the heaviest board matches trying every board', () => {
  let seed = 7;
  const random = n => (seed = seed * 16807 % 2147483647) % n;
  const spots = [];
  for (let x = -3; x <= 3; x++) for (let z = -3; z <= 3; z++) if ((x || z) && Math.abs(x + z) <= 3) spots.push({ x, z });
  let tight = 0, impossible = 0;
  for (let round = 0; round < 60; round++) {
    const cells = [...spots].sort(() => random(3) - 1).sort((a, b) => Math.max(Math.abs(a.x), Math.abs(a.z), Math.abs(a.x + a.z)) - Math.max(Math.abs(b.x), Math.abs(b.z), Math.abs(b.x + b.z)))
      .filter(() => random(4)).slice(0, 13).map((c, cell) => ({ ...c, cell, energy: random(6), worth: random(4) ? random(40) - 8 : 0, must: !random(9) }));
    const budget = 6 + random(12);
    let top = null;
    for (let mask = 0; mask < 1 << cells.length; mask++) {
      const set = cells.filter((_, i) => mask >> i & 1);
      if (energy(set) > budget || cells.some(c => c.must && !set.includes(c)) || !isLinked(set)) continue;
      const sum = set.reduce((n, c) => n + c.worth, 0);
      if (!top || sum > top.sum || sum === top.sum && energy(set) < top.energy) top = { sum, energy: energy(set) };
    }
    const found = O.heaviest(cells, budget, c => c.worth, c => c.must);
    if (!top) { assert.equal(found, null); impossible++; continue; }
    assert.ok(isLinked(found) && cells.every(c => !c.must || found.includes(c)));
    assert.deepEqual({ sum: found.reduce((n, c) => n + c.worth, 0), energy: energy(found) }, top);
    if (top.energy > budget - 3) tight++;
  }
  assert.ok(tight > 10 && impossible > 3 && impossible < 40, `${tight} ${impossible}`);
});

test('the best grid is legal, beats single additions, and keeps what it is told to keep', () => {
  const score = t => run(t).total, empty = { ...slot, grid: [] };
  const best = solve(empty, pair, 70, false, score);
  assert.ok(legal(pair, empty, best, 70));
  const total = score({ ...slot, grid: best });
  let greedy = empty;   // add the best single row until nothing fits
  for (;;) {
    const row = [...O.grid(greedy, pair, 70)].filter(r => !r.selected).map(r => ({ ...r, gain: (score({ ...greedy, ...r.patch }) - score(greedy)) / (r.energy || .1) })).sort((a, b) => b.gain - a.gain)[0];
    if (!row || row.gain <= 0) break;
    greedy = { ...greedy, ...row.patch };
  }
  assert.ok(total >= score(greedy) && total > score(empty));
  // the free cells next to the centre are always taken
  assert.ok(pair.grid.filter(c => !c.energy).every(c => best.includes(c.cell)));
  // less energy, lower sync move level
  const low = solve({ ...empty, moveLevel: 1 }, pair, 60, false, score);
  assert.ok(legal(pair, { ...empty, moveLevel: 1 }, low, 60) && score({ ...slot, grid: low }) < total);
  // cells that add no damage stay only when asked to: with no energy to spare they cost damage
  const spare = energy(cellsOf(pair, best));
  const off = pair.grid.filter(c => c.energy >= 5 && !best.includes(c.cell) && score({ ...slot, grid: [...best, c.cell] }) === total);
  const wanted = [...O.grid(empty, pair, 70)].find(r => r.patch.grid.at(-1) === off.at(-1).cell).patch.grid;
  const kept = solve({ ...slot, grid: wanted }, pair, spare, true, score);
  assert.ok(legal(pair, slot, kept, spare) && wanted.every(id => kept.includes(id)));
  assert.ok(score({ ...slot, grid: kept }) < total);
  assert.equal(score({ ...slot, grid: solve({ ...slot, grid: wanted }, pair, spare, false, score) }), total);
  // picked cells that do not fit
  const every = { ...slot, grid: pair.grid.map(c => c.cell) };
  assert.equal(solve(every, pair, 70, true, score), null);
  assert.ok(legal(pair, slot, solve(every, pair, 70, false, score), 70));
  // a picked cell above the move level cannot be kept either
  const high = { ...slot, moveLevel: 1, grid: [pair.grid.find(c => c.moveLevel === 3).cell] };
  assert.equal(solve(high, pair, 70, true, score), null);
  assert.ok(legal(pair, high, solve(high, pair, 70, false, score), 70));
});

test('of two cells with the same effect only the cheaper one is taken', () => {
  const at = [[1, 0, 10], [0, 1, 7], [-1, 1, 4], [-1, 0, 4], [0, -1, 9]];
  const board = { grid: at.map(([x, z, energy], cell) => ({ x, z, energy, cell, name: '' })) };
  const score = t => (t.grid.includes(0) || t.grid.includes(1) ? 100 : 0) + [2, 3].filter(c => t.grid.includes(c)).length * 10;
  for (const grid of [[], [0, 1], [0, 2, 3]]) assert.deepEqual(solve({ grid, moveLevel: 5 }, board, 17, false, score), [1, 2, 3]);
  // a picked cell without damage stays when there is energy left for it
  assert.deepEqual(solve({ grid: [4], moveLevel: 5 }, board, 26, false, score), [1, 2, 3, 4]);
  assert.deepEqual(solve({ grid: [4], moveLevel: 5 }, board, 23, false, score), [1, 2, 3]);
});

test('without damage to gain the best grid leaves a legal board as it is', () => {
  const some = [...O.grid({ ...slot, grid: [] }, pair, 70)].find(r => r.patch.grid.length === 3).patch.grid;
  assert.deepEqual(solve({ ...slot, grid: some }, pair, 70, false, () => 5).sort(), [...some].sort());
});

test('an Academy board has no energy: every open cell', () => {
  const academy = require('../data/pairs/10242410001'), t = { ...slot, pairId: academy.id, grid: [] };
  assert.equal(solve(t, academy, 70, false, x => x.grid.length).length, academy.grid.filter(c => !(c.moveLevel > 5)).length);
});

test('faults name what the game would not allow', () => {
  const inner = pair.grid.find(c => !c.energy), outer = pair.grid.find(c => c.moveLevel === 3 && !touch(c, { x: 0, z: 0 }));
  assert.deepEqual(O.gridFaults({ ...slot, grid: [inner.cell] }, pair, 70), { over: 0, apart: 0, locked: 0 });
  assert.deepEqual(O.gridFaults({ ...slot, moveLevel: 1, grid: [inner.cell, outer.cell] }, pair, outer.energy - 1), { over: 1, apart: 1, locked: 1 });
});

test('training respects awakening and supports both EX upgrades', () => {
  const rows = [...O.training({ ...slot, moveLevel: 1 }, { ...pair, saPassive: {}, exRole: 'tech' })];
  assert.equal(rows.filter(r => r.patch.sa).length, 5);
  assert.equal(rows.find(r => r.patch.sa === 5).patch.moveLevel, 5);
  assert.ok(rows.some(r => r.patch.ex6) && rows.some(r => r.patch.exRole));
});

test('lucky skill candidates include exclusive skills and reproduce damage gains', () => {
  const rows = [...O.lucky(slot, { ...pair, luckyExclusive: [{ key: 'special', name: '專用' }] }, E.LUCKY)];
  assert.ok(rows.some(r => r.patch.lucky === 'special'));
  assert.ok(run({ ...slot, lucky: 'superPowered3' }).total > run(slot).total);
});

test('equipment enumerates all choices and checks tag, move class and weather on hit', () => {
  const scanned = { name: '手繩', atk: 60, tags: ['tag'], skills: ['30010103', '30011504', '30020103'] };
  const inventory = { gear: { bracelet: [scanned, { name: 'B', atk: 70 }], pin: [{ atk: 10 }, { atk: 20 }] } };
  const rows = [...O.equipment(slot, inventory, GM)];
  assert.equal(rows.length, 4);
  // ticks the gear page does not show as on: no gear left with 下雨 (16), or its own field has other weather
  const kept = (more) => [...O.equipment(slot, { ...inventory, ...more }, GM)][0].patch.gearSet.conds;
  assert.deepEqual(kept({ conds: [15, 16] }), [15]);
  assert.deepEqual(kept({ conds: [15], field: { weather: 'rain' } }), []);
  const equipped = { ...slot, ...rows[0].patch };
  assert.deepEqual(equipped.extra, { atk: 70, spa: 0, spe: 12 });
  for (const [weather, gearPct] of [['sunny', 7], ['rain', 3]]) {
    assert.equal(run(equipped, { weather }).total, run({ ...slot, extra: equipped.extra, gearPct }, { weather }).total);
  }
  assert.equal([...O.equipment(slot, null, GM)].length, 0);
});

test('only one ticked condition of a kind counts, and the live field wins over it', () => {
  const pick = { bracelet: { name: '手繩', atk: 60, tags: ['tag'], skills: ['30011504', '30011603'] } };   // 晴天 4%、下雨 3%
  const extra = { atk: 60 }, plain = (gearPct, field) => run({ ...slot, extra, gearPct }, field).total;
  const equipped = (conds, field) => run({ ...slot, extra, gearSet: { pick, conds } }, field).total;
  assert.equal(equipped([15, 16]), plain(3));
  assert.equal(equipped([15]), plain(4));
  assert.equal(equipped([15], { weather: 'rain' }), plain(3, { weather: 'rain' }));
});

test('turns are permuted without moving opponents, losing seeds or editing source', () => {
  const actions = [{ seed: 1 }, { foe: 'center' }, { seed: 2 }, { seed: 3 }];
  const rows = [...O.orders(actions)];
  assert.equal(new Set(rows.map(r => r.label)).size, 5);
  for (const { actions: list } of rows) {
    assert.equal(list[1], actions[1]);
    assert.deepEqual(list.filter(a => !a.foe).map(a => a.seed).sort(), [1, 2, 3]);
  }
  assert.equal(actions[0].seed, 1);
  assert.equal([...O.orders(Array.from({ length: 7 }, (_, seed) => ({ seed })))].length, 21);
});

test('diagnostics flag duplicate cells, unmet levels and unused power bonuses', () => {
  const cell = pair.grid.find(c => c.kind === 'power' && c.moveLevel > 1 && c.moveId !== 223);
  const t = { ...slot, moveLevel: 1, grid: [cell.cell, cell.cell] };
  const notes = O.issues({ team: [null, t, null] }, run(t), { [pair.id]: pair }).join(' ');
  for (const part of ['重複選取', '需要招式等級', '沒有使用']) assert.ok(notes.includes(part));
});

test('paused turns stay pinned and do not count towards the permutation limit', () => {
  const actions = Array.from({ length: 8 }, (_, seed) => ({ seed, paused: seed === 1 || seed === 4 }));
  const rows = [...O.orders(actions)];
  assert.equal(rows.length, 719);
  assert.equal(new Set(rows.map(r => r.actions.filter(a => !a.paused).map(a => a.seed).join())).size, 719);
  for (const row of rows) {
    assert.equal(row.actions[1], actions[1]);
    assert.equal(row.actions[4], actions[4]);
  }
  assert.deepEqual([...O.orders([actions[0], actions[1]])], []);
});

test('paused moves neither use power tiles nor complete a charged attack', () => {
  const cell = pair.grid.find(c => c.kind === 'power');
  const t = { ...slot, grid: [cell.cell] };
  const result = run(t);
  const first = result.steps[0];
  first.charging = true;
  const release = { ...first, charging: false, action: { ...first.action, paused: true },
    opt: { ...first.opt, move: { id: cell.moveId } }, hits: {} };
  first.opt = { ...first.opt, move: { id: -1 } };
  result.steps.push(release);
  const notes = () => O.issues({ team: [null, t, null] }, result, { [pair.id]: pair }).join(' ');
  assert.match(notes(), /本次沒有使用/);
  assert.match(notes(), /第 1 筆・等待攻擊後未再次出招/);
  release.action.paused = false;
  assert.doesNotMatch(notes(), /本次沒有使用|等待攻擊後未再次出招/);
});

// ── What the searches compare ──
const plan = (actions, { hp = {}, t = slot, round = 3, foes } = {}) => options => M.run({ gym, pairs: { [pair.id]: pair }, team: [null, t, null],
  leader: 'brock', round, tickets: 3, field: {}, foes: foes || Object.fromEntries(['left', 'center', 'right'].map(p => [p, { hpPct: hp[p] ?? 100 }])),
  actions, ...options });
const punch = { slot: 1, key: 'm223', target: 'center' };
const measure = (goal, rerun, ...rest) => O.measure(goal, rerun(), rerun, ...rest);
const alone = pct => ({ left: { present: false }, right: { present: false }, center: { hpPct: pct } });

test('damage before overflow keeps counting after every foe is down', () => {
  const free = plan([punch, punch, punch], { foes: alone(100) }), all = measure('raw', free).value, hits = free().steps.map(s => s.hits.center.dealt);
  assert.equal(all, free().total);   // nobody falls: the same as the normal run
  const pct = 100 * (hits[0] + 1) / free().foes.center.maxHp;
  const short = plan([punch, punch, punch], { foes: alone(pct) }), R = short();
  assert.deepEqual(R.steps.map(s => Object.keys(s.hits).length), [1, 1, 0]);   // the third move has no target left
  assert.equal(measure('dealt', short).value, R.total);
  assert.equal(measure('raw', short).value, all);
  assert.equal(measure('move:1:m223', short).value, all);
  assert.equal(measure('move:0:m223', short).value, 0);
});

test('the count of moves until every foe is down leaves out foe moves, paused moves and fainting', () => {
  const hit = plan([punch], { foes: alone(100) })().total, max = plan([], { foes: alone(100) })().foes.center.maxHp;
  const hp = n => alone(100 * hit * n / max);
  const paused = { ...punch, paused: true }, foe = { foe: 'center', slot: 1 };
  const three = measure('fewest', plan([punch, paused, foe, punch, punch, punch], { foes: hp(1.5) }));
  assert.equal(three.value, 2);
  const one = measure('fewest', plan([punch, punch], { foes: hp(.5) })), never = measure('fewest', plan([punch, punch], { foes: hp(50) }));
  assert.equal(one.value, 1);
  assert.equal(never.value, null);
  assert.ok(one.score > three.score && three.score > never.score);
  const faint = plan([{ slot: 0, key: 'faint' }, punch], { foes: hp(.5) });
  assert.equal(measure('fewest', options => faint({ team: [slot, slot, null], ...options })).value, 1);
});

test('the knockout chance follows the rolls, the crit rate and the hit rate', () => {
  const I = require('../calc-insights');
  const max = plan([], { foes: alone(100) })().foes.center.maxHp;
  const normal = plan([punch], { foes: alone(100) })().steps[0], crit = plan([{ ...punch, crit: '1' }], { foes: alone(100) })().steps[0];
  const land = normal.acc == null ? 1 : normal.acc / 100, p = normal.hits.center.pCrit;
  const exact = hp => land * [[1 - p, normal], [p, crit]].reduce((sum, [odds, s]) => sum + odds * I.hitRangeStats({ ...s.hits.center.analysis, hp }).chance, 0);
  assert.ok(land < 1 && p > 0 && p < 1);
  const { min, max: top } = I.hitRangeStats(normal.hits.center.analysis), critTop = I.hitRangeStats(crit.hits.center.analysis).max;
  for (const hp of [1, Math.round((min + top) / 2), top + 1, critTop + 100]) {
    const foes = alone(100 * hp / max), at = plan([punch], { foes })().foes.center.startHp;
    const got = measure('chance', plan([punch], { foes }), 4000).value;
    assert.ok(Math.abs(got - exact(at)) < .03, `HP ${at}: ${got} instead of ${exact(at)}`);
    // the ticks on the page do not change it, and it is the same every time
    assert.equal(measure('chance', plan([{ ...punch, crit: '1', miss: true }], { foes }), 200).value, measure('chance', plan([punch], { foes }), 200).value);
  }
});

test('a plan whose sync move is not ready yet does not count as a knockout, unless the user accepted it', () => {
  const actions = [{ slot: 1, key: 'sync', target: 'center' }], sync = plan(actions, { foes: alone(.01) });
  assert.equal(sync().steps[0].unusable, true);
  assert.equal(measure('fewest', sync).value, 1);
  assert.equal(measure('chance', sync, 20).value, 0);
  assert.equal(measure('chance', sync, 20, new Set(actions)).value, 1);
});
