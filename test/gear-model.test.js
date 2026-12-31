// node test/gear-model.test.js — 裝備比較頁的計算層（gear-model.js）：裝備怎麼加、最強組合、每個部位的排名
const assert = require('assert');
const t = require('node:test');
const path = require('path');
const root = path.join(__dirname, '..');
const E = require(path.join(root, 'src/engine.js'));
const M = require(path.join(root, 'src/calc/calc-model.js'))(E);
const GM = require(path.join(root, 'src/gear/gear-model.js'))(E, M);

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

// ── 截圖辨識來的裝備 ──
const NAMES = require(path.join(root, 'data', 'skill-gear-names.json'));
const LABELS = Object.fromEntries(Object.entries({ ...NAMES.tags, ...NAMES.skills }).map(([id, x]) => [id, x['zh-TW']]));
const idOf = zh => Object.keys(LABELS).find(id => LABELS[id] === zh);
const FIGHT = idOf('格鬥'), HERO = idOf('主角'), SUNNY = 15;   // 彩豆有「格鬥」沒有「主角」；15＝晴天時
const scan = (skills, tags) => ({ id: 's', atk: 60, spa: 0, move: 0, sync: 0, tags: tags || [FIGHT, HERO], skills: skills.map(idOf) });
const cmpScan = (g, conds) => GM.compare({ pairs: PAIRS, team: team(), slot: 1, moveKey: PUNCH, gear: { ...empty, bracelet: [g] }, labels: LABELS, conds });
const same = (g, manual, conds) => {
  const a = cmpScan(g, conds), b = cmp({ bracelet: [{ id: 's', atk: 60, ...manual }] });
  assert.strictEqual(a.move.best.dmg, b.move.best.dmg, '招式');
  assert.strictEqual(a.sync.best.dmg, b.sync.best.dmg, '拍組招式');
};

t('辨識器匯出的一件 → 這一頁的裝備：部位、會影響傷害的能力值、標籤和技能', () => {
  const card = { slot: '胸針', tags: [FIGHT], stats: [{ type: 'HP', value: 100 }, { type: '攻擊', value: 15 }, { type: '速度', value: 30 }], skills: [idOf('物理招式威力提升3％')] };
  assert.deepStrictEqual(GM.fromScan(card), { slot: 'pin', gear: { atk: 15, spa: 0, move: 0, sync: 0, tags: [FIGHT], skills: card.skills } });
  assert.strictEqual(GM.fromScan({ ...card, slot: '手繩', stats: [{ type: '攻擊', value: 80 }] }).gear.atk, 80);
  // 領巾只有特攻
  assert.deepStrictEqual(GM.fromScan({ ...card, slot: '領巾', stats: [{ type: '攻擊', value: 80 }, { type: '特攻', value: 45 }] }).gear, { atk: 0, spa: 45, move: 0, sync: 0, tags: [FIGHT], skills: card.skills });
  for (const bad of [null, {}, { ...card, slot: '' }, { ...card, skills: null }, { ...card, tags: [7] }, { ...card, skills: ['物理'] }]) assert.strictEqual(GM.fromScan(bad), null);
});

t('技能 id：招式／拍組招式／減傷、%、物理／特殊、屬性（和技能名稱對得上）', () => {
  assert.deepStrictEqual(GM.skillOf(idOf('物理招式威力提升3％')), { kind: 'move', cond: 1, pct: 3, cat: 'phys', type: null });
  assert.deepStrictEqual(GM.skillOf(idOf('特殊拍組招式威力提升2％')), { kind: 'sync', cond: 2, pct: 2, cat: 'spec', type: null });
  assert.deepStrictEqual(GM.skillOf(idOf('晴天時招式威力提升4％')), { kind: 'move', cond: SUNNY, pct: 4, cat: null, type: null });
  assert.strictEqual(GM.skillOf(idOf('減輕攻擊招式傷害1％')).kind, null);
  let types = 0;
  for (const [id, zh] of Object.entries(LABELS)) {
    const k = GM.skillOf(id);
    if (!/^300/.test(id)) continue;
    assert.strictEqual(k.pct, NAMES.skills[id].percent, zh);
    assert.strictEqual(k.kind, /^3001/.test(id) ? 'move' : /^3002/.test(id) ? 'sync' : null, zh);
    if (!k.kind) continue;
    assert.strictEqual(k.cat, /^物理/.test(zh) ? 'phys' : /^特殊/.test(zh) ? 'spec' : null, zh);
    assert.strictEqual(k.type ? E.TYPE_ZH[k.type] + '屬性' : null, (zh.match(/^.+屬性/) || [null])[0], zh);
    if (k.type) types++;
  }
  assert.strictEqual(types, 18 * 2 * 3);
});

