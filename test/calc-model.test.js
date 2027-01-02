// node test/calc-model.test.js — 傷害計算頁的計算層（calc-model.js）：接線有沒有接對，數字本身由 engine.test.js 負責
const assert = require('assert');
const t = require('node:test');
const path = require('path');
const root = path.join(__dirname, '..');
const E = require(path.join(root, 'engine.js'));
const G = require(path.join(root, 'data', 'gym5.js'));
const M = require(path.join(root, 'calc-model.js'))(E);

const BEA = '10250800000', KORRINA = '10012900000';
const PAIRS = { [BEA]: require(path.join(root, 'data', 'pairs', BEA + '.js')), [KORRINA]: require(path.join(root, 'data', 'pairs', KORRINA + '.js')) };
const team = () => [null, { pairId: BEA, level: 200, moveLevel: 5 }, { pairId: KORRINA, level: 200, moveLevel: 5 }];
const ctx = over => Object.assign({ gym: G, pairs: PAIRS, team: team(), leader: 'brock', round: 7, tickets: 3, config: {} }, over || {});
const CROSS = 'm6244'; // 彩豆的同步招式，打全體
const one = over => M.run(ctx(Object.assign({ actions: [{ slot: 1, key: CROSS }] }, over || {})));

t('profileOf 未提供對手時沿用招式原本的屬性', () => {
  const unit = { slot: {}, passives: [{ typeToFoeWeakness: ['fire'] }], moves: [{ group: 'move', cat: 'spec', type: 'bug' }] };
  assert.deepStrictEqual(M.profileOf([unit]), { types: ['bug'], cats: ['spec'], defs: ['spd'], dropStats: [] });
});

t('石盤：每個拍組的每一格都有位置，不重疊也不占中心格', () => {
  const fs = require('fs'), dir = path.join(root, 'data', 'pairs');
  for (const f of fs.readdirSync(dir).filter(n => n.endsWith('.js'))) {
    const pair = require(path.join(dir, f)), seen = new Set(['0,0']);
    for (const c of pair.grid) {
      assert.ok([c.x, c.y, c.z].every(Number.isInteger) && c.x + c.y + c.z === 0, `${pair.name} ${c.cell} 的位置不對`);
      assert.ok(!seen.has(c.x + ',' + c.z), `${pair.name} ${c.cell} 和別格同一個位置`);
      seen.add(c.x + ',' + c.z);
    }
  }
});

t('主題技能：每個拍組的每個主題標籤都有填數值', () => {
  const fs = require('fs'), dir = path.join(root, 'data', 'pairs');
  for (const f of fs.readdirSync(dir).filter(n => n.endsWith('.js'))) {
    const pair = require(path.join(dir, f)), skills = pair.themeSkills;
    assert.ok(Array.isArray(skills), `${pair.name} 沒有 themeSkills`);
    assert.deepStrictEqual(skills.map(s => s.tag), pair.tags, `${pair.name} 的 themeSkills 和 tags 對不上`);
    for (const s of skills) {
      assert.ok((s.hp || 0) + (s.atk || 0) + (s.spe || 0) > 0, `${pair.name}「${s.tag}」沒有數值`);
      assert.ok(!s.type || (s.type in E.TYPE_ZH && s.atk > 0), `${pair.name}「${s.tag}」的屬性不對`);
    }
  }
});

t('拍組分類：每個拍組都有填，而且是選單認得的分類', () => {
  const fs = require('fs'), dir = path.join(root, 'data', 'pairs');
  const known = ['regular', 'pokefair', 'seasonal', 'special', 'variety', 'mix', 'pokefairEx', 'gym', 'bpMaster', 'masterEx', 'academy', 'arcsuit', 'master'];
  for (const f of fs.readdirSync(dir).filter(n => n.endsWith('.js'))) {
    const pair = require(path.join(dir, f));
    assert.ok(known.includes(pair.category), `${pair.name} 的 category 是 ${pair.category}`);
  }
});

t('actionsOf：列出招式和拍組招式，攻擊招式有標記', () => {
  const acts = M.actionsOf(M.run(ctx()).units[1]);
  const cross = acts.find(a => a.key === CROSS), sync = acts.find(a => a.key === 'sync');
  assert.ok(cross && cross.attack && !cross.pickFoe);
  assert.ok(sync && sync.kind === 'sync' && sync.attack);
});

t('actionsOf：「招式的對象會變成全體」的拍組，鬼火也不用選對手', () => {
  const pick = id => {
    const p = require(path.join(root, 'data', 'pairs', id + '.js'));
    const st = E.createBattle({ gym: G, leader: 'brock', round: 1, tickets: 3, team: [{ pairId: id, level: 150, moveLevel: 5 }, null, null], pairs: { [id]: p } });
    return M.actionsOf(st.units[0]).find(a => a.key === 'm261').pickFoe;
  };
  assert.deepStrictEqual(['10091000002', '10149000001', '10108100000'].map(pick), [false, false, true]);
});

t('葉綠爆震用完自己的ＨＰ：同一筆同時列出葉綠爆震和大爆炸，加起來等於這一筆的傷害；葉綠爆震被規則擋成 0 時也一樣', () => {
  const id = '10282100000', pairs = { [id]: require(path.join(root, 'data', 'pairs', id + '.js')) };
  const second = over => M.run(ctx({ pairs, team: [{ pairId: id, level: 200, moveLevel: 5 }, null, null], actions: [{ slot: 0, key: 'm835' }, { slot: 0, key: 'm835' }], ...over })).steps[1];
  for (const [step, blocked] of [[second({ rules: [] }), false], [second(), true]]) {
    assert.deepStrictEqual([Object.keys(step.hits), step.extra.map(x => x.name)], [['center'], ['大爆炸', '大爆炸', '大爆炸']]);
    assert.strictEqual(!!step.hits.center.zero, blocked);
    assert.strictEqual([...Object.values(step.hits), ...step.extra].reduce((sum, x) => sum + x.dealt, 0), step.dmg);
  }
});

t('短短一串行動：和引擎在對手不行動時算出來的一樣（拿掉的只有時間）', () => {
  const actions = [{ slot: 1, key: 'm8221' }, { slot: 1, key: 'm12508' }, { slot: 1, key: CROSS }, { slot: 1, key: 'm223', target: 'center' }, { slot: 2, key: 'sync', target: 'center' }, { slot: 1, key: CROSS }];
  const r = M.run(ctx({ actions }));
  // 計算頁沒勾要害就當作沒擊中，模擬器那邊也照這樣算
  const sim = E.simulate({ gym: G, leader: 'brock', round: 7, tickets: 3, team: team(), pairs: PAIRS, config: { enemyMode: 'actions', enemyEvery: Infinity, critAssume: 'miss', damageRoll: 'min' } },
    actions.map(a => { const o = M.actionsOf(r.units[a.slot]).find(x => x.key === a.key); return { slot: a.slot, kind: o.kind, moveId: o.moveId, target: a.target }; }));
  assert.ok(r.total > 0);
  assert.strictEqual(r.total, sim.totalAll);
  assert.strictEqual(r.total, r.foes.left.dealt + r.foes.center.dealt + r.foes.right.dealt);
});

t('沒填的欄位照開場狀態', () => {
  const a = one(), b = one({ foes: { left: {}, center: { rebuff: {} }, right: {} }, allies: [{}, {}, {}], field: {} });
  assert.strictEqual(a.total, b.total);
  assert.strictEqual(a.base.foes.center.def, 0);
  assert.strictEqual(a.base.allies[0], null);
});

t('開場天氣可沿用、清除或覆寫，EX 天氣遇到普通下雨仍然生效', () => {
  const victor = require('../data/pairs/10242410001');
  const attack = { slot: 1, key: 'm818', target: 'center' };
  const run = weather => M.run(ctx({
    leader: 'blaine', rules: [], pairs: { [victor.id]: victor },
    team: [null, { pairId: victor.id, level: 200, moveLevel: 5, grid: [1024241191] }, null],
    field: { weather }, actions: [attack, attack],
  }));
  const inherited = run(), clear = run('none'), rain = run('rain'), ex = run('rain+ex');
  assert.strictEqual(clear.base.weather, 'sunny');
  assert.ok(inherited.steps[0].dmg < clear.steps[0].dmg);
  // 水流連打三段各自取整，再加總，總傷害容許逐段的取整誤差。
  assert.ok(Math.abs(rain.steps[0].dmg - clear.steps[0].dmg * 1.5) <= 4.5);
  assert.ok(Math.abs(ex.steps[0].dmg - clear.steps[0].dmg * 3) <= 9);
  assert.strictEqual(clear.steps[0].after.field.weather.key, 'rain');
  assert.strictEqual(ex.final.field.weather.ex, true);
  assert.ok(Math.abs(ex.steps[1].dmg - rain.steps[1].dmg * 2) <= 6);
  assert.strictEqual(run('sunny+ex').final.field.weather.key, 'sunny');
});

t('一般與 EX 精神場地直接作用於超能力攻擊，與天氣共存', () => {
  const pair = { ...PAIRS[BEA], moves: [{ ...PAIRS[BEA].moves[0], type: 'psychic' }] };
  const run = terrain => M.run(ctx({ pairs: { ...PAIRS, [BEA]: pair }, rules: [],
    field: { weather: 'rain', terrain }, actions: [{ slot: 1, key: 'm223' }] }));
  const clear = run('none'), normal = run('psychic'), ex = run('psychic+ex');
  assert.strictEqual(clear.final.field.terrain, null);
  assert.strictEqual(ex.final.field.weather.key, 'rain');
  assert.ok(Math.abs(normal.total / clear.total - 1.5) < 0.003);
  assert.ok(Math.abs(ex.total / clear.total - 3) < 0.003);
  assert.strictEqual(run('electric+ex').total, clear.total);
});

t('對手兩種減傷各自沿用關卡或手動開關，要害可穿透', () => {
  const run = (slot, key, field, crit = '0') => M.run(ctx({ leader: 'sabrina', rules: [], field, actions: [{ slot, key, crit }] }));
  for (const [slot, key, shield, other] of [[1, CROSS, 'oppPhysDR', 'oppSpecDR'], [2, 'm6185', 'oppSpecDR', 'oppPhysDR']]) {
    const stage = run(slot, key, {}), off = run(slot, key, { [shield]: false });
    assert.strictEqual(off.base[shield], true);
    assert.ok(Math.abs(stage.total / off.total - 2 / 3) < 0.003);
    assert.strictEqual(run(slot, key, { [other]: false }).total, stage.total);
    assert.strictEqual(run(slot, key, { [shield]: false }, '1').total, run(slot, key, { [shield]: true }, '1').total);
  }
});

t('舊存檔的開場效果絕佳提升保留到該拍組第一次打中弱點', () => {
  const attack = { slot: 1, key: 'm223' };
  const actions = [{ slot: 2, key: 'm409' }, { slot: 1, key: 'm8221' }, attack, attack];
  const run = seNext => M.run(ctx({ allies: [null, { seNext }], actions }));
  const off = run(false), on = run(true);
  assert.strictEqual(on.base.allies[1].seNext, false);
  assert.deepStrictEqual(on.steps.map(s => s.after.units[1].seNext), [true, true, false, false]);
  assert.ok(Math.abs(on.steps[2].dmg / off.steps[2].dmg - 1.5) < 0.003);
  assert.strictEqual(on.steps[3].dmg, off.steps[3].dmg);
});

t('每筆攻擊可沿用或指定該類增強；0 階可覆寫，後一筆照消耗結果計算', () => {
  const setup = { slot: 1, key: 'm8221' }; // 全體下次物理招式 +1 階
  const hit = { slot: 2, key: 'm409' };
  const run = boosts => M.run(ctx({ actions: [setup, { ...hit, boosts }, hit] })).steps;
  const auto = run(), zero = run({ phys: 0 }), ten = run({ phys: 10 });
  assert.strictEqual(auto[0].beforeBoosts, null);
  assert.strictEqual(auto[1].beforeBoosts.stages, auto[0].after.units[2].upNext.phys);
  assert.ok(auto[1].beforeBoosts.stages > 0);
  assert.ok(zero[1].dmg < auto[1].dmg && auto[1].dmg < ten[1].dmg);
  assert.strictEqual(ten[2].beforeBoosts.stages, 0);
  assert.strictEqual(ten[2].dmg, zero[2].dmg);
});

t('物理、特殊、拍組和極巨化攻擊只套用各自適用的增強', () => {
  for (const [slot, key, kind] of [[1, CROSS, 'phys'], [2, 'm6185', 'spec'], [1, 'sync', 'sync'], [1, 'max', 'max']]) {
    const run = boosts => M.run(ctx({ rules: [], actions: [{ slot, key, boosts }] })).steps[0];
    const base = run(), boosts = { phys: 10, spec: 10, sync: 10 };
    assert.strictEqual(base.beforeBoosts.kind, kind);
    if (kind === 'max') {
      assert.strictEqual(base.beforeBoosts.stages, null);
      assert.strictEqual(run(boosts).dmg, base.dmg);
    } else {
      assert.ok(run(boosts).dmg > base.dmg);
      delete boosts[kind];
      assert.strictEqual(run(boosts).dmg, base.dmg);
    }
  }
});

t('逐筆指定效果絕佳提升，打中弱點才消耗，也可指定這次沒有', () => {
  const pair = PAIRS[KORRINA];
  const neutralMove = { ...pair.moves[0], type: 'normal' };
  const run = last => M.run(ctx({ rules: [], pairs: { ...PAIRS, [KORRINA]: { ...pair, moves: [neutralMove, ...pair.moves.slice(1)] } },
    actions: [{ slot: 2, key: 'm409', boosts: { seNext: true } }, { slot: 1, key: 'm223' },
      { slot: 2, key: 'm6186', boosts: last }, { slot: 2, key: 'm6186' }] })).steps;
  const auto = run(), off = run({ seNext: false });
  assert.strictEqual(auto[0].after.units[2].seNext, true);
  assert.strictEqual(auto[2].beforeBoosts.seNext, true);
  assert.ok(auto[2].dmg > off[2].dmg);
  assert.strictEqual(auto[3].beforeBoosts.seNext, false);
  assert.strictEqual(auto[3].dmg, off[3].dmg);
});

t('對手開場調整：HP、不在場、抵抗、防禦下降無效', () => {
  const base = one();
  const r = one({ foes: { center: { hpPct: 50, rebuff: { fighting: -3 } }, right: { present: false }, left: { def: -2 } } });
  assert.ok(Math.abs(r.foes.center.startHp - r.foes.center.maxHp / 2) <= 1);
  assert.strictEqual(r.foes.right.present, false);
  assert.ok(!r.steps[0].hits.right);
  assert.ok(r.steps[0].hits.center.avg > base.steps[0].hits.center.avg);
  assert.ok(r.foes.left.defDropImmune);
  assert.strictEqual(r.steps[0].hits.left.avg, base.steps[0].hits.left.avg);
});

t('我方和場上的調整會改變傷害，要害可以一筆一筆指定', () => {
  const base = one();
  assert.ok(one({ allies: [null, { atk: 6 }, null] }).total > base.total);
  assert.ok(one({ field: { zone: 'fighting' } }).total > base.total);
  assert.deepStrictEqual(base.base.circles, []);
  assert.ok(Math.abs(one({ field: { circles: [{ region: '伽勒爾', cat: 'def', level: 2 }] } }).total / base.total - 1.15) < 0.002);
  assert.strictEqual(one({ field: { circles: [] } }).total, base.total);
  const hit = one({ actions: [{ slot: 1, key: CROSS, crit: '1' }] }), miss = one({ actions: [{ slot: 1, key: CROSS, crit: '0' }] });
  assert.ok(hit.total > miss.total);
  for (const result of [hit, miss]) {
    const center = result.steps[0].hits.center;
    assert.strictEqual(center.dealt, center.min);
    assert.ok(center.min < center.avg);
  }
  assert.ok(hit.steps[0].hits.center.min > miss.steps[0].hits.center.max);
  // 沒指定就當作沒擊中要害；舊存檔的 'auto'（以前的期望值）也一樣
  assert.strictEqual(base.total, miss.total);
  assert.strictEqual(one({ actions: [{ slot: 1, key: CROSS, crit: 'auto' }] }).total, miss.total);
});

t('攻擊可以一筆一筆指定沒命中：0 傷害、命中時的效果不觸發；必中的招式和拍組招式不會沒命中', () => {
  const ROCK = 'm6186'; // 可爾妮的碎岩・天破：命中率 100、打全體，命中時降防禦、我方下次物理招式威力增強
  const acts = R => M.actionsOf(R.units[2]).concat(M.actionsOf(R.units[1]));
  const flags = Object.fromEntries(acts(one()).map(o => [o.key + '@' + o.name, o.canMiss]));
  assert.strictEqual(flags['m6186@碎岩・天破'], true);
  assert.strictEqual(flags['m223@爆裂拳'], true);
  assert.strictEqual(flags[CROSS + '@剛強破壞之十字劈'], false);   // 必中
  assert.ok(Object.entries(flags).filter(([k]) => k.startsWith('sync@')).every(([, v]) => v === false));

  const landed = one({ actions: [{ slot: 2, key: ROCK }, { slot: 1, key: CROSS }] });
  const missed = one({ actions: [{ slot: 2, key: ROCK, miss: true }, { slot: 1, key: CROSS }] });
  const s0 = missed.steps[0];
  assert.strictEqual(s0.dmg, 0);
  for (const p of ['left', 'center', 'right']) assert.strictEqual(s0.hits[p].dealt, 0);
  assert.ok(landed.steps[0].dmg > 0);
  // 沒命中：不降防禦、不給下次物理增強，後面那一下比較痛不起來
  assert.ok(missed.steps[1].beforeBoosts.stages < landed.steps[1].beforeBoosts.stages);
  assert.ok(missed.steps[1].dmg < landed.steps[1].dmg);
  // 必中的招式勾了沒命中也照樣打中
  assert.strictEqual(one({ actions: [{ slot: 1, key: CROSS, miss: true }] }).total, one().total);
});

t('鬥陣照地區分開：同類不同地區同時存在、倍率相乘，不會合成更高等級', () => {
  const base = one();
  const both = one({ field: { circles: [{ region: '帕底亞', cat: 'phys', level: 2 }, { region: '卡洛斯', cat: 'phys', level: 1 }] } });
  assert.ok(Math.abs(both.total / base.total - 1.3 * 1.2) < 0.003, String(both.total / base.total));
  // 特殊鬥陣不影響物理招式
  assert.strictEqual(one({ field: { circles: [{ region: '卡洛斯', cat: 'spec', level: 3 }] } }).total, base.total);
  // 同地區同類只留後面那個
  const dup = one({ field: { circles: [{ region: '卡洛斯', cat: 'phys', level: 3 }, { region: '卡洛斯', cat: 'phys', level: 1 }] } });
  assert.ok(Math.abs(dup.total / base.total - 1.2) < 0.003, String(dup.total / base.total));
  assert.deepStrictEqual(Object.keys(dup.final.field.circles), ['kalos_phys']);
  // 不認得的地區或種類不算
  assert.strictEqual(one({ field: { circles: [{ region: '火星', cat: 'phys', level: 3 }, { region: '卡洛斯', cat: 'x', level: 3 }] } }).total, base.total);
});

t('換拍組時同步開場與出招前的鬥陣拍組數，移除後最低為 1 對', () => {
  const field = { circles: [{ region: '卡洛斯', cat: 'phys', level: 1 }] };
  const action = { slot: 1, key: CROSS, field: { circles: [{ region: '卡洛斯', cat: 'spec', level: 1 }] } };
  const plan = ctx({ field, actions: [action, { slot: 2 }] });
  const extra = require('../data/pairs/10003000008');
  plan.pairs = { ...PAIRS, [extra.id]: extra };
  plan.team[0] = { pairId: extra.id };
  M.run({ ...plan, refreshCircles: true });
  assert.strictEqual(field.circles[0].level, 2);
  assert.strictEqual(action.field.circles[0].level, 2);
  assert.strictEqual(plan.actions[1].field, undefined);
  plan.actions.unshift({ slot: 0, key: 'faint' });
  M.run({ ...plan, refreshCircles: true });
  assert.strictEqual(field.circles[0].level, 2);
  assert.strictEqual(action.field.circles[0].level, 1);
  plan.allies = [{ ko: true }];
  M.run({ ...plan, refreshCircles: true });
  assert.strictEqual(field.circles[0].level, 1);
  plan.team[0] = plan.team[2] = null;
  M.run({ ...plan, refreshCircles: true });
  assert.strictEqual(field.circles[0].level, 1);
  assert.strictEqual(action.field.circles[0].level, 1);
});

t('鬥陣的拍組數照那個時間點還在場的算：後面才退場的不影響開場和前面的行動', () => {
  const extra = require('../data/pairs/10003000008'), shoot = { slot: 1, key: 'm223', target: 'center' };
  const r = M.run(ctx({ pairs: { ...PAIRS, [extra.id]: extra }, team: [{ pairId: extra.id }, ...team().slice(1)], actions: [shoot, { slot: 0, key: 'faint' }, shoot] }));
  const met = i => M.meetAction({ k: 'circle', key: 'kalos_phys' }, r.steps[i], ['center'], r).field.circles[0].level;
  assert.deepStrictEqual([r.regionCount, r.steps[0].regionCount, r.steps[2].regionCount].map(n => n['卡洛斯']), [2, 2, 1]);
  assert.deepStrictEqual([met(0), met(2)], [2, 1]);   // 補上缺的條件時放的鬥陣也一樣
});

t('行動放出同地區同類的鬥陣時取代手動設定的，等級照隊伍裡這個地區的拍組數', () => {
  const r = M.run(ctx({ field: { circles: [{ region: '伽勒爾', cat: 'phys', level: 3 }] }, actions: [{ slot: 1, key: 'm8221' }] }));
  const c = r.final.field.circles;
  assert.deepStrictEqual(Object.keys(c), ['galar_phys']);
  assert.strictEqual(c.galar_phys.level, 1);   // 隊伍裡只有彩豆有伽勒爾標籤
  assert.strictEqual(r.regionCount['伽勒爾'], 1);
  assert.strictEqual(r.regionCount['卡洛斯'], 1);
  assert.strictEqual(r.regionCount['帕底亞'], 0);
  assert.ok(M.REGIONS.some(([k, zh]) => k === 'galar' && zh === '伽勒爾'));
});

const many = n => Array.from({ length: n }, () => ({ slot: 1, key: 'm223', target: 'center' }));

t('不算時間、計量槽每次都補滿：行動再多都算進合計', () => {
  const r = M.run(ctx({ tickets: 1, actions: many(40) }));
  assert.ok(r.steps.every(s => s.dmg > 0 && !('late' in s) && !('hitAt' in s)));
  assert.strictEqual(r.total, r.steps.reduce((a, s) => a + s.dmg, 0));
  assert.ok(!('elapsed' in r) && !('timeLimit' in r));
  assert.ok(r.steps.every(s => s.warn.every(w => !/計量槽|秒|模擬/.test(w))));
});

t('說明文字裡沒有「模擬」，也不列只跟計量槽有關的變化', () => {
  const tm = team(); tm[2].ex6 = true; tm[2].exRole = true;
  const base = M.run(ctx({ team: tm }));
  const actions = [];
  base.units.forEach((u, i) => { if (u) for (const o of M.actionsOf(u)) actions.push({ slot: i, key: o.key, target: 'center' }, { slot: i, key: o.key, target: 'center' }); });
  const r = M.run(ctx({ team: tm, actions }));
  const texts = r.steps.flatMap(s => s.warn.concat(s.events));
  assert.ok(texts.length > 20);
  assert.ok(texts.every(x => !/模擬/.test(x)));
  assert.ok(texts.every(x => !/計量槽/.test(x.replace(/^［[^］]*］/, ''))));
});

t('特殊規則可以自己選：沒填照這一輪，填了就照填的', () => {
  const base = one();   // 小剛額外對戰 4：A＋N＋S；彩豆的十字劈是物理、格鬥（效果絕佳）
  assert.deepStrictEqual(base.base.rules, ['A', 'N', 'S']);
  assert.strictEqual(one({ rules: ['A', 'N', 'S'] }).total, base.total);
  const none = one({ rules: [] });
  assert.ok(none.total > 0 && none.total < base.total);
  assert.deepStrictEqual(none.base.rules, ['A', 'N', 'S']);   // 「這一輪原本的規則」不受手動選的影響
  // 第 15 輪有三組規則，選第三組（B＋N＋S）：對手沒有陷入異常、妨害狀態就沒有傷害
  const third = one({ round: 15, ruleSet: 2 });
  assert.deepStrictEqual([third.base.rules, third.total], [['B', 'N', 'S'], 0]);
  // 效果絕佳＋50%：乘算時剛好是 1.5 倍
  const mul = one({ rules: ['S'], config: { seRuleMode: 'multiply' } });
  assert.ok(Math.abs(mul.total / none.total - 1.5) < 0.002, `乘算比值 ${mul.total / none.total}`);
  // 物理攻擊傷害０：這一輪沒有的規則也能加
  const p = one({ rules: ['P'] });
  assert.strictEqual(p.total, 0);
  assert.ok(/物理/.test(p.steps[0].hits.center.zero));
  // 非效果絕佳的傷害０：十字劈是效果絕佳，不受影響
  assert.strictEqual(one({ rules: ['E'] }).total, none.total);
});

t('對手不會自己行動，就算存檔的設定要對手出招', () => {
  const a = M.run(ctx({ actions: many(12) })), b = M.run(ctx({ actions: many(12), config: { foeActs: true, enemyMode: 'gauge' } }));
  assert.strictEqual(a.total, b.total);
  const foes = Object.values(b.foes).map(f => f.mon);
  assert.ok(b.steps.every(s => s.events.every(e => !foes.some(n => e.startsWith(n + '使出')))));
});

t('有時間長度的效果不會自己結束', () => {
  const tm = team(); tm[1].exRole = true;   // 彩豆的 EX 體系是場地型：第一次拍組招式前設定格鬥領域
  const r = M.run(ctx({ team: tm, actions: [{ slot: 1, key: 'sync', target: 'center' }].concat(many(30)) }));
  assert.ok(r.final.field.zone && r.final.field.zone.type === 'fighting');
});

t('空位和找不到的招式不會讓整串算不出來', () => {
  const r = M.run(ctx({ actions: [{ slot: 0, key: 'm1' }, { slot: 1, key: 'nope' }] }));
  assert.strictEqual(r.steps.length, 2);
  assert.strictEqual(r.steps[0].unit, null);
  assert.ok(r.steps[0].warn.length > 0);
});

t('逐筆對手狀態：本招生效、下一招沿用，再手動解除', () => {
  const attack = { slot: 1, key: 'm223', target: 'center' };
  const actions = [attack, { ...attack, foes: { center: { status: 'burn', brkPhys: true } } },
    attack, { ...attack, foes: { center: { status: '', brkPhys: false } } }];
  const steps = M.run(ctx({ actions })).steps;
  assert.ok(steps[1].hits.center.min > steps[0].hits.center.min);
  assert.strictEqual(steps[2].hits.center.min, steps[1].hits.center.min);
  assert.ok(steps[2].beforeFoes.center.status.includes('burn'));
  assert.ok(!steps[2].beforeFoes.left.brkPhys);
  assert.ok(!steps[3].after.enemies.center.status.includes('burn'));
  assert.strictEqual(steps[3].after.enemies.center.brk.phys, false);
});

