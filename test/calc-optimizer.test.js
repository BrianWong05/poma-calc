const test = require('node:test');
const assert = require('node:assert/strict');
const O = require('../calc-optimizer');
const E = require('../engine');
const M = require('../calc-model')(E);
const GM = require('../gear-model')(E, M);
const gym = require('../data/gym5');
const pair = require('../data/pairs/10250800000');
const slot = { pairId: pair.id, level: 200, moveLevel: 5, grid: [], extra: { spe: 12 } };
const run = (t, field = {}, key = 'm223') => M.run({ gym, pairs: { [pair.id]: pair }, team: [null, t, null],
  leader: 'brock', round: 7, tickets: 3, field,
  config: { gearBonus: (...args) => O.gearBonus(GM, { tag: '格鬥' }, ...args) },
  actions: [{ slot: 1, key, target: 'center' }] });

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
  while (!step.done) step = search.next([score({ ...t, ...step.value })].flat());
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

test('taking a cell out also takes out the cells that lose their link to the centre', () => {
  // 0 – 1 – 2 is a line from the centre, 3 links 4, 5 is loose from the start
  const at = [[1, 0, 0], [2, 0, 5], [3, 0, 7], [0, 1, 0], [0, 2, 3], [-3, 0, 4]];
  const board = { grid: at.map(([x, z, energy], cell) => ({ x, z, energy, cell, name: 'c' + cell })) };
  const rows = grid => [...O.grid({ grid, moveLevel: 5 }, board, 60)].filter(r => r.selected).map(r => [r.label, r.cells, r.energy, r.patch.grid]);
  assert.deepEqual(rows([0, 1, 2, 3, 4, 5]), [
    ['移除第 1 格・c0（連同第 2、3 格）', 3, 12, [3, 4, 5]],
    ['移除第 2 格・c1（連同第 3 格）', 2, 12, [0, 3, 4, 5]],
    ['移除第 3 格・c2', 1, 7, [0, 1, 3, 4, 5]],
    ['移除第 4 格・c3（連同第 5 格）', 2, 3, [0, 1, 2, 5]],
    ['移除第 5 格・c4', 1, 3, [0, 1, 2, 3, 5]],
    ['移除第 6 格・c5', 1, 4, [0, 1, 2, 3, 4]],
  ]);
  // the board of 彩豆（制服）: cell 7 hangs on cell 6
  const route = [...O.grid({ ...slot, grid: [] }, pair, 60)].find(r => r.cells > 1), t = { ...slot, ...route.patch };
  for (const r of O.grid(t, pair, 60)) if (r.selected) assert.ok(legal(pair, t, r.patch.grid, 60), r.label);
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
    const found = O.heaviest(cells, budget, c => [c.worth], c => c.must);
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

test('the best grid mixes attack and move power when their product beats stacking either', () => {
  const spots = [[1, 0], [0, 1], [-1, 0], [0, -1], [1, -1], [-1, 1], [1, 1], [2, 0], [0, 2], [-1, -1]];
  const score = ({ grid }) => (100 + 20 * grid.filter(id => id < 2).length) * (100 + 18 * grid.filter(id => id === 2 || id === 3).length);
  // Both attack tiles give 140 × 100, both power tiles give 100 × 136. One of each gives 120 × 118.
  // Enough unrelated tiles to exercise the larger-board search too.
  for (let x = -2; x <= 2; x++) for (let z = -2; z <= 2; z++) {
    if ((x || z) && !spots.some(([a, b]) => x === a && z === b)) spots.push([x, z]);
  }
  for (const size of [4, spots.length]) for (const grid of [[], [0, 1]]) {
    const board = { grid: spots.slice(0, size).map(([x, z], cell) => ({ x, z, cell, energy: 1 })) };
    const t = { grid, moveLevel: 5 }, best = solve(t, board, 2, false, score);
    assert.ok(legal(board, t, best, 2));
    assert.equal(score({ grid: best }), 14160);
    assert.deepEqual(solve({ ...t, grid: [1, 3] }, board, 2, false, score), [1, 3]);
  }
});

test('a pair of tiles can beat the current pair even when neither single swap helps', () => {
  const board = { grid: [[1, 0], [0, 1], [-1, 0], [0, -1], [1, -1], [-1, 1]].map(([x, z], cell) => ({ x, z, cell, energy: 1 })) };
  const t = { grid: [0, 1], moveLevel: 5 };
  // Tiles 2 and 3 only work together. The same effect also comes from 4 and 5.
  const score = ({ grid }) => grid.length + grid.filter(id => id < 2).length * 30 +
    (grid.includes(2) && grid.includes(3) || grid.includes(4) && grid.includes(5) ? 100 : 0);
  const best = solve(t, board, 2, false, score);
  assert.ok(legal(board, t, best, 2));
  assert.equal(score({ grid: best }), 102);
  assert.deepEqual(solve(t, board, 2, true, score), t.grid);
  // Nine choices but only 28 legal boards at this budget. Still search both pairs.
  const larger = { grid: board.grid.concat([[1, 1], [-1, 2], [-2, 1]].map(([x, z], i) => ({ x, z, cell: i + 6, energy: 1 }))) };
  const mixed = solve(t, larger, 2, false, score);
  assert.ok(legal(larger, t, mixed, 2));
  assert.equal(score({ grid: mixed }), 102);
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

test('equipment tries every useful choice and checks tag, move class and weather on hit', () => {
  const scanned = { name: '手繩', atk: 60, tags: ['tag'], skills: ['30010103', '30011504', '30020103'] };
  const inventory = { gear: { bracelet: [scanned, { name: 'B', atk: 70 }], pin: [{ atk: 10, spa: 20 }, { atk: 20 }, { atk: 5 }] } };
  const equipment = inventory => [...O.equipment(slot, pair, inventory, GM, { tag: '格鬥' })];
  const rows = equipment(inventory);
  assert.equal(rows.length, 4);   // the last pin is no better than the others in anything
  // ticks the gear page does not show as on: no gear left with 下雨 (16), or its own field has other weather
  const kept = (more) => equipment({ ...inventory, ...more })[0].patch.gearSet.conds;
  assert.deepEqual(kept({ conds: [15, 16] }), [15]);
  assert.deepEqual(kept({ conds: [15], field: { weather: 'rain' } }), []);
  const equipped = { ...slot, ...rows[0].patch };
  assert.deepEqual(equipped.extra, { atk: 70, spa: 20, spe: 12 });
  for (const [weather, gearPct] of [['sunny', 7], ['rain', 3]]) {
    assert.equal(run(equipped, { weather }).total, run({ ...slot, extra: equipped.extra, gearPct }, { weather }).total);
  }
  assert.equal(equipment(null).length, 0);
});

test('leaving out beaten gear finds the same best set as trying every set', () => {
  // Fixed pseudo-random gear: typed and scanned, with and without the pair's tag, all kinds of conditions
  let seed = 7;
  const roll = n => (seed = seed * 48271 % 2147483647) % n;
  const conds = ['01', '02', '03', '04', '09', '15', '16', '35', '42', '43', '55'];
  const skill = () => (roll(3) ? '3001' : roll(2) ? '3002' : '3003') + conds[roll(conds.length)] + '0' + (1 + roll(3));
  const piece = stats => ({ ...Object.fromEntries(stats.map(k => [k, 40 + 5 * roll(9)])),
    ...(roll(3) ? { tags: [roll(4) ? 'tag' : 'other'], skills: [skill(), skill(), skill()] } : { move: roll(6), sync: roll(6) }) });
  const every = { ...GM, unbeaten: (s, list) => list }, labels = { tag: '格鬥', other: '水' };
  let tried = 0, all = 0;
  for (let round = 0; round < 12; round++) {
    const gear = Object.fromEntries(GM.SLOTS.map(s => [s.key, Array.from({ length: 5 }, () => piece(s.stats))]));
    const inventory = { gear, conds: [3, 4, 55].filter(() => roll(2)) };
    for (const weather of [null, 'sunny', 'rain']) for (const key of ['m223', 'sync']) {
      const best = model => {
        const rows = [...O.equipment(slot, pair, inventory, model, labels)];
        return [rows.length, Math.max(...rows.map(r => run({ ...slot, ...r.patch }, { weather }, key).total))];
      };
      const [few, top] = best(GM), [many, full] = best(every);
      assert.equal(top, full);
      tried += few;
      all += many;
    }
  }
  assert.equal(all, 12 * 6 * 125);
  assert.ok(tried < all / 3);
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

test('a guard move that neither attacks again nor counters is pointed out', () => {
  const grusha = require('../data/pairs/10294000000'), t = { pairId: grusha.id, level: 200, moveLevel: 5, grid: [], extra: {} }, pairs = { [grusha.id]: grusha };
  const guard = { slot: 0, key: 'm6043', target: 'center', actor: { def: 1 } }, foe = { slot: 0, foe: 'center', foeMovePhys: true };
  const notes = actions => {
    const result = M.run({ gym, pairs, team: [t, null, null], leader: 'brock', round: 7, tickets: 3, rules: [], actions });
    return O.issues({ team: [t, null, null] }, result, pairs).filter(x => x.includes('未再次出招'));
  };
  const hint = n => [`第 ${n} 筆・進入防禦狀態後未再次出招`];
  assert.deepEqual([notes([guard]), notes([guard, guard]), notes([guard, foe]), notes([guard, { ...guard, paused: true }]), notes([guard, foe, guard])],
    [hint(1), [], [], hint(1), hint(3)]);
});

// ── What the searches compare ──
const plan = (actions, { hp = {}, t = slot, round = 3, foes } = {}) => options => M.run({ gym, pairs: { [pair.id]: pair }, team: [null, t, null],
  leader: 'brock', round, tickets: 3, field: {}, foes: foes || Object.fromEntries(['left', 'center', 'right'].map(p => [p, { hpPct: hp[p] ?? 100 }])),
  actions, ...options });
const punch = { slot: 1, key: 'm223', target: 'center' };
const measure = (goal, rerun, ...rest) => O.measure(goal, rerun(), rerun, ...rest);
const beats = (a, b) => O.compare(a.rank, b.rank) > 0;
const alone = pct => ({ left: { present: false }, right: { present: false }, center: { hpPct: pct } });

test('a later number only breaks ties: one HP of damage beats any overflow', () => {
  const ranks = (goal, dealt, overkill) => O.measure(goal, made(step(50, [hit(dealt, overkill)])), assert.fail).rank;
  for (const more of [1, 2e6, 1e9]) {
    assert.ok(O.compare(ranks('dealt', 11088000, 0), ranks('dealt', 11087999, more)) > 0);
    assert.ok(O.compare(ranks('dealt', 11088000, more), ranks('dealt', 11088000, 0)) > 0);
  }
  assert.equal(O.compare(ranks('dealt', 5, 5), ranks('dealt', 5, 5)), 0);
  // the damage of one move is compared first too, then that of the whole plan
  const move = (own, other) => O.measure('move:1:m1', made(step(50, [hit(own)]), step(50, [hit(other)], { opt: { key: 'm2' } })), assert.fail).rank;
  assert.ok(O.compare(move(100, 0), move(99, 5e6)) > 0 && O.compare(move(100, 1), move(100, 0)) > 0);
});

test('the best grid gives up any overflow for one more HP', () => {
  // 0 deals 1 HP, 1 overflows by 5 million; there is energy for one of them
  const board = { grid: [[1, 0], [0, 1]].map(([x, z], cell) => ({ x, z, cell, energy: 5, name: '' })) };
  const score = t => t.grid.includes(0) ? [1001, 1001] : t.grid.includes(1) ? [1000, 5001000] : [1000, 1000];
  for (const grid of [[], [0], [1]]) assert.deepEqual(solve({ grid, moveLevel: 5 }, board, 5, false, score), [0]);
});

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
  assert.ok(beats(one, three) && beats(three, never));
  const faint = plan([{ slot: 0, key: 'faint' }, punch], { foes: hp(.5) });
  assert.equal(measure('fewest', options => faint({ team: [slot, slot, null], ...options })).value, 1);
});

test('recheck the first five grids and distinct battle ranks without repeating a grid', () => {
  const board = { grid: [[1, 0], [0, 1], [-1, 1], [-1, 0], [0, -1], [1, -1]]
    .map(([x, z], cell) => ({ x, z, cell, energy: cell === 1 ? 2 : 3 })) };
  const search = O.bestGrid({ grid: [0], moveLevel: 5 }, board, 3, false, 'chance');
  const finalists = [];
  let step = search.next();
  while (!step.done) {
    const { grid, final } = step.value;
    if (final) finalists.push(grid);
    // Every single tile ties in the screen. The cheaper tile wins only in the full run.
    const wins = final ? (grid.includes(1) ? 60 : 50) : (grid.length ? 10 : 8);
    step = search.next([0, wins, 100, 100]);
  }
  assert.equal(finalists.length, 6);
  assert.equal(new Set(finalists.map(g => g.join())).size, 6);
  assert.deepEqual(finalists.slice(0, 2), [[0], [1]]);
  assert.ok(finalists.some(g => !g.length));
  assert.deepEqual(step.value, [1]);
});

const rainGrid = [0, 2, 3, 5, 6, 7, 8, 9, 10, 11, 13, 16, 17, 18, 35, 41, 42, 45, 47, 48, 52];
function checkMuddyWater({ fixed, budget, spa, seed, hp = 1, powerTiles, accuracyTiles, expected, tied = false }) {
  const p = require('../data/pairs/10002000001'), ids = indices => indices.map(i => p.grid[i].cell);
  const grid = ids(fixed), t = { ...slot, pairId: p.id, extra: { spa }, grid };
  const chance = (grid, trials) => measure('chance', options => M.run({
    gym, pairs: { [p.id]: p }, team: [null, { ...t, grid }, null], leader: 'brock', round: 1, tickets: 3,
    rules: [], field: {}, foes: alone(hp), actions: [{ slot: 1, key: 'm330', seed, target: 'center' }], ...options,
  }), trials);
  const power = grid.concat(ids(powerTiles)), accuracy = grid.concat(ids(accuracyTiles));
  // The short run either ties or ranks these two boards in the opposite order.
  const screen = O.compare(chance(power, 20).rank, chance(accuracy, 20).rank);
  if (tied) assert.equal(screen, 0);
  else assert.ok(screen * (expected[0] - expected[1]) < 0);
  assert.deepEqual([chance(power).value, chance(accuracy).value], expected);
  const search = O.bestGrid(t, p, budget, true, 'chance');
  let step = search.next();
  while (!step.done) step = search.next([0, ...chance(step.value.grid, step.value.trials).rank]);
  assert.ok(legal(p, t, step.value, budget) && grid.every(id => step.value.includes(id)));
  const actual = chance(step.value).value;
  assert.ok(actual >= Math.max(...expected), actual);
}

test('a swap that wins the short screen for 濁流 must still beat the previous grid over 100 trials', () => {
  checkMuddyWater({ fixed: rainGrid, budget: 70, spa: 210, seed: 0,
    powerTiles: [19, 21, 46], accuracyTiles: [21, 44, 46], expected: [.31, .22] });
});

test('tied 濁流 accuracy grids do not crowd out the power tile when two more tiles are pinned', () => {
  checkMuddyWater({ fixed: [...rainGrid, 21, 46], budget: 70, spa: 210, seed: 0,
    powerTiles: [19], accuracyTiles: [44], expected: [.31, .22] });
});

test('the ninth 濁流 grid gets a full comparison when the first eight have the same battle rank', () => {
  checkMuddyWater({ fixed: [0, 3, 5, 6, 7, 9, 11, 12, 13, 14, 15, 16, 18, 21, 23, 32, 35, 41, 42, 43, 45, 47, 48, 52],
    budget: 68, spa: 226, seed: 12, powerTiles: [8, 10, 19, 46], accuracyTiles: [8, 10, 44, 46], expected: [.29, .18] });
});

test('a tied 濁流 accuracy tile still reaches the full run when it costs more energy', () => {
  checkMuddyWater({ fixed: [0, 1, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 18, 21, 23, 24, 27, 32, 41, 43, 45, 48],
    budget: 66, spa: 310, seed: 109, powerTiles: [19, 42, 46], accuracyTiles: [19, 42, 44, 46], expected: [.93, 1], tied: true });
});

test('the fifth 濁流 grid survives even when lower-ranked grids have distinct scores', () => {
  checkMuddyWater({ fixed: [0, 2, 3, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 32, 35, 41, 42, 43, 45, 47, 52],
    budget: 70, spa: 210, seed: 0, hp: .7, powerTiles: [46, 48], accuracyTiles: [44, 48], expected: [.83, .90] });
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

test('measuring the chance can stop between trials and ends on the same result', () => {
  const rerun = plan([punch, punch], { foes: alone(2) }), work = () => O.measuring('chance', rerun(), rerun, 30);
  let trials = 0;
  const steps = work();
  let step = steps.next();
  for (; !step.done; step = steps.next()) trials++;
  assert.equal(trials, 30);
  assert.deepEqual(step.value, measure('chance', rerun, 30));
  // Two searches taking turns do not disturb each other
  const a = work(), b = work();
  let left, right;
  do { left = a.next(); right = b.next(); } while (!left.done);
  assert.deepEqual([left.value, right.value], [step.value, step.value]);
  // The other goals take one run: nothing to interrupt
  for (const goal of ['dealt', 'raw', 'fewest', 'move:1:m223']) assert.equal(O.measuring(goal, rerun(), rerun).next().done, true);
});

test('a search pauses after 16 ms of work and stops when told to', async t => {
  let clock = 0;
  t.mock.method(performance, 'now', () => clock);
  const done = [];
  function* work() { for (let i = 1; i <= 10; i++) { clock += 5; done.push(i); yield; } return 'found'; }
  const pauses = [];
  assert.deepEqual(await O.inSlices(work(), async () => { pauses.push(done.length); clock += 100; return true; }), { done: true, value: 'found' });
  assert.deepEqual(pauses, [4, 8]);   // the time spent waiting is not work
  done.length = 0;
  assert.deepEqual(await O.inSlices(work(), async () => done.length < 8), { done: false });
  assert.equal(done.length, 8);
});

test('a plan whose sync move is not ready yet does not count as a knockout', () => {
  const sync = plan([{ slot: 1, key: 'sync', target: 'center' }], { foes: alone(.01) });
  assert.equal(sync().steps[0].unusable, true);
  const { value, stuck } = measure('fewest', sync);
  assert.deepEqual([value, stuck], [null, 1]);
  assert.equal(measure('chance', sync, 20).value, 0);
});

// Made-up results: one foe with 100 HP
const hit = (dealt, overkill = 0, more = {}) => ({ dealt, overkill, ...more });
const step = (left, hits = [], more = {}) => ({ foe: null, unusable: false, action: { slot: 1 }, opt: { key: 'm1' }, extra: [],
  hits: Object.fromEntries(hits.map((x, i) => [i, x])), after: { enemies: { center: { hp: left } } }, ...more });
const made = (...steps) => ({ steps, total: steps.reduce((n, s) => n + [...Object.values(s.hits), ...s.extra].reduce((m, x) => m + x.dealt, 0), 0),
  foes: { center: { present: true, hp: steps.at(-1).after.enemies.center.hp } } });

test('follow-up damage and counters count for the move that dealt them', () => {
  const R = made(step(60, [hit(30)], { extra: [hit(10, 5, { name: '追加' })] }), step(60, [], { opt: { key: 'm2' } }),
    step(50, [], { foe: 'center', opt: { key: 'm1' }, extra: [hit(10, 0, { slot: 1, moveId: 2 })] }), step(50, [hit(7)], { action: { slot: 0 } }));
  const value = goal => O.measure(goal, R, () => assert.fail('nobody fell')).value;
  assert.deepEqual(['dealt', 'raw', 'move:1:m1', 'move:1:m2', 'move:0:m1', 'move:0:m2'].map(value), [57, 62, 45, 10, 7, 0]);
});

test('the damage of 絕冰雪崩 is its counter in the foe move', () => {
  const p = require('../data/pairs/10294000000'), t = { pairId: p.id, level: 200, moveLevel: 5, grid: [], extra: {} };
  const rerun = options => M.run({ gym, pairs: { [p.id]: p }, team: [null, t, null], leader: 'brock', round: 7, tickets: 3, field: {}, rules: [],
    actions: [{ slot: 1, key: 'm6043' }, { foe: 'center', slot: 1 }], ...options });
  assert.ok(rerun().total > 0);
  assert.equal(measure('move:1:m6043', rerun).value, rerun().total);
});

test('equal move counts are ranked by the damage with every foe standing, unfinished plans by the damage dealt', () => {
  const won = (raw, ...idle) => O.measure('fewest', made(...idle, step(0, [hit(100, 900 - raw)])), o => (assert.deepEqual(o, { standing: true }), made(step(1, [hit(raw)]))));
  assert.equal(won(200, step(100, [], { opt: null })).value, 1);   // a fainted pair has no move to make
  assert.equal(won(200, step(100)).value, 2);
  assert.ok(beats(won(300), won(200)));
  const [less, more] = [40, 41].map(n => O.measure('fewest', made(step(100 - n, [hit(n)])), assert.fail));
  assert.deepEqual([less.value, more.value], [null, null]);
  assert.ok(beats(more, less) && beats(won(200), more));
});

test('moves that are not ready rule out a count of moves, and fewer of them are better', () => {
  const late = { unusable: true }, fewest = (...steps) => O.measure('fewest', made(...steps), () => made(...steps));
  const one = fewest(step(60, [hit(40)], late), step(0, [hit(60)])), two = fewest(step(60, [hit(40)], late), step(0, [hit(60)], late));
  assert.deepEqual([one.value, one.stuck, two.value, two.stuck], [null, 1, null, 2]);
  // after the last foe fell it does not matter
  const after = fewest(step(0, [hit(100)]), step(0, [], late)), open = fewest(step(99, [hit(1)]));
  assert.deepEqual([after.value, after.stuck, open.value, open.stuck], [1, 0, null, 0]);
  assert.ok(beats(after, open) && beats(open, one) && beats(one, two));
  // the foes' HP is all the damage there is to deal: the overflow tells which plan is closer to doing without that move
  const over = more => fewest(step(60, [hit(40)]), step(0, [hit(60, more)], late));
  assert.ok(beats(over(1), over(0)));
});

test('the best grid looks for a knockout before the move that is not ready', () => {
  const p = require('../data/pairs/10257000000'), t = { pairId: p.id, level: 200, moveLevel: 5, sa: p.saPassive ? 5 : 0, ex6: true, grid: [], extra: {} };
  const run = (grid, pct, n = 3) => options => M.run({ gym, pairs: { [p.id]: p }, team: [null, { ...t, grid }, null], leader: 'brock', round: 7, rules: [], tickets: 3, field: {},
    foes: alone(pct), actions: ['m796', 'm796', 'sync'].slice(0, n).map(key => ({ slot: 1, key, target: 'center' })), ...options });
  const best = (goal, pct, n) => solve(t, p, 60, false, x => measure(goal, run(x.grid, pct, n)).rank);
  // two attacks bring the foe down only with a good board
  const top = run(best('dealt', 100, 2), 100, 2)().total, pct = 90 * top / run([], 100)().foes.center.maxHp;
  const before = measure('fewest', run([], pct));
  assert.deepEqual([before.value, before.stuck], [null, 1]);
  assert.equal(measure('fewest', run(best('fewest', pct), pct)).value, 2);
});

test('a move the battle refuses is not ready either', () => {
  // 小光（冠軍）: 亞空裂斬・珍界 (6222) opens with the own sync move
  const p = require('../data/pairs/10116900000'), t = { pairId: p.id, level: 200, moveLevel: 5, grid: [], extra: {} };
  const rerun = keys => options => M.run({ gym, pairs: { [p.id]: p }, team: [null, t, null], leader: 'brock', round: 7, rules: [], tickets: 3, field: {},
    foes: alone(.0001), actions: keys.map(key => ({ slot: 1, key, target: 'center' })), ...options });
  const plan = rerun(['m6222', 'm6221']), R = plan();
  assert.ok(R.steps[0].warn[0].includes('尚未開放') && R.steps[0].unusable && O.clearedAt(R) === 1);
  assert.deepEqual([measure('fewest', plan).value, measure('fewest', plan).stuck, measure('chance', plan, 20).value], [null, 1, 0]);
  assert.equal(measure('fewest', rerun(['m6221'])).value, 1);
});

test('a plan that needs another move in place of a picked one is no knockout', () => {
  // 大吾（美極套裝）: 精神突進 (354) exists only after 試試看吧！ (10901) has changed the form
  const p = require('../data/pairs/10090100000'), t = { pairId: p.id, level: 200, moveLevel: 5, grid: [], extra: {} };
  const rerun = (...keys) => options => M.run({ gym, pairs: { [p.id]: p, [pair.id]: pair }, team: [null, t, null], leader: 'brock', round: 7, rules: [], tickets: 3, field: {},
    foes: alone(.0001), actions: keys.map(key => ({ slot: 1, key, target: 'center' })), ...options });
  const worth = plan => [measure('fewest', plan).value, measure('fewest', plan).stuck, measure('chance', plan, 20).value];
  // m223 is a move of another pair, which has to be picked again
  for (const [key, repick] of [['m354', false], ['m223', true]]) {
    const plan = rerun(key, 'm354'), R = plan();
    assert.deepEqual([R.steps[0].opt.key, R.steps[0].repick, O.clearedAt(R)], ['m10901', repick, 1]);
    assert.deepEqual(worth(plan), [null, 1, 0]);
  }
  assert.deepEqual(worth(rerun('m10901', 'm354')), [2, 0, 1]);
  // no move picked yet: the first one is the plan, and a replaced move after the knockout changes nothing
  assert.deepEqual(worth(rerun('', 'm354')), [2, 0, 1]);
  assert.deepEqual(worth(rerun('m10901', 'm354', 'm223')), [2, 0, 1]);
  // 精神突進 brings this foe down only with a good roll: the replaced move wins no further trial and loses none, a real one does win
  const pct = 100 * 2969 / rerun('m10901')().foes.center.maxHp;
  const chance = (...keys) => measure('chance', options => rerun(...keys)({ foes: alone(pct), ...options })).value;
  const some = chance('m10901', 'm354');
  assert.ok(some > .3 && some < .9, some);
  assert.deepEqual([chance('m10901', 'm354', 'm223'), chance('m10901', 'm354', 'm354')], [some, 1]);
});

test('the knockout chance fails on a move that was not ready, and equal chances fall back to damage', () => {
  const win = step(0, [hit(100)]), lose = step(40, [hit(60)]), late = step(0, [], { unusable: true }), early = step(100, [], { unusable: true });
  const chance = (runs, raw = 500) => O.measure('chance', made(win), o => o.standing ? made(step(1, [hit(raw)])) : made(...runs[o.trial - 1]), runs.length);
  assert.deepEqual([[[win]], [[win, late]], [[early, win]], [[lose]], [[win], [lose], [lose], [win]]].map(runs => chance(runs).value), [1, 1, 0, 0, .5]);
  assert.ok(beats(chance([[win]], 501), chance([[win]], 500)));
  assert.ok(beats(chance([[step(30, [hit(70)])]], 1), chance([[lose]], 900)) && beats(chance([[step(39, [hit(61)])]], 1), chance([[lose]], 5e6)));
  assert.ok(beats(chance([[win], [lose]], 1), chance([[step(1, [hit(99)])], [step(1, [hit(99)])]], 900)));
});

test('a rolled run draws every strike, target and effect on its own, at the shown odds', () => {
  const N = 1500, near = (got, odds, what) => assert.ok(Math.abs(got / N - odds) < .05, `${what}: ${got / N} instead of ${odds}`);
  const solo = (id, move, o = {}) => {
    const p = require('../data/pairs/' + id), t = { pairId: p.id, level: 200, moveLevel: 5, grid: [], extra: {} };
    const go = trial => M.run({ gym, pairs: { [p.id]: p }, team: [null, t, null], leader: 'brock', round: 7, tickets: 3, field: {}, rules: [],
      actions: [{ slot: 1, key: 'm' + move, target: 'center' }], ...o, trial }).steps[0];
    return { shown: go(), runs: Array.from({ length: N }, (_, i) => go(i + 1)) };
  };
  // each landed strike raises the crit rate of the next
  const triple = solo('10133100000', 6022), odds = triple.shown.hits.center.strikeCrit;
  assert.ok(odds.length === 3 && odds[2] > odds[0]);
  const landed = triple.runs.map(s => s.hits.center).filter(x => !x.zero);
  odds.forEach((p, i) => near(landed.filter(x => x.strikeCrit[i]).length * N / landed.length, p, 'strike ' + (i + 1)));
  // a random number of strikes: one draw for each
  const counts = solo('10003900000', 594).runs.map(s => s.hits.center).filter(x => !x.zero).map(x => [x.strikeCrit.length, Number(x.lines.find(([k]) => k === '連續攻擊')[1].match(/本次 (\d)/)[1])]);
  assert.ok(counts.every(([a, b]) => a === b));
  assert.deepEqual([...new Set(counts.map(([a]) => a))].sort(), [2, 3, 4, 5]);
  // an area move misses each target on its own; evasion counts, and a foe that cannot evade is always hit
  const wave = solo('10002000001', 330, { foes: { left: { eva: 6 }, center: { eva: 6, noEvade: true }, right: {} } });
  const missed = p => wave.runs.filter(s => s.hits[p].zero === '沒命中').length;
  assert.ok(wave.shown.acc > 0 && wave.shown.acc < 60 && wave.shown.accMax < 100);
  near(missed('left'), 1 - wave.shown.acc / 100, 'evading target');
  near(missed('right'), 1 - wave.shown.accMax / 100, 'normal target');
  assert.equal(missed('center'), 0);
  assert.ok(wave.runs.some(s => !s.hits.left.zero && s.hits.right.zero));
  // a move that cannot miss in this weather
  const missing = field => solo('10004000001', 846, { field }).runs.filter(s => s.missed).length;
  assert.ok(missing({}) > 0);
  assert.equal(missing({ weather: 'rain' }), 0);
  // a 30% effect
  near(solo('10000800000', 34).runs.filter(s => s.after.enemies.center.status.includes('paralysis')).length, .3, 'paralysis');
});

test('grid scores distinguish new bonuses, passive cells and different trial counts', () => {
  const scores = O.gridScores(pair);
  const find = (kind, fields = {}) => pair.grid.find(c => c.kind === kind && Object.keys(fields).every(k => c[k] === fields[k])).cell;
  const attack = find('stat', { stat: 'atk' }), hp = find('stat', { stat: 'hp' });
  const power = pair.grid.find(c => c.kind === 'power'), passive = pair.grid.find(c => c.effect);
  const score = scores([], 20);
  score.reads.add('atk');
  score.reads.add(power.moveId);
  const first = score.save({ rank: [42] }, 1);
  assert.deepEqual(first.rank, [-1, 42]);
  assert.equal(scores([hp], 20).found, first);
  for (const cell of [power.cell, attack, passive.cell]) assert.equal(scores([cell], 20).found, undefined);
  assert.equal(scores([], 100).found, undefined);
});

test('batched trials match every full replay across misses, MP refreshes and knockouts', () => {
  const p = require('../data/pairs/10330000000');
  const trainer = { slot: 0, key: 'm13300' };
  const opts = { team: [{ ...slot, pairId: p.id, grid: [1033000029] }, slot, null], pairs: { [p.id]: p, [pair.id]: pair }, rules: [] };
  const gone = { foes: { center: { fallen: true } } };   // the centre foe falls before the last move, to poison
  for (const [hp, last] of [[1], [100], [1, gone]]) {
    const replay = plan([trainer, punch, { ...punch, paused: true }, trainer, punch, { ...punch, key: 'sync', ...last }], { foes: alone(hp) });
    const todo = new Set(Array.from({ length: 40 }, (_, i) => i + 1));
    let batches = 0;
    for (const trial of todo) {
      const batch = replay({ ...opts, trial, trialOnly: true, peers: [...todo].slice(1) });
      batches++;
      for (const { seed, won, total } of [{ seed: trial, ...batch }, ...batch.peers || []]) {
        const full = replay({ ...opts, trial: seed }), at = O.clearedAt(full);
        assert.equal(won, at >= 0 && !full.steps.slice(0, at + 1).some(s => s.unusable));
        assert.equal(total, full.total);
        assert.ok(todo.delete(seed));
      }
    }
    assert.ok(batches > 1 && batches < 40);
  }
});
