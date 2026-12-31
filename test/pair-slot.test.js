// node test/pair-slot.test.js — 拍組培養的預設值和舊存檔的補法（pair-slot.js）
const assert = require('node:assert/strict');
const test = require('node:test');
const { blankSlot, readSlot } = require('../src/team/pair-slot')({ a: { exRole: 'tech' }, b: {} });

test('a new pair starts at full level, with the EX role only when it has one', () => {
  assert.deepEqual(blankSlot('a'), { pairId: 'a', level: 200, moveLevel: 5, sa: 0, ex6: true, exRole: true, potential: 0, lucky: '', gearPct: 0, gearSyncPct: 0, grid: [], extra: {}, moves: [] });
  assert.equal(blankSlot('b').exRole, false);
});

test('a saved slot keeps its values and gets the missing ones', () => {
  assert.deepEqual(readSlot({ pairId: 'a' }), blankSlot('a'));
  const old = { pairId: 'a', level: 140, ex6: false, exRole: false, grid: [3, 1], extra: { atk: 60 }, gearSet: { pick: { pin: null }, conds: [15] }, gridBudget: 62 };
  assert.deepEqual(readSlot(old), { ...blankSlot('a'), ...old });
});

test('empty slots, unknown pairs and damaged fields', () => {
  for (const t of [null, undefined, false, {}, { pairId: 'gone' }]) assert.equal(readSlot(t), null);
  for (const [grid, extra] of [[null, null], [{ 0: 1 }, [1]], ['12', 'x'], [undefined, undefined]]) assert.deepEqual(readSlot({ pairId: 'b', grid, extra }), blankSlot('b'));
});

test('changing what was read leaves the saved slot alone', () => {
  const saved = { pairId: 'a', grid: [1], extra: { atk: 1 }, moves: [5], gearSet: { pick: {}, conds: [] } }, before = structuredClone(saved);
  const t = readSlot(saved);
  t.grid.push(2); t.extra.atk = 9; t.moves.push(6); t.gearSet.conds.push(15);
  assert.deepEqual(saved, before);
});