t('行動可調整防禦、特防與個別屬性抵抗，下一筆可指定零階', () => {
  const attack = { slot: 1, key: 'm223', target: 'center' };
  const change = values => ({ ...attack, foes: { center: values } });
  const actions = [attack, change({ def: 3, spd: -2, rebuff: { fighting: 2 } }), change({ def: 0, rebuff: { fighting: 0 } })];
  const { steps, final } = M.run(ctx({ actions }));
  assert.ok(steps[1].hits.center.min < M.run(ctx({ actions: [attack, attack] })).steps[1].hits.center.min);
  assert.strictEqual(steps[1].activeStages.foes.center.def, 3);
  assert.strictEqual(steps[1].activeStages.foes.center.rebuff.fighting, 2);
  assert.strictEqual(steps[2].activeStages.foes.center.def, 0);
  assert.strictEqual(steps[2].activeStages.foes.center.spd, -2);
  assert.strictEqual(steps[2].beforeFoes.center.def, 3);
  assert.strictEqual(steps[2].beforeFoes.center.rebuff.fighting, 2);
  assert.strictEqual(final.enemies.center.stages.def, 0);
  assert.strictEqual(final.enemies.center.stages.spd, -2);
  assert.strictEqual(final.enemies.center.rebuff.fighting, 0);
});

t('對手的八項能力都能改：單筆改了會沿用、可以改回 0，開場也能設；超出範圍的值不套用', () => {
  const set = { atk: -6, def: 1, spa: -5, spd: -4, spe: -3, acc: -2, eva: 4, crit: 3 };
  const pick = foe => Object.fromEntries(Object.keys(set).map(k => [k, foe[k]])), all = n => pick(Object.fromEntries(Object.keys(set).map(k => [k, n])));
  const punch = center => ({ slot: 1, key: 'm223', target: 'center', ...(center && { foes: { center } }) });
  const { base, steps, final } = one({ actions: [punch(set), punch(), punch(all(0))] });
  assert.deepStrictEqual([base.foes.center, steps[0].beforeFoes.center, steps[1].beforeFoes.left].map(pick), [all(0), all(0), all(0)]);
  assert.deepStrictEqual([steps[0].activeStages.foes.center, steps[1].beforeFoes.center, steps[1].activeStages.foes.center].map(pick), [set, set, set]);
  assert.deepStrictEqual([steps[2].activeStages.foes.center, final.enemies.center.stages].map(pick), [all(0), all(0)]);
  const opening = one({ foes: { center: set }, actions: [punch()] });
  assert.deepStrictEqual([opening.base.foes.center, opening.steps[0].beforeFoes.center].map(pick), [all(0), set]);
  for (const bad of [{ ...all(7), crit: 4 }, { ...all(-7), crit: -1 }, all('3'), all(1.5), all(null), all(NaN)])
    assert.deepStrictEqual(pick(one({ actions: [punch(bad)] }).steps[0].activeStages.foes.center), all(0), JSON.stringify(bad));
  // 小剛的對手防禦不會下降，其他能力照改
  assert.deepStrictEqual(pick(one({ actions: [punch(all(-1))] }).steps[0].activeStages.foes.center), { ...all(-1), def: 0, crit: 0 });
});

t('出招前階段：照傷害當下的階段，奪走能力後攻擊的招式顯示奪走後的階段', () => {
  const MK = '10012100000';   // 美極套裝可爾妮＆瑪夏多，暗影偷盜（m672）奪走對手提高的能力後攻擊
  const pairs = { ...PAIRS, [MK]: require(path.join(root, 'data', 'pairs', MK + '.js')) };
  const steal = { slot: 1, key: 'm672', target: 'center', foes: { center: { def: 3 } } };
  const run = acts => M.run(ctx({ pairs, team: [null, { pairId: MK, level: 200, moveLevel: 5 }, null], actions: acts })).steps[0];
  const step = run([steal]);
  assert.strictEqual(step.activeStages.foes.center.def, 0);
  assert.strictEqual(step.activeStages.actor.def, 3);
  assert.strictEqual(step.dmg, run([{ ...steal, foes: { center: { def: 0 } } }]).dmg);
});

t('出招前階段：要害不計對手防禦提升和自己的攻擊下降，招式無視防禦提升也標出來', () => {
  const punch = over => M.run(ctx({ actions: [{ slot: 1, key: 'm223', target: 'center', foes: { center: { def: 3 } }, actor: { atk: -2 }, ...over }] })).steps[0].activeStages;
  const crit = punch({ crit: '1' });
  assert.strictEqual(crit.foes.center.def, 3);
  assert.deepStrictEqual(crit.ignored, { actor: { atk: '要害' }, foes: { center: { def: '要害' } } });
  assert.deepStrictEqual(punch({ crit: '0' }).ignored, { actor: {}, foes: {} });
  const BW = '10102900000';   // 白露（冠軍）＆畢力吉翁，聖劍（m533）無視對手提高的防禦
  const pairs = { ...PAIRS, [BW]: require(path.join(root, 'data', 'pairs', BW + '.js')) };
  const sword = M.run(ctx({ pairs, team: [null, { pairId: BW, level: 200, moveLevel: 5 }, null],
    actions: [{ slot: 1, key: 'm533', target: 'center', crit: '0', foes: { center: { def: 3 } } }] })).steps[0].activeStages;
  assert.deepStrictEqual(sword.ignored, { actor: {}, foes: { center: { def: '招式' } } });
});

t('清除異常或單項妨害時保留其他效果', () => {
  const step = center => ({ slot: 1, key: 'm8221', foes: { center } });
  const r = one({ foes: { center: { ailment: 'burn', trap: true, confusion: true } },
    actions: [step({ ailment: '' }), step({ confusion: false, ailment: 'poison' })] });
  assert.deepStrictEqual(r.steps[0].after.enemies.center.status.sort(), ['confusion', 'trap']);
  assert.deepStrictEqual(r.final.enemies.center.status.sort(), ['poison', 'trap']);
});

t('禁止替換、無法閃避：開場和逐筆都能設，規則「異常／妨害無效」也能設；無法閃避讓沒命中的攻擊照樣命中；我方的禁止替換扣 5 次寶可夢招式', () => {
  const punch = { slot: 1, key: 'm223', target: 'center' };   // 彩豆的爆裂拳：命中率 50
  const opening = one({ rules: ['I'], foes: { center: { restrained: true, noEvade: true, trap: true } } });
  assert.deepStrictEqual(opening.steps[0].beforeFoes.center.states.sort(), ['noEvade', 'restrained']);
  assert.deepStrictEqual(opening.steps[0].beforeFoes.center.status, []);
  const r = one({ rules: ['I'], actions: [{ ...punch, miss: true }, { ...punch, miss: true, foes: { center: { noEvade: true } } },
    { ...punch, miss: true, foes: { center: { noEvade: false } } }, punch] });
  assert.deepStrictEqual(r.steps.map(s => s.beforeFoes.center.states), [[], [], ['noEvade'], []]);
  assert.deepStrictEqual(r.steps.slice(0, 3).map(s => s.hits.center.zero), ['沒命中', null, '沒命中']);
  assert.ok(r.steps[1].warn.includes('大岩蛇無法閃避：「沒命中」對它不算，照樣命中'), r.steps[1].warn.join('｜'));
  const actor = one({ rules: [], actions: [{ ...punch, actor: { restrained: true } }, punch, punch, punch, punch, punch] });
  assert.deepStrictEqual(actor.steps.map(s => s.beforeActor.states), [[], ['restrained'], ['restrained'], ['restrained'], ['restrained'], []]);
  assert.deepStrictEqual(actor.steps.map(s => s.after.units[1].states), [['restrained'], ['restrained'], ['restrained'], ['restrained'], [], []]);   // 狀態時間軸照這個列
});

t('計量槽加速可在開場設定、逐招解除或重新開啟', () => {
  const attack = { slot: 1, key: 'm223' };
  const toggle = gaugeAccel => ({ ...attack, field: { gaugeAccel } });
  const r = one({ field: { gaugeAccel: true }, actions: [attack, toggle(false), attack, toggle(true), attack] });
  assert.deepStrictEqual(r.steps.map(s => s.beforeField.gaugeAccel), [true, true, false, false, true]);
});

t('場上狀態從該筆出招前生效，後續能沿用或解除', () => {
  const attack = { slot: 1, key: 'm223', target: 'center' };
  const field = { weather: 'rain', terrain: 'electric', zone: 'fighting+ex', syncBuff: 2, cheer: true,
    oppSpecDR: true, circles: [{ region: '伽勒爾', cat: 'phys', level: 1 }] };
  const r = one({ actions: [attack, { ...attack, field }, attack, { ...attack, field: { weather: 'none', circles: [], cheer: false } }, attack] });
  const baseline = one({ actions: [attack, attack] });
  assert.strictEqual(r.steps[0].dmg, baseline.steps[0].dmg);
  assert.ok(r.steps[1].dmg > baseline.steps[1].dmg);
  for (const [key, value] of Object.entries(field)) assert.deepStrictEqual(r.steps[2].beforeField[key], value);
  assert.strictEqual(r.steps[4].beforeField.weather, 'none');
  assert.deepStrictEqual(r.steps[4].beforeField.circles, []);
  assert.strictEqual(r.steps[4].beforeField.cheer, false);
});

t('對手氣魄提高：開場預設關，整場或單筆打開後生效，單筆改的會沿用到後面', () => {
  const pair = require('../data/pairs/10243000000.js');
  const run = (field, actionFields) => M.run(ctx({ pairs: { [pair.id]: pair }, rules: [], field, team: [{ pairId: pair.id, level: 200, moveLevel: 5, grid: [] }, null, null],
    actions: actionFields.map(f => ({ slot: 0, key: 'm781', target: 'center', ...(f && { field: f }) })) }));
  const off = run({}, [null, { oppSyncBuff: true }, null, { oppSyncBuff: false }]);
  assert.strictEqual(off.base.oppSyncBuff, false);
  assert.deepStrictEqual(off.steps.map(s => s.beforeField.oppSyncBuff), [false, false, true, true]);   // 改動前的狀態
  const avg = r => r.steps.map(s => s.hits.center.avg);
  assert.ok(Math.abs(avg(off)[1] / avg(off)[0] - 1.5) < 0.01);
  assert.ok(Math.abs(avg(off)[2] / avg(off)[0] - 1.5) < 0.01);
  assert.strictEqual(avg(off)[3], avg(off)[0]);
  assert.strictEqual(avg(run({ oppSyncBuff: true }, [null]))[0], avg(off)[1]);
});

t('逐筆我方狀態：覆寫影響傷害、依拍組沿用，也可清除', () => {
  const attack = { slot: 1, key: CROSS };
  const calc = actor => M.run(ctx({ rules: [], actions: [
    { ...attack, actor }, { slot: 2, key: 'm6185' }, attack, { ...attack, actor: { ailment: '' } },
  ] })).steps;
  const normal = calc({ atk: 6 }), burned = calc({ atk: 6, ailment: 'burn' });
  assert.ok(burned[0].dmg < normal[0].dmg);
  assert.ok(!burned[0].beforeActor.status.includes('burn'));
  assert.ok(!burned[1].beforeActor.status.includes('burn'));
  assert.strictEqual(burned[0].activeStages.actor.atk, 6);
  assert.strictEqual(burned[2].beforeActor.stages.atk, 6);
  assert.ok(burned[2].beforeActor.status.includes('burn'));
  assert.ok(burned[2].dmg < normal[2].dmg);
  assert.strictEqual(burned[3].dmg, normal[3].dmg);
});

t('開場太晶化：拍組招式後才太晶化的拍組可以手動先太晶化，不用開拍組招式', () => {
  const JULIANA = '10286400000', KIMONO = '10286800000';
  const pairs = { [JULIANA]: require(path.join(root, 'data', 'pairs', JULIANA + '.js')), [KIMONO]: require(path.join(root, 'data', 'pairs', KIMONO + '.js')) };
  const calc = allies => M.run({ gym: G, pairs, leader: 'brock', round: 7, tickets: 3, config: {}, rules: [], allies,
    team: [{ pairId: JULIANA, level: 200, moveLevel: 5 }, { pairId: KIMONO, level: 200, moveLevel: 5 }, null], actions: [{ slot: 0, key: 'm4051' }] });
  const plain = calc([]);
  assert.deepStrictEqual([plain.base.allies[0].canTera, plain.base.allies[0].tera], [true, false]);
  assert.strictEqual(plain.base.allies[1].tera, true); // 小春（輕便和服）一上場就太晶化，不需要開關
  assert.strictEqual(plain.steps[0].dmg, 0); // 還沒太晶化，太晶爆發用不了
  const tera = calc([{ tera: true }]);
  assert.strictEqual(tera.units[0].tera, true);
  assert.strictEqual(tera.base.allies[0].tera, false); // 開場值不變，畫面才知道這是手動改的
  assert.ok(tera.steps[0].dmg > 0);
});

t('行動中太晶化：某一筆行動前手動太晶化，從那一筆起都是太晶化', () => {
  const JULIANA = '10286400000';
  const pairs = { [JULIANA]: require(path.join(root, 'data', 'pairs', JULIANA + '.js')) };
  const burst = { slot: 0, key: 'm4051' };
  const steps = M.run({ gym: G, pairs, leader: 'brock', round: 7, tickets: 3, config: {}, rules: [],
    team: [{ pairId: JULIANA, level: 200, moveLevel: 5 }, null, null],
    actions: [burst, { slot: 0, key: 'm904', actor: { tera: true } }, burst] }).steps;
  assert.deepStrictEqual(steps.map(s => [s.beforeActor.canTera, s.beforeActor.tera]), [[true, false], [true, false], [true, true]]);
  assert.strictEqual(steps[0].dmg, 0);
  assert.ok(steps[2].dmg > 0);
});

t('開場超級進化：有超級進化的拍組可以手動先超級進化，上場時的效果再發揮一次', () => {
  const calc = allies => M.run(ctx({ rules: [], allies, actions: [{ slot: 2, key: 'm409' }] }));
  const plain = calc([]);
  assert.deepStrictEqual([plain.base.allies[2].canMega, plain.base.allies[2].mega], [true, false]);
  assert.strictEqual(plain.base.allies[1].canMega, false); // 彩豆沒有超級進化
  const mega = calc([{}, {}, { mega: true }]);
  assert.strictEqual(mega.units[2].mega, true);
  assert.strictEqual(mega.base.allies[2].mega, false); // 開場值不變，畫面才知道這是手動改的
  // 登場時物理／特殊增強Ｇ1 再發揮一次：下次物理招式威力增強 1 → 2
  assert.deepStrictEqual([plain.steps[0].beforeBoosts.stages, mega.steps[0].beforeBoosts.stages], [1, 2]);
  assert.ok(mega.steps[0].dmg > plain.steps[0].dmg);
  // 開場就瀕死的不會超級進化
  assert.strictEqual(calc([{}, {}, { mega: true, ko: true }]).units[2].mega, false);
});

t('每一筆記下招式打出當下是不是超級進化、太晶化', () => {
  const forms = r => r.steps.map(s => [s.mega, s.tera]);
  const drain = { slot: 2, key: 'm409' }, sync = { slot: 2, key: 'sync' };
  // 超級進化在拍組招式打出去之前發生，所以那一筆就算
  assert.deepStrictEqual(forms(M.run(ctx({ rules: [], actions: [drain, sync, drain] }))), [[false, false], [true, false], [true, false]]);
  assert.deepStrictEqual(forms(M.run(ctx({ rules: [], actions: [{ ...drain, actor: { mega: true } }] }))), [[true, false]]);
  const tera = id => forms(M.run({ gym: G, pairs: { [id]: require(path.join(root, 'data', 'pairs', id + '.js')) }, leader: 'brock', round: 7, tickets: 3, config: {}, rules: [],
    team: [{ pairId: id, level: 200, moveLevel: 5 }, null, null], actions: [{ slot: 0, key: 'sync' }, { slot: 0, key: 'sync' }, { slot: 0, key: 'faint' }] }));
  assert.deepStrictEqual(tera('10286400000'), [[false, true], [false, true], [false, true]]);   // 小春（2026週年慶）：拍組招式打出去之前太晶化
  assert.deepStrictEqual(tera('10287400000'), [[false, false], [false, true], [false, true]]);  // 小青（2026週年慶）：打完才太晶化，第二次才算
});

t('開場就超級進化、太晶化的拍組記在 startForms', () => {
  const start = allies => M.run(ctx({ rules: [], allies, actions: [] })).startForms[2];
  assert.deepStrictEqual(start([]), { mega: false, tera: false });
  assert.deepStrictEqual(start([{}, {}, { mega: true }]), { mega: true, tera: false });
  assert.deepStrictEqual(start([{}, {}, { mega: true, ko: true }]), { mega: false, tera: false });
});

t('行動中超級進化：某一筆行動前手動超級進化，之後的拍組招式不會再超級進化一次', () => {
  const drain = { slot: 2, key: 'm409' };
  const steps = M.run(ctx({ rules: [], actions: [drain, { ...drain, actor: { mega: true } }, { slot: 2, key: 'sync' }, drain] })).steps;
  assert.deepStrictEqual(steps.map(s => [s.beforeActor.canMega, s.beforeActor.mega]), [[true, false], [true, false], [true, true], [true, true]]);
  assert.ok(steps[1].dmg > steps[0].dmg);
  assert.ok(steps[1].events.includes('阿爾套裝可爾妮超級進化'));
  assert.ok(steps[1].events.some(x => /登場時物理/.test(x))); // 再發揮一次的上場時效果也列在這一筆
  assert.ok(!steps[2].events.some(x => /超級進化|登場時物理/.test(x)));
});

t('傷害挑戰依弱點與在場數計算，門票及道館規則不套用', () => {
  const challenge = (count, weak, def = 83) => one({ mode: 'challenge', challenge: { count, weak, def, spd: 83 },
    rules: ['P'], cheer: true, foes: { center: { present: false } } });
  const single = challenge(1, 'fighting'), triple = challenge(3, 'fighting');
  assert.deepStrictEqual(Object.keys(single.steps[0].hits), ['center']);
  assert.strictEqual(Object.keys(triple.steps[0].hits).length, 3);
  assert.strictEqual(single.foes.center.hp, Infinity);
  assert.strictEqual(single.base.syncBuff, 0);
  assert.strictEqual(single.base.cheer, false);
  assert.ok(single.total > challenge(1, 'fighting', 166).total);
  assert.ok(triple.total > 0);
  assert.strictEqual(challenge(3, 'fire').total, 0);
});

t('傷害挑戰：特殊規則接到引擎；防禦和特防的下降抗性都是 5', () => {
  const run = (key, challenge, foe) => M.run(ctx({ mode: 'challenge', challenge: { count: 1, weak: 'fighting', def: 83, spd: 83, ...challenge },
    foes: { center: foe || {} }, actions: [{ slot: key === CROSS ? 1 : 2, key }] }));
  const AURA = 'm6185';   // 可爾妮的特殊招式
  const plain = run(CROSS, {});
  const ruled = run(CROSS, { rule: 'P80' });
  assert.deepStrictEqual(ruled.base.rules, ['E', 'P80']);
  assert.ok(Math.abs(ruled.total - plain.total * 0.2) <= 1, `${ruled.total} vs ${plain.total}`);
  assert.strictEqual(run(CROSS, { rule: 'A80' }).total, plain.total);
  // 防禦 −6：抗性 5 是 83 → 64（×1.30），沒有抗性是 83 → 45（×1.84）
  const defDrop = run(CROSS, {}, { def: -6 }).total / plain.total;
  assert.ok(defDrop > 1.25 && defDrop < 1.35, String(defDrop));
  const spBase = run(AURA, {}).total;
  const spdDrop = run(AURA, {}, { spd: -6 }).total / spBase;
  assert.ok(spdDrop > 1.25 && spdDrop < 1.35, String(spdDrop));
});

t('傷害挑戰可以加道館對戰的聲援：加的和道館一樣多，也能逐筆改，和道館對戰的分開存；激鬥訓練和塔照樣不算', () => {
  const hit = { slot: 1, key: CROSS, target: 'center' }, away = { present: false };
  const challenge = { count: 1, weak: 'fighting', def: 83, spd: 83 }, cheered = { ...challenge, cheer: true };
  // 同樣的對手（防禦 83、氣魄 0、只有命中弱點才有傷害）：有沒有聲援都和道館對戰的數字相同
  const gym = cheer => one({ rules: ['E'], cheer, field: { syncBuff: 0 }, foes: { left: away, right: away } });
  const plain = one({ mode: 'challenge', challenge, cheer: true }), boosted = one({ mode: 'challenge', challenge: cheered });
  assert.deepStrictEqual([plain.total, boosted.total], [gym(false).total, gym(true).total]);
  assert.ok(boosted.total > plain.total);
  assert.deepStrictEqual([plain.base.cheer, boosted.base.cheer], [false, true]);
  // 逐筆打開、解除：從那一筆起沿用到後面，只看這個模式自己的那一項
  const actions = [hit, { ...hit, field: { challengeCheer: true, cheer: false } }, hit, { ...hit, field: { challengeCheer: false, cheer: true } }, hit];
  const cheers = over => one({ actions, ...over }).steps.map(s => s.hits.center.analysis.additive.some(x => x.startsWith('聲援')));
  assert.deepStrictEqual(cheers({ mode: 'challenge', challenge }), [false, true, true, false, false]);
  assert.deepStrictEqual(cheers({ mode: 'challenge', challenge: cheered }), [true, true, true, false, false]);
  assert.deepStrictEqual(cheers({ challenge: cheered }), [false, false, false, true, true]);
  // 激鬥訓練、塔：別的模式勾過的都不算
  const none = [false, false, false, false, false];
  assert.deepStrictEqual(cheers({ mode: 'sparring', sparringStage: 'tierno', cheer: true, challenge: cheered }), none);
  assert.deepStrictEqual(cheers({ mode: 'tower', towerStage: require('../data/pasio-towers').stage('bug', 40), cheer: true, challenge: cheered }), none);
});

t('傷害挑戰可以加規則「效果絕佳的傷害＋50%」：和道館對戰有這條規則時一樣多（加算、乘算、連同聲援和傷害激鬥規則都是）；激鬥訓練、塔和道館對戰自己的規則不受影響', () => {
  const away = { present: false }, challenge = { count: 1, weak: 'fighting', def: 83, spd: 83 };
  for (const cheer of [false, true]) for (const seRuleMode of ['additive', 'multiply']) for (const rule of ['', 'P80']) {
    const gym = se => one({ rules: ['E', rule, se].filter(Boolean), cheer, config: { seRuleMode }, field: { syncBuff: 0 }, foes: { left: away, right: away } }).total;
    const calc = seRule => one({ mode: 'challenge', challenge: { ...challenge, rule, cheer, seRule }, config: { seRuleMode } }).total;
    const label = [cheer, seRuleMode, rule].join();
    assert.deepStrictEqual([calc(undefined), calc(true)], [gym(), gym('S')], label);
    assert.ok(calc(true) > calc(false), label);
  }
  const on = { ...challenge, seRule: true };
  for (const other of [{ mode: 'sparring', sparringStage: 'tierno' }, { mode: 'tower', towerStage: require('../data/pasio-towers').stage('bug', 40) }, { mode: 'gym', round: 1 }]) {   // 第 1 輪沒有這條規則
    assert.deepStrictEqual(one({ ...other, challenge: on }), one({ ...other, challenge }), other.mode);
  }
});

t('行動前指定隊友瀕死會觸發火夏的被動，每次重算都從原隊伍開始', () => {
  const arezu = require('../data/pairs/10312400000');
  const input = ctx({ pairs: { ...PAIRS, [arezu.id]: arezu },
    team: [{ pairId: arezu.id }, { pairId: BEA }, null],
    allies: [{}, { ko: true }, {}], actions: [{ slot: 1, key: CROSS }] });
  const result = M.run(input);
  assert.strictEqual(result.units[0].lastSurvivor, true);
  assert.strictEqual(result.final.units[0].upNext.phys, 10);
  assert.strictEqual(result.steps[0].dmg, 0);
  input.allies[1].ko = false;
  assert.strictEqual(M.run(input).units[0].lastSurvivor, false);
});

t('鎮魂之掃墓可直接試算，開放條件只在尚未達成時提示', () => {
  const pair = require('../data/pairs/10312400000');
  const input = ctx({ round: 1, rules: [], pairs: { [pair.id]: pair }, team: [{ pairId: pair.id }, null, null],
    actions: [{ slot: 0, key: 'm6210' }] });
  const preview = M.run(input).steps[0];
  assert.ok(preview.dmg > 0);
  assert.match(String(preview.warn), /超強！爆強！/);
  const sim = E.createBattle(input);
  const blocked = E.act(sim, { slot: 0, kind: 'move', moveId: 6210 });
  assert.match(String(blocked.warn), /尚未開放/);
  assert.strictEqual(blocked.hits.length, 0);
  input.actions.unshift({ slot: 0, key: 'm13124' });
  const unlocked = M.run(input).steps[1];
  assert.ok(unlocked.dmg > 0);
  assert.doesNotMatch(String(unlocked.warn), /尚未開放/);
});

t('行動中瀕死退場：之後的招式吃到火夏的被動，前面的行動不受影響', () => {
  const arezu = require('../data/pairs/10312400000');
  const BALL = 'm247';
  const input = ctx({ round: 1, rules: [], pairs: { ...PAIRS, [arezu.id]: arezu },
    team: [{ pairId: arezu.id }, { pairId: BEA }, { pairId: KORRINA }],
    actions: [{ slot: 1, key: CROSS }, { slot: 0, key: BALL }, { slot: 1, key: 'faint' }, { slot: 0, key: BALL },
      { slot: 2, key: 'faint' }, { slot: 0, key: BALL }, { slot: 1, key: CROSS }] });
  const r = M.run(input), s = r.steps;
  // 彩豆第 3 筆才退場：第 1 筆照常行動，選單也照當下列出招式
  assert.ok(s[0].dmg > 0);
  assert.ok(s[0].opts.some(o => o.key === CROSS));
  assert.deepStrictEqual(s[0].alive, [true, true, true]);
  assert.strictEqual(s[2].opt.kind, 'faint');
  assert.ok(s[2].events.some(e => /陷入瀕死/.test(e)));
  // 第一個隊友退場：下次特殊增強 +10；第二個退場：只剩火夏，能力和威力再加成
  assert.ok(s[3].dmg > s[1].dmg, `${s[3].dmg} > ${s[1].dmg}`);
  assert.ok(s[5].dmg > s[3].dmg, `${s[5].dmg} > ${s[3].dmg}`);
  assert.deepStrictEqual(s[5].alive, [true, false, false]);
  assert.strictEqual(r.units[0].lastSurvivor, true);
  // 卡片上的能力值照開場：行動中才只剩自己的加成不算，開場就只剩自己的，之後退場也還在
  const start = (allies, actions) => M.run({ ...input, allies, actions }).startStats[0], alone = [{}, { ko: true }, { ko: true }];
  assert.deepStrictEqual(r.startStats[0], start([], []));
  assert.ok(start(alone, []).atk > r.startStats[0].atk);
  assert.deepStrictEqual(start(alone, [{ slot: 0, key: 'faint' }]), start(alone, []));
  // 已退場的拍組不能再行動
  assert.strictEqual(s[6].opt, null);
  assert.strictEqual(s[6].dmg, 0);
  assert.match(String(s[6].warn), /瀕死/);
  // 開場就勾瀕死的不會再退場一次，也不會多觸發被動
  input.allies = [{}, { ko: true }, {}];
  input.actions = [{ slot: 1, key: 'faint' }, { slot: 0, key: BALL }];
  const again = M.run(input);
  assert.strictEqual(again.steps[0].opt, null);
  assert.match(String(again.steps[0].warn), /瀕死/);
  input.actions = [{ slot: 0, key: BALL }];
  assert.strictEqual(again.steps[1].dmg, M.run(input).steps[0].dmg);
});

const towers = require('../data/pasio-towers.js');
t('帕希歐塔每層載入三個有獨立弱點及有限 HP 的對手', () => {
  assert.strictEqual(Object.keys(towers.types).length, 18);
  for (const type of Object.keys(towers.types)) {
    assert.strictEqual(towers.types[type].length, 40);
    for (let floor = 1; floor <= 40; floor++) {
      const r = M.run(ctx({ mode: 'tower', towerStage: towers.stage(type, floor), team: [null, null, null] }));
      for (const foe of Object.values(r.foes)) {
        assert.ok(E.TYPE_ZH[foe.weak] && foe.mon && Number.isFinite(foe.maxHp) && foe.maxHp > 0);
        assert.ok(foe.def > 0 && foe.spd > 0);
      }
    }
  }
});