t('截圖來的裝備：% 從技能算，物理／特殊和屬性照要比的那一招，招式的技能不加到拍組招式', () => {
  // 彩豆的爆裂拳、拍組招式都是格鬥屬性的物理招式
  same(scan(['物理招式威力提升3％', '格鬥屬性招式威力提升3％', '物理拍組招式威力提升3％']), { move: 6, sync: 3 });
  same(scan(['特殊招式威力提升3％', '火屬性招式威力提升3％', '特殊拍組招式威力提升3％']), {});
  same(scan(['格鬥屬性拍組招式威力提升2％', '減輕攻擊招式傷害1％']), { sync: 2 });
  // 存檔裡留著的 move／sync 不看
  same({ ...scan(['物理招式威力提升3％']), move: 15, sync: 15 }, { move: 3 });
  assert.deepStrictEqual(cmpScan(scan(['物理招式威力提升3％', '物理拍組招式威力提升2％'])).move.best.totals, { atk: 60, spa: 0, move: 3, sync: 0 });
  assert.deepStrictEqual(cmpScan(scan(['物理招式威力提升3％', '物理拍組招式威力提升2％'])).sync.best.totals, { atk: 60, spa: 0, move: 0, sync: 2 });
});

t('截圖來的裝備：和拍組沒有相同的標籤，技能都不算，能力值照算', () => {
  same(scan(['物理招式威力提升3％', '物理拍組招式威力提升3％'], [HERO]), {});
  same(scan(['物理招式威力提升3％', '物理拍組招式威力提升3％'], [HERO, FIGHT]), { move: 3, sync: 3 });
});

t('截圖來的裝備：要看對戰的條件（天氣、對手狀態、擊中要害…）有勾才算', () => {
  const g = scan(['晴天時招式威力提升4％', '晴天時拍組招式威力提升4％', '對手麻痺時招式威力提升5％']);
  same(g, {});
  same(g, {}, [99]);
  same(g, { move: 4, sync: 4 }, [SUNNY]);
  same(g, { move: 9, sync: 4 }, [SUNNY, GM.skillOf(idOf('對手麻痺時招式威力提升5％')).cond]);
});

t('條件之間的包含：有天氣、場地或領域就是「天氣場地領域變化時」；對手的個別狀態就是異常狀態或妨害', () => {
  const c = zh => GM.skillOf(idOf(zh)).cond;
  const WTZ = c('天氣場地領域變化時招式威力提升1％'), AIL = c('對手異常狀態時招式威力提升2％'), INT = c('對手妨害時招式威力提升2％'), BOTH = c('對手異常狀態妨害時招式威力提升1％');
  for (const zh of ['晴天時招式威力提升2％', '沙暴時招式威力提升2％', '電氣場地時招式威力提升2％', '精神場地時招式威力提升2％', '淨空領域時招式威力提升2％', '拳頭領域時招式威力提升2％', '妖精領域時招式威力提升2％']) {
    assert.ok(GM.holds([c(zh)], WTZ), zh);
    assert.ok(!GM.holds([WTZ], c(zh)), zh);   // 反過來不成立
  }
  for (const zh of ['對手灼傷時招式威力提升3％', '對手冰凍時招式威力提升3％', '對手麻痺時招式威力提升3％', '對手中毒時招式威力提升3％', '對手睡眠時招式威力提升3％']) {
    assert.deepStrictEqual([AIL, INT, BOTH, WTZ].map(x => GM.holds([c(zh)], x)), [true, false, true, false], zh);
  }
  for (const zh of ['對手混亂時招式威力提升3％', '對手畏縮時招式威力提升3％', '對手束縛時招式威力提升3％']) {
    assert.deepStrictEqual([AIL, INT, BOTH, WTZ].map(x => GM.holds([c(zh)], x)), [false, true, true, false], zh);
  }
  assert.ok(GM.holds([AIL], BOTH) && GM.holds([INT], BOTH) && !GM.holds([BOTH], AIL) && !GM.holds([BOTH], INT));
  for (const zh of ['擊中要害時招式威力提升1％', '危機時招式威力提升3％', '無傷時招式威力提升3％', '異常狀態時招式威力提升3％']) {
    assert.deepStrictEqual([AIL, INT, BOTH, WTZ].map(x => GM.holds([c(zh)], x)), [false, false, false, false], zh);
  }
  // 勾拳頭領域：拳頭領域 4% 和天氣場地領域變化 2% 都算
  same(scan(['拳頭領域時招式威力提升4％', '天氣場地領域變化時招式威力提升2％', '天氣場地領域變化時拍組招式↑2％']), { move: 6, sync: 2 }, [c('拳頭領域時招式威力提升4％')]);
});

