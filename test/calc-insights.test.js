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

test('a counter in a foe row counts for the pair that countered, not the pair that was hit', () => {
  const result = damageSeries([
    { action: { foe: 'left', slot: 2 }, opt: { name: '岩崩' }, hits: {}, extra: [{ name: '絕冰雪崩（反擊）', slot: 0, dealt: 40 }] },
  ]);
  assert.deepEqual([...result.pairs], [[0, 40]]);
  assert.deepEqual([...result.moves], [['絕冰雪崩（反擊）', 40]]);
  assert.equal(result.total, 40);
  assert.equal(result.points[0].name, '絕冰雪崩（反擊）');   // 圖上那一點寫反擊的招式，不是對手的岩崩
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

const { hitRangeStats, compareActions } = require('../calc-insights');
test('KO counts ties and repeated rounded rolls and excludes infinite HP', () => {
  const hit = { per: [8, 9, 9, 10], counts: [1, 1], hp: 9 };
  assert.deepEqual(hitRangeStats(hit), { min: 8, max: 10, chance: 0.75 });
  assert.equal(hitRangeStats({ ...hit, hp: 8 }).chance, 1);
  assert.equal(hitRangeStats({ ...hit, hp: 11 }).chance, 0);
  assert.equal(hitRangeStats({ ...hit, hp: Infinity }).chance, null);
});

test('variable hit counts include both endpoints', () => {
  assert.deepEqual(hitRangeStats({ per: [9, 10], counts: [2, 3], hp: 20 }),
    { min: 18, max: 30, chance: 0.75 });
});

test('comparison keeps running totals for shorter and empty plans', () => {
  const step = dealt => ({ action: { slot: 1 }, hits: { center: { dealt } } });
  const a = [step(5), step(6)], b = [step(8)];
  assert.deepEqual(compareActions(a, b).map(r => [r.delta, r.cumulative]), [[3, 3], [-6, -3]]);
  assert.equal(compareActions(b, a)[1].cumulative, 3);
  assert.equal(compareActions([], a)[1].cumulative, 11);
});