t('換層後使用塔的傷害規則、弱點及 HP，忽略道館門票和聲援', () => {
  const run = floor => one({ mode: 'tower', towerStage: towers.stage('bug', floor), rules: ['E'], cheer: true });
  const r = run(32);
  assert.deepStrictEqual(r.base.rules, ['A']);
  assert.deepStrictEqual(['left','center','right'].map(p => r.foes[p].weak), ['poison','dark','ghost']);
  assert.strictEqual(r.base.syncBuff, 0);
  assert.strictEqual(r.base.cheer, false);
  assert.ok(r.total > 0);
  assert.strictEqual(run(33).total, 0);
  assert.strictEqual(run(34).foes.right.maxHp, 1246350);
  assert.strictEqual(run(31).foes.center.maxHp, 378);
});

t('帕希歐塔：對手防禦和特防的下降抗性都是 5（−6 階 ×1.25～×1.35）；各層隊伍自己的開場狀態照樣套用', () => {
  const at = (floor, slot, key, foe) => M.run(ctx({ mode: 'tower', towerStage: towers.stage('fire', floor), foes: { center: foe || {} }, actions: [{ slot, key }] }));
  for (const [slot, key, stat] of [[1, CROSS, 'def'], [2, 'm6185', 'spd']]) {   // 彩豆的物理招式、可爾妮的特殊招式
    const center = foe => at(20, slot, key, foe).steps[0].hits.center.avg;
    const drop = center({ [stat]: -6 }) / center();
    assert.ok(drop > 1.25 && drop < 1.35, `${stat} ${drop}`);
  }
  const opening = floor => { const { oppPhysDR, oppSpecDR, weather } = at(floor, 1, CROSS).base; return [oppPhysDR, oppSpecDR, weather]; };
  assert.deepStrictEqual([2, 16, 17, 20].map(opening), [[true, false, 'none'], [false, false, 'sandstorm'], [false, true, 'none'], [false, false, 'none']]);
});

// 第四、第五、第六支校正影片（2027-01-02，毒塔第 38 層，也慈＋阿爾套裝也慈＋烏羽，烏羽沒有點石盤；第六支是第 34 層，烏羽點了中間六格）：傷害數字都要在計算機列出的 11 段亂數裡。
// 每一筆是 [拍組, 招式, [左, 中央, 右]（沒打到是 null）, 照影片手動設定的狀態]；時間到了才結束的狀態和對手自己的行動，計算頁不會自己算
const [L, C, R] = [0, 1, 2], allFoes = foe => Object.fromEntries(M.POS.map(p => [p, foe]));
function poisonTower(log, { floor = 38, corbeauGrid = [], gearPct = 12 } = {}) {
  const GEETA = '10295000000', ARC = '10295900000', CORBEAU = '10369000000';
  const cells = (base, ...list) => list.map(n => base + n);
  const gear = { gearPct, extra: { hp: 75, atk: 65, spa: 80, spd: 20, spe: 25 }, lucky: 'critStrike2', ex6: true };   // 對手中毒 5%、異常狀態 4%、領域 3%
  const team = [
    { pairId: GEETA, level: 200, moveLevel: 4, exRole: true, ...gear,
      grid: [...cells(1029500000, 0, 1, 2, 3, 4, 5, 7, 9, 10, 11, 12, 13, 26, 38, 39, 40, 43, 45, 46, 47), 1800102551] },
    { pairId: ARC, level: 200, moveLevel: 5, exRole: true, ...gear,
      grid: cells(1029590000, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 18, 19, 31, 32, 33, 34, 35, 39, 48, 49) },
    { pairId: CORBEAU, level: 180, moveLevel: 1, ...gear, grid: corbeauGrid }];
  return M.run({ mode: 'tower', towerStage: towers.stage('poison', floor), team, config: {},
    pairs: Object.fromEntries([GEETA, ARC, CORBEAU].map(id => [id, require(`../data/pairs/${id}.js`)])),
    actions: log.map(([slot, key, , state]) => ({ slot, key, crit: '1', target: 'center', ...state })) }).steps;
}
// 比對影片的數字，回傳 [對了幾個, 不在亂數裡的]；flinched：打在畏縮中的對手身上的數字，「對手妨害時招式威力提升4％」也生效
function matchRecording(log, { flinched = [], ...setup } = {}) {
  const steps = poisonTower(log, setup), boosted = poisonTower(log, { ...setup, gearPct: 16 }), wrong = [];
  let right = 0;
  log.forEach(([, key, seen], i) => seen?.forEach((damage, k) => {
    if (damage == null) return;
    const hit = (flinched.includes(damage) ? boosted : steps)[i].hits[M.POS[k]], rolls = hit.zero ? [0] : hit.analysis.per;
    if (rolls.includes(damage)) right++;
    else wrong.push(`第 ${i + 1} 筆 ${key} ${M.POS[k]}：${damage} 不在 ${rolls[0]}～${rolls.at(-1)}`);
  }));
  return [right, wrong];
}

t('帕希歐塔：第四支校正影片的 60 個傷害數字都在 11 段亂數裡', () => {
  const log = [
    [R, 'm398', [null, 6078, null]],
    [C, 'm6205', [1791, 1666, 1719]],
    [L, 'm866', [5065, 4605, 4963]],
    [R, 'm398', [null, 6750, null]],
    [C, 'm6205', [1970, 2097, 1949]],
    [L, 'm866', [7511, 7915, 7269]],   // 上一次晶光轉轉打中三隻：下次物理招式威力增強 +3
    [R, 'm398', [null, 7559, null]],
    [C, 'm19000'],
    [C, 'sync', [null, 6269, null]],
    [R, 'm398', [null, 21479, null]],
    [L, 'm157', [16387, 7702, 7456]],
    [C, 'm12959'],
    [R, 'm398', [null, 16554, null], { field: { oppPhysDR: true } }],   // 對手的反射屏障，要害可以無視
    [L, 'm866', [18725, 16961, 16961]],
    [C, 'm12959'],
    [R, 'm398', [null, 16554, null]],
    [L, 'm866', [18079, 17707, 16775]],
    [L, 'sync', [55744, 60592, 59986]],
    [R, 'm8215'],
    [C, 'm12959', null, { field: { oppPhysDR: false } }],
    [L, 'm866', [33566, 34312, 36177]],
    [C, 'm19000'],
    [R, 'sync', [null, 17837, null], { foes: allFoes({ def: -2 }) }],   // 對手提高了自己的防禦
    [C, 'm6205', [31527, 30877, 30227]],
    [L, 'm157', [null, 11101, 10860]],   // 左邊沒打中，所以下面只有 2＋2 階
    [R, 'm6257', [112787, 105881, 107032]],
    [C, 'm6206', [null, 0, null]],   // 這一層的規則：特殊攻擊傷害 0
    [L, 'm6049', [133614, 204641, 130801], { boosts: { phys: 4 } }],
    [R, 'm6257', [191816, 297107, 187646]],
    [C, 'm6205', [40165, 56559, 38935], { field: { circles: [] } }],   // 鬥陣到期
    [C, 'faint'],
    [R, 'sync', [null, 28997, null]],
    [L, 'm6049', [109206, 111529, 116176], { foes: { center: { brkPhys: false } } }],   // 爆擊狀態到期；阿爾套裝也慈瀕死後，劇毒神話還在
    [R, 'm8215'],
    [L, 'faint'],
    [R, 'm6257', [170272, 172163, 189191]],   // 只剩烏羽：帕底亞的先驅、劇毒神話都還在
  ];
  assert.deepStrictEqual(matchRecording(log, { flinched: [18725] }), [60, []]);
});

t('帕希歐塔：第五支校正影片（同一隊、同一層的另一場）的 70 個傷害數字都在 11 段亂數裡', () => {
  // 重新開始之前的那一場
  assert.deepStrictEqual(matchRecording([[R, 'm398', [null, 5768, null]], [L, 'm157', [3450, 1653, 1653]]]), [4, []]);
  assert.deepStrictEqual(matchRecording([
    [C, 'm12959'],
    [R, 'm398', [null, 5830, null]],
    [C, 'm12959'],
    [R, 'm398', [null, 6078, null]],
    [C, 'sync', [null, 9363, null]],
    [R, 'm398', [null, 15717, null]],
    [L, 'm157', [9104, 4360, 4648]],
    [C, 'm6205', [10034, 10563, 9929]],
    [R, 'm398', [null, 15916, null]],
    [L, 'm866', [16311, 17552, 16843]],
    [C, 'm19000'],
    [R, 'm398', [null, 16424, null]],
    [L, 'm866', [15956, 17729, 17375]],
    [C, 'm6205', [8531, 8180, 7916]],
    [R, 'm398', [null, 16198, null]],
    [L, 'sync', [59380, 55138, 56350]],
    [R, 'm8215'],
    [C, 'm6205', [21697, 20341, 21697]],
    [R, 'm6257', [84158, 80792, 77425]],
    [L, 'm6049', [137745, 140557, 140557]],
    [C, 'm6206', [null, 0, null]],
    [R, 'sync', [null, 35988, null], { foes: allFoes({ def: -4 }) }],   // 對手的防禦強化Ｇ
    [L, 'm6049', [135325, 214141, 141273]],
    [C, 'm6205', [49182, 67871, 46722]],
    [R, 'm6257', [189731, 306489, 198071]],
    [L, 'm12950', null, { ally: R }],
    [C, 'm6206', [null, 0, null]],
    [R, 'm8215'],
    [L, 'm866', [86574, 88436, 83781], { foes: { center: { brkPhys: false } } }],   // 爆擊狀態到期；毒液衝擊・神蝕只有首次會讓對手陷入
    [C, 'm19000'],
    [R, 'm6257', [302165, 302165, 308806]],
    [R, 'sync', [null, 47278, null]],
    [C, 'm6206', [null, 0, null]],
    [L, 'm866', [97500, 91530, 94515]],
    [R, 'm398', [null, 101190, null]],
    [C, 'm6206', [null, 0, null]],
    [L, 'm866', [98495, 94515, 98495]],
    [C, 'faint'],
    [R, 'm398', [null, 102302, null]],   // 阿爾套裝也慈瀕死後，劇毒神話還在
    [L, 'm866', [60845, 62126, 58283], { field: { circles: [] } }],   // 鬥陣到期
  ]), [66, []]);
});

t('帕希歐塔：第六支校正影片（第 34 層，烏羽點了中間六格）的 67 個傷害數字都在 11 段亂數裡', () => {
  const setup = { floor: 34, corbeauGrid: [0, 1, 2, 3, 4, 5].map(n => 1036900000 + n) };
  // 重新開始之前的那一場
  assert.deepStrictEqual(matchRecording([[C, 'm12959'], [R, 'm398', [null, 5866, null]]], setup), [1, []]);
  assert.deepStrictEqual(matchRecording([
    [C, 'm12959'],
    [R, 'm398', [null, 6058, null]],
    [C, 'm12959'],
    [R, 'm398', [null, 5994, null]],
    [C, 'sync', [null, 8963, null]],
    [R, 'm398', [null, 16870, null]],
    [L, 'm157', [4551, 8812, 4648]],
    [C, 'm6205', [10246, 9819, 10459]],
    [R, 'm398', [null, 16195, null]],
    [L, 'm157', [5866, 12243, 5866]],
    [C, 'm6205', [7062, 7513, 7547], { foes: allFoes({ def: 0 }) }],   // 對手的防禦強化Ｇ
    [L, 'm157', [6249, 12371, 5930]],
    [R, 'm8215'],
    [L, 'sync', [64322, 64322, 65014]],
    [C, 'm6206', [null, 0, null]],
    [R, 'm6257', [94596, 144850, 89669]],
    [L, 'm6049', [149258, 221427, 154179]],
    [C, 'm6206', [null, 0, null]],
    [R, 'm398', [null, 94340, null]],
    [L, 'm12950', null, { ally: R }],
    [R, 'm8215'],
    [C, 'm6206', [null, 0, null]],
    [R, 'sync', [null, 38090, null]],
    [L, 'm6049', [189510, 189510, 199484], { foes: { center: { brkPhys: false } } }],   // 爆擊狀態到期
    [C, 'm6205', [106798, 98080, 104619]],
    [R, 'm6257', [324442, 324442, 341518]],
    [L, 'm157', [11956, 35868, 11447]],
    [C, 'm6206', [null, 0, null]],
    [R, 'm398', [null, 88227, null]],
    [L, 'm157', [14613, 28293, 15390]],
    [C, 'm19000'],
    [R, 'm6257', [126336, 119465, 121127], { field: { circles: [] } }],   // 鬥陣到期
    [R, 'sync', [null, 36874, null]],
    [C, 'm6205', [44100, 46523, 44585]],
    [L, 'm866', [68762, 64637, 63949]],
    [R, 'm398', [null, 78981, null], { foes: { right: { fallen: true } } }],   // 加上劇毒扣的血，右邊已經倒下
    [C, 'm6205', [41845, 44120, null]],   // 只剩兩隻：×0.667
    [L, 'm157', [null, 49464, null], { foes: { left: { fallen: true } } }],   // 只剩中央：×1
    [R, 'm398', [null, 78191, null]],
  ], { ...setup, flinched: [7547, 126336, 121127] }), [66, []]);
});

t('這一筆之前已倒下的對手：不再被打到，全體招式照剩下幾隻分攤，選牠當目標的改打別隻，之後也不在場；我方打出的傷害不變', () => {
  const hit = more => ({ slot: 2, key: 'm6185', target: 'right', ...more }), punch = more => ({ slot: 1, key: 'm223', target: 'right', ...more });
  const gone = (...at) => ({ foes: Object.fromEntries(at.map(p => [p, { fallen: true }])) });
  const run = (actions, more) => M.run(ctx({ rules: [], actions, ...more }));
  const all = run([hit(), hit(), hit()]), r = run([hit(), hit(gone('right')), hit(gone('left'))]);
  assert.deepStrictEqual(r.steps.map(s => Object.keys(s.hits)), [['center', 'left', 'right'], ['center', 'left'], ['center']]);
  assert.deepStrictEqual([0, 1, 2].map(i => (r.steps[i].hits.center.avg / all.steps[i].hits.center.avg).toFixed(1)), ['1.0', '1.3', '2.0']);
  assert.deepStrictEqual([r.foes.right.hp, r.foes.right.present, r.foes.right.dealt], [0, true, r.steps[0].hits.right.dealt]);
  assert.strictEqual(r.total, r.steps.reduce((sum, s) => sum + s.dmg, 0));
  assert.ok(r.steps[1].events[0].endsWith('倒下了'));
  assert.deepStrictEqual(r.steps.map(s => Object.keys(s.beforeFoes)), [['left', 'center', 'right'], ['left', 'center', 'right'], ['left', 'center']]);   // 勾的那一筆還看得到，才取消得掉
  assert.deepStrictEqual(r.steps.map(s => Object.keys(s.activeStages.foes)), [['left', 'center', 'right'], ['left', 'center'], ['center']]);
  const [single] = run([punch(gone('right'))]).steps;
  assert.deepStrictEqual([Object.keys(single.hits), single.redirect], [['center'], { from: 'right', to: 'center' }]);
  // 全部倒下：沒有對象可以打
  const none = run([punch(gone(...M.POS))]);
  assert.deepStrictEqual([none.total, none.steps[0].hits, none.steps[0].activeStages.foes], [0, {}, {}]);
  // 對手 HP 無限的關卡打不倒，不理會
  const challenge = { mode: 'challenge', challenge: { weak: 'fighting', count: 3, def: 83, spd: 83 } };
  assert.strictEqual(run([hit(gone('right'))], challenge).total, run([hit()], challenge).total);
});

t('這一筆之前倒下的對手也算「自己以外的拍組瀕死」：鬥也（2020秋季）出招前攻擊就 +1', () => {
  const id = '10020400000', pairs = { [id]: require(`../data/pairs/${id}.js`) };
  const before = foes => M.run(ctx({ pairs, rules: [], team: [{ pairId: id, level: 200, moveLevel: 5 }, null, null], actions: [{ slot: 0, key: 'sync', target: 'center', foes }] })).steps[0].beforeActor.stages.atk;
  const fallen = { fallen: true };
  assert.deepStrictEqual([{}, { left: fallen }, { left: fallen, right: fallen }].map(x => before(x) - before({})), [0, 1, 2]);
});

t('計量槽消耗增加威力提升：先乘倍率、再加石盤的「威力+N」，和錄影的傷害一樣（2027-01-02，妖精塔第 10 層，只有莉莉艾（2024冬季）一組）', () => {
  const LILLIE = '10118420000', grid = [4, 7, 8, 10].map(n => 1011842000 + n);   // 三格「月亮之力：威力+2」
  const steps = M.run({ mode: 'tower', towerStage: towers.stage('fairy', 10), config: {},
    team: [{ pairId: LILLIE, level: 140, moveLevel: 2, ex6: true, grid }, null, null],
    pairs: { [LILLIE]: require(`../data/pairs/${LILLIE}.js`) },
    actions: [1, 2, 3].map(() => ({ slot: 0, key: 'm585', crit: '0', target: 'center' })) }).steps;
  // 先加石盤的話威力是 205，只有 625 對得上；第 2 下起「我方速度↑時威力↑２」生效
  const rolls = steps.map(step => step.hits.center.analysis.per);
  assert.deepStrictEqual([556, 625, 612].filter((damage, i) => !rolls[i].includes(damage)), []);
});

t('火夏（2026夏季）單獨出戰：開場就算只剩自己，和錄影的傷害一樣（2027-01-02，幽靈塔第 10 層）', () => {
  const AREZU = '10312400000', towerStage = towers.stage('ghost', 10), npcs = towerStage.leaders[0].npcs;
  const grid = [0, 1, 2, 3, 4, 5, 6, 8, 11, 13, 16, 17, 24, 25, 26, 29, 32, 35, 47].map(n => 1031240000 + n);
  assert.deepStrictEqual(['left', 'center', 'right'].map(p => npcs[p].weakKey), ['ice', 'dark', 'bug']);
  const use = (key, crit, more) => ({ slot: 0, key, crit, target: 'center', ...more });
  const steps = M.run({ mode: 'tower', towerStage, config: {}, pairs: { [AREZU]: require(`../data/pairs/${AREZU}.js`) },
    team: [{ pairId: AREZU, level: 200, moveLevel: 4, ex6: true, exRole: true, lucky: 'critStrike2', grid }, null, null],
    actions: [use('m247', '0'), use('m13124', '0'), use('m6210', '1', { foes: { center: { spd: -1 } } }),   // 第 1 下降低了胡帕的特防
      use('m247', '1'), use('m6210', '1')] }).steps;
  const seen = [[0, 'center', 1177], [2, 'left', 6488], [2, 'center', 6355], [2, 'right', 6355], [3, 'center', 4950], [4, 'left', 7065], [4, 'center', 7614], [4, 'right', 7222]];
  // 少了能力 ×1.5 或威力 +90% 其中一項，八個數字都對不上
  assert.deepStrictEqual(seen.filter(([i, pos, damage]) => !steps[i].hits[pos].analysis.per.includes(damage)), []);
});

t('美極套裝格拉吉歐單獨出戰：突圍花朵加農炮在特攻 −6 時 ×2.5、−2 時 ×1.5，兩側也照中間的特攻降幅，和錄影三場的傷害一樣（2027-01-02，妖精塔第 6 層）', () => {
  const GLADION = '10119100000', FLEUR = 'm658', SPEED = 'm19052', BUDDY = 'm6045';
  const grid = [0, 1, 2, 3, 4, 5, 17, 20, 23, 26, 27, 30, 32, 40, 43, 45, 47].map(n => 1011910000 + n);
  // seen：[第幾個行動, 哪一隻, 傷害]
  const wrong = (actions, seen) => {
    const { steps } = M.run({ mode: 'tower', towerStage: towers.stage('fairy', 6), config: {}, pairs: { [GLADION]: require(`../data/pairs/${GLADION}.js`) },
      team: [{ pairId: GLADION, level: 180, moveLevel: 3, ex6: true, exRole: false, lucky: 'critStrike2', grid }, null, null],
      actions: actions.map(([key, crit]) => ({ slot: 0, key, crit, target: 'center' })) });
    return seen.filter(([i, pos, damage]) => !steps[i].hits[pos].analysis.per.includes(damage));
  };
  // 第一場的突圍只有中間擊中要害，要害和沒擊中分兩次算
  const first = crit => [[FLEUR, '0'], [SPEED], [FLEUR, '0'], [SPEED], [FLEUR, '0'], [BUDDY, crit]];
  assert.deepStrictEqual(wrong(first('0'), [[0, 'center', 805], [2, 'center', 844], [4, 'center', 959], [5, 'left', 2247], [5, 'right', 2343]]), []);
  assert.deepStrictEqual(wrong(first('1'), [[5, 'center', 4678]]), []);
  // 第二場的最後一下吃到下次特殊招式威力增強 3 階
  assert.deepStrictEqual(wrong([[FLEUR, '0'], [SPEED], [SPEED], [FLEUR, '0'], [FLEUR, '0'], [BUDDY, '0'], [FLEUR, '0']],
    [[0, 'center', 771], [3, 'center', 918], [4, 'center', 899], [5, 'left', 2271], [5, 'center', 2697], [5, 'right', 2223], [6, 'center', 1756]]), []);
  // 第三場只降 2 階就用突圍
  assert.deepStrictEqual(wrong([[FLEUR, '0'], [BUDDY, '0']], [[0, 'center', 805], [1, 'left', 1305], [1, 'center', 1478], [1, 'right', 1362]]), []);
});

t('帕希歐塔：小菘、菊野的 34 層，對手在冰雹、沙暴時讓我方寶可夢招式的傷害 −20%，拍組招式和別的天氣不減', () => {
  const names = { hail: '冰雹', sandstorm: '沙暴' }, seen = { hail: 0, sandstorm: 0 }, compared = { hail: 0, sandstorm: 0 };
  for (const [type, floors] of Object.entries(towers.types)) floors.forEach((name, i) => {
    const weather = towers.stage(type, i + 1).leaders[0].npcs.mechanics?.weather;
    assert.strictEqual(weather, name.startsWith('Candice') ? 'hail' : name.startsWith('Bertha') ? 'sandstorm' : undefined, `${type} ${i + 1}`);
    if (!weather) return;
    seen[weather]++;
    const run = field => M.run(ctx({ mode: 'tower', towerStage: towers.stage(type, i + 1), field, actions: [{ slot: 1, key: CROSS }, { slot: 1, key: 'sync' }] })).steps;
    const [move, sync] = run({}), [dryMove, drySync] = run({ weather: 'none' });
    for (const pos of M.POS) {
      const at = `${type} ${i + 1} ${pos}`, [wet, dry] = [move.hits[pos], dryMove.hits[pos]];
      assert.ok(wet.lines.some(([, v]) => v.includes(`對手：${names[weather]}時攻擊招式威力↓２ ×0.8`)), at);
      if (!dry.zero) { compared[weather]++; assert.ok(Math.abs(wet.min / dry.min - 0.8) < 0.01, at); }   // 有些樓層的規則讓物理招式的傷害變成 0
    }
    assert.ok(!sync.hits.center.lines.some(([, v]) => v.includes('時攻擊招式威力↓')));
    assert.strictEqual(sync.hits.center.min, drySync.hits.center.min);
  });
  assert.deepStrictEqual(seen, { hail: 17, sandstorm: 17 });
  assert.ok(compared.hail && compared.sandstorm, JSON.stringify(compared));
});

t('美極套裝小銀單獨出戰：拍組招式在對手速度 −6 時 ×2，暴雪王的減傷只管招式，和錄影三場的傷害一樣（2027-01-02，冰塔第 4～6 層）', () => {
  const SILVER = '10133100000', AXEL = 'm813', BUDDY = 'm6022';
  // 每一筆是 [招式, 各下傷害]，負數是擊中要害；沒打中的不寫（都在最後面，後面的傷害不受影響）
  const wrong = (floor, log) => {
    const [plain, crit] = ['0', '1'].map(c => M.run({ mode: 'tower', towerStage: towers.stage('ice', floor), config: {}, pairs: { [SILVER]: require(`../data/pairs/${SILVER}.js`) },
      team: [{ pairId: SILVER, level: 140, moveLevel: 1, ex6: true, exRole: true, grid: [] }, null, null],
      actions: log.map(([key]) => ({ slot: 0, key, crit: c, target: 'center' })) }).steps);
    return log.flatMap(([key, ...seen], i) => seen.filter((damage, k) => {
      const { per, strikes } = (damage < 0 ? crit : plain)[i].hits.center.analysis;
      return !(key === 'sync' ? per : strikes[k]).includes(Math.abs(damage));
    }).map(damage => `第 ${i + 1} 筆 ${key} ${damage}`));
  };
  assert.deepStrictEqual(wrong(6, [[BUDDY, 97, 209, -467], [AXEL, -73, -150, -240]]), []);
  assert.deepStrictEqual(wrong(4, [[BUDDY, -125, 157, 243], [AXEL, -62, -127], [AXEL, -62, -125, -188], [AXEL, -57, -118, -184],
    [AXEL, -60, -128, -184], [AXEL, -57, -115, -175], ['sync', -2262]]), []);
  // 拍組招式後氣魄 +2
  assert.deepStrictEqual(wrong(5, [[BUDDY, 99, 205, 317], [AXEL, -73, -152, -238], [AXEL, -78, -160, -219], [AXEL, -80, -144],
    [AXEL, -79], [AXEL, -77, -160, -233], ['sync', -2335], [AXEL, -152, -292, -433]]), []);
});

t('青木＆土龍節節單獨出戰：弱點屬性抵抗在第一下傷害之後才降，拍組招式 ×2，和錄影的傷害一樣（2027-01-02，一般塔第 4 層）', () => {
  const AOKI = '10304000000', DRILL = 'm887', NORMAL = 'm13040';
  // [招式, 傷害]；全部沒擊中要害
  const log = [[DRILL, 962], [DRILL, 1130], [NORMAL], [NORMAL], [DRILL, 1180], [DRILL, 1217], [DRILL, 1142], ['sync', 2380]];
  const { steps } = M.run({ mode: 'tower', towerStage: towers.stage('normal', 4), config: {}, pairs: { [AOKI]: require(`../data/pairs/${AOKI}.js`) },
    team: [{ pairId: AOKI, level: 180, moveLevel: 5, ex6: true, exRole: false, lucky: 'critStrike2', grid: [] }, null, null],
    actions: log.map(([key]) => ({ slot: 0, key, crit: '0', target: 'center' })) });
  assert.deepStrictEqual(log.filter(([, damage], i) => damage && !steps[i].hits.center.analysis.per.includes(damage)), []);
});

t('黑連（冠軍）＆龍捲雲單獨出戰：黑風・枯葉風暴每 1 階下次物理招式威力增強 +5%，和錄影的傷害一樣（2027-01-02，飛行塔第 6 層）', () => {
  const CHEREN = '10014900000', STORM = 'm846', THOUGHT = 'm10149', BUDDY = 'm6062';
  // [招式, 左、中、右的傷害]；兩次黑風時是 3 階和 5 階
  const log = [[STORM, 713, 742, 690], [THOUGHT], [BUDDY, 1792, 1755, 1830], [STORM, 1370, 1328, 1370], [BUDDY, 1907, 1947, 1907]];
  const { steps } = M.run({ mode: 'tower', towerStage: towers.stage('flying', 6), config: {}, pairs: { [CHEREN]: require(`../data/pairs/${CHEREN}.js`) },
    team: [{ pairId: CHEREN, level: 150, moveLevel: 2, ex6: true, exRole: false, lucky: 'critStrike2', grid: [] }, null, null],
    actions: log.map(([key]) => ({ slot: 0, key, target: 'center' })) });
  const wrong = log.flatMap(([key, ...seen], i) => seen.filter((damage, k) => !steps[i].hits[['left', 'center', 'right'][k]].analysis.per.includes(damage)).map(damage => `第 ${i + 1} 筆 ${key} ${damage}`));
  assert.deepStrictEqual(wrong, []);
});