t('同一類的條件同時只會有一種：天氣、場地、領域、對手的異常狀態、危機和無傷；留最後勾的，場上的優先', () => {
  const conds = (...names) => names.map(zh => Number(Object.keys(LABELS).find(id => LABELS[id].startsWith(zh + '時招式威力提升')).slice(4, 6)));
  for (const kind of [['晴天', '下雨', '冰雹', '沙暴'], ['電氣場地', '青草場地', '精神場地'], ['淨空領域', '拳頭領域', '妖精領域'],
    ['對手灼傷', '對手冰凍', '對手麻痺', '對手中毒', '對手睡眠'], ['危機', '無傷']]) {
    assert.deepStrictEqual(GM.oneOfEach(conds(...kind)), conds(kind.at(-1)));
  }
  // 不同類的、對手的妨害狀態可以一起成立
  const together = conds('對手睡眠', '對手異常狀態', '對手混亂', '對手畏縮', '對手束縛', '對手妨害', '對手異常狀態妨害', '沙暴', '電氣場地', '淨空領域', '天氣場地領域變化', '無傷', '異常狀態', '擊中要害');
  assert.deepStrictEqual(GM.oneOfEach(together), together);
  // 裝備刪掉後留著的勾不算（空格、手動填的裝備沒有技能）
  assert.deepStrictEqual(GM.onGear(conds('岩石領域', '拳頭領域'), { bracelet: [scan(['岩石領域時招式威力提升3％'])], bandana: [null], pin: [{ id: 'm', atk: 20 }] }), conds('岩石領域'));
  assert.deepStrictEqual(GM.onGear(conds('岩石領域'), { pin: [scan(['火屬性寶可夢／拍組招式傷害↓3％'])] }), []);   // 減傷技能的 29 是火屬性，不是岩石領域
  // 勾了兩個領域只算後面那一個；場上是岩石領域時，勾了的拳頭領域不算
  const g = scan(['拳頭領域時招式威力提升4％', '岩石領域時招式威力提升3％']);
  same(g, { move: 3 }, conds('拳頭領域', '岩石領域'));
  same(g, { move: 4 }, conds('岩石領域', '拳頭領域'));
  const rock = GM.compare({ pairs: PAIRS, team: team(), slot: 1, moveKey: PUNCH, labels: LABELS, gear: { ...empty, bracelet: [g] }, conds: conds('拳頭領域', '晴天'), field: { zone: 'rock' } });
  assert.strictEqual(rock.move.best.totals.move, 3);
  assert.deepStrictEqual(rock.env.conds, conds('晴天', '岩石領域'));
});

t('每個技能算不算、為什麼不算', () => {
  const r = cmpScan(scan([]), [SUNNY]), g = scan([]), f = (zh, kind, gear) => GM.fires(gear || g, idOf(zh), r[kind], r.env);
  assert.strictEqual(f('物理招式威力提升3％', 'move'), 'on');
  assert.strictEqual(f('特殊招式威力提升3％', 'move'), 'move');
  assert.strictEqual(f('火屬性招式威力提升3％', 'move'), 'move');
  assert.strictEqual(f('晴天時招式威力提升4％', 'move'), 'on');
  assert.strictEqual(f('下雨時招式威力提升4％', 'move'), 'cond');
  assert.strictEqual(f('物理招式威力提升3％', 'move', scan([], [HERO])), 'tag');
  assert.strictEqual(f('物理招式威力提升3％', 'sync'), null);
  assert.strictEqual(f('物理拍組招式威力提升3％', 'sync'), 'on');
  assert.strictEqual(f('減輕攻擊招式傷害1％', 'move'), null);
});

