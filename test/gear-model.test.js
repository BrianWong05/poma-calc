// node test/gear-model.test.js — 裝備比較頁的計算層（gear-model.js）：裝備怎麼加、最強組合、每個部位的排名
const assert = require('assert');
const path = require('path');
const root = path.join(__dirname, '..');
const E = require(path.join(root, 'engine.js'));
const M = require(path.join(root, 'calc-model.js'))(E);
const GM = require(path.join(root, 'gear-model.js'))(E, M);

const BEA = '10250800000', KORRINA = '10012900000';
const PAIRS = { [BEA]: require(path.join(root, 'data', 'pairs', BEA + '.js')), [KORRINA]: require(path.join(root, 'data', 'pairs', KORRINA + '.js')) };
const team = over => [null, { pairId: BEA, level: 200, moveLevel: 5, ex6: true, exRole: true, ...(over || {}) }, { pairId: KORRINA, level: 200, moveLevel: 5 }];
const PUNCH = 'm223', CROSS = 'm6244';   // 彩豆的爆裂拳（寶可夢招式）、剛強破壞之十字劈（同步招式）
const empty = { bracelet: [], bandana: [], pin: [] };
const cmp = (gear, over) => GM.compare({ pairs: PAIRS, team: team(over && over.slot), slot: 1, moveKey: (over && over.moveKey) || PUNCH, gear: { ...empty, ...gear } });

// 直接用計算器的計算層算：裝備直接填在培養裡，對手照這一頁的標準對手
function direct(slotGear, key) {
  const t = team(slotGear);
  const u = M.run({ gym: GM.neutralGym(null), leader: 'gear', round: 1, tickets: 3, pairs: PAIRS, team: t, config: {}, actions: [] }).units[1];
  const o = M.actionsOf(u).find(a => a.key === key);
  const r = M.run({ gym: GM.neutralGym(o.move.type), leader: 'gear', round: 1, tickets: 3, pairs: PAIRS, team: t, config: {},
    foes: { left: { present: false }, right: { present: false } }, actions: [{ slot: 1, key, target: 'center' }] });
  return r.steps[0].hits.center.min;   // 跟計算器格子一樣：亂數最低
}

let pass = 0;
function t(name, fn) {
  try { fn(); pass++; console.log('ok  ', name); }
  catch (e) { console.log('FAIL', name, '\n     ', e.message); process.exitCode = 1; }
}

t('標準對手：防禦／特防 83、弱點是招式的屬性、沒有規則', () => {
  const g = GM.neutralGym('fighting');
  assert.strictEqual(g.rounds[0].center.def, 83);
  assert.strictEqual(g.rounds[0].center.spd, 83);
  assert.strictEqual(g.leaders[0].weakKey, 'fighting');
  assert.deepStrictEqual(E.rulesFor(g, g.leaders[0], 1, 0), []);
});

t('攻擊清單：招式含寶可夢招式和同步招式，不含訓練家招式和變化招式；拍組招式另外列', () => {
  const r = cmp({});
  assert.deepStrictEqual(r.moves.map(m => m.key), [PUNCH, CROSS]);
  assert.strictEqual(r.sync.key, 'sync');
  assert.strictEqual(r.move.key, PUNCH);
  assert.strictEqual(cmp({}, { moveKey: CROSS }).move.key, CROSS);
});

t('沒有裝備：跟計算器裡不填裝備算出來一樣', () => {
  const r = cmp({});
  assert.ok(r.move.best.dmg > 0 && r.sync.best.dmg > 0);
  assert.strictEqual(r.move.best.dmg, direct({}, PUNCH));
  assert.strictEqual(r.sync.best.dmg, direct({}, 'sync'));
});

t('一件手繩：攻擊加到能力值，招式 % 只加招式，拍組招式 % 只加拍組招式', () => {
  const r = cmp({ bracelet: [{ id: 'a', atk: 60, move: 5, sync: 3 }] });
  assert.strictEqual(r.move.best.dmg, direct({ extra: { atk: 60 }, gearPct: 5 }, PUNCH));
  assert.strictEqual(r.sync.best.dmg, direct({ extra: { atk: 60 }, gearSyncPct: 3 }, 'sync'));
  assert.deepStrictEqual(r.move.best.totals, { atk: 60, spa: 0, move: 5, sync: 3 });
});

t('培養裡原本填的裝備加成和額外攻擊／特攻不算，改用這一頁的裝備', () => {
  const old = { extra: { atk: 95, spa: 75, spe: 15 }, gearPct: 20, gearSyncPct: 12 };
  assert.strictEqual(cmp({}, { slot: old }).move.best.dmg, cmp({}).move.best.dmg);
  assert.strictEqual(cmp({}, { slot: old }).sync.best.dmg, cmp({}).sync.best.dmg);
});