t('妮莫＆巴布土撥單獨出戰：速度 +6 時電光雙擊・迅 ×4、拍組招式 ×2，和錄影的傷害一樣（2027-01-02，電屬性塔第 6 層）', () => {
  const NEMONA = '10289000000', PUNCH = 'm9', XSPEED = 'm19058', BUDDY = 'm6024', TRAINER = 'm12890';
  const grid = [0, 1, 2, 3, 4, 5, 7, 11, 12, 15, 21, 23, 26, 29, 30, 52, 53].map(n => 1028900000 + n);
  // [招式, 傷害, 對手（沒寫就是中間）]；負數是擊中要害。回傳和錄影不同的傷害
  const wrong = (log, actor) => {
    const { steps } = M.run({ mode: 'tower', towerStage: towers.stage('electric', 6), config: {}, pairs: { [NEMONA]: require(`../data/pairs/${NEMONA}.js`) },
      team: [{ pairId: NEMONA, level: 150, moveLevel: 5, ex6: true, exRole: true, lucky: 'critStrike3', grid }, null, null],
      actions: log.map(([key, damage, target = 'center']) => ({ slot: 0, key, target, crit: damage < 0 ? '1' : '0', ...(key === PUNCH && actor && { actor }) })) });
    return log.filter(([, damage, target = 'center'], i) => damage && !steps[i].hits[target]?.analysis.per.includes(Math.abs(damage)));
  };
  const burnt = { ailment: 'burn' };   // 前兩場的雷電拳都在灼傷時使出
  assert.deepStrictEqual(wrong([[XSPEED], [BUDDY, 2167], [PUNCH, -465], [PUNCH, -612]], burnt), []);
  assert.deepStrictEqual(wrong([[XSPEED], [BUDDY, -4184], [PUNCH, 243], [PUNCH, -587]], burnt), []);
  assert.deepStrictEqual(wrong([[XSPEED], [BUDDY, -3925], [PUNCH, -594], [PUNCH, -797], [TRAINER], [PUNCH, -759], [PUNCH, -824], ['sync', -11585], [BUDDY, -13918],
    [PUNCH, -1440, 'right'], [PUNCH, -1777, 'right'], [PUNCH, -1897, 'right'], [PUNCH, -1914, 'right'], [PUNCH, -1982, 'right'], ['sync', -14481, 'left']]), []);
});

t('小光（2023新春）＆花舞鳥單獨出戰：追加傷害只打招式的對象，打三隻時各 ×1/2，和錄影的傷害一樣（2027-01-02，幽靈屬性塔第 5、6 層）', () => {
  const DAWN = '10116410000', DANCE = 'm8044', FEATHER = 'm297', TEETER = 'm298', STEP = 'm11169';
  // [招式, 招式本身的傷害, 追加傷害, 對手特防階段]；負數是擊中要害。回傳和錄影不同的傷害
  const wrong = (floor, log) => {
    const [plain, crit] = ['0', '1'].map(c => M.run({ mode: 'tower', towerStage: towers.stage('ghost', floor), config: {}, pairs: { [DAWN]: require(`../data/pairs/${DAWN}.js`) },
      team: [{ pairId: DAWN, level: 140, moveLevel: 2, ex6: false, exRole: false, grid: [] }, null, null],
      actions: log.map(([key, , , spd = 0]) => ({ slot: 0, key, target: 'center', crit: c, foes: { left: { spd }, center: { spd }, right: { spd } } })) }).steps);
    return log.flatMap(([key, damage, extra = {}], i) => {
      const at = `第 ${i + 1} 筆 ${key}`, step = v => (v < 0 ? crit : plain)[i], fits = (hit, v) => hit?.analysis.per.includes(Math.abs(v));
      assert.deepStrictEqual((plain[i].extra || []).map(x => x.pos).sort(), Object.keys(extra).sort(), at);
      return [...(damage && !fits(step(damage).hits.center, damage) ? [`${at} ${damage}`] : []),
        ...Object.entries(extra).filter(([pos, v]) => !fits(step(v).extra.find(x => x.pos === pos), v)).map(([pos, v]) => `${at} 追加 ${pos} ${v}`)];
    });
  };
  assert.deepStrictEqual(wrong(6, [[DANCE, 237, { center: 230 }], [TEETER, 0, { left: 120, center: 111, right: 111 }], [FEATHER, 0, { center: 233 }], [STEP],
    [DANCE, 235, { center: 233 }]]), []);
  assert.deepStrictEqual(wrong(6, [[DANCE, 240, { center: -324 }], [TEETER, 0, { left: 108, center: 111, right: 110 }], [FEATHER, 0, { center: 230 }], [STEP],
    [DANCE, 237, { center: 223 }], [TEETER, 0, { left: 111, center: 112, right: 120 }]]), []);
  // 中間的太陽岩弱幽靈；羽毛舞之後對手全體特防 +2
  assert.deepStrictEqual(wrong(5, [[DANCE, 456, { center: 466 }], [FEATHER, 0, { center: 480 }], [TEETER, 0, { left: 85, center: 165, right: 85 }, 2], [STEP, 0, {}, 2],
    [DANCE, 323, { center: 313 }, 2], [TEETER, 0, { left: 79, center: 159, right: 85 }, 2], [STEP, 0, {}, 2], [DANCE, 337, { center: 326 }, 2]]), []);
});

// 五段錄影（2027-01-02，帕希歐塔第 6 層），全部擊中要害。log：[招式, 左、中、右的傷害, 對手這一筆之前的防禦階段, 這一筆的其他設定]，沒看到傷害的寫 0
function towerMisses(type, member, log, ally) {
  const { steps } = M.run({ mode: 'tower', towerStage: towers.stage(type, 6), config: {}, pairs: { [member.pairId]: require(`../data/pairs/${member.pairId}.js`), ...(ally && { [ally.id]: ally }) },
    team: [{ ex6: true, exRole: true, ...member }, ally ? { pairId: ally.id, level: 150, moveLevel: 5, grid: [] } : null, null],
    actions: log.map(([key, , def, more]) => ({ slot: 0, key, target: 'center', crit: '1', ...(def && { foes: { center: { def } } }), ...more })) });
  return log.flatMap(([key, seen = []], i) => ['left', 'center', 'right'].filter((pos, k) => seen[k] && !steps[i].hits[pos].analysis.per.includes(seen[k]))
    .map(pos => `第 ${i + 1} 筆 ${key} ${pos}`)).concat(steps.at(-1).after.syncCd);
}

t('美極套裝坂木（異裝）單獨出戰：防禦和特防共提高 6 階時咬碎・暴食 ×2.5、12 階 ×4，和錄影的傷害一樣', () => {
  const STOCKPILE = 'm254', CRUNCH = 'm6095';
  const wrong = log => towerMisses('dark', { pairId: '10140110000', level: 150, moveLevel: 3, grid: [] }, log);
  assert.deepStrictEqual(wrong([[STOCKPILE], [CRUNCH, [0, 1084], 2], [STOCKPILE], [STOCKPILE], [CRUNCH, [0, 1792]]]), [4]);
  assert.deepStrictEqual(wrong([[STOCKPILE], [CRUNCH, [0, 1039]], [STOCKPILE], [STOCKPILE], [CRUNCH, [0, 1908]]]), [4]);
  assert.deepStrictEqual(wrong([[STOCKPILE], [CRUNCH, [0, 1016], 2], [STOCKPILE], [STOCKPILE], [CRUNCH, [0, 1774]], [STOCKPILE], [CRUNCH, [0, 1061]]]), [2]);
});

t('阿爾套裝小剛單獨出戰：防禦 +2 時尖石攻擊・天穿 ×1、+4 時 ×2、+6 時 ×3，拍組倒數多減 1、2、3 次，和錄影一樣', () => {
  const SLIDE = 'm6172', EDGE = 'm6173', pair = require('../data/pairs/10015900000.js');
  const grid = pair.grid.filter(c => c.moveLevel === 1).map(c => c.cell);   // 招式等級 1 能點的全部點滿
  const wrong = log => towerMisses('rock', { pairId: pair.id, level: 200, moveLevel: 1, lucky: 'critStrike2', grid }, log);
  assert.deepStrictEqual(wrong([[SLIDE, [3294, 3125, 3125]], [EDGE, [0, 5847]]]), [6]);
  assert.deepStrictEqual(wrong([[SLIDE, [3362, 3362, 3294]], [SLIDE, [3705, 4027, 3987]], [EDGE, [0, 11595]]]), [4]);
  assert.deepStrictEqual(wrong([[SLIDE, [3396, 3193, 3227]], [SLIDE, [3906, 3987, 3826]], [SLIDE, [4039, 3955, 4081]], [EDGE, [0, 18208]]]), [2]);
});

t('阿爾套裝小剛和另一對岩石標籤的拍組：防禦 +1 時尖石攻擊・天穿 ×1、+3 時 ×2、+5 時 ×3，拍組倒數多減 1、2、3 次，和錄影一樣', () => {
  const SLIDE = 'm6172', EDGE = 'm6173', pair = require('../data/pairs/10015900000.js');
  const grid = pair.grid.filter(c => c.moveLevel === 1).map(c => c.cell);
  // 隊友是還沒收錄的主角＆隆隆岩：用標籤相同的主角＆雷吉洛克代替，拿掉被動；「大家撐住！」讓全體防禦 +1，直接填小剛出招前的防禦
  const ally = { ...require('../data/pairs/18000020521.js'), passives: [] };
  const HOLD = ['m17012', [], 0, { slot: 1 }], def = n => ({ actor: { def: n } });
  const wrong = log => towerMisses('rock', { pairId: pair.id, level: 200, moveLevel: 1, lucky: 'critStrike2', grid }, log, ally);
  assert.deepStrictEqual(wrong([HOLD, [EDGE, [0, 5188], 0, def(1)]]), [6]);
  assert.deepStrictEqual(wrong([[SLIDE, [3731, 3769, 3693]], HOLD, [EDGE, [0, 12840], 0, def(3)]]), [4]);
  assert.deepStrictEqual(wrong([[SLIDE, [3617, 3731, 3769]], HOLD, [SLIDE, [4154, 4244, 4289], 0, def(3)], [EDGE, [0, 20961]]]), [2]);
});

t('赤紅（2025週年慶）單獨出戰：太晶屬性招式的 ×1.5 在威力加成之前乘，寶鱗之逆鱗 1 階 ×2、6 階 ×7，和錄影的傷害一樣', () => {
  const CLAW = 'm6142', OUTRAGE = 'm6143', BURST = 'm4043';
  const grid = [0, 1, 2, 3, 4, 5, 8, 19, 22, 23, 25, 28, 41, 42, 45, 46, 47, 48, 49].map(n => 1000040000 + n);
  const wrong = log => towerMisses('dragon', { pairId: '10000400000', level: 200, moveLevel: 3, lucky: 'critStrike2', grid }, log);
  assert.deepStrictEqual(wrong([[CLAW, [0, 10153]], [OUTRAGE, [0, 13953]]]), [7]);
  assert.deepStrictEqual(wrong([[BURST, [6282, 3173, 3044]], [BURST, [10266, 5080, 5239]], [OUTRAGE, [0, 33809]]]), [6]);
});

function marnie(hpPct, keys, grid = [], halfHpUsed = false) {
  const pair = require('../data/pairs/10245900000.js');
  return M.run(ctx({
    pairs: { [pair.id]: pair }, rules: [],
    team: [{ pairId: pair.id, level: 200, moveLevel: 5, grid }, null, null],
    allies: [{ hpPct, halfHpUsed }], actions: keys.map(key => ({ slot: 0, key, target: 'center' })),
  }));
}

t('瑪俐：非滿血特攻 ×1.4，訓練家招式扣當前 HP 後才生效', () => {
  const hit = hp => marnie(hp, ['m822']).steps[0].hits.center;
  assert.strictEqual(hit().min, hit(100).min);
  assert.ok(Math.abs(hit(99.9).min / hit(100).min - 1.4) < 0.01);
  const r = marnie(100, ['m12457', 'm822']);
  assert.strictEqual(r.units[0].hpPct, 90);
  assert.match(JSON.stringify(r.steps[1].hits.center.lines), /特攻提升４/);
  assert.strictEqual(marnie(50, ['m12457'], [], true).units[0].hpPct, 45);
});

t('尖釘的好勝：首次半血回復，拍招保留增強，特殊招式消耗增強', () => {
  assert.strictEqual(marnie(50.1, []).units[0].upNext.spec, 0);
  const r = marnie(50, ['sync', 'm822']);
  assert.strictEqual(r.units[0].hpPct, 90);
  assert.strictEqual(r.steps[1].beforeBoosts.stages, 3);
  assert.strictEqual(r.units[0].upNext.spec, 0);
  assert.strictEqual(marnie(25, [], [], true).units[0].upNext.spec, 0);
});

t('尖釘的好勝：扣血跨越半血時觸發，再次降至半血不重複', () => {
  const u = marnie(55, ['m12457']).units[0];
  assert.strictEqual(u.hpPct, 89.5);
  assert.strictEqual(u.upNext.spec, 3);
  const low = marnie(10, ['m12457']).units[0];
  assert.strictEqual(low.hpPct, 45);
  assert.strictEqual(low.upNext.spec, 3);
});

t('瑪俐：非滿血和危機石盤依招式分類，危機包含剛好三分之一', () => {
  const grid = [1024500115, 1024500125, 1024500145];
  const power = (hp, key) => Number(Object.fromEntries(marnie(hp, [key], grid, true).steps[0].hits.center.lines)['最終威力']);
  assert.strictEqual(power(100, 'm822'), 223); // 186 × 1.2（伽勒爾的信念）
  assert.strictEqual(power(33.34, 'm822'), 279);
  assert.strictEqual(power(100 / 3, 'm822'), 334);
  assert.strictEqual(power(100 / 3, 'm6010'), 518); // 240 × 1.2 × 1.8
  assert.strictEqual(power(100, 'sync'), 300);
  assert.strictEqual(power(100 / 3, 'sync'), 450);
});

t('逐筆設定 HP：只改行動者，先判定回血與增強，再出招並沿用血量', () => {
  const pair = require('../data/pairs/10245900000.js');
  const actions = [
    { slot: 0, key: 'm12457' },
    { slot: 0, key: 'm822', actor: { hpPct: 50 } },
    { slot: 1, key: CROSS },
    { slot: 0, key: 'm822', actor: { hpPct: 25 } },
    { slot: 0, key: 'm822' },
    { slot: 0, key: 'm822', actor: { hpPct: 100 } },
  ];
  const run = () => M.run(ctx({ pairs: { ...PAIRS, [pair.id]: pair }, rules: [], actions,
    team: [{ pairId: pair.id, level: 200, moveLevel: 5 }, team()[1], null] })).steps;
  const steps = run();
  assert.deepStrictEqual(steps.map(s => s.beforeActor.hpPct), [100, 90, 100, 90, 25, 25]);
  assert.deepStrictEqual(steps.map(s => s.actingHpPct), [100, 90, 100, 25, 25, 100]);
  assert.strictEqual(steps[1].beforeBoosts.stages, 3);
  assert.strictEqual(steps[3].beforeBoosts.stages, 0);
  assert.ok(steps[4].hits.center.min > steps[5].hits.center.min);
  delete actions[3].actor;
  assert.strictEqual(run()[4].beforeActor.hpPct, 90);
});

t('開場 0% 直接瀕死，跳過半血被動，0.1% 仍可行動', () => {
  const r = marnie(0, ['m822']);
  assert.strictEqual(r.units[0].ko, true);
  assert.strictEqual(r.units[0].hpPct, 0);
  assert.strictEqual(r.units[0].upNext.spec, 0);
  assert.strictEqual(r.steps[0].dmg, 0);
  assert.strictEqual(marnie(0.1, [], [], true).units[0].hpPct, 0.1);
});

t('行動 HP 0% 等同瀕死退場，保留原設定以便恢復', () => {
  const pair = require('../data/pairs/10312400000');
  const actions = [{ slot: 1, key: CROSS, actor: { hpPct: 0 } }, { slot: 1, key: CROSS }];
  const run = () => M.run(ctx({ pairs: { ...PAIRS, [pair.id]: pair },
    team: [{ pairId: pair.id }, { pairId: BEA }, null], actions }));
  const r = run();
  assert.strictEqual(r.steps[0].beforeActor.hpPct, 100);
  assert.strictEqual(r.steps[0].actingHpPct, 0);
  assert.strictEqual(r.steps[0].opt.kind, 'faint');
  assert.strictEqual(r.units[1].hpPct, 0);
  assert.strictEqual(r.final.units[0].upNext.phys, 10);
  assert.strictEqual(r.steps[1].alive[1], false);
  assert.strictEqual(r.total, 0);
  actions[0].actor.hpPct = 1;
  assert.strictEqual(run().steps[0].opt.key, CROSS);
  assert.strictEqual(run().steps[1].alive[1], true);
});

t('北尚擲泥的下降Ｇ擲骰提示同時涵蓋成功和失敗，指定結果時不顯示擲骰', () => {
  const pair = require('../data/pairs/10108000000.js');
  const run = (seed, chanceAssume = 'roll') => M.run(ctx({
    pairs: { [pair.id]: pair }, team: [{ pairId: pair.id, level: 200, moveLevel: 5, grid: [1010800016] }, null, null],
    leader: 'blaine', config: { chanceAssume, randomSeed: 1 }, actions: [{ slot: 0, key: 'm189', seed }],
  })).steps[0].events.filter(x => x.includes('擲骰') && x.includes('下降Ｇ'));
  const notes = Array.from({ length: 20 }, (_, i) => run(i));
  assert.ok(notes.every(list => list.length === 1));
  assert.ok(notes.some(([x]) => x.includes('擴及對手全體')));
  assert.ok(notes.some(([x]) => x.includes('只作用於原目標')));
  for (const mode of ['skip', 'apply']) assert.deepStrictEqual(run(1, mode), []);
});

t('真的擲骰：同一個種子算出來一樣，換這一筆的種子會重抽，rolled 標出有擲骰的那一筆', () => {
  const RED = '10000800001', red = require(path.join(root, 'data', 'pairs', RED + '.js'));
  const run = (actSeed, luck) => M.run(ctx({
    pairs: { ...PAIRS, [RED]: red }, team: [{ pairId: RED, level: 200, moveLevel: 5, grid: [1000080114] }, null, null], leader: 'blaine',
    config: { chanceAssume: luck || 'roll', randomAssume: luck || 'roll', randomSeed: 1 }, actions: [{ slot: 0, key: 'm75', seed: actSeed }],
  })).steps[0];
  const drawn = st => st.events.filter(x => x.includes('擲骰抽到')).join();
  assert.ok(drawn(run(5)));
  assert.strictEqual(drawn(run(5)), drawn(run(5)));
  assert.strictEqual(run(5).rolled, true);
  assert.ok(new Set(Array.from({ length: 20 }, (_, k) => drawn(run(k)))).size > 1);
  assert.strictEqual(run(5, 'skip').rolled, false);
});

t('真的擲骰：抽到計量槽的效果也列出抽到什麼（莉莉艾（洋裝）「茶會時間！」、珠貝（表演服）的被動）', () => {
  // 這一頁每次行動前計量槽都是滿的：抽到時只列抽到的結果，不再列一次變化
  for (const [id, key, want] of [
    ['10118410000', 'm11189', '隨機抽選，擲骰抽到「我方場地變成招式計量槽加速狀態」（機率 19%）'],
    ['10285400000', 'm841', '［攻擊時下次不消耗計量槽或賦予特殊增強(１)］隨機抽選，擲骰抽到「下次計量槽消耗０」（共 2 組）'],
  ]) {
    const pairs = { ...PAIRS, [id]: require(path.join(root, 'data', 'pairs', id + '.js')) };
    const all = Array.from({ length: 60 }, (_, seed) => M.run(ctx({ pairs, team: [{ pairId: id, level: 200, moveLevel: 5 }, null, null],
      config: { chanceAssume: 'roll', randomAssume: 'roll', randomSeed: 1 }, actions: [{ slot: 0, key, target: 'center', seed }] })).steps[0].events);
    assert.ok(all.every(list => list.filter(x => x.includes('擲骰抽到')).length === 1), id);
    assert.deepStrictEqual(all.map(list => list.filter(x => x.replace(/^［[^］]*］/, '').includes('計量槽'))).find(x => x.length), [want]);
  }
});

t('真的擲骰：開場（上場時）抽到的結果另外列出，跟著整頁的種子換', () => {
  const FLY = '10016400000', fly = require(path.join(root, 'data', 'pairs', FLY + '.js'));
  const run = (seed, luck) => M.run(ctx({
    pairs: { ...PAIRS, [FLY]: fly }, team: [{ pairId: FLY, level: 200, moveLevel: 5, grid: [1001640025] }, null, null], leader: 'blaine',
    config: { chanceAssume: luck || 'roll', randomAssume: luck || 'roll', randomSeed: seed }, actions: [],
  }));
  const a = run(7), b = run(12);
  assert.deepStrictEqual([a.startRolls.length, b.startRolls.length], [1, 1]);
  assert.match(a.startRolls[0], /上場時能力提升Ｇ１.*擲骰抽到/);
  assert.notStrictEqual(a.startRolls[0], b.startRolls[0]);
  assert.deepStrictEqual(run(7, 'skip').startRolls, []);
});

t('對手卡片的能力欄位：看對手防禦的特殊招式（卡露妮（鎧甲））要列防禦，只有一般特殊招式時只列特防', () => {
  const defsOf = id => {
    const pair = require(path.join(root, 'data', 'pairs', id + '.js'));
    return M.run(ctx({ pairs: { [id]: pair }, team: [{ pairId: id, level: 200, moveLevel: 5 }, null, null], actions: [] })).profile;
  };
  const diantha = defsOf('10158400000'), plain = defsOf('10158000000');
  assert.deepStrictEqual([diantha.cats, [...diantha.defs].sort()], [['spec'], ['def', 'spd']]);
  assert.deepStrictEqual([plain.cats, plain.defs], [['spec'], ['spd']]);
});

t('對手卡片的屬性抵抗：鬥也的攻擊招式會變成對手的弱點屬性，那個屬性也要列', () => {
  const id = '10020100000', pair = require(path.join(root, 'data', 'pairs', id + '.js'));
  const types = weak => M.run(ctx({ gym: { ...G, leaders: G.leaders.map(l => ({ ...l, weakKey: weak })) }, pairs: { [id]: pair },
    team: [{ pairId: id, level: 200, moveLevel: 5 }, null, null], actions: [] })).profile.types;
  assert.deepStrictEqual([types('fire'), types('grass'), types('bug')], [['bug', 'fire'], ['bug'], ['bug']]);
});

const soloRun = (id, actions, over) => M.run(ctx({ pairs: { [id]: require(path.join(root, 'data', 'pairs', id + '.js')) }, team: [{ pairId: id, level: 200, moveLevel: 5 }, null, null], actions, ...over }));
t('對手開場：招式和被動指定的降幅只列一次，依七種能力降幅總和增傷不展開整張表', () => {
  assert.deepStrictEqual(soloRun('10133100000', []).profile.dropStats, ['spe']); // 美極套裝小銀的拍組招式
  assert.deepStrictEqual(soloRun('10141000000', []).profile.dropStats, ['spe']); // 阿波羅的拍組招式和被動
  assert.deepStrictEqual(soloRun('10089900000', []).profile.dropStats, []);
  const unit = { slot: {}, moves: [], passives: [{ power: [{ target: 'enemy', stat: 'spa', perStage: 0.05 }] }] };
  assert.deepStrictEqual(M.profileOf([unit]).dropStats, ['spa']);
});

t('對手開場：只看已選石盤的對手降速增傷，不把自己升速增傷算進去', () => {
  const drops = (pairId, grid) => soloRun(pairId, [], { team: [{ pairId, level: 200, moveLevel: 5, grid }, null, null] }).profile.dropStats;
  assert.deepStrictEqual(drops('10004000001', []), []);
  assert.deepStrictEqual(drops('10004000001', [1000400136]), ['spe']); // 依降幅增傷
  assert.deepStrictEqual(drops('10244900000', [1024490032]), ['def']); // 依自身速度升幅增傷
  assert.deepStrictEqual(drops('10244900000', [1024490014, 1024490044]), ['def', 'spe']); // 速度低於 0 即增傷
});

t('型態變化：換型態之後的行動列出新的四個招式，欄位也照新招式的分類', () => {
  const id = '10090100000', names = s => s.opts.map(o => o.name);
  const r = soloRun(id, [{ slot: 0, key: 'm10907' }, { slot: 0, key: 'm354' }, { slot: 0, key: 'm428' }, { slot: 0, key: 'sync' }], { rules: [] });
  assert.deepStrictEqual(names(r.steps[0]).slice(0, 4), ['試試看吧！', '著重攻擊！', '速戰速決！', '徹底防禦！']);
  assert.deepStrictEqual(names(r.steps[1]).slice(0, 4), ['精神突進', '守住', '意念頭錘', '宇宙力量']);
  assert.ok(r.steps[1].dmg > 0 && r.steps[2].dmg > 0);
  assert.deepStrictEqual(Object.keys(r.steps[3].hits).sort(), ['center', 'left', 'right']);
  assert.ok(r.steps[0].events.includes('美極套裝大吾變成攻擊形態，招式換成精神突進、守住、意念頭錘、宇宙力量'));
  assert.deepStrictEqual([r.profile.cats.slice().sort(), r.profile.defs.slice().sort()], [['phys', 'spec'], ['def', 'spd']]);
  // 型態那一筆被刪掉之後，選好的招式不存在了：改用第一個招式，但要說出來；沒選過的（空白）不用
  const lost = soloRun(id, [{ slot: 0, key: 'm354' }, { slot: 0, key: '' }]).steps;
  assert.deepStrictEqual([lost[0].opt.name, lost[0].warn], ['試試看吧！', ['這時沒有「精神突進」可以用，先照「試試看吧！」計算']]);
  assert.strictEqual(lost[1].opt.name, '精神突進');
  assert.ok(!lost[1].warn.some(w => /這時沒有/.test(w)));
});

t('瀕死時爆炸：瀕死退場那一筆列出大爆炸的傷害，算進累計；HP 設成 0% 也一樣', () => {
  const id = '10282100000';
  const r = soloRun(id, [{ slot: 0, key: 'faint' }]), s = r.steps[0];
  assert.deepStrictEqual(Object.keys(s.hits).sort(), ['center', 'left', 'right']);
  assert.ok(s.hits.center.min > 0);
  assert.strictEqual(s.dmg, s.hits.left.dealt + s.hits.center.dealt + s.hits.right.dealt);
  assert.deepStrictEqual([r.total, r.foes.center.dealt], [s.dmg, s.hits.center.dealt]);
  assert.ok(s.events.some(e => /大爆炸/.test(e)));
  assert.ok(soloRun(id, [{ slot: 0, key: 'faint' }], { config: { damageRoll: 'roll' } }).steps[0].rolled);
  const crit = soloRun(id, [{ slot: 0, key: 'faint', crit: '1' }]).steps[0];
  assert.ok(crit.hits.center.min > s.hits.center.min);
  assert.strictEqual(soloRun(id, [{ slot: 0, key: 'm412', actor: { hpPct: 0 } }]).total, r.total);
  // 開場前就瀕死的已經爆炸過了，沒有這個被動的不會有傷害
  assert.strictEqual(soloRun(id, [], { allies: [{ ko: true }] }).total, 0);
  assert.deepStrictEqual(soloRun(BEA, [{ slot: 0, key: 'faint' }]).steps[0].hits, {});
});