t('略過比不上的：有別件樣樣不輸的不留，加得一模一樣的留第一件', () => {
  const keep = (list, conds = []) => GM.unbeaten(GM.SLOTS[0], list, { tags: PAIRS[BEA].tags, labels: LABELS, conds }).map(g => g.id).join('');
  const typed = (id, atk, move = 0, sync = 0) => ({ id, atk, move, sync }), made = (id, atk, skills, tags) => ({ ...scan(skills, tags), id, atk });
  assert.strictEqual(keep([typed('a', 60, 3), typed('b', 60, 5), typed('c', 80), typed('d', 60, 5)]), 'bc');
  assert.strictEqual(keep([typed('a', 60, 5), typed('b', 60, 0, 1), typed('c', 60, 5, 1)]), 'c');
  assert.strictEqual(keep([{ id: 'a', atk: 60, spa: 80 }, typed('b', 60)]), 'a');   // 手繩只看攻擊
  // 標籤不合的技能、減傷、沒勾的條件都不算
  const phys = '物理招式威力提升3％', burn = '對手灼傷時招式威力提升5％', sunny = '晴天時招式威力提升4％', rain = '下雨時招式威力提升4％';
  assert.strictEqual(keep([made('a', 60, [phys], [HERO]), made('b', 60, ['減輕攻擊招式傷害1％']), typed('c', 65)]), 'c');
  assert.strictEqual(keep([made('a', 60, [burn]), typed('b', 60, 3)]), 'b');
  assert.strictEqual(keep([made('a', 60, [burn]), typed('b', 60, 3)], [GM.skillOf(idOf(burn)).cond]), 'a');
  // 要看招式或場上才知道發不發動的：兩件不一樣就都留；不挑條件的比得過挑條件的，反過來不行
  assert.strictEqual(keep([made('a', 60, [phys]), made('b', 60, [sunny]), made('c', 60, [rain]), made('d', 60, [phys, sunny])]), 'cd');
  assert.strictEqual(keep([made('a', 60, [sunny]), made('b', 60, [rain]), typed('c', 60, 3)]), 'abc');
  assert.strictEqual(keep([made('a', 60, [sunny]), typed('b', 60, 4)], [SUNNY]), 'b');
});

t('截圖來的和手動填的可以混著比', () => {
  const r = GM.compare({ pairs: PAIRS, team: team(), slot: 1, moveKey: PUNCH, labels: LABELS,
    gear: { ...empty, bracelet: [{ id: 'm', atk: 60, move: 5 }, { ...scan(['物理招式威力提升3％', '格鬥屬性招式威力提升3％']), id: 's' }] } });
  assert.strictEqual(r.move.best.ids.bracelet, 's');   // 6% 比 5% 高
  assert.strictEqual(r.sync.best.dmg, cmp({ bracelet: [{ id: 'm', atk: 60 }] }).sync.best.dmg);
});

// ── 場上（天氣、場地、領域、鬥陣）──
const ELIO = '10122900000';   // 小陽（冠軍）＆奈克洛茲瑪（黃昏之鬃）：石盤有「鬥陣時拍組招式威力↑９」
PAIRS[ELIO] = require(path.join(root, 'data', 'pairs', ELIO + '.js'));
const CIRCLE_CELL = PAIRS[ELIO].grid.find(c => c.name === '鬥陣時拍組招式威力↑９').cell;
const elio = (grid, field) => GM.compare({ pairs: PAIRS, team: [null, { pairId: ELIO, level: 200, moveLevel: 5, ex6: true, exRole: true, grid }, null], slot: 1, gear: empty, field });
const ALOLA = { circles: [{ region: '阿羅拉', cat: 'phys', level: 1 }] };

t('場上沒設定：照開場，石盤「鬥陣時拍組招式威力↑９」開場沒有鬥陣所以不算', () => {
  const r = elio([CIRCLE_CELL]);
  assert.deepStrictEqual(r.base.circles, []);
  assert.deepStrictEqual(r.field, { weather: 'none', terrain: 'none', zone: 'none', circles: [] });
  assert.strictEqual(r.sync.best.dmg, elio([]).sync.best.dmg);
  assert.strictEqual(r.regionCount['阿羅拉'], 1);
});