t('每個部位只算它會有的能力值：手繩只有攻擊、領巾只有特攻、胸針兩個都有', () => {
  const base = cmp({}).move.best.dmg;
  assert.strictEqual(cmp({ bracelet: [{ id: 'a', atk: 60, spa: 999 }] }).move.best.dmg, cmp({ bracelet: [{ id: 'a', atk: 60 }] }).move.best.dmg);
  assert.strictEqual(cmp({ bandana: [{ id: 'b', atk: 999, spa: 60 }] }).move.best.dmg, base);   // 彩豆是物理，特攻沒用
  assert.ok(cmp({ pin: [{ id: 'c', atk: 20 }] }).move.best.dmg > base);
  assert.deepStrictEqual(GM.sum({ bracelet: { atk: 60, spa: 9 }, bandana: { atk: 9, spa: 50 }, pin: { atk: 10, spa: 20, move: 4, sync: 5 } }), { atk: 70, spa: 70, move: 4, sync: 5 });
});

t('能力值的選項照遊戲技能羽毛的範圍：手繩攻擊、領巾特攻 40–80，胸針攻擊／特攻 10–20 或沒有，都是 5 的倍數', () => {
  assert.deepStrictEqual(GM.statOptions('bracelet', 'atk'), [40, 45, 50, 55, 60, 65, 70, 75, 80]);
  assert.deepStrictEqual(GM.statOptions('bandana', 'spa'), [40, 45, 50, 55, 60, 65, 70, 75, 80]);
  assert.deepStrictEqual(GM.statOptions('pin', 'atk'), [0, 10, 15, 20]);
  assert.deepStrictEqual(GM.statOptions('pin', 'spa'), [0, 10, 15, 20]);
  // 舊存檔裡範圍外的數字不會被偷偷換掉：放進選項裡
  assert.deepStrictEqual(GM.statOptions('bracelet', 'atk', 56), [40, 45, 50, 55, 56, 60, 65, 70, 75, 80]);
  assert.deepStrictEqual(GM.statOptions('pin', 'atk', 15), [0, 10, 15, 20]);
});

// 有取捨的一組裝備：攻擊高的、百分比高的混在一起
const GEAR = {
  bracelet: [{ id: 'b1', atk: 80 }, { id: 'b2', atk: 55, move: 4, sync: 4 }, { id: 'b3', atk: 40, move: 15 }],
  bandana: [{ id: 'd1', spa: 80 }, { id: 'd2', spa: 40, move: 5, sync: 10 }],
  pin: [{ id: 'p1', atk: 20 }, { id: 'p2', atk: 10, move: 3, sync: 3 }],
};

t('最強組合：所有組合裡傷害最高的那一套（招式、拍組招式各找各的）', () => {
  const r = cmp(GEAR);
  for (const kind of ['move', 'sync']) {
    let best = null;
    for (const b of GEAR.bracelet) for (const d of GEAR.bandana) for (const p of GEAR.pin) {
      const dmg = cmp({ bracelet: [b], bandana: [d], pin: [p] })[kind].best.dmg;
      if (!best || dmg > best.dmg) best = { dmg, ids: { bracelet: b.id, bandana: d.id, pin: p.id } };
    }
    assert.strictEqual(r[kind].best.dmg, best.dmg, kind);
    assert.deepStrictEqual(r[kind].best.ids, best.ids, kind);
  }
  // 物理拍組：特攻 80 的領巾比不上百分比高的領巾
  assert.strictEqual(r.move.best.ids.bandana, 'd2');
});

t('每個部位的排名：其他兩件用最強組合的那兩件，最強的那件差距是 0', () => {
  const r = cmp(GEAR);
  for (const kind of ['move', 'sync']) {
    const ids = r[kind].best.ids;
    for (const s of GM.SLOTS) {
      const rows = r[kind].rows[s.key];
      assert.deepStrictEqual(rows.map(x => x.id), GEAR[s.key].map(g => g.id));
      for (const row of rows) {
        const pick = Object.fromEntries(GM.SLOTS.map(x => [x.key, [GEAR[x.key].find(g => g.id === (x.key === s.key ? row.id : ids[x.key]))]]));
        assert.strictEqual(row.dmg, cmp(pick)[kind].best.dmg, `${kind} ${row.id}`);
        assert.ok(row.rel <= 0);
      }
      assert.strictEqual(rows.find(x => x.id === ids[s.key]).rel, 0);
    }
  }
});

t('某個部位沒有候選：那個部位當作沒裝', () => {
  const r = cmp({ bracelet: [{ id: 'a', atk: 60 }] });
  assert.deepStrictEqual(r.move.best.ids, { bracelet: 'a', bandana: null, pin: null });
  assert.deepStrictEqual(r.move.rows.bandana, []);
});

t('算式：最強組合附上引擎的算式明細', () => {
  const lines = cmp(GEAR).move.best.lines;
  assert.ok(lines.some(([label]) => label === '攻擊方'));
  assert.ok(lines.some(([label, v]) => label === '倍率' && /裝備技能/.test(v)));
});

console.log(`\n${pass} passed`);