t('大爆炸列入開場傷害設定，但不能直接選用', () => {
  for (const id of ['10282100000', '10143000000', '10206000000', '18000020521', '18000020711']) {
    const { profile, units } = soloRun(id, []);
    assert.ok(profile.types.includes('normal') && profile.cats.includes('phys') && profile.defs.includes('def'), id);
    assert.ok(!M.actionsOf(units[0]).some(o => o.moveId === 153));
  }
  assert.ok(!soloRun('10196000000', []).profile.types.includes('normal'));
});

t('美極套裝大吾：自我再生每次回復最大 HP 的 50%，最多回到滿血', () => {
  const r = soloRun('10090100000', [
    { slot: 0, key: 'm10908' }, { slot: 0, key: 'm105' }, { slot: 0, key: 'm105' },
  ], { allies: [{ hpPct: 30 }] });
  assert.strictEqual(r.steps[2].beforeActor.hpPct, 80);
  assert.strictEqual(r.units[0].hpPct, 100);
});

t('傷藥：選定的隊友回復後，下一筆的 HP 和看 HP 的威力跟著變', () => {
  const pairs = Object.fromEntries(['10019100000', '10008400000'].map(id => [id, require(path.join(root, 'data', 'pairs', id + '.js'))]));
  const run = potion => M.run(ctx({ pairs, rules: [], team: [{ pairId: '10019100000', level: 200, moveLevel: 5 }, { pairId: '10008400000', level: 200, moveLevel: 5, grid: [1000840036] }, null],
    allies: [{}, { hpPct: 30 }], actions: [...(potion ? [{ slot: 0, key: 'm19000', ally: 1 }] : []), { slot: 1, key: 'm22' }] })).steps.at(-1);
  const [low, healed] = [run(false), run(true)];
  assert.deepStrictEqual([low.beforeActor.hpPct, healed.beforeActor.hpPct], [30, 70]);
  assert.ok(healed.dmg > low.dmg, `${low.dmg} → ${healed.dmg}`);   // 威力隨ＨＰ提升５：不到 34% 沒有，超過 50% 加一半
});

t('招式的名字裡有「計量槽」的不是計量槽增減：「招式計量槽填充」的使用次數回復要列出來', () => {
  const shown = (id, cell, actions) => soloRun(id, actions, { team: [{ pairId: id, level: 200, moveLevel: 5, grid: [cell] }, null, null] }).steps.map(s => s.events.filter(x => x.includes('計量槽')));
  // 美極套裝丹瑜：用過一次（計量槽 +3 照舊不列），首次拍組招式後回復
  assert.deepStrictEqual(shown('10356100000', 1035610047, [{ slot: 0, key: 'm19100' }, { slot: 0, key: 'sync' }]), [[], ['［首次拍組招式後訓練家招式次數回復１］招式計量槽填充的使用次數回復 1']]);
});

const NESSA = '10249400000', MELOETTA = '10101900000';
t('手動換型態：露璃娜（2021冬季）可以開場就是解凍頭，或某一筆之前才變；使出冰雹變回結凍頭', () => {
  const hail = { slot: 0, key: 'm258' }, powder = { slot: 0, key: 'm181' }, run = (acts, allies) => soloRun(NESSA, acts, { rules: [], allies });
  const plain = run([powder]), start = run([powder], [{ form: true }]), later = run([powder, { ...powder, actor: { form: true } }, powder, hail, powder]);
  assert.deepStrictEqual([plain.base.allies[0].foeForm, start.base.allies[0].foeForm], Array(2).fill({ name: '解凍頭', on: false, by: '物理招式' }));
  const dmg = s => s.hits.center?.min;
  assert.ok(dmg(start.steps[0]) > dmg(plain.steps[0]), '特攻 110%');
  assert.deepStrictEqual(later.steps.map(s => dmg(s) === dmg(start.steps[0]) ? '解' : dmg(s) === dmg(plain.steps[0]) ? '結' : '－').join(''), '結解解－結');
  assert.deepStrictEqual(later.steps.map(s => s.beforeActor.foeForm.on), [false, false, true, true, false]);
  assert.ok(later.steps[1].events.includes('露璃娜（2021冬季）變成解凍頭'));
  // 自己的招式就能換型態的、沒有型態的都不用手動
  for (const id of [MELOETTA, '10003900000', '10090100000', BEA]) assert.strictEqual(soloRun(id, []).base.allies[0].foeForm, null);
});

t('型態變化：對手欄位要列出另一個型態的屬性、分類；清單上的屬性和名稱照現在的型態', () => {
  const meloetta = soloRun(MELOETTA, [{ slot: 0, key: 'm6039' }, { slot: 0, key: 'sync' }, { slot: 0, key: 'sync' }], { rules: [] });
  const typeOf = (s, key) => s.opts.find(o => o.key === key).move.type;
  assert.deepStrictEqual(meloetta.steps.map(s => [typeOf(s, 'm6039'), typeOf(s, 'sync')]), [['psychic', 'psychic'], ['fighting', 'fighting'], ['psychic', 'psychic']]);
  const calem = soloRun('10003900000', [{ slot: 0, key: 'm594' }, { slot: 0, key: 'sync' }], { rules: [] });
  assert.deepStrictEqual(calem.steps.map(s => s.opts.find(o => o.key === 'sync').name), ['深藏鬥志之暗襲要害', '一閃即逝的疾風之飛水手裡劍']);
  for (const [r, types, defs] of [[meloetta, ['fighting', 'psychic'], ['spd']], [calem, ['dark', 'water'], ['def', 'spd']]]) {
    for (const p of [r.profile, M.profileOf(r.units)]) assert.deepStrictEqual([p.types.slice().sort(), p.defs.slice().sort()], [types, defs]);
  }
});

t('揮指：計算頁依隨機設定顯示抽到的招式，對手的防禦和特防都要列', () => {
  for (const [id, key, n, types] of [['10170400000', 'm118', 19, ['fairy']], ['10297000000', 'm6053', 10, ['fairy']]]) {
    const act = { slot: 0, key, actor: { open: true } }, run = (config, seed) => soloRun(id, [{ ...act, seed }], { rules: [], config });
    const skip = run({}), best = run({ chanceAssume: 'apply', randomAssume: 'best' });
    assert.deepStrictEqual([skip.steps[0].hits.center?.avg || 0, best.steps[0].hits.center.avg > 0], [0, true], id);
    assert.deepStrictEqual([skip.profile.cats.slice().sort(), skip.profile.defs.slice().sort()], [['phys', 'spec'], ['def', 'spd']], id);
    assert.deepStrictEqual(skip.profile.types.filter(t => !types.includes(t)), [], id);
    assert.ok(best.steps[0].events.some(e => e.includes(`（共 ${n} 種）`)), id);
  }
  const mate = soloRun('10090000000', [], { rules: [] });
  assert.deepStrictEqual(M.profileOf(mate.units), mate.profile);
});

t('揮指：可以改物理、特殊兩種下次增強和下次效果絕佳，抽到的招式會用到', () => {
  const run = (randomAssume, boosts) => soloRun('10106400000', [{ slot: 0, key: 'm118', boosts }], { rules: [], config: { randomAssume } }).steps[0], dmg = b => run('best', b).dmg;
  assert.deepStrictEqual(run('best').beforeBoosts, { kind: 'status', stages: null, seNext: false, both: { phys: 0, spec: 0 } });
  const name = b => run('best', b).events[0].match(/「(.+)」/)[1], none = dmg();
  assert.ok(dmg({ spec: 5 }) > none * 2 && dmg({ phys: 5 }) > none && dmg({ seNext: true }) > none * 1.4, '三種都會變高');
  assert.deepStrictEqual([name({ phys: 5 }), name({ spec: 5 })], ['岩崩', '真氣彈']);
  assert.ok(run('best', { phys: 5 }).events.some(e => /下次物理招式威力增強 5 階用掉/.test(e)));
  assert.strictEqual(run('skip', { phys: 5, spec: 5, seNext: true }).dmg, 0);
});

t('揮指：沒有「沒命中」可以勾，換招式前留下的勾選不算', () => {
  const look = (key, miss) => { const s = soloRun('10106400000', [{ slot: 0, key, miss }], { rules: [], config: { randomAssume: 'best' } }).steps[0]; return [s.opt.canMiss, s.missed, s.dmg]; };
  const [, , dmg] = look('m118', false);
  assert.ok(dmg > 0);
  assert.deepStrictEqual([look('m118', true), look('m19', true)], [[false, false, dmg], [true, true, 0]]);   // 小菊兒（2023春季）的揮指、飛翔
});

t('克拉拉：毒辣辣臂貝武器可以改兩種下次增強，改了之後分類跟著變', () => {
  const run = boosts => soloRun('10272000000', [{ slot: 0, key: 'm6066', boosts }], { rules: [] }).steps[0];
  const cat = s => s.opt.move.cat, up = { phys: 0, spec: 0 };
  const none = run();
  assert.deepStrictEqual([cat(none), none.beforeBoosts.both], ['spec', up]);
  assert.ok(none.warn.some(w => /尚未開放（自己的下次物理或特殊招式威力增強要先提高）/.test(w)) && none.hits.center.min > 0);
  assert.deepStrictEqual([cat(run({ phys: 3 })), cat(run({ phys: 3, spec: 3 })), cat(run({ spec: 2 }))], ['phys', 'spec', 'spec']);
  assert.ok(run({ phys: 3, spec: 3 }).events.some(e => /下次特殊招式威力增強 3 階用掉/.test(e)));
  assert.strictEqual(soloRun('10272000000', [{ slot: 0, key: 'm188' }], { rules: [] }).steps[0].beforeBoosts.both, undefined);
});

t('黑風・枯葉風暴（特殊招式看物理增強）、寶鱗之逆鱗（物理招式看特殊增強）：行動卡兩種下次增強都能改', () => {
  for (const [id, key, cat, other, perRank] of [['10014900000', 'm6062', 'spec', 'phys', 0.05], ['10000400000', 'm6143', 'phys', 'spec', 1]]) {
    const run = boosts => soloRun(id, [{ slot: 0, key, boosts }], { rules: [] }).steps[0];
    const none = run();
    assert.deepStrictEqual([none.opt.move.cat, none.beforeBoosts.kind, none.beforeBoosts.both], [cat, cat, { phys: 0, spec: 0 }], key);
    // 改另一種增強：威力照每階倍率變（招式本身的增強沒動）
    const lines = run({ [other]: 4 }).hits.center.lines;
    const mult = (1 + 4 * perRank).toFixed(2);
    assert.ok(lines.some(([, v]) => v.includes(`依下次威力增強提升威力 ×${mult}`)), `${key} ${JSON.stringify(lines)}`);
  }
  // 改的增強留到後面：黑風・枯葉風暴是特殊招式，不會用掉物理增強（下一招飛翔多 4 階）；寶鱗之逆鱗打完會清掉特殊增強
  const second = (id, key, boosts, then) => soloRun(id, [{ slot: 0, key, boosts }, { slot: 0, key: then }], { rules: [] }).steps[1].beforeBoosts;
  assert.strictEqual(second('10014900000', 'm6062', { phys: 4 }, 'm19').stages - second('10014900000', 'm6062', {}, 'm19').stages, 4);
  assert.strictEqual(second('10000400000', 'm6143', { spec: 3 }, 'm6143').both.spec, second('10000400000', 'm6143', {}, 'm6143').both.spec);
  // 招式本身的每階 +5% 和被動「新手老師的機智」的每階 +5% 是兩個效果，都算
  const black = soloRun('10014900000', [{ slot: 0, key: 'm6062', boosts: { phys: 4 } }], { rules: [] }).steps[0].hits.center.lines;
  assert.ok(black.some(([, v]) => v.includes('依下次威力增強提升威力 ×1.20')) && black.some(([, v]) => v.includes('新手老師的機智（下次物理招式威力增強 4 階） +20%')), JSON.stringify(black));
  // 自己分類的增強就是決定威力的那一種：只有一個選單
  assert.strictEqual(soloRun('10014900000', [{ slot: 0, key: 'm19' }], { rules: [] }).steps[0].beforeBoosts.both, undefined);
});

t('被動的威力看別種增強（perBoost）：黑連（冠軍）新手老師的機智、赤紅（冠軍）真新的啟程的行動卡也能改那種增強', () => {
  for (const [id, key, both, other, label] of [
    ['10014900000', 'm846', { spec: 0, phys: 0 }, 'phys', '新手老師的機智（下次物理招式威力增強 4 階） +20%'],   // 枯葉風暴（特殊招式）
    ['10014900000', 'sync', { sync: 0, phys: 0 }, 'phys', '新手老師的機智（下次物理招式威力增強 4 階） +40%'],
    ['10000900000', 'sync', { sync: 0, spec: 0 }, 'spec', '真新的啟程（下次特殊招式威力增強 4 階） +40%'],
  ]) {
    const run = boosts => soloRun(id, [{ slot: 0, key, boosts }], { rules: [] }).steps[0];
    const none = run();
    assert.deepStrictEqual(none.beforeBoosts.both, both, `${id} ${key}`);
    assert.deepStrictEqual(Object.keys(none.beforeBoosts.both)[0], none.beforeBoosts.kind, '自己分類的選單在前面');
    const lines = run({ [other]: 4 }).hits.center.lines;
    assert.ok(lines.some(([, v]) => v.includes(label)), `${id} ${key} ${JSON.stringify(lines)}`);
  }
  // 赤紅（冠軍）的一般招式（特殊）：被動看的特殊增強就是自己分類的，只有一個選單
  assert.strictEqual(soloRun('10000900000', [{ slot: 0, key: 'm59' }], { rules: [] }).steps[0].beforeBoosts.both, undefined);
  // 篩選照引擎：把被動改成看物理增強，範圍（只有拍組招式）、分類、「其他我方」各自決定哪張卡多一個選單
  const redWith = change => key => {
    const pair = structuredClone(require(path.join(root, 'data', 'pairs', '10000900000.js')));
    Object.assign(pair.passives.find(p => p.id === 99012601).power[0], { boost: 'phys', ...change });
    return M.run(ctx({ pairs: { [pair.id]: pair }, team: [{ pairId: pair.id, level: 200, moveLevel: 5 }, null, null], actions: [{ slot: 0, key }], rules: [] })).steps[0].beforeBoosts.both;
  };
  assert.deepStrictEqual([redWith({})('m59'), redWith({})('sync')], [undefined, { sync: 0, phys: 0 }]);
  assert.deepStrictEqual(redWith({ scope: 'move' })('m59'), { spec: 0, phys: 0 });
  assert.strictEqual(redWith({ scope: 'move', cat: 'phys' })('m59'), undefined);
  assert.strictEqual(redWith({ who: 'otherAllies' })('sync'), undefined);
});

t('威力看下次拍組招式增強的招式（powerBySyncBoost）：皮拿 完美仆斬、阿爾套裝卡露妮 月亮之力・天輪的行動卡也能改拍組增強', () => {
  for (const [id, key, cat] of [['10327000000', 'm6082', 'phys'], ['10158900000', 'm6208', 'spec']]) {
    const run = boosts => soloRun(id, [{ slot: 0, key, boosts }], { rules: [] }).steps[0];
    const none = run(), three = run({ sync: 3 });
    assert.deepStrictEqual(none.beforeBoosts.both, { [cat]: 0, sync: 0 }, key);
    assert.ok(three.hits.center.lines.some(([, v]) => v.includes('下次拍組招式威力增強 3 階 ×1.300')), `${key} ${JSON.stringify(three.hits.center.lines)}`);
    assert.ok(three.dmg > none.dmg, key);
  }
  // 完美仆斬要拍組增強提高才開放：卡上改了就不再提示
  const open = boosts => soloRun('10327000000', [{ slot: 0, key: 'm6082', boosts }], { rules: [] }).steps[0].warn.some(w => /尚未開放|還沒開放/.test(w));
  assert.deepStrictEqual([open(), open({ sync: 1 })], [true, false]);
});

// 開場 HP：ids 依序放在三格，allies 是開場設定
const openHp = (ids, allies, grids = {}, over) => M.run(ctx({
  pairs: Object.fromEntries(ids.map(id => [id, require('../data/pairs/' + id + '.js')])), rules: [],
  team: ids.map(pairId => ({ pairId, level: 200, moveLevel: 5, grid: grids[pairId] || [] })), allies, actions: [], ...over,
}));

t('開場 HP：首次危機的回復算在內，勾「開場前已觸發」就照輸入的 HP', () => {
  const id = '10003900000', cell = require('../data/pairs/' + id + '.js').grid.find(c => c.name === '首次危機時ＨＰ回復４').cell;
  const run = a => { const r = openHp([id], [a], { [id]: [cell] }); return [r.units[0].hpPct, r.base.allies[0].hpResult]; };
  assert.deepStrictEqual(run({ hpPct: 20 }), [60, { hp: 60, phys: 0, spec: 0 }]);
  assert.deepStrictEqual(run({ hpPct: 20, pinchUsed: true }), [20, undefined]);
  assert.deepStrictEqual(run({ hpPct: 34 }), [34, undefined]);
});

t('開場 HP：三組一次設定，回復全體的被動和拍組的順序無關；開場就瀕死的不再回復隊友', () => {
  const ARVEN = '10317000000', STEVEN = '10090000000', CAITLIN = '10095400000';
  const hp = (ids, allies, grids) => openHp(ids, allies, grids).units.map(u => u.hpPct);
  assert.deepStrictEqual(hp([ARVEN, STEVEN], [{ hpPct: 40 }, { hpPct: 50 }]), [90, 80]);
  assert.deepStrictEqual(hp([STEVEN, ARVEN], [{ hpPct: 50 }, { hpPct: 40 }]), [80, 90]);
  const cell = require('../data/pairs/' + CAITLIN + '.js').grid.find(c => c.name === '瀕死時我方ＨＰ中回復１').cell;
  assert.deepStrictEqual(hp([STEVEN, CAITLIN], [{ hpPct: 50 }, { ko: true }], { [CAITLIN]: [cell] }), [50, 0]);
  // 隊友自己也有門檻被動：派帕先回復全隊，隊友的照樣發動
  const SELENE = '10123900000', LANCE = '10111000000', lance = { [LANCE]: [require('../data/pairs/' + LANCE + '.js').grid.find(c => c.name === '首次ＨＰ６０％時ＨＰ回復4').cell] };
  assert.deepStrictEqual(hp([ARVEN, SELENE], [{ hpPct: 40 }, { hpPct: 10 }]), [90, 90]);
  assert.deepStrictEqual(hp([SELENE, ARVEN], [{ hpPct: 10 }, { hpPct: 40 }]), [90, 90]);
  assert.deepStrictEqual(hp([ARVEN, LANCE], [{ hpPct: 40 }, { hpPct: 35 }], lance), [90, 100]);
  assert.deepStrictEqual(hp([LANCE, ARVEN], [{ hpPct: 35 }, { hpPct: 40 }], lance), [100, 90]);
  // 看「危機」的 hpDrop 也一樣：弗拉達利＆伊裴爾塔爾的「危機時解除能力下降至多一次４」
  const LYSANDRE = '10196000000', tile = require('../data/pairs/' + LYSANDRE + '.js').grid.find(c => c.name === '危機時解除能力下降至多一次４').cell;
  const spa = ids => openHp(ids, ids.map(id => id === ARVEN ? { hpPct: 40 } : { hpPct: 30, spa: -2 }), { [LYSANDRE]: [tile] }, { config: { chanceAssume: 'apply' } }).units[ids.indexOf(LYSANDRE)].stages.spa;
  assert.deepStrictEqual([spa([ARVEN, LYSANDRE]), spa([LYSANDRE, ARVEN])], [0, 0]);
});

t('開場 HP：彼特（競技服）和阿渡（快龍）的回復也能勾掉，之後的行動照輸入的 HP', () => {
  const PIERS = '10246800000', LANCE = '10111000000', cell = require('../data/pairs/' + LANCE + '.js').grid.find(c => c.name === '首次ＨＰ６０％時ＨＰ回復4').cell;
  const run = (id, ally) => M.run(ctx({
    pairs: { [LANCE]: require('../data/pairs/' + LANCE + '.js'), [PIERS]: require('../data/pairs/' + PIERS + '.js') }, rules: [],
    team: [LANCE, PIERS].map(pairId => ({ pairId, level: 200, moveLevel: 5, grid: pairId === id && id === LANCE ? [cell] : [] })),
    allies: id === LANCE ? [{ hpPct: 30, ...ally }, {}] : [{ hpPct: 20, pinchUsed: true }, ally],
    actions: [20, 20].map(hpPct => ({ slot: 0, key: 'sync', target: 'center', actor: { hpPct: id === LANCE ? 30 : hpPct } })),
  }));
  const hp = r => [r.base.allies[0].hpResult?.hp, ...r.steps.map(s => s.actingHpPct)];
  // 30% 同時觸發阿渡和彼特的回復。彼特的迷你傷藥Ｇ可用兩次。
  assert.deepStrictEqual(hp(run(LANCE, {})), [100, 70, 30]);
  assert.deepStrictEqual(hp(run(LANCE, { hpDropUsed: true })), [70, 70, 30]);
  assert.deepStrictEqual(hp(run(PIERS, {})), [60, 60, 20]);
  assert.deepStrictEqual(hp(run(PIERS, { teamPinchOff: true })), [undefined, 20, 20]);
});

t('「剩下一半以下時」消耗次數的回復：每次輸入的 HP 降到一半以下都再發動，也能整場關掉', () => {
  const JULIANA = '10287400000', run = ally => M.run(ctx({
    pairs: { [JULIANA]: require('../data/pairs/' + JULIANA + '.js') }, rules: [], team: [{ pairId: JULIANA, level: 200, moveLevel: 5, grid: [] }, null, null],
    allies: [{ hpPct: 40, ...ally }], actions: [30, 20, 10].map(hpPct => ({ slot: 0, key: 'sync', target: 'center', actor: { hpPct } })),
  }));
  const hp = r => [r.base.allies[0].hpResult?.hp, ...r.steps.map(s => s.actingHpPct)];
  assert.deepStrictEqual(hp(run({})), [100, 90, 20, 10]);   // 傷藥 2 次：開場一次、第 1 筆一次
  assert.deepStrictEqual(hp(run({ hpDropUsed: true })), [undefined, 30, 20, 10]);
});

t('開場 HP：被動同時提高的下次物理、特殊招式威力都列出來', () => {
  const run = id => openHp([id], [{ hpPct: 40 }]).base.allies[0].hpResult;
  assert.deepStrictEqual(['10015900000', '10122900000', '10123900000'].map(run).map(r => [r.phys, r.spec]), [[2, 0], [2, 0], [0, 2]]);   // 小剛、小陽、美月
});

t('自己陷入危機時才封印的同步招式（阿爾套裝可爾妮）：提示尚未開放，傷害照算', () => {
  const id = '10012900000', run = hpPct => M.run(ctx({
    pairs: { [id]: require('../data/pairs/' + id + '.js') }, rules: [], allies: [{ hpPct, pinchUsed: true, halfHpUsed: true }],
    team: [{ pairId: id, level: 200, moveLevel: 5, grid: [] }, null, null],
    actions: [{ slot: 0, key: 'm6186', target: 'center' }],
  })).steps[0];
  const sealed = s => s.warn.some(w => w.includes('尚未開放（自己沒有陷入危機時），已按開放後計算傷害'));
  assert.deepStrictEqual([sealed(run(100)), sealed(run(34)), sealed(run(30))], [false, false, true]);
  assert.ok(run(25).dmg > 0);
});

t('行動前把自己設成灼傷：剛石（表演服）的異常時威力提升照算，不用先使出這就是時代的變化！', () => {
  const id = '10284400000', run = actor => M.run(ctx({
    pairs: { [id]: require('../data/pairs/' + id + '.js') }, rules: [],
    team: [{ pairId: id, level: 200, moveLevel: 5, grid: [] }, null, null],
    actions: [{ slot: 0, key: 'm6051', target: 'center', actor }],
  })).steps[0];
  const lines = s => JSON.stringify(s.hits.center.lines);
  const off = run({}), on = run({ ailment: 'burn' });
  assert.deepStrictEqual([/熾烈熱舞/.test(lines(off)), off.warn.some(w => w.includes('尚未開放'))], [false, true]);
  assert.deepStrictEqual([/熾烈熱舞 \+50%/.test(lines(on)), on.warn.some(w => w.includes('尚未開放'))], [true, false]);
  assert.strictEqual(on.hits.center.lines.find(l => l[0] === '攻擊方')[1], off.hits.center.lines.find(l => l[0] === '攻擊方')[1]);
});

t('同步招式的開放條件：對手不出招，「受到招式攻擊」當作已開放；「行動數減少３次」要先行動３次才不再提醒', () => {
  const run = (id, ...keys) => {
    const r = M.run(ctx({ leader: 'brock', rules: [], pairs: { [id]: require(`../data/pairs/${id}.js`) }, team: [{ pairId: id, level: 150, moveLevel: 5 }, null, null], actions: keys.map(k => ({ slot: 0, key: 'm' + k, target: 'center', ally: 0 })) }));
    const last = r.steps.at(-1);
    return [last.dmg > 0, last.warn.filter(w => w.includes('開放'))];
  };
  assert.deepStrictEqual(run('10302000000', 6057), [true, []]);   // 辛俐
  const label = '尚未開放（封印狀態下自己的隊伍發動拍組招式所需的行動數減少３次時），已按開放後計算傷害';   // 米依（2025春季）
  const other = require('../data/pairs/10097400000.js').moves.find(m => m.group === 'move').id;
  assert.deepStrictEqual(run('10097400000', other, other, 6106), [true, [label]]);
  assert.deepStrictEqual(run('10097400000', other, other, other, 6106), [true, []]);
});

t('封印條件是「無」的同步招式：之前的行動條件成立過，之後手動清掉也不再提醒；沒成立過照算並提醒', () => {
  const run = (id, move, ...states) => {
    const last = M.run(ctx({ leader: 'brock', rules: [], pairs: { [id]: require(`../data/pairs/${id}.js`) }, team: [{ pairId: id, level: 150, moveLevel: 5 }, null, null],
      actions: states.map(s => ({ slot: 0, key: 'm' + move, target: 'center', ally: 0, ...s })) })).steps.at(-1);
    return [last.dmg > 0, last.warn.filter(w => w.includes('開放'))];
  };
  const circles = (...c) => ({ field: { circles: c } }), unova = { region: '合眾', cat: 'phys', level: 1 }, weather = w => ({ field: { weather: w } }), spa = n => ({ actor: { spa: n } });
  const warn = open => [true, [`尚未開放（${open}），已按開放後計算傷害`]], opened = [true, []];
  assert.deepStrictEqual(run('10145000000', 6156, circles(), circles()), warn('我方場地變成任一鬥陣時'));   // 伯特
  assert.deepStrictEqual([run('10145000000', 6156, circles(unova)), run('10145000000', 6156, circles(unova), circles())], [opened, opened]);
  assert.deepStrictEqual(run('10112910000', 6199, circles()), opened);   // 阿響（冠軍）：進場時有過鬥陣
  assert.deepStrictEqual(run('10091900000', 6076, weather('rain')), warn('天氣變成沙暴時'));   // 阿爾套裝竹蘭
  assert.deepStrictEqual(run('10091900000', 6076, weather('sandstorm'), weather('none')), opened);
  assert.deepStrictEqual(run('10008410000', 6107, spa(2), spa(0)), opened);   // 莉佳（2025春季）
});

// 隊伍第 1 格是 id，其餘照 over
const runWith = (id, actions, over = {}) => {
  const pairs = { ...PAIRS, [id]: require(`../data/pairs/${id}.js`), ...over.pairs };
  return M.run(ctx({ leader: 'blue', rules: [], ...over, pairs, team: over.team || [{ pairId: id, level: 150, moveLevel: 5, ...over.slot }, null, null], actions }));
};