t('場上設了鬥陣：石盤「鬥陣時拍組招式威力↑９」算進去（威力 +90%），鬥陣本身的倍率也算', () => {
  const off = elio([], ALOLA).sync.best.dmg, on = elio([CIRCLE_CELL], ALOLA).sync.best.dmg;
  assert.ok(off > elio([]).sync.best.dmg);
  assert.ok(Math.abs(on / off - 1.9) < 0.001, `${on} / ${off}`);
  assert.deepStrictEqual(elio([], ALOLA).field.circles, ALOLA.circles);
});

t('場上設了天氣、場地、領域：截圖裝備同名的條件不用另外勾', () => {
  const g = scan(['晴天時招式威力提升4％', '拳頭領域時招式威力提升4％', '天氣場地領域變化時招式威力提升2％']);
  const pct = field => GM.compare({ pairs: PAIRS, team: team(), slot: 1, moveKey: PUNCH, labels: LABELS, gear: { ...empty, bracelet: [{ ...g, id: 's' }] }, field }).move.best.totals.move;
  assert.strictEqual(pct(), 0);
  assert.strictEqual(pct({ weather: 'sunny' }), 6);
  assert.strictEqual(pct({ weather: 'sunny+ex' }), 6);
  assert.strictEqual(pct({ zone: 'fighting+ex' }), 6);
  assert.strictEqual(pct({ terrain: 'grass' }), 2);
  assert.strictEqual(pct({ weather: 'sunny', zone: 'fighting' }), 10);
  assert.deepStrictEqual(GM.fieldConds({ weather: 'rain', terrain: 'psychic+ex', zone: 'fairy', circles: [] }), [16, 21, 34]);
});

// ── 出招前的增強：下次物理／特殊招式↑、下次拍組招式↑、下次效果絕佳威力提升 ──
t('增強沒設定：照開場；回傳開場的階數和有沒有下次效果絕佳', () => {
  const r = cmp({});
  // 彩豆開場就有下次物理招式威力增強 1 階
  assert.deepStrictEqual(r.move.before, { kind: 'phys', stages: 1, seNext: false });
  assert.deepStrictEqual(r.sync.before, { kind: 'sync', stages: 0, seNext: false });
});

t('招式和拍組招式的增強各設各的：招式用招式的分類（物理／特殊），拍組招式用下次拍組招式↑', () => {
  const run = (key, boosts) => M.run({ gym: GM.neutralGym('fighting'), leader: 'gear', round: 1, tickets: 3, pairs: PAIRS, team: team(), config: {},
    foes: { left: { present: false }, right: { present: false } }, actions: [{ slot: 1, key, target: 'center', boosts }] }).steps[0].hits.center.min;
  const b = boosts => GM.compare({ pairs: PAIRS, team: team(), slot: 1, moveKey: PUNCH, gear: empty, boosts });
  const base = cmp({});
  const up = b({ move: { up: 2 } });
  assert.strictEqual(up.move.best.dmg, run(PUNCH, { phys: 2 }));
  assert.ok(up.move.best.dmg > base.move.best.dmg);
  assert.strictEqual(up.sync.best.dmg, base.sync.best.dmg);
  const sy = b({ sync: { up: 3, seNext: true } });
  assert.strictEqual(sy.sync.best.dmg, run('sync', { sync: 3, seNext: true }));
  assert.strictEqual(sy.move.best.dmg, base.move.best.dmg);
  assert.strictEqual(b({ move: { seNext: true } }).move.best.dmg, run(PUNCH, { seNext: true }));
  assert.ok(run(PUNCH, { seNext: true }) > base.move.best.dmg);
  // 改過以後，回傳的還是開場的值（畫面上「開場是…」用）
  assert.deepStrictEqual(sy.sync.before, { kind: 'sync', stages: 0, seNext: false });
});

