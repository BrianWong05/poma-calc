// node test/calc-plan.test.js — 一份計算的資料格式（calc-plan.js）
const assert = require('node:assert/strict');
const test = require('node:test');
const E = require('../src/engine');
const M = require('../src/calc/calc-model')(E);
const PAIRS = Object.fromEntries(['10250800000', '10012900000', '10242400000'].map(id => [id, require('../data/pairs/' + id)]));
const PairSlot = require('../src/team/pair-slot')(PAIRS);
const { shape, packOf, noIds, codeOf, currentFoes, rolling, damageMode, luckyName } = require('../src/calc/calc-plan')(PAIRS, E, require('../data/gym-events'), M, PairSlot, require('../data/pasio-towers'));

test('anything that is not a calculation becomes the empty one', () => {
  const empty = shape(null);
  assert.equal(empty.mode, 'gym');
  assert.deepEqual([empty.leader, empty.round, empty.field, empty.team, empty.actions, empty.bench], ['brock', 7, {}, [null, null, null], [], {}]);
  for (const junk of [undefined, 7, 'x', [], {}, { team: 'x', actions: {}, foes: [], allies: 1, field: null, config: [], bench: [] }]) assert.equal(packOf(shape(junk)), packOf(empty));
});

// 每一欄都不是預設值：少讀、少存任何一欄都會不一樣
const saved = {
  mode: 'challenge', challenge: { weak: 'ice', count: 3, def: 120, spd: 90, rule: 'T80', seRule: true, cheer: true },
  sparring: { stage: 'n', foes: { left: { rebuff: {} }, center: { rebuff: {}, def: -2 }, right: { rebuff: {} } } },
  tower: { type: 'fire', floor: 40, foes: { left: { rebuff: {}, hpPct: 40 }, center: { rebuff: {} }, right: { rebuff: {} } } },
  leader: 'gym6-fighting', round: 5, tickets: 2, cheer: true, ruleSet: 2, rules: ['S', 'N', 'P', 'A', 'E', 'B', 'C', 'D'], seMode: 'multiply',
  config: { damageRoll: 'roll', chanceAssume: 'apply', randomAssume: 'best', randomSeed: 5 },
  team: [{ ...PairSlot.blankSlot('10250800000'), level: 150, grid: [1, 2] }, null, { ...PairSlot.blankSlot('10012900000'), extra: { atk: 9 } }],
  foes: { left: { rebuff: {} }, center: { rebuff: { fighting: 1 }, hpPct: 50 }, right: { rebuff: {}, present: false } }, allies: [{ hpPct: 50, halfHpUsed: true }, {}, { ko: true }],
  field: { weather: 'rain', circles: [{ region: '城都', cat: 'spec', level: 2 }] },
  actions: [{ id: 4, slot: 0, key: 'm6244', target: 'center', foes: { left: { def: -1 } } }], bench: { 10242400000: PairSlot.blankSlot('10242400000') },
};

test('every setting of a saved calculation survives reading and saving', () => {
  assert.deepEqual(shape(saved), saved);
  assert.deepEqual(JSON.parse(packOf(saved)), saved);
  for (const rule of ['P80', 'A80', 'I', 'B80', 'M80', 'Y80', 'F', 'T80']) assert.equal(shape({ challenge: { rule } }).challenge.rule, rule);
  assert.deepEqual([shape({ cheer: true }), shape({ challenge: { cheer: true } })].map(d => [d.cheer, d.challenge.cheer]), [[true, false], [false, true]]);
});