t('出招前階段：對手的爆擊狀態和場上狀態也照傷害當下的（6★EX 場地型在拍組招式之前設的領域算在內），等待攻擊的那一次也列', () => {
  const field = { terrain: 'grass', weather: 'rain', circles: [{ region: '帕底亞', cat: 'phys', level: 2 }] }, foes = { center: { brkPhys: true } };
  const shown = (id, action, slot) => {
    const s = runWith(id, [{ slot: 0, target: 'center', field, foes, ...action }], { slot }).steps[0], { field: f, foes: { center, left } } = s.activeStages;
    return [s.beforeField.zone, f.zone, f.terrain, f.weather, f.circles, center.brkPhys, center.brkSpec, left.brkPhys];
  };
  const rest = ['grass', 'rain', field.circles, true, false, false], ex = { ex6: true, exRole: true };
  assert.deepStrictEqual(shown('10335000000', { key: 'sync' }, ex), ['none', 'dragon', ...rest]);   // 八朔
  assert.deepStrictEqual(shown('10335000000', { key: 'm43' }, ex), ['none', 'none', ...rest]);
  assert.deepStrictEqual(shown('10089100000', { key: 'm553' }), ['none', 'none', ...rest]);   // 美極套裝N的冰凍伏特：等待攻擊，還沒打
  assert.deepStrictEqual(shown('10335000000', { key: 'sync', field: { ...field, zone: 'poison+ex' }, foes: { center: { brkPhys: true }, left: { brkPhys: false } } }), ['none', 'poison+ex', ...rest]);
});

t('出招前階段：下次物理／特殊／拍組招式威力增強和下次效果絕佳威力提升也照傷害當下的，用掉之後就不列', () => {
  const boosts = steps => steps.map(({ activeStages: { actor } }) => [actor.upNext, actor.seNext]);
  const run = (key, set) => boosts(runWith('10250800000', [{ slot: 0, key, target: 'center', boosts: set }, { slot: 0, key: 'm223', target: 'center' }], { leader: 'brock' }).steps);
  const none = [{ phys: 0, spec: 0, sync: 0 }, false];
  assert.deepStrictEqual(run('m223', { phys: 10, seNext: true }), [[{ phys: 10, spec: 0, sync: 0 }, true], none]);
  assert.deepStrictEqual(run('sync', { sync: 3 }), [[{ phys: 0, spec: 0, sync: 3 }, false], none]);
  // 這一筆沒有手動改的也算；別種分類的這一招用不到，照樣列
  const kept = boosts(runWith('10250800000', [{ slot: 0, key: 'm223', target: 'center' }], { leader: 'brock', allies: [{ upPhys: 2, upSpec: 4 }] }).steps);
  assert.deepStrictEqual(kept, [[{ phys: 2, spec: 4, sync: 0 }, false]]);
});

t('出招前階段：氣魄照傷害當下的，拍組招式打完才提高的算在下一筆', () => {
  const actions = [{ key: 'sync' }, { key: 'm223' }, { key: 'm223', field: { syncBuff: 5 } }].map(a => ({ slot: 0, target: 'center', ...a }));
  assert.deepStrictEqual(runWith('10250800000', actions, { field: { syncBuff: 2 } }).steps.map(s => s.activeStages.actor.syncBuff), [2, 3, 5]);
});

t('出招前保留當次的增強、場地效果和剩餘次數，後續消耗不回寫上一筆', () => {
  const move = { slot: 1, key: 'm223', target: 'center' };
  const actions = [{ ...move, actor: { critNext: true, confusion: true, restrained: true, noEvade: true },
    field: { physDR: true, oppSpecDR: true, gaugeAccel: true, oppNoRaise: true } }, move];
  const [a, b] = one({ actions, rules: [], config: { confusionActs: 2, restrainedActs: 5 } }).steps;
  assert.deepStrictEqual(a.activeStages.actor.remaining, { confusion: 2, restrained: 5 });
  assert.deepStrictEqual(b.activeStages.actor.remaining, { confusion: 1, restrained: 4 });
  assert.ok(a.activeStages.actor.critNext && !b.activeStages.actor.critNext);
  for (const k of ['physDR', 'oppSpecDR', 'gaugeAccel', 'oppNoRaise']) assert.strictEqual(a.activeStages.field[k], true, k);
  const { power, attack, defense, multiplier, per } = a.hits.center.analysis;
  assert.strictEqual(Math.floor(power * attack * 0.5 / defense * multiplier), per.at(-1));
});

t('出招前階段：我方和對手的異常、妨害、禁止替換、無法閃避也列；自己的畏縮和冰凍輪到行動時就解除，不列；規則「異常／妨害無效」時對手的不列', () => {
  const shown = (actor, center, over) => { const { actor: us, foes } = runWith('10250800000', [{ slot: 0, key: 'm223', target: 'center', actor, foes: { center } }], over).steps[0].activeStages; return [us.status, foes.center.status, foes.left.status]; };
  assert.deepStrictEqual(shown({ ailment: 'burn', confusion: true, restrained: true }, { ailment: 'toxic', flinch: true, noEvade: true }), [['burn', 'confusion', 'restrained'], ['toxic', 'flinch', 'noEvade'], []]);
  assert.deepStrictEqual(shown({ ailment: 'freeze', flinch: true, trap: true }, {}), [['trap'], [], []]);
  assert.deepStrictEqual(shown({}, { ailment: 'burn', noEvade: true }, { rules: ['I'] }), [[], ['noEvade'], []]);
});

t('對手行動：這一筆不造成傷害，之後的招式吃得到被打到時的效果，前面的不受影響', () => {
  const id = '10002410000', move = 'm' + require(`../data/pairs/${id}.js`).moves.find(m => m.cat === 'phys').id;   // 琴音（隊員・小小象）：我方全體攻擊 +1
  const atk = { slot: 0, key: move, target: 'center' }, foe = { slot: 0, foe: 'left', key: '咬住' };
  const plain = runWith(id, [atk, atk]).steps, r = runWith(id, [atk, foe, atk]), s = r.steps;
  assert.deepStrictEqual([s[1].opt.kind, s[1].opt.name, s[1].dmg, s[1].hits, s[1].beforeFoes], ['foe', '咬住', 0, {}, {}]);
  assert.ok(s[1].events[0].includes('使出「咬住」→琴音'), s[1].events[0]);
  assert.ok(s[1].events.some(e => /攻擊\+1/.test(e)), s[1].events.join());
  assert.strictEqual(s[0].dmg, plain[0].dmg);
  assert.ok(s[2].dmg > plain[1].dmg, `${s[2].dmg} > ${plain[1].dmg}`);
  assert.strictEqual(r.total, s[0].dmg + s[2].dmg);
});

t('對手行動：古魯夏（浩大鯨）絕冰雪崩防禦中被打到時，反擊的傷害列在那一筆，算進總傷害', () => {
  const id = '10294000000', enter = { slot: 0, key: 'm6043', target: 'center' }, foe = { slot: 0, foe: 'left', key: '咬住' };
  const r = runWith(id, [enter, foe]), s = r.steps;
  assert.deepStrictEqual([s[0].dmg, Object.keys(s[0].hits), s[1].extra.map(x => [x.pos, x.name])], [0, [], [['left', '絕冰雪崩（反擊）']]]);
  assert.deepStrictEqual([s[0].protecting, s[0].charging, !!s[1].protecting], [true, false, false]);   // 進入防禦那一筆，卡片不給勾要害
  assert.deepStrictEqual([s[0].opt.canMiss, s[1].opt.canMiss], [false, true]);   // 也不給勾沒命中
  assert.ok(s[1].dmg > 0 && s[1].extra[0].dealt === s[1].dmg);
  assert.strictEqual(r.total, s[1].dmg);
});

t('對手行動：列出那隻對手的招式（重複的只列一次），中央多拍組招式；單體選打誰，全體打全部，拍組招式兩種都能選', () => {
  const id = '10304400000', over = { team: [{ pairId: id }, { pairId: BEA }, null] };   // 青木（度假服）：受到拍組招式攻擊時
  const step = a => runWith(id, [{ slot: 0, ...a }], over).steps[0];
  assert.deepStrictEqual(step({ foe: 'center', key: '' }).opts.map(o => [o.name, o.aim]), [['狂舞揮打', 'all'], ['惡之波動', 'one'], ['破壞光線', 'one'], ['岩崩', 'all'], ['力量強化Ｇ', null], ['特攻強化Ｇ', null], ['拍組惡之衝擊', 'pick']]);
  assert.deepStrictEqual(step({ foe: 'left', key: '' }).opts.map(o => o.name), ['咬住', '特防強化Ｇ', '破壞光線', '巨聲', '終極衝擊']);
  // 沒選時是第一個攻擊招式；右側第一招是訓練家招式
  assert.deepStrictEqual([step({ foe: 'center', key: '' }).opt.name, step({ foe: 'right', key: '' }).opt.name], ['狂舞揮打', '冰柱墜擊']);
  const up = a => step(a).after.units.slice(0, 2).map(u => u.upNext.phys), sync = { foe: 'center', key: '拍組惡之衝擊' };
  const was = step({ foe: 'left', key: '特防強化Ｇ' }).after.units.slice(0, 2).map(u => u.upNext.phys), plus = n => was.map(x => x + n);
  assert.deepStrictEqual([up(sync), up({ ...sync, all: false }), up({ ...sync, all: false, slot: 1 }), up({ foe: 'left', key: '咬住' })], [plus(1), plus(1), was, was]);
  // 換館主之後沒有這一招：照第一個攻擊招式算，並說出來
  const lost = runWith(id, [{ slot: 0, foe: 'left', key: '咬住' }], { leader: 'misty' }).steps[0];
  assert.deepStrictEqual([lost.opt.name, lost.warn], ['泡沫光線', ['這時沒有「咬住」可以用，先照「泡沫光線」計算']]);
});

t('對手行動：強化對手防禦、我方被降低的能力都留到後面；對手使出拍組招式後氣魄提高', () => {
  const run = (actions, over) => runWith(BEA, actions, { leader: 'misty', ...over }).steps.at(-1).after;
  const spd = key => ['left', 'center', 'right'].map(p => run([{ slot: 0, foe: 'left', key }]).enemies[p].stages.spd);
  assert.deepStrictEqual(spd('特防強化Ｇ'), spd('終極衝擊').map(n => n + 2));
  const gloria = '10243000000', hit = { slot: 0, key: 'm781', target: 'center' }, dmg = acts => runWith(gloria, acts).steps.at(-1).dmg;   // 小優的巨獸斬：對手的氣魄提高時 ×1.5
  assert.ok(Math.abs(dmg([{ slot: 0, foe: 'center', key: '拍組惡之衝擊' }, hit]) / dmg([hit]) - 1.5) < 0.01);
});

t('對手行動：沒有招式資料的模式用「招式攻擊」「拍組招式」，可以選打誰或全體；奧爾迪加在隊上時可以選火屬性', () => {
  const id = '10329000000', over = { mode: 'sparring', sparringStage: 'tierno', team: [{ pairId: id }, { pairId: BEA }, null] };
  const step = (a, o = over) => runWith(id, [{ slot: 0, foe: 'left', key: '', ...a }], o).steps[0], phys = a => step(a).after.units[0].upNext.phys;
  assert.deepStrictEqual(step({}).opts.map(o => [o.name, o.aim]), [['招式攻擊', 'pick'], ['拍組招式', 'pick']]);
  assert.deepStrictEqual([step({}).foeMoveTypes, step({}, { team: [{ pairId: id }, null, null] }).foeMoveTypes, runWith(BEA, [{ slot: 0, foe: 'left', key: '' }], { mode: 'sparring', sparringStage: 'tierno' }).steps[0].foeMoveTypes], [['fire'], [], []]);
  assert.deepStrictEqual([phys({}), phys({ slot: 1 }), phys({ slot: 1, all: true }), phys({ foeMoveType: 'fire' }), phys({ key: '拍組招式' }), phys({ key: '拍組招式', foeMoveType: 'fire' })].map(n => n - phys({ slot: 1 })), [1, 0, 1, 2, 0, 1]);
  // 只有一個對手時一定是中央
  assert.ok(step({}, { ...over, sparringStage: 'cheren' }).events[0].startsWith('酷豹使出「招式攻擊」'));
});

t('對手行動：皮拿照打到的拍組數提高；有機率的效果照設定，真的擲骰時換這一筆的種子會重抽', () => {
  const penny = '10327000000', over = { team: [{ pairId: penny }, { pairId: BEA }, null] };
  const sync = key => runWith(penny, [{ slot: 1, foe: 'left', key }], over).steps[0].after.units[0].upNext.sync;
  assert.deepStrictEqual([sync('咬住'), sync('巨聲'), sync('特防強化Ｇ')].map(n => n - sync('特防強化Ｇ')), [1, 2, 0]);
  const iris = (chanceAssume, seed) => runWith('10092800000', [{ slot: 0, foe: 'left', key: '終極衝擊', seed }], { slot: { grid: [1009280033] }, config: { chanceAssume } }).steps[0];
  assert.deepStrictEqual(['skip', 'apply', 'roll'].map(c => iris(c).rolled), [false, false, true]);
  assert.strictEqual(iris('apply').after.units[0].stages.atk - iris('skip').after.units[0].stages.atk, 1);
  assert.deepStrictEqual([...new Set(Array.from({ length: 20 }, (_, seed) => iris('roll', seed).after.units[0].stages.atk - iris('skip').after.units[0].stages.atk))].sort(), [0, 1]);
});

t('對手行動：讓我方畏縮不會讓時間過去，對手身上的畏縮還在；畏縮只影響被打到的那一組', () => {
  const id = '10004900000', over = { rules: ['B'], config: { chanceAssume: 'apply' }, team: [{ pairId: BEA, level: 200, moveLevel: 5 }, { pairId: id, level: 200, moveLevel: 5 }, null] };   // 規則 B：畏縮中的對手才打得動
  const flinch = { slot: 1, key: 'm6163', target: 'center' }, foe = { slot: 0, foe: 'left', key: '咬住' }, atk = { slot: 0, key: 'm6244', target: 'center' };
  const run = acts => runWith(id, acts, over).steps, plain = run([flinch, atk]), s = run([flinch, foe, atk]);
  assert.ok(plain[1].dmg > 0);
  assert.strictEqual(s[2].dmg, plain[1].dmg);
  assert.ok(s[1].events[0].includes('畏縮'), s[1].events[0]);
  assert.deepStrictEqual([s[2].warn.filter(w => w.includes('才能行動')), s[2].events.includes('彩豆的畏縮解除了')], [[], true]);
  // 手動設的畏縮、冰凍也一樣
  for (const k of ['flinch', 'ailment']) assert.strictEqual(run([flinch, { ...atk, actor: { [k]: k === 'flinch' || 'freeze' } }])[1].dmg, plain[1].dmg, k);
});

t('對手行動：露璃娜（2021冬季）被物理招式打到變成解凍頭，特殊招式不會；沒有招式資料的模式可以選物理招式', () => {
  const powder = { slot: 0, key: 'm181', target: 'center' }, foe = { slot: 0, foe: 'right', key: '冰柱墜擊' }, dmg = (acts, over) => runWith(NESSA, acts, over).steps.at(-1).dmg;
  const ice = dmg([powder]), noice = dmg([{ ...powder, actor: { form: true } }]);
  assert.ok(noice > ice);
  assert.deepStrictEqual([dmg([foe, powder]), dmg([{ slot: 0, foe: 'center', key: '惡之波動' }, powder])], [noice, ice]);
  const over = { mode: 'sparring', sparringStage: 'tierno' }, step = a => runWith(NESSA, [{ slot: 0, foe: 'left', key: '', ...a }], over).steps[0];
  assert.deepStrictEqual([step({}).foeMovePhys, step({ key: '拍組招式' }).foeMovePhys, runWith(BEA, [{ slot: 0, foe: 'left', key: '' }], over).steps[0].foeMovePhys], [true, false, false]);
  assert.deepStrictEqual([step({}), step({ foeMovePhys: true })].map(s => s.events.some(e => e.includes('變成解凍頭'))), [false, true]);
});

t('對手行動：米莫莎在碉堡的防禦狀態時，沒有招式資料的模式也可以選物理招式；擋下後對手中毒', () => {
  const MIMOSA = '10336000000', LEAF = '10017100000';   // 美極套裝葉子的超覺醒被動：對手中毒時威力提升
  const over = { mode: 'challenge', challenge: { count: 3, weak: 'grass', def: 83, spd: 83 }, team: [{ pairId: MIMOSA, level: 200, moveLevel: 5 }, { pairId: LEAF, level: 200, moveLevel: 5, sa: 5 }, null], pairs: { [LEAF]: require(`../data/pairs/${LEAF}.js`) } };
  const guard = { slot: 0, key: 'm623' }, foe = { slot: 0, foe: 'left', key: '' }, plant = { slot: 1, key: 'm338', target: 'left' };
  const run = (...acts) => runWith(MIMOSA, acts, over).steps;
  // 沒有在防禦、對手的拍組招式（擋不下）：不用選
  assert.deepStrictEqual([run(foe)[0], run(guard, foe)[1], run(guard, { ...foe, key: '拍組招式' })[1]].map(s => s.foeMovePhys), [false, true, false]);
  // 廣域防守擋下時沒有這種效果；自己瀕死後不再防禦；道館有招式資料，也不用選。打全體的招式，對準隊友也擋得到
  assert.deepStrictEqual([
    run({ slot: 0, key: 'm469' }, { ...foe, all: true })[1],
    run(guard, { slot: 0, key: 'faint' }, { ...foe, slot: 1 })[2],
    runWith(MIMOSA, [guard, { ...foe, key: '咬住' }], { team: over.team, pairs: over.pairs }).steps[1],
    run(guard, { ...foe, slot: 1, all: true })[1],
  ].map(s => s.foeMovePhys), [false, false, false, true]);
  const after = foeMovePhys => { const s = run(guard, { ...foe, foeMovePhys }, plant); return [s[1].after.enemies.left.status, s[2].dmg]; };
  const [spec, phys] = [after(undefined), after(true)];
  assert.deepStrictEqual([spec[0], phys[0]], [[], ['poison']]);
  assert.ok(phys[1] > spec[1], `${phys[1]} > ${spec[1]}`);
});

t('開場就超級進化、太晶化或輸入 HP：場地和對手的預設值是效果發動之後的，也可以再手動改掉', () => {
  const CAITLIN = '10095400000', MAY = '10126500000', JULIANA = '10287400000';
  const start = (id, sw, over) => runWith(id, [], { allies: [{ [sw]: true }], ...over });
  // 嘉德麗雅（2021秋季）的首次上場時減輕場地物理＆特殊傷害
  const caitlin = [{}, { physDR: false }].map(field => start(CAITLIN, 'mega', { field }));
  assert.deepStrictEqual(caitlin.map(r => [r.base.physDR, r.base.specDR, r.opening.field.physDR]), [[true, true, true], [true, true, false]]);
  // 小遙（2022週年慶）的上場時特防下降Ｇ１再發動一次；小青（2026週年慶）太晶化後變成一般領域
  const may = (sw, foes) => start(MAY, sw, { slot: { grid: [1012650052] }, foes }).base.foes.center.spd;
  assert.deepStrictEqual([may(''), may('mega'), may('mega', { center: { spd: 0 } })], [-1, -2, -2]);
  assert.deepStrictEqual(['', 'tera'].map(sw => start(JULIANA, sw).base.zone), ['none', 'normal']);
  // 賽寶利的首次ＨＰ減半時變成冰雹
  assert.deepStrictEqual([100, 40].map(hpPct => runWith('10273000000', [], { slot: { grid: [1027300028] }, allies: [{ hpPct }] }).base.weather), ['none', 'hail']);
});

t('對手行動：提高速度、防禦的效果會讓看這些能力的招式傷害提高', () => {
  const bite = { slot: 1, foe: 'left', key: '咬住' }, dmg = (mate, key, giver, hits) => runWith(mate, [...Array(hits).fill(bite), { slot: 0, key, target: 'center' }], { team: [{ pairId: mate, level: 200, moveLevel: 5 }, { pairId: giver }, null], pairs: { [giver]: require(`../data/pairs/${giver}.js`) } }).steps.at(-1).dmg;
  assert.ok(dmg('10225000000', 'sync', '10057000001', 3) > dmg('10225000000', 'sync', '10057000001', 0) * 1.4);   // 夥星＋希巴
  assert.ok(dmg('10015900000', 'm6173', '10206000000', 3) > dmg('10015900000', 'm6173', '10206000000', 0) * 1.4);   // 阿爾套裝小剛＋晝珠
  // 奧利薇：被打到自己速度 +2，垃圾射擊依速度升幅提升
  const olivia = '10263000000', cells = require(`../data/pairs/${olivia}.js`).grid.map(c => c.cell), gunk = { slot: 0, key: 'm' + require(`../data/pairs/${olivia}.js`).moves.find(m => m.name === '垃圾射擊').id, target: 'center' };
  const own = acts => runWith(olivia, [...acts, gunk], { slot: { grid: cells } }).steps.at(-1).dmg;
  assert.ok(own([{ ...bite, slot: 0 }]) > own([]));
});

t('對手行動：不算時間，對手的爆擊狀態不會因為對手行動而結束', () => {
  const foe = { slot: 0, foe: 'center', key: '惡之波動' };
  assert.deepStrictEqual(runWith('10000400000', [{ slot: 0, key: 'm6142', target: 'center' }, foe, foe, foe]).steps.map(s => s.after.enemies.center.brk.phys), [true, true, true, true]);
});

t('對手行動：我方的異常狀態妨害賦予無效狀態不會因為對手行動而結束，之後對手的招式都不會讓我方陷入', () => {
  const foe = { slot: 0, foe: 'left', key: '咬住' };   // 畏縮
  const last = acts => { const u = runWith('10216000000', acts, { config: { chanceAssume: 'apply' } }).steps.at(-1).after.units[0]; return [u.nullified, u.status.map(s => s.k)]; };
  assert.deepStrictEqual([last([foe]), last([{ slot: 0, key: 'm12160' }, foe, foe])], [[false, ['flinch']], [true, []]]);
});

t('對手行動：我方場地的異常狀態防禦、異常狀態反彈狀態不會因為前面的行動而結束', () => {
  const heat = { slot: 0, foe: 'center', key: '熱風' };   // 夏伯：我方全體灼傷（當作發生）
  const burned = (id, acts) => runWith(id, acts, { leader: 'blaine', team: [{ pairId: id }, { pairId: KORRINA }, null], config: { chanceAssume: 'apply' } }).steps.at(-1).after.units.slice(0, 2).map(u => u.status.map(s => s.k));
  for (const [id, key] of [['10178000000', 'm11780'], ['10246000000', 'm12460']]) {   // 莉拉（防禦）、彼特（反彈）
    assert.deepStrictEqual(burned(id, [heat]), [['burn'], ['burn']], id);
    assert.deepStrictEqual(burned(id, [{ slot: 0, key }, ...Array(3).fill({ slot: 1, key: 'm6185', target: 'center' }), heat, heat]), [[], []], id);   // 時間會走的話，第二次熱風時已經超過狀態的 50 秒
  }
});

t('對手行動可以勾沒命中：發動「對手攻擊失敗時」的效果；必中的招式、拍組招式、訓練家招式不給勾', () => {
  const id = '10318000000', kick = { slot: 0, key: 'm' + require(`../data/pairs/${id}.js`).moves.find(m => m.cat === 'phys' && m.group === 'move').id, target: 'center' };   // 克拉韋爾：下次物理招式威力增強 +2
  const grid = [require(`../data/pairs/${id}.js`).grid.find(c => c.name === '對手失敗時賦予物理增強(２)９').cell], foe = { slot: 0, foe: 'left', key: '咬住' };
  const run = (acts, over) => runWith(id, acts, { slot: { grid }, ...over }), dmg = acts => run([...acts, kick]).steps.at(-1).dmg;
  assert.strictEqual(dmg([foe]), dmg([]));
  assert.ok(Math.abs(dmg([{ ...foe, miss: true }]) / dmg([]) - 1.8) < 0.02);
  assert.deepStrictEqual(run([{ slot: 0, foe: 'center', key: '' }]).steps[0].opts.map(o => [o.name, o.canMiss]), [['狂舞揮打', true], ['惡之波動', true], ['破壞光線', true], ['岩崩', true], ['力量強化Ｇ', false], ['特攻強化Ｇ', false], ['拍組惡之衝擊', false]]);
  const star = run([{ slot: 0, foe: 'center', key: '高速星星', miss: true }], { leader: 'misty' }).steps[0];
  assert.deepStrictEqual([star.opt.name, star.opt.canMiss, star.events[0].includes('沒命中')], ['高速星星', false, false]);
  const thunder = weather => run([{ slot: 0, foe: 'right', key: '打雷', miss: true }], { leader: 'surge', field: { weather } }).steps[0];
  assert.deepStrictEqual(['none', 'rain', 'rain+ex'].map(w => [thunder(w).opt.canMiss, thunder(w).events[0].includes('沒命中')]), [[true, true], [false, false], [false, false]]);
  assert.deepStrictEqual(run([foe], { mode: 'sparring', sparringStage: 'tierno' }).steps[0].opts.map(o => [o.name, o.canMiss]), [['招式攻擊', true], ['拍組招式', false]]);
});

t('我方天氣必中的招式：這時下雨就不給勾沒命中，開場天氣和這一筆改的天氣都算', () => {
  const storm = { slot: 0, key: 'm846', target: 'center', miss: true };   // 鬥子（龍捲雲）的枯葉風暴：命中 80，下雨時必中
  const look = (weather, act = storm) => { const s = runWith('10004000001', [act], { field: { weather } }).steps[0]; return [s.opt.canMiss, s.dmg > 0]; };
  assert.deepStrictEqual(
    [look('none'), look('rain'), look('rain+ex'), look('none', { ...storm, field: { weather: 'rain' } }), look('rain', { ...storm, field: { weather: 'none' } })],
    [[true, false], [false, true], [false, true], [false, true], [true, false]]);
  // 前面美極套裝克麗絲的求雨讓天氣變成下雨：後面那一筆也不給勾
  const kris = '10018100000', pairs = { [kris]: require(`../data/pairs/${kris}.js`) };
  const team = [{ pairId: '10004000001', level: 150, moveLevel: 5 }, { pairId: kris, level: 150, moveLevel: 5 }, null];
  const after = runWith('10004000001', [{ slot: 1, key: 'm240' }, storm], { field: { weather: 'none' }, pairs, team }).steps[1];
  assert.deepStrictEqual([after.opt.canMiss, after.dmg > 0], [false, true]);
});

t('命中率和要害機率交給勾選框旁邊寫，不列成注意事項', () => {
  const ROCK = 'm223';   // 彩豆的爆裂拳，命中 50
  const [hit, missed, sure] = M.run(ctx({ actions: [{ slot: 1, key: ROCK, target: 'center' }, { slot: 1, key: ROCK, target: 'center', miss: true }, { slot: 2, key: 'm409', target: 'center' }] })).steps;
  assert.deepStrictEqual([hit.acc, missed.acc, sure.acc], [50, 50, null]);   // 勾了沒命中也照樣給命中率；命中 100 的招式，命中率和閃避率都沒改時不給
  assert.ok(hit.hits.center.pCrit > 0 && hit.hits.center.pCrit < 1);
  assert.ok([hit, missed, sure].every(s => s.warn.every(w => !/命中率|要害機率/.test(w))));
});

