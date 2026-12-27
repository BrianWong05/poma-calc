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

test('a list emptied on purpose differs from a list that was never set', () => {
  assert.deepEqual(settingChanges({ circles: [] }, {}), [[['circles'], [], undefined]]);
  assert.deepEqual(settingChanges({}, { circles: [] }), [[['circles'], undefined, []]]);
  assert.deepEqual(settingChanges({ circles: [], rebuff: {} }, { circles: [] }), []);
  for (const a of [{ circles: [] }, {}]) assert.deepEqual(settingChanges(a, { circles: [{ level: 2 }] }), [[['circles', '0', 'level'], undefined, 2]]);
});

test('action differences keep A and B order and distinguish zero from missing', () => {
  const a = { actions: [{ slot: 1 }] }, b = { actions: [{ slot: 0 }, { slot: 1 }] };
  assert.deepEqual(settingChanges(a, b), [
    [ ['actions', '0', 'slot'], 1, 0 ],
    [ ['actions', '1', 'slot'], undefined, 1 ],
  ]);
});

const { hitRangeStats, hitComparison, allKoChance, compareActions } = require('../calc-insights');
test('shared formulas keep HP, actual rolls and KO chances on each target', () => {
  const hit = (hp, damage) => ({
    avg: 10, analysis: { hp, per: [9, 10, 11], counts: [1, 1] },
    lines: [['防禦方', '特防 80'], ['本次傷害', String(damage)]],
  });
  const result = hitComparison({ left: hit(8, 9), center: hit(11, 10), right: hit(Infinity, 11) });
  assert.equal(result.sharedRange, true);
  assert.deepEqual(result.rows.map(r => [r.pos, r.sample, r.chance]),
    [['left', '9', 1], ['center', '10', 1 / 3], ['right', '11', null]]);
  assert.equal(result.formulas.length, 1);
  assert.deepEqual(result.formulas[0].lines, [['防禦方', '特防 80']]);
});

test('only matching ranges and matching formula details are merged', () => {
  const analysis = { hp: 11, per: [9, 10, 11], counts: [1, 1], factors: ['氣魄 ×2'] };
  const left = { avg: 10, analysis, lines: [['防禦方', '防禦 80']] };
  const right = { ...left, analysis: { ...analysis, hp: 30 } };
  for (const center of [{ ...left, lines: [['防禦方', '防禦 81']] },
    { ...left, analysis: { ...analysis, factors: ['效果絕佳 ×2'] } }]) {
    const result = hitComparison({ left, center, right });
    assert.equal(result.sharedRange, true);
    assert.deepEqual(result.formulas.map(f => f.rows.map(r => r.pos)), [['left', 'right'], ['center']]);
  }
  const miss = { zero: '沒命中' };
  const result = hitComparison({ left, center: miss, right });
  assert.equal(result.sharedRange, false);
  assert.equal(result.rows[1].hit, miss);
  assert.equal(result.formulas[0].rows.length, 2);
  assert.equal(hitComparison({ left, right: { ...right, avg: 11 } }).sharedRange, false);
  assert.equal(hitComparison({ left, right: { ...right, analysis: { ...analysis, per: [8, 10, 12] } } }).sharedRange, false);
  assert.equal(hitComparison({}).sharedRange, false);
});
test('all targets must independently reach their HP thresholds for the same strike count', () => {
  const hit = { per: [9, 10], counts: [2, 2], hp: 20 };
  assert.equal(allKoChance([hit, hit, hit]), 1 / 64);
  const variable = { ...hit, counts: [2, 3] };
  assert.equal(allKoChance([variable, variable]), (1 / 16 + 1) / 2);
  assert.equal(allKoChance([hit, { hp: 30, zero: '沒命中' }]), 0);
  assert.equal(allKoChance([{ hp: 30, zero: '規則：物理攻擊傷害０' }, hit]), 0);
  assert.equal(allKoChance([hit, { hp: Infinity, zero: '沒命中' }]), null);
  assert.equal(allKoChance([hit, { ...hit, hp: Infinity }]), null);
  assert.equal(allKoChance([hit]), null);
});
test('KO counts ties and repeated rounded rolls and excludes infinite HP', () => {
  const hit = { per: [8, 9, 9, 10], counts: [1, 1], hp: 9 };
  assert.deepEqual(hitRangeStats(hit), { min: 8, max: 10, chance: 0.75 });
  assert.equal(hitRangeStats({ ...hit, hp: 8 }).chance, 1);
  assert.equal(hitRangeStats({ ...hit, hp: 11 }).chance, 0);
  assert.equal(hitRangeStats({ ...hit, hp: Infinity }).chance, null);
});

test('variable hit counts are equally likely, not weighted by the number of roll combinations', () => {
  // Two hits need two tens (1/4), three always KO. Mix the two cases 50:50.
  assert.deepEqual(hitRangeStats({ per: [9, 10], counts: [2, 3], hp: 20 }),
    { min: 18, max: 30, chance: 0.625 });
});

test('five independent Water Shuriken hits: 252 of 11^5 combinations reach 1700 HP', () => {
  const per = [309, 313, 316, 319, 323, 326, 330, 333, 337, 340, 344];
  const hit = { per, counts: [5, 5], hp: 1700 };
  assert.deepEqual(hitRangeStats(hit), { min: 1545, max: 1720, chance: 252 / 11 ** 5 });
  assert.equal(hitRangeStats({ ...hit, hp: 1720 }).chance, 1 / 11 ** 5);
  assert.equal(hitRangeStats({ ...hit, hp: 1614 }).chance, 124652 / 11 ** 5);
});

test('duplicate rolls keep their multiplicity, including different tables for successive hits', () => {
  assert.equal(hitRangeStats({ per: [1, 2, 2], counts: [2, 2], hp: 4 }).chance, 4 / 9);
  const strikes = [[9, 10], [18, 20], [27, 30]];
  assert.deepEqual(hitRangeStats({ strikes, counts: [3, 3], hp: 58 }), { min: 54, max: 60, chance: 3 / 8 });
});

test('comparison keeps running totals for shorter and empty plans', () => {
  const step = dealt => ({ action: { slot: 1 }, hits: { center: { dealt } } });
  const a = [step(5), step(6)], b = [step(8)];
  assert.deepEqual(compareActions(a, b).map(r => [r.delta, r.cumulative]), [[3, 3], [-6, -3]]);
  assert.equal(compareActions(b, a)[1].cumulative, 3);
  assert.equal(compareActions([], a)[1].cumulative, 11);
});
