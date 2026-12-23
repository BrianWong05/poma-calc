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

test('grid candidates toggle one cell, respect locks and leave the original intact', () => {
  const t = { ...slot, moveLevel: 1, grid: [pair.grid[0].cell] };
  const rows = [...O.grid(t, pair)];
  assert.deepEqual(rows[0].patch.grid, []);
  assert.ok(rows.length < pair.grid.length);
  assert.deepEqual(t.grid, [pair.grid[0].cell]);
  assert.ok(rows.some(r => run({ ...t, ...r.patch }).total > run(t).total));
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