test('values the page does not know are replaced, and old formats are converted', () => {
  const d = shape({ leader: 'x', round: 99, tickets: 9, rules: ['D', 'x', 'S'], challenge: { weak: 'x', def: 0, spd: 1e9, rule: 'x' }, sparring: { stage: 'x' }, tower: { type: 'x', floor: 41 },
    config: { seRuleMode: 'multiply' }, foes: { left: { status: 'burn' } }, field: { circleDef: 1, circles: [{ region: 'x', cat: 'phys' }, { region: '關都', cat: 'x' }, { region: '關都', cat: 'phys', level: 9 }] },
    actions: [null, { slot: 5 }, { slot: 0, foes: { left: { status: 'sleep' } } }] });
  assert.deepEqual([d.leader, d.round, d.tickets, d.rules, d.seMode, d.config], ['brock', 15, 3, ['S', 'D'], 'multiply', {}]);
  assert.deepEqual([d.challenge, d.sparring.stage, d.tower.type, d.tower.floor], [{ weak: 'fighting', count: 1, def: 83, spd: 9999, rule: '', seRule: false, cheer: false }, 'hop', 'normal', 1]);
  assert.deepEqual(d.field, { circles: [{ region: '關都', cat: 'phys', level: 3 }] });
  assert.deepEqual([d.foes.left.ailment, d.actions.length, d.actions[0].foes.left.ailment], ['burn', 1, 'sleep']);
});

test('settings this page cannot show are left out of the save', () => {
  const d = shape({ config: { chanceAssume: 'apply', nextBoost: 'x' }, extra: 1, open: {}, undo: {} });
  assert.deepEqual(d.config, { chanceAssume: 'apply' });
  assert.deepEqual(JSON.parse(packOf({ ...d, open: {}, undo: {}, seq: 3 })), JSON.parse(JSON.stringify(d)));
});

test('each battle mode keeps its own opponents', () => {
  const d = shape({ foes: { left: { hpPct: 1 } }, sparring: { foes: { left: { hpPct: 2 } } }, tower: { foes: { left: { hpPct: 3 } } } });
  assert.deepEqual(['gym', 'challenge', 'sparring', 'tower'].map(mode => currentFoes({ ...d, mode }).left.hpPct), [1, 1, 2, 3]);
});

test('an old save with a used half-HP passive turns off only the pair that spends uses on HP loss', () => {
  const read = pairId => shape({ team: [{ pairId }], allies: [{ halfHpUsed: true }] }).allies[0];
  assert.deepEqual(read('10242400000'), { hpDropUsed: true });
  assert.deepEqual(read('10250800000'), { halfHpUsed: true });
  assert.deepEqual(read(''), { halfHpUsed: true });   // 空位
});

test('in a new save the same tick is only a leftover of a cleared grid cell, and stays as it is', () => {
  const allies = [{ halfHpUsed: true }], d = shape({ ...shape({ team: [{ pairId: '10242400000' }] }), allies });
  assert.deepEqual(d.allies[0], allies[0]);
  assert.deepEqual(shape(JSON.parse(packOf(d))).allies[0], allies[0]);
});

test('action ids do not make two calculations different, other changes do', () => {
  const d = shape({ actions: [{ id: 1, slot: 0, key: 'sync' }] }), at = a => ({ ...d, actions: [{ ...d.actions[0], ...a }] });
  assert.equal(noIds(at({ id: 9 })), noIds(d));
  assert.notEqual(noIds(at({ key: 'max' })), noIds(d));
});

test('the code of a build ignores grid order, zero extras and ticked gear conditions', () => {
  const t = { ...PairSlot.blankSlot('10250800000'), grid: [3, 1], extra: { atk: 9 }, gearSet: { pick: { pin: null }, conds: [15] } };
  assert.equal(codeOf({ ...t, grid: [1, 3], extra: { spe: 0, atk: 9 }, gearSet: { ...t.gearSet, conds: [] } }), codeOf(t));
  for (const x of [{ grid: [1] }, { extra: { atk: 8 } }, { level: 199 }]) assert.notEqual(codeOf({ ...t, ...x }), codeOf(t));
});

test('dice are thrown when any of the three settings asks for them', () => {
  const at = config => shape({ config });
  assert.deepEqual([{}, { damageRoll: 'roll' }, { chanceAssume: 'roll' }, { randomAssume: 'roll' }].map(c => rolling(at(c))), [false, true, true, true]);
  assert.deepEqual([{}, { damageRoll: 'roll' }].map(c => damageMode(at(c))), ['min', 'roll']);
});

test('lucky skills have a name, generic or exclusive, and unknown ones do not', () => {
  assert.deepEqual(['critStrike1', 'ex13010603', 'x', ''].map(lucky => luckyName({ lucky }, PAIRS['10250800000'])), ['擊中要害時威力提升１（Critical Strike 1）', '擊中要害時威力提升３', '', '']);
});
