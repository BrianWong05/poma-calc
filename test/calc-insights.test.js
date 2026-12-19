const test = require('node:test');
const assert = require('node:assert/strict');
const { damageSeries, settingChanges } = require('../calc-insights');

test('damage breakdown includes all targets, follow-ups and zero-damage turns', () => {
  const result = damageSeries([
    { action: { slot: 1 }, opt: { name: '攻擊' }, hits: { left: { dealt: 8 }, center: { dealt: 12 } },
      extra: [{ name: '追加', dealt: 5 }, { name: '追加', dealt: 0 }] },
    { action: { foe: 'center' }, hits: {} },
    { action: { slot: 2 }, opt: { name: '攻擊' }, hits: { center: { dealt: 3 } } },
  ]);
  assert.deepEqual(result.points.map(p => p.total), [25, 25, 28]);
  assert.deepEqual([...result.moves], [['攻擊', 23], ['追加', 5]]);
  assert.deepEqual([...result.pairs], [[1, 25], [2, 3]]);
  assert.equal(result.total, 28);
});

test('grid order is irrelevant and added cells show which plan selected them', () => {
  assert.deepEqual(settingChanges({ grid: [1, 2] }, { grid: [2, 1, 3] }), [[['grid', 3], false, true]]);
});

test('action differences keep A and B order and distinguish zero from missing', () => {
  const a = { actions: [{ slot: 1 }] }, b = { actions: [{ slot: 0 }, { slot: 1 }] };
  assert.deepEqual(settingChanges(a, b), [
    [ ['actions', '0', 'slot'], 1, 0 ],
    [ ['actions', '1', 'slot'], undefined, 1 ],
  ]);
});