// ── 簡單比較（不選拍組）──
t('簡單比較：原本的攻擊照彩豆的算，差距和計算器算出來的一樣', () => {
  const atk = Number(cmp({}).move.best.lines.find(l => l[0] === '攻擊方')[1].match(/^攻擊 (\d+)/)[1]);   // 沒裝備，含石盤和主題技能
  for (const [a, b] of [[{ stat: 80, pct: 0 }, { stat: 40, pct: 5 }], [{ stat: 60, pct: 10 }, { stat: 100, pct: 0 }], [{ stat: 60, pct: 5 }, { stat: 60, pct: 15 }]]) {
    const [x, y] = [a, b].map(g => direct({ extra: { atk: g.stat }, gearPct: g.pct }, PUNCH));
    const r = GM.duel(a, b, { lo: atk, mid: atk, hi: atk });
    assert.ok(Math.abs(r.mid - (y / x - 1)) < 0.001, `${r.mid} ≠ ${y / x - 1}`);
    assert.strictEqual(r.win, y > x ? 1 : 0);
  }
});
t('簡單比較：兩套一樣就一樣強，威力 % 一樣就比攻擊，都不會換贏家', () => {
  const g = (stat, pct) => ({ stat, pct });
  assert.deepStrictEqual(GM.duel(g(60, 5), g(60, 5)), { win: null, lo: 0, mid: 0, hi: 0, flip: null });
  const r = GM.duel(g(80, 5), g(60, 5));
  assert.strictEqual(r.win, 0);
  assert.strictEqual(r.flip, null);
});
t('簡單比較：攻擊高低會換贏家時寫出分界，低於分界是攻擊多的那一套強，A、B 對調也一樣', () => {
  // (S＋80) ＝ (S＋50)×1.05 → S＝550
  const a = { stat: 80, pct: 0 }, b = { stat: 50, pct: 5 };
  assert.deepStrictEqual(GM.duel(a, b).flip, { at: 550, below: 0, above: 1 });
  assert.deepStrictEqual(GM.duel(b, a).flip, { at: 550, below: 1, above: 0 });
  assert.strictEqual(GM.duel(a, b).win, 0);   // 525 比 550 低
});

t('等待攻擊的招式：比再次使用、攻擊的那一次，和計算器選兩次一樣（美極套裝N 冰凍伏特）', () => {
  const N = '10089100000', pairs = { [N]: require(path.join(root, 'data', 'pairs', N + '.js')) };
  const t = [null, { pairId: N, level: 200, moveLevel: 5, ex6: true, exRole: true }, null], ice = { slot: 1, key: 'm553', target: 'center' };
  const steps = M.run({ gym: GM.neutralGym('ice'), leader: 'gear', round: 1, tickets: 3, pairs, team: t, config: {},
    foes: { left: { present: false }, right: { present: false } }, actions: [ice, ice] }).steps;
  const r = GM.compare({ pairs, team: t, slot: 1, moveKey: 'm553', gear: empty });
  assert.ok(steps[0].charging && steps[1].hits.center.min > 0);
  assert.strictEqual(r.move.best.dmg, steps[1].hits.center.min);
  assert.deepStrictEqual(r.move.before, steps[0].beforeBoosts);   // 「開場是…」：進入等待之前
});

t('攻擊招式的防禦狀態：比再次使用、解除並攻擊的那一次（古魯夏（浩大鯨）絕冰雪崩）', () => {
  const G = '10294000000', pairs = { [G]: require(path.join(root, 'data', 'pairs', G + '.js')) };
  const t = [null, { pairId: G, level: 200, moveLevel: 5, ex6: true, exRole: true }, null], use = { slot: 1, key: 'm6043', target: 'center' };
  const steps = M.run({ gym: GM.neutralGym('ice'), leader: 'gear', round: 1, tickets: 3, pairs, team: t, config: {},
    foes: { left: { present: false }, right: { present: false } }, actions: [use, use] }).steps;
  const r = GM.compare({ pairs, team: t, slot: 1, moveKey: 'm6043', gear: empty });
  assert.ok(steps[0].protecting && steps[1].hits.center.min > 0);
  assert.strictEqual(r.move.best.dmg, steps[1].hits.center.min);
});

t('物理招式忽略特攻差異，保留平手順序和所有裝備列', () => {
  let runs = 0;
  const model = require('../src/gear/gear-model')(E, { ...M, run(ctx) { runs++; return M.run(ctx); } });
  const gear = { bandana: Array.from({ length: 20 }, (_, id) => ({ id, spa: id * 5, atk: 10 })) };
  const r = model.compare({ pairs: PAIRS, team: team(), slot: 1, moveKey: PUNCH, gear });
  for (const action of [r.move, r.sync]) {
    assert.strictEqual(action.best.ids.bandana, 0);
    assert.deepStrictEqual(action.rows.bandana.map(row => row.id), gear.bandana.map(g => g.id));
    assert.ok(action.rows.bandana.every(row => row.dmg === action.best.dmg));
  }
  assert.ok(runs < gear.bandana.length);
});