t('命中率算進自己的命中率和對手的閃避率，命中 100 的招式也會沒命中；無法閃避的對手不算，全體招式各對手不同時有最低和最高', () => {
  const PUNCH = { slot: 1, key: 'm223', target: 'center' }, DRAIN = { slot: 2, key: 'm409', target: 'center' }, ALL = { slot: 2, key: 'm6186' };   // 命中 50、命中 100、命中 100 打全體
  const acc = action => { const s = one({ actions: [action] }).steps[0]; assert.ok(s.warn.every(w => !/命中率/.test(w)), s.warn.join('｜')); return [s.acc, s.accMax]; };
  const eva = (action, center, left = 0) => acc({ ...action, foes: { center: { eva: center }, left: { eva: left } } });
  assert.deepStrictEqual([0, 1, 6, -1, -6].map(n => eva(PUNCH, n)), [[50, 50], [43, 43], [25, 25], [58, 58], [null, null]]);
  assert.deepStrictEqual([0, 1, -6].map(n => eva(DRAIN, n)), [[null, null], [86, 86], [null, null]]);
  assert.deepStrictEqual([acc({ ...DRAIN, actor: { acc: -1 } }), acc({ ...PUNCH, actor: { acc: 2 }, foes: { center: { eva: 2 } } })], [[86, 86], [50, 50]]);
  assert.deepStrictEqual(eva(ALL, 6, 1), [50, 100]);   // 右邊沒改：一定命中
  assert.deepStrictEqual(acc({ ...ALL, foes: { center: { eva: -6 }, left: { eva: 6 }, right: { eva: 1 } } }), [50, 100]);   // 閃避率降低也不會超過 100%；最低和最高不一定是第一隻和最後一隻
  assert.deepStrictEqual(acc({ ...ALL, foes: { center: { eva: 6, noEvade: true }, left: { eva: 1 } } }), [86, 100]);
  assert.deepStrictEqual(eva(DRAIN, 0, 6), [null, null]);   // 打中央，左邊的閃避率不算
  assert.strictEqual(one({ foes: Object.fromEntries(M.POS.map(p => [p, { present: false }])), actions: [PUNCH] }).steps[0].acc, 50);   // 場上沒有對手：照招式的命中
});

t('對手的能力改了，看那項能力的威力跟著變；提高的能力（含要害等級）會被奪走', () => {
  const dmg = (id, key, center) => runWith(id, [{ slot: 0, key, target: 'center', foes: { center } }]).steps[0].dmg;
  const ratio = (id, key, stat) => +(dmg(id, key, { [stat]: -6 }) / dmg(id, key, {})).toFixed(2);
  // 對手某一項能力降得越低越強的拍組招式：小楓（2023夏季）看攻擊、鬥也＆冰伊布看特攻、阿波羅看速度；阿爾套裝N 的暗黑爆破・暝天七項都看
  assert.deepStrictEqual([ratio('10031400000', 'sync', 'atk'), ratio('10020000008', 'sync', 'spa'), ratio('10141000000', 'sync', 'spe')], [2, 2, 2]);
  assert.deepStrictEqual(['acc', 'eva'].map(stat => ratio('10089900000', 'm6111', stat)), [1.6, 1.6]);
  // 美極套裝可爾妮的暗影偷盜
  const steal = runWith('10012100000', [{ slot: 0, key: 'm672', target: 'center', foes: { center: { atk: 2, crit: 3 } } }]).steps[0];
  const own = runWith('10012100000', [{ slot: 0, key: 'm672', target: 'center' }]).steps[0].activeStages.actor;
  assert.deepStrictEqual([steal.activeStages.actor.atk - own.atk, steal.activeStages.actor.crit - own.crit], [2, 3]);
  assert.deepStrictEqual([steal.activeStages.foes.center.atk, steal.activeStages.foes.center.crit], [0, 0]);
  // 只進入等待攻擊、還沒攻擊的那一筆（美極套裝N的冰凍伏特）也列得出來
  const wait = runWith('10089100000', [{ slot: 0, key: 'm553', target: 'center', foes: { center: { spe: -6 } } }]).steps[0];
  assert.deepStrictEqual([wait.charging, wait.activeStages.foes.center.spe], [true, -6]);
});

t('小剛的對手：顛倒把提高的防禦轉為負值後，改別的項目不會動到防禦；手動選負的防禦還是 0', () => {
  const invert = { slot: 0, key: 'm576', target: 'center' }, chop = center => ({ slot: 0, key: 'm280', target: 'center', foes: { center } });   // 鬥子（2022夏季）：顛倒、劈瓦
  const last = center => { const s = runWith('10004410000', [invert, chop(center)], { leader: 'brock', foes: { center: { def: 4 } } }).steps[1]; return [s.activeStages.foes.center.def, s.dmg]; };
  const was = last({});
  assert.strictEqual(was[0], -4);
  for (const change of [{ ailment: 'burn' }, { noEvade: true }, { rebuff: { fire: -1 } }, { brkSpec: true }, { spe: -6 }]) assert.deepStrictEqual(last(change), was, JSON.stringify(change));
  assert.deepStrictEqual([-3, 0, 2].map(def => last({ def })[0]), [0, 0, 2]);
});

t('對手提高的能力：對手行動的強化Ｇ會被暗影偷盜奪走；「對手能力無法提升」開場照被動，整場或單筆都能切換', () => {
  const KORRINA = '10012100000', steal = { slot: 0, key: 'm672', target: 'center' }, up = { slot: 0, foe: 'center', key: '力量強化Ｇ' };
  const last = (actions, over) => runWith(KORRINA, actions, over).steps.at(-1);
  const plain = last([steal]).dmg;
  assert.ok(last([up, steal]).dmg > plain * 1.3, `${last([up, steal]).dmg} / ${plain}`);   // 中央的攻擊 +2 變成自己的
  assert.strictEqual(last([up, steal], { field: { oppNoRaise: true } }).dmg, plain);   // 擋下來了，沒東西可以奪
  const first = { slot: 0, key: 'm325', target: 'center' };
  const r = runWith(KORRINA, [{ ...first, field: { oppNoRaise: true } }, up, steal]);
  assert.deepStrictEqual([r.base.oppNoRaise, r.steps[0].beforeField.oppNoRaise, r.steps[2].beforeField.oppNoRaise], [false, false, true]);
  assert.strictEqual(r.steps[2].dmg, runWith(KORRINA, [first, steal]).steps[1].dmg);
  // 阿爾套裝N：上場時就是能力無法提升，關掉後對手的特防強化Ｇ才會生效
  const N = '10089900000', nMove = { slot: 0, key: 'm' + require(`../data/pairs/${N}.js`).moves[0].id, target: 'center' };
  const spdUp = field => runWith(N, [{ slot: 0, foe: 'left', key: '特防強化Ｇ' }, nMove], { field }).steps[1].beforeFoes.center.spd;
  assert.strictEqual(runWith(N, []).base.oppNoRaise, true);
  assert.deepStrictEqual([spdUp({}), spdUp({ oppNoRaise: false })], [0, 2]);
});

t('我方場地的減輕物理／特殊傷害狀態：開場讀得到、可以開關，看它的招式跟著變', () => {
  const MEI = '10255000001', GUY = '10367000000';
  const mei = runWith(MEI, []).base;   // 美蓉上場時減輕特殊傷害；開場關掉，第一步就看不到
  const off = runWith(MEI, [{ slot: 0, key: 'm' + require(`../data/pairs/${MEI}.js`).moves[0].id, target: 'center' }], { field: { specDR: false } });
  assert.deepStrictEqual([mei.physDR, mei.specDR, off.base.specDR, off.steps[0].beforeField.specDR], [false, true, true, false]);
  // 蓋伊：卡洛斯的分析開鬥陣，互助精神再減輕物理＆特殊，日光束・四式威力 ×2；這一步關掉就回到 ×1（晴天才不用蓄力）
  const beam = field => runWith(GUY, [{ slot: 0, key: 'm8216' }, { slot: 0, key: 'm6217', target: 'center', field }], { field: { weather: 'sunny' } }).steps[1];
  const both = beam(), none = beam({ physDR: false, specDR: false });
  assert.deepStrictEqual([both.beforeField.physDR, both.beforeField.specDR], [true, true]);   // 這一步的開關之前，由技能設定
  assert.ok(none.dmg > 0 && Math.abs(both.dmg - none.dmg * 2) <= 4, `${both.dmg} ${none.dmg}`);
});

t('等待攻擊：只進入等待的那一筆標成 charging、沒有傷害；再選一次才攻擊（美極套裝N 冰凍伏特）', () => {
  const ice = { slot: 0, key: 'm553', target: 'center' };
  const s = runWith('10089100000', [ice, ice]).steps;
  assert.deepStrictEqual(s.map(x => [x.charging, x.opt.canMiss, Object.keys(x.hits).length > 0]), [[true, false, false], [false, true, true]]);
  assert.ok(s[0].events.some(x => x.endsWith('進入等待攻擊狀態')));
});

t('多個極巨化招式：每一招都排得進清單；舊的 key「max」照 max（奇巴納（2022週年慶））', () => {
  const RAIHAN = '10257400000';
  const u = runWith(RAIHAN, []).units[0];
  assert.deepStrictEqual(M.actionsOf(u).filter(o => o.kind === 'max').map(o => [o.key, o.move.id, o.attack]), [['max', 7034, true], ['max7022', 7022, true], ['max7039', 7039, false]]);
  const used = key => runWith(RAIHAN, [{ slot: 0, key, target: 'center' }]).steps[0];
  const [first, second] = [used('max'), used('max7022')];
  assert.deepStrictEqual([first.opt.move.id, second.opt.move.id], [7034, 7022]);
  assert.deepStrictEqual([first.after.field.weather, second.after.field.weather?.key], [null, 'sunny']);   // 極巨火爆讓天氣變成日照強烈
});

t('同名的兩個極巨化招式寫出物理、特殊；每一組的行動清單都沒有同名的招式', () => {
  const fs = require('fs'), dir = path.join(root, 'data', 'pairs'), twins = {};
  for (const f of fs.readdirSync(dir).filter(n => n.endsWith('.js'))) {
    const pair = require(path.join(dir, f)), list = M.actionsOf(E.buildUnit(pair, { level: 200, moveLevel: 5 }, 0));
    assert.strictEqual(new Set(list.map(o => o.name)).size, list.length, pair.name);
    const renamed = list.filter(o => o.name !== o.move.name);
    if (renamed.length) twins[pair.id] = renamed.map(o => o.key + ' ' + o.name).join('、');
  }
  assert.deepStrictEqual(twins, {
    10000100000: 'max 超極巨萬雷轟頂（特殊）、max7042 超極巨萬雷轟頂（物理）', 10000800001: 'max 極巨草原（物理）、max7026 極巨草原（特殊）',
    10021800001: 'max 極巨火爆（特殊）、max7021 極巨火爆（物理）', 10106800000: 'max 極巨閃電（特殊）、max7027 極巨閃電（物理）',
    10252000000: 'max 超極巨百火焚野（特殊）、max7052 超極巨百火焚野（物理）', 10272000000: 'max 極巨酸毒（特殊）、max7009 極巨酸毒（物理）',
  });
});

t('換型態後清單裡的拍組招式跟著換（小優（競技服）極巨飛衝後是飛行型態的拍組招式）', () => {
  const ids = first => runWith('10243810000', [{ slot: 0, key: first, target: 'center' }, { slot: 0, key: 'sync', target: 'center' }]).steps.map(x => x.opt.move.id);
  assert.deepStrictEqual([ids('max'), ids('max7007'), ids('max7005')], [[7050, 98800], [7007, 98900], [7005, 99000]]);
});

t('被動的追加傷害另外列在 step.extra，加進累計，不蓋掉招式本身打同一隻的傷害', () => {
  const DAWN = '10116410000';   // 小光（2023新春）：以對手為對象的寶可夢招式後打目標
  const pairs = { ...PAIRS, [DAWN]: require(path.join(root, 'data', 'pairs', DAWN + '.js')) };
  const r = M.run(ctx({ pairs, round: 1, team: [{ pairId: DAWN, level: 200, moveLevel: 5 }, null, null], actions: [{ slot: 0, key: 'm8044', target: 'left' }] }));
  const [s] = r.steps;
  assert.deepStrictEqual([Object.keys(s.hits), s.extra.map(x => [x.name, x.pos])], [['left'], [['追加傷害', 'left']]]);
  assert.strictEqual(s.extra[0].analysis.hp, s.hits.left.analysis.hp - s.hits.left.dealt);
  assert.ok(s.extra[0].dealt > 0 && s.extra[0].lines.length > 0);
  assert.strictEqual(r.foes.left.dealt, s.hits.left.dealt + s.extra[0].dealt);
  assert.strictEqual(r.total, s.dmg);
});

t('傷害抽樣：同種子重現，重抽單一行動不改下一筆；未開啟時仍用最低亂數', () => {
  const run = (seed, damageRoll) => one({ config: { damageRoll, randomSeed: 33 },
    actions: [seed, 6].map(seed => ({ slot: 1, key: CROSS, seed })) });
  const a = run(2, 'roll'), b = run(4, 'roll');
  const amounts = r => r.steps.map(s => Object.values(s.hits).map(h => h.dealt + h.overkill));
  assert.deepStrictEqual(amounts(a), amounts(run(2, 'roll')));
  assert.notDeepStrictEqual(amounts(a)[0], amounts(b)[0]);
  assert.deepStrictEqual(amounts(a)[1], amounts(b)[1]);
  assert.ok(a.steps.every(s => s.rolled));
  assert.equal(a.total, a.steps.reduce((sum, s) => sum + s.dmg, 0));
  const normal = run(2);
  assert.ok(normal.steps.every(s => !s.rolled));
  assert.deepStrictEqual(amounts(normal), normal.steps.map(s => Object.values(s.hits).map(h => h.min)));
});

t('全體攻擊逐一保留取整後亂數、倍率、溢出與場地紀錄', () => {
  const r = one({ field: { weather: 'rain', zone: 'fighting' }, foes: { center: { hpPct: 0.01 } } });
  const step = r.steps[0];
  assert.equal(r.opening.field.weather, 'rain');
  assert.equal(step.fieldAfter.zone, 'fighting');
  assert.equal(Object.keys(step.hits).length, 3);
  for (const [pos, hit] of Object.entries(step.hits)) {
    assert.equal(hit.analysis.hp, r.foes[pos].startHp);
    assert.equal(hit.analysis.per.length, 11);
    assert.equal(hit.analysis.per[0], hit.min);
    assert.equal(hit.analysis.per.at(-1), hit.max);
    assert.ok(hit.analysis.factors.some(x => x.includes('領域')));
    assert.equal(hit.dealt + hit.overkill, hit.min);
  }
  assert.ok(step.hits.center.overkill > 0);
});

// 每次行動前計量槽都是滿的：6 格，特殊規則「我方計量槽上限－2」（C）時 4 格
const gaugeHits = (id, keys, over) => {
  const pair = require(path.join(root, 'data', 'pairs', id + '.js'));
  const r = M.run(ctx({ pairs: { [id]: pair }, team: [{ pairId: id, level: 150, moveLevel: 5 }, null, null], leader: 'misty', round: 1, rules: [],
    actions: keys.map(key => ({ slot: 0, key, target: 'center' })), ...over }));
  return r.steps.map(s => s.hits.center);
};
const gaugeLines = (...args) => gaugeHits(...args).map(h => h?.lines.map(l => l[1]).join('｜').match(/計量槽 \S+ 格）? \+[\d.]+%|消耗 \S+ 格計量槽 ×[\d.]+/)?.[0]);
t('看計量槽格數的威力：每次行動前計量槽都是滿的，有規則 C 時少 2 格', () => {
  const [LANCE, SONIA, ASH] = ['10111400000', '10259400000', '10264000000'];
  // 破壞光線消耗 4 格：連用兩次，第二次出招前也是滿的
  assert.deepStrictEqual(gaugeLines(LANCE, ['m63', 'm63']), ['計量槽 6 格） +30%', '計量槽 6 格） +30%']);
  assert.deepStrictEqual(gaugeLines(LANCE, ['m63', 'm63'], { rules: ['C'] }), ['計量槽 4 格） +20%', '計量槽 4 格） +20%']);
  assert.deepStrictEqual([[], ['C']].map(rules => gaugeLines(SONIA, ['sync'], { rules })[0]), ['計量槽 6 格） +100%', '計量槽 4 格） +66.67%']);
  // 友情十萬伏特用掉剩下的計量槽
  assert.deepStrictEqual([[], ['C']].map(rules => gaugeLines(ASH, ['m6001'], { rules })[0]), ['消耗 6 格計量槽 ×2.500', '消耗 4 格計量槽 ×2.000']);
  // 這一輪本來就有規則 C（小霞第 5 輪）；自己拿掉之後是 6 格
  assert.deepStrictEqual([null, []].map(rules => gaugeLines(LANCE, ['m63'], { round: 5, rules })[0]), ['計量槽 4 格） +20%', '計量槽 6 格） +30%']);
  // 沒改過規則時（rules: null）第一筆也是滿的。破壞光線要等到 4 格才放得出來，看不出有沒有補滿，所以用拍組招式
  assert.deepStrictEqual([1, 5].map(round => gaugeLines(SONIA, ['sync'], { round, rules: null })[0]), ['計量槽 6 格） +100%', '計量槽 4 格） +66.67%']);
  // 傷害也照格數變：6 格和 4 格的比例
  for (const [id, key, ratio] of [[LANCE, 'm63', 1.3 / 1.2], [SONIA, 'sync', 2 / (1 + 4 / 6)], [ASH, 'm6001', 2.5 / 2]]) {
    const [full, less] = [[], ['C']].map(rules => gaugeHits(id, [key], { rules })[0].avg);
    assert.ok(Math.abs(full / less - ratio) < 0.01, `${id} ${full}／${less}`);
  }
});

t('每個拍組的每個攻擊招式：石盤點滿時，傷害算式裡沒有無限大，也沒有頂到單發傷害上限', () => {
  const fs = require('fs'), dir = path.join(root, 'data', 'pairs'), attack = m => m && m.cat !== 'status';
  for (const f of fs.readdirSync(dir).filter(n => n.endsWith('.js'))) {
    const pair = require(path.join(dir, f)), learnable = pair.learnable || [];
    const slot = { pairId: pair.id, level: 150, moveLevel: 5, grid: pair.grid.map(c => c.cell), moves: [...pair.moves, ...learnable].map(m => m.id) };
    const keys = [...[...pair.moves, ...learnable, ...(pair.formMoves || []), pair.teraMove, pair.followUpMove].filter(attack).map(m => 'm' + m.id),
      ...(attack(pair.sync) ? ['sync'] : []), ...(attack(pair.max) ? ['max'] : []), ...(pair.otherMax || []).filter(attack).map(m => 'max' + m.id)];
    for (const key of keys) {
      // 有些招式要先用過拍組招式或其他招式、換了型態、多等一次才打得出來：前後都用，至少要打中一次
      const actions = [key, 'sync', ...pair.moves.map(m => 'm' + m.id), key, key].map(k => ({ slot: 0, key: k }));
      const { steps } = M.run(ctx({ pairs: { [pair.id]: pair }, team: [slot, null, null], leader: 'misty', round: 1, rules: [], actions }));
      const hits = steps.filter(s => s.opt.key === key).flatMap(s => Object.values(s.hits));
      assert.ok(hits.length, `${pair.name} ${key} 沒有打中`);
      for (const h of hits) {
        assert.doesNotMatch(JSON.stringify(h.lines), /Infinity|NaN|∞/, `${pair.name} ${key}`);
        assert.ok(h.max < 9999999, `${pair.name} ${key} ${h.max}`);
      }
    }
  }
});

t('停用行動時保留原位，略過我方傷害、退場和對手行動，啟用後重新計算', () => {
  const hit = { slot: 1, key: CROSS, seed: 42 };
  const actions = [
    { ...hit, paused: true },
    { slot: 1, key: M.FAINT.key, paused: true },
    { slot: 2, foe: 'center', key: '', paused: true },
    hit,
  ];
  const result = one({ actions }), baseline = one({ actions: [hit] });
  assert.strictEqual(result.steps.length, 4);
  for (const step of result.steps.slice(0, 3)) {
    assert.strictEqual(step.dmg, 0);
    assert.deepStrictEqual(step.after, one({ actions: [] }).final);
    assert.ok(step.opt.name.startsWith('已停用'));
  }
  assert.strictEqual(result.total, baseline.total);
  assert.deepStrictEqual(result.final, baseline.final);
  delete actions[0].paused;
  assert.strictEqual(one({ actions }).total, one({ actions: [hit, hit] }).total);
});

t('未指定招式時，停用行動仍保留我方及對手的預設招式名稱', () => {
  for (const action of [{ slot: 1, key: '' }, { slot: 1, foe: 'center', key: '' }]) {
    const active = one({ actions: [action] }).steps[0];
    const paused = one({ actions: [{ ...action, paused: true }] }).steps[0];
    assert.equal(paused.opt.name, '已停用・' + active.opt.name);
    assert.equal(paused.opt.key, active.opt.key);
  }
  // 格子空著時沒有招式可以對：照選的寫名稱，不寫代號（不認得的才照原樣）
  assert.deepStrictEqual([CROSS, 'sync', 'max', '', 'm1'].map(key => one({ team: [null, null, null], actions: [{ slot: 1, key, paused: true }] }).steps[0].opt.name),
    ['剛強破壞之十字劈', '拍組招式', '極巨化招式', '行動', 'm1'].map(x => '已停用・' + x));
});

t('挑戰模式的對手 HP 沒有上限，當作 HP 全滿：鹽水不加倍，捏碎不降低；道館模式照對手的 HP %', () => {
  const lines = (id, key, over) => Object.fromEntries(soloRun(id, [{ slot: 0, key, target: 'center' }], over).steps[0].hits.center.lines);
  const challenge = { mode: 'challenge', challenge: { count: 1, weak: 'water', def: 83, spd: 83 } }, half = { foes: { center: { hpPct: 50 } } };
  const BRINE = ['10018100000', 'm362'], CRUSH = ['10134000000', 'm462'];
  assert.strictEqual(lines(...BRINE, challenge)['招式條件'], undefined);
  assert.match(lines(...BRINE, half)['招式條件'], /對手 HP 一半以下 ×2/);
  assert.match(lines(...CRUSH, challenge)['招式條件'], /對手剩餘 HP 100% ×1$/);
  assert.match(lines(...CRUSH, half)['招式條件'], /對手剩餘 HP 50% ×0\.7$/);
});

t('換了拍組：行動記的是別組的招式時說出原本的名稱、標成要重選；自己的招式這時不能用的不算', () => {
  const step = (slot, key) => one({ actions: [{ slot, key }] }).steps[0];
  const swapped = step(2, CROSS), text = name => `原本選的${name}要重選，先照「${swapped.opt.name}」計算`;
  assert.deepStrictEqual([swapped.repick, swapped.lost, swapped.warn[0]], [true, text('「剛強破壞之十字劈」'), text('「剛強破壞之十字劈」')]);
  assert.deepStrictEqual([step(2, 'max').lost, step(2, 'm0').lost], [text('「極巨化招式」'), text('招式')]);
  for (const key of [CROSS, '']) assert.deepStrictEqual([step(1, key).repick, step(1, key).lost], [false, null]);
  const own = soloRun('10090100000', [{ slot: 0, key: 'm354' }]).steps[0];   // 換型態之後才有的招式
  assert.deepStrictEqual([own.repick, own.warn], [false, ['這時沒有「精神突進」可以用，先照「試試看吧！」計算']]);
  // 每一種來源的招式都找得到名稱
  const fs = require('fs'), dir = path.join(root, 'data', 'pairs'), all = fs.readdirSync(dir).filter(n => n.endsWith('.js')).map(n => require(path.join(dir, n)));
  const from = pick => { const pair = all.find(p => pick(p)); return [pair, pick(pair)]; };
  for (const [prefix, [pair, move]] of [['m', from(p => p.teraMove)], ['m', from(p => p.followUpMove)], ['m', from(p => p.formMoves?.[0])], ['m', from(p => p.learnable?.[0])], ['max', from(p => p.otherMax?.[0])]]) {
    assert.strictEqual(one({ pairs: { ...PAIRS, [pair.id]: pair }, actions: [{ slot: 2, key: prefix + move.id }] }).steps[0].lost, text(`「${move.name}」`));
  }
  // 學院拍組沒帶的招式也要重選
  const [academy, move] = from(p => p.learnable?.find(m => !(p.defaultMoves || []).includes(m.id)));
  for (const [m, moves] of [[move], [academy.moves[0], academy.learnable.slice(0, 4).map(x => x.id)]]) {
    const left = soloRun(academy.id, [{ slot: 0, key: 'm' + m.id }], { team: [{ pairId: academy.id, level: 200, moveLevel: 5, moves }, null, null] }).steps[0];
    assert.deepStrictEqual([left.repick, left.lost], [true, `原本選的「${m.name}」要重選，先照「${left.opt.name}」計算`]);
  }
});

t('改打別隻：選的對手不在場或已經倒下時說出實際打的那一隻；全體招式、打得到、沒有對手時沒有', () => {
  const PUNCH = PAIRS[BEA].moves.find(m => m.name === '爆裂拳'), key = 'm' + PUNCH.id;
  const last = over => one({ actions: [{ slot: 1, key, target: 'center' }], ...over }).steps.at(-1);
  const gone = { present: false };
  assert.strictEqual(last().redirect, null);
  const absent = last({ foes: { center: gone } });
  assert.deepStrictEqual([absent.redirect, Object.keys(absent.hits)], [{ from: 'center', to: 'left' }, ['left']]);
  assert.deepStrictEqual(last({ foes: { center: gone, left: gone } }).redirect, { from: 'center', to: 'right' });
  // 沒選目標的是中央
  assert.deepStrictEqual(last({ foes: { center: gone }, actions: [{ slot: 1, key }] }).redirect, { from: 'center', to: 'left' });
  // 前一筆打倒了中央
  const hit = { slot: 1, key, target: 'center' }, fainted = one({ foes: { center: { hpPct: 0.01 } }, actions: [hit, hit] }).steps;
  assert.deepStrictEqual(fainted.map(s => s.redirect), [null, { from: 'center', to: 'left' }]);
  assert.strictEqual(last({ foes: { center: gone }, actions: [{ slot: 1, key: CROSS, target: 'center' }] }).redirect, null);
  const none = last({ foes: { left: gone, center: gone, right: gone } });
  assert.deepStrictEqual([none.redirect, none.dmg], [null, 0]);
  // 單體挑戰只有中央那一隻，存著的目標不算
  assert.strictEqual(last({ mode: 'challenge', challenge: { count: 1, weak: 'fire', def: 100, spd: 100 }, actions: [{ slot: 1, key, target: 'left' }] }).redirect, null);
  // 揮指抽到全體招式、或當作沒造成傷害時沒有「改打哪一隻」；抽到單體的有
  const spin = config => {
    const r = soloRun('10106400000', [0, 1, 2, 3, 4, 5, 6, 7].map(seed => ({ slot: 0, key: 'm118', target: 'center', seed })), { rules: [], foes: { center: gone }, config });
    assert.strictEqual(r.total, r.steps.reduce((sum, s) => sum + s.dmg, 0));   // 每一下只算進累計一次
    return r.steps;
  };
  assert.ok(spin({ randomAssume: 'best' }).every(s => s.dmg > 0));
  assert.ok(spin({ randomAssume: 'skip' }).every(s => s.redirect === null));
  const drawn = spin({ randomAssume: 'roll' }).map(s => [Object.keys(s.hits).length, s.redirect?.to]);
  assert.ok(drawn.some(([n]) => n === 2) && drawn.some(([n]) => n === 1));
  for (const [n, to] of drawn) assert.strictEqual(to, n === 1 ? 'left' : undefined);
});

t('時間不走：每一筆之後列出的狀態，和下一筆出招前的一樣（一筆行動超過 16 秒，對手的畏縮也不會列成解除）', () => {
  const id = '10019900000', team = [{ pairId: id }, { pairId: BEA }, { pairId: KORRINA }];   // 小悠（冠軍）的斷崖之劍・紅：畏縮；可爾妮的波導彈・神氣：約 20 秒
  const { steps } = runWith(id, [{ slot: 0, key: 'm6109', target: 'center' }, { slot: 2, key: 'm6185', target: 'center' }, { slot: 1, key: CROSS }], { team });
  assert.deepStrictEqual(steps.slice(1).map(s => s.beforeFoes.center.status), [['flinch'], ['flinch']]);
  assert.deepStrictEqual(steps.map(s => s.after.enemies.center.status), [['flinch'], ['flinch'], ['flinch']]);
});

t('隨機效果取對傷害最有利的：阿球被打時抽到的狀態照傷害選，不會比當作沒發生低', () => {
  // 阿渡＆哈克龍有兩個看麻痺的條件，烏羽＆蜈蚣王只有石盤這一個看中毒的，但中毒時烏羽的拍組招式傷害高得多；先中了麻痺，烏羽的招式就不能再讓對手中毒
  const ids = ['10282000000', '10369000000', '10111000001'], pairs = Object.fromEntries(ids.map(id => [id, require(`../data/pairs/${id}.js`)]));
  const cell = pairs[ids[1]].grid.find(c => c.name === '對手中毒時拍組招式↑９').cell;
  const run = randomAssume => runWith(ids[0], [{ slot: 0, foe: 'center' }, { slot: 1, key: 'm8215' }, { slot: 1, key: 'm6257' }, { slot: 1, key: 'sync' }], {
    pairs, team: ids.map(id => ({ pairId: id, level: 200, moveLevel: 5, sa: 5, grid: id === ids[1] ? [cell] : [] })), mode: 'challenge', challenge: { count: 1, weak: 'poison', def: 100, spd: 100 }, config: { randomAssume },
  });
  const skip = run('skip'), best = run('best');
  assert.ok(best.steps[0].events.some(e => e.includes('當作陷入中毒')), best.steps[0].events.join());
  assert.ok(skip.total > 0 && best.total >= skip.total, `${best.total} ${skip.total}`);
});

t('隨機效果取對傷害最有利的：頁面上改過的規則，從開場的抽選就算進去', () => {
  // 艾莉絲（冠軍）開場隨機降低對手一種能力。電次（2022新春）只有特殊招式，要降特防；小霞第 6 輪是特殊傷害０，沒有幫助，改抽攻擊（艾莉絲的拍組招式看對手降低的總階數）
  const ids = ['10092800000', '10115400000'], pairs = Object.fromEntries(ids.map(id => [id, require(`../data/pairs/${id}.js`)]));
  const team = ids.map(id => ({ pairId: id, sa: 5, grid: pairs[id].grid.map(c => c.cell) }));
  const opening = rules => runWith(ids[0], [], { pairs, team, leader: 'misty', round: 6, rules, config: { randomAssume: 'best' } }).opening.enemies.center.stages;
  assert.deepStrictEqual([null, []].map(rules => { const { atk, spd } = opening(rules); return [atk, spd]; }), [[-2, 2], [0, 0]]);
});

t('隨機效果取對傷害最有利的：屬性跟著型態變的招式，兩種型態都算進去', () => {
  // 鳴依（冠軍）使出詠歎之古老之歌以後才換型態。只受一般屬性或效果絕佳的傷害時，打阿桔（弱點超能力）或小剛（弱點格鬥）都只有一種型態有傷害，抽的時候是另一種型態也要提高特攻
  const ids = ['10101900000', '10286000001'], pairs = Object.fromEntries(ids.map(id => [id, require(`../data/pairs/${id}.js`)]));
  for (const leader of ['koga', 'brock']) {
    const { steps } = runWith(ids[0], Array(3).fill({ slot: 0, key: 'm6039' }), { pairs, team: ids.map(pairId => ({ pairId })), leader, round: 11, rules: ['N'], config: { randomAssume: 'best' } });
    assert.deepStrictEqual(steps.map(s => s.after.units[0].stages.spa), [2, 4, 6], leader);
  }
});

t('下次必中：必中鎖定之後的招式不給勾「沒命中」，用掉以後恢復', () => {
  const { steps } = soloRun('10125400000', [{ slot: 0, key: 'm19140' }, { slot: 0, key: 'm223', miss: true }, { slot: 0, key: 'm223', miss: true }], { rules: [] });
  assert.deepStrictEqual(steps.slice(1).map(s => [s.opt.canMiss, s.missed, s.acc, s.dmg > 0]), [[false, false, null, true], [true, true, 50, false]]);
});

t('三旋擊・碎：沒勾「擊中要害」時，要害率升到 100% 的那幾下照樣算要害，明細和總傷害一致', () => {
  const { hitRangeStats } = require('../calc-insights.js');
  const run = (crit, ticked) => soloRun('10133100000', [{ slot: 0, key: 'm6022', crit: ticked ? '1' : '0', actor: { crit } }], { rules: [], config: { damageInsights: true } }).steps[0].hits.center;
  const [none, one, two, all] = [run(0, false), run(1, false), run(2, false), run(0, true)];
  assert.ok(none.avg < one.avg && one.avg < two.avg && two.avg < all.avg, [none, one, two, all].map(x => x.avg).join());
  assert.deepStrictEqual([none, one].map(x => x.strikeCrit), [[.125, .5, .8], [.5, .8, 1]]);
  for (const x of [none, one, two, all]) {
    const r = hitRangeStats(x.analysis);
    assert.deepStrictEqual([r.min, r.max], [x.min, x.max]);
  }
  assert.deepStrictEqual(one.analysis.strikes, [none.analysis.strikes[0], none.analysis.strikes[1], all.analysis.strikes[2]]);
  assert.deepStrictEqual(two.analysis.strikes, [none.analysis.strikes[0], all.analysis.strikes[1], all.analysis.strikes[2]]);
  const plain = soloRun('10133100000', [{ slot: 0, key: 'm813' }], { rules: [] }).steps[0].hits.center;
  for (const hit of [none, plain]) {
    const [first, second, third] = hit.analysis.strikes;
    assert.ok(first.every((v, i) => second[i] >= v * 2 && second[i] < v * 2 + 2 && third[i] >= v * 3 && third[i] < v * 3 + 3));
  }
  assert.ok(one.lines.some(([k, v]) => k === '各下要害機率' && v.includes('100%')));
});

t('變天氣的招式在結果裡寫出變成哪一種天氣，不會說「沒有造成其他變化」：阿泉的求雨', () => {
  const [s] = soloRun('10224000000', [{ slot: 0, key: 'm240' }], { rules: [] }).steps;
  assert.deepStrictEqual([s.events, s.beforeField.weather, s.fieldAfter.weather], [['下雨'], 'none', 'rain']);
});

t('領域選單：引擎有名稱的 13 種領域，各有一般和 ＥＸ，選了就是那一種', () => {
  assert.deepStrictEqual([Object.keys(M.ZONE).length, M.ZONE.none, M.ZONE.fighting, M.ZONE['fighting+ex']], [1 + 13 * 2, '無', '拳頭領域', 'EX 拳頭領域']);
  assert.deepStrictEqual(Object.keys(M.ZONE).map(zone => one({ field: { zone } }).steps[0].beforeField.zone), Object.keys(M.ZONE));
});

t('開場設定讓「封印條件：無」的招式開放過，第一筆改掉也不會說尚未開放：阿爾套裝竹蘭的地震・破天', () => {
  const warn = (field, first) => soloRun('10091900000', [{ slot: 0, key: 'm6076', field: first }], { rules: [], field }).steps[0].warn.filter(w => w.includes('尚未開放')).length;
  assert.deepStrictEqual([warn({ weather: 'sandstorm' }), warn({ weather: 'sandstorm' }, { weather: 'none' }), warn({}), warn({ weather: 'none' }, { weather: 'sandstorm' })], [0, 0, 1, 0]);
});

t('對手的拍組招式解除牠的睡眠之後：道館會變成無效化，再使出的睡眠不發生；傷害挑戰和激鬥訓練不會', () => {
  // 中央睡著 → 對手的招式 → 鳴依（冠軍）的唱歌
  const run = (key, over) => soloRun('10101900000', [{ slot: 0, foe: 'center', key }, { slot: 0, key: 'm47', target: 'center' }], { foes: { center: { ailment: 'sleep' } }, rules: [], ...over })
    .steps.map(s => s.after.enemies.center.status.join());
  const brock = G.leaders.find(l => l.key === 'brock').npcs.center;
  assert.deepStrictEqual([run(brock.sync.zh), run(brock.moves.find(m => m.cat === '物理').zh)], [['', ''], ['sleep', 'sleep']]);
  for (const mode of [{ mode: 'challenge', challenge: { weak: 'fire', count: 3 } }, { mode: 'sparring', sparringStage: 'hop' }]) {
    assert.deepStrictEqual([run('拍組招式', mode), run('招式攻擊', mode)], [['', 'sleep'], ['sleep', 'sleep']], mode.mode);
  }
});

t('青木（浴衣）：這一筆之前清除睡眠，「異常狀態時」的幸運技能不加、同步招式又封印；換成別的異常狀態，幸運技能照加', () => {
  const AOKI = '10304410000';
  const run = (key, ailment, lucky) => soloRun(AOKI, [{ slot: 0, key, actor: ailment == null ? {} : { ailment } }], { rules: [], team: [{ pairId: AOKI, level: 200, moveLevel: 5, lucky }, null, null] }).steps[0];
  const dmg = (ailment, lucky) => run('sync', ailment, lucky).dmg, plain = dmg(null);
  assert.deepStrictEqual([dmg(null, 'arcLucky16017204') > plain, dmg('', 'arcLucky16017204') === plain, dmg('', undefined) === plain], [true, true, true]);
  assert.strictEqual(dmg('paralysis', 'arcLucky16017204'), dmg(null, 'arcLucky16017204'));
  const locked = ailment => run('m6193', ailment).warn.filter(w => w.includes('尚未開放'));
  assert.deepStrictEqual([locked(null), locked('').length, locked('paralysis').length], [[], 1, 1]);
});

t('毒液陷阱（奧利薇）：對手沒中毒時這一筆寫「招式失敗」，不是「沒命中」；中央的對手設成劇毒就照常', () => {
  const run = foes => soloRun('10263000000', [{ slot: 0, key: 'm599' }], { rules: [], foes }).steps[0];
  const look = s => [s.missed, s.warn, ['center', 'left'].map(p => s.after.enemies[p].stages.atk || 0)];
  assert.deepStrictEqual(look(run({})), [false, ['毒液陷阱失敗（對手未陷入中毒或劇毒狀態）'], [0, 0]]);
  assert.deepStrictEqual(look(run({ center: { ailment: 'toxic' } })), [false, [], [-3, 0]]);
});

t('打全體的招式沒有目標選單：換招式之前選過的目標不影響結果（珠貝（2025週年慶）的平息對戰的幫手，看對手有沒有異常狀態）', () => {
  const run = (target, at) => soloRun('10285410000', [{ slot: 0, key: 'm6146', target }, { slot: 0, key: 'sync', target: 'center' }], { rules: [], foes: { [at]: { ailment: 'poison' } } });
  const look = r => [r.total, r.steps[0].events];
  assert.deepStrictEqual(look(run('left', 'left')), look(run('center', 'left')));
  assert.notDeepStrictEqual(look(run('center', 'center')), look(run('center', 'left')));
});

const idleOf = (id, action, over, pos = 'center') => soloRun(id, [{ slot: 0, crit: '1', ...action }], { rules: [], ...over }).steps[0].hits[pos].analysis;

t('沒有生效的加成：缺的條件補上之後，那一項從清單移到加算來源，加的正好是清單寫的數字', () => {
  const team = [{ pairId: BEA, level: 200, moveLevel: 5, grid: [1025080017] }, null, null];
  const look = foes => idleOf(BEA, { key: 'm223' }, { team, foes });
  const skill = { name: '對手混亂時威力提升3', bonus: '+30%', need: '對手混亂', cond: 'targetConfused' };
  const off = look({}), on = look({ center: { confusion: true } });
  assert.deepStrictEqual(off.inactive.filter(x => x.name === skill.name), [skill]);
  assert.deepStrictEqual(on.inactive.filter(x => x.name === skill.name), []);
  assert.ok(on.additive.includes('對手混亂時威力提升3 +30%'));
  assert.strictEqual(on.bonus - off.bonus, 30);
});

t('沒有生效的加成：只列用得上的招式，依能力升幅的寫最多加多少', () => {
  // 美極套裝阿響「依特攻升幅拍組招式↑」只加拍組招式
  const name = '依特攻升幅拍組招式↑', has = (key, actor) => idleOf('10112100000', { key, actor }).inactive.filter(x => x.name === name);
  const move = M.actionsOf(soloRun('10112100000', []).units[0]).find(a => a.attack && a.kind !== 'sync').key;
  assert.deepStrictEqual(has('sync', { spa: 0 }), [{ name, bonus: '最多 +100%', need: '自己的特攻提高', cond: { k: 'selfStatUp', stat: 'spa' } }]);
  assert.deepStrictEqual(has('sync', { spa: 1 }), []);
  assert.deepStrictEqual(has(move, { spa: 0 }), []);
});

t('沒有生效的加成：招式自己的條件和攻擊能力值的倍率', () => {
  // 蓋伊的日光束・四式（晴天時不用等待攻擊）：減輕物理或特殊其中一種 ×1.5，兩種都有 ×2；已經成立的那一種不列，比它低的也不列
  const beam = field => idleOf('10367000000', { key: 'm6217' }, { field: { weather: 'sunny', ...field } }).inactive.filter(x => x.name === '日光束・四式').map(x => [x.bonus, x.need]);
  const [phys, spec, both] = [['×1.5', '我方場地減輕物理傷害'], ['×1.5', '我方場地減輕特殊傷害'], ['×2', '我方場地減輕物理＆特殊傷害']];
  assert.deepStrictEqual([beam({ physDR: false, specDR: false }), beam({ physDR: true, specDR: false }), beam({ physDR: true, specDR: true })], [[phys, spec, both], [['×1.5 → ×2', both[1]]], []]);
  // 小菘的鬥魂冰柱墜擊：使用過幾次是一項一項乘上去的，寫的是到那一次的總倍率
  const icicle = n => soloRun('10025400000', [...Array(n).fill({ slot: 0, key: 'm556', target: 'center' }), { slot: 0, key: 'm6047', target: 'center' }], { rules: [] }).steps.at(-1).hits.center.analysis
    .inactive.filter(x => x.name === '鬥魂冰柱墜擊').map(x => x.bonus);
  assert.deepStrictEqual([icicle(0), icicle(1), icicle(4)], [['×1.5', '×2', '×2.5', '×3'], ['×1.5 → ×2', '×1.5 → ×2.5', '×1.5 → ×3'], []]);
  // 小青的肚子咕嚕叫的脈動：晴天時攻擊 ×1.3
  const pulse = weather => idleOf('10287000000', { key: 'sync' }, { field: { weather } }).inactive.filter(x => x.name === '肚子咕嚕叫的脈動');
  assert.deepStrictEqual([pulse('none'), pulse('sunny')], [[{ name: '肚子咕嚕叫的脈動', bonus: '攻擊 ×1.3', need: '晴天', cond: 'sunny' }], []]);
  // 火夏的靈魂纏繞其身的怒氣：只剩自己時威力 +90%，攻擊也 ×1.5
  const team = [{ pairId: '10312400000', level: 200, moveLevel: 5 }, { pairId: BEA, level: 200, moveLevel: 5 }, null];
  const pairs = { ...PAIRS, 10312400000: require(path.join(root, 'data', 'pairs', '10312400000.js')) };
  const rage = allies => idleOf('10312400000', { key: 'sync' }, { team, pairs, allies }).inactive.filter(x => x.name === '靈魂纏繞其身的怒氣').map(x => [x.bonus, x.need]);
  assert.deepStrictEqual([rage([]), rage([null, { hpPct: 0 }])], [[['+90%', '我方只剩自己'], ['攻擊 ×1.5', '我方只剩自己']], []]);
});

t('沒有生效的加成：隊友的被動看的是隊友自己的能力時，寫隊友的名字', () => {
  // 水蓮（2026新春）的石盤「依能力升幅威力↑Ｇ」：看水蓮提高的能力，加我方全體
  const id = require('fs').readdirSync(path.join(root, 'data', 'pairs')).map(f => f.slice(0, -3)).find(x => require(path.join(root, 'data', 'pairs', x + '.js')).grid.some(c => c.cell === 1016040034));
  const suiren = require(path.join(root, 'data', 'pairs', id + '.js')), pairs = { ...PAIRS, [id]: suiren }, zero = Object.fromEntries(['atk', 'def', 'spa', 'spd', 'spe', 'acc', 'eva', 'crit'].map(k => [k, 0]));
  const run = first => M.run(ctx({ pairs, rules: [], team: [{ pairId: id, level: 200, moveLevel: 5, grid: [1016040034] }, { pairId: BEA, level: 200, moveLevel: 5 }, null],
    actions: [{ slot: 0, key: M.actionsOf(M.run(ctx({ pairs, team: [{ pairId: id, level: 200, moveLevel: 5 }, null, null] })).units[0]).find(a => a.attack && a.kind !== 'sync').key, target: 'center', actor: zero }, { slot: 1, key: 'm223', target: 'center' }] }))
    .steps[first ? 0 : 1].hits.center.analysis.inactive.filter(x => x.name === '依能力升幅威力↑Ｇ').map(x => x.need);
  assert.deepStrictEqual([run(true), run(false)], [['自己的能力提高'], [`${suiren.short}的能力提高`]]);
});

t('補上缺的條件：每個拍組的每一招，照條件改了這一筆的設定，那一項就不再是沒有生效', () => {
  const dir = path.join(root, 'data', 'pairs'), kind = c => (typeof c === 'string' ? c : c.of ? `${c.k}(${[].concat(c.of).map(kind)})` : c.k);
  const unsettable = new Set(), unmet = new Set(), split = [];
  let met = 0;
  for (const f of require('fs').readdirSync(dir).filter(n => n.endsWith('.js'))) {
    const pair = require(path.join(dir, f)), id = f.slice(0, -3);
    const over = { leader: 'misty', rules: [], team: [{ pairId: id, level: 200, moveLevel: 5, ex6: true, exRole: true, grid: pair.grid.map(c => c.cell) }, null, null] };
    for (const { key } of M.actionsOf(soloRun(id, [], over).units[0]).filter(o => o.attack)) {
      const R = soloRun(id, [{ slot: 0, key, target: 'left' }], over), step = R.steps[0], needs = {};
      for (const x of step.hits.left?.analysis?.inactive || []) {
        const cond = x.cond && JSON.stringify(typeof x.cond === 'string' ? { k: x.cond } : x.cond);
        if (cond && (needs[cond] ??= x.need) !== x.need) split.push(`${pair.name} ${key}：${needs[cond]}／${x.need}`);
        const action = M.meetAction(x.cond, step, ['left'], R);
        if (!action) { unsettable.add(x.cond ? kind(x.cond) : x.need); continue; }
        const after = soloRun(id, [action], over).steps[0].hits.left.analysis.inactive;
        if (after.some(y => y.name === x.name && y.need === x.need)) unmet.add(kind(x.cond)); else met++;
      }
    }
  }
  assert.ok(met > 900, String(met));
  assert.deepStrictEqual(split, []);   // 同一個條件寫法要一樣，清單才會合成一項
  // 對手的弱點和 HP、傷害場地、用過幾次、別人瀕死…：這一筆的設定裡沒有（這裡都只有一組，「只剩自己」本來就成立）
  assert.deepStrictEqual([...unsettable].sort(), ['and(noSyncBuff,cast)', 'and(superEffective,form)', 'cast', 'faintedAllies', 'form', 'hazard', 'lastMoveFailed', 'superEffective', 'targetHpHalf', 'usesLeft', '上一次也使出這一招並成功']);
  assert.deepStrictEqual([...unmet].sort(), ['crit', 'pinch']);   // 要害率 0% 的拍組招式；HP 一到就回復的拍組
});

t('尚未開放的招式：這一筆的設定能達成開放條件的，改了就不再提示', () => {
  const dir = path.join(root, 'data', 'pairs'), left = [];
  let opened = 0;
  for (const f of require('fs').readdirSync(dir).filter(n => n.endsWith('.js'))) {
    const pair = require(path.join(dir, f)), id = f.slice(0, -3), over = { rules: [] };
    for (const m of pair.moves.filter(m => m.requires)) {
      const run = action => soloRun(id, [action], over), sealed = r => r.steps[0].warn.some(w => w.startsWith('尚未開放'));
      const R = run({ slot: 0, key: 'm' + m.id, target: 'left' });
      if (!R.steps[0].hits || !sealed(R)) continue;
      const action = M.meetAction(m.requires, R.steps[0], ['left'], R);
      if (!action) continue;
      if (sealed(run(action))) left.push(`${pair.name} ${m.name}`); else opened++;
    }
  }
  assert.deepStrictEqual(left, []);
  assert.ok(opened > 30, String(opened));
});

t('補上缺的條件：沒指定哪一種的，算出來的是只有那一項加成的傷害，不會剛好用到另有加成的那一種', () => {
  const dir = path.join(root, 'data', 'pairs'), weathers = ['sunny', 'rain', 'sandstorm', 'hail'].map(weather => ({ field: { weather } })), terrains = ['electric', 'grass', 'psychic'].map(terrain => ({ field: { terrain } }));
  const ailments = M.AILMENTS.map(ailment => ({ foes: { left: { ailment } } })), interference = E.INTERFERENCE.map(k => ({ foes: { left: { [k]: true } } }));
  const kinds = { weather: weathers, anyField: [...weathers, ...terrains], anyTerrain: terrains, targetAilment: ailments, targetInterference: interference, targetStatus: [...ailments, ...interference],
    anyCircle: M.REGIONS.flatMap(([, region]) => ['phys', 'spec', 'def'].map(cat => ({ field: { circles: [{ region, cat, level: 1 }] } }))) };
  const seen = {};
  for (const f of require('fs').readdirSync(dir).filter(n => n.endsWith('.js'))) {
    const pair = require(path.join(dir, f)), id = f.slice(0, -3);
    const over = { leader: 'misty', rules: [], team: [{ pairId: id, level: 200, moveLevel: 5, grid: pair.grid.map(c => c.cell), lucky: 'surgingSand3' }, null, null] };
    for (const { key } of M.actionsOf(soloRun(id, [], over).units[0]).filter(o => o.attack)) {
      const base = { slot: 0, key, target: 'left' }, R = soloRun(id, [base], over), damage = a => soloRun(id, [a], over).steps[0].hits.left.min;
      const conds = (R.steps[0].hits.left?.analysis?.inactive || []).map(x => x.cond).filter(c => c && !c.key);
      for (const k of new Set(conds.map(c => c.k || c))) {
        if (!kinds[k]) continue;
        assert.strictEqual(damage(M.meetAction(k, R.steps[0], ['left'], R)), Math.min(...kinds[k].map(x => damage({ ...base, ...x }))), `${pair.name} ${key} ${k}`);
        seen[k] = (seen[k] || 0) + 1;
      }
    }
  }
  assert.deepStrictEqual(Object.keys(seen).sort(), Object.keys(kinds).sort());
});

t('補上缺的條件：招式會變成對手的弱點屬性時，降的是那一種屬性抵抗', () => {
  // 美極套裝鬥也的高科技光炮（蟲）：打弱火的對手時是火屬性
  const id = '10020100000', at = weak => { const R = soloRun(id, [{ slot: 0, key: 'm546', target: 'center' }], { mode: 'challenge', challenge: { weak, count: 1, def: 100, spd: 100 } }); return M.meetAction('targetRebuff', R.steps[0], ['center'], R).foes.center.rebuff; };
  assert.deepStrictEqual([at('fire'), at('water')], [{ fire: -1 }, { water: -1 }]);
});

t('補上缺的條件：原本的設定留著，看對手的條件每個目標都設', () => {
  const field = { syncBuff: 3, circles: [{ region: '關都', cat: 'phys', level: 2 }] };
  const base = { slot: 0, key: 'm223', target: 'center', actor: { atk: 2 }, foes: { left: { def: -1 } }, field };
  const R = soloRun(BEA, [base], { rules: [] }), meet = (cond, at = ['center']) => M.meetAction(cond, R.steps[0], at, R);
  assert.deepStrictEqual(meet('targetConfused', ['left', 'center']), { ...base, foes: { left: { def: -1, confusion: true }, center: { confusion: true } } });
  assert.deepStrictEqual(meet({ k: 'circle', key: 'galar_def' }), { ...base, field: { syncBuff: 3, circles: [...field.circles, { region: '伽勒爾', cat: 'def', level: 1 }] } });
  assert.deepStrictEqual(meet({ k: 'and', of: ['pinch', { k: 'selfStatUp', stat: 'spe' }, { k: 'not', of: 'specDR' }] }), { ...base, actor: { atk: 2, hpPct: 33, spe: 1 }, field: { ...field, specDR: false } });
  assert.deepStrictEqual([meet('hasSyncBuff'), meet('physBoost')], [{ ...base, field: { ...field, syncBuff: 1 } }, { ...base, boosts: { phys: 1 } }]);   // 1 級、1 階就好
  // 別種屬性抵抗、開場就有的鬥陣也留著
  const R2 = soloRun(BEA, [{ slot: 0, key: 'm223', target: 'center', foes: { center: { rebuff: { fire: -2 } } } }], { rules: [], field: { circles: field.circles } }), meet2 = cond => M.meetAction(cond, R2.steps[0], ['center'], R2);
  assert.deepStrictEqual([meet2('targetRebuff').foes.center, meet2({ k: 'circle', key: 'galar_def' }).field.circles.map(c => c.region)], [{ rebuff: { fire: -2, fighting: -1 } }, ['關都', '伽勒爾']]);
  assert.deepStrictEqual([meet('superEffective'), meet({ k: 'and', of: ['pinch', 'superEffective'] }), meet(null)], [null, null, null]);
  assert.deepStrictEqual(R.steps[0].action, base);   // 沒有改到原本那一筆
});

t('石盤：效果沒有計算的格子標「不影響傷害」，會影響傷害的另外說明', () => {
  const fs = require('fs'), dir = path.join(root, 'data', 'pairs'), missed = new Set();
  // 整格只有計量槽增加、計量槽加速或時間延長：引擎有算，但每個行動前計量槽都補滿、時間也不走，傷害不會變
  const waiting = { gaugeAccel: () => true, extends: () => true, triggers: list => list.every(x => x.do.every(ef => ef.op === 'gauge')) };
  for (const f of fs.readdirSync(dir).filter(n => n.endsWith('.js'))) {
    const pair = require(path.join(dir, f));
    for (const c of pair.grid) {
      const note = E.cellNote(c), at = `${pair.name} ${c.cell} ${c.name}`;
      const effects = Object.entries(c.effect || {}).filter(([k]) => !['id', 'name', 'desc', 'notes'].includes(k));
      if (c.encoded !== false) {
        assert.strictEqual(note, effects.length && effects.every(([k, v]) => waiting[k]?.(v)) ? '對傷害的影響沒有計入' : '', at);
        continue;
      }
      // 效果有寫進資料的會改變計算結果，不能標
      assert.ok(note, at);
      assert.deepStrictEqual(effects, [], at);
      if (note !== '不影響傷害') missed.add(c.name.replace(/[\d０-９]+$/, ''));
    }
  }
  // 遊戲裡會改變對手受到的傷害，計算機沒有算的。多出新的格子時，先看它影不影響傷害
  assert.deepStrictEqual([...missed].sort(), ['對手中毒傷害增加', '對手岩石傷害場地時間延長', '對手惡傷害場地時間延長', '對手束縛傷害增加', '對手毒傷害場地時間延長', '對手灼傷傷害提升',
    '混亂中的對手攻擊自身的機率↑', 'ＥＸ下雨時寶可夢／拍組／拍組極巨化招式火屬性傷害↓', 'ＥＸ晴天時寶可夢／拍組／拍組極巨化招式水屬性傷害↓'].sort());
});
