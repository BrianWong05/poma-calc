// node test/engine.test.js — 引擎單元測試（公式文件的實例 + 道館資料）
const assert = require('assert');
const t = require('node:test');
const path = require('path');
const E = require(path.join(__dirname, '..', 'engine.js'));
const G = require(path.join(__dirname, '..', 'data', 'gym5.js'));

// 只有一個攻擊招式的測試拍組
function testPair(move, extra) {
  return Object.assign({
    id: 'test', name: '測試', short: '測試', type: 'fighting', role: 'strikeP', exRole: null, tags: [],
    stats: { hp: [1, 1, 1, 1, 1, 1, 1], atk: [1, 1, 1, 1, 1, 1, 1], def: [1, 1, 1, 1, 1, 1, 1], spa: [1, 1, 1, 1, 1, 1, 1], spd: [1, 1, 1, 1, 1, 1, 1], spe: [1, 1, 1, 1, 1, 1, 1] },
    moves: [move], sync: { id: 1, name: 's', group: 'sync', type: 'fighting', cat: 'phys', power: 100, target: 'opp1' }, passives: [], grid: [],
  }, extra || {});
}
function battle(pair, over) {
  return E.createBattle(Object.assign({ gym: G, leader: 'brock', round: 1, tickets: 3, team: [{ pairId: 'test', level: 1, moveLevel: 1 }, null, null], pairs: { test: pair } }, over || {}));
}

t('飛水手裡劍：重現實戰五擊，獨立亂數的總傷害可以不是 5 的倍數', () => {
  // https://www.youtube.com/watch?v=Go2ZH3XyjBs&t=393s  用測試面板重現單擊基準 344。
  const pair = require('../data/pairs/10130900000');
  const st = battle(pair, { config: { critAssume: 'hit', damageRoll: 'roll' } });
  st.syncBuff = 0;
  st.units[0].base.spa = 688;
  Object.assign(st.enemies.center, { spd: 45, hp: 1700 });
  const rolls = [90, 100, 90, 93, 97];
  st.damageRng = () => (rolls.shift() - 90 + .5) / 11;
  const r = E.act(st, { slot: 0, kind: 'move', moveId: 594, target: 'center' });
  assert.deepStrictEqual(r.hits[0].d.sample, [309, 344, 309, 319, 333]);
  assert.deepStrictEqual([r.dmg, st.enemies.center.hp], [1614, 86]);
});

t('全體連擊：每個目標的每一擊各抽一次。預覽、沒命中和無效傷害不抽，扣血和溢出照抽到的總和', () => {
  const move = { id: 2, name: '連擊', group: 'move', type: 'water', cat: 'spec', power: 100, acc: 90, gauge: 1, target: 'oppAll', noSpread: true, hits: 2 };
  const st = battle(testPair(move), { rules: [], config: { critAssume: 'miss', damageRoll: 'roll' } });
  st.syncBuff = 0;
  st.units[0].base.spa = 200;
  for (const e of Object.values(st.enemies)) e.spd = 100;
  const action = { kind: 'move', slot: 0, moveId: 2 };
  const draws = [0, .99, .1, .2, .4, .8];
  st.damageRng = () => { assert.ok(draws.length); return draws.shift(); };
  E.calcDamage(st, st.units[0], move, 'center');
  E.act(st, { ...action, miss: true });
  st.rules.add('A');
  E.act(st, action);
  st.rules.clear();
  assert.equal(draws.length, 6);
  st.enemies.left.hp = 180;
  const r = E.act(st, action);
  assert.deepStrictEqual(r.hits.map(h => [h.pos, h.d.sample, h.dealt, h.overkill]), [
    ['center', [90, 100], 190, 0], ['left', [91, 92], 180, 3], ['right', [94, 98], 192, 0],
  ]);
  assert.equal(r.dmg, 562);
  assert.equal(draws.length, 0);
});

t('不定次數只抽一次，命中累計和逐擊效果都用實際次數，技能效果沿用原本的亂數序列', () => {
  const move = { id: 2, name: '連擊', group: 'move', type: 'water', cat: 'spec', power: 100, acc: 100, gauge: 1,
    target: 'opp1', hitRange: [2, 5], onHit: [{ op: 'stat', who: 'self', stat: 'atk', n: 1, perHit: true }] };
  for (const [draw, count] of [[0, 2], [.99, 5]]) {
    const st = battle(testPair(move), { config: { damageRoll: 'roll', randomSeed: 51, critAssume: 'miss' } });
    st.units[0].base.spa = 200;
    const draws = [draw, ...Array(count).fill(.5)];
    st.damageRng = () => { assert.ok(draws.length); return draws.shift(); };
    const r = E.act(st, { kind: 'move', slot: 0, moveId: 2 });
    const d = r.hits[0].d, u = st.units[0];
    assert.equal(d.min, d.analysis.per[0] * 2);
    assert.equal(d.max, d.analysis.per.at(-1) * 5);
    assert.ok(r.dmg >= d.min && r.dmg <= d.max);
    assert.deepStrictEqual([d.hits, d.sample.length, u.ownHits, u.teamHits, u.stages.atk], Array(5).fill(count));
    assert.equal(draws.length, 0);
    assert.equal(st.rng(), E.makeRng(51)());
  }
});

t('StDk 實例（Ethan）：威力 63、特攻 473、特防 78 → 171…191', () => {
  const mv = { id: 2, name: '噴射火焰', group: 'move', type: 'fire', cat: 'spec', power: 63, acc: 100, gauge: 2, target: 'opp1' };
  const st = battle(testPair(mv));
  st.syncBuff = 0;
  const u = st.units[0];
  u.base.spa = 473;
  st.enemies.center.spd = 78;
  const d = E.calcDamage(st, u, mv, 'center', { forceCrit: false });
  assert.strictEqual(d.min, 171);
  assert.strictEqual(d.max, 191);
});

t('StDk 實例（Wallace）：威力 1297、特攻 664、特防 77、要害×效果絕佳×場地 → 最高 25,165', () => {
  const mv = { id: 3, name: '鏡面反射', group: 'move', type: 'fighting', cat: 'spec', power: 1297, acc: 100, gauge: 2, target: 'opp1' };
  const st = battle(testPair(mv));
  st.syncBuff = 0;
  const u = st.units[0];
  u.base.spa = 664;
  st.enemies.center.spd = 77;
  st.field.terrain = { type: 'fighting', until: Infinity };
  const d = E.calcDamage(st, u, mv, 'center', { forceCrit: true });
  assert.strictEqual(d.max, 25165);
  assert.strictEqual(d.min, 22648);
});

t('招式等級：400 → 480、198 → 237；速戰型超覺醒 4 的寶可夢招式 ×1.6', () => {
  assert.strictEqual(E.powerAtLevel(400, 5, 0, 'sprint', 'move'), 480);
  assert.strictEqual(E.powerAtLevel(198, 5, 0, 'sprint', 'move'), 237);
  assert.strictEqual(E.powerAtLevel(200, 3, 0, 'sprint', 'sync'), 220);
  assert.strictEqual(E.powerAtLevel(400, 5, 4, 'sprint', 'move'), 640);
  assert.strictEqual(E.powerAtLevel(200, 5, 4, 'sprint', 'sync'), 280);
});

t('下降抗性 5：防禦 −6 → ×0.775，−2 → ×0.855；抗性 3：−6 → ×0.685', () => {
  assert.ok(Math.abs(E.stageMult(-6, 5) - 0.775) < 1e-9);
  assert.ok(Math.abs(E.stageMult(-2, 5) - 0.855) < 1e-9);
  assert.ok(Math.abs(E.stageMult(-6, 3) - 0.685) < 1e-9);
  assert.strictEqual(E.stageMult(6, 5), 1.8);
});

t('能力值內插：彩豆 Lv150 攻擊 472、Lv140 448', () => {
  const atk = [16, 75, 132, 352, 400, 448, 592];
  assert.strictEqual(Math.floor(E.statAtLevel(atk, 150)), 472);
  assert.strictEqual(Math.floor(E.statAtLevel(atk, 140)), 448);
});

t('分數：額外對戰 4 打掉三隻 HP 總和 → 175,000；一半 → 87,500', () => {
  const total = 22453200 + 2 * 11226600;
  assert.strictEqual(E.scoreOf(G, 7, total), 175000);
  assert.strictEqual(E.scoreOf(G, 7, total / 2), 87500);
  assert.strictEqual(E.scoreOf(G, 7, total * 2), 175000);
});

t('規則：小剛額外對戰 4 有 A＋N＋S；特殊招式 0 傷害、非效果絕佳 0 傷害', () => {
  const sp = { id: 4, name: '特攻', group: 'move', type: 'fighting', cat: 'spec', power: 100, acc: 100, gauge: 2, target: 'opp1' };
  const wa = { id: 5, name: '水', group: 'move', type: 'water', cat: 'phys', power: 100, acc: 100, gauge: 2, target: 'opp1' };
  const pair = testPair(sp); pair.moves.push(wa);
  const st = battle(pair, { round: 7 });
  assert.deepStrictEqual([...st.rules].sort(), ['A', 'N', 'S']);
  assert.ok(E.calcDamage(st, st.units[0], sp, 'center').zero);
  assert.ok(E.calcDamage(st, st.units[0], wa, 'center').zero);
});

t('規則 P：物理招式和物理拍組招式 0 傷害，特殊招式照常', () => {
  const ph = { id: 8, name: '物理', group: 'move', type: 'fighting', cat: 'phys', power: 100, acc: 100, gauge: 2, target: 'opp1' };
  const sp = { id: 9, name: '特殊', group: 'move', type: 'fighting', cat: 'spec', power: 100, acc: 100, gauge: 2, target: 'opp1' };
  const pair = testPair(ph); pair.moves.push(sp);
  const st = battle(pair);
  assert.ok(!E.calcDamage(st, st.units[0], ph, 'center').zero);
  st.rules.add('P');   // 第 5 次道館沒有這條規則，傷害計算頁可以自己加
  assert.ok(/物理/.test(E.calcDamage(st, st.units[0], ph, 'center').zero));
  assert.ok(E.calcDamage(st, st.units[0], pair.sync, 'center').zero);
  assert.ok(!E.calcDamage(st, st.units[0], sp, 'center').zero);
  assert.ok(E.RULE_ZH.P);
});

// 傷害激鬥每一關一條規則（brybry proto DamageChallengeQuestSetting.damageChallengeRule），遊戲文字在 lsd champion_battle_rule：
// score_attack_battle_rule_5060_003／004／010／011、damage_challenge_rule_6060_001／002、8030_001、8090_001。
// 第四支校正影片（特殊攻擊 −80%）裡洛奇亞的特殊攻擊和特殊拍組招式都被減。
t('傷害激鬥規則：各種「傷害減少８０％」只乘在該減的攻擊上（×0.2）', () => {
  const ph = { id: 8, name: '物理', group: 'move', type: 'fighting', cat: 'phys', power: 100, acc: 100, gauge: 2, target: 'opp1' };
  const sp = { id: 9, name: '特殊', group: 'move', type: 'fighting', cat: 'spec', power: 100, acc: 100, gauge: 2, target: 'opp1' };
  const mx = { id: 10, name: '極巨', group: 'max', type: 'fighting', cat: 'spec', power: 100, target: 'opp1' };
  const run = (rule, tags, ailing) => {
    const pair = testPair(ph, { tags: tags || [] }); pair.moves.push(sp);
    const st = battle(pair);
    const u = st.units[0]; u.base.atk = u.base.spa = 600;
    if (rule) st.rules.add(rule);
    if (ailing) st.enemies.center.status.paralysis = { until: Infinity, acts: Infinity };
    return Object.fromEntries([['ph', ph], ['sp', sp], ['sync', pair.sync], ['max', mx]].map(([k, m]) => [k, E.calcDamage(st, u, m, 'center', { forceCrit: false }).max]));
  };
  const base = run(null);
  const cut = (rule, reduced, tags, ailing) => {
    const got = run(rule, tags, ailing);
    for (const k of Object.keys(base)) {
      const want = reduced.includes(k) ? base[k] * 0.2 : base[k];
      assert.ok(Math.abs(got[k] - want) <= 1, `${rule} ${k}：${got[k]}，應該約 ${want}`);
    }
  };
  cut('P80', ['ph', 'sync']);   // 測試拍組的拍組招式是物理
  cut('A80', ['sp', 'max']);
  cut('M80', ['ph', 'sp']);
  cut('Y80', ['sync', 'max']);
  cut('B80', ['ph', 'sp', 'sync', 'max']);
  cut('B80', [], null, true);   // 對手麻痺中就不減
  cut('T80', ['ph', 'sp', 'sync', 'max']);
  cut('T80', [], ['邪惡組織']);
  for (const c of ['P80', 'A80', 'M80', 'Y80', 'B80', 'T80', 'F', 'I']) assert.ok(E.RULE_ZH[c], c);
});

t('傷害激鬥規則：對手不會陷入異常狀態、畏縮狀態、混亂狀態和束縛狀態', () => {
  const mv = { id: 11, name: '全部', group: 'move', type: 'electric', cat: 'status', power: 0, acc: 0, gauge: 1, target: 'opp1',
    onUse: ['paralysis', 'flinch', 'confusion', 'trap'].map(kind => ({ op: 'status', who: 'hitTargets', kind, chance: 1 })) };
  const statuses = rule => {
    const st = battle(testPair(mv));
    if (rule) st.rules.add(rule);
    E.act(st, { slot: 0, kind: 'move', moveId: 11, target: 'center' });
    return Object.keys(st.enemies.center.status).sort();
  };
  assert.deepStrictEqual(statuses(null), ['confusion', 'flinch', 'paralysis', 'trap']);
  assert.deepStrictEqual(statuses('I'), []);
});

t('傷害激鬥規則：場地效果永續，領域不會結束', () => {
  const mv = { id: 12, name: '領域', group: 'move', type: 'fighting', cat: 'status', power: 0, acc: 0, gauge: 1, target: 'self', onUse: [{ op: 'zone', type: 'fighting' }] };
  const gym = { ...G, leaders: G.leaders.map(l => (l.key === 'brock' ? { ...l, rules: [[['F']]] } : l)) };
  const st = battle(testPair(mv), { gym });
  const r = E.act(st, { slot: 0, kind: 'move', moveId: 12 });
  assert.strictEqual(st.field.zone.until, Infinity);
  assert.ok(!r.events.join('').includes('Infinity'), r.events.join(' / '));
});

t('規則 B：對手沒有異常／妨害時 0 傷害，混亂後有傷害', () => {
  const mv = { id: 6, name: '物理', group: 'move', type: 'fighting', cat: 'phys', power: 100, acc: 100, gauge: 2, target: 'opp1' };
  const st = battle(testPair(mv), { round: 8 }); // 小剛額外對戰 5 = B＋
  assert.ok(st.rules.has('B'));
  assert.ok(E.calcDamage(st, st.units[0], mv, 'center').zero);
  st.enemies.center.status.confusion = { until: Infinity, acts: Infinity };
  assert.ok(!E.calcDamage(st, st.units[0], mv, 'center').zero);
});

t('小剛防禦不會降低；其他館主防禦下降抗性 5', () => {
  const mv = { id: 7, name: '降防', group: 'move', type: 'fighting', cat: 'phys', power: 100, acc: 100, gauge: 1, target: 'oppAll', onHit: [{ op: 'stat', who: 'opps', stat: 'def', n: -2 }] };
  const sim = E.simulate({ gym: G, leader: 'brock', round: 1, tickets: 3, team: [{ pairId: 'test', level: 200, moveLevel: 1 }, null, null], pairs: { test: testPair(mv) } }, [{ slot: 0, kind: 'move', moveId: 7 }]);
  assert.strictEqual(sim.state.enemies.center.stages.def, 0);
  const sim2 = E.simulate({ gym: G, leader: 'erika', round: 1, tickets: 3, team: [{ pairId: 'test', level: 200, moveLevel: 1 }, null, null], pairs: { test: testPair(mv) } }, [{ slot: 0, kind: 'move', moveId: 7 }]);
  assert.strictEqual(sim2.state.enemies.center.stages.def, -2);
  assert.strictEqual(sim2.state.enemies.center.mit.def, 5);
});

t('氣魄：3 張券開場 +5 → ×3.5；拍組招式後 +1', () => {
  const mv = { id: 8, name: 'x', group: 'move', type: 'fighting', cat: 'phys', power: 100, acc: 100, gauge: 1, target: 'opp1' };
  const sim = E.simulate({ gym: G, leader: 'brock', round: 7, tickets: 3, team: [{ pairId: 'test', level: 200, moveLevel: 1 }, null, null], pairs: { test: testPair(mv) }, config: { syncCdStart: 0 } }, [{ slot: 0, kind: 'sync', target: 'center' }]);
  assert.strictEqual(sim.start.syncBuff, 5);
  assert.strictEqual(sim.state.syncBuff, 6);
});

t('計量槽上限：規則 C 時 6 → 4', () => {
  const mv = { id: 9, name: 'x', group: 'move', type: 'fighting', cat: 'phys', power: 100, acc: 100, gauge: 1, target: 'opp1' };
  const st = battle(testPair(mv), { leader: 'brock', round: 9 }); // 額外對戰 6 = C＋
  assert.ok(st.rules.has('C'));
  assert.strictEqual(st.gaugeMax, 4);
});

t('多目標：3 隻 ×0.5、拍組招式不受影響；noSpread 不減', () => {
  const mv = { id: 10, name: '全體', group: 'move', type: 'fighting', cat: 'phys', power: 100, acc: 100, gauge: 1, target: 'oppAll' };
  const st = battle(testPair(mv));
  st.syncBuff = 0;
  st.units[0].base.atk = 400;
  const one = E.calcDamage(st, st.units[0], mv, 'center', { nTargets: 1, forceCrit: false }).max;
  const three = E.calcDamage(st, st.units[0], mv, 'center', { nTargets: 3, forceCrit: false }).max;
  assert.ok(Math.abs(three / one - 0.5) < 0.02, `${three}/${one}`);
  const ns = Object.assign({}, mv, { noSpread: true });
  assert.strictEqual(E.calcDamage(st, st.units[0], ns, 'center', { nTargets: 3, forceCrit: false }).max, one);
});

t('下次物理招式威力增強每階 +40%，併入加算區', () => {
  const mv = { id: 11, name: 'x', group: 'move', type: 'fighting', cat: 'phys', power: 100, acc: 100, gauge: 1, target: 'opp1' };
  const st = battle(testPair(mv));
  st.syncBuff = 0;
  const u = st.units[0];
  u.base.atk = 400;
  const a = E.calcDamage(st, u, mv, 'center', { forceCrit: false }).max;
  u.upNext.phys = 5;
  const b = E.calcDamage(st, u, mv, 'center', { forceCrit: false }).max;
  assert.ok(Math.abs(b / a - 3) < 0.01, `${b}/${a}`);
});

t('夏伯第3輪：晴天時寶可夢招式 ×0.5，拍組招式不受影響', () => {
  const mv = { id: 12, name: 'x', group: 'move', type: 'rock', cat: 'phys', power: 100, acc: 100, gauge: 1, target: 'opp1' };
  const pair = testPair(mv); pair.sync = { id: 13, name: 's', group: 'sync', type: 'rock', cat: 'phys', power: 100, target: 'opp1' };
  const st = battle(pair, { leader: 'blaine', round: 3 });
  st.syncBuff = 0;
  const d = E.calcDamage(st, st.units[0], mv, 'center', { forceCrit: false });
  assert.ok(d.lines.some(([, v]) => v.includes('晴天時攻擊招式威力↓５')));
  const s = E.calcDamage(st, st.units[0], pair.sync, 'center', { forceCrit: false });
  assert.ok(!s.lines.some(([, v]) => v.includes('晴天時攻擊招式威力↓５')));
});

t('娜姿：第2輪起物理傷害 ×2/3，擊中要害時無視', () => {
  const mv = { id: 14, name: 'x', group: 'move', type: 'ghost', cat: 'phys', power: 100, acc: 100, gauge: 1, target: 'opp1' };
  const st = battle(testPair(mv), { leader: 'sabrina', round: 2 });
  st.syncBuff = 0;
  st.units[0].base.atk = 400;
  const n = E.calcDamage(st, st.units[0], mv, 'center', { forceCrit: false });
  assert.ok(n.lines.some(([, v]) => v.includes('減輕物理')));
  const c = E.calcDamage(st, st.units[0], mv, 'center', { forceCrit: true });
  assert.ok(!c.lines.some(([, v]) => v.includes('減輕物理')));
});

// 模擬一次出招（打全體的招式會有 3 筆），回傳每個對手沒擊中要害時的最高傷害（d.max 含要害，要害本來就無視場地減傷）
const pierceHits = (pair, slot, leader, moveId) => {
  const s = Array(7).fill(500);
  pair.stats = { hp: s, atk: s, def: s, spa: s, spd: s, spe: s };   // 能力值 1 的話傷害只有個位數，比例看不出來
  const r = E.simulate({ gym: G, leader, round: 3, tickets: 3, team: [{ pairId: 'test', level: 200, moveLevel: 1, ...slot }, null, null], pairs: { test: pair }, config: { foeActs: false } },
    [{ slot: 0, kind: 'move', moveId, target: 'center' }]);
  return r.steps[0].hits.map(h => h.d.noCrit.max);
};
const ratios = (a, b) => a.map((x, i) => +(x / b[i]).toFixed(2));

t('傷害貫通攻擊（ignoreFoePassiveDR）：夏伯的晴天時攻擊招式威力↓５不算（要害、打全體也一樣），對手場地的減傷照算', () => {
  const mv = { id: 15, name: 'x', group: 'move', type: 'rock', cat: 'spec', power: 100, acc: 100, gauge: 1, target: 'opp1' };
  const dmg = (leader, passives, forceCrit) => {
    const st = battle(testPair(mv, { passives }), { leader, round: 3 });
    st.syncBuff = 0;
    st.units[0].base.spa = 400;
    return E.calcDamage(st, st.units[0], mv, 'center', { forceCrit: !!forceCrit });
  };
  const pierce = [{ id: 99010501, name: '傷害貫通攻擊', ignoreFoePassiveDR: true }];
  const plain = dmg('blaine', []), pierced = dmg('blaine', pierce);
  assert.ok(Math.abs(pierced.max / plain.max - 2) < 0.02, `${pierced.max}/${plain.max}`);
  assert.ok(pierced.lines.some(([, v]) => v.includes('晴天時攻擊招式威力↓５ ×1（傷害貫通攻擊）')));
  // 擊中要害時也一樣（小陽（冠軍）、美月（冠軍）一定擊中要害）
  assert.ok(Math.abs(dmg('blaine', pierce, true).max / dmg('blaine', [], true).max - 2) < 0.02, '要害');
  // 帕希歐塔的冰雹時攻擊招式威力↓２也是被動
  const hail = passives => {
    const st = battle(testPair(mv, { passives }), { leader: 'misty', round: 3 });
    st.mech = { weather: 'hail', weatherDR: 2 };
    st.field.weather = { key: 'hail', until: Infinity };
    return E.calcDamage(st, st.units[0], mv, 'center', { forceCrit: false }).lines.find(([, v]) => v.includes('冰雹時攻擊招式威力↓２'))[1];
  };
  assert.match(hail([]), /↓２ ×0\.8/);
  assert.match(hail(pierce), /↓２ ×1（傷害貫通攻擊）/);
  // 娜姿第 3 輪的減輕特殊傷害是場地效果，不是被動
  assert.strictEqual(dmg('sabrina', pierce).max, dmg('sabrina', []).max);
  // 寫在招式上的（暗影之光等）只對那一招，明細寫出招式名
  const own = { ...mv, id: 18, name: '暗影之光', ignoreFoePassiveDR: true };
  const st = battle(testPair(own, { moves: [own, mv] }), { leader: 'blaine', round: 3 });
  st.syncBuff = 0;
  st.units[0].base.spa = 400;
  const o = E.calcDamage(st, st.units[0], own, 'center', { forceCrit: false });
  assert.strictEqual(o.max, pierced.max);
  assert.ok(o.lines.some(([, v]) => v.includes('晴天時攻擊招式威力↓５ ×1（暗影之光）')));
  assert.strictEqual(E.calcDamage(st, st.units[0], mv, 'center', { forceCrit: false }).max, plain.max);
  // 打全體的招式（日輪流星閃衝、冰凍之風・麗冰）：3 個對手都 ×2
  const spread = { ...mv, id: 19, name: '全體', target: 'oppAll' };
  const sp = passives => pierceHits(testPair(spread, { passives }), {}, 'blaine', 19);
  assert.deepStrictEqual(ratios(sp(pierce), sp([])), [2, 2, 2]);
});

t('場地貫通攻擊（ignoreFoeFieldDR）：只有綁定的招式不吃對手場地的減傷（物理、特殊、打全體），晴天↓５ 照算', () => {
  const bound = { id: 16, name: 'b', group: 'move', type: 'fairy', cat: 'spec', power: 100, acc: 100, gauge: 1, target: 'opp1' };
  const other = { ...bound, id: 17, name: 'o' };
  const phys = { ...bound, id: 21, name: 'p', cat: 'phys' };
  const spread = { ...bound, id: 22, name: 's', target: 'oppAll' };
  const tile = (cell, moveId, name) => ({ cell, kind: 'passive', moveId, name: `${name}：場地貫通攻擊`, effect: { ignoreFoeFieldDR: true }, encoded: true });
  const grid = [tile(1, 16, 'b'), tile(2, 21, 'p'), tile(3, 22, 's')];
  const pairOf = () => { const pair = testPair(bound, { grid }); pair.moves = [bound, other, phys, spread]; return pair; };
  const dmg = (leader, cells, mv) => {
    const st = battle(pairOf(), { leader, round: 3, team: [{ pairId: 'test', level: 1, moveLevel: 1, grid: cells }, null, null] });
    st.syncBuff = 0;
    st.units[0].base.spa = 400;
    st.units[0].base.atk = 400;
    return E.calcDamage(st, st.units[0], mv, 'center', { forceCrit: false });
  };
  const plain = dmg('sabrina', [], bound), pierced = dmg('sabrina', [1], bound);
  assert.ok(Math.abs(pierced.max / plain.max - 1.5) < 0.02, `${pierced.max}/${plain.max}`);
  assert.ok(pierced.lines.some(([, v]) => v.includes('對手場地減輕特殊傷害 ×1（b：場地貫通攻擊）')));
  assert.strictEqual(dmg('sabrina', [1], other).max, dmg('sabrina', [], other).max);
  assert.strictEqual(dmg('blaine', [1], bound).max, dmg('blaine', [], bound).max);
  // 物理招式：娜姿第 3 輪也有減輕物理傷害
  assert.ok(Math.abs(dmg('sabrina', [2], phys).max / dmg('sabrina', [], phys).max - 1.5) < 0.02, '物理');
  // 打全體的招式（鱗片噪音）：3 個對手都 ×1.5
  assert.deepStrictEqual(ratios(pierceHits(pairOf(), { grid: [3] }, 'sabrina', 22), pierceHits(pairOf(), {}, 'sabrina', 22)), [1.5, 1.5, 1.5]);
});

t('劈瓦（clearField oppPhysDR／oppSpecDR）：命中後解除對手場地的減輕物理／特殊傷害，劈瓦自己那一下仍吃減傷', () => {
  const bb = { id: 280, name: '劈瓦', group: 'move', type: 'fighting', cat: 'phys', power: 100, acc: 100, gauge: 1, target: 'opp1',
    onHit: [{ op: 'clearField', fields: ['oppPhysDR', 'oppSpecDR'] }] };
  const spec = { ...bb, id: 16, name: 's', cat: 'spec', onHit: undefined };
  const run = (leader, moveIds, round = 3) => {
    const pair = testPair(bb), s = Array(7).fill(500);
    pair.moves = [bb, spec];
    pair.stats = { hp: s, atk: s, def: s, spa: s, spd: s, spe: s };
    return E.simulate({ gym: G, leader, round, tickets: 3, team: [{ pairId: 'test', level: 200, moveLevel: 1 }, null, null], pairs: { test: pair }, config: { foeActs: false } },
      moveIds.map(moveId => ({ slot: 0, kind: 'move', moveId, target: 'center' }))).steps;
  };
  const max = step => step.hits[0].d.noCrit.max;
  const reduced = step => step.hits[0].d.lines.some(([, v]) => v.includes('對手場地減輕'));
  // 娜姿第 3 輪：物理、特殊都有減傷
  const [first, second, third] = run('sabrina', [280, 280, 16]), specOnly = run('sabrina', [16])[0];
  assert.ok(reduced(first) && !reduced(second) && !reduced(third) && reduced(specOnly));
  assert.ok(Math.abs(max(second) / max(first) - 1.5) < 0.02, `${max(second)}/${max(first)}`);
  assert.ok(Math.abs(max(third) / max(specOnly) - 1.5) < 0.02, `${max(third)}/${max(specOnly)}`);
  assert.ok(first.events.some(x => x.includes('解除對手場地的減輕物理傷害狀態')) && first.events.some(x => x.includes('解除對手場地的減輕特殊傷害狀態')), first.events.join('；'));
  // 清掉後是 false，不是 null（計算頁讀的是 true／false）
  assert.deepStrictEqual([first.after.field.oppPhysDR, first.after.field.oppSpecDR], [false, false]);
  // 娜姿第 2 輪只有物理減傷：只寫物理那一句
  const cleared = steps => steps[0].events.filter(x => x.includes('解除對手場地'));
  const round2 = cleared(run('sabrina', [280], 2));
  assert.ok(round2.length === 1 && round2[0].includes('減輕物理傷害狀態'), round2.join('；'));
  // 沒有減傷可解除時不寫紀錄
  assert.deepStrictEqual(cleared(run('blaine', [280])), []);
  // 同一個 clearField 裡的其他欄位（天氣）照舊設成 null，也不多寫減傷的紀錄
  const pair = testPair({ ...bb, onHit: [{ op: 'clearField', fields: ['weather', 'oppPhysDR', 'oppSpecDR'] }] });
  const st = battle(pair, { leader: 'sabrina', round: 3 });
  st.field.weather = { key: 'rain', ex: false, until: Infinity };
  const r = E.act(st, { slot: 0, kind: 'move', moveId: 280, target: 'center' });
  assert.deepStrictEqual([st.field.weather, st.field.oppPhysDR, st.field.oppSpecDR], [null, false, false]);
  assert.strictEqual(r.events.filter(x => x.includes('解除對手場地')).length, 2, r.events.join('；'));
});

// ───── 審查修正的回歸測試 ─────
const sim1 = (pair, actions, over) => E.simulate(Object.assign({ gym: G, leader: 'brock', round: 1, tickets: 3, team: [{ pairId: 'test', level: 200, moveLevel: 1 }, null, null], pairs: { test: pair } }, over || {}), actions);
const atk = { id: 20, name: 'a', group: 'move', type: 'fighting', cat: 'phys', power: 100, acc: 100, gauge: 1, target: 'opp1' };

t('6★EX 攻擊型：拍組招式打對手全體、不減威力', () => {
  const r = sim1(testPair(atk, { role: 'strikeP' }), [{ slot: 0, kind: 'sync', target: 'center' }], { team: [{ pairId: 'test', level: 200, moveLevel: 1, ex6: true }, null, null], config: { syncCdStart: 0 } });
  assert.strictEqual(r.steps[0].hits.length, 3);
  assert.strictEqual(r.steps[0].hits[0].d.avg, r.steps[0].hits[1].d.avg);
});

t('6★EX 場地型：第一次拍組招式前設定同屬性領域', () => {
  const r = sim1(testPair(atk, { role: 'field' }), [{ slot: 0, kind: 'sync', target: 'center' }], { team: [{ pairId: 'test', level: 200, moveLevel: 1, ex6: true }, null, null], config: { syncCdStart: 0 } });
  assert.ok(r.steps[0].hits[0].d.lines.some(([, v]) => v.includes('拳頭領域')));
});

t('6★EX 技術型：拍組招式威力 ×1.5 無條件捨去；EX 體系也有效', () => {
  const pair = testPair(atk, { role: 'sprint', exRole: 'tech' });
  pair.sync = { id: 21, name: 's', group: 'sync', type: 'fighting', cat: 'phys', power: 165, target: 'opp1' };
  const st = E.createBattle({ gym: G, leader: 'brock', round: 1, tickets: 3, team: [{ pairId: 'test', level: 200, moveLevel: 4, exRole: true }, null, null], pairs: { test: pair } });
  const d = E.calcDamage(st, st.units[0], pair.sync, 'center', { forceCrit: false });
  assert.ok(d.lines[0][1].includes('283'), d.lines[0][1]); // floor(189 × 1.5) = 283
});

t('延續下來的畏縮 16 秒後解除，不會一直有效', () => {
  const r = sim1(testPair(atk), [{ kind: 'wait', seconds: 30 }, { slot: 0, kind: 'move', moveId: 20, target: 'center' }], { enemyStart: { center: { hpPct: 100, stages: {}, status: ['flinch'] } } });
  assert.ok(!r.steps[1].after.enemies.center.status.includes('flinch'));
});

t('最後一步是等待時也有狀態快照', () => {
  const r = sim1(testPair(atk), [{ kind: 'wait', seconds: 3 }]);
  assert.ok(r.steps[0].after && r.steps[0].after.enemies.center);
});

t('超過時間限制才出手的傷害不計入總傷害', () => {
  const acts = Array.from({ length: 60 }, () => ({ slot: 0, kind: 'move', moveId: 20, target: 'center' }));
  const r = sim1(testPair(atk), acts, { round: 4, tickets: 1 });
  assert.ok(r.steps.some(s => s.late));
  assert.ok(r.total < r.totalAll);
  assert.strictEqual(r.total, r.steps.filter(s => !s.late).reduce((a, s) => a + s.dmg, 0));
});

t('效果絕佳時威力提升３只加寶可夢招式；寶可夢招式及拍組招式…↑３ 也加拍組招式', () => {
  assert.strictEqual(E.LUCKY.superduper3.power[0].scope, 'move');
  assert.strictEqual(E.LUCKY.superPowered3.power[0].scope, 'moveAndSync');
});

// ───── 對手行動 ─────
const many = n => Array.from({ length: n }, () => ({ slot: 0, kind: 'move', moveId: 20, target: 'center' }));

t('對手照招式順序出招；小剛第2輪起中央攻擊後我方速度−1', () => {
  const r = sim1(testPair(atk), many(3), { round: 2, config: { enemyMode: 'actions' } });
  const fa = r.steps.flatMap(s => s.foeActs);
  assert.strictEqual(fa.length, 1);
  assert.strictEqual(fa[0].mon, '大岩蛇');
  assert.strictEqual(fa[0].move, '狂舞揮打');
  assert.strictEqual(r.state.units[0].stages.spe, -1);
});

t('對手計量槽：上限 4 格，依還活著的對手速度累積，夠付輪到的招式才出招', () => {
  const st = battle(testPair(atk));
  const rate = 0.687 * (0.1 + (3 * 204 + 2 * 204 + 67) / 22500);
  assert.ok(Math.abs(E.foeGaugeRate(st) - rate) < 1e-9, String(E.foeGaugeRate(st)));
  assert.strictEqual(E.foePeek(st).pos, 'center');
  assert.strictEqual(E.foePeek(st).cost, 2);          // 狂舞揮打 2 格
  const r = sim1(testPair(atk), many(30), { round: 1 });
  const i = r.steps.findIndex(s => s.foeActs.length);
  assert.ok(i >= 0);
  assert.ok(r.steps[i].t1 - r.steps[i].foeActs[0].sec >= 2 / rate - 1e-6, 'acted too early');
  assert.ok(r.steps.every(s => s.after.foeGauge <= 4 + 1e-9));
  // 左右都倒下時只剩中央的速度，計量槽變慢
  st.enemies.left.ko = st.enemies.right.ko = true;
  assert.ok(Math.abs(E.foeGaugeRate(st) - 0.687 * (0.1 + 3 * 67 / 22500)) < 1e-9);
});

t('對手麻痺時速度減半，計量槽變慢；等待時對手的計量槽夠了會先出招', () => {
  const st = battle(testPair(atk));
  const a = E.foeGaugeRate(st);
  for (const e of Object.values(st.enemies)) e.status.paralysis = { until: Infinity, acts: Infinity };
  assert.ok(E.foeGaugeRate(st) < a);
  const r = sim1(testPair(atk), [{ kind: 'wait', seconds: 40 }], { round: 1 });
  assert.ok(r.steps[0].foeActs.length >= 1, 'no enemy action during the wait');
});

t('隆隆岩的防禦強化Ｇ讓對手全體防禦+2（會影響我方傷害）', () => {
  const r = sim1(testPair(atk), many(24), { round: 1 });
  const moves = r.steps.flatMap(s => s.foeActs).map(a => a.mon + a.move);
  assert.ok(moves.includes('隆隆岩防禦強化Ｇ'), moves.join(','));
  assert.strictEqual(r.state.enemies.center.stages.def, 2);
});

t('對手拍組招式倒數 6：倒數到 0、我方再行動一次後，中央額外使出拍組招式', () => {
  const r = sim1(testPair(atk), many(30), { round: 1 });
  const fa = r.steps.flatMap(s => s.foeActs);
  const i = fa.findIndex(a => a.sync);
  assert.ok(i >= 6, 'sync at ' + i);
  assert.strictEqual(fa[i].mon, '大岩蛇');
  assert.strictEqual(fa[i].target, '測試');
});

t('對手招式時間：小剛的招式用逐招實測值，拍組招式約 1.5 秒', () => {
  const r = sim1(testPair(atk), many(30), { round: 1 });
  const fa = r.steps.flatMap(s => s.foeActs);
  assert.strictEqual(fa.find(a => a.move === '尖石攻擊').sec, 7.6);
  assert.strictEqual(fa.find(a => a.sync).sec, 1.5);
});

t('麻痺：該拍組的速度在計量槽公式裡減半', () => {
  const st = battle(testPair(atk));
  st.units[0].base.spe = 400;
  const a = E.gaugeRate(st);
  st.units[0].status.paralysis = { until: Infinity, acts: Infinity };
  const b = E.gaugeRate(st);
  assert.ok(Math.abs((a - 0.1) / (b - 0.1) - 2) < 0.02, `${a} ${b}`);
});

t('石盤「速度下降無效」擋下小剛的降速', () => {
  const pair = testPair(atk); pair.passives = [{ name: '速度下降無效', statImmune: ['spe'] }];
  const r = sim1(pair, many(3), { round: 2, config: { enemyMode: 'actions' } });
  assert.strictEqual(r.steps.flatMap(s => s.foeActs).length, 1);
  assert.strictEqual(r.state.units[0].stages.spe, 0);
});

t('我方畏縮中：要等到解除才能行動', () => {
  const st = battle(testPair(atk));
  st.units[0].status.flinch = { until: st.t + 10, acts: Infinity };
  const t0 = st.t;
  const r = E.act(st, { slot: 0, kind: 'move', moveId: 20, target: 'center' });
  assert.ok(r.time - t0 >= 10 - 1e-6, `waited ${r.time - t0}`);
  assert.ok(r.warn.some(w => w.includes('畏縮')));
});

// ───── 動畫時間＝基本＋效果提示 ─────
t('動畫時間：基本動畫＋實際發生的效果提示（鬥陣、能力上升）', () => {
  const mv = { id: 30, name: '設鬥陣', group: 'move', type: null, cat: 'status', power: 0, gauge: 1, target: 'allyField',
    onUse: [{ op: 'circle', key: 'x', name: 'X鬥陣', cat: 'phys', tag: '格鬥' }, { op: 'stat', who: 'self', stat: 'atk', n: 1 }] };
  const plain = { id: 31, name: '普通', group: 'move', type: null, cat: 'status', power: 0, gauge: 1, target: 'self' };
  const pair = testPair(mv); pair.moves.push(plain);
  const cfg = { animMove: 2, fxField: 1.5, fxStatUp: 0.7, foeActs: false };
  const a = sim1(pair, [{ slot: 0, kind: 'move', moveId: 30 }], { config: cfg }).steps[0].animParts;
  const b = sim1(pair, [{ slot: 0, kind: 'move', moveId: 31 }], { config: cfg }).steps[0].animParts;
  assert.strictEqual(b.total, 2);
  assert.ok(Math.abs(a.total - (2 + 1.5 + 0.7)) < 1e-9, JSON.stringify(a));
});

t('能力變化：同一個效果升兩個能力、或升兩階段，都只算一格；被動觸發的算在被動提示裡', () => {
  const mk = (id, onUse) => ({ id, name: 'm' + id, group: 'move', type: null, cat: 'status', power: 0, gauge: 1, target: 'self', onUse });
  const two = mk(40, [{ op: 'stat', who: 'self', stat: 'atk', n: 1 }, { op: 'stat', who: 'self', stat: 'spa', n: 1 }]);
  const plus2 = mk(41, [{ op: 'stat', who: 'self', stat: 'atk', n: 2 }]);
  const plain = mk(42, []);
  const pair = testPair(two); pair.moves.push(plus2, plain);
  const cfg = { animMove: 2, fxStatUp: 1.5, fxPassive: 0.6, foeActs: false };
  const tot = (p, id) => sim1(p, [{ slot: 0, kind: 'move', moveId: id }], { config: cfg }).steps[0].animParts.total;
  assert.strictEqual(tot(pair, 40), 3.5);   // 攻擊+1、特攻+1：2 + 1.5（不是 2 + 3.0）
  assert.strictEqual(tot(pair, 41), 3.5);   // 攻擊+2：一樣 2 + 1.5
  const pp = testPair(plain, { passives: [{ name: '招式後攻擊特攻提升', triggers: [{ on: 'afterMove', do: [{ op: 'stat', who: 'self', stat: 'atk', n: 1 }, { op: 'stat', who: 'self', stat: 'spa', n: 1 }] }] }] });
  assert.ok(Math.abs(tot(pp, 42) - 2.6) < 1e-9);   // 2 + 被動一次 0.6
});

t('招式動畫可以逐招自訂', () => {
  const cfg = { animMove: 2, foeActs: false, animOverrides: { 'test:20': 4.4 } };
  const r = sim1(testPair(atk), [{ slot: 0, kind: 'move', moveId: 20, target: 'center' }], { config: cfg });
  assert.strictEqual(r.steps[0].animParts.base, 4.4);
  assert.strictEqual(r.steps[0].animParts.baseSrc, 'custom');
});

t('整招實測時間：[第一次, 之後]，不另加效果提示', () => {
  const mv = { ...atk, onUse: [{ op: 'stat', who: 'self', stat: 'atk', n: 1 }], animTotal: [9, 6] };
  const r = sim1(testPair(mv), [0, 1, 2].map(() => ({ slot: 0, kind: 'move', moveId: 20, target: 'center' })), { config: { foeActs: false } });
  assert.deepStrictEqual(r.steps.map(s => s.animParts.total), [9, 6, 6]);
  assert.ok(r.steps.every(s => s.animParts.whole));
  const c = sim1(testPair(mv), [{ slot: 0, kind: 'move', moveId: 20, target: 'center' }], { config: { foeActs: false, animOverrides: { 'test:20': 7 } } });
  assert.strictEqual(c.steps[0].animParts.total, 7);
});

// 威力 101、攻擊 201、防禦 1、一般屬性（不是效果絕佳）→ 基準 101 × 201 × 0.5 = 10150.5
function gearSetup(slot, extra) {
  const mv = { id: 50, name: '測試招式', group: 'move', type: 'normal', cat: 'phys', power: 101, acc: 100, gauge: 2, target: 'opp1' };
  const sync = { id: 51, name: '測試拍組招式', group: 'sync', type: 'normal', cat: 'phys', power: 101, target: 'opp1' };
  const st = battle(testPair(mv, Object.assign({ sync }, extra || {})), { team: [Object.assign({ pairId: 'test', level: 1, moveLevel: 1 }, slot), null, null] });
  st.syncBuff = 0;
  st.units[0].base.atk = 201;
  st.enemies.center.def = 1;
  const max = (move, opts) => E.calcDamage(st, st.units[0], move, 'center', Object.assign({ forceCrit: false }, opts || {})).max;
  return { st, mv, sync, max };
}

t('裝備加成：招式用的只加招式，拍組招式用的只加拍組招式，極巨化招式都不加', () => {
  const none = gearSetup({});
  assert.strictEqual(none.max(none.mv), 10150);
  assert.strictEqual(none.max(none.sync), 10150);
  const both = gearSetup({ gearPct: 20, gearSyncPct: 10 });
  assert.strictEqual(both.max(both.mv), 12180);     // 10150.5 × 1.2
  assert.strictEqual(both.max(both.sync), 11165);   // 10150.5 × 1.1
  assert.strictEqual(both.max({ ...both.mv, id: 52, group: 'max' }), 10150);
  const moveOnly = gearSetup({ gearPct: 20 });
  assert.strictEqual(moveOnly.max(moveOnly.sync), 10150);
  const syncOnly = gearSetup({ gearSyncPct: 10 });
  assert.strictEqual(syncOnly.max(syncOnly.mv), 10150);
  const add = gearSetup({ gearPct: 20, gearSyncPct: 10 });
  add.st.cfg.gearMode = 'additive';
  assert.strictEqual(add.max(add.mv), 12160);       // 併入加算區：floor(101 × 1.2) = 121 → 121 × 201 × 0.5
  assert.strictEqual(add.max(add.sync), 11155);     // floor(101 × 1.1) = 111 → 111 × 201 × 0.5
});

t('兩個目標分攤是 2/3（不是 0.6666）', () => {
  const g = gearSetup({});
  g.st.units[0].base.atk = 203;                             // 101 × 203 × 0.5 = 10251.5
  assert.strictEqual(g.max(g.mv, { nTargets: 2 }), 6834);   // × 2/3 = 6834.33；0.6666 會變 6833
  assert.strictEqual(g.max(g.mv, { nTargets: 3 }), 5125);
});

t('單發傷害上限 9,999,999，連續攻擊每一發各自封頂', () => {
  const g = gearSetup({});
  g.st.units[0].base.atk = 30000;
  const big = { ...g.mv, id: 53, power: 1000 };                // 1000 × 30000 × 0.5 = 15,000,000
  const d = E.calcDamage(g.st, g.st.units[0], big, 'center', { forceCrit: false });
  assert.deepStrictEqual([d.min, d.max, d.avg], [9999999, 9999999, 9999999]);
  assert.ok(d.lines.some(l => l[0] === '單發傷害上限'));
  const two = E.calcDamage(g.st, g.st.units[0], { ...big, id: 54, hits: 2 }, 'center', { forceCrit: false });
  assert.strictEqual(two.max, 19999998);
  const small = E.calcDamage(g.st, g.st.units[0], g.mv, 'center', { forceCrit: false });
  assert.ok(!small.lines.some(l => l[0] === '單發傷害上限'));
});

// ───── 能力值：6★EX 與潛力（遊戲表 TrainerBuildupParameter / ExRoleStatusUp） ─────
const totals = u => Object.fromEntries(Object.keys(u.flat).map(k => [k, u.base[k] + u.flat[k]]));

t('6★EX 本身不加體系能力值；5★ 階段的潛力 20 級自動算滿（每級 HP +5、其他 +2）', () => {
  const pair = testPair(atk, { role: 'sprint', exRole: 'field' });
  const plain = E.buildUnit(pair, { level: 200 }, 0);
  assert.deepStrictEqual(totals(plain), { hp: 1, atk: 1, def: 1, spa: 1, spd: 1, spe: 1 });
  const ex = E.buildUnit(pair, { level: 200, ex6: true }, 0);
  assert.deepStrictEqual(totals(ex), { hp: 101, atk: 41, def: 41, spa: 41, spd: 41, spe: 41 });   // 速戰型的速度 +40 不會再加一次
  const exRole = E.buildUnit(pair, { level: 200, ex6: true, exRole: true }, 0);
  assert.deepStrictEqual(totals(exRole), { hp: 161, atk: 41, def: 61, spa: 41, spd: 61, spe: 81 });   // EX 體系（場地型）照舊
});

t('潛力欄位：6★EX 以前用了幾個；勾了 6★EX 就沒有潛力可填', () => {
  const pair = testPair(atk);
  assert.deepStrictEqual(totals(E.buildUnit(pair, { level: 200, potential: 7 }, 0)), { hp: 36, atk: 15, def: 15, spa: 15, spd: 15, spe: 15 });
  assert.strictEqual(E.potentialMax(pair, { ex6: true }), 0);
  // 6★EX 之後沒有第二段：舊存檔裡填的數字不算，和潛力 0 一樣（★5 階段的 20 個照樣算滿）
  assert.deepStrictEqual(totals(E.buildUnit(pair, { level: 200, ex6: true, potential: 20 }, 0)), { hp: 101, atk: 41, def: 41, spa: 41, spd: 41, spe: 41 });
  assert.strictEqual(totals(E.buildUnit(pair, { level: 200, potential: 99 }, 0)).atk, 41);   // 超過 20 當 20
});

t('潛力：天生 3★／4★ 的拍組，6★EX 以前每級只有 HP +2、其他 +1，階段也比較多', () => {
  const four = testPair(atk, { rarity: 4 }), three = testPair(atk, { rarity: 3 });
  assert.strictEqual(E.potentialMax(testPair(atk), {}), 20);
  assert.strictEqual(E.potentialMax(four, {}), 40);           // 4★、5★ 兩個階段
  assert.strictEqual(E.potentialMax(three, {}), 60);          // 3★、4★、5★ 三個階段
  assert.strictEqual(E.potentialMax(three, { ex6: true }), 0);
  assert.deepStrictEqual(totals(E.buildUnit(four, { level: 200, potential: 30 }, 0)), { hp: 61, atk: 31, def: 31, spa: 31, spd: 31, spe: 31 });
  assert.strictEqual(totals(E.buildUnit(four, { level: 200, potential: 99 }, 0)).atk, 41);   // 超過 40 當 40
  // 6★EX：前面的階段算滿（4★：40 個、3★：60 個），之後沒有東西可以再加
  assert.deepStrictEqual(totals(E.buildUnit(four, { level: 200, ex6: true }, 0)), { hp: 81, atk: 41, def: 41, spa: 41, spd: 41, spe: 41 });
  assert.deepStrictEqual(totals(E.buildUnit(three, { level: 200, ex6: true, potential: 20 }, 0)), { hp: 121, atk: 61, def: 61, spa: 61, spd: 61, spe: 61 });
});

t('彩豆 Lv200、超覺醒 1、6★EX、潛力 0、石盤攻擊 +20 → 攻擊 711', () => {
  const bea = require(path.join(__dirname, '..', 'data', 'pairs', '10250800000.js'));
  const mine = [0, 1, 2, 3, 4, 5, 10, 11, 23, 24, 25, 28, 29, 30, 31, 34, 35, 39, 41];   // 格子編號末三碼
  const grid = bea.grid.filter(c => mine.includes(c.cell % 1000)).map(c => c.cell);
  const u = E.buildUnit(bea, { level: 200, moveLevel: 5, sa: 1, ex6: true, exRole: true, potential: 0, grid }, 0);
  assert.strictEqual(u.base.atk, 651);              // floor(592 × 1.1)：超覺醒只乘等級基礎值
  assert.strictEqual(totals(u).atk, 711);           // 651 + 潛力 40 + 石盤 20
});

// 遊戲內文：防禦鬥陣「提高我方全體拍組的招式和拍組招式威力」，每多 1 對再加；數值照日文 wiki 的 (21＋對數)÷20
t('防禦鬥陣：物理、特殊招式和拍組招式都變強（1 對 ×1.1、2 對 ×1.15、3 對 ×1.2），極巨化招式不算', () => {
  const ph = { id: 50, name: '物理', group: 'move', type: 'fighting', cat: 'phys', power: 100, acc: 100, gauge: 2, target: 'opp1' };
  const sp = { id: 51, name: '特殊', group: 'move', type: 'fighting', cat: 'spec', power: 100, acc: 100, gauge: 2, target: 'opp1' };
  const mx = { id: 52, name: '極巨', group: 'max', type: 'fighting', cat: 'phys', power: 100, target: 'opp1' };
  const st = battle(testPair(ph));
  const u = st.units[0];
  u.base.atk = u.base.spa = 5000; st.syncBuff = 0;
  const dmg = mv => E.calcDamage(st, u, mv, 'center', { forceCrit: false }).max;
  const moves = [ph, sp, u.sync], base = moves.map(dmg), maxBase = dmg(mx);
  for (const [level, mult] of [[1, 1.1], [2, 1.15], [3, 1.2], [4, 1.2]]) {
    st.field.circles = { d: { key: 'd', name: '測試鬥陣（防禦）', cat: 'def', level } };
    moves.forEach((mv, i) => assert.ok(Math.abs(dmg(mv) / base[i] - mult) < 0.002, `${mv.name} ${level} 對：${dmg(mv) / base[i]}`));
    assert.strictEqual(dmg(mx), maxBase);
  }
  // 和物理鬥陣同時存在時相乘
  st.field.circles = { d: { key: 'd', name: '防', cat: 'def', level: 1 }, p: { key: 'p', name: '物', cat: 'phys', level: 1 } };
  assert.ok(Math.abs(dmg(ph) / base[0] - 1.1 * 1.2) < 0.002);
  assert.ok(Math.abs(dmg(sp) / base[1] - 1.1) < 0.002);
});

t('週年小優：太晶招式、同步招式開放、首次岩石領域與拍組招式效果', () => {
  const pair = require('../data/pairs/10243410000');
  const st = battle(pair, {
    team: [{ pairId: pair.id, level: 200, moveLevel: 5, ex6: true, exRole: true, grid: [1024341006, 1024341007, 1024341041] }],
    pairs: { [pair.id]: pair },
    config: { foeActs: false },
  });
  const actions = () => E.availableActions(st, 0);
  const buddy = () => actions().find(a => a.move.id === 6144);
  const act = moveId => E.act(st, { slot: 0, kind: 'move', moveId, target: 'center' });

  assert.strictEqual(st.field.circles.galar_def.level, 1);
  assert.strictEqual(actions().find(a => a.move.id === 780).move.acc, 100);
  assert.strictEqual(actions().find(a => a.move.id === 4044).ok, true);
  assert.strictEqual(buddy().ok, false);
  act(4044);
  assert.strictEqual(st.field.zone.type, 'rock');
  assert.strictEqual(buddy().ok, true);
  const firstZoneEnd = st.field.zone.until;
  const buddyResult = act(6144);
  assert.strictEqual(buddyResult.after.enemies.center.brk.phys, true);
  assert.strictEqual(buddyResult.after.enemies.center.brk.spec, true);
  assert.strictEqual(st.units[0].upNext.phys, 2);
  assert.strictEqual(st.field.zone.until, firstZoneEnd);
  assert.strictEqual(buddy().usesLeft, 0);
  st.syncCd = 0;
  const beforeBuff = st.syncBuff;
  E.act(st, { slot: 0, kind: 'sync', target: 'center' });
  assert.strictEqual(st.syncBuff, beforeBuff + 3);
  assert.strictEqual(st.syncCd, st.cfg.syncCdStart - 3);
  assert.strictEqual(buddy().usesLeft, 1);
});

t('凰檗：拳頭領域觸發減拍與回復、太晶全體降特防、超覺醒首次減拍', () => {
  const pair = require('../data/pairs/10346000000');
  const ally = testPair({ id: 2, name: '拳頭祈願', group: 'move', cat: 'status', target: 'allyField', onUse: [{ op: 'zone', type: 'fighting' }] });
  const st = battle(pair, {
    leader: 'brock', round: 4,
    team: [{ pairId: pair.id, moveLevel: 5, sa: 5, ex6: true, exRole: true, grid: [1034600008, 1034600011] }, { pairId: ally.id }, null],
    pairs: { [pair.id]: pair, [ally.id]: ally },
    config: { foeActs: false },
  });
  const buddy = () => E.availableActions(st, 0).find(a => a.move.id === 6245);
  const act = (moveId, slot = 0) => E.act(st, { slot, kind: 'move', moveId, target: 'center' });
  assert.strictEqual(st.syncCd, st.cfg.syncCdStart - 1);
  assert.strictEqual(buddy().ok, false);
  act(13460);
  assert.strictEqual(buddy().ok, true);
  const cdBeforeWish = st.syncCd;
  act(19570);
  assert.strictEqual(st.syncCd, cdBeforeWish - 2);
  assert.strictEqual(st.field.zone.type, 'fighting');
  assert.strictEqual(st.units[0].upNext.spec, 4); // 向著夕陽 1 ＋ 來做體操吧 1（我方包含自己）＋ 石盤 2
  act(6245);
  assert.strictEqual(buddy().usesLeft, 0);
  act(2, 1);
  assert.strictEqual(st.units[0].upNext.spec, 3);
  assert.strictEqual(buddy().usesLeft, 1);
  act(19570);
  assert.strictEqual(E.availableActions(st, 0).find(a => a.move.id === 19570).usesLeft, 1);
  act(19570);
  assert.strictEqual(E.availableActions(st, 0).find(a => a.move.id === 19570).usesLeft, 0);
  const tera = act(4062);
  assert.strictEqual(tera.hits.length, 3);
  for (const pos of ['left', 'center', 'right']) assert.ok(st.enemies[pos].stages.spd <= -2);
  st.syncCd = 0;
  E.act(st, { slot: 0, kind: 'sync', target: 'center' });
  assert.strictEqual(st.syncCd, st.cfg.syncCdStart - 2);
  assert.strictEqual(st.units[0].upNext.spec, 6);
});

// 主題技能：用真的拍組資料，隊伍是彩豆（制服）＋阿爾套裝可爾妮＋小勝（學院）
const realPair = id => require(path.join(__dirname, '..', 'data', 'pairs', id + '.js'));
const THEME_IDS = ['10242410001', '10012900000', '10250800000'];   // 小勝、可爾妮、彩豆
function themeBattle(ids) {
  return E.createBattle({ gym: G, leader: 'brock', round: 1, tickets: 3, team: ids.map(id => id && { pairId: id, level: 200, moveLevel: 1 }), pairs: Object.fromEntries(THEME_IDS.map(id => [id, realPair(id)])) });
}

t('主題技能：2 對以上同主題才發動，同主題每一對的數值都加在全隊身上', () => {
  const th = themeBattle(THEME_IDS).theme;
  // 格鬥（可爾妮 HP 24、彩豆 速度 24，兩人格鬥攻擊時各 24）、伽勒爾（小勝 8、彩豆 4／速度 7）、道館館主（可爾妮 4／HP 7、彩豆 4／速度 7）
  assert.deepStrictEqual(th.all, { hp: 31, atk: 20, spa: 20, spe: 38 });
  assert.deepStrictEqual(th.byType, { fighting: 48 });
  assert.deepStrictEqual(th.active.map(a => a.tag).sort(), ['伽勒爾', '格鬥', '道館館主']);
  const solo = themeBattle([null, null, '10250800000']).theme;
  assert.deepStrictEqual(solo.all, { hp: 0, atk: 0, spa: 0, spe: 0 });
  assert.deepStrictEqual(solo.byType, {});
});

t('主題技能：全隊的部分加進能力值，屬性主題只在用那個屬性攻擊時加', () => {
  const st = themeBattle(THEME_IDS), alone = themeBattle([null, null, '10250800000']);
  const bea = st.units[2], bea0 = alone.units[2];
  for (const [k, n] of [['hp', 31], ['atk', 20], ['spa', 20], ['spe', 38]]) assert.strictEqual(bea.flat[k] - bea0.flat[k], n);
  const rawA = (state, unit, move) => Number(E.calcDamage(state, unit, move, 'center').lines.find(l => l[0] === '攻擊方')[1].match(/\d+/)[0]);
  const fight = bea.moves.find(m => m.type === 'fighting' && m.cat === 'phys' && m.power);
  assert.strictEqual(rawA(st, bea, fight) - rawA(alone, bea0, fight), 20 + 48);
  assert.strictEqual(rawA(st, bea, { ...fight, type: 'normal' }) - rawA(alone, bea0, { ...fight, type: 'normal' }), 20);
  // 小勝是水屬性，但用格鬥招式一樣吃得到格鬥主題
  const hop = st.units[0];
  const hopMove = { id: 9, name: 'x', group: 'move', type: 'fighting', cat: 'phys', power: 50, acc: 100, gauge: 2, target: 'opp1' };
  assert.strictEqual(rawA(st, hop, hopMove), hop.base.atk + hop.flat.atk + 48);
  // 卡片上的能力值不含主題技能，所以算式要列出每一個加到這一招的主題
  const atkLine = move => E.calcDamage(st, bea, move, 'center').lines.find(l => l[0] === '攻擊方')[1];
  assert.match(atkLine(fight), /（含主題技能 伽勒爾 \+12、格鬥 \+48、道館館主 \+8）/);
  assert.match(atkLine({ ...fight, type: 'normal' }), /（含主題技能 伽勒爾 \+12、道館館主 \+8）/);
});

// 遊戲「隊伍裝備」畫面（2026-12-12 截圖）＝Lv 200＋潛力＋EX 體系＋裝備，不含石盤和主題技能；計算器卡片顯示的是 base＋formFlat
t('卡片能力值＝遊戲隊伍裝備畫面，石盤和主題技能列在算式的攻擊方', () => {
  const ids = ['10012900000', '10365000000', '10250800000'];   // 阿爾套裝可爾妮、赤紅（１９９６）、彩豆
  const gear = { hp: 75, atk: 95, def: 50, spa: 75, spd: 15 };
  const st = E.createBattle({ gym: G, leader: 'brock', round: 1, tickets: 3, pairs: Object.fromEntries(ids.map(id => [id, realPair(id)])), team: [
    { pairId: ids[0], level: 200, ex6: true, exRole: true, extra: gear },
    { pairId: ids[1], level: 200, ex6: true, exRole: true },
    { pairId: ids[2], level: 200, sa: 5, ex6: true, exRole: true, extra: gear, grid: [1025080001, 1025080049] },
  ] });
  const game = [[1076, 543, 538, 523, 503, 478], [1023, 448, 274, 484, 275, 483], [1154, 786, 348, 600, 325, 527]];
  st.units.forEach((u, i) => assert.deepStrictEqual(['hp', 'atk', 'def', 'spa', 'spd', 'spe'].map(k => u.base[k] + u.formFlat[k]), game[i]));
  const bea = st.units[2], fight = bea.moves.find(m => m.type === 'fighting' && m.cat === 'phys' && m.power);
  const line = E.calcDamage(st, bea, fight, 'center').lines.find(l => l[0] === '攻擊方')[1];
  assert.match(line, /^攻擊 867（含石盤 \+15、主題技能 格鬥 \+48、道館館主 \+8、鬥志昂揚 \+10）/);
});

t('赤紅（１９９６）：同步招式換招、全體命中、電氣場地和關都鬥陣', () => {
  const pair = require('../data/pairs/10365000000');
  const st = battle(pair, {
    leader: 'brock', round: 4,
    team: [{ pairId: pair.id, level: 200, moveLevel: 5, ex6: true, exRole: true, grid: [1036500031, 1036500060, 1036500084, 1036500085] }, null, null],
    pairs: { [pair.id]: pair },
    config: { foeActs: false },
  });
  const action = id => E.availableActions(st, 0).find(a => a.move.id === id);
  const act = moveId => E.act(st, { slot: 0, kind: 'move', moveId, target: 'center' });

  assert.strictEqual(st.units[0].stages.spa, 6);
  assert.strictEqual(action(6179).ok, true);
  assert.strictEqual(action(6180).ok, false);
  assert.strictEqual(act(6180).hits.length, 0);
  act(13659);
  assert.deepStrictEqual(Object.keys(st.field.circles), ['kanto_phys', 'kanto_spec', 'kanto_def']);
  assert.strictEqual(action(13659).usesLeft, 1);
  act(13659);
  assert.strictEqual(action(13659).usesLeft, 0);
  st.syncCd = 0;
  const sync = E.act(st, { slot: 0, kind: 'sync', target: 'center' });
  assert.strictEqual(sync.hits.length, 3);
  assert.strictEqual(st.syncCd, st.cfg.syncCdStart - 3);
  assert.strictEqual(st.units[0].upNext.spec, 2);
  assert.strictEqual(st.field.terrain.type, 'electric');
  const original = act(6179);
  assert.strictEqual(original.hits.length, 3);
  assert.ok(original.hits.every(h => h.d.pCrit === 1));
  for (const pos of ['left', 'center', 'right']) assert.strictEqual(st.enemies[pos].stages.spd, -6);
  assert.strictEqual(original.after.field.terrain.until, original.time + st.cfg.fieldSec + 30);
  assert.strictEqual(action(6179).ok, false);
  assert.strictEqual(act(6179).hits.length, 0);
  assert.strictEqual(action(6180).ok, true);
  assert.strictEqual(st.units[0].gridPower[6180], 500);
  assert.strictEqual(act(6180).hits.length, 3);
  assert.strictEqual(act(6180).hits.length, 0);
});

function rosterBattle(id) {
  const pair = require(`../data/pairs/${id}.js`);
  return battle(pair, {
    team: [{ pairId: pair.id, level: 150, moveLevel: 5 }, null, null],
    pairs: { [pair.id]: pair },
    config: { enemyMode: 'actions', enemyEvery: Infinity, foeActs: false, gaugeStart: 6 },
  });
}

t('阿爾青綠：超級進化前後只顯示該形態的空氣斬，訓練家招式可回復同步招式次數', () => {
  const st = rosterBattle('10021910000');
  const ids = () => E.availableActions(st, 0).map(a => a.move.id);
  const act = (moveId) => E.act(st, { slot: 0, kind: 'move', moveId, target: 'center' });
  assert(ids().includes(403));
  assert(!ids().includes(6159));
  assert.strictEqual(act(6159).hits.length, 0);
  st.syncCd = 0;
  E.act(st, { slot: 0, kind: 'sync', target: 'center' });
  assert(st.units[0].mega);
  assert(!ids().includes(403));
  assert(ids().includes(6159));
  assert(act(6159).hits.length);
  assert.strictEqual(st.units[0].uses[6159], 1);
  act(10213);
  assert.strictEqual(st.units[0].uses[6159], 0);
});

t('阿爾哈烏：開場降電抗，拍後消耗電氣場地次數並回復同步招式', () => {
  const st = rosterBattle('10098900000');
  const u = st.units[0];
  const acts = () => E.availableActions(st, 0);
  assert.strictEqual(st.enemies.center.rebuff.electric, -1);
  assert(acts().find(a => a.move.id === 6242).ok);
  assert(!acts().find(a => a.move.id === 6243).ok);
  E.act(st, { slot: 0, kind: 'move', moveId: 6242, target: 'center' });
  assert(acts().find(a => a.move.id === 6243).ok);
  E.act(st, { slot: 0, kind: 'move', moveId: 6243 });
  st.syncCd = 0;
  E.act(st, { slot: 0, kind: 'sync', target: 'center' });
  assert.strictEqual(u.uses[604], 1);
  assert.strictEqual(u.uses[6243], 0);
  assert.strictEqual(st.field.terrain.type, 'electric');
  assert.strictEqual(u.stages.spe, 2);
  assert.strictEqual(st.syncCd, st.cfg.syncCdStart - 3);
});

t('阿爾竹蘭：沙暴開放同步招式並觸發大地領域', () => {
  const st = rosterBattle('10091900000');
  const buddy = () => E.availableActions(st, 0).find(a => a.move.id === 6076);
  assert(!buddy().ok);
  E.act(st, { slot: 0, kind: 'move', moveId: 201 });
  assert(buddy().ok);
  assert.strictEqual(st.field.weather.key, 'sandstorm');
  assert.strictEqual(st.field.zone.type, 'ground');
});

t('阿爾也慈：開場劇毒使同步招式可用，首次命中附加雙爆擊並設定劇毒領域', () => {
  const st = rosterBattle('10295900000');
  const center = st.enemies.center;
  assert(center.status.toxic);
  assert(E.availableActions(st, 0).find(a => a.move.id === 6206).ok);
  const result = E.act(st, { slot: 0, kind: 'move', moveId: 6206, target: 'center' });
  assert(result.hits.length);
  assert(center.brk.phys > 0 && center.brk.spec > 0);
  assert.strictEqual(st.field.zone.type, 'poison');
  assert.strictEqual(st.units[0].upNext.phys, 2);
  assert.strictEqual(st.units[0].upNext.spec, 2);
});

t('EX 大師鬥也：同步招式需要隊伍先拍，有特殊增強時可跳過等待', () => {
  const st = rosterBattle('10020900000');
  const move = moveId => E.act(st, { slot: 0, kind: 'move', moveId, target: 'center' });
  const buddy = () => E.availableActions(st, 0).find(a => a.move.id === 6162);
  assert(!buddy().ok);
  st.syncCd = 0;
  E.act(st, { slot: 0, kind: 'sync', target: 'center' });
  assert(buddy().ok);
  const start = move(6162);
  assert.strictEqual(start.hits.length, 0);
  assert(start.t1 > start.t0);
  assert(!E.availableActions(st, 0).find(a => a.move.id === 58).ok);
  assert(move(6162).hits.length);
  assert.strictEqual(st.units[0].chargingMove, null);
  st.syncCd = 0;
  E.act(st, { slot: 0, kind: 'sync', target: 'center' });
  st.units[0].upNext.spec = 3;
  assert(move(6162).hits.length);
  assert.strictEqual(st.units[0].chargingMove, null);
});

t('EX 大師小青：拍後變成星晶形態，同步招式變為全體並改降星晶抵抗', () => {
  const st = rosterBattle('10287400000');
  const u = st.units[0];
  const move = moveId => E.act(st, { slot: 0, kind: 'move', moveId, target: 'center' });
  move(906);
  assert(!u.tera);
  const before = move(6184);
  assert.strictEqual(before.hits.length, 1);
  assert.strictEqual(st.enemies.center.rebuff.normal, -3);
  st.syncCd = 0;
  E.act(st, { slot: 0, kind: 'sync', target: 'center' });
  assert(u.tera);
  assert.strictEqual(st.field.zone.type, 'normal');
  const after = move(6184);
  assert.strictEqual(after.move.type, 'stellar');
  assert(after.hits.length > 1);
  assert.strictEqual(st.enemies.center.rebuff.stellar, -3);
  assert.strictEqual(st.enemies.center.rebuff.normal, -3);
});

t('EX 大師小春：首次拍組招式後開放太晶爆發，並消耗青草場地次數觸發減拍', () => {
  const st = rosterBattle('10286400000');
  const u = st.units[0];
  const teraMove = () => E.availableActions(st, 0).find(a => a.move.id === 4051);
  assert(!teraMove().ok);
  st.syncCd = 0;
  E.act(st, { slot: 0, kind: 'sync', target: 'center' });
  assert(teraMove().ok);
  assert.strictEqual(st.field.terrain.type, 'grass');
  assert.strictEqual(u.uses[580], 1);
  assert.strictEqual(st.syncCd, st.cfg.syncCdStart - 3);
});

t('EX 大師小光：木子果用於提高拍組招式威力，自己拍後才開放同步招式', () => {
  const st = rosterBattle('10116900000');
  const u = st.units[0];
  const buddy = () => E.availableActions(st, 0).find(a => a.move.id === 6222);
  const damage = () => E.calcDamage(st, u, u.sync, 'center', { forceCrit: true }).avg;
  const withBerry = damage();
  u.uses[18501] = 3;
  assert(withBerry > damage());
  u.uses[18501] = 0;
  assert(!buddy().ok);
  st.syncCd = 0;
  E.act(st, { slot: 0, kind: 'sync', target: 'center' });
  assert.strictEqual(u.uses[18501], 1);
  assert(buddy().ok);
});

t('杜若：開場龍太晶化並設帕底亞鬥陣，太晶爆發・蒼玉消耗分析次數回復同步招式', () => {
  const st = rosterBattle('10360000000');
  const u = st.units[0];
  const act = moveId => E.act(st, { slot: 0, kind: 'move', moveId, target: 'center' });
  assert(u.tera);
  assert(st.field.circles.paldea_spec);
  act(86);
  act(6191);
  assert.strictEqual(u.uses[6191], 1);
  act(4052);
  assert.strictEqual(u.uses[8225], 1);
  assert.strictEqual(u.uses[6191], 0);
});

t('山葵：碎土之直衝鑽首次命中，下次物理增強提高為消耗量的兩倍', () => {
  const st = rosterBattle('10315000000');
  const u = st.units[0];
  assert.strictEqual(u.upNext.phys, 2);
  E.act(st, { slot: 0, kind: 'move', moveId: 6204, target: 'center' });
  assert.strictEqual(u.upNext.phys, 4);
});

t('小陽（冠軍）：拍後開放日輪流星閃衝，晨光尚有次數才會引發鬥陣', () => {
  for (const used of [0, 1, 2]) {
    const st = rosterBattle('10122900000');
    st.syncBuff = 0;
    const u = st.units[0];
    const action = id => E.availableActions(st, 0).find(a => a.move.id === id);
    assert.strictEqual(u.stages.atk, 6);
    assert.strictEqual(action(665).cost, 4);
    assert.strictEqual(action(234).cost, 2);
    assert(!action(6126).ok);
    u.uses[234] = used;
    st.syncCd = 0;
    E.act(st, { slot: 0, kind: 'sync', target: 'center' });
    assert.strictEqual(st.syncBuff, 2);
    assert(action(6126).ok);
    assert.strictEqual(action(6126).cost, 2);
    const result = E.act(st, { slot: 0, kind: 'move', moveId: 6126, target: 'center' });
    assert.strictEqual(result.hits.length, 3);
    assert(!action(6126).ok);
    assert.strictEqual(!!st.field.circles.alola_phys, used < 2);
    assert.strictEqual(u.upNext.phys, used < 2 ? 2 : 0);
    assert.strictEqual(u.upNext.sync, used < 2 ? 3 : 0);
  }
});

t('美月（冠軍）：單體招式改打全體且威力不分攤，拍組招式命中三隻後下次不耗計量槽', () => {
  const st = rosterBattle('10123900000');
  const u = st.units[0];
  const move = u.moves.find(m => m.id === 666);
  const single = E.calcDamage(st, u, move, 'center', { nTargets: 1 }).avg;
  const r = E.act(st, { slot: 0, kind: 'move', moveId: 666, target: 'center' });
  assert.strictEqual(r.hits.length, 3);
  assert.strictEqual(r.hits.find(h => h.pos === 'center').d.avg, single);
  st.syncCd = 0;
  assert.strictEqual(E.act(st, { slot: 0, kind: 'sync', target: 'center' }).hits.length, 3);
  assert(u.freeNext);
});

t('沙儷：隱形岩開放同步招式，岩石傷害場地時攻擊後下次不耗計量槽', () => {
  const st = rosterBattle('10338000000');
  const u = st.units[0];
  const buddy = () => E.availableActions(st, 0).find(a => a.move.id === 6152);
  assert(!buddy().ok);
  E.act(st, { slot: 0, kind: 'move', moveId: 446, target: 'center' });
  assert(buddy().ok);
  assert.strictEqual(u.stages.atk, 6);
  E.act(st, { slot: 0, kind: 'move', moveId: 457, target: 'center' });
  assert(u.freeNext);
});

t('亞莎（工作服）：太晶爆發・赤銅氣魄未提升時前兩次威力 10 倍，第三次起下次不耗計量槽', () => {
  const st = rosterBattle('10029400000');
  const u = st.units[0];
  st.syncBuff = 0;
  const move = u.teraMove || u.moves.find(m => m.id === 4055);
  const dmg = casts => { u.casts = { 4055: casts }; return E.calcDamage(st, u, move, 'center', { forceCrit: false }).avg; };
  const boosted = dmg(1), plain = dmg(2);
  assert(boosted / plain > 9.5 && boosted / plain < 10.5);
  u.casts = {};
  for (let i = 0; i < 2; i++) E.act(st, { slot: 0, kind: 'move', moveId: 4055, target: 'center' });
  assert(!u.freeNext);
  E.act(st, { slot: 0, kind: 'move', moveId: 4055, target: 'center' });
  assert(u.freeNext);
});

t('小銀（冠軍）：寶可夢招式計量槽消耗少一格，道具類的「城都的熱情」不減', () => {
  const st = rosterBattle('10133900000');
  assert.strictEqual(E.availableActions(st, 0).find(a => a.move.id === 444).cost, 2);
  assert.strictEqual(E.availableActions(st, 0).find(a => a.move.id === 8203).cost, 2);
});

t('小悠（冠軍）：原始回歸開場 EX 晴天，斷崖之劍・紅在 EX 晴天降防並下次不耗計量槽', () => {
  const st = rosterBattle('10019900000');
  const u = st.units[0];
  assert.strictEqual(st.field.weather.key, 'sunny');
  assert(st.field.weather.ex);
  assert.strictEqual(u.stages.atk, 6);
  st.syncCd = 0;
  st.enemies.center.defDropImmune = false;   // 布洛克道館的對手本來不會降防禦
  E.act(st, { slot: 0, kind: 'sync', target: 'center' });
  E.act(st, { slot: 0, kind: 'move', moveId: 6109, target: 'center' });
  assert.strictEqual(st.enemies.center.stages.def, -3);
  assert(u.freeNext);
});

t('小春（輕便和服）：訓練家招式的石盤「招式後」效果在 afterTrainer 觸發', () => {
  const pair = require('../data/pairs/10286800000.js');
  const st = battle(pair, {
    team: [{ pairId: pair.id, level: 150, moveLevel: 5, grid: [1028680011] }, null, null],
    pairs: { [pair.id]: pair },
    config: { enemyMode: 'actions', enemyEvery: Infinity, foeActs: false, gaugeStart: 6 },
  });
  const u = st.units[0];
  const before = u.stages.spe || 0;
  E.act(st, { slot: 0, kind: 'trainer', moveId: 12868, target: 'center' });
  assert.strictEqual(u.stages.spe, Math.min(6, before + 6));
  assert(before < 6);
});

function gridBattle(id, cells) {
  const pair = require(`../data/pairs/${id}.js`);
  return battle(pair, {
    team: [{ pairId: pair.id, level: 150, moveLevel: 5, grid: cells }, null, null],
    pairs: { [pair.id]: pair },
    config: { enemyMode: 'actions', enemyEvery: Infinity, foeActs: false, gaugeStart: 6 },
  });
}

t('赤紅（2025週年慶）：訓練家招式的石盤「招式後賦予特殊增強(２)」會發動', () => {
  const plain = gridBattle('10000400000', []), st = gridBattle('10000400000', [1000040027]);
  for (const b of [plain, st]) E.act(b, { slot: 0, kind: 'trainer', moveId: 10004, target: 'center' });
  assert.strictEqual((st.units[0].upNext.spec || 0) - (plain.units[0].upNext.spec || 0), 2);
});

t('變化招式的效果會套用：美極套裝卡魯穆的鬼火讓對手灼傷', () => {
  const st = gridBattle('10003100000', []);
  E.act(st, { slot: 0, kind: 'move', moveId: 261, target: 'center' });
  assert(st.enemies.center.status.burn);
});

t('阿爾套裝竹蘭：變化招式（沙暴）的石盤「招式後賦予物理增強(１)」會發動', () => {
  const plain = gridBattle('10091900000', []), st = gridBattle('10091900000', [1009100149]);
  for (const b of [plain, st]) E.act(b, { slot: 0, kind: 'move', moveId: 201, target: 'center' });
  assert.strictEqual((st.units[0].upNext.phys || 0) - (plain.units[0].upNext.phys || 0), 1);
});

t('阿爾套裝也慈：「首次招式成功時計數加速３」只在第一次發動', () => {
  const st = gridBattle('10295900000', [1029590009]);
  const u = st.units[0];
  u.open[6206] = true;
  const cd = [st.syncCd];
  for (let i = 0; i < 2; i++) { st.gauge = 6; E.act(st, { slot: 0, kind: 'move', moveId: 6206, target: 'center' }); cd.push(st.syncCd); }
  assert.strictEqual(cd[0] - cd[1], 4);   // 行動 1 ＋ 加速 3
  assert.strictEqual(cd[1] - cd[2], 1);
});

t('小銀（冠軍）：石盤「登場時場地變成城都鬥陣（物理）」開場就設好鬥陣', () => {
  assert(!gridBattle('10133900000', []).field.circles.johto_phys);
  assert(gridBattle('10133900000', [1800103046]).field.circles.johto_phys);
});

t('小銀（冠軍）：沙暴時「破壞的本能」+50%（招式與拍組招式）、「紅髮的叛逆心」+20%（招式）', () => {
  const pair = require('../data/pairs/10133900000.js');
  const st = rosterBattle('10133900000');
  const has = (move, text) => E.calcDamage(st, st.units[0], move, 'center', { forceCrit: false }).lines.some(([, v]) => v.includes(text));
  const move = pair.moves.find(m => m.id === 444);
  assert.strictEqual(st.field.weather.key, 'sandstorm');
  assert(has(move, '破壞的本能 +50%') && has(move, '紅髮的叛逆心 +20%'));
  assert(has(pair.sync, '破壞的本能 +50%') && !has(pair.sync, '紅髮的叛逆心'));
  st.field.weather = null;
  assert(!has(move, '破壞的本能') && !has(move, '紅髮的叛逆心'));
});

t('「威力變成Ｎ倍」的被動技能以 +(Ｎ−1)×100% 計入加算：葉子猛撲 +200%、鬥也（冠軍）冰凍光束 +100%', () => {
  for (const [id, moveId, text] of [['10017000003', 641, '威力超級猛烈的毒針 +200%'], ['10020900000', 58, '極低溫冷氣 +100%']]) {
    const pair = require(`../data/pairs/${id}.js`);
    const st = rosterBattle(id);
    const lines = E.calcDamage(st, st.units[0], pair.moves.find(m => m.id === moveId), 'center', { forceCrit: false }).lines;
    assert(lines.some(([, v]) => v.includes(text)), id);
    assert(!lines.some(([, v]) => v.includes('招式威力 ×')), id);
  }
});

t('專屬幸運技能：每一個不是有編碼，就是有備註說明尚未模擬', () => {
  const fs = require('fs');
  const dir = path.join(__dirname, '..', 'data', 'pairs');
  const bare = [];
  for (const f of fs.readdirSync(dir).filter(f => /^\d+\.js$/.test(f))) {
    const pair = require(path.join(dir, f));
    for (const l of pair.luckyExclusive || []) if (Object.keys(l).every(k => ['id', 'name', 'desc', 'key'].includes(k))) bare.push(`${pair.short} ${l.name}`);
  }
  assert.deepStrictEqual(bare, []);
});

t('同一個石盤效果 ID 在每個拍組的威力數值都一樣', () => {
  const fs = require('fs');
  const dir = path.join(__dirname, '..', 'data', 'pairs');
  const byId = {};
  for (const f of fs.readdirSync(dir).filter(f => /^\d+\.js$/.test(f))) {
    const pair = require(path.join(dir, f));
    for (const c of pair.grid || []) {
      const vals = (c.effect?.power || []).map(pw => pw.value).filter(Boolean).join(',');   // 0 或沒寫的（依階數另算）不比
      if (c.effect?.id && vals) ((byId[c.effect.id] ??= {})[vals] ??= []).push(`${pair.short} ${c.name}`);
    }
  }
  assert.deepStrictEqual(Object.entries(byId).filter(([, g]) => Object.keys(g).length > 1), []);
});

t('「自己的氣魄提高得越多，招式的威力就提高得越多」的幸運技能（子技能 13086001）每個氣魄都是 +10%，最多 +50%', () => {
  const fs = require('fs');
  const dir = path.join(__dirname, '..', 'data', 'pairs');
  const bad = [];
  let n = 0;
  for (const f of fs.readdirSync(dir).filter(f => /^\d+\.js$/.test(f))) {
    const pair = require(path.join(dir, f));
    for (const l of pair.luckyExclusive || []) {
      if (!(l.desc || '').includes('自己的氣魄提高得越多，招式的威力就提高得越多')) continue;
      n++;
      const pw = (l.power || []).find(x => x.perSyncBuff);
      if (pw?.perSyncBuff !== 0.1 || pw.cap !== 0.5) bad.push(`${pair.short} ${l.name} perSyncBuff ${pw?.perSyncBuff}`);
    }
  }
  assert.ok(n > 0);
  assert.deepStrictEqual(bad, []);
});

t('屬性替換：有「一般屬性的招式會變成Ｘ屬性」的拍組，攻擊招式都已改成Ｘ屬性（引擎沒有替換機制，直接寫在招式上）', () => {
  const fs = require('fs');
  const dir = path.join(__dirname, '..', 'data', 'pairs');
  const left = [];
  for (const f of fs.readdirSync(dir).filter(f => /^\d+\.js$/.test(f))) {
    const pair = require(path.join(dir, f));
    const sources = [...(pair.passives || []), pair.saPassive, ...(pair.luckyExclusive || []), ...(pair.grid || []).filter(c => c.effect).map(c => c.effect)];
    if (!sources.some(x => x && /一般屬性的招式.{0,8}?會變成\S{1,3}?屬性/.test(x.desc || ''))) continue;
    for (const m of [...(pair.moves || []), ...(pair.learnable || []), pair.sync, pair.max]) {
      if (m && m.cat !== 'status' && m.type === 'normal') left.push(`${pair.short} ${m.name}`);
    }
  }
  assert.deepStrictEqual(left, []);

  // 補上／修正的 6 組要確實驗證改成正確的新屬性（避免誤寫成第三種屬性）
  const expected = {
    '10020400000': { '捨身衝撞': 'dark' },
    '10030400000': { '終極衝擊': 'flying' },
    '10092400000': { '破壞光線': 'poison' },
    '10111400000': { '破壞光線': 'flying' },
    '10215400000': { '電光一閃': 'fairy', '終極衝擊': 'fairy' },
    '10284410000': { '終極衝擊': 'fairy' },
  };
  for (const [id, moves] of Object.entries(expected)) {
    const pair = require(`../data/pairs/${id}.js`);
    for (const [name, type] of Object.entries(moves)) {
      assert.strictEqual(pair.moves.find(m => m.name === name).type, type, `${id} ${name}`);
    }
  }
});

t('屬性替換傷害驗證：艾莉絲（2022秋季）破壞光線吃弱毒 2 倍、劇毒領域與規則 N', () => {
  const pair = require('../data/pairs/10092400000.js');
  const beam = pair.moves.find(m => m.name === '破壞光線');
  const st = rosterBattle('10092400000');
  st.enemies.center.weak = 'fire';
  const neutral = E.calcDamage(st, st.units[0], beam, 'center', { forceCrit: false });
  st.enemies.center.weak = 'poison';
  const weak = E.calcDamage(st, st.units[0], beam, 'center', { forceCrit: false });
  assert(weak.avg > neutral.avg * 1.9 && weak.avg < neutral.avg * 2.1, `weak=${weak.avg} neutral=${neutral.avg}`);

  st.field.zone = { type: 'poison', ex: false, until: Infinity };
  const inZone = E.calcDamage(st, st.units[0], beam, 'center', { forceCrit: false });
  assert(inZone.lines.some(([, v]) => v.includes('劇毒領域 ×1.5')));
  assert(inZone.avg > weak.avg);

  st.rules.add('N');
  assert(E.calcDamage(st, st.units[0], beam, 'center', { forceCrit: false }).avg > 0);
  st.enemies.center.weak = 'fire';
  const blocked = E.calcDamage(st, st.units[0], beam, 'center', { forceCrit: false });
  assert.strictEqual(blocked.avg, 0);
  assert.strictEqual(blocked.zero, '規則：只受一般屬性或效果絕佳的傷害');
});

t('剛石（2026春季）：終極衝擊改成妖精屬性後，吃得到自身開場的妖精領域加成', () => {
  const pair = require('../data/pairs/10284410000.js');
  const giga = pair.moves.find(m => m.id === 416);
  const st = rosterBattle('10284410000');
  const inZone = E.calcDamage(st, st.units[0], giga, 'center', { forceCrit: false });
  assert(inZone.lines.some(([, v]) => v.includes('妖精領域 ×1.5')));
  st.field.zone = null;
  const noZone = E.calcDamage(st, st.units[0], giga, 'center', { forceCrit: false });
  assert(inZone.avg > noZone.avg);
});

t('赤紅（2025週年慶）：幸運技能「效果絕佳時威力提升５」效果絕佳時 +50%', () => {
  const pair = require('../data/pairs/10000400000.js');
  const lucky = pair.luckyExclusive.find(l => l.id === 13010405);
  const st = battle(pair, { team: [{ pairId: pair.id, level: 150, moveLevel: 5, lucky: lucky.key }, null, null], pairs: { [pair.id]: pair } });
  const move = pair.moves.find(m => m.power > 0);
  st.enemies.center.weak = move.type;
  assert(E.calcDamage(st, st.units[0], move, 'center', { forceCrit: false }).lines.some(([, v]) => v.includes('效果絕佳時威力提升５ +50%')));
});

t('珠貝（2025週年慶）：石盤「首次使出」的次數回復，第一次沒命中不回復（官方標記是要成功），第一次命中才回復，之後不再回復', () => {
  const st = gridBattle('10285410000', [1028541006]);
  st.enemies.center.status.burn = { until: Infinity, acts: 99 }; // 這招要對手陷入異常才開放
  const uses = () => E.availableActions(st, 0).find(a => a.move.id === 6145).usesLeft;
  const before = uses();
  const left = [true, false, false].map(miss => {
    st.gauge = 6;
    st.units[0].uses[6145] = 0;   // 已經用掉的次數
    E.act(st, { slot: 0, kind: 'move', moveId: 6145, target: 'center', miss });
    return uses() - before;
  });
  assert.deepStrictEqual(left, [-1, 0, -1]);
});

t('星晶屬性招式吃淨空領域（一般屬性）的加成，算式裡寫的是淨空領域（遊戲裡沒有星晶領域）', () => {
  const pair = require('../data/pairs/10287400000.js');
  const st = rosterBattle('10287400000');
  E.terastallize(st, st.units[0]);
  const move = E.moveInForm(st.units[0], pair.moves[0]);
  assert.strictEqual(move.type, 'stellar');
  const lines = E.calcDamage(st, st.units[0], move, 'center', { forceCrit: false }).lines;
  assert(lines.some(([, v]) => v.includes('淨空領域 ×1.5')));
  assert(!lines.some(([, v]) => v.includes('星晶領域')));
});

t('共熙：石盤「鬥陣時寶可夢／拍組招式↑Ｇ２」也會提高寶可夢招式', () => {
  const dmg = cells => {
    const st = gridBattle('10368000000', cells), u = st.units[0];
    E.act(st, { slot: 0, kind: 'move', moveId: 8215, target: 'center' });
    return E.calcDamage(st, u, u.moves.find(m => m.id === 6250), 'center', { forceCrit: false }).avg;
  };
  assert(dmg([1036800011]) > dmg([]));
});

t('山葵：「來玩捉迷藏吧！」用完最後一次同步招式當下不發動，之後的其他招式才發動', () => {
  const st = gridBattle('10315000000', []), u = st.units[0];
  for (let i = 0; i < 2; i++) { st.gauge = 6; u.freeNext = false; u.upNext.phys = Math.max(1, u.upNext.phys || 0); E.act(st, { slot: 0, kind: 'move', moveId: 6204, target: 'center' }); }
  assert(!u.freeNext);
  st.gauge = 6;
  E.act(st, { slot: 0, kind: 'move', moveId: 89, target: 'center' });
  assert(u.freeNext);
});

t('亞莎（工作服）：石盤「氣魄為０時招式後賦予特殊增強(２)」氣魄提高後不發動', () => {
  const after = buff => {
    const st = gridBattle('10029400000', [1002940034]), u = st.units[0];
    st.syncBuff = buff; u.upNext.spec = 0;
    E.act(st, { slot: 0, kind: 'move', moveId: 83, target: 'center' });
    return u.upNext.spec || 0;
  };
  assert.strictEqual(after(0), 2);
  assert.strictEqual(after(2), 0);
});

t('青綠（冠軍）：石盤「拍組招式後賦予至多一次特殊增強(１)Ｇ」整場只發動一次', () => {
  const st = gridBattle('10021900001', [1002190144]);
  let fired = 0;
  for (let i = 0; i < 2; i++) {
    st.syncCd = 0; st.events.length = 0;
    E.act(st, { slot: 0, kind: 'sync', target: 'center' });
    fired += st.events.filter(e => e.includes('至多一次特殊增強')).length;
  }
  assert.strictEqual(fired, 1);
});

t('沙儷：石盤「首次上場時攻擊特攻↓Ｇ２」開場就降低對手全體的攻擊和特攻', () => {
  const st = gridBattle('10338000000', [1033800019]);
  for (const e of Object.values(st.enemies)) { assert.strictEqual(e.stages.atk, -2); assert.strictEqual(e.stages.spa, -2); }
});

t('失誤的變化招式不算「首次成功」：之後成功時「首次招式成功時」的效果仍會發動', () => {
  const mv = { id: 9, name: '測試變化招式', group: 'move', type: 'normal', cat: 'status', power: 0, acc: 90, gauge: 0, target: 'opp1' };
  const st = battle(testPair(mv, { passives: [{ name: '首次', triggers: [{ on: 'afterMove', requireHit: true, firstMoveUse: true, moveId: 9, do: [{ op: 'syncCd', n: -2 }] }] }] }));
  const cd = [st.syncCd];
  for (const miss of [true, false, false]) { E.act(st, { slot: 0, kind: 'move', moveId: 9, target: 'center', miss }); cd.push(st.syncCd); }
  assert.deepStrictEqual([cd[0] - cd[1], cd[1] - cd[2], cd[2] - cd[3]], [1, 3, 1]);
});

t('阿爾套裝丹帝：超極巨招式設下火傷害場地後，「對手火傷害場地時攻擊時賦予特殊增強(１)」才發動', () => {
  const st = gridBattle('10247900000', [1024790008]), u = st.units[0];
  const gain = () => { const b = u.upNext.spec || 0; st.gauge = 6; E.act(st, { slot: 0, kind: 'move', moveId: 517, target: 'center' }); return (u.upNext.spec || 0) - b; };
  assert.strictEqual(gain(), 0);
  st.field.hazard = 'fire';
  assert.strictEqual(gain(), 1);
});

t('「我方隊伍使出拍組招式後」的石盤在隊友使出拍組招式後也發動（阿爾套裝小霞）', () => {
  const pair = require('../data/pairs/10110900000.js'), ally = testPair({ id: 2, name: 'x', group: 'move', type: 'normal', cat: 'phys', power: 10, acc: 100, gauge: 0, target: 'opp1' });
  const boost = cells => {
    const st = battle(pair, { team: [{ pairId: pair.id, level: 150, moveLevel: 5, grid: cells }, { pairId: 'test', level: 1, moveLevel: 1 }, null], pairs: { [pair.id]: pair, test: ally }, config: { foeActs: false } });
    st.syncCd = 0;
    E.act(st, { slot: 1, kind: 'sync', target: 'center' });
    return st.units[0].upNext.spec || 0;
  };
  assert.strictEqual(boost([1011090048]) - boost([]), 2);
});

t('阿響（冠軍）：雷轟之瘋狂伏特的減拍和增強只套用一次', () => {
  const st = gridBattle('10112910000', []), u = st.units[0];
  u.open[6200] = true;
  const cd = st.syncCd, phys = u.upNext.phys || 0;
  E.act(st, { slot: 0, kind: 'move', moveId: 6200, target: 'center' });
  assert.strictEqual(cd - st.syncCd, 2);   // 行動 1 ＋ 招式效果 1
  assert.strictEqual((u.upNext.phys || 0) - phys, 2);
  assert.strictEqual(st.field.terrain.type, 'electric');
});

t('小優（2025週年慶）：太晶化後的被動讓攻擊成功後下次不耗計量槽', () => {
  const st = gridBattle('10243410000', []), u = st.units[0];
  const atk = u.moves.find(m => m.cat !== 'status' && m.group === 'move');
  E.act(st, { slot: 0, kind: 'move', moveId: atk.id, target: 'center' });
  assert(u.freeNext);
  assert.strictEqual(u.stages.def, 2);
});

t('美極套裝烏栗：自己設下帕底亞鬥陣（特殊）時提高的是拍組招式增強', () => {
  const u = gridBattle('10357100000', []).units[0];
  assert.strictEqual(u.upNext.sync, 2);
  assert(!u.upNext.spec);
});

t('綁在招式上的「首次使出招式攻擊成功時」石盤：先用別的招式也不會失效（小光（冠軍））', () => {
  const pair = require('../data/pairs/10116900000.js');
  const st = gridBattle('10116900000', [1011690046]), u = st.units[0];
  const other = pair.moves.find(m => m.cat !== 'status' && m.group !== 'trainer' && m.id !== 6222);
  u.open[other.id] = true; u.open[6222] = true;
  E.act(st, { slot: 0, kind: 'move', moveId: other.id, target: 'center' });
  st.field.zone = null; st.gauge = 6;
  E.act(st, { slot: 0, kind: 'move', moveId: 6222, target: 'center' });
  assert.strictEqual(st.field.zone.type, 'dragon');
});

t('生彩：訓練家招式開放巨顎之水流裂破，暴流之水流噴射減拍２次並在超級進化後 ×1.5，拍後消耗卡洛斯的熱情', () => {
  const pair = require('../data/pairs/10366000000.js');
  const st = rosterBattle('10366000000'), u = st.units[0];
  const ok = id => E.availableActions(st, 0).find(a => a.move.id === id).ok;
  const jet = pair.moves.find(m => m.id === 6219);
  const boosted = () => E.calcDamage(st, u, jet, 'center', { forceCrit: false }).lines.some(([, v]) => v.includes('超級大力鱷 ×1.5'));
  assert(!ok(6218) && !ok(6219));
  E.act(st, { slot: 0, kind: 'trainer', moveId: 13660, target: 'center' });
  assert.strictEqual(u.stages.atk, 6);
  assert(st.field.circles.kalos_phys && ok(6218) && ok(6219));
  const cd = st.syncCd;
  E.act(st, { slot: 0, kind: 'move', moveId: 6219, target: 'center' });
  assert.strictEqual(cd - st.syncCd, 3);   // 行動 1 ＋ 減少 2
  assert.strictEqual(u.upNext.sync, 5);
  assert(!boosted());
  st.syncCd = 0;
  E.act(st, { slot: 0, kind: 'sync', target: 'center' });
  assert(u.mega && boosted());
  assert.strictEqual(u.uses[8215], 1);
  assert.strictEqual(u.upNext.phys, 5);   // 超Ｚ隊的王牌 2＋1、一路過關斬將的實力 2
  assert(st.enemies.center.brk.phys > 0);
});

t('小照（２０２６夏季）：自己引發下雨時給全隊物理／特殊增強，蒼海之勇氣填充在下雨時多給一階，拍後消耗文柚果變成下雨', () => {
  const st = rosterBattle('10291400000'), u = st.units[0];
  E.act(st, { slot: 0, kind: 'trainer', moveId: 12914, target: 'center' });
  assert.strictEqual(st.field.weather.key, 'rain');
  assert.deepStrictEqual([u.upNext.phys, u.upNext.spec, u.stages.crit], [1, 1, 3]);
  E.act(st, { slot: 0, kind: 'move', moveId: 6209 });
  assert.deepStrictEqual([u.stages.atk, u.stages.def, u.stages.spa, u.stages.spd], [1, 1, 1, 1]);
  assert.deepStrictEqual([u.upNext.phys, u.upNext.spec], [2, 2]);
  st.field.weather = null; st.syncCd = 0;
  E.act(st, { slot: 0, kind: 'sync', target: 'center' });
  assert.strictEqual(u.uses[18500], 1);
  assert.strictEqual(st.field.weather.key, 'rain');
  assert.deepStrictEqual([u.upNext.phys, u.upNext.spec], [3, 3]);
  st.field.weather = null;
  E.act(st, { slot: 0, kind: 'move', moveId: 6209 });
  assert.deepStrictEqual([u.upNext.phys, u.upNext.spec], [3, 3]);   // 沒下雨時不給增強
});

t('小遙（冠軍）：開場原始回歸（減拍３次、ＥＸ下雨、特攻＋６），根源波動・藍只在ＥＸ下雨開放，下雨時命中加計量槽和拍組招式增強', () => {
  const st = rosterBattle('10126900000'), u = st.units[0];
  const ok = () => E.availableActions(st, 0).find(a => a.move.id === 6110).ok;
  assert(st.field.weather.key === 'rain' && st.field.weather.ex);
  assert.strictEqual(u.stages.spa, 6);
  assert.strictEqual(st.syncCd, st.cfg.syncCdStart - 3);
  assert(ok());
  // 對照組：同樣在ＥＸ下雨，但拿掉「豐緣的恩惠」
  const pair = require('../data/pairs/10126900000.js');
  const bare = Object.assign({}, pair, { passives: pair.passives.filter(p => p.id !== 99022901) });
  const plain = battle(bare, { team: [{ pairId: pair.id, level: 150, moveLevel: 5 }, null, null], pairs: { [pair.id]: bare },
    config: { enemyMode: 'actions', enemyEvery: Infinity, foeActs: false, gaugeStart: 6 } });
  for (const b of [st, plain]) E.act(b, { slot: 0, kind: 'move', moveId: 617, target: 'center' });
  assert.strictEqual(u.upNext.sync, 3);   // 根源波動打中三隻，每一隻各算一次
  assert(!plain.units[0].upNext.sync);
  const gained = st.gauge - plain.gauge;   // 多 3 格，再加上效果動畫的自然累積
  assert(gained >= 3 && gained < 3.2, String(gained));
  const dry = rosterBattle('10126900000');
  dry.field.weather = null;
  E.act(dry, { slot: 0, kind: 'move', moveId: 617, target: 'center' });
  assert(!dry.units[0].upNext.sync);   // 沒下雨時不發動
  st.field.weather = { key: 'rain', ex: false, until: Infinity };
  assert(!ok());
});

t('超級進化的倍率乘在等級能力值＋潛力＋EX 體系上，石盤能力格之後才加（生彩 Lv140 6★EX：攻擊 475、速度 422）', () => {
  const pair = require('../data/pairs/10366000000.js');
  const atkCells = pair.grid.filter(c => c.kind === 'stat' && c.stat === 'atk');
  assert.strictEqual(atkCells.reduce((n, c) => n + c.value, 0), 40);
  const megaAtk = extra => {
    const st = battle(pair, { team: [Object.assign({ pairId: pair.id, level: 140, moveLevel: 5, ex6: true }, extra), null, null], pairs: { [pair.id]: pair } });
    const u = st.units[0];
    u.mega = true;
    const line = E.calcDamage(st, u, pair.sync, 'center', { forceCrit: false }).lines.find(([k]) => k === '攻擊方')[1];
    return [Number(line.match(/攻擊 (\d+)/)[1]), E.teamSpeed(st)[0]];
  };
  assert.deepStrictEqual(megaAtk({}), [475, 422]);                               // (356＋40)×1.2、(312＋40)×1.2
  assert.strictEqual(megaAtk({ exRole: true })[0], 523);                         // (356＋40＋40)×1.2
  assert.strictEqual(megaAtk({ grid: atkCells.map(c => c.cell) })[0], 515);      // 475＋40
  assert.strictEqual(megaAtk({ extra: { atk: 80 } })[0], 571);                   // 裝備也一起乘：(356＋40＋80)×1.2
});

t('拍組太晶化：太晶屬性的寶可夢招式 ×1.5（太晶招式和拍組招式不變），小春（2026）的５種能力 ×1.1 乘在加總後的能力值上', () => {
  const pair = require('../data/pairs/10286400000.js');
  const st = battle(pair, { team: [{ pairId: pair.id, level: 140, moveLevel: 5, ex6: true }, null, null], pairs: { [pair.id]: pair } });
  const u = st.units[0];
  const calc = move => E.calcDamage(st, u, move, 'center', { forceCrit: false }).lines;
  const atk = move => calc(move).find(([k]) => k === '攻擊方')[1].match(/攻擊 ([\d.]+)/)[1];
  const boosted = move => calc(move).some(([, v]) => v.includes('太晶屬性招式 ×1.5'));
  const club = pair.moves.find(m => m.id === 904), buddy = pair.moves.find(m => m.id === 6183);
  assert.strictEqual(atk(club), '376');   // 336＋潛力 40
  assert(!boosted(club));
  const speed = E.teamSpeed(st)[0];
  E.terastallize(st, u);
  assert.strictEqual(atk(club), '413.6');   // 376×1.1，基礎能力值不變
  assert.strictEqual(E.teamSpeed(st)[0], Math.floor(speed * 1.1));
  assert(boosted(club) && boosted(buddy));
  assert(!boosted(pair.teraMove) && !boosted(pair.sync));
  assert.strictEqual(calc(club).find(([k]) => k === '最終威力')[1], '274');   // floor(153×1.2)＝183 → ×1.5
});

t('「首次上場時，會讓自己拍組太晶化」的被動都在開場太晶化：凰檗的熾熱靈魂之真氣彈吃到 ×1.5，太晶爆發・琥珀不吃', () => {
  const fs = require('fs'), dir = path.join(__dirname, '..', 'data', 'pairs'), bad = [];
  for (const f of fs.readdirSync(dir).filter(x => /^\d+\.js$/.test(x))) {
    const p = require(path.join(dir, f));
    for (const x of [...p.passives, p.saPassive].filter(Boolean)) if (/^首次上場時，會讓自己拍組太晶化/.test(x.desc || '') && !(x.triggers || []).some(tr => tr.on === 'battleStart' && (tr.do || []).some(d => d.op === 'tera'))) bad.push(`${p.short} ${x.name}`);
  }
  assert.deepStrictEqual(bad, []);
  assert.deepStrictEqual(['10346000000', '10243410000'].map(id => fxBattle(id).units[0].tera), [true, true]);   // 凰檗、小優（2025週年慶）
  const st = fxBattle('10346000000'), u = st.units[0];
  const boosted = id => E.calcDamage(st, u, u.moves.find(m => m.id === id), 'center', { forceCrit: false }).lines.some(([, v]) => v.includes('太晶屬性招式 ×1.5'));
  assert.deepStrictEqual([boosted(6245), boosted(4062)], [true, false]);
});

t('拍組太晶化：小青（2026）的星晶招式維持招式自己的 ×2，不再乘太晶屬性的 ×1.5', () => {
  const pair = require('../data/pairs/10287400000.js');
  const st = rosterBattle('10287400000'), u = st.units[0];
  E.terastallize(st, u);
  const lines = E.calcDamage(st, u, E.moveInForm(u, pair.moves.find(m => m.id === 906)), 'center', { forceCrit: false }).lines;
  assert(lines.some(([, v]) => v.includes('招式威力 ×2')));
  assert(!lines.some(([, v]) => v.includes('太晶屬性招式')));
});

t('「首次使出拍組招式時拍組太晶化」：小春（2026）在拍組招式打出去之前太晶化，這一下就吃到 ×1.1；小青（2026）星晶形態的效果打完才生效', () => {
  const line = (res, key) => res.hits[0].d.lines.find(([k]) => k === key)[1];
  const pair = require('../data/pairs/10286400000.js');
  const st = battle(pair, { team: [{ pairId: pair.id, level: 140, moveLevel: 5, ex6: true }, null, null], pairs: { [pair.id]: pair } });
  st.syncCd = 0;
  const first = E.act(st, { slot: 0, kind: 'sync', target: 'center' });
  assert(st.units[0].tera);
  assert(line(first, '攻擊方').startsWith('攻擊 413.6'));   // (336＋40)×1.1

  const b = rosterBattle('10287400000');
  b.field.weather = { key: 'rain', ex: false, until: Infinity };
  b.syncCd = 0;
  const stellar = E.act(b, { slot: 0, kind: 'sync', target: 'center' });
  // 遊戲畫面：第一次拍組招式命中時倒數還是 9、場上的天氣場地圖示也還在，所以解除天氣場地、減拍３次、淨空領域都在命中之後
  assert(!line(stellar, '倍率').includes('領域'));
  assert(b.units[0].tera && !b.field.weather);
  assert.strictEqual(b.field.zone.type, 'normal');
  assert.strictEqual(b.syncCd, b.cfg.syncCdStart - 3);
});

// 以下兩項用 YouTube 影片（Soldiermega「S5 GvG, C5 Blaine」，小青（2026）Lv200 寶3）的傷害數字校正：每一下都對到個位數
t('星晶屬性的攻擊：對手的一般屬性抵抗和星晶屬性抵抗都被降低時，加成相加（+60%＋60%＝×2.2），不是相乘', () => {
  const pair = require('../data/pairs/10287400000.js');
  const st = rosterBattle('10287400000'), u = st.units[0];
  E.terastallize(st, u);
  const mult = () => E.calcDamage(st, u, pair.sync, 'center', { forceCrit: true }).lines.find(([k]) => k === '倍率')[1];
  st.enemies.center.rebuff = { normal: -3 };
  assert(mult().includes('一般屬性抵抗 -3 ×1.6'));           // 只有一般：×1.6（影片：中間 116,601＝兩側基準 ×1.6 ×0.90）
  st.enemies.center.rebuff = { stellar: -3 };
  assert(mult().includes('星晶屬性抵抗 -3 ×1.6'));
  st.enemies.center.rebuff = { normal: -3, stellar: -3 };
  assert(mult().includes('×2.2') && !mult().includes('×1.6'));   // 影片：中間 2,995,278＝兩側基準 2,178,384 ×1.375（＝2.2÷1.6）
  st.enemies.center.rebuff = { normal: -1, stellar: -2 };
  assert(mult().includes('×1.8'));                              // +30%＋50%
});

t('星晶形態的 ×2 算在招式本身的威力上，石盤的「威力+N」之後才加：極彩晶光星群 寶3 是 220×2＋2＝442', () => {
  const pair = require('../data/pairs/10287400000.js');
  const cell = pair.grid.find(c => c.name === '極彩晶光星群：威力+2');
  const st = battle(pair, { team: [{ pairId: pair.id, level: 200, moveLevel: 3, ex6: true, grid: [cell.cell] }, null, null], pairs: { [pair.id]: pair } });
  const u = st.units[0];
  u.passives = []; u.upNext.spec = 0;
  const power = () => E.calcDamage(st, u, E.moveInForm(u, pair.moves.find(m => m.id === 6184)), 'center', { forceCrit: false }).lines.find(([k]) => k === '最終威力')[1];
  assert.strictEqual(power(), '222');
  E.terastallize(st, u);
  u.passives = []; u.upNext.spec = 0;
  assert.strictEqual(power(), '442');
});

// 整場重現同一支影片（額外對戰 2、門票 2 張；青木（浴衣）Lv180 寶1、小青（2026）Lv200 寶3、赤紅（1996）Lv200 寶5，都是 6★EX＋EX 體系）。
// 影片的每個傷害數字＝引擎的「擊中要害最大值 × 亂數（0.90～1.00，每 0.01 一格）」，容許 ±2 的小數誤差。
// 裝備（同標籤才有效，百分比相加）：淨空領域時招式+3%、對手麻痺時招式+4%、淨空領域時拍組招式+3%、特殊拍組招式+2%、電屬性拍組招式+2%。
t('影片校正：夏伯額外對戰 2 的 19 個行動，每一下的傷害都和遊戲畫面一致', () => {
  const ids = ['10304410000', '10287400000', '10365000000'];
  const pairs = Object.fromEntries(ids.map(id => [id, require(`../data/pairs/${id}.js`)]));
  const grid = (id, list) => pairs[id].grid.filter(c => list.includes(c.cell % 1000)).map(c => c.cell);
  const st = E.createBattle({
    gym: G, leader: 'blaine', round: 5, tickets: 2, pairs, config: { critAssume: 'hit' },
    team: [
      { pairId: ids[0], level: 180, moveLevel: 1, ex6: true, exRole: true, lucky: 'headStart1', grid: [], extra: { atk: 60, def: 20, spa: 60, spd: 20 } },
      { pairId: ids[1], level: 200, moveLevel: 3, ex6: true, exRole: true, lucky: 'critStrike2', extra: { hp: 70, atk: 60, def: 20, spa: 60, spd: 20, spe: 20 },
        grid: grid(ids[1], [0, 1, 2, 3, 4, 5, 19, 22, 23, 26, 29, 33, 35, 37, 38, 42, 45, 47]) },
      { pairId: ids[2], level: 200, moveLevel: 5, ex6: true, exRole: true, lucky: 'critStrike2', extra: { hp: 70, spa: 60, spd: 20, spe: 20 },
        grid: grid(ids[2], [0, 1, 2, 3, 4, 5, 6, 7, 8, 35, 36, 37, 38, 40, 46, 48, 49, 50, 53, 55, 56, 61, 63, 66, 69, 70, 77, 78, 80, 81, 82, 83, 84, 85]) },
    ],
  });
  const gear = [['bracelet', 'bandanna'], ['bracelet', 'bandanna', 'pin'], ['bandanna', 'pin']];
  const setGear = slot => {
    const u = st.units[slot], g = gear[slot];
    const zone = st.field.zone && st.field.zone.type === 'normal';
    const para = Object.values(st.enemies).some(e => !e.ko && e.status.paralysis && e.status.paralysis.until > st.t);
    u.gearPct = (g.includes('bandanna') && zone ? 3 : 0) + (g.includes('pin') && para ? 4 : 0);
    u.gearSyncPct = (g.includes('bracelet') && zone ? 3 : 0) + (g.includes('bandanna') && u.sync.cat === 'spec' ? 2 : 0) + (g.includes('pin') && u.sync.type === 'electric' ? 2 : 0);
  };
  // [位置, 招式 id 或 'sync', 影片的 { 目標: [傷害, 亂數, 沒擊中要害?] }, 這一下之後的拍組倒數]
  const steps = [
    [1, 19000, null, 1], [0, 19000, null, 0],
    [0, 'sync', { center: [0] }, 9],
    [2, 6179, { left: [0], center: [0], right: [0] }, 5],
    [1, 6184, { center: [22045, 0.96] }, 1],
    [0, 317, null, 0],
    [1, 'sync', { left: [146127, 0.97], center: [135593, 0.91, true], right: [140101, 0.93] }, 6],
    [2, 13650, null, 5], [0, 13043, null, 3],
    [1, 6184, { left: [77734, 0.96], center: [116601, 0.90], right: [80163, 0.99] }, 2],
    [1, 12874, null, 1], [0, 6193, null, 0],
    [2, 'sync', { left: [179187, 0.93], center: [186894, 0.97], right: [184967, 0.96] }, 6],
    [0, pairs[ids[0]].teraMove.id, { center: [224439, 0.96] }, 5],
    [1, pairs[ids[1]].teraMove.id, { left: [1745758, 0.90], center: [2533774, 0.95], right: [1900937, 0.98] }, 1],
    [0, 6193, null, 0],
    [1, 'sync', { left: [2047681, 0.94], center: [2995278, 1.00], right: [2134816, 0.98] }, 9],
    [2, 6180, { left: [2901531, 0.97], center: [2692141, 0.90], right: [2841705, 0.95] }, 8],
    [1, 906, { center: [2088127, 0.90] }, 7],
  ];
  steps.forEach(([slot, mv, video, cd], i) => {
    setGear(slot);
    const r = E.act(st, mv === 'sync' ? { slot, kind: 'sync', target: 'center' } : { slot, kind: 'move', moveId: mv, target: 'center' });
    assert.strictEqual(st.syncCd, cd, `第 ${i + 1} 個行動後的拍組倒數`);
    if (!video) return;
    assert.strictEqual(r.hits.length, Object.keys(video).length, `第 ${i + 1} 個行動的目標數`);
    for (const h of r.hits) {
      const [dmg, roll, noCrit] = video[h.pos];
      if (!dmg) { assert(h.d.zero, `第 ${i + 1} 個行動應該是 0（規則：未陷入異常／妨害）`); continue; }
      const max = noCrit ? h.d.noCrit.max : h.d.crit.max;
      assert(Math.abs(max * roll - dmg) <= 2, `第 ${i + 1} 個行動 ${h.pos}：影片 ${dmg}，引擎 ${max} × ${roll} ＝ ${Math.round(max * roll)}`);
    }
  });
});

// 第二支校正影片（傷害挑戰 vs 阿馴，對手弱草、防禦／特防 83、下降抗性 5，原速錄影）：
// 美極套裝阿球 Lv200 超覺醒 5、小優（2025）Lv180、小春（2026）Lv200，都是 6★EX＋EX 體系、招式等級 5（小優不影響傷害）。
// 影片的每個傷害數字＝引擎的最大值 × 亂數（0.90～1.00，每 0.01 一格），容許 ±2。分數＝傷害總和，三組的分數和結算畫面一致。
// 裝備三件都有「草」標籤（阿球、小春吃得到，小優吃不到）：HP 全滿時招式+5%×2、青草場地時招式+3%×2、岩石領域時招式+4%，百分比相加。
t('影片校正：傷害挑戰的 20 個行動，厄鬼椪和頑皮雷彈的每一下傷害都和遊戲畫面一致', () => {
  const ids = ['10282100000', '10243410000', '10286400000'];
  const pairs = Object.fromEntries(ids.map(id => [id, require(`../data/pairs/${id}.js`)]));
  const grid = (id, list) => pairs[id].grid.filter(c => list.includes(c.cell % 1000)).map(c => c.cell);
  const foe = { hp: 9e11, atk: 1, spa: 1, def: 83, spd: 83, spe: 1 }, npc = mon => ({ trainer: '阿馴', mon, moves: [] });
  const gym = {
    ...G,
    rounds: G.rounds.map((r, i) => (i === 4 ? { ...r, center: foe, side: foe } : r)),
    leaders: [{ key: 'dc', name: '傷害挑戰', weakKey: 'grass', typeKey: 'water', rules: [[], [], [], [], []], npcs: { left: npc('河馬獸'), center: npc('浮潛鼬'), right: npc('海兔獸') } }],
    tickets: G.tickets.map(k => ({ ...k, time: '3:00', buff: '0' })),
    mechanics: { dc: { defMit: 5, spdMit: 5 } }, enemyMoveFx: {},
  };
  const gearStats = { hp: 85, atk: 75, def: 25, spa: 80, spd: 20 };
  const st = E.createBattle({
    gym, leader: 'dc', round: 5, tickets: 2, pairs,
    config: { critAssume: 'hit', enemyMode: 'manual' },   // 對手的行動時機照影片，在下面手動放
    team: [
      { pairId: ids[0], level: 200, moveLevel: 5, sa: 5, ex6: true, exRole: true, lucky: 'superPowered3', extra: gearStats,
        grid: grid(ids[0], [0, 1, 2, 3, 4, 5, 15, 17, 19, 32, 34, 37, 40, 42, 45, 47, 50, 51]) },
      { pairId: ids[1], level: 180, moveLevel: 5, ex6: true, exRole: true, lucky: 'adrenaline1',
        grid: grid(ids[1], [0, 1, 2, 3, 4, 5, 6, 7, 8, 11, 12, 13, 14, 16, 33, 35, 37, 38, 48, 49]) },
      { pairId: ids[2], level: 200, moveLevel: 5, ex6: true, exRole: true, lucky: 'critStrike3', extra: gearStats,
        grid: grid(ids[2], [0, 1, 2, 3, 4, 5, 6, 7, 8, 22, 25, 28, 29, 33, 35, 38, 42, 44, 46]) },
    ],
  });
  assert.strictEqual(st.syncCd, 6, '開場的拍組倒數（伽勒爾的快攻 -2、超覺醒被動 -1）');
  const setGear = (slot, fullHp) => {
    const f = st.field;
    st.units[slot].gearPct = slot === 1 ? 0 : (fullHp ? 10 : 0) + (f.terrain && f.terrain.type === 'grass' ? 6 : 0) + (f.zone && f.zone.type === 'rock' ? 4 : 0);
  };
  const B = 0, GL = 1, F = 2, tera = pairs[ids[2]].teraMove.id;
  // [位置, 招式 id／'sync'／'max', 目標, 影片的 { 目標: [傷害, 亂數] }, 這一下之後的拍組倒數, { fullHp: 出手時 HP 全滿, foe: 這一下之前行動的對手, noCrit: 沒擊中要害 }]
  const steps = [
    [GL, 12436, null, null, 5],
    [F, 904, 'center', { center: [7139, 0.98] }, 4, { fullHp: true }],
    [F, 6183, 'center', { left: [9618, 1.00], center: [8752, 0.91], right: [9425, 0.98] }, 0, { foe: 'center' }],
    [B, 6168, 'center', { left: [25318, 0.97], center: [24013, 0.92], right: [24013, 0.92] }, 0],
    [F, 'sync', 'center', { left: [66049, 1.00], center: [63407, 0.96], right: [62086, 0.94] }, 6, { foe: 'right' }],
    [GL, 6144, 'right', null, 2],
    [B, 12821, 0, null, 0],
    [GL, 'sync', 'center', null, 2, { foe: 'center' }],
    [F, tera, 'center', { left: [1261038, 0.90], center: [1331095, 0.95], right: [1891557, 0.90] }, 1, { fullHp: true }],
    [GL, 12435, null, null, 0],
    [GL, 'sync', 'center', null, 9, { foe: 'left' }],
    [F, 12864, null, null, 8],
    [B, 'max', 'left', { left: [183245, 0.90] }, 5, { fullHp: true, noCrit: true }],
    [F, 6183, 'center', { left: [1916170, 0.94], center: [1916170, 0.94], right: [2038479, 1.00] }, 4, { fullHp: true, foe: 'center' }],
    [GL, 6144, 'left', null, 0],
    [GL, 'sync', 'center', null, 9, { foe: 'right' }],
    [F, 12864, null, null, 8],
    [B, 6168, 'center', { left: [2616214, 0.97], center: [1672219, 0.93], right: [2562271, 0.95] }, 7, { fullHp: true }],
    [GL, 12435, null, null, 6],
    [F, tera, 'center', { left: [3665781, 0.98], center: [3703187, 0.99], right: [3478752, 0.93] }, 5, { fullHp: true }],
  ];
  steps.forEach(([slot, mv, target, video, cd, o = {}], i) => {
    // 招式爆擊狀態維持到那個對手自己行動 2 次，和我方打了幾下無關（影片裡中間的對手連吃兩次物理招式都還在爆擊狀態）
    if (o.foe) for (const c of ['phys', 'spec']) if (st.enemies[o.foe].brk[c] > 0) st.enemies[o.foe].brk[c]--;
    setGear(slot, o.fullHp);
    const r = E.act(st, mv === 'sync' || mv === 'max' ? { slot, kind: mv, target } : { slot, kind: 'move', moveId: mv, target });
    assert.deepStrictEqual(r.warn.filter(w => !w.includes('要害機率')), [], `第 ${i + 1} 個行動不該有警告`);
    assert.strictEqual(st.syncCd, cd, `第 ${i + 1} 個行動後的拍組倒數`);
    if (!video) return;
    assert.strictEqual(r.hits.length, Object.keys(video).length, `第 ${i + 1} 個行動的目標數`);
    for (const h of r.hits) {
      const [dmg, roll] = video[h.pos], max = o.noCrit ? h.d.noCrit.max : h.d.crit.max;
      assert(Math.abs(max * roll - dmg) <= 2, `第 ${i + 1} 個行動 ${h.pos}：影片 ${dmg}，引擎 ${max} × ${roll} ＝ ${Math.round(max * roll)}`);
    }
  });
});

// 第三支校正影片（激鬥 惡×3 vs 青綠，對手弱惡、防禦／特防 83、下降抗性 5，規則「沒有效果絕佳時傷害 0」，所以小優的傷害都是 0）：
// 瑪俐（競技服）Lv200 超覺醒、小優（2025）Lv180、莎莉娜（2026）Lv200，都是 6★EX＋EX 體系、招式等級 5。
// 裝備（三件都有「惡」標籤）：手環 HP 全滿時技+5%；頭帶 HP 全滿時技+5%、+4%，物理B技+2%；胸針 要害時技+3%、物理技+3%、天氣／場地／領域變化時技+2%。
// 「技」只算寶可夢招式、「B技」只算拍組招式（和第一支影片一樣）：莎莉娜招式 14＋3＋3（＋2）、拍組招式 2；瑪俐吃手環和胸針，招式 5＋3＋3（＋2）、拍組招式 0。
// 這支影片確認了三件事：超級進化的 ×1.2 連裝備能力值一起乘；拍組招式超級進化後「上場時」的效果再發揮一次（檢查儀容！、
// 威風凜凜的忍者、上場時物理／特殊增強５ 都再跳出來，卡洛斯鬥陣重新出現）；瑪俐的極巨化招式打全體也不減傷。
t('影片校正：激鬥 惡×3 的 19 個行動，莎莉娜（2026）超級進化前後和瑪俐的每一下傷害都和遊戲畫面一致', () => {
  const ids = ['10245800000', '10243410000', '10130410000'];
  const pairs = Object.fromEntries(ids.map(id => [id, require(`../data/pairs/${id}.js`)]));
  const grid = (id, list) => pairs[id].grid.filter(c => list.includes(c.cell % 1000)).map(c => c.cell);
  const foe = { hp: 9e11, atk: 1, spa: 1, def: 83, spd: 83, spe: 1 }, npc = mon => ({ trainer: '青綠', mon, moves: [] });
  const gym = {
    ...G,
    rounds: G.rounds.map((r, i) => (i === 4 ? { ...r, center: foe, side: foe } : r)),
    leaders: [{ key: 'dc', name: '激鬥', weakKey: 'dark', typeKey: 'psychic', rules: [[], [], [], [], []], npcs: { left: npc('呆殼獸'), center: npc('胡地'), right: npc('耿鬼') } }],
    tickets: G.tickets.map(k => ({ ...k, time: '3:00', buff: '0' })),
    mechanics: { dc: { defMit: 5, spdMit: 5 } }, enemyMoveFx: {},
  };
  const st = E.createBattle({
    gym, leader: 'dc', round: 5, tickets: 2, pairs,
    config: { critAssume: 'hit', enemyMode: 'manual' },
    team: [
      { pairId: ids[0], level: 200, moveLevel: 5, sa: 5, ex6: true, exRole: true, lucky: 'adrenaline1', extra: { hp: 75, atk: 80, spa: 20 },
        grid: grid(ids[0], [0, 1, 2, 3, 4, 5, 7, 10, 14, 18, 20, 21, 23, 26, 44, 45, 48, 51]) },
      { pairId: ids[1], level: 180, moveLevel: 5, ex6: true, exRole: true, lucky: 'headStart1', extra: { hp: 20, spa: 65, spd: 25 },
        grid: grid(ids[1], [0, 1, 2, 3, 4, 5, 6, 7, 8, 11, 12, 13, 14, 16, 33, 35, 38, 48, 49]) },
      { pairId: ids[2], level: 200, moveLevel: 5, ex6: true, exRole: true, lucky: 'superPowered3', extra: { hp: 95, atk: 80, spa: 85, spd: 25 },
        grid: grid(ids[2], [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 17, 18, 21, 35, 37, 40, 43, 44, 46, 48, 49, 51, 52]) },
    ],
  });
  const setGear = slot => {
    const u = st.units[slot], zone = st.field.zone ? 2 : 0;
    u.gearPct = slot === 2 ? 14 + 3 + 3 + zone : slot === 0 ? 5 + 3 + 3 + zone : 0;
    u.gearSyncPct = slot === 2 ? 2 : 0;
  };
  const sleep = pos => { st.enemies[pos].status.sleep = { until: Infinity, acts: Infinity }; };
  const wake = pos => { delete st.enemies[pos].status.sleep; };
  const M = 0, GL = 1, S = 2;
  // [位置, 招式 id／'sync'／'max', 目標, 影片的 { 目標: [傷害, 亂數] }, 這一下之前的狀態（照影片）]
  const steps = [
    [GL, 12435, null, null],
    [S, 6225, 'center', { left: [37137, 0.98], center: [37895, 1.00], right: [36758, 0.97] }],
    [M, 12451, null, null],
    [M, 'sync', 'left', { left: [80858, 0.96] }],
    [S, 6226, 'left', null],
    [GL, 6144, 'left', null],
    [M, 44, 'right', { right: [51364, 0.96] }],
    [GL, 12435, null, null, () => sleep('right')],               // 咬住讓右邊睡著
    [GL, 'sync', 'right', null],
    [M, 44, 'left', { left: [126404, 0.90] }],
    [S, 6227, 'center', { left: [3618743, 0.94], center: [2264174, 0.91], right: [2338817, 0.94] }, () => { wake('right'); sleep('left'); }],
    [GL, 6144, 'right', null],
    // 第一次拍組招式：字幕還是「ゲッコウガの」，但傷害已經是超級進化的能力值（和第二次拍組招式的比值只有這樣才對得上）
    [S, 'sync', 'center', { left: [441066, 1.00], center: [432244, 0.98], right: [401370, 0.91] }],
    [M, 6181, 'center', { left: [462167, 0.90], center: [318382, 0.93], right: [462167, 0.90] }, () => wake('left')],
    [S, 6227, 'center', { left: [8645159, 1.00], center: [5648170, 0.98], right: [8472255, 0.98] }],
    [M, 'max', 'center', { left: [469421, 0.97], center: [454903, 0.94], right: [469421, 0.97] }],
    [S, 11305, null, null],
    [M, 6181, 'center', { left: [616494, 0.97], center: [402522, 0.95], right: [572005, 0.90] }],
    [S, 'sync', 'center', { left: [1830792, 0.99], center: [1812299, 0.98], right: [1849285, 1.00] }],
  ];
  steps.forEach(([slot, mv, target, video, before], i) => {
    if (before) before();
    setGear(slot);
    const a = mv === 'sync' || mv === 'max' ? { slot, kind: mv, target } : mv === 12451 ? { slot, kind: 'move', moveId: mv, allyTarget: S } : { slot, kind: 'move', moveId: mv, target };
    const r = E.act(st, a);
    assert.deepStrictEqual(r.warn.filter(w => !w.includes('要害機率')), [], `第 ${i + 1} 個行動不該有警告`);
    if (!video) return;
    assert.strictEqual(r.hits.length, Object.keys(video).length, `第 ${i + 1} 個行動的目標數`);
    for (const h of r.hits) {
      const [dmg, roll] = video[h.pos], max = h.d.crit.max;
      assert(Math.abs(max * roll - dmg) <= 2, `第 ${i + 1} 個行動 ${h.pos}：影片 ${dmg}，引擎 ${max} × ${roll} ＝ ${Math.round(max * roll)}`);
    }
  });
});

t('火夏只剩自己才強化：開場就只有一組也算，空位不算瀕死，退場不重複觸發', () => {
  const pair = require('../data/pairs/10312400000');
  const cell = pair.grid.find(g => g.name === '我方隊伍瀕死時拍組招式增強１０').cell;
  const slot = { pairId: pair.id, level: 140, moveLevel: 3, grid: [cell] };
  const ally = { pairId: 'ally' };
  const setup = team => E.createBattle({ gym: G, leader: 'brock', round: 7, tickets: 3, team,
    pairs: { [pair.id]: pair, ally: testPair(pair.moves[0]) } });
  const solo = setup([slot, null, null]);
  const damageLines = (st, move) => JSON.stringify(E.calcDamage(st, st.units[0], move, 'center').lines);
  const soloUnit = solo.units[0];
  assert.strictEqual(E.survivorStat(soloUnit, 'atk', 100), 150);
  assert.match(damageLines(solo, pair.sync), /靈魂纏繞其身的怒氣 \+90%/);
  assert.doesNotMatch(damageLines(solo, pair.moves[2]), /隻瀕死/);
  assert.deepStrictEqual(soloUnit.upNext, { phys: 0, spec: 0, sync: 0 });
  const st = setup([slot, ally, ally]);
  const u = st.units[0];
  const use = moveId => E.act(st, { slot: 0, kind: 'move', moveId, target: 'center' });
  const faint = slot => E.act(st, { slot, kind: 'faint' });
  use(13124);
  use(6210);
  assert.strictEqual(u.uses[6210], 0);
  faint(1);
  assert.strictEqual(st.syncCd, 0);
  assert.deepStrictEqual(u.upNext, { phys: 10, spec: 10, sync: 10 });
  assert.strictEqual(E.survivorStat(u, 'spe', 100), 100);
  assert.match(damageLines(st, pair.moves[2]), /我方1隻瀕死 ×1.5/);
  assert.doesNotMatch(damageLines(st, pair.sync), /靈魂纏繞其身的怒氣/);
  st.syncCd = 9;
  faint(1);
  assert.strictEqual(st.syncCd, 9);
  faint(2);
  assert.strictEqual(st.syncCd, 0);
  for (const stat of ['atk', 'def', 'spa', 'spd', 'spe']) assert.strictEqual(E.survivorStat(u, stat, 100), 150);
  assert.strictEqual(E.survivorStat(u, 'hp', 100), 100);
  assert.match(damageLines(st, pair.sync), /靈魂纏繞其身的怒氣 \+90%/);
  assert.match(damageLines(st, pair.moves[2]), /我方2隻瀕死 ×2/);
  use(6210);
  assert.strictEqual(u.uses[6210], 1);
  assert.deepStrictEqual(E.availableActions(st, 1), []);
  assert.strictEqual(E.teamSpeed(st).length, 1);
  const simultaneous = setup([slot, ally, ally]);
  E.faintAllies(simultaneous, [0, 1]);
  assert.strictEqual(simultaneous.units[0].upNext.phys, 0);
});

t('大吾（2021週年慶）：「天氣正常時」的石盤和幸運技能只在場上沒有天氣時加成', () => {
  const pair = require('../data/pairs/10090500000.js');
  const lucky = pair.luckyExclusive.find(l => l.id === 16013404);
  const st = battle(pair, {
    team: [{ pairId: pair.id, level: 150, moveLevel: 5, grid: [1009050026, 1009050031, 1009050045], lucky: lucky.key }, null, null],
    pairs: { [pair.id]: pair },
    config: { enemyMode: 'actions', enemyEvery: Infinity, foeActs: false, gaugeStart: 6 },
  });
  const lines = move => JSON.stringify(E.calcDamage(st, st.units[0], move, 'center', { forceCrit: false }).lines);
  const move = pair.moves.find(m => m.id === 619);
  assert.strictEqual(st.field.weather, null);
  assert.match(lines(move), /天氣正常時威力提升１ \+10%/);
  assert.doesNotMatch(lines(move), /拍組招式威力提升/);
  for (const text of ['天氣正常時拍組招式威力提升５ \\+50%', '天氣正常時拍組招式威力提升９ \\+90%', '天氣正常時拍組招式威力提升４ \\+40%']) assert.match(lines(pair.sync), new RegExp(text));
  assert.doesNotMatch(lines(pair.sync), /天氣正常時威力提升１/);
  st.field.weather = { key: 'rain', ex: false, until: Infinity };
  assert.doesNotMatch(lines(move), /天氣正常時/);
  assert.doesNotMatch(lines(pair.sync), /天氣正常時/);
});

t('小春 閃電猛衝／Ｖ・閃電猛衝、小青 全開猛撞／Ｓ・全開猛撞：效果絕佳時招式本身威力 ×1.3', () => {
  for (const [id, moveIds] of [['10286000000', [879, 6105]], ['10287000000', [878, 6104]]]) {
    const pair = require(`../data/pairs/${id}.js`);
    const st = rosterBattle(id);
    for (const moveId of moveIds) {
      const move = pair.moves.find(m => m.id === moveId);
      const calc = m => E.calcDamage(st, st.units[0], m, 'center', { forceCrit: false });
      const ratio = () => calc(move).avg / calc({ ...move, powerIf: [] }).avg;
      st.enemies.center.weak = move.type === 'fire' ? 'water' : 'fire';
      assert(!JSON.stringify(calc(move).lines).includes('效果絕佳 ×1.3'), `${id} ${moveId}`);
      assert.strictEqual(ratio(), 1, `${id} ${moveId}`);
      st.enemies.center.weak = move.type;
      assert(JSON.stringify(calc(move).lines).includes('效果絕佳 ×1.3'), `${id} ${moveId}`);
      assert(Math.abs(ratio() - 1.3) < 0.01, `${id} ${moveId} ratio ${ratio()}`);
    }
  }
});

t('小智：石盤「打雷：危機時威力提升５」只在 HP 不超過最大值的三分之一時讓打雷 +50%', () => {
  const pair = require('../data/pairs/10264000000.js');
  const st = gridBattle('10264000000', [1026400044]);
  const u = st.units[0];
  const lines = m => JSON.stringify(E.calcDamage(st, u, m, 'center', { forceCrit: false }).lines);
  const thunder = pair.moves.find(m => m.id === 87), buddy = pair.moves.find(m => m.id === 6001);
  assert.doesNotMatch(lines(thunder), /危機時威力提升５/);
  u.hpPct = 33.34;
  assert.doesNotMatch(lines(thunder), /危機時威力提升５/);
  u.hpPct = 25;
  assert.match(lines(thunder), /打雷：危機時威力提升５ \+50%/);
  assert.doesNotMatch(lines(buddy), /危機時威力提升５/);
  assert.doesNotMatch(lines(pair.sync), /危機時威力提升５/);
});

t('小春「貪吃鬼引擎」電氣場地時特攻 ×1.3、小青「肚子咕嚕叫的脈動」晴天時攻擊 ×1.3，另一種攻擊不變', () => {
  for (const [id, moveId, other, label, clear] of [
    ['10286000000', 879, 'phys', '電氣場地時特攻 ×1.3', st => { st.field.terrain = null; }],
    ['10287000000', 878, 'spec', '日照強烈時攻擊 ×1.3', st => { st.field.weather = null; }],
  ]) {
    const pair = require(`../data/pairs/${id}.js`);
    const st = rosterBattle(id), u = st.units[0];
    const move = pair.moves.find(m => m.id === moveId), otherMove = { ...move, cat: other };
    const lines = m => E.calcDamage(st, u, m, 'center', { forceCrit: false }).lines;
    const rawA = m => Number(lines(m).find(l => l[0] === '攻擊方')[1].match(/[\d.]+/)[0]);
    const on = rawA(move), otherOn = rawA(otherMove);
    assert(lines(move).some(([, v]) => v === label), `${id} ${JSON.stringify(lines(move))}`);
    assert(!lines(otherMove).some(([, v]) => v.includes('×1.3') && /特攻|攻擊/.test(v)), id);
    clear(st);
    assert(!lines(move).some(([, v]) => v === label), id);
    assert(Math.abs(on / rawA(move) - 1.3) < 0.01, `${id} ${on} / ${rawA(move)}`);
    assert.strictEqual(rawA(otherMove), otherOn, id);
  }
});

t('小智：「首次危機時」的被動和石盤在 HP 第一次降到最大值的三分之一以下時各發動一次', () => {
  const st = gridBattle('10264000000', [1026400041, 1026400045]);
  const u = st.units[0];
  const now = () => [u.upNext.spec, u.stages.eva, st.syncCd];
  st.syncCd = 9;
  E.setAllyHp(st, u, 50);
  assert.deepStrictEqual(now(), [0, 0, 9]);
  E.setAllyHp(st, u, 33.34);
  assert.deepStrictEqual(now(), [0, 0, 9]);
  E.setAllyHp(st, u, 100 / 3);
  assert.deepStrictEqual(now(), [2, 3, 6]);
  E.setAllyHp(st, u, 100);
  E.setAllyHp(st, u, 10);
  assert.deepStrictEqual(now(), [2, 3, 6]);
  const plain = gridBattle('10264000000', []);
  plain.syncCd = 9;
  E.setAllyHp(plain, plain.units[0], 20);
  assert.deepStrictEqual([plain.units[0].upNext.spec, plain.units[0].stages.eva, plain.syncCd], [2, 0, 9]);
});

t('赤紅（妙蛙花）、明耀、生彩：「首次危機時」的效果在 HP 第一次降到最大值的三分之一以下時發動', () => {
  const setup = (id, slot) => {
    const pair = require(`../data/pairs/${id}.js`);
    const st = battle(pair, { team: [{ pairId: pair.id, level: 150, moveLevel: 5, ...slot }, null, null], pairs: { [pair.id]: pair } });
    return [st, st.units[0]];
  };
  const [red, r] = setup('10000800001', { grid: [1000080123] });
  E.setAllyHp(red, r, 34);
  assert.strictEqual(r.upNext.spec, 0);
  E.setAllyHp(red, r, 20);
  assert.strictEqual(r.upNext.spec, 2);
  const [rei, u] = setup('10290000000', { sa: 5, grid: [1029000037] });
  E.setAllyHp(rei, u, 20);
  assert.deepStrictEqual([u.seNext, u.hpPct], [true, 60]);
  E.setAllyHp(rei, u, 10);
  assert.strictEqual(u.hpPct, 10);
  const [noSa, n] = setup('10290000000', { grid: [1029000037] });
  E.setAllyHp(noSa, n, 20);
  assert.deepStrictEqual([n.seNext, n.hpPct], [true, 20]);
  const [harmony, h] = setup('10366000000', { sa: 5 });
  E.setAllyHp(harmony, h, 10);
  assert.strictEqual(h.hpPct, 50);
});

t('自己 HP 50% 以上：小智「使出全力上吧！」的追加特攻和速度、烏栗「果實熟紅的大晴天」的開放條件', () => {
  const gain = hp => {
    const st = rosterBattle('10264000000'), u = st.units[0];
    E.setAllyHp(st, u, hp);
    const before = [u.stages.spa, u.stages.spe, u.stages.crit];
    E.act(st, { slot: 0, kind: 'move', moveId: 12649 });
    return [u.stages.spa, u.stages.spe, u.stages.crit].map((v, i) => v - before[i]);
  };
  assert.deepStrictEqual(gain(100), [6, 2, 3]);
  assert.deepStrictEqual(gain(50), [6, 2, 3]);
  assert.deepStrictEqual(gain(49.9), [4, 0, 3]);
  const st = rosterBattle('10357000000'), u = st.units[0];
  const sun = () => E.availableActions(st, 0).find(a => a.move.id === 6139);
  assert(sun().ok);
  E.setAllyHp(st, u, 49.9);
  assert(!sun().ok);
  E.setAllyHp(st, u, 50);
  assert(sun().ok);
});

t('對手 HP 一半以下：美極套裝克麗絲「鹽水」威力 ×2', () => {
  const pair = require('../data/pairs/10018100000.js');
  const st = rosterBattle('10018100000'), e = st.enemies.center;
  const move = pair.moves.find(m => m.id === 362);
  const calc = m => E.calcDamage(st, st.units[0], m, 'center', { forceCrit: false });
  const ratio = () => calc(move).avg / calc({ ...move, powerIf: [] }).avg;
  e.hp = Math.floor(e.maxHp / 2) + 1;
  assert.strictEqual(ratio(), 1);
  e.hp = Math.floor(e.maxHp / 2);
  assert(JSON.stringify(calc(move).lines).includes('對手 HP 一半以下 ×2'));
  assert(Math.abs(ratio() - 2) < 0.02, `ratio ${ratio()}`);
});

// 只有寶三點中毒石盤 +50%，各等級都有帕底亞的先驅 +10%。岩崩不受加倍影響。
// 百花怒放晶光轉轉依 PoMaTools 先升級取整再加倍（寶二 230、寶四 252）。
// PasioNavi 以 220 升級會得到 231、253，尚無實機數據確認。
for (const [moveLevel, expected] of [
  [1, [132, 242, 115]],
  [2, [138, 253, 121]],
  [3, [211, 387, 184]],
  [4, [151, 277, 132]],
]) {
  t(`也慈「首席冠軍的才華」寶${moveLevel}：指定招式加倍、計量槽消耗與必定要害`, () => {
    const pair = require('../data/pairs/10295000000.js');
    const cell = pair.grid.find(c => c.name === '對手中毒時威力↑５');
    const grid = moveLevel === 3 ? [cell.cell] : [];
    const st = battle(pair, { team: [{ pairId: pair.id, level: 150, moveLevel, grid }, null, null], pairs: { [pair.id]: pair } });
    st.enemies.center.status.poison = { until: Infinity, acts: 99 };
    for (const [id, cost, power] of [[866, 4, expected[0]], [6049, 2, expected[1]], [157, 3, expected[2]]]) {
      const action = E.availableActions(st, 0).find(a => a.move.id === id);
      assert.strictEqual(action.cost, cost);
      const dmg = E.calcDamage(st, st.units[0], action.move, 'center');
      assert.strictEqual(dmg.pCrit, 1);
      assert.strictEqual(dmg.lines.find(([k]) => k === '最終威力')[1], String(power), action.move.name);
    }
  });
}

t('也慈「百花怒放晶光轉轉」：對手陷入中毒或劇毒都會開放', () => {
  for (const kind of ['poison', 'toxic']) {
    const st = rosterBattle('10295000000');
    const buddy = () => E.availableActions(st, 0).find(a => a.move.id === 6049);
    assert(!buddy().ok, kind);
    st.enemies.center.status[kind] = { until: Infinity, acts: 99 };
    assert(buddy().ok, kind);
  }
});

t('「天氣場地領域變化時」的兩個幸運技能：每組拍組都以場上有天氣／場地／領域（anyField）編碼', () => {
  const fs = require('fs');
  const dir = path.join(__dirname, '..', 'data', 'pairs');
  const want = {
    '天氣場地領域變化時計量槽加速２': l => assert.deepStrictEqual(l.gaugeAccel, [{ n: 2, cond: { k: 'anyField' } }]),
    '天氣場地領域變化時拍組招式↑Ｇ２': l => assert.deepStrictEqual(l.power, [{ scope: 'sync', value: 0.2, cond: { k: 'anyField' }, who: 'allies' }]),
  };
  const bad = [];
  let seen = 0;
  for (const f of fs.readdirSync(dir).filter(f => /^\d+\.js$/.test(f))) {
    const pair = require(path.join(dir, f));
    for (const l of pair.luckyExclusive || []) {
      if (!want[l.name]) continue;
      seen++;
      try { want[l.name](l); } catch { bad.push(`${pair.short} ${l.name}`); }
    }
  }
  assert.strictEqual(seen, 92); // 46 組拍組各帶這兩個
  assert.deepStrictEqual(bad, []);
});

t('烏栗 太晶爆發・黃玉：首次和追加抽選各包含七種能力且不重複列入', () => {
  const move = require('../data/pairs/10357000000.js').teraMove;
  const expected = ['atk', 'def', 'spa', 'spd', 'spe', 'acc', 'eva'].sort();
  for (const [label, effects] of [['首次', move.onHit], ['追加', move.chanceBonus.onHit]]) {
    const drop = effects.find(e => e.op === 'stat' && e.who === 'hitTargets');
    assert.deepStrictEqual([...drop.randomStat].sort(), expected, label);
  }
});

t('烏栗 太晶爆發・黃玉：50% 機率威力２倍和再降一種能力是同一次判定', () => {
  const use = (chanceAssume, randomAssume, randomSeed, miss) => {
    const st = fxBattle('10357000000', { config: { chanceAssume, randomAssume, randomSeed } });
    for (const e of Object.values(st.enemies)) Object.assign(e, { hp: 1e9, maxHp: 1e9 });
    const stats = ['atk', 'def', 'spa', 'spd', 'spe', 'acc', 'eva'];
    const stages = () => Object.values(st.enemies).map(e => stats.map(k => e.stages[k] ?? 0));
    const initial = stages();
    const before = st.rolls;
    const r = E.act(st, { slot: 0, kind: 'move', moveId: 4041, target: 'center', miss });
    return {
      changes: stages().map((row, i) => row.map((n, j) => n - initial[i][j])),
      avg: r.hits.map(h => h.d.avg),
      doubled: r.hits.map(h => (h.d.lines || []).some(([, v]) => v === '50% 機率的追加效果 ×2')),
      drops: r.events.filter(x => /隨機抽選，/.test(x)).length,
      rolls: st.rolls - before,
    };
  };
  const skip = use('skip', 'best'), apply = use('apply', 'best');
  assert.deepStrictEqual([skip.drops, skip.doubled], [1, [false, false, false]]);
  assert.deepStrictEqual([apply.drops, apply.doubled], [2, [true, true, true]]);
  apply.avg.forEach((x, i) => assert(Math.abs(x / skip.avg[i] - 2) < 0.01, `${x} vs ${skip.avg[i]}`));
  // 擲骰：三個對象共用一次判定，威力２倍和第二次降能力一起發生或一起不發生，兩種結果都擲得到
  const seen = new Set();
  for (let seed = 1; seed <= 12; seed++) {
    const r = use('roll', 'roll', seed), [first] = r.doubled;
    assert(r.doubled.every(x => x === first), `seed ${seed}`);
    assert.strictEqual(r.drops, first ? 2 : 1, `seed ${seed}`);
    // 每次抽選全體降低同一種能力２階段，兩次可以抽到同一種能力。
    assert.strictEqual(r.changes.length, 3);
    for (const row of r.changes) {
      assert.deepStrictEqual(row, r.changes[0], `seed ${seed}`);
      // 「甘露之蜜汁蘋果」另降閃避率１階段。
      const randomDrops = row.map((n, i) => i === 6 ? n + 1 : n);
      assert(randomDrops.every(n => [0, -2, -4].includes(n)), String(row));
      assert.strictEqual(randomDrops.reduce((a, b) => a + b, 0), first ? -4 : -2);
    }
    seen.add(first);
  }
  assert.strictEqual(seen.size, 2);
  // 指定沒命中：不擲骰
  assert.strictEqual(use('roll', 'roll', 1, true).rolls, 0);
});

t('烏栗：幸運技能「天氣場地領域變化時拍組招式↑Ｇ２」場上有天氣時我方拍組招式 +20%，沒有天氣／場地／領域時不加', () => {
  const pair = require('../data/pairs/10357000000.js');
  const st = battle(pair, { team: [{ pairId: pair.id, level: 150, moveLevel: 5, lucky: 'ex16030702' }, null, null], pairs: { [pair.id]: pair } });
  const lines = () => JSON.stringify(E.calcDamage(st, st.units[0], pair.sync, 'center', { forceCrit: false }).lines);
  st.field.weather = null; st.field.terrain = null; st.field.zone = null;
  assert.doesNotMatch(lines(), /天氣場地領域變化時拍組招式↑Ｇ２/);
  st.field.weather = { key: 'sunny', ex: false, until: Infinity };
  assert.match(lines(), /天氣場地領域變化時拍組招式↑Ｇ２ \+20%/);
});

t('紫竽的計量槽加速石盤只在加速期間提升隊友拍組招式威力', () => {
  const pair = require('../data/pairs/10352000000.js');
  const ally = require('../data/pairs/10250800000.js');
  const st = battle(pair, {
    team: [{ pairId: pair.id, level: 150, moveLevel: 5, grid: [1800100774] },
      { pairId: ally.id, level: 150, moveLevel: 5 }, null],
    pairs: { [pair.id]: pair, [ally.id]: ally },
  });
  const boosted = mv => JSON.stringify(E.calcDamage(st, st.units[1], mv, 'center', {}).lines)
    .includes('場地招式計量槽加速時拍組招式↑Ｇ３ +30%');
  st.field.gaugeAccel = null;
  const rate = E.gaugeRate(st);
  assert(!boosted(ally.sync));
  st.field.gaugeAccel = { until: st.t + 1 };
  assert(boosted(ally.sync));
  assert(!boosted(ally.moves.find(m => m.id === 223)));
  assert.strictEqual(E.gaugeRate(st), rate * 1.5);
  st.t += 1;
  assert(!boosted(ally.sync));
  assert.strictEqual(E.gaugeRate(st), rate);
});

t('石盤的條件威力加成（29 格）：條件成立時加上石盤等級 × 10%，不成立時不加', () => {
  const se = (st, mv) => { st.enemies.center.weak = mv.type; };
  const pinch = st => { st.units[0].hpPct = 20; };
  const status = kind => st => { st.enemies.center.status[kind] = { until: Infinity, acts: Infinity }; };
  const field = (k, type) => st => { st.field[k] = { type, until: Infinity }; };
  const up = stat => st => { st.units[0].stages[stat] = 1; };
  const crit = 'crit';
  // [拍組, 格子, 招式（move＝第一個有威力的寶可夢招式、sync、max，或招式編號）, %, 讓條件成立]
  const cases = [
    ['10000000000', 1000000033, 'move', 20, pinch],
    ['10000800001', 1000080112, 75, 90, se],
    ['10000800001', 1000080136, 'sync', 50, field('terrain', 'grass')],
    ['10000800001', 1000080145, 'max', 30, se],
    ['10017000002', 1001700214, 'max', 30, se],
    ['10021800001', 1002180114, 'max', 30, se],
    ['10066010000', 1006601032, 593, 10, se],
    ['10089100000', 1008910022, 'sync', 60, st => { st.enemies.center.stages.spa = -1; }],
    ['10089100000', 1008910049, 58, 90, se],
    ['10089100000', 1008910051, 'sync', 60, status('paralysis')],
    ['10108100000', 1010810010, 'move', 20, status('paralysis')],
    ['10108100000', 1010810019, 'move', 50, status('confusion')],
    ['10116000002', 1800101615, 'sync', 90, field('zone', 'steel')],
    ['10116000002', 1800101626, 430, 90, field('zone', 'steel')],
    ['10128100000', 1012810006, 574, 50, se],
    ['10128100000', 1012810021, 574, 50, status('confusion')],
    ['10128100000', 1012810050, 'sync', 50, status('confusion')],
    ['10142000000', 1014200014, 'sync', 50, status('confusion')],
    ['10162000002', 1016200214, 89, 50, up('atk')],
    ['10194000001', 1019400124, 'move', 30, field('zone', 'ice')],
    ['10194000001', 1019400145, 'sync', 90, field('zone', 'ice')],
    ['10212000000', 1800101405, 522, 90, se],
    ['10243000000', 1024300034, 583, 10, se],
    ['10243000000', 1024300048, 'move', 20, crit],
    ['10243810000', 1024381039, 'move', 30, pinch],
    ['10243810000', 1024381053, 'max', 50, se],
    ['10246100000', 1800101576, 'move', 50, up('spa')],
    ['10352000000', 1800100817, 'move', 50, up('spa')],
    ['10356000000', 1035600031, 'move', 20, status('burn')],
  ];
  const bad = [];
  for (const [id, cell, which, pct, on] of cases) {
    const pair = require(`../data/pairs/${id}.js`);
    const name = pair.grid.find(c => c.cell === cell).name;
    const mv = which === 'sync' ? pair.sync : which === 'max' ? pair.max
      : pair.moves.find(m => which === 'move' ? ['move', 'buddy'].includes(m.group) && m.power > 0 : m.id === which);
    const st = gridBattle(id, [cell]);
    const u = st.units[0], e = st.enemies.center;
    st.field.weather = null; st.field.terrain = null; st.field.zone = null;
    e.status = {}; e.stages.spa = 0; e.weak = null; u.hpPct = 100; u.stages.atk = 0; u.stages.spa = 0;
    const lines = forceCrit => JSON.stringify(E.calcDamage(st, u, mv, 'center', { forceCrit }).lines);
    const label = `${name} +${pct}%`;
    if (lines(false).includes(label)) bad.push(`${pair.short} ${name}：條件不成立也加了`);
    if (on !== crit) on(st, mv);
    if (!lines(on === crit).includes(label)) bad.push(`${pair.short} ${name}：條件成立沒有加`);
  }
  assert.deepStrictEqual(bad, []);
});

t('石盤「寶可夢出招後要害率↑Ｇ９」：寶可夢招式後我方全體要害等級 +1', () => {
  for (const id of ['10091400000', '10328000000', '10356000000']) {
    const pair = require(`../data/pairs/${id}.js`);
    const cell = pair.grid.find(c => c.name === '寶可夢出招後要害率↑Ｇ９').cell;
    const mv = pair.moves.find(m => m.group === 'move');
    const crits = cells => { const st = gridBattle(id, cells); st.gauge = 6; E.act(st, { slot: 0, kind: 'move', moveId: mv.id, target: 'center' }); return st.units[0].stages.crit; };
    assert.strictEqual(crits([cell]) - crits([]), 1, id);
  }
});

t('石盤「我方引發天氣／場地／領域時賦予物理增強(１)９」：哈烏、小陽、美月', () => {
  for (const id of ['10098000002', '10122000002', '10123000002']) {
    const pair = require(`../data/pairs/${id}.js`);
    const cell = pair.grid.find(c => c.name === '我方引發天氣／場地／領域時賦予物理增強(１)９').cell;
    const setter = pair.moves.find(m => m.group !== 'buddy' && (m.onUse || []).some(o => ['weather', 'terrain', 'zone'].includes(o.op)));
    const phys = cells => { const st = gridBattle(id, cells); st.gauge = 6; E.act(st, { slot: 0, kind: 'move', moveId: setter.id, target: 'center' }); return st.units[0].upNext.phys || 0; };
    assert.strictEqual(phys([cell]) - phys([]), 1, id);
  }
});

t('小優：石盤「上場時下次必中要害」開場就是下次必中要害', () => {
  assert(!gridBattle('10243000000', []).units[0].critNext);
  assert(gridBattle('10243000000', [1024300036]).units[0].critNext);
});

t('石盤的觸發效果（20 格）：做出觸發的行動後，比沒點這格的拍組多出對應的效果', () => {
  const u0 = st => st.units[0];
  const spec = st => u0(st).upNext.spec || 0, phys = st => u0(st).upNext.phys || 0;
  const spa = st => u0(st).stages.spa, se = st => (u0(st).seNext ? 1 : 0), gauge = st => st.gauge;
  const seven = st => ['atk', 'def', 'spa', 'spd', 'spe', 'acc', 'eva'].reduce((s, k) => s + u0(st).stages[k], 0);
  const physSpec = st => phys(st) + spec(st), hazard = st => (st.field.hazard === 'poison' ? 1 : 0);
  const tr = moveId => [{ kind: 'trainer', moveId }], mv = (moveId, n = 1) => Array(n).fill({ kind: 'move', moveId });
  const sync = [{ kind: 'sync' }], max = [{ kind: 'max' }];
  // [拍組, 格子, 行動, 量什麼, 差多少]
  const cases = [
    ['10000800001', 1000080135, tr(10007), spec, 1],
    ['10017000002', 1001700244, sync, spec, 2],
    ['10017000002', 1001700244, max, spec, 2],
    ['10020100000', 1002010030, mv(319), gauge, 2],
    ['10066010000', 1006601053, sync, seven, 7],
    ['10098000002', 1009800213, mv(19660, 2), phys, 3],
    ['10098000002', 1009800223, tr(10988), phys, 2],
    ['10106110000', 1800101532, tr(11062), spa, 2],
    ['10108100000', 1010810011, sync, spec, 2],
    ['10108100000', 1010810011, max, spec, 2],
    ['10118420000', 1011842034, mv(47), spec, 1],
    ['10122000002', 1012200223, tr(11226), phys, 1],
    ['10123000002', 1012300241, tr(11231), phys, 1],
    ['10160400000', 1016040045, [], seven, 7],
    ['10194000001', 1019400125, tr(11949), phys, 2],
    ['10212000000', 1800101384, mv(19160), spec, 1],
    ['10212000000', 1800101403, tr(12120), se, 1],
    ['10212000000', 1800101404, tr(12120), spa, 2],
    ['10282100000', 1028210041, tr(12821), spa, 2],
    ['10302400000', 1030240044, mv(182), spec, 2],
    ['10328000000', 1032800030, sync, hazard, 1],
    ['10356000000', 1035600008, mv(580), physSpec, 2],
  ];
  const bad = [];
  for (const [id, cell, actions, measure, delta] of cases) {
    const run = cells => {
      const st = gridBattle(id, cells);
      st.field.hazard = null;
      for (const a of actions) { st.gauge = a.moveId === 319 ? 2 : 6; st.syncCd = 0; E.act(st, { slot: 0, target: 'center', ...a }); }
      return measure(st);
    };
    const got = run([cell]) - run([]);
    // 石盤發動會多一段演出時間，這段時間計量槽也在回，所以計量槽只要求「至少多 delta、多不到半條」
    const ok = measure === gauge ? got >= delta && got < delta + 0.5 : got === delta;
    if (!ok) bad.push(`${id} ${cell} ${actions.map(a => a.moveId || a.kind).join('/') || '開場'}：差 ${got}，應為 ${delta}`);
  }
  assert.deepStrictEqual(bad, []);
});

t('「我方中招後」只給被訓練家招式選中的隊友：赤紅的邁向勝利的韌性選隊友時，增強給隊友不給自己', () => {
  const red = require('../data/pairs/10000800001.js'), mate = require('../data/pairs/10000000000.js');
  const run = cells => {
    const st = battle(red, {
      team: [{ pairId: red.id, level: 150, moveLevel: 5, grid: cells }, { pairId: mate.id, level: 150, moveLevel: 5 }, null],
      pairs: { [red.id]: red, [mate.id]: mate },
      config: { enemyMode: 'actions', enemyEvery: Infinity, foeActs: false, gaugeStart: 6 },
    });
    E.act(st, { slot: 0, kind: 'trainer', moveId: 10007, allyTarget: 1 });
    return st.units.slice(0, 2).map(u => u.upNext.spec || 0);
  };
  const [plain, withCell] = [run([]), run([1000080135])];
  assert.deepStrictEqual([withCell[0] - plain[0], withCell[1] - plain[1]], [0, 1]);
});

t('石盤：阿球「能量球：ＨＰ減少時威力提升９」、秋明「對手毒傷害場地時拍組招式↑Ｇ２」', () => {
  const lines = (st, mv) => JSON.stringify(E.calcDamage(st, st.units[0], mv, 'center', { forceCrit: false }).lines);
  const ball = require('../data/pairs/10282100000.js'), energy = ball.moves.find(m => m.id === 412);
  const a = gridBattle('10282100000', [1028210049]);
  a.units[0].hpPct = 100;
  assert.doesNotMatch(lines(a, energy), /能量球：ＨＰ減少時威力提升９/);
  a.units[0].hpPct = 99;
  assert.match(lines(a, energy), /能量球：ＨＰ減少時威力提升９ \+90%/);
  const atticus = require('../data/pairs/10328000000.js');
  const b = gridBattle('10328000000', [1032800011]);
  b.field.hazard = null;
  assert.doesNotMatch(lines(b, atticus.sync), /對手毒傷害場地時拍組招式↑Ｇ２/);
  b.field.hazard = 'poison';
  assert.match(lines(b, atticus.sync), /對手毒傷害場地時拍組招式↑Ｇ２ \+20%/);
});

t('突圍花朵加農炮依選定目標特攻降幅給自己一次下次特殊增強，打每一隻的威力也照選定目標算', () => {
  for (const [stage, expected] of [[2,1], [0,1], [-1,1], [-2,1], [-3,2], [-4,2], [-5,3], [-6,3]]) {
    const st = gridBattle('10119100000', []);
    st.enemies.right.stages.spa = stage;
    st.enemies.left.stages.spa = -6;
    st.units[0].upNext.spec = 4;
    st.gauge = 6;
    const { hits } = E.act(st, { slot: 0, kind: 'move', moveId: 6045, target: 'right' });
    assert.strictEqual(st.units[0].upNext.spec, expected, '特攻 ' + stage);
    const drops = Math.max(0, -stage), text = `目標對手能力降低 ${drops} 階 ×${(1 + drops / 4).toFixed(3)}`;
    assert.deepStrictEqual(hits.map(h => h.d.lines.some(([, v]) => v.includes(text))), [true, true, true], text);
    st.gauge = 6;
    E.act(st, { slot: 0, kind: 'move', moveId: 658, target: 'center' });
    assert.strictEqual(st.units[0].upNext.spec, 0);
  }
});

t('美極套裝格拉吉歐：石盤「打倒對手時賦予特殊增強(２)９」寶可夢招式打倒對手才發動，範圍招式打倒兩隻也只發動一次，拍組招式打倒不算', () => {
  const spec = (cells, moveId, hp) => {
    const st = gridBattle('10119100000', cells);
    for (const e of Object.values(st.enemies)) { e.maxHp = Math.max(e.maxHp, hp); e.hp = hp; }
    st.gauge = 6; st.syncCd = 0;
    E.act(st, moveId === 'sync' ? { slot: 0, kind: 'sync', target: 'center' } : { slot: 0, kind: 'move', moveId, target: 'center' });
    return { spec: st.units[0].upNext.spec || 0, ko: Object.values(st.enemies).filter(e => e.ko).length };
  };
  const cell = [1011910043];
  // 花朵加農炮（單體）打倒中央
  const plainKo = spec([], 658, 1), cellKo = spec(cell, 658, 1);
  assert.strictEqual(cellKo.ko, 1);
  assert.strictEqual(cellKo.spec - plainKo.spec, 2);
  // 沒打倒就不發動
  const plainHit = spec([], 658, 1e9), cellHit = spec(cell, 658, 1e9);
  assert.strictEqual(cellHit.ko, 0);
  assert.strictEqual(cellHit.spec - plainHit.spec, 0);
  // 突圍花朵加農炮（全體）一次打倒多隻：只 +2
  const plainAll = spec([], 6045, 1), cellAll = spec(cell, 6045, 1);
  assert(cellAll.ko >= 2);
  assert.strictEqual(cellAll.spec - plainAll.spec, 2);
  // 拍組招式打倒的不算（遊戲資料的條件是招式：PassiveSkillElement 67 的 param4 是 2，以拍組招式打倒是 3）
  const plainSync = spec([], 'sync', 1), cellSync = spec(cell, 'sync', 1);
  assert.strictEqual(cellSync.ko, 1);
  assert.strictEqual(cellSync.spec - plainSync.spec, 0);
});

t('米可利（2024新春）：被動「打倒對手時賦予特殊增強(２)９」寶可夢招式打倒才發動，拍組極巨化招式打倒不算', () => {
  const id = '10127400000';
  const spec = (action, hp) => {
    const st = battle(realPair(id), {
      team: [{ pairId: id, level: 150, moveLevel: 5 }, null, null],
      pairs: { [id]: realPair(id) },
      config: { enemyMode: 'actions', enemyEvery: Infinity, foeActs: false, gaugeStart: 6, randomAssume: 'skip' },
    });
    for (const e of Object.values(st.enemies)) { e.maxHp = Math.max(e.maxHp, hp); e.hp = hp; }
    E.act(st, { slot: 0, target: 'center', ...action });
    return { spec: st.units[0].upNext.spec || 0, ko: Object.values(st.enemies).filter(e => e.ko).length };
  };
  const move = { kind: 'move', moveId: realPair(id).moves.find(m => m.group === 'move' && m.cat === 'spec' && m.power).id };
  const koMove = spec(move, 1), hitMove = spec(move, 1e9);
  assert.ok(koMove.ko >= 1 && hitMove.ko === 0);
  assert.strictEqual(koMove.spec - hitMove.spec, 2);
  const koMax = spec({ kind: 'max' }, 1), hitMax = spec({ kind: 'max' }, 1e9);
  assert.ok(koMax.ko >= 1 && hitMax.ko === 0);
  assert.strictEqual(koMax.spec - hitMax.spec, 0);
});

t('彼特（冠軍）：石盤「招式後賦予物理／特殊增強(１)Ｇ９」寶可夢招式和訓練家招式成功後，我方全體各 +1', () => {
  const bede = require('../data/pairs/10246900000.js'), mate = require('../data/pairs/10000000000.js');
  const run = (cells, action) => {
    const st = battle(bede, {
      team: [{ pairId: bede.id, level: 150, moveLevel: 5, grid: cells }, { pairId: mate.id, level: 150, moveLevel: 5 }, null],
      pairs: { [bede.id]: bede, [mate.id]: mate },
      config: { enemyMode: 'actions', enemyEvery: Infinity, foeActs: false, gaugeStart: 6 },
    });
    E.act(st, { slot: 0, target: 'center', ...action });
    return st.units.slice(0, 2).flatMap(u => [u.upNext.phys || 0, u.upNext.spec || 0]);
  };
  const diff = action => { const a = run([1024690049], action), b = run([], action); return a.map((v, i) => v - b[i]); };
  assert.deepStrictEqual(diff({ kind: 'move', moveId: 93 }), [1, 1, 1, 1]);      // 念力
  assert.deepStrictEqual(diff({ kind: 'trainer', moveId: 12469 }), [1, 1, 1, 1]); // 追求榮耀的執著
});

t('石盤「依能力升降幅威力提升」：各能力階數加總，拍組招式每階 +6.7% 上限 +120%，水蓮每階 +1% 上限 +30%', () => {
  const STATS = ['atk', 'def', 'spa', 'spd', 'spe', 'acc', 'eva'];
  const foeCells = [
    ['10002100000', 1000210045], ['10017900000', 1001790044], ['10089900000', 1800100189], ['10114900000', 1011490049],
    ['10130900000', 1013090044], ['10335000000', 1033500031], ['10352000000', 1800100785],
  ];
  const bad = [];
  const pct = (id, cell, mv, set) => {
    const pair = require(`../data/pairs/${id}.js`);
    const st = gridBattle(id, [cell]);
    const u = st.units[0], e = st.enemies.center;
    for (const k of STATS) { u.stages[k] = 0; e.stages[k] = 0; }
    set(u, e);
    const name = pair.grid.find(c => c.cell === cell).name;
    const lines = JSON.stringify(E.calcDamage(st, u, mv(pair), 'center', { forceCrit: false }).lines);
    const m = lines.match(new RegExp(`${name} \\+(\\d+)%`));
    return m ? +m[1] : 0;
  };
  const check = (label, got, want) => { if (got !== want) bad.push(`${label}：${got}%，應為 ${want}%`); };
  // 對手能力降得越多：降 0 階沒有、3 階 20%、17 階 114%、18 階 120%、24 階仍是 120%（上限）
  for (const [id, cell] of foeCells) {
    const sync = p => p.sync;
    check(`${id} 降 0 階`, pct(id, cell, sync, () => {}), 0);
    check(`${id} 降 3 階`, pct(id, cell, sync, (u, e) => { e.stages.def = -2; e.stages.eva = -1; }), 20);
    check(`${id} 降 17 階`, pct(id, cell, sync, (u, e) => { e.stages.atk = e.stages.def = -6; e.stages.spd = -5; }), 114);
    check(`${id} 降 18 階`, pct(id, cell, sync, (u, e) => { e.stages.atk = e.stages.def = e.stages.spd = -6; }), 120);
    check(`${id} 降 24 階`, pct(id, cell, sync, (u, e) => { e.stages.atk = e.stages.def = e.stages.spd = e.stages.spe = -6; }), 120);
    check(`${id} 對手能力上升不算`, pct(id, cell, sync, (u, e) => { e.stages.def = 6; }), 0);
    check(`${id} 自己能力上升不算`, pct(id, cell, sync, (u) => { u.stages.atk = 6; }), 0);
  }
  // 鎯琊：自己能力升得越多
  const lear = p => p.sync;
  check('鎯琊 升 0 階', pct('10066010000', 1006601025, lear, () => {}), 0);
  check('鎯琊 升 6 階', pct('10066010000', 1006601025, lear, u => { u.stages.atk = 3; u.stages.spe = 3; }), 40);
  check('鎯琊 升 18 階', pct('10066010000', 1006601025, lear, u => { u.stages.atk = u.stages.spa = u.stages.spe = 6; }), 120);
  check('鎯琊 升 24 階', pct('10066010000', 1006601025, lear, u => { u.stages.atk = u.stages.spa = u.stages.spe = u.stages.def = 6; }), 120);
  check('鎯琊 降低的能力不算', pct('10066010000', 1006601025, lear, u => { u.stages.atk = -6; u.stages.spe = 2; }), 13);
  check('鎯琊 對手能力下降不算', pct('10066010000', 1006601025, lear, (u, e) => { e.stages.def = -6; }), 0);
  // 水蓮：我方全體的寶可夢招式，每階 +1%，上限 +30%
  const lana = p => p.moves.find(m => m.group === 'move' && m.power > 0);
  check('水蓮 升 0 階', pct('10160400000', 1016040034, lana, () => {}), 0);
  check('水蓮 升 5 階', pct('10160400000', 1016040034, lana, u => { u.stages.spa = 5; }), 5);
  check('水蓮 升 42 階', pct('10160400000', 1016040034, lana, u => { for (const k of STATS) u.stages[k] = 6; }), 30);
  check('水蓮 特攻升 5 階、擊中要害率升 3 階', pct('10160400000', 1016040034, lana, u => { u.stages.spa = 5; u.stages.crit = 3; }), 8);
  assert.deepStrictEqual(bad, []);
});

t('烏栗：被動「依對手能力降幅拍組招式威力提升」對手所有能力降低的階數加總，每階 +6.7%，最多 +120%', () => {
  const pair = require('../data/pairs/10357000000.js');
  const st = rosterBattle('10357000000');
  const e = st.enemies.center;
  const bonus = () => {
    const line = JSON.stringify(E.calcDamage(st, st.units[0], pair.sync, 'center', { forceCrit: false }).lines);
    const m = line.match(/依對手能力降幅拍組招式威力提升 \+(\d+)%/);
    return m ? +m[1] : 0;
  };
  for (const k of Object.keys(e.stages)) e.stages[k] = 0;
  assert.strictEqual(bonus(), 0);
  Object.assign(e.stages, { def: -2, spd: -1 });
  assert.strictEqual(bonus(), 20);
  Object.assign(e.stages, { atk: 2 });          // 對手上升的不算
  assert.strictEqual(bonus(), 20);
  Object.assign(e.stages, { def: -6, spd: -2 });
  assert.strictEqual(bonus(), 54);
  Object.assign(e.stages, { atk: -6, def: -6, spa: -6, spd: -6 });
  assert.strictEqual(bonus(), 120);
});

for (const id of ['10090500000', '10012100000']) t(`${realPair(id).short}：能力升幅合計每階 +2.6%、最多 +110%（含要害率），只增強寶可夢招式`, () => {
  const pair = realPair(id);
  const st = rosterBattle(id);
  const u = st.units[0];
  const bonus = move => {
    const { lines } = E.calcDamage(st, u, move, 'center', { forceCrit: false });
    return Number(JSON.stringify(lines).match(/依能力升幅威力提升 \+(\d+)%/)?.[1] || 0);
  };
  Object.assign(u.stages, { atk: 0, spa: 0, spd: 0, spe: 0, acc: 0, eva: 0, crit: 0, def: -6 });
  assert.strictEqual(bonus(pair.moves[0]), 0);
  u.stages.spe = 6;
  assert.strictEqual(bonus(pair.moves[0]), 16);
  assert.strictEqual(bonus(pair.moves[2]), 16);
  for (const k of ['atk', 'def', 'spa', 'spd', 'spe', 'acc', 'eva']) u.stages[k] = 6;
  assert.strictEqual(bonus(pair.moves[0]), 109);
  u.stages.crit = 3;
  assert.strictEqual(bonus(pair.moves[0]), 110);
  assert.strictEqual(bonus(pair.sync), 0);
});

for (const [id, cell] of [['10109400000'], ['10004100000', 1000410022], ['10012100000', 1001210044], ['10016400000', 1001640016],
  ['10031400000', 1003140024], ['10048800001', 1800101956], ['10066010000', 1006601025], ['10096100000', 1009610016],
  ['10129400000', 1012940034], ['10298000000', 1029800050]]) t(`${realPair(id).short}：依能力升幅拍組招式↑ 看七項能力和要害率的升幅合計，18 階達到 +120%`, () => {
  const pair = realPair(id), st = cell ? gridBattle(id, [cell]) : rosterBattle(id), u = st.units[0];
  const bonus = move => {
    const { lines } = E.calcDamage(st, u, move, 'center', { forceCrit: false });
    return Number(JSON.stringify(lines).match(/依能力升幅拍組招式↑ \+(\d+)%/)?.[1] || 0);
  };
  const raise = stages => Object.assign(u.stages, { atk: 0, def: 0, spa: 0, spd: 0, spe: 0, acc: 0, eva: 0, crit: 0 }, stages);
  for (const [stages, expected] of [[{}, 0], [{ spe: -6 }, 0], [{ atk: 6 }, 40], [{ def: 6 }, 40], [{ crit: 3 }, 20],
    [{ atk: 6, def: 6, crit: 3, spd: -6 }, 101], [{ atk: 6, def: 6, spe: 6 }, 120], [{ atk: 6, def: 6, spe: 6, crit: 3 }, 120]]) {
    raise(stages);
    assert.strictEqual(bonus(pair.sync), expected, JSON.stringify(stages));
    assert.strictEqual(bonus(pair.moves[0]), 0);
  }
});

t('對手的氣魄：對手使出拍組招式後 +1，不影響我方氣魄，一般招式不會提高', () => {
  const st = rosterBattle('10243000000');
  Object.assign(st.cfg, { foeActs: true, enemyEvery: 1, foeSyncCd: 1 });
  st.foeSyncCd = 2;
  const seen = [];
  for (let i = 0; i < 6; i++) {
    const mine = st.syncBuff;
    const res = E.act(st, { slot: 0, kind: 'move', moveId: 583, target: 'center' });
    seen.push(res.foeActs.some(a => a.sync));
    assert.strictEqual(st.foeSyncBuff, seen.filter(Boolean).length, `第 ${i + 1} 次行動`);
    assert.strictEqual(st.syncBuff, mine);
  }
  assert.ok(seen.includes(true) && seen.includes(false));
});

t('對手的氣魄提高時：巨獸斬、極巨炮 ×1.5，巨獸斬・蒼牙、小優的拍組招式 ×2，其他招式不變', () => {
  for (const [id, moveId, mult] of [['10243000000', 781, 1.5], ['10243000000', 583, 1], ['10243000000', 'sync', 2],
    ['10244000003', 781, 1.5], ['10244000003', 6113, 2], ['10244000003', 'sync', 1], ['10247100000', 744, 1.5], ['10247100000', 'sync', 1]]) {
    const pair = realPair(id), st = rosterBattle(id), move = moveId === 'sync' ? pair.sync : pair.moves.find(m => m.id === moveId);
    st.syncBuff = 3;   // 我方的氣魄不算
    const avg = () => E.calcDamage(st, st.units[0], move, 'center', { forceCrit: false }).avg;
    const base = avg();
    for (const n of [1, 4]) {
      st.foeSyncBuff = n;
      assert.ok(Math.abs(avg() / base - mult) < 0.01, `${id} ${move.name} 對手氣魄 ${n}：×${(avg() / base).toFixed(3)}`);
    }
  }
});

t('巨獸斬・蒼牙：對手的氣魄沒有提高時回復 1 次，提高時改成拍組倒數減少 2 次，沒命中時都不發生', () => {
  const use = (foeSyncBuff, miss) => {
    const st = rosterBattle('10244000003'), u = st.units[0];
    u.stages.atk = 1; st.foeSyncBuff = foeSyncBuff; st.syncCd = 9;
    E.act(st, { slot: 0, kind: 'move', moveId: 6113, target: 'center', miss });
    return [u.uses[6113] || 0, st.syncCd];
  };
  assert.deepStrictEqual(use(0), [0, 8]);
  assert.deepStrictEqual(use(1), [1, 6]);
  assert.deepStrictEqual(use(0, true), [1, 8]);
  assert.deepStrictEqual(use(1, true), [1, 8]);
});

t('依對手能力降幅威力↑：艾莉絲（冠軍）、小光（2021春季）、鳴依（觀光大使）都看七項能力的降幅合計，只增強寶可夢招式', () => {
  const STATS = ['atk', 'def', 'spa', 'spd', 'spe', 'acc', 'eva'];
  for (const id of ['10092800000', '10116400000', '10101410000']) {
    const pair = realPair(id);
    const st = rosterBattle(id);
    const u = st.units[0];
    const foe = st.enemies.center;
    const bonus = move => {
      const { lines } = E.calcDamage(st, u, move, 'center', { forceCrit: false });
      return Number(JSON.stringify(lines).match(/依對手能力降幅威力↑ \+(\d+)%/)?.[1] || 0);
    };
    const attacks = pair.moves.filter(m => m.power && m.cat !== 'status');
    const lower = stages => Object.assign(foe.stages, Object.fromEntries(STATS.map(k => [k, 0])), stages);
    assert.ok(attacks.length, id);
    for (const move of attacks) {
      const label = `${id} ${move.name}`;
      lower({});
      assert.strictEqual(bonus(move), 0, label);
      for (const k of STATS) {
        lower({ [k]: -6 });
        assert.strictEqual(bonus(move), 16, `${label} ${k}`);
      }
      lower({ atk: -6, spe: -6, eva: -6, def: 6 });
      assert.strictEqual(bonus(move), 47, label);
      lower(Object.fromEntries(STATS.map(k => [k, -6])));
      assert.strictEqual(bonus(move), 109, label);
    }
    assert.strictEqual(bonus(pair.sync), 0, id);
  }
});

t('阿爾套裝N：兩種暗黑爆破命中後必定降低目標命中率六階', () => {
  for (const moveId of [6111, 539]) {
    const st = rosterBattle('10089900000');
    st.cfg.chanceAssume = 'skip';
    st.enemies.center.stages.acc = 1;
    E.act(st, { slot: 0, kind: 'move', moveId, target: 'center' });
    assert.strictEqual(st.enemies.center.stages.acc, -5, String(moveId));
  }
});

for (const [id, moveId, name, cases] of [
  ['10089900000', 6111, '暗黑爆破・暝天', [
    [{ atk: -4, spe: -2, def: 3 }, 6, 1.6],
    [{ atk: -6, def: -6, spa: -6, spd: -6, spe: -6, acc: -6, eva: -6 }, 42, 5.2],
  ]],
  ['10111900000', 6078, '破壞光線・轟天', [
    [{ atk: -6, spe: -6 }, 0, 1],
    [{ def: -3, spd: 2 }, 3, 1.6],
    [{ def: -6, spd: -6 }, 12, 3.4],
  ]],
]) {
  t(name + '：依 PoMaTools 計算目標能力降幅倍率', () => {
    const move = require('../data/pairs/' + id + '.js').moves.find(m => m.id === moveId);
    const st = rosterBattle(id);
    const stages = st.enemies.center.stages;
    for (const [ranks, drops, mult] of cases) {
      for (const key of Object.keys(stages)) stages[key] = 0;
      Object.assign(stages, ranks);
      const { lines } = E.calcDamage(st, st.units[0], move, 'center', { forceCrit: false });
      const expected = `對手能力降低 ${drops} 階 ×${mult.toFixed(3)}`;
      assert.ok(JSON.stringify(lines).includes(expected), expected);
    }
  });
}

t('阿爾套裝娜姿：精神強念・神識按目標降幅每階增加 10%，最多四倍', () => {
  const pair = require('../data/pairs/10114900000.js');
  const st = rosterBattle('10114900000');
  const move = pair.moves.find(m => m.id === 6188);
  const check = (drops, mult) => {
    const { lines } = E.calcDamage(st, st.units[0], move, 'center', { forceCrit: false });
    assert.ok(JSON.stringify(lines).includes(`對手能力降低 ${drops} 階 ×${mult.toFixed(3)}`));
  };
  const stages = st.enemies.center.stages;
  for (const k of Object.keys(stages)) stages[k] = 0;
  check(0, 1);
  Object.assign(stages, { atk: -4, spe: -2, def: 3 });
  check(6, 1.6);
  Object.assign(stages, { atk: -6, spe: -6, spa: -6, acc: -6, eva: -6 });
  check(30, 4);
  stages.spd = -6;
  check(36, 4);
});

t('Pasionavi：拍組招式依自己能力升幅或目標降幅，18 階達到 2.2 倍', () => {
  const ids = ['10090100000', '10142000000', '10017900000', '10089400000', '10130900000',
    '10024400000', '10092800000', '10106800000', '10116400000', '10247800000', '10263000000', '10369000001'];
  for (const id of ids) {
    const st = rosterBattle(id);
    const sync = require('../data/pairs/' + id + '.js').sync;
    const self = id === '10090100000';
    const stages = self ? st.units[0].stages : st.enemies.center.stages;
    const sign = self ? 1 : -1;
    const check = mult => {
      const { lines } = E.calcDamage(st, st.units[0], sync, 'center', { forceCrit: false });
      assert.ok(JSON.stringify(lines).includes('×' + mult.toFixed(3)), id + ' ×' + mult);
    };
    for (const k of Object.keys(stages)) stages[k] = 0;
    stages.def = -6 * sign;
    stages.spe = 6 * sign;
    check(1.4);
    stages[self ? 'crit' : 'eva'] = 3 * sign;
    check(1.6);
    stages.acc = 6 * sign;
    stages.atk = 3 * sign;
    check(2.2);
    stages.spd = 6 * sign;
    check(2.2);
  }
});

t('Pasionavi：阿渡特攻、冬季莉莉艾速度和新春赫普攻擊每階增加六分之一', () => {
  for (const [id, key] of [['10111000004', 'spa'], ['10118420000', 'spe'], ['10244400000', 'atk']]) {
    const st = rosterBattle(id);
    const sync = require('../data/pairs/' + id + '.js').sync;
    for (const rank of [-2, 3, 6]) {
      st.units[0].stages[key] = rank;
      const { lines } = E.calcDamage(st, st.units[0], sync, 'center', { forceCrit: false });
      assert.ok(JSON.stringify(lines).includes('提高 ' + Math.max(0, rank) + ' 階 ×' + (1 + Math.max(0, rank) / 6).toFixed(3)), id);
    }
  }
});

t('變化招式寫在 onHit 的效果會套用（鬼火、共鳴戰吼），標記沒命中時不套用', () => {
  const use = (id, moveId, miss) => {
    const st = rosterBattle(id);
    const u = st.units[0];
    for (const m of u.moves) u.open[m.id] = true;
    E.act(st, { slot: 0, kind: 'move', moveId, target: 'center', miss });
    return st.enemies;
  };
  assert(use('10108100000', 261).center.status.burn);                     // 美極套裝北尚 鬼火
  assert(!use('10108100000', 261, true).center.status.burn);
  for (const e of Object.values(use('10089100000', 6004)))                 // 美極套裝N 共鳴戰吼：對手全體攻擊、特攻 −2
    assert.deepStrictEqual([e.stages.atk, e.stages.spa], [-2, -2], e.mon);
});

t('美極套裝鬥也：石盤「Ｘ屬性攻擊時能力下降」只在使出該屬性的寶可夢招式命中時降低目標能力', () => {
  const base = require('../data/pairs/10020100000.js');
  const cells = { bugSpa: 1002010017, bugSpd: 1002010020, waterDef: 1002010021, fireAtk: 1002010047 };
  // 高科技光炮（546）是蟲屬性；把它改成別的屬性來檢查屬性篩選
  const drops = (cellIds, techType) => {
    const pair = JSON.parse(JSON.stringify(base));
    if (techType) pair.moves.find(m => m.id === 546).type = techType;
    const st = battle(pair, {
      team: [{ pairId: pair.id, level: 150, moveLevel: 5, grid: cellIds }, null, null],
      pairs: { [pair.id]: pair },
      config: { enemyMode: 'actions', enemyEvery: Infinity, foeActs: false, gaugeStart: 6 },
    });
    const e = st.enemies.center;
    e.defDropImmune = false; e.weak = null;
    E.act(st, { slot: 0, kind: 'move', moveId: 546, target: 'center' });
    return ['atk', 'def', 'spa', 'spd'].map(k => e.stages[k] || 0);
  };
  const all = Object.values(cells);
  assert.deepStrictEqual(drops(all), [0, 0, -1, -1]);            // 蟲：特攻、特防 −1
  assert.deepStrictEqual(drops(all, 'water'), [0, -1, 0, 0]);    // 水：防禦 −1
  assert.deepStrictEqual(drops(all, 'fire'), [-1, 0, 0, 0]);     // 火：攻擊 −1
  assert.deepStrictEqual(drops([], 'water'), [0, 0, 0, 0]);
});

t('美極套裝鬥也：石盤「效果絕佳時速度下降２階段９」只在效果絕佳時降低目標速度 2 階', () => {
  const spe = (cells, weak) => {
    const st = gridBattle('10020100000', cells);
    st.enemies.center.weak = weak;
    E.act(st, { slot: 0, kind: 'move', moveId: 546, target: 'center' });   // 高科技光炮（蟲）
    return st.enemies.center.stages.spe || 0;
  };
  assert.strictEqual(spe([1002010010], 'bug'), -2);
  assert.strictEqual(spe([1002010010], 'grass'), 0);   // 弱點是火、水、電、冰時會變成那個屬性（鬥也的策略），一樣是效果絕佳
  assert.strictEqual(spe([], 'bug'), 0);
});

t('雅典娜：石盤「刺耳聲：對手中寶可夢招式後防禦下降９」只跟著刺耳聲多降 1 階防禦', () => {
  const def = (cells, moveId) => {
    const st = gridBattle('10142000000', cells);
    st.enemies.center.defDropImmune = false;
    E.act(st, { slot: 0, kind: 'move', moveId, target: 'center' });
    return st.enemies.center.stages.def || 0;
  };
  assert.strictEqual(def([], 103), -2);                // 刺耳聲本身 −2
  assert.strictEqual(def([1014200032], 103), -3);
  assert.strictEqual(def([1014200032], 51), 0);        // 溶解液不算
});

t('雅典娜：石盤「上場時攻擊下降Ｇ１」「上場時特攻下降Ｇ１」開場降低對手全體攻擊、特攻 1 階', () => {
  const st = gridBattle('10142000000', [1014200013, 1014200042]), plain = gridBattle('10142000000', []);
  for (const [pos, e] of Object.entries(st.enemies)) {
    const e0 = plain.enemies[pos];
    assert.deepStrictEqual([e.stages.atk - e0.stages.atk, e.stages.spa - e0.stages.spa], [-1, -1], e.mon);
  }
});

// 同一對拍組有、沒有某個主被動，各開一場（不裝石盤）
function passivePair(id, pid, config) {
  const pair = realPair(id), plain = { ...pair, passives: pair.passives.filter(p => p.id !== pid) };
  assert.strictEqual(plain.passives.length, pair.passives.length - 1, `${id} ${pid}`);
  return [pair, plain].map(p => battle(p, {
    team: [{ pairId: p.id, level: 150, moveLevel: 5 }, null, null],
    pairs: { [p.id]: p },
    config: { enemyMode: 'actions', enemyEvery: Infinity, foeActs: false, gaugeStart: 6, ...config },
  }));
}
const useMove = (st, moveId) => E.act(st, { slot: 0, kind: 'move', moveId, target: 'center' });
const upDiff = ([st, plain], cat) => (st.units[0].upNext[cat] || 0) - (plain.units[0].upNext[cat] || 0);

t('主被動：阿馴、小光、明輝使出祈願時計數−1、下次增強+2', () => {
  for (const [id, pid, moveId, cat] of [['10099000003', 99033301, 19570, 'phys'], ['10116000002', 99024501, 19670, 'spec'], ['10162000002', 99022201, 19590, 'phys']]) {
    const sts = passivePair(id, pid);
    for (const b of sts) useMove(b, moveId);
    assert.strictEqual(sts[1].syncCd - sts[0].syncCd, 1, id);
    assert.strictEqual(upDiff(sts, cat), 2, id);
  }
});

t('主被動：哈烏、小陽、美月的祈願次數首次用完時才給增強', () => {
  for (const [id, pid, moveId, cat, n] of [['10098000002', 17093401, 19660, 'sync', 10], ['10122000002', 17091502, 19640, 'phys', 2], ['10123000002', 17097003, 19680, 'phys', 3]]) {
    const sts = passivePair(id, pid);
    for (const b of sts) useMove(b, moveId);
    assert.strictEqual(upDiff(sts, cat), 0, id);
    for (const b of sts) useMove(b, moveId);
    assert.strictEqual(upDiff(sts, cat), n, id);
  }
});

t('主被動：引發天氣、場地、領域或鬥陣時給增強、設鬥陣', () => {
  const cases = [
    ['10098000002', 17093509, 19660, 'phys', 1],   // 哈烏：自身引發惡顏領域時物理增強Ｇ
    ['10106110000', 17081709, 604, 'spec', 1],     // 美極套裝小菊兒（異裝）：我方使出電氣場地
    ['10194000001', 17092509, 19560, 'phys', 1],   // 赤日：我方引發冰柱領域
    ['10111000004', 17099109, 8201, 'spec', 2],    // 阿渡（化石翼龍）：上場時的關都鬥陣＋關都的分析各算一次
    ['10246100000', 99025901, 19170, 'phys', 3],   // 美極套裝彼特：驅勁能量
    ['10246100000', 99025901, 19170, 'spec', 3],
  ];
  for (const [id, pid, moveId, cat, n] of cases) {
    const sts = passivePair(id, pid);
    for (const b of sts) useMove(b, moveId);
    assert.strictEqual(upDiff(sts, cat), n, `${id} ${cat}`);
  }
  // 赤日：自己引發冰柱領域時神奧鬥陣（物理）
  const [hiei, hiei0] = passivePair('10194000001', 19070801);
  for (const b of [hiei, hiei0]) useMove(b, 19560);
  assert(hiei.field.circles.sinnoh_phys);
  assert(!hiei0.field.circles.sinnoh_phys);
  // 竹蘭（2025夏季）：首次上場時神奧鬥陣（防禦）
  const [cynthia, cynthia0] = passivePair('10091400000', 19057101);
  assert(cynthia.field.circles.sinnoh_def);
  assert(!cynthia0.field.circles.sinnoh_def);
});

t('主被動：紫竽（2025秋季）太晶化時計數−1並變成惡顏領域，自己引發惡顏領域時特殊增強Ｇ', () => {
  const sts = passivePair('10352400000', 99033901);
  for (const b of sts) E.terastallize(b, b.units[0]);
  assert.strictEqual(sts[1].syncCd - sts[0].syncCd, 1);
  assert.strictEqual(sts[0].field.zone?.type, 'dark');
  assert.notStrictEqual(sts[1].field.zone?.type, 'dark');
  const zone = passivePair('10352400000', 17087809);
  for (const b of zone) useMove(b, 6155);
  assert.strictEqual(upDiff(zone, 'spec'), 1);
});

t('主被動：蕃石郎、小優（競技服）的寶可夢招式計量槽消耗減少', () => {
  // 招式的 gauge 是資料表的消耗量（Move.gaugeDrain，沒套被動），減少由被動來扣
  for (const [id, pid, moveId, n, table] of [['10212000000', 13015901, 522, 1, 2], ['10243810000', 13015902, 780, 2, 4]]) {
    const [st, plain] = passivePair(id, pid, { gaugeStart: 6 });
    const cost = b => E.availableActions(b, 0).find(a => a.move.id === moveId).cost;
    assert.deepStrictEqual([cost(st), cost(plain)], [table - n, table], id);
    for (const b of [st, plain]) useMove(b, moveId);
    assert.strictEqual(Math.round((st.gauge - plain.gauge) * 1000) / 1000, n, id);
  }
});

t('主被動：北尚招式後特攻+2、擊中要害率+1；雅典娜的威懾；冰凍伏特攻擊後計數−2', () => {
  const lit = passivePair('10108100000', 18117509);
  for (const b of lit) useMove(b, 109);
  assert.deepStrictEqual(['spa', 'crit'].map(s => lit[0].units[0].stages[s] - lit[1].units[0].stages[s]), [2, 1]);
  const [ariana, ariana0] = passivePair('10142000000', 99013401);
  for (const e of Object.values(ariana.enemies)) assert.deepStrictEqual([e.stages.atk, e.stages.spa], [-2, -2], e.mon);
  for (const e of Object.values(ariana0.enemies)) assert.deepStrictEqual([e.stages.atk || 0, e.stages.spa || 0], [0, 0], e.mon);
  const n = passivePair('10089100000', 15012309);
  for (const b of n) { useMove(b, 553); useMove(b, 553); }   // 第一次進入等待攻擊，再次使用才攻擊
  assert.strictEqual(n[1].syncCd - n[0].syncCd, 2);
});

t('主被動：秋明對手毒傷害場地時威力↑Ｇ２，剛石首次終極衝擊讓對手物理爆擊', () => {
  const [koraidon, plain] = passivePair('10328000000', 13082102);
  assert.strictEqual(koraidon.field.hazard, 'poison');
  const u = koraidon.units[0], move = u.moves.find(m => m.group === 'move' && m.power);
  const power = st => Number(Object.fromEntries(E.calcDamage(st, st.units[0], move, 'center').lines)['最終威力']);
  assert(power(koraidon) > power(plain));
  koraidon.field.hazard = plain.field.hazard = null;
  assert.strictEqual(power(koraidon), power(plain));
  const [volo, volo0] = passivePair('10284410000', 99039701);
  for (const b of [volo, volo0]) useMove(b, 416);
  assert(volo.enemies.center.brk.phys > 0);
  assert.strictEqual(volo0.enemies.center.brk.phys, 0);
});

t('主被動：小優首次拍組招式後回復招式計量槽填充的次數', () => {
  const sts = passivePair('10243000000', 16020101);
  const usesLeft = st => E.availableActions(st, 0).find(a => a.move.id === 19100).usesLeft;
  for (const b of sts) { useMove(b, 19100); b.syncCd = 0; E.act(b, { slot: 0, kind: 'sync', target: 'center' }); }
  assert.deepStrictEqual(sts.map(usesLeft), [2, 1]);
});

t('主被動：HP 剩一半以下時回復並給增強，道具或招式用完時不發動', () => {
  for (const [id, pid, moveId, kind, heal, cat, n] of [
    ['10015900000', 99038001, 19000, 'trainer', 50, 'phys', 2],   // 阿爾套裝小剛：傷藥
    ['10122900000', 99026701, 234, 'move', 50, 'phys', 2],         // 小陽（冠軍）：晨光
    ['10287400000', 99040101, 19000, 'trainer', 60, 'spec', 3],   // 小青（2026週年慶）：傷藥
  ]) {
    const sts = passivePair(id, pid);
    for (const b of sts) E.setAllyHp(b, b.units[0], 40);
    assert.strictEqual(sts[0].units[0].hpPct, 40 + heal, id);
    assert.strictEqual(upDiff(sts, cat), n, id);
    const spent = passivePair(id, pid, { gaugeStart: 6 });
    for (const b of spent) for (let i = 0; i < 2; i++) E.act(b, { slot: 0, kind, moveId, target: kind === 'move' ? 'center' : 0 });
    for (const b of spent) E.setAllyHp(b, b.units[0], 40);
    assert.strictEqual(spent[0].units[0].hpPct, 40, id);
    assert.strictEqual(upDiff(spent, cat), 0, id);
  }
});

t('阿渡（化石翼龍）：岩石屬性替換讓破壞光線變成岩石屬性', () => {
  assert.strictEqual(realPair('10111000004').moves.find(m => m.id === 63).type, 'rock');
});

// 同一對拍組裝、不裝某格石盤，各開一場
const gridPair = (id, cell) => [gridBattle(id, [cell]), gridBattle(id, [])];
const stageDiff = ([st, plain], stat, who = 'units') => who === 'units'
  ? (st.units[0].stages[stat] || 0) - (plain.units[0].stages[stat] || 0)
  : Object.keys(st.enemies).map(pos => (st.enemies[pos].stages[stat] || 0) - (plain.enemies[pos].stages[stat] || 0));
const finalPower = (st, move) => Number(Object.fromEntries(E.calcDamage(st, st.units[0], move, 'center', { forceCrit: false }).lines)['最終威力']);

t('石盤：首次危機時攻擊+2、首次ＨＰ減半時閃避率+2，HP 沒降到門檻不發動', () => {
  const pinch = gridPair('10007400000', 1000740043);
  for (const b of pinch) E.setAllyHp(b, b.units[0], 34);
  assert.strictEqual(stageDiff(pinch, 'atk'), 0);
  for (const b of pinch) E.setAllyHp(b, b.units[0], 20);
  assert.strictEqual(stageDiff(pinch, 'atk'), 2);
  const half = gridPair('10242400000', 1024240013);
  for (const b of half) E.setAllyHp(b, b.units[0], 40);
  assert.strictEqual(stageDiff(half, 'eva'), 2);
});

t('主被動：首次ＨＰ減半時回復最大 HP 的 50%', () => {
  const sts = passivePair('10124400000', 11012605);
  for (const b of sts) E.setAllyHp(b, b.units[0], 40);
  assert.deepStrictEqual(sts.map(b => b.units[0].hpPct), [90, 40]);
});

t('主被動：打倒對手時攻擊+2，沒打倒不發動', () => {
  const ko = hp => {
    const sts = passivePair('10247400000', 18097002);
    const moveId = sts[0].units[0].moves.find(m => m.group === 'move' && m.power > 0).id;
    for (const b of sts) { for (const e of Object.values(b.enemies)) { e.maxHp = Math.max(e.maxHp, hp); e.hp = hp; } useMove(b, moveId); }
    return stageDiff(sts, 'atk');
  };
  assert.strictEqual(ko(1), 2);
  assert.strictEqual(ko(1e9), 0);
});

t('石盤：依能力升幅、依對手能力降幅拍組招式威力提升', () => {
  const [st, plain] = gridPair('10016400000', 1001640016), sync = st.units[0].pair.sync;
  assert.strictEqual(finalPower(st, sync), finalPower(plain, sync));
  for (const b of [st, plain]) b.units[0].stages.atk = 6;
  assert(finalPower(st, sync) > finalPower(plain, sync));
  const [down, down0] = gridPair('10019400000', 1001940081), dsync = down.units[0].pair.sync;
  for (const b of [down, down0]) b.enemies.center.stages.def = -6;
  assert(finalPower(down, dsync) > finalPower(down0, dsync));
});

t('幸運技能：拍組招式效果絕佳時威力↑５ 效果絕佳時 +50%', () => {
  const pair = realPair('10089100000');
  const lucky = pair.luckyExclusive.find(l => l.name === '拍組招式效果絕佳時威力↑５');
  const st = battle(pair, { team: [{ pairId: pair.id, level: 150, moveLevel: 5, lucky: lucky.key }, null, null], pairs: { [pair.id]: pair } });
  const has = () => E.calcDamage(st, st.units[0], pair.sync, 'center', { forceCrit: false }).lines.some(([, v]) => v.includes('拍組招式效果絕佳時威力↑５ +50%'));
  assert(!has());
  st.enemies.center.weak = pair.sync.type;
  assert(has());
});

t('石盤：刷刷茶炮「異常機率提升４」讓灼傷 20% 變 100%（打１個對手時），預設不賭機率時也會灼傷', () => {
  const [st, plain] = gridPair('10356000000', 1035600029);
  for (const b of [st, plain]) b.enemies.left.ko = b.enemies.right.ko = true;
  for (const b of [st, plain]) useMove(b, 902);
  assert(st.enemies.center.status.burn);
  assert(!plain.enemies.center.status.burn);
});

t('石盤：首次拍組招式後回復青草場地的次數', () => {
  const sts = gridPair('10356000000', 1035600022);
  const usesLeft = st => E.availableActions(st, 0).find(a => a.move.id === 580).usesLeft;
  for (const b of sts) { useMove(b, 580); b.syncCd = 0; E.act(b, { slot: 0, kind: 'sync', target: 'center' }); }
  assert.strictEqual(usesLeft(sts[0]) - usesLeft(sts[1]), 1);
});

t('石盤：關都鬥陣（特殊）時間延長３ 讓上場時的鬥陣多 30 秒；上場時對手全體特攻−2', () => {
  const [st, plain] = gridPair('10111000004', 1011100413);
  assert.strictEqual(st.field.circles.kanto_spec.until - plain.field.circles.kanto_spec.until, 30);
  for (const d of stageDiff(gridPair('10118420000', 1011842045), 'spa', 'enemies')) assert.strictEqual(d, -2);
});

t('莽撞又衝動阻止近身戰降低自身雙防，仍會降低對手雙攻', () => {
  const sts = passivePair('10099000003', 99033401);
  for (const b of sts) useMove(b, 370);
  for (const stat of ['def', 'spd']) {
    assert.deepStrictEqual(sts.map(b => b.units[0].stages[stat]), [0, -1]);
  }
  for (const stat of ['atk', 'spa']) assert.strictEqual(sts[0].enemies.center.stages[stat], -1);
});

t('主被動：力大無窮的地震威力+90%、攻擊成功後對手攻擊−1；古代恐懼的容器太晶化時對手特攻−4', () => {
  const sts = passivePair('10162000002', 99022301), quake = sts[0].units[0].moves.find(m => m.id === 89);
  assert.strictEqual(finalPower(sts[0], quake), finalPower(sts[1], quake) * 1.9);
  for (const b of sts) useMove(b, 89);
  assert(stageDiff(sts, 'atk', 'enemies').some(d => d === -1));
  const tera = passivePair('10192400000', 99049701);
  for (const b of tera) E.terastallize(b, b.units[0]);
  for (const d of stageDiff(tera, 'spa', 'enemies')) assert.strictEqual(d, -4);
});

// ───── 追加效果機率提升（異常／妨害／下降／提升機率提升） ─────
const chanceMove = (id, onHit, extra) => Object.assign({ id, name: `招式${id}`, group: 'move', type: 'fighting', cat: 'phys', power: 10, acc: 100, gauge: 1, target: 'opp1', onHit }, extra || {});
function chanceAct(moves, passives, opts) {
  const pair = testPair(moves[0], Object.assign({ passives }, opts?.pair || {}));
  pair.moves = moves;
  const st = battle(pair, { config: { foeActs: false }, team: [{ pairId: 'test', level: 1, moveLevel: 1, grid: opts?.grid || [] }, null, null] });
  const r = E.act(st, { slot: 0, kind: opts?.kind || 'move', moveId: opts?.moveId || moves[0].id, target: 'center' });
  return { st, e: st.enemies.center, events: r.events.join(' / ') };
}
const dropSpd = chance => [{ op: 'stat', who: 'target', stat: 'spd', n: -1, chance }];

t('下降機率提升：綁在招式上的倍率讓 50% 特防−1 變成 100%，照常發生；沒有被動時當作沒發生', () => {
  assert.strictEqual(chanceAct([chanceMove(31, dropSpd(0.5))], []).e.stages.spd, 0);
  assert.strictEqual(chanceAct([chanceMove(31, dropSpd(0.5))], [{ name: '下降機率提升１', moveId: 31, statDropChanceMultiplier: 2 }]).e.stages.spd, -1);
});

t('下降機率提升：提高後還不到 100% 時照「有機率的追加效果」設定，提示顯示提高後的機率', () => {
  const r = chanceAct([chanceMove(31, dropSpd(0.3))], [{ name: '下降機率提升１', statDropChanceMultiplier: 2 }]);
  assert.strictEqual(r.e.stages.spd, 0);
  assert.match(r.events, /60% 機率的效果，假設沒有發生/);
});

t('下降機率提升：沒綁招式的倍率套用到所有寶可夢招式；綁別的招式時不套用', () => {
  const moves = [chanceMove(31, dropSpd(0.5)), chanceMove(32, dropSpd(0.5))];
  assert.strictEqual(chanceAct(moves, [{ name: '下降機率提升１', statDropChanceMultiplier: 2 }], { moveId: 32 }).e.stages.spd, -1);
  assert.strictEqual(chanceAct(moves, [{ name: '下降機率提升１', moveId: 31, statDropChanceMultiplier: 2 }], { moveId: 32 }).e.stages.spd, 0);
});

t('下降機率提升：只提高寶可夢招式本身的追加效果，被動觸發的機率效果和拍組招式不提高', () => {
  const up = { name: '下降機率提升１', statDropChanceMultiplier: 2 };
  const fromPassive = { name: '攻擊時降特防', triggers: [{ on: 'afterAttackHit', do: dropSpd(0.5) }] };
  assert.strictEqual(chanceAct([chanceMove(31)], [up, fromPassive]).e.stages.spd, 0);
  const sync = chanceMove(1, dropSpd(0.5), { group: 'sync', power: 100 });
  assert.strictEqual(chanceAct([chanceMove(31)], [up], { pair: { sync }, kind: 'sync', moveId: 1 }).e.stages.spd, 0);
});

t('異常／妨害機率提升：statusFamily 只提高對應的種類，沒寫時兩種都提高', () => {
  const both = [{ op: 'status', who: 'target', kind: 'paralysis', chance: 0.5 }, { op: 'status', who: 'target', kind: 'flinch', chance: 0.5 }];
  const kinds = passive => Object.keys(chanceAct([chanceMove(33, both)], [passive]).e.status).sort();
  assert.deepStrictEqual(kinds({ name: '異常機率提升１', statusChanceMultiplier: 2, statusFamily: 'abnormal' }), ['paralysis']);
  assert.deepStrictEqual(kinds({ name: '妨害機率提升１', statusChanceMultiplier: 2, statusFamily: 'interference' }), ['flinch']);
  assert.deepStrictEqual(kinds({ name: '異常狀態妨害機率提升１', statusChanceMultiplier: 2 }), ['flinch', 'paralysis']);
});

t('提升機率↑：提高自己能力的追加效果機率', () => {
  const r = chanceAct([chanceMove(34, [{ op: 'stat', who: 'self', stat: 'atk', n: 1, chance: 0.5 }])], [{ name: '提升機率↑１', statUpChanceMultiplier: 2 }]);
  assert.strictEqual(r.st.units[0].stages.atk, 1);
});

t('機率提升有多個來源時，倍率的增加量相加（×2 和 ×3 → ×4）', () => {
  const r = chanceAct([chanceMove(31, dropSpd(0.2))], [{ name: '下降機率提升１', statDropChanceMultiplier: 2 }, { name: '下降機率提升２', moveId: 31, statDropChanceMultiplier: 3 }]);
  assert.strictEqual(r.e.stages.spd, 0);
  assert.match(r.events, /80% 機率的效果/);
});

t('石盤格的招式寫在 effect.moveId（格子本身沒有 moveId）時，倍率仍然只綁那個招式', () => {
  const grid = [{ cell: 9, kind: 'passive', name: '下降機率提升１', effect: { moveId: 31, statDropChanceMultiplier: 2 } }];
  const moves = [chanceMove(31, dropSpd(0.5)), chanceMove(32, dropSpd(0.5))];
  assert.strictEqual(chanceAct(moves, [], { pair: { grid }, grid: [9] }).e.stages.spd, -1);
  assert.strictEqual(chanceAct(moves, [], { pair: { grid }, grid: [9], moveId: 32 }).e.stages.spd, 0);
});

// ───── 依ＨＰ／計量槽變化的威力 ─────
const scaleMove = { id: 41, name: '測試招式', group: 'move', type: 'fighting', cat: 'phys', power: 100, acc: 100, gauge: 2, target: 'opp1' };
const scaleSync = { id: 1, name: 's', group: 'sync', type: 'fighting', cat: 'phys', power: 100, target: 'opp1' };
const scaleBattle = (passives, extra) => battle(testPair(scaleMove, Object.assign({ passives, sync: scaleSync }, extra || {})), { config: { foeActs: false } });
const scaleLines = (st, move) => Object.fromEntries(E.calcDamage(st, st.units[0], move || scaleMove, 'center', { forceCrit: false }).lines);
const scalePower = (st, move) => Number(scaleLines(st, move)['最終威力']);

t('威力隨ＨＰ提升：HP 全滿加滿，超過 50% 加一半，34%～50% 加四分之一，不到 34% 不加', () => {
  const st = scaleBattle([{ name: '威力隨ＨＰ提升４', power: [{ scope: 'move', value: 0.2, byOwnHp: true }] }]);
  const at = hp => { st.units[0].hpPct = hp; return scalePower(st); };
  assert.deepStrictEqual([100, 99, 80, 50.5, 50, 34, 33.9].map(at), [120, 110, 110, 110, 105, 105, 100]);
  st.units[0].hpPct = 100;
  assert.strictEqual(scaleLines(st, scaleSync)['威力加算區'], '無');
  // 官方效果資料 13011001～13011005 的三段：不是整數的 % 無條件進位
  const steps = n => { const b = scaleBattle([{ name: '威力隨ＨＰ提升', power: [{ scope: 'move', value: n * 0.05, byOwnHp: true }] }]); return [100, 80, 40].map(hp => { b.units[0].hpPct = hp; return scalePower(b); }); };
  assert.deepStrictEqual([1, 2, 3, 4, 5].map(steps), [[105, 103, 102], [110, 105, 103], [115, 108, 104], [120, 110, 105], [125, 113, 107]]);
});

t('威力隨招式計量槽提升：選擇招式時每格 +N%，只算整格；出招時看付出消耗前的格數', () => {
  const st = scaleBattle([{ name: '威力隨招式計量槽提升５', power: [{ scope: 'move', perGauge: 0.05 }] }]);
  st.gauge = 4.5;
  assert.strictEqual(scalePower(st), 120);
  assert.strictEqual(scaleLines(st, scaleSync)['威力加算區'], '無');
  st.gauge = 6;
  const r = E.act(st, { slot: 0, kind: 'move', moveId: 41, target: 'center' });
  assert.strictEqual(Number(Object.fromEntries(r.hits[0].d.lines)['最終威力']), 130);   // 付出 2 格後只剩 4 格，那樣會是 120
});

t('拍組招式威力隨招式計量槽提升：每格約 +16.7%，6 格 +100%；寶可夢招式不加', () => {
  const st = scaleBattle([{ name: '拍組招式威力隨招式計量槽提升', power: [{ scope: 'sync', syncPowerFlux: true }] }]);
  st.gauge = 6;
  assert.match(scaleLines(st, scaleSync)['威力加算區'], /拍組招式威力隨招式計量槽提升（計量槽 6 格） \+100%/);
  st.gauge = 3;
  assert.match(scaleLines(st, scaleSync)['威力加算區'], /拍組招式威力隨招式計量槽提升（計量槽 3 格） \+50%/);
  assert.strictEqual(scaleLines(st)['威力加算區'], '無');
});

t('拍組招式計量槽加成保留六分之一精度，明細才顯示百分比', () => {
  const st = scaleBattle([{ name: '計量槽', power: [{ scope: 'sync', syncPowerFlux: true }] }]);
  const at = (power, bars) => {
    st.gauge = bars;
    return scalePower(st, { ...scaleSync, power });
  };
  assert.deepStrictEqual([0, 1, 2, 3, 4, 5, 6].map(n => at(250, n)), [250, 291, 333, 375, 416, 458, 500]);
  assert.strictEqual(at(300, 4), 500);
  assert.match(scaleLines(st, scaleSync)['威力加算區'], /66\.67%＝\+66\.67%/);
});

t('計量槽加成與其他拍組招式加成相加，其他加成沿用整數百分比', () => {
  const st = scaleBattle([{ name: '其他', power: [{ scope: 'sync', value: 0.1667 }] },
    { name: '計量槽', power: [{ scope: 'sync', syncPowerFlux: true }] }]);
  const sync = { ...scaleSync, power: 300 };
  st.gauge = 0;
  assert.strictEqual(scalePower(st, sync), 351);
  st.gauge = 1;
  assert.strictEqual(scalePower(st, sync), 401);
  assert.match(scaleLines(st, sync)['威力加算區'], /16\.67%＝\+33\.67%/);
});

t('依 HP 變化的招式威力：自己 HP 越低越強，對手 HP 越低越弱', () => {
  const low = Object.assign({}, scaleMove, { id: 42, powerByHp: { who: 'self', steps: [[100, 1], [75, 1.1], [50, 1.2], [25, 1.3], [0, 1.5]] } });
  const crush = Object.assign({}, scaleMove, { id: 43, powerByHp: { who: 'target', steps: [[100, 1], [50, 0.7], [33, 0.4], [0, 0.2]] } });
  const st = scaleBattle([], { moves: [low, crush] });
  const self = hp => { st.units[0].hpPct = hp; return scalePower(st, low); };
  assert.deepStrictEqual([100, 80, 60, 30, 10].map(self), [100, 110, 120, 130, 150]);
  const e = st.enemies.center;
  const foe = pct => { e.hp = e.maxHp * pct / 100; return scalePower(st, crush); };
  assert.deepStrictEqual([100, 60, 40, 20].map(foe), [100, 70, 40, 20]);
});

t('拍組資料：威力隨ＨＰ／計量槽的石盤格、被動和招式都有編碼', () => {
  const cells = [
    ['10007400000', 1000740023, { perGauge: 0.05 }], ['10007400000', 1000740032, { value: 0.15, byOwnHp: true }],
    ['10008400000', 1000840036, { value: 0.25, byOwnHp: true }], ['10017100000', 1001710034, { value: 0.2, byOwnHp: true }],
    ['10030400000', 1003040033, { value: 0.2, byOwnHp: true }], ['10126400000', 1012640035, { value: 0.15, byOwnHp: true }],
    ['10196000000', 1019600015, { value: 0.1, byOwnHp: true }], ['10101100000', 1010110021, { perGauge: 0.03 }],
    ['10118500000', 1011850016, { perGauge: 0.03, moveId: 666 }], ['10247100000', 1024710036, { perGauge: 0.03 }],
    ['10044400000', 1004440024, { scope: 'sync', syncPowerFlux: true }], ['10116410000', 1011641045, { scope: 'sync', syncPowerFlux: true }],
  ];
  for (const [id, cellId, want] of cells) {
    const cell = require(`../data/pairs/${id}.js`).grid.find(c => c.cell === cellId);
    assert.strictEqual(cell.encoded, true, `${id} ${cellId}`);
    assert.deepStrictEqual(cell.effect.power, [Object.assign({ scope: 'move' }, want)], `${id} ${cellId}`);
  }
  const passive = (id, pid) => require(`../data/pairs/${id}.js`).passives.find(p => p.id === pid).power;
  assert.deepStrictEqual(passive('10111400000', 13010505), [{ scope: 'move', perGauge: 0.05 }]);
  assert.deepStrictEqual(passive('10259400000', 13010509), [{ scope: 'move', perGauge: 0.09 }]);
  assert.deepStrictEqual(passive('10259400000', 16013701), [{ scope: 'sync', syncPowerFlux: true }]);
  const move = (id, mid) => require(`../data/pairs/${id}.js`).moves.find(m => m.id === mid).powerByHp;
  assert.strictEqual(move('10284400000', 6051).who, 'self');
  assert.strictEqual(move('10134000000', 462).who, 'target');
});

t('石盤格「暗影之光：威力隨招式計量槽提升３」只加暗影之光', () => {
  const st = gridBattle('10118500000', [1011850016]);
  const u = st.units[0];
  const lines = mid => Object.fromEntries(E.calcDamage(st, u, u.moves.find(m => m.id === mid), 'center', { forceCrit: false }).lines)['威力加算區'];
  assert.match(lines(666), /威力隨招式計量槽提升３（計量槽 6 格） \+18%/);
  const other = u.moves.find(m => m.id !== 666 && m.power);
  assert.doesNotMatch(lines(other.id), /計量槽/);
});

// ───── 隨機抽選的效果（隨機一種能力、隨機妨害狀態、隨機追加效果） ─────
const SEVEN = ['atk', 'def', 'spa', 'spd', 'spe', 'acc', 'eva'];
const rndMove = { id: 51, name: '測試招式', group: 'move', type: 'fighting', cat: 'phys', power: 10, acc: 100, gauge: 1, target: 'opp1' };
const onHit = (...effects) => ({ name: '攻擊時隨機', triggers: [{ on: 'afterAttackHit', do: effects }] });
// 招式和拍組招式都改成特殊；能力值太小時傷害都是 0 或 1，看不出高低，所以特攻一起設
const toSpecial = (u, spa) => {
  u.base.spa = spa;
  u.moves = u.moves.map(m => ({ ...m, cat: 'spec' }));
  u.sync = { ...u.sync, cat: 'spec' };
};
function rndAct(passives, opts) {
  const a = testPair(rndMove, { id: 'a', passives });
  const pairs = { a }, team = [{ pairId: 'a', level: 1, moveLevel: 1 }, null, null];
  if (opts?.ally) { pairs.b = testPair(rndMove, { id: 'b', passives: opts.ally.passives || [] }); team[1] = { pairId: 'b', level: 1, moveLevel: 1 }; }
  // 小剛的對手防禦不會降低，換成夏伯
  const st = battle(a, { leader: opts?.leader || 'blaine', pairs, team, config: Object.assign({ foeActs: false, randomAssume: 'best' }, opts?.config) });
  if (opts?.setup) opts.setup(st);
  const r = E.act(st, { slot: 0, kind: 'move', moveId: 51, target: 'center' });
  return { st, e: st.enemies.center, u: st.units[0], events: r.events.join(' / ') };
}

t('吸收能力只提高實際降低的階段，免疫或已達下限時不提高', () => {
  const steal = onHit({ op: 'stat', who: 'hitTargets', randomStat: ['def'], n: -2, gain: 'allies' });
  for (const randomAssume of ['best', 'roll']) {
    for (const [immune, before, gain] of [[true, 0, 0], [false, -6, 0], [false, -5, 1]]) {
      const r = rndAct([steal], { ally: {}, config: { randomAssume }, setup(st) {
        st.enemies.center.defDropImmune = immune;
        st.enemies.center.stages.def = before;
      } });
      assert.strictEqual(r.e.stages.def, before - gain);
      assert.deepStrictEqual(r.st.units.filter(Boolean).map(u => u.stages.def), [gain, gain]);
    }
  }
});

t('隨機狀態先判定發動機率，未發動不抽狀態', () => {
  const effect = onHit({ op: 'status', who: 'target', randomKind: ['burn', 'freeze'], chance: 0.2 });
  for (const chanceAssume of ['skip', 'roll']) {
    const r = rndAct([effect], { config: { chanceAssume, randomAssume: 'roll', randomSeed: 2 } });
    assert.strictEqual(r.st.rolls, chanceAssume === 'skip' ? 0 : 1);
    assert.doesNotMatch(r.events, /擲骰抽到/);
    assert.deepStrictEqual(Object.keys(r.e.status), []);
  }
});

t('隨機狀態逐一判定對手，只對發動成功的目標套用同一次抽選', () => {
  const effect = onHit({ op: 'status', who: 'opps', randomKind: ['confusion', 'trap'], chance: 0.5 });
  const draws = [0.1, 0.9, 0.2, 0.8];
  const r = rndAct([effect], { config: { chanceAssume: 'roll', randomAssume: 'roll' }, setup(st) {
    st.rng = () => draws.shift();
    for (const e of Object.values(st.enemies)) e.statusImmune.clear();
  } });
  assert.strictEqual(r.st.rolls, 4);
  assert.deepStrictEqual(Object.values(r.st.enemies).map(e => Object.keys(e.status)), [['trap'], [], ['trap']]);
});

t('隨機一種能力：預設當作沒發生，提示可以改設定', () => {
  const r = rndAct([onHit({ op: 'stat', who: 'target', randomStat: SEVEN, n: -1 })], { config: { randomAssume: 'skip' } });
  assert.deepStrictEqual(SEVEN.map(k => r.e.stages[k] || 0), [0, 0, 0, 0, 0, 0, 0]);
  assert.match(r.events, /隨機抽選的效果，假設沒有發生/);
});

t('隨機一種能力：當作最有利時，降對手看隊伍主力打物理還是特殊（防禦／特防）', () => {
  const drop = [onHit({ op: 'stat', who: 'target', randomStat: SEVEN, n: -1 })];
  assert.strictEqual(rndAct(drop).e.stages.def, -1);
  const spec = rndAct(drop, { setup: st => { st.units[0].base.spa = 500; } });
  assert.deepStrictEqual([spec.e.stages.def || 0, spec.e.stages.spd], [0, -1]);
  assert.match(spec.events, /隨機抽選，當作抽到特防/);
});

t('隨機一種能力：提高我方時各自提高攻擊或特攻；寫明相同能力時照隊伍主力', () => {
  const setup = st => { st.units[0].base.atk = 500; st.units[1].base.spa = 300; };
  const each = rndAct([onHit({ op: 'stat', who: 'allies', randomStat: SEVEN, n: 1 })], { ally: {}, setup });
  assert.deepStrictEqual(each.st.units.slice(0, 2).map(u => [u.stages.atk, u.stages.spa]), [[1, 0], [0, 1]]);
  const same = rndAct([onHit({ op: 'stat', who: 'allies', randomStat: SEVEN, n: 1, sameStat: true })], { ally: {}, setup });
  assert.deepStrictEqual(same.st.units.slice(0, 2).map(u => [u.stages.atk, u.stages.spa]), [[1, 0], [1, 0]]);
});

t('隨機一種能力：發揮Ｎ次時全部算在同一種（最多 −6）；等量提高時自己也加同一種', () => {
  assert.strictEqual(rndAct([onHit({ op: 'stat', who: 'target', randomStat: SEVEN, n: -1, times: 3 })]).e.stages.def, -3);
  assert.strictEqual(rndAct([onHit({ op: 'stat', who: 'target', randomStat: SEVEN, n: -1, times: 10 })]).e.stages.def, -6);
  const steal = rndAct([onHit({ op: 'stat', who: 'target', randomStat: SEVEN.slice(0, 5), n: -1, gain: 'self' })]);
  assert.deepStrictEqual([steal.e.stages.def, steal.u.stages.def], [-1, 1]);
});

t('隨機一種能力：當作最有利時，防禦方能力已經 −6 就改選隊伍條件用得到的、再來是隊友用得到的另一項，都沒有就不套用', () => {
  const drop = [onHit({ op: 'stat', who: 'target', randomStat: SEVEN, n: -1 })];
  const speCond = { name: '對手速度下降時', power: [{ scope: 'move', value: 0.1, cond: { k: 'targetStatDown', stat: 'spe' } }] };
  const special = (extra) => st => { st.units[0].base.spa = 500; st.enemies.center.stages.spd = -6; if (extra) extra(st); };
  const stages = r => SEVEN.map(k => r.e.stages[k] || 0);
  const none = rndAct(drop, { setup: special() });
  assert.deepStrictEqual(stages(none), [0, 0, 0, -6, 0, 0, 0]);
  assert.match(none.events, /特防已經 −6，隨機抽選的效果沒有對傷害有利的選項/);
  const cond = rndAct(drop.concat(speCond), { setup: special() });
  assert.deepStrictEqual(stages(cond), [0, 0, 0, -6, -1, 0, 0]);
  assert.match(cond.events, /特防已經 −6，當作抽到速度（隊伍條件用得到）/);
  // 條件只要降 1 階就成立：已經降過就不再選
  assert.strictEqual(rndAct(drop.concat(speCond), { setup: special(st => { st.enemies.center.stages.spe = -1; }) }).e.stages.spe, -1);
  const mate = rndAct(drop, { ally: {}, setup: special(st => { st.units[1].base.atk = 400; st.units[1].base.spa = 100; }) });
  assert.deepStrictEqual(stages(mate), [0, -1, 0, -6, 0, 0, 0]);
  assert.match(mate.events, /當作抽到防禦（隊上有人用得到）/);
  const brock = rndAct(drop, { leader: 'brock' });
  assert.deepStrictEqual(stages(brock), [0, 0, 0, 0, 0, 0, 0]);
  assert.match(brock.events, /防禦不會降低，隨機抽選的效果沒有對傷害有利的選項/);
});

t('隨機降能力：招式看對手防禦的特殊主力（卡露妮（鎧甲））抽防禦，防禦降不了才抽她的波導彈用得到的特防', () => {
  const diantha = '10158400000', mate = '10337000000';   // 寇沙：攻擊時同一能力↓２次
  const pairs = { [diantha]: realPair(diantha), [mate]: realPair(mate) };
  const run = setup => {
    const st = battle(null, { leader: 'blaine', pairs, team: [diantha, mate].map(pairId => ({ pairId, level: 200, moveLevel: 5 })).concat(null), config: { foeActs: false, gaugeStart: 6, randomAssume: 'best', chanceAssume: 'apply' } });
    const [d, m] = st.units, e = st.enemies.center, sword = () => E.calcDamage(st, d, d.moves.find(x => x.id === 548), 'center', { forceCrit: false }).avg;
    if (setup) Object.values(st.enemies).forEach(setup);
    const before = sword(), r = E.act(st, { slot: 1, kind: 'move', moveId: m.moves.find(x => x.name === '岩崩').id, target: 'center' });
    return { def: e.stages.def || 0, spd: e.stages.spd || 0, gain: sword() / before, events: r.events.join(' / ') };
  };
  const r = run();
  assert.deepStrictEqual([r.def, r.spd], [-2, 0]);
  assert.ok(r.gain > 1.1, `神秘之劍 ×${r.gain}`);
  const immune = run(e => { e.defDropImmune = true; });
  assert.deepStrictEqual([immune.def, immune.spd], [0, -2]);
  assert.match(immune.events, /防禦不會降低，當作抽到特防×2（隊上有人用得到）/);
});

t('隨機降能力：隊友的特殊招式看對手防禦時，主力的特防已經 −6 就改抽防禦', () => {
  const drop = onHit({ op: 'stat', who: 'target', randomStat: SEVEN, n: -1 });
  for (const [defStat, expected] of [['def', -1], [undefined, 0]]) {
    const r = rndAct([drop], { ally: {}, setup(st) {
      st.units[0].base.spa = 500;
      st.enemies.center.stages.spd = -6;
      const u = st.units[1];
      u.moves = [{ ...u.moves[0], cat: 'spec', defStat }];
      u.sync = { ...u.sync, cat: 'spec' };
    } });
    assert.strictEqual(r.e.stages.def || 0, expected, String(defStat));
  }
});

t('隨機降能力：另一項防禦看隊友的招式和拍組招式，雙攻相同也能判斷', () => {
  const drop = onHit({ op: 'stat', who: 'target', randomStat: SEVEN, n: -1 });
  for (const [move, sync, expected] of [['spec', 'phys', -1], ['phys', 'spec', -1], ['phys', 'phys', 0]]) {
    const r = rndAct([drop], { ally: {}, setup(st) {
      st.units[0].base.atk = 500;
      st.enemies.center.stages.def = -6;
      const mate = st.units[1];
      mate.base.atk = 175;
      mate.base.spa = move === 'phys' && sync === 'phys' ? 200 : 175;
      mate.moves = [{ ...rndMove, cat: move }];
      mate.sync = { ...mate.sync, cat: sync };
    } });
    assert.strictEqual(r.e.stages.spd || 0, expected);
  }
});

t('隨機提高全體相同能力：只套用並記錄未滿階的隊員', () => {
  const raise = onHit({ op: 'stat', who: 'allies', randomStat: SEVEN, sameStat: true, n: 1 });
  const r = rndAct([raise], { ally: {}, setup(st) {
    st.units[0].stages.atk = 6;
    st.units[1].name = '未滿階隊友';
  } });
  assert.deepStrictEqual([r.u.stages.atk, r.st.units[1].stages.atk], [6, 1]);
  assert.match(r.events, /未滿階隊友攻擊[+]1/);
  assert.doesNotMatch(r.events, /我方全體攻擊/);
});

t('隨機一種能力：當作最有利時一次一次決定，超過 −6 的部分流到下一個選項，每個對手各自看', () => {
  const speCond = { name: '對手速度下降時', power: [{ scope: 'move', value: 0.1, cond: { k: 'targetStatDown', stat: 'spe' } }] };
  const r = rndAct([onHit({ op: 'stat', who: 'target', randomStat: SEVEN, n: -1, times: 4 }), speCond], { setup: st => { st.units[0].base.spa = 500; st.enemies.center.stages.spd = -4; } });
  assert.deepStrictEqual([r.e.stages.spd, r.e.stages.spe], [-6, -1]);
  assert.match(r.events, /當作抽到特防×2、速度（隊伍條件用得到），其餘 1 次沒有對傷害有利的選項/);
  const all = rndAct([onHit({ op: 'stat', who: 'opps', randomStat: SEVEN, n: -1 })], { setup: st => { st.units[0].base.spa = 500; st.enemies.left.stages.spd = -6; } });
  assert.deepStrictEqual(['left', 'center', 'right'].map(p => all.st.enemies[p].stages.spd), [-6, -1, -1]);
  assert.match(all.events, new RegExp(all.st.enemies.left.mon + '特防已經 −6'));
});

t('隨機一種能力：當作最有利時，攻擊或特攻已經 +6，提高別的傷害也不會變高就不套用', () => {
  const r = rndAct([onHit({ op: 'stat', who: 'self', randomStat: SEVEN, n: 1 })], { setup: st => { st.units[0].stages.atk = 6; } });
  assert.deepStrictEqual(SEVEN.map(k => r.u.stages[k] || 0), [6, 0, 0, 0, 0, 0, 0]);
  assert.match(r.events, /攻擊已經 \+6，隨機抽選的效果沒有對傷害有利的選項/);
});

t('隨機一種能力：當作最有利時，照基礎能力選的那一項現在不會讓傷害變高，就改選會變得最高的', () => {
  const specialOnly = st => { toSpecial(st.units[0], 400); st.units[0].base.atk = 500; };
  const drop = rndAct([onHit({ op: 'stat', who: 'target', randomStat: SEVEN, n: -1 })], { setup: specialOnly });
  assert.deepStrictEqual(SEVEN.map(k => drop.e.stages[k] || 0), [0, 0, 0, -1, 0, 0, 0]);
  assert.match(drop.events, /隨機抽選，當作抽到特防( |$)/);
  // 防禦已經 −6 時先看隊伍條件最常用到的（這裡是速度），對傷害沒有幫助就一樣改選；紀錄也不寫「隊伍條件用得到」
  const heal = { name: '對手速度下降時回復', triggers: [1, 2].map(() => ({ on: 'afterAttackHit', cond: { k: 'targetStatDown', stat: 'spe' }, do: [{ op: 'healMaxHp', who: 'self', percent: 10 }] })) };
  const atkCond = { name: '對手攻擊下降時', power: [{ scope: 'move', value: 0.5, cond: { k: 'targetStatDown', stat: 'atk' } }] };
  const cond = rndAct([onHit({ op: 'stat', who: 'target', randomStat: SEVEN, n: -1 }), heal, atkCond], { setup: st => { st.units[0].base.atk = 500; st.enemies.center.stages.def = -6; } });
  assert.deepStrictEqual(SEVEN.map(k => cond.e.stages[k] || 0), [-1, -6, 0, 0, 0, 0, 0]);
  assert.match(cond.events, /防禦已經 −6，當作抽到攻擊( |$)/);
  // 每一次都重新選：對手防禦下降的條件成立以後，再降防禦就沒有幫助，不等降滿就改降特防
  const defCond = { name: '對手防禦下降時', power: [{ scope: 'moveAndSync', value: 3, cond: { k: 'targetStatDown', stat: 'def' } }] };
  const again = rndAct([onHit({ op: 'stat', who: 'target', randomStat: SEVEN, n: -1, times: 3 }), defCond], { setup: specialOnly });
  assert.deepStrictEqual(SEVEN.map(k => again.e.stages[k] || 0), [0, -1, 0, -2, 0, 0, 0]);
  // 中央那一隻被這一招打倒了，照還在場的對手算
  const raise = rndAct([onHit({ op: 'stat', who: 'self', randomStat: SEVEN, n: 1 })], { setup: st => { specialOnly(st); st.enemies.center.hp = 1; } });
  assert.deepStrictEqual([raise.e.ko, SEVEN.map(k => raise.u.stages[k] || 0)], [true, [0, 0, 1, 0, 0, 0, 0]]);
  // 降防禦、提高攻擊有幫助就不改，就算隊友的特殊招式會變高更多
  const mate = effect => rndAct([onHit({ op: 'stat', randomStat: SEVEN, sameStat: true, ...effect })], { ally: {}, setup(st) {
    st.units[0].base.atk = 200;
    toSpecial(st.units[1], 190);
    st.units[1].moves[0].power = 200;
  } });
  assert.deepStrictEqual(Object.values(mate({ who: 'opps', n: -1 }).st.enemies).map(e => [e.stages.def || 0, e.stages.spd || 0]), [[-1, 0], [-1, 0], [-1, 0]]);
  assert.deepStrictEqual(mate({ who: 'allies', n: 1 }).st.units.slice(0, 2).map(u => [u.stages.atk, u.stages.spa]), [[1, 0], [1, 0]]);
});

t('隨機一種能力：當作最有利時，能力升降的總階數會提高威力就繼續抽別項', () => {
  const sync = (who, setup) => st => { st.units[0].sync = { ...st.units[0].sync, syncByTotalStages: who }; setup(st); };
  const drop = rndAct([onHit({ op: 'stat', who: 'target', randomStat: SEVEN, n: -2, times: 2 })], { setup: sync('enemy', st => { st.units[0].base.atk = 500; st.enemies.center.stages.def = -4; }) });
  assert.deepStrictEqual(SEVEN.map(k => drop.e.stages[k] || 0), [-2, -6, 0, 0, 0, 0, 0]);
  assert.match(drop.events, /當作抽到防禦、攻擊( |$)/);
  // 「降低階段會變成２倍」的一次降 2 階，也是一次就到 −6
  const twice = rndAct([onHit({ op: 'stat', who: 'target', randomStat: SEVEN, n: -1, times: 2 }), { name: '能力下降效果２倍', doublesFoeDrops: true }], { setup: sync('enemy', st => { st.units[0].base.atk = 500; st.enemies.center.stages.def = -4; }) });
  assert.deepStrictEqual(SEVEN.map(k => twice.e.stages[k] || 0), [-2, -6, 0, 0, 0, 0, 0]);
  // 攻擊從 −5 只能再降 1 階，特攻可以降 2 階；依照命中率降低的階段發揮相同次數時，一次一次選
  for (const [stages, ef, expected] of [
    [{ def: -6, atk: -5 }, { n: -2 }, [-5, -6, -2, 0, 0, 0, 0]],
    [{ def: -4, acc: -4 }, { byTargetDrop: { stat: 'acc', amounts: [0, -1, -2, -3, -4, -5, -6] } }, [-2, -6, 0, 0, 0, -4, 0]],
  ]) {
    const r = rndAct([onHit({ op: 'stat', who: 'target', randomStat: SEVEN, ...ef })], { setup: sync('enemy', st => { st.units[0].base.atk = 500; Object.assign(st.enemies.center.stages, stages); }) });
    assert.deepStrictEqual(SEVEN.map(k => r.e.stages[k] || 0), expected);
  }
  // 我方最多 +6：防禦只能再加 1 階，特攻可以加 2 階；攻擊已經 +6，吸收攻擊也不會變多
  for (const [times, extra] of [[2, []], [1, [{ name: '自身能力提升效果２倍', doublesOwnRaises: true }]]]) {
    const raise = rndAct([onHit({ op: 'stat', who: 'self', randomStat: SEVEN, n: 1, times }), ...extra], { setup: sync('self', st => { st.units[0].base.atk = 500; Object.assign(st.units[0].stages, { atk: 6, def: 5 }); }) });
    assert.deepStrictEqual(SEVEN.map(k => raise.u.stages[k] || 0), [6, 5, 2, 0, 0, 0, 0]);
    assert.match(raise.events, /攻擊已經 \+6，當作抽到特攻( |$)/);
  }
  // 每一種能力都會試
  for (const stat of ['spd', 'spe', 'acc', 'eva']) {
    const down = rndAct([onHit({ op: 'stat', who: 'target', randomStat: ['def', stat], n: -1 })], { setup: sync('enemy', st => { st.units[0].base.atk = 500; st.enemies.center.stages.def = -6; }) });
    const up = rndAct([onHit({ op: 'stat', who: 'self', randomStat: ['atk', stat], n: 1 })], { setup: sync('self', st => { st.units[0].base.atk = 500; st.units[0].stages.atk = 6; }) });
    assert.deepStrictEqual([down.e.stages[stat], up.u.stages[stat]], [-1, 1], stat);
  }
  const steal = rndAct([onHit({ op: 'stat', who: 'target', randomStat: SEVEN.slice(0, 5), n: -2, gain: 'self' })], { setup: sync('self', st => { st.units[0].base.atk = 500; st.units[0].stages.atk = 6; st.enemies.center.stages.def = -6; }) });
  assert.deepStrictEqual(SEVEN.map(k => steal.u.stages[k] || 0), [6, 0, 2, 0, 0, 0, 0]);
});

t('隨機一種能力：當作最有利時，等量提高我方的也算進傷害', () => {
  // 只有一組的攻擊夠高：自己（已經 +5，只能再加 1 階）、隊友
  for (const [gain, atk] of [['self', [6, 0]], ['allies', [2, 2]]]) {
    const r = rndAct([onHit({ op: 'stat', who: 'target', randomStat: SEVEN.slice(0, 5), n: -2, gain })], { ally: {}, setup(st) {
      const [me, mate] = st.units;
      (gain === 'self' ? me : mate).base.atk = 500;
      if (gain === 'self') me.stages.atk = 5;
      st.enemies.center.stages.def = -6;
    } });
    assert.deepStrictEqual([SEVEN.map(k => r.e.stages[k] || 0), r.st.units.filter(Boolean).map(u => u.stages.atk)], [[-2, -6, 0, 0, 0, 0, 0], atk]);
  }
  // 只看打被降低的那一隻的傷害：特攻提高 1 階打另外兩隻（防禦 +6）比攻擊好，打中央那一隻是攻擊好
  const center = rndAct([onHit({ op: 'stat', who: 'opps', randomStat: SEVEN.slice(0, 5), n: -1, gain: 'allies' })], { ally: {}, setup(st) {
    st.units[0].base.atk = 500;
    toSpecial(st.units[1], 450);
    Object.assign(st.enemies.center.stages, { def: -6, spd: -6 });
    for (const p of ['left', 'right']) st.enemies[p].stages.def = 6;
  } });
  assert.deepStrictEqual(SEVEN.map(k => center.e.stages[k] || 0), [-1, -6, 0, -6, 0, 0, 0]);
});

t('隨機一種能力：當作最有利時，大家提高相同能力就看全隊的傷害，各自提高時紀錄寫是哪一組', () => {
  // 主力的基礎攻擊最高，但只有特殊招式；另一組打物理，所以提高攻擊有幫助
  for (const special of [0, 1]) {
    const r = rndAct([onHit({ op: 'stat', who: 'allies', randomStat: SEVEN, n: 1, sameStat: true })], { ally: {}, setup(st) {
      toSpecial(st.units[special], 100);
      st.units[special].base.atk = 500;
      st.units[1 - special].base.atk = 400;
    } });
    assert.deepStrictEqual(r.st.units.filter(Boolean).map(u => [u.stages.atk, u.stages.spa]), [[1, 0], [1, 0]]);
  }
  const each = rndAct([onHit({ op: 'stat', who: 'allies', randomStat: SEVEN, n: 1 })], { ally: {}, setup(st) {
    const mate = st.units[1];
    mate.name = '隊友';
    mate.base.atk = 500;
    mate.stages.atk = 6;
    mate.sync = { ...mate.sync, syncByTotalStages: 'self' };
  } });
  assert.match(each.events, /隨機抽選，隊友攻擊已經 \+6，當作抽到防禦( |$)/);
});

t('隨機一種能力：當作最有利時照沒擊中要害比，才看得出降低對手提高過的能力、補回自己降低的能力有幫助', () => {
  // 要害會無視對手提高和自己降低的能力：必定擊中要害的話，特防 +2 → +1、攻擊 −2 → −1 現在的傷害都不變，繼續升降下去才會變高
  const crit = { name: '必定擊中要害', alwaysCritScope: 'moveAndSync' };
  const atkCond = { name: '對手攻擊下降時', power: [{ scope: 'move', value: 0.1, cond: { k: 'targetStatDown', stat: 'atk' } }] };
  const drop = rndAct([onHit({ op: 'stat', who: 'target', randomStat: SEVEN, n: -1, times: 4 }), crit, atkCond], { setup: st => { toSpecial(st.units[0], 500); st.enemies.center.stages.spd = 2; } });
  assert.deepStrictEqual(SEVEN.map(k => drop.e.stages[k] || 0), [0, 0, 0, -2, 0, 0, 0]);
  const raise = rndAct([onHit({ op: 'stat', who: 'self', randomStat: SEVEN, n: 1 }), crit], { setup(st) {
    const u = st.units[0];
    u.base.atk = 500;
    u.stages.atk = -2;
    u.sync = { ...u.sync, syncByTotalStages: 'self' };
  } });
  assert.deepStrictEqual(SEVEN.map(k => raise.u.stages[k] || 0), [-1, 0, 0, 0, 0, 0, 0]);
});

t('隨機一種能力：當作最有利時，規則讓傷害都是 0 就照原本的規則選', () => {
  // 規則 B：對手還沒有異常、妨害狀態，每一種都是 0，分不出高低
  const speCond = { name: '對手速度下降時', power: [{ scope: 'move', value: 0.1, cond: { k: 'targetStatDown', stat: 'spe' } }] };
  for (const [extra, spd, expected] of [[[], 0, [0, -1, 0]], [[], -6, [-1, -6, 0]], [[speCond], -6, [0, -6, -1]]]) {
    const r = rndAct([onHit({ op: 'stat', who: 'target', randomStat: SEVEN, n: -1 }), ...extra], { ally: {}, setup(st) {
      st.rules.add('B');
      toSpecial(st.units[0], 500);
      st.units[1].base.atk = 400;
      st.enemies.center.stages.spd = spd;
    } });
    assert.deepStrictEqual(['def', 'spd', 'spe'].map(k => r.e.stages[k] || 0), expected);
  }
});

t('隨機一種能力：有機率的效果先看機率設定，沒發生就不抽', () => {
  const r = rndAct([onHit({ op: 'stat', who: 'target', randomStat: SEVEN, n: -1, chance: 0.5 })]);
  assert.strictEqual(r.e.stages.def || 0, 0);
  assert.match(r.events, /50% 機率的效果，假設沒有發生/);
});

t('隨機妨害狀態：當作最有利時，選隊伍條件用得到的那一種，沒有就選混亂', () => {
  const ef = onHit({ op: 'status', who: 'target', randomKind: ['flinch', 'confusion', 'trap'] });
  const kinds = (extra, cfg) => Object.keys(rndAct([ef].concat(extra || []), { config: cfg }).e.status);
  assert.deepStrictEqual(kinds([], { randomAssume: 'skip' }), []);
  assert.deepStrictEqual(kinds(), ['confusion']);
  assert.deepStrictEqual(kinds([{ name: '對手束縛時', power: [{ scope: 'move', value: 0.1, cond: { k: 'targetStatusKind', kind: 'trap' } }] }]), ['trap']);
  assert.deepStrictEqual(kinds([{ name: '對手畏縮時', power: [{ scope: 'move', value: 0.1, cond: 'targetFlinched' }] }]), ['flinch']);
});

t('隨機狀態：當作最有利時比較全隊招式的傷害，不是只數有幾個條件用得到', () => {
  const when = (kind, value) => ({ name: `對手${kind}時`, power: [{ scope: 'moveAndSync', value, cond: { k: 'targetStatusKind', kind } }] });
  const ef = onHit({ op: 'status', who: 'opps', randomKind: ['flinch', 'confusion', 'trap'] });
  const r = rndAct([ef, when('flinch', 0.1), when('flinch', 0.1), when('trap', 0.5)], { setup: st => { st.units[0].base.atk = 500; } });
  assert.deepStrictEqual(Object.values(r.st.enemies).map(e => Object.keys(e.status)), [['trap'], ['trap'], ['trap']]);
  // 對手原本的狀態留著
  const kept = rndAct([ef, when('flinch', 0.1), when('flinch', 0.1), when('trap', 0.5), when('confusion', 0.5)], { setup(st) {
    st.units[0].base.atk = 500;
    for (const e of Object.values(st.enemies)) e.status.confusion = { until: Infinity, acts: Infinity };
  } });
  assert.deepStrictEqual(Object.values(kept.st.enemies).map(e => Object.keys(e.status)), [['confusion', 'trap'], ['confusion', 'trap'], ['confusion', 'trap']]);
  // 只有一隻陷入得了的那一種，比不上三隻都會陷入的
  for (const [few, many] of [['trap', 'flinch'], ['flinch', 'trap']]) {
    const three = rndAct([ef, when(few, 0.5), when(many, 0.3)], { setup(st) {
      st.units[0].base.atk = 500;
      for (const p of ['left', 'right']) st.enemies[p].statusImmune.add(few);
    } });
    assert.deepStrictEqual(Object.values(three.st.enemies).map(e => Object.keys(e.status)), [[many], [many], [many]]);
  }
  // 規則 B：沒有異常、妨害狀態的對手不受傷害，所以三隻都陷入哪一種都比一隻被束縛好；一樣好就照原本的順序選混亂
  const rule = rndAct([ef, when('trap', 0.5)], { setup(st) {
    st.units[0].base.atk = 500;
    st.rules.add('B');
    for (const p of ['left', 'right']) st.enemies[p].statusImmune.add('trap');
  } });
  assert.deepStrictEqual(Object.values(rule.st.enemies).map(e => Object.keys(e.status)), [['confusion'], ['confusion'], ['confusion']]);
});

t('隨機狀態：當作最有利時，揮指、換型態才有威力的招式和有機率的威力加成也算進傷害', () => {
  // 自己的招式看對手畏縮，隊友的看束縛
  const when = kind => ({ name: `對手${kind}時`, power: [{ scope: 'move', value: 0.5, cond: { k: 'targetStatusKind', kind } }] });
  const kind = (move, { atk = 300, syncBuff = 0, chanceAssume = 'skip' } = {}) => Object.keys(rndAct([onHit({ op: 'status', who: 'target', randomKind: ['flinch', 'trap'] }), when('flinch')], {
    ally: { passives: [when('trap')] }, config: { chanceAssume }, setup(st) {
      const [me, mate] = st.units;
      st.syncBuff = syncBuff;
      me.base.atk = 200;
      Object.assign(mate, { mega: true, moves: [move] });
      mate.base.atk = atk;
    } }).e.status)[0];
  // 揮指和超級進化後才是攻擊招式的道具，在資料裡都是威力 0；揮指當作抽到傷害最高的那一招
  const status = { ...rndMove, cat: 'status', power: 0 };
  assert.deepStrictEqual([kind(status), kind({ ...status, id: 118 })], ['flinch', 'trap']);
  // 只算最高的那一招，不是加總：揮指抽得到的特殊招式比較多，但攻擊比特攻高三成時，最高的是物理的鐵尾
  const byCat = (kind, cat) => ({ name: `對手${kind}時${cat}`, power: [{ scope: 'move', value: 0.5, cat, cond: { k: 'targetStatusKind', kind } }] });
  const strongest = rndAct([onHit({ op: 'status', who: 'target', randomKind: ['flinch', 'trap'] })], { ally: { passives: [byCat('flinch', 'spec'), byCat('trap', 'phys')] }, setup(st) {
    st.units[1].moves = [{ ...status, id: 118 }];
    Object.assign(st.units[1].base, { atk: 520, spa: 400 });
  } });
  assert.deepStrictEqual(Object.keys(strongest.e.status), ['trap']);
  // 那個道具（小遙（2021春季）的飛膝踢）要當作寶可夢招式算，和自己的招式一樣吃得到氣魄
  const form = { ...status, group: 'item', overrideIf: { cond: 'mega', set: { group: 'move', cat: 'phys', power: 10 } } };
  assert.deepStrictEqual([0, 4].map(syncBuff => kind(form, { atk: 240, syncBuff })), ['trap', 'trap']);
  // 50% 機率威力變成 3 倍：照「有機率的追加效果」的設定
  const bonus = { ...rndMove, chanceBonus: { chance: 0.5, powerMult: 3 } };
  assert.deepStrictEqual(['skip', 'apply'].map(chanceAssume => kind(bonus, { atk: 150, chanceAssume })), ['flinch', 'trap']);
});

t('隨機異常狀態：當作最有利時跳過對手免疫的，照隊伍條件，沒有就取清單第一個', () => {
  // 夏伯的對手是火屬性，不會灼傷
  const ef = onHit({ op: 'status', who: 'target', randomKind: ['burn', 'paralysis', 'poison', 'freeze'] });
  const kinds = extra => Object.keys(rndAct([ef].concat(extra || [])).e.status);
  assert.deepStrictEqual(kinds(), ['paralysis']);
  assert.deepStrictEqual(kinds([{ name: '對手冰凍時', power: [{ scope: 'move', value: 0.1, cond: { k: 'targetStatusKind', kind: 'freeze' } }] }]), ['freeze']);
  assert.deepStrictEqual(kinds([{ name: '自己冰凍時', power: [{ scope: 'move', value: 0.1, cond: { k: 'selfStatusKind', kind: 'freeze' } }] }]), ['paralysis']);   // 看自己的條件和對手無關
  // 「對手沒有冰凍就會失敗」的招式也算隊伍條件：管整招，有幾個效果就算幾次（最少一次）
  const down = { op: 'stat', who: 'hitTargets', stat: 'def', n: -1 }, poisoned = { on: 'afterSync', if: { k: 'targetStatusKind', kind: 'poison' }, do: [down] };
  const withFailing = (over, poison) => Object.keys(rndAct([ef, { name: '對手中毒時', triggers: Array(poison).fill(poisoned) }], { setup: st => {
    st.units[0].moves.push({ id: 99, name: '測試', group: 'move', type: 'normal', cat: 'status', power: 0, target: 'opp1', failsUnless: { k: 'targetStatusKind', kind: 'freeze' }, failsLabel: '對手沒有冰凍', ...over });
  } }).e.status).join();
  assert.deepStrictEqual([withFailing({}, 0), withFailing({}, 1), withFailing({ onUse: [down], onHit: [down, down] }, 2), withFailing({ onUse: [down], onHit: [down, down] }, 3)], ['freeze', 'poison', 'freeze', 'poison']);   // 一樣多時中毒排在前面
});

t('隨機物理或特殊增強：當作最有利時照隊伍主力', () => {
  const ef = onHit({ op: 'upNext', who: 'self', randomCat: ['phys', 'spec'], n: 1 });
  const up = r => [r.u.upNext.phys || 0, r.u.upNext.spec || 0];
  assert.deepStrictEqual(up(rndAct([ef], { config: { randomAssume: 'skip' } })), [0, 0]);
  assert.deepStrictEqual(up(rndAct([ef])), [1, 0]);
  assert.deepStrictEqual(up(rndAct([ef], { setup: st => { st.units[0].base.spa = 500; } })), [0, 1]);
});

t('隨機狀態：當作最有利時跳過對手已經有的狀態，都有了就不套用', () => {
  const has = (...ks) => st => { for (const k of ks) st.enemies.center.status[k] = { until: Infinity, acts: Infinity }; };
  const ef = onHit({ op: 'status', who: 'target', randomKind: ['flinch', 'confusion', 'trap'] });
  assert.deepStrictEqual(Object.keys(rndAct([ef], { setup: has('confusion') }).e.status).sort(), ['confusion', 'flinch']);
  const full = rndAct([ef], { setup: has('confusion', 'flinch', 'trap') });
  assert.match(full.events, /對手都不會再陷入畏縮、混亂、束縛，隨機抽選的效果沒有對傷害有利的選項/);
  // 已經有異常狀態就不會再中別的異常
  const ail = rndAct([onHit({ op: 'status', who: 'target', randomKind: ['paralysis', 'freeze'] })], { setup: has('poison') });
  assert.deepStrictEqual(Object.keys(ail.e.status), ['poison']);
  assert.match(ail.events, /對手都不會再陷入麻痺、冰凍/);
});

t('隨機追加效果清單：預設當作沒發生；當作最有利時用資料標的那一組', () => {
  const ef = onHit({ op: 'randomOne', of: [[{ op: 'stat', who: 'self', stat: 'eva', n: 2 }], [{ op: 'upNext', who: 'self', cat: 'phys', n: 2 }]], best: 1 });
  const skip = rndAct([ef], { config: { randomAssume: 'skip' } });
  assert.deepStrictEqual([skip.u.stages.eva, skip.u.upNext.phys], [0, 0]);
  const best = rndAct([ef]);
  assert.deepStrictEqual([best.u.stages.eva, best.u.upNext.phys], [0, 2]);
  assert.match(best.events, /隨機抽選，當作抽到對傷害最有利的「自己下次物理招式威力增強\+2」/);
});

t('真的隨機抽：同一個種子結果相同，換種子會抽到不同能力；發揮Ｎ次每次各自抽', () => {
  const cfg = seed => ({ config: { randomAssume: 'roll', randomSeed: seed } });
  const drops = (r) => SEVEN.map(k => r.e.stages[k] || 0);
  const one = [onHit({ op: 'stat', who: 'target', randomStat: SEVEN, n: -1 })];
  assert.deepStrictEqual(drops(rndAct(one, cfg(7))), drops(rndAct(one, cfg(7))));
  const seen = new Set();
  for (let seed = 1; seed <= 40; seed++) {
    const r = rndAct(one, cfg(seed)), d = drops(r);
    assert.strictEqual(d.reduce((a, b) => a + b, 0), -1);
    seen.add(d.indexOf(-1));
    assert.match(r.events, /隨機抽選，.*擲骰抽到/);
  }
  assert.ok(seen.size >= 5, `40 個種子只抽到 ${seen.size} 種能力`);
  const three = rndAct([onHit({ op: 'stat', who: 'target', randomStat: SEVEN, n: -1, times: 3 })], cfg(3));
  assert.strictEqual(drops(three).reduce((a, b) => a + b, 0), -3);
});

// 說明寫「（降低全體的相同能力。）」：同一次所有對手降同一種
const foeDrops = st => Object.values(st.enemies).map(e => SEVEN.map(k => e.stages[k] || 0));
const dropAll = (extra, who = 'opps') => onHit({ op: 'stat', who, randomStat: SEVEN, n: -1, sameStat: true, ...extra });

t('隨機降全體相同能力：擲骰時所有對手抽到同一種，發揮Ｎ次每次各自抽；沒有寫相同能力就各自抽', () => {
  const cfg = seed => ({ config: { randomAssume: 'roll', randomSeed: seed } });
  const seen = new Set();
  let apart = 0;
  for (let seed = 1; seed <= 40; seed++) {
    const r = rndAct([dropAll({ times: 2 })], cfg(seed)), [a, b, c] = foeDrops(r.st);
    assert.deepStrictEqual([b, c], [a, a], `種子 ${seed}`);
    assert.strictEqual(a.reduce((x, y) => x + y, 0), -2);
    assert.strictEqual(r.events.match(/擲骰抽到/g).length, 1);
    seen.add(String(a));
    const [x, y, z] = foeDrops(rndAct([dropAll({ sameStat: false })], cfg(seed)).st);
    if (String(x) !== String(y) || String(y) !== String(z)) apart++;
  }
  assert.ok(seen.size > 7, `只抽到 ${seen.size} 種組合`);   // 超過 7 種代表兩次有抽到不同能力
  assert.ok(apart > 20, `${apart} 次各自不同`);
});

t('隨機降全體相同能力：當作最有利時所有對手選同一種，有一個對手還能降就算能降', () => {
  const stats = (r, k) => Object.values(r.st.enemies).map(e => e.stages[k] || 0);
  const spec = f => ({ setup: st => { st.units[0].base.spa = 500; f?.(Object.values(st.enemies), st); } });
  // 有一個對手的特防已經 −6：其他對手還能降，大家照樣是特防
  const one = rndAct([dropAll()], spec(([e]) => { e.stages.spd = -6; }));
  assert.deepStrictEqual([stats(one, 'spd'), stats(one, 'def')], [[-6, -1, -1], [0, 0, 0]]);
  assert.strictEqual(one.events.match(/當作抽到/g).length, 1);
  assert.match(one.events, /隨機抽選，當作抽到特防( |$)/);
  assert.strictEqual(one.events.match(/對手特防-1/g).length, 1);   // 一次降全體，動畫只算一次
  // 打單體的招式只降打到的那一個
  assert.deepStrictEqual(stats(rndAct([dropAll({}, 'hitTargets')]), 'def').filter(Boolean), [-1]);
  // 大家的特防都 −6：改抽隊伍條件用得到、還有對手沒被降的速度
  const speCond = { name: '對手速度下降時', power: [{ scope: 'move', value: 0.1, cond: { k: 'targetStatDown', stat: 'spe' } }] };
  const full = foes => foes.forEach(e => { e.stages.spd = -6; });
  const next = rndAct([dropAll(), speCond], spec(foes => { full(foes); foes[0].stages.spe = -1; }));
  assert.deepStrictEqual(stats(next, 'spe'), [-2, -1, -1]);
  assert.match(next.events, /特防已經 −6，當作抽到速度（隊伍條件用得到）/);
  // 大家都已經降過速度：沒有對傷害有利的選項
  const none = rndAct([dropAll(), speCond], spec(foes => { full(foes); foes.forEach(e => { e.stages.spe = -1; }); }));
  assert.deepStrictEqual(stats(none, 'spe'), [-1, -1, -1]);
  assert.match(none.events, /特防已經 −6，隨機抽選的效果沒有對傷害有利的選項/);
  // 發揮Ｎ次：最有餘裕的對手也到 −6 之後，剩下的次數才改抽別的
  const times = rndAct([dropAll({ times: 3 }), speCond], spec(([a, b, c]) => { a.stages.spd = -6; b.stages.spd = -5; c.stages.spd = -4; }));
  assert.deepStrictEqual([stats(times, 'spd'), stats(times, 'spe')], [[-6, -6, -6], [-1, -1, -1]]);
  assert.match(times.events, /當作抽到特防×2、速度（隊伍條件用得到）/);
  // 防禦不會降低的館主
  assert.match(rndAct([dropAll()], { leader: 'brock' }).events, /防禦不會降低，隨機抽選的效果沒有對傷害有利的選項/);
});

t('隨機降對手能力：對手已經全部倒下時不抽，也不寫紀錄', () => {
  for (const randomAssume of ['best', 'roll']) for (const sameStat of [true, false]) {
    const r = rndAct([dropAll({ sameStat }, 'hitTargets')], { config: { randomAssume }, setup: st => { st.units[0].base.atk = 500; st.enemies.center.hp = 1; } });
    assert.ok(r.e.ko);
    assert.strictEqual(r.st.rolls || 0, 0);
    assert.doesNotMatch(r.events, /隨機抽選|擲骰抽到/);
  }
});

t('說明寫「相同能力」的隨機能力效果都有 sameStat，沒有寫的都沒有', () => {
  const wrong = [], seen = new Set();
  for (const f of require('fs').readdirSync(path.join(__dirname, '../data/pairs')).filter(x => /^\d+\.js$/.test(x))) {
    const p = realPair(f.slice(0, -3));
    const walk = (x, desc) => {
      if (!x || typeof x !== 'object') return;
      const d = typeof x.desc === 'string' ? x.desc : desc;
      if (x.randomStat) {
        if (x.sameStat) seen.add(f.slice(0, -3));
        if (/相同能力/.test(d) !== !!x.sameStat) wrong.push(`${f} ${d}`);
      }
      for (const v of Object.values(x)) walk(v, d);
    };
    walk(p, '');
  }
  assert.deepStrictEqual(wrong, []);
  for (const id of ['10002900000', '10335000000', '10337000000', '10357000000']) assert.ok(seen.has(id), id);
});

t('真的隨機抽：隨機狀態、物理或特殊、追加效果清單都會抽', () => {
  const cfg = seed => ({ config: { randomAssume: 'roll', randomSeed: seed } });
  const kinds = new Set(), cats = new Set(), groups = new Set();
  for (let seed = 1; seed <= 30; seed++) {
    Object.keys(rndAct([onHit({ op: 'status', who: 'target', randomKind: ['flinch', 'confusion', 'trap'] })], cfg(seed)).e.status).forEach(k => kinds.add(k));
    const u = rndAct([onHit({ op: 'upNext', who: 'self', randomCat: ['phys', 'spec'], n: 1 })], cfg(seed)).u;
    cats.add(u.upNext.phys ? 'phys' : 'spec');
    const g = rndAct([onHit({ op: 'randomOne', of: [[{ op: 'stat', who: 'self', stat: 'eva', n: 1 }], [{ op: 'upNext', who: 'self', cat: 'phys', n: 1 }]], best: 1 })], cfg(seed)).u;
    groups.add(g.stages.eva ? 0 : 1);
  }
  assert.deepStrictEqual([kinds.size, cats.size, groups.size], [3, 2, 2]);
});

t('真的隨機抽：追加效果清單有寫 odds 時照機率抽，比重不用剛好 100', () => {
  const count = odds => {
    const n = [0, 0, 0];
    for (let randomSeed = 1; randomSeed <= 1000; randomSeed++) {
      const { u } = rndAct([onHit({ op: 'randomOne', odds, best: 0, of: ['spa', 'spd', 'spe'].map(stat => [{ op: 'stat', who: 'self', stat, n: 1 }]) })], { config: { randomAssume: 'roll', randomSeed } });
      n[['spa', 'spd', 'spe'].findIndex(k => u.stages[k])]++;
    }
    return n;
  };
  assert.deepStrictEqual([count([0, 1, 0]), count([0, 0, 1])], [[0, 1000, 0], [0, 0, 1000]]);
  const n = count([6, 3, 1]);
  assert.ok([600, 300, 100].every((want, i) => Math.abs(n[i] - want) < 60), n.join());
});

t('有機率的效果擲骰：有時發生有時沒有，提示寫出擲骰結果', () => {
  const cfg = seed => ({ config: { chanceAssume: 'roll', randomSeed: seed } });
  let yes = 0, no = 0;
  for (let seed = 1; seed <= 40; seed++) {
    const r = rndAct([onHit({ op: 'stat', who: 'target', stat: 'def', n: -1, chance: 0.5 }, { op: 'status', who: 'target', kind: 'confusion', chance: 0.5 })], cfg(seed));
    if (r.e.stages.def) yes++; else no++;
    assert.match(r.events, /50% 機率的效果，擲骰(發生了|沒有發生)/);
    assert.match(r.events, /混亂機率 50%，擲骰(發生了|沒有發生)/);
  }
  assert.ok(yes > 5 && no > 5, `發生 ${yes} 次、沒發生 ${no} 次`);
});

t('擲骰只給傷害計算頁：設定清單不列出 roll，沒給種子時結果也固定', () => {
  const opts = key => E.CONFIG_META.find(m => m.key === key).options.map(o => o[0]);
  assert.deepStrictEqual([opts('chanceAssume'), opts('randomAssume')], [['skip', 'apply'], ['skip', 'best']]);
  const drawn = () => rndAct([onHit({ op: 'stat', who: 'target', randomStat: SEVEN, n: -1 })], { config: { randomAssume: 'roll' } }).events;
  assert.strictEqual(drawn(), drawn());
});

t('隨機抽選：赤紅石盤「攻擊時能力下降９」、越橘「出奇一擊・正」照設定', () => {
  const run = (id, cells, act, randomAssume) => {
    const pair = require(`../data/pairs/${id}.js`);
    const st = battle(pair, {
      leader: 'blaine',
      team: [{ pairId: pair.id, level: 150, moveLevel: 5, grid: cells }, null, null],
      pairs: { [pair.id]: pair },
      config: { enemyMode: 'actions', enemyEvery: Infinity, foeActs: false, gaugeStart: 6, randomAssume },
    });
    E.act(st, Object.assign({ slot: 0, target: 'center' }, act));
    return st;
  };
  const drop = mode => { const e = run('10000800001', [1000080114], { kind: 'move', moveId: 75 }, mode).enemies.center; return (e.stages.def || 0) + (e.stages.spd || 0); };
  assert.deepStrictEqual([drop('skip'), drop('best')], [0, -1]);
  const surprise = mode => run('10048800001', [], { kind: 'move', moveId: 6131 }, mode).units[0].upNext.phys || 0;
  assert.deepStrictEqual([surprise('skip'), surprise('best')], [0, 2]);
});

// ───── 對手沒有處於提高狀態的能力 ─────
// 隊伍只有這一對；cells 是要開的石盤，sa 是超覺醒
function notRaisedBattle(id, cells = [], sa = 0, config) {
  const pair = realPair(id);
  return battle(pair, {
    leader: 'blaine',
    team: [{ pairId: id, level: 150, moveLevel: 5, sa, grid: cells }, null, null],
    pairs: { [id]: pair },
    config: { enemyMode: 'actions', enemyEvery: Infinity, foeActs: false, gaugeStart: 6, ...config },
  });
}
const attackOf = st => st.units[0].moves.find(m => m.group === 'move' && m.power > 0 && !m.requires);
const breakdown = (st, move) => { const l = Object.fromEntries(E.calcDamage(st, st.units[0], move, 'center', { forceCrit: false }).lines); return `${l['威力加算區']} / ${l['招式條件'] || ''}`; };

t('對手沒有提高的能力：威力加成只看目標現在有沒有正的能力階級', () => {
  const cases = [
    ['10012100000', [], 0, 'move', '對手非能力上昇時威力提升９ +90%'],
    ['10012100000', [], 5, 'move', '潛影戰士 +20%'],
    ['10012100000', [1001210042], 0, 'move', '對手非能力上昇時威力提升３ +30%'],
    ['10012100000', [], 0, 'sync', '對手沒有提高的能力 ×2'],
    ['10044400000', [1004440014], 0, 'move', '對手非能力上昇時威力提升５ +50%'],
    ['10066010000', [], 5, 'move', '重視牽絆的王 +30%、重視牽絆的王 +20%'],
    ['10066010000', [], 0, 'sync', '對手沒有提高的能力 ×2'],
    ['10129400000', [1012940024], 0, 'move', '對手非能力上昇時威力提升３ +30%'],
    ['10129400000', [1012940045], 0, 'sync', '對手能力非提升時拍組招式↑９ +90%'],
    ['10143000000', [1014300035], 0, 'sync', '對手能力非提升時拍組招式↑５ +50%'],
    ['10273000000', [1027300020], 0, 'move', '對手非能力上昇時威力提升３ +30%'],
  ];
  for (const [id, cells, sa, kind, label] of cases) {
    const st = notRaisedBattle(id, cells, sa), e = st.enemies.center;
    const move = kind === 'sync' ? st.units[0].sync : attackOf(st);
    for (const [stages, on] of [[{ def: 0, spd: 0 }, true], [{ def: -2, spd: 0 }, true], [{ def: 0, spd: 1 }, false], [{ def: -2, spd: 1 }, false]]) {
      e.stages = { ...stages };
      assert.strictEqual(breakdown(st, move).includes(label), on, `${id} ${label} ${JSON.stringify(stages)}：${breakdown(st, move)}`);
    }
  }
});

t('對手沒有提高的能力：攻擊成功時的效果在對手能力提高時不發動', () => {
  // 暗影偷盜（打之前奪走）、清除之煙（打中後重設）會先讓對手提高的能力回到初始狀態，條件一定成立：這裡用別的攻擊
  const plainAttack = st => st.units[0].moves.find(m => m.group === 'move' && m.power > 0 && !m.requires && !m.beforeHit && !m.onHit?.some(e => e.op === 'resetRaises'));
  const run = (id, cells, spd, config) => {
    const st = notRaisedBattle(id, cells, 0, config);
    st.enemies.center.stages.spd = spd;
    st.enemies.center.statusImmune.clear();
    useMove(st, plainAttack(st).id);
    return st;
  };
  const apply = { chanceAssume: 'apply' };
  for (const [id, cell, read, config] of [
    ['10012100000', 1001210050, st => st.units[0].upNext.phys],
    ['10066010000', 1006601050, st => st.units[0].freeNext],
    ['10129400000', 1012940025, st => 'flinch' in st.enemies.center.status, apply],
    ['10143000000', 1014300036, st => st.units[0].freeNext, apply],
  ]) {
    assert.deepStrictEqual([run(id, [cell], 0, config), run(id, [cell], 3, config)].map(st => !!read(st)), [true, false], `${id} ${cell}`);
  }
  // 希嘉娜（怪盜）的是主被動
  assert.deepStrictEqual([0, 3].map(spd => !!run('10129400000', [], spd).units[0].freeNext), [true, false]);
});

// ───── 隨機階段（從Ｎ～Ｍ提高任一階段）、二選一 ─────
t('米可利「怪炎驚爆大頭」：命中全體只抽一次，依各階機率增強下一招', () => {
  const use = (randomAssume, roll, miss = false) => {
    const st = fxBattle('10127400000', { config: { randomAssume } });
    for (const e of Object.values(st.enemies)) e.hp = e.maxHp = 1e9;
    const act = (moveId, miss = false) => {
      st.gauge = 6;
      return E.act(st, { slot: 0, kind: 'move', moveId, target: 'center', miss });
    };
    act(247);
    st.rng = () => roll;
    const before = st.rolls;
    const hit = act(6042, miss);
    const u = st.units[0];
    const boost = u.upNext.spec;
    const rolls = st.rolls - before;
    const next = act(247);
    assert.strictEqual(u.upNext.spec, 0);
    return { boost, rolls, damage: hit.hits[0]?.d.avg, next: next.hits[0].d.avg };
  };
  const skip = use('skip'), best = use('best');
  assert.deepStrictEqual([skip.boost, best.boost, skip.rolls, best.rolls], [0, 10, 0, 0]);
  assert.strictEqual(best.damage, skip.damage);
  assert(best.next > skip.next);
  const miss = use('roll', 0.9995, true);
  assert.deepStrictEqual([miss.boost, miss.rolls], [0, 0]);
  const boundaries = [0, 300, 500, 700, 850, 950, 980, 990, 994, 997, 999, 1000];
  for (let n = 0; n <= 10; n++) {
    for (const point of [boundaries[n], boundaries[n] + 0.5, boundaries[n + 1] - 0.5]) {
      const r = use('roll', point / 1000);
      assert.deepStrictEqual([r.boost, r.rolls], [n, 1], String(point));
    }
  }
});

t('隨機階段：當作沒發生時只算一定會有的下限，當作最有利時取上限', () => {
  const up = nRange => onHit({ op: 'upNext', who: 'self', cat: 'phys', nRange });
  const phys = (nRange, randomAssume) => rndAct([up(nRange)], { config: { randomAssume } });
  assert.deepStrictEqual(['skip', 'best'].map(m => phys([1, 4], m).u.upNext.phys), [1, 4]);
  assert.deepStrictEqual(['skip', 'best'].map(m => phys([0, 3], m).u.upNext.phys), [0, 3]);
  assert.match(phys([1, 4], 'skip').events, /隨機提高 1～4 階，只算一定會有的 1 階/);
  assert.match(phys([0, 3], 'skip').events, /隨機提高 0～3 階，假設沒有發生/);
  assert.match(phys([1, 4], 'best').events, /隨機提高 1～4 階，當作抽到 4 階/);
});

t('隨機階段：擲骰時範圍內每一階都抽得到，全隊拿到同樣的階段', () => {
  const seen = new Set();
  for (let seed = 1; seed <= 40; seed++) {
    const r = rndAct([onHit({ op: 'upNext', who: 'allies', cat: 'phys', nRange: [1, 4] })], { ally: {}, config: { randomAssume: 'roll', randomSeed: seed } });
    const [a, b] = r.st.units.map(u => u && u.upNext.phys);
    assert.strictEqual(a, b);
    assert.match(r.events, new RegExp(`擲骰抽到 ${a} 階`));
    seen.add(a);
  }
  assert.deepStrictEqual([...seen].sort(), [1, 2, 3, 4]);
});

t('隨機階段、二選一的拍組：照「隨機抽選的效果」設定', () => {
  const run = (id, moveId, randomAssume, cells = [], setup) => {
    const st = notRaisedBattle(id, cells, 0, { randomAssume });
    const u = st.units[0];
    u.upNext = { phys: 0, spec: 0, sync: 0 };
    u.freeNext = false;
    if (setup) setup(st, u);
    const move = u.moves.find(m => m.id === moveId);
    E.act(st, moveId ? { slot: 0, kind: move.group === 'trainer' ? 'trainer' : 'move', moveId, target: 'center' } : { slot: 0, kind: 'sync', target: 'center' });
    return st;
  };
  const both = f => ['skip', 'best'].map(f);
  const spec = (...a) => both(m => { const [id, moveId, cells, setup] = a; return run(id, moveId, m, cells, setup).units[0].upNext.spec; });
  // 派帕（2025冬季）：同步招式、石盤拍組招式後
  assert.deepStrictEqual(spec('10317400000', 6165, [], (st, u) => { u.hasUsedMove = true; u.open[6165] = true; }), [1, 4]);
  // 赫普（2027新春）：同步招式
  assert.deepStrictEqual(spec('10244400000', 6258, [], (st, u) => { u.open[6258] = true; }), [1, 3]);
  const sync = cells => spec('10317400000', null, cells, st => { st.syncCd = 0; });
  const plain = sync([]);
  assert.deepStrictEqual(sync([1031740045]).map((n, i) => n - plain[i]), [1, 4]);
  // 琉琪亞（2023新春）、亞堤（2021春季）、辛俐（2026春季）
  assert.deepStrictEqual(both(m => run('10215400000', 12154, m).units[0].upNext.phys), [0, 3]);
  assert.deepStrictEqual(both(m => { const s = run('10170400000', 11704, m).units[0].stages; return [s.acc, s.def, s.spd]; }), [[1, 1, 1], [1, 3, 3]]);
  assert.deepStrictEqual(spec('10302400000', 13024), [3, 5]);
  const raised = (st, u) => { u.stages.spa = 1; };
  assert.deepStrictEqual(spec('10302400000', 6177, [], raised), [1, 4]);
  assert.deepStrictEqual(spec('10302400000', 6177, [], (st, u) => { raised(st, u); st.enemies.center.status.toxic = { until: Infinity, acts: Infinity }; }), [2, 5]);
  // 莉佳（2025春季）、珠貝（表演服）：二選一，只會發生其中一個（莉佳另有被動會加特殊增強，只看這一格多出來的）
  const pick = (id, moveId, cells) => both(m => { const u = run(id, moveId, m, cells).units[0]; return [!!u.freeNext, u.upNext.spec]; });
  const [erika, erikaPlain] = [[1000841014], []].map(cells => pick('10008410000', 437, cells));
  assert.deepStrictEqual(erika.map(([free, n], i) => [free, n - erikaPlain[i][1]]), [[false, 0], [false, 1]]);
  const shell = realPair('10285400000').moves.find(m => m.group === 'move' && m.power > 0 && !m.requires);
  assert.deepStrictEqual(pick('10285400000', shell.id, []), [[false, 0], [false, 1]]);
  for (let seed = 1; seed <= 20; seed++) {
    const st = notRaisedBattle('10285400000', [], 0, { randomAssume: 'roll', randomSeed: seed }), u = st.units[0];
    useMove(st, shell.id);
    assert.strictEqual(!!u.freeNext + u.upNext.spec, 1, `種子 ${seed}`);
  }
});

t('說明寫了機率的計數加速、下次不消耗計量槽、特殊增強：照「有機率的追加效果」設定，不會必定發動', () => {
  // [拍組, 石盤格（null 是主被動）, 使出的招式, 看哪個值, 發生時多多少, 開打前的準備]
  const cd = st => -st.syncCd, free = st => +st.units[0].freeNext, spec = st => st.units[0].upNext.spec;
  const paralysed = st => { st.enemies.center.status.paralysis = { until: Infinity, acts: Infinity }; };
  const restrained = st => { st.enemies.center.states.restrained = { until: Infinity, acts: Infinity }; };   // 小陽：對手要禁止替換
  for (const [id, cell, moveId, read, gain, setup] of [
    ['10000000000', null, null, cd, 1],
    ['10066010000', null, null, cd, 1],
    ['10090100000', 1009010017, 354, free, 1],   // 精神突進是型態招式，資料還沒收，下面補一個假的
    ['10106110000', 1800101512, 847, spec, 1, paralysed],
    ['10118500000', 1011850015, null, cd, 1],
    ['10122000002', 1012200243, 421, free, 1, restrained],
  ]) {
    const run = (chanceAssume, on) => {
      const real = realPair(id);
      const pair = moveId && !real.moves.some(m => m.id === moveId) ? { ...real, moves: [...real.moves, { ...rndMove, id: moveId }] } : real;
      const p = cell || on ? pair : { ...pair, passives: pair.passives.filter(x => x.name !== '招式後計數加速１') };
      const st = battle(p, {
        leader: 'blaine',
        team: [{ pairId: id, level: 150, moveLevel: 5, grid: cell && on ? [cell] : [] }, null, null],
        pairs: { [id]: p },
        config: { enemyMode: 'actions', enemyEvery: Infinity, foeActs: false, gaugeStart: 6, chanceAssume },
      });
      if (setup) setup(st);
      st.units[0].freeNext = false;
      const r = useMove(st, moveId || attackOf(st).id);
      assert.ok(r.hits.length, `${id} ${r.warn}`);
      return read(st);
    };
    assert.deepStrictEqual(['skip', 'apply'].map(m => run(m, true) - run(m, false)), [0, gain], id);
  }
});

t('招式後計數加速１也適用於訓練家招式和道具，小遙須先超級進化', () => {
  for (const [id, moveId, mega = false, expected = 1] of [
    ['10000000000', 10000], ['10066010000', 10660],
    ['10118500000', 11185], ['10118500000', 19000],
    ['10126100000', 11261, false, 0], ['10126100000', 11261, true],
    ['10158000000', 11580],
  ]) {
    const run = chanceAssume => {
      const pair = realPair(id);
      const grid = id === '10118500000' ? [1011850015] : [];
      const st = battle(pair, {
        team: [{ pairId: id, level: 150, moveLevel: 5, grid }, null, null],
        pairs: { [id]: pair },
        config: { foeActs: false, chanceAssume },
      });
      st.units[0].mega = mega;
      const r = E.act(st, { slot: 0, kind: 'trainer', moveId, allyTarget: 0 });
      assert.ok(!r.error, id + ' ' + r.error);
      return st.syncCd;
    };
    assert.strictEqual(run('skip') - run('apply'), expected, id + ' ' + moveId);
  }
});

t('全體招式的條件看選定的目標，不是第一個存活的對手：招式效果和被動觸發都一樣', () => {
  const at = (id, moveId, target, setup) => {
    const st = notRaisedBattle(id), u = st.units[0];
    u.upNext.spec = 0;
    u.freeNext = false;
    setup(st, u);
    const r = E.act(st, { slot: 0, kind: 'move', moveId, target });
    assert.strictEqual(r.hits.length, 3, `${id} ${r.warn}`);
    return u;
  };
  // 辛俐（2026春季）岩崖之大地之力：隨機階段當作沒發生時 +1，選定的目標中毒再 +1
  const xinli = (target, poisoned) => at('10302400000', 6177, target, (st, u) => {
    u.stages.spa = 1;
    st.enemies[poisoned].status.toxic = { until: Infinity, acts: Infinity };
  }).upNext.spec;
  assert.deepStrictEqual([xinli('left', 'left'), xinli('left', 'center'), xinli('center', 'center'), xinli('center', 'left')], [2, 1, 2, 1]);
  // 希嘉娜（怪盜）強奪之暗襲要害：選定的目標沒有提高的能力時，下次不消耗計量槽。
  // 這一招打之前會奪走每個對象提高的能力，條件一定成立；先拿掉傷害前的效果，只看條件選哪一個目標
  const sneak = realPair('10129400000').moves.find(m => m.name === '強奪之暗襲要害');
  const free = (target, raised, steal) => at('10129400000', sneak.id, target, (st, u) => {
    if (!steal) u.moves = u.moves.map(m => m.id === sneak.id ? { ...m, beforeHit: undefined } : m);
    for (const e of Object.values(st.enemies)) e.rebuff.dark = -1;   // 開放條件
    st.enemies[raised].stages.spd = 2;
  }).freeNext;
  assert.deepStrictEqual([free('left', 'left'), free('left', 'center'), free('center', 'center'), free('center', 'left')], [false, true, false, true]);
  assert.deepStrictEqual([free('left', 'left', true), free('center', 'center', true)], [true, true]);
});

// ───── 漏寫的拍組效果 ─────
// 隊伍只有這一對；opts 是欄位設定（sa、grid、lucky、moves…），config 另外傳
function fxBattle(id, opts = {}) {
  const pair = realPair(id), { config, ...slot } = opts;
  return battle(pair, {
    leader: 'blaine',
    team: [{ pairId: id, level: 150, moveLevel: 5, ...slot }, null, null],
    pairs: { [id]: pair },
    config: { enemyMode: 'actions', enemyEvery: Infinity, foeActs: false, gaugeStart: 6, ...config },
  });
}
const fxLines = (st, move) => Object.fromEntries(E.calcDamage(st, st.units[0], move, 'center', { forceCrit: false }).lines);
const fxAvg = (st, move) => E.calcDamage(st, st.units[0], move, 'center', { forceCrit: false }).avg;
const moveOf = (st, id) => st.units[0].moves.find(m => m.id === id);

// 每個被動：被動、超覺醒、形態換上的被動、專屬幸運技能，還有引擎共用的幸運技能
function eachPassive(fn) {
  const fs = require('fs'), dir = path.join(__dirname, '..', 'data', 'pairs');
  for (const f of fs.readdirSync(dir).filter(n => /^\d+\.js$/.test(n))) {
    const pair = require(path.join(dir, f)), forms = Object.values(pair.forms || {}).flatMap(form => Object.values(form.passives || {}));
    for (const p of [...pair.passives, pair.saPassive, ...forms, ...(pair.luckyExclusive || [])].filter(Boolean)) fn(p, `${pair.short} ${p.name}`);
  }
  for (const p of Object.values(E.LUCKY).filter(Boolean)) fn(p, `共用幸運技能 ${p.name}`);
}

t('每個被動：沒有編碼效果的都要寫原因（沒有計算寫 notCounted，已經編在別處寫 notes）', () => {
  const bare = [];
  eachPassive((p, at) => { if (Object.keys(p).every(k => ['id', 'key', 'name', 'desc'].includes(k))) bare.push(at); });
  assert.deepStrictEqual(bare, []);
});

// notCounted 是寫給玩家看的原因（目前還沒有頁面顯示）。notes 只給維護的人看
t('被動的 notCounted 和 notes 不能混用：沒有計算的部分只寫在 notCounted，寫成玩家看得懂的「效果：原因。」', () => {
  const bad = [];
  eachPassive((p, at) => {
    if ('notCounted' in p && !/^([^：。]+：[^：。]+。)+$/.test(p.notCounted)) bad.push(`${at}：notCounted 不是「效果：原因。」：${p.notCounted}`);
    if (/引擎|編碼|未模擬/.test(p.notCounted)) bad.push(`${at}：notCounted 有玩家看不懂的字：${p.notCounted}`);
    if (/未編碼|未模擬|不模擬|沒有模擬|未計入|沒有計算|不計算/.test(p.notes)) bad.push(`${at}：notes 裡沒有計算的部分要改寫在 notCounted：${p.notes}`);
  });
  assert.deepStrictEqual(bad, []);
});

t('被動的 notCounted：引擎沒有計算的效果，說明有寫的都要標，說明沒寫的不能標', () => {
  // [notCounted 的字, 說明的句子, 有這個編碼就有算, 不是在講這個效果的句子]
  const rules = [
    [/減輕受到的傷害/, /(減輕|減少).*(受到|造成).*傷害|傷害(減輕＋|就減輕)/, null, /減輕(物理|特殊)傷害狀態|無視|反衝|灼傷/],
    [/不會擊中要害/, /不會擊中.*要害/],
    [/挺住/, /挺住/, null, /無視/],
    [/下次傷害防禦/, /下次傷害防禦/],
    [/附帶回復/, /附帶回復/],
    [/回復ＨＰ/, /回復.*ＨＰ/, /"op":"healMaxHp"/],
    [/屬性抵抗/, /提高.*屬性抵抗/, /"op":"resistance"/],
    [/防禦和特防變成/, /防禦.*變成.*倍/],
    [/減輕灼傷/, /減輕灼傷狀態所造成的傷害/],
    [/不會受到(冰雹|沙暴|灼傷)/, /不會受到(冰雹|沙暴|灼傷).*傷害/],
    [/不會產生傷害/, /不會產生傷害/],
  ];
  const bad = [], used = new Set();
  eachPassive((p, at) => {
    const fx = JSON.stringify(p.triggers || []), options = [...fx.matchAll(/"op":"note","text":"([^"]*)"/g)].map(m => m[1]);   // 隨機抽選的選項不在說明裡
    const text = [...(p.desc || '').split('。'), ...options];
    for (const [mark, says, counted, except] of rules) {
      const need = text.some(x => says.test(x) && !except?.test(x)) && !counted?.test(fx), has = mark.test(p.notCounted || '');
      if (need) used.add(mark);
      if (need !== has) bad.push(`${at}：${need ? '沒有標' : '說明沒寫卻標了'} ${mark.source}`);
    }
  });
  assert.deepStrictEqual(bad, []);
  assert.strictEqual(used.size, rules.length);   // 每一條規則都真的有拍組用到
});

t('被動的 notCounted：全部都有計算的不標，道館對手沒有的效果也不標', () => {
  const find = (id, name) => require('../data/pairs/' + id).passives.find(p => p.name === name);
  const silver = find('10133900000', '破壞的本能'), olivia = find('10263000000', '寶可夢對中毒中的對手使出變化招式時能力下降效果３倍');
  assert.deepStrictEqual([silver, olivia].map(p => [!!p.notes, p.notCounted]), [[true, undefined], [true, undefined]]);   // 註記是資料來源和編碼說明
  // 「傷害貫通攻擊」的無視避免要害的被動、無視挺住：每一期已知的對手都沒有這兩種。哪一期有了，就要編進引擎或標 notCounted
  for (const gym of require('../data/gym-events').events) assert.doesNotMatch(JSON.stringify(gym.leaders), /不會擊中[^"。]*要害|挺住/, gym.label);
});

t('弗拉達利：惡屬性威力 +50%；超覺醒讓全隊飛行、惡屬性招式 +20%、拍組倒數 −2', () => {
  const parts = (sa, id) => { const st = fxBattle('10196000000', { sa }); return fxLines(st, moveOf(st, id))['威力加算區']; };
  assert.match(parts(0, 399), /惡屬性威力提升５ \+50%/);
  assert.doesNotMatch(parts(0, 613), /惡屬性威力提升５/);
  for (const id of [399, 613]) assert.match(parts(5, id), /流淚的掠奪者 \+20%/);
  assert.strictEqual(fxBattle('10196000000', { sa: 0 }).syncCd - fxBattle('10196000000', { sa: 5 }).syncCd, 2);
});

t('阿戴克：超覺醒上場時開玉蟲領域（延長 50 秒）並加速計量槽', () => {
  const st = fxBattle('10132000000', { sa: 5 }), plain = fxBattle('10132000000', { sa: 0 });
  assert.strictEqual(st.field.zone?.type, 'bug');
  assert.notStrictEqual(plain.field.zone?.type, 'bug');
  assert.strictEqual(st.field.zone.until, st.cfg.fieldSec + 50);   // 開場（t = 0）就變成領域
  assert.match(fxLines(st, moveOf(st, 63))['倍率'], /領域 ×1\.5/);
  assert.ok(E.gaugeRate(st) > E.gaugeRate(plain));
});

t('阿戴克：拍組招式後計量槽 +6，首次使出時倒數多減 2', () => {
  const after = firstSyncDone => {
    const st = fxBattle('10132000000');
    Object.assign(st.units[0], { firstSyncDone });
    st.syncCd = 0; st.gauge = 0;
    const r = E.act(st, { slot: 0, kind: 'sync', target: 'center' });
    assert.ok(r.hits.length, String(r.warn));
    return [st.gauge, st.syncCd];
  };
  const [first, later] = [after(false), after(true)];
  assert.ok(first[0] >= 6 && later[0] >= 6, `計量槽 ${first[0]}、${later[0]}`);
  assert.strictEqual(later[1] - first[1], 2);
});

t('Ｎ（捷克羅姆）：上場和拍組招式後下次計量槽消耗０；超覺醒加拍組招式威力，訓練家招式後物理增強 +1', () => {
  const st = fxBattle('10089000000', { sa: 5 }), u = st.units[0], e = st.enemies.center;
  assert.strictEqual(u.freeNext, true);
  const before = u.upNext.phys;
  assert.strictEqual(E.act(st, { slot: 0, kind: 'trainer', moveId: 10890 }).warn.length, 0);
  assert.strictEqual(u.upNext.phys - before, 1);
  const bonus = () => (fxLines(st, u.sync)['威力加算區'].match(/合眾的黑色英雄 \+\d+%/g) || []).join(' ');
  e.weak = 'fire';
  assert.strictEqual(bonus(), '');
  u.stages.atk = 1;
  assert.strictEqual(bonus(), '合眾的黑色英雄 +90%');
  e.weak = 'electric';
  assert.strictEqual(bonus(), '合眾的黑色英雄 +90% 合眾的黑色英雄 +50%');
  u.freeNext = false;
  st.syncCd = 0;
  assert.ok(E.act(st, { slot: 0, kind: 'sync', target: 'center' }).hits.length);
  assert.strictEqual(u.freeNext, true);
});

// 招式等級 1 和 5 的威力照日文 wiki 的招式表（遊戲裡拍組詳細畫面顯示的威力，已經含這個被動）
const GAUGE_POWER = [
  ['10025400000', 13014505, 556, 157, 189], ['10025400000', 13014505, 6047, 180, 216], ['10109000000', 13014505, 444, 150, 180],
  ['10140000001', 13014505, 196, 138, 165], ['10140100000', 13014505, 231, 198, 237], ['10158000000', 13014505, 585, 147, 175],
  ['10259400000', 13014505, 438, 177, 211], ['10262000000', 13014505, 629, 159, 190], ['10296400000', 13014505, 247, 148, 177],
  ['10118420000', 13014509, 6092, 285, 342], ['10122900000', 99026501, 6126, 330, 396], ['10188000000', 99020301, 94, 148, 177],
  ['10264000000', 99011401, 87, 161, 192],
];

t('計量槽消耗增加威力提升、小智的熱忱：乘在招式本身的威力上，不算在威力加算區', () => {
  for (const [id, pid, moveId, lv1, lv5] of GAUGE_POWER) {
    const { name } = realPair(id).passives.find(p => p.id === pid);
    for (const [moveLevel, power] of [[1, lv1], [5, lv5]]) {
      const st = fxBattle(id, { moveLevel }), lines = fxLines(st, moveOf(st, moveId));
      assert.match(lines['基本威力'], new RegExp(`${name} ×1\\.[359]：${power}$`), id);
      assert.ok(!lines['威力加算區'].includes(name), id);
    }
    assert.ok(!Object.values(fxLines(fxBattle(id), realPair(id).sync)).join().includes(name), id);
  }
  // 小智的熱忱只加打雷
  const st = fxBattle('10264000000');
  assert.ok(!fxLines(st, moveOf(st, 6001))['基本威力'].includes('小智的熱忱'));
});

t('計量槽消耗增加威力提升、小智的熱忱：威力和遊戲的招式詳細畫面一樣（使用者截圖，2027-01-02）', () => {
  // 打雷和月亮之力分得出小數怎麼處理：四捨五入，或最後才捨去，都會多 1 以上
  for (const [id, moveId, moveLevel, power] of [['10264000000', 87, 4, 184], ['10118420000', 585, 2, 193], ['10122900000', 665, 1, 150]]) {
    const st = fxBattle(id, { moveLevel });
    assert.match(fxLines(st, moveOf(st, moveId))['基本威力'], new RegExp(`：${power}$`), id);
  }
});

t('計量槽消耗增加威力提升：先乘被動，再加石盤的「威力+N」，最後才乘加算區', () => {
  const st = fxBattle('10158000000', { grid: [1015800010] }), move = moveOf(st, 585);   // 月亮之力 98，石盤 +3
  st.units[0].upNext.spec = 3;
  const lines = fxLines(st, move);
  assert.match(lines['威力加算區'], /＝\+120%$/);
  assert.strictEqual(lines['最終威力'], String(Math.floor((175 + 3) * 2.2)));
});

t('計量槽消耗增加威力提升：攻擊招式多用 1 條計量槽；變化招式、拍組招式和極巨化招式不變', () => {
  for (const [id, pid] of [['10109000000', 13014505], ['10140100000', 13014505], ['10158000000', 13014505],
    ['10262000000', 13014505], ['10296400000', 13014505], ['10118420000', 13014509]]) {
    const [st, plain] = passivePair(id, pid);
    const cost = (s, status) => { s.units[0].freeNext = false; return E.availableActions(s, 0).filter(a => a.kind === 'move' && (a.move.cat === 'status') === status).map(a => a.cost); };
    assert.deepStrictEqual(cost(st, false), cost(plain, false).map(n => n + 1), id);
    assert.deepStrictEqual(cost(st, true), cost(plain, true), id);
    // 拍組招式、極巨化招式使出後，計量槽剩下的也一樣多
    for (const kind of st.units[0].max ? ['sync', 'max'] : ['sync']) {
      const [left, plainLeft] = [st, plain].map(s => { s.gauge = 3; s.syncCd = 0; E.act(s, { slot: 0, kind, target: 'center' }); return s.gauge; });
      assert.strictEqual(left, plainLeft, `${id} ${kind}`);
    }
  }
});

t('連續招式次數最大化：２～５次的招式以 5 次計算，沒有這個效果時是平均 3.5 次', () => {
  const near = (on, off, moveId, id) => {
    const ratio = fxAvg(on, moveOf(on, moveId)) / fxAvg(off, moveOf(off, moveId));
    assert.ok(Math.abs(ratio - 5 / 3.5) < 0.01, `${id} ${ratio}`);
  };
  near(...passivePair('10005000001', 13030201), 333, '科拿');
  for (const [id, moveId, moves] of [['10007100000', 331], ['10090400000', 333], ['10100900000', 799], ['10101420000', 331, [331]], ['10101420001', 331, [331]]]) {
    const { cell } = realPair(id).grid.find(c => c.name.endsWith('連續招式次數最大化'));
    near(fxBattle(id, { grid: [cell], moves }), fxBattle(id, { moves }), moveId, id);
  }
});

t('阿馴（英雄）：超級進化後被動換成「連續招式次數最大化」，飛彈針從 3～5 次（平均 4 次）變成 5 次', () => {
  const hits = mega => { const st = fxBattle('10099400000'); if (mega) E.megaEvolve(st, st.units[0]); return fxLines(st, moveOf(st, 42))['連續攻擊']; };
  assert.deepStrictEqual([hits(false), hits(true)], ['平均 4 次（3～5 次隨機）', '5 次']);
});

t('卡露妮（鎧甲）：神秘之劍和拍組招式看對手的防禦，不看特防', () => {
  const st = fxBattle('10158400000'), e = st.enemies.center;
  for (const move of [moveOf(st, 548), st.units[0].sync]) {
    Object.assign(e.stages, { def: 0, spd: 0 });
    const base = fxAvg(st, move);
    assert.match(fxLines(st, move)['防禦方'], /^防禦 /, move.name);
    e.stages.spd = -6;
    assert.strictEqual(fxAvg(st, move), base, move.name);
    e.stages.def = -6;
    assert.ok(fxAvg(st, move) > base * 1.1, `${move.name} ${fxAvg(st, move)}／${base}`);
  }
});

t('坂木的專屬幸運技能：場上有天氣、場地或領域時，全隊拍組招式 +20%、計量槽加速', () => {
  const st = fxBattle('10140000001', { lucky: 'ex16030702' }), bonus = () => /天氣場地領域變化時拍組招式↑Ｇ2 \+20%/.test(fxLines(st, st.units[0].sync)['威力加算區']);
  Object.assign(st.field, { weather: null, zone: null, terrain: null });
  assert.strictEqual(bonus(), false);
  st.field.weather = { key: 'sandstorm', until: Infinity };
  assert.strictEqual(bonus(), true);
  const rate = lucky => { const s = fxBattle('10140000001', { lucky }); s.field.weather = { key: 'sandstorm', until: Infinity }; return E.gaugeRate(s); };
  assert.ok(rate('ex12012502') > rate(''));
});

t('越橘（便裝）擲骰難收！：攻擊、防禦、特防各隨機 1～6 階，預設 +1、最佳 +6', () => {
  const at = randomAssume => { const { atk, def, spd } = fxBattle('10048800001', { config: { randomAssume } }).units[0].stages; return [atk, def, spd]; };
  assert.deepStrictEqual([at('skip'), at('best')], [[1, 1, 1], [6, 6, 6]]);
});

// ── 能力升降變成 2 倍、降低對手弱點屬性的抵抗 ──
const syncNow = st => { st.syncCd = 0; const r = E.act(st, { slot: 0, kind: 'sync', target: 'center' }); assert.ok(r.hits.length, String(r.warn)); return r; };

t('對手首次中拍組招式後能力下降２倍：只加倍已降低的能力、最多 −6，第二次拍組招式不再加倍', () => {
  const cell = realPair('10352000000').grid.find(c => c.name === '對手首次中拍組招式後能力下降２倍').cell;
  for (const [id, opts] of [['10301000000', {}], ['10335000000', {}], ['10352000000', { grid: [cell] }]]) {
    const st = fxBattle(id, opts), { center: e, left } = st.enemies;
    Object.assign(e, { hp: 1e9, maxHp: 1e9 });
    const spread = st.units[0].sync.target === 'oppAll';
    Object.assign(e.stages, { atk: 2, def: -2, spa: -1, spd: -4, spe: 0, acc: -3, eva: 0 });
    if (left) Object.assign(left.stages, { def: -1 });
    const r = syncNow(st);
    assert.deepStrictEqual({ ...e.stages }, { ...e.stages, atk: 2, def: -4, spa: -2, spd: -6, spe: 0, acc: -6, eva: 0 }, id);
    if (left) assert.strictEqual(left.stages.def, spread ? -2 : -1, id);
    assert.ok(r.events.some(x => /對手首次中拍組招式後能力下降２倍.*防禦-2→-4/.test(x)), `${id} ${r.events.join('／')}`);
    Object.assign(e.stages, { def: -1 });
    syncNow(st);
    assert.strictEqual(e.stages.def, -1, id);
  }
});

t('葉子（冠軍）、婉龍（2024秋季）：招式命中後，對手已降低的能力變成 2 倍', () => {
  const run = (id, moveId, setup) => {
    const st = fxBattle(id), { center: e, left } = st.enemies;
    for (const x of [e, left].filter(Boolean)) { Object.assign(x, { hp: 1e9, maxHp: 1e9 }); Object.assign(x.stages, { atk: 1, def: -1, spd: -2, spe: -5 }); }
    setup(st);
    assert.ok(useMove(st, moveId).hits.length);
    return [e, left].filter(Boolean).map(x => [x.stages.atk, x.stages.def, x.stages.spd, x.stages.spe]);
  };
  const [doubled, same] = [[1, -2, -4, -6], [1, -1, -2, -5]];
  const fire = run('10017900000', 6027, st => { st.enemies.center.rebuff.fire = -1; });
  assert.deepStrictEqual(fire, fire.map((_, i) => (i ? same : doubled)));
  const ice = run('10024400000', 6085, st => { st.field.weather = { key: 'hail', until: Infinity }; });
  assert.deepStrictEqual(ice, ice.map(() => doubled));
});

t('水蓮（2026新春）上菜・宴：全隊已提高的能力變成 2 倍，要害率也算（最多 +3），已降低的能力不變', () => {
  const id = '10160400000', ally = '10304000000', pairs = { [id]: realPair(id), [ally]: realPair(ally) };
  const st = battle(pairs[id], { leader: 'blaine', pairs, team: [{ pairId: id, level: 150, moveLevel: 5 }, { pairId: ally, level: 150, moveLevel: 5 }, null],
    config: { enemyMode: 'actions', enemyEvery: Infinity, foeActs: false, gaugeStart: 6 } });
  const [a, b] = st.units;
  Object.assign(a.stages, { atk: 2, def: 4, spa: -1, spd: 0, spe: 1, acc: 0, eva: 3, crit: 1 });
  Object.assign(b.stages, { atk: 1, def: 0, spa: 0, spd: -2, spe: 5, acc: 0, eva: 0, crit: 2 });
  assert.ok(useMove(st, 6169).hits.length);
  assert.deepStrictEqual({ ...a.stages }, { atk: 4, def: 6, spa: -1, spd: 0, spe: 2, acc: 0, eva: 6, crit: 2 });
  assert.deepStrictEqual({ ...b.stages }, { atk: 2, def: 0, spa: 0, spd: -2, spe: 6, acc: 0, eva: 0, crit: 3 });
  assert.deepStrictEqual([a.upNext.phys, a.upNext.spec], [2, 2]);
});

t('自身能力提升效果２倍：自己被提高時加倍（隊友給的、擊中要害率也算），降低和隊友不加倍', () => {
  const id = '10116410000', ally = '10304000000', pairs = { [id]: realPair(id), [ally]: realPair(ally) };
  const st = battle(pairs[id], { leader: 'blaine', pairs, team: [{ pairId: id, level: 150, moveLevel: 5 }, { pairId: ally, level: 150, moveLevel: 5 }, null],
    config: { enemyMode: 'actions', enemyEvery: Infinity, foeActs: false, gaugeStart: 6 } });
  const [a, b] = st.units, crit = a.stages.crit;
  E.act(st, { slot: 0, kind: 'trainer', moveId: 11169 });
  assert.strictEqual(a.stages.eva, 2);
  const r = E.act(st, { slot: 1, kind: 'trainer', moveId: 13040 });
  assert.deepStrictEqual([a.stages.spe, b.stages.spe], [4, 2], r.events.join('／'));
  E.act(st, { slot: 1, kind: 'trainer', moveId: 19083 });
  assert.deepStrictEqual([crit, a.stages.crit, b.stages.crit], [0, 3, 2]);   // +2 變成 +4，最多到 +3
});

t('能力下降效果２倍：招式、石盤和幸運技能的降低都加倍，別人造成的不加倍', () => {
  const st = fxBattle('10116410000'), e = st.enemies.center;
  useMove(st, 297);
  assert.strictEqual(e.stages.atk, -4);
  const id = '10092800000', iris = realPair(id);
  const s2 = fxBattle(id, { grid: [1009280016], config: { chanceAssume: 'apply' } }), f = s2.enemies.center;
  Object.assign(f, { hp: 1e9, maxHp: 1e9 });
  for (const [moveId, stat] of [[784, 'atk'], [555, 'spa'], [407, 'spe']]) {
    useMove(s2, moveId);
    assert.strictEqual(f.stages[stat], -2, stat);
  }
  const lucky = iris.luckyExclusive.find(x => JSON.stringify(x).includes('"n":-2')), s3 = fxBattle(id, { lucky: lucky.key });
  assert.strictEqual(s3.enemies.center.stages.atk, -4);
});

t('蕾荷 科技啊，啟動吧！：首次拍組招式把全隊的下次物理／特殊增強變成 2 倍（上限 10），只有一次', () => {
  const id = '10348000000', ally = '10304000000', pairs = { [id]: realPair(id), [ally]: realPair(ally) };
  const st = battle(pairs[id], { leader: 'blaine', pairs, team: [{ pairId: id, level: 150, moveLevel: 5 }, { pairId: ally, level: 150, moveLevel: 5 }, null],
    config: { enemyMode: 'actions', enemyEvery: Infinity, foeActs: false, gaugeStart: 6 } });
  const [a, b] = st.units;
  Object.assign(a.upNext, { phys: 2, spec: 3, sync: 0 }); Object.assign(b.upNext, { phys: 7, spec: 0, sync: 1 });
  syncNow(st);
  assert.deepStrictEqual([a.upNext.phys, a.upNext.spec], [4, 6]);
  assert.deepStrictEqual({ ...b.upNext }, { phys: 10, spec: 0, sync: 1 });
  Object.assign(b.upNext, { phys: 1 });
  syncNow(st);
  assert.strictEqual(b.upNext.phys, 1);
});

t('首次攻擊時弱點屬性抵抗↓：青木、大吾（偵探）第一次招式命中後，對手的弱點屬性抵抗 −1，只有一次', () => {
  for (const [id, moveId] of [['10304000000', 887], ['10090410000', 33]]) {
    const st = fxBattle(id), e = st.enemies.center;
    Object.assign(e, { hp: 1e9, maxHp: 1e9, weak: 'ghost' });
    const r = useMove(st, moveId);
    assert.deepStrictEqual({ ...e.rebuff }, { ghost: -1 }, id);
    assert.ok(r.events.some(x => /首次攻擊時弱點屬性抵抗↓.*幽靈屬性抵抗-1/.test(x)), r.events.join('／'));
    useMove(st, moveId);
    assert.deepStrictEqual({ ...e.rebuff }, { ghost: -1 }, id);
  }
});

t('「首次使出此招式攻擊成功時，會將領域變成…」：上菜・宴、冰雪風暴之冰凍拳沒命中不變，回復次數再用也不再變', () => {
  // 赤日那招在計算頁不會沒命中，只測回復次數再用
  for (const [id, moveId, misses, zones] of [['10160400000', 6169, [true, false, false], [null, 'dragon', null]], ['10194000001', 6232, [false, false], ['ice', null]]]) {
    const st = fxBattle(id), u = st.units[0];
    for (const e of Object.values(st.enemies)) Object.assign(e, { hp: 1e9, maxHp: 1e9 });
    const use = miss => { st.field.zone = null; u.uses[moveId] = 0; u.stages.atk = 1; st.gauge = 6; E.act(st, { slot: 0, kind: 'move', moveId, target: 'center', miss }); return st.field.zone?.type || null; };
    assert.deepStrictEqual(misses.map(use), zones, String(moveId));
  }
});

t('秋明：秘技・劇毒濁霧「首次攻擊成功時」降毒抗，第一次沒命中的話留到第一次打中', () => {
  const st = fxBattle('10328000000');
  st.field.hazard = 'poison';   // 開放條件：對手場地變成毒傷害場地
  for (const e of Object.values(st.enemies)) Object.assign(e, { hp: 1e9, maxHp: 1e9 });
  const use = miss => { st.gauge = 6; st.units[0].uses[6097] = 0; E.act(st, { slot: 0, kind: 'move', moveId: 6097, target: 'center', miss }); return st.enemies.center.rebuff.poison || 0; };   // 只有 2 次，每次歸零
  assert.deepStrictEqual([use(true), use(false), use(false)], [0, -1, -1]);
});

t('說明寫「首次使出此招式攻擊成功時」又會沒命中的招式：不用「使出過 0 次」（cast max 0）判斷自己，要用 onFirstHit', () => {
  const fs = require('fs'), dir = path.join(__dirname, '..', 'data', 'pairs'), bad = [];
  for (const f of fs.readdirSync(dir).filter(x => /^\d+\.js$/.test(x))) {
    const p = require(path.join(dir, f));
    const ownCast = (o, id) => !!o && typeof o === 'object' && ((o.k === 'cast' && o.moveId === id && o.max === 0) || Object.values(o).some(v => ownCast(v, id)));
    for (const m of p.moves) if (m.acc > 0 && /首次使出此招式攻擊成功時/.test(m.desc) && ownCast(m, m.id)) bad.push(`${p.short} ${m.name}`);
  }
  assert.deepStrictEqual(bad, []);
});

t('鬥也的目的：弱點是火、水、電、冰、蟲才降低抵抗，每個對手一次；石盤的同名被動另外算一次', () => {
  const id = '10020100000', hit = (st, target) => E.act(st, { slot: 0, kind: 'move', moveId: 546, target });
  const start = (weak, grid = []) => {
    const st = fxBattle(id, { grid });
    for (const e of Object.values(st.enemies)) Object.assign(e, { hp: 1e9, maxHp: 1e9, weak });
    return st;
  };
  for (const weak of ['fire', 'water', 'electric', 'ice', 'bug']) {
    const st = start(weak);
    hit(st, 'center'); hit(st, 'center');
    assert.strictEqual(st.enemies.center.rebuff[weak], -1, weak);
  }
  const no = start('grass');
  hit(no, 'center');
  assert.deepStrictEqual({ ...no.enemies.center.rebuff }, {});
  const both = start('fire', [1002010008]);
  hit(both, 'center'); hit(both, 'center');
  assert.strictEqual(both.enemies.center.rebuff.fire, -2);
  if (both.enemies.left) { hit(both, 'left'); assert.strictEqual(both.enemies.left.rebuff.fire, -2); }
});

t('阿蜜（學院）直到最後都不放棄的鋼鐵之心：特殊招式爆擊狀態每個對手各一次', () => {
  const st = fxBattle('10113420000');
  for (const e of Object.values(st.enemies)) Object.assign(e, { hp: 1e9, maxHp: 1e9 });
  const broke = target => {
    st.units[0].gauge = 6;
    return E.act(st, { slot: 0, kind: 'move', moveId: 405, target }).events.some(x => x.includes('特殊招式爆擊狀態'));
  };
  assert.deepStrictEqual(['center', 'left', 'center', 'right'].map(broke), [true, true, false, true]);
  assert.deepStrictEqual(Object.values(st.enemies).map(e => e.brk.spec > 0), [true, true, true]);
});

// ── 鬥也的策略：攻擊招式變成對手的弱點屬性 ──
const hilbert = (weak, opts = {}) => {
  const st = fxBattle('10020100000', opts);
  for (const e of Object.values(st.enemies)) Object.assign(e, { hp: 1e9, maxHp: 1e9, weak });
  return st;
};

t('鬥也的策略：弱點是火、水、電、冰時高科技光炮變成那個屬性；其他弱點和拍組招式維持蟲屬性', () => {
  const bug = fxAvg(hilbert('bug'), moveOf(hilbert('bug'), 546));
  for (const [weak, zh] of [['fire', '火'], ['water', '水'], ['electric', '電'], ['ice', '冰']]) {
    const st = hilbert(weak), lines = fxLines(st, moveOf(st, 546));
    assert.match(lines['倍率'], /效果絕佳 ×2/, weak);
    assert.strictEqual(lines['招式屬性'], `${zh}（鬥也的策略）`);
    assert.strictEqual(fxAvg(st, moveOf(st, 546)), bug, weak);
    assert.doesNotMatch(fxLines(st, st.units[0].sync)['倍率'], /效果絕佳/, weak);
  }
  const grass = hilbert('grass'), lines = fxLines(grass, moveOf(grass, 546));
  assert.doesNotMatch(lines['倍率'], /效果絕佳/);
  assert.ok(!('招式屬性' in lines));
  assert.ok(!('招式屬性' in fxLines(hilbert('bug'), moveOf(hilbert('bug'), 546))));
});

t('鬥也的策略：天氣、抵抗和場上效果都看變更後的屬性', () => {
  const st = hilbert('fire'), e = st.enemies.center, mult = () => fxLines(st, moveOf(st, 546))['倍率'];
  st.field.weather = { key: 'sunny', until: Infinity };
  st.field.zone = { type: 'bug', until: Infinity };
  Object.assign(e.rebuff, { fire: -1, bug: -3 });
  assert.match(mult(), /天氣 ×1\.5/);
  assert.match(mult(), /火屬性抵抗 -1/);
  assert.doesNotMatch(mult(), /領域|蟲屬性抵抗/);
});

t('鬥也的策略：「X屬性攻擊時」的石盤、效果絕佳的條件都看變更後的屬性，各看所選的對手', () => {
  const grid = [1002010017, 1002010047, 1002010040, 1002010010];   // 蟲：特攻−1、火：攻擊−1、電：麻痺、效果絕佳：速度−2
  const st = hilbert('fire', { grid }), { center, left } = st.enemies;
  useMove(st, 546);
  assert.deepStrictEqual([center.stages.atk, center.stages.spa || 0, center.stages.spe], [-1, 0, -2]);
  assert.deepStrictEqual({ ...center.rebuff }, { fire: -1 });
  if (left) {
    left.weak = 'electric';
    E.act(st, { slot: 0, kind: 'move', moveId: 546, target: 'left' });
    assert.deepStrictEqual([left.stages.atk || 0, left.stages.spe, !!left.status.paralysis], [0, -2, true]);
    left.weak = 'grass'; left.stages.spe = 0;
    E.act(st, { slot: 0, kind: 'move', moveId: 546, target: 'left' });
    assert.deepStrictEqual([left.stages.spa, left.stages.spe], [-1, 0]);
  }
  st.units[0].seNext = true;
  useMove(st, 546);
  assert.strictEqual(st.units[0].seNext, false);
});

// ── 只寫了一部分的超覺醒、被動、石盤和招式 ──
const tough = st => { for (const e of Object.values(st.enemies)) Object.assign(e, { hp: 1e9, maxHp: 1e9 }); return st; };
const trainerMove = (st, moveId, allyTarget) => E.act(st, { slot: 0, kind: 'trainer', moveId, target: 'center', allyTarget });
const maxMove = st => E.act(st, { slot: 0, kind: 'max', target: 'center' });
const inflict = kind => st => { st.enemies.center.status[kind] = { until: Infinity, acts: Infinity }; };
const inZone = type => st => { st.field.zone = { type, until: Infinity }; };
// 隊友放在第 2 格：看「我方」的效果給誰
const squad = (ids, opts) => tough(battle(realPair(ids[0]), {
  team: [0, 1, 2].map(i => ids[i] ? { pairId: ids[i], level: 150, moveLevel: 5, ...(i ? {} : opts) } : null),
  pairs: Object.fromEntries(ids.map(id => [id, realPair(id)])),
  config: { enemyMode: 'actions', enemyEvery: Infinity, foeActs: false, gaugeStart: 6 },
}));
const duo = (id, opts = {}) => squad([id, '10090000000'], opts);

t('超覺醒的威力加成：條件成立才加，標「Ｇ」的隊友也有', () => {
  const rebuffed = st => { st.enemies.center.rebuff.fire = -1; };
  const accel = st => { st.field.gaugeAccel = { until: Infinity }; };
  for (const [id, name, pct, kind, setup, allies] of [
    ['10020100000', '古代的狩獵技巧', 20, 'move', rebuffed, true],
    ['10089100000', '改變世界的公式', 20, 'move', inflict('burn'), true],
    ['10128100000', '綠髮貴公子', 90, 'move', st => { st.field.zone = null; inflict('confusion')(st); }, false],
    ['10128100000', '綠髮貴公子', 20, 'move', inZone('fairy'), true],
    ['10212000000', '突破難關的強者', 20, 'sync', inZone('bug'), true],
    ['10302000000', '打頭陣的帕底亞四天王', 20, 'move', inflict('toxic'), true],
    ['10352000000', '礦山大王的千金', 50, 'sync', accel, false],
    ['10369000000', '守護城市的無法無天之人', 20, 'sync', st => { st.field.circles.paldea_def = { key: 'paldea_def', name: '帕底亞鬥陣（防禦）', cat: 'def', tag: '帕底亞', level: 1, until: Infinity }; }, true],
  ]) {
    const st = duo(id, { sa: 5 }), off = duo(id, { sa: 5 });
    off.field.zone = null;
    setup(st);
    const power = (b, slot, k) => {
      const u = b.units[slot], mv = k === 'sync' ? u.sync : u.moves.find(m => m.group === 'move' && m.power);
      return String(E.calcDamage(b, u, mv, 'center', { forceCrit: false }).lines.find(l => l[0] === '威力加算區')?.[1]);
    };
    const has = new RegExp(`${name} \\+${pct}%`), other = kind === 'sync' ? 'move' : 'sync';
    assert.match(power(st, 0, kind), has, id);
    assert.doesNotMatch(power(st, 0, other), new RegExp(name), id);
    assert.doesNotMatch(power(off, 0, kind), new RegExp(name), id);
    if (allies) assert.match(power(st, 1, kind), has, id); else assert.doesNotMatch(power(st, 1, kind), new RegExp(name), id);
  }
});

t('超覺醒的觸發效果：首次拍組招式後的天氣、領域、鬥陣和次數；攻擊時和訓練家招式後的效果', () => {
  const start = id => tough(fxBattle(id, { sa: 5 }));
  const red = start('10000000000');
  syncNow(red);
  assert.strictEqual(red.field.weather?.key, 'sunny');
  red.field.weather = null; syncNow(red);
  assert.strictEqual(red.field.weather, null);

  const bede = start('10246100000');
  bede.field.zone = null;
  const sync = syncNow(bede);
  assert.strictEqual(bede.field.zone?.type, 'fighting');
  assert.strictEqual(bede.field.zone.until - sync.time, bede.cfg.fieldSec + 30);

  const rika = start('10302000000');
  rika.gauge = 6; useMove(rika, 19041);
  assert.strictEqual(rika.units[0].uses[19041], 1);
  syncNow(rika);
  assert.strictEqual(rika.units[0].uses[19041], 0);

  const perrin = start('10356000000');
  useMove(perrin, 310);
  assert.ok(perrin.field.circles.paldea_def);
  perrin.field.circles = {}; useMove(perrin, 310);
  assert.ok(!perrin.field.circles.paldea_def);
  syncNow(perrin);
  assert.ok(perrin.field.circles.paldea_def);

  const steven = start('10090100000');
  const before = steven.enemies.center.stages.spd || 0;
  syncNow(steven);
  assert.strictEqual(steven.enemies.center.stages.spd || 0, before);   // 拍組招式不是「招式攻擊」

  const hop = start('10243000000'), phys = hop.units[0].upNext.phys || 0;
  trainerMove(hop, 12430);
  assert.strictEqual((hop.units[0].upNext.phys || 0) - phys, 3);
  assert.strictEqual(hop.units[0].critNext, true);
  const crit = sa => { const st = fxBattle('10243000000', { sa }); return E.calcDamage(st, st.units[0], st.units[0].sync, 'center', {}).pCrit; };
  assert.ok(crit(5) > crit(4));

  for (const [weak, free] of [['bug', true], ['grass', false]]) {
    const st = hilbert(weak, { sa: 5 });
    useMove(st, 546);
    assert.strictEqual(!!st.units[0].freeNext, free, weak);
  }
});

t('美極套裝大吾超覺醒：型態招式攻擊時對手特防 −1', () => {
  const pair = realPair('10090100000'), mv = { id: 1, name: '型態招式', group: 'move', type: 'psychic', cat: 'spec', power: 100, acc: 100, gauge: 2, target: 'opp1' };
  const p = { ...pair, moves: [...pair.moves, mv] };
  const st = tough(battle(p, { team: [{ pairId: p.id, level: 150, moveLevel: 5, sa: 5 }, null, null], pairs: { [p.id]: p } }));
  st.gauge = 6; useMove(st, 1);
  assert.strictEqual(st.enemies.center.stages.spd, -1);
});

t('蕃石郎、紫竽的超覺醒只延長領域，不會自己開領域', () => {
  const bug = tough(fxBattle('10212000000', { sa: 5 }));
  syncNow(bug);
  assert.strictEqual(bug.field.zone, null);
  const max = maxMove(bug);
  assert.deepStrictEqual([bug.field.zone.type, bug.field.zone.ex], ['bug', true]);
  assert.strictEqual(bug.field.zone.until - max.time, bug.cfg.fieldSec + 30);
  const fairy = tough(fxBattle('10352000000', { sa: 5 }));
  assert.strictEqual(fairy.field.zone, null);
  fairy.gauge = 6; trainerMove(fairy, 13520);
  const shine = useMove(fairy, 6115);
  assert.strictEqual(fairy.field.zone.until - shine.time, fairy.cfg.fieldSec + 30);
});

t('阿渡：首次拍組招式後再開關都鬥陣；有鬥陣時攻擊才不消耗下次計量槽', () => {
  const st = tough(fxBattle('10111000004'));
  useMove(st, 63);
  assert.strictEqual(st.units[0].freeNext, true);
  st.units[0].freeNext = false; st.field.circles = {}; st.gauge = 6;
  useMove(st, 63);
  assert.ok(!st.units[0].freeNext);
  syncNow(st);
  assert.ok(st.field.circles.kanto_spec);
});

t('小光、赤日、蕃石郎、北尚的被動：補上次數、領域和異常條件', () => {
  const dawn = tough(fxBattle('10116000002')), u = dawn.units[0];
  useMove(dawn, 430);
  assert.ok(!u.freeNext);
  useMove(dawn, 19670); dawn.gauge = 6; useMove(dawn, 6119);
  assert.deepStrictEqual([u.freeNext, u.uses[6119]], [true, 1]);
  syncNow(dawn);
  assert.strictEqual(u.uses[6119], 0);

  const cyrus = tough(fxBattle('10194000001')), c = cyrus.units[0];
  useMove(cyrus, 556);
  assert.deepStrictEqual([!!c.freeNext, c.upNext.phys || 0], [false, 0]);
  inZone('ice')(cyrus); cyrus.gauge = 6; useMove(cyrus, 556);
  assert.deepStrictEqual([c.freeNext, c.upNext.phys], [true, 2]);

  const blanche = tough(fxBattle('10212000000'));
  maxMove(blanche);
  assert.deepStrictEqual([blanche.field.zone?.type, blanche.field.zone?.ex, blanche.units[0].upNext.spec], ['bug', true, 3]);   // 極巨化招式後 +2、我方引發玉蟲領域 +1

  for (const [kind, cd, spec] of [[null, 0, 0], ['burn', -2, 0], ['confusion', 0, 2]]) {
    const [st, plain] = passivePair('10108100000', 99019501).map(tough);
    for (const b of [st, plain]) { b.syncCd = 9; if (kind) inflict(kind)(b); maxMove(b); }
    assert.deepStrictEqual([st.syncCd - plain.syncCd, upDiff([st, plain], 'spec')], [cd, spec], String(kind));
    const [a, b] = passivePair('10108100000', 99019501);
    for (const x of [a, b]) { x.syncCd = 9; useMove(x, 109); }
    assert.deepStrictEqual([a.syncCd - b.syncCd, upDiff([a, b], 'spec')], [0, 0]);
  }
  const ingo = passivePair('10108100000', 17049809);
  for (const b of ingo) useMove(b, 109);
  assert.strictEqual(upDiff(ingo, 'spec'), 1);
  assert.strictEqual(ingo[0].units[0].stages.spa, ingo[1].units[0].stages.spa);
});

t('鬥子（冠軍）：終極衝擊少用 1 條招式計量槽', () => {
  assert.strictEqual(E.availableActions(fxBattle('10004900000'), 0).find(a => a.move.id === 416).cost, 3);   // 資料表 4 條
});

t('剛石（2026春季）：終極衝擊照資料表用 4 條招式計量槽、命中 90（沒有被動改這兩個值）', () => {
  const a = E.availableActions(fxBattle('10284410000'), 0).find(x => x.move.id === 416);
  assert.deepStrictEqual([a.cost, a.move.acc], [4, 90]);
});

t('辛俐（2026春季）：延長大地領域，劇毒讓對手全體陷入劇毒', () => {
  const st = tough(fxBattle('10302400000'));
  const r = useMove(st, 92);
  for (const e of Object.values(st.enemies)) assert.ok(e.status.toxic, e.mon);
  assert.strictEqual(st.field.zone.until - r.time, st.cfg.fieldSec + 30);
});

for (const reason of ['免疫', '無效化', '已灼傷', '已劇毒', '未命中']) {
  t(`辛俐（2026春季）：目標${reason}時，劇毒不擴散`, () => {
    const st = tough(fxBattle('10302400000')), center = st.enemies.center;
    if (reason === '免疫') center.statusImmune.add('toxic');
    if (reason === '無效化') center.nullUntil = Infinity;
    if (reason === '已灼傷') inflict('burn')(st);
    if (reason === '已劇毒') inflict('toxic')(st);
    E.act(st, { slot: 0, kind: 'move', moveId: 92, target: 'center', miss: reason === '未命中' });
    assert.strictEqual(!!center.status.toxic, reason === '已劇毒');
    for (const side of ['left', 'right']) assert.ok(!st.enemies[side].status.toxic, side);
    assert.strictEqual(st.field.zone.type, 'ground');
  });
}

t('美極套裝滿充：魅惑之聲只降低各自處於妨害狀態的對手特防', () => {
  const positions = ['left', 'center', 'right'];
  for (const [statuses, expected] of [
    [[null, 'confusion', null], [0, -1, 0]],
    [['trap', null, null], [-1, 0, 0]],
    [['trap', 'confusion', 'flinch'], [-1, -1, -1]],
    [[null, 'burn', null], [0, 0, 0]],
  ]) {
    const st = tough(fxBattle('10128100000', { grid: [1012810051] }));
    statuses.forEach((kind, i) => {
      if (kind) st.enemies[positions[i]].status[kind] = { until: Infinity, acts: Infinity };
    });
    useMove(st, 574);
    assert.deepStrictEqual(positions.map(pos => st.enemies[pos].stages.spd || 0), expected, statuses.join(','));
  }
});

t('石盤「攻擊妨害狀態對手時…」：美極套裝大吾、美極套裝滿充要對手陷入妨害狀態才發動', () => {
  for (const [id, cell, stat] of [['10090100000', 1009010045, 'atk'], ['10128100000', 1012810051, 'spd']]) {
    const pair = realPair(id), mv = { id: 1, name: '攻擊', group: 'move', type: 'normal', cat: 'spec', power: 100, acc: 100, gauge: 1, target: 'opp1' };
    const p = { ...pair, moves: [...pair.moves, mv] };
    for (const [kind, n] of [[null, 0], ['confusion', -1]]) {
      const st = tough(battle(p, { team: [{ pairId: id, level: 150, moveLevel: 5, grid: [cell] }, null, null], pairs: { [id]: p } }));
      if (kind) inflict(kind)(st);
      st.gauge = 6; useMove(st, 1);
      assert.strictEqual(st.enemies.center.stages[stat] || 0, n, `${id} ${kind}`);
    }
  }
});

t('石盤「拍組極巨化招式後下次不消耗計量槽Ｇ」：蕃石郎給我方全體', () => {
  const st = duo('10212000000', { grid: [1800101415] });
  maxMove(st);
  assert.deepStrictEqual(st.units.slice(0, 2).map(u => !!u.freeNext), [true, true]);
});

t('訓練家招式補上的效果：拍組倒數、計量槽加速、能力和下次增強，「我方」給所選的隊友', () => {
  // [拍組, 招式, 倒數（不含訓練家招式本身的 1）, 計量槽加速, 隊友的能力, 隊友的下次增強, 隊友的下次狀態]
  for (const [id, moveId, cd, accel, stages, boosts = {}, flag] of [
    ['10021800001', 10215, 1, false, { atk: 4 }, {}, 'seNext'],
    ['10098000002', 10988, 1, false, {}, {}, 'seNext'],
    ['10099000003', 10997, 0, false, { atk: 4, crit: 3 }, {}, 'seNext'],
    ['10106110000', 11062, 1, false, { spa: 4, crit: 3 }],
    ['10116000002', 11167, 0, false, { spa: 4, crit: 3 }],
    ['10122000002', 11226, 1, false, {}, { phys: 2 }, 'freeNext'],
    ['10123000002', 11231, 1, false, {}, { sync: 5 }, 'seNext'],
    ['10160400000', 11602, 1, false, {}],
    ['10162000002', 11628, 0, true, { atk: 4, crit: 3 }],
    ['10194000001', 11949, 1, false, { atk: 4, crit: 3 }],
    ['10212000000', 12120, 0, true, { spa: 4, crit: 3 }],
    ['10352000000', 13520, 0, true, { spa: 4, crit: 3 }],
    ['10017000002', 10177, 0, true, { def: 4 }],
  ]) {
    const st = duo(id), [me, ally] = st.units;
    st.syncCd = 9; st.field.gaugeAccel = null;
    const was = { ...ally.stages }, up = { ...ally.upNext }, mine = { ...me.stages };
    me.seNext = me.freeNext = ally.seNext = ally.freeNext = false;
    const r = trainerMove(st, moveId, 1);
    assert.strictEqual(st.syncCd, 8 - cd, `${id} ${r.warn}`);
    assert.strictEqual(!!st.field.gaugeAccel, accel, id);
    for (const s of ['atk', 'def', 'spa', 'spd', 'spe', 'crit']) {
      assert.strictEqual((ally.stages[s] || 0) - (was[s] || 0), stages[s] || 0, `${id} ${s}`);
      assert.strictEqual(me.stages[s] || 0, mine[s] || 0, `${id} 自己 ${s}`);
    }
    for (const c of ['phys', 'spec', 'sync']) if (boosts[c]) assert.ok((ally.upNext[c] || 0) - (up[c] || 0) >= boosts[c], `${id} ${c}`);
    for (const f of ['seNext', 'freeNext']) assert.deepStrictEqual([!!me[f], !!ally[f]], [false, f === flag], `${id} ${f}`);
  }
});

t('其他招式補上的效果：自己和全隊的訓練家招式、絕佳強化、招式計量槽填充', () => {
  const lillie = duo('10118420000');
  trainerMove(lillie, 11186);
  assert.ok(lillie.field.gaugeAccel);
  const rika = duo('10302000000');
  trainerMove(rika, 13020);
  assert.ok(rika.field.gaugeAccel);

  const st = duo('10212000000');
  E.act(st, { slot: 0, kind: 'move', moveId: 19160, target: 'center', allyTarget: 1 });
  assert.deepStrictEqual(st.units.slice(0, 2).map(u => !!u.seNext), [false, true]);

  const hop = fxBattle('10243000000');
  hop.gauge = 1; useMove(hop, 19100);
  assert.ok(hop.gauge >= 4, String(hop.gauge));

  const red = fxBattle('10000000000');
  trainerMove(red, 10000);
  assert.strictEqual(red.units[0].stages.atk || 0, 0);
  red.units[0].mega = true; trainerMove(red, 10000);
  assert.strictEqual(red.units[0].stages.atk, 3);

  const steven = fxBattle('10090100000'), was = { ...steven.units[0].stages };
  trainerMove(steven, 10901);
  assert.strictEqual(steven.field.terrain?.type, 'psychic');
  assert.deepStrictEqual(['atk', 'def', 'spa', 'spd', 'spe'].map(s => (steven.units[0].stages[s] || 0) - (was[s] || 0)), [0, 2, 2, 2, 2]);

  const cynthia = fxBattle('10091400000');
  cynthia.field.circles = {}; useMove(cynthia, 8211);
  assert.ok(cynthia.field.circles.sinnoh_def);

  const tera = tough(fxBattle('10356000000'));
  useMove(tera, 4042);
  assert.strictEqual(tera.field.terrain?.type, 'grass');
  tera.field.terrain = null; tera.units[0].uses[4042] = 0; tera.gauge = 6;
  useMove(tera, 4042);
  assert.strictEqual(tera.field.terrain, null);
});

t('同步招式補上的效果：全隊能力、抵抗、狀態條件和開放條件', () => {
  const lance = duo('10111000004');
  useMove(lance, 8201); lance.gauge = 6;
  const was = lance.units.slice(0, 2).map(u => ({ ...u.stages }));
  useMove(lance, 6252);
  lance.units.slice(0, 2).forEach((u, i) => { for (const s of ['atk', 'def', 'spa', 'spd', 'spe']) assert.strictEqual((u.stages[s] || 0) - (was[i][s] || 0), 1, s); });

  const lillie = duo('10118420000');
  useMove(lillie, 47); lillie.gauge = 6;
  for (const u of lillie.units) if (u) u.seNext = u.freeNext = false;
  useMove(lillie, 6092);
  assert.deepStrictEqual(lillie.units.slice(0, 2).map(u => [!!u.seNext, !!u.freeNext]), [[true, true], [true, true]]);

  const marshal = tough(fxBattle('10099000003'));
  useMove(marshal, 19570);
  marshal.gauge = 6; useMove(marshal, 6151);
  marshal.gauge = 6; useMove(marshal, 6151);
  assert.strictEqual(marshal.enemies.center.rebuff.fighting, -1);

  const nemona = tough(fxBattle('10352400000'));
  useMove(nemona, 92); nemona.gauge = 6;
  const spd = Object.values(nemona.enemies).map(e => e.stages.spd || 0);
  useMove(nemona, 6155);
  Object.values(nemona.enemies).forEach((e, i) => assert.strictEqual((e.stages.spd || 0) - spd[i], -3, e.mon));

  for (const [kind, want] of [['confusion', {}], ['paralysis', { def: -2 }], ['burn', { spd: -2 }], ['flinch', { spe: -2 }]]) {
    const st = tough(fxBattle('10108100000'));
    inflict(kind)(st);
    useMove(st, 6086);
    for (const s of ['def', 'spd', 'spe']) assert.strictEqual(st.enemies.center.stages[s] || 0, want[s] || 0, `${kind} ${s}`);
  }
  const ingo = kind => { const st = tough(fxBattle('10108100000')); inflict(kind)(st); st.units[0].upNext.spec = 0; useMove(st, 6086); return [!!st.units[0].freeNext, st.units[0].upNext.spec]; };
  const [, base] = ingo('burn');
  assert.deepStrictEqual([ingo('burn')[0], ingo('trap')[0], ingo('confusion')[1] - base], [false, true, 1]);

  // 蕃石郎要先使出訓練家招式，紫竽要在招式計量槽加速狀態
  for (const [id, moveId, trainer] of [['10212000000', 6122, 12120], ['10352000000', 6115, 13520]]) {
    const st = tough(fxBattle(id)), open = () => E.availableActions(st, 0).find(a => a.move.id === moveId).ok;
    assert.strictEqual(open(), false, id);
    trainerMove(st, trainer);
    assert.strictEqual(open(), true, id);
  }
});

t('極巨化招式補上的效果：電氣場地、對手全體防禦或特攻 −2', () => {
  const elesa = tough(fxBattle('10106110000'));
  maxMove(elesa);
  assert.strictEqual(elesa.field.terrain?.type, 'electric');
  for (const [id, stat] of [['10108100000', 'def'], ['10212000000', 'spa']]) {
    const st = tough(fxBattle(id));
    maxMove(st);
    for (const e of Object.values(st.enemies)) assert.strictEqual(e.stages[stat], -2, `${id} ${e.mon}`);
  }
});

t('消耗祈願次數的同步招式：哈烏、小陽、美月、剛石用完次數就不再發動', () => {
  for (const [id, moveId, fuel, uses, prep, cat, each] of [
    ['10098000002', 6195, 19660, 2, 655, null, 0],
    ['10122000002', 6170, 19640, 2, 421, 'phys', 2],
    ['10123000002', 6220, 19680, 2, 583, 'phys', 1],
    ['10284410000', 6176, 18501, 3, 416, 'phys', 2],
  ]) {
    const st = tough(fxBattle(id)), u = st.units[0];
    for (const k of ['atk', 'spa']) u.stages[k] = 6;
    useMove(st, prep);
    const field = () => id === '10284410000' ? !!st.field.circles.sinnoh_phys : !!st.field.zone;
    const clear = () => { st.field.zone = null; st.field.circles = {}; st.gauge = 6; st.syncCd = 9; u.upNext.phys = 0; u.uses[moveId] = 0; };
    for (let i = 1; i <= uses; i++) {
      clear(); useMove(st, moveId);
      assert.strictEqual(u.uses[fuel], i, id);
      assert.strictEqual(field(), true, id);
      if (cat) assert.ok(u.upNext[cat] >= each, `${id} ${u.upNext[cat]}`);
      if (id === '10098000002') assert.strictEqual(st.syncCd, 6);   // 自己的 1 次 ＋ 減少 2 次
    }
    clear(); useMove(st, moveId);
    assert.deepStrictEqual([u.uses[fuel], field(), u.upNext.phys, st.syncCd], [uses, false, 0, 8], id);
  }
});

// ── 格拉吉歐（學院）：記憶模擬器 ──
t('記憶模擬器：只有破壞光線・Ｚ變成所選對手的弱點屬性，打到的其他對手也用同一個屬性', () => {
  const gladion = (center, side) => {
    const st = tough(fxBattle('10119400000'));
    for (const [pos, e] of Object.entries(st.enemies)) e.weak = pos === 'center' ? center : side;
    st.units[0].open[6141] = true;
    return st;
  };
  for (const [weak, zh] of [['fairy', '妖精'], ['ghost', '幽靈'], ['dragon', '龍']]) {
    const st = gladion(weak, 'grass'), lines = fxLines(st, moveOf(st, 6141));
    assert.strictEqual(lines['招式屬性'], `${zh}（記憶模擬器）`);
    assert.match(lines['倍率'], /效果絕佳 ×2/);
    assert.ok(!('招式屬性' in fxLines(st, moveOf(st, 63))));
    assert.doesNotMatch(fxLines(st, moveOf(st, 63))['倍率'], /效果絕佳/);
    assert.ok(!('招式屬性' in fxLines(st, st.units[0].sync)));
  }
  const st = gladion('fairy', 'grass');
  assert.ok(Object.keys(st.enemies).length > 1);
  const r = useMove(st, 6141), line = pos => Object.fromEntries(r.hits.find(h => h.pos === pos).d.lines);
  for (const h of r.hits) {
    assert.strictEqual(line(h.pos)['招式屬性'], '妖精（記憶模擬器）');
    assert.strictEqual(/效果絕佳/.test(line(h.pos)['倍率']), h.pos === 'center', h.pos);
  }
});

// ── 「對手」的條件逐個對手看；目標真的陷入狀態才會擴散 ──
const deepHas = (o, f) => !!o && typeof o === 'object' && (f(o) || Object.values(o).some(v => deepHas(v, f)));
// 所有拍組的被動、石盤格、超覺醒和幸運技能
function everyPassive() {
  const fs = require('fs'), dir = path.join(__dirname, '..', 'data', 'pairs'), out = [];
  for (const f of fs.readdirSync(dir).filter(n => /^\d+\.js$/.test(n))) {
    const pair = require(path.join(dir, f));
    const walk = o => {
      if (!o || typeof o !== 'object') return;
      const triggers = o.triggers || o.effect?.triggers;
      if (o.name && Array.isArray(triggers)) out.push({ pair, name: o.name, desc: o.desc || '', triggers });
      Object.values(o).forEach(walk);
    };
    walk(pair);
  }
  return out;
}
const canHitAll = (pair, moveId) => deepHas(pair, o => o.targetsAllScope && o.targetsAllScope !== 'sync')   // 攻擊成功的觸發不含拍組招式
  || deepHas(pair, o => ['phys', 'spec'].includes(o.cat) && o.target === 'oppAll' && !['sync', 'max'].includes(o.group) && (!moveId || o.id === moveId));
const SIDES = ['left', 'center', 'right'];
const statusOn = (kind, ...sides) => st => { for (const pos of sides) st.enemies[pos].status[kind] = { until: Infinity, acts: Infinity }; };
// 石盤全開、所有招式都開放，有機率的效果當作沒發生
function openBattle(id, { tera, ...opts } = {}) {
  const st = tough(fxBattle(id, { grid: realPair(id).grid.map(c => c.cell), ...opts, config: { chanceAssume: 'skip', randomAssume: 'best', ...opts.config } })), u = st.units[0];
  for (const k of Object.keys(u.open)) u.open[k] = true;
  if (tera) E.terastallize(st, u);
  return st;
}

t('打得到全體的拍組：「攻擊…的對手時」的效果都逐個對手看條件', () => {
  const bad = [];
  for (const { pair, name, triggers } of everyPassive()) for (const tr of triggers) {
    if (tr.if && /^(after|team)AttackHit$/.test(tr.on) && /target|superEffective/.test(JSON.stringify(tr.if)) && deepHas(tr.do, o => ['hitTargets', 'target'].includes(o.who))
      && (tr.on === 'teamAttackHit' || canHitAll(pair, tr.moveId))) bad.push(`${pair.short} ${name}`);
  }
  assert.deepStrictEqual(bad, []);
});

t('「讓對手全體拍組陷入相同的狀態」：都要目標真的陷入才擴散', () => {
  const bad = [], found = new Set();
  for (const { pair, name, desc, triggers } of everyPassive()) {
    if (!/讓對手全體拍組陷入相同/.test(desc)) continue;
    const spread = triggers.filter(tr => deepHas(tr.do, o => o.op === 'status' && o.who === 'opps'));
    found.add(pair.id);
    if (!spread.length || spread.some(tr => tr.if?.k !== 'inflictedOnTarget')) bad.push(`${pair.short} ${name}`);
  }
  assert.ok(found.size >= 21);
  assert.deepStrictEqual(bad, []);
});

t('打全體時，只有符合條件的對手能力下降，選哪個當目標都一樣', () => {
  for (const [id, moveId, kind, opts] of [
    ['10216000000', 59, 'confusion'],                // 水京：石盤
    ['10011100000', 786, 'poison'],                  // 霍米加：被動
    ['10011100000', 786, 'paralysis'],
    ['10149000001', 52, 'burn'],                     // 卡奇：被動把單體招式變成全體
    ['10029400000', 4055, 'trap', { tera: true }],   // 亞莎：太晶爆發
    ['10004100000', 545, 'burn'],                    // 鬥子：石盤，火焰彈打全體（拍組招式不算「以該對手為對象的招式」）
    ['10250800000', 6244, 'confusion'],              // 彩豆
    ['10000100000', 6000, 'paralysis', { grid: [] }],   // 赤紅（異裝）、美月（阿羅拉）、奧利薇：條件寫在招式裡
    ['10123800000', 6074, 'poison', { grid: [] }],
    ['10263000000', 599, 'poison', { grid: [] }],
  ]) {
    const stages = prep => {
      const st = openBattle(id, opts);
      prep(st);
      st.field.terrain = { type: 'electric', until: Infinity }; st.units[0].stages.spa = 1; st.field.circles = { kanto_phys: { key: 'kanto_phys', name: '關都鬥陣（物理）', cat: 'phys', level: 0, until: Infinity } };   // 開放條件
      E.act(st, { slot: 0, kind: 'move', moveId, target: 'center' });
      return SIDES.map(pos => JSON.stringify(st.enemies[pos].stages));
    };
    const none = stages(() => {});
    for (const sides of [['left'], ['center'], ['left', 'right'], SIDES]) {
      const got = stages(statusOn(kind, ...sides));
      assert.deepStrictEqual(SIDES.filter((_, i) => got[i] !== none[i]), sides, `${id} ${kind} ${sides}`);
    }
  }
});

t('隨機妨害狀態挑隊伍用得到的那一種：逐個對手看的條件也算，擴散狀態的條件不算', () => {
  const picked = (mate, grid) => {
    const id = '10119400000', st = tough(battle(realPair(id), {
      team: [{ pairId: id, level: 150, moveLevel: 5, grid: [1011940045] }, { pairId: mate, level: 150, moveLevel: 5, grid }, null],
      pairs: { [id]: realPair(id), [mate]: realPair(mate) },
      config: { enemyMode: 'actions', enemyEvery: Infinity, foeActs: false, gaugeStart: 6, randomAssume: 'best' },
    }));
    st.enemies.center.weak = 'normal';
    useMove(st, 63);
    return Object.keys(st.enemies.center.status);
  };
  assert.deepStrictEqual(picked('10223000000', []), ['confusion']);             // 阿潮：沒有用得到的，依順序
  assert.deepStrictEqual(picked('10223000000', [1022300017]), ['trap']);        // 攻擊束縛中的對手時攻擊下降
  assert.deepStrictEqual(picked('10029400000', [1002940013]), ['confusion']);   // 亞莎：擴散束縛不是用得到束縛
});

t('阿爾套裝阿響：隊友打全體時，也只降低陷入異常狀態的對手', () => {
  const id = '10112900000', mate = '10216000000';
  const total = e => Object.values(e.stages).reduce((a, b) => a + b, 0);
  const run = prep => {
    const st = tough(battle(realPair(id), {
      team: [{ pairId: id, level: 150, moveLevel: 5 }, { pairId: mate, level: 150, moveLevel: 5 }, null],
      pairs: { [id]: realPair(id), [mate]: realPair(mate) },
      config: { enemyMode: 'actions', enemyEvery: Infinity, foeActs: false, gaugeStart: 6, chanceAssume: 'skip', randomAssume: 'best' },
    }));
    prep(st);
    E.act(st, { slot: 1, kind: 'move', moveId: 59, target: 'center' });
    return SIDES.map(pos => total(st.enemies[pos]));
  };
  assert.deepStrictEqual(run(statusOn('burn', 'left')), [-1, 0, 0]);
  assert.deepStrictEqual(run(statusOn('burn', 'center', 'right')), [0, -1, -1]);
});

t('格拉吉歐（學院）：效果絕佳時的妨害狀態只給效果絕佳的對手', () => {
  for (const weak of [['grass', 'fairy', 'grass'], ['fairy', 'fairy', 'grass']]) {
    const st = openBattle('10119400000');
    SIDES.forEach((pos, i) => { st.enemies[pos].weak = weak[i]; });
    useMove(st, 6141);
    assert.deepStrictEqual(SIDES.map(pos => Object.keys(st.enemies[pos].status).length > 0), weak.map(x => x === 'fairy'));
  }
});

t('擴散狀態：目標免疫、已經陷入或沒命中時，其他對手都不會陷入', () => {
  for (const [id, moveId, kind] of [
    ['10003100000', 261, 'burn'], ['10029400000', 83, 'trap'], ['10044400000', 328, 'trap'], ['10091900000', 328, 'trap'],
    ['10101900000', 47, 'sleep'], ['10106800000', 609, 'paralysis'], ['10106800000', 84, 'paralysis'],
    ['10108100000', 109, 'confusion'], ['10108100000', 261, 'burn'], ['10111000001', 86, 'paralysis'], ['10112900000', 86, 'paralysis'],
    ['10130400000', 78, 'paralysis'], ['10146000000', 92, 'toxic'], ['10147400000', 261, 'burn'], ['10148400000', 261, 'burn'],
    ['10148410000', 844, 'burn'], ['10148410000', 6118, 'burn'], ['10225000000', 92, 'toxic'], ['10226000000', 92, 'toxic'],
    ['10227000000', 92, 'toxic'], ['10247800000', 261, 'burn'], ['10348000000', 92, 'toxic'], ['10352400000', 92, 'toxic'],
  ]) {
    const run = (prep, miss) => {
      const pair = realPair(id), learn = (pair.learnable || []).some(m => m.id === moveId);
      const st = openBattle(id, { moves: learn ? [moveId] : undefined, config: { chanceAssume: 'apply' } });
      for (const e of Object.values(st.enemies)) e.statusImmune = new Set();
      prep(st);
      E.act(st, { slot: 0, kind: 'move', moveId, target: 'center', miss });
      return SIDES.map(pos => !!st.enemies[pos].status[kind]);
    };
    const why = `${id} ${moveId}`;
    assert.deepStrictEqual(run(() => {}), [true, true, true], why);
    assert.deepStrictEqual(run(st => st.enemies.center.statusImmune.add(kind)), [false, false, false], why + ' 免疫');
    assert.deepStrictEqual(run(statusOn(kind, 'center')), [false, true, false], why + ' 已經陷入');
    const u = openBattle(id).units[0];
    if (u.pair.moves.concat(u.pair.learnable || []).find(m => m.id === moveId).acc && !u.passives.some(p => p.sureHit)) {   // 必中的招式不會沒命中
      assert.deepStrictEqual(run(() => {}, true), [false, false, false], why + ' 沒命中');
    }
  }
});

// ── 首次達到Ｎ階、瀕死前、型態變化 ──
t('美極套裝彼特：下次物理／特殊增強首次達到 6 階時計數−3、特殊再+3，各只發動一次', () => {
  const pairs = passivePair('10246100000', 99026101), boosts = st => [st.units[0].upNext.phys, st.units[0].upNext.spec];
  const cdDiff = () => pairs[0].syncCd - pairs[1].syncCd;
  const both = id => pairs.forEach(st => { st.syncCd = 9; useMove(st, id); });
  both(19170);
  assert.deepStrictEqual([boosts(pairs[0]), cdDiff()], [[4, 4], 0]);
  both(19170);
  assert.deepStrictEqual([boosts(pairs[0]), boosts(pairs[1]), cdDiff()], [[8, 10], [8, 8], -3]);
  for (const st of pairs) { Object.assign(st.units[0].upNext, { phys: 0, spec: 0 }); st.units[0].uses = {}; }
  both(19170); both(19170);
  assert.deepStrictEqual([boosts(pairs[0]), boosts(pairs[1]), cdDiff()], [[8, 8], [8, 8], 0]);
  // 超覺醒 5：開場 2 階，第一次驅勁能量就到 6 階
  const st = fxBattle('10246100000', { sa: 5 });
  useMove(st, 19170);
  assert.deepStrictEqual(boosts(st), [6, 9]);
});

t('首次達到Ｎ階：變成２倍跨過去也算，已經在Ｎ階以上再提高不算', () => {
  const mv = onUse => ({ id: 61, name: '增強', group: 'move', type: null, cat: 'status', power: 0, acc: 0, gauge: 0, target: 'self', onUse });
  const run = (onUse, from) => {
    const st = battle(testPair(mv(onUse), { passives: [{ name: '首次６階', triggers: [{ on: 'boostReached', boost: 'phys', reach: 6, firstForTrigger: true, do: [{ op: 'critNext', who: 'self' }] }] }] }));
    Object.assign(st.units[0].upNext, { phys: from, spec: from });
    useMove(st, 61);
    return st.units[0].critNext;
  };
  const plus = cat => [{ op: 'upNext', who: 'self', cat, n: 2 }], dbl = [{ op: 'doubleUpNext', who: 'self', cat: 'phys' }];
  assert.deepStrictEqual([run(plus('phys'), 3), run(plus('phys'), 4), run(plus('phys'), 6), run(plus('spec'), 4), run(dbl, 2), run(dbl, 3)], [false, true, false, false, false, true]);
});

const EXPLOSION = { id: 153, name: '大爆炸', group: 'move', type: 'normal', cat: 'phys', power: 350, acc: 100, target: 'oppAll' };
const faintNow = st => E.act(st, { slot: 0, kind: 'faint' });
t('瀕死時爆炸：退場前對所有對手使出大爆炸，傷害算在這一筆', () => {
  for (const id of ['10282100000', '10143000000', '10206000000', '18000020521', '18000020711', '10369000001']) {
    const st = tough(fxBattle(id)), u = st.units[0];
    const want = SIDES.map(pos => E.calcDamage(st, u, EXPLOSION, pos, { nTargets: 3 }).avg);
    const r = faintNow(st);
    assert.deepStrictEqual(SIDES.map(pos => r.hits.find(h => h.pos === pos).dealt), want, id);
    assert.ok(want.every(d => d > 0) && u.ko, id);
    assert.strictEqual(r.dmg, want.reduce((a, b) => a + b, 0));
    assert.strictEqual(st.enemies.center.hp, 1e9 - want[1]);
    assert.strictEqual(faintNow(st).hits.length, 0, '已經瀕死的不會再爆炸一次');
  }
  const plain = tough(fxBattle('10250800000'));
  assert.strictEqual(faintNow(plain).hits.length, 0);
});

t('美極套裝阿球：瀕死前計數−9；開場就瀕死時只算計數，不扣對手 HP', () => {
  const st = tough(fxBattle('10282100000'));
  st.syncCd = 12;
  faintNow(st);
  assert.strictEqual(st.syncCd, 3);
  const start = tough(fxBattle('10282100000'));
  start.syncCd = 12;
  E.faintAllies(start, [0]);
  assert.deepStrictEqual([start.syncCd, start.units[0].ko, start.enemies.center.hp], [3, true, 1e9]);
  const other = tough(fxBattle('10143000000'));
  other.syncCd = 12;
  faintNow(other);
  assert.strictEqual(other.syncCd, 12);
});

const STEVEN = '10090100000';
const FORMS = {   // 訓練家招式：[四個招式, 換上的兩個被動, 攻擊／特攻／速度倍率 %]
  10901: [[354, 105, 428, 322], [13015901, 22010202], [100, 100, 100]],
  10907: [[354, 182, 428, 322], [23011301, 17049202], [200, 200, 100]],
  10908: [[354, 105, 428, 104], [15012002, 19022101], [100, 100, 160]],
  10909: [[354, 105, 428, 334], [23011209, 18100409], [50, 50, 50]],
};
const steven = (trainer, opts) => { const st = tough(fxBattle(STEVEN, { grid: realPair(STEVEN).grid.map(c => c.cell), ...opts })); if (trainer) trainerMove(st, trainer); return st; };
t('美極套裝大吾：四種型態換掉招式、兩個被動和能力值', () => {
  for (const [id, [moves, passives, scale]] of Object.entries(FORMS)) {
    const st = steven(Number(id)), u = st.units[0];
    assert.deepStrictEqual(u.moves.map(m => m.id), moves, id);
    const ids = u.passives.map(p => p.id).filter(Boolean);
    assert.deepStrictEqual([18095201, ...passives].filter(x => !ids.includes(x)), [], id);
    assert.ok(!ids.includes(18090101) && !ids.includes(17043101), id);
    // 倍率乘在等級能力值＋潛力＋EX 體系＋裝備上，石盤能力格之後才加
    const stat = (k, pct) => Math.floor((u.base[k] + u.formFlat[k]) * pct / 100) + u.flat[k] - u.formFlat[k];
    for (const [cat, k, pct] of [['phys', 'atk', scale[0]], ['spec', 'spa', scale[1]]]) {
      u.stages[k] = 0;
      assert.match(fxLines(st, { ...u.sync, cat })['攻擊方'], new RegExp(` ${stat(k, pct)}(（|$| )`), `${id} ${k}`);
    }
    u.stages.spe = 0;
    assert.strictEqual(E.teamSpeed(st)[0], stat('spe', scale[2]), id);
    assert.strictEqual(u.moves.find(m => m.id === 354).acc, 100, '石盤「精神突進：命中率+10」');
    assert.ok(/找不到/.test(String(trainerMove(st, 10907).warn)), '換掉之後訓練家招式不能再用');
  }
});

t('美極套裝大吾：能力下降反轉讓精神突進的特攻−2 變成+2', () => {
  const st = steven(10901, { grid: [] }), u = st.units[0];
  assert.strictEqual(u.stages.spa, 2);
  const r = useMove(st, 354);
  assert.ok(r.dmg > 0 && r.events.includes('美極套裝大吾的能力下降反轉：特攻+2'), r.events.join('；'));
  assert.strictEqual(u.stages.spa, 4);
  // 弗拉達利「破壞世界！」降低自己的防禦和特防：點了石盤「能力下降反轉」才反轉
  const id = '10196000000', cell = realPair(id).grid.find(c => c.name === '能力下降反轉').cell;
  const drop = grid => { const s = fxBattle(id, { grid }); const mv = s.units[0].moves.find(m => deepHas(m, o => o.op === 'stat' && o.who === 'self' && o.n === -1)); trainerMove(s, mv.id); return [s.units[0].stages.def, s.units[0].stages.spd]; };
  assert.deepStrictEqual([drop([]), drop([cell])], [[-1, -1], [1, 1]]);
});

t('美極套裝大吾：各型態的被動', () => {
  // 攻擊：拍組招式打全體，威力不分攤
  const atk = steven(10907), solo = E.calcDamage(atk, atk.units[0], atk.units[0].sync, 'center', {}).avg;
  const hits = syncNow(atk).hits;
  assert.strictEqual(hits.length, 3);
  assert.strictEqual(hits.find(h => h.pos === 'center').d.avg, solo);
  // 攻擊：30% 機率下次物理、特殊各+1
  const lucky = steven(10907, { config: { chanceAssume: 'apply' } });
  useMove(lucky, 428);
  assert.deepStrictEqual([lucky.units[0].upNext.phys, lucky.units[0].upNext.spec], [1, 2]);
  // 速度：第一次變化招式計數−2、計量槽加速
  const spe = steven(10908);
  spe.syncCd = 9; useMove(spe, 104);
  assert.deepStrictEqual([spe.syncCd, !!spe.field.gaugeAccel], [6, true]);
  useMove(spe, 104);
  assert.strictEqual(spe.syncCd, 5);
  // 防禦：鐵壁變成全隊防禦+2；每次變化招式全隊特防+2
  const pair = realPair(STEVEN), mate = realPair('10250800000');
  const def = tough(battle(pair, { team: [{ pairId: pair.id, level: 150 }, { pairId: mate.id, level: 150 }, null], pairs: { [pair.id]: pair, [mate.id]: mate }, config: { enemyMode: 'actions', enemyEvery: Infinity, foeActs: false, gaugeStart: 6 } }));
  trainerMove(def, 10909); useMove(def, 334);
  assert.deepStrictEqual(def.units.slice(0, 2).map(u => [u.stages.def, u.stages.spd]), [[2, 2], [2, 2]]);
});

// ── 自我再生、對戰中來回切換的型態 ──
const formBattle = (id, opts) => { const st = tough(fxBattle(id, { grid: [], ...opts })); for (const e of Object.values(st.enemies)) e.weak = 'fairy'; return st; };
const cellsOf = (id, ...names) => names.map(n => { const c = realPair(id).grid.find(x => x.name === n); assert.ok(c, `${id} ${n}`); return c.cell; });
const unlock6 = st => { st.units[0].teamHits = 10; return st; };   // 「我方使出招式攻擊命中１０次時」
const upOf = st => [st.units[0].upNext.phys, st.units[0].upNext.spec];

t('琴音（冠軍）、八朔、寇沙、烏栗：打全體時所有對手降同一種能力', () => {
  const run = (id, moveId, grid, config) => {
    const st = tough(battle(realPair(id), {
      team: [{ pairId: id, level: 150, moveLevel: 5, grid }, null, null], pairs: { [id]: realPair(id) },
      // ５０％ 的追加次數設成一定發生；館主的對手不限能力
      leader: 'blaine', config: { enemyMode: 'actions', enemyEvery: Infinity, foeActs: false, gaugeStart: 6, chanceAssume: 'apply', ...config },
    }));
    for (const e of Object.values(st.enemies)) e.status.burn = { until: Infinity, acts: Infinity };
    if (moveId === 6202) trainerMove(st, 19160, 0);   // 自己使出１次招式後才開放
    useMove(st, moveId);
    return foeDrops(st);
  };
  for (const [id, moveId, total, ...cells] of [
    ['10002900000', 6202, -2, '攻擊灼傷中的對手時同一能力２↓９'],
    ['10335000000', 784, -2], ['10337000000', 157, -2],
    ['10357000000', 4041, -4],   // 兩次各抽一種
  ]) {
    const grid = cellsOf(id, ...cells), base = run(id, moveId, grid, { randomAssume: 'skip' }), kinds = new Set();
    const check = config => {
      const diff = run(id, moveId, grid, config).map((d, i) => d.map((n, j) => n - base[i][j])), at = `${id} ${moveId} ${JSON.stringify(config)}`;
      assert.deepStrictEqual(diff.slice(1), [diff[0], diff[0]], at);
      assert.strictEqual(diff[0].reduce((a, b) => a + b, 0), total, at);
      return String(diff[0]);
    };
    check({ randomAssume: 'best' });
    for (let randomSeed = 1; randomSeed <= 12; randomSeed++) kinds.add(check({ randomAssume: 'roll', randomSeed }));
    assert.ok(kinds.size > 3, `${id} ${moveId} 只抽到 ${kinds.size} 種`);
  }
});

// 「以對手為對象的招式成功時」的被動或石盤：使出一招，和拿掉它時比較，對手（左中右）和我方（自己、隊友）的能力差多少
const ON_FOE = { 越橘: ['10048800001', '對手中招後攻擊防禦↓９'], 亞堤: ['10170400000', '對手中招後攻擊特攻↑Ｇ５'], 望羅: ['10297000000', '對手中招後防禦特防↓９'],
  八朔: ['10335000000', '對手中招後同一能力２↓９'], 小光: ['10116410000', '對手中寶可夢招式後能力下降９'] };
const UNCHANGED = [{}, {}, {}, {}, {}];
function onFoe(who, moveId, config, action) {
  const [id, name] = ON_FOE[who], mate = '10090000000';   // 大吾：隊伍主力打物理
  const grid = realPair(id).grid.filter(c => c.name === name).map(c => c.cell);
  const run = keep => {
    const st = tough(battle(null, {
      leader: 'blaine', team: [{ pairId: id, level: 150, moveLevel: 5, grid }, { pairId: mate, level: 150, moveLevel: 5 }, null], pairs: { [id]: realPair(id), [mate]: realPair(mate) },
      config: { enemyMode: 'actions', enemyEvery: Infinity, foeActs: false, gaugeStart: 6, chanceAssume: 'apply', randomAssume: 'best', ...config },
    }));
    const u = st.units[0];
    assert.ok(u.passives.some(p => p.name === name), who);
    if (!keep) u.passives = u.passives.filter(p => p.name !== name);
    u.open[moveId] = true;
    const r = E.act(st, { slot: 0, kind: 'move', moveId, target: 'center', ...action });
    return { events: r.events.filter(e => e.includes(name)).join(' / '), stages: [st.enemies.left, st.enemies.center, st.enemies.right, u, st.units[1]].map(x => SEVEN.map(n => x.stages[n] || 0)) };
  };
  const on = run(true), off = run(false);
  return { events: on.events, diff: on.stages.map((x, n) => Object.fromEntries(SEVEN.map((stat, j) => [stat, x[j] - off.stages[n][j]]).filter(([, v]) => v))) };
}

t('「以對手為對象的招式成功時」：越橘（便裝）、亞堤（2021春季）、望羅、八朔、小光（2023新春）的變化招式也算', () => {
  const up = { atk: 1, spa: 1 }, def2 = { def: -2 };
  for (const [who, moveId, want] of [
    ['越橘', 289, [{}, { atk: -1, def: -1 }, {}, {}, {}]],    // 搶奪
    ['亞堤', 118, [{}, {}, {}, up, up]],                        // 揮指
    ['望羅', 6053, [{}, { def: -1, spd: -1 }, {}, {}, {}]],   // 妙技・揮指
    ['八朔', 43, [def2, def2, def2, {}, {}]],                   // 瞪眼（全體）
    ['小光', 297, [{}, def2, {}, {}, {}]],                      // 羽毛舞；被動「能力下降效果２倍」
    ['小光', 298, [def2, def2, def2, {}, {}]],                  // 搖晃舞（全體）
  ]) {
    assert.deepStrictEqual(onFoe(who, moveId).diff, want, `${who} ${moveId}`);
    const skip = onFoe(who, moveId, { randomAssume: 'skip' });
    assert.deepStrictEqual(skip.diff, UNCHANGED);
    if (E.METRONOME[moveId]) assert.strictEqual(skip.events, '', `${who}：沒有抽出招式`);
    else assert.match(skip.events, /隨機抽選的效果，假設沒有發生/, `${who} ${moveId}`);
  }
  assert.deepStrictEqual(onFoe('亞堤', 118, { chanceAssume: 'skip' }).diff, UNCHANGED);   // ６０％ 的機率沒發生
  // 隨機清單的每一項都和攻擊命中時相同；揮指使出的是攻擊招式，另外寫變化招式的觸發會發動兩次
  for (const [who, [id, name]] of Object.entries(ON_FOE)) {
    const p = realPair(id), { triggers } = p.passives.find(x => x.name === name) || p.grid.find(x => x.name === name).effect;
    if (who === '小光') { assert.deepStrictEqual(triggers.map(x => x.on), ['afterMoveAtFoe'], name); continue; }   // 寫的是「使出…時」，一個觸發就包括兩種招式
    assert.deepStrictEqual(triggers.find(x => x.on === 'afterMove')?.do, ['亞堤', '望羅'].includes(who) ? undefined : triggers.find(x => x.on === 'afterAttackHit').do, name);
  }
});

t('「以對手為對象的招式成功時」：變化招式沒命中不算；攻擊招式還是只算一次', () => {
  for (const randomAssume of ['best', 'roll', 'skip']) assert.deepStrictEqual(onFoe('八朔', 43, { randomAssume }, { miss: true }), { events: '', diff: UNCHANGED }, randomAssume);
  for (const [who, moveId, want] of [['八朔', 784, { def: -2 }], ['小光', 8044, { def: -2 }], ['望羅', 605, { def: -1, spd: -1 }], ['越橘', 44, { atk: -1, def: -1 }]]) {
    assert.deepStrictEqual(onFoe(who, moveId).diff[1], want, `${who} ${moveId}`);
  }
});

t('說明寫「以對手為對象的…招式」的：同一組打對手的變化招式要會觸發，給我方的變化招式不會', () => {
  const missing = [], extra = [];
  let seen = 0;
  for (const f of require('fs').readdirSync(path.join(__dirname, '../data/pairs')).filter(x => /^\d+\.js$/.test(x))) {
    const p = realPair(f.slice(0, -3));
    const moves = [...p.moves, ...(p.learnable || []), ...(p.formMoves || [])].filter(m => ['move', 'buddy'].includes(m.group) && m.cat === 'status');
    const walk = x => {
      if (!x || typeof x !== 'object') return;
      const on = x.triggers || x.effect?.triggers || [];
      // 揮指使出的是攻擊招式，靠 afterAttackHit，再寫變化招式的觸發會發動兩次；只綁定某一招的（「撞擊：對手中招後…」）不看
      if (/以對手為對象的(寶可夢(的變化)?)?招式/.test(x.desc) && on.some(tr => !tr.moveId)) for (const m of moves) {
        seen++;
        const fires = on.some(tr => (tr.on === 'afterMove' || (tr.on === 'afterMoveAtFoe' && m.target.startsWith('opp') && !E.METRONOME[m.id])) && (!tr.moveId || tr.moveId === m.id) && (!tr.cat || tr.cat === 'status'));
        if (fires !== (m.target.startsWith('opp') && !E.METRONOME[m.id])) (fires ? extra : missing).push(`${p.short} ${x.name} ${m.name}`);
      }
      for (const v of Object.values(x)) walk(v);
    };
    walk(p);
  }
  assert.ok(seen > 25, `只檢查到 ${seen} 個`);
  assert.deepStrictEqual({ missing, extra }, { missing: [], extra: [] });
});

// 遊戲資料裡「以（該）對手為對象的招式」只有招式的條件（PassiveSkillElement 8）；算拍組招式、拍組極巨化招式的被動另有條件（114／144），說明也會寫出來
t('說明寫「以（該）對手為對象的…招式」的效果：沒寫拍組招式就不在拍組招式後觸發，沒寫極巨化招式就不在拍組極巨化招式後觸發', () => {
  const bad = [];
  let seen = 0;
  for (const f of require('fs').readdirSync(path.join(__dirname, '../data/pairs')).filter(x => /^\d+\.js$/.test(x))) {
    const p = realPair(f.slice(0, -3));
    const walk = x => {
      if (!x || typeof x !== 'object') return;
      // 綁定某一招的觸發也看：綁在拍組招式上一樣會在拍組招式後發動
      const on = x.triggers || x.effect?.triggers || [];
      if (/以(該)?對手為對象的/.test(x.desc) && on.length) {
        seen++;
        for (const tr of on) {
          if ((/^(afterSync|teamSync|allyAfterSync)$/.test(tr.on) && !/拍組招式/.test(x.desc)) || (/^(afterMax|teamMax)$/.test(tr.on) && !/極巨化招式/.test(x.desc))) bad.push(`${p.short} ${x.name} ${tr.on}`);
        }
      }
      for (const v of Object.values(x)) walk(v);
    };
    walk(p);
  }
  assert.ok(seen > 50, `只檢查到 ${seen} 個`);
  assert.deepStrictEqual(bad, []);
});

t('望羅石盤「對手中招後防禦特防↓９」：寶可夢招式命中會降，拍組招式命中不會', () => {
  // 和沒點這格比，只看這格的效果
  const run = (kind, grid) => {
    const st = fxBattle('10297000000', { grid, config: { randomAssume: 'best' } });
    st.syncCd = 0;
    E.act(st, kind === 'sync' ? { slot: 0, kind, target: 'center' } : { slot: 0, kind, moveId: 605, target: 'center' });
    const { def, spd } = st.enemies.center.stages;
    return [def, spd];
  };
  const cell = (kind) => run(kind, [1029700008]).map((n, i) => n - run(kind, [])[i]);
  assert.deepStrictEqual(cell('move'), [-1, -1]);
  assert.deepStrictEqual(cell('sync'), [0, 0]);
});

// 揮指（118）、妙技・揮指（6053）：使出隨機一種招式
const [BURGH, VOLO, ELESA] = ['10170400000', '10297000000', '10106400000'];
const metronome = (id, config, grid = [], over) => {
  const mate = '10090000000', st = tough(battle(null, {
    team: [{ pairId: id, level: 150, moveLevel: 5, grid }, { pairId: mate, level: 150, moveLevel: 5 }, null], pairs: { [id]: realPair(id), [mate]: realPair(mate) },
    config: { enemyMode: 'actions', enemyEvery: Infinity, foeActs: false, gaugeStart: 6, ...config }, ...over,
  }));
  st.units[0].open[6053] = true;
  return st;
};
const metroId = id => id === VOLO ? 6053 : 118;
const drawn = r => r.events.map(e => e.match(/隨機抽選，(擲骰抽到|當作抽到傷害最高的|每一招都沒有傷害，當作抽到沒有追加效果的)「(.+)」（共 (\d+) 種）(，傷害未模擬)?$/)).find(Boolean);
const sumDealt = r => r.hits.reduce((a, h) => a + h.dealt, 0);
// 指定抽到哪一招：清單暫時只留那一招
const only = (id, name, fn) => {
  const list = E.METRONOME[id], keep = list.filter(m => m.name === name);
  assert.strictEqual(keep.length, 1, name);
  E.METRONOME[id] = keep;
  try { return fn(); } finally { E.METRONOME[id] = list; }
};

t('揮指：會使出的招式和遊戲表、Serebii 的清單一致', () => {
  // 名稱、屬性、分類、威力、命中率、對象（遊戲表 Move）；追加效果、機率（Serebii）
  const TABLE = {
    118: [
      ['暴風雪', 'ice', 'spec', 126, 70, 'oppAll', 'freeze 0.1'], ['蟲鳴', 'bug', 'spec', 99, 100, 'opp1', 'spd-1 0.1'], ['惡之波動', 'dark', 'spec', 95, 100, 'opp1', 'flinch 0.2'],
      ['龍之波動', 'dragon', 'spec', 100, 100, 'opp1', ''], ['啄鑽', 'flying', 'phys', 100, 100, 'opp1', ''], ['地震', 'ground', 'phys', 100, 100, 'oppAll', ''],
      ['大字爆炎', 'fire', 'spec', 116, 85, 'opp1', 'burn 0.1'], ['地裂', undefined, 'status', undefined, undefined, undefined, ''], ['真氣彈', 'fighting', 'spec', 142, 70, 'opp1', 'spd-1 0.1'],
      ['鐵尾', 'steel', 'phys', 132, 75, 'opp1', 'def-1 0.3'], ['嬉鬧', 'fairy', 'phys', 111, 90, 'opp1', 'atk-1 0.1'], ['強力鞭打', 'grass', 'phys', 118, 85, 'opp1', ''],
      ['精神強念', 'psychic', 'spec', 99, 100, 'opp1', 'spd-1 0.1'], ['岩崩', 'rock', 'phys', 105, 90, 'oppAll', 'flinch 0.3'], ['暗影球', 'ghost', 'spec', 99, 100, 'opp1', 'spd-1 0.2'],
      ['污泥炸彈', 'poison', 'spec', 92, 100, 'opp1', 'poison 0.3'], ['衝浪', 'water', 'spec', 100, 100, 'oppAll', ''], ['打雷', 'electric', 'spec', 124, 70, 'opp1', 'paralysis 0.3'],
      ['三重攻擊', 'normal', 'spec', 117, 100, 'opp1', 'burn,paralysis,freeze 0.2'],
    ],
    // 終極衝擊、破壞光線在遊戲表是一般屬性，望羅的被動變成妖精
    6053: [
      ['爆炸烈焰', 'fire', 'spec', 178, 90, 'opp1', ''], ['爆裂拳', 'fighting', 'phys', 198, 50, 'opp1', 'confusion 1'], ['瘋狂植物', 'grass', 'spec', 178, 90, 'opp1', ''],
      ['終極衝擊', 'fairy', 'phys', 223, 90, 'opp1', ''], ['垃圾射擊', 'poison', 'phys', 194, 80, 'opp1', 'poison 0.3'], ['加農水炮', 'water', 'spec', 178, 90, 'opp1', ''],
      ['破壞光線', 'fairy', 'spec', 223, 90, 'opp1', ''], ['煉獄', 'fire', 'spec', 183, 50, 'opp1', 'burn 1'], ['超級角擊', 'bug', 'phys', 189, 85, 'opp1', ''], ['電磁炮', 'electric', 'spec', 183, 50, 'opp1', 'paralysis 1'],
    ],
  };
  const extra = m => (m.onHit || []).map(x => { assert.strictEqual(x.who, 'hitTargets'); return `${x.stat ? x.stat + x.n : x.kind || x.randomKind.join()} ${x.chance}`; }).join('；');
  assert.deepStrictEqual(Object.fromEntries(Object.entries(E.METRONOME).map(([id, l]) => [id, l.map(m => [m.name, m.type, m.cat, m.power, m.acc, m.target, extra(m)])])), TABLE);
  assert.deepStrictEqual(E.METRONOME[118].filter(m => m.sureHitIf).map(m => [m.name, m.sureHitIf.k, m.sureHitIf.key]), [['暴風雪', 'weather', 'hail'], ['打雷', 'weather', 'rain']]);
});

t('揮指：每一招都是 0 傷害時，不會多送追加效果；「對手中招後…」還是會發動', () => {
  // 小剛第 5 輪：對手沒有異常狀態時傷害是 0
  for (const [id, name] of [[BURGH, '龍之波動'], [ELESA, '龍之波動'], [VOLO, '爆炸烈焰']]) {
    const st = metronome(id, { randomAssume: 'best', chanceAssume: 'apply' }, [], { round: 5 }), r = useMove(st, metroId(id));
    assert.deepStrictEqual([drawn(r).slice(1, 3), sumDealt(r)], [['每一招都沒有傷害，當作抽到沒有追加效果的', name], 0], id);
    for (const p of SIDES) assert.deepStrictEqual(Object.keys(st.enemies[p].status), [], `${id} ${p}`);
    if (id === BURGH) assert.deepStrictEqual([st.units[0].stages.atk, st.units[0].stages.spa], [1, 1]);
    assert.strictEqual(sumDealt(E.act(st, { slot: 1, kind: 'move', moveId: st.units[1].moves.find(m => m.power).id, target: 'center' })), 0, '後面的攻擊也還是 0');
  }
});

t('揮指：計量槽只扣自己的，抽到的攻擊會用掉必中要害、累計命中數；妙技・揮指用完再次封印', () => {
  for (const id of [BURGH, VOLO, ELESA]) {
    const run = randomAssume => only(metroId(id), id === VOLO ? '爆炸烈焰' : '衝浪', () => {
      const st = metronome(id, { randomAssume, gaugeStart: 3 });
      st.units[0].critNext = true;
      st.units[0].passives = st.units[0].passives.filter(p => p.name !== '做生意的機會');   // 攻擊成功時計量槽 +1
      st.units[0].moves = st.units[0].moves.map(m => ({ ...m, onUse: m.onUse?.filter(e => e.op !== 'randomOne') }));   // 抽到招式計量槽加速狀態
      useMove(st, metroId(id));
      return st;
    });
    const best = run('best'), skip = run('skip'), u = best.units[0];
    assert.strictEqual(best.gauge, skip.gauge, id);
    assert.deepStrictEqual([u.critNext, u.ownHits, best.units[1].teamHits, u.casts[metroId(id)], u.firstHitDone[metroId(id)]], [false, id === VOLO ? 1 : 3, id === VOLO ? 1 : 3, 1, true], id);
    assert.deepStrictEqual([skip.units[0].critNext, skip.units[0].ownHits || 0], [true, 0], id);
    if (id === VOLO) assert.deepStrictEqual([u.open[6053], skip.units[0].open[6053]], [false, false]);
  }
});

t('揮指：當作沒發生時沒有傷害，其他都和以前一樣', () => {
  for (const id of [BURGH, VOLO, ELESA]) {
    const st = metronome(id), u = st.units[0], r = useMove(st, metroId(id));
    assert.deepStrictEqual([r.hits, r.dmg, u.casts[metroId(id)]], [[], 0, 1], id);
    assert.strictEqual(r.events.filter(e => e.endsWith('：隨機使出一種招式，假設沒有造成傷害')).length, 1, id);
  }
});

t('揮指：最有利時使出總傷害最高的招式，數字等於直接使出那一招', () => {
  for (const id of [BURGH, VOLO, ELESA]) for (const only of [false, true]) for (const weak of ['fire', 'ground', 'bug', 'rock']) {
    const setup = () => {
      const st = metronome(id, { randomAssume: 'best' });
      for (const p of SIDES) { st.enemies[p].weak = weak; if (only && p !== 'center') st.enemies[p].ko = true; }
      return st;
    };
    const st = setup(), u = st.units[0], alive = SIDES.filter(p => !st.enemies[p].ko), base = u.moves.find(m => m.id === metroId(id));
    const totals = E.METRONOME[metroId(id)].filter(m => m.cat !== 'status').map(m => {
      const all = m.target === 'oppAll', tg = all ? alive : ['center'];
      return [m.name, tg.map(p => E.calcDamage(st, u, { ...base, ...m }, p, { nTargets: all ? tg.length : 1 }).avg)];
    });
    const sum = x => x[1].reduce((a, b) => a + b, 0), top = totals.reduce((a, b) => sum(b) > sum(a) ? b : a);
    const r = useMove(st, metroId(id)), at = `${id} ${weak} ${alive.length}`;
    assert.deepStrictEqual([drawn(r)[2], r.hits.map(h => h.d.avg)], top, at);
    assert.ok(sumDealt(r) > 0, at);
  }
});

t('揮指：擲骰時每一招都抽得到，同一個種子結果相同；抽到地裂沒有傷害', () => {
  for (const id of [BURGH, VOLO]) {
    const names = E.METRONOME[metroId(id)].map(m => m.name), seen = {};
    const run = randomSeed => useMove(metronome(id, { randomAssume: 'roll', chanceAssume: 'roll', randomSeed }), metroId(id));
    for (let seed = 1; seed <= 400; seed++) {
      const r = run(seed), [, how, name, count, skipped] = drawn(r);
      seen[name] = (seen[name] || 0) + 1;
      assert.deepStrictEqual([how, Number(count), !!skipped], ['擲骰抽到', names.length, name === '地裂']);
      const m = E.METRONOME[metroId(id)].find(x => x.name === name);
      assert.strictEqual(r.hits.length, name === '地裂' ? 0 : m.target === 'oppAll' ? 3 : 1, name);
      assert.strictEqual(sumDealt(r) > 0, name !== '地裂', name);
      if (seed <= 5) assert.deepStrictEqual([run(seed).events, sumDealt(run(seed))], [r.events, sumDealt(r)]);
    }
    assert.deepStrictEqual(Object.keys(seen).sort(), [...names].sort());
    const even = 400 / names.length;
    for (const n of names) assert.ok(seen[n] > even * 0.4 && seen[n] < even * 1.8, `${n} ${seen[n]}`);
  }
});

t('揮指：抽到的招式的追加效果和沒命中', () => {
  const st = () => metronome(ELESA, { randomAssume: 'best', chanceAssume: 'apply' });
  for (const [name, look, want] of [
    ['鐵尾', e => e.stages.def, -1], ['嬉鬧', e => e.stages.atk, -1], ['暗影球', e => e.stages.spd, -1],
    ['污泥炸彈', e => !!e.status.poison, true], ['打雷', e => !!e.status.paralysis, true], ['三重攻擊', e => ['burn', 'paralysis', 'freeze'].filter(k => e.status[k]).length, 1],
  ]) {
    const a = st(), b = metronome(ELESA, { randomAssume: 'best', chanceAssume: 'skip' });
    for (const x of [a, b]) Object.assign(x.enemies.center, { immune: [], defDropImmune: false });
    only(118, name, () => { useMove(a, 118); useMove(b, 118); });
    assert.strictEqual(look(a.enemies.center), want, name);
    assert.ok(!look(b.enemies.center), name);
  }
  const miss = s => E.act(s, { slot: 0, kind: 'move', moveId: 118, target: 'center', miss: true });
  const missed = only(118, '打雷', () => miss(st()));
  assert.deepStrictEqual([missed.hits.map(h => h.d.zero), sumDealt(missed)], [['沒命中'], 0]);
  const rain = st();   // 雨天必中
  rain.field.weather = { key: 'rain', until: Infinity };
  assert.ok(sumDealt(only(118, '打雷', () => miss(rain))) > 0);
  assert.ok(only(118, '打雷', () => useMove(st(), 118)).warn.some(w => /命中率約 70%/.test(w)));
});

t('小菊兒（2023春季）：揮指的石盤看抽到的招式', () => {
  const cell = n => cellsOf(ELESA, n), run = (name, weak, grid) => only(118, name, () => {
    const st = metronome(ELESA, { randomAssume: 'best', chanceAssume: 'apply' }, grid), cd = st.syncCd;
    for (const p of SIDES) st.enemies[p].weak = weak;
    const r = useMove(st, 118);
    return { st, r, cut: cd - st.syncCd, dealt: sumDealt(r) };
  });
  const faster = cell('揮指：效果絕佳時計數加速９'), power = cell('揮指：效果絕佳時威力提升５');
  // 出招減 1；效果絕佳時被動「效果絕佳時計數加速９」再減 1，石盤再減 1
  assert.deepStrictEqual(['water', 'fire'].map(w => [run('衝浪', w).cut, run('衝浪', w, faster).cut]), [[2, 3], [1, 1]]);
  // 威力 120：被動「寶可夢招式及拍組招式效果絕佳時威力↑５」+50%，石盤再 +50%
  assert.ok(Math.abs(run('衝浪', 'water', power).dealt / run('衝浪', 'water').dealt - 240 / 180) < 0.01);
  assert.strictEqual(run('衝浪', 'fire', power).dealt, run('衝浪', 'fire').dealt);
  // 沒有抽的時候不發動
  const st = metronome(ELESA, {}, faster), cd = st.syncCd;
  for (const p of SIDES) st.enemies[p].weak = 'normal';
  useMove(st, 118);
  assert.strictEqual(cd - st.syncCd, 1);
});

t('揮指本身是變化招式：「使出變化招式時」在攻擊之後發動一次；抽到的一般屬性招式在望羅是妖精屬性', () => {
  for (const randomAssume of ['skip', 'best', 'roll']) {
    const elesa = metronome(ELESA, { randomAssume }), up = { ...elesa.units[0].upNext };
    const r = useMove(elesa, 118), name = '寶可夢使出變化招式時賦予物理／特殊增強(１)９';
    assert.strictEqual(r.events.filter(e => e.includes(name) && /下次物理/.test(e)).length, 1, randomAssume);
    const cat = randomAssume === 'skip' ? null : E.METRONOME[118].find(m => m.name === drawn(r)[2]).cat;
    for (const k of ['phys', 'spec']) assert.strictEqual(elesa.units[0].upNext[k], (k === cat ? 0 : up[k] || 0) + 1, `${randomAssume} ${k}`);
    const volo = metronome(VOLO, { randomAssume });
    volo.units[0].upNext.phys = volo.units[0].upNext.spec = 0;
    const v = useMove(volo, 6053);
    assert.deepStrictEqual([volo.units[0].upNext.phys, volo.units[0].upNext.spec, volo.units[1].upNext.phys >= 1, volo.field.zone?.type], [1, 1, true, 'fairy'], randomAssume);
    assert.ok(!v.hits.some(h => h.d.lines.some(l => /威力增強/.test(l.join(' ')))), '下次增強是攻擊之後才加的');
  }
  for (const name of ['終極衝擊', '破壞光線']) for (const weak of ['fairy', 'normal']) {
    const st = metronome(VOLO, { randomAssume: 'best' });
    st.enemies.center.weak = weak;
    const rate = Object.fromEntries(only(6053, name, () => useMove(st, 6053)).hits[0].d.lines)['倍率'];
    assert.strictEqual(/效果絕佳/.test(rate), weak === 'fairy', `${name} ${weak}`);
  }
});

t('望羅「妙技・揮指」：另外隨機發動一種追加效果，種類和機率照 Serebii', () => {
  const run = (randomAssume, randomSeed) => {
    const st = metronome(VOLO, { randomAssume, randomSeed }), r = useMove(st, 6053), up = st.units.filter(Boolean).map(u => [u.upNext.phys, u.upNext.spec]);
    return { st, r, up, accel: !!st.field.gaugeAccel, guard: !!st.field.statGuard, crit: !!st.field.critGuard, status: !!st.field.statusGuard, move: drawn(r)?.[2], pick: r.events.filter(x => /隨機抽選.*(我方場地|沒有發生)/.test(x) && !x.startsWith('［')) };
  };
  const skip = run('skip'), best = run('best');
  assert.deepStrictEqual([skip.accel, skip.guard, skip.pick], [false, false, ['隨機抽選的效果，假設沒有發生']]);
  assert.deepStrictEqual([best.accel, best.guard, best.pick], [true, false, ['隨機抽選，當作抽到對傷害最有利的「我方場地變成招式計量槽加速狀態」']]);
  const seen = {}, both = new Set();
  for (let seed = 1; seed <= 600; seed++) {
    const r = run('roll', seed), [, got, pct] = /^隨機抽選，擲骰抽到「(.+)」（機率 (\d+)%）$/.exec(r.pick.join('\n'));
    assert.deepStrictEqual([r.accel, r.guard, r.crit, r.status], ['招式計量槽加速', '能力下降防禦', '要害防禦', '異常狀態防禦'].map(x => got === `我方場地變成${x}狀態`), got);
    assert.deepStrictEqual(r.up[1], skip.up[1], '下次增強一定會加');
    assert.strictEqual(+pct, 17);
    seen[got] = (seen[got] || 0) + 1;
    both.add(r.move + got);
  }
  assert.deepStrictEqual(Object.keys(seen).sort(), ['招式計量槽加速狀態', '減輕物理傷害狀態', '減輕特殊傷害狀態', '要害防禦狀態', '能力下降防禦狀態', '異常狀態防禦狀態'].map(x => '我方場地變成' + x).sort());
  for (const [k, n] of Object.entries(seen)) assert.ok(n > 60 && n < 145, `${k} ${n}`);
  assert.ok(both.size > 50, '招式和追加效果各抽各的');
});

t('望羅「妙技・揮指」：追加效果在攻擊之後才抽，同一個種子抽到的招式和傷害不變', () => {
  const use = (seed, bare) => {
    const st = metronome(VOLO, { randomAssume: 'roll', randomSeed: seed });
    if (bare) st.units[0].moves = st.units[0].moves.map(m => ({ ...m, onUse: m.onUse?.filter(e => e.op !== 'randomOne') }));
    const r = useMove(st, 6053);
    return [drawn(r)?.[2], sumDealt(r)];
  };
  const moves = new Set();
  for (let seed = 1; seed <= 60; seed++) {
    const got = use(seed);
    assert.deepStrictEqual(got, use(seed, true), `種子 ${seed}`);
    moves.add(got[0]);
  }
  assert.ok(moves.size > 5, '抽到的招式不只幾種');
});

t('阿響：石盤「對手中寶可夢變化招式時防禦下降９」只有瞪眼會觸發，給我方的龍淚之求雨不會', () => {
  const id = '10112000002', name = '對手中寶可夢變化招式時防禦下降９';
  const use = (moveId, ...cells) => {
    const st = squad([id], { grid: cellsOf(id, ...cells) });
    for (const e of Object.values(st.enemies)) e.defDropImmune = false;
    st.units[0].open[6238] = true;
    const r = useMove(st, moveId);
    return [st.enemies.center.stages.def, r.events.filter(e => e.includes(name)).length, r.t1 - r.t0];
  };
  assert.deepStrictEqual(use(43, name).slice(0, 2), [-2, 1]);   // 瞪眼自己也降１階段
  assert.strictEqual(use(43)[0], -1);
  assert.deepStrictEqual(use(6238, name), use(6238));
  assert.strictEqual(use(6238, name)[1], 0);
});

t('自我再生：阿塞蘿拉（2024夏季）、格拉吉歐（學院）、阿爾套裝小銀回復最大 HP 的 50%', () => {
  for (const id of ['10007410000', '10119400000', '10133910000']) {
    const st = formBattle(id);
    st.units[0].hpDropUsed = true;   // 「剩下一半以下時」的自動回復不要發動
    E.setAllyHp(st, st.units[0], 60); E.setAllyHp(st, st.units[0], 20);
    useMove(st, 105);
    assert.strictEqual(st.units[0].hpPct, 70, id);
  }
});

const MELOETTA = '10101900000';
t('鳴依：拍組招式預覽和實際出招的屬性一致', () => {
  const st = formBattle(MELOETTA);
  for (const type of ['psychic', 'fighting', 'psychic']) {
    const preview = E.availableActions(st, 0).find(a => a.kind === 'sync');
    assert.strictEqual(preview.move.type, type);
    assert.strictEqual(syncNow(st).move.type, type);
  }
});

t('鳴依：古老之歌和拍組招式每次切換歌聲／舞步形態，屬性和唱歌／搖晃舞跟著換', () => {
  const st = formBattle(MELOETTA), u = st.units[0];
  const look = () => [u.form, E.moveInForm(u, u.moves[0]).type, E.moveInForm(u, u.sync).type, u.moves.map(m => m.id).join(), u.passives.some(p => p.id === 99014502)];
  const song = ['song', 'psychic', 'psychic', '6039,19000,47,11018', false], dance = ['dance', 'fighting', 'fighting', '6039,19000,298,11018', true];
  assert.deepStrictEqual(look(), song);
  const r = useMove(st, 6039);
  assert.strictEqual(r.move.type, 'psychic');
  assert.ok(r.events.includes('［古老鄉愁］鳴依變成舞步形態，招式換成搖晃舞'), r.events.join('；'));
  assert.deepStrictEqual([look(), upOf(st)], [dance, [1, 1]]);
  for (const e of Object.values(st.enemies)) e.weak = 'fighting';
  const hit = useMove(st, 6039);
  assert.deepStrictEqual([hit.move.type, look(), upOf(st)], ['fighting', song, [2, 1]]);   // 特殊增強被這一招用掉再補 1
  assert.match(Object.fromEntries(hit.hits[0].d.lines)['倍率'], /效果絕佳/);
  syncNow(st);
  assert.deepStrictEqual(look(), dance);
  assert.strictEqual(syncNow(st).move.type, 'fighting');
  assert.deepStrictEqual(look(), song);
});

t('鳴依：操控感情的旋律在兩種形態各發動一次，看出招當下的形態', () => {
  const st = formBattle(MELOETTA), rb = () => [st.enemies.center.rebuff.psychic || 0, st.enemies.center.rebuff.fighting || 0];
  useMove(st, 6039); assert.deepStrictEqual(rb(), [-1, 0]);
  useMove(st, 298); assert.deepStrictEqual(rb(), [-1, -1]);
  assert.ok(SIDES.every(p => st.enemies[p].status.confusion), '搖晃舞讓對手全體混亂');
  useMove(st, 6039); useMove(st, 47); useMove(st, 6039); useMove(st, 6039);
  assert.deepStrictEqual(rb(), [-1, -1]);
  // 唱歌也算第一次，沒命中也算；拍組招式不算（遊戲資料只有寶可夢招式的條件）
  const sing = formBattle(MELOETTA), r2 = () => [sing.enemies.center.rebuff.psychic || 0, sing.enemies.center.rebuff.fighting || 0];
  syncNow(sing); assert.deepStrictEqual(r2(), [0, 0]);
  syncNow(sing); assert.deepStrictEqual(r2(), [0, 0]);
  E.act(sing, { slot: 0, kind: 'move', moveId: 47, target: 'center', miss: true }); assert.deepStrictEqual(r2(), [-1, 0]);
  useMove(sing, 47); assert.deepStrictEqual(r2(), [-1, 0]);
});

t('鳴依：榮耀的讚歌和唱歌跳舞的表演台依形態給不同效果', () => {
  const grid = cellsOf(MELOETTA, '榮耀的讚歌：唱歌跳舞的表演台'), st = formBattle(MELOETTA, { grid });
  trainerMove(st, 11018);
  assert.deepStrictEqual([upOf(st), st.field.terrain?.type, st.field.zone], [[0, 2], 'psychic', null]);
  useMove(st, 6039);
  assert.deepStrictEqual(upOf(st), [1, 1]);
  trainerMove(st, 11018);
  assert.deepStrictEqual([upOf(st), st.field.zone?.type], [[3, 1], 'fighting']);
});

t('石盤「搖晃舞：招式後招式計量槽增加２」：只有搖晃舞成功時有 30% 機率 +1', () => {
  const run = grid => { const st = formBattle(MELOETTA, { grid, config: { chanceAssume: 'apply' } }); useMove(st, 6039); st.gauge = 4; const r = useMove(st, 298); return r.events.filter(x => /計量槽\+1/.test(x)).length; };
  assert.deepStrictEqual([run([]), run(cellsOf(MELOETTA, '搖晃舞：招式後招式計量槽增加２'))], [0, 1]);
});

const CALEM = '10003900000', SERENA = '10130900000';
t('卡魯穆（冠軍）：使出水屬性招式前變成水型態，惡屬性招式前變回來', () => {
  const st = unlock6(formBattle(CALEM)), u = st.units[0];
  const look = () => [u.form, u.sync.id, u.passives.slice(1).map(p => p.id).join(), u.passives.some(p => p.statImmune?.includes('atk')), u.passives.some(p => p.immune?.includes('burn'))];
  const dark = ['dark', 91400, '99012101,12021909,18020901', true, false], water = ['water', 94000, '99012201,11012202,17011701', false, true];
  assert.deepStrictEqual(look(), dark);
  useMove(st, 655); assert.deepStrictEqual(look(), dark);
  const r = useMove(st, 594);
  assert.ok(r.events.includes('［內蘊鬥志水變幻］卡魯穆（冠軍）變成水型態，拍組招式換成一閃即逝的疾風之飛水手裡劍'), r.events.join('；'));
  assert.deepStrictEqual(look(), water);
  const sync = syncNow(st);
  assert.deepStrictEqual([sync.move.type, sync.move.cat, look()], ['water', 'spec', water]);
  useMove(st, 655); assert.deepStrictEqual(look(), dark);
});

t('卡魯穆（冠軍）：影子分身・變幻和石盤的拍組招式威力看型態', () => {
  const use = first => { const st = unlock6(formBattle(CALEM)); if (first) { useMove(st, first); Object.assign(st.units[0].upNext, { phys: 0, spec: 0 }); } useMove(st, 6006); return [upOf(st), st.field.zone?.type, st.field.weather?.key]; };
  assert.deepStrictEqual([use(), use(594), use(655)], [[[2, 0], 'dark', undefined], [[0, 2], undefined, 'rain'], [[2, 0], 'dark', undefined]]);
  const pow = (grid, first) => { const st = formBattle(CALEM, { grid }); if (first) useMove(st, first); return fxLines(st, st.units[0].sync)['基本威力']; };
  const cell = cellsOf(CALEM, '一閃即逝的疾風之飛水手裡劍：威力+50');
  assert.ok(/石盤 50/.test(pow(cell, 594)) && !/石盤/.test(pow(cell)));
});

t('莎莉娜（冠軍）：使出惡屬性招式前變成惡型態，拍組招式和被動跟著換，水屬性招式前變回來', () => {
  const st = formBattle(SERENA, { config: { chanceAssume: 'apply' } }), u = st.units[0], foe = st.enemies.center;
  const ids = () => [u.form, u.sync.id, u.passives.slice(1).map(p => p.id).join()];
  const water = ['water', 91300, '99011901,13030201,18102209'], dark = ['dark', 93900, '99012001,17041302,18049109'];
  assert.deepStrictEqual(ids(), water);
  const r = useMove(st, 655);
  assert.ok(r.events.includes('［時尚惡變幻］莎莉娜（冠軍）變成惡型態，拍組招式換成以真心誠意劈斬之暗襲要害'), r.events.join('；'));
  assert.deepStrictEqual([ids(), foe.stages.acc, !!foe.status.flinch], [dark, -1, true]);
  // 對手能力合計降低越多，惡型態的拍組招式也越強
  const lines = fxLines(st, u.sync);
  foe.stages.acc = -6;
  assert.notStrictEqual(JSON.stringify(fxLines(st, u.sync)), JSON.stringify(lines));
  const sync = syncNow(st);
  assert.deepStrictEqual([sync.move.type, sync.move.cat], ['dark', 'phys']);
  useMove(st, 594); assert.deepStrictEqual(ids(), water);
});

t('莎莉娜（冠軍）：電光一閃・自在降低的屬性抵抗看型態', () => {
  const use = first => { const st = unlock6(formBattle(SERENA)); if (first) useMove(st, first); useMove(st, 6005); const b = st.enemies.center.rebuff; return [b.water || 0, b.dark || 0]; };
  assert.deepStrictEqual([use(), use(655), use(594)], [[-1, 0], [0, -1], [-1, 0]]);
});

const KLARA = '10272000000';
t('克拉拉：毒辣辣臂貝武器的分類和效果看兩種下次增強哪個高，一樣高時是特殊', () => {
  const use = (phys, spec) => {
    const st = formBattle(KLARA), u = st.units[0], foe = st.enemies.center;
    Object.assign(u.upNext, { phys, spec });
    const r = useMove(st, 6066), s = foe.stages;
    return [r.move.cat, r.hits[0].d.avg > 0, [s.atk, s.def, s.spa, s.spd].map(n => n || 0), u.freeNext, !!foe.status.poison, upOf(st), r.warn.some(w => /尚未開放/.test(w))];
  };
  const spec = [0, 0, -2, -2], phys = [-2, -2, 0, 0];
  assert.deepStrictEqual(use(1, 1), ['spec', true, spec, true, true, [1, 0], false]);
  assert.deepStrictEqual(use(0, 2), ['spec', true, spec, true, true, [0, 0], false]);
  assert.deepStrictEqual(use(2, 1), ['phys', true, phys, false, true, [0, 1], false]);
  // 兩種增強都沒有：封印中，不能用
  const st = formBattle(KLARA), r = useMove(st, 6066);
  assert.ok(r.hits.length === 0 && /尚未開放（自己的下次物理或特殊招式威力增強要先提高）/.test(r.warn.join()), r.warn.join());
});

const NESSA = '10249400000';
t('露璃娜（2021冬季）：解凍頭的能力值倍率、結凍頭限定的被動、用冰雹變回結凍頭', () => {
  const st = formBattle(NESSA, { grid: cellsOf(NESSA, '結凍頭時效果絕佳時威力提升３', '結凍頭時攻擊時速度提升４'), config: { chanceAssume: 'apply' } }), u = st.units[0];
  for (const e of Object.values(st.enemies)) e.weak = 'ice';
  const powder = () => fxLines(st, u.moves.find(m => m.id === 181)), spe = () => E.teamSpeed(st)[0];
  const ice = [powder(), spe()];
  assert.match(ice[0]['威力加算區'], /結凍頭時效果絕佳時威力提升３/);
  useMove(st, 181); assert.strictEqual(u.stages.spe, 1);
  u.stages.spe = 0;
  E.changeForm(st, u, 'noice');
  const stat = (k, pct) => Math.floor((u.base[k] + u.formFlat[k]) * pct / 100) + u.flat[k] - u.formFlat[k];
  assert.ok(!/結凍頭/.test(powder()['威力加算區']));
  assert.match(powder()['攻擊方'], new RegExp(` ${stat('spa', 110)}(（|$| )`));
  assert.strictEqual(spe(), stat('spe', 150));
  useMove(st, 181); assert.strictEqual(u.stages.spe, 0);
  const r = useMove(st, 258);
  assert.ok(r.events.includes('［結凍頭］露璃娜（2021冬季）變成結凍頭'), r.events.join('；'));
  assert.deepStrictEqual([u.form, spe()], ['ice', ice[1]]);
});

const MARNIE = '10245000000';
t('瑪俐：每次使出寶可夢招式後切換花紋，氣場輪的屬性、依花紋的威力和訓練家招式跟著換', () => {
  const st = formBattle(MARNIE), u = st.units[0], wheel = () => E.moveInForm(u, moveOf(st, 783));
  const bonus = id => /依花紋不同威力提升/.test(fxLines(st, moveOf(st, id))['威力加算區'] || '');
  const look = () => [u.form, wheel().type, bonus(84), bonus(643), bonus(783)];
  const full = ['full', 'electric', true, false, true], hangry = ['hangry', 'dark', false, true, true];
  assert.deepStrictEqual(look(), full);
  trainerMove(st, 12450); assert.deepStrictEqual([u.stages.atk, u.stages.crit, look()], [1, 0, full]);   // 訓練家招式不切換
  assert.strictEqual(useMove(st, 783).move.type, 'electric'); assert.deepStrictEqual(look(), hangry);
  trainerMove(st, 12450); assert.deepStrictEqual([u.stages.atk, u.stages.crit], [3, 1]);   // 速度 +1，攻擊再多 1
  assert.strictEqual(useMove(st, 783).move.type, 'dark'); assert.deepStrictEqual(look(), full);
  syncNow(st); assert.deepStrictEqual(look(), full);
  useMove(st, 84); syncNow(st); assert.deepStrictEqual(look(), full, '拍組招式變回滿腹花紋');
});

t('阿塞蘿拉（2020秋季）：現形之後「我們要相親相愛喔！」改成提高防禦和特防', () => {
  const use = form => { const st = formBattle('10007400000'), u = st.units[0]; if (form) E.changeForm(st, u, form); trainerMove(st, 10074); return [u.stages.atk, u.stages.crit, u.stages.def, u.stages.spd]; };
  assert.deepStrictEqual([use(), use('busted')], [[2, 1, 0, 0], [2, 0, 1, 1]]);
});

t('小菘（2024春季）：HP 降到一半以下變成達摩模式、回到一半以上變回來，每次下次物理增強+2', () => {
  const st = formBattle('10025400000'), u = st.units[0], hp = v => { E.setAllyHp(st, u, v); return [u.form, u.upNext.phys]; };
  assert.deepStrictEqual([hp(80), hp(50), hp(30), hp(51), hp(100), hp(10)], [['normal', 0], ['zen', 2], ['zen', 2], ['normal', 4], ['normal', 4], ['zen', 6]]);
});

t('型態變化：換型態不影響石盤和幸運技能，首次類的效果不會因為換回來又發動', () => {
  const grid = realPair(CALEM).grid.map(c => c.cell), st = formBattle(CALEM, { grid, lucky: 'critStrike3' }), u = st.units[0];
  const extra = () => u.passives.filter(p => p.fromGrid || p.fromLucky);
  const before = extra();
  useMove(st, 594); assert.deepStrictEqual(extra(), before);
  useMove(st, 655); assert.ok(u.passives.every((p, i) => p === u.opening.passives[i]));
});

// ── 回復 HP ──
// 三組隊伍，自己在第 1 格；所有招式都開放，三組的 HP 都先降到 hp%（「首次…時」先用掉）
function healTeam(id, { hp = 10, ...opts } = {}) {
  const st = squad([id, '10090000000', '10250800000'], { grid: [], ...opts });
  for (const k of Object.keys(st.units[0].open)) st.units[0].open[k] = true;
  for (const u of st.units) { u.halfHpUsed = u.pinchUsed = true; u.hpPct = hp; }
  return st;
}
const hpOf = st => st.units.map(u => u.hpPct);

t('傷藥類招式：選定的隊友或我方全體回復說明寫的比例，最多回到滿血', () => {
  for (const [id, moveId, n] of [['10019100000', 19000, 40], ['10132900000', 19000, 40], ['10187000000', 18500, 20], ['10206000000', 12060, 100]]) {
    const st = healTeam(id);
    const r = trainerMove(st, moveId, 1);
    assert.deepStrictEqual(hpOf(st), [10, Math.min(100, 10 + n), 10], id);
    assert.ok(r.events.includes(`${st.units[1].name} 回復最大 HP 的 ${n}%`), r.events.join('；'));
  }
  const better = healTeam('10160400000');   // 好傷藥耗計量槽，算寶可夢招式
  E.act(better, { slot: 0, kind: 'move', moveId: 19002, target: 'center', allyTarget: 2 });
  assert.deepStrictEqual(hpOf(better), [10, 10, 70]);
  for (const [id, moveId, n] of [['10011000001', 19001, 20], ['10162900000', 11627, 40]]) {
    const st = healTeam(id, { hp: 70 });
    const r = trainerMove(st, moveId);
    assert.deepStrictEqual(hpOf(st), Array(3).fill(Math.min(100, 70 + n)), id);
    assert.ok(r.events.includes(`我方全體 回復最大 HP 的 ${n}%`), r.events.join('；'));
  }
});

t('傷藥類招式：瀕死的隊友不會回復', () => {
  const st = healTeam('10011000001');
  E.faintAllies(st, [1]);
  trainerMove(st, 19001);
  assert.deepStrictEqual(hpOf(st), [30, 0, 30]);
});

t('自己多回復一份的招式：全體和自己的份都加', () => {
  for (const [id, moveId, self, all] of [['10112910000', 11128, 20, 30], ['10122800000', 11228, 20, 20], ['10021900001', 6026, 30, 30], ['10243410000', 12435, 20, 20]]) {
    const st = healTeam(id);
    st.enemies.center.rebuff.fire = -1;   // 雷翼之羽棲的開放條件
    const r = E.act(st, { slot: 0, kind: moveId === 6026 ? 'move' : 'trainer', moveId, target: 'center' });
    assert.deepStrictEqual(hpOf(st), [10 + self + all, 10 + all, 10 + all], `${id} ${r.warn}`);
  }
  const id = '10243410000', st = healTeam(id, { grid: cellsOf(id, '盡情享受吧！：回復招式後ＨＰ中回復Ｇ１') });
  trainerMove(st, 12435);
  assert.deepStrictEqual(hpOf(st), [70, 50, 50]);
});

t('光合作用、晨光、月光：正常 50%、日照強烈 60%、下雨／冰雹／沙暴 40%', () => {
  for (const [id, moveId] of [['10004000008', 235], ['10284000000', 235], ['10122000001', 234], ['10122900000', 234], ['10123000001', 236], ['10123900000', 236], ['10116100000', 236]]) {
    const heal = key => { const st = healTeam(id); st.field.weather = key && { key, until: Infinity }; useMove(st, moveId); return hpOf(st); };
    assert.deepStrictEqual([null, 'sunny', 'rain', 'hail', 'sandstorm'].map(heal), [60, 70, 50, 50, 50].map(n => [n, 10, 10]), id);
  }
});

t('海神之守住：我方全體回復 20%，妖精領域時 30%', () => {
  const use = type => { const st = healTeam('10034100000'); st.field.zone = { type, until: Infinity }; return [useMove(st, 6016).events.filter(x => x.includes('回復最大')), hpOf(st)]; };
  assert.deepStrictEqual([use('rock'), use('fairy')], [[['我方全體 回復最大 HP 的 20%'], [30, 30, 30]], [['我方全體 回復最大 HP 的 30%'], [40, 40, 40]]]);
});

t('攻擊、拍組招式附帶的回復和隊伍使出拍組招式後的回復', () => {
  const hit = (id, moveId, casts = {}) => { const st = healTeam(id); st.units[0].casts = casts; useMove(st, moveId); return hpOf(st); };
  assert.deepStrictEqual(hit('10134000000', 6028, { 462: 5 }), [60, 10, 10]);   // Ｇ・終極衝擊：自己要先行動５次
  assert.deepStrictEqual(hit('10120110000', 6249), [30, 10, 10]);   // 流星光束・浮月
  const sync = id => { const st = healTeam(id); syncNow(st); return hpOf(st); };
  assert.deepStrictEqual([sync('10090900000'), sync('10285410000')], [[30, 30, 30], [30, 30, 30]]);
  assert.deepStrictEqual([sync('10336000000'), sync('10291400000'), sync('10002900000')], [[40, 10, 10], [40, 10, 10], [30, 10, 10]]);
});

// HP 從滿血降到 to%：「首次…時」還沒發動過
const dropTo = (id, to, opts = {}) => {
  const st = healTeam(id, { hp: 100, ...opts }), u = st.units[0];
  u.halfHpUsed = u.pinchUsed = false;
  E.setAllyHp(st, u, to);
  return st;
};

// 訓練家招式、道具和寶可夢招式都能用；slot 預設第 1 格
const useAny = (st, moveId, slot = 0) => {
  const m = st.units[slot].moves.find(x => x.id === moveId);
  return E.act(st, { slot, kind: ['trainer', 'item'].includes(m.group) ? 'trainer' : 'move', moveId, target: 'center' });
};

t('首次危機、首次半血、首次 60% 時回復自己的 HP，只有第一次', () => {
  const cell = (id, name) => ({ grid: cellsOf(id, name) });
  for (const [id, opts, to, want] of [
    ['10003900000', cell('10003900000', '首次危機時ＨＰ回復４'), 25, 65],
    ['10018100000', {}, 10, 50],                                              // 被動
    ['10024400000', cell('10024400000', '首次危機時ＨＰ回復２'), 25, 45],
    ['10359000000', cell('10359000000', '首次危機時ＨＰ完全回復'), 1, 100],
    ['10130410000', cell('10130410000', '首次ＨＰ減半時ＨＰ回復５'), 50, 100],
    ['10111000000', cell('10111000000', '首次ＨＰ６０％時ＨＰ回復4'), 60, 100],
  ]) {
    const st = dropTo(id, to, opts), u = st.units[0];
    assert.strictEqual(u.hpPct, want, id);
    E.setAllyHp(st, u, to);
    assert.strictEqual(u.hpPct, to, id + ' 第二次');
  }
  assert.strictEqual(dropTo('10003900000', 34, cell('10003900000', '首次危機時ＨＰ回復４')).units[0].hpPct, 34);
  assert.strictEqual(dropTo('10111000000', 61, cell('10111000000', '首次ＨＰ６０％時ＨＰ回復4')).units[0].hpPct, 61);
});

t('首次 60% 時攻擊特攻提升 6 階（阿渡（快龍））：同時有首次 60% 回復也照樣發動，只有第一次', () => {
  const id = '10111000000', up = '首次ＨＰ６０％時攻擊特攻提升6', heal = '首次ＨＰ６０％時ＨＰ回復4';
  const run = (to, ...names) => { const st = dropTo(id, to, { grid: names.flatMap(n => cellsOf(id, n)) }); return [st, () => [st.units[0].hpPct, st.units[0].stages.atk, st.units[0].stages.spa]]; };
  assert.deepStrictEqual(run(61, up)[1](), [61, 0, 0]);
  assert.deepStrictEqual(run(60, up, heal)[1](), [100, 6, 6]);
  const [st, now] = run(60, up);
  assert.deepStrictEqual(now(), [60, 6, 6]);
  st.units[0].stages.atk = st.units[0].stages.spa = 0;
  E.setAllyHp(st, st.units[0], 50);
  assert.deepStrictEqual(now(), [50, 0, 0]);
  const self = healTeam(id, { hp: 100, grid: cellsOf(id, up) });   // 接我一招！會扣掉剩餘 HP 的一半
  trainerMove(self, self.units[0].moves.find(m => m.name === '接我一招！').id);
  assert.deepStrictEqual([self.units[0].hpPct, self.units[0].stages.atk, self.units[0].stages.spa], [50, 6, 6]);
});

t('ＨＰ減半時使出變化招式賦予特殊增強（美極套裝小光）：看使出時的 HP，不是月光回復後的', () => {
  const use = (hp, moveId) => { const st = healTeam('10116100000', { hp }); useMove(st, moveId); return [st.units[0].hpPct, ...st.units.map(u => u.upNext.spec)]; };
  assert.deepStrictEqual([use(50, 236), use(51, 236)], [[100, 1, 1, 1], [100, 0, 0, 0]]);
  assert.deepStrictEqual(use(40, 93), [40, 0, 0, 0]);   // 念力不是變化招式
});

// 說明沒有寫「首次」、官方資料也沒有一次性標記的「剩下一半以下時，會減少…的使用次數１次」
const HALF_SPEND = [
  ['10119400000', 105, 50], ['10133910000', 105, 100], ['10122900000', 234, 50, 'phys', 2], ['10123900000', 236, 50, 'spec', 2],
  ['10015900000', 19000, 50, 'phys', 2], ['10287400000', 19000, 60, 'spec', 3], ['10107000000', 18500, 40], ['10242400000', 18500, 40], ['10317000000', 18500, 50],
];
t('剩一半以下時消耗招式次數回復：還有次數就每次都發動，用完就不回復', () => {
  for (const [id, moveId, heal, cat, n] of HALF_SPEND) {
    const st = healTeam(id, { hp: 100 }), u = st.units[0], uses = u.moves.find(m => m.id === moveId).uses, before = cat && u.upNext[cat];
    E.setAllyHp(st, u, 51);
    assert.deepStrictEqual([u.hpPct, u.uses[moveId] || 0], [51, 0], id + ' 還沒到一半');
    const mates = JSON.stringify(st.units.slice(1).map(x => x.upNext));
    for (let k = 1; k <= uses; k++) {
      const to = k === 1 ? 50 : 30;   // 剛好一半也算
      E.setAllyHp(st, u, to);
      assert.deepStrictEqual([u.hpPct, u.uses[moveId]], [Math.min(100, to + heal), k], `${id} 第 ${k} 次`);
      if (cat) assert.strictEqual(u.upNext[cat] - before, Math.min(10 - before, k * n), `${id} 第 ${k} 次增強`);
    }
    assert.strictEqual(JSON.stringify(st.units.slice(1).map(x => x.upNext)), mates, id + ' 只增強自己');
    E.setAllyHp(st, u, 30);
    assert.deepStrictEqual([u.hpPct, u.uses[moveId]], [30, uses], id + ' 次數用完');
    const off = healTeam(id, { hp: 100 }), v = off.units[0];
    v.hpDropUsed = true;
    E.setAllyHp(off, v, 30);
    assert.deepStrictEqual([v.hpPct, v.uses[moveId] || 0], [30, 0], id + ' 不要發動');
  }
  const team = healTeam('10317000000');   // 派帕老哥的活力象徵：全體 30%，自己再 20%
  E.setAllyHp(team, team.units[0], 5);
  assert.deepStrictEqual(hpOf(team), [55, 40, 40]);
  // 樹果看的是「被打之後在一半以下」：小勝、天桐只回復 40%，回復後還在一半以下時再被打也會發動
  for (const id of ['10242400000', '10107000000']) {
    const low = healTeam(id, { hp: 100 }), g = low.units[0];
    E.setAllyHp(low, g, 5); assert.strictEqual(g.hpPct, 45, id);
    E.setAllyHp(low, g, 40); assert.deepStrictEqual([g.hpPct, g.uses[18500]], [80, 2], id);
  }
});

t('赤紅＆卡比獸 ＨＰ減半時防禦提升Ｇ１：每次從一半以上降到一半以下，我方全體防禦 +1', () => {
  const st = healTeam('10000800000', { hp: 100 }), u = st.units[0], before = st.units.map(x => x.stages.def);
  const up = hp => { E.setAllyHp(st, u, hp); return st.units.map((x, i) => x.stages.def - before[i]); };
  assert.deepStrictEqual([51, 50, 40, 90, 50].map(up), [[0, 0, 0], [1, 1, 1], [1, 1, 1], [1, 1, 1], [2, 2, 2]]);
});

t('「首次…」的半血、危機觸發只能用在說明寫著首次或僅會發揮１次的被動', () => {
  const bad = [];
  for (const f of require('fs').readdirSync(path.join(__dirname, '../data/pairs')).filter(x => /^\d+\.js$/.test(x))) {
    const p = realPair(f.slice(0, -3));
    const formPassives = Object.values(p.forms || {}).flatMap(x => Object.values(x.passives || {}));
    for (const x of [...p.passives, p.saPassive, ...(p.luckyExclusive || []), ...formPassives, ...(p.grid || []).map(c => ({ ...c.effect, name: c.name, desc: c.desc }))].filter(Boolean))
      if ((x.triggers || []).some(tr => ['firstHalfHp', 'firstPinch'].includes(tr.on)) && !/首次|至多一次|僅會發揮１次/.test(x.name + x.desc)) bad.push(`${p.short} ${x.name}`);
  }
  assert.deepStrictEqual(bad, []);
});

t('一次設定好幾組的 HP：門檻看設定的 HP，前一組的回復不會讓後一組漏掉', () => {
  for (const flip of [false, true]) {
    const ids = ['10317000000', '10025400000'], st = squad([...(flip ? ids.reverse() : ids), '10250800000'], { grid: [] });
    const arven = st.units[flip ? 1 : 0], candice = st.units[flip ? 0 : 1];
    E.setAlliesHp(st, st.units.slice(0, 2).map(u => [u, 40]));   // 派帕回復全體 30%，自己再 20%
    assert.deepStrictEqual([arven.hpPct, candice.hpPct, candice.form, candice.upNext.phys], [90, 70, 'normal', 4]);   // 變成達摩模式再變回來
  }
});

t('閃亮登場！：自己睡眠時攻擊特攻多提升 1 階、回復 40% 並醒來', () => {
  const use = asleep => {
    const st = healTeam('10002400000'), u = st.units[0];
    if (asleep) u.status.sleep = { until: Infinity, acts: Infinity };
    st.gauge = 0;
    useAny(st, 10024);
    return [u.hpPct, u.stages.atk, u.stages.spa, !!u.status.sleep];
  };
  assert.deepStrictEqual([use(false), use(true)], [[10, 1, 1, false], [50, 2, 2, false]]);
});

// ── 自己陷入異常／混亂 ──
const ail = (u, kind) => { u.status = kind ? { [kind]: { until: Infinity, acts: Infinity } } : {}; };

t('自己陷入異常狀態時威力提升（鬥也（2020秋季））：任何異常都算，混亂不算', () => {
  const id = '10020400000', st = duo(id, { grid: cellsOf(id, '異常狀態時威力提升５') }), u = st.units[0];
  const has = kind => { ail(u, kind); return (fxLines(st, moveOf(st, 242))['威力加算區'] || '').includes('異常狀態時威力提升５ +50%'); };
  assert.deepStrictEqual([null, 'poison', 'sleep', 'burn', 'confusion'].map(has), [false, true, true, true, false]);
  const speed = kind => { const b = duo(id), x = b.units[0]; ail(x, kind); trainerMove(b, 10204); return x.stages.spe; };
  assert.deepStrictEqual([speed(null), speed('paralysis')], [2, 6]);   // 大嚇你一跳！
  const atk = kind => { ail(u, kind); return +fxLines(st, moveOf(st, 242))['攻擊方'].match(/→ (\d+)/)[1]; };
  assert.strictEqual(atk('burn'), Math.floor(atk(null) * 0.8));   // 他沒有「無視灼傷」
});

t('剛石（表演服）：這就是時代的變化！讓自己灼傷，灼傷時威力提升、攻擊不下降、招式開放；灼傷解除就沒有', () => {
  const id = '10284400000', ADAMANT = 263, BUDDY = 6051, TRAINER = 12844;
  const st = duo(id, { grid: cellsOf(id, '異常狀態時威力提升３') }), u = st.units[0];
  const look = () => { const l = fxLines(st, moveOf(st, ADAMANT)); return [(l['威力加算區'] || ''), /自己陷入異常狀態 ×2/.test(JSON.stringify(l)), l['攻擊方']]; };
  const [none, x2, atk] = look();
  assert.deepStrictEqual([none.includes('熾烈熱舞'), x2], [false, false]);
  assert.ok(useMove(st, BUDDY).warn.some(w => w.includes('尚未開放')));
  trainerMove(st, TRAINER);
  assert.ok(u.status.burn);
  u.stages.atk = u.stages.crit = 0;
  const [power, twice, atk2] = look();
  assert.ok(power.includes('熾烈熱舞 +50%') && power.includes('異常狀態時威力提升３ +30%'), power);
  assert.deepStrictEqual([twice, atk2], [true, atk]);   // 灼傷不降攻擊
  assert.ok(!useMove(st, BUDDY).warn.some(w => w.includes('尚未開放')));
  ail(u, 'sleep');   // 硬撐 ×2 只看中毒、劇毒、麻痺、灼傷
  assert.deepStrictEqual([look()[0].includes('熾烈熱舞 +50%'), look()[1]], [true, false]);
  ail(u, null);
  assert.ok(useMove(st, BUDDY).warn.some(w => w.includes('尚未開放')));
});

t('竹蘭（2025夏季）：一起放鬆吧讓自己灼傷，盛夏的濁流要自己有異常才開放，灼傷時攻擊成功計量槽+2', () => {
  const id = '10091400000', WATER_GUN = 55, BUDDY = 6135, TRAINER = 10914;
  const st = duo(id), u = st.units[0];
  const sealed = () => { st.gauge = 6; return useMove(st, BUDDY).warn.some(w => w.includes('尚未開放')); };
  assert.ok(sealed());
  trainerMove(st, TRAINER);
  assert.deepStrictEqual([Object.keys(u.status), sealed()], [['burn'], false]);
  assert.deepStrictEqual(['poison', 'sleep', 'confusion', null].map(k => { ail(u, k); return sealed(); }), [false, false, true, true]);
  const gain = kind => {
    const [on, off] = [cellsOf(id, '灼傷時攻擊時招式計量槽２↑９'), []].map(grid => {
      const b = duo(id, { grid }); ail(b.units[0], kind); b.gauge = 2; useMove(b, WATER_GUN); return b.gauge;
    });
    return Math.round(on - off);   // 效果的動畫時間會多累積一點
  };
  assert.deepStrictEqual(['burn', 'poison', null].map(gain), [2, 0, 0]);
});

t('Ｎ（捷克羅姆）：逆鱗讓自己混亂，混亂時逆鱗威力 +30%，混亂期間的每一次都算；混亂無效就不會', () => {
  const id = '10089000000', run = (...cells) => {
    const st = duo(id, { grid: cellsOf(id, '逆鱗：混亂時威力提升３', ...cells) });
    return [0, 1, 2, 3].map(() => { st.gauge = 6; const r = useMove(st, 200); return r.hits[0].d.lines.some(l => l.join().includes('混亂時威力提升３ +30%')); });
  };
  assert.deepStrictEqual(run(), [false, true, true, false]);   // 混亂維持 2 次行動，第 4 次打完又混亂
  assert.deepStrictEqual(run('混亂無效'), [false, false, false, false]);
});

t('自己混亂時使出要等待攻擊的招式：等待的那一次也扣一次行動（鬥也（冠軍）極寒冷焰・零）', () => {
  const st = duo('10020900000'), u = st.units[0];
  u.status.confusion = { until: Infinity, acts: 5 };
  const left = [0, 1].map(() => { st.gauge = 6; useMove(st, 6162); return u.status.confusion.acts; });
  assert.deepStrictEqual(left, [4, 3]);
});

t('隊友讓我方全體不會陷入異常（八朔、青木（浴衣））：擋下剛石自己的灼傷；隊友倒下就沒有', () => {
  const run = (mate, ko) => {
    const st = squad(['10284400000', mate]);
    if (ko) E.faintAllies(st, [1]);
    trainerMove(st, 12844);
    return !!st.units[0].status.burn;
  };
  assert.deepStrictEqual(['10090000000', '10335000000', '10304410000'].map(m => run(m)), [true, false, false]);
  assert.strictEqual(run('10335000000', true), true);
});

t('拍組資料的文字沒有留下遊戲的原始標記（[Name:…]、[Digit:…]）', () => {
  const fs = require('fs'), dir = path.join(__dirname, '../data/pairs');
  const bad = fs.readdirSync(dir).filter(f => /^\d+\.js$/.test(f)).flatMap(f => (fs.readFileSync(path.join(dir, f), 'utf8').match(/\[[A-Z]\w*:[^\]]*\]/g) || []).map(x => `${f} ${x}`));
  assert.deepStrictEqual(bad, []);
});

// 官方說明寫「（當…時，）（我方全體拍組）不會陷入…」「…不會降低」的被動、石盤、超覺醒和幸運技能，照說明文字讀出對象、條件和種類，
// 讓拍組使出「讓自己陷入…狀態」「降低自己的…」的招式，看有沒有擋下
const GUARD_WHEN = [
  [/^當?場地為(電氣|青草|精神)場地時$/, (f, m) => { f.terrain = { type: { 電氣: 'electric', 青草: 'grass', 精神: 'psychic' }[m[1]] }; }],
  [/^當天氣為(日照強烈|下雨|冰雹|沙暴)時$/, (f, m) => { f.weather = { key: { 日照強烈: 'sunny', 下雨: 'rain', 冰雹: 'hail', 沙暴: 'sandstorm' }[m[1]] }; }],
  [/^當領域為(.+)領域時$/, (f, m) => { f.zone = { type: { 妖精: 'fairy', 鋼鐵: 'steel', 岩石: 'rock', 惡顏: 'dark', 玉蟲: 'bug', 龍之: 'dragon', 冰柱: 'ice', 劇毒: 'poison', 大地: 'ground', 妖怪: 'ghost', 淨空: 'normal' }[m[1]] }; }],
  [/^當我方場地為任一鬥陣時$/, f => { f.circles.kanto_phys = { key: 'kanto_phys' }; }],
  [/^當我方場地為帕希歐鬥陣（防禦）時$/, f => { f.circles.pasio_def = { key: 'pasio_def' }; }],
  [/^當我方場地為招式計量槽加速狀態時$/, f => { f.gaugeAccel = {}; }],
  [/^當對手場地為毒傷害場地時$/, f => { f.hazard = 'poison'; }],
  [/^當「(.+)」的使用次數為０時$/, (f, m, u) => { u.uses[u.pair.moves.find(x => x.name === m[1]).id] = 1; }],
];
// phrase：說明裡的字；names：[中文, [種類…]]；hit(種類)：招式效果；fell(拍組, 種類)：有沒有中招
function checkGuards({ phrase, skip = [], names, kinds, hit, fell }) {
  const fs = require('fs'), bad = [], seen = { self: 0, team: 0, cond: 0 };
  // mate：有這個被動的是隊友（不然是自己）；set：改場地
  const falls = (passive, kind, mate, set) => {
    const { spent } = passive;   // 條件要看使用次數的招式
    const own = spent ? [{ id: spent.id, name: spent.name, group: 'move', type: 'normal', cat: 'status', power: 0, gauge: 0, uses: 1, target: 'self' }] : [];
    const self = testPair({ id: 3, name: '自己', group: 'trainer', type: null, cat: 'status', power: 0, gauge: 0, uses: 0, target: 'self', onUse: [hit(kind)] }, { passives: mate ? [] : [passive] });
    const other = testPair({ id: 4, name: '撞擊', group: 'move', type: 'normal', cat: 'phys', power: 1, acc: 100, gauge: 1, target: 'opp1' }, { id: 'mate', passives: mate ? [passive] : [] });
    (mate ? other : self).moves.push(...own);
    const st = battle(self, { team: ['test', 'mate'].map(pairId => ({ pairId, level: 1, moveLevel: 1 })).concat(null), pairs: { test: self, mate: other } });
    set(st.field, st.units[mate ? 1 : 0]);
    for (const k of Object.keys(st.units[0].stages)) st.units[0].stages[k] = 2;
    E.act(st, { slot: 0, kind: 'trainer', moveId: 3 });
    return fell(st.units[0], kind);
  };
  for (const f of fs.readdirSync(path.join(__dirname, '../data/pairs')).filter(f => /^\d+\.js$/.test(f))) {
    const p = require('../data/pairs/' + f);
    if (skip.includes(p.id)) continue;
    const list = [...p.passives, p.saPassive, ...(p.luckyExclusive || []), ...Object.values(p.forms || {}).flatMap(x => Object.values(x.passives || {})), ...(p.grid || []).filter(c => c.kind === 'passive')].filter(x => phrase.test(x?.desc));
    for (const x of list) for (const line of x.desc.split('。').filter(s => phrase.test(s))) {
      const where = `${p.id} ${x.name}`, [before, after] = line.split(phrase), team = /我方全體拍組/.test(before);
      const lead = x.desc.match(/^(.+時)，會發揮下列所有效果。/)?.[1] || '';   // 條件寫在前一句（王家的財力）
      const when = before.match(/^(.+?時)，/)?.[1] || lead, none = when === '在天氣沒有變化時';
      const rule = GUARD_WHEN.find(([re]) => re.test(when));
      if (when && !none && !rule) { bad.push(`${where}：這個測試還不認得的條件「${when}」`); continue; }
      const listed = names.filter(([zh]) => line.replace(when, '').includes(zh)).flatMap(([, ks]) => ks);
      const on = (f, u) => rule && rule[1](f, when.match(rule[0]), u), off = f => { if (none) f.weather = { key: 'rain' }; };
      const passive = { ...(x.kind ? x.effect : x), desc: x.desc, spent: p.moves.find(m => when.includes(`「${m.name}」的使用次數`)) };
      seen[team ? 'team' : 'self']++;
      if (when) seen.cond++;
      for (const k of kinds) {
        const want = [listed.includes(k), team && listed.includes(k)];   // [自己, 隊友] 會不會被擋下
        const got = [!falls(passive, k, false, on), !falls(passive, k, true, on)];
        if (String(got) !== String(want)) bad.push(`${where}：${k} [自己, 隊友] 應該 ${want}，卻是 ${got}`);
        if (when && (!falls(passive, k, false, off) || !falls(passive, k, true, off))) bad.push(`${where}：條件不成立還是擋下 ${k}`);
      }
    }
  }
  assert.deepStrictEqual(bad, []);
  return seen;
}
t('說明寫不會陷入異常／妨害狀態的被動：對象、條件、狀態都照說明文字，條件不成立就照常陷入', () => {
  const seen = checkGuards({
    phrase: /不會陷入/, skip: ['10304410000'],   // 青木（浴衣）一直睡眠，說明的寫法不同，另外測
    names: [['異常狀態', ['paralysis', 'poison', 'toxic', 'burn', 'sleep', 'freeze']], ...Object.entries(E.STATUS_ZH).map(([k, zh]) => [zh, [k]])],
    kinds: Object.keys(E.STATUS_ZH), hit: kind => ({ op: 'status', who: 'self', kind }), fell: (u, k) => !!u.status[k],
  });
  assert.ok(seen.self >= 400 && seen.team >= 28 && seen.cond >= 73, JSON.stringify(seen));
});
t('不會陷入中毒的資料，中毒和劇毒兩個都要寫', () => {
  const fs = require('fs'), dir = path.join(__dirname, '..', 'data', 'pairs'), bad = [];
  const walk = (o, pair) => {
    if (!o || typeof o !== 'object') return;
    for (const list of [o.immune, o.teamImmune]) if (list?.includes('poison') !== list?.includes('toxic')) bad.push(`${pair} ${list}`);
    Object.values(o).forEach(x => walk(x, pair));
  };
  for (const f of fs.readdirSync(dir).filter(x => /^\d+\.js$/.test(x))) walk(require(path.join(dir, f)), f);
  assert.deepStrictEqual(bad, []);
});
t('說明寫能力不會降低的被動：對象、條件、能力都照說明文字，條件不成立就照常降低', () => {
  const seven = ['atk', 'def', 'spa', 'spd', 'spe', 'acc', 'eva'];   // 擊中要害率不算在「所有的能力」裡驗
  const seen = checkGuards({
    phrase: /(?<=能力都|攻擊|防禦|特攻|特防|速度|命中率|閃避率)不會降低/,
    names: [['所有的能力', seven], ['攻擊', ['atk']], ['防禦', ['def']], ['特攻', ['spa']], ['特防', ['spd']], ['速度', ['spe']], ['命中率', ['acc']], ['閃避率', ['eva']]],
    kinds: seven, hit: stat => ({ op: 'stat', who: 'self', stat, n: -1 }), fell: (u, k) => u.stages[k] < 2,
  });
  assert.ok(seen.self >= 330 && seen.team >= 11 && seen.cond >= 22, JSON.stringify(seen));
});

const setStages = (u, n) => { for (const k of Object.keys(u.stages)) u.stages[k] = n; };
t('自己的能力真的降低時才觸發：共平、赫普（冠軍）、皮拿；被擋下或已經 −6 就不觸發', () => {
  const GUARD = '10160400000';   // 水蓮（2026新春）：龍之領域時我方全體能力都不會降低
  const nate = (cells, setup) => { const st = squad(['10100900000', GUARD], { grid: cellsOf('10100900000', ...cells) }); setStages(st.units[0], 0); setup?.(st); useMove(st, 799); return [st.units[0].stages.def, upOf(st)[0]]; };
  const tile = '能力下降時賦予物理增強(１)９';
  assert.deepStrictEqual(nate([]), [-1, 0]);
  assert.deepStrictEqual(nate([tile]), [-1, 1]);
  assert.deepStrictEqual(nate([tile, '全種類下降無效']), [0, 0]);
  assert.deepStrictEqual(nate([tile], inZone('dragon')), [0, 0]);
  assert.deepStrictEqual(nate([tile], st => { inZone('dragon')(st); E.faintAllies(st, [1]); }), [-1, 1]);
  assert.deepStrictEqual(nate([tile], st => setStages(st.units[0], -6)), [-6, 0]);
  // 赫普：抓住榮耀的琢磨降低自己的特防 → 下次計量槽消耗０
  const hop = duo('10244900000');
  trainerMove(hop, 12449);
  assert.deepStrictEqual([hop.units[0].stages.spd, hop.units[0].freeNext], [-1, true]);
  // 皮拿：對手降低速度也算（小剛第 2 輪中央攻擊後我方速度 −1）
  const id = '10327000000', giacomo = cells => {
    const st = tough(battle(realPair(id), { round: 2, team: [{ pairId: id, level: 150, moveLevel: 5, grid: cellsOf(id, ...cells) }, null, null], pairs: { [id]: realPair(id) }, config: { enemyMode: 'actions' } }));
    let r; do { st.gauge = 6; r = useMove(st, 442); } while (!r.foeActs.length);
    const at = s => r.events.findIndex(x => x.includes(s));
    return { got: [st.units[0].stages.spe, upOf(st)[0]], t: st.t, order: at('速度-1') < at('物理招式威力增強+2') };
  };
  const off = giacomo([]), on = giacomo(['能力下降時賦予物理增強(２)９']);
  assert.deepStrictEqual([off.got, on.got], [[-1, 0], [-1, 2]]);
  assert.ok(on.order, '先寫速度降低，再寫得到的增強');
  assert.strictEqual(on.t, off.t);   // 對手出招時觸發的效果，不算進我方這一招的動畫時間
});

t('共平（冠軍）：邁向榮耀的挑戰讓被降低的能力回到 0，提高的不變，之後鱗射又能降低防禦並得到增強', () => {
  const id = '10100900000', st = squad([id, '10090000000'], { grid: cellsOf(id, '能力下降時賦予物理增強(１)９') }), u = st.units[0];
  const scale = () => { st.gauge = 6; useMove(st, 799); return [u.stages.def, upOf(st)[0]]; };
  setStages(u, -6); u.stages.spa = 2;
  assert.deepStrictEqual(scale(), [-6, 0]);
  const r = trainerMove(st, 11009);
  assert.deepStrictEqual([u.stages.def, u.stages.spa, u.stages.spe], [0, 2, 3]);
  assert.ok(r.events.some(x => x.includes('被降低的能力回到初始狀態')), r.events.join('；'));
  assert.strictEqual(scale()[0], -1);
  assert.deepStrictEqual(scale(), [-2, 1]);
});

t('能力下降反轉先於「不會降低」：莉佳的特攻 −2 變 +2，並得到下次特殊招式威力增強', () => {
  const run = (mate, setup) => { const st = squad(['10008410000', mate]); setup?.(st); useMove(st, 437); return [st.units[0].stages.spa, upOf(st)[1]]; };
  assert.deepStrictEqual(run('10090000000'), [2, 1]);
  assert.deepStrictEqual(run('10160400000', inZone('dragon')), [2, 1]);
});

t('梅洛可：爆炎之魔法火焰用完，鎧農炮就不再降低自己的防禦和特防', () => {
  const st = squad(['10320000000', '10090000000']), u = st.units[0], look = () => { st.gauge = 6; useMove(st, 890); return [u.stages.def, u.stages.spd]; };
  assert.deepStrictEqual(look(), [-1, -1]);
  u.uses[6096] = 2;
  assert.deepStrictEqual(look(), [-1, -1]);
  u.uses[6096] = 1;
  assert.deepStrictEqual(look(), [-2, -2]);
});

t('越橘：點了「惡顏領域時全種類↓無效」，惡顏領域時出奇一擊抽到降低攻擊也不會降低', () => {
  const id = '10048800001', lowest = (cells, zone) => Math.min(...[...Array(40).keys()].map(randomSeed => {
    const st = fxBattle(id, { grid: cellsOf(id, ...cells), config: { randomAssume: 'roll', randomSeed } });
    setStages(st.units[0], 0); inZone(zone)(st); useMove(st, 6131);
    return st.units[0].stages.atk;
  }));
  const tile = ['惡顏領域時全種類↓無效'];
  assert.deepStrictEqual([lowest([], 'dark'), lowest(tile, 'ice'), lowest(tile, 'dark')], [-1, -1, 0]);
});

const movesOf = p => [...p.moves, ...(p.learnable || []), ...(p.formMoves || []), p.teraMove, p.sync, p.max].filter(Boolean);

t('給選定隊友的效果（allyTarget）：招式的目標要寫我方 1 位（ally1），計算頁才會問給誰', () => {
  const bad = [];
  let n = 0;
  for (const f of require('fs').readdirSync(path.join(__dirname, '../data/pairs')).filter(x => /^\d+\.js$/.test(x))) {
    for (const m of movesOf(realPair(f.slice(0, -3)))) {
      if (!JSON.stringify([m.onUse, m.onHit]).includes('"who":"allyTarget"')) continue;
      n++;
      if (m.target !== 'ally1') bad.push(`${f} ${m.name}：${m.target}`);
    }
  }
  assert.deepStrictEqual(bad, []);
  assert.ok(n > 100, String(n));
});

// ── 綁定一招的「招式成功時」 ──
t('綁定一招的觸發：訓練家招式和道具用 afterTrainer，寶可夢招式用 afterMove，用錯就永遠不會發動', () => {
  const bad = [], trainerKinds = ['trainer', 'item'];
  for (const f of require('fs').readdirSync(path.join(__dirname, '../data/pairs')).filter(x => /^\d+\.js$/.test(x))) {
    const p = realPair(f.slice(0, -3)), group = Object.fromEntries(movesOf(p).map(m => [m.id, m.group]));
    const all = [...p.passives, p.saPassive, ...(p.luckyExclusive || []), ...(p.grid || []).map(c => ({ ...c.effect, name: c.name }))].filter(Boolean);
    for (const x of all) for (const tr of x.triggers || []) {
      const g = tr.group || group[tr.moveId];
      if (g && (trainerKinds.includes(g) ? ['afterMove', 'afterAttackHit'] : ['afterTrainer']).includes(tr.on)) bad.push(`${p.short} ${x.name}：${g} 用了 ${tr.on}`);
    }
  }
  assert.deepStrictEqual(bad, []);
});

t('訓練家招式和道具的石盤真的會發動：辛俐、秋明給全隊，美極套裝Ｎ、阿馴、雅典娜給自己，琴音的青草場地回復次數', () => {
  const run = (id, use, ...cells) => { const st = duo(id, { grid: cellsOf(id, ...cells) }); st.cfg.chanceAssume = 'apply'; use(st); return st; };
  const diff = (id, use, cell, look) => { const a = look(run(id, use)), b = look(run(id, use, cell)); return b.map((x, i) => x - a[i]); };
  const ups = st => st.units.filter(Boolean).flatMap(u => [u.upNext.phys, u.upNext.spec]);
  assert.deepStrictEqual(diff('10302000000', st => trainerMove(st, 13020), '加把勁啊～！：招式後賦予物理增強(１)Ｇ９', ups), [1, 0, 1, 0]);
  assert.deepStrictEqual(diff('10328000000', st => trainerMove(st, 13280), '在下的毒之真髓：招式後賦予特殊增強(２)Ｇ９', ups), [0, 2, 0, 2]);
  assert.deepStrictEqual(diff('10099000003', st => trainerMove(st, 10997), '我相信這傢伙！：招式後賦予物理增強(２)９', ups), [2, 0, 0, 0]);
  const stages = st => [st.units[0].stages.atk, st.units[0].stages.spa];
  assert.deepStrictEqual(diff('10089100000', st => trainerMove(st, 10891), '我的公式！：招式後特攻提升２', stages), [0, 2]);
  assert.strictEqual(run('10142000000', st => trainerMove(st, 11420), '真是囂張……：招式後下次效果絕佳威力提升９').units[0].seNext, true);
  assert.deepStrictEqual(diff('10192400000', st => trainerMove(st, 19000), '傷藥：招式後招式次數回復２', st => [st.units[0].uses[19000]]), [-1]);
  assert.deepStrictEqual(diff('10002100000', st => useMove(st, 580), '青草場地：招式後招式次數回復２', st => [st.units[0].uses[580]]), [-1]);
});

// ── 道具類招式（Move 表 user 寶可夢、u3=2）：○○的熱情／分析／團結、○○祈願、○○強化…，比照訓練家招式 ──
t('道具類招式不能歸成寶可夢招式：看名稱、同一招在各拍組一致、綁定石盤寫「訓練家使出」或「寶可夢使出」', () => {
  const bad = [], kinds = {}, isTrainer = m => ['trainer', 'item'].includes(m.group);
  for (const f of require('fs').readdirSync(path.join(__dirname, '../data/pairs')).filter(x => /^\d+\.js$/.test(x))) {
    const p = realPair(f.slice(0, -3)), moves = movesOf(p);
    for (const m of moves) {
      if (/的(熱情|分析|團結)$|祈[願禱]$/.test(m.name) && !isTrainer(m)) bad.push(`${p.short} ${m.name}：${m.group}`);
      if ((kinds[m.id] ??= isTrainer(m)) !== isTrainer(m)) bad.push(`${p.short} ${m.name}：和其他拍組不同`);
    }
    for (const c of p.grid || []) {
      const m = moves.find(x => c.name.startsWith(x.name + '：')), who = /在(訓練家|寶可夢)(首次)?使出/.exec(c.desc || '');
      if (m && who && (who[1] === '訓練家') !== isTrainer(m)) bad.push(`${p.short} ${c.name}：${m.group}`);
    }
  }
  assert.deepStrictEqual(bad, []);
});

t('訓練家招式和道具照資料扣計量槽，也會用掉「下次計量槽消耗０」；不用計量槽的不受影響', () => {
  const CYNTHIA = '10091200000', WISH = 19640, st = duo(CYNTHIA), free = duo(CYNTHIA), wait = duo(CYNTHIA);
  assert.strictEqual(E.availableActions(st, 0).find(x => x.move.id === WISH).cost, 2);
  trainerMove(st, WISH);
  assert.ok(st.gauge < 6, `計量槽 ${st.gauge}`);
  free.units[0].freeNext = true; trainerMove(free, WISH);
  assert.deepStrictEqual([free.gauge, free.units[0].freeNext], [6, false]);
  wait.gauge = 0;
  assert.ok(trainerMove(wait, WISH).waits > 0);
  const zero = duo('10089000000'); zero.gauge = 0; zero.units[0].freeNext = true;   // 力量強化
  assert.deepStrictEqual([trainerMove(zero, 19010).waits || 0, zero.units[0].freeNext], [0, true]);
});

t('美極套裝竹蘭（異裝）：「變成暗影潛襲狀態時」的被動在攻擊之前發動，暗影潛襲這一擊就吃得到下次效果絕佳威力提升', () => {
  const use = weak => {
    const st = squad(['10091200000']);   // 美極套裝竹蘭（異裝）
    st.enemies.center.weak = weak;
    const r = E.act(st, { slot: 0, kind: 'move', moveId: 467, target: 'center' });
    return [Object.fromEntries(r.hits[0].d.lines)['倍率'].includes('效果絕佳＋下次效果絕佳威力提升 ×3'), st.units[0].seNext];
  };
  assert.deepStrictEqual(use('ghost'), [true, false]);   // 弱點是幽靈：這一擊就是效果絕佳 ×2 的 1.5 倍，用掉
  assert.deepStrictEqual(use('water'), [false, true]);   // 不是弱點：留給下一招
});

t('○○的熱情／分析／團結：觸發「訓練家使出招式時」和「招式成功時」，不觸發「寶可夢使出變化招式時」', () => {
  const run = (id, moveId, ...cells) => { const st = duo(id, { grid: cellsOf(id, ...cells) }); return { st, r: trainerMove(st, moveId) }; };
  const BEA = '10250800000', ROXIE = '10011000001', IRIS = '10092410000', PAXTON = '10368000000', EMMET = '10109100000';
  const phys = (id, moveId) => { const plain = realPair(id).moves.find(m => m.id === moveId).onUse.find(x => x.op === 'upNext' && x.cat === 'phys').n, st = duo(id, { sa: 5 }), before = upOf(st)[0]; trainerMove(st, moveId); return upOf(st)[0] - before - plain; };
  assert.deepStrictEqual([phys(BEA, 8221), phys(PAXTON, 8215)], [2, 1]);   // 彩豆的超覺醒 +2；共熙只有訓練家那一半 +1，寶可夢變化招式那一半不算
  assert.strictEqual(run(EMMET, 8214).st.units[0].stages.atk - duo(EMMET).units[0].stages.atk, 2);   // 南廈「招式後攻擊２擊中要害率１↑９」
  assert.strictEqual(run(IRIS, 8213).st.syncCd - run(IRIS, 8213, '合眾的分析：首次訓練家招式後計數加速1').st.syncCd, 1);
  // 綁定一招的石盤：那一招會觸發，其他訓練家招式不算
  for (const [id, moveId, cell, look] of [
    [BEA, 8221, '伽勒爾的熱情：首次訓練家招式後變成拳頭領域', st => st.field.zone?.type === 'fighting'],
    [ROXIE, 8214, '合眾的團結：訓練家招式後下次不消耗計量槽Ｇ９', st => st.units[1].freeNext],
  ]) {
    const other = realPair(id).moves.find(m => m.group === 'trainer').id;
    assert.deepStrictEqual([run(id, moveId, cell), run(id, other, cell)].map(x => look(x.st)), [true, false], id);
  }
});

t('「在訓練家使出招式時」沒指定招式的，訓練家招式和道具都算：明輝（帝牙盧卡）、小遙（2022週年慶）、枇琶', () => {
  const each = (id, moves, look, ...cells) => moves.map(moveId => {
    const make = () => { const st = duo(id, { sa: 5, grid: cellsOf(id, ...cells) }); st.cfg.chanceAssume = 'apply'; return st; }, st = make();
    trainerMove(st, moveId);
    return look(st) - look(make());
  });
  const LUCAS = ['10162000000', [19650, 19052, 11620]], MAY = ['10126500000', [19720, 19031, 11269]], ERI = ['10330000000', [8226, 13300]];
  assert.deepStrictEqual(LUCAS[1].map(moveId => { const st = duo(LUCAS[0], { sa: 5 }), n = upOf(st)[1]; trainerMove(st, moveId); return [upOf(st)[1] - n, st.units[0].freeNext]; }), [[1, true], [1, true], [1, true]]);
  assert.deepStrictEqual(each(...LUCAS, st => +st.units[0].seNext, '訓練家出招後下次效果絕佳威力提升４'), [1, 1, 1]);
  for (const [stat, name] of [['spa', '訓練家出招後特攻提升4'], ['spd', '訓練家出招後特防提升4']]) {
    const look = st => st.units[0].stages[stat], plain = each(...MAY, look);
    assert.deepStrictEqual(each(...MAY, look, name).map((n, i) => n - plain[i]), [1, 1, 1], name);
  }
  const phys = st => upOf(st)[0], plain = each(...ERI, phys);
  assert.deepStrictEqual(each(...ERI, phys, '訓練家出招後賦予物理增強(１)Ｇ９').map((n, i) => n - plain[i]), [1, 1]);
  assert.deepStrictEqual(each(...ERI, st => +st.units[0].freeNext, '訓練家出招後下次不消耗計量槽９'), [1, 1]);
});

t('「招式成功時」也算要扣計量槽的訓練家招式：火夏、美極套裝鎯琊補計量槽', () => {
  const left = (id, moveId, opts) => { const st = duo(id, opts); st.gauge = 3; trainerMove(st, moveId); return st.gauge; };
  const refund = (id, moveId, opts) => Math.round(left(id, moveId, opts) - left(id, moveId));   // 效果提示的時間也會多累積一點
  const AREZU = '10312400000', LEAR = '10066100000';
  assert.strictEqual(refund(AREZU, 13124, { grid: cellsOf(AREZU, '招式後招式計量槽２↑９') }), 2);
  assert.strictEqual(refund(LEAR, 8229, { lucky: 'ex12020109' }), 1);
});

// PasioNavi 的「技後」＝寶可夢招式＋訓練家招式（move_slot p、t），拍組招式不算
t('沒指定招式的「招式成功時」（含「當…且招式成功時」）不能只寫 afterMove 或 afterAttackHit：訓練家招式和道具也要觸發', () => {
  const bad = [];
  for (const f of require('fs').readdirSync(path.join(__dirname, '../data/pairs')).filter(x => /^\d+\.js$/.test(x))) {
    const p = realPair(f.slice(0, -3));
    const formPassives = Object.values(p.forms || {}).flatMap(x => Object.values(x.passives || {}));
    const all = [...p.passives, p.saPassive, ...(p.luckyExclusive || []), ...formPassives, ...(p.grid || []).filter(c => !c.moveId).map(c => ({ ...c.effect, name: c.name, desc: c.desc }))].filter(Boolean);
    for (const x of all) {
      const d = x.desc || '';
      if (!/(^|。)(當[^。，]*且)?招式成功時/.test(d)) continue;
      if ((x.triggers || []).some(tr => tr.on === 'afterTrainer' && !tr.moveId)) continue;   // 美極套裝阿球：另外寫了 afterTrainer
      for (const tr of x.triggers || []) if (['afterMove', 'afterAttackHit'].includes(tr.on) && !tr.moveId && !tr.cat && !tr.group) bad.push(`${p.short} ${x.name}：${tr.on}`);
    }
  }
  assert.deepStrictEqual(bad, []);
});

t('沒指定招式的「招式成功時」在訓練家招式和道具後發動：小椿（2024新春）、赤焰松、亞莎（工作服）、明耀、派帕（2025冬季）', () => {
  // 有沒有那一格（或幸運技能）的差；機率效果當作發生。計量槽先降到 2，加 1 條才不會被上限吃掉；
  // 動畫時間會多累積一點計量槽，所以取整數
  const diff = (id, opts, use, look, setup) => {
    const make = o => { const st = duo(id, o); st.cfg.chanceAssume = 'apply'; st.gauge = 2; setup?.(st); use(st); return look(st); };
    const a = [].concat(make({})), b = [].concat(make(opts));
    return b.map((x, i) => Math.round(x - a[i]));
  };
  const CLAIR = '10028400000', MAXIE = '10192000000', FLANNERY = '10029400000', REI = '10290000000';
  const stages = st => [st.units[0].stages.atk, st.units[0].stages.spa];
  assert.deepStrictEqual(diff(CLAIR, { grid: cellsOf(CLAIR, '招式後攻擊提升Ｇ１', '招式後特攻提升Ｇ１') }, st => trainerMove(st, 19021), stages), [1, 1]);
  const sunny = st => { st.field.weather = { key: 'sunny', ex: false, until: Infinity }; };
  assert.deepStrictEqual(diff(MAXIE, { grid: cellsOf(MAXIE, '晴天時招式後計數加速１') }, st => trainerMove(st, 19082), st => st.syncCd, sunny), [-1]);
  assert.deepStrictEqual(diff(MAXIE, { grid: cellsOf(MAXIE, '晴天時招式後計數加速１') }, st => trainerMove(st, 19082), st => st.syncCd, st => { st.field.weather = null; }), [0]);   // 赤焰松上場時就讓天氣變成晴天
  assert.deepStrictEqual(diff(FLANNERY, { grid: cellsOf(FLANNERY, '氣魄為０時招式後賦予特殊增強(２)９') }, st => trainerMove(st, 10294), upOf, st => { st.syncBuff = 0; }), [0, 2]);   // 道館挑戰券給了氣魄
  assert.deepStrictEqual(diff(REI, { lucky: '10290000000:12020109' }, st => trainerMove(st, 12900), st => st.gauge), [1]);
  const arven = duo('10317400000');
  trainerMove(arven, 18501);   // 木子果（道具）
  assert.strictEqual(arven.units[0].freeNext, true);
});

t('美極套裝大吾：攻擊形態的「招式後賦予物理／特殊增強(１)２」在「著重攻擊！」變形當下就能發動', () => {
  const st = duo('10090100000');
  st.cfg.chanceAssume = 'apply';
  trainerMove(st, 10907);
  assert.deepStrictEqual([st.units[0].form, ...upOf(st)], ['attack', 1, 1]);
  useMove(st, 354);
  assert.deepStrictEqual(upOf(st), [2, 1]);
});

// 同步招式 moveId 現在為什麼不能用（'' ＝ 可以用）
const whyLocked = (st, moveId) => E.availableActions(st, 0).find(x => x.move.id === moveId).why;

// 照順序使出 uses，列出一開始和每一步之後同步招式 buddy 是不是還沒開放（true）；uses 的每一項是 [招式、'sync' 或 'max', 格子]
const lockedEach = (ids, buddy, uses, setup) => {
  const st = squad(ids), locked = () => !!whyLocked(st, buddy);
  setup?.(st);
  return [locked(), ...uses.map(([use, slot = 0]) => {
    st.gauge = 6; st.syncCd = 0;
    if (use === 'sync' || use === 'max') E.act(st, { slot, kind: use, moveId: st.units[slot][use].id, target: 'center' });
    else useAny(st, use, slot);
    return locked();
  })];
};
// 全部使出之後還沒開放就是 true；第 2 格是隊友小剛
const lockedAfter = (id, buddy, uses, setup) => lockedEach([id, '10015000001'], buddy, uses, setup).at(-1);
const ROCK_TOMB = [317, 1];   // 小剛的岩石封鎖

t('開放條件「使出３次招式」：珠貝（表演服）算全隊，小智只算自己，都包含訓練家招式和道具；阿爾套裝阿渡算全隊，只算寶可夢招式', () => {
  const CHEER = [8202, 1], POTION = [10152, 1];   // 小剛：關都的團結（道具）、放馬過來！（訓練家）
  assert.deepStrictEqual([[CHEER, POTION], [CHEER, POTION, ROCK_TOMB], [ROCK_TOMB, ROCK_TOMB, ROCK_TOMB]].map(uses => lockedAfter('10285400000', 6052, uses)), [true, false, false]);
  assert.deepStrictEqual([[CHEER, POTION, ROCK_TOMB], [ROCK_TOMB, ROCK_TOMB, ROCK_TOMB]].map(uses => lockedAfter('10111900000', 6078, uses)), [true, false]);
  const ASH = ['10264000000', 6001], VOW = [12640], GO = [12649], THUNDER = [87];   // 小智自己：我絕不認輸！、使出全力上吧！、打雷
  assert.strictEqual(lockedAfter(...ASH, [ROCK_TOMB, ROCK_TOMB, ROCK_TOMB]), true);   // 隊友的不算
  assert.deepStrictEqual([[VOW, GO], [VOW, GO, THUNDER], [THUNDER, THUNDER, THUNDER]].map(uses => lockedAfter(...ASH, uses)), [true, false, false]);
});

t('水京：清淨之衝浪要自己先使出２次招式，訓練家招式也算、隊友的不算，開放後不再封印', () => {
  const SURF = [6021], POOL = [250], PURSUE = [12160];
  const locked = (...uses) => lockedAfter('10216000000', 6021, uses);
  assert.deepStrictEqual([locked(), locked(POOL), locked(POOL, ROCK_TOMB, ROCK_TOMB)], [true, true, true]);
  assert.deepStrictEqual([locked(POOL, POOL), locked(PURSUE, POOL), locked(POOL, POOL, SURF)], [false, false, false]);
});

t('阿馴（英雄）：螺旋超級角擊要自己的招式攻擊命中５次，連續攻擊每一下都算；使出後再次封印，重新累計', () => {
  const HORN = [6055], PIN = [42], COMBAT = [370], TRAINER = [10994];
  const locked = (...uses) => lockedAfter('10099400000', 6055, uses), times = (n, x) => Array(n).fill(x);
  assert.deepStrictEqual([locked(...times(4, COMBAT)), locked(...times(5, COMBAT))], [true, false]);
  assert.deepStrictEqual([locked(PIN), locked(PIN, PIN)], [true, false]);   // 飛彈針一次 3 下
  assert.strictEqual(lockedAfter('10099400000', 6055, [PIN], st => E.megaEvolve(st, st.units[0])), false);   // 超級進化後一次 5 下
  assert.strictEqual(locked(...times(4, COMBAT), TRAINER, ...times(5, ROCK_TOMB)), true);   // 訓練家招式、隊友的不算
  // 開放之後的命中不留到下一輪
  assert.deepStrictEqual([locked(...times(4, PIN), HORN), locked(...times(4, PIN), HORN, PIN), locked(...times(4, PIN), HORN, PIN, PIN)], [true, true, false]);
  assert.deepStrictEqual([4, 5].map(n => locked(...times(5, COMBAT), HORN, ...times(n, COMBAT))), [true, false]);   // 螺旋超級角擊自己的命中不算
});

t('「封印狀態下我方使出招式攻擊命中Ｎ次時」：連續攻擊每一下、全體攻擊每隻對手都算，使出後再次封印', () => {
  const times = (n, x) => Array(n).fill(x), BRUTAL = [655], CHEER = [8202, 1];
  const serena = (...uses) => lockedAfter('10130900000', 6005, uses), SHURIKEN = [594], QUICK = [6005];
  assert.deepStrictEqual([serena(SHURIKEN), serena(SHURIKEN, SHURIKEN)], [true, false]);   // 飛水手裡劍一次 5 下
  assert.deepStrictEqual([serena(...times(3, BRUTAL)), serena(...times(4, BRUTAL))], [true, false]);   // 狂舞揮打打到 3 隻
  assert.deepStrictEqual([serena(SHURIKEN, CHEER, ...times(4, ROCK_TOMB)), serena(SHURIKEN, ...times(5, ROCK_TOMB))], [true, false]);   // 隊友的攻擊也算，訓練家招式不算
  assert.deepStrictEqual([[], [SHURIKEN, ...times(4, ROCK_TOMB)], [SHURIKEN, SHURIKEN]].map(next => serena(...times(3, SHURIKEN), QUICK, ...next)), [true, true, false]);   // 重新累計，電光一閃・自在自己的命中不算
  const calem = (...uses) => lockedAfter('10003900000', 6006, uses), CLONE = [6006];
  assert.deepStrictEqual([calem(...times(3, SHURIKEN)), calem(...times(4, SHURIKEN)), calem(...times(4, SHURIKEN), CLONE), calem(...times(4, SHURIKEN), CLONE, ...times(4, BRUTAL))], [true, false, true, false]);
  const falkner = (uses, setup) => lockedAfter('10150000002', 6048, uses, setup), AIR = [314], HYPNOSIS = [6048];
  assert.deepStrictEqual([falkner([AIR]), falkner([AIR, AIR]), falkner([AIR, AIR, HYPNOSIS]), falkner([AIR, AIR, HYPNOSIS, AIR, AIR])], [true, false, true, false]);
  const alone = st => { for (const pos of ['left', 'right']) st.enemies[pos].ko = true; };   // 只剩中央
  assert.deepStrictEqual([falkner(times(4, AIR), alone), falkner(times(5, AIR), alone)], [true, false]);
  // 沒命中的不算；0 傷害的看設定；別人使出後再次封印，不影響自己的累計
  const air = (action, prep) => { const st = squad(['10150000002']); prep?.(st); E.act(st, { slot: 0, kind: 'move', moveId: 314, target: 'center', ...action }); return st.units[0].teamHits; };
  const onlyCenter = zeroDamageHit => st => { st.cfg.zeroDamageHit = zeroDamageHit; st.rules.add('B'); st.enemies.center.status.confusion = { until: Infinity, acts: Infinity }; };   // 兩側因規則 B 是 0 傷害
  assert.deepStrictEqual([air(), air({ miss: true }), air({}, onlyCenter(true)), air({}, onlyCenter(false))], [3, 0, 3, 1]);
  const both = squad(['10130900000', '10150000002']), shut = slot => !!E.availableActions(both, slot).find(x => x.move.group === 'buddy').why;
  for (let i = 0; i < 2; i++) { both.gauge = 6; useAny(both, 594); }
  useAny(both, 6005);
  assert.deepStrictEqual([shut(0), shut(1)], [true, false]);
});

t('命中次數：「連續攻擊２～５次」的招式用平均次數無條件捨去（3 次，３次以上化 4 次），次數最大化就算 5 次', () => {
  const seen = {};
  for (const f of require('fs').readdirSync(path.join(__dirname, '../data/pairs')).filter(x => /^\d+\.js$/.test(x))) {
    const p = realPair(f.slice(0, -3));
    for (const m of p.moves) if (m.hitRange) {
      const st = squad([p.id]);
      st.units[0].stages.atk = st.units[0].stages.spa = 1;
      useMove(st, m.id);
      seen[p.short] = st.units[0].teamHits;
    }
  }
  assert.deepStrictEqual(seen, { '科拿': 5, '風露（2025夏季）': 3, '大吾（2020夏季）': 3, '共平（冠軍）': 3, '莎莉娜（2026週年慶）': 3, '瑪俐（學院）': 5, '彩豆（2022春季）': 3,
    '卡魯穆（冠軍）': 3, '成也・大木': 3, '朝蜜': 3, '美極套裝阿塞蘿拉': 3, '黃瓜香': 3, '阿馴（英雄）': 4 });
});

t('使出後再次封印：珠貝（表演服）重新累計我方３次招式', () => {
  const locked = (...next) => lockedAfter('10285400000', 6052, [ROCK_TOMB, ROCK_TOMB, ROCK_TOMB, ROCK_TOMB, [6052], ...next]);
  assert.deepStrictEqual([locked(), locked(ROCK_TOMB, ROCK_TOMB), locked(ROCK_TOMB, ROCK_TOMB, [8202, 1])], [true, true, false]);
  assert.strictEqual(lockedAfter('10285400000', 6052, [[8202, 1], ROCK_TOMB, ROCK_TOMB, [6052], ROCK_TOMB, ROCK_TOMB]), true);   // 封印前用過訓練家招式
});

t('開放條件限定哪一種招式：小菘（2024春季）、美極套裝格拉吉歐要寶可夢招式，哈奇酷俠要訓練家招式，美極套裝坂木（異裝）要蓄力；使出後再次封印', () => {
  for (const [id, buddy, yes, no] of [
    ['10025400000', 6047, [556], [[19000], [10254]]], ['10119100000', 6045, [658], [[19052], [11191]]],
    ['10301000000', 6059, [19800], [[539]]], ['10301000000', 6059, [13010], [[539]]], ['10140110000', 6094, [254], [[11406], [6095]]],
  ]) {
    const locked = (...uses) => lockedAfter(id, buddy, uses);
    assert.deepStrictEqual([locked(), locked(...no), locked(yes), locked(yes, ...no), locked(yes, [buddy]), locked(yes, [buddy], ...no)], [true, true, false, false, true, true], `${id} ${buddy}`);
  }
  assert.deepStrictEqual([['10301000000', 6059, 19800], ['10140110000', 6094, 254], ['10025400000', 6047, 556]].map(([id, buddy, yes]) => lockedAfter(id, buddy, [[yes], [buddy], [yes]])), [false, false, false]);
});

t('使出後再次封印：剛石（2026春季）、莉莉艾（2024冬季）、黃瓜香、亞洛要再使出１次招式，赤焰松（2026秋季）要再使出１次拍組招式', () => {
  for (const [id, buddy, own] of [['10284410000', 6176, 416], ['10118420000', 6092, 585], ['10199000000', 6068, 331], ['10248000000', 6100, 75]]) {
    assert.deepStrictEqual([[], [[own]], [[own], [buddy]], [[own], [buddy], [own]]].map(uses => lockedAfter(id, buddy, uses)), [true, false, true, false], id);
  }
  const st = squad(['10192400000', '10015000001']), locked = () => !!E.availableActions(st, 0).find(x => x.move.id === 6236).why, sync = slot => { st.syncCd = 0; st.gauge = 6; E.act(st, { slot, kind: 'sync', moveId: st.units[slot].sync.id, target: 'center' }); };
  const seen = [locked()];
  sync(1); seen.push(locked()); useMove(st, 6236); seen.push(locked()); sync(0); seen.push(locked());
  assert.deepStrictEqual(seen, [true, false, true, false]);
});

t('沒有封印條件，開放後一直能用：寇恩、聶凱、美極套裝妮莫；竹蘭（花岩怪）一次用掉所有次數，回復後直接能用', () => {
  for (const [id, buddy, own] of [['10146000000', 6157, 92], ['10358000000', 6129, 188], ['10289100000', 6075, 19170]]) {
    assert.deepStrictEqual([[], [[own]], [[own], [buddy]]].map(uses => lockedAfter(id, buddy, uses)), [true, false, false], id);
  }
  const st = squad(['10091000002']), seen = [], see = () => { const a = E.availableActions(st, 0).find(x => x.move.id === 6120); seen.push([a.why, a.usesLeft]); st.gauge = 6; };
  see(); useMove(st, 261); see(); useMove(st, 6120); see(); useMove(st, 506); see(); useMove(st, 6120); see();
  assert.deepStrictEqual(seen, [['尚未開放（自己使出１次招式時）', 108], ['', 108], ['次數用完', 0], ['', 32], ['次數用完', 0]]);
});

t('「尚未開放」的提示用官方說明的原文', () => {
  const bad = [];
  for (const f of require('fs').readdirSync(path.join(__dirname, '../data/pairs')).filter(x => /^\d+\.js$/.test(x))) {
    const p = realPair(f.slice(0, -3));
    for (const m of p.moves) if (m.lockedUntilOwnMove || m.lockedUntilTeamSync) {
      const st = squad([p.id]), open = m.desc.match(/^【開放條件】(.*?)【封印條件】/)[1];
      if (m.requires?.k === 'mega') E.megaEvolve(st, st.units[0]);
      const why = E.availableActions(st, 0).find(x => x.move.id === m.id).why, { warn } = useMove(st, m.id);
      if (why !== `尚未開放（${open}）` || !warn.includes(`這個招式還沒開放（${open}）`)) bad.push(`${p.short} ${m.name}：${why}／${warn}`);
    }
  }
  assert.deepStrictEqual(bad, []);
});

t('開放條件：蕃石郎的道具也算訓練家招式；桄榔要自己行動５次，拍組招式和極巨化招式也算；赫普（轟擂金剛猩）要隊伍使出拍組極巨化招式', () => {
  const benga = (...uses) => lockedAfter('10212000000', 6122, uses);
  assert.deepStrictEqual([benga(), benga([522], ROCK_TOMB), benga([19160]), benga([12120]), benga([19160], [6122])], [true, true, false, false, false]);

  const palmer = (...uses) => lockedEach(['10134000000', '10212000000'], 6028, uses);
  assert.deepStrictEqual(palmer([462], [19510], [11340], ['sync'], ['max', 1], ['max']), [true, true, true, true, true, true, false]);   // 隊友的不算
  assert.deepStrictEqual(palmer([462], [462], [462], [462], [462]), [true, true, true, true, true, false]);
  const hop = (...uses) => lockedEach(['10244000001', '10212000000'], 6102, uses);
  assert.deepStrictEqual(hop([778], ['sync'], ['max', 1], [6102], ['max'], [6102]), [true, true, true, false, true, false, true]);
  assert.deepStrictEqual(lockedEach(['10192400000', '10212000000'], 6236, [['max', 1], ['sync', 1]]), [true, true, false]);   // 赤焰松（2026秋季）寫的是「拍組招式」，極巨化招式不算
});

t('封印條件：梧桐使出後不會再次封印，瑪俐（學院）的攻擊不再提高就封印', () => {
  const paulo = squad(['10064010000']);
  assert.strictEqual(whyLocked(paulo, 6029), '尚未開放（自己使出１次拍組招式時）');
  paulo.syncCd = 0; E.act(paulo, { slot: 0, kind: 'sync', moveId: paulo.units[0].sync.id, target: 'center' });
  useMove(paulo, 6029); paulo.units[0].uses[6029] = 0;
  assert.strictEqual(whyLocked(paulo, 6029), '');
  const marnie = squad(['10245420000']);
  assert.deepStrictEqual([0, 1, 0].map(n => { marnie.units[0].stages.atk = 0; if (n) E.act(marnie, { slot: 0, kind: 'trainer', moveId: 12452, target: 'center' }); return !!whyLocked(marnie, 6117); }), [true, false, true]);
});

t('開放條件「受到Ｎ次招式攻擊時」：只算打到自己的攻擊招式；辛俐、美極套裝竹蘭（異裝２）使出後重新累計，枇琶開放後不再封印', () => {
  // uses 的每一項：'use'＝使出這一招，'sync'＝對手的拍組招式，[分類, 對象]＝中央的對手使出招式（「單體」打第 2 格的小剛）
  const locked = (id, moveId, uses) => {
    const st = squad([id, '10015000001']), foe = st.enemies.center;
    st.cfg.foeActs = true;
    return [!!whyLocked(st, moveId), ...uses.map(use => {
      st.gauge = 6; st.enemyIdx = 0;
      st.cfg.enemyEvery = Array.isArray(use) ? 1 : Infinity;
      if (Array.isArray(use)) foe.moves = [{ zh: '測試', cat: use[0], target: use[1] }];
      if (use === 'sync') st.foeSyncPending = 1;
      if (use === 'use') { useMove(st, moveId); st.units[0].uses[moveId] = 0; } else assert.strictEqual(useAny(st, ...ROCK_TOMB).foeActs.length, 1);
      return !!whyLocked(st, moveId);
    })];
  };
  const HIT = ['特殊', '全體'];
  assert.deepStrictEqual(locked('10302000000', 6057, [['變化', '全體'], ['物理', '單體'], 'sync', HIT, 'use', HIT]), [true, true, true, true, false, true, false]);
  assert.deepStrictEqual(locked('10091100000', 6002, [HIT, HIT, 'use', HIT, HIT]), [true, true, false, true, true, false]);
  assert.deepStrictEqual(locked('10330000000', 6090, [HIT, 'use', 'use']), [true, false, false, false]);
  assert.strictEqual(whyLocked(squad(['10302000000']), 6057), '');   // 設定成對手不出招時算不出來，當作已開放
});

t('開放條件「發動拍組招式所需的行動數減少Ｎ次時」：隊友行動和計數加速（首次上場時的也是）都算，倒數到 0 就不再減少，使出後重新累計', () => {
  const MARLEY = ['10097400000', 6106], run = ([id, moveId], steps, setup) => {
    const st = squad([id, '10015000001']); setup?.(st);
    return [!!whyLocked(st, moveId), ...steps.map(step => { st.gauge = 6; step(st); return !!whyLocked(st, moveId); })];
  };
  const ally = st => useAny(st, ...ROCK_TOMB), use = id => st => useMove(st, id);
  const allySync = st => { st.syncCd = 0; E.act(st, { slot: 1, kind: 'sync', moveId: st.units[1].sync.id, target: 'center' }); };
  assert.deepStrictEqual(run(MARLEY, [ally, ally, ally, use(6106), ally, ally, ally]), [true, true, true, false, true, true, true, false]);
  assert.deepStrictEqual(run(MARLEY, [ally, ally, ally, allySync, ally], st => { st.syncCd = 1; }), [true, true, true, true, true, false]);   // 小剛的「首次拍組招式後計數加速１」也算
  assert.deepStrictEqual(run(['10244900000', 6011], Array(6).fill(ally)), [true, true, true, true, true, false, false]);   // 首次上場時計數加速１也算，所以是 5 次行動
  // 隊友第一次拍組招式的［6★EX 速戰型］倒數 −3
  assert.deepStrictEqual(run(MARLEY, [allySync], st => { Object.assign(st.units[1], { role: 'sprint' }); st.units[1].slot.ex6 = true; }), [true, false]);
  // 彼特：也有首次上場時計數加速１；剩餘次數 0 時不累計，次數回復之後才開始算
  const refill = st => { st.units[0].uses[6012] = 0; st.syncCd = 9; };
  assert.deepStrictEqual(run(['10246900000', 6012], [ally, ally, ally, use(6012), st => { ally(st); ally(st); ally(st); refill(st); }, ally, ally, ally]), [true, true, false, false, true, true, true, true, false]);
});

t('開放條件看自己、隊友或對手的狀態：北尚、南廈、小陽（阿羅拉）、奇樹、吉尼亞、滿充、N', () => {
  const locked = (id, moveId, set) => { const st = squad([id, '10048800001']); set?.(st); return !!whyLocked(st, moveId); };
  for (const [id, moveId] of [['10108100000', 6086], ['10109100000', 6087]]) {
    const on = kind => locked(id, moveId, st => { st.enemies.left.status = kind ? { [kind]: { until: Infinity, acts: Infinity } } : {}; });
    assert.deepStrictEqual([null, 'paralysis', 'flinch', 'confusion', 'trap'].map(on), [true, false, false, false, false]);
  }
  assert.deepStrictEqual([5, 6].map(n => locked('10122800000', 6073, st => { st.units[0].stages.def = n; })), [true, false]);
  assert.deepStrictEqual([2, 3].map(n => locked('10296000000', 6044, st => { st.units[0].upNext.spec = n; })), [true, false]);
  const JACQ = stages => locked('10298000000', 6054, st => { setStages(st.units[0], 0); Object.assign(st.units[0].stages, stages); });
  assert.deepStrictEqual([{ atk: 6, spa: 3 }, { atk: 6, spa: 3, eva: 1 }, { atk: 6, spa: 4, def: -6 }].map(JACQ), [true, false, false]);
  assert.deepStrictEqual([6, 7, 9].map(spa => JACQ({ spa: Math.min(spa, 6), atk: spa - Math.min(spa, 6), crit: 3 })), [true, false, false]);   // 擊中要害率也算（遊戲裡看過：+3 加上其他能力 7～9 階會開放）
  assert.deepStrictEqual([null, st => E.megaEvolve(st, st.units[0]), st => E.megaEvolve(st, st.units[1]), st => { E.megaEvolve(st, st.units[1]); E.faintAllies(st, [1]); }].map(set => locked('10128100000', 6003, set)), [true, false, false, false]);
  // 冰凍伏特：變成等待攻擊狀態。引擎在再次使用、攻擊之後才開放；等待中不能使出其他招式，結果相同
  const n = (...uses) => lockedAfter('10089100000', 6004, uses);
  assert.deepStrictEqual([n(), n([58]), n([553]), n([553], [553]), n([553], [553], [6004])], [true, true, true, false, true]);
});

t('瑪俐（學院）：有文柚果時連續攻擊 5 次，我方累計的命中次數也加 5 次', () => {
  const run = used => { const st = squad(['10245420000', '10048800001']); st.units[0].stages.atk = 1; st.units[0].uses[18500] = used; const r = useMove(st, 6117); return [st.units[1].teamHits, r.hits[0].d.noCrit.max]; };
  const [[hits, dmg], [fewer, less]] = [run(0), run(3)];
  assert.deepStrictEqual([hits, fewer], [5, 3]);
  assert.ok(Math.abs(dmg / less - 5 / 3.5) < 0.001, `${dmg} / ${less}`);
});

t('同步招式開放門檻、再次封印和提示文字', () => {
  const check = (id, move, values, set, expected) => {
    const st = squad([id]);
    st.cfg.foeActs = true;
    const label = realPair(id).moves.find(m => m.id === move).desc.match(/^【開放條件】(.*?)(?:（|【封印條件】)/)[1];
    assert.deepStrictEqual(values.map(v => {
      set(st, v);
      return whyLocked(st, move);
    }), expected.map(open => open ? '' : '尚未開放（' + label + '）'), id);
  };
  const edge = [false, true, false];
  check('10046000001', 6037, [5, 6, 5], (s, n) => s.units[0].stages.spe = n, edge);
  check('10138000000', 6130, [1, 2, 1], (s, n) => s.units[0].upNext.phys = n, edge);
  check('10140110000', 6095, [[1,1], [6,0], [0,6], [3,3], [3,2]], (s, [def, spd]) => Object.assign(s.units[0].stages, { def, spd }), [false,true,true,true,false]);
  check('10121000001', 6061, ['paralysis','poison','toxic','burn'], (s, k) => s.enemies.left.status = { [k]: { until: Infinity, acts: Infinity } }, [false,true,true,false]);
  check('10129400000', 6014, ['fire','dark','ice'], (s, k) => s.enemies.left.rebuff = { [k]: -1 }, edge);
  check('10367000000', 6217, ['kanto_spec','kalos_phys','kalos_def','kalos_spec','kanto_phys'], (s, k) => s.field.circles = { [k]: {} }, [false,true,true,true,false]);
  for (const [id, move] of [
    ['10302000000', 6057], ['10091100000', 6002], ['10330000000', 6090],
    ['10244900000', 6011], ['10246900000', 6012], ['10097400000', 6106],
    ['10128100000', 6003], ['10296000000', 6044], ['10298000000', 6054],
    ['10108100000', 6086], ['10109100000', 6087], ['10122800000', 6073], ['10089100000', 6004],
  ]) {
    check(id, move, [0], () => {}, [false]);
  }
});

t('封印條件是「無」的同步招式，開放條件成立過一次就不再封印', () => {
  const reset = st => { st.field.circles = {}; st.field.weather = null; st.syncBuff = 0; for (const e of Object.values(st.enemies)) Object.assign(e, { status: {}, rebuff: {} }); };
  const rebuff = st => { st.enemies.left.rebuff = { fire: -1 }; }, ailment = st => { st.enemies.left.status = { burn: { until: Infinity, acts: Infinity } }; };
  const circle = key => st => { st.field.circles = { [key]: { key } }; }, buff = st => { st.syncBuff = 1; }, sand = st => { st.field.weather = { key: 'sandstorm' }; };
  for (const [id, move, happen] of [
    ['10098900000', 6242, rebuff], ['10119900000', 6240, rebuff], ['10295900000', 6205, rebuff],
    ['10112910000', 6199, circle('kanto_phys')], ['10145000000', 6156, circle('kanto_phys')], ['10113420000', 6160, circle('johto_spec')],
    ['10285410000', 6145, ailment], ['10285410000', 6146, ailment], ['10029400000', 6194, buff], ['10091900000', 6076, sand],
  ]) {
    const st = squad([id]), m = realPair(id).moves.find(x => x.id === move);
    reset(st); st.units[0].open = {};
    const before = whyLocked(st, move);
    happen(st); E.act(st, { slot: 0, kind: 'wait', seconds: 1 }); reset(st);   // 自己沒有出招，條件成立過就算
    assert.deepStrictEqual([before, whyLocked(st, move)], [`尚未開放（${m.desc.match(/^【開放條件】(.*?)【封印條件】無/)[1]}）`, ''], `${m.name}`);
  }
  // 阿蜜（學院）：別的鬥陣不算；城都鬥陣在同一次行動裡出現又結束也算
  const jasmine = squad(['10113420000']);
  circle('kanto_spec')(jasmine); E.act(jasmine, { slot: 0, kind: 'wait', seconds: 1 });
  assert.notStrictEqual(whyLocked(jasmine, 6160), '');
  jasmine.field.circles = {};
  jasmine.cfg.fieldSec = 1; jasmine.cfg.gaugeDuringAnim = true;
  E.act(jasmine, { slot: 0, kind: 'trainer', moveId: 8204, target: 'center' });
  assert.deepStrictEqual([jasmine.field.circles, whyLocked(jasmine, 6160)], [{}, '']);
  // 進場時成立的也算：阿響（冠軍）自己的鬥陣；小銀（冠軍）的沙暴馬上被赤焰松換成晴天，阿爾套裝竹蘭還是開放
  const ethan = squad(['10112910000']), cynthia = squad(['10091900000', '10133900000', '10192000000']);
  reset(ethan);
  assert.deepStrictEqual([whyLocked(ethan, 6199), cynthia.field.weather.key, whyLocked(cynthia, 6076)], ['', 'sunny', '']);
  // 能力提高過（莉佳（2025春季）的特攻）
  const erika = squad(['10008410000']), spa = n => { erika.units[0].stages.spa = n; E.act(erika, { slot: 0, kind: 'wait', seconds: 1 }); return whyLocked(erika, 6107); };
  assert.deepStrictEqual([spa(0), spa(2), spa(0)], ['尚未開放（自己的特攻需要提升）', '', '']);
});

t('瑪俐（學院）命中時計量槽增加按每一下判定，包括石盤', () => {
  const run = (used, grid, chanceAssume) => {
    const st = squad(['10245420000'], { grid });
    st.units[0].stages.atk = 1;
    st.units[0].uses[18500] = used;
    st.cfg.chanceAssume = chanceAssume;
    return useMove(st, 6117).events.filter(x => x.endsWith('計量槽+1')).length;
  };
  for (const grid of [[], [1800100882]]) {
    const n = grid.length + 1;
    assert.deepStrictEqual([run(2, grid, 'apply'), run(3, grid, 'apply'), run(2, grid, 'skip')], [5*n, 3*n, 0]);
  }
});

t('同步招式的【開放條件】都有編碼', () => {
  const FIELDS = ['requires', 'lockedUntilOwnMove', 'lockedUntilOwnSync', 'lockedUntilTeamSync', 'opensOnceStatRaised', 'requiresRaisedStat'];
  const open = [];
  for (const f of require('fs').readdirSync(path.join(__dirname, '../data/pairs')).filter(x => /^\d+\.js$/.test(x))) {
    const p = realPair(f.slice(0, -3));
    for (const m of p.moves) if (/^【開放條件】/.test(m.desc || '') && !FIELDS.some(k => m[k])) open.push(m.id);
  }
  assert.deepStrictEqual(open, []);
});

t('說明以【開放條件】開頭的招式就是同步招式（group buddy），同步招式的說明也都以【開放條件】開頭', () => {
  const fs = require('fs'), dir = path.join(__dirname, '..', 'data', 'pairs'), bad = [];
  for (const f of fs.readdirSync(dir).filter(x => /^\d+\.js$/.test(x))) {
    const p = require(path.join(dir, f));
    for (const m of p.moves) if (/^【開放條件】/.test(m.desc || '') !== (m.group === 'buddy')) bad.push(`${p.short} ${m.name}（${m.group}）`);
  }
  assert.deepStrictEqual(bad, []);
});

t('同步招式會不會再次封印，和官方說明的【封印條件】一致', () => {
  const bad = [];
  for (const f of require('fs').readdirSync(path.join(__dirname, '../data/pairs')).filter(x => /^\d+\.js$/.test(x))) {
    const p = realPair(f.slice(0, -3));
    for (const m of p.moves) {
      const [, open, seal] = (m.group === 'buddy' && (m.desc || '').match(/^【開放條件】(.*?)【封印條件】(無|.*?時)/)) || [];
      if ((m.opensOnceStatRaised && seal !== '無') || (m.requiresRaisedStat && seal === '無')) bad.push(`${p.short} ${m.name}`);
      // 封印條件是「無」：條件之後可能不成立的要標 opensOnce；次數、使用過和超級進化成立後不會變回去
      const stays = ['ownMoveUsed', 'ownMoves', 'ownSyncUsed', 'teamSyncUsed', 'teamMoves', 'foeHits', 'cast', 'mega', 'teamMega'];
      const kinds = [m.requires?.of || m.requires || []].flat().map(c => c.k || c);
      if (!!m.opensOnce !== (seal === '無' && kinds.some(k => !stays.includes(k)))) bad.push(`${p.short} ${m.name}`);
      if (!open || (seal !== '使出此招式時' && !/使出|命中|受到/.test(open))) continue;
      const reseals = !!(m.lockedUntilOwnMove || m.lockedUntilOwnSync || m.lockedUntilTeamSync || m.requires?.reseal || ['ownHits', 'teamHits', 'syncCuts'].includes(m.requires?.k));
      if (!(reseals || m.requires) || reseals !== (seal !== '無')) bad.push(`${p.short} ${m.name}`);
    }
  }
  assert.deepStrictEqual(bad, []);
});

t('「首次招式成功時」只算那一招的第一次：水梧桐、赤焰松的次數只回復一次，竹蘭（2025夏季）只加速一次', () => {
  const bad = [];
  for (const f of require('fs').readdirSync(path.join(__dirname, '../data/pairs')).filter(x => /^\d+\.js$/.test(x))) {
    const p = realPair(f.slice(0, -3));
    for (const c of p.grid || []) if (/^首次招式成功時/.test(c.desc || '')) for (const tr of c.effect.triggers) if (!tr.firstMoveUse && !tr.first && !tr.firstForTrigger) bad.push(`${p.short} ${c.name}`);
  }
  assert.deepStrictEqual(bad, []);
  const left = (id, moveId, cell) => { const st = duo(id, { grid: cellsOf(id, cell) }); st.syncCount = 1; st.units[0].open[moveId] = true; return [1, 2, 3].map(() => { st.gauge = 6; useMove(st, moveId); return st.units[0].uses[moveId]; }); };
  assert.deepStrictEqual(left('10193400000', 4060, '太晶爆發・榍石：首次招式後招式次數回復１'), [0, 1, 2]);
  assert.deepStrictEqual(left('10192400000', 6236, '塵土之重踏：首次招式後招式次數回復１'), [0, 1, 2]);
  const CYNTHIA = '10091400000', cd = (...cells) => { const st = duo(CYNTHIA, { grid: cellsOf(CYNTHIA, ...cells) }); for (let i = 0; i < 2; i++) { st.gauge = 6; trainerMove(st, 8211); } return st.syncCd; };
  assert.strictEqual(cd() - cd('神奧的團結：首次招式後計數加速１'), 1);
});

t('綁定一招的石盤，觸發都要寫那一招：Ｎ（2021週年慶）的青焰加速度，戰吼不算', () => {
  const bad = [];
  for (const f of require('fs').readdirSync(path.join(__dirname, '../data/pairs')).filter(x => /^\d+\.js$/.test(x))) {
    const p = realPair(f.slice(0, -3));
    for (const c of p.grid || []) for (const tr of c.effect?.triggers || []) if (c.moveId && /^(after(Move|Trainer|MoveOrTrainer|AttackHit)|firstDepleteMove)$/.test(tr.on) && tr.moveId !== c.moveId) bad.push(`${p.short} ${c.name}`);
  }
  assert.deepStrictEqual(bad, []);
  const N = '10089400000', spe = moveId => { const st = duo(N, { grid: cellsOf(N, '青焰：招式後速度提升Ｇ１') }); useMove(st, moveId); return st.units[1].stages.spe; };
  assert.deepStrictEqual([spe(551), spe(realPair(N).moves.find(m => m.name === '戰吼').id)], [1, 0]);
});

t('「首次上場時＆首次拍組招式後…」兩半都要有', () => {
  const bad = [];
  for (const f of require('fs').readdirSync(path.join(__dirname, '../data/pairs')).filter(x => /^\d+\.js$/.test(x))) {
    const p = realPair(f.slice(0, -3)), all = [...p.passives, p.saPassive, ...(p.luckyExclusive || []), ...(p.grid || []).map(c => ({ ...c.effect, name: c.name }))].filter(Boolean);
    for (const x of all) if (/^首次上場時＆首次拍組招式後/.test(x.name) && !['battleStart', 'Sync'].every(on => x.triggers.some(tr => tr.on.endsWith(on)))) bad.push(`${p.short} ${x.name}`);
  }
  assert.deepStrictEqual(bad, []);
});

// ── 能力下降防禦狀態、被降低的能力回到初始狀態 ──
// 說明寫到 phrase 的招式、被動、石盤…，都要有編碼 op；回傳筆數
const describedBy = (phrase, op, kind) => {
  const bad = []; let n = 0;
  for (const f of require('fs').readdirSync(path.join(__dirname, '../data/pairs')).filter(x => /^\d+\.js$/.test(x))) {
    const p = realPair(f.slice(0, -3));
    const all = [...movesOf(p), ...p.passives, p.saPassive, ...(p.luckyExclusive || []), ...(p.grid || [])].filter(Boolean);
    for (const x of all.filter(x => phrase.test(x.desc || ''))) { n++; if (!deepHas(x, o => o.op === op && o.kind === kind)) bad.push(`${p.short} ${x.name}`); }
  }
  assert.deepStrictEqual(bad, []);
  return n;
};
t('說明寫「能力下降防禦狀態」「自己／我方降低的能力回到初始狀態」的都有編碼', () => {
  assert.ok(describedBy(/能力下降防禦狀態/, 'statGuardField') >= 9);
  assert.ok(describedBy(/(自己|我方全體拍組)被?降低的能力回到初始狀態/, 'clearDrops') >= 12);
});

t('能力下降防禦狀態：擋下對手造成的降低，皮拿的石盤也不觸發；時間到就沒有；自己招式造成的降低照常', () => {
  const GIACOMO = '10327000000', BRANDON = '10201000000', NATE = '10100900000', BOOST = '能力下降時賦予物理增強(２)９';
  const run = (mist, fieldSec = Infinity) => {   // 小剛第 2 輪：中央攻擊後我方速度 −1
    const st = tough(battle(realPair(GIACOMO), {
      round: 2, team: [{ pairId: GIACOMO, level: 150, moveLevel: 5, grid: cellsOf(GIACOMO, BOOST) }, { pairId: BRANDON, level: 150, moveLevel: 5 }, null],
      pairs: { [GIACOMO]: realPair(GIACOMO), [BRANDON]: realPair(BRANDON) }, config: { enemyMode: 'actions', fieldSec },
    }));
    if (mist) { st.gauge = 6; E.act(st, { slot: 1, kind: 'move', moveId: 54, target: 'center' }); }
    let r; do { st.gauge = 6; r = useMove(st, 442); } while (!r.foeActs.some(f => f.pos === 'center'));
    return [st.units[0].stages.spe, upOf(st)[0], r.events.some(x => x.includes('皮拿的速度不會降低'))];
  };
  assert.deepStrictEqual([run(false), run(true), run(true, 1)], [[-1, 2, false], [0, 0, true], [-1, 2, false]]);
  // 拍組招式的動畫期間時間到：對手接著的那一招照常降低
  const duringSync = left => {
    const st = tough(battle(realPair(GIACOMO), { leader: 'erika', round: 3, team: [{ pairId: GIACOMO, level: 150, moveLevel: 5 }, null, null], pairs: { [GIACOMO]: realPair(GIACOMO) } }));
    st.field.statGuard = { until: st.t + left }; st.syncCd = 0; st.foeGauge = st.foeGaugeMax - 0.5;
    const r = E.act(st, { slot: 0, kind: 'sync', target: 'center' });
    return [r.foeActs.length, st.units[0].stages.def];
  };
  assert.deepStrictEqual([duringSync(0.5), duringSync(50)], [[1, -1], [1, 0]]);
  const st = squad([NATE, BRANDON], { grid: cellsOf(NATE, '能力下降時賦予物理增強(１)９') });
  E.act(st, { slot: 1, kind: 'move', moveId: 54, target: 'center' });
  st.gauge = 6; useMove(st, 799);
  assert.deepStrictEqual([st.units[0].stages.def, upOf(st)[0]], [-1, 1]);
});

t('被降低的能力回到初始狀態：招式給我方全體（茉莉要下雨），提高的不變', () => {
  const run = (id, use, setup) => {
    const st = squad([id, '10090000000']);
    for (const u of st.units.filter(Boolean)) { setStages(u, -2); u.stages.atk = 3; }
    setup?.(st); st.gauge = 6; use(st);
    return st.units.filter(Boolean).map(u => [u.stages.atk, u.stages.spa]);
  };
  const cleared = [[3, 0], [3, 0]], kept = [[3, -2], [3, -2]];
  const rain = st => { st.field.weather = { key: 'rain', until: Infinity }; }, circle = st => { st.field.circles.kanto_phys = { key: 'kanto_phys', name: '關都鬥陣（物理）', level: 1, until: Infinity }; };
  assert.deepStrictEqual(run('10008400000', st => trainerMove(st, 10084)), cleared);
  assert.deepStrictEqual(run('10034100000', st => useMove(st, 6016), rain), cleared);
  assert.deepStrictEqual(run('10034100000', st => useMove(st, 6016), inZone('fairy')), kept);
  assert.deepStrictEqual(run('10255000001', st => useMove(st, 6137)), cleared);
  assert.deepStrictEqual(run('10273000000', st => useMove(st, 6067), circle), cleared);
});

t('解除能力下降的石盤：招式後、拍組招式後、首次陷入危機時讓自己被降低的能力回到 0', () => {
  const run = (id, cell, use, chanceAssume = 'apply') => {
    const st = squad([id, '10090000000'], { grid: cell ? cellsOf(id, cell) : [], moves: realPair(id).learnable ? [370] : undefined });   // 小勝的近身戰不在預設招式裡
    st.cfg.chanceAssume = chanceAssume; st.syncCd = 0; st.gauge = 6;
    for (const u of st.units.filter(Boolean)) { setStages(u, -2); u.stages.atk = 3; }
    use(st);
    const [me, mate] = st.units;
    assert.strictEqual(mate.stages.acc, -2);   // 只有自己
    return me.stages.acc;
  };
  const sync = st => E.act(st, { slot: 0, kind: 'sync', target: 'center' }), pinch = st => E.setAllyHp(st, st.units[0], 20);
  for (const [id, cell, use, chance] of [
    ['10000000000', '對勝利的確信：招式後解除能力下降４', st => trainerMove(st, 10000), true],
    ['10091200000', '拍組招式後解除能力下降９', sync],
    ['10196000000', '危機時解除能力下降至多一次４', pinch, true],
    ['10242410000', '近身戰：招式後解除能力下降９', st => useMove(st, 370)],
    ['10242410001', '近身戰：招式後解除能力下降9', st => useMove(st, 370)],
    ['10247000000', '拍組招式後解除能力下降３', sync, true],
    ['10247000000', '危機時解除能力下降至多一次９', pinch],
  ]) assert.deepStrictEqual([run(id, null, use), run(id, cell, use), run(id, cell, use, 'skip')], [-2, 0, chance ? -2 : 0], `${id} ${cell}`);
});

t('「危機時解除能力下降至多一次４」（弗拉達利＆伊裴爾塔爾）：這時沒有被降低的能力就不算用掉，在危機中再扣 HP 時才發動（推測）；「至多一次９」（丹帝＆噴火龍）官方沒有這個條件，第一次陷入危機就用掉', () => {
  // steps：[HP 降到多少, 這時的能力階段]；回傳這些能力之後的階段
  const run = (id, name, steps, rolls) => {
    const st = squad([id, '10090000000'], { grid: cellsOf(id, name) }), me = st.units[0];
    st.cfg.chanceAssume = rolls ? 'roll' : 'apply';
    if (rolls) st.rng = () => rolls.shift();
    return steps.map(([hp, stages = {}]) => { setStages(me, 0); Object.assign(me.stages, stages); E.setAllyHp(st, me, hp); return Object.keys(stages).map(k => me.stages[k]).join(); });
  };
  const YVELTAL = ['10196000000', '危機時解除能力下降至多一次４'], down = { atk: -2 }, steps = [[60, down], [30], [25, { atk: 2 }], [20, down], [10, down]];
  assert.deepStrictEqual([run(...YVELTAL, steps), run('10247000000', '危機時解除能力下降至多一次９', steps)], [['-2', '', '2', '0', '-2'], ['-2', '', '2', '-2', '-2']]);
  for (const stat of ['atk', 'def', 'spa', 'spd', 'spe', 'acc', 'eva']) assert.deepStrictEqual(run(...YVELTAL, [[20, { [stat]: -1 }]]), ['0'], stat);   // 只有一種被降低也算
  assert.deepStrictEqual(run(...YVELTAL, [[34, down], [33, { atk: 2, def: -1, spd: -1 }]]), ['-2', '2,0,0']);   // 危機是三分之一以下；提高的能力留著
  // 沒抽中也算用掉（引擎的簡化）：第二次不再擲骰
  const rolls = [0.9, 0.1];
  assert.deepStrictEqual([run(...YVELTAL, [[30, down], [20, down]], rolls), rolls], [['-2', '-2'], [0.1]]);
});

// ── 開放條件看自己的 HP ──
t('開放條件寫自己的 HP 或危機的招式：都要有 requires，門檻照說明文字，不到就封印', () => {
  const fs = require('fs'), num = z => +z.replace(/[０-９]/g, d => '０１２３４５６７８９'.indexOf(d)), bad = [];
  let n = 0;
  for (const f of fs.readdirSync(path.join(__dirname, '../data/pairs')).filter(x => /^\d+\.js$/.test(x))) {
    const id = f.slice(0, -3);
    const p = realPair(id), all = movesOf(p);
    for (const m of [...all, ...all.flatMap(x => x.overrideIf?.set.desc ? [x.overrideIf.set] : [])]) {
      if (!/^【開放條件】自己[^【]*(ＨＰ|危機)/.test(m.desc || '')) continue;
      n++;
      if (!m.requires) bad.push(`${id} ${m.name}：沒有 requires`);
      if (!p.moves.includes(m)) continue;   // 換過形態才有的招式，門檻另外測（越橘）
      const open = m.desc.match(/^【開放條件】自己(?:的ＨＰ為([０-９]+)％以上|(的ＨＰ全滿)|(沒有陷入危機))時/);
      if (!open) { bad.push(`${id} ${m.name}：這個測試還不認得的 HP 條件`); continue; }
      const [ok, no] = open[1] ? [num(open[1]), num(open[1]) - 1] : open[2] ? [100, 99] : [33.34, 100 / 3];
      const st = duo(id), u = st.units[0];
      const why = hp => { u.hpPct = hp; return E.availableActions(st, 0).find(x => x.move.id === m.id).why; };
      if (why(ok)) bad.push(`${id} ${m.name}：HP ${ok}% 應該開放，卻是「${why(ok)}」`);
      if (why(no) !== `尚未開放（${open[0].replace('【開放條件】', '')}）`) bad.push(`${id} ${m.name}：HP ${no}% 應該封印，卻是「${why(no)}」`);
    }
  }
  assert.deepStrictEqual([bad, n], [[], 12]);
});

t('越橘（便裝）超級進化後同步招式換成「出奇一擊・反」：威力 150、HP 不到 50% 才開放、吃「反」的石盤、隨機效果兩次', () => {
  const id = '10048800001', FRONT = 6131, BACK = 6132;
  const cells = move => realPair(id).grid.filter(c => c.moveId === move).map(c => c.cell);
  const after = (grid, config) => {   // 首次拍組招式：超級進化，HP 掉到 40%
    const st = squad([id, '10090000000'], { grid }); Object.assign(st.cfg, config);
    syncNow(st); st.gauge = 6;
    return st;
  };
  const buddy = st => E.availableActions(st, 0).find(a => a.move.group === 'buddy');
  const before = duo(id);
  assert.deepStrictEqual([buddy(before).move.id, buddy(before).move.power, buddy(before).ok], [FRONT, 100, true]);
  assert.strictEqual(useMove(before, BACK).move?.name, '出奇一擊・正');   // 模擬器把選了「反」的那一步移到拍組招式前面
  const st = after([]), u = st.units[0];
  assert.deepStrictEqual([u.hpPct, buddy(st).move.name, buddy(st).move.power, buddy(st).ok], [40, '出奇一擊・反', 150, true]);
  u.hpPct = 50;
  assert.strictEqual(buddy(st).why, '尚未開放（自己的ＨＰ不到５０％時）');
  u.hpPct = 40;
  const power = grid => fxLines(after(grid), moveOf(st, FRONT))['最終威力'];
  assert.notStrictEqual(power(cells(BACK)), power([]));
  assert.strictEqual(power(cells(FRONT)), power([]));
  for (const moveId of [FRONT, BACK]) {   // 計算頁用原本的編號，模擬器用現在的編號
    const b = after([], { randomAssume: 'best' }), [me, mate] = b.units;
    me.upNext.phys = mate.upNext.phys = 0;
    assert.ok(useMove(b, moveId).dmg > 0);
    assert.deepStrictEqual([me.upNext.phys, mate.upNext.phys], [6, 2]);   // 自己 +4，我方全體 +2
  }
});

t('我方陷入危機時（彼特（競技服））：消耗迷你傷藥Ｇ回復全體，好幾組一起陷入危機也只有一次', () => {
  const st = healTeam('10246800000', { hp: 100 });
  E.setAlliesHp(st, [[st.units[1], 20], [st.units[2], 25]]);
  assert.deepStrictEqual([hpOf(st), st.units[0].uses[19001]], [[100, 60, 65], 1]);
  E.setAllyHp(st, st.units[2], 34);
  assert.strictEqual(st.units[0].uses[19001], 1);
  E.setAllyHp(st, st.units[2], 10);
  assert.deepStrictEqual([hpOf(st), st.units[0].uses[19001]], [[100, 100, 50], 2]);
  E.setAllyHp(st, st.units[1], 10);
  assert.deepStrictEqual(hpOf(st), [100, 10, 50]);
});

t('拍組招式、拍組極巨化招式後的回復', () => {
  const run = (id, name, times = 1, kind = 'sync', slot = 0) => {
    const st = healTeam(id, { sa: 5, grid: name ? cellsOf(id, name) : [] });
    for (let i = 0; i < times; i++) { st.syncCd = 0; E.act(st, { slot, kind, target: 'center' }); }
    return hpOf(st);
  };
  assert.deepStrictEqual(run('10002000001', '拍組招式後ＨＰ中回復Ｇ１', 2), [50, 50, 50]);
  assert.deepStrictEqual(run('10018400000', '拍組招式後ＨＰ中回復２', 2), [90, 10, 10]);
  assert.deepStrictEqual(run('10196000000', null), [30, 10, 10]);
  assert.deepStrictEqual(run('10005000001', '首次拍組招式後ＨＰ中回復Ｇ１', 2), [30, 30, 30]);
  assert.deepStrictEqual(run('10028400000', null, 2), [50, 50, 50]);
  assert.deepStrictEqual(run('10294000000', '首次拍組招式後ＨＰ中回復２', 2), [50, 10, 10]);
  assert.deepStrictEqual(run('10297000000', null, 2), [50, 50, 50]);
  assert.deepStrictEqual(run('10356000000', '隊伍使出拍組招式後ＨＰ回復Ｇ１', 1, 'sync', 1), [40, 40, 40]);   // 石盤 10%＋被動「北上風格的款待」20%
  assert.deepStrictEqual(run('10178000000', null, 1, 'max'), [60, 10, 10]);
  assert.deepStrictEqual(run('10246800000', '拍組極巨化招式後ＨＰ回復４', 1, 'max'), [50, 10, 10]);
  assert.deepStrictEqual(run('10247900000', '拍組極巨化招式後ＨＰ回復２', 1, 'max'), [30, 10, 10]);
  assert.deepStrictEqual(run('10203000000', null, 1, 'max'), [50, 50, 50]);
});

t('用笑容驅除惡夢之新月舞：回復其他隊友 20%，每提高 1 招式等級多 5%', () => {
  for (const [moveLevel, n] of [[1, 20], [3, 30], [5, 40]]) {
    const st = healTeam('10116100000', { moveLevel });
    st.syncCd = 0;
    E.act(st, { slot: 0, kind: 'sync', target: 'center' });
    assert.deepStrictEqual(hpOf(st), [10, 10 + n, 10 + n], 'Lv' + moveLevel);
  }
});

t('招式附帶的回復', () => {
  const use = (id, moveId, hp, prep) => { const st = healTeam(id, { hp }); if (prep) prep(st, st.units[0]); useAny(st, moveId); return hpOf(st); };
  assert.deepStrictEqual(use('10045400000', 6093, 10, st => { st.field.circles = { kanto_phys: { until: Infinity, level: 1 } }; }), [20, 20, 20]);
  assert.deepStrictEqual(use('10116410000', 11169, 10), [50, 10, 10]);
  assert.deepStrictEqual(use('10269000000', 12690, 10), [20, 20, 20]);
  assert.deepStrictEqual(use('10293000000', 6034, 10), [50, 10, 10]);
  assert.deepStrictEqual(use('10330000000', 6090, 10), [50, 10, 10]);
  // 能量球・繚亂：木子果剩 3／2／1／0 次
  const berry = used => use('10008410000', 6107, 10, (st, u) => { u.stages.spa = 1; u.uses[18501] = used; })[0];
  assert.deepStrictEqual([0, 1, 2, 3].map(berry), [40, 30, 20, 10]);
  // 重振旗鼓之緊咬不放：文柚果用完才回復
  const jaw = used => use('10317000000', 6072, 10, (st, u) => { u.hasUsedMove = true; u.uses[18500] = used; })[0];
  assert.deepStrictEqual([0, 2, 3].map(jaw), [10, 10, 20]);
  // 這就是決心！：50% 以上提高下次物理增強，不到 50% 回復 HP
  const will = hp => { const st = healTeam('10119900000', { hp }), u = st.units[0], before = u.upNext.phys; useAny(st, 11197); return [u.hpPct, u.upNext.phys - before]; };
  assert.deepStrictEqual([will(50), will(49)], [[50, 2], [100, 0]]);
});

t('招式後、天氣和束縛條件的回復', () => {
  const run = (id, moveId, names, prep, slot = 0) => {
    const st = healTeam(id, { grid: names ? cellsOf(id, names) : [] });
    st.cfg.chanceAssume = 'apply';
    if (prep) prep(st);
    const u = st.units[slot], mv = moveId ? u.moves.find(m => m.id === moveId) : u.moves.find(m => ['phys', 'spec'].includes(m.cat) && m.group === 'move');
    useAny(st, mv.id, slot);
    return hpOf(st);
  };
  assert.deepStrictEqual(run('10048800001', 289, '搶奪：招式後ＨＰ回復9'), [30, 10, 10]);
  assert.deepStrictEqual(run('10066010000', 289, '搶奪：招式後ＨＰ回復４'), [30, 10, 10]);
  assert.deepStrictEqual(run('10290000000', 19100, '招式計量槽填充：招式後ＨＰ回復9'), [30, 10, 10]);
  assert.deepStrictEqual(run('10021910000', 182, '守住：寶可夢首次使出變化招式時ＨＰ回復４'), [50, 10, 10]);
  assert.deepStrictEqual([run('10269000000', 182, null), run('10269000000', 98, null)], [[50, 10, 10], [10, 10, 10]]);   // 變化招式才算
  const rain = st => { st.field.weather = { key: 'rain', until: Infinity }; };
  assert.deepStrictEqual([run('10291400000', null, null, rain, 1), run('10291400000', null, null, null, 1)], [[10, 20, 10], [10, 10, 10]]);
  const trap = st => { st.enemies.center.status.trap = { until: Infinity, acts: Infinity }; };
  assert.deepStrictEqual([run('10358000000', null, null, trap, 1), run('10358000000', null, null, null, 1)], [[10, 20, 10], [10, 10, 10]]);
});

t('瀕死時我方ＨＰ中回復１：陷入瀕死前回復其他隊友', () => {
  const st = healTeam('10095400000', { grid: cellsOf('10095400000', '瀕死時我方ＨＰ中回復１') });
  E.act(st, { slot: 0, kind: 'faint' });
  assert.deepStrictEqual(hpOf(st), [0, 30, 30]);
});

t('沒有公布回復量的效果：寫進紀錄，不加 HP', () => {
  for (const [id, name] of [['10356000000', '命中時ＨＰ回復９'], ['10243410000', '充滿活力的笑容之光輝']]) {
    const st = healTeam(id, { hp: 50 }), u = st.units[0], mv = u.moves.find(m => ['phys', 'spec'].includes(m.cat) && m.group === 'move');
    const r = useMove(st, mv.id);
    assert.ok(r.events.some(x => x.includes(name) && x.includes('沒有公布回復量')), r.events.join('；'));
    assert.deepStrictEqual(hpOf(st), [50, 50, 50], id);
  }
  // 吞下・暴飲：全體的 20% 照加，依防禦、特防多回復的那一份沒有數字
  const st = healTeam('10140110000');
  useMove(st, 254);
  const r = useMove(st, 6094);
  assert.ok(r.events.some(x => x.includes('防禦和特防') && x.includes('沒有公布回復量')), r.events.join('；'));
  assert.deepStrictEqual(hpOf(st), [30, 30, 30]);
});

t('「ＨＰ全滿時」看實際的 HP：受傷後不算，回滿了又算', () => {
  for (const id of ['10109000000', '10118500000', '10193000000']) {
    const st = healTeam(id, { hp: 100, grid: cellsOf(id, '無傷時威力提升１') }), u = st.units[0];
    const on = () => JSON.stringify(fxLines(st, u.moves[0])).includes('無傷時威力提升１');
    const seen = [on()];
    E.setAllyHp(st, u, 99); seen.push(on());
    E.setAllyHp(st, u, 100); seen.push(on());
    assert.deepStrictEqual(seen, [true, false, true], id);
  }
});

t('回復效果的比例和說明一致', () => {
  const fs = require('fs'), dir = path.join(__dirname, '..', 'data', 'pairs'), bad = [];
  const half = s => s.replace(/[０-９]/g, d => String.fromCharCode(d.charCodeAt(0) - 0xFEE0));
  // 要看防禦狀態、自己的異常狀態或造成的傷害，引擎算不出來
  const skip = /藉由防禦狀態使對手的招式無效|自己陷入異常狀態時|傷害越多，自己的ＨＰ就回復得越多。１次/;
  // 說明沒寫比例的用 6.25%，數字來自 PasioNavi（見該被動的 notes）
  const unsaid = /(受到招式攻擊|攻擊招式失敗)時，[^。]*回復(自己|我方全體拍組)的ＨＰ。/;
  // 隨機發動的追加效果，說明沒有列出；數字來自日文攻略 Wiki（見該招式的 notes）
  const wiki = (pair, o, desc) => ['10282000000', '10251400000'].includes(pair.id) && o.who === 'allies' && o.percent === 20 && /隨機發動/.test(desc);
  let n = 0;
  for (const f of fs.readdirSync(dir).filter(x => /^\d+\.js$/.test(x))) {
    const pair = require(path.join(dir, f));
    const walk = (o, desc) => {
      if (!o || typeof o !== 'object') return;
      if (typeof o.desc === 'string' && /回復[^。]*最大ＨＰ的[０-９]+％/.test(o.desc) && !skip.test(o.desc) && !JSON.stringify(o).includes('healMaxHp')) bad.push(`${pair.short} ${o.name}：沒有編碼`);
      if (o.op === 'heal') bad.push(`${pair.short}：heal`);
      if (o.op === 'healMaxHp') {
        n++;
        const texts = [...half(desc).matchAll(/回復[^。]*?(\d+)％/g)].map(m => Number(m[1]));
        if (!texts.includes(o.percent) && !(o.percent === 6.25 && unsaid.test(desc)) && !wiki(pair, o, desc)) bad.push(`${pair.short} ${o.percent}：${desc}`);
      }
      for (const v of Object.values(o)) walk(v, typeof o.desc === 'string' ? o.desc : desc);
    };
    walk(pair, '');
  }
  assert.ok(n >= 465, String(n));
  assert.deepStrictEqual(bad, []);
});

// ───── 資料錯誤和引擎已經做得到的條件 ─────
t('水蓮（2026新春）：太晶爆發・青金首次攻擊成功時變成龍之領域，之後不再變', () => {
  const st = fxBattle('10160400000');
  const burst = () => E.act(st, { slot: 0, kind: 'move', moveId: 4049, target: 'center' });
  assert.ok(!st.field.zone);
  burst();
  assert.strictEqual(st.field.zone?.type, 'dragon');
  assert.ok(!st.field.zone.ex);
  st.field.zone = null;
  burst();
  assert.ok(!st.field.zone);
});

t('艾莉絲（學院）：自己設合眾鬥陣（特殊）時我方全體防禦、特防 +2', () => {
  const pair = passivePair('10092410000', 99029201);
  assert.deepStrictEqual([stageDiff(pair, 'def'), stageDiff(pair, 'spd')], [2, 2]);
});

t('皮拿：我方瀕死時下次物理招式威力增強 +1，自己瀕死不算', () => {
  const st = squad(['10327000000', '10090000000', '10250800000'], { grid: [] }), up = () => st.units[0].upNext.phys;
  const start = up();
  E.act(st, { slot: 1, kind: 'faint' });
  assert.strictEqual(up(), start + 1);
  E.act(st, { slot: 2, kind: 'faint' });
  assert.strictEqual(up(), start + 2);
});

// 官方說明是「當自己以外的拍組」（ja 自分以外が，en another Pokémon on the field of play），遊戲資料的條件值和「我方」不同
const HILBERT_FALL = '10020400000';
const oneHp = (st, ...at) => { for (const pos of at) Object.assign(st.enemies[pos], { hp: 1 }); return st; };
t('鬥也（2020秋季）：自己以外的拍組瀕死時攻擊 +1、計量槽 +4，我方和對手都算，倒下幾隻就發動幾次', () => {
  const run = (ids, slot, action, kos) => {
    const [ko, plain] = [kos, []].map(at => {
      const st = oneHp(squad(ids), ...at), u = st.units[slot];
      Object.assign(st, { gauge: 3, syncCd: 0 });
      const atk = u.stages.atk;
      E.act(st, { target: 'center', ...action });
      return { atk: u.stages.atk - atk, gauge: st.gauge };
    });
    return [ko.atk - plain.atk, Math.round(ko.gauge - plain.gauge)];   // 效果提示的時間也會累積一點計量槽
  };
  const alone = [HILBERT_FALL], bite = { slot: 0, kind: 'move', moveId: 242 };
  assert.deepStrictEqual(run(alone, 0, bite, ['center']), [1, 4]);
  assert.deepStrictEqual(run(alone, 0, bite, ['left']), [0, 0]);   // 沒打到，還在場上
  assert.strictEqual(run(alone, 0, { slot: 0, kind: 'sync' }, ['center'])[0], 1);   // 看有沒有瀕死，不看用什麼打倒
  // 隊友打倒的也算
  assert.strictEqual(run(['10143000000', HILBERT_FALL], 1, { slot: 0, kind: 'move', moveId: 499 }, ['center'])[0], 1);
  assert.strictEqual(run(['10247100000', HILBERT_FALL], 1, { slot: 0, kind: 'max' }, ['center'])[0], 1);   // 美極套裝丹帝的極巨化招式
  assert.strictEqual(run(['10194100000', HILBERT_FALL], 1, { slot: 0, kind: 'move', moveId: 464 }, SIDES)[0], 3);   // 美極套裝赤日：暗黑洞讓對手睡著，被動的追加傷害打倒三隻
  // 隊友瀕死 +1；瀕死前的大爆炸再打倒三隻對手，各 +1
  assert.strictEqual(run(['10143000000', HILBERT_FALL], 1, { slot: 0, kind: 'faint' }, SIDES)[0], 3);
  const st = squad(['10143000000', HILBERT_FALL]);
  E.act(st, { slot: 0, kind: 'faint' });
  assert.strictEqual(st.units[1].stages.atk, 1);
});

t('鬥也（2020秋季）：打倒一隻只發動那一次，之後沒打倒的行動不會再發動', () => {
  const st = oneHp(squad([HILBERT_FALL]), 'center');
  const atk = ['center', 'left', 'left'].map(target => { E.act(st, { slot: 0, kind: 'move', moveId: 242, target }); return st.units[0].stages.atk; });
  assert.deepStrictEqual(atk, [1, 1, 1]);
});

t('鬥也（2020秋季）：同一招打倒一隻時提高的攻擊，不算進這一招對其他對手的傷害', () => {
  const dealt = (...at) => {
    const st = oneHp(squad([HILBERT_FALL], { ex6: true }), ...at);
    st.syncCd = 0;
    const r = E.act(st, { slot: 0, kind: 'sync', target: 'center' });
    return { left: r.hits.find(h => h.pos === 'left').d.avg, atk: st.units[0].stages.atk };
  };
  const plain = dealt(), ko = dealt('center');
  assert.deepStrictEqual([ko.left, ko.atk - plain.atk], [plain.left, 1]);
});

t('阿渡（2021新春）：石盤「其他拍組瀕死時攻擊↑１」打倒對手時也 +1；皮拿的「我方瀕死時」不算對手', () => {
  const LANCE = '10111400000', GIACOMO = '10327000000';
  const atk = (grid, at) => {
    const st = oneHp(squad([LANCE], { grid }), ...at);
    E.act(st, { slot: 0, kind: 'move', moveId: 63, target: 'center' });
    return st.units[0].stages.atk;
  };
  const cell = cellsOf(LANCE, '其他拍組瀕死時攻擊↑１');
  assert.deepStrictEqual([atk(cell, ['center']), atk(cell, []), atk([], ['center'])], [1, 0, 0]);
  const st = squad([GIACOMO, LANCE], { grid: [] }), before = st.units[0].upNext.phys;
  E.act(oneHp(st, 'center'), { slot: 1, kind: 'move', moveId: 63, target: 'center' });
  assert.deepStrictEqual([st.enemies.center.ko, st.units[0].upNext.phys], [true, before]);
});

t('望羅：非效果絕佳時威力提升２，打弱點時沒有', () => {
  const st = gridBattle('10297000000', cellsOf('10297000000', '非效果絕佳時威力提升２')), move = attackOf(st);
  const added = weak => { st.enemies.center.weak = weak; return fxLines(st, move)['威力加算區'].includes('非效果絕佳時威力提升２ +20%'); };
  assert.deepStrictEqual([added(move.type === 'rock' ? 'fire' : 'rock'), added(move.type)], [true, false]);
});

t('阿渡（快龍）：ＨＰ降到 60% 以下時拍組倒數 −1，只有一次', () => {
  const st = gridBattle('10111000000', cellsOf('10111000000', 'ＨＰ６０％時計數加速至多一次9')), u = st.units[0];
  const start = st.syncCd;
  E.setAllyHp(st, u, 61);
  assert.strictEqual(st.syncCd, start);
  E.setAllyHp(st, u, 60);
  assert.strictEqual(st.syncCd, start - 1);
  E.setAllyHp(st, u, 100); E.setAllyHp(st, u, 20);
  assert.strictEqual(st.syncCd, start - 1);
});

t('美極套裝阿球：瀕死前我方全體下次拍組招式威力增強 +10', () => {
  const run = grid => {
    const st = squad(['10282100000', '10090000000', '10250800000'], { grid });
    const before = st.units.map(u => u.upNext.sync);
    E.act(st, { slot: 0, kind: 'faint' });
    return st.units.slice(1).map((u, i) => u.upNext.sync - before[i + 1]);
  };
  assert.deepStrictEqual([run([]), run(cellsOf('10282100000', '瀕死時拍組招式增強Ｇ１０'))], [[0, 0], [10, 10]]);
});

t('青木（浴衣）：一直睡著，攻擊成功時隨機一種能力 +1', () => {
  const run = grid => {
    const st = fxBattle('10304410000', { grid, config: { randomAssume: 'best' } });
    const total = () => SEVEN.reduce((n, k) => n + st.units[0].stages[k], 0), before = total();
    useMove(st, 317);
    return total() - before;
  };
  assert.deepStrictEqual([run([]), run(cellsOf('10304410000', '睡眠時攻擊時能力↑９'))], [0, 1]);
});

t('枇琶：友愛之憤怒之拳每受到 1 次招式攻擊威力 +100%，最多 +600%', () => {
  const power = (foeActs, hits) => {
    const st = fxBattle('10330000000', { config: { foeActs } });
    st.units[0].foeHits = hits;
    const move = moveOf(st, 6090);
    return finalPower(st, move) / finalPower(st, { ...move, powerByFoeHits: null });
  };
  assert.deepStrictEqual([1, 3, 6, 9].map(n => power(true, n)), [2, 4, 7, 7]);
  // 還沒被打過（計算頁、模擬器的傷害試算）：能使出就至少被打過 1 次
  assert.deepStrictEqual([power(true, 0), power(false, 0)], [2, 2]);
});

t('成也・大木：使出文柚果時，日照必定回復次數，不是日照時 50%', () => {
  const used = (sunny, chanceAssume) => {
    const st = fxBattle('10138000000', { config: { chanceAssume } });
    st.field.weather = sunny ? { key: 'sunny', until: Infinity } : null;
    st.units[0].uses[18500] = 2;
    useAny(st, 18500);
    return st.units[0].uses[18500];
  };
  assert.deepStrictEqual([used(true, 'skip'), used(true, 'apply'), used(false, 'skip'), used(false, 'apply')], [2, 2, 3, 2]);
});

// 從攻擊開始，把 n 階分到各能力（每項最多 6 階，擊中要害率 3 階）
const raiseTotal = (u, n) => { for (const k of [...SEVEN, 'crit']) { u.stages[k] = Math.min(n, k === 'crit' ? 3 : 6); n -= u.stages[k]; } };
const totalMult = (id, move, n) => {
  const st = fxBattle(id, { grid: [] }), u = st.units[0], mv = move(u);
  const at = k => { raiseTotal(u, k); return finalPower(st, mv); };
  return +(at(n) / at(0)).toFixed(2);
};

t('拍組招式「自己的能力提高得越多，威力就越大」：所有能力合計每階 1/15，最多 +120%', () => {
  for (const id of ['10298000000', '10116410000', '10129400000', '10245400000']) {
    assert.deepStrictEqual([3, 9, 18, 30].map(n => totalMult(id, u => u.pair.sync, n)), [1.2, 1.6, 2.2, 2.2], id);
  }
});

t('原型輔助力量、囂張：所有能力（含擊中要害率）合計每階 +10%；每階 +100%，最多 +1100%', () => {
  const move = id => u => u.moves.find(m => m.id === id);
  assert.deepStrictEqual([10, 42, 45].map(n => totalMult('10298000000', move(6054), n)), [2, 5.2, 5.5]);
  const st = fxBattle('10245000000', { grid: [] }), u = st.units[0], base = (raiseTotal(u, 0), finalPower(st, moveOf(st, 643)));
  assert.deepStrictEqual([1, 8, 11, 20].map(n => { raiseTotal(u, n); return finalPower(st, moveOf(st, 643)) / base; }), [2, 9, 12, 12]);
  raiseTotal(u, 2); u.stages.def = -3;   // 降低的能力不扣
  assert.strictEqual(finalPower(st, moveOf(st, 643)), 3 * base);
});

t('原型輔助力量：先用提高的能力算傷害，打完才消耗，擊中要害率也一起', () => {
  const st = fxBattle('10298000000', { grid: [] }), u = st.units[0];
  u.uses[18501] = 3;   // 木子果用完，攻擊後不會再提高特攻、特防
  raiseTotal(u, 12);
  u.stages.crit = 3;
  const want = E.calcDamage(st, u, moveOf(st, 6054), 'center').avg, r = useMove(st, 6054);
  assert.strictEqual(r.hits[0].d.avg, want);
  assert.strictEqual([...SEVEN, 'crit'].reduce((n, k) => n + Math.max(0, u.stages[k]), 0), 0);
});

t('吉尼亞 我將注入能量～：自己提高的能力變成 2 倍，擊中要害率也算，降低的不變', () => {
  const run = stages => { const st = fxBattle('10298000000', { grid: [] }), u = st.units[0]; setStages(u, 0); Object.assign(u.stages, stages); E.act(st, { slot: 0, kind: 'trainer', moveId: 12980 }); return u.stages; };
  const { atk, def, spa, spd, crit } = run({ atk: 2, def: 4, spa: -1, crit: 1 });
  assert.deepStrictEqual([atk, def, spa, spd, crit], [4, 6, -1, 0, 2]);
  assert.deepStrictEqual([0, 2, 3].map(n => run({ crit: n }).crit), [0, 3, 3]);
});

// ───── 受到對手攻擊時的效果 ─────
const hitPair = (id, triggers) => testPair({ id: 900, name: '測試招式', group: 'move', type: 'fighting', cat: 'status', power: 0, acc: 0, gauge: 0, target: 'self' },
  { id, passives: [{ id: 1, name: '被攻擊', triggers }] });
// 三組都有同一個觸發，對手是 leader 的第 1 輪，我方每行動一次對手就行動一次
function hitTeam(leader, triggers, config) {
  const pairs = Object.fromEntries(['a', 'b', 'c'].map(id => [id, hitPair(id, triggers)]));
  return battle(null, { leader, team: Object.keys(pairs).map(pairId => ({ pairId, level: 1, moveLevel: 1 })), pairs,
    config: { enemyMode: 'actions', enemyEvery: 1, foeActs: true, gaugeStart: 6, ...config } });
}
const passTurn = st => E.act(st, { slot: 0, kind: 'move', moveId: 900 });
const upOne = (cat, who = 'self') => ({ op: 'upNext', who, cat, n: 1 });

t('受到招式攻擊時：被打到的每一組各觸發一次，只影響來攻擊的對手；變化、訓練家招式不算', () => {
  const st = hitTeam('blue', [{ on: 'hitByMove', do: [upOne('phys'), { op: 'stat', who: 'hitTargets', stat: 'atk', n: -1 }] }]);
  const seen = () => [st.units.map(u => u.upNext.phys), ['left', 'center', 'right'].map(p => st.enemies[p].stages.atk || 0)];
  passTurn(st);   // 中央：狂舞揮打（全體）
  assert.deepStrictEqual(seen(), [[1, 1, 1], [0, -3, 0]]);
  passTurn(st);   // 右側：速度強化Ｇ
  assert.deepStrictEqual(seen(), [[1, 1, 1], [0, -3, 0]]);
  passTurn(st);   // 中央：惡之波動（單體，打中央那一組）
  assert.deepStrictEqual(seen(), [[1, 2, 1], [0, -4, 0]]);
});

t('受到拍組招式攻擊時：只有對手的拍組招式會觸發，「受到招式攻擊時」不會；我方受到傷害時兩種都算，每一組被打到的拍組各一次', () => {
  const st = hitTeam('blue', [{ on: 'hitBySync', do: [upOne('phys')] }, { on: 'hitByMove', do: [upOne('spec')] }, { on: 'teamHit', do: [upOne('sync')] }]);
  st.units[0].ko = true;   // 瀕死的拍組沒有被打到
  st.foeSyncPending = 1;
  E.act(st, { slot: 1, kind: 'move', moveId: 900 });   // 中央：狂舞揮打（全體），再使出拍組招式（打全體）
  assert.deepStrictEqual(st.units.map(u => u.upNext), [{ phys: 0, spec: 0, sync: 0 }, { phys: 1, spec: 1, sync: 4 }, { phys: 1, spec: 1, sync: 4 }]);
});

t('受到某屬性的招式攻擊時：看對手招式的屬性', () => {
  const st = hitTeam('blaine', [{ on: 'hitByMove', foeMoveType: 'fire', do: [upOne('phys')] }, { on: 'hitByMove', foeMoveType: 'water', do: [upOne('spec')] }]);
  passTurn(st);   // 中央：閃焰衝鋒（火，單體）
  assert.deepStrictEqual(st.units.map(u => [u.upNext.phys, u.upNext.spec]), [[0, 0], [1, 0], [0, 0]]);
});

// 計算頁的「對手行動」：指定對手用哪一招打 slot（沒寫 all 時，拍組招式打全體）
const foeHit = (over, move) => ({ kind: 'foe', foe: 'left', slot: 0, all: false, move: { zh: '測試', cat: '物理', target: '單體', ...move }, ...over });

t('對手行動：使出指定的招式，不花時間、計量槽，也不動對手自己的出招順序；倒下的對手不能行動', () => {
  const st = hitTeam('blue', [{ on: 'hitByMove', do: [upOne('phys'), { op: 'stat', who: 'hitTargets', stat: 'atk', n: -1 }] }, { on: 'hitBySync', do: [upOne('sync')] }, { on: 'hitByMove', foeMoveType: 'fire', do: [upOne('spec')] }], { foeActs: false });
  const run = (over, move) => E.act(st, foeHit({ slot: 1, ...over }, move)), got = cat => st.units.map(u => u.upNext[cat]);
  const was = { t: st.t, gauge: st.gauge, syncCd: st.syncCd, foeSyncCd: st.foeSyncCd, idx: st.enemies.left.moveIdx };
  const r = run();
  assert.deepStrictEqual([got('phys'), st.enemies.left.stages.atk, st.units.map(u => u.foeHits || 0)], [[0, 1, 0], -1, [0, 1, 0]]);
  assert.ok(r.events[0].includes('使出「測試」'));
  assert.deepStrictEqual([r.dmg, r.hits, r.t1], [0, [], was.t]);
  run({}, { typeKey: 'fire' });
  assert.deepStrictEqual([got('phys'), got('spec')], [[0, 2, 0], [0, 1, 0]]);
  run({ all: undefined }, { target: '全體' });
  assert.deepStrictEqual(got('phys'), [1, 3, 1]);
  run({}, { cat: '訓練家招式', target: '我方全體' });   // 變化、訓練家招式沒有打到我方
  assert.deepStrictEqual(got('phys'), [1, 3, 1]);
  // 拍組招式：可以只打一組，沒指定時打全體；對手的氣魄提高
  run({ sync: true });
  assert.deepStrictEqual([got('sync'), st.foeSyncBuff], [[0, 1, 0], 1]);
  run({ sync: true, all: undefined });
  assert.deepStrictEqual([got('sync'), got('phys'), st.foeSyncBuff], [[1, 2, 1], [1, 3, 1], 2]);
  assert.deepStrictEqual({ t: st.t, gauge: st.gauge, syncCd: st.syncCd, foeSyncCd: st.foeSyncCd, idx: st.enemies.left.moveIdx }, was);
  // 要打的那一組已經瀕死：改打還在場的第一組
  st.units[1].ko = true;
  run();
  assert.deepStrictEqual(got('phys'), [2, 3, 1]);
  st.enemies.left.ko = true;
  assert.match(String(run().warn), /不在場上/);
  assert.deepStrictEqual(got('phys'), [2, 3, 1]);
});

t('對手行動：招式和館主被動對我方、對手的追加效果也會發動', () => {
  const st = hitTeam('brock', [], { foeActs: false, chanceAssume: 'apply' });
  st.setup.round = 2;
  const of = (pos, zh) => G.leaders.find(l => l.key === 'brock').npcs[pos].moves.find(m => m.zh === zh);
  E.act(st, { kind: 'foe', foe: 'left', slot: 2, move: of('left', '岩石封鎖') });   // 速度 −1
  assert.deepStrictEqual(st.units.map(u => u.stages.spe), [0, 0, -1]);
  E.act(st, { kind: 'foe', foe: 'center', slot: 0, move: of('center', '岩崩') });   // 全體、30% 畏縮；中央的被動讓速度再 −1
  assert.deepStrictEqual(st.units.map(u => [u.stages.spe, !!u.status.flinch]), [[-1, true], [-1, true], [-2, true]]);
  E.act(st, { kind: 'foe', foe: 'left', slot: 0, move: of('left', '防禦強化Ｇ') });
  assert.deepStrictEqual(['left', 'center', 'right'].map(p => st.enemies[p].stages.def), [2, 2, 2]);
});

// 反彈效果：對手是 leader 的第 3 輪；chanceAssume 'apply' 讓有機率的追加效果都發生
const reflectTeam = (leader, ids, config) => battle(null, {
  leader, round: 3,
  team: ids.map(id => ({ pairId: id, level: 150, moveLevel: 5 })),
  pairs: Object.fromEntries(ids.map(id => [id, realPair(id)])),
  config: { enemyMode: 'actions', enemyEvery: Infinity, foeActs: false, gaugeStart: 6, chanceAssume: 'apply', ...config },
});
const gymMove = (leader, pos, zh) => G.leaders.find(l => l.key === leader).npcs[pos].moves.find(m => m.zh === zh);

t('能力下降反彈（索妮亞（學院）、美極套裝格拉吉歐）：對手造成的降低自己不降，反彈給出招的對手', () => {
  // 艾莉嘉中央的月亮之力：特攻 −1（30%）；館主被動「攻擊時防禦下降９」「攻擊時特防下降９」
  const st = reflectTeam('erika', ['10259410000', '10119100000', '10242410001']);
  const moon = slot => E.act(st, { kind: 'foe', foe: 'center', slot, move: gymMove('erika', 'center', '月亮之力') });
  const us = () => st.units.map(u => ['spa', 'def', 'spd'].map(k => u.stages[k]));
  const foe = pos => ['spa', 'def', 'spd'].map(k => st.enemies[pos].stages[k] || 0);
  const r = moon(0);
  assert.deepStrictEqual([us(), foe('center'), foe('left')], [[[0, 0, 0], [0, 0, 0], [0, 0, 0]], [-1, -1, -1], [0, 0, 0]]);
  assert.ok(r.events.some(x => x.includes('索妮亞（學院）的能力下降反彈：') && x.includes('特攻-1')), String(r.events));
  moon(1);   // 格拉吉歐所有的能力都不會降低，照樣反彈
  assert.deepStrictEqual([us(), foe('center')], [[[0, 0, 0], [0, 0, 0], [0, 0, 0]], [-2, -2, -2]]);
  moon(2);   // 沒有反彈的拍組照降，對手不變
  assert.deepStrictEqual([us()[2], foe('center')], [[-1, -1, -1], [-2, -2, -2]]);
  // 能力下降防禦狀態擋不下反彈；對手防禦下降無效的照樣擋下防禦
  st.field.statGuard = { until: Infinity };
  st.enemies.center.defDropImmune = true;
  const guarded = moon(0);
  assert.deepStrictEqual([us()[0], foe('center')], [[0, 0, 0], [-3, -2, -3]]);
  assert.ok(guarded.events.some(x => x.includes('防禦不會降低')), String(guarded.events));
  // 館主被動（對手全體都有）反彈給出招的那一個：左邊的能量球特防 −1，被動再降防禦、特防，都給左邊
  const left = reflectTeam('erika', ['10259410000']);
  E.act(left, { kind: 'foe', foe: 'left', slot: 0, move: gymMove('erika', 'left', '能量球') });
  assert.deepStrictEqual([left.enemies.left.stages, left.enemies.center.stages], [{ def: -1, spd: -2 }, { def: 0, spd: 0 }]);
});

t('中毒灼傷麻痺同步（卡露妮、棘兒）：對手給的中毒、劇毒、麻痺、灼傷，出招的對手也陷入；我方自己造成的不算', () => {
  // 艾莉嘉右邊的污泥波：全體中毒（10%）；艾莉嘉不會免疫中毒
  const st = reflectTeam('erika', ['10158000000', '10067010000', '10242410001']);
  const r = E.act(st, { kind: 'foe', foe: 'right', move: gymMove('erika', 'right', '污泥波') });
  assert.deepStrictEqual(st.units.map(u => !!u.status.poison), [true, true, true]);
  assert.deepStrictEqual(['left', 'center', 'right'].map(p => !!st.enemies[p].status.poison), [false, false, true]);
  assert.ok(r.events.some(x => x.includes('卡露妮中毒，卡露妮的同步：大食花中毒')), String(r.events));
  assert.ok(r.events.some(x => x.includes('棘兒（月亮伊布）的同步：大食花已經有異常狀態')), String(r.events));
  // 阿桔免疫中毒：同步不會讓對手中毒
  const koga = reflectTeam('koga', ['10158000000']);
  const k = E.act(koga, { kind: 'foe', foe: 'center', slot: 0, move: gymMove('koga', 'center', '污泥炸彈') });
  assert.deepStrictEqual([!!koga.units[0].status.poison, !!koga.enemies.center.status.poison], [true, false]);
  assert.ok(k.events.some(x => x.includes('的同步：') && x.includes('不會陷入中毒')), String(k.events));
  // 劇毒照樣是劇毒（阿桔的被動「拍組招式後賦予劇毒Ｇ９」，先拿掉阿桔的中毒免疫）；無效化狀態的對手不會陷入
  const toxic = reflectTeam('koga', ['10158000000']);
  toxic.enemies.center.statusImmune = new Set();
  E.act(toxic, { kind: 'foe', foe: 'center', sync: true, slot: 0, all: false, move: G.leaders.find(l => l.key === 'koga').npcs.center.sync });
  assert.deepStrictEqual([!!toxic.units[0].status.toxic, !!toxic.enemies.center.status.toxic], [true, true]);
  const nulled = reflectTeam('erika', ['10158000000']);
  nulled.enemies.right.nullUntil = Infinity;
  const n = E.act(nulled, { kind: 'foe', foe: 'right', move: gymMove('erika', 'right', '污泥波') });
  assert.deepStrictEqual([!!nulled.units[0].status.poison, !!nulled.enemies.right.status.poison], [true, false]);
  assert.ok(n.events.some(x => x.includes('卡露妮的同步：大食花處於無效化狀態')), String(n.events));
  // 陷入後馬上解除的也算陷入過
  const cured = reflectTeam('erika', ['10158000000']);
  cured.units[0].cureFirst = new Set(['abnormal']);
  const c = E.act(cured, { kind: 'foe', foe: 'right', move: gymMove('erika', 'right', '污泥波') });
  assert.deepStrictEqual([!!cured.units[0].status.poison, !!cured.enemies.right.status.poison], [false, true]);
  assert.ok(c.events.some(x => x.includes('卡露妮陷入中毒，但馬上解除了，卡露妮的同步：大食花中毒')), String(c.events));
  // 自己讓自己陷入的不算
  const sync = realPair('10158000000').passives.find(x => x.syncStatus);
  const self = battle(testPair({ id: 2, name: '自燃', group: 'move', type: 'fire', cat: 'status', power: 0, acc: 0, gauge: 0, target: 'self', onUse: [{ op: 'status', who: 'self', kind: 'burn' }] }, { passives: [sync] }),
    { leader: 'erika', config: { enemyMode: 'actions', enemyEvery: Infinity, foeActs: false, gaugeStart: 6 } });
  E.act(self, { slot: 0, kind: 'move', moveId: 2 });
  assert.deepStrictEqual([!!self.units[0].status.burn, Object.values(self.enemies).some(e => e.status.burn)], [true, false]);
});

t('超級進化後換掉的被動：卡露妮的同步、松葉（2021秋季）的睡眠無效不再有效', () => {
  const synced = mega => {
    const st = reflectTeam('erika', ['10158000000']);
    if (mega) E.megaEvolve(st, st.units[0]);
    E.act(st, { kind: 'foe', foe: 'right', move: gymMove('erika', 'right', '污泥波') });
    return [!!st.units[0].status.poison, !!st.enemies.right.status.poison];
  };
  assert.deepStrictEqual([synced(false), synced(true)], [[true, true], [true, false]]);
  const slept = mega => {
    const st = battle(testPair({ id: 2, name: '睡覺', group: 'move', type: 'normal', cat: 'status', power: 0, acc: 0, gauge: 0, target: 'self', onUse: [{ op: 'status', who: 'self', kind: 'sleep' }] },
      { passives: realPair('10148400000').passives }), { config: { enemyMode: 'actions', enemyEvery: Infinity, foeActs: false, gaugeStart: 6 } });
    st.units[0].mega = mega;
    E.act(st, { slot: 0, kind: 'move', moveId: 2 });
    return !!st.units[0].status.sleep;
  };
  assert.deepStrictEqual([slept(false), slept(true)], [false, true]);
});

t('異常狀態反彈狀態（彼特「我了解了」）：場地狀態期間對手給的異常狀態反彈給出招的對手；拍組中不了的、畏縮不算，結束後照常', () => {
  // 青綠右邊的暴風雪：全體冰凍（10%）；中央的惡之波動：畏縮（20%）
  const st = reflectTeam('blue', ['10246000000', '10242410001']);
  const t0 = st.t;
  trainerMove(st, 12460);
  assert.strictEqual(st.field.statusReflect.until, t0 + st.cfg.fieldSec);
  const r = E.act(st, { kind: 'foe', foe: 'right', move: gymMove('blue', 'right', '暴風雪') });
  assert.deepStrictEqual(st.units.map(u => !!u.status.freeze), [false, false]);
  assert.deepStrictEqual(['left', 'center', 'right'].map(p => !!st.enemies[p].status.freeze), [false, false, true]);
  assert.ok(r.events.some(x => x.includes('異常狀態反彈狀態：')), String(r.events));
  E.act(st, { kind: 'foe', foe: 'center', slot: 0, move: gymMove('blue', 'center', '惡之波動') });
  assert.ok(st.units[0].status.flinch);
  // 時間到了：紀錄寫結束，暴風雪照常冰凍我方
  st.field.statusReflect.until = st.t + 0.1;
  const ended = E.act(st, { slot: 1, kind: 'move', moveId: st.units[1].moves.find(m => m.power > 0).id, target: 'center' });
  assert.ok(ended.events.includes('異常狀態反彈狀態結束了'), String(ended.events));
  st.field.statusReflect = { until: st.t };   // 時間到了但還沒清掉的也不算
  E.act(st, { kind: 'foe', foe: 'right', move: gymMove('blue', 'right', '暴風雪') });
  assert.deepStrictEqual(st.units.map(u => !!u.status.freeze), [true, true]);
  // 中不了的不反彈（使用者決定）：格拉吉歐免疫、小勝已經灼傷；打全體時一組一組看，有一組中得了才反彈
  const pick = ids => {
    const x = reflectTeam('blue', ids);
    x.field.statusReflect = { until: Infinity };
    x.units[1].status.burn = { until: Infinity, acts: Infinity };
    const res = E.act(x, { kind: 'foe', foe: 'right', move: gymMove('blue', 'right', '暴風雪') });
    return [x.units.map(u => !!u.status.freeze), !!x.enemies.right.status.freeze, res.events[0].includes('格拉吉歐不會陷入冰凍')];
  };
  assert.deepStrictEqual(pick(['10119100000', '10242410001']), [[false, false], false, true]);
  assert.deepStrictEqual(pick(['10119100000', '10242410001', '10158000000']), [[false, false, false], true, true]);
  // 反彈掉的狀態沒有落在拍組身上：「陷入後馬上解除」不會用掉，同步也不會發動
  const kept = reflectTeam('erika', ['10158000000']);
  kept.field.statusReflect = { until: Infinity };
  kept.units[0].cureFirst = new Set(['abnormal']);
  const k = E.act(kept, { kind: 'foe', foe: 'right', move: gymMove('erika', 'right', '污泥波') });
  assert.deepStrictEqual([!!kept.units[0].status.poison, !!kept.enemies.right.status.poison, !!kept.units[0].cureUsed.abnormal], [false, true, false]);
  assert.ok(!k.events.some(x => x.includes('同步')), String(k.events));
});

t('異常狀態防禦狀態（娜姿「神秘防守」）：場地狀態期間對手給不了異常狀態；畏縮照常，自己造成的照常，結束後照常', () => {
  // 青綠右邊的暴風雪：全體冰凍（10%）；中央的惡之波動：畏縮（20%）
  const st = reflectTeam('blue', ['10114400000', '10242410001']);
  const blizzard = x => E.act(x, { kind: 'foe', foe: 'right', move: gymMove('blue', 'right', '暴風雪') });
  const frozen = x => [x.units.map(u => !!u.status.freeze), !!x.enemies.right.status.freeze];
  const t0 = st.t;
  assert.ok(trainerMove(st, 19870).events.includes('我方場地變成異常狀態防禦狀態（50 秒）'));
  assert.strictEqual(st.field.statusGuard.until, t0 + 50);
  const r = blizzard(st);
  assert.deepStrictEqual(frozen(st), [[false, false], false]);
  assert.ok(r.events.some(x => x.includes('異常狀態防禦狀態：娜姿（2022新春）不會陷入冰凍')), String(r.events));
  E.act(st, { kind: 'foe', foe: 'center', slot: 0, move: gymMove('blue', 'center', '惡之波動') });
  assert.ok(st.units[0].status.flinch);
  // 時間到了：紀錄寫結束，暴風雪照常冰凍我方；時間到了但還沒清掉的也不算
  st.field.statusGuard.until = st.t + 0.1;
  const ended = E.act(st, { slot: 1, kind: 'move', moveId: st.units[1].moves.find(m => m.power > 0).id, target: 'center' });
  assert.ok(ended.events.includes('我方場地的異常狀態防禦狀態結束了'), String(ended.events));
  assert.strictEqual(st.field.statusGuard, null);
  st.field.statusGuard = { until: st.t };
  blizzard(st);
  assert.deepStrictEqual(frozen(st), [[true, true], false]);
  // 同時有異常狀態反彈：擋下的不反彈；「陷入後馬上解除」沒有用掉
  const both = reflectTeam('blue', ['10114400000', '10242410001']);
  both.field.statusGuard = both.field.statusReflect = { until: Infinity };
  both.units[0].cureFirst = new Set(['abnormal']);
  blizzard(both);
  assert.deepStrictEqual([frozen(both), !!both.units[0].cureUsed.abnormal], [[[false, false], false], false]);
  // 每一種狀態，由館主被動給的：異常狀態都擋，畏縮、混亂、束縛都不擋
  const lands = kind => {
    const x = reflectTeam('blue', ['10114400000', '10242410001']);
    x.field.statusGuard = { until: Infinity };
    x.mech = { onUs: [{ name: '測試', from: 1, on: 'attack', fx: [{ status: kind }] }] };
    E.act(x, { kind: 'foe', foe: 'center', slot: 1, move: { zh: '測試招式', cat: '特殊', target: '單體', typeKey: 'normal', acc: null } });
    return !!x.units[1].status[kind];
  };
  assert.deepStrictEqual(['paralysis', 'poison', 'toxic', 'burn', 'sleep', 'freeze', 'flinch', 'confusion', 'trap'].filter(lands), ['flinch', 'confusion', 'trap']);
  // 自己讓自己陷入的不擋
  const self = battle(testPair({ id: 2, name: '自燃', group: 'move', type: 'fire', cat: 'status', power: 0, acc: 0, gauge: 0, target: 'self', onUse: [{ op: 'status', who: 'self', kind: 'burn' }] }),
    { config: { enemyMode: 'actions', enemyEvery: Infinity, foeActs: false, gaugeStart: 6 } });
  self.field.statusGuard = { until: Infinity };
  E.act(self, { slot: 0, kind: 'move', moveId: 2 });
  assert.ok(self.units[0].status.burn);
});

t('要害防禦、異常狀態防禦：每一招、每一格都會設定；說明寫到的都有編碼', () => {
  const both = st => [st.field.critGuard, st.field.statusGuard].map(f => !!f);
  const CRIT = [true, false], STATUS = [false, true];
  const run = (id, go, setup, grid) => {
    const st = duo(id, grid && { grid: cellsOf(id, grid) });
    assert.deepStrictEqual(both(st), [false, false], id);
    setup?.(st);
    st.gauge = 6;
    assert.deepStrictEqual(go(st).warn.filter(w => !w.includes('要害機率')), [], id);
    return both(st);
  };
  const trainer = moveId => st => trainerMove(st, moveId);
  const special = st => { st.units[0].stages.spa = 1; };
  const FIRST = '首次拍組招式後場地要害防禦';
  assert.deepStrictEqual([
    run('10004000001', st => useMove(st, 6148), special),                 // 鬥子的枯葉風暴・嚴冬：沒打中也會設定（我方場地的狀態，判斷）
    run('10004000001', st => E.act(st, { slot: 0, kind: 'move', moveId: 6148, target: 'center', miss: true }), special),
    run('10026400000', trainer(10264)),
    run('10034100000', trainer(10341)),
    run('10300000000', trainer(19860)),
    run('10329000000', st => useMove(st, 6112), st => useMove(st, st.units[0].moves.find(m => m.power > 0 && !m.lockedUntilOwnMove).id)),
    ...['10034100000', '10095400000', '18000020641'].map(id => run(id, syncNow, null, FIRST)),
    run('10136400000', trainer(11364), null, '大家一起來對戰：招式後場地要害防禦９'),
    run('10293000000', trainer(12930), null, '打得你布布叫！：招式後場地要害防禦９'),
    run('10279000000', trainer(8201), null, '關都的分析：訓練家出招後場地要害防禦９'),
  ], Array(12).fill(CRIT));
  assert.deepStrictEqual([run('10114400000', trainer(19870)), run('10118400000', trainer(11184))], [STATUS, STATUS]);
  assert.deepStrictEqual(run('10178000000', trainer(11780)), [true, true]);   // 莉拉的有你在我放心！
  assert.deepStrictEqual(run('10136400000', trainer(11364)), [false, false]);   // 沒開石盤
  // 首次拍組招式才會
  for (const id of ['10034100000', '10095400000', '18000020641']) {
    const st = duo(id, { grid: cellsOf(id, FIRST) });
    syncNow(st);
    st.field.critGuard = null;
    syncNow(st);
    assert.strictEqual(st.field.critGuard, null, id);
  }
  assert.strictEqual(describedBy(/讓我方場地變成要害防禦狀態/, 'guardField', 'crit'), 12);
  assert.strictEqual(describedBy(/讓我方場地變成異常狀態防禦狀態/, 'guardField', 'status'), 3);
});

t('要害防禦狀態：50 秒，麗棗在場時延長 50 秒；再設定一次留下較長的；時間到就結束', () => {
  const WINTER = '10026400000', LEAR = '10300000000', st = squad([WINTER, LEAR]), at = st.t;
  const set = x => E.act(x, { slot: 0, kind: 'trainer', moveId: 10264, target: 'center' });
  assert.ok(set(st).events.includes('我方場地變成要害防禦狀態（100 秒）'));
  assert.strictEqual(st.field.critGuard.until, at + 100);
  // 麗棗倒下後再設定：只有 50 秒，留下剩餘時間較長的那一個
  E.setAllyHp(st, st.units[1], 0);
  set(st);
  assert.strictEqual(st.field.critGuard.until, at + 100);
  const alone = squad([WINTER, '10090000000']), t0 = alone.t;
  set(alone);
  assert.strictEqual(alone.field.critGuard.until, t0 + 50);
  // 快結束時再設定：重新算 50 秒
  alone.t = t0 + 49;
  set(alone);
  assert.strictEqual(alone.field.critGuard.until, t0 + 99);
  alone.t = t0 + 99;
  const end = E.act(alone, { slot: 1, kind: 'move', moveId: alone.units[1].moves.find(m => m.power > 0).id, target: 'center' });
  assert.ok(end.events.includes('我方場地的要害防禦狀態結束了'), String(end.events));
  assert.strictEqual(alone.field.critGuard, null);
  // 只延長要害防禦，不延長異常狀態防禦
  const guard = squad(['10114400000', LEAR]), g0 = guard.t;
  trainerMove(guard, 19870);
  assert.strictEqual(guard.field.statusGuard.until, g0 + 50);
  // 秒數照設定；動畫算一筆「其他效果」
  const short = squad(['10114400000', '10090000000']), s0 = short.t;
  short.cfg.fieldSec = 20;
  assert.strictEqual(trainerMove(short, 19870).animParts.parts.other, 1);
  assert.strictEqual(short.field.statusGuard.until, s0 + 20);
});

t('對手行動：枇琶的友愛之憤怒之拳照累計的次數提高', () => {
  const st = fxBattle('10330000000'), power = () => finalPower(st, moveOf(st, 6090)), base = power();
  const at = [1, 2, 3].map(() => { E.act(st, foeHit({ foe: 'center' })); return +(power() / base).toFixed(2); });
  assert.deepStrictEqual(at, [1.4, 2.7, 4.4]);   // 還沒被打過時算 ×2；之後 ×2、×3、×4，再乘被動給的物理增強 1～3 階
});

// 隊伍是這一對和一組測試拍組，左邊的對手打 slot（預設這一對）一下；回傳有變的項目
function takeHit(id, { slot = 0, sync, miss, hp, foeMoveType, ...opts } = {}) {
  const pair = realPair(id), lucky = opts.lucky && pair.luckyExclusive.find(x => x.name === opts.lucky);
  assert.ok(!opts.lucky || lucky, `${id} ${opts.lucky}`);
  const st = battle(null, { leader: 'blue', team: [{ pairId: id, level: 150, moveLevel: 5, grid: [], ...opts, lucky: lucky?.key }, { pairId: 'test', level: 1, moveLevel: 1 }, null],
    pairs: { [id]: pair, test: hitPair('test', []) },
    config: { enemyMode: 'actions', enemyEvery: Infinity, foeActs: false, gaugeStart: 0, chanceAssume: 'apply', randomAssume: 'best' } });
  for (const u of st.units) if (u) { for (const k in u.stages) u.stages[k] = 0; u.upNext = { phys: 0, spec: 0, sync: 0 }; u.freeNext = false; }
  for (const e of Object.values(st.enemies)) { e.status = {}; for (const k in e.stages) e.stages[k] = 0; }
  st.gauge = 0; st.field.weather = null;
  st.syncCd = 5;
  if (hp) E.setAllyHp(st, st.units[0], hp);
  E.act(st, foeHit({ slot, sync, miss }, { typeKey: foeMoveType }));
  const out = [];
  const num = (who, o) => { for (const [k, v] of Object.entries(o)) if (v) out.push(`${who}${k}${v > 0 ? '+' : ''}${v}`); };
  const [a, b] = st.units;
  for (const [u, o, who] of [[a, b, 'me'], [b, a, 'ally']]) {
    // 兩組都一樣的寫成 all，只寫一次
    const same = (x, y) => Object.fromEntries(Object.entries(x).filter(([k, v]) => v && y[k] === v)), only = (x, y) => Object.fromEntries(Object.entries(x).filter(([k, v]) => v && y[k] !== v));
    for (const f of ['stages', 'upNext']) { const pre = f === 'upNext' ? ' 下次' : ' '; if (who === 'me') num('all' + pre, same(u[f], o[f])); num(who + pre, only(u[f], o[f])); }
    if (u.freeNext && !(who === 'ally' && o.freeNext)) out.push(`${o.freeNext ? 'all' : who} 消耗０`);
  }
  num('foe ', st.enemies.left.stages);
  for (const k of Object.keys(st.enemies.left.status)) out.push(`foe ${k}`);
  for (const p of ['center', 'right']) { num(p + ' ', st.enemies[p].stages); for (const k of Object.keys(st.enemies[p].status)) out.push(`${p} ${k}`); }
  if (st.gauge) out.push(`計量槽+${st.gauge}`);
  if (st.syncCd !== 5) out.push(`倒數${st.syncCd - 5}`);
  if (hp && a.hpPct !== hp) out.push(`HP+${a.hpPct - hp}`);
  if (st.field.weather) out.push(st.field.weather.key);
  return out.sort();
}

t('受到招式攻擊時：28 組的被動、石盤、超覺醒、幸運技能逐一發動', () => {
  const ID = { 琴音: '10002410000', 鬥子: '10004410000', 風露: '10016400000', 青綠: '10021010000', 竹蘭: '10091400000', 艾莉絲: '10092800000', 阿蜜: '10113410000', 小銀: '10133910000', 莎娜: '10139400000',
    亞堤: '10170400000', 朝蜜: '10207000000', 阿球: '10282000000', 麗棗: '10300000000', 秋明: '10328000000', 奧爾迪加: '10329000000', 赫普: '10244000003', 奇樹: '10296000000', 青木: '10304400000', 皮拿: '10327000000',
    枇琶: '10330000000', 辛俐: '10302000000', 莉莉艾: '10118410000', 亞洛: '10248000000', 卡蕪: '10252000000', 小驅: '10279000000', 阿塞蘿拉: '10007410000', 雷公: '18000020961', 奇巴納: '10257410000' };
  const up = 'all 下次phys+1,all 下次spec+1', both = 'all atk+1,all spa+1';
  // 沒裝石盤、幸運技能，沒有超覺醒時
  for (const [name, want, opts] of [
    ['琴音', 'all atk+1'], ['鬥子', 'all atk+1'], ['風露', ''], ['青綠', both], ['竹蘭', ''], ['艾莉絲', ''], ['阿蜜', ''],
    ['小銀', 'all atk+2,foe atk-2,foe spa-2'],   // 我方全體提高「相同能力」
    ['莎娜', 'foe spd-1,me spd+1'],              // 吸收
    ['亞堤', ''], ['朝蜜', ''], ['阿球', 'ally atk+1,foe poison,me spa+1'], ['麗棗', ''], ['秋明', ''],
    ['奧爾迪加', up], ['奧爾迪加', 'all 下次phys+2,all 下次spec+2', { foeMoveType: 'fire' }], ['奧爾迪加', up, { foeMoveType: 'fire', sync: true }], ['奧爾迪加', '', { sync: true }],
    ['赫普', ''], ['奇樹', 'all 下次spec+1,all 消耗０'], ['青木', ''], ['青木', up, { sync: true }],
    ['皮拿', 'me 下次sync+1'], ['皮拿', 'me 下次sync+1', { sync: true }], ['皮拿', 'me 下次sync+1', { slot: 1 }],
    ['枇琶', 'all def+1,all spd+1,all 下次phys+1'], ['辛俐', 'foe def-2'], ['莉莉艾', ''], ['亞洛', 'foe spe-2'], ['卡蕪', 'foe burn'], ['小驅', 'foe paralysis'],
    ['阿塞蘿拉', 'foe atk-2,foe spa-2'], ['雷公', 'foe atk-1,foe spa-1'], ['奇巴納', 'all eva+2,sandstorm'],
  ]) assert.strictEqual(takeHit(ID[name], opts).join(), want, `${name} ${JSON.stringify(opts)}`);
  // 多裝那一格／開到超覺醒 5／換上專屬幸運技能之後多出來的
  for (const [name, part, want, opts] of [
    ['琴音', '被攻擊時下次不消耗計量槽２', 'me 消耗０'], ['鬥子', '被攻擊時對手防禦下降９', 'foe def-1'], ['鬥子', '被攻擊時對手特防下降９', 'foe spd-1'],
    ['風露', '被攻擊時特攻提升２', 'me spa+1'], ['青綠', '被攻擊時下次不消耗計量槽４', 'me 消耗０'], ['青綠', 'sa', 'me 消耗０'],
    ['竹蘭', '被攻擊時５種能力中提升１種Ｇ９', 'ally atk+1,me spa+1'], ['艾莉絲', '被攻擊時攻擊提升３', 'me atk+1'],
    ['阿蜜', '被攻擊時賦予對手麻痺９', 'foe paralysis'], ['阿蜜', '被攻擊時攻擊特攻提升Ｇ４', both], ['小銀', '幸運：被攻擊時速度提升Ｇ４', 'all spe+1'],
    ['莎娜', '被攻擊時吸收５種能力中其中１種９', 'foe spd-2,me spd+2'], ['亞堤', '被攻擊時特攻提升４', 'me spa+1'], ['朝蜜', '被攻擊時攻擊特攻提升Ｇ４', both],
    ['阿球', '被攻擊時５種能力中提升１種Ｇ９', 'ally atk+2,me spa+2'],
    ['麗棗', '被攻擊時特攻提升Ｇ9', 'all spa+1'], ['麗棗', '被攻擊時攻擊提升Ｇ9', 'all atk+1'], ['麗棗', '被攻擊時特防提升９', 'me spd+1'], ['麗棗', '被攻擊時防禦提升９', 'me def+1'],
    ['秋明', '被攻擊時攻擊特攻提升Ｇ９', both], ['奧爾迪加', '被攻擊時攻擊提升Ｇ９', 'all atk+1'], ['奧爾迪加', '被攻擊時特攻提升Ｇ９', 'all spa+1'],
    ['奧爾迪加', 'sa', 'all 下次sync+1'], ['奧爾迪加', '幸運：被攻擊時招式計量槽增加９', '計量槽+1'],
    ['赫普', '被拍組招式攻擊時賦予物理增強(２)９', 'me 下次phys+2', { sync: true }], ['赫普', '被拍組招式攻擊時賦予物理增強(２)９', ''],
    ['奇樹', 'sa', 'ally 下次spec+1,me 下次spec+2'], ['奇樹', '幸運：奇樹的全神貫注', 'all 下次sync+1'], ['青木', '幸運：被攻擊時招式計量槽增加9', '計量槽+1'],
    ['枇琶', '被攻擊時對手攻擊＆特攻下降９', 'foe atk-1,foe spa-1'],
    ['莉莉艾', '被攻擊時速度提升２階段4', 'me spe+2'], ['莉莉艾', '被攻擊時賦予對手麻痺2', 'foe paralysis'], ['莉莉艾', '被攻擊時招式計量槽增加9', '計量槽+1'],
    ['亞洛', '被攻擊時賦予對手麻痺２', 'foe paralysis'], ['亞洛', '被攻擊時賦予對手中毒２', 'foe poison'],
    ['雷公', '被攻擊時特防提升３', 'me spd+1'], ['雷公', '被攻擊時防禦提升３', 'me def+1'],
  ]) {
    const add = part === 'sa' ? { sa: 5 } : part.startsWith('幸運：') ? { lucky: part.slice(3) } : { grid: cellsOf(ID[name], part) };
    const base = takeHit(ID[name], opts);
    assert.strictEqual(takeHit(ID[name], { ...opts, ...add }).filter(x => !base.includes(x)).join(), want, `${name} ${part}`);
  }
});

t('受到招式攻擊時：影響計量槽、倒數、自己的能力或消耗０的 33 組', () => {
  const bar = '計量槽+1', def = 'me def+1', spd = 'me spd+1', eva = 'me eva+1', cd = '倒數-1';
  for (const [id, part, want] of [
    ['10005000001', '被攻擊時招式計量槽增加２', bar], ['10008400000', '被攻擊時特防提升４', spd], ['10008400000', '被攻擊時計數加速１', cd], ['10028400000', '被攻擊時招式計量槽增加４', bar],
    ['10041000002', '被攻擊時招式計量槽增加４', '計量槽+2'], ['10041000002', '被攻擊時防禦提升９', def],   // 計量槽的石盤有 2 格
    ['10045400000', '被攻擊時招式計量槽增加４', bar], ['10067010000', '', bar], ['10067010000', '被攻擊時防禦提升１', def], ['10067010000', '被攻擊時特防提升１', spd], ['10090900000', '被攻擊時招式計量槽增加４', bar],
    ['10091000003', '被攻擊時招式計量槽增加４', bar], ['10095400000', '被攻擊時招式計量槽增加３', bar], ['10101420000', '被攻擊時閃避率提升３', eva], ['10101420001', '被攻擊時閃避率提升３', eva],
    ['10108000000', '被攻擊時招式計量槽增加９', bar], ['10111000000', '被攻擊時招式計量槽增加3', bar], ['10116400000', '被攻擊時防禦提升３', def], ['10116400000', '被攻擊時招式計量槽增加３', bar], ['10118400000', '被攻擊時防禦提升３', def],
    ['10124000001', '被攻擊時招式計量槽增加9', bar], ['10124400000', '被攻擊時招式計量槽增加９', bar], ['10126400000', '', bar], ['10126400000', '被攻擊時計數加速１', cd], ['10136400000', '被攻擊時招式計量槽增加９', bar],
    ['10144000000', '', bar], ['10150000002', '被攻擊時招式計量槽增加4', bar], ['10160000002', '', eva], ['10205000000', '', bar], ['10205000000', '被攻擊時防禦提升１', def], ['10205000000', '被攻擊時特防提升１', spd],
    ['10242400000', '被攻擊時招式計量槽增加９', bar], ['10246900000', '被攻擊時速度提升２階段３', 'me spe+2'], ['10251400000', '', bar], ['10255000001', '被攻擊時招式計量槽增加4', bar], ['10293000000', '被攻擊時招式計量槽增加４', '計量槽+2'],
    ['10294000000', '被攻擊時招式計量槽增加９', bar], ['18000020521', '被攻擊時防禦提升１', def], ['18000020521', '被攻擊時特防提升１', spd], ['18000020531', '被攻擊時防禦提升１', def], ['18000020531', '被攻擊時特防提升１', spd],
    ['18000020641', '', 'me 消耗０'], ['18000020641', '被攻擊時防禦提升３', def], ['18000020641', '被攻擊時特防提升３', spd], ['18000020711', '被攻擊時招式計量槽增加４', bar],
  ]) {
    const base = takeHit(id), grid = realPair(id).grid.filter(c => c.name === part).map(c => c.cell);   // 同名的石盤全裝
    assert.strictEqual((part ? takeHit(id, { grid }).filter(x => !base.includes(x)) : base).join(), want, `${id} ${part}`);
    assert.deepStrictEqual(takeHit(id, { grid, sync: true }), takeHit(id, { sync: true }), `${id} ${part}：拍組招式不算`);
  }
  // 歐尼奧（2022秋季）的被動和石盤同名的效果，各加 1 條
  assert.deepStrictEqual(takeHit('10251400000', { grid: cellsOf('10251400000', '被攻擊時招式計量槽增加２') }), ['計量槽+2']);
});

t('成也・大木：受到招式攻擊時回復文柚果的使用次數', () => {
  const st = fxBattle('10138000000', { grid: cellsOf('10138000000', '被攻擊時樹果次數回復2'), config: { chanceAssume: 'apply' } }), used = () => st.units[0].uses[18500] || 0;
  st.units[0].uses[18500] = 2;
  E.act(st, foeHit({ sync: true }));
  assert.strictEqual(used(), 2);   // 拍組招式不算
  E.act(st, foeHit());
  assert.strictEqual(used(), 1);
});

// 兩組都 60% HP，第一組被打到之後的 HP
function hpAfterHit(id, { zone, sync, mega, chanceAssume = 'apply', ...opts } = {}) {
  const st = battle(null, { leader: 'blue', team: [{ pairId: id, level: 150, moveLevel: 5, ...opts }, { pairId: 'test', level: 1, moveLevel: 1 }, null], pairs: { [id]: realPair(id), test: hitPair('test', []) }, config: { enemyMode: 'actions', enemyEvery: Infinity, foeActs: false, chanceAssume } });
  st.field.zone = zone && { type: zone, ex: false, until: Infinity };
  E.setAlliesHp(st, [[st.units[0], 60], [st.units[1], 60]]);
  if (mega) E.megaEvolve(st, st.units[0]);
  E.act(st, foeHit({ sync }));
  return st.units.filter(Boolean).map(u => u.hpPct);
}

t('也慈（阿爾套裝）、阿米：在劇毒／淨空領域受到招式攻擊時全體回復最大 HP 的 6.25%，受到拍組招式攻擊時回復 20%', () => {
  for (const [id, zone, want] of [['10295900000', 'poison', [80, 80]], ['10311000000', 'normal', [80, 60]]]) {
    assert.deepStrictEqual([hpAfterHit(id, { zone, sync: true }), hpAfterHit(id, { zone })], [want, [66.25, 66.25]], id);
    for (const other of [null, 'fire']) for (const sync of [true, false]) assert.deepStrictEqual(hpAfterHit(id, { zone: other, sync }), [60, 60], `${id} ${other} ${sync}`);
  }
});

t('被攻擊時ＨＰ回復：回復最大 HP 的 6.25%，全體或只有自己，照說明的機率和領域；拍組招式不算', () => {
  const both = [66.25, 66.25], me = [66.25, 60], none = [60, 60];
  for (const [id, opts, want, skip] of [
    ['10002410000', { lucky: 'ex11011109' }, both, both],                                        // Ｇ９：專屬幸運技能
    ['10002410000', {}, none, none],                                                             // 沒裝就沒有
    ['10302000000', { lucky: 'arcLucky11011109' }, [72.5, 72.5], [72.5, 72.5]],                  // 固有被動和幸運技能各算一次
    ['10067010000', {}, both, none],                                                             // Ｇ１：20%
    ['10113400000', { grid: cellsOf('10113400000', '被攻擊時ＨＰ回復Ｇ2') }, both, none],           // 30%
    ['10160000002', { grid: cellsOf('10160000002', '被攻擊時ＨＰ回復９') }, me, me],
    ['10124400000', { grid: cellsOf('10124400000', '被攻擊時ＨＰ回復４') }, me, none],              // 50%
    ['10091100000', { grid: cellsOf('10091100000', '拳頭領域時被攻擊時ＨＰ回復４'), zone: 'fighting' }, me, none],
    ['10091100000', { grid: cellsOf('10091100000', '拳頭領域時被攻擊時ＨＰ回復４') }, none, none],
  ]) {
    assert.deepStrictEqual([hpAfterHit(id, opts), hpAfterHit(id, { ...opts, chanceAssume: 'skip' }), hpAfterHit(id, { ...opts, sync: true })], [want, skip, none], `${id} ${JSON.stringify(opts)}`);
  }
});

t('阿爾套裝大吾：被攻擊時的 HP 回復，超級進化前只有自己，超級進化後是全體', () => {
  const run = mega => hpAfterHit('10090900000', { mega });
  assert.deepStrictEqual([run(false), run(true)], [[66.25, 60], [66.25, 66.25]]);
});

t('受到招式攻擊時：效果都有編碼，機率和說明一致，沒寫回復多少的是 6.25%', () => {
  const fs = require('fs'), dir = path.join(__dirname, '..', 'data', 'pairs'), bad = [];
  const half = x => x.replace(/[０-９]/g, d => String.fromCharCode(d.charCodeAt(0) - 0xFEE0)), zones = { 拳頭: 'fighting', 劇毒: 'poison', 淨空: 'normal' };
  let n = 0, heals = 0;
  for (const f of fs.readdirSync(dir).filter(x => /^\d+\.js$/.test(x))) {
    const pair = require(path.join(dir, f));
    const walk = o => {
      if (!o || typeof o !== 'object') return;
      const said = typeof o.desc === 'string' ? half(o.desc).split('。').map(x => /^(?:當領域為(拳頭|劇毒|淨空)領域且)?受到招式攻擊時，(?:有(\d+)％的機率)?會(?:回復(自己|我方全體拍組)的ＨＰ$)?/.exec(x)).filter(Boolean) : [];
      const hits = (o.triggers || o.effect?.triggers || []).filter(x => x.on === 'hitByMove'), does = hits.flatMap(x => x.do), has = e => JSON.stringify(e);
      if (said.length) n++;
      if (said.length && does.length < said.length) bad.push(`${pair.short} ${o.name}：沒有編碼`);
      if (said.length && o.encoded === false) bad.push(`${pair.short} ${o.name}：encoded 是 false`);
      const want = said.map(m => Number(m[2] || 100) / 100);
      // 沒有寫回復多少的都是 6.25%
      said.forEach(([, zone, , who], i) => {
        if (!who) return;
        heals++;
        const ok = hits.some(x => x.if?.type === zones[zone] && x.do.some(e => e.op === 'healMaxHp' && e.percent === 6.25 && e.who === (who === '自己' ? 'self' : 'allies') && (e.chance ?? 1) === want[i]));
        if (!ok) bad.push(`${pair.short} ${o.name}：回復`);
      });
      for (const e of does) if (said.length && !want.includes(e.chance ?? 1)) bad.push(`${pair.short} ${o.name}：${has(e)}`);
      Object.values(o).forEach(walk);
    };
    walk(pair);
  }
  assert.ok(n >= 221 && heals >= 113, `${n} ${heals}`);
  assert.deepStrictEqual(bad, []);
});

t('受到招式攻擊時：有機率的效果照「有機率的追加效果」的設定', () => {
  const run = chanceAssume => {
    const st = fxBattle('10092800000', { grid: cellsOf('10092800000', '被攻擊時攻擊提升３'), config: { chanceAssume } }), was = st.units[0].stages.atk;
    E.act(st, foeHit());
    return st.units[0].stages.atk - was;
  };
  assert.deepStrictEqual([run('skip'), run('apply')], [0, 1]);
});

t('受到物理招式攻擊時：看對手招式是物理還是特殊', () => {
  const st = hitTeam('blue', [{ on: 'hitByMove', foeMoveCat: 'phys', do: [upOne('phys')] }], { foeActs: false });
  for (const cat of ['物理', '特殊']) E.act(st, foeHit({}, { cat }));
  assert.strictEqual(st.units[0].upNext.phys, 1);
});

t('等計量槽的期間被打到，變成下次計量槽消耗０：馬上使出，不付計量槽', () => {
  const run = freeNext => {
    const mv = { id: 901, name: '四格', group: 'move', type: 'fighting', cat: 'phys', power: 50, acc: 100, gauge: 4, target: 'opp1' };
    const pair = testPair(mv, { passives: [{ id: 1, name: '被攻擊', triggers: freeNext ? [{ on: 'hitByMove', do: [{ op: 'freeNext', who: 'self' }] }] : [] }] });
    const st = battle(pair, { leader: 'blue', config: { enemyMode: 'gauge', foeActs: true, gaugeStart: 0 } });
    return [E.act(st, { slot: 0, kind: 'move', moveId: 901, target: 'center' }), st];
  };
  const [plain, paid] = run(false), [free, st] = run(true);
  assert.ok(free.foeActs.length >= 1);
  assert.ok(free.waits < plain.waits - 1, `${free.waits} < ${plain.waits}`);
  assert.strictEqual(st.units[0].freeNext, false);
  assert.ok(st.gauge > paid.gauge + 1, `等到被打時累積的計量槽還在：${st.gauge}，${paid.gauge}`);
});

t('對手招式有機率的追加效果：沒有發生時寫出機率，打全體也只寫一次；擲骰時每一組各寫結果', () => {
  const rock = G.leaders.find(l => l.key === 'brock').npcs.center.moves.find(m => m.zh === '岩崩');
  const run = chanceAssume => {
    const st = hitTeam('brock', [], { foeActs: false, chanceAssume });
    st.units.forEach((u, i) => { u.name = `第 ${i + 1} 組`; });
    return E.act(st, { kind: 'foe', foe: 'center', slot: 0, move: rock }).events.filter(x => x.includes('機率'));
  };
  assert.deepStrictEqual([run('skip'), run('apply')], [['畏縮機率 30%，假設沒有發生'], []]);
  const rolled = run('roll');
  assert.strictEqual(rolled.length, 3);
  for (const x of rolled) assert.match(x, /畏縮機率 30%，擲骰(沒有)?發生/);
});

t('被打到會換型態：露璃娜（2021冬季）只看物理招式，使出冰雹變回來後可以再變；阿塞蘿拉（2020秋季）任何招式，變了不會回來', () => {
  const nessa = fxBattle('10249400000'), form = st => st.units[0].form, hit = (st, over, move) => { E.act(st, foeHit(over, move)); return form(st); };
  assert.deepStrictEqual([form(nessa), hit(nessa, {}, { cat: '特殊' }), hit(nessa, { sync: true }), hit(nessa)], ['ice', 'ice', 'ice', 'noice']);
  useAny(nessa, 258);
  assert.deepStrictEqual([form(nessa), hit(nessa)], ['ice', 'noice']);
  const acerola = fxBattle('10007400000');
  assert.deepStrictEqual([form(acerola), hit(acerola, {}, { cat: '訓練家招式', target: '我方全體' }), hit(acerola, {}, { cat: '特殊' }), hit(acerola)], ['disguised', 'disguised', 'busted', 'busted']);
});

t('等計量槽的期間換了型態：這一招照打出去時的型態算', () => {
  const id = '10249400000', st = battle(realPair(id), { leader: 'blue', team: [null, { pairId: id, level: 150, moveLevel: 5, grid: [] }, null], pairs: { [id]: realPair(id) }, config: { enemyMode: 'gauge', foeActs: true, gaugeStart: 0 } });
  const p = st.units[1].passives.find(x => x.name === '結凍頭');
  p.triggers = [...p.triggers, { on: 'afterMove', moveId: 181, if: { k: 'form', form: 'noice' }, do: [upOne('spec')] }];
  for (const e of Object.values(st.enemies)) e.moves = [{ zh: '測試', cat: '物理', target: '全體', gauge: 1 }];
  st.units[1].upNext.spec = 0; st.foeGauge = st.foeGaugeMax;   // 一開始等，對手就先出招
  E.act(st, { slot: 1, kind: 'move', moveId: 181, target: 'center' });
  assert.deepStrictEqual([st.units[1].form, st.units[1].upNext.spec], ['noice', 1]);
});

t('受到招式攻擊時：提高速度、防禦或計量槽，會影響傷害的 7 組', () => {
  for (const [id, part, want, opts] of [
    ['10057000001', '', 'all spe+1'], ['10206000000', '', 'all def+1'],
    ['10018100000', '被攻擊時速度提升Ｇ４', 'all spe+1'],
    ['10019100000', '', 'me 消耗０'], ['10019100000', '被攻擊時防禦特防提升Ｇ４', 'all def+1,all spd+1,me 消耗０'],
    ['10114400000', '被攻擊時防禦特防提升Ｇ４', 'all def+1,all spd+1'], ['10101100000', '被攻擊時招式計量槽增加４', '計量槽+1'],
    ['10263000000', '被攻擊時速度提升２階段９', 'me spe+2'],
    ['10057000001', '', '', { sync: true }],
  ]) assert.strictEqual(takeHit(id, { ...(part && { grid: cellsOf(id, part) }), ...opts }).join(), want, `${id} ${part}`);
  // 美極套裝小悠：50% 機率（４）；超級進化後換成一定會的（９），４不再發動
  const run = mega => {
    const st = fxBattle('10019100000', { grid: [] });
    if (mega) E.megaEvolve(st, st.units[0]);
    const r = E.act(st, foeHit());
    return [st.units[0].freeNext, r.events.map(x => x.match(/被攻擊時下次不消耗計量槽(.)/)?.[1]).filter(Boolean).join()];
  };
  assert.deepStrictEqual([run(false), run(true)], [[false, '４'], [true, '９']]);
});

t('青木（度假服）：首次受到拍組招式攻擊時我方全體回復 20%，石盤那格 10%，各只有一次', () => {
  const run = grid => {
    const st = fxBattle('10304400000', { grid }), u = st.units[0];
    E.setAllyHp(st, u, 40);
    const hp = over => { E.act(st, foeHit(over)); return u.hpPct; };
    return [hp(), hp({ sync: true }), hp({ sync: true })];
  };
  assert.deepStrictEqual([run([]), run(cellsOf('10304400000', '首次被拍組招式攻擊時ＨＰ回復Ｇ1'))], [[40, 60, 60], [40, 70, 70]]);
});

// ───── 攻擊失敗（沒命中）時的效果 ─────
t('對手使出以自己為對象的攻擊招式失敗時：被打的每一組各觸發一次，招式的追加效果和「受到招式攻擊時」都不發生', () => {
  const st = hitTeam('blue', [{ on: 'foeMiss', do: [upOne('phys')] }, { on: 'hitByMove', do: [upOne('spec')] }, { on: 'hitBySync', do: [upOne('sync')] }], { foeActs: false, chanceAssume: 'apply' });
  const run = (over, move) => E.act(st, foeHit({ slot: 1, miss: true, ...over }, move)).events, got = cat => st.units.map(u => u.upNext[cat]);
  const bite = G.leaders.find(l => l.key === 'blue').npcs.left.moves.find(m => m.zh === '咬住');   // 30% 畏縮
  const events = run({}, bite);
  assert.deepStrictEqual([got('phys'), got('spec'), st.units.map(u => u.foeHits || 0), st.units.map(u => Object.keys(u.status))], [[0, 1, 0], [0, 0, 0], [0, 0, 0], [[], [], []]]);
  assert.match(events[0], /使出「咬住」→.*：沒命中$/);
  run({ all: undefined }, { target: '全體' });
  assert.deepStrictEqual([got('phys'), got('spec')], [[1, 2, 1], [0, 0, 0]]);
  // 必中的招式（沒有命中率）、拍組招式、訓練家招式勾了也不會沒命中
  run({}, { acc: null });
  run({ sync: true });
  assert.doesNotMatch(run({}, { cat: '訓練家招式', target: '我方全體', acc: 100 })[0], /沒命中/);
  assert.deepStrictEqual([got('phys'), got('spec'), got('sync')], [[1, 2, 1], [0, 1, 0], [0, 1, 0]]);
});

t('對手的招式沒命中：館主命中後才發動的被動也不發生', () => {
  const st = hitTeam('erika', [{ on: 'foeMiss', do: [upOne('phys')] }], { foeActs: false }), drops = () => st.units.map(u => [u.stages.def, u.stages.spd]);
  st.setup.round = 3;   // 第 3 輪起：攻擊時防禦下降９、攻擊時特防下降９
  E.act(st, foeHit({ slot: 1, miss: true }));
  assert.deepStrictEqual([drops(), st.units[1].upNext.phys], [[[0, 0], [0, 0], [0, 0]], 1]);
  E.act(st, foeHit({ slot: 1 }));
  assert.deepStrictEqual([drops(), st.units[1].upNext.phys], [[[0, 0], [-1, -1], [0, 0]], 1]);
});

t('對手的打雷、暴風雪在下雨、冰雹時必中，勾了也不會沒命中', () => {
  const foeMoves = G.leaders.flatMap(l => Object.values(l.npcs)).flatMap(n => n.moves);
  for (const m of foeMoves) {
    const when = /當天氣為(下雨|冰雹)時，攻擊必定會命中/.exec(m.desc);
    assert.deepStrictEqual(m.sureHitIf, when ? { k: 'weather', key: { 下雨: 'rain', 冰雹: 'hail' }[when[1]] } : undefined, m.zh);
    if (/必定會命中/.test(m.desc) && !when) assert.strictEqual(m.acc, null, m.zh);
  }
  const got = (zh, key) => {
    const st = hitTeam('blue', [{ on: 'foeMiss', do: [upOne('phys')] }], { foeActs: false });
    st.field.weather = key && { key, until: Infinity };
    E.act(st, foeHit({ miss: true, all: undefined }, foeMoves.find(m => m.zh === zh)));
    return st.units[0].upNext.phys;
  };
  assert.deepStrictEqual([got('打雷'), got('打雷', 'hail'), got('打雷', 'rain'), got('暴風雪'), got('暴風雪', 'rain'), got('暴風雪', 'hail')], [1, 1, 0, 1, 1, 0]);
});

t('拍組招式說明寫「當天氣為下雨／冰雹時，攻擊必定會命中」的：有命中率，sureHitIf 對上那個天氣', () => {
  const fs = require('fs'), dir = path.join(__dirname, '..', 'data', 'pairs'), bad = [];
  let n = 0;
  for (const f of fs.readdirSync(dir).filter(x => /^\d+\.js$/.test(x))) {
    const pair = require(path.join(dir, f));
    for (const m of pair.moves) {
      const when = /當天氣為(下雨|冰雹)時，攻擊必定會命中/.exec(m.desc);
      if (!when) continue;
      n++;
      const got = m.sureHitIf === 'rain' ? 'rain' : m.sureHitIf?.k === 'weather' && m.sureHitIf.key;   // 字串寫法只有 rain 有效（checkCond 沒有 'hail'）
      if (!(m.acc > 0) || got !== { 下雨: 'rain', 冰雹: 'hail' }[when[1]]) bad.push(`${pair.short} ${m.name}：acc ${m.acc}，sureHitIf ${JSON.stringify(m.sureHitIf)}`);
    }
  }
  assert.ok(n > 0);
  assert.deepStrictEqual(bad, []);
});

t('美極套裝小菊兒（異裝）：鳴雷風暴命中 80，只有下雨時必中；石盤「鳴雷風暴：命中率+20」補到 100', () => {
  const id = '10106110000';
  const use = (weather, miss, slot) => {
    const st = fxBattle(id, slot), hp = st.enemies.center.hp;
    st.field.weather = weather && { key: weather, until: Infinity };
    const r = E.act(st, { slot: 0, kind: 'move', moveId: 847, target: 'center', miss });
    return [st.enemies.center.hp < hp, r.acc ?? null];
  };
  assert.deepStrictEqual(
    [use(null, true), use('rain', true), use(null, false), use(null, false, { grid: cellsOf(id, '鳴雷風暴：命中率+20') })],
    [[false, 80], [true, null], [true, 80], [true, null]]);
});

t('美極套裝小菊兒（異裝）：鳴雷風暴・召雷「首次攻擊成功時」降電抗，第一次沒命中的話留到第一次打中', () => {
  const st = fxBattle('10106110000');
  st.units[0].stages.spa = 1;   // 開放條件：自己的特攻提高
  const use = miss => { E.act(st, { slot: 0, kind: 'move', moveId: 6124, target: 'center', miss }); return st.enemies.center.rebuff.electric || 0; };
  assert.deepStrictEqual([use(true), use(false), use(false)], [0, -1, -1]);   // 第一次沒下雨又標了沒命中；打中時才降，之後不再降
});

t('對手攻擊失敗時：22 組的被動、石盤逐一發動', () => {
  const both = 'all atk+1,all spa+1', guard = 'all def+1,all spd+1', bar = '計量槽+1', miss = true;
  for (const [id, part, want] of [
    ['10003900000', '對手失敗時計數加速２', '倒數-1'], ['10003900000', '對手失敗時防禦特防提升Ｇ９', guard], ['10014900000', '對手失敗時閃避率提升９', 'me eva+1'], ['10039400000', '對手失敗時招式計量槽↑１', bar],
    ['10046000001', '對手失敗時招式計量槽↑１', bar], ['10049400000', '對手失敗時攻擊特攻提升Ｇ９', both], ['10049400000', '對手失敗時招式計量槽↑１', bar], ['10049400000', '對手失敗時ＨＰ回復４', 'HP+20'],
    ['10089410000', '對手失敗時計數加速２', '倒數-1'], ['10091000003', '對手失敗時防禦特防提升Ｇ９', guard], ['10091000003', '對手失敗時速度提升Ｇ９', 'all spe+1'], ['10091000003', '對手失敗時招式計量槽↑１', bar],
    ['10102900000', '對手失敗時ＨＰ回復３', 'HP+20'], ['10106400000', '對手失敗時閃避率提升９', 'me eva+1'], ['10106400000', '對手失敗時賦予物理／特殊增強(１)９', 'me 下次phys+1,me 下次spec+1'], ['10108000000', '對手失敗時招式計量槽↑１', bar],
    ['10118400000', '', 'all atk+1,倒數-1'], ['10118400000', '對手失敗時ＨＰ回復１', 'HP+20'], ['10118400000', '對手失敗時閃避率提升９', 'me eva+1'], ['10118400000', '對手失敗時招式計量槽↑１', bar],
    ['10195100000', '對手失敗時賦予物理增強(１)９', 'me 下次phys+1'], ['10204000000', '', 'HP+20'], ['10204000000', '對手失敗時閃避率提升９', 'me eva+1'], ['10204000000', '對手失敗時招式計量槽↑１', bar],
    ['10243810000', '對手失敗時閃避率提升９', 'me eva+1'], ['10243810000', '對手失敗時賦予物理增強(２)９', 'me 下次phys+2'],
    ['10257410000', '', 'HP+6.25,all 下次phys+1,all 下次spec+1,計量槽+1'], ['10257410000', '對手失敗時防禦特防提升Ｇ９', guard], ['10257410000', '對手失敗時能力２↑Ｇ９', 'all atk+2'],
    ['10279000000', '對手失敗時招式計量槽↑１', bar], ['10279000000', '對手失敗時ＨＰ回復３', 'HP+20'], ['10285400000', '對手失敗時速度提升Ｇ９', 'all spe+1'], ['10285400000', '對手失敗時ＨＰ回復１', 'HP+20'],
    ['10301000000', '對手失敗時招式計量槽↑１', bar], ['10302000000', '對手失敗時速度提升Ｇ９', 'all spe+1'], ['10317000002', '對手失敗時ＨＰ回復４', 'HP+20'], ['10318000000', '對手失敗時賦予物理增強(２)９', 'me 下次phys+2'], ['10358000000', '對手失敗時招式計量槽↑１', bar],
  ]) {
    const run = grid => takeHit(id, { miss, hp: 50, grid }), base = run([]);
    assert.strictEqual((part ? run(cellsOf(id, part)).filter(x => !base.includes(x)) : base).join(), want, `${id} ${part}`);
  }
});

t('古茲馬（鎧甲）：自己的攻擊招式沒命中時下次物理招式威力增強，爆裂拳的石盤另外增加計量槽', () => {
  const run = (grid, moveId, miss) => {
    const st = fxBattle('10125400000', { grid: cellsOf('10125400000', ...grid), config: { gaugeStart: 6 } }), u = st.units[0];
    u.upNext.phys = 0;
    const g = E.act(st, { slot: 0, kind: 'move', moveId, target: 'center', miss }).events.filter(e => e.includes('失敗時招式計量槽增加')).length;
    return [u.upNext.phys, g];
  };
  const moves = realPair('10125400000').moves.filter(m => m.cat === 'phys'), punch = moves.find(m => m.name === '爆裂拳').id, arm = moves.find(m => m.name === '臂錘').id;
  const all = ['爆裂拳：失敗時招式計量槽增加1', '失敗時物理招式增強1'];
  assert.deepStrictEqual([run([], punch, false), run([], punch, true), run(all, punch, true)], [[0, 0], [3, 0], [4, 1]]);
  assert.deepStrictEqual(run(all, arm, true), [4, 0]);
});

t('自己的招式失敗時：只算勾了沒命中的攻擊招式；變化招式、命中但傷害是 0 的不算', () => {
  const run = (move, miss, setup) => {
    const pair = testPair({ id: 900, name: '測試招式', group: 'move', type: 'fighting', cat: 'phys', power: 50, acc: 90, gauge: 0, target: 'opp1', ...move }, { passives: [{ id: 1, name: '失敗時', triggers: [{ on: 'ownMiss', do: [upOne('spec')] }] }] });
    const st = battle(pair, { config: { enemyEvery: Infinity, foeActs: false } });
    if (setup) setup(st);
    E.act(st, { slot: 0, kind: 'move', moveId: 900, target: 'center', miss });
    return st.units[0].upNext.spec;
  };
  const zero = st => { st.cfg.zeroDamageHit = false; st.rules.add('B'); };   // 規則 B：沒有異常的對手受到 0 傷害，設成不算攻擊成功
  assert.deepStrictEqual([run({}, true), run({}, false), run({ cat: 'status', power: 0 }, true), run({}, false, zero)], [1, 0, 0, 0]);
});

// ───── 解除我方的異常狀態 ─────
const ABNORMAL6 = ['paralysis', 'poison', 'toxic', 'burn', 'sleep', 'freeze'], lasting = { until: Infinity, acts: Infinity };
const learnt = (id, moveId) => (realPair(id).learnable || []).some(m => m.id === moveId) ? { moves: [moveId] } : {};   // 可學習的招式要帶上場
// 兩對拍組都陷入灼傷和混亂，行動後各自剩下的狀態；events 是這次行動的紀錄
function cureAct(id, act, opts = {}) {
  const { pair = realPair(id), healthy, hp = 100, config, ...slot } = opts;
  const st = battle(null, { leader: 'blue', team: [{ pairId: id, level: 150, moveLevel: 5, ...slot }, { pairId: 'test', level: 1, moveLevel: 1 }, null],
    pairs: { [id]: pair, test: hitPair('test', []) }, config: { enemyMode: 'actions', enemyEvery: Infinity, foeActs: false, gaugeStart: 6, chanceAssume: 'apply', ...config } });
  const us = st.units.filter(Boolean);
  if (!healthy) for (const u of us) u.status = { burn: { ...lasting }, confusion: { ...lasting } };
  for (const u of us) u.hpPct = hp;
  const r = E.act(st, { slot: 0, target: 'center', ...act });
  return { left: us.map(u => Object.keys(u.status).join('+') || '無').join('／'), events: r.events, rolls: st.rolls, us };
}
const cureRun = (...args) => cureAct(...args).left;
const CHANCE_CURES = [['10142000000', '寶可夢出招後解除異常狀態Ｇ４'], ['10008400000', '寶可夢出招後解除異常狀態Ｇ２']];

t('解除異常狀態的石盤、被動、招式：該解除的對象才解除，混亂要說明有寫才解除', () => {
  const self = 'confusion／burn+confusion', all = 'confusion／confusion', ally = 'burn+confusion／confusion', none = 'burn+confusion／burn+confusion';
  const sync = { kind: 'sync' }, max = { kind: 'max' }, use = (moveId, allyTarget) => ({ kind: 'move', moveId, allyTarget }), skip = { config: { chanceAssume: 'skip' } };
  for (const [id, name, act, want] of [
    ...['10002000001', '10018000001', '10067010000', '10068010000', '10108000000', '10118500000', '10205000000', '18000020521', '18000020531'].map(id => [id, '拍組招式後解除異常狀態', sync, self]),
    ...['10095400000', '10124400000', '10317000000'].map(id => [id, '拍組招式後解除異常狀態Ｇ９', sync, all]),
    ['10000800000', '拍組極巨化招式後解除異常狀態Ｇ9', max, all],
    ...['10101410000', '10101900000', '10286000001', '10348000000', '18000020711'].map(id => [id, '傷藥：我方中招後解除異常狀態９', use(19000, 1), ally]),
    ['10206000000', '我等不及了喲！：我方中招後解除異常狀態９', use(12060, 1), ally],
    ['10264000000', '我絕不認輸！：出招後解除異常狀態９', use(12640), self],
  ]) {
    const run = grid => cureRun(id, act, { grid, ...skip, ...learnt(id, act.moveId) });   // 沒有寫機率：設定成「當作沒發生」也要解除
    assert.deepStrictEqual([id, name, run(cellsOf(id, name)), run([])], [id, name, want, none]);
  }
  assert.strictEqual(cureRun('10284410000', use(18501, 1), skip), ally);                                    // 木子果
  assert.strictEqual(cureRun('10045400000', use(10454, 1), skip), 'burn+confusion／無');                    // 蟲是很難纏的喔！也解除混亂
  // 有機率的：石盤各自單獨看（莉佳的被動是同一個效果，先拿掉）
  for (const [id, name] of CHANCE_CURES) {
    const bare = { ...realPair(id), passives: [] }, run = (grid, opts) => cureRun(id, use(bare.moves[0].id), { grid, pair: bare, ...opts }), grid = cellsOf(id, name);
    assert.deepStrictEqual([id, run(grid), run(grid, skip), run([])], [id, all, none, none]);
  }
  assert.deepStrictEqual([{}, skip].map(o => cureRun('10008400000', use(realPair('10008400000').moves[0].id), { grid: [], ...o })), [all, none]);   // 莉佳的被動
});

t('解除異常狀態：有解除才寫紀錄；沒有狀態可以解除時不算機率、不擲骰', () => {
  const lines = r => r.events.filter(x => /解除|機率/.test(x));
  assert.deepStrictEqual(lines(cureAct('10284410000', { kind: 'move', moveId: 18501, allyTarget: 1 })), ['測試的灼傷解除了']);
  assert.deepStrictEqual(lines(cureAct('10284410000', { kind: 'move', moveId: 18501, allyTarget: 1 }, { healthy: true })), []);
  for (const [id, name] of CHANCE_CURES) {
    const pair = { ...realPair(id), passives: [] }, move = pair.moves.find(m => m.cat === 'status' && m.group === 'move') || pair.moves[0];
    const run = (chanceAssume, healthy) => cureAct(id, { kind: 'move', moveId: move.id }, { grid: cellsOf(id, name), pair, healthy, config: { chanceAssume } });
    const pct = { '10142000000': 50, '10008400000': 30 }[id];
    assert.deepStrictEqual([id, lines(run('apply')), lines(run('skip'))], [id, [`［${name}］${pair.short}的灼傷解除了`, `［${name}］測試的灼傷解除了`], [`［${name}］${pct}% 機率的效果，假設沒有發生`]]);
    assert.deepStrictEqual([id, ...['apply', 'skip', 'roll'].map(c => lines(run(c, true))), run('roll', true).rolls, run('roll').rolls], [id, [], [], [], 0, 1]);
  }
  // 冰凍時使出會解凍的招式
  const st = fxBattle('10021800001'), u = st.units[0];
  u.status = { freeze: { until: st.t + 5, acts: Infinity } };
  assert.deepStrictEqual(lines(E.act(st, { slot: 0, kind: 'move', moveId: 394, target: 'center' })).filter(x => x.includes('冰凍')), [`${u.name}的冰凍解除了`]);
});

t('阿球「加油加油啊球！」：回復自己、解除全體、擊中要害率一定發動，另外隨機發動一種', () => {
  const move = realPair('10282000000').moves.find(m => m.id === 12820), extra = move.onUse.filter(x => x.op === 'randomOne');
  const run = (randomAssume, randomSeed = 1) => {
    const r = cureAct('10282000000', { kind: 'move', moveId: 12820 }, { hp: 50, config: { randomAssume, randomSeed } });
    return { ...r, hp: r.us.map(u => u.hpPct), crit: r.us.map(u => u.stages.crit) };
  };
  // 預設（隨機的當作沒發生）：三個固定效果都有
  const skip = run('skip');
  assert.deepStrictEqual([skip.left, skip.hp, skip.crit], ['confusion／confusion', [60, 50], [1, 1]]);
  assert.strictEqual(skip.events.filter(x => /隨機抽選的效果，假設沒有發生/.test(x)).length, 1);
  // 隨機的那一種和機率：Serebii 和日文攻略 Wiki；全體回復 20% 只有 Wiki 有列
  const up = (stat) => [{ op: 'stat', who: 'allies', stat, n: 1 }];
  assert.deepStrictEqual(extra.map(x => x.of.map((g, i) => [x.odds[i], g])), [[
    [15, up('atk')], [15, up('def')], [15, up('spa')], [10, up('spd')], [10, up('spe')], [10, [...up('spd'), ...up('spe')]],
    [10, [{ op: 'upNext', who: 'allies', cat: 'phys', n: 1 }, { op: 'upNext', who: 'allies', cat: 'spec', n: 1 }]],
    [5, [{ op: 'seNext', who: 'allies' }]], [10, [{ op: 'healMaxHp', who: 'allies', percent: 20 }]],
  ]]);
  assert.strictEqual(extra[0].odds.reduce((a, b) => a + b, 0), 100);
  // 擲骰：固定效果不變，每一種都抽得到，紀錄寫出抽到什麼、機率多少
  const seen = {};
  for (let seed = 1; seed <= 400; seed++) {
    const r = run('roll', seed), got = /隨機抽選，擲骰抽到「(.+)」（機率 (\d+)%）/.exec(r.events.join('\n'));
    assert.deepStrictEqual([r.left, r.crit, r.hp], ['confusion／confusion', [1, 1], got[1].includes('回復') ? [80, 70] : [60, 50]]);
    seen[got[1]] = +got[2];
  }
  assert.deepStrictEqual(seen, { '我方全體攻擊+1': 15, '我方全體防禦+1': 15, '我方全體特攻+1': 15, '我方全體特防+1': 10, '我方全體速度+1': 10, '我方全體特防+1、我方全體速度+1': 10,
    '我方全體下次物理招式威力增強+1、我方全體下次特殊招式威力增強+1': 10, '我方全體下次效果絕佳威力提升': 5, '我方全體回復最大 HP 的 20%': 10 });
});

t('莉莉艾（洋裝）「茶會時間！」：全體特攻 +2 一定發動，另外隨機發動一種', () => {
  const run = (randomAssume, randomSeed = 1, zone) => {
    const id = '10118410000', st = battle(null, { leader: 'blue', team: [{ pairId: id, level: 150, moveLevel: 5 }, { pairId: 'test', level: 1, moveLevel: 1 }, null],
      pairs: { [id]: realPair(id), test: hitPair('test', []) }, config: { enemyMode: 'actions', enemyEvery: Infinity, foeActs: false, gaugeStart: 6, randomAssume, randomSeed } });
    if (zone) st.field.zone = { type: zone, ex: false, until: st.t + 60 };
    const r = E.act(st, { slot: 0, kind: 'move', moveId: 11189, target: 'center' });
    return { spa: st.units.filter(Boolean).map(u => u.stages.spa), zone: st.field.zone?.type, ex: !!st.field.zone?.ex, accel: !!st.field.gaugeAccel, crit: !!st.field.critGuard, status: !!st.field.statusGuard, pick: r.events.filter(x => x.includes('隨機抽選')).join() };
  };
  assert.deepStrictEqual(run('skip'), { spa: [2, 2], zone: undefined, ex: false, accel: false, crit: false, status: false, pick: '隨機抽選的效果，假設沒有發生' });
  // 當作最有利：沒有別的領域時取幽靈屬性的領域，有的話不換掉，改取計量槽加速
  const best = (zone, accel, name) => ({ spa: [2, 2], zone, ex: false, accel, crit: false, status: false, pick: `隨機抽選，當作抽到對傷害最有利的「${name}」` });
  assert.deepStrictEqual([undefined, 'ghost', 'dark'].map(zone => run('best', 1, zone)), [best('ghost', false, '妖怪領域'), best('ghost', false, '妖怪領域'), best('dark', true, '我方場地變成招式計量槽加速狀態')]);
  // 擲骰：種類和機率照 Serebii，抽到的效果真的發動
  const seen = {};
  for (let seed = 1; seed <= 400; seed++) {
    const r = run('roll', seed), [, got, pct] = /擲骰抽到「(.+)」（機率 (\d+)%）/.exec(r.pick);
    assert.deepStrictEqual(r, { spa: [2, 2], zone: got === '妖怪領域' ? 'ghost' : undefined, ex: false, accel: got.includes('計量槽加速'), crit: got.includes('要害防禦'), status: got.includes('異常狀態防禦'), pick: r.pick });
    seen[got] = +pct;
  }
  assert.deepStrictEqual(seen, { '我方場地變成異常狀態防禦狀態': 19, '我方場地變成減輕特殊傷害狀態': 19, '我方場地變成減輕物理傷害狀態': 19,
    '我方場地變成招式計量槽加速狀態': 19, '我方場地變成要害防禦狀態': 19, '妖怪領域': 5 });
});

t('解除自己的冰凍狀態的招式：冰凍時不用等就能使出，用完解除', () => {
  for (const [id, moveId] of [['10000000000', 394], ['10021800001', 394], ['10145000000', 6156], ['10147400000', 394], ['10196100000', 592], ['10205000000', 172], ['10205000000', 221], ['10242410001', 503], ['10243810000', 780], ['10356000000', 902]]) {
    const run = frozen => {
      const st = fxBattle(id, learnt(id, moveId)), u = st.units[0];
      if (id === '10000000000') u.mega = true;   // 超級進化後才有這一招
      st.field.circles = { p: { key: 'p', name: '測試鬥陣（物理）', cat: 'phys', level: 1 } };   // 舞火之閃焰衝鋒的開放條件
      if (frozen) u.status = { freeze: { until: st.t + 5, acts: Infinity } };
      const r = E.act(st, { slot: 0, kind: 'move', moveId, target: 'center' });
      return [r.t1, Object.keys(u.status).length];
    };
    assert.deepStrictEqual([id, moveId, ...run(true)], [id, moveId, run(false)[0], 0]);
  }
});

t('首次陷入異常狀態時解除：可爾妮、美極套裝克麗絲、卡蕪、古魯夏，只有第一次', () => {
  for (const id of ['10012000001', '10018100000', '10252000002', '10294000001']) {
    const run = grid => { const st = fxBattle(id, { grid }), u = st.units[0]; return [1, 2].map(() => { E.act(st, foeHit({}, { zh: '蹭蹭臉頰' })); const k = Object.keys(u.status); u.status = {}; return k.join(); }); };
    assert.deepStrictEqual([id, run([]), run(cellsOf(id, '解除異常狀態'))], [id, ['paralysis', 'paralysis'], ['', 'paralysis']]);
  }
});

t('說明寫了解除我方的異常狀態或冰凍：都有編碼，對象、機率、時機、狀態都和說明一致', () => {
  const fs = require('fs'), dir = path.join(__dirname, '..', 'data', 'pairs'), bad = [];
  const skip = new Set(['療癒心靈的美麗', '療癒系睡臉']);   // 瀕死前才解除；一直睡著，引擎不記
  const num = s => +s.replace(/[０-９]/g, c => '０１２３４５６７８９'.indexOf(c));
  // 這一格（或被動、招式）自己的 cure，連同觸發它的條件；包在 randomOne 裡的標出來（說明寫的都是一定會解除）
  const cures = (o, trigger) => !o || typeof o !== 'object' || typeof o.desc === 'string' ? []
    : o.op === 'randomOne' ? cures(o.of, trigger).map(c => ({ ...c, random: true }))
    : o.op === 'cure' ? [{ who: o.who, chance: o.chance, kinds: o.kinds, trigger }]
      : Object.values(o).flatMap(x => cures(x, o.on && o.do ? (({ do: _, ...when }) => when)(o) : trigger));
  // 照說明應該怎麼編碼
  const expected = (moveId, text, mixed) => {
    const pct = /有([０-９]+)％的機率/.exec(text), on = /使出拍組極巨化招式後/.test(text) ? 'afterMax' : /使出拍組招式後/.test(text) ? 'afterSync' : /寶可夢使出招式時/.test(text) ? 'afterMove' : /招式.*成功時/.test(text) ? 'afterTrainer' : null;
    return { who: /解除我方全體/.test(text) ? 'allies' : /解除自己/.test(text) ? 'self' : 'allyTarget', chance: pct ? num(pct[1]) / 100 : undefined, kinds: mixed ? undefined : ABNORMAL6,
      trigger: on ? { on, ...(on === 'afterTrainer' ? { moveId } : {}) } : undefined };
  };
  let n = 0;
  for (const f of fs.readdirSync(dir).filter(x => /^\d+\.js$/.test(x))) {
    const pair = require(path.join(dir, f));
    const walk = (o, moveId) => {   // moveId：石盤格子綁定的招式，被動的資料在裡面一層
      if (!o || typeof o !== 'object') return;
      moveId = o.moveId || moveId;
      if (typeof o.desc === 'string' && !skip.has(o.name)) {
        const text = re => o.desc.split('。').find(x => re.test(x)), fx = { ...o.effect, ...o }, no = why => bad.push(`${pair.short} ${o.name}：${why}`);
        const ice = text(/解除自己的冰凍狀態/), first = text(/首次陷入異常狀態時，會解除/), abnormal = !first && text(/解除[^時]*的異常狀態/), mixed = text(/解除[^時]*畏縮、混亂/);
        if (ice || first || abnormal) n++;
        if (ice && !o.thawsUser) no('沒有 thawsUser');
        if (first && fx.cureFirst !== 'abnormal') no('沒有 cureFirst');
        if (abnormal) {
          const got = cures({ ...o, desc: undefined, effect: { ...o.effect, desc: undefined } }), want = expected(moveId, abnormal, mixed);
          try { assert.deepStrictEqual(got.map(c => ({ ...c, kinds: c.kinds && ABNORMAL6.filter(k => c.kinds.includes(k)).concat(c.kinds.filter(k => !ABNORMAL6.includes(k))) })), [want]); }
          catch { no(`編成 ${JSON.stringify(got)}，應該是 ${JSON.stringify([want])}`); }
        }
        if ((first || abnormal) && o.encoded === false) no('encoded 是 false');
      }
      Object.values(o).forEach(x => walk(x, moveId));
    };
    walk(pair);
  }
  assert.ok(n >= 228, `只找到 ${n} 個，2026-12-17 有 228 個`);
  assert.deepStrictEqual(bad, []);
});

// 以對手為對象的變化招式在計算頁勾「沒命中」
const missBattle = (id, moveId) => {
  const st = tough(E.createBattle({ gym: G, leader: 'brock', round: 1, tickets: 3, team: [{ pairId: id, level: 150, moveLevel: 5 }, null, null], pairs: { [id]: realPair(id) } }));
  st.units[0].open[moveId] = true;
  return st;
};
const FOES = ['left', 'center', 'right'];

t('變化招式沒命中：不寫沒有發生的能力下降、屬性抵抗下降和爆擊狀態', () => {
  for (const [id, moveId, text] of [['10002410001', 204, '對手攻擊-2'], ['10251400000', 567, '對手幽靈屬性抵抗-1']]) {
    const got = [false, true].map(miss => {
      const st = missBattle(id, moveId), foes = () => JSON.stringify(FOES.map(p => st.enemies[p] && [st.enemies[p].stages, st.enemies[p].rebuff, st.enemies[p].brk]));
      const before = foes(), r = E.act(st, { slot: 0, kind: 'move', moveId, target: 'center', miss });
      return [r.events.some(e => e.endsWith(text)), foes() !== before];
    });
    assert.deepStrictEqual(got, [[true, true], [false, false]], `${id} ${moveId}：命中時寫紀錄並且真的降低，沒命中時兩者都沒有`);
  }
  // 沒有拍組的變化招式自己就賦予爆擊狀態而且會落空，用測試招式看
  const mv = { id: 2, name: '測試', group: 'move', type: 'normal', cat: 'status', power: 0, acc: 90, gauge: 1, target: 'opp1', onHit: [{ op: 'break', who: 'hitTargets', cat: 'spec' }] };
  const brk = [false, true].map(miss => {
    const st = battle(testPair(mv)), r = E.act(st, { slot: 0, kind: 'move', moveId: 2, target: 'center', miss });
    return [r.events.includes('對手特殊招式爆擊狀態'), st.enemies.center.brk.spec > 0];
  });
  assert.deepStrictEqual(brk, [[true, true], [false, false]]);
});

t('波琵「電磁波」：沒命中時對手不會麻痺', () => {
  for (const [id, moveId, kind, hit] of [['10303000000', 86, 'paralysis', 1]]) {
    const got = [false, true].map(miss => {
      const st = missBattle(id, moveId), foes = FOES.map(p => st.enemies[p]).filter(Boolean);
      E.act(st, { slot: 0, kind: 'move', moveId, target: 'center', miss });
      return foes.filter(e => e.status[kind]).length;
    });
    assert.deepStrictEqual(got, [hit, 0], `${id} ${moveId}`);
  }
});

// 對象不在的情況（打倒對手、對手全倒）紀錄和時間照舊：遊戲裡怎麼顯示還沒確認，模擬器的時間是對照影片校正的
const NO_FOE_FX = [{ op: 'stat', who: 'hitTargets', stat: 'def', n: -1 }, { op: 'rebuff', who: 'hitTargets', type: 'fighting', n: -1 }, { op: 'break', who: 'hitTargets', cat: 'phys' }];
const NO_FOE_LOG = ['對手防禦-1', '對手格鬥屬性抵抗-1', '對手物理招式爆擊狀態'];

t('攻擊把對手打倒時，能力下降、屬性抵抗下降和爆擊狀態的紀錄照舊', () => {
  const mv = { id: 2, name: '測試攻擊', group: 'move', type: 'fighting', cat: 'phys', power: 100, acc: 100, gauge: 2, target: 'opp1', onHit: NO_FOE_FX };
  const st = battle(testPair(mv));
  st.enemies.center.hp = 1;
  const r = E.act(st, { slot: 0, kind: 'move', moveId: 2, target: 'center' });
  assert.ok(st.enemies.center.ko, '對手被打倒');
  assert.deepStrictEqual(NO_FOE_LOG.filter(x => !r.events.includes(x)), [], r.events.join('／'));
});

t('對手全倒後再出招：紀錄和時間照舊（不是指定沒命中）', () => {
  const mv = { id: 2, name: '測試攻擊', group: 'move', type: 'fighting', cat: 'phys', power: 100, acc: 100, gauge: 2, target: 'opp1', onUse: NO_FOE_FX };
  const go = withFx => {
    const st = battle(testPair({ ...mv, onUse: withFx ? NO_FOE_FX : [] }));
    for (const e of Object.values(st.enemies)) if (e) Object.assign(e, { hp: 0, ko: true });
    const t0 = st.t, r = E.act(st, { slot: 0, kind: 'move', moveId: 2, target: 'center' });
    return [r.events, st.t - t0];
  };
  const [events, dt] = go(true), [, dt0] = go(false);
  assert.deepStrictEqual(NO_FOE_LOG.filter(x => !events.includes(x)), [], events.join('／'));
  assert.ok(dt > dt0, `能力下降的提示時間照算（${dt0} → ${dt}）`);
});

t('沒命中但效果寫的是對手全體（使出時就發動）：能力下降、屬性抵抗下降和爆擊狀態照常', () => {
  const fx = NO_FOE_FX.map(e => ({ ...e, who: 'opps', ...(e.stat && { stat: 'spd' }) }));   // 小剛的對手防禦不會降低，改用特防
  const mv = { id: 3, name: '測試變化', group: 'move', type: 'normal', cat: 'status', acc: 100, gauge: 1, target: 'opp1', onUse: fx };
  const st = battle(testPair(mv)), r = E.act(st, { slot: 0, kind: 'move', moveId: 3, target: 'center', miss: true });
  assert.deepStrictEqual(['對手特防-1', ...NO_FOE_LOG.slice(1)].filter(x => !r.events.includes(x)), [], r.events.join('／'));
  assert.deepStrictEqual([st.enemies.center.stages.spd, st.enemies.center.rebuff.fighting, st.enemies.center.brk.phys > 0], [-1, -1, true]);
});

t('攻擊招式的追加效果：說明寫「對手全體」的才給場上全部的對手，其他的只給打中的對手（飛葉快刀・銳刃沒命中時，只有無法閃避的對手被降低）', () => {
  const fs = require('fs'), dir = path.join(__dirname, '..', 'data', 'pairs'), bad = [];
  const walk = (o, pair) => {
    if (!o || typeof o !== 'object') return;
    if (['phys', 'spec'].includes(o.cat) && typeof o.desc === 'string' && /"who":"opps"/.test(JSON.stringify([o.onHit, o.onUse])) && !o.desc.includes('對手全體')) bad.push(`${pair} ${o.name}`);
    Object.values(o).forEach(x => walk(x, pair));
  };
  for (const f of fs.readdirSync(dir).filter(x => /^\d+\.js$/.test(x))) { const p = require(path.join(dir, f)); walk(p, p.short); }
  assert.deepStrictEqual(bad, []);
  const run = (miss, ...sure) => {
    const st = tough(fxBattle('10284000000'));
    st.units[0].open[6019] = true;
    for (const p of sure) st.enemies[p].states.noEvade = { until: Infinity, acts: Infinity };
    E.act(st, { slot: 0, kind: 'move', moveId: 6019, target: 'center', miss });
    return FOES.map(p => [st.enemies[p].stages.def || 0, st.enemies[p].rebuff.grass || 0]);
  };
  // 自己的被動讓天氣變成日照強烈：防禦共 −2
  assert.deepStrictEqual([run(false), run(true), run(true, FOES[0])], [Array(3).fill([-2, -1]), Array(3).fill([0, 0]), [[-2, -1], [0, 0], [0, 0]]]);
});

t('鎮星「帶有劇毒的爪子」：寫的是使出變化招式時，劇毒沒命中也降低對手全體特防', () => {
  const st = missBattle('10227000000', 92), r = E.act(st, { slot: 0, kind: 'move', moveId: 92, target: 'center', miss: true });
  assert.deepStrictEqual(FOES.map(p => st.enemies[p] && [st.enemies[p].stages.spd, !!st.enemies[p].status.toxic]).filter(Boolean), FOES.filter(p => st.enemies[p]).map(() => [-3, false]));
  assert.ok(r.events.includes('［帶有劇毒的爪子］對手特防-3'), r.events.join('／'));
});

// 只開一格石盤，看計算頁指定沒命中時的行為
const cellBattle = (id, cell, moveId, extra = {}) => {
  const learnt = (realPair(id).learnable || []).some(m => m.id === moveId) ? { moves: [moveId] } : {};   // 學得的招式要指定
  const st = tough(E.createBattle({ gym: G, leader: 'brock', round: 1, tickets: 3, config: { chanceAssume: 'apply' }, team: [{ pairId: id, level: 150, moveLevel: 5, grid: cell ? [cell] : [], ...learnt, ...extra }, null, null], pairs: { [id]: realPair(id) } }));
  st.units[0].open[moveId] = true;
  for (const e of Object.values(st.enemies)) e.defDropImmune = false;   // 小剛的對手防禦不會降低：拿掉才看得出瞪眼有沒有命中
  return st;
};
const foeState = st => JSON.stringify(FOES.map(p => [st.enemies[p].hp, st.enemies[p].stages, st.enemies[p].status]));   // 招式本身有沒有命中：對手的 HP、能力、異常狀態

t('「首次使出…時」：第一次沒命中也算首次，之後命中不再發動（不會發動兩次）', () => {
  for (const [id, cell, moveId, mark] of [
    ['10017900000', 1001790032, 43, '［瞪眼：寶可夢首次使出變化招式時計數加速１］'],
    ['10091000002', 1800100997, 261, '［鬼火：首次使出招式時特殊增強Ｇ1］'],
    ['10147400000', 1014740053, 261, '［鬼火：寶可夢首次使出變化招式時計數加速２］'],
    ['10287000002', 1028700228, 204, '［撒嬌：寶可夢首次使出變化招式時防禦提升Ｇ２］'],
    ['10287000002', 1028700263, 313, '［假哭：寶可夢首次使出變化招式時特防提升Ｇ２］'],
    ['10112900000', null, 86, '［漩渦捲湧的暴風雨］阿爾套裝阿響特攻'],   // 被動：特攻＋6、要害＋3
  ]) {
    const st = cellBattle(id, cell, moveId), acts = [true, false, false].map(miss => E.act(st, { slot: 0, kind: 'move', moveId, target: 'center', miss }));
    assert.deepStrictEqual(acts.map(r => r.missed), [true, false, false], `${id} 第一次真的沒命中、之後命中`);
    assert.deepStrictEqual(acts.map(r => r.events.filter(e => e.startsWith(mark)).length), [1, 0, 0], `${id} ${mark}：${acts.map(r => r.events.join('／')).join(' ｜ ')}`);
  }
  // 小青（學院）：我方防禦只提高一次
  const st = cellBattle('10287000002', 1028700228, 204);
  for (const miss of [true, false]) E.act(st, { slot: 0, kind: 'move', moveId: 204, target: 'center', miss });
  assert.strictEqual(st.units[0].stages.def, 2);
});

t('「招式成功時，有４０％的機率…計量槽」：沒命中時不加', () => {
  for (const [id, cell, moveId] of [['10335000000', 1033500017, 43], ['10348000000', 1034800027, 92], ['10012900000', 1001290046, 409], ['10012900000', 1001290026, 6186]]) {
    const mark = `［${realPair(id).grid.find(c => c.cell === cell).name}］`;
    const got = [true, false].map(miss => {
      const st = cellBattle(id, cell, moveId), s0 = foeState(st), ev = E.act(st, { slot: 0, kind: 'move', moveId, target: 'center', miss }).events;
      return [ev.some(e => e.startsWith(mark)), foeState(st) !== s0];
    });
    assert.deepStrictEqual(got, [[false, false], [true, true]], `${id} ${mark}`);
  }
  // 阿爾套裝可爾妮的專屬幸運技能（同一段文字，100%）
  const lucky = [true, false].map(miss => {
    const st = cellBattle('10012900000', null, 409, { lucky: 'arcKorrina_moveGaugeRefresh9' }), s0 = foeState(st), ev = E.act(st, { slot: 0, kind: 'move', moveId: 409, target: 'center', miss }).events;
    return [ev.some(e => e.startsWith('［招式後招式計量槽增加9］')), foeState(st) !== s0];
  });
  assert.deepStrictEqual(lucky, [[false, false], [true, true]], '阿爾套裝可爾妮 專屬幸運技能');
});

t('「招式成功時…計量槽」的攻擊招式：0 傷害又設定不算命中、或對手已經全倒時不加', () => {
  const id = '10012900000', mark = '［波導彈・神氣：招式後招式計量槽增加3］';
  const go = (round, config, allDown) => {
    const st = tough(E.createBattle({ gym: G, leader: 'brock', round, tickets: 3, config: { chanceAssume: 'apply', ...config }, team: [{ pairId: id, level: 150, moveLevel: 5, grid: [1001290036] }, null, null], pairs: { [id]: realPair(id) } }));
    st.units[0].open[6185] = true;
    if (allDown) for (const e of Object.values(st.enemies)) Object.assign(e, { hp: 0, ko: true });
    const r = E.act(st, { slot: 0, kind: 'move', moveId: 6185, target: 'center' });
    return [r.hits.length > 0 && r.hits.every(h => h.dealt === 0), r.events.some(e => e.startsWith(mark))];
  };
  // 小剛的額外對戰（round 7）有「特殊攻擊傷害０」的規則
  assert.deepStrictEqual([go(1, {}), go(7, { zeroDamageHit: true }), go(7, { zeroDamageHit: false })], [[false, true], [true, true], [true, false]]);
  assert.deepStrictEqual(go(1, {}, true)[1], false, '對手已經全倒');
});

t('傷害貫通攻擊、場地貫通攻擊：每個拍組都有編碼，場地貫通只綁那一招', () => {
  const fs = require('fs'), dir = path.join(__dirname, '..', 'data', 'pairs'), bad = [];
  let passive = 0, field = 0;
  for (const f of fs.readdirSync(dir).filter(x => /^\d+\.js$/.test(x))) {
    const pair = require(path.join(dir, f));
    const moves = [...pair.moves, ...(pair.formMoves || []), ...(pair.learnable || []), pair.sync, pair.max, pair.teraMove,
      ...Object.values(pair.forms || {}).map(x => x.sync)].filter(Boolean);
    const walk = o => {
      if (!o || typeof o !== 'object') return;
      if (typeof o.desc === 'string' && o.desc.includes('無視對手可減輕傷害的被動技能')) {
        passive++;
        if (!(o.ignoreFoePassiveDR || o.effect?.ignoreFoePassiveDR)) bad.push(`${pair.short} ${o.name}：沒有 ignoreFoePassiveDR`);
      }
      if (typeof o.desc === 'string' && o.desc.includes('攻擊時不會因對手場地的效果而減輕傷害')) {
        field++;
        if (!o.effect?.ignoreFoeFieldDR || o.encoded !== true) bad.push(`${pair.short} ${o.name}：沒有 ignoreFoeFieldDR`);
        // 「招式名：場地貫通攻擊」：moveId 要指到同名的招式
        if (o.name.includes('：') && !moves.some(m => m.id === o.moveId && m.name === o.name.split('：')[0])) bad.push(`${pair.short} ${o.name}：moveId ${o.moveId} 不是這一招`);
      }
      Object.values(o).forEach(walk);
    };
    walk(pair);
  }
  assert.deepStrictEqual(bad, []);
  // 2026-12：被動「傷害貫通攻擊」9 個、複合被動 3 個（鬥也（冠軍）、剛石（2026春季）、青木）、招式 17 個；場地貫通 2 格。以後新增拍組只會更多
  assert.ok(passive >= 29 && field >= 2, `${passive} ${field}`);
  // 莎莉娜（2021春季）：娜姿第 3 輪，勾了石盤的月亮之力不再 ×2/3
  const id = '10130400000';
  const moon = grid => {
    const st = E.createBattle({ gym: G, leader: 'sabrina', round: 3, tickets: 3, team: [{ pairId: id, level: 150, moveLevel: 5, grid }, null, null], pairs: { [id]: realPair(id) } });
    return E.calcDamage(st, st.units[0], realPair(id).moves.find(m => m.id === 585), 'center', { forceCrit: false }).max;
  };
  const on = moon(cellsOf(id, '月亮之力：場地貫通攻擊')), off = moon([]);
  assert.ok(Math.abs(on / off - 1.5) < 0.02, `${on}/${off}`);
});

t('劈瓦解除對手場地減傷、妨害機率提升石盤：資料都有編碼', () => {
  const fs = require('fs'), dir = path.join(__dirname, '..', 'data', 'pairs'), bad = [];
  let clears = 0, chance = 0;
  for (const f of fs.readdirSync(dir).filter(x => /^\d+\.js$/.test(x))) {
    const pair = require(path.join(dir, f));
    const walk = o => {
      if (!o || typeof o !== 'object') return;
      if (typeof o.desc === 'string' && o.desc.includes('解除對手場地的減輕物理傷害狀態和減輕特殊傷害狀態')) {
        clears++;
        const fields = (o.onHit || []).filter(e => e.op === 'clearField').flatMap(e => e.fields);
        if (!fields.includes('oppPhysDR') || !fields.includes('oppSpecDR')) bad.push(`${pair.short} ${o.name}：onHit 沒有 clearField oppPhysDR／oppSpecDR`);
      }
      // 引擎會套用 statusChanceMultiplier，石盤不能標成「不影響傷害」（encoded: false）
      if (o.cell && o.effect?.statusChanceMultiplier) {
        chance++;
        if (o.encoded === false) bad.push(`${pair.short} ${o.name}：encoded 是 false`);
      }
      Object.values(o).forEach(walk);
    };
    walk(pair);
  }
  assert.deepStrictEqual(bad, []);
  // 2026-12：劈瓦 2 個（鬥子（2022夏季）、阿修（學院））；妨害機率提升類石盤 118 格
  assert.ok(clears >= 2 && chance >= 118, `${clears} ${chance}`);
  // 鬥子（2022夏季）：娜姿第 3 輪，第二次劈瓦不再 ×2/3
  const id = '10004410000';
  const steps = E.simulate({ gym: G, leader: 'sabrina', round: 3, tickets: 3, team: [{ pairId: id, level: 150, moveLevel: 5 }, null, null], pairs: { [id]: realPair(id) }, config: { foeActs: false } },
    [280, 280].map(moveId => ({ slot: 0, kind: 'move', moveId, target: 'center' }))).steps;
  const [a, b] = steps.map(s => s.hits[0].d.noCrit.max);
  assert.ok(Math.abs(b / a - 1.5) < 0.02, `${b}/${a}`);
});

// ───── 禁止替換、無法閃避 ─────
const pinMove = (id, kinds, who = 'opps', extra) => Object.assign({ id, name: `招式${id}`, group: 'move', type: 'fighting', cat: 'phys', power: 10, acc: 100, gauge: 1, target: 'opp1',
  onHit: kinds.map(kind => ({ op: 'status', who, kind })) }, extra || {});
const pinBattle = (moves, passives = [], config) => battle(testPair(scaleMove, { moves: [scaleMove, ...moves], passives, sync: scaleSync }), { config: { foeActs: false, ...config } });
const use = (st, moveId, extra) => E.act(st, { slot: 0, kind: 'move', moveId, target: 'center', ...extra });
const condPower = c => ({ name: '條件威力', power: [{ scope: 'move', value: 0.5, cond: c }] });
const landed = r => r.hits.filter(x => x.d.zero !== '沒命中').length;   // 標了沒命中的攻擊：沒打中的對象記一筆「沒命中」
const FOREVER = () => ({ until: Infinity, acts: Infinity });

t('禁止替換、無法閃避：另外記在 states，不算異常／妨害（規則「異常／妨害無效」和解除後的無效時間擋不住，規則 B／B80、targetStatus、不指名的 enemyStatus 都看不到）', () => {
  const PIN = pinMove(61, ['restrained', 'noEvade']);
  const ratio = c => {
    const st = pinBattle([PIN], [condPower(c)]);
    const before = scalePower(st);
    st.rules = new Set(['I']);
    for (const e of Object.values(st.enemies)) e.nullUntil = Infinity;
    use(st, 61);
    assert.deepStrictEqual(st.enemies.center.status, {});
    assert.deepStrictEqual(Object.keys(st.enemies.left.states).sort(), ['noEvade', 'restrained']);
    return scalePower(st) / before;
  };
  assert.deepStrictEqual([
    { k: 'targetStatusKind', kind: 'restrained' }, { k: 'targetStatusKind', kind: 'noEvade' }, { k: 'enemyStatus', kind: 'restrained' },
    'targetStatus', { k: 'enemyStatus' }, { k: 'targetStatusKind', kind: 'trap' },
  ].map(ratio), [1.5, 1.5, 1.5, 1, 1, 1]);
  // 規則 B：只有禁止替換和無法閃避的對手還是「未陷入異常／妨害狀態」
  const st = pinBattle([PIN]);
  st.rules = new Set(['B']);
  use(st, 61);
  assert.ok(st.enemies.center.states.restrained && st.enemies.center.states.noEvade);
  assert.strictEqual(use(st, 41).hits[0].d.zero, '規則：對手未陷入異常／妨害狀態');
  // 規則 B80：一樣照 −80% 算，陷入麻痺之後才不減
  const b80 = pinBattle([PIN]);
  b80.rules = new Set(['B80']);
  const max = () => E.calcDamage(b80, b80.units[0], scaleMove, 'center', { forceCrit: false }).max;
  const before = max();
  use(b80, 61);
  assert.strictEqual(max(), before);
  b80.enemies.center.status.paralysis = FOREVER();
  assert.ok(max() > before * 4);
});

t('命中率的提示：自己的命中率 ÷ 對象的閃避率，命中 100 的招式也算；全體招式各對手不同時寫範圍', () => {
  const st = pinBattle([pinMove(64, [], 'opps', { acc: 80 }), pinMove(65, [], 'opps', { acc: 100, target: 'oppAll' })]);
  const own = st.units[0].stages, foe = st.enemies.center.stages;
  const warn = (moveId, acc, eva) => { own.acc = acc; foe.eva = eva; return use(st, moveId).warn.filter(w => w.startsWith('命中率約')); };
  const text = odds => [`命中率約 ${odds}%（模擬當作命中）`];
  assert.deepStrictEqual([warn(64, 0, 0), warn(64, 0, 2), warn(64, 1, 1), warn(64, 0, -2)], [text(80), text(60), text(80), []]);
  assert.deepStrictEqual([warn(65, 0, 0), warn(65, 0, 3), warn(65, -1, 0), warn(65, -1, 3), warn(65, 3, 6), warn(65, -1, -2)], [[], text('67–100'), text(86), text('57–86'), text('75–100'), text('86–100')]);
});

t('命中率的提示：以對手為對象的變化招式也有，給我方的沒有', () => {
  const status = (id, target) => pinMove(id, [], 'opps', { cat: 'status', power: 0, acc: 45, target });
  const st = pinBattle([status(66, 'opp1'), status(67, 'oppAll'), status(68, 'self'), status(69, 'allyAll')]);
  st.enemies.left.stages.eva = 6;
  assert.deepStrictEqual([66, 67, 68, 69].map(id => { const r = use(st, id); return [r.acc, r.accMax, r.warn.filter(w => w.startsWith('命中率約')).length]; }), [[45, 45, 1], [23, 45, 1], [undefined, undefined, 0], [undefined, undefined, 0]]);
});

t('讓自己禁止替換：使出寶可夢招式 5 次後解除（讓自己陷入的那一招算第 1 次，蓄力也算；拍組招式、訓練家招式不算），再陷入一次重新計算；selfStatusKind 看得到，selfAilment 看不到', () => {
  const SELF = pinMove(62, ['restrained'], 'self'), CHARGE = pinMove(67, [], 'opps', { chargeUnless: 'rain' });
  const TRAINER = { id: 69, name: '訓練家招式', group: 'trainer', type: null, cat: 'status', power: 0, acc: 0, gauge: 0, target: 'allyAll' };
  const st = pinBattle([SELF, CHARGE, TRAINER], [condPower({ k: 'selfStatusKind', kind: 'restrained' }), { name: '異常', power: [{ scope: 'move', value: 0.3, cond: 'selfAilment' }] }]);
  const plain = scalePower(st);
  const left = () => st.units[0].states.restrained?.acts ?? 0;
  use(st, 62);
  assert.strictEqual(left(), 4);
  assert.strictEqual(scalePower(st) / plain, 1.5);
  assert.ok(use(st, 67).events.some(x => x.endsWith('進入等待攻擊狀態')));
  assert.strictEqual(left(), 3);
  use(st, 67);
  assert.strictEqual(left(), 2);
  st.syncCd = 0;
  E.act(st, { slot: 0, kind: 'sync', target: 'center' });
  use(st, 69);
  assert.strictEqual(left(), 2);
  use(st, 41);
  assert.strictEqual(left(), 1);
  use(st, 62);
  assert.strictEqual(left(), 4);
  const ends = [];
  for (let i = 0; i < 4; i++) ends.push(use(st, 41).events.filter(x => x.endsWith('的禁止替換解除')).length);
  assert.deepStrictEqual(ends, [0, 0, 0, 1]);
  assert.deepStrictEqual(st.units[0].states, {});
  assert.strictEqual(scalePower(st), plain);
  // 次數可以在對戰設定改
  const short = pinBattle([SELF], [], { restrainedActs: 2 });
  use(short, 62);
  assert.ok(short.units[0].states.restrained);
  use(short, 41);
  assert.deepStrictEqual(short.units[0].states, {});
});

t('對手的禁止替換：對手使出寶可夢招式 5 次後解除（道具、拍組招式、畏縮沒行動、計算頁的對手行動都不算；設定可改）', () => {
  const PIN = pinMove(63, ['restrained']);
  const count = config => {
    const st = pinBattle([PIN], [], config), c = st.enemies.center;
    use(st, 63);
    st.cfg.foeActs = true;
    let moves = 0, items = 0, notes = 0;
    for (let i = 0; i < 80 && c.states.restrained; i++) {
      const r = use(st, 41);
      for (const f of r.foeActs.filter(x => x.pos === 'center' && !x.sync)) c.moves.find(m => m.zh === f.move).cat === '訓練家招式' ? items++ : moves++;
      notes += r.events.filter(x => x === `${c.mon}的禁止替換解除`).length;
    }
    assert.strictEqual(notes, 1);
    return [moves, items > 0];
  };
  assert.deepStrictEqual(count(), [5, true]);   // 小剛的大岩蛇會用力量強化Ｇ
  assert.deepStrictEqual(count({ restrainedActs: 2 }), [2, false]);
  // 畏縮中沒有行動、計算頁加的對手行動：都不扣
  const st = pinBattle([PIN]), c = st.enemies.center;
  use(st, 63);
  for (let i = 0; i < 6; i++) E.act(st, { kind: 'foe', foe: 'center', move: c.moves[0], slot: 0 });
  c.status.flinch = FOREVER();
  st.cfg.foeActs = true;
  let skipped = 0;
  for (let i = 0; i < 10; i++) skipped += use(st, 41).events.filter(x => x === `${c.mon}畏縮中，沒有行動`).length;
  assert.ok(skipped > 0);
  assert.strictEqual(c.states.restrained.acts, 5);
});

t('無法閃避：攻擊必定命中（標了沒命中也照樣命中，全體招式每個對象分開看），變化招式也一樣；48 秒後解除，再陷入一次重新計時（設定可改）', () => {
  const ACC = pinMove(64, [], 'opps', { acc: 80 }), ALL = pinMove(65, [], 'opps', { acc: 80, target: 'oppAll' }), EYE = pinMove(66, ['noEvade'], 'target');
  const accWarn = r => r.warn.some(w => w.startsWith('命中率約'));
  const ignored = r => r.warn.filter(w => w.includes('無法閃避：「沒命中」對它不算'));
  const st = pinBattle([ACC, ALL, EYE]), c = st.enemies.center;
  assert.strictEqual(landed(use(st, 64, { miss: true })), 0);
  assert.ok(accWarn(use(st, 64)));
  const t0 = st.t;
  use(st, 66);
  const until = c.states.noEvade.until;
  assert.ok(until >= t0 + 48 && until <= st.t + 48, `${t0} ${until} ${st.t}`);
  const hit = use(st, 64, { miss: true });
  assert.strictEqual(landed(hit), 1);
  assert.ok(!accWarn(hit) && hit.acc == null);
  assert.deepStrictEqual(ignored(hit), [`${c.mon}無法閃避：「沒命中」對它不算，照樣命中`]);
  assert.deepStrictEqual(ignored(use(st, 64)), []);
  // 全體招式：只有中央無法閃避，左右照樣沒命中
  const spread = use(st, 65, { miss: true });
  assert.deepStrictEqual(spread.hits.map(x => [x.pos, x.d.zero === '沒命中']).sort(), [['center', false], ['left', true], ['right', true]]);
  assert.strictEqual(spread.acc, 80);
  use(st, 66, { target: 'left' }); use(st, 66, { target: 'right' });
  // 中央再陷入一次重新計時（不然這時已經過了 48 秒）
  const t1 = st.t;
  use(st, 66);
  assert.ok(c.states.noEvade.until >= t1 + 48 && c.states.noEvade.until > until, `${until} ${c.states.noEvade.until}`);
  assert.strictEqual(landed(use(st, 65, { miss: true })), 3);
  st.t = c.states.noEvade.until;
  assert.ok(use(st, 64).events.includes(`${c.mon}的無法閃避解除`));
  assert.strictEqual(landed(use(st, 64, { miss: true })), 0);
  // 變化招式：標了沒命中，對無法閃避的對手照樣有效（全體的也是每個對象分開看）
  const DROP = pinMove(68, [], 'opps', { cat: 'status', power: 0, acc: 80, onHit: [{ op: 'stat', who: 'target', stat: 'spd', n: -1 }] });
  const DROP_ALL = pinMove(70, [], 'opps', { cat: 'status', power: 0, acc: 80, target: 'oppAll', onHit: [{ op: 'stat', who: 'hitTargets', stat: 'spd', n: -1 }] });
  const sm = pinBattle([DROP, DROP_ALL]), spd = () => ['left', 'center', 'right'].map(p => sm.enemies[p].stages.spd || 0);
  use(sm, 68, { miss: true });
  use(sm, 70, { miss: true });
  assert.deepStrictEqual(spd(), [0, 0, 0]);
  sm.enemies.center.states.noEvade = FOREVER();
  use(sm, 68, { miss: true });
  assert.deepStrictEqual(spd(), [0, -1, 0]);
  use(sm, 70, { miss: true });
  assert.deepStrictEqual(spd(), [0, -2, 0]);
  // 秒數可以在對戰設定改
  const short = pinBattle([EYE], [], { noEvadeSec: 5 });
  const s0 = short.t;
  use(short, 66);
  assert.ok(short.enemies.center.states.noEvade.until <= short.t + 5 && short.enemies.center.states.noEvade.until >= s0 + 5);
});

t('禁止替換、無法閃避：說明寫到的招式、被動和石盤都有編碼', () => {
  const fs = require('fs'), dir = path.join(__dirname, '..', 'data', 'pairs'), bad = [];
  let n = 0;
  for (const f of fs.readdirSync(dir).filter(x => /^\d+\.js$/.test(x))) {
    const pair = require(path.join(dir, f));
    const walk = o => {
      if (!o || typeof o !== 'object') return;
      // 不支援 chance、randomKind；讓自己陷入只有禁止替換
      if (o.op === 'status' && (E.OTHER_STATES[o.kind] || (o.randomKind || []).some(k => E.OTHER_STATES[k]))
        && (o.chance != null || o.randomKind || (o.who === 'self' && o.kind !== 'restrained'))) bad.push(`${pair.short}：${JSON.stringify(o)}`);
      if (typeof o.desc === 'string') {
        const json = JSON.stringify(o);
        for (const [kind, zh] of Object.entries(E.OTHER_STATES)) if (o.desc.includes(zh)) {
          n++;
          if (!json.includes(`"${kind}"`)) bad.push(`${pair.short} ${o.name}：沒有 ${kind}`);
          if (o.cell && o.encoded !== true) bad.push(`${pair.short} ${o.name}：石盤沒有 encoded: true`);
        }
      }
      Object.values(o).forEach(walk);
    };
    walk(pair);
  }
  assert.deepStrictEqual(bad, []);
  // 2026-12：捩木（自爆磁怪）、大吾（偵探）、小陽、派帕，共 22 段說明。以後新增拍組只會更多
  assert.ok(n >= 22, String(n));
});

{
  const pairBattle = (id, slot, config) => E.createBattle({ gym: G, leader: 'blaine', round: 1, tickets: 3, team: [{ pairId: id, level: 150, moveLevel: 5, ...slot }, null, null],
    pairs: { [id]: realPair(id) }, config: { foeActs: false, gaugeStart: 6, ...config } });
  const go = (st, moveId, extra) => { st.gauge = 6; return E.act(st, { slot: 0, kind: 'move', moveId, target: 'center', ...extra }); };
  const powerUps = r => Object.fromEntries(r.hits[0].d.lines)['威力加算區'];
  const restrainedAt = st => ['left', 'center', 'right'].map(p => !!st.enemies[p].states.restrained);
  const cellOf = (id, name) => realPair(id).grid.find(c => c.name === name).cell;
  const withRestrained = (st, on) => { if (on) st.enemies.center.states.restrained = FOREVER(); return st; };

  t('捩木（自爆磁怪）工廠頭目的知識：只讓打中的對手禁止替換，之後攻擊禁止替換的對手才有全隊 +20%', () => {
    const id = '10041000001', st = pairBattle(id), m = realPair(id).moves[0].id;
    assert.ok(!powerUps(go(st, m)).includes('工廠頭目的知識'));
    assert.deepStrictEqual(restrainedAt(st), [false, true, false]);
    assert.ok(powerUps(go(st, m)).includes('工廠頭目的知識 +20%'));
    assert.ok(!powerUps(go(st, m, { target: 'left' })).includes('工廠頭目的知識'));
  });

  t('大吾（偵探）制縛之瞪眼：對手全體無法閃避和禁止替換，之後勾了沒命中的攻擊照樣命中', () => {
    const id = '10090410000', st = pairBattle(id), m = realPair(id).moves.find(x => x.cat !== 'status').id;
    assert.strictEqual(landed(go(st, m, { miss: true })), 0);
    for (const e of Object.values(st.enemies)) e.rebuff.fire = -1;   // 開放條件：對手有屬性抵抗降低的寶可夢
    go(st, 6013);
    assert.ok(['left', 'center', 'right'].every(p => st.enemies[p].states.noEvade && st.enemies[p].states.restrained));
    assert.strictEqual(landed(go(st, m, { miss: true })), 1);
  });

  t('小陽：幽境之縫影讓打中的三隻都禁止替換；攻擊特攻下降９、威力提升３、下次不消耗計量槽４ 都要對手禁止替換', () => {
    const id = '10122000002';
    const st = pairBattle(id);
    go(st, 6170);
    assert.deepStrictEqual(restrainedAt(st), [true, true, true]);
    const drops = on => { const s = withRestrained(pairBattle(id), on); go(s, 421); return [s.enemies.center.stages.atk || 0, s.enemies.center.stages.spa || 0]; };
    assert.deepStrictEqual([drops(false), drops(true)], [[0, 0], [-1, -1]]);
    const up = on => powerUps(go(withRestrained(pairBattle(id, { grid: [cellOf(id, '對手禁止替換時威力提升３')] }), on), 421));
    assert.ok(!up(false).includes('威力提升３'), up(false));
    assert.ok(up(true).includes('威力提升３ +30%'), up(true));
    const free = on => { const s = withRestrained(pairBattle(id, { grid: [1012200243] }, { chanceAssume: 'apply' }), on); s.units[0].freeNext = false; go(s, 421); return s.units[0].freeNext; };
    assert.deepStrictEqual([free(false), free(true)], [false, true]);
  });

  t('派帕：緊咬不放讓打中的對手和自己禁止替換；可以開動囉！看自己的禁止替換，多加攻擊和防禦 +2', () => {
    const id = '10317000000', first = realPair(id).moves[0].id;
    const st = pairBattle(id);
    go(st, first); go(st, 6072);
    assert.deepStrictEqual(restrainedAt(st), [false, true, false]);
    assert.ok(st.units[0].states.restrained);
    const eat = (self, foe) => {
      const s = withRestrained(pairBattle(id), foe);
      go(s, first);
      if (self) s.units[0].states.restrained = { until: Infinity, acts: 5 };
      go(s, 13170);
      return s.units[0].stages;
    };
    const plain = eat(false, false), selfOnly = eat(true, false), foeOnly = eat(false, true);
    assert.deepStrictEqual([selfOnly.atk - plain.atk, selfOnly.def - plain.def], [2, 2]);
    assert.deepStrictEqual([foeOnly.atk - plain.atk, foeOnly.def - plain.def], [0, 0]);
  });
}

// ───── 對手提高的能力：重設、奪取；對手場地的能力無法提升狀態 ─────
{
  const pbPair = (pair, slot, config) => E.createBattle({ gym: G, leader: 'blaine', round: 1, tickets: 3, team: [{ pairId: pair.id, level: 150, moveLevel: 5, ...slot }, null, null],
    pairs: { [pair.id]: pair }, config: { foeActs: false, gaugeStart: 6, ...config } });
  const pb = (id, slot, config) => pbPair(realPair(id), slot, config);
  const FOREVER_FIELD = st => { st.field.oppNoRaise = { until: Infinity }; };
  const go = (st, moveId, extra) => { st.gauge = 6; return E.act(st, { slot: 0, kind: 'move', moveId, target: 'center', ...extra }); };
  const sync = st => { st.syncCd = 0; st.gauge = 6; return E.act(st, { slot: 0, kind: 'sync', target: 'center' }); };
  const POS3 = ['left', 'center', 'right'];
  const raised = st => POS3.map(p => Object.entries(st.enemies[p].stages).filter(([, n]) => n > 0).map(([k, n]) => k + n).join(' '));
  const gain = (a, b) => Object.fromEntries(Object.keys(a.units[0].stages).map(k => [k, a.units[0].stages[k] - b.units[0].stages[k]]).filter(([, n]) => n));
  const noRaise = st => !!(st.field.oppNoRaise?.until > st.t);
  const plainSt = (id, setup, slot) => { const st = pb(id, slot); setup(st); return st; };
  const ownMove = (onUse, extra) => Object.assign({ id: 940, name: '測試招式', group: 'move', type: 'normal', cat: 'phys', power: 10, acc: 100, gauge: 1, target: 'opp1', onHit: onUse }, extra || {});

  t('寶可夢招式下降Ｇ：七組拍組的招式、石盤及機率限制', () => {
    for (const [id, cell, move, stat, n, chance] of [
      ['10020100000', 1002010031, 319, 'spd', -2, 1],
      ['10027400000', null, 319, 'spd', -2, 1],
      ['10108000000', 1010800016, 189, 'acc', -1, 0.3],
      ['10116400000', null, 204, 'atk', -2, 0.5],
      ['10116400000', null, 313, 'spd', -2, 0.5],
      ['10245400000', 1024540013, 789, 'spa', -1, 0.5],
      ['18000020521', 1800090016, 317, 'spe', -1, 0.5],
      ['18000020531', 1800091036, 249, 'def', -1, 0.5],
    ]) {
      const enabled = pb(id, { grid: cell ? [cell] : [] });
      assert.strictEqual(enabled.units[0].passives.find(p => p.spreadMoveDrop).spreadMoveDrop.chance, chance, id);
      const run = (chanceAssume, grid) => {
        const st = pb(id, { grid }, { chanceAssume });
        go(st, move);
        return POS3.map(pos => st.enemies[pos].stages[stat] ?? 0);
      };
      const grid = cell ? [cell] : [];
      assert.deepStrictEqual(run('apply', grid), [n, n, n], id);
      assert.deepStrictEqual(run('skip', grid), chance === 1 ? [n, n, n] : [0, n, 0], id);
      if (cell) assert.deepStrictEqual(run('apply', []), [0, n, 0], id);
    }
  });

  t('鬥也的金屬音必定擴及全體，不消耗擲骰，也不影響已倒下的對手', () => {
    const st = pb('10020100000', { grid: [1002010031] }, { chanceAssume: 'roll' });
    st.enemies.left.ko = true;
    const before = st.rolls;
    go(st, 319);
    assert.strictEqual(st.rolls, before);
    assert.deepStrictEqual(POS3.map(pos => st.enemies[pos].stages.spd), [0, -2, -2]);
  });

  t('下降Ｇ不擴大攻擊傷害、其他招式或不符條件的能力下降', () => {
    for (const [id, grid, move, stat] of [['10027400000', [], 430, 'spd'], ['10245400000', [1024540013], 242, 'def']]) {
      const st = pb(id, { grid }, { chanceAssume: 'apply' });
      assert.strictEqual(go(st, move).hits.length, 1);
      assert.deepStrictEqual(POS3.map(pos => st.enemies[pos].stages[stat]), [0, -1, 0]);
    }
  });

  t('北尚的下降Ｇ２只擲一次，擲泥落空及被動追加的降能力不擴及全體', () => {
    const pair = realPair('10108000000');
    const passive = { name: '測試降攻擊', triggers: [{ on: 'afterAttackHit', do: [{ op: 'stat', who: 'target', stat: 'atk', n: -1 }] }] };
    const run = (roll, miss) => {
      const st = pbPair({ ...pair, passives: [passive] }, { grid: [1010800016] }, { chanceAssume: 'roll' });
      st.rng = () => roll;
      const before = st.rolls;
      go(st, 189, { miss });
      assert.strictEqual(st.rolls - before, miss ? 0 : 1);
      assert.deepStrictEqual(POS3.map(p => st.enemies[p].stages.atk ?? 0), [0, miss ? 0 : -1, 0]);
      return POS3.map(p => st.enemies[p].stages.acc ?? 0);
    };
    assert.deepStrictEqual(run(0.29, false), [-1, -1, -1]);
    assert.deepStrictEqual(run(0.30, false), [0, -1, 0]);
    assert.deepStrictEqual(run(0.29, true), [0, 0, 0]);
  });

  t('碎岩先判定下降Ｇ，再獨立判定降防禦，逐一處理防禦下降無效', () => {
    const run = (boost, ...rolls) => {
      const pair = realPair('18000020531');
      // 隔離出招後速度提升等無關的擲骰。
      const passives = pair.passives.filter(p => boost && p.statDropChanceMultiplier);
      const st = pbPair({ ...pair, passives }, { grid: [1800091036] }, { chanceAssume: 'roll' });
      st.rng = () => { assert.ok(rolls.length); return rolls.shift(); };
      st.enemies.left.defDropImmune = true;
      assert.strictEqual(go(st, 249).hits.length, 1);
      assert.deepStrictEqual(rolls, []);
      return POS3.map(pos => st.enemies[pos].stages.def);
    };
    assert.deepStrictEqual(run(false, 0.1, 0.5), [0, 0, 0]);
    assert.deepStrictEqual(run(false, 0.5, 0.1), [0, -1, 0]);
    assert.deepStrictEqual(run(true, 0.5), [0, -1, 0]);
    assert.deepStrictEqual(run(true, 0.49), [0, -1, -1]);
  });

  t('碎岩打倒原目標後，下降Ｇ仍能降低其餘在場對手的防禦', () => {
    for (const mode of ['apply', 'skip']) {
      const st = pb('18000020531', { grid: [1800091036] }, { chanceAssume: mode });
      st.enemies.center.hp = 1;
      go(st, 249);
      assert.ok(st.enemies.center.ko);
      assert.deepStrictEqual(POS3.map(p => st.enemies[p].stages.def),
        mode === 'apply' ? [-1, 0, -1] : [0, 0, 0]);
    }
  });

  t('顛倒只反轉目標的正值，保留擊中要害率、負值和零', () => {
    const st = pb('10004410000');
    const stages = st.enemies.center.stages;
    Object.assign(stages, { atk: 6, def: -2, eva: 3, acc: 1, crit: 2 });
    st.enemies.left.stages.atk = 2;
    const expected = { ...stages, atk: -6, eva: -3, acc: -1 };
    go(st, 576);
    assert.deepStrictEqual(stages, expected);
    assert.strictEqual(st.enemies.left.stages.atk, 2);
  });

  t('杜娟每次拍組招式後反轉對手全體提高的能力', () => {
    const st = pb('10044400000');
    for (const n of [2, 4]) {
      for (const pos of POS3) st.enemies[pos].stages.spd = n;
      sync(st);
      assert.deepStrictEqual(POS3.map(pos => st.enemies[pos].stages.spd), [-n, -n, -n]);
    }
  });

  t('杜娟本次拍組招式仍受對手防禦加成影響，傷害結算後才反轉', () => {
    const st = pb('10044400000');
    st.enemies.center.stages.def = 2;
    const centerDamage = battle => sync(battle).hits.find(h => h.pos === 'center').d.avg;
    assert.ok(centerDamage(st) < centerDamage(pb('10044400000')));
    assert.strictEqual(st.enemies.center.stages.def, -2);
  });

  t('聖劍、白光・聖劍、超旋風ＤＤ金勾臂只忽略正防禦，實際階段不變', () => {
    for (const [id, mid] of [['10102900000', 533], ['18000020531', 533], ['10102900000', 6063], ['10098000002', 6195]]) {
      const st = pb(id), move = realPair(id).moves.find(m => m.id === mid);
      const damage = (def, mv = move) => {
        st.enemies.center.stages.def = def;
        const d = E.calcDamage(st, st.units[0], mv, 'center', { forceCrit: false });
        assert.strictEqual(st.enemies.center.stages.def, def);
        return d.avg;
      };
      const neutral = damage(0);
      for (let n = 1; n <= 6; n++) assert.strictEqual(damage(n), neutral, id + "/" + mid + " def +" + n);
      assert.ok(damage(-4) > neutral, id);
      assert.ok(damage(4, { ...move, ignoreRaisedDefense: false }) < neutral, id);
    }
  });

  t('黑霧、清除之煙：對手提高的能力回到 0，降低的不變；清除之煙打中之後才重設，只重設打到的那一隻', () => {
    const st = pb('10091000003');
    Object.assign(st.enemies.left.stages, { atk: 2, spd: -1 });
    Object.assign(st.enemies.center.stages, { def: 3, eva: 1 });
    Object.assign(st.enemies.right.stages, { spa: 1 });
    const r = go(st, 114);
    assert.deepStrictEqual(raised(st), ['', '', '']);
    assert.deepStrictEqual([st.enemies.left.stages.spd, st.enemies.center.stages.def], [-1, 0]);
    assert.ok(r.events.some(x => /提高的能力回到初始狀態（防禦、閃避率）/.test(x)), r.events.join('\n'));
    const blocked = pb('10091000003');
    FOREVER_FIELD(blocked);
    blocked.enemies.center.stages.atk = 2;
    go(blocked, 114);
    assert.strictEqual(blocked.enemies.center.stages.atk, 0);   // 能力無法提升狀態時照樣重設
    for (const id of ['10143000000', '10282000000']) {
      const smog = spd => { const s = pb(id); s.enemies.center.stages.spd = spd; s.enemies.left.stages.spd = spd; return [s, go(s, 499).hits[0].d.avg]; };
      const [s, up] = smog(2), [, flat] = smog(0);
      assert.ok(up < flat, `${id} 這一招還吃得到特防 +2：${up} / ${flat}`);
      assert.deepStrictEqual([s.enemies.center.stages.spd, s.enemies.left.stages.spd], [0, 2], id);
    }
  });

  t('暗影偷盜：打之前奪走目標提高的能力（加到自己身上，最多 +6），這一招就算得到；沒命中時不奪', () => {
    const id = '10012100000';
    const steal = (stages, extra, setup, pair = realPair(id)) => { const s = pbPair(pair); setup?.(s); Object.assign(s.enemies.center.stages, stages); s.enemies.left.stages.atk = 2; return [s, go(s, 672, extra)]; };
    const [s, r] = steal({ atk: 2, def: 1, spe: 1 }), [p, rp] = steal({});
    assert.deepStrictEqual(gain(s, p), { atk: 2, def: 1, spe: 1 });
    assert.deepStrictEqual(raised(s), ['atk2', '', '']);
    assert.ok(r.hits[0].d.avg > rp.hits[0].d.avg * 1.3, `${r.hits[0].d.avg} / ${rp.hits[0].d.avg}`);   // 攻擊 +2、對手防禦 +1 已經回到 0
    assert.ok(r.events.some(x => /奪走烈焰馬提高的能力（.*攻擊\+2/.test(x)), r.events.join('\n'));
    const [low] = steal({ atk: 2, spe: -2 });
    assert.deepStrictEqual([gain(low, p), low.enemies.center.stages.spe], [{ atk: 2 }, -2]);   // 降低的能力不奪、也不回到 0
    const [m] = steal({ atk: 2 }, { miss: true }), [mp] = steal({}, { miss: true });
    assert.deepStrictEqual([gain(m, mp), m.enemies.center.stages.atk], [{}, 2]);
    const cap = pb(id);
    cap.units[0].stages.atk = 5; cap.enemies.center.stages.atk = 3;
    go(cap, 672);
    assert.deepStrictEqual([cap.units[0].stages.atk, cap.enemies.center.stages.atk], [6, 0]);
    // 能力無法提升狀態時照樣奪（擋的是對手的提高，不是我方的）
    const [f] = steal({ atk: 2 }, undefined, FOREVER_FIELD), [fp] = steal({}, undefined, FOREVER_FIELD);
    assert.deepStrictEqual(gain(f, fp), { atk: 2 });
    // 奪來的不算一般的能力提高：「提高的階段變成２倍」不加倍（照 PasioNavi）
    const doubler = { ...realPair(id), passives: [...realPair(id).passives, { id: 1, name: '提高的階段變成２倍', doublesOwnRaises: true }] };
    const [d] = steal({ atk: 2 }, undefined, undefined, doubler), [dp] = steal({}, undefined, undefined, doubler);
    assert.ok(d.units[0].passives.some(x => x.doublesOwnRaises));
    assert.deepStrictEqual(gain(d, dp), { atk: 2 });
  });

  t('搶奪、天星吸取之吻：奪走目標提高的能力；天星吸取之吻打中之後才奪，這一招還吃得到對手的特防', () => {
    for (const id of ['10048800001', '10066010000']) {
      const s = plainSt(id, x => { Object.assign(x.enemies.center.stages, { spa: 2, spd: 1 }); x.enemies.left.stages.atk = 1; }), p = pb(id);
      go(s, 289); go(p, 289);
      assert.deepStrictEqual([gain(s, p), raised(s)], [{ spa: 2, spd: 1 }, ['atk1', '', '']], id);   // 只奪目標的
    }
    // 開放條件：先使出一次招式
    const kiss = spd => { const s = pb('10293000000'); go(s, realPair('10293000000').moves[0].id); s.enemies.center.stages.spd = spd; s.enemies.left.stages.atk = 1; return [s, go(s, 6034)]; };
    const [s, r] = kiss(2), [p, rp] = kiss(0);
    assert.ok(r.hits[0].d.avg < rp.hits[0].d.avg, `${r.hits[0].d.avg} / ${rp.hits[0].d.avg}`);
    assert.deepStrictEqual([gain(s, p), s.enemies.center.stages.spd, s.enemies.left.stages.atk], [{ spd: 2 }, p.enemies.center.stages.spd, 1]);
  });

  t('強奪之暗襲要害：打之前奪走每個對手提高的能力（加總），再讓對手場地能力無法提升；石盤延長 30 秒', () => {
    const id = '10129400000';
    const run = (stages, grid) => {
      const s = pb(id, { grid });
      for (const e of Object.values(s.enemies)) e.rebuff.dark = -1;   // 開放條件
      for (const [pos, o] of Object.entries(stages)) Object.assign(s.enemies[pos].stages, o);
      return [s, go(s, 6014)];
    };
    const [s, r] = run({ left: { atk: 2 }, center: { atk: 1, def: 2 }, right: { spa: 2 } }), [p] = run({});
    assert.deepStrictEqual(gain(s, p), { atk: 3, def: 2, spa: 2 });
    assert.deepStrictEqual(raised(s), ['', '', '']);
    assert.ok(noRaise(s));
    assert.ok(r.events.some(x => x.includes('對手場地變成能力無法提升狀態（50 秒）')), r.events.join('\n'));
    const [, longer] = run({}, [1012940032]);
    assert.ok(longer.events.some(x => x.includes('對手場地變成能力無法提升狀態（80 秒）')), longer.events.join('\n'));
    // 持續時間照設定「領域／天氣／場地／鬥陣的持續秒數」
    const short = pb(id, { grid: [] }, { fieldSec: 20 });
    for (const e of Object.values(short.enemies)) e.rebuff.dark = -1;
    assert.ok(go(short, 6014).events.some(x => x.includes('對手場地變成能力無法提升狀態（20 秒）')));
  });

  t('能力無法提升：對手的能力不會提高（對手的強化Ｇ、我方給對手的提高），降低照常；時間到就結束', () => {
    const st = hitTeam('brock', [], { foeActs: false });
    const of = zh => G.leaders.find(l => l.key === 'brock').npcs.left.moves.find(m => m.zh === zh);
    st.field.oppNoRaise = { until: st.t + 5 };
    const r = E.act(st, { kind: 'foe', foe: 'left', slot: 0, move: of('防禦強化Ｇ') });
    assert.deepStrictEqual(POS3.map(p => st.enemies[p].stages.def), [0, 0, 0]);
    assert.ok(r.events.concat(r.warn).join('\n').includes('能力無法提升'), r.events.join('\n'));
    const mine = n => { const s = battle(testPair(ownMove([{ op: 'stat', who: 'target', stat: 'atk', n }])), { config: { foeActs: false } }); s.field.oppNoRaise = { until: Infinity }; const x = E.act(s, { slot: 0, kind: 'move', moveId: 940, target: 'center' }); return [s.enemies.center.stages.atk || 0, x.events.join('\n')]; };
    const [up, upLog] = mine(1);
    assert.deepStrictEqual([up, mine(-1)[0]], [0, -1]);
    assert.match(upLog, /對手場地處於能力無法提升狀態，對手攻擊沒有提高/);
    // 我方自己的提高不受影響
    const own = battle(testPair(ownMove([{ op: 'stat', who: 'self', stat: 'atk', n: 1 }])), { config: { foeActs: false } });
    FOREVER_FIELD(own);
    E.act(own, { slot: 0, kind: 'move', moveId: 940, target: 'center' });
    assert.strictEqual(own.units[0].stages.atk, 1);
    st.t += 5;   // 時間到了：對手馬上就能提高，我方下一次行動時寫「結束了」
    E.act(st, { kind: 'foe', foe: 'left', slot: 0, move: of('防禦強化Ｇ') });
    assert.deepStrictEqual(POS3.map(p => st.enemies[p].stages.def), [2, 2, 2]);
    const end = E.act(st, { slot: 0, kind: 'move', moveId: 900, target: 'center' });
    assert.ok(end.events.includes('對手場地的能力無法提升狀態結束了'), end.events.join('\n'));
    assert.strictEqual(st.field.oppNoRaise, null);
  });

  t('能力無法提升：再設定一次時留下剩餘時間較長的那一個', () => {
    const run = (left, t0) => {
      const s = battle(testPair(ownMove(undefined, { cat: 'status', power: 0, acc: 0, onHit: undefined, onUse: [{ op: 'noRaiseField' }] })), { config: { foeActs: false } });
      if (t0 != null) s.t = t0;
      if (left != null) s.field.oppNoRaise = { until: s.t + left };
      const before = s.t;
      E.act(s, { slot: 0, kind: 'move', moveId: 940, target: 'center' });
      return s.field.oppNoRaise.until - before;
    };
    assert.deepStrictEqual([run(500), run(1), run(null)], [500, 50, 50]);
    assert.deepStrictEqual([run(60, 100), run(1, 100)], [60, 50]);   // 開戰一段時間之後也一樣
  });

  t('能力無法提升：上場時（阿爾套裝N）、首次拍組招式（杜娟、阿爾套裝N 石盤、可爾妮超覺醒）、首次攻擊成功（可爾妮石盤）、搶奪（鎯琊石盤）、訓練家招式（哈奇酷俠石盤）', () => {
    assert.ok(noRaise(pb('10089900000')));
    const bySync = (id, slot) => { const s = pb(id, slot); s.field.oppNoRaise = null; const before = noRaise(s); sync(s); return [before, noRaise(s)]; };
    for (const [id, slot] of [['10044400000', { grid: [1004440025] }], ['10089900000', { grid: [1800100178] }], ['10012100000', { sa: 5 }]]) {
      assert.deepStrictEqual(bySync(id, slot), [false, true], id);
    }
    assert.deepStrictEqual(bySync('10044400000', { grid: [] }), [false, false]);
    assert.deepStrictEqual(bySync('10012100000', { sa: 0 }), [false, false]);
    // 「首次」：狀態結束後，第二次拍組招式不會再設定
    for (const [id, slot] of [['10044400000', { grid: [1004440025] }], ['10089900000', { grid: [1800100178] }], ['10012100000', { sa: 5 }]]) {
      const s = pb(id, slot);
      sync(s); s.field.oppNoRaise = null; sync(s);
      assert.strictEqual(s.field.oppNoRaise, null, id);
    }
    const byMove = (id, grid, moveId, kind = 'move') => { const s = pb(id, { grid }); s.gauge = 6; E.act(s, { slot: 0, kind, moveId, target: 'center' }); return noRaise(s); };
    assert.deepStrictEqual([byMove('10012100000', [1001210049], 325), byMove('10012100000', [], 325)], [true, false]);
    // 可爾妮石盤：要攻擊成功（標了沒命中的暗影偷盜不算），而且只有第一次
    const korrina = pb('10012100000', { grid: [1001210049] });
    go(korrina, 672, { miss: true });
    assert.ok(!noRaise(korrina));
    go(korrina, 325); korrina.field.oppNoRaise = null; go(korrina, 325);
    assert.strictEqual(korrina.field.oppNoRaise, null);
    assert.deepStrictEqual([byMove('10066010000', [1006601049], 289), byMove('10066010000', [1006601049], 593), byMove('10066010000', [], 289)], [true, false, false]);
    assert.deepStrictEqual([byMove('10301000000', [1030100024], 13010, 'trainer'), byMove('10301000000', [], 13010, 'trainer')], [true, false]);
  });

  t('賽寶利「高雅的冷笑話」：冰雹被ＥＸ天氣擋下時仍由能力下降防禦觸發，兩者成功時只算一次', () => {
    for (const blocked of [false, true]) {
      const st = fxBattle('10273000000', { grid: [1027300011] });
      st.field.circles.galar_phys = { key: 'galar_phys', tag: '伽勒爾', cat: 'phys', level: 1, until: Infinity };
      if (blocked) st.field.weather = { key: 'sunny', ex: true, until: Infinity };
      const u = st.units[0];
      u.freeNext = false;
      const before = u.upNext.spec;
      const { events } = go(st, 6067);
      const grants = events.filter(e => e.includes('自身引發全體或我方場地時下次不消耗計量槽９') && e.includes('下次計量槽消耗０'));
      assert.strictEqual(grants.length, 1, blocked ? '冰雹被擋下' : '冰雹與能力下降防禦同時生效');
      assert.strictEqual(st.field.weather.key, blocked ? 'sunny' : 'hail');
      assert(st.field.statGuard.until > st.t);
      assert(u.freeNext);
      assert.strictEqual(u.upNext.spec - before, 1);
    }
  });

  t('銀白白霧、高雅的冷笑話：對手場地能力無法提升；銀白白霧也讓對手全體提高的能力回到初始狀態', () => {
    const fog = pb('10255000001');
    for (const p of POS3) fog.enemies[p].stages.def = 2;
    go(fog, 6137);
    assert.deepStrictEqual([raised(fog), noRaise(fog)], [['', '', ''], true]);
    const joke = pb('10273000000');
    joke.field.circles.galar_phys = { key: 'galar_phys', name: '伽勒爾鬥陣（物理）', cat: 'phys', tag: '伽勒爾', level: 1, until: Infinity };   // 開放條件
    joke.enemies.center.stages.atk = 2;
    go(joke, 6067);
    assert.deepStrictEqual([raised(joke), noRaise(joke)], [['', 'atk2', ''], true]);
  });

  t('三組隊伍：奪來的能力只給使出招式的那一對；隊友的拍組招式不算「自己首次使出拍組招式」', () => {
    const lv = pairId => ({ pairId, level: 150, moveLevel: 5 });
    const team = (slots, setup) => {
      const s = E.createBattle({ gym: G, leader: 'blaine', round: 1, tickets: 3, team: slots, pairs: Object.fromEntries(slots.filter(Boolean).map(x => [x.pairId, realPair(x.pairId)])), config: { foeActs: false, gaugeStart: 6 } });
      setup?.(s);
      return s;
    };
    const trio = [lv('10091000003'), lv('10012100000'), lv('10143000000')];
    const s = team(trio, x => { x.enemies.center.stages.atk = 2; }), p = team(trio);
    for (const x of [s, p]) { x.gauge = 6; E.act(x, { slot: 1, kind: 'move', moveId: 672, target: 'center' }); }
    assert.deepStrictEqual(s.units.map((u, i) => u.stages.atk - p.units[i].stages.atk), [0, 2, 0]);
    const dusk = team([{ ...lv('10044400000'), grid: [1004440025] }, lv('10091000003'), null]);
    dusk.syncCd = 0; dusk.gauge = 6;
    E.act(dusk, { slot: 1, kind: 'sync', target: 'center' });
    assert.ok(!noRaise(dusk));
    dusk.syncCd = 0; dusk.gauge = 6;
    E.act(dusk, { slot: 0, kind: 'sync', target: 'center' });
    assert.ok(noRaise(dusk));
  });

  t('清除之煙打中後才重設，之後才看「攻擊能力非提升的對手時」：拉姆達的石盤在重設之後發動（推測）', () => {
    const run = spd => { const s = pb('10143000000', { grid: [1014300036] }, { chanceAssume: 'apply' }); s.enemies.center.stages.spd = spd; go(s, 499); return s.units[0].freeNext; };
    assert.deepStrictEqual([run(0), run(2)], [true, true]);
  });

  t('對手提高的能力、能力無法提升：說明寫到的招式、被動和石盤都有編碼', () => {
    const fs = require('fs'), dir = path.join(__dirname, '..', 'data', 'pairs');
    const RULES = [
      [/讓對手場地變成能力無法提升狀態/, o => o.op === 'noRaiseField'],
      [/讓對手(全體拍組)?提高的能力回到初始狀態/, o => o.op === 'resetRaises'],
      [/並讓對手的能力回到初始狀態/, o => o.op === 'stealRaises'],
      [/能力無法提升狀態的持續時間/, o => o.field === 'oppNoRaise' && o.sec > 0],
    ];
    const seen = RULES.map(() => 0), miss = [];
    for (const f of fs.readdirSync(dir).filter(n => /^\d+\.js$/.test(n))) {
      const pair = require(path.join(dir, f));
      for (const x of [...pair.moves, ...(pair.formMoves || []), ...pair.passives, pair.saPassive, ...(pair.grid || [])].filter(Boolean)) {
        RULES.forEach(([re, has], i) => {
          if (!re.test(x.desc || '')) return;
          seen[i]++;
          if (!deepHas(x, has)) miss.push(`${pair.short} ${x.name}`);
        });
        // 「…後攻擊」：傷害之前就奪走
        if (/並讓對手的能力回到初始狀態後攻擊/.test(x.desc || '') && !deepHas(x.beforeHit, o => o.op === 'stealRaises')) miss.push(`${pair.short} ${x.name}（beforeHit）`);
      }
    }
    assert.deepStrictEqual(miss, []);
    assert.deepStrictEqual(seen, [10, 4, 5, 1]);
  });
}

// ───── 沒指定哪一招的招式次數回復：有次數限制的招式全部各回復 n 次（PasioNavi 的做法） ─────
{
  const spent = (st, uses) => Object.assign(st.units[0].uses, uses);
  const usesOf = (st, ids) => ids.map(id => st.units[0].uses[id] || 0);
  const sync = (st, slot = 0) => { st.syncCd = 0; return E.act(st, { slot, kind: 'sync', target: 'center' }); };
  const withCell = (id, name, config) => tough(fxBattle(id, { grid: cellsOf(id, name), config }));

  t('招式次數回復沒寫哪一招：寶可夢招式、道具、同步招式、訓練家招式各回復 1 次，沒用過的不變，「首次」只有一次', () => {
    // 牡丹：特防強化Ｇ（道具 2 次）、天星吸取之吻（同步招式 2 次）、打得你布布叫！（訓練家招式 1 次）
    const st = withCell('10293000000', '首次拍組招式後招式次數回復１');
    spent(st, { 19041: 2, 6034: 1 });
    const r = sync(st);
    assert.deepStrictEqual(usesOf(st, [19041, 6034, 12930]), [1, 0, 0]);
    assert.ok(!r.events.some(x => x.includes('打得你布布叫！的使用次數回復')), r.events.join('；'));
    spent(st, { 19041: 2 });
    sync(st);
    assert.deepStrictEqual(usesOf(st, [19041]), [2]);
    const winona = withCell('10016420000', '首次拍組招式後招式次數回復１');   // 風露（2025夏季）：大晴天（寶可夢招式 2 次）
    spent(winona, { 241: 2 });
    sync(winona);
    assert.deepStrictEqual(usesOf(winona, [241]), [1]);
  });

  t('招式次數回復沒寫哪一招：極巨化、隊友的拍組招式、首次訓練家招式、ＨＰ減半、擊中要害、寶可夢出招也會觸發', () => {
    const red = tough(fxBattle('10000800000'));   // 超極巨資源再生
    spent(red, { 19001: 2, 10008: 1 });
    maxMove(red);
    assert.deepStrictEqual(usesOf(red, [19001, 10008]), [1, 0]);
    const piers = squad(['10246900000', '10090000000']);   // 舞姿的教誨：隊友的拍組招式也算，冰冷視線・脅也回復
    spent(piers, { 6012: 1, 12469: 2 });
    sync(piers, 1);
    assert.deepStrictEqual(usesOf(piers, [6012, 12469]), [0, 1]);
    const arven = withCell('10357100000', '首次訓練家招式後招式次數回復１');   // 道具也算訓練家使出的招式，只有第一次
    spent(arven, { 6215: 1 });
    trainerMove(arven, 8225);
    trainerMove(arven, 13571);
    assert.deepStrictEqual(usesOf(arven, [6215, 8225, 13571]), [0, 0, 1]);
    const lisia = withCell('10028400000', 'ＨＰ減半時招式次數回復至多一次９');
    spent(lisia, { 19021: 2, 10284: 1 });
    E.setAllyHp(lisia, lisia.units[0], 50);
    E.setAllyHp(lisia, lisia.units[0], 100);
    spent(lisia, { 10284: 1 });
    E.setAllyHp(lisia, lisia.units[0], 40);
    assert.deepStrictEqual(usesOf(lisia, [19021, 10284]), [1, 1]);
    const crit = on => { const st = tough(fxBattle('10243400000', { config: { critAssume: on ? 'hit' : 'miss' } })); spent(st, { 12434: 1 }); useMove(st, 399); return usesOf(st, [12434])[0]; };
    assert.deepStrictEqual([crit(true), crit(false)], [0, 1]);   // 小優（2021夏季）：擊中要害時
    const marnie = assume => { const st = withCell('10245000000', '寶可夢出招後招式次數回復２', { chanceAssume: assume }); spent(st, { 12450: 2 }); useMove(st, 84); return usesOf(st, [12450])[0]; };
    assert.deepStrictEqual([marnie('apply'), marnie('skip')], [1, 2]);   // 30%
  });

  t('寶可夢的招式次數回復（鬥子）：守住、顛倒各回復，訓練家招式不回復，對戰中只有一次', () => {
    const st = withCell('10004410000', '拍組招式後寶可夢招式次數回復至多一次９');
    spent(st, { 182: 1, 576: 2, 10049: 1 });
    sync(st);
    assert.deepStrictEqual(usesOf(st, [182, 576, 10049]), [0, 1, 1]);
    spent(st, { 576: 2 });
    sync(st);
    assert.deepStrictEqual(usesOf(st, [576]), [2]);
  });

  t('有快攻效果的招式次數回復：飛翔、彈跳、暗影潛襲、潛靈奇襲（Move 表 tags 含 bit 4）', () => {
    const left = (id, name, quick, act, config) => { const st = withCell(id, name, config); spent(st, { [quick]: 3 }); act(st); return usesOf(st, [quick])[0]; };
    assert.deepStrictEqual([left('10106400000', '拍組招式後快攻次數回復３', 19, sync), left('10243810000', '拍組招式後快攻次數回復３', 340, sync)], [0, 0]);
    const once = withCell('10106400000', '拍組招式後快攻次數回復３');   // 只用過 1 次：回復 3 次也只回到 0，不會變成多出次數
    spent(once, { 19: 1 });
    sync(once);
    assert.deepStrictEqual(usesOf(once, [19]), [0]);
    assert.deepStrictEqual([['10204000000', 19], ['10091200000', 467], ['10111400000', 340]].map(([id, q]) => left(id, '拍組招式後快攻次數回復１', q, sync)), [2, 2, 2]);
    assert.strictEqual(left('10049400000', '危機時快攻次數回復至多一次９', 566, st => E.setAllyHp(st, st.units[0], 30)), 2);
    // 夜妮的被動「攻擊時快攻次數回復３」：使出招式攻擊成功時 40%
    const yeni = assume => { const st = tough(fxBattle('10204000000', { config: { chanceAssume: assume } })); spent(st, { 19: 3 }); useMove(st, 523); return usesOf(st, [19])[0]; };
    assert.deepStrictEqual([yeni('apply'), yeni('skip')], [2, 3]);
  });

  t('招式次數回復：說明沒寫哪一招的全部回復；寶可夢的招式只回復有次數的寶可夢招式（不含道具、同步招式）', () => {
    const fs = require('fs'), dir = path.join(__dirname, '..', 'data', 'pairs'), bad = [];
    let all = 0, poke = 0;
    for (const f of fs.readdirSync(dir).filter(n => /^\d+\.js$/.test(n))) {
      const pair = require(path.join(dir, f));
      for (const x of [...pair.moves, ...pair.passives, pair.saPassive, pair.max, ...(pair.grid || [])].filter(Boolean)) {
        const restores = [];
        deepHas(x, o => { if (o.op === 'restoreUse') restores.push(o); return false; });
        if (/幫自己的招式的使用次數回復/.test(x.desc || '')) {
          all++;
          if (!restores.some(o => o.moveId == null)) bad.push(`${pair.short} ${x.name}`);
        }
        if (/幫自己的寶可夢的招式的使用次數回復/.test(x.desc || '')) {
          poke++;
          const want = pair.moves.filter(m => m.uses > 0 && m.group === 'move').map(m => m.id).sort().join();
          const got = [...new Set(restores.map(o => o.moveId))].sort().join();
          if (got !== want) bad.push(`${pair.short} ${x.name}：${got} ≠ ${want}`);
        }
      }
    }
    assert.deepStrictEqual(bad, []);
    assert.deepStrictEqual([all, poke], [36, 3]);
  });

  t('招式次數回復：說明寫的時機、機率、次數和編碼一致', () => {
    const fs = require('fs'), dir = path.join(__dirname, '..', 'data', 'pairs'), bad = [];
    const num = s => Number(s.replace(/[０-９]/g, c => c.charCodeAt(0) - 0xFF10));
    // 說明的時機 → 要有的觸發（first／firstForTrigger 沒寫就必須沒有）；用第一個符合的
    const WHEN = [
      [/^首次使出拍組招式時/, [{ on: 'afterSync', first: true }]],
      [/^使出拍組招式後.*僅會發揮１次/, [{ on: 'afterSync', first: true }]],
      [/^使出拍組招式後/, [{ on: 'afterSync' }]],
      [/^我方隊伍使出拍組招式後/, [{ on: 'teamSync' }]],
      [/^在寶可夢使出招式時/, [{ on: 'afterMove' }]],
      [/^招式成功時/, [{ on: 'afterMoveOrTrainer' }]],   // 訓練家招式和道具也算
      [/使出招式攻擊成功時/, [{ on: 'afterAttackHit' }]],
      [/^擊中對手要害時/, [{ on: 'afterAttackHit', if: 'crit' }, { on: 'afterSync', if: 'crit' }]],
      [/^在訓練家首次使出招式時/, [{ on: 'afterTrainer', firstForTrigger: true }]],
      [/^在自己的ＨＰ剩下一半以下時.*僅會發揮１次/, [{ on: 'firstHalfHp' }]],
      [/^陷入危機時.*僅會發揮１次/, [{ on: 'firstPinch' }]],
      [/^當自己使出「驅勁能量」或我方將天氣變成日照強烈時/, [{ on: 'afterTrainer' }, { on: 'teamSetWeather' }]],
      [/^幫自己/, [{ on: 'onHit' }]],   // 極巨招式
    ];
    let seen = 0;
    for (const f of fs.readdirSync(dir).filter(n => /^\d+\.js$/.test(n))) {
      const pair = require(path.join(dir, f));
      for (const x of [...pair.moves, ...pair.passives, pair.saPassive, pair.max, ...(pair.grid || [])].filter(Boolean)) {
        const lines = (x.desc || '').split('。').reduce((a, s) => (s.startsWith('此效果') ? (a[a.length - 1] += s) : a.push(s), a), [])
          .filter(s => /幫自己(的|的寶可夢的|有快攻效果的)招式的使用次數回復/.test(s));
        if (!lines.length) continue;
        const restoring = t => deepHas(t.do, o => o.op === 'restoreUse');
        const triggers = [];
        deepHas(x, o => { if (o.on && o.do && restoring(o)) triggers.push(o); return false; });
        if (x.onHit && deepHas(x.onHit, o => o.op === 'restoreUse')) triggers.push({ on: 'onHit', do: x.onHit });
        let want = 0;
        for (const s of lines) {
          seen++;
          const rule = WHEN.find(([re]) => re.test(s));
          if (!rule) { bad.push(`${pair.short} ${x.name}：沒有對應的時機「${s}」`); continue; }
          const n = num(s.match(/回復([０-９\d]+)次/)[1]), pct = s.match(/有([０-９\d]+)％的機率/);
          for (const w of rule[1]) {
            want++;
            const bound = x.moveId && movesOf(pair).find(m => m.id === x.moveId);   // 綁定一招的石盤：只看那一招是訓練家招式還是寶可夢招式
            const on = bound && w.on === 'afterMoveOrTrainer' ? (['trainer', 'item'].includes(bound.group) ? 'afterTrainer' : 'afterMove') : w.on;
            const tr = triggers.find(t => t.on === on && !!t.first === !!w.first && !!t.firstForTrigger === !!w.firstForTrigger && (!w.if || t.if === w.if));
            if (!tr) { bad.push(`${pair.short} ${x.name}：少了 ${JSON.stringify(w)}`); continue; }
            for (const o of tr.do.filter(o => o.op === 'restoreUse')) {
              if ((o.n || 1) !== n || (o.chance ?? tr.chance ?? 1) !== (pct ? num(pct[1]) / 100 : 1)) bad.push(`${pair.short} ${x.name}：${w.on} 的次數或機率不對`);
            }
          }
        }
        if (triggers.length !== want) bad.push(`${pair.short} ${x.name}：觸發 ${triggers.length} 個，說明要 ${want} 個`);
      }
    }
    assert.deepStrictEqual(bad, []);
    assert.strictEqual(seen, 50);
  });
}

// 我方場地的減輕物理／特殊傷害狀態：引擎不算我方受到的傷害，只給設定它的技能和看它的條件用
{
  const dr = st => [st.field.physDR?.until > st.t, st.field.specDR?.until > st.t].map(Boolean);
  const fresh = (id, slot) => { const st = tough(fxBattle(id, slot)); st.field.physDR = st.field.specDR = null; return st; };

  t('減輕傷害狀態：50 秒加延長、再設定一次留下較長的、時間到就結束', () => {
    const mei = fxBattle('10255000001');   // 美蓉：開戰時（t = 0）減輕特殊，自己的被動延長 5（＋50 秒）
    assert.deepStrictEqual([mei.field.specDR.until, mei.field.physDR], [100, null]);
    const st = fresh('10106800000'), at = st.t;   // 小菊兒（合眾）的光牆
    const r = useMove(st, 113);
    assert.ok(r.events.includes('我方場地變成減輕特殊傷害狀態（50 秒）'), r.events.join('\n'));
    assert.strictEqual(st.field.specDR.until, at + 50);
    // 時間帶浮點誤差（61.199999999999996 秒）時，紀錄的秒數照樣是 50 秒
    const noisy = fresh('10106800000');
    noisy.t = 61.199999999999996;
    assert.ok(useMove(noisy, 113).events.includes('我方場地變成減輕特殊傷害狀態（50 秒）'));
    st.field.specDR = { until: st.t + 200 };
    const longer = st.field.specDR.until;
    useMove(st, 113);
    assert.strictEqual(st.field.specDR.until, longer);
    st.t = longer;
    const end = useMove(st, st.units[0].moves.find(m => m.id !== 113 && m.group === 'move').id);
    assert.ok(end.events.includes('我方場地的減輕特殊傷害狀態結束了'), end.events.join('\n'));
    assert.strictEqual(st.field.specDR, null);
  });

  t('減輕傷害狀態：上場時、首次危機、訓練家招式、道具、招式成功時、拍組招式後、鬥陣', () => {
    assert.deepStrictEqual(dr(fxBattle('10018400000', { grid: cellsOf('10018400000', '首次上場時減輕場地物理＆特殊傷害') })), [true, true]);   // 克麗絲（學院）
    assert.deepStrictEqual(dr(fxBattle('10018400000')), [false, false]);
    const korrina = fresh('10005000001', { grid: cellsOf('10005000001', '首次危機時減輕場地物理傷害') });
    E.setAllyHp(korrina, korrina.units[0], 20);
    assert.deepStrictEqual(dr(korrina), [true, false]);
    const once = (id, slot, go) => { const st = fresh(id, slot), before = dr(st); go(st); return [before, dr(st)]; };
    const no = [false, false];
    assert.deepStrictEqual(once('10139400000', { grid: cellsOf('10139400000', '好像解開了耶？：招式後減輕場地物理傷害９') }, st => trainerMove(st, 11399)), [no, [true, false]]);   // 莎娜（偵探）
    assert.deepStrictEqual(once('10300000000', {}, st => trainerMove(st, 19860)), [no, [true, true]]);   // 麗棗：道具 要害防守
    assert.deepStrictEqual(once('10367000000', {}, st => trainerMove(st, 8216)), [no, [true, true]]);    // 蓋伊：卡洛斯鬥陣（特殊）
    assert.deepStrictEqual(once('10255000001', { grid: cellsOf('10255000001', '拍組招式後減輕場地特殊傷害') }, syncNow), [no, [false, true]]);   // 美蓉
    // 攻擊招式附帶的（onUse）：沒打中也會設定，因為是我方場地的狀態（判斷，沒有出處）。
    // 鬥也的鳴雷風暴・盛夏要自己的特攻提高才開放
    const miss = fresh('10020000001'), hp = miss.enemies.center.hp;
    miss.units[0].stages.spa = 1;
    assert.deepStrictEqual(E.act(miss, { slot: 0, kind: 'move', moveId: 6149, target: 'center', miss: true }).warn, []);
    assert.deepStrictEqual([miss.enemies.center.hp, dr(miss)], [hp, [false, true]]);
    // 阿爾套裝娜姿：精神強念・神識要先使出拍組招式才開放（必定命中，所以不測沒命中）
    assert.deepStrictEqual(once('10114900000', { grid: cellsOf('10114900000', '精神強念・神識：招式後場地減輕物理＆特殊傷害９') }, st => {
      syncNow(st);
      st.field.physDR = st.field.specDR = null;
      assert.deepStrictEqual(useMove(st, 6188).warn, []);
    }), [no, [true, true]]);
  });

  t('減輕傷害狀態：說明寫「讓我方場地變成」「延長持續時間」「我方場地為…時」的地方都有編碼', () => {
    const seen = { set: 0, ext: 0, cond: 0 }, bad = [], done = new Set();
    const CAT = { 物理: 'phys', 特殊: 'spec' };
    const walk = (o, acc) => { if (!o || typeof o !== 'object') return acc; if (typeof o.desc === 'string') acc.push(o); for (const v of Object.values(o)) walk(v, acc); return acc; };
    for (const f of require('fs').readdirSync(path.join(__dirname, '../data/pairs')).filter(n => /^\d+\.js$/.test(n))) {
      const p = require('../data/pairs/' + f);
      for (const o of walk(p, [])) for (const line of o.desc.split('。').filter(x => /減輕(物理|特殊)傷害狀態/.test(x) && !/對手場地/.test(x))) {
        const where = `${p.id} ${o.name || o.id}：${line}`;
        if (done.has(where)) continue;   // 石盤格和它的 effect 寫同一段說明
        done.add(where);
        const cats = [...line.matchAll(/減輕(物理|特殊)傷害狀態/g)].map(m => CAT[m[1]]);
        if (/讓我方場地變成/.test(line)) {
          seen.set++;
          for (const cat of cats) if (!deepHas(o, x => x.op === 'reductionField' && x.cat === cat)) bad.push(`${where}（少了 ${cat}）`);
        } else if (/延長.*持續時間/.test(line)) {
          seen.ext++;
          for (const cat of new Set(cats)) if (!deepHas(o, x => x.field === `${cat}DR` && x.sec > 0)) bad.push(`${where}（少了延長 ${cat}）`);
        } else if (/我方場地(為|變成)/.test(line)) {
          seen.cond++;
          for (const cat of cats) if (!deepHas(o, x => Object.values(x).includes(`${cat}DR`))) bad.push(`${where}（少了條件 ${cat}DR）`);
        } else bad.push(`${where}（這個測試還不認得的寫法）`);
      }
    }
    assert.deepStrictEqual(bad, []);
    assert.deepStrictEqual(seen, { set: 26, ext: 7, cond: 9 });
  });

  t('減輕傷害狀態：日光束・四式的威力、飛葉風暴・爛漫和幻象光線・神通的追加效果、蓋伊的計量槽加速、銀白白霧的開放條件', () => {
    const set = (st, p, s) => { st.field.physDR = p ? { until: Infinity } : null; st.field.specDR = s ? { until: Infinity } : null; return st; };
    const FOUR = [[0, 0], [1, 0], [0, 1], [1, 1]];
    const guy = fresh('10367000000'), beam = moveOf(guy, 6217);
    const power = FOUR.map(([p, s]) => finalPower(set(guy, p, s), beam));
    assert.deepStrictEqual(power.map(x => x / power[0]), [1, 1.5, 1.5, 2]);
    const g0 = E.gaugeRate(set(guy, 0, 0));
    assert.deepStrictEqual(FOUR.map(([p, s]) => E.gaugeRate(set(guy, p, s)) / g0), [1, 2.25, 2.25, 2.25]);
    const storm = FOUR.map(([p, s]) => { const st = set(fresh('10367000000'), p, s); useMove(st, 6216); const { atk = 0, spa = 0 } = st.enemies.center.stages; return [atk, spa]; });
    const base = storm[0];
    assert.deepStrictEqual(storm.map(([a, s]) => [a - base[0], s - base[1]]), [[0, 0], [-1, 0], [0, -1], [-1, -1]]);
    const drops = FOUR.map(([p, s]) => { const st = set(fresh('10114900000', { config: { randomAssume: 'roll', randomSeed: 3 } }), p, s); useMove(st, 6187); return Object.values(st.enemies.center.stages).reduce((a, b) => a + Math.min(0, b), 0); });
    assert.deepStrictEqual(drops, [-2, -6, -6, -10]);   // 每次降低 1 階段：原本 2 次，物理／特殊各再 4 次
    const mist = fresh('10255000001');
    assert.ok(whyLocked(mist, 6137));
    set(mist, 0, 1);
    assert.ok(!whyLocked(mist, 6137));
  });
}

// 僅影響我方場地的效果發揮時（allyFieldEffect）：我方場地的計量槽加速、能力下降防禦、要害防禦、異常狀態防禦、異常狀態反彈、減輕物理／特殊傷害才算，
// 鬥陣、天氣、領域不算（PasioNavi 的「味方の場効果対象」）
{
  const FIELDS = {
    none: () => {},
    gaugeAccel: st => { st.field.gaugeAccel = { until: Infinity }; },
    statGuard: st => { st.field.statGuard = { until: Infinity }; },
    statusReflect: st => { st.field.statusReflect = { until: Infinity }; },
    critGuard: st => { st.field.critGuard = { until: Infinity }; },
    statusGuard: st => { st.field.statusGuard = { until: Infinity }; },
    physDR: st => { st.field.physDR = { until: Infinity }; },
    specDR: st => { st.field.specDR = { until: Infinity }; },
    ended: st => { st.field.physDR = { until: st.t }; },
    circle: st => { st.field.circles.kalos_spec = { key: 'kalos_spec', name: '卡洛斯鬥陣（特殊）', cat: 'spec', tag: '卡洛斯', level: 1, until: Infinity }; },
    weather: st => { st.field.weather = { key: 'sunny', until: Infinity }; },
    zone: st => { st.field.zone = { type: 'normal', until: Infinity }; },
  };
  const WANT = { none: false, gaugeAccel: true, statGuard: true, statusReflect: true, critGuard: true, statusGuard: true, physDR: true, specDR: true, ended: false, circle: false, weather: false, zone: false };
  const under = (id, slot, set) => { const st = tough(fxBattle(id, slot)); for (const k of ['gaugeAccel', 'statGuard', 'statusReflect', 'critGuard', 'statusGuard', 'physDR', 'specDR']) st.field[k] = null; set(st); return st; };
  const each = f => Object.fromEntries(Object.entries(FIELDS).map(([k, set]) => [k, f(set)]));

  t('僅影響我方場地的效果：莉拉的攻擊 ×1.2', () => {
    const rila = set => { const st = under('10178000000', {}, set); return [fxLines(st, moveOf(st, 29))['我方為場地效果對象時５種能力提升２'], fxAvg(st, moveOf(st, 29))]; };
    const got = each(rila), base = got.none[1];
    assert.deepStrictEqual(each(set => !!rila(set)[0]), WANT);
    assert.strictEqual(got.physDR[0], '僅影響我方場地的效果發揮時攻擊 ×1.2');
    assert.ok(Math.abs(got.physDR[1] / base - 1.2) < 0.01, `${got.physDR[1]} ${base}`);
  });

  t('僅影響我方場地的效果：莉拉的石盤計量槽加速 3', () => {
    const cell = { grid: cellsOf('10178000000', '我方為場地效果對象時招式計量槽加速３') };
    assert.deepStrictEqual(each(set => E.gaugeRate(under('10178000000', cell, set)) > E.gaugeRate(under('10178000000', {}, set))), WANT);
  });

  t('僅影響我方場地的效果：麗棗攻擊成功後下次計量槽消耗０（鬥陣不算）', () => {
    assert.deepStrictEqual(each(set => { const st = under('10300000000', {}, set); useMove(st, 428); return !!st.units[0].freeNext; }), WANT);
    // 麗棗自己用道具要害防守：被動設定減輕物理＆特殊傷害，下一次攻擊就算得到
    const own = under('10300000000', {}, FIELDS.none);
    trainerMove(own, 19860);
    useMove(own, 428);
    assert.ok(own.units[0].freeNext);
  });

  t('僅影響我方場地的效果：娜姿（2022新春）的神秘防守（異常狀態防禦）讓莉拉和麗棗的條件成立', () => {
    const run = guard => {
      const st = squad(['10178000000', '10114400000', '10300000000']);
      if (guard) E.act(st, { slot: 1, kind: 'trainer', moveId: 19870, target: 'center' });
      const avg = fxAvg(st, moveOf(st, 29));
      st.gauge = 6;
      E.act(st, { slot: 2, kind: 'move', moveId: 428, target: 'center' });
      return [avg, !!st.units[2].freeNext];
    };
    const [plain, free] = run(false), [guarded, freed] = run(true);
    assert.ok(Math.abs(guarded / plain - 1.2) < 0.01, `${plain} ${guarded}`);
    assert.deepStrictEqual([free, freed], [false, true]);
  });

  t('僅影響我方場地的效果：說明寫到的技能，影響輸出的都用 allyFieldEffect，只影響我方受傷的不編', () => {
    const got = [], done = new Set();
    const walk = (o, acc) => { if (!o || typeof o !== 'object') return acc; if (typeof o.desc === 'string') acc.push(o); for (const v of Object.values(o)) walk(v, acc); return acc; };
    for (const f of require('fs').readdirSync(path.join(__dirname, '../data/pairs')).filter(n => /^\d+\.js$/.test(n))) {
      const p = require('../data/pairs/' + f);
      for (const o of walk(p, [])) for (const line of o.desc.split('。').filter(x => /僅影響我方場地的效果/.test(x))) {
        const where = `${p.short} ${o.name}`;
        if (done.has(where + line)) continue;
        done.add(where + line);
        got.push([where, deepHas(o, x => Object.values(x).includes('allyFieldEffect')), deepHas(o, x => Object.values(x).includes('anyCircle'))]);
      }
    }
    assert.deepStrictEqual(got.sort(), [
      ['美蓉 我方為場地效果對象時攻擊招式↓Ｇ2', false, false],   // 減輕我方受到的傷害
      ['莉拉 國際警察中的精英', false, false],                    // 減輕我方受到的傷害
      ['莉拉 我方為場地效果對象時５種能力提升２', true, false],
      ['莉拉 我方為場地效果對象時招式計量槽加速３', true, false],
      ['麗棗 我方為場地效果對象時攻擊時下次不消耗計量槽9', true, false],
      ['麗棗 魔法國度的規矩', false, false],                      // 防禦和特防：只影響我方受到的傷害
    ].sort());
  });
}

// 「…時，攻擊、防禦、特攻、特防和速度會變成Ｎ倍」的速度：statMultiplier 的 stat 寫成一串，速度乘在加總後、能力階段之前，影響計量槽
{
  // 拿掉「…時招式計量槽加速Ｎ」被動（奇巴納天氣變化時也會加速），計量槽速率才只反映速度
  const speedOf = (id, set) => {
    const st = tough(fxBattle(id));
    for (const k of ['gaugeAccel', 'statGuard', 'physDR', 'specDR', 'weather']) st.field[k] = null;
    for (const u of st.units) if (u) u.passives = u.passives.filter(p => !p.gaugeAccel);
    set(st);
    return [E.teamSpeed(st)[0], E.gaugeRate(st)];
  };
  const none = () => {};

  t('有條件的速度倍率：莉拉 ×1.2（僅影響我方場地的效果）、奇巴納（2022週年慶）×1.3（天氣變化時），條件不成立就不乘', () => {
    for (const [id, n, on, off] of [
      ['10178000000', 1.2, st => { st.field.physDR = { until: Infinity }; }, st => { st.field.circles.kalos_spec = { key: 'kalos_spec', cat: 'spec', tag: '卡洛斯', level: 1, until: Infinity }; }],
      ['10257400000', 1.3, st => { st.field.weather = { key: 'sandstorm', until: Infinity }; }, st => { st.field.zone = { type: 'dragon', until: Infinity }; }],
    ]) {
      const [base, rate] = speedOf(id, none), [up, upRate] = speedOf(id, on), [still] = speedOf(id, off);
      assert.deepStrictEqual([up, still], [Math.floor(base * n), base], id);
      assert.ok(upRate > rate, id);
    }
  });

  t('有條件的速度倍率：乘在能力階段之前', () => {
    const [base] = speedOf('10178000000', st => { st.units[0].stages.spe = 2; });
    const [up] = speedOf('10178000000', st => { st.units[0].stages.spe = 2; st.field.physDR = { until: Infinity }; });
    const [raw] = speedOf('10178000000', none);
    // 速度 +2 階段 ×1.8：236 → 424；先乘 1.2 再乘階段是 509，階段之後才乘會是 floor(424 × 1.2) = 508
    assert.deepStrictEqual([raw, base, up], [236, Math.floor(raw * 1.8), Math.floor(raw * 1.2 * 1.8)]);
    assert.notStrictEqual(up, Math.floor(base * 1.2));
  });

  t('有條件的速度倍率：說明寫到速度變成Ｎ倍的，都有乘到速度', () => {
    const got = [], done = new Set();
    const walk = (o, acc) => { if (!o || typeof o !== 'object') return acc; if (typeof o.desc === 'string') acc.push(o); for (const v of Object.values(o)) walk(v, acc); return acc; };
    for (const f of require('fs').readdirSync(path.join(__dirname, '../data/pairs')).filter(n => /^\d+\.js$/.test(n))) {
      const p = require('../data/pairs/' + f);
      for (const o of walk(p, [])) for (const line of o.desc.split('。').filter(x => /速度[^。]*變成[０-９．]+倍/.test(x))) {
        const where = `${p.short} ${o.name}`;
        if (done.has(where + line)) continue;
        done.add(where + line);
        const how = [].concat(o.statMultiplier?.stat ?? []).includes('spe') ? 'statMultiplier'
          : /^拍組太晶化時/.test(line) && p.teraScale ? 'teraScale'
            : o.lastSurvivorStatScale ? 'lastSurvivorStatScale' : null;
        got.push([where, how]);
      }
    }
    assert.deepStrictEqual(got.sort(), [
      ['奇巴納（2022週年慶） 天氣變化時５種能力提升', 'statMultiplier'],
      ['小春（2026週年慶） 拍組太晶化中５種能力↑１', 'teraScale'],
      ['火夏 靈魂纏繞其身的怒氣', 'lastSurvivorStatScale'],
      ['莉拉 我方為場地效果對象時５種能力提升２', 'statMultiplier'],
    ].sort());
  });
}

// 「變成等待攻擊狀態時…」：招式自己的 onCharge，和「變成等待出招狀態或等待攻擊狀態時」的被動（on: 'charge'）
t('變成等待攻擊狀態時：美極套裝N 冰凍伏特第一次只進入等待，石盤「等待時賦予物理增強」下次物理 +1，再次使用時攻擊並用掉', () => {
  // 第三場不裝石盤，等待時手動給一階：攻擊的傷害要和石盤給的完全一樣（只加一次）
  const sts = [...gridPair('10089100000', 1008910007), gridBattle('10089100000', [])].map(tough);
  const chargeAndBoost = () => sts.slice(0, 2).map(b => [b.units[0].chargingMove, b.units[0].upNext.phys || 0]);
  assert.deepStrictEqual(sts.map(b => useMove(b, 553).hits.length), [0, 0, 0]);
  assert.deepStrictEqual(chargeAndBoost(), [[553, 1], [553, 0]]);
  sts[2].units[0].upNext.phys = 1;
  const [up, plain, manual] = sts.map(b => useMove(b, 553).hits[0].d.avg);
  assert.deepStrictEqual(chargeAndBoost(), [[null, 0], [null, 0]]);
  assert(up > plain);
  assert.strictEqual(up, manual);
});

t('變成等待攻擊狀態時：美月（阿羅拉）幽魂流星光束特攻 +1（onCharge）、石盤下次特殊 +1，再次使用時攻擊並用掉；有鬥陣跳過等待時都不發生', () => {
  // manual：不裝石盤，等待時手動給一階；攻擊的傷害要和石盤給的完全一樣（只加一次）
  const run = (cells, circle, manual) => {
    const st = tough(gridBattle('10123800000', cells));
    st.units[0].stages.spa = 1;   // 開放條件：自己的特攻處於提高狀態時
    if (circle) st.field.circles.kanto_phys = { key: 'kanto_phys' };
    const hit = useMove(st, 6074).hits.length > 0;
    const got = [hit, st.units[0].stages.spa, st.units[0].upNext.spec || 0];
    if (manual) st.units[0].upNext.spec = 1;
    if (hit) return got;
    const res = useMove(st, 6074);   // 再次使用：攻擊，特攻不再提高，下次特殊增強用掉
    return [...got, res.hits.length > 0, st.units[0].stages.spa, st.units[0].upNext.spec || 0, res.hits[0].d.avg];
  };
  const tile = run([1012380051]), plain = run([]), manual = run([], false, true);
  assert.deepStrictEqual([tile.slice(0, 6), plain.slice(0, 6), run([1012380051], true)], [[false, 2, 1, true, 2, 0], [false, 2, 0, true, 2, 0], [true, 1, 0]]);
  assert(tile[6] > plain[6]);
  assert.strictEqual(tile[6], manual[6]);
});

t('說明寫到「等待攻擊狀態」「等待出招狀態」的招式、被動和石盤：逐一列出編碼方式', () => {
  const got = [], done = new Set();
  const walk = (o, acc) => { if (!o || typeof o !== 'object') return acc; if (typeof o.desc === 'string') acc.push(o); for (const v of Object.values(o)) walk(v, acc); return acc; };
  for (const f of require('fs').readdirSync(path.join(__dirname, '../data/pairs')).filter(n => /^\d+\.js$/.test(n))) {
    const p = require('../data/pairs/' + f);
    for (const o of walk(p, [])) {
      if (!/等待(攻擊|出招)狀態/.test(o.desc)) continue;
      const where = `${p.short} ${o.name}`;
      if (done.has(where)) continue;
      done.add(where);
      const triggers = (o.effect || o).triggers || [];
      got.push([where, [o.charges && 'charges', o.chargeUnless && 'chargeUnless', o.onCharge && 'onCharge', o.lockedUntilOwnMove && 'lockedUntilOwnMove',
        ...triggers.map(tr => 'on ' + tr.on)].filter(Boolean).join('+') || '無']);
    }
  }
  assert.deepStrictEqual(got.sort(), [
    ['風露（2025夏季） 晴陽日光束', 'chargeUnless'],
    ['鬥也（冠軍） 極寒冷焰・零', 'chargeUnless'],
    ['美極套裝N 冰凍伏特', 'charges'],
    ['美極套裝N 共鳴戰吼', 'lockedUntilOwnMove'],   // 開放條件「變成等待攻擊狀態時」：冰凍伏特打完才開放，等待中不能做其他行動，結果相同
    ['美極套裝N 等待攻擊時計數加速２次９', 'on afterAttackHit'],
    ['美極套裝N 等待時賦予物理增強(１)９', 'on charge'],
    ['美極套裝N 等待中寶可夢招式及拍組招式傷害↓５', '無'],   // 只影響我方受到的傷害
    ['美極套裝露莎米奈（異裝） 流星光束・浮月', '無'],   // 引擎當作一直挺住：一直跳過等待（見招式 notes）
    ['美月（阿羅拉） 幽魂流星光束', 'chargeUnless+onCharge'],
    ['美月（阿羅拉） 等待中寶可夢招式及拍組招式傷害↓５', '無'],   // 只影響我方受到的傷害
    ['美月（阿羅拉） 等待時賦予特殊增強(１)９', 'on charge'],
    ['赤焰松 日光束', 'chargeUnless'],
    ['蓋伊 日光束・四式', 'chargeUnless'],
  ].sort());
});

// ── 多個極巨化招式：max 以外的在 otherMax，每一招都能選，一場仍然只能極巨化一次 ──
const maxBy = (st, moveId) => E.act(st, { slot: 0, kind: 'max', moveId, target: 'center' });
t('米可利「驚爆幻影！」：兩種極巨招式後只抽一次，全隊共用結果；隊友極巨化不會發動', () => {
  const src = '［驚爆幻影！］';
  const use = (randomAssume, action, index = 0, ally = '10041000001') => {
    const id = '10127400000';
    const st = battle(realPair(id), {
      team: [id, ally, null].map(pairId => pairId && { pairId, level: 150, moveLevel: 5 }),
      pairs: { [id]: realPair(id), [ally]: realPair(ally) },
      config: { randomAssume, foeActs: false },
    });
    st.rng = () => (index + 0.5) / 6;
    const before = st.rolls;
    const r = E.act(st, { kind: 'max', target: 'center', ...action });
    assert.strictEqual(st.units[action.slot].maxUsed, true);
    const flags = st.units.filter(Boolean).map(u => ['critNext', 'freeNext', 'seNext'].filter(k => u[k]));
    assert.deepStrictEqual(flags[0], flags[1]);
    return { rolls: st.rolls - before, flags: flags[0], draws: r.events.filter(e => e.startsWith(`${src}隨機抽選`)) };
  };
  const choices = ['我方全體挺住（未模擬）', '我方全體附帶回復（未模擬）', '我方全體下次必中要害', '下次計量槽消耗０', '我方全體下次效果絕佳威力提升', '我方全體下次傷害防禦（未模擬）'];
  for (const moveId of [7022, 7018]) {
    const self = { slot: 0, moveId };
    assert.deepStrictEqual(use('skip', self), { rolls: 0, flags: [], draws: [`${src}隨機抽選的效果，假設沒有發生`] });
    assert.deepStrictEqual(use('best', self), { rolls: 0, flags: ['seNext'], draws: [`${src}隨機抽選，當作抽到對傷害最有利的「我方全體下次效果絕佳威力提升」`] });
    choices.forEach((label, i) => {
      assert.deepStrictEqual(use('roll', self, i), {
        rolls: 1, flags: [[], [], ['critNext'], ['freeNext'], ['seNext'], []][i], draws: [`${src}隨機抽選，擲骰抽到「${label}」（共 6 組）`],
      });
    });
  }
  // 隊友（小菊兒＆雷電雲）極巨化：不抽選；擲骰停在效果絕佳那一組、最有利模式也都不會加上效果
  for (const mode of ['best', 'roll']) {
    assert.deepStrictEqual(use(mode, { slot: 1 }, 4, '10106110000'), { rolls: 0, flags: [], draws: [] });
  }
});

t('歐尼奧（2022秋季）「敬請期待……！」：要害 +3 必定發生，五種追加效果各 20% 獨立判定', () => {
  const use = (chanceAssume, rolls = []) => {
    const id = '10251400000', ally = '10041000001';
    const st = battle(realPair(id), {
      team: [id, ally, null].map(pairId => pairId && { pairId, level: 150, moveLevel: 5 }),
      pairs: { [id]: realPair(id), [ally]: realPair(ally) },
      // 計量槽上限 8、動畫期間不累積：計量槽只會因為 +6 而變動
      config: { chanceAssume, foeActs: false, gaugeMax: 8, gaugeDuringAnim: false },
    });
    let k = 0;
    st.rng = () => rolls[k++];
    st.gauge = 0;
    for (const u of st.units) if (u) u.hpPct = 50;
    const cd = st.syncCd, before = st.rolls;
    E.act(st, { slot: 0, kind: 'trainer', moveId: 12514, target: 'center' });
    const team = st.units.filter(Boolean);
    assert.deepStrictEqual(team.map(u => u.stages.crit), [3, 3]);
    // 全隊效果：兩組結果要相同
    const both = f => { const [a, b] = team.map(f); assert.deepStrictEqual(a, b); return a; };
    return {
      rolls: st.rolls - before, hp: both(u => u.hpPct), gauge: st.gauge,
      free: both(u => !!u.freeNext), spec: both(u => u.upNext.spec), cd: cd - st.syncCd,
    };
  };
  // 招式本身也讓拍組倒數 −1，所以沒發生時 cd 是 1
  const off = { hp: 50, gauge: 0, free: false, spec: 0, cd: 1 }, on = { hp: 70, gauge: 6, free: true, spec: 1, cd: 2 };
  assert.deepStrictEqual(use('skip'), { rolls: 0, ...off });
  assert.deepStrictEqual(use('apply'), { rolls: 0, ...on });
  ['hp', 'gauge', 'free', 'spec', 'cd'].forEach((key, i) => {
    const rolls = [0.5, 0.5, 0.5, 0.5, 0.5];
    rolls[i] = 0.1;
    assert.deepStrictEqual(use('roll', rolls), { rolls: 5, ...off, [key]: on[key] });
  });
  assert.deepStrictEqual(use('roll', Array(5).fill(0.2)), { rolls: 5, ...off });
  assert.deepStrictEqual(use('roll', Array(5).fill(0.1999)), { rolls: 5, ...on });
});

t('多個極巨化招式：每一招都能選、選一招後全部不能再用；沒指定照 max；綁在其他極巨化招式上的石盤會套用（奇巴納（2022週年慶））', () => {
  const st = tough(gridBattle('10257400000', []));
  assert.deepStrictEqual(E.availableActions(st, 0).filter(a => a.kind === 'max').map(a => [a.move.id, a.ok]), [[7034, true], [7022, true], [7039, true]]);
  maxBy(st, 7022);
  assert.strictEqual(st.field.weather.key, 'sunny');
  assert.deepStrictEqual(E.availableActions(st, 0).filter(a => a.kind === 'max').map(a => a.ok), [false, false, false]);
  const plain = tough(gridBattle('10257400000', []));
  assert.strictEqual(maxMove(plain).hits.length > 0 && plain.field.weather, null);   // 極巨龍騎不改天氣
  // 石盤「極巨火爆：威力+100」：招式等級 5 的 480 → 580
  const [tile, none] = gridPair('10257400000', 1025740016).map(b => maxBy(tough(b), 7022).hits[0].d.avg);
  assert(Math.abs(tile / none - 580 / 480) < 0.01, `${tile} / ${none}`);
});

t('使出「某個極巨化招式」後的效果：只在用那一招時發動（小優（競技服）、克拉拉）', () => {
  // 天氣和領域在超覺醒被動「滿溢迸發的火辣熱情」裡，要超覺醒 5
  const gloria = id => {
    const pair = require('../data/pairs/10243810000.js');
    const st = tough(battle(pair, { team: [{ pairId: pair.id, level: 150, moveLevel: 5, sa: 5 }, null, null], pairs: { [pair.id]: pair }, config: { enemyMode: 'actions', enemyEvery: Infinity, foeActs: false, gaugeStart: 6 } }));
    maxBy(st, id);
    return [st.field.weather?.key || null, st.field.zone?.type || null, st.enemies.center.rebuff];
  };
  assert.deepStrictEqual(gloria(7050), ['sunny', null, { fire: -2 }]);
  assert.deepStrictEqual(gloria(7007), [null, 'flying', { flying: -2 }]);
  assert.deepStrictEqual(gloria(7005), [null, 'fighting', { fighting: -2 }]);
  // 克拉拉「物理拍組極巨化招式後物理增強３」：物理版極巨酸毒才發動
  const clair = id => { const st = tough(gridBattle('10272000000', [])); maxBy(st, id); return st.units[0].upNext.phys || 0; };
  assert.deepStrictEqual([clair(7010), clair(7009)], [0, 3]);
});

t('極巨化招式的資料：同一招在每組拍組都一樣；綁極巨化招式的石盤和被動，都是這組拍組自己的極巨化招式', () => {
  const pairs = require('fs').readdirSync(path.join(__dirname, '../data/pairs')).filter(n => /^\d+\.js$/.test(n)).map(f => require('../data/pairs/' + f));
  const byId = {}, maxIds = new Set();
  for (const p of pairs) for (const m of [p.max, ...(p.otherMax || [])].filter(Boolean)) {
    const k = JSON.stringify([m.name, m.desc, m.type, m.cat, m.power]);   // 不比 target：美極套裝小菊兒（異裝）的被動讓極巨化招式打全體
    assert(!byId[m.id] || byId[m.id] === k, `${p.short} ${m.name} ${m.id}`);
    byId[m.id] = k; maxIds.add(m.id);
  }
  const wrong = [];
  for (const p of pairs) {
    const own = new Set([p.max, ...(p.otherMax || [])].filter(Boolean).map(m => m.id));
    const walk = (o, where) => { if (!o || typeof o !== 'object') return; const here = o.name || where; if (maxIds.has(o.moveId) && !own.has(o.moveId)) wrong.push(`${p.short} ${here}`); for (const v of Object.values(o)) walk(v, here); };
    walk(p, '');
  }
  // 瑪俐：石盤「極巨火爆：威力+100」在遊戲資料裡是特殊版 7022，她的極巨火爆是物理版 7021（見 notes）
  assert.deepStrictEqual(wrong, ['瑪俐 極巨火爆：威力+100']);
});

t('極巨防壁不算「以對手為對象」的極巨化招式；「同屬性」的抵抗降低照使出的那一招（阿爾套裝丹帝、賽寶利、大麗、小優（修行套裝））', () => {
  const used = (id, moveId, cells, slot) => {
    const pair = require(`../data/pairs/${id}.js`);
    const st = tough(battle(pair, { team: [{ pairId: pair.id, level: 150, moveLevel: 5, grid: cells, ...slot }, null, null], pairs: { [pair.id]: pair }, config: { enemyMode: 'actions', enemyEvery: Infinity, foeActs: false, gaugeStart: 6 } }));
    E.act(st, { slot: 0, kind: 'max', moveId, target: 'center', allyTarget: 0 });
    return st.enemies.center;
  };
  // 石盤「對手中拍組極巨化招式後賦予灼傷９」「對手中拍組極巨化招式後特防下降Ｇ２」
  assert.deepStrictEqual([7047, 7039].map(m => !!used('10247900000', m, [1024790048]).status.burn), [true, false]);
  assert.deepStrictEqual([7030, 7039].map(m => used('10273000000', m, [1027300008]).stages.spd), [-2, 0]);
  assert.deepStrictEqual([7024, 7025, 7039].map(m => used('10202000000', m, []).rebuff), [{ water: -1 }, { grass: -1 }, {}]);
  assert.deepStrictEqual([7041, 7019, 7005].map(m => used('10243800000', m, [], { sa: 5 }).rebuff), [{ water: -1 }, { steel: -1 }, { fighting: -1 }]);
});

t('極巨化後的被動：有對我方用的極巨化招式時，「以對手為對象」要指定 moveId；有多個極巨化招式時，「屬性相同」的抵抗降低要指定 moveId', () => {
  const missing = [];
  for (const f of require('fs').readdirSync(path.join(__dirname, '../data/pairs')).filter(x => /^\d+\.js$/.test(x))) {
    const p = require('../data/pairs/' + f), maxes = [p.max, ...(p.otherMax || [])].filter(Boolean);
    const allyMax = maxes.some(m => !/^opp/.test(m.target));
    const skills = [...p.passives, p.saPassive, ...(p.grid || []).map(c => ({ ...c.effect, name: c.name, desc: c.desc }))].filter(Boolean);
    for (const x of skills) for (const tr of x.triggers || []) {
      if (tr.on !== 'afterMax' || tr.moveId) continue;
      if ((allyMax && /以對手為對象/.test(x.desc)) || (maxes.length > 1 && /屬性相同/.test(x.desc) && tr.do.some(d => d.op === 'rebuff'))) missing.push(`${p.short} ${x.name}`);
    }
  }
  assert.deepStrictEqual(missing, []);
});

t('小優（競技服）：極巨飛衝後換成飛行型態、極巨拳鬥後換成格鬥型態，拍組招式和兩個被動跟著換', () => {
  const GLORIA = '10243810000';
  const after = (maxId, opts) => { const st = formBattle(GLORIA, opts); const r = maxId && maxBy(st, maxId); return [st, r]; };
  const look = maxId => { const u = after(maxId)[0].units[0]; return [u.form, u.sync.id, u.sync.type, u.passives.map(p => p.id).join()]; };
  const fire = [null, 98800, 'fire', '99012401,13015902,16014805'];
  assert.deepStrictEqual([look(), look(7050)], [fire, fire]);
  assert.deepStrictEqual(look(7007), ['flying', 98900, 'flying', '99012401,99010501,15013009']);
  assert.deepStrictEqual(look(7005), ['fighting', 99000, 'fighting', '99012401,13030101,11013609']);
  const events = after(7007)[1].events;
  assert.ok(events.includes('［帕希歐的王牌］小優（競技服）拍組招式換成用華麗招式進攻之飛行衝擊'), events.join('；'));
  // 飛行型態「快攻招式後計數加速２次９」：彈跳（快攻）後計數多減 2，「使出…時」所以沒命中也算
  const cut = (maxId, miss) => { const [st] = after(maxId); st.syncCd = 10; E.act(st, { slot: 0, kind: 'move', moveId: 340, target: 'center', miss }); return 10 - st.syncCd; };
  assert.deepStrictEqual([cut(7007) - cut(7050), cut(7007, true) - cut(7050, true)], [2, 2]);
  // 「寶可夢招式計量槽消耗量減少２」換掉之後，火焰球、飛膝踢照資料表的 4、3 條
  const costs = maxId => E.availableActions(after(maxId)[0], 0).filter(a => a.move.id === 780 || a.move.id === 136).map(a => a.cost);
  assert.deepStrictEqual([costs(), costs(7007), costs(7005)], [[2, 1], [4, 3], [4, 3]]);
  // 格鬥型態「必中化」：設定成會失手也命中
  const lands = maxId => { const [st] = after(maxId); return E.act(st, { slot: 0, kind: 'move', moveId: 340, target: 'center', miss: true }).hits.some(h => h.d.avg > 0); };
  assert.deepStrictEqual([lands(7050), lands(7005)], [false, true]);
  // 綁在型態拍組招式上的石盤「威力+50」：換了型態才套用
  const tile = (maxId, name) => { const [st] = after(maxId, { grid: cellsOf(GLORIA, name) }); return /石盤 50/.test(fxLines(st, st.units[0].sync)['基本威力']); };
  assert.deepStrictEqual([tile(7050, '用華麗招式進攻之飛行衝擊：威力+50'), tile(7007, '用華麗招式進攻之飛行衝擊：威力+50'), tile(7005, '奪下勝利之格鬥衝擊：威力+50')], [false, true, true]);
});

// 被動的追加傷害（extraDamage）：招式等級 1 的威力依官方效果資料，隨等級的提升取自 PoMaTools、PasioNavi
const TATE_S23 = '10031400000', DAWN_NY23 = '10116410000', DARKRAI_CYRUS = '10194100000';   // 小楓（2023夏季）、小光（2023新春）、美極套裝赤日
const extraOf = r => (r.extra || []).map(x => [x.name, x.pos]);
const extraPower = r => r.extra[0].d.lines.find(([k]) => k === '基本威力')[1];

t('小楓（2023夏季）破滅之願：每使出２次寶可夢招式，打第２次招式的目標；訓練家招式不算', () => {
  const st = duo(TATE_S23);
  const go = (moveId, target) => { st.gauge = 99; return E.act(st, { slot: 0, kind: 'move', moveId, target }); };
  assert.deepStrictEqual(extraOf(go(430, 'center')), []);
  assert.deepStrictEqual(trainerMove(st, 10314).extra, undefined);
  const second = go(86, 'left');   // 電磁波：變化招式也算，打這一招的目標
  assert.deepStrictEqual(extraOf(second), [['破滅之願', 'left']]);
  assert.ok(second.extra[0].dealt > 0 && second.dmg === second.extra[0].dealt);
  assert.deepStrictEqual([extraOf(go(204, 'center')), extraOf(go(430, 'right'))], [[], [['破滅之願', 'right']]]);
  // 依招式等級：250／262／275／287／300（PoMaTools、PasioNavi 逐級驗證）
  const powers = [1, 2, 3, 4, 5].map(moveLevel => {
    const s2 = duo(TATE_S23, { moveLevel });
    const go = () => { s2.gauge = 99; return E.act(s2, { slot: 0, kind: 'move', moveId: 430, target: 'center' }); };
    go();
    return extraPower(go());
  });
  assert.deepStrictEqual(powers, [1, 2, 3, 4, 5].map((lv, i) => `250 → 招式等級 ${lv}：${[250, 262, 275, 287, 300][i]}`));
});

t('小楓（2023夏季）「使出破滅之願時同一能力提升」：和破滅之願同一次發揮，我方全體同一種能力', () => {
  for (const [opts, n] of [[{}, 2], [{ grid: cellsOf(TATE_S23, '使出破滅之願時同一能力提升Ｇ') }, 3]]) {
    const st = duo(TATE_S23, opts);
    st.cfg.randomAssume = 'best';
    const raised = () => st.units.filter(Boolean).map(u => Object.entries(u.stages).filter(([k, v]) => k !== 'crit' && v > 0));
    st.gauge = 99; E.act(st, { slot: 0, kind: 'move', moveId: 204, target: 'center' });
    assert.deepStrictEqual(raised(), [[], []]);
    st.gauge = 99; E.act(st, { slot: 0, kind: 'move', moveId: 204, target: 'center' });
    const [mine, ally] = raised();
    assert.deepStrictEqual([mine.length, mine[0][1], ally], [1, n, mine]);
  }
});

t('小光（2023新春）：每使出以對手為對象的寶可夢招式，打那一招的對象（搖晃舞是全體，分攤）；沒命中也算，訓練家招式不算', () => {
  const st = duo(DAWN_NY23);
  const go = (moveId, target, miss) => { st.gauge = 99; return E.act(st, { slot: 0, kind: 'move', moveId, target, miss }); };
  const hit = go(8044, 'left');
  assert.deepStrictEqual(extraOf(hit), [['追加傷害', 'left']]);
  assert.strictEqual(hit.hits.length, 1);   // 招式本身打的另外記，不會被追加傷害蓋掉
  assert.deepStrictEqual([extraOf(go(297, 'right')), extraOf(go(8044, 'center', true))], [[['追加傷害', 'right']], [['追加傷害', 'center']]]);
  const spread = r => [r.extra.map(x => x.pos), /(\d) 個目標 ×([\d.]+)/.exec(r.extra[0].d.lines.find(([k]) => k === '倍率')[1])?.slice(1)];
  const three = [['center', 'left', 'right'], ['3', '0.5']];
  assert.deepStrictEqual([spread(go(298, 'left')), spread(go(298, 'left', true)), spread(go(297, 'left'))], [three, three, [['left'], undefined]]);
  st.enemies.center.ko = true;
  assert.deepStrictEqual(spread(go(298, 'left')), [['left', 'right'], ['2', '0.6667']]);
  assert.strictEqual(trainerMove(st, 11169).extra, undefined);
  const powers = [1, 3, 5].map(moveLevel => { const s2 = duo(DAWN_NY23, { moveLevel }); s2.gauge = 99; return extraPower(E.act(s2, { slot: 0, kind: 'move', moveId: 297, target: 'center' })); });
  assert.deepStrictEqual(powers, ['100 → 招式等級 1：100', '100 → 招式等級 3：110', '100 → 招式等級 5：120']);
});

t('美極套裝赤日：寶可夢招式之後打每一隻睡著的對手，打幾隻就分攤；道具不算', () => {
  const st = duo(DARKRAI_CYRUS);
  const go = moveId => { st.gauge = 99; return E.act(st, { slot: 0, kind: 'move', moveId, target: 'center' }); };
  assert.deepStrictEqual(extraOf(go(399)), []);
  st.enemies.left.status.sleep = { until: Infinity, acts: Infinity };
  st.enemies.right.status.sleep = { until: Infinity, acts: Infinity };
  const two = go(399);
  assert.deepStrictEqual(extraOf(two), [['追加傷害', 'left'], ['追加傷害', 'right']]);
  assert.ok(two.extra[0].d.lines.find(([k]) => k === '倍率')[1].includes('2 個目標 ×0.6667'));
  st.gauge = 99;
  assert.strictEqual(E.act(st, { slot: 0, kind: 'trainer', moveId: 19660, target: 'center' }).extra, undefined);
  // 暗黑洞讓全體睡著，同一次就打得到三隻
  const fresh = duo(DARKRAI_CYRUS); fresh.gauge = 99;
  assert.deepStrictEqual(extraOf(E.act(fresh, { slot: 0, kind: 'move', moveId: 464, target: 'center' })).map(x => x[1]), ['center', 'left', 'right']);
  assert.strictEqual(extraPower(go(399)), '20 → 招式等級 5：24');
  // 惡之波動自己打倒的那一隻不算，只有剩下的分攤
  const ko = duo(DARKRAI_CYRUS); ko.gauge = 99;
  for (const e of Object.values(ko.enemies)) e.status.sleep = { until: Infinity, acts: Infinity };
  ko.enemies.left.hp = 1;
  const rest = E.act(ko, { slot: 0, kind: 'move', moveId: 399, target: 'left' });
  assert.deepStrictEqual([ko.enemies.left.ko, extraOf(rest).map(x => x[1])], [true, ['center', 'right']]);
  assert.ok(rest.extra[0].d.lines.find(([k]) => k === '倍率')[1].includes('2 個目標 ×0.6667'));
});

t('追加傷害吃被動威力加成；不吃綁定某一招的加成、石盤的威力+N、下次特殊招式威力增強、下次必中要害、能力倍率；能力階段和裝備照算', () => {
  const dmg = (setup, opts) => {
    const st = duo(DAWN_NY23, opts);
    st.cfg.critAssume = 'miss';
    setup(st, st.units[0]);
    st.gauge = 99;
    return E.act(st, { slot: 0, kind: 'move', moveId: 297, target: 'center' }).extra[0].d;
  };
  const base = dmg(() => {}).avg;
  assert.ok(base > 0);
  assert.ok(dmg((st, u) => { u.passives.push({ name: '測試威力', power: [{ scope: 'move', value: 1 }] }); }).avg > base);
  // 綁定的就算是帶出追加傷害的那一招也不算
  assert.strictEqual(dmg((st, u) => { u.passives.push({ name: '測試羽毛舞', power: [{ scope: 'move', value: 1, moveId: 297 }] }); }).avg, base);
  assert.strictEqual(dmg((st, u) => { u.passives.push({ name: '測試拍組招式', power: [{ scope: 'sync', value: 1 }] }); }).avg, base);
  assert.strictEqual(dmg((st, u) => { u.gridPower[297] = 50; }).avg, base);
  assert.strictEqual(dmg((st, u) => { u.upNext.spec = 5; }).avg, base);
  assert.strictEqual(dmg((st, u) => { u.critNext = true; }).pCrit < 1, true);
  assert.strictEqual(dmg((st, u) => { u.passives.push({ name: '測試倍率', statMultiplier: { stat: 'spa', value: 2 } }); }).avg, base);
  assert.ok(dmg((st, u) => { u.stages.spa = 2; }).avg > base);
  assert.ok(dmg(() => {}, { gearPct: 20 }).avg > base);
});

// PoMaTools 傷害計算器實測（2026-12-19，招式等級 5）：招式本身和追加傷害的最終威力
const powerLine = d => d.lines.find(([k]) => k === '最終威力')[1];

t('PoMaTools 實測：小楓（2023夏季）破滅之願吃「依對手特防降幅威力↑」和擊中要害時威力提升２（加總），不吃加農光炮威力+3', () => {
  const rows = [
    [{}, 0, 'miss', ['118', '300']],
    [{ grid: cellsOf(TATE_S23, '依對手特防降幅威力↑') }, -6, 'miss', ['153', '390']],
    [{ grid: cellsOf(TATE_S23, '依對手特防降幅威力↑', '加農光炮：威力+3') }, -6, 'miss', ['157', '390']],
    [{ grid: cellsOf(TATE_S23, '依對手特防降幅威力↑', '加農光炮：威力+3'), lucky: 'critStrike2' }, -6, 'hit', ['181', '450']],   // 300 ×（1＋30%＋20%）
  ];
  for (const [opts, spd, critAssume, want] of rows) {
    const st = duo(TATE_S23, opts);
    st.cfg.critAssume = critAssume;
    const go = () => { st.enemies.center.stages.spd = spd; st.gauge = 99; return E.act(st, { slot: 0, kind: 'move', moveId: 430, target: 'center' }); };
    go();
    const r = go();   // 第２次加農光炮才有破滅之願
    assert.deepStrictEqual([powerLine(r.hits[0].d), powerLine(r.extra[0].d)], want);
  }
});

t('PoMaTools 實測：小光（2023新春）追加傷害吃「依對手攻擊降幅威力↑」，不吃下次特殊招式威力增強', () => {
  const rows = [
    [[], 0, 0, ['120', '120']],
    [['依對手攻擊降幅威力↑'], 0, 0, ['120', '120']],
    [['依對手攻擊降幅威力↑'], -6, 0, ['156', '156']],
    [['依對手攻擊降幅威力↑'], -6, 1, ['204', '156']],
  ];
  for (const [cells, atk, spec, want] of rows) {
    const st = duo(DAWN_NY23, { grid: cellsOf(DAWN_NY23, ...cells) });
    st.cfg.critAssume = 'miss';
    st.enemies.center.stages.atk = atk;
    st.units[0].upNext.spec = spec;
    st.gauge = 99;
    const r = E.act(st, { slot: 0, kind: 'move', moveId: 8044, target: 'center' });
    assert.deepStrictEqual([powerLine(r.hits[0].d), powerLine(r.extra[0].d)], want);
  }
});

t('美極套裝赤日：追加傷害吃「對手睡眠時威力提升５」和超覺醒的「在黑暗裡沉眠的世界」，不吃綁定惡之波動的兩格', () => {
  const extra = opts => {
    const st = duo(DARKRAI_CYRUS, { grid: cellsOf(DARKRAI_CYRUS, '對手睡眠時威力提升５', '惡之波動：對手睡眠時威力提升５', '惡之波動：擊中要害時威力提升２'), ...opts });
    st.cfg.critAssume = 'hit';
    st.enemies.left.status.sleep = { until: Infinity, acts: Infinity };
    st.gauge = 99;
    return powerLine(E.act(st, { slot: 0, kind: 'move', moveId: 399, target: 'center' }).extra[0].d);
  };
  assert.deepStrictEqual([extra({}), extra({ sa: 5 })], ['36', '45']);   // 24 ×（1＋50%）、24 ×（1＋50%＋40%）
});

// 小遙（2021春季）的超級進化型態（MonsterVariation form 1，PoMaTools 相同）
const MAY_S21 = '10126400000';

t('小遙（2021春季）超級進化後：頭錘換成招式計量槽填充、防禦強化Ｇ換成飛膝踢；第二次拍組招式起是格鬥衝擊，石盤威力格各掛各的', () => {
  const st = duo(MAY_S21, { grid: cellsOf(MAY_S21, '歡喜雀躍心跳加速之一般衝擊：威力+25', '歡喜雀躍心跳加速之格鬥衝擊：威力+25', '歡喜雀躍心跳加速之格鬥衝擊：威力+90') });
  const moves = () => E.availableActions(st, 0).filter(a => a.kind !== 'sync' && a.kind !== 'max').map(a => a.move.id);
  const sync = () => { st.syncCd = 0; return E.act(st, { slot: 0, kind: 'sync', target: 'center' }); };
  const basePower = r => r.hits[0].d.lines.find(([k]) => k === '基本威力')[1];
  assert.deepStrictEqual(moves(), [29, 19000, 19021, 11264]);
  const first = sync();   // 這一次才超級進化：仍是一般屬性的 62300
  assert.deepStrictEqual([first.move.id, first.move.type, st.units[0].mega], [62300, 'normal', true]);
  assert.ok(basePower(first).endsWith('＋ 石盤 25'));
  assert.deepStrictEqual(moves(), [19100, 19000, 136, 11264]);
  const second = sync();
  assert.deepStrictEqual([second.move.id, second.move.type], [84200, 'fighting']);
  assert.ok(basePower(second).endsWith('＋ 石盤 115'));
  st.gauge = 0;
  E.act(st, { slot: 0, kind: 'trainer', moveId: 19100, target: 'center' });
  assert.ok(st.gauge >= 3);
  st.gauge = 6;
  const hjk = E.act(st, { slot: 0, kind: 'move', moveId: 136, target: 'center' });   // 用原本那一格的編號（19021）也可以，實際使出的看當下的樣子
  assert.deepStrictEqual([hjk.move.name, hjk.move.type, hjk.move.cat, hjk.hits.length], ['飛膝踢', 'fighting', 'phys', 1]);
  st.gauge = 6;
  assert.strictEqual(E.act(st, { slot: 0, kind: 'move', moveId: 19021, target: 'center' }).move.id, 136);
});

t('小遙（2021春季）：「被攻擊時招式計量槽增加５」只在超級進化前，「攻擊時招式計量槽增加５」只在超級進化後', () => {
  const fired = (mega, act) => {
    const st = duo(MAY_S21);
    st.cfg.chanceAssume = 'apply';
    st.units[0].mega = mega;
    st.gauge = 3;
    return ['被攻擊時招式計量槽增加５', '攻擊時招式計量槽增加５'].filter(name => act(st).events.some(e => e.startsWith(`［${name}］`)));
  };
  const hitByFoe = st => E.act(st, foeHit({ slot: 0 }));
  const headbutt = st => E.act(st, { slot: 0, kind: 'move', moveId: 29, target: 'center' });
  const hjk = st => E.act(st, { slot: 0, kind: 'move', moveId: 136, target: 'center' });   // 超級進化後頭錘那一格是招式計量槽填充，攻擊改用飛膝踢
  assert.deepStrictEqual([fired(false, hitByFoe), fired(true, hitByFoe)], [['被攻擊時招式計量槽增加５'], []]);
  assert.deepStrictEqual([fired(false, headbutt), fired(true, hjk)], [[], ['攻擊時招式計量槽增加５']]);
});

t('小遙（2021春季）超級進化後換上的招式：欄位照新招式（原本的效果不會留下），掛在新招式上的石盤也作用', () => {
  const st = duo(MAY_S21, { grid: cellsOf(MAY_S21, '招式計量槽填充：招式後招式次數回復２') });
  st.cfg.chanceAssume = 'apply';
  st.units[0].mega = true;
  const pick = id => E.availableActions(st, 0).find(a => a.move.id === id);
  const hjk = pick(136), fill = pick(19100);
  assert.deepStrictEqual([hjk.move.power, hjk.move.acc, hjk.cost, hjk.move.onUse], [135, 90, 3, null]);
  assert.deepStrictEqual([fill.move.uses, fill.move.onHit, fill.cost], [2, null, 0]);
  const defs = () => st.units.filter(Boolean).map(u => u.stages.def);
  const before = defs();
  st.gauge = 6;
  E.act(st, { slot: 0, kind: 'move', moveId: 136, target: 'center' });
  assert.deepStrictEqual(defs(), before);   // 防禦強化Ｇ的我方全體防禦+2 不會跟著飛膝踢
  st.gauge = 0;
  const r = E.act(st, { slot: 0, kind: 'trainer', moveId: 19100, target: 'center' });
  assert.ok(r.events.some(e => e.includes('計量槽+3')));
  assert.strictEqual(st.units[0].uses[19100] || 0, 0);   // 用掉 1 次，石盤回復 1 次
});

// 「場上的我方拍組每１對會幫自己增加Ｎ條招式計量槽」（scale: 'allyPairs'）：還在場上的我方拍組，自己也算
t('場上的我方拍組每１對加計量槽：瑪奧（2023春季）久等了！×2、美極套裝丹帝無極光束 ×3、美極套裝克麗絲迷你傷藥Ｇ的石盤 ×1；有拍組倒下就少算', () => {
  const MAO_SP23 = '10124400000', DANTE_ARC = '10247100000', CRYS_ARC = '10018100000';
  const gaugeNotes = r => r.events.filter(e => /計量槽\+\d/.test(e));
  const trio = (id, opts) => squad([id, '10090000000', '10250800000'], opts);
  const run = (make, act, fainted) => { const st = make(); if (fainted) E.faintAllies(st, fainted); st.gauge = 0; return gaugeNotes(act(st)); };
  const mao = st => trainerMove(st, 11244);
  assert.deepStrictEqual([run(() => trio(MAO_SP23), mao), run(() => trio(MAO_SP23), mao, [2]), run(() => duo(MAO_SP23), mao, [1])], [['計量槽+6'], ['計量槽+4'], ['計量槽+2']]);
  assert.deepStrictEqual([run(() => trio(DANTE_ARC), maxMove), run(() => trio(DANTE_ARC), maxMove, [1, 2])], [['計量槽+9'], ['計量槽+3']]);
  const cell = () => trio(CRYS_ARC, { grid: cellsOf(CRYS_ARC, '迷你傷藥Ｇ：招式後招式計量槽增加Ｇ９') });
  const potion = st => E.act(st, { slot: 0, kind: 'trainer', moveId: 19001, target: 'center', allyTarget: 0 });
  assert.deepStrictEqual([run(cell, potion), run(cell, potion, [1])], [['［迷你傷藥Ｇ：招式後招式計量槽增加Ｇ９］計量槽+3'], ['［迷你傷藥Ｇ：招式後招式計量槽增加Ｇ９］計量槽+2']]);
  assert.deepStrictEqual(run(() => trio(CRYS_ARC), potion), []);   // 沒點那一格
  const hugh = () => trio('10147400000', { moves: [488, 19001], grid: cellsOf('10147400000', '迷你傷藥Ｇ：招式後招式計量槽增加Ｇ９') });   // 阿修（學院）的同一格，迷你傷藥Ｇ要帶上
  assert.deepStrictEqual(run(hugh, potion), ['［迷你傷藥Ｇ：招式後招式計量槽增加Ｇ９］計量槽+3']);
  // 久等了！照說明的順序：先加計量槽，再提高防禦
  const st = trio(MAO_SP23);
  const events = mao(st).events, at = re => events.findIndex(e => re.test(e));
  assert.ok(at(/計量槽\+6/) >= 0 && at(/計量槽\+6/) < at(/防禦\+/), events.join(' / '));
});

t('青草滑梯（freeIf）：青草場地時不耗計量槽；其他場地、青草場地時間已到照耗 3 格；下次計量槽消耗０狀態照樣用掉', () => {
  for (const id of ['10002100000', '10004000008']) {   // 美極套裝琴音、鬥子＆葉伊布
    const use = (terrain, freeNext, gauge = 0) => {
      const st = duo(id);
      if (terrain) st.field.terrain = { type: terrain, until: terrain === 'ended' ? st.t : Infinity };
      if (terrain === 'ended') st.field.terrain.type = 'grass';   // 時間到了但還沒清掉
      st.units[0].freeNext = freeNext;
      const shown = E.availableActions(st, 0).find(a => a.move.id === 803).cost;
      st.gauge = gauge;   // 0：要耗計量槽的話得先等
      const r = E.act(st, { slot: 0, kind: 'move', moveId: 803, target: 'center' });
      return [shown, r.waits ? 'waited' : 'no wait', st.units[0].freeNext, st.gauge >= gauge];
    };
    assert.deepStrictEqual(use('grass', false), [0, 'no wait', false, true]);
    assert.deepStrictEqual(use('grass', false, 5), [0, 'no wait', false, true]);   // 5 格不會被扣
    assert.deepStrictEqual(use('grass', true), [0, 'no wait', false, true]);
    assert.deepStrictEqual([use('electric', false), use(null, false), use('ended', false)], [[3, 'waited', false, true], [3, 'waited', false, true], [3, 'waited', false, true]]);
    assert.deepStrictEqual(use(null, false, 5).slice(0, 2).concat(use(null, false, 5)[3]), [3, 'no wait', false]);   // 5 格時扣 3 格
    assert.deepStrictEqual(use(null, true), [0, 'no wait', false, true]);
  }
});

// ── 盤點第一大項之 8：個別缺少的條件 ──
const LARRY_S = '10304400000', MELA = '10320000000';
const syncBoosts = st => st.units.filter(Boolean).map(u => u.upNext.sync || 0);

t('青木（度假服）：我方能力真的提高時，被提高的那對拍組下次拍組招式威力增強+1（每個效果各一次）', () => {
  let st = squad([LARRY_S, '10090000000']);
  trainerMove(st, 13044);   // 我方全體 防禦+4、特防+4、命中率+1：3 個效果
  assert.deepStrictEqual(syncBoosts(st), [3, 3]);
  st = squad([LARRY_S, '10090000000']);
  E.act(st, { slot: 1, kind: 'trainer', moveId: 19010, target: 'center' });   // 大吾的力量強化：只有大吾提高
  assert.deepStrictEqual(syncBoosts(st), [0, 1]);
  st = squad([LARRY_S, '10090000000']);
  st.units[1].stages.atk = 6;   // 已到上限，沒有提高
  E.act(st, { slot: 1, kind: 'trainer', moveId: 19010, target: 'center' });
  assert.deepStrictEqual(syncBoosts(st), [0, 0]);
  st = squad(['10090000000', LARRY_S]);   // 青木在第 2 格也一樣
  trainerMove(st, 19010);
  assert.deepStrictEqual(syncBoosts(st), [1, 0]);
});

t('青木（度假服）：「提高的幅度變成２倍」也算我方能力提高，有提高才算、每對拍組一次', () => {
  const st = squad(['10160400000', LARRY_S, '10090000000']);
  for (const u of st.units) { for (const k of Object.keys(u.stages)) u.stages[k] = 0; u.upNext.sync = 0; }   // 清掉上場時的提高
  Object.assign(st.units[0].stages, { atk: 2, def: 1 });
  st.units[2].stages.spe = 6;   // 已到上限，沒有變化
  st.gauge = 99;
  E.act(st, { slot: 0, kind: 'move', moveId: 6169, target: 'center' });
  assert.deepStrictEqual(syncBoosts(st), [1, 0, 0]);
});

t('PasioNavi 的分段表：能力提高、下次拍組招式增強越多，HP 越低，減拍組倒數和加下次增強照表', () => {
  const run = (id, kind, moveId, prep, cat) => {
    const st = fxBattle(id), u = st.units[0];
    for (const e of Object.values(st.enemies)) Object.assign(e, { hp: 1e9, maxHp: 1e9 });
    prep(st, u); st.syncCd = 9;
    const up0 = cat ? u.upNext[cat] : 0;
    const r = E.act(st, { slot: 0, kind, moveId, target: 'center' });
    const cut = r.events.filter(x => /^拍組倒數 \d+→\d+$/.test(x)).reduce((sum, x) => { const [a, b] = x.match(/(\d+)→(\d+)/).slice(1).map(Number); return sum + a - b; }, 0);
    return [cut, cat ? u.upNext[cat] - up0 : null];
  };
  const dl = [0, 1, 1, 2, 2, 3, 3], stages = [0, 1, 2, 3, 4, 5, 6];
  const open = id => u => { u.open[id] = true; u.hasUsedMove = true; };
  const cuts = list => list.map(([c]) => c), gains = list => list.map(([, g]) => g);
  // 明耀（學院）還要再更快！：速度 → 減倒數、下次特殊增強
  const mei = stages.map(s => run('10290400000', 'trainer', 12904, (st, u) => { u.stages.spe = s; }, 'spec'));
  assert.deepStrictEqual([cuts(mei), gains(mei)], [dl, dl], '12904');
  assert.deepStrictEqual(run('10290400000', 'trainer', 12904, (st, u) => { u.stages.spe = -2; }, 'spec'), [0, 0], '12904 速度 −2');
  // 阿爾套裝哈烏 電光・天閃：速度 → 下次物理增強
  assert.deepStrictEqual(gains(stages.map(s => run('10098900000', 'move', 6243, (st, u) => { open(6243)(u); u.stages.spe = s; }, 'phys'))), dl, '6243');
  // 阿爾套裝小剛 尖石攻擊・天穿：防禦（要提高才開放）→ 減倒數、下次物理增強
  const brock = stages.slice(1).map(s => run('10015900000', 'move', 6173, (st, u) => { u.stages.def = s; }, 'phys'));
  assert.deepStrictEqual([cuts(brock), gains(brock)], [dl.slice(1), dl.slice(1)], '6173');
  // 風露（2025夏季）晴陽日光束（日照強烈時直接攻擊）：速度 → 下次特殊增強（另有別的效果固定加的，比較和速度 0 的差）
  const skyla = gains(stages.map(s => run('10016420000', 'move', 6136, (st, u) => { open(6136)(u); u.stages.spe = s; st.field.weather = { key: 'sunny', ex: false, until: Infinity }; }, 'spec')));
  assert.deepStrictEqual(skyla.map(g => g - skyla[0]), dl, '6136');
  // 阿爾套裝阿響 展現靈魂的光輝！：下次拍組招式增強 0～10 → 減倒數
  assert.deepStrictEqual(cuts([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => run('10112900000', 'trainer', 11122, (st, u) => { u.upNext.sync = n; }))), [1, 1, 1, 1, 2, 2, 2, 3, 3, 3, 4], '11122');
  // 越橘（便裝）還沒有結束！：自己的 HP 71% 以上減 1、41% 以上減 2、11% 以上減 3、更低減 4
  assert.deepStrictEqual(cuts([100, 71, 70.9, 41, 40, 11, 10, 1].map(hp => run('10048800001', 'trainer', 10487, (st, u) => { E.setAllyHp(st, u, hp); }))), [1, 1, 2, 2, 3, 3, 4, 4], '10487');
  // 美極套裝竹蘭（杖尾鱗甲龍）我心激昂！：自己的 HP 全滿就有 1、50% 以下 2、33% 以下 3；要害率同樣的階數
  const crits = [];
  assert.deepStrictEqual(cuts([100, 51, 50, 34, 33, 1].map(hp => run('10091010000', 'trainer', 10911, (st, u) => { E.setAllyHp(st, u, hp); u.stages.crit = 0; crits.push(u); }))), [1, 1, 2, 2, 3, 3], '10911');
  assert.deepStrictEqual(crits.map(u => u.stages.crit), [1, 1, 2, 2, 3, 3], '10911 要害率');
});

t('阿爾套裝小剛 尖石攻擊・天穿：威力照 PoMaTools 分段，防禦 +1〜+2 ×1、+3〜+4 ×2、+5〜+6 ×3（statStageTable）', () => {
  const st = duo('10015900000'), u = st.units[0], move = u.moves.find(m => m.id === 6173);
  const at = s => { u.stages.def = s; return E.calcDamage(st, u, move, 'center', { nTargets: 1 }); };
  const base = at(1).avg;
  assert.deepStrictEqual([1, 2, 3, 4, 5, 6].map(s => Math.round(at(s).avg / base * 100) / 100), [1, 1, 2, 2, 3, 3]);
  assert.ok(at(6).lines.some(([, v]) => v.includes('防禦提高 6 階 ×3')), JSON.stringify(at(6).lines));
  // 其他 powerByStatStage 的招式照舊線性（+6 ×2）
  const gen = { ...move, statStageTable: undefined };
  u.stages.def = 6; const six = E.calcDamage(st, u, gen, 'center', { nTargets: 1 }).avg;
  u.stages.def = 0; const zero = E.calcDamage(st, u, gen, 'center', { nTargets: 1 }).avg;
  assert.ok(Math.abs(six / zero - 2) < 0.01, `${six} / ${zero}`);
});

t('7 招同步招式的威力倍率照 PoMaTools 的每階公式（使用者 2026-12-20 核對）', () => {
  const cases = [
    // [拍組, 招式, 設定, [[階數, 記錄裡的倍率文字], ...]]
    ['10014900000', 6062, (u, e, n) => { u.upNext.phys = n; }, [[0, '依下次威力增強提升威力 ×1.00'], [4, '依下次威力增強提升威力 ×1.20'], [10, '依下次威力增強提升威力 ×1.50']]],
    ['10289000000', 6024, (u, e, n) => { u.stages.spe = n; }, [[1, '速度提高 1 階 ×1.500'], [6, '速度提高 6 階 ×4.000']]],
    ['10140000001', 6030, (u, e, n) => { u.stages.spa = n; }, [[1, '特攻提高 1 階 ×1.050'], [6, '特攻提高 6 階 ×1.300']]],
    ['10318000000', 6083, (u, e, n) => { u.stages.spe = n; }, [[1, '速度提高 1 階 ×1.100'], [6, '速度提高 6 階 ×1.600']]],
    ['10346000000', 6245, (u, e, n) => { u.stages.atk = n; }, [[1, '攻擊提高 1 階 ×1.200'], [6, '攻擊提高 6 階 ×2.200']]],
    ['10123800000', 6074, (u, e, n) => { e.stages.spd = -n; }, [[1, '對手能力降低 1 階 ×1.050'], [6, '對手能力降低 6 階 ×1.300']]],
    // 咬碎・暴食：防禦和特防提高的階數加總，降低的算 0
    ['10140110000', 6095, (u, e, [def, spd]) => Object.assign(u.stages, { def, spd }),
      [[[3, 3], '防禦＋特防提高 6 階 ×2.500'], [[6, -3], '防禦＋特防提高 6 階 ×2.500'], [[6, 6], '防禦＋特防提高 12 階 ×4.000']]],
  ];
  for (const [id, moveId, set, rows] of cases) {
    const st = duo(id), u = st.units[0], move = u.moves.find(m => m.id === moveId);
    for (const [n, text] of rows) {
      set(u, st.enemies.center, n);
      const { lines } = E.calcDamage(st, u, move, 'center', { nTargets: 1 });
      assert.ok(lines.some(([, v]) => v.includes(text)), `${moveId} ${n}: ${JSON.stringify(lines)}`);
    }
  }
  // 沒寫 powerByBoostPer 的照舊每階 +100%（赤紅 寶鱗之逆鱗 6143）
  const st = duo('10000400000'), u = st.units[0];
  u.upNext.spec = 3;
  const { lines } = E.calcDamage(st, u, u.moves.find(m => m.id === 6143), 'center', { nTargets: 1 });
  assert.ok(lines.some(([, v]) => v.includes('依下次威力增強提升威力 ×4.00')), JSON.stringify(lines));
});

t('凰檗：太晶爆發・琥珀和同步招式一樣，攻擊每提高 1 階威力 +20%，最多 ×2.2（PoMaTools、PasioNavi）', () => {
  const st = duo('10346000000'), u = st.units[0], move = u.moves.find(m => m.id === 4062);
  const mult = n => { u.stages.atk = n; return E.calcDamage(st, u, move, 'center', { nTargets: 1 }).lines.map(([, v]) => v).find(v => v.includes('攻擊提高')); };
  assert.deepStrictEqual([1, 3, 6].map(mult), ['攻擊提高 1 階 ×1.200', '攻擊提高 3 階 ×1.600', '攻擊提高 6 階 ×2.200']);
});

t('瑪俐 依花紋不同威力提升：滿腹花紋電屬性、空腹花紋惡屬性 +50%（PoMaTools、PasioNavi）', () => {
  const st = duo('10245000000'), u = st.units[0];
  const zone = (moveId, form) => {
    u.form = form;
    const { lines } = E.calcDamage(st, u, u.moves.find(m => m.id === moveId), 'center', { nTargets: 1 });
    return (lines.find(([k]) => k === '威力加算區') || [, ''])[1];
  };
  assert.ok(zone(84, 'full').includes('依花紋不同威力提升 +50%'), zone(84, 'full'));     // 電擊
  assert.ok(zone(643, 'hangry').includes('依花紋不同威力提升 +50%'), zone(643, 'hangry'));   // 囂張
  assert.ok(!zone(84, 'hangry').includes('依花紋不同威力提升'), zone(84, 'hangry'));
  assert.ok(!zone(643, 'full').includes('依花紋不同威力提升'), zone(643, 'full'));
});

t('梅洛可 爆炎之魔法火焰：防禦降低越多拍組倒數減少越多（PasioNavi 對照表），之後降低的能力轉為提高', () => {
  const cut = def => {
    const st = duo(MELA);
    Object.assign(st.units[0].stages, { spa: 2, def });
    st.syncCd = 9; st.gauge = 99;
    E.act(st, { slot: 0, kind: 'move', moveId: 6096, target: 'center' });
    return 9 - 1 - st.syncCd;   // 扣掉行動本身的 1 次
  };
  assert.deepStrictEqual([0, -1, -2, -3, -4, -5, -6].map(cut), [0, 1, 1, 2, 2, 3, 3]);
  const withLarry = stages => {
    const st = squad([MELA, LARRY_S]);
    Object.assign(st.units[0].stages, { spa: 2, ...stages });
    st.gauge = 99;
    return [st, E.act(st, { slot: 0, kind: 'move', moveId: 6096, target: 'center' })];
  };
  const [st, r] = withLarry({ def: -3, spe: -1 });
  assert.deepStrictEqual([st.units[0].stages.def, st.units[0].stages.spe, st.units[0].stages.spa], [3, 1, 2]);
  assert.ok(r.events.some(x => x.includes('防禦-3→+3、速度-1→+1')));
  // 一次轉好幾項只算一次能力提高（另外 1 次是攻擊時閃避率提升）
  assert.strictEqual(syncBoosts(st)[0] - syncBoosts(withLarry({})[0])[0], 1);
});

t('竹蘭 跺腳：上一次寶可夢招式沒命中時威力 ×2；道具不算也不中斷，命中後恢復', () => {
  const st = duo('10091000000');
  st.cfg.critAssume = 'miss';
  const stomp = miss => { st.gauge = 99; return E.act(st, { slot: 0, kind: 'move', moveId: 660, target: 'center', miss }); };
  const base = Number(powerLine(stomp().hits[0].d));
  stomp(true);
  trainerMove(st, 19010);
  const after = stomp().hits[0].d;
  assert.strictEqual(Number(powerLine(after)), base * 2);
  assert.ok(after.lines.some(([k, v]) => k === '招式條件' && v.includes('上次招式失敗')));
  assert.strictEqual(Number(powerLine(stomp().hits[0].d)), base);
});

t('小照 真打秘劍・千重濤：連續成功每次 +20%、最多 +60%；其他寶可夢招式或沒命中歸零，道具、拍組招式不中斷', () => {
  const st = duo('10291000000');
  st.cfg.critAssume = 'miss';
  st.field.hazard = 'dark';
  const go = (moveId, kind = 'move', miss) => { st.gauge = 99; return E.act(st, { slot: 0, kind, moveId, target: 'center', miss }); };
  const blade = () => Number(powerLine(go(6031).hits[0].d));
  const base = blade();
  const ratio = () => +(blade() / base).toFixed(1);
  assert.deepStrictEqual([ratio(), ratio(), ratio(), ratio()], [1.2, 1.4, 1.6, 1.6]);
  go(845);
  assert.strictEqual(blade(), base);
  go(19000, 'trainer');
  assert.strictEqual(ratio(), 1.2);
  st.syncCd = 0; E.act(st, { slot: 0, kind: 'sync', target: 'center' });
  assert.strictEqual(ratio(), 1.4);
  go(845, 'move', true);
  assert.strictEqual(blade(), base);
});

t('小南（2023夏季）翱翔夜空吧！：防禦提高時攻擊也同等提高，防禦沒提高時攻擊不變', () => {
  const atkAfter = def => { const st = duo('10030400000'); st.units[0].stages.def = def; trainerMove(st, 10304); return st.units[0].stages.atk; };
  assert.deepStrictEqual([atkAfter(0), atkAfter(-2), atkAfter(3)], [0, 0, 3]);
});

t('蓋伊 日光束・四式：超級進化後不用日照也跳過等待直接攻擊', () => {
  const solar = mega => {
    const st = duo('10367000000');
    st.field.circles.kalos_phys = { until: Infinity };
    st.units[0].mega = mega; st.gauge = 99;
    return E.act(st, { slot: 0, kind: 'move', moveId: 6217, target: 'center' }).hits.length > 0;
  };
  assert.deepStrictEqual([solar(false), solar(true)], [false, true]);
});

t('allyStatUp：擊中要害率不算、奪來的能力不算；自己的效果被「不但不會降低反而等量提高」轉成提高的算', () => {
  const counter = { name: '測試青木', triggers: [{ on: 'allyStatUp', do: [{ op: 'upNext', cat: 'sync', who: 'actingAlly', n: 1 }] }] };
  const own = (id, onUse) => ({ id, name: `招式${id}`, group: 'move', type: 'fighting', cat: 'status', power: 0, acc: 0, gauge: 0, target: 'self', onUse });
  const moves = [own(901, [{ op: 'stat', who: 'self', stat: 'crit', n: 3 }]), own(902, [{ op: 'stat', who: 'self', stat: 'def', n: -1 }]), own(903, [{ op: 'stealRaises', who: 'opps' }])];
  const boost = (moveId, passives) => {
    const st = battle(testPair(moves[0], { moves, passives: [counter, ...passives] }), { config: { foeActs: false } });
    st.enemies.center.stages.atk = 2;
    E.act(st, { slot: 0, kind: 'move', moveId, target: 'center' });
    return [st.units[0].upNext.sync || 0, st.units[0].stages.crit, st.units[0].stages.def, st.units[0].stages.atk];
  };
  assert.deepStrictEqual(boost(901, []), [0, 3, 0, 0]);
  assert.deepStrictEqual(boost(902, [{ name: '反轉', reverseStatDrop: true }]), [1, 0, 1, 0]);
  assert.deepStrictEqual(boost(902, []), [0, 0, -1, 0]);
  assert.deepStrictEqual(boost(903, []), [0, 0, 0, 2]);
});

t('八朔 巨劍突擊・頂：手動減拍只套用於首次命中，指定 0 也取消提醒', () => {
  for (const syncCut of [0, 1, 2, 3, 4, -1, 5, 1.5]) {
    const st = duo('10335000000');
    st.units[0].hasUsedMove = true;
    st.syncCd = 9;
    const act = () => E.act(st, { slot: 0, kind: 'move', moveId: 6167, target: 'center', syncCut });
    const valid = [0, 1, 2, 3, 4].includes(syncCut);
    assert.strictEqual(act().syncCutMax, 4);
    assert.strictEqual(st.syncCd, 8 - (valid ? syncCut : 0));
    assert.strictEqual(!!st.syncCdUpTo, !valid);
    st.units[0].uses[6167] = 0;
    assert.strictEqual(act().syncCutMax, undefined);
    assert.strictEqual(st.syncCd, 7 - (valid ? syncCut : 0));
  }
});

t('八朔 巨劍突擊・頂：拍組倒數再減多少（0～4）不知道，不扣；剩 4 以下時，拍組招式的提醒改說不一定，用過拍組招式就不再提', () => {
  const run = (cd, first = true) => {
    const st = duo('10335000000');
    st.units[0].hasUsedMove = true; st.syncCd = cd + 1;   // 巨劍突擊・頂要先使出 1 次招式；行動本身扣 1 次
    const hit = first && E.act(st, { slot: 0, kind: 'move', moveId: 6167, target: 'center' }), left = hit && st.syncCd;
    const sync = () => { st.syncCd = cd; return E.act(st, { slot: 0, kind: 'sync', target: 'center' }).warn.find(w => w.startsWith('拍組倒數還剩')); };
    return [left, hit && hit.events.some(x => x.includes('再減少 0～4')), sync(), sync()];
  };
  const no = n => `拍組倒數還剩 ${n}，這時還不能使出拍組招式`, maybe = n => `拍組倒數還剩 ${n}，但「巨劍突擊・頂」會再減少 0～4（未模擬），不一定能使出拍組招式`;
  assert.deepStrictEqual([run(1), run(4), run(5)], [[1, true, maybe(1), no(1)], [4, true, maybe(4), no(4)], [5, true, no(5), no(5)]]);
  assert.deepStrictEqual([run(4, false), run(0)], [[false, false, no(4), no(4)], [0, true, undefined, undefined]]);
});

t('梅洛可 爆炎之魔法火焰：防禦沒有降低時不減拍組倒數，也不寫紀錄、不加動畫', () => {
  const st = duo(MELA);
  st.units[0].stages.spa = 2;
  st.syncCd = 9; st.gauge = 99;
  const r = E.act(st, { slot: 0, kind: 'move', moveId: 6096, target: 'center' });
  assert.deepStrictEqual([st.syncCd, r.events.some(e => e.includes('拍組倒數')), !!r.animParts?.parts?.syncCd], [8, false, false]);
});

t('梅洛可 爆炎之魔法火焰：防禦降低越多威力越大（PoMaTools 的倍率），用出招前的防禦階段', () => {
  const power = def => {
    const st = duo(MELA);
    Object.assign(st.units[0].stages, { spa: 2, def });
    const lines = fxLines(st, moveOf(st, 6096));
    return [(lines['招式條件'] || '').match(/自己防禦降低 \d 階 ×[\d.]+/)?.[0] || '', lines['最終威力']];
  };
  assert.deepStrictEqual([0, 2, -1, -2, -3, -4, -5, -6].map(power), [['', '300'], ['', '300'],
    ['自己防禦降低 1 階 ×1.17', '351'], ['自己防禦降低 2 階 ×1.33', '399'], ['自己防禦降低 3 階 ×1.50', '450'],
    ['自己防禦降低 4 階 ×1.67', '501'], ['自己防禦降低 5 階 ×1.84', '552'], ['自己防禦降低 6 階 ×2.00', '600']]);
  const dealt = def => {
    const st = duo(MELA);
    Object.assign(st.units[0].stages, { spa: 2, def });
    st.gauge = 99;
    const r = E.act(st, { slot: 0, kind: 'move', moveId: 6096, target: 'center' });
    return [r.hits[0].d.noCrit.avg, st.units[0].stages.def];
  };
  const [[plain], [boosted, after]] = [dealt(0), dealt(-6)];
  assert.strictEqual(after, 6);   // 打完才把 −6 轉成 +6
  assert.ok(Math.abs(boosted / plain - 2) < 0.01, `${boosted} / ${plain}`);
});

t('瑪俐（2021夏季）怎麼能輸吶！：防禦提高時特防同等提高，攻擊提高時速度同等提高', () => {
  const after = (atk, def) => {
    const st = duo('10245400000');
    for (const k of Object.keys(st.units[0].stages)) st.units[0].stages[k] = 0;
    Object.assign(st.units[0].stages, { atk, def });
    trainerMove(st, 12454);
    return [st.units[0].stages.spd, st.units[0].stages.spe];
  };
  assert.deepStrictEqual([after(2, 3), after(0, 0), after(-1, -2)], [[3, 2], [0, 0], [0, 0]]);
});

// ── 盤點第一大項之 6：防禦狀態（米莫莎的碉堡、廣域防守）──
const MIMOSA = '10336000000';
const GUARD_CELLS = ['防禦成功時防禦４↓Ｇ９', '防禦成功時特防４↓Ｇ９', '防禦成功時賦予物理增強(１)Ｇ９', '防禦成功時ＨＰ回復９', '防禦成功時賦予特殊增強(１)Ｇ９', '防禦成功時計數加速９'];
const guardUp = (st, moveId) => { st.gauge = 99; return E.act(st, { slot: 0, kind: 'move', moveId, target: 'center' }); };

t('米莫莎 碉堡：防禦中只能再選碉堡解除；擋下對手的物理招式後解除，對手中毒，石盤和被動的「防禦成功時」發動', () => {
  const st = duo(MIMOSA, { grid: cellsOf(MIMOSA, ...GUARD_CELLS) });
  guardUp(st, 623);
  const u = st.units[0];
  assert.deepStrictEqual([u.protecting, u.uses[623]], [623, 1]);
  const acts = E.availableActions(st, 0);
  assert.deepStrictEqual(acts.filter(a => a.ok).map(a => a.move.id), [623]);   // 毒針、廣域防守、訓練家招式、太晶爆發、拍組招式都不行
  assert.strictEqual(acts.find(a => a.move.id === 623).cost, 0);
  for (const k of Object.keys(u.stages)) u.stages[k] = 0;
  const team = st.units.filter(Boolean);
  for (const x of team) Object.assign(x.upNext, { phys: 0, spec: 0 });
  Object.assign(st, { syncCd: 5 });
  u.uses[4047] = 1;
  E.setAllyHp(st, u, 50);
  E.setAllyHp(st, team[1], 50);
  const r = E.act(st, foeHit({ slot: 0 }));
  assert.ok(r.events[0].includes('防禦狀態擋下了這一招'));
  assert.deepStrictEqual([u.protecting, u.foeHits || 0, !!st.enemies.left.status.poison], [null, 0, true]);
  assert.deepStrictEqual(Object.values(st.enemies).map(e => e.stages.spd), [-4, -4, -4]);
  assert.ok(r.events.includes('［防禦成功時防禦４↓Ｇ９］對手防禦-4'));   // 小剛的對手防禦不會降低，只看紀錄
  assert.deepStrictEqual(team.map(x => [x.upNext.phys, x.upNext.spec]), [[1, 1], [1, 1]]);
  assert.deepStrictEqual([st.syncCd, u.uses[4047], u.hpPct, team[1].hpPct], [4, 0, 70, 50]);   // ＨＰ回復只回自己
  // 擋下特殊招式：不會讓對手中毒
  guardUp(st, 623);
  E.act(st, foeHit({ slot: 0, foe: 'right' }, { cat: '特殊' }));
  assert.deepStrictEqual([u.protecting, !!st.enemies.right.status.poison], [null, false]);
});

t('防禦狀態擋不下對手的拍組招式和變化招式；碉堡被全體招式打到時只擋自己', () => {
  const st = duo(MIMOSA);
  const u = st.units[0], mate = st.units[1];
  guardUp(st, 623);
  E.act(st, foeHit({ slot: 0, sync: true }));
  E.act(st, foeHit({ slot: 0 }, { cat: '變化' }));
  assert.strictEqual(u.protecting, 623);
  E.act(st, foeHit({ slot: 0, all: undefined }, { target: '全體' }));
  assert.deepStrictEqual([u.protecting, u.foeHits || 0, mate.foeHits || 0], [null, 0, 1]);
});

t('米莫莎 廣域防守：只擋以我方全體為對象的招式，擋下時我方全體都不受影響', () => {
  const st = duo(MIMOSA);
  const u = st.units[0], mate = st.units[1];
  guardUp(st, 469);
  E.act(st, foeHit({ slot: 0 }));   // 單體招式照樣打到
  assert.deepStrictEqual([u.protecting, u.foeHits || 0], [469, 1]);
  const r = E.act(st, foeHit({ slot: 0, all: undefined, miss: true }, { target: '全體' }));
  assert.deepStrictEqual([u.protecting, u.foeHits, mate.foeHits || 0, r.events[0].includes('沒命中')], [null, 1, 0, false]);
  // 計算頁沒有對手招式資料時用 all: true 指定打全體，也算以我方全體為對象
  guardUp(st, 469);
  E.act(st, foeHit({ slot: 0, all: true }));
  assert.deepStrictEqual([u.protecting, u.foeHits, mate.foeHits || 0], [null, 1, 0]);
});

t('防禦狀態：擋下的拍組不受招式和館主被動的追加效果影響；廣域防守擋下時整招都沒有效果', () => {
  const rockSlide = { kind: 'foe', foe: 'center', slot: 0, move: G.leaders.find(l => l.key === 'brock').npcs.center.moves.find(m => m.zh === '岩崩') };   // 全體、30% 畏縮；中央的被動讓速度 −1
  const effects = guard => {
    const st = duo(MIMOSA);
    st.cfg.chanceAssume = 'apply';
    st.setup.round = 2;
    guardUp(st, guard);
    E.act(st, rockSlide);
    return [st.units[0].stages.spe, ...st.units.filter(Boolean).map(u => !!u.status.flinch)];   // 大吾的速度不會降低，只看畏縮
  };
  assert.deepStrictEqual(effects(623), [0, false, true]);
  assert.deepStrictEqual(effects(469), [0, false, false]);
  // 對手自己的追加效果：還打到其他拍組就照樣發揮，整招被擋下就沒有
  const selfBuff = guard => {
    const st = duo(MIMOSA);
    st.setup.gym = { ...st.setup.gym, enemyMoveFx: { ...st.setup.gym.enemyMoveFx, 測試: [{ who: 'foeTeam', stat: 'atk', n: 1 }] } };
    guardUp(st, guard);
    E.act(st, foeHit({ slot: 0, all: undefined }, { target: '全體' }));
    return st.enemies.left.stages.atk || 0;
  };
  assert.deepStrictEqual([selfBuff(623), selfBuff(469)], [1, 0]);
});

t('防禦狀態：再次使用同一招只解除，不耗計量槽和次數；次數用完時仍可解除', () => {
  const st = duo(MIMOSA);
  const u = st.units[0];
  guardUp(st, 623);
  st.gauge = 0;
  const r = E.act(st, { slot: 0, kind: 'move', moveId: 623, target: 'center' });
  assert.deepStrictEqual([r.protectReleased, u.protecting, u.uses[623], r.waits || 0, r.t1 > r.t0], [true, null, 1, 0, true]);
  guardUp(st, 623);
  assert.strictEqual(u.uses[623], 2);
  assert.ok(E.availableActions(st, 0).find(a => a.move.id === 623).ok);
  assert.deepStrictEqual(guardUp(st, 623).warn, []);
  assert.strictEqual(u.protecting, null);
});

// 古魯夏（浩大鯨）絕冰雪崩：第一次進入防禦狀態，再用一次解除並攻擊；防禦中被打到時無效並以２倍威力反擊
const GRUSHA = '10294000000';
const avalanche = st => { st.gauge = 99; st.units[0].stages.def = 1; return E.act(st, { slot: 0, kind: 'move', moveId: 6043, target: 'center' }); };

t('古魯夏（浩大鯨）絕冰雪崩：第一次只進入防禦狀態（次數、拍組倒數在這次算），再用一次解除並攻擊（不再扣次數、不減倒數）', () => {
  const st = duo(GRUSHA), u = st.units[0];
  st.syncCd = 9;
  const enter = avalanche(st);
  assert.deepStrictEqual([u.protecting, u.uses[6043], st.syncCd, enter.hits.length, enter.dmg], [6043, 1, 8, 0, 0]);
  const hit = avalanche(st);
  assert.deepStrictEqual([u.protecting, u.uses[6043], st.syncCd, hit.hits.map(h => h.pos)], [null, 1, 8, ['center']]);
  assert.ok(hit.dmg > 0 && hit.events.some(x => x.includes('解除防禦狀態並攻擊')));
});

t('古魯夏（浩大鯨）絕冰雪崩：防禦中被打到時那一招無效，解除後以２倍威力反擊出招的對手，降低它的攻擊和特攻３階段', () => {
  const st = duo(GRUSHA), u = st.units[0];
  avalanche(st);
  const move = u.moves.find(m => m.id === 6043);
  const plain = E.calcDamage(st, u, move, 'left', { nTargets: 1 }).avg;
  const r = E.act(st, foeHit({ slot: 0 }));
  assert.ok(r.events[0].includes('防禦狀態擋下了這一招'));
  assert.deepStrictEqual([u.protecting, u.foeHits || 0, st.enemies.left.stages.atk, st.enemies.left.stages.spa], [null, 0, -3, -3]);
  assert.deepStrictEqual((r.extra || []).map(x => [x.pos, x.name]), [['left', '絕冰雪崩（反擊）']]);
  const counter = r.extra[0];
  assert.ok(counter.d.lines.some(([, v]) => v === '反擊 ×2'));
  assert.ok(Math.abs(counter.d.avg / plain - 2) < 0.01, `${counter.d.avg} vs ${plain}`);
  assert.strictEqual(r.dmg, counter.dealt);
  // 打隊友的單體招式不會被擋，也不反擊
  avalanche(st);
  const other = E.act(st, foeHit({ slot: 1 }));
  assert.deepStrictEqual([u.protecting, (other.extra || []).length], [6043, 0]);
  // 全體招式擋下並反擊
  const all = E.act(st, foeHit({ slot: 0, all: undefined, foe: 'right' }, { target: '全體' }));
  assert.deepStrictEqual([u.protecting, (all.extra || []).map(x => x.pos)], [null, ['right']]);
});

t('鬥也（2020秋季）：隊友反擊打倒對手時也 +1', () => {
  const atk = (...at) => {
    const st = squad([GRUSHA, HILBERT_FALL]);
    avalanche(st);
    const r = E.act(oneHp(st, ...at), foeHit({ slot: 0 }));
    assert.strictEqual(r.extra.length, 1);
    return st.units[1].stages.atk;
  };
  assert.deepStrictEqual([atk(), atk('left')], [0, 1]);
});

t('古魯夏（浩大鯨）絕冰雪崩：反擊用掉下次物理招式威力增強；防禦中防禦降到 0 也還能解除', () => {
  const st = duo(GRUSHA), u = st.units[0];
  avalanche(st);
  u.upNext.phys = 5;
  const r = E.act(st, foeHit({ slot: 0 }));
  assert.ok(r.extra[0].d.lines.some(([k, v]) => k === '威力加算區' && v.includes('下次物理招式威力增強 5 階')));
  assert.strictEqual(u.upNext.phys, 0);
  assert.ok(r.events.some(x => x.includes('下次物理招式威力增強 5 階用掉')));
  // 防禦降到 0：解除不看「自己的防禦未處於提高狀態時」的封印
  avalanche(st);
  u.stages.def = 0;
  const release = E.availableActions(st, 0).find(a => a.move.id === 6043);
  assert.deepStrictEqual([release.ok, release.why], [true, '']);
  st.gauge = 99;
  const hit = E.act(st, { slot: 0, kind: 'move', moveId: 6043, target: 'center' });
  assert.ok(hit.dmg > 0 && !hit.warn.some(w => w.includes('還沒開放')), hit.warn.join(' / '));
  // 沒在防禦的時候照樣封印
  assert.strictEqual(E.availableActions(st, 0).find(a => a.move.id === 6043).ok, false);
});

t('防禦狀態：等畏縮的期間被對手打掉時，再選碉堡是重新進入防禦狀態，不是解除', () => {
  const st = duo(MIMOSA);
  Object.assign(st.cfg, { enemyMode: 'gauge', foeActs: true });
  guardUp(st, 623);
  const u = st.units[0];
  u.status.flinch = { until: st.t + 3, acts: Infinity };
  st.enemyIdx = 3; st.foeGauge = st.foeGaugeMax;   // 下一個是左邊的對手，用單體招式打米莫莎
  const r = guardUp(st, 623);
  assert.ok(r.events.includes('米莫莎進入防禦狀態') && !r.events.includes('米莫莎解除了防禦狀態'), r.events.join(' / '));
  assert.strictEqual(u.uses[623], 2);
});

t('連續攻擊２～５次：每一下各自取整、各自封頂，再乘平均 3.5 次', () => {
  const g = gearSetup({});
  const calc = m => E.calcDamage(g.st, g.st.units[0], m, 'center', { forceCrit: false });
  const one = calc(g.mv), many = calc({ ...g.mv, id: 53, hitRange: [2, 5] });
  assert.deepStrictEqual([one.max, many.min, many.max], [10150, Math.round(one.min * 3.5), 35525]);
  assert.strictEqual(Object.fromEntries(many.lines)['連續攻擊'], '平均 3.5 次（2～5 次隨機）');
  g.st.units[0].base.atk = 30000;
  assert.strictEqual(calc({ ...g.mv, id: 53, power: 1000, hitRange: [2, 5] }).max, Math.round(9999999 * 3.5));
});

t('種子機關槍：11 段平均加權要害後剛好 136.5，應進位到 137', () => {
  const st = battle(realPair('10199000000'), { rules: [] }), u = st.units[0];
  st.syncBuff = 0;
  u.base.atk = 297;
  u.stages.crit = 2;
  st.enemies.center.def = 75;
  // 未擊中要害的 11 段合計 305，要害 460，期望值 (305 + (460 - 305) × 0.8) × 3.5 ÷ 11。
  assert.strictEqual(E.calcDamage(st, u, moveOf(st, 331), 'center').avg, 137);
});

t('春風之鱗射：抽到 3／4／5 擊依序增加隨機能力、下次零消耗、物理增強，文柚果另減拍', () => {
  const run = (draw, used = 3, damageRoll = 'roll') => {
    const st = fxBattle('10245420000', { config: { damageRoll, randomAssume: 'roll' } }), u = st.units[0];
    u.stages.atk = 1;
    u.uses[18500] = used;
    st.rng = () => 0;   // 隨機能力選攻擊
    st.damageRng = () => draw;
    const before = st.syncCd, r = useMove(st, 6117);
    return [r.hits[0].d.hits, u.stages.atk, u.freeNext, u.upNext.phys, u.uses[18500], before - st.syncCd];
  };
  assert.deepStrictEqual([0, .25, .5, .75].map(draw => run(draw)), [
    [2, 1, false, 0, 3, 1], [3, 2, false, 0, 3, 1], [4, 2, true, 0, 3, 1], [5, 2, true, 3, 3, 1],
  ]);
  assert.deepStrictEqual(run(0, 1), [5, 2, true, 3, 2, 2]);
  assert.deepStrictEqual(run(0, 2), [5, 2, true, 4, 3, 3]);   // 最後一顆另觸發被動
  assert.deepStrictEqual(run(0, 3, 'avg'), [3, 2, false, 0, 3, 1]);
});

t('連續招式次數３次以上化：２～５次變成 3～5 次，傷害用平均 4 次，命中次數算 4 次', () => {
  for (const [id, moveId] of [['10003900000', 594], ['10016420000', 331], ['10199000000', 331], ['10245420000', 6117]]) {
    const { cell } = realPair(id).grid.find(c => c.name.endsWith('連續招式次數３次以上化'));
    const run = grid => {
      const st = fxBattle(id, { grid }), u = st.units[0];
      if (id === '10245420000') u.uses[18500] = 3;   // 瑪俐（學院）：文柚果用完，才不會固定 5 次
      u.stages.atk = u.stages.spa = 1;
      const move = moveOf(st, moveId), out = [fxAvg(st, move), fxLines(st, move)['連續攻擊']];
      useMove(st, moveId);
      return [...out, u.ownHits];
    };
    const [[on, onLine, onHits], [off, offLine, offHits]] = [run([cell]), run([])];
    assert.ok(Math.abs(on / off - 4 / 3.5) < 0.01, `${id} ${on / off}`);
    assert.deepStrictEqual([onLine, offLine, onHits, offHits], ['平均 4 次（3～5 次隨機）', '平均 3.5 次（2～5 次隨機）', 4, 3], id);
  }
});

t('每次攻擊命中都判定（perHit）：瑪俐（學院）平均次數無條件捨去 3 次，３次以上化 4 次，有文柚果 5 次', () => {
  const ID = '10245420000', { cell } = realPair(ID).grid.find(c => c.name === '連續招式次數３次以上化');
  const rolls = (grid, berry) => {
    const st = fxBattle(ID, { grid, config: { chanceAssume: 'apply' } }), u = st.units[0];
    u.stages.atk = 1;
    if (!berry) u.uses[18500] = 3;
    return useMove(st, 6117).events.filter(e => e.includes('［小姐的騎術］')).length;
  };
  assert.deepStrictEqual([rolls([], false), rolls([cell], false), rolls([], true)], [3, 4, 5]);
});

t('「每次攻擊命中時」的效果照連續攻擊的次數判定：阿馴（英雄）的全神貫注 4 次，超級進化後 5 次', () => {
  const boost = (lucky, mega, moveId = 42) => {
    const st = fxBattle('10099400000', { lucky }), u = st.units[0];
    if (mega) E.megaEvolve(st, u);
    const before = u.upNext.sync;
    useMove(st, moveId);
    return u.upNext.sync - before;
  };
  const gain = (mega, moveId) => boost('ex99032801', mega, moveId) - boost(undefined, mega, moveId);
  assert.deepStrictEqual([gain(false), gain(true), gain(false, 370)], [4, 5, 1]);   // 370 近身戰不是連續招式
});

t('「每次攻擊命中時」的機率效果：黃瓜香 命中時招式計量槽增加４ 平常判定 3 次，３次以上化 4 次', () => {
  const pair = realPair('10199000000'), at = name => pair.grid.find(c => c.name === name).cell;
  const rolls = grid => {
    const st = fxBattle('10199000000', { grid, config: { chanceAssume: 'apply' } });
    return useMove(st, 331).events.filter(e => e.includes('［命中時招式計量槽增加４］')).length;
  };
  const gauge = at('命中時招式計量槽增加４'), more = at('連續招式次數３次以上化');
  assert.deepStrictEqual([rolls([gauge]), rolls([gauge, more])], [3, 4]);
});

t('「攻擊命中時」給對手的效果：打中三隻時每隻各一次，不會再乘上隻數', () => {
  const ID = '10245420000', pair = realPair(ID);
  const hit = { ...pair, passives: [{ id: 1, name: '測試', desc: '', triggers: [{ on: 'afterAttackHit', do: [{ op: 'stat', who: 'hitTargets', stat: 'spe', n: -1, perHit: true }] }] }],
    moves: [{ ...pair.moves[0], id: 9, cat: 'phys', target: 'oppAll', power: 50, uses: 0, requires: null, hits: 1, hitRange: null, onHit: [], onUse: [] }] };
  const st = battle(hit, { team: [{ pairId: ID, level: 150, moveLevel: 5 }, null, null], pairs: { [ID]: hit } });
  useMove(st, 9);
  assert.deepStrictEqual(['left', 'center', 'right'].map(p => st.enemies[p].stages.spe), [-1, -1, -1]);
});

t('「隊伍中擁有…標籤的拍組越多」的威力加成：持有者瀕死後仍然有效，瀕死的拍組也算一對；同一位石盤上的全體加成就沒有了', () => {
  const [GEETA, ARC, CORBEAU] = ['10295000000', '10295900000', '10369000000'];
  const pairs = Object.fromEntries([GEETA, ARC, CORBEAU].map(id => [id, realPair(id)]));
  const cell = pairs[ARC].grid.find(c => c.name === '對手中毒時威力提升Ｇ２').cell;
  const st = battle(pairs[CORBEAU], { pairs, team: [GEETA, ARC, CORBEAU].map(pairId => ({ pairId, level: 150, moveLevel: 5, grid: pairId === ARC ? [cell] : [] })) });
  const [, , corbeau] = st.units, jab = corbeau.moves.find(m => m.id === 398);
  const bonus = () => Object.fromEntries(E.calcDamage(st, corbeau, jab, 'center', { forceCrit: false }).lines)['威力加算區'];
  const grid = /對手中毒時威力提升Ｇ２/, team = /帕底亞的先驅 \+20%.*劇毒神話 \+30%/;
  assert.match(bonus(), grid);
  assert.match(bonus(), team);
  st.units[0].ko = st.units[1].ko = true;
  assert.doesNotMatch(bonus(), grid);
  assert.match(bonus(), team);
});

t('「隊伍中擁有…標籤的拍組越多」：每一位持有者瀕死後，這個加成都還在（分物理、特殊的鬥志和信念也是）', () => {
  const USER = '10295900000', user = realPair(USER);
  const ids = require('fs').readdirSync(path.join(__dirname, '..', 'data', 'pairs')).filter(f => /^\d+\.js$/.test(f)).map(f => f.slice(0, -3));
  let count = 0;
  for (const id of ids.filter(id => id !== USER)) {
    const pair = realPair(id), found = pair.passives.filter(p => p.power?.some(pw => pw.perTag));
    if (!found.length) continue;
    const st = battle(user, { pairs: { [USER]: user, [id]: pair }, team: [{ pairId: USER, level: 150, moveLevel: 5 }, { pairId: id, level: 150, moveLevel: 5 }, null] });
    for (const p of found) for (const pw of p.power.filter(pw => pw.perTag)) {
      const move = st.units[0].moves.find(m => m.id === (pw.cat === 'spec' ? 6206 : 6205));
      const shown = ko => { st.units[1].ko = ko; return Object.fromEntries(E.calcDamage(st, st.units[0], move, 'center', { forceCrit: false }).lines)['威力加算區'].split(p.name)[1]?.match(/^ \+\d+%/)?.[0]; };
      const alive = shown(false);
      assert.ok(alive, `${id} ${p.name}`);
      assert.strictEqual(shown(true), alive, `${id} ${p.name}`);
      count++;
    }
  }
  assert.ok(count > 80, String(count));
});

t('「攻擊命中時」給我方的效果：只算真的打中的對手，閃開的和已經倒下的不算', () => {
  const ID = '10295000000';
  const gained = setup => {
    const st = battle(realPair(ID), { team: [{ pairId: ID, level: 150, moveLevel: 5 }, null, null], pairs: { [ID]: realPair(ID) }, config: { missAssume: 'roll' } });
    st.damageRng = () => .5;   // 岩崩命中率 90：沒有提高閃避的一定打中，閃避 +6 的一定打不中
    setup(st.enemies);
    useMove(st, 157);
    return st.units[0].upNext.phys;
  };
  assert.strictEqual(gained(() => {}), 3);
  assert.strictEqual(gained(foes => { foes.left.stages.eva = 6; }), 2);
  assert.strictEqual(gained(foes => { foes.left.stages.eva = foes.right.stages.eva = 6; }), 1);
  assert.strictEqual(gained(foes => { foes.left.ko = true; foes.left.hp = 0; }), 2);
});

t('「攻擊命中時」只有說明文字的效果（丹瑜的ＨＰ回復）：打中三隻也只寫一次', () => {
  const ID = '10356000000', st = battle(realPair(ID), { team: [{ pairId: ID, level: 150, moveLevel: 5 }, null, null], pairs: { [ID]: realPair(ID) } });
  assert.strictEqual(useMove(st, 902).events.filter(e => e.includes('［命中時ＨＰ回復９］')).length, 1);
});

t('隊友的「每次攻擊命中時」效果看出招那對拍組的連續次數', () => {
  const userId = '10007100000', user = realPair(userId), maxCell = user.grid.find(c => c.name === '種子機關槍：連續招式次數最大化').cell;
  const base = realPair('10199000000'), minCell = base.grid.find(c => c.name === '連續招式次數３次以上化').cell;
  const ally = { ...base, id: 'ally', passives: [...base.passives, { id: 1, name: '測試每下', desc: '', triggers: [{ on: 'teamAttackHit', do: [{ op: 'gauge', n: 1, perHit: true }] }] }] };
  const fired = (userGrid, allyGrid) => {
    const st = battle(user, { team: [{ pairId: userId, level: 150, moveLevel: 5, grid: userGrid }, { pairId: 'ally', level: 150, moveLevel: 5, grid: allyGrid }, null],
      pairs: { [userId]: user, ally }, config: { enemyMode: 'actions', enemyEvery: Infinity, foeActs: false, gaugeStart: 6 } });
    return useMove(st, 331).events.filter(e => e.includes('［測試每下］')).length;
  };
  assert.deepStrictEqual([fired([], []), fired([maxCell], []), fired([], [minCell])], [3, 5, 3]);
});

// ───── 缺少的倍率（照 PoMaTools） ─────
t('依下次威力增強提升威力（perBoost）：黑連（冠軍）每階物理增強招式 +5%、拍組招式 +10%；赤紅（冠軍）看特殊增強；美極套裝弗拉達利（異裝）看拍組增強', () => {
  const bonus = (id, boost, n, move) => { const st = fxBattle(id); st.units[0].upNext[boost] = n; return fxLines(st, move(st))['威力加算區']; };
  const sync = st => st.units[0].sync;
  assert.match(bonus('10014900000', 'phys', 3, st => moveOf(st, 846)), /新手老師的機智（下次物理招式威力增強 3 階） \+15%/);   // 特殊招式也看物理增強
  assert.match(bonus('10014900000', 'phys', 3, sync), /新手老師的機智（下次物理招式威力增強 3 階） \+30%/);
  assert.doesNotMatch(bonus('10014900000', 'spec', 3, sync), /新手老師的機智/);
  assert.match(bonus('10000900000', 'spec', 4, sync), /真新的啟程（下次特殊招式威力增強 4 階） \+40%/);
  assert.doesNotMatch(bonus('10000900000', 'spec', 4, st => moveOf(st, 59)), /真新的啟程/);   // 只有拍組招式
  assert.match(bonus('10196110000', 'sync', 10, sync), /熊熊燃燒的信念之火（下次拍組招式威力增強 10 階） \+200%/);   // 沒有上限
  assert.match(bonus('10196110000', 'sync', 10, sync), /下次拍組招式威力增強 10 階 \+100%/);   // 增強本身另外照算
  const st = fxBattle('10196110000'), power = n => { st.units[0].upNext.sync = n; return Number(fxLines(st, sync(st))['最終威力'].replace(/,/g, '')); };
  assert.strictEqual(power(10) / power(0), 4);   // 只有加算區的 +300%，沒有另外的倍率
});

t('黑連（冠軍）：物理招式看用掉之前的物理增強，打完增強歸零、加成跟著沒了', () => {
  const st = fxBattle('10014900000');
  st.units[0].upNext.phys = 2;
  const r = useMove(st, 19);
  assert.match(Object.fromEntries(r.hits[0].d.lines)['威力加算區'], /新手老師的機智（下次物理招式威力增強 2 階） \+10%/);
  assert.strictEqual(st.units[0].upNext.phys, 1);   // 用掉 2 階，命中後被動再加 1 階
  assert.match(fxLines(st, moveOf(st, 846))['威力加算區'], /新手老師的機智（下次物理招式威力增強 1 階） \+5%/);
});

t('洛茲的成就：鋼屬性寶可夢招式 +20%，不含其他屬性、拍組招式和極巨化招式', () => {
  const st = fxBattle('10262000000'), bonus = mv => fxLines(st, mv)['威力加算區'];
  assert.match(bonus(moveOf(st, 442)), /洛茲的成就 \+20%/);
  for (const mv of [moveOf(st, 444), st.units[0].sync, st.units[0].max]) assert.doesNotMatch(bonus(mv), /洛茲的成就/, mv.name);
});

t('竹蘭（花岩怪）邪惡靈魂暗影球：威力 ×(1 + 減少次數 × 5%)，剩 108 次一次用完時讓對手畏縮、混亂和束縛', () => {
  const st = tough(fxBattle('10091000002')), mv = moveOf(st, 6120), u = st.units[0];
  assert.deepStrictEqual([fxLines(st, mv)['招式條件'], fxLines(st, mv)['最終威力']], ['減少 108 次 ×6.40', '691']);   // 108 × 6.4
  u.uses[6120] = 76;   // 禍不單行回復 32 次之後
  assert.deepStrictEqual([fxLines(st, mv)['招式條件'], fxLines(st, mv)['最終威力']], ['減少 32 次 ×2.60', '280']);
  const kinds = ['flinch', 'confusion', 'trap'];
  const hit = left => {
    const b = tough(fxBattle('10091000002', { config: { chanceAssume: 'skip' } }));
    useMove(b, 506);   // 開放條件：自己使出１次招式
    b.units[0].uses[6120] = 108 - left;
    b.gauge = 6;
    useMove(b, 6120);
    return [kinds.map(k => !!b.enemies.center.status[k]), b.units[0].uses[6120]];
  };
  assert.deepStrictEqual(hit(108), [[true, true, true], 108]);
  assert.deepStrictEqual(hit(32), [[false, false, false], 108]);
});

t('極巨化・伸展台：下雨時拍組極巨化招式 +90%', () => {
  const st = fxBattle('10106110000');
  const max = () => fxLines(st, st.units[0].max)['威力加算區'];
  st.field.weather = null;
  assert.doesNotMatch(max(), /極巨化・伸展台/);
  st.field.weather = { key: 'rain', ex: false, until: Infinity };
  assert.match(max(), /極巨化・伸展台 \+90%/);
  assert.doesNotMatch(fxLines(st, moveOf(st, 847))['威力加算區'], /極巨化・伸展台/);
});

// ───── 另外相乘的傷害倍率（damageMultiplier，PoMaTools DamageMultiplier、PasioNavi independent_damage_multiplier） ─────
const GHETSIS_SS = '10195100000', LYSANDRE_SS_ALT = '10196110000', BEA_SCHOOL = '10250800000';   // 美極套裝魁奇思、美極套裝弗拉達利（異裝）、彩豆（制服）
const dmgLines = (st, slot, move) => Object.fromEntries(E.calcDamage(st, st.units[slot], move, 'center', { forceCrit: false }).lines);

t('美極套裝魁奇思／美極套裝弗拉達利（異裝）：在場上時我方全體的物理／特殊攻擊另外 ×1.2，不進威力加算區', () => {
  const st = squad([GHETSIS_SS, LYSANDRE_SS_ALT]), [ghetsis, lysandre] = st.units;
  const mult = (slot, move) => dmgLines(st, slot, move)['倍率'];
  for (const [slot, move] of [[0, ghetsis.moves.find(m => m.id === 6233)], [0, ghetsis.sync]]) {
    assert.match(mult(slot, move), /纏繞了憎恨與雪的劍 ×1\.2/, move.name);
    assert.doesNotMatch(mult(slot, move), /聚集了嫉妒火焰的勾玉/, move.name);
    assert.doesNotMatch(dmgLines(st, slot, move)['威力加算區'], /纏繞了憎恨與雪的劍/, move.name);
  }
  for (const move of [lysandre.moves.find(m => m.id === 83), lysandre.sync]) {
    assert.match(mult(1, move), /聚集了嫉妒火焰的勾玉 ×1\.2/, move.name);
    assert.doesNotMatch(mult(1, move), /纏繞了憎恨與雪的劍/, move.name);
  }
  // 加算區另有 +120% 時傷害仍正好多 20%：加進加算區的話只多 2.4 / 2.2 ≈ 9%
  const vortex = lysandre.moves.find(m => m.id === 83);
  lysandre.upNext.spec = 3;
  assert.match(dmgLines(st, 1, vortex)['威力加算區'], /下次特殊招式威力增強 3 階 \+120%/);
  const avg = () => E.calcDamage(st, lysandre, vortex, 'center', { forceCrit: false }).avg;
  const boosted = avg();
  lysandre.passives = lysandre.passives.map(p => p.damageMultiplier ? { ...p, damageMultiplier: undefined } : p);
  assert.ok(Math.abs(boosted / avg() - 1.2) < 0.01, `${boosted} / ${avg()}`);
});

t('美極套裝魁奇思：隊友的物理拍組極巨化招式也 ×1.2；瀕死後沒有', () => {
  const st = squad([BEA_SCHOOL, GHETSIS_SS]), bea = st.units[0];
  assert.match(dmgLines(st, 0, bea.max)['倍率'], /纏繞了憎恨與雪的劍 ×1\.2/);
  st.units[1].ko = true;
  assert.doesNotMatch(dmgLines(st, 0, bea.max)['倍率'], /纏繞了憎恨與雪的劍/);
});

t('美極套裝弗拉達利（異裝）：隊友的特殊追加傷害也 ×1.2（PasioNavi 的追加傷害也乘）', () => {
  const st = squad([DAWN_NY23, LYSANDRE_SS_ALT]);
  st.gauge = 99;
  const r = E.act(st, { slot: 0, kind: 'move', moveId: 297, target: 'center' });
  assert.match(Object.fromEntries(r.extra[0].d.lines)['倍率'], /聚集了嫉妒火焰的勾玉 ×1\.2/);
});

const VICTOR_SP24 = '10242400000', CANDICE_SP24 = '10025400000';   // 小勝（2024春季）、小菘（2024春季）

t('小勝（2024春季）強力打嗝：看文柚果剩下的次數，小小偷吃一下扣掉的也算；回復到 3 次又封印', () => {
  assert.ok(whyLocked(squad([VICTOR_SP24]), 6046));
  const st = dropTo(VICTOR_SP24, 30), u = st.units[0];
  assert.deepStrictEqual([u.uses[18500], u.casts?.[18500]], [1, undefined]);   // 小小偷吃一下扣了 1 次，沒使出文柚果
  assert.strictEqual(whyLocked(st, 6046), '');
  u.uses[18500] = 0;
  assert.ok(whyLocked(st, 6046));
});

t('小菘（2024春季）鬥魂冰柱墜擊：使出後冰柱墜擊的次數歸零，威力回到原本', () => {
  const st = squad([CANDICE_SP24]), u = st.units[0], buddy = u.moves.find(m => m.id === 6047);
  const labels = lines => lines.flat().join(' ').match(/冰柱墜擊使用過\d次以上/g) || [];
  const boosts = () => labels(E.calcDamage(st, u, buddy, 'center', { forceCrit: false }).lines);
  const use = id => { st.gauge = 6; return useAny(st, id); };
  use(556); use(556);
  const twice = ['冰柱墜擊使用過1次以上', '冰柱墜擊使用過2次以上'];
  assert.deepStrictEqual(boosts(), twice);
  assert.deepStrictEqual(labels(use(6047).hits[0].d.lines), twice);   // 這一擊自己還帶著加成
  assert.deepStrictEqual(boosts(), []);
  assert.strictEqual(u.casts[556], 2);   // 使用次數本身不歸零（ownActions、replaces、動畫時間看的是這個）
  use(556);
  assert.deepStrictEqual(boosts(), ['冰柱墜擊使用過1次以上']);
});

const LYSANDRE_SS = '10196100000', MILO = '10248000000';   // 美極套裝弗拉達利、亞洛

t('美極套裝弗拉達利 高溫水炮：下次特殊招式威力增強的階數 = 對手場上灼傷的寶可夢數', () => {
  for (const burned of [['center'], ['left', 'right'], ['left', 'center', 'right']]) {
    const st = squad([LYSANDRE_SS]), u = st.units[0];
    for (const pos of burned) st.enemies[pos].status.burn = { until: Infinity, acts: Infinity };
    st.gauge = 6;
    E.act(st, { slot: 0, kind: 'move', moveId: 6008, target: 'center' });
    assert.strictEqual(u.upNext.spec, burned.length, burned.join());
  }
  const st = squad([LYSANDRE_SS]);   // 倒下的對手不在場上
  for (const pos of ['left', 'center']) st.enemies[pos].status.burn = { until: Infinity, acts: Infinity };
  st.enemies.left.ko = true; st.gauge = 6;
  E.act(st, { slot: 0, kind: 'move', moveId: 6008, target: 'center' });
  assert.strictEqual(st.units[0].upNext.spec, 1);
  const hit = squad([LYSANDRE_SS]);   // 這一擊打倒的灼傷對手也不算（打完才數）
  for (const pos of ['left', 'center']) hit.enemies[pos].status.burn = { until: Infinity, acts: Infinity };
  hit.enemies.left.hp = 1; hit.gauge = 6;
  E.act(hit, { slot: 0, kind: 'move', moveId: 6008, target: 'center' });
  assert.deepStrictEqual([hit.enemies.left.ko, hit.units[0].upNext.spec], [true, 1]);
});

t('亞洛 毅力對決：隊友使出拍組極巨化招式後也發動，自己極巨化時只發動一次', () => {
  // 比較有沒有這個被動：我方全體下次物理招式威力增強 +2、拍組招式所需行動數 −1
  const after = (ids, slot, withPassive) => {
    const st = squad(ids), milo = st.units[ids.indexOf(MILO)];
    if (!withPassive) milo.passives = milo.passives.filter(p => p.name !== '毅力對決');
    st.syncCd = 5;
    E.act(st, { slot, kind: 'max', target: 'center' });
    return [st.units.filter(Boolean).map(u => u.upNext.phys), st.syncCd];
  };
  for (const [ids, slot] of [[[BEA_SCHOOL, MILO], 0], [[MILO], 0]]) {
    const [[withUp, withCd], [withoutUp, withoutCd]] = [after(ids, slot, true), after(ids, slot, false)];
    assert.deepStrictEqual(withUp.map((n, i) => n - withoutUp[i]), withUp.map(() => 2), ids.join());
    assert.strictEqual(withCd - withoutCd, -1, ids.join());
  }
});

t('美月（阿羅拉）在阿羅拉大家都是好朋友！：溶解液降低特防的機率 10% → 100%（PasioNavi n 9，×10）', () => {
  const st = squad(['10123800000']);
  st.gauge = 6;
  E.act(st, { slot: 0, kind: 'move', moveId: 51, target: 'center' });
  assert.strictEqual(st.enemies.center.stages.spd, -2);
});

t('友情十萬伏特、破壞光線・陽天：威力 ×(1＋0.25×用掉的計量槽格數)，0～6 格是 ×1～×2.5（PoMaTools；友情十萬伏特 PasioNavi 也一樣）', () => {
  const gaugeLine = (id, moveId, spentGauge) => {
    const st = squad([id]), u = st.units[0];
    return Object.fromEntries(E.calcDamage(st, u, u.moves.find(m => m.id === moveId), 'center', { forceCrit: false, spentGauge }).lines)['招式條件'];
  };
  assert.deepStrictEqual([0, 1, 6].map(n => gaugeLine('10264000000', 6001, n)), ['消耗 0 格計量槽 ×1.000', '消耗 1 格計量槽 ×1.250', '消耗 6 格計量槽 ×2.500']);
  assert.deepStrictEqual([1, 6].map(n => gaugeLine('10132900000', 6121, n)), ['消耗 1 格計量槽 ×1.250', '消耗 6 格計量槽 ×2.500']);
  // 實際出招：有 3 格時（招式本身消耗 0）用掉 3 格
  const st = squad(['10264000000']), u = st.units[0];
  u.movesUsed = 3; st.gauge = 3;
  const r = E.act(st, { slot: 0, kind: 'move', moveId: 6001, target: 'center' });
  assert.strictEqual(Object.fromEntries(r.hits[0].d.lines)['招式條件'], '消耗 3 格計量槽 ×1.750');
});

t('美極套裝小悠 溫柔之心的湛藍雙翼：超級進化後「上場時」我方全體防禦和速度 +2 再發動一次，「首次上場時」減少拍組倒數不會', () => {
  const run = mega => {
    const st = squad(['10019100000', '10090000000'], { sa: 5 }), [me, ally] = st.units;
    const stages = () => [me.stages.def, me.stages.spe, ally.stages.def, ally.stages.spe];
    const start = [...stages(), st.syncCd];
    mega(st, me);
    return { start, after: [...stages(), st.syncCd] };
  };
  // 拍組招式超級進化：拍組倒數重設成 9，之後「首次上場時」的 −2 不會再扣
  const bySync = run((st, me) => { st.syncCd = 0; E.act(st, { slot: 0, kind: 'sync', target: 'center' }); });
  assert.deepStrictEqual(bySync.start, [2, 2, 2, 2, 7]);
  assert.deepStrictEqual(bySync.after, [4, 4, 4, 4, 9]);
  // 計算頁的手動超級進化開關
  const byToggle = run((st, me) => E.megaEvolve(st, me));
  assert.deepStrictEqual(byToggle.after, [4, 4, 4, 4, 7]);
});

t('新精神利刃、哀響破音（gaugeCostDownIf）：精神場地／劇毒領域時少用 2 條計量槽（4 → 2），其他場地或領域照用 4 條', () => {
  const SS_LANA = '10160100000', SS_GIACOMO = '10256100000';   // 美極套裝水蓮、美極套裝聶梓
  const psychic = { terrain: { type: 'psychic', until: Infinity } }, electric = { terrain: { type: 'electric', until: Infinity } };
  const poison = { zone: { type: 'poison', ex: false, until: Infinity } }, ice = { zone: { type: 'ice', ex: false, until: Infinity } };
  const use = (id, moveId, field, gauge) => {
    const st = squad([id]);
    Object.assign(st.field, typeof field === 'function' ? field(st) : field);
    const shown = E.availableActions(st, 0).find(a => a.move.id === moveId).cost;
    st.gauge = gauge;
    const r = E.act(st, { slot: 0, kind: 'move', moveId, target: 'center' });
    return [shown, r.waits ? 'waited' : 'no wait', r.waits];
  };
  const two = (...a) => use(...a).slice(0, 2);
  assert.deepStrictEqual([two(SS_LANA, 6018, psychic, 2), two(SS_LANA, 6018, electric, 2)], [[2, 'no wait'], [4, 'waited']]);
  assert.deepStrictEqual([two(SS_GIACOMO, 6036, poison, 2), two(SS_GIACOMO, 6036, ice, 2)], [[2, 'no wait'], [4, 'waited']]);
  // 時間到了但還沒清掉的場地／領域（拍組招式後不會清）不算
  const rain = { weather: { key: 'rain', until: Infinity } };
  assert.deepStrictEqual(two(SS_LANA, 6018, st => ({ ...rain, terrain: { type: 'psychic', until: st.t } }), 2), [4, 'waited']);
  assert.deepStrictEqual(two(SS_GIACOMO, 6036, st => ({ ...electric, zone: { type: 'poison', ex: false, until: st.t } }), 2), [4, 'waited']);
  // 等計量槽的途中精神場地結束：要等到 4 條（美極套裝水蓮的計量槽速度不受這些場地影響，所以是 2 條的 2 倍時間）
  const stays = use(SS_LANA, 6018, psychic, 0)[2], ends = use(SS_LANA, 6018, st => ({ ...rain, terrain: { type: 'psychic', until: st.t + 1 } }), 0)[2];
  assert.ok(Math.abs(ends - 2 * stays) < 0.01, `${ends} vs 2 × ${stays}`);
});

t('等待的期間最後一個天氣、場地或領域結束：招式又被封印，不使出、不扣計量槽、不解除冰凍（計算頁只加警告）；時間到了還沒清掉的雨天不算', () => {
  const SS_LANA = '10160100000', ETHAN = '10112000001';   // 美極套裝水蓮的新精神利刃（要天氣、場地或領域其中之一）、阿響的神聖之火・虹焰（要晴天，使出時解除冰凍）
  const use = (id, moveId, field, { gauge = 0, status, statusSec = 99, preview } = {}) => {
    const st = squad([id]);
    Object.assign(st.field, { weather: null, terrain: null, zone: null }, field(st));
    st.gauge = gauge;
    if (status) st.units[0].status[status] = { until: st.t + statusSec, acts: Infinity };
    if (preview) st.cfg.previewBuddyMoves = true;
    const r = E.act(st, { slot: 0, kind: 'move', moveId, target: 'center' });
    const tag = w => w.includes('又被封印') ? 'sealed' : w.includes('已按開放後計算傷害') ? 'preview' : w.includes('尚未開放') ? 'not open' : w.includes('麻痺中') ? 'paralysis' : w.includes('畏縮') ? 'flinch' : null;
    return [r.hits.length, r.warn.map(tag).filter(Boolean), +st.gauge.toFixed(2), Object.keys(st.units[0].status)];
  };
  const lana = (field, opts) => use(SS_LANA, 6018, field, opts);
  const psychic1s = st => ({ terrain: { type: 'psychic', until: st.t + 1 } });
  const rain = { weather: { key: 'rain', until: Infinity } };
  assert.deepStrictEqual(lana(psychic1s), [0, ['sealed'], 4, []]);   // 等到 4 條時已經沒有場地：計量槽留著
  assert.deepStrictEqual(lana(st => ({ ...rain, ...psychic1s(st) })).slice(0, 2), [3, []]);   // 還有雨天：照常使出
  assert.deepStrictEqual(lana(st => ({ terrain: { type: 'psychic', until: st.t + 1 } }), { gauge: 6, status: 'flinch' }), [0, ['flinch', 'sealed'], 6, []]);   // 畏縮等待也一樣
  assert.deepStrictEqual(lana(psychic1s, { status: 'paralysis' }), [0, ['sealed'], 4, ['paralysis']]);   // 沒使出：不加麻痺的警告
  assert.deepStrictEqual(lana(() => rain, { status: 'paralysis', statusSec: 1 }).slice(0, 2), [3, []]);   // 等計量槽的途中麻痺結束：出招時不算麻痺
  assert.deepStrictEqual(use(ETHAN, 6114, st => ({ weather: { key: 'sunny', until: st.t + 1 } }), { status: 'freeze' }), [0, ['sealed'], 2, ['freeze']]);   // 沒使出：還在冰凍
  assert.deepStrictEqual(lana(psychic1s, { preview: true }).slice(0, 2), [3, ['preview']]);
  assert.deepStrictEqual(lana(() => ({}), { preview: true }).slice(0, 2), [3, ['preview']]);   // 一開始就沒開放的：等待之後不再多一條警告
  assert.deepStrictEqual(lana(st => ({ weather: { key: 'rain', until: st.t } }), { gauge: 6 }), [0, ['not open'], 6, []]);
});

t('等計量槽的期間隊友的畏縮或冰凍結束、計量槽變快：照變快後的速度等，不會多等（每 0.5 秒重算）', () => {
  // 三組拍組，隊友畏縮／冰凍 3 秒（×0.7），之後恢復原速；用 1 毫秒一段積分出正確的等待秒數。
  // 3 秒剛好落在 0.5 秒的分段上；落在一段中間時速度要到下一段才重算，最多差半段（近似）
  const TEAM = ['10090000000', '10242410001', '10012900000'];
  const stuck = kind => {
    const st = squad(TEAM);
    st.gauge = 0;
    st.units[1].status[kind] = { until: st.t + 3, acts: Infinity };
    return st;
  };
  const ref = stuck('flinch');
  let bars = 0, at = ref.t;
  while (bars < 2) { bars += 0.001 * E.gaugeRate({ ...ref, t: at }); at += 0.001; }
  const want = at - ref.t;
  assert.ok(E.gaugeRate({ ...ref, t: ref.t + 5 }) > E.gaugeRate(ref) * 1.3, 'the flinch should slow the gauge');
  const move = ref.units[0].moves.find(m => m.gauge === 2 && m.power > 0);
  for (const kind of ['flinch', 'freeze']) {
    const r = E.act(stuck(kind), { slot: 0, kind: 'move', moveId: move.id, target: 'center' });
    assert.ok(Math.abs(r.waits - want) < 0.05, `${kind}: ${r.waits} vs ${want}`);   // 修正前照畏縮中的速度算，多等到約 15.4 秒
  }
  // 依對手計量槽時，對手 13 秒後才夠（在正確的約 11.7 秒和修正前的約 15.4 秒之間）：我方先出招，等待中對手不會搶先
  const race = stuck('flinch');
  race.cfg.enemyMode = 'gauge';
  race.foeGauge = E.foePeek(race).cost - 13 * E.foeGaugeRate(race);
  const raced = E.act(race, { slot: 0, kind: 'move', moveId: move.id, target: 'center' });
  assert.ok(Math.abs(raced.waits - want) < 0.05, `${raced.waits} vs ${want}`);
  // 一次 0.5 秒要分很多段：選擇等待 60 秒（120 段）也照樣等完
  const long = squad(TEAM), before = long.t;
  assert.ok(Math.abs(E.act(long, { kind: 'wait', seconds: 60 }).t1 - before - 60) < 1e-6);
  // 消耗超過計量槽上限（上限 2 格、3 格的招式）：只等到計量槽滿就出招並警告，不會一直等下去
  const capped = squad(TEAM);
  capped.gaugeMax = 2; capped.gauge = 0;
  const big = capped.units[0].moves.find(m => m.gauge === 3);
  const full = 2 / E.gaugeRate(capped);
  const c = E.act(capped, { slot: 0, kind: 'move', moveId: big.id, target: 'center' });
  assert.ok(Math.abs(c.waits - full) < 0.05, `${c.waits} vs ${full}`);
  assert.ok(c.warn.some(x => x.includes('計量槽上限 2 格')), String(c.warn));
});

t('時間到了但還沒清掉的天氣、場地、領域和鬥陣（拍組招式後不會清）：條件不成立，noWeather 成立', () => {
  const ok = (requires, field) => {
    const st = battle(testPair({ id: 2, name: '測', group: 'buddy', type: 'fighting', cat: 'phys', power: 100, acc: 100, gauge: 2, target: 'opp1', requires, requiresLabel: '測' }));
    Object.assign(st.field, { weather: null, terrain: null, zone: null, circles: {} }, field);
    return E.availableActions(st, 0)[0].ok;
  };
  const weather = (key, until) => ({ weather: { key, until } }), terrain = until => ({ terrain: { type: 'psychic', until } });
  const zone = until => ({ zone: { type: 'poison', ex: false, until } }), circle = until => ({ circles: { c: { key: 'c', name: '鬥陣', until } } });
  const rows = [['anyField', u => zone(u)], ['anyTerrain', terrain], [{ k: 'terrain', type: 'psychic' }, terrain], [{ k: 'zone', type: 'poison' }, zone],
    ['sunny', u => weather('sunny', u)], ['rain', u => weather('rain', u)], [{ k: 'weather', key: 'rain' }, u => weather('rain', u)], ['noWeather', u => weather('rain', u)],
    ['anyCircle', circle], [{ k: 'circle', key: 'c' }, circle]];
  const t0 = battle(testPair({ id: 2, name: '測', group: 'move', type: 'fighting', cat: 'phys', power: 1, target: 'opp1' })).t;
  assert.deepStrictEqual(rows.map(([req, field]) => [ok(req, field(t0 + 1)), ok(req, field(t0))]),
    [[true, false], [true, false], [true, false], [true, false], [true, false], [true, false], [true, false], [false, true], [true, false], [true, false]]);
});

t('馬力全開吧！（spentGauge）：用滿 3 條計量槽時我方全體下次計量槽消耗 0，不到 3 條沒有', () => {
  const SS_BRENDAN = '10019100000';   // 美極套裝小悠
  const use = gauge => {
    const st = squad([SS_BRENDAN, '10090000000']);
    st.gauge = gauge;
    const spa = st.units.map(u => u && u.stages.spa);
    trainerMove(st, 10191);
    return { st, got: [st.units[0].freeNext, st.units[1].freeNext, st.units[0].stages.spa - spa[0], st.units[1].stages.spa - spa[1]] };
  };
  assert.deepStrictEqual(use(3).got, [true, true, 4, 4]);
  assert.deepStrictEqual(use(2.9).got, [false, false, 3, 3]);   // 只用了 2 條
  // 隊友的下一招不用計量槽
  const { st } = use(3);
  st.gauge = 0;
  const next = E.availableActions(st, 1).find(a => a.kind === 'move' && a.move.gauge > 0);
  assert.strictEqual(next.cost, 0);
  const r = E.act(st, { slot: 1, kind: 'move', moveId: next.move.id, target: 'center' });
  assert.deepStrictEqual([r.waits, st.units[1].freeNext, st.units[0].freeNext], [0, false, true]);
});

// ── 官方效果資料（PassiveSkillElement）有數字或條件，之前漏編或編錯的七組 ──
// 沒擊中要害時，威力加算區裡這個被動的加成（%，同名的全部加總，重複編碼也看得出來），沒有就是 0。kind：'sync'、'move'（第一個攻擊招式）或招式 id
const bonusOf = (st, slot, kind, name) => {
  const u = st.units[slot], mv = kind === 'sync' ? u.sync : u.moves.find(m => m.id === kind || (kind === 'move' && m.power > 0));
  return String(dmgLines(st, slot, mv)['威力加算區']).split(name + ' +').slice(1).reduce((sum, x) => sum + parseFloat(x), 0);
};
const clearField = st => { Object.assign(st.field, { weather: null, terrain: null, zone: null, circles: {} }); return st; };

t('美極套裝彼特：石盤「對手場上１隻寶可夢時…」在對手有 3 隻時不發動，只剩 1 隻時發動', () => {
  const use = (grid, alone) => {
    const st = duo('10246100000', { grid });
    if (alone) st.enemies.left.ko = st.enemies.right.ko = true;
    useMove(st, 370);   // 近身戰
    const [u, ally] = st.units;
    assert.deepStrictEqual([ally.upNext.phys || 0, ally.upNext.spec || 0, !!ally.freeNext], [0, 0, false]);
    return [u.upNext.phys, u.upNext.spec, !!u.freeNext];
  };
  const both = [1800101543, 1800101556];
  assert.deepStrictEqual(use([], false), [3, 3, false]);   // 近身戰變成打全體：「無法摧毀的精英態度」每打中一隻各 +1
  assert.deepStrictEqual(use([], true), [1, 1, false]);
  assert.deepStrictEqual(use(both, false), [3, 3, false]);
  assert.deepStrictEqual(use(both, true), [2, 2, true]);
});

t('「依特攻升幅拍組招式↑」（16014401）：石盤、被動和超覺醒都用官方逐階倍率', () => {
  // PassiveSkillElement 16014401 的 +2 為 133（+33%），PasioNavi 顯示 +34%。
  const name = '依特攻升幅拍組招式↑', TABLE = [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1];
  for (const [id, opts, skill = name] of [
    ['10066100000', { grid: [1006610044] }], ['10111000001', { grid: [1011100132] }],
    ['10112100000', {}], ['10365000000', {}, '臉頰之放電'],   // 被動
    ['10158000000', { sa: 5 }, '卡洛斯的大明星'], ['10296000000', { sa: 5 }, '電電★直播主'],   // 超覺醒
  ]) {
    const st = clearField(squad([id], opts)), at = n => { st.units[0].stages.spa = n; return bonusOf(st, 0, 'sync', skill); };
    assert.deepStrictEqual([-2, 0, 1, 2, 3, 4, 5, 6].map(at), [0, 0, 17, 33, 50, 67, 84, 100], id);
    assert.strictEqual(bonusOf(st, 0, 'move', skill), 0, id);
  }
  let seen = 0;
  for (const id of require('../data/pairs/order.json')) for (const g of realPair(id).grid) {
    if (g.name !== name) continue;
    seen++;
    assert.deepStrictEqual(g.effect.power, [{ scope: 'sync', stat: 'spa', byStage: TABLE }], `${id} ${g.cell}`);
  }
  assert.ok(seen >= 40, String(seen));
});

t('王家的財力：帕希歐鬥陣（防禦）時我方全體的招式和拍組招式威力 +40%', () => {
  const st = clearField(duo('10066100000')), got = () => [0, 1].flatMap(slot => ['move', 'sync'].map(k => bonusOf(st, slot, k, '王家的財力')));
  assert.deepStrictEqual(got(), [0, 0, 0, 0]);
  st.field.circles.unova_def = { key: 'unova_def', name: '合眾鬥陣（防禦）', until: Infinity };
  assert.deepStrictEqual(got(), [0, 0, 0, 0]);
  st.field.circles.pasio_def = { key: 'pasio_def', name: '帕希歐鬥陣（防禦）', until: Infinity };
  assert.deepStrictEqual(got(), [40, 40, 40, 40]);
});

t('辛俐（2026春季）：石盤「大地領域時寶可夢／拍組招式↑３」對自己的招式和拍組招式都 +30%', () => {
  const st = clearField(duo('10302400000', { grid: [1030240036] })), name = '大地領域時寶可夢／拍組招式↑３';
  const got = () => [bonusOf(st, 0, 6177, name), bonusOf(st, 0, 'sync', name), bonusOf(st, 1, 'move', name)];
  assert.deepStrictEqual(got(), [0, 0, 0]);
  inZone('rock')(st);
  assert.deepStrictEqual(got(), [0, 0, 0]);
  inZone('ground')(st);
  assert.deepStrictEqual(got(), [30, 30, 0]);
});

t('洗翠廣闊的空間：冰雹時我方全體的招式威力 +20%（拍組招式不算）', () => {
  const st = clearField(duo('10285000000')), got = () => [0, 1].flatMap(slot => ['move', 'sync'].map(k => bonusOf(st, slot, k, '洗翠廣闊的空間')));
  assert.deepStrictEqual(got(), [0, 0, 0, 0]);
  st.field.weather = { key: 'rain', until: Infinity };
  assert.deepStrictEqual(got(), [0, 0, 0, 0]);
  st.field.weather = { key: 'hail', until: Infinity };
  assert.deepStrictEqual(got(), [20, 0, 20, 0]);
});

t('冰雹、冰柱領域、電氣場地時招式計量槽加速３：珠貝、古魯夏、美極套裝赤紅（異裝）', () => {
  for (const [id, field, other] of [
    ['10285000000', { weather: { key: 'hail', until: Infinity } }, { weather: { key: 'rain', until: Infinity } }],
    ['10294000000', { zone: { type: 'ice', until: Infinity } }, { zone: { type: 'water', until: Infinity } }],
    ['10000100000', { terrain: { type: 'electric', until: Infinity } }, { terrain: { type: 'grass', until: Infinity } }],
  ]) for (const [st, size] of [[squad([id]), 1], [duo(id), 2]]) {
    const rate = f => { Object.assign(clearField(st).field, f); return E.gaugeRate(st); };
    const plain = rate({});
    assert.strictEqual(rate(other), plain, id);
    assert.ok(Math.abs(rate(field) / plain - (1 + 0.75 / size)) < 1e-9, `${id} ${size}`);
  }
});

t('赤紅的鬥焰：場地變成電氣場地時延長 50 秒，其他場地不延長', () => {
  const setTerrain = pick => {   // 使出電氣場地（604），或把它換成別種場地：[場地, 比預設多幾秒]
    const st = clearField(squad(['10000100000']));
    if (pick) st.units[0].moves = st.units[0].moves.map(m => m.id === 604 ? { ...m, onUse: m.onUse.map(e => ({ ...e, type: pick })) } : m);
    const r = E.act(st, { slot: 0, kind: 'move', moveId: 604, target: 'center' });
    return [st.field.terrain.type, Math.round(st.field.terrain.until - r.time - st.cfg.fieldSec)];
  };
  assert.deepStrictEqual(setTerrain(), ['electric', 50]);
  assert.deepStrictEqual(setTerrain('grass'), ['grass', 0]);
});

t('對手把場地變成電氣場地（馬志士中央的雷丘）：場上的我方拍組「場地變成電氣場地的瞬間在場上時」照樣延長；倒下的不算，延長別種場地的不算', () => {
  const extra = (ids, fainted = []) => {
    const st = reflectTeam('surge', ids);
    E.faintAllies(st, fainted);
    const from = st.t;
    E.act(st, { kind: 'foe', foe: 'center', slot: 1, all: false, move: gymMove('surge', 'center', '電氣場地') });
    return [st.field.terrain.type, st.field.terrain.until - from - st.cfg.fieldSec];
  };
  const RED = '10000100000', ACEROLA = '10007100000', others = ['10250800000', '10090000000'];   // 美極套裝赤紅（異裝）延長電氣場地 50 秒，美極套裝阿塞蘿拉延長的是青草場地
  assert.deepStrictEqual([extra([RED, ...others]), extra([RED, ...others], [0]), extra([ACEROLA, ...others])], [['electric', 50], ['electric', 0], ['electric', 0]]);
});

t('紀錄寫的是場地在遊戲裡的名稱，ＥＸ也寫出來；ＥＸ場地還在時寫延長或無法設定：我方的招式、被動、6★EX 場地型、對手的招式', () => {
  const logs = (st, action, up) => {   // up：這之前就有的ＥＸ場地
    if (up) st.field.terrain = { type: up, ex: true, until: 100 };
    return E.act(st, { slot: 0, target: 'center', ...action }).events.filter(x => x.includes('場地')).join('；');
  };
  const own = (type, ex, up) => {
    const op = { op: 'terrain', type, ex }, use = { kind: 'move', moveId: atk.id };
    return [logs(battle(testPair({ ...atk, onUse: [op] })), use, up),
      logs(battle(testPair(atk, { passives: [{ name: '招式後', triggers: [{ on: 'afterMove', do: [op] }] }] })), use, up)];
  };
  const role = (type, up) => {
    const pair = testPair(atk, { role: 'field' });
    pair.sync = { ...pair.sync, type };
    return logs(battle(pair, { team: [{ pairId: 'test', level: 200, moveLevel: 1, ex6: true }, null, null], config: { syncCdStart: 0 } }), { kind: 'sync' }, up);
  };
  const foe = up => logs(reflectTeam('surge', ['10250800000']), { kind: 'foe', foe: 'center', all: false, move: gymMove('surge', 'center', '電氣場地') }, up);
  for (const [type, zh] of [['electric', '電氣場地'], ['grass', '青草場地'], ['psychic', '精神場地']]) {
    assert.deepStrictEqual([own(type, false), own(type, true), role(type)], [[zh, `［招式後］${zh}`], [`ＥＸ${zh}`, `［招式後］ＥＸ${zh}`], `［6★EX 場地型］${zh}`]);
  }
  assert.strictEqual(foe(), '雷丘使出「電氣場地」：電氣場地');
  for (const [up, text] of [['electric', 'ＥＸ場地延長 30 秒'], ['grass', 'ＥＸ場地期間無法設定其他場地']]) {
    assert.deepStrictEqual([own('electric', false, up), role('electric', up), foe(up)], [[text, `［招式後］${text}`], `［6★EX 場地型］${text}`, `雷丘使出「電氣場地」：${text}`]);
  }
  assert.deepStrictEqual(own('electric', true, 'electric'), ['ＥＸ場地保留較長的剩餘時間', '［招式後］ＥＸ場地保留較長的剩餘時間']);
});

t('天氣、場地、領域的名稱就是拍組說明寫的：說明寫「變成拳頭領域」，紀錄也寫拳頭領域（說明裡的「日照強烈」是晴天）', () => {
  const dir = path.join(__dirname, '../data/pairs'), seen = new Set(), bad = [];
  for (const f of require('fs').readdirSync(dir).filter(x => /^\d+\.js$/.test(x))) {
    const p = require(path.join(dir, f));
    for (const x of [...p.moves, ...p.passives, p.saPassive, p.sync, p.max, ...p.grid].filter(Boolean)) {
      const said = [...`${x.name}。${x.desc}`.replace(/日照強烈/g, '晴天').matchAll(/變成((?:ＥＸ)?(?:晴天|下雨|沙暴|冰雹|..場地|..領域))/g)].map(m => m[1]);
      deepHas(x, o => {
        if (!said.length || !['weather', 'terrain', 'zone'].includes(o.op)) return false;
        seen.add(E.fieldName({ ...o, ex: false }));
        if (!said.includes(E.fieldName(o))) bad.push(`${p.short} ${x.name}：${E.fieldName(o)}`);
        return false;
      });
    }
  }
  assert.deepStrictEqual([bad, seen.size], [[], 4 + 3 + 13]);
});

t('變天氣也寫進紀錄；ＥＸ天氣還在時寫延長、無法設定或保留；解除天氣、場地、領域時寫解除了哪一個：招式、被動、6★EX 場地型', () => {
  const run = (op, up) => [testPair({ ...atk, onUse: [op] }), testPair(atk, { passives: [{ name: '招式後', triggers: [{ on: 'afterMove', do: [op] }] }] })].map(pair => {
    const st = battle(pair);
    if (up) st.field.weather = { key: up, ex: true, until: 100 };
    return E.act(st, { slot: 0, kind: 'move', moveId: atk.id, target: 'center' }).events.join('；');
  });
  for (const [key, ex, up, text] of [['sunny', false, null, '晴天'], ['rain', false, null, '下雨'], ['sandstorm', false, null, '沙暴'], ['hail', false, null, '冰雹'],
    ['sunny', true, null, 'ＥＸ晴天'], ['rain', true, null, 'ＥＸ下雨'],
    ['rain', false, 'rain', 'ＥＸ天氣延長 30 秒'], ['rain', false, 'sunny', 'ＥＸ天氣期間無法設定其他天氣'], ['rain', true, 'rain', 'ＥＸ天氣保留較長的剩餘時間']]) {
    assert.deepStrictEqual(run({ op: 'weather', key, ex }, up), [text, `［招式後］${text}`]);
  }
  const clear = { op: 'clearField', fields: ['weather', 'terrain', 'zone', 'hazard'] };
  const terrain = battle(testPair({ ...atk, onUse: [{ op: 'terrain', type: 'grass' }, { op: 'zone', type: 'dragon', ex: true }, clear] }));
  terrain.field.hazard = 'rock';   // 對手的傷害場地解除時不寫
  assert.deepStrictEqual([run(clear, 'rain'), run(clear, null), E.act(terrain, { slot: 0, kind: 'move', moveId: atk.id, target: 'center' }).events.slice(2)],
    [['ＥＸ下雨解除了', '［招式後］ＥＸ下雨解除了'], ['', ''], ['青草場地解除了', 'ＥＸ龍之領域解除了']]);
  const role = (type, up) => {
    const pair = testPair(atk, { role: 'field' });
    pair.sync = { ...pair.sync, type };
    const st = battle(pair, { team: [{ pairId: 'test', level: 200, moveLevel: 1, ex6: true }, null, null], config: { syncCdStart: 0 } });
    if (up) st.field.weather = { key: up, ex: true, until: 200 };
    return E.act(st, { slot: 0, kind: 'sync', target: 'center' }).events.find(x => x.startsWith('［6★EX 場地型］'));
  };
  assert.deepStrictEqual([role('fire'), role('water'), role('fire', 'sunny'), role('water', 'sunny')], ['晴天', '下雨', 'ＥＸ天氣延長 30 秒', 'ＥＸ天氣期間無法設定其他天氣'].map(x => '［6★EX 場地型］' + x));
});

t('領域在紀錄和算式裡都是遊戲的名稱：變成、延長、保留、6★EX 場地型、傷害；時間到了寫哪一個天氣、場地、領域結束', () => {
  const FIST = { op: 'zone', type: 'fighting' }, team = { team: [{ pairId: 'test', level: 200, moveLevel: 1, ex6: true }, null, null], config: { syncCdStart: 0 } };
  const run = (op, up, kind = 'move') => {
    const st = battle(testPair({ ...atk, onUse: op && [op] }, { role: 'field' }), team);
    if (up) st.field.zone = { until: 200, ...up };
    const r = E.act(st, { slot: 0, kind, moveId: atk.id, target: 'center' });
    return [r.events.filter(x => x.includes('領域')).join('；'), /(ＥＸ)?..領域 ×[\d.]+/.exec(fxLines(st, st.units[0].moves[0])['倍率'])?.[0]];
  };
  assert.deepStrictEqual([run(FIST), run({ ...FIST, ex: true }), run(FIST, { type: 'fighting', ex: true }), run(FIST, { type: 'fighting', ex: false }), run({ ...FIST, ex: true }, { type: 'fighting', ex: true }), run(null, null, 'sync')], [
    ['拳頭領域（50 秒）', '拳頭領域 ×1.5'], ['ＥＸ拳頭領域（50 秒）', 'ＥＸ拳頭領域 ×3'], ['ＥＸ拳頭領域延長 30 秒', 'ＥＸ拳頭領域 ×3'],
    ['拳頭領域保留較長的剩餘時間', '拳頭領域 ×1.5'], ['ＥＸ拳頭領域保留較長的剩餘時間', 'ＥＸ拳頭領域 ×3'], ['［6★EX 場地型］拳頭領域（延長 50 秒）', '拳頭領域 ×1.5']]);
  assert.deepStrictEqual(run(FIST, { type: 'ice', ex: false }), ['拳頭領域（50 秒）', '拳頭領域 ×1.5']);   // 換成別的領域：寫新的
  // 遊戲沒有的領域，模擬器的「傷害試算」可以手動加：照屬性寫，不寫成場地
  assert.deepStrictEqual(['fire', 'water', 'electric', 'grass', 'psychic'].map((type, i) => {
    const st = battle(testPair({ ...atk, type }));
    st.field.zone = { type, ex: i % 2 === 1, until: 200 };
    return fxLines(st, st.units[0].moves[0])['倍率'].match(/[^、]+(?:領域|場地) ×[\d.]+/g).join();
  }), ['火領域 ×1.5', 'ＥＸ水領域 ×3', '電領域 ×1.5', 'ＥＸ草領域 ×3', '超能力領域 ×1.5']);
  const st = battle(testPair(atk));
  Object.assign(st.field, { weather: { key: 'hail', until: 5 }, terrain: { type: 'psychic', ex: true, until: 5 }, zone: { type: 'dragon', until: 5 } });
  st.t = 6;
  assert.deepStrictEqual(E.act(st, { slot: 0, kind: 'move', moveId: atk.id, target: 'center' }).events, ['龍之領域結束了', '冰雹結束了', 'ＥＸ精神場地結束了']);
});

t('依單一能力升幅／降幅的拍組招式加成：12 種技能都用官方逐階倍率（+17%、33%、50%、67%、84%、100%）', () => {
  // PassiveSkillElement 16010501、16010601、16010701、16011301、16011501、16011601、16012201、16012801、16013601、16013801、16013901、16014401
  const TABLE = [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1], own = stat => ({ stat, target: undefined }), foe = stat => ({ stat, target: 'enemy' });
  const SKILLS = {
    '依攻擊升幅拍組招式↑': own('atk'), '依防禦升幅拍組招式↑': own('def'), '依特攻升幅拍組招式↑': own('spa'), '依特防升幅拍組招式↑': own('spd'),
    '依速度升幅拍組招式↑': own('spe'), '依閃避率升幅拍組招式↑': own('eva'),
    '依對手攻擊降幅拍組招式↑': foe('atk'), '依對手防禦降幅拍組招式↑': foe('def'), '依對手特攻降幅拍組招式威力↑': foe('spa'), '依對手特防降幅拍組招式↑': foe('spd'),
    '依對手速度降幅拍組招式↑': foe('spe'), '依對手閃避率降幅拍組招式威力提升': foe('eva'),
  };
  const first = {};   // 每種技能第一格：下面實際算一次
  for (const id of require('../data/pairs/order.json')) {
    const p = realPair(id), named = p.grid.map(g => ({ name: g.name, cell: g.cell, power: g.effect && g.effect.power }));
    for (const x of [...p.passives, ...(p.saPassive ? [p.saPassive] : []), ...named]) {
      const want = SKILLS[x.name];
      if (want) {
        assert.deepStrictEqual(x.power.map(w => ({ scope: w.scope, stat: w.stat, target: w.target, who: w.who, cond: w.cond, byStage: w.byStage })),
          [{ scope: 'sync', ...want, who: undefined, cond: undefined, byStage: TABLE }], `${id} ${x.cell || x.name}`);
        if (x.cell) first[x.name] = first[x.name] || [id, x.cell];
      }
      for (const w of x.power || []) assert.ok(!(w.scope === 'sync' && w.perStage > 0.16 && w.perStage < 0.17), `${id} ${x.name}：還在用每階 1/6`);
    }
  }
  assert.deepStrictEqual(Object.keys(first).sort(), Object.keys(SKILLS).sort());
  for (const [name, [id, cell]] of Object.entries(first)) {
    const { stat, target } = SKILLS[name], st = clearField(squad([id], { grid: [cell] })), { center, left } = st.enemies, me = st.units[0];
    const at = n => {   // 看的那一方變 n 階（升幅是自己提升、降幅是目標降低），另一方和其他對手都反過來變，不應該影響
      const sign = target ? -1 : 1;
      (target ? center : me).stages[stat] = sign * n;
      (target ? me : center).stages[stat] = sign * 6;
      left.stages[stat] = -sign * 6;
      return bonusOf(st, 0, 'sync', name);
    };
    // 7：模擬器的開場階數可以手動輸入超過 6 的數字，照 6 階算
    assert.deepStrictEqual([-6, -1, 0, 1, 2, 3, 4, 5, 6, 7].map(at), [0, 0, 0, 17, 33, 50, 67, 84, 100, 100], `${id} ${name}`);
    assert.strictEqual(bonusOf(st, 0, 'move', name), 0, name);
  }
  const all = clearField(squad(['10000800001'], { grid: [1000080124] }));   // 依對手特防降幅拍組招式↑：打對手全體時，每個對手看自己降低的階數
  Object.entries({ left: -1, center: -5, right: 2 }).forEach(([pos, n]) => { all.enemies[pos].stages.spd = n; });
  assert.deepStrictEqual(['left', 'center', 'right'].map(pos => {
    const m = JSON.stringify(E.calcDamage(all, all.units[0], all.units[0].sync, pos, { forceCrit: false }).lines).match(/依對手特防降幅拍組招式↑ \+(\d+)%/);
    return m ? +m[1] : 0;
  }), [17, 84, 0]);
  const sa = clearField(squad(['10091000000'], { sa: 5 }));   // 超覺醒「生於神和的求知之心」裡的依速度升幅拍組招式↑（16010501）
  assert.deepStrictEqual([0, 1, 5, 6].map(n => { sa.units[0].stages.spe = n; return bonusOf(sa, 0, 'sync', '生於神和的求知之心'); }), [0, 17, 84, 100]);
});

// ── 拍組資料：條件、對象、延長秒數、每次命中（對照官方效果資料） ──
const setHp = (st, hp, slot = 0) => { E.setAllyHp(st, st.units[slot], hp); return st; };
const abnormalOf = (st, kind) => SIDES.filter(pos => st.enemies[pos].status[kind]);

t('「招式的對象會變成全體」也包括變化招式：鬼火讓三隻對手都灼傷，戰吼讓三隻都降低攻擊和特攻', () => {
  for (const id of ['10091000002', '10149000001']) {
    const st = squad([id]);
    useMove(st, 261);
    assert.deepStrictEqual(abnormalOf(st, 'burn'), SIDES, id);
  }
  const roar = squad(['10089400000']);
  useMove(roar, 568);
  assert.deepStrictEqual(SIDES.map(pos => [roar.enemies[pos].stages.atk, roar.enemies[pos].stages.spa]), [[-1, -1], [-1, -1], [-1, -1]]);
  const plain = squad(['10108100000']);   // 沒有這個被動的鬼火還是只有一隻
  useMove(plain, 261);
  assert.deepStrictEqual(abnormalOf(plain, 'burn'), ['center']);
});

t('打對手全體的招式：束縛、草屬性抵抗、混亂都落在每一隻被打中的對手', () => {
  const lugia = squad(['10112100000']);
  useMove(lugia, 250);
  assert.deepStrictEqual(abnormalOf(lugia, 'trap'), SIDES);
  const gogoat = squad(['10136400000']), spread = realPair('10136400000').moves.find(m => m.target === 'oppAll' && m.power);
  Object.keys(gogoat.units[0].stages).forEach(k => { gogoat.units[0].stages[k] = 6; });
  E.act(gogoat, { slot: 0, kind: 'move', moveId: spread.id, target: 'center' });
  assert.deepStrictEqual(SIDES.map(pos => gogoat.enemies[pos].rebuff.grass), [-1, -1, -1]);
  const mudkip = squad(['10019400000'], { grid: [1001940088], moves: [89] });   // 地震
  useMove(mudkip, 89);
  assert.deepStrictEqual(abnormalOf(mudkip, 'confusion'), SIDES);
});

t('地震・破天：打中的任何一隻對手在束縛中，下次拍組招式威力增強 +1（只加一次）', () => {
  const use = trapped => {
    const st = squad(['10091900000']);
    st.field.weather = { key: 'sandstorm', until: Infinity };
    for (const pos of trapped) st.enemies[pos].status.trap = { until: Infinity, acts: Infinity };
    useMove(st, 6076);
    return st.units[0].upNext.sync;
  };
  assert.deepStrictEqual([use([]), use(['center']), use(['left']), use(SIDES)], [0, 1, 1, 1]);
});

t('草屬性的研究成果：我方全體草屬性抵抗 +1，同隊小春（2026週年慶）的蒼翠萬頃之棘藤棒威力跟著提高', () => {
  const st = squad(['10136400000', '10286400000']), club = realPair('10286400000').moves.find(m => m.id === 6183);
  const avg = () => E.calcDamage(st, st.units[1], club, 'left', { forceCrit: true }).avg;
  const hit = realPair('10136400000').moves.find(m => m.power && !m.requires && !m.requiresRaisedStat);
  for (let i = 0; i < 2; i++) useMove(st, hit.id);   // 只有首次
  assert.deepStrictEqual(st.units.slice(0, 2).map(u => u.resistance.grass), [1, 1]);
  const raised = avg();
  st.units[1].resistance = {};
  assert.ok(Math.abs(raised / avg() - 1.5) < 0.01, String(raised / avg()));
});

t('南廈：雷電牙的麻痺 10% 依官方倍率變成 10 倍，必定發生', () => {
  const st = squad(['10109100000']), fang = realPair('10109100000').moves.find(m => m.onHit?.some(e => e.kind === 'paralysis'));
  assert.strictEqual(fang.onHit.find(e => e.kind === 'paralysis').chance, 0.1);
  st.cfg.chanceAssume = 'skip';
  useMove(st, fang.id);
  assert.deepStrictEqual(abnormalOf(st, 'paralysis'), ['center']);
});

t('歐尼奧（2022秋季）的禍不單行：異常狀態才 ×2，混亂、畏縮、束縛不算', () => {
  const mult = kind => {
    const st = squad(['10251400000']), move = moveOf(st, 506), base = fxAvg(st, move);
    inflict(kind)(st);
    return Math.round(fxAvg(st, move) / base * 10) / 10;
  };
  assert.deepStrictEqual(['burn', 'sleep', 'confusion', 'flinch', 'trap'].map(mult), [2, 2, 1, 1, 1]);
});

t('小優（競技服）「彈跳：效果絕佳時威力提升３」只加彈跳', () => {
  const st = squad(['10243810000'], { grid: [1024381028] });
  const plus = id => {
    const move = moveOf(st, id);
    st.enemies.center.weak = move.type;
    return bonusOf(st, 0, id, '彈跳：效果絕佳時威力提升３');
  };
  const attacks = st.units[0].moves.filter(m => m.power).map(m => m.id);
  assert.ok(attacks.includes(340) && attacks.length > 1);
  for (const id of attacks) assert.strictEqual(plus(id), id === 340 ? 30 : 0, String(id));
});

t('小智：首次使出拍組招式時，兩個訓練家招式都回復 1 次', () => {
  const run = grid => {
    const st = squad(['10264000000'], { grid }), u = st.units[0];
    for (const id of [12640, 12649]) trainerMove(st, id);
    st.syncCd = 0;
    E.act(st, { slot: 0, kind: 'sync', target: 'center' });
    return [u.uses[12640], u.uses[12649]];
  };
  assert.deepStrictEqual([run([]), run([1026400027])], [[1, 1], [0, 0]]);
});

t('精神強念・曙光：木子果剩最後 1 次時也會回復，3 個木子果可以連用 4 次', () => {
  const st = squad(['10188000000']), u = st.units[0], seen = [];
  for (let i = 0; i < 4; i++) {
    u.stages.spa = 6;
    const r = useMove(st, 6089);
    seen.push([u.uses[18501] || 0, u.uses[6089] || 0, r.warn.length]);
  }
  assert.deepStrictEqual(seen, [[1, 0, 0], [2, 0, 0], [3, 0, 0], [3, 1, 0]]);
});

t('丹瑜「隊伍使出拍組招式後賦予物理／特殊增強(１)Ｇ９」：隊友使出拍組招式也發動', () => {
  const run = (grid, slot) => {
    const st = squad(['10356000000', '10090000000'], { grid });
    st.syncCd = 0;
    E.act(st, { slot, kind: 'sync', target: 'center' });
    return st.units.slice(0, 2).map(u => [u.upNext.phys, u.upNext.spec]);
  };
  for (const slot of [0, 1]) {
    const with_ = run([1035600011], slot), without = run([], slot);
    assert.deepStrictEqual(with_.map((x, i) => x.map((n, k) => n - without[i][k])), [[1, 1], [1, 1]], `第 ${slot + 1} 格使出`);
  }
});

t('阿米「淨空領域時全種類↓無效Ｇ」：看淨空領域（一般屬性），不是飛行領域', () => {
  const p = realPair('10311000000').passives.find(x => x.id === 18022501);
  assert.deepStrictEqual(p.immuneIf, { k: 'zone', type: 'normal' });
});

t('「在訓練家使出招式時」沒有指名招式：道具類招式也算，全部拍組都不綁招', () => {
  for (const id of require('../data/pairs/order.json')) {
    const p = realPair(id), all = [...p.passives, p.saPassive, ...(p.luckyExclusive || []), ...p.grid.filter(g => !g.moveId).map(g => ({ ...g.effect, desc: g.desc, name: g.name }))].filter(Boolean);
    if (!p.moves.some(m => m.group === 'item')) continue;   // 沒有道具的拍組，綁不綁招都一樣
    for (const x of all) if (/(^|。)在訓練家使出招式時/.test(x.desc || '')) {
      const trainer = (x.triggers || []).filter(tr => tr.on === 'afterTrainer');
      assert.ok(!trainer.length || trainer.some(tr => !tr.moveId), `${id} ${x.name}`);
    }
  }
  const boost = (id, itemId, opts, read) => {
    const st = squad([id, '10090000000'], opts), before = read(st);
    trainerMove(st, itemId);
    return read(st) - before;
  };
  assert.strictEqual(boost('10091010000', 19030, { sa: 5 }, st => st.units[0].upNext.spec), 1);
  assert.strictEqual(boost('10021010000', 19021, { sa: 5 }, st => st.units[1].upNext.phys), 1);
  assert.strictEqual(boost('10119100000', 19052, { grid: [1011910044] }, st => st.units[0].upNext.spec), 1);
  assert.strictEqual(boost('10247100000', 19082, { grid: [1024710052] }, st => st.units[0].upNext.spec), 1);
  assert.strictEqual(boost('10318000000', 19070, { grid: [1031800011] }, st => st.units[1].upNext.phys), 1);
  assert.strictEqual(boost('10318000000', 19070, {}, st => (st.field.gaugeAccel ? 1 : 0)), 1);
  assert.strictEqual(boost('10067010001', 19001, {}, st => st.units[1].stages.spa), 1);
  assert.strictEqual(boost('10095400000', 19021, { lucky: 'ex18102809' }, st => st.units[1].stages.crit), 1);
  assert.strictEqual(boost('10124400000', 19083, { lucky: 'ex18095409' }, st => st.units[1].stages.spd), 1);
  assert.strictEqual(boost('10028400000', 19021, {}, st => (st.units[1].freeNext ? 1 : 0)), 1);
});

t('克拉韋爾：閃避強化是道具類招式，閃避率 +2，不會加倍', () => {
  const st = squad(['10318000000']);
  trainerMove(st, 19070);
  assert.strictEqual(st.units[0].stages.eva, 2);
});

t('「擊中對手要害時」：拍組招式、拍組極巨化招式擊中要害也發動', () => {
  const run = (id, cell, kind, crit, read) => {
    const st = squad([id], { grid: cell ? [cell] : [] });
    st.syncCd = 0;
    st.cfg.critAssume = 'miss';
    st.units[0].critNext = crit;   // 必中要害，打完就用掉
    E.act(st, { slot: 0, kind, target: 'center' });
    return read(st.units[0]);
  };
  const critNext = u => !!u.critNext, spe = u => u.stages.spe;
  assert.deepStrictEqual([run('10140000001', 1014000114, 'sync', true, critNext), run('10140000001', 1014000114, 'sync', false, critNext), run('10140000001', 0, 'sync', true, critNext)], [true, false, false]);
  for (const kind of ['sync', 'max']) {
    const [hit, miss, none] = [run('10246000001', 1024600110, kind, true, spe), run('10246000001', 1024600110, kind, false, spe), run('10246000001', 0, kind, true, spe)];
    assert.deepStrictEqual([hit - none, miss - none], [2, 0], kind);
  }
});

t('美極套裝水蓮「精神場地時使出招式時招式計量槽增加９」：訓練家招式也 +1', () => {
  const gauge = (grid, terrain) => {
    const st = clearField(squad(['10160100000'], { grid }));
    if (terrain) st.field.terrain = { type: 'psychic', until: Infinity };
    st.gauge = 0;
    trainerMove(st, 11601);
    return st.gauge;
  };
  assert.strictEqual(Math.round(gauge([1016010033], true) - gauge([], true)), 1);
  assert.strictEqual(Math.round(gauge([1016010033], false) - gauge([], false)), 0);
});

t('小遙（2021春季）的毛茸茸無敵可愛：超級進化前後的效果二選一', () => {
  const use = mega => {
    const st = squad(['10126400000', '10090000000']), u = st.units[0];
    u.mega = mega;
    trainerMove(st, 11264);
    return [u.stages.spe, st.units[1].stages.spe, u.stages.eva, u.stages.acc];
  };
  assert.deepStrictEqual([use(false), use(true)], [[2, 2, 2, 0], [0, 0, 3, 1]]);
});

t('閃避率提升：天氣、場地、領域各觸發一次，首次危機、首次ＨＰ減半只有一次', () => {
  const cell = 1800101489, st = clearField(squad(['10106110000', '10090000000'], { grid: [cell] })), eva = () => st.units.slice(0, 2).map(u => u.stages.eva);
  const effect = realPair('10106110000').grid.find(g => g.cell === cell).effect;
  assert.deepStrictEqual(effect.triggers.map(x => x.on), ['teamSetWeather', 'teamSetTerrain', 'teamSetZone']);
  const setter = realPair('10106110000').moves.find(m => (m.onUse || m.onHit || []).some(e => ['weather', 'terrain', 'zone'].includes(e.op)));
  const start = eva();
  E.act(st, { slot: 0, kind: setter.group === 'trainer' ? 'trainer' : 'move', moveId: setter.id, target: 'center' });
  assert.deepStrictEqual(eva().map((n, i) => n - start[i]), [1, 1]);
  for (const [id, opts, hp, n] of [['10328000000', { grid: [1032800029] }, 33, 2], ['10356800000', { grid: [1035680049] }, 33, 1], ['10002410001', { grid: [1000241121] }, 33, 2], ['10317000000', { lucky: 'ex18041402' }, 50, 2]]) {
    const b = squad([id], opts), u = b.units[0], from = u.stages.eva;
    setHp(b, hp + 10);
    assert.strictEqual(u.stages.eva, from, id);
    setHp(b, hp); setHp(b, 100); setHp(b, hp);
    assert.strictEqual(u.stages.eva, from + n, id);
  }
});

t('延長天氣、場地、領域、要害防禦的秒數', () => {
  const OWN = {   // 沒有「時間延長Ｎ」子技能的被動：PassiveSkillElement 1130 的 param4
    99016201: 50, 99012501: 50, 99013201: 50, 99029001: 50, 99014001: 30, 99014101: 30, 99016701: 50,
  };
  const seen = new Set();
  for (const id of require('../data/pairs/order.json')) {
    const p = realPair(id);
    for (const x of [...p.passives, ...p.grid.map(g => g.effect)].filter(Boolean)) if (OWN[x.id]) {
      seen.add(x.id);
      assert.deepStrictEqual((x.extends || []).map(e => e.sec), [OWN[x.id]], `${id} ${x.id}`);
    }
  }
  assert.strictEqual(seen.size, Object.keys(OWN).length);
  const ext = (id, opts, field, act) => {
    const st = clearField(squad([id], opts));
    const r = act(st);
    return Math.round(st.field[field].until - r.time - st.cfg.fieldSec);
  };
  const zone = (type, field = 'zone') => st => {   // 使出第一個寶可夢攻擊招式，另外設定場地
    const u = st.units[0], move = u.moves.find(m => m.power && m.group === 'move');
    u.moves = u.moves.map(m => m === move ? { ...m, acc: 0, onHit: [{ op: field, type, ex: false }] } : m);
    return E.act(st, { slot: 0, kind: 'move', moveId: move.id, target: 'center' });
  };
  assert.strictEqual(ext('10000900000', { grid: [1000090048] }, 'zone', zone('ice')), 30);
  assert.strictEqual(ext('10000900000', { grid: [] }, 'zone', zone('ice')), 0);
  assert.strictEqual(ext('10303400000', {}, 'zone', zone('steel')), 30);
  assert.strictEqual(ext('10011100000', {}, 'zone', zone('poison')), 30);
  assert.strictEqual(ext('10011100000', {}, 'zone', zone('dark')), 0);
  assert.strictEqual(ext('10256100000', {}, 'terrain', zone('electric', 'terrain')), 30);
});

t('每次命中各判定的機率效果：次數不固定的連續招式都有 perHit', () => {
  for (const id of require('../data/pairs/order.json')) {
    const p = realPair(id);
    if (![...p.moves, ...(p.learnable || [])].some(m => m.hitRange)) continue;
    const named = [...p.passives, p.saPassive, ...(p.luckyExclusive || []), ...p.grid.map(g => ({ ...g.effect, desc: g.desc, name: g.name }))].filter(Boolean);
    for (const x of named) if (/連續效果的招式/.test(x.desc || '')) for (const tr of x.triggers || []) if (tr.on === 'afterAttackHit') {
      for (const ef of tr.do) assert.ok(ef.perHit, `${id} ${x.name}`);
    }
  }
  const drops = (id, grid, moveId, stat, setup) => {
    const st = squad([id], { grid }), before = st.enemies.center.stages[stat] || 0;
    st.cfg.chanceAssume = 'apply';
    if (setup) setup(st);
    useMove(st, moveId);
    return (st.enemies.center.stages[stat] || 0) - before;
  };
  assert.strictEqual(drops('10100900000', [1010090044], 799, 'atk') - drops('10100900000', [], 799, 'atk'), -3);   // 2～5 次平均 3.5，無條件捨去
  assert.strictEqual(drops('10100900000', [1010090044, 1010090016], 799, 'atk') - drops('10100900000', [], 799, 'atk'), -5);
  const rain = st => { st.field.weather = { key: 'rain', until: Infinity }; };
  assert.strictEqual(drops('10130900000', [1013090045], 594, 'spd', rain) - drops('10130900000', [], 594, 'spd', rain), -5);
  assert.ok(realPair('10130900000').grid.find(g => g.cell === 1013090045).effect.triggers.every(tr => tr.do.every(ef => ef.perHit)));   // 每一下各擲一次
});

t('做個快樂的夢！：每次扣最大ＨＰ的 30%，第 2 次降到一半以下，發動「ＨＰ減半時」的石盤和超覺醒', () => {
  const st = squad(['10116100000', '10090000000'], { sa: 5, grid: [1011610034, 1011610035, 1011610036] }), u = st.units[0];
  st.syncCd = 9;
  trainerMove(st, 11161);
  assert.deepStrictEqual([u.hpPct, st.syncCd, u.freeNext], [70, 9 - (st.cfg.trainerMoveCountsCd ? 1 : 0), false]);
  const boost = st.units[1].upNext.phys, cd = st.syncCd;
  trainerMove(st, 11161);
  assert.strictEqual(u.hpPct, 40);
  assert.strictEqual(st.syncCd, cd - 2 - (st.cfg.trainerMoveCountsCd ? 1 : 0));   // 兩格「計數加速」
  assert.deepStrictEqual(st.units.slice(0, 2).map(x => x.freeNext), [true, true]);
  assert.strictEqual(st.units[1].upNext.phys - boost, 3);   // 訓練家招式 +1、ＨＰ減半 +2
});

t('葉綠爆震：扣最大ＨＰ的 50%，能量球的「ＨＰ減少時威力提升９」成立；石盤「反衝傷害無效９」點了不扣', () => {
  const run = (grid, opts) => {
    const st = squad(['10282100000'], { grid });
    E.act(st, { slot: 0, kind: 'move', moveId: 835, target: 'center', ...opts });
    return [st.units[0].hpPct, bonusOf(st, 0, 412, '能量球：ＨＰ減少時威力提升９')];
  };
  assert.deepStrictEqual([run([1028210049]), run([1028210049, 1028210011]), run([1028210049], { miss: true })], [[50, 90], [100, 0], [100, 0]]);
});

t('葉綠爆震：第 2 次用完自己的ＨＰ，瀕死前使出大爆炸、拍組倒數 −9，傷害算在同一筆，之後不能行動', () => {
  const st = squad(['10282100000', '10090000000']), u = st.units[0];
  useMove(st, 835);
  st.syncCd = 20;
  const r = useMove(st, 835);
  assert.deepStrictEqual([u.ko, u.hpPct], [true, 0]);
  assert.strictEqual(st.syncCd, 20 - 9 - 1);
  const at = list => SIDES.map(pos => list.filter(h => h.pos === pos).length);
  assert.deepStrictEqual([at(r.hits), at(r.extra)], [[0, 1, 0], [1, 1, 1]]);   // 葉綠爆震打中央，大爆炸打全體（另外列）
  assert.strictEqual(r.dmg, [...r.hits, ...r.extra].reduce((sum, h) => sum + h.dealt, 0));
  assert.ok(useMove(st, 835).warn.length);
});

t('冠絕天下！：扣所剩ＨＰ的 33%，降到危機時拍組倒數 −1', () => {
  const run = (hp, grid) => {
    const st = squad(['10111400000'], { grid });
    setHp(st, hp); st.syncCd = 9;
    trainerMove(st, 11114);
    return [Math.round(st.units[0].hpPct * 10) / 10, st.syncCd];
  };
  const [[hp1, cd1], [hp2, cd2], [, cd0]] = [run(100, [1011140035]), run(45, [1011140035]), run(45, [])];
  assert.deepStrictEqual([hp1, hp2], [67, 30.2]);
  assert.deepStrictEqual([cd1, cd2], [cd0, cd0 - 1]);
});

t('美極套裝水蓮石盤「精神場地時使出招式時招式計量槽增加９」：訓練家招式也算，沒有精神場地時不算', () => {
  const gain = (grid, kind, moveId, terrain) => {
    const st = squad(['10160100000'], { grid });
    st.field.terrain = { type: terrain, until: Infinity };
    st.gauge = 3;
    E.act(st, { slot: 0, kind, moveId, target: 'center' });
    return st.gauge;
  };
  const extra = (...a) => Math.round(gain([1016010033], ...a) - gain([], ...a));   // 不計觸發提示那段時間累積的 0.08 條
  assert.deepStrictEqual([extra('trainer', 11601, 'psychic'), extra('move', 585, 'psychic'), extra('trainer', 11601, 'electric')], [1, 1, 0]);
});

t('石盤「ＨＰ回復量０」：不會被傷藥回復，第 2 次葉綠爆震照樣瀕死；沒點時回復後還活著', () => {
  const run = grid => {
    const st = squad(['10282100000', '10126400000'], { grid });
    useMove(st, 835);
    E.act(st, { slot: 1, kind: 'trainer', moveId: 19000, target: 'center', allyTarget: 0 });
    const healed = st.units[0].hpPct;
    useMove(st, 835);
    return [healed, st.units[0].ko];
  };
  assert.deepStrictEqual([run([]), run([1028210010])], [[90, false], [50, true]]);
  // 迷你傷藥Ｇ：其他隊友照樣回復，紀錄也不寫「我方全體」
  const st = squad(['10282100000', '18000020711', '10126400000'], { grid: [1028210010] });
  for (const slot of [0, 1, 2]) setHp(st, 50, slot);
  const { events } = E.act(st, { slot: 1, kind: 'trainer', moveId: 19001, target: 'center' });
  assert.deepStrictEqual(st.units.map(u => u.hpPct), [50, 70, 70]);
  assert.deepStrictEqual(events.filter(x => x.includes('回復最大 HP')), [`${st.units[1].name}、${st.units[2].name} 回復最大 HP 的 20%`]);
});

t('飛膝踢：沒命中時扣最大ＨＰ的 50%，命中不扣；小優（競技服）從 80% 降到危機，「危機時威力提升３」成立', () => {
  const hp = (st, miss) => { E.act(st, { slot: 0, kind: 'move', moveId: 136, target: 'center', miss }); return st.units[0].hpPct; };
  const gloria = squad(['10243810000'], { grid: [1024381039] });
  setHp(gloria, 80);
  assert.deepStrictEqual([hp(gloria, false), bonusOf(gloria, 0, 136, '危機時威力提升３')], [80, 0]);
  assert.deepStrictEqual([hp(gloria, true), bonusOf(gloria, 0, 136, '危機時威力提升３')], [30, 30]);
  hp(gloria, true);
  assert.strictEqual(gloria.units[0].ko, true);
  const may = squad(['10126400000']);
  E.megaEvolve(may, may.units[0]);
  assert.deepStrictEqual([hp(may, false), hp(may, true)], [100, 50]);
  const sure = squad(['10243810000']);   // 對手無法閃避：勾了沒命中也會打中
  sure.enemies.center.states.noEvade = { until: Infinity, acts: Infinity };
  assert.strictEqual(hp(sure, true), 100);
});

t('小優（2021夏季）石盤「惡之波動：擊中要害時妨害率提升１」：擊中要害時畏縮 20% 變 40%，只判定一次', () => {
  const rates = (grid, crit) => {
    const st = squad(['10243400000'], { grid });
    st.cfg.critAssume = 'miss';
    st.units[0].critNext = crit;
    return JSON.stringify(useMove(st, 399)).match(/畏縮機率 \d+%/g);
  };
  assert.deepStrictEqual([rates([1024340034], true), rates([1024340034], false), rates([], true)], [['畏縮機率 40%'], ['畏縮機率 20%'], ['畏縮機率 20%']]);
});

t('美月（英雄）金屬子彈拳：超級進化後使用次數先扣再回復，每次使出後都還是 3 次', () => {
  const left = mega => {
    const st = squad(['10123400000']), u = st.units[0];
    st.field.zone = { type: 'steel', ex: false, until: Infinity };
    if (mega) E.megaEvolve(st, u);
    return [1, 2].map(() => { useMove(st, 6056); return 3 - (u.uses[6056] || 0); });
  };
  assert.deepStrictEqual([left(true), left(false)], [[3, 3], [2, 1]]);
});

t('阿渡（2021新春）石盤「彈跳：下雨時招式瞄準要害２」：下雨時彈跳的要害率 +2 階，其他招式不變', () => {
  const crit = (id, grid, rain) => {
    const st = squad(['10111400000'], { grid }), u = st.units[0];
    st.field.weather = rain ? { key: 'rain', until: Infinity } : null;
    return E.calcDamage(st, u, u.moves.find(m => m.id === id), 'center', {}).pCrit;
  };
  const other = realPair('10111400000').moves.find(m => m.power && m.id !== 340).id, T = [1011140026];
  const plusTwo = (st => { const u = st.units[0]; u.stages.crit = 2; return E.calcDamage(st, u, u.moves.find(m => m.id === 340), 'center', {}).pCrit; })(squad(['10111400000']));
  assert.deepStrictEqual([crit(340, T, true), crit(340, T, false), crit(other, T, true)], [plusTwo, crit(340, [], true), crit(other, [], true)]);
  assert.ok(plusTwo > crit(340, [], true));
});

t('消耗樹果次數的被動：樹果用完後，物理增強（波琵）和拍組倒數 −1（派帕）也不發動', () => {
  // 波琵（2025新春）：文柚果 3 次，攻擊成功第 4 次起不再提高我方全體的下次物理招式威力增強
  const poppy = squad(['10303400000', '10090000000']), hit = poppy.units[0].moves.find(m => m.group === 'move' && m.cat === 'phys').id;
  const gains = [1, 2, 3, 4, 5].map(() => { poppy.gauge = 6; poppy.units[1].upNext.phys = 0; useMove(poppy, hit); return [poppy.units[1].upNext.phys, poppy.units[0].uses[18500]]; });
  assert.deepStrictEqual(gains, [[1, 1], [1, 2], [1, 3], [0, 3], [0, 3]]);
  // 派帕（2025冬季）：木子果 3 次，隊友使出拍組招式第 4 次起倒數不再 −1
  const run = spent => { const st = squad(['10317400000', '10090000000']); st.units[0].uses[18501] = spent; st.syncCd = 0; E.act(st, { slot: 1, kind: 'sync', target: 'center' }); return [st.syncCd, st.units[0].uses[18501]]; };
  const [full, left1, none] = [0, 2, 3].map(run);
  assert.deepStrictEqual([full[1], left1, none], [1, [full[0], 3], [full[0] + 1, 3]]);
});

t('卡露妮（鎧甲）的三個能力吸收：自己只提高對手真的降低的階數', () => {
  const run = setup => {
    const st = duo('10158400000'), [u, mate] = st.units, e = st.enemies.center;
    e.defDropImmune = false;
    setup(e);
    useMove(st, 396);
    assert.deepStrictEqual([mate.stages.def, mate.stages.spd, mate.stages.spe], [0, 0, 0]);   // 只提高自己
    return ['def', 'spd', 'spe'].map(k => [e.stages[k] || 0, u.stages[k]]);
  };
  assert.deepStrictEqual(run(() => {}), [[-1, 1], [-1, 1], [-1, 1]]);
  assert.deepStrictEqual(run(e => { e.defDropImmune = true; }), [[0, 0], [-1, 1], [-1, 1]]);   // 小剛的對手：防禦下降無效
  assert.deepStrictEqual(run(e => { Object.assign(e.stages, { def: -6, spd: -6, spe: -6 }); }), [[-6, 0], [-6, 0], [-6, 0]]);
  assert.deepStrictEqual(run(e => { e.hp = 1; }), [[0, 0], [0, 0], [0, 0]]);   // 這一招打倒了對手：沒有降低，自己也不提高
});

t('超級進化後才有的「首次上場時」被動：開場不會發動，超級進化時發動一次（嘉德麗雅（2021秋季）的減輕傷害場地、美極套裝滿充的計數加速２）', () => {
  const syncNow = st => { st.syncCd = 0; E.act(st, { slot: 0, kind: 'sync', target: 'center' }); };
  const shields = st => [!!st.field.physDR, !!st.field.specDR], caitlin = squad(['10095400000']);
  assert.deepStrictEqual([!!caitlin.field.gaugeAccel, ...shields(caitlin)], [true, false, false]);
  syncNow(caitlin);
  assert.deepStrictEqual([caitlin.units[0].mega, ...shields(caitlin)], [true, true, true]);
  // 首次才有：第二次拍組招式不會再發動；原本的「首次上場時計數加速１」只在開場發動（9 → 8）
  caitlin.field.physDR = caitlin.field.specDR = null;
  syncNow(caitlin);
  assert.deepStrictEqual(shields(caitlin), [false, false]);
  const wally = squad(['10128100000']), left = [wally.syncCd];
  for (let i = 0; i < 2; i++) { syncNow(wally); left.push(wally.syncCd); }
  assert.deepStrictEqual(left, [8, 7, 9]);
});

// 塔專用潛能餅乾給的專屬選項：PotentialLot 707005（17087303）和 707007（12020109、15014501）的拍組
const SYNC_BOOST_LUCKY = ['10302000000', '10328000000', '10356000000', '10091400000', '10352400000', '10160400000', '10193400000', '10192400000', '10311000000', '10336000000', '10246800000', '10348000000'];
const GAUGE_LUCKY = ['10293400000', '10108100000', '10246100000', '10111000004', '10118420000', '10312000000'];

t('專屬幸運技能：同一個拍組的選項不重複，有「首次上場時物理／特殊增強Ｇ１」的也有「首次上場時拍組招式增強Ｇ３」', () => {
  const dup = [], missing = [];
  for (const f of require('fs').readdirSync(path.join(__dirname, '../data/pairs')).filter(x => /^\d+\.js$/.test(x))) {
    const p = realPair(f.slice(0, -3)), ids = (p.luckyExclusive || []).map(l => l.id);
    if (new Set(ids).size !== ids.length) dup.push(p.short);
    if (ids.includes(17087201) && !ids.includes(17087303)) missing.push(p.short);
  }
  assert.deepStrictEqual([dup, missing], [[], []]);
});

t('專屬幸運技能「首次上場時拍組招式增強Ｇ３」：開場全隊下次拍組招式威力增強 +3', () => {
  for (const id of SYNC_BOOST_LUCKY) {
    const [st, plain] = [{ lucky: 'arcLucky17087303' }, {}].map(o => duo(id, o));
    assert.deepStrictEqual([0, 1].map(i => st.units[i].upNext.sync - plain.units[i].upNext.sync), [3, 3], id);
  }
});

t('專屬幸運技能「招式後招式計量槽增加９」：寶可夢招式和訓練家招式成功後都多 1 條計量槽，沒打中就沒有', () => {
  let missed = 0;
  for (const id of GAUGE_LUCKY) {
    const pair = realPair(id), ids = pair.luckyExclusive.map(l => l.id);
    assert(ids.includes(12020109) && ids.includes(15014501), id);
    const left = (opts, m, extra) => { const st = duo(id, opts); st.gauge = m.gauge || 1; E.act(st, { slot: 0, kind: m.group, moveId: m.id, target: 'center', ...extra }); return st.gauge; };
    const gain = (m, extra) => Math.round(left({ lucky: pair.luckyExclusive.find(l => l.id === 12020109).key }, m, extra) - left({}, m, extra));
    for (const group of ['move', 'trainer']) assert.strictEqual(gain(pair.moves.find(m => m.group === group)), 1, `${id} ${group}`);
    const attack = pair.moves.find(m => m.group === 'move' && m.power);
    if (attack) { missed++; assert.strictEqual(gain(attack, { miss: true }), 0, `${id} 沒打中`); }
  }
  assert.ok(missed > 0);
});

t('通用幸運技能「天氣變化時寶可夢招式及拍組招式↑３」：任何天氣都 +30%，沒有天氣就沒有', () => {
  const FLA = '10196000000', name = E.LUCKY.weathered3.name;
  const has = (weather, pick) => {
    const st = fxBattle(FLA, { lucky: 'weathered3' });
    st.field.weather = weather && { key: weather, ex: false, until: Infinity };
    return (fxLines(st, pick(st))['威力加算區'] || '').includes(`${name} +30%`);
  };
  const move = st => st.units[0].moves.find(m => m.group === 'move' && m.power), sync = st => st.units[0].sync;
  for (const w of ['sunny', 'rain', 'sandstorm', 'hail']) assert.deepStrictEqual([has(w, move), has(w, sync)], [true, true], w);
  assert.deepStrictEqual([has(null, move), has(null, sync)], [false, false]);
  // 只加在自己的寶可夢招式和拍組招式：極巨化招式、隊友都沒有
  const st = duo('10000100000', { lucky: 'weathered3' });
  st.field.weather = { key: 'rain', ex: false, until: Infinity };
  const boosted = (u, m) => JSON.stringify(E.calcDamage(st, u, m, 'center', { forceCrit: false }).lines).includes(name);
  assert.deepStrictEqual([boosted(st.units[0], st.units[0].sync), boosted(st.units[0], st.units[0].max), boosted(st.units[1], st.units[1].sync)], [true, false, false]);
});

t('通用幸運技能「上場時下次效果絕佳威力提升」：開場自己有，隊友沒有；超級進化後再上場也有', () => {
  const st = duo('10356000000', { lucky: 'supremeEntry' });
  assert.deepStrictEqual([st.units[0].seNext, st.units[1].seNext], [true, false]);
  assert.strictEqual(duo('10356000000').units[0].seNext, false);
  const mega = lucky => { const b = squad(['10090000000'], { lucky }); b.units[0].seNext = false; b.syncCd = 0; E.act(b, { slot: 0, kind: 'sync', target: 'center' }); return [b.units[0].mega, b.units[0].seNext]; };
  assert.deepStrictEqual([mega('supremeEntry'), mega()], [[true, true], [true, false]]);
});

// ── 通用幸運技能（通用潛能餅乾，每對拍組都抽得到）：用快龍當例子，數值照官方 PassiveSkillElement ──
const LUCKY_PAIR = '10090000000';
// 有、沒有這個幸運技能各開一場，做同一件事；回傳兩場的戰鬥
const luckyVs = (key, run, opts) => { assert.ok(E.LUCKY[key], key); return [{ lucky: key }, {}].map(o => { const st = duo(LUCKY_PAIR, { ...opts, ...o }); run?.(st); return st; }); };
// 有幸運技能那一場多出來的能力階段：me 自己、ally 隊友、foe 中央的對手
const luckyDiff = ([a, b]) => {
  const out = [], cmp = (who, x, y) => { for (const k in x) if (x[k] !== y[k]) out.push(`${who} ${k}${x[k] > y[k] ? '+' : ''}${x[k] - y[k]}`); };
  cmp('me', a.units[0].stages, b.units[0].stages); cmp('ally', a.units[1].stages, b.units[1].stages); cmp('foe', a.enemies.center.stages, b.enemies.center.stages);
  return out;
};

t('通用幸運技能：危機、沙暴、異常狀態時威力提升，只加寶可夢招式，條件不成立就沒有', () => {
  const pinch = st => E.setAllyHp(st, st.units[0], 33), ill = st => { st.units[0].status.burn = { until: Infinity, acts: Infinity }; };
  const weather = key => st => { st.field.weather = { key, ex: false, until: Infinity }; };
  for (const [family, pcts, on, off] of [
    ['powerReserves', [10, 20], pinch, st => E.setAllyHp(st, st.units[0], 34)],
    ['surgingSand', [10, 20, 30], weather('sandstorm'), weather('rain')],
    ['gritty', [10, 20, 30], ill, st => { st.units[0].status.flinch = { until: Infinity, acts: Infinity }; }],
  ]) pcts.forEach((pct, i) => {
    const key = family + (i + 1), { name } = E.LUCKY[key];
    const has = (setup, pick) => { const st = duo(LUCKY_PAIR, { lucky: key }); setup?.(st); return (fxLines(st, pick(st))['威力加算區'] || '').includes(`${name} +${pct}%`); };
    const move = st => st.units[0].moves.find(m => m.group === 'move' && m.power), sync = st => st.units[0].sync;
    assert.deepStrictEqual([has(on, move), has(on, sync), has(null, move), has(off, move)], [true, false, false, false], key);
  });
});

t('通用幸運技能「威力隨招式計量槽提升」：每格 +1／2／3%', () => {
  for (const [key, n] of [['powerFlux1', 1], ['powerFlux2', 2], ['powerFlux3', 3]]) for (const gauge of [6, 4.5]) {
    const st = duo(LUCKY_PAIR, { lucky: key }), bars = Math.floor(gauge);
    st.gauge = gauge;
    const line = m => fxLines(st, m)['威力加算區'] || '';
    assert.ok(line(st.units[0].moves.find(m => m.group === 'move' && m.power)).includes(`${E.LUCKY[key].name}（計量槽 ${bars} 格） +${n * bars}%`), `${key} ${gauge}`);
    assert.ok(!line(st.units[0].sync).includes(E.LUCKY[key].name), key);
  }
});

t('通用幸運技能：上場時提升自己的能力，隊友沒有', () => {
  const want = { fierceEntry: 'atk', grandEntry: 'spa', sentryEntry: 'def', wiseEntry: 'spd', speedyEntry: 'spe' };
  for (const [key, stat] of Object.entries(want)) for (const n of [1, 2]) assert.deepStrictEqual(luckyDiff(luckyVs(key + n)), [`me ${stat}+${n}`], key + n);
  assert.deepStrictEqual([luckyDiff(luckyVs('sharpEntry1')), luckyDiff(luckyVs('pinpointEntry2'))], [['me crit+1'], ['me acc+2']]);
});

t('通用幸運技能：攻擊時、出招後有機率改變能力（２０％或３０％）；假設沒發生、沒打中時沒有', () => {
  const pair = realPair(LUCKY_PAIR), attack = pair.moves.find(m => m.group === 'move' && m.power).id, support = pair.moves.find(m => m.group === 'trainer').id;
  for (const [key, chance, diff, onHit] of [
    ['madStrength1', 0.2, 'me atk+1', true], ['madStrength2', 0.3, 'me atk+1', true], ['wittyHit2', 0.3, 'me spa+1', true],
    ['defenseCrush1', 0.2, 'foe def-1', true], ['defenseCrush2', 0.3, 'foe def-1', true], ['mindGames2', 0.3, 'foe spd-1', true],
    ['fastTrack1', 0.2, 'me spe+1'], ['fastTrack2', 0.3, 'me spe+1'], ['stoic1', 0.2, 'me def+1'], ['stoic2', 0.3, 'me def+1'],
  ]) {
    assert.deepStrictEqual(E.LUCKY[key]?.triggers.map(tr => tr.do.map(d => d.chance)), [[chance]], key);
    const after = (assume, act) => luckyDiff(luckyVs(key, st => {
      st.cfg.chanceAssume = assume; st.gauge = 6; st.enemies.center.defDropImmune = false;   // 小剛中央的對手防禦不會降低
      for (const x of [...st.units.filter(Boolean), st.enemies.center]) for (const k in x.stages) x.stages[k] = 0;
      act(st);
    }));
    assert.deepStrictEqual(after('apply', st => useMove(st, attack)), [diff], key);
    assert.deepStrictEqual(after('skip', st => useMove(st, attack)), [], key);
    assert.deepStrictEqual(after('apply', st => trainerMove(st, support)), [], key);
    // 寫「攻擊成功時」的沒打中就沒有；寫「使出招式時」的照樣發動
    assert.deepStrictEqual(after('apply', st => E.act(st, { slot: 0, kind: 'move', moveId: attack, target: 'center', miss: true })), onHit ? [] : [diff], key);
  }
});

t('通用幸運技能「攻擊時防禦下降」「攻擊時特防下降」：全體招式打到的對手都會降', () => {
  for (const [key, stat] of [['defenseCrush1', 'def'], ['defenseCrush2', 'def'], ['mindGames2', 'spd']]) {
    const st = duo('10000000000', { lucky: key }), foes = Object.values(st.enemies);
    st.cfg.chanceAssume = 'apply'; st.gauge = 6;
    for (const e of foes) { e.defDropImmune = false; for (const k in e.stages) e.stages[k] = 0; }
    useMove(st, st.units[0].moves.find(m => m.target === 'oppAll' && m.power).id);
    assert.deepStrictEqual(foes.map(e => e.stages[stat]), [-1, -1, -1], key);
  }
});

t('通用幸運技能「混亂無效」「命中率下降無效」：會影響靠混亂、能力下降發動的石盤', () => {
  // Ｎ（捷克羅姆）的逆鱗會讓自己混亂，石盤「逆鱗：混亂時威力提升３」要混亂才有
  const N = '10089000000', outrage = lucky => { const st = duo(N, { lucky, grid: cellsOf(N, '逆鱗：混亂時威力提升３') }); st.gauge = 6; useMove(st, 200); return ['confusion' in st.units[0].status, (fxLines(st, moveOf(st, 200))['威力加算區'] || '').includes('混亂時威力提升３')]; };
  assert.deepStrictEqual([outrage(''), outrage('clearheaded')], [[true, true], [false, false]]);
  // 皮拿的石盤「能力下降時賦予物理增強」：命中率被濁流降低也算
  const GIACOMO = '10327000000', muddy = lucky => { const st = duo(GIACOMO, { lucky, grid: [1032700032] }), was = st.units[0].upNext.phys; st.cfg.chanceAssume = 'apply'; E.act(st, foeHit({ move: gymMove('misty', 'left', '濁流'), all: undefined })); return [st.units[0].stages.acc, st.units[0].upNext.phys > was]; };
  assert.deepStrictEqual([muddy(''), muddy('acuity')], [[-1, true], [0, false]]);
});

t('通用幸運技能：招式後（３０％）、被攻擊時（５０％）招式計量槽增加 1 條', () => {
  const pair = realPair(LUCKY_PAIR), id = g => pair.moves.find(m => m.group === g && (g === 'trainer' || m.power)).id;
  const gain = (key, assume, act) => { const [a, b] = luckyVs(key, st => { st.cfg.chanceAssume = assume; st.gauge = 4; act(st); }); return Math.round(a.gauge - b.gauge); };   // 效果提示多花的時間會多回一點點
  const use = (kind, extra) => st => E.act(st, { slot: 0, kind, moveId: id(kind), target: 'center', ...extra }), hit = slot => st => E.act(st, foeHit({ slot }));
  const refresh = (...a) => gain('moveGaugeRefresh2', ...a), revenge = (...a) => gain('revengeBoost4', ...a);
  assert.deepStrictEqual([refresh('apply', use('move')), refresh('apply', use('trainer')), refresh('apply', use('move', { miss: true })), refresh('skip', use('move'))], [1, 1, 0, 0]);
  assert.deepStrictEqual([revenge('apply', hit(0)), revenge('apply', hit(1)), revenge('skip', hit(0))], [1, 0, 0]);
  assert.deepStrictEqual(['moveGaugeRefresh2', 'revengeBoost4'].map(k => E.LUCKY[k].triggers[0].do[0].chance), [0.3, 0.5]);
});

t('通用幸運技能：能力下降無效、異常／妨害狀態無效，道館對手的每一招都只擋寫到的那幾種', () => {
  // 每一招打在這對拍組身上會造成的狀態和能力下降（先拿掉牠自己的免疫）
  const pair = realPair(LUCKY_PAIR), bare = { ...pair, passives: pair.passives.filter(p => !p.immune && !p.statImmune), saPassive: null };
  const suffer = (leader, pos, move, sync, lucky) => {
    const st = battle(null, { leader, round: 7, team: [{ pairId: LUCKY_PAIR, level: 150, moveLevel: 5, lucky }, null, null], pairs: { [LUCKY_PAIR]: bare }, config: { enemyMode: 'actions', enemyEvery: Infinity, foeActs: false, chanceAssume: 'apply' } });
    const u = st.units[0];
    for (const k in u.stages) u.stages[k] = 0;
    E.act(st, { kind: 'foe', foe: pos, slot: 0, move, sync });
    return [...Object.keys(u.status), ...Object.keys(u.stages).filter(k => u.stages[k] < 0)].sort();
  };
  const cases = [];
  for (const l of G.leaders) for (const pos of ['left', 'center', 'right']) for (const [move, sync] of [...l.npcs[pos].moves.map(m => [m, false]), [l.npcs[pos].sync, true]]) {
    if (move && suffer(l.key, pos, move, sync, '').length) cases.push([l.key, pos, move, sync]);
  }
  const seen = new Set(cases.flatMap(c => suffer(...c, '')));
  for (const k of ['poison', 'toxic', 'burn', 'paralysis', 'freeze', 'flinch', 'confusion', 'def', 'spa', 'spd', 'spe', 'acc']) assert.ok(seen.has(k), k);
  for (const [key, blocked] of Object.entries({
    antitoxin: ['poison', 'toxic'], flameproof: ['burn'], lithe: ['paralysis'], antifreeze: ['freeze'], clearheaded: ['confusion'], unflappable: ['flinch'],
    interferenceImmunity: ['flinch', 'confusion', 'trap'], statusImmunity: ['paralysis', 'poison', 'toxic', 'burn', 'sleep', 'freeze'],
    unbending: ['def'], dauntless: ['spa'], stalwart: ['spd'], haste: ['spe'], acuity: ['acc'],
  })) {
    assert.ok(E.LUCKY[key], key);
    for (const c of cases) assert.deepStrictEqual(suffer(...c, key), suffer(...c, '').filter(k => !blocked.includes(k)), `${key} ${c[2].zh}`);
  }
  // 道館沒有束縛、睡眠和攻擊下降
  assert.deepStrictEqual([E.LUCKY.interferenceImmunity.immune, E.LUCKY.statusImmunity.immune, E.LUCKY.headstrong.statImmune], [['flinch', 'confusion', 'trap'], ['paralysis', 'poison', 'toxic', 'burn', 'sleep', 'freeze'], ['atk']]);
});

t('通用幸運技能「灼傷抗性」：灼傷時物理招式的攻擊少降 N × 10%；沒有灼傷、特殊招式都不變', () => {
  const attack = (lucky, kind, cat = 'phys') => {
    const st = duo('10250800000', { lucky });
    st.units[0].stages.atk = 2;
    ail(st.units[0], kind);
    return +fxLines(st, { ...moveOf(st, 6244), cat })['攻擊方'].match(/→ ([\d.]+)/)[1];
  };
  const full = attack(''), special = attack('', '', 'spec');
  assert.deepStrictEqual([attack('', 'burn'), attack('', 'sleep')], [Math.floor(full * 0.8), full]);
  for (let n = 1; n <= 9; n++) {
    const key = 'lessenBurn' + n;
    assert.ok(E.LUCKY[key], key);
    assert.deepStrictEqual([attack(key, 'burn'), attack(key), attack(key, 'burn', 'spec')], [Math.floor(full * (80 + 2 * n) / 100), full, special], key);
  }
  // 剛石（表演服）本來就無視灼傷的攻擊下降，再加灼傷抗性也不會變
  const adaman = (lucky, kind) => { const st = duo('10284400000', { lucky }); ail(st.units[0], kind); return fxLines(st, moveOf(st, 263))['攻擊方']; };
  assert.deepStrictEqual(['', 'lessenBurn9'].map(lucky => adaman(lucky, 'burn')), [adaman(''), adaman('')]);
});

t('通用幸運技能「攻擊／特攻／全種類下降抗性」：自己的攻擊下降時少降 N × 10%；沒有下降、擊中要害、另一種攻擊都不變', () => {
  const attack = (lucky, stat, stage, cat, crit = false) => {
    const st = duo(LUCKY_PAIR, { lucky }), u = st.units[0];
    for (const k in u.stages) u.stages[k] = 0;
    u.stages[stat] = stage;
    const { lines } = E.calcDamage(st, u, { ...u.moves.find(m => m.group === 'move' && m.power), cat }, 'center', { forceCrit: crit });
    return Object.fromEntries(lines)['攻擊方'];
  };
  const value = line => +line.match(/→ ([\d.]+)/)[1];
  // −2 階本來是 ×0.71，−6 階是 ×0.55
  for (const [key, stat, cat] of [['stoutHeart', 'atk', 'phys'], ['steadyResolve', 'spa', 'spec'], ['enlightenment', 'atk', 'phys'], ['enlightenment', 'spa', 'spec']]) {
    const full = value(attack('', stat, 0, cat));
    for (let n = 1; n <= 9; n++) {
      assert.ok(E.LUCKY[key + n], key + n);
      for (const [stage, m] of [[-2, 0.71], [-6, 0.55]]) {
        const line = attack(key + n, stat, stage, cat);
        assert.strictEqual(value(line), Math.floor(full * Math.round(1000 - (1000 - m * 1000) * (10 - n) / 10) / 1000), `${key}${n} ${stage}`);
        assert.ok(line.includes(`，${stage} 階（下降抗性 ${n}）`), line);
      }
      for (const args of [[stat, 0, cat], [stat, 2, cat], [stat, -2, cat, true]]) assert.strictEqual(attack(key + n, ...args), attack('', ...args), `${key}${n} ${args}`);
    }
  }
  assert.strictEqual(attack('stoutHeart9', 'spa', -2, 'spec'), attack('', 'spa', -2, 'spec'));
  assert.strictEqual(attack('steadyResolve9', 'atk', -2, 'phys'), attack('', 'atk', -2, 'phys'));
});

t('通用幸運技能「速度／全種類下降抗性」「麻痺抗性」：速度少降 N × 10%，麻痺的行動失敗率也少 N × 10%', () => {
  const speed = (lucky, stage, ill) => { const st = duo(LUCKY_PAIR, { lucky }), u = st.units[0]; u.stages.spe = stage; if (ill) ail(u, 'paralysis'); return [E.teamSpeed(st)[0], E.gaugeRate(st)]; };
  const [full] = speed('', 0);
  assert.deepStrictEqual([speed('', -2)[0], speed('', 0, true)[0]], [Math.floor(full * 0.55), Math.floor(full / 2)]);
  for (let n = 1; n <= 9; n++) {
    for (const key of ['suddenSprint' + n, 'enlightenment' + n]) {
      assert.ok(E.LUCKY[key], key);
      assert.ok(Math.abs(speed(key, -2)[0] - full * (1 - 0.45 * (10 - n) / 10)) <= 1, key);
      assert.ok(speed(key, -2)[1] > speed('', -2)[1], key);
      for (const args of [[0], [2], [0, true]]) assert.deepStrictEqual(speed(key, ...args), speed('', ...args), `${key} ${args}`);
    }
    const key = 'lessenParalysis' + n;
    assert.ok(E.LUCKY[key], key);
    assert.strictEqual(speed(key, 0, true)[0], Math.floor(full * (50 + 5 * n) / 100), key);
    assert.ok(speed(key, 0, true)[1] > speed('', 0, true)[1], key);
    for (const args of [[0], [-2]]) assert.deepStrictEqual(speed(key, ...args), speed('', ...args), `${key} ${args}`);
  }
  const warned = lucky => { const st = duo(LUCKY_PAIR, { lucky }); ail(st.units[0], 'paralysis'); st.gauge = 6; return useMove(st, st.units[0].moves.find(m => m.group === 'move' && m.power).id).warn.find(w => w.includes('麻痺中')); };
  assert.deepStrictEqual(['', 'lessenParalysis1', 'lessenParalysis3', 'lessenParalysis9'].map(k => warned(k).match(/有 ([\d.]+)% 機率/)[1]), ['25', '22.5', '17.5', '2.5']);
});

t('通用幸運技能「命中率／全種類下降抗性」：自己的命中率下降時少降 N × 10%；對手提高的閃避率照算', () => {
  // 把快龍的招式改成命中 80；命中率 −2 階是 ×0.75，閃避率 +1 階是 ÷(7/6)
  const move = realPair(LUCKY_PAIR).moves.find(m => m.group === 'move' && m.power);
  const acc = (lucky, own, eva = 0) => {
    const st = duo(LUCKY_PAIR, { lucky }), u = st.units[0], m = u.moves.find(x => x.id === move.id);
    u.passives = u.passives.filter(p => !p.sureHitIf && !p.sureHit); Object.assign(m, { acc: 80, sureHitIf: undefined }); st.gauge = 6;
    u.stages.acc = own; st.enemies.center.stages.eva = eva;
    return useMove(st, m.id).acc;
  };
  assert.deepStrictEqual([acc('', 0), acc('', -2), acc('', -2, 1)], [80, 60, 51]);
  for (const key of ['mindsEye', 'enlightenment']) for (let n = 1; n <= 9; n++) {
    assert.ok(E.LUCKY[key + n], key + n);
    const m = 1 - 0.25 * (10 - n) / 10;
    assert.deepStrictEqual([acc(key + n, 0), acc(key + n, -2), acc(key + n, -2, 1), acc(key + n, 1)], [80, Math.round(80 * m), Math.round(80 * m * 6 / 7), acc('', 1)], key + n);
  }
});

t('幸運技能選單：專屬的排最前面，通用的分成五組，每個都剛好出現一次', () => {
  const pair = realPair('10356000000'), menu = E.luckyMenu(pair), generic = Object.values(E.LUCKY).filter(Boolean);
  assert.deepStrictEqual(menu.map(g => g.label), ['專屬', '威力提升', '上場時', '戰鬥中', '能力下降、狀態無效', '抗性']);
  assert.deepStrictEqual(menu[0].items, pair.luckyExclusive.map(x => [x.key, '專屬：' + x.name]));
  assert.deepStrictEqual(menu.slice(1).flatMap(g => g.items).sort(), generic.map(x => [x.key, x.name]).sort());
  const groupOf = key => menu.find(g => g.items.some(([k]) => k === key)).label;
  assert.deepStrictEqual(['critStrike3', 'powerFlux3', 'headStart1', 'grandEntry2', 'adrenaline1', 'madStrength2', 'revengeBoost4', 'troublemaker1', 'haste', 'statusImmunity', 'lessenBurn9', 'lessenParalysis1', 'stoutHeart1', 'enlightenment9'].map(groupOf),
    ['威力提升', '威力提升', '上場時', '上場時', '戰鬥中', '戰鬥中', '戰鬥中', '戰鬥中', '能力下降、狀態無效', '能力下降、狀態無效', '抗性', '抗性', '抗性', '抗性']);
  // 沒有專屬技能的拍組不列空的一組；名稱可以換一種寫法
  assert.deepStrictEqual(E.luckyMenu({}).map(g => g.label), menu.slice(1).map(g => g.label));
  assert.deepStrictEqual(E.luckyMenu({}, n => n.replace(/（.*/, ''))[0].items[0], ['superPowered3', '寶可夢招式及拍組招式效果絕佳時威力↑３']);
  // 選單拿掉的技能（superduper2）：舊存檔選過的當作沒有幸運技能
  assert.deepStrictEqual(['superduper2', 'superduper3'].map(lucky => E.buildUnit(pair, { lucky }, 0).passives.filter(p => p.fromLucky).length), [0, 1]);
});

t('丹瑜 北上風格的款待：我方任何人每次使出拍組招式後，全隊下次物理／特殊威力增強 +1、回復最大 HP 的 20%；極巨化招式不算', () => {
  const st = squad(['10356000000', '10000100000']);
  const after = (slot, kind) => {
    for (const u of st.units.filter(Boolean)) { u.upNext = { phys: 0, spec: 0, sync: 0 }; u.hpPct = 50; }
    st.syncCd = 0;
    E.act(st, { slot, kind, target: 'center' });
    return st.units.filter(Boolean).map(u => [u.upNext.phys, u.upNext.spec, u.upNext.sync, Math.round(u.hpPct)]);
  };
  const once = [[1, 1, 0, 70], [1, 1, 0, 70]], none = [[0, 0, 0, 50], [0, 0, 0, 50]];
  assert.deepStrictEqual([after(0, 'sync'), after(1, 'sync'), after(1, 'max'), after(0, 'sync')], [once, once, none, once]);
});

t('奇巴納（2025新春）「攻擊麻痺中的對手時攻擊特攻↑Ｇ９」：打到的對手有一隻麻痺就算，不必是選的那一隻；沒打到的不算', () => {
  const run = (moveId, paralysed) => {
    const st = duo('10257410000', { grid: cellsOf('10257410000', '攻擊麻痺中的對手時攻擊特攻↑Ｇ９') });
    st.field.weather = { key: 'sandstorm', until: Infinity };   // 沙縛之大蛇瞪眼的開放條件
    for (const p of paralysed) st.enemies[p].status.paralysis = { until: Infinity, acts: Infinity };
    st.gauge = 99;
    E.act(st, { slot: 0, kind: 'move', moveId, target: 'center' });
    return st.units.filter(Boolean).map(u => [u.stages.atk, u.stages.spa]);
  };
  const up = [[1, 1], [1, 1]], none = [[0, 0], [0, 0]];
  assert.deepStrictEqual([['center'], ['left'], ['left', 'center', 'right'], []].map(p => run(157, p)), [up, up, up, none]);   // 岩崩
  assert.deepStrictEqual([run(189, ['center']), run(189, ['left'])], [up, none]);   // 擲泥只打一隻
  assert.deepStrictEqual(run(6098, ['center']), none);   // 變化招式不是攻擊
});

t('艾莉絲（2022秋季）我要吃掉你～！：特攻 +4、命中率 +1、擊中要害率 +2', () => {
  const st = duo('10092400000'), { stages } = st.units[0];
  for (const k in stages) stages[k] = 0;
  trainerMove(st, 10924);
  assert.deepStrictEqual(Object.entries(stages).filter(([, n]) => n), [['spa', 4], ['acc', 1], ['crit', 2]]);
});

t('青木（浴衣）療癒系睡臉：開場就一直在睡，「異常狀態時」的幸運技能照算；隊友解除他的異常狀態時不會醒，其他狀態照樣解除', () => {
  const st = squad(['10304410000', '10243410000'], { lucky: 'gritty3' }), mate = st.units[1];
  const look = () => [E.snapshot(st).units.slice(0, 2).map(u => u.status.map(s => s.k)), fxLines(st, moveOf(st, 317))['威力加算區'].includes('異常狀態時威力提升３（Gritty 3） +30%')];
  assert.deepStrictEqual(look(), [[['sleep'], []], true]);
  ail(mate, 'burn');
  st.units[0].status.confusion = { until: Infinity, acts: Infinity };
  assert.deepStrictEqual(look()[0], [['sleep', 'confusion'], ['burn']]);
  E.act(st, { slot: 1, kind: 'trainer', moveId: 12435, target: 'center' });   // 小優（2025週年慶）的盡情享受吧！
  assert.deepStrictEqual(look(), [[['sleep'], []], true]);
  // 木子果（莉佳（2025春季））解除異常狀態（資料的 kinds 有列睡眠），也叫不醒；過了 300 秒還在睡
  const berry = squad(['10304410000', '10008410000']);
  E.act(berry, { slot: 1, kind: 'trainer', moveId: 18501, target: 'center', allyTarget: 0 });
  E.act(berry, { slot: 0, kind: 'wait', seconds: 300 });
  assert.deepStrictEqual(Object.keys(berry.units[0].status), ['sleep']);
  // 睡眠不會讓計量槽變慢
  const awake = squad(['10304410000', '10243410000']);
  awake.units[0].status = {};
  assert.strictEqual(E.secPerBar(squad(['10304410000', '10243410000'])), E.secPerBar(awake));
});

t('寶可夢招式計量槽消耗量減少Ｎ：變化招式也少用；「使出攻擊招式時，會多使用１條」只算攻擊招式', () => {
  const cost = (st, ...ids) => { st.units[0].freeNext = false; return ids.map(id => E.availableActions(st, 0).find(a => a.move.id === id).cost); };   // 大吾上場時下次不耗計量槽
  assert.deepStrictEqual(cost(duo('10286000000'), 879, 604, 6105), [2, 0, 2]);   // 小春＆密勒頓：閃電猛衝 4 格、電氣場地 2 格、同步招式 4 格，減 2
  // 美極套裝大吾：試試看吧！之後的型態才有「消耗量減少１」。精神突進 4 格，自我再生、宇宙力量、守住 2 格
  assert.deepStrictEqual([cost(steven(10901), 354, 105, 322), cost(steven(10907), 354, 182, 322)], [[3, 1, 1], [4, 2, 2]]);
  // 小陽（冠軍）的晨光、莉莉艾（2024冬季）的唱歌不多用
  assert.deepStrictEqual([cost(duo('10122900000'), 665, 234), cost(duo('10118420000'), 585, 47)], [[4, 2], [4, 1]]);
});

// ───────── 異常狀態妨害賦予無效狀態（我方） ─────────
const nulledOf = st => st.units.map(u => !!u && u.nullUntil > st.t);
const ALL_CONDITIONS = ['paralysis', 'poison', 'toxic', 'burn', 'sleep', 'freeze', 'flinch', 'confusion', 'trap'];

t('異常狀態妨害賦予無效狀態：Ｎ（土地雲）給選的隊友，嘉德麗雅（2021秋季）超級進化後、水京給全隊；說明寫到的都有編碼', () => {
  const run = (id, moveId, { mega = false, target } = {}) => {
    const st = squad([id, '10090000000', '10250800000']);
    st.units[0].mega = mega;
    st.units[1].mega = !mega;   // 隊友超級進化不算
    st.gauge = 6;
    st.units[1].status.burn = { until: Infinity, acts: Infinity };
    const r = trainerMove(st, moveId, target);
    assert.deepStrictEqual(Object.keys(st.units[1].status), ['burn'], '已經有的狀態不會解除');
    return [nulledOf(st), r.after.units.map(u => u.nullified), r.events.filter(x => x.includes('異常狀態妨害賦予無效狀態')), r.animParts.parts.other || 0];   // other：動畫時間算一筆
  };
  const all = [true, true, true], none = [false, false, false], second = [false, true, false];
  assert.deepStrictEqual(run('10089000003', 10895, { target: 1 }), [second, second, ['大吾變成異常狀態妨害賦予無效狀態（48 秒）'], 1]);
  assert.deepStrictEqual(run('10216000000', 12160), [all, all, ['我方全體變成異常狀態妨害賦予無效狀態（48 秒）'], 1]);
  assert.deepStrictEqual(run('10095400000', 10954, { mega: true }), [all, all, ['我方全體變成異常狀態妨害賦予無效狀態（48 秒）'], 1]);
  assert.deepStrictEqual(run('10095400000', 10954), [none, none, [], 0]);

  const found = [];
  for (const f of require('fs').readdirSync(path.join(__dirname, '../data/pairs')).filter(x => /^\d+\.js$/.test(x))) {
    const walk = x => {
      if (!x || typeof x !== 'object') return;
      if (typeof x.desc === 'string' && /變成異常狀態妨害賦予無效狀態/.test(x.desc)) found.push([f.slice(0, -3), x.id, JSON.stringify(x).includes('"op":"conditionNull"')]);
      for (const v of Object.values(x)) walk(v);
    };
    walk(realPair(f.slice(0, -3)));
  }
  assert.deepStrictEqual(found.sort((a, b) => a[0] - b[0]), [['10011000001', 17063209, true], ['10089000003', 10895, true], ['10090410000', 17063209, true], ['10095400000', 10954, true], ['10216000000', 12160, true]]);
});

t('霍米加（灰塵山）、大吾（偵探）「訓練家招式後僅限一次異常狀態妨害無效化Ｇ９」：自己的訓練家招式才算，給全隊，對戰中一次', () => {
  for (const id of ['10011000001', '10090410000']) {
    const st = squad([id, '10090000000', '10250800000']), m = realPair(id).moves, own = m.find(x => x.group === 'trainer').id;
    const use = (slot, kind, moveId) => { st.gauge = 6; E.act(st, { slot, kind, moveId, target: 'center' }); return nulledOf(st); };
    assert.deepStrictEqual(use(1, 'trainer', realPair('10090000000').moves.find(x => x.group === 'trainer').id), [false, false, false], id);
    assert.deepStrictEqual(use(0, 'move', m.find(x => x.group === 'move' && x.power > 0).id), [false, false, false], id);
    assert.deepStrictEqual(use(0, 'trainer', own), [true, true, true], id);
    st.t += 60;
    assert.deepStrictEqual(nulledOf(st), [false, false, false]);
    st.units[0].uses = {};
    assert.deepStrictEqual(use(0, 'trainer', m.find(x => x.group === 'item').id), [false, false, false], `${id} 第二次（換道具也不算）`);
    const item = squad([id]);   // 道具也算訓練家的招式
    const said = trainerMove(item, m.find(x => x.group === 'item').id).events.filter(x => x.includes('賦予無效狀態'));
    assert.deepStrictEqual([nulledOf(item)[0], said], [true, ['［訓練家招式後僅限一次異常狀態妨害無效化Ｇ９］我方全體變成異常狀態妨害賦予無效狀態（48 秒）']], `${id} 道具`);
  }
});

t('異常狀態妨害賦予無效狀態：48 秒內異常狀態、畏縮、混亂、束縛都不會陷入，自己造成的也一樣；時間到了照常', () => {
  const team = () => reflectTeam('blue', ['10114400000', '10242410001']);
  const give = (st, kind) => {   // 館主的被動給第 2 格這個狀態
    st.mech = { onUs: [{ name: '測試', from: 1, on: 'attack', fx: [{ status: kind }] }] };
    const r = E.act(st, { kind: 'foe', foe: 'center', slot: 1, move: { zh: '測試招式', cat: '特殊', target: '單體', typeKey: 'normal', acc: null } });
    return [Object.keys(st.units[1].status), r.events.join('／')];
  };
  for (const kind of ALL_CONDITIONS) {
    const st = team();
    st.units[1].nullUntil = st.t + 48;
    const [got, text] = give(st, kind);
    assert.deepStrictEqual(got, [], kind);
    assert.ok(text.includes(`${st.units[1].name}處於無效化狀態，不會陷入${E.STATUS_ZH[kind]}`), text);
    st.t += 47.9;
    assert.deepStrictEqual([give(st, kind)[0], E.snapshot(st).units.map(u => u.nullified)], [[], [false, true]], kind);
    st.t += 0.1;
    assert.deepStrictEqual([give(st, kind)[0], E.snapshot(st).units.map(u => u.nullified)], [[kind], [false, false]], `${kind} 時間到了`);
  }
  // 只有處於這個狀態的那一對；已經有的狀態不會解除
  const one = team();
  one.units[1].status.poison = { until: Infinity, acts: Infinity };
  one.units[0].nullUntil = one.t + 48;
  assert.deepStrictEqual(give(one, 'confusion')[0], ['poison', 'confusion']);
  one.units[1].nullUntil = one.t + 48;
  delete one.units[1].status.confusion;
  assert.deepStrictEqual(give(one, 'confusion')[0], ['poison']);

  // 自己造成的也不會陷入；禁止替換不是異常也不是妨害，照常
  for (const kind of [...ALL_CONDITIONS, 'restrained']) {
    const self = battle(testPair({ id: 2, name: '自燃', group: 'trainer', cat: 'status', power: 0, acc: 0, gauge: 0, target: 'self', onUse: [{ op: 'status', who: 'self', kind }] }),
      { config: { enemyMode: 'actions', enemyEvery: Infinity, foeActs: false, gaugeStart: 6 } }), u = self.units[0];
    u.nullUntil = self.t + 48;
    trainerMove(self, 2);
    assert.deepStrictEqual([Object.keys(u.status), Object.keys(u.states)], [[], kind === 'restrained' ? ['restrained'] : []], kind);
  }

  // 紀錄寫的原因：免疫 → 已經有了（不寫）→ 這個狀態 → 場地的異常狀態防禦
  const reason = setup => {
    const x = team(), u = x.units[1];
    u.nullUntil = x.t + 48;
    setup(x, u);
    const text = give(x, 'burn')[1];
    return ['處於無效化狀態', '異常狀態防禦狀態', '不會陷入灼傷'].filter(w => text.includes(w));
  };
  assert.deepStrictEqual([
    reason((x, u) => { u.passives = [...u.passives, { name: '免疫', immune: ['burn'] }]; }),
    reason((x, u) => { u.status.poison = { until: Infinity, acts: Infinity }; }),
    reason(x => { x.field.statusGuard = { until: Infinity }; }),
  ], [['不會陷入灼傷'], [], ['處於無效化狀態', '不會陷入灼傷']]);

  // 能力下降照常
  const drop = team();
  drop.units[1].nullUntil = drop.t + 48;
  drop.mech = { onUs: [{ name: '測試', from: 1, on: 'attack', fx: [{ stat: 'def', n: -1 }] }] };
  E.act(drop, { kind: 'foe', foe: 'center', slot: 1, move: { zh: '測試招式', cat: '特殊', target: '單體', typeKey: 'normal', acc: null } });
  assert.strictEqual(drop.units[1].stages.def, -1);

  // 擋下的不算陷入過：不反彈、不同步，「首次陷入時解除」沒有用掉
  const st = team(), u = st.units[1];
  u.nullUntil = st.t + 48;
  u.cureFirst = new Set(['abnormal']);
  u.passives = [...u.passives, { name: '同步', syncStatus: ['burn'] }];
  st.field.statusReflect = { until: Infinity };
  give(st, 'burn');
  st.field.statusReflect = null;
  give(st, 'burn');
  assert.deepStrictEqual([!!u.status.burn, !!u.cureUsed.abnormal, !!st.enemies.center.status.burn], [false, false, false]);
  u.nullUntil = 0;
  give(st, 'burn');
  assert.deepStrictEqual([!!u.status.burn, !!u.cureUsed.abnormal, !!st.enemies.center.status.burn], [false, true, true]);
});

t('異常狀態妨害賦予無效狀態：再給一次重新計時；秒數照進階設定；超級進化和換型態後還在', () => {
  const run = nullSec => {
    const st = tough(battle(realPair('10095400000'), {
      team: [{ pairId: '10095400000', level: 150, moveLevel: 5 }, null, null], pairs: { 10095400000: realPair('10095400000') },
      config: { enemyMode: 'actions', enemyEvery: Infinity, foeActs: false, gaugeStart: 6, ...(nullSec == null ? {} : { nullSec }) },
    })), u = st.units[0];
    u.mega = true;
    const left = [], t0 = st.t;
    trainerMove(st, 10954);
    left.push(u.nullUntil - t0);
    st.t = t0 + 30;
    trainerMove(st, 10954);
    left.push(u.nullUntil - t0);
    return left;
  };
  assert.deepStrictEqual([run(), run(20), run(0)], [[48, 78], [20, 50], [0, 30]]);
  // 超級進化、換型態不會解除
  const mega = squad(['10095400000']), song = squad([MELOETTA]);
  mega.units[0].nullUntil = song.units[0].nullUntil = 48;
  E.megaEvolve(mega, mega.units[0]);
  E.changeForm(song, song.units[0], 'dance');
  assert.deepStrictEqual([mega.units[0].mega, mega.units[0].nullUntil, song.units[0].form, song.units[0].nullUntil], [true, 48, 'dance', 48]);
});

t('異常狀態妨害賦予無效狀態擋下灼傷：大吾（偵探）、嘉德麗雅（2021秋季）的物理攻擊不會減弱', () => {
  // 對手的招式讓這對拍組灼傷（當作發生），灼傷的拍組物理攻擊變弱
  const hit = (id, moveId, trainer, mega) => {
    const st = squad([id]), u = st.units[0];
    u.mega = mega;
    st.mech = { onUs: [{ name: '測試', from: 1, on: 'attack', fx: [{ status: 'burn' }] }] };
    const out = [];
    for (const keep of [true, false]) {
      if (keep) { st.gauge = 6; trainerMove(st, trainer); } else u.nullUntil = 0;
      E.act(st, { kind: 'foe', foe: 'center', slot: 0, move: { zh: '閃焰衝鋒', cat: '物理', target: '單體', typeKey: 'fire', acc: null } });
      out.push([!!u.status.burn, E.calcDamage(st, u, u.moves.find(m => m.id === moveId), 'center', { forceCrit: false }).avg]);
    }
    return out;
  };
  for (const args of [['10090410000', 33, 10906, false], ['10095400000', realPair('10095400000').moves.find(m => m.cat === 'phys').id, 10954, true]]) {
    const [guarded, burned] = hit(...args);
    assert.deepStrictEqual([guarded[0], burned[0]], [false, true], args[0]);
    assert.ok(guarded[1] > burned[1] * 1.2, `${args[0]} ${guarded[1]} ${burned[1]}`);
  }
});

t('鳴依（冠軍）「曲目：超能力」「曲目：格鬥」：以對手為對象的招式成功時，歌聲形態特防 +1、舞步形態防禦 +1；拍組招式、沒命中的不算', () => {
  const MATE = '10304400000';   // 青木（度假服）「我方能力↑時賦予拍組招式增強(１)9」：能力提高的我方下次拍組招式威力增強 +1
  const use = (st, moveId, over) => {
    const u = st.units[0], was = [u.stages.def, u.stages.spd, u.upNext.sync];
    st.gauge = 6;
    E.act(st, { slot: 0, kind: 'move', moveId, target: 'center', ...over });
    return [u.stages.def, u.stages.spd, u.upNext.sync].map((x, i) => x - was[i]);
  };
  const st = squad([MELOETTA, MATE]), u = st.units[0], form = () => u.form || 'song';
  st.units[0].open[6039] = true;
  assert.deepStrictEqual(use(st, 47), [0, 1, 1]);                    // 唱歌
  assert.deepStrictEqual(use(st, 47, { miss: true }), [0, 0, 0]);
  assert.deepStrictEqual(use(st, 6039), [0, 1, 1]);                  // 歌聲形態使出的，之後才換成舞步形態
  assert.strictEqual(form(), 'dance');
  assert.deepStrictEqual(use(st, 298), [1, 0, 1]);                   // 搖晃舞
  assert.deepStrictEqual(use(st, 298, { miss: true }), [0, 0, 0]);
  assert.deepStrictEqual(use(st, 6039), [1, 0, 1]);
  assert.notStrictEqual(form(), 'dance');
  const before = [u.stages.def, u.stages.spd];
  st.syncCd = 0;
  E.act(st, { slot: 0, kind: 'sync', target: 'center' });
  assert.deepStrictEqual([u.stages.def, u.stages.spd], before);
  E.act(st, { slot: 0, kind: 'trainer', moveId: 11018, target: 'center' });
  assert.deepStrictEqual([u.stages.def, u.stages.spd], before);
  // 每次成功都算（拍組招式已經換成舞步形態）
  assert.deepStrictEqual([use(st, 298), use(st, 6039)], [[1, 0, 1], [1, 0, 1]]);
  assert.deepStrictEqual([use(st, 47), use(st, 6039)], [[0, 1, 1], [0, 1, 1]]);
  const danced = [u.stages.def, u.stages.spd];   // 舞步形態的拍組招式也不算
  st.syncCd = 0;
  E.act(st, { slot: 0, kind: 'sync', target: 'center' });
  assert.deepStrictEqual([u.stages.def, u.stages.spd], danced);
  assert.deepStrictEqual([st.units[1].stages.def, st.units[1].stages.spd], [0, 0]);   // 只提高自己
});

t('古茲馬（鎧甲）「命中率提升無效」：命中率不會提高，其他能力、隊友和命中率下降照常', () => {
  const run = grid => {   // 隊友青木（度假服）的味道很夠對吧：全隊防禦、特防 +4、命中率 +1；提高一項，那對拍組的下次拍組招式威力增強 +1
    const st = squad(['10125400000', '10304400000'], { grid }), [u, mate] = st.units;
    const r = E.act(st, { slot: 1, kind: 'trainer', moveId: 13044, target: 'center' });
    const got = [u, mate].map(x => [x.stages.def, x.stages.spd, x.stages.acc, x.upNext.sync]);
    u.passives = [...u.passives, { name: '測試', triggers: [{ on: 'afterTrainer', do: [{ op: 'stat', who: 'self', stat: 'acc', n: -1 }] }] }];
    E.act(st, { slot: 0, kind: 'trainer', moveId: 11254, target: 'center' });
    const low = u.stages.acc;
    mate.uses = {};
    E.act(st, { slot: 1, kind: 'trainer', moveId: 13044, target: 'center' });   // 有這一格的話，降低之後也提不回來
    assert.deepStrictEqual([u.stages.atk, u.stages.acc], [6, low + (grid.length ? 0 : 1)]);
    return [got, low, r.events.filter(x => x.includes('命中率'))];
  };
  assert.deepStrictEqual(run([]), [[[4, 4, 1, 3], [4, 4, 1, 3]], 0, ['我方全體命中率+1']]);
  assert.deepStrictEqual(run(cellsOf('10125400000', '命中率提升無效')),
    [[[4, 4, 0, 2], [4, 4, 1, 3]], -1, ['古茲馬（鎧甲）的命中率不會提高', '青木（度假服）命中率+1']]);
  // 自己提高的（幸運技能「上場時命中率提升２」）也一樣
  const own = grid => squad(['10125400000'], { grid, lucky: 'pinpointEntry2' }).units[0].stages.acc;
  assert.deepStrictEqual([own([]), own(cellsOf('10125400000', '命中率提升無效'))], [2, 0]);
  const tile = realPair('10125400000').grid.find(c => c.cell === 1012540038);
  assert.deepStrictEqual([tile.effect.noRaise, tile.encoded], [['acc'], true]);
});

t('美極套裝小銀「命中時閃避率提升９」：連續攻擊的每一擊各提高一次，青木（度假服）也算 3 次', () => {
  const SILVER = '10133100000', MATE = '10304400000';   // 青木（度假服）「我方能力↑時賦予拍組招式增強(１)9」：每提高一次，下次拍組招式威力增強 +1
  const run = moveId => {
    const st = squad([SILVER, MATE], { grid: cellsOf(SILVER, '命中時閃避率提升９') }), u = st.units[0], was = u.upNext.sync;
    u.open[moveId] = true;
    E.act(st, { slot: 0, kind: 'move', moveId, target: 'center' });
    return [u.stages.eva, u.upNext.sync - was];
  };
  assert.deepStrictEqual([813, 6022].map(run), [[3, 3], [3, 3]]);   // 三旋擊、三旋擊・碎
});

t('「則提高Ｎ階段」取代前面較小的階數，「發揮Ｎ次」每次各提高一次：青木（度假服）照次數算', () => {
  const run = (id, moveId, prep, config) => {
    const st = squad([id, '10304400000']), u = st.units[0], was = { ...u.stages }, boost = u.upNext.sync;
    Object.assign(st.field, { zone: null, weather: null });
    Object.assign(st.cfg, config);
    prep?.(st, u);
    E.act(st, { slot: 0, kind: 'move', moveId, target: 'center' });
    return [Object.keys(was).map(k => u.stages[k] - was[k]).filter(n => n > 0), u.upNext.sync - boost];
  };
  const sand = st => { st.field.weather = { key: 'sandstorm', until: Infinity }; };
  for (const [id, moveId, on, normal, more] of [
    ['10091100000', 10919, inZone('fighting'), [[4, 4], 2], [[6, 6], 2]],   // 美極套裝竹蘭（異裝２）：防禦、特防
    ['10311000000', 13110, inZone('normal'), [[3, 3], 2], [[6, 6], 2]],   // 阿米：防禦、特防
    ['10091000000', 10910, sand, [[1, 1], 1], [[2, 2], 1]],   // 竹蘭：速度、擊中要害率（不算能力提高）
    ['10002400000', 10024, (st, u) => ail(u, 'sleep'), [[1, 1], 2], [[2, 2], 2]],   // 琴音（2020夏季）：攻擊、特攻
    ['10020400000', 10204, (st, u) => ail(u, 'poison'), [[2, 2], 1], [[6, 2], 1]],   // 鬥也（2020秋季）：速度、擊中要害率
  ]) assert.deepStrictEqual([run(id, moveId), run(id, moveId, on)], [normal, more], id);
  // 琴音的招式計量槽「增加２條…則增加４條」、美極套裝葉子的拍組倒數「減少１次…超級妙蛙花時會減少２次」也是取代，各記一次
  const log = (id, moveId, word, prep) => { const st = squad([id]); st.syncCd = 7; prep?.(st, st.units[0]); return trainerMove(st, moveId).events.filter(x => x.startsWith(word)); };
  assert.deepStrictEqual([undefined, (st, u) => ail(u, 'sleep')].map(prep => log('10002400000', 10024, '計量槽', prep)), [['計量槽+2'], ['計量槽+4']]);
  assert.deepStrictEqual([undefined, E.megaEvolve].map(prep => log('10017100000', 10171, '拍組倒數', prep)), [['拍組倒數 7→6'], ['拍組倒數 7→5']]);
  // 水蓮（2026新春）的太晶爆發・青金：發揮 5 次，一次 1 階
  for (const randomAssume of ['best', 'roll']) {
    const [up, boost] = run('10160400000', 4049, null, { randomAssume });
    assert.deepStrictEqual([up.reduce((a, b) => a + b, 0), boost], [5, 5], randomAssume);
  }
});

t('snapshot：我方的禁止替換和對手一樣列在 states，解除後就沒有', () => {
  const ARVEN = '10317000000', st = squad([ARVEN]), u = st.units[0];   // 派帕「重振旗鼓之緊咬不放」：對手和自己都變成禁止替換
  u.hasUsedMove = true;
  const states = () => { const s = E.act(st, { slot: 0, kind: 'move', moveId: 6072, target: 'center' }).after; return [s.units[0].states, s.enemies.center.states]; };
  assert.deepStrictEqual(E.snapshot(st).units[0].states, []);
  assert.deepStrictEqual(states(), [['restrained'], ['restrained']]);
  u.states.restrained.acts = 0;
  assert.deepStrictEqual(E.snapshot(st).units[0].states, []);
});

t('對手的異常／妨害解除後，無效化的秒數照設定，從解除的那一刻算起', () => {
  for (const nullSec of [48, 20]) {
    const st = squad(['10090000000']), e = st.enemies.center, end = st.t + 1;
    st.cfg.nullSec = nullSec;
    e.status.flinch = { until: end, acts: Infinity };
    st.t += 5;
    trainerMove(st, realPair('10090000000').moves.find(m => m.group === 'trainer').id);
    assert.strictEqual(e.nullUntil, end + nullSec);
    assert.deepStrictEqual([end + nullSec - 0.1, end + nullSec].map(t => { st.t = t; return E.snapshot(st).enemies.center.nullified; }), [true, false]);
  }
});

// ── v2.76.0 新增的拍組：數字照遊戲說明和官方效果資料手算 ──
const useFull = (st, moveId) => { st.gauge = 6; return E.act(st, { slot: 0, kind: moveOf(st, moveId).group === 'trainer' ? 'trainer' : 'move', moveId, target: 'center' }); };
const isOpen = (st, moveId) => E.availableActions(st, 0).find(a => a.move.id === moveId).ok;
const mateSync = st => { st.syncCd = 0; st.gauge = 0; E.act(st, { slot: 1, kind: 'sync', target: 'center' }); };

t('烏羽＆蜈蚣王：有卡洛斯鬥陣才能使出劇毒垃圾射擊，首次命中變成 EX 毒領域；首次設鬥陣計數−3；超級進化後「上場時」再提高能力', () => {
  const st = tough(fxBattle('10369000000', { sa: 5 })), u = st.units[0];
  assert.deepStrictEqual([u.stages.atk, u.stages.crit, st.syncCd, isOpen(st, 6257)], [6, 3, 8, false]);
  useFull(st, 8215);   // 卡洛斯的熱情：這次行動 −1，首次設鬥陣 −3
  assert.deepStrictEqual([st.syncCd, isOpen(st, 6257), u.upNext.phys], [4, true, 1]);
  useFull(st, 6257);
  assert.deepStrictEqual([st.field.zone.type, st.field.zone.ex], ['poison', true]);
  assert.deepStrictEqual(SIDES.map(pos => [st.enemies[pos].stages.def, !!st.enemies[pos].status.poison]), [[-3, true], [-3, true], [-3, true]]);
  useFull(st, 8215);
  assert.strictEqual(st.syncCd, 2);
  // 首次拍組招式：超級進化 → 能力再提高；超覺醒：計數−1、變成卡洛斯鬥陣（物理）
  st.field.circles = {}; u.stages.atk = u.stages.crit = 0;
  syncNow(st);
  assert.deepStrictEqual([u.mega, u.stages.atk, u.stages.crit, Object.keys(st.field.circles), st.syncCd], [true, 6, 3, ['kalos_phys'], 8]);
  // 毒擊威力 3 倍；命中時計量槽 +3（說明沒寫「成功」，官方標記是要成功）
  assert.match(fxLines(st, moveOf(st, 398))['威力加算區'], /對戰的樂趣所在 \+200%/);
  for (const miss of [false, true]) assert.strictEqual(E.act(st, { slot: 0, kind: 'move', moveId: 398, target: 'center', miss }).events.includes('［對戰的樂趣所在］計量槽+3'), !miss);
  // 只有毒擊有 3 倍和計量槽；EX 毒領域只在首次命中；任一卡洛斯鬥陣都能開放，其他地區的不行
  assert.doesNotMatch(String(fxLines(st, moveOf(st, 6257))['威力加算區']), /對戰的樂趣所在/);
  st.field.zone = null;
  assert.ok(!useFull(st, 6257).events.some(e => e.includes('對戰的樂趣所在')));
  assert.strictEqual(st.field.zone, null);
  for (const [key, open] of [['kalos_spec', true], ['kalos_def', true], ['paldea_phys', false]]) {
    st.field.circles = { [key]: { key, name: key, cat: key.split('_')[1], level: 1, until: Infinity } };
    assert.strictEqual(isOpen(st, 6257), open, key);
  }
  // 共熙先設的鬥陣也延長 30 秒，但不算「自己首次」
  const two = squad(['10369000000', '10368000000']); two.gauge = 6;
  const set = E.act(two, { slot: 1, kind: 'trainer', moveId: 8215, target: 'center' }), cd = two.syncCd;
  assert.strictEqual(two.field.circles.kalos_phys.until - set.time, 80);
  useFull(two, 8215);
  assert.strictEqual(cd - two.syncCd, 4);
});

t('烏羽＆灰塵山：異常機率提升３讓垃圾射擊必定中毒；打中中毒的對手時隨機一種能力 −2', () => {
  const st = tough(fxBattle('10369000001', { config: { randomAssume: 'best' } }));
  useFull(st, 441);
  assert.deepStrictEqual([!!st.enemies.center.status.poison, st.enemies.center.stages.def, st.enemies.left.stages.def], [true, -2, 0]);
});

t('烏羽＆灰塵山：對手的防禦已經 −6 時改抽別項能力，拍組招式的威力看對手降低的總階數', () => {
  const st = tough(fxBattle('10369000001', { config: { randomAssume: 'best' } })), e = st.enemies.center;
  Object.assign(e, { status: { poison: { until: Infinity, acts: Infinity } } }); e.stages.def = -6;
  const before = fxAvg(st, st.units[0].sync);
  useFull(st, 441);
  assert.deepStrictEqual([e.stages.def, SEVEN.reduce((n, k) => n + (e.stages[k] || 0), 0)], [-6, -8]);
  assert.ok(fxAvg(st, st.units[0].sync) > before);
});

t('赫普（2027新春）：隊伍使出拍組招式後扣 1 次招式計量槽填充，計數−3、計量槽 +6；次數用完就不發動；石盤首次用完時回復 1 次', () => {
  const run = grid => {
    const st = duo('10244400000', { grid }), out = [];
    assert.strictEqual(isOpen(st, 6258), false);
    for (let i = 0; i < 4; i++) { mateSync(st); out.push([st.syncCd, st.gauge, st.units[0].uses[19100]]); }
    assert.strictEqual(isOpen(st, 6258), true);
    return out;
  };
  assert.deepStrictEqual(run([]), [[6, 6, 1], [6, 6, 2], [9, 0, 2], [9, 0, 2]]);
  assert.deepStrictEqual(run(cellsOf('10244400000', '招式計量槽填充：首次次數為０時招式次數回復１')), [[6, 6, 1], [6, 6, 1], [6, 6, 2], [9, 0, 2]]);
  // 招式成功後下次不消耗計量槽；沒命中就沒有
  const st = duo('10244400000'), free = miss => { st.units[0].freeNext = false; st.gauge = 6; E.act(st, { slot: 0, kind: 'move', moveId: 38, target: 'center', miss }); return st.units[0].freeNext; };
  assert.deepStrictEqual([free(false), free(true)], [true, false]);
  const all = duo('10244400000'); syncNow(all); useFull(all, 6258);   // 同步招式的增強給我方全體
  assert.deepStrictEqual(all.units.slice(0, 2).map(x => [x.upNext.phys, x.upNext.spec]), [[1, 1], [1, 1]]);
});

t('阿爾套裝烏栗：拍組招式扣文柚果的次數換威力 3 倍，扣完就沒有；首次拍組招式後特殊爆擊、青草場地；能量球・聖命 50% 機率威力 1.5 倍', () => {
  const st = duo('10357900000'), u = st.units[0], bonus = () => fxLines(st, u.sync)['威力加算區'].includes('出大絕招前先吃飽 +200%');
  assert.deepStrictEqual([u.stages.spa, isOpen(st, 6255), isOpen(st, 6256)], [6, true, false]);
  assert.strictEqual(whyLocked(st, 6256), '尚未開放（我方隊伍使出１次拍組招式時）');
  assert.doesNotMatch(fxLines(st, moveOf(st, 6255))['威力加算區'], /出大絕招前先吃飽/);   // 3 倍只給拍組招式
  const seen = [];
  for (let i = 0; i < 4; i++) {
    const had = bonus();
    syncNow(st);
    seen.push([had, u.uses[18500], SIDES.map(pos => st.enemies[pos].brk.spec), st.field.terrain?.type]);
    st.field.terrain = null;
    for (const e of Object.values(st.enemies)) e.brk.spec = 0;
  }
  assert.deepStrictEqual(seen, [[true, 1, [2, 2, 2], 'grass'], [true, 2, [0, 0, 0], undefined], [true, 3, [0, 0, 0], undefined], [false, 3, [0, 0, 0], undefined]]);
  assert.strictEqual(isOpen(st, 6256), true);
  const dealt = chanceAssume => useFull(tough(fxBattle('10357900000', { config: { chanceAssume } })), 6255).dmg;
  assert.ok(Math.abs(dealt('apply') / dealt('skip') - 1.5) < 0.01);
});

t('阿爾套裝烏栗的碧綠制裁：首次上場時我方全體草屬性抵抗 +1、對手 −1，同隊小春（2026週年慶）的蒼翠萬頃之棘藤棒威力跟著提高', () => {
  const st = squad(['10357900000', '10286400000']), club = st.units[1].moves.find(m => m.id === 6183);
  assert.deepStrictEqual(st.units.slice(0, 2).map(u => u.resistance.grass), [1, 1]);
  assert.deepStrictEqual(SIDES.map(pos => st.enemies[pos].rebuff.grass), [-1, -1, -1]);
  assert.match(Object.fromEntries(E.calcDamage(st, st.units[1], club, 'left', { forceCrit: true }).lines)['招式條件'], /依屬性抵抗提升威力 ×1\.50/);
});

t('阿爾套裝古魯夏：冰凍光束・聖冷首次命中變成 EX 冰領域並帶出冰雹（都延長 30 秒），領域和冰雹各讓全隊下次增強 +1；冰雹時全隊拍組招式 +50%', () => {
  const st = duo('10294900000'), boost = () => st.units.slice(0, 2).map(u => [u.upNext.phys, u.upNext.spec]);
  assert.deepStrictEqual([isOpen(st, 6253), isOpen(st, 6254)], [true, false]);
  st.units[0].stages.spd = 1; assert.strictEqual(isOpen(st, 6254), false); st.units[0].stages.spd = 0;   // 看的是防禦
  useFull(st, 6253);   // 我方防禦、特防 +2 → 開放冰凍光束・聖冷
  assert.strictEqual(isOpen(st, 6254), true);
  const cd = st.syncCd, r = useFull(st, 6254);
  assert.deepStrictEqual([st.field.zone.type, st.field.zone.ex, st.field.weather.key, st.field.weather.ex], ['ice', true, 'hail', false]);
  assert.deepStrictEqual([st.field.zone.until - r.time, st.field.weather.until - r.time], [80, 80]);
  assert.deepStrictEqual([cd - st.syncCd, boost()], [2, [[4, 4], [4, 4]]]);   // 招式 +2，領域、冰雹各 +1
  for (const x of st.units.slice(0, 2)) assert.match(E.calcDamage(st, x, x.sync, 'center', { forceCrit: false }).lines.find(l => l[0] === '威力加算區')[1], /開拓未來的熱情 \+50%/);
  for (const x of st.units) if (x) x.upNext = { phys: 0, spec: 0, sync: 0 };
  useFull(st, 6254);   // 第二次命中不再設領域
  assert.deepStrictEqual(boost(), [[2, 2], [2, 2]]);
  // +50% 只給拍組招式、只在冰雹時
  assert.doesNotMatch(fxLines(st, moveOf(st, 6254))['威力加算區'], /開拓未來的熱情/);
  st.field.weather = null;
  assert.doesNotMatch(String(fxLines(st, st.units[0].sync)['威力加算區']), /開拓未來的熱情/);
  // 蟲領域、精神場地：增強 +1，不變冰雹
  for (const [mate, moveId] of [['10039400000', 19620], ['10126500000', 19720]]) {
    const s = squad(['10294900000', mate]); s.gauge = 6;
    E.act(s, { slot: 1, kind: 'trainer', moveId, target: 'center' });
    assert.deepStrictEqual([s.field.weather, s.units[0].upNext.phys, s.units[0].upNext.spec], [null, 1, 1], mate);
  }
});

t('阿蜜＆咩利羊：打中麻痺的對手時全隊攻擊、特攻 +1；被打時讓對方麻痺；石盤的變化招式效果分「首次」和「每次」', () => {
  const id = '10113000002', st = duo(id, { grid: cellsOf(id, '異常機率提升９', '寶可夢首次使出變化招式後攻擊特攻提升Ｇ２', '寶可夢使出變化招式時攻擊下降Ｇ９', '寶可夢首次使出變化招式時場地招式計量槽加速') });
  const team = () => st.units.slice(0, 2).map(u => [u.stages.atk, u.stages.spa]), foes = () => SIDES.map(pos => st.enemies[pos].stages.atk);
  const plain = duo(id); useFull(plain, 84);   // 對手沒有麻痺：不提高
  assert.deepStrictEqual(plain.units.slice(0, 2).map(u => [u.stages.atk, u.stages.spa]), [[0, 0], [0, 0]]);
  useFull(st, 84);   // 電擊的麻痺 10% × 10 倍 → 必定發生
  assert.deepStrictEqual([!!st.enemies.center.status.paralysis, team()], [true, [[1, 1], [1, 1]]]);
  useFull(st, 45);   // 叫聲 −1、石盤 −1；首次使出變化招式：全隊 +2、計量槽加速
  assert.deepStrictEqual([team(), foes(), !!st.field.gaugeAccel], [[[3, 3], [3, 3]], [-2, -2, -2], true]);
  st.field.gaugeAccel = null;
  useFull(st, 45);
  assert.deepStrictEqual([team(), foes(), !!st.field.gaugeAccel], [[[3, 3], [3, 3]], [-4, -4, -4], false]);
  E.act(st, { kind: 'foe', foe: 'left', slot: 0, move: { zh: '測試招式', cat: '物理', target: '單體', typeKey: 'normal', acc: null } });
  assert.deepStrictEqual(SIDES.map(pos => !!st.enemies[pos].status.paralysis), [true, true, false]);
});

// ── v2.76.0 新增的石盤格（11 組新春拍組各 6 格）和三個專屬幸運技能 ──
t('2.76 石盤「首次攻擊時變成…」：第一次打中才變，之後不再變；沒有延長是 50 秒，延長３是 80 秒', () => {
  for (const [id, moveId, turn, field, type, extend] of [
    ['10118400000', 141, '首次攻擊時變成玉蟲領域', 'zone', 'bug', '玉蟲領域時間延長３'],
    ['10114400000', 93, '首次攻擊時變成精神場地', 'terrain', 'psychic'],
    ['10115400000', 435, '首次攻擊時變成電氣場地', 'terrain', 'electric', '電氣場地時間延長３'],
    ['10116410000', 8044, '首次攻擊時變成妖怪領域', 'zone', 'ghost', '妖怪領域時間延長３'],
    ['10215400000', 416, '首次攻擊時變成妖精領域', 'zone', 'fairy'],
    ['10028400000', 239, '首次攻擊時變成龍之領域', 'zone', 'dragon'],
    ['10303400000', 231, '首次攻擊時變成鋼鐵領域', 'zone', 'steel', ''],   // 被動「硬梆梆的喔～！」本來就延長 30 秒
  ]) for (const longer of [false, true]) {
    const st = tough(fxBattle(id, { grid: cellsOf(id, turn, ...(longer && extend ? [extend] : [])) }));
    const hit = miss => { st.field.zone = st.field.terrain = null; st.gauge = 6; const r = E.act(st, { slot: 0, kind: 'move', moveId, target: 'center', miss }), f = st.field[field]; return f && [f.type, !!f.ex, f.until - r.time]; };
    assert.deepStrictEqual([hit(true), hit(false), hit(false)], [null, [type, false, extend === '' || longer && extend ? 80 : 50], null], `${id} ${longer}`);
  }
});

t('2.76 石盤「上場時…」：標「Ｇ」的給我方全體；小光的能力提升（擊中要害率也算）變成 2 倍；波琵超級進化後再發揮一次', () => {
  const team = (id, ...names) => duo(id, { grid: cellsOf(id, ...names) }).units.slice(0, 2), up = (u, base) => [...SEVEN, 'crit'].map(k => u.stages[k] - base.stages[k]);
  for (const [id, names, mine, mate] of [
    ['10111400000', ['上場時擊中要害率提升３'], [0, 0, 0, 0, 0, 0, 0, 3], [0, 0, 0, 0, 0, 0, 0, 0]],
    ['10114400000', ['首次上場時防禦特防↑Ｇ３'], [0, 3, 0, 3, 0, 0, 0, 0], [0, 3, 0, 3, 0, 0, 0, 0]],
    ['10116410000', ['上場時擊中要害率提升１', '首次上場時７種能力↑２'], [4, 4, 4, 4, 4, 4, 4, 2], [0, 0, 0, 0, 0, 0, 0, 0]],
    ['10160400000', ['首次上場時７種能力↑Ｇ１'], [1, 1, 1, 1, 1, 1, 1, 0], [1, 1, 1, 1, 1, 1, 1, 0]],
  ]) { const on = team(id, ...names), off = team(id); assert.deepStrictEqual([0, 1].map(i => up(on[i], off[i])), [mine, mate], id); }
  assert.deepStrictEqual(team('10160400000', '首次上場時拍組招式增強Ｇ５').map(u => u.upNext), Array(2).fill({ phys: 0, spec: 0, sync: 5 }));
  const poppy = duo('10303400000', { grid: cellsOf('10303400000', '上場時物理增強Ｇ２') }), phys = () => poppy.units.slice(0, 2).map(u => u.upNext.phys), first = phys();
  E.megaEvolve(poppy, poppy.units[0]);
  assert.deepStrictEqual([first, phys()], [[2, 2], [4, 4]]);
});

t('2.76 石盤「招式後」「訓練家出招後」：阿渡的冠絕天下！只給自己，小椿的給我方全體；別的招式不算，每次都發揮', () => {
  const lance = duo('10111400000', { grid: cellsOf('10111400000', '冠絕天下！：招式後攻擊特攻提升２階段９', '冠絕天下！：招式後賦予特殊增強(５)９') });
  const own = () => lance.units.slice(0, 2).map(x => [x.stages.atk, x.stages.spa, x.upNext.phys, x.upNext.spec]), [me, mate] = own();
  useFull(lance, 19000);   // 傷藥也是訓練家出招
  assert.deepStrictEqual(own(), [me, mate]);
  for (const n of [1, 2]) {
    trainerMove(lance, 11114);   // 招式本身：攻擊、特攻 +1
    assert.deepStrictEqual(own(), [[3 * n, 3 * n, 0, 5 * n], mate]);
  }
  const clair = duo('10028400000', { grid: cellsOf('10028400000', '防禦強化Ｇ：招式後特防提升Ｇ２', '訓練家出招後賦予物理／特殊增強(１)Ｇ９') });
  const got = () => clair.units.slice(0, 2).map(x => [x.stages.def, x.stages.spd, x.upNext.phys, x.upNext.spec]);
  useFull(clair, 19021);   // 招式本身：全體防禦 +2；道具類招式也算訓練家出招
  assert.deepStrictEqual(got(), [[2, 2, 1, 1], [2, 2, 1, 1]]);
  useFull(clair, 10284);   // 我就認同你吧！不提高特防
  assert.deepStrictEqual(got(), [[2, 2, 2, 2], [2, 2, 2, 2]]);
  useFull(clair, 225);     // 寶可夢招式不算（用掉自己的特殊增強）
  assert.deepStrictEqual(got(), [[2, 2, 2, 0], [2, 2, 2, 2]]);
  useFull(clair, 19021);
  assert.deepStrictEqual(got(), [[4, 4, 3, 1], [4, 4, 3, 3]]);
});

t('2.76 石盤「攻擊時…」：沒打中不發揮，每次打中都發揮；給自己的隊友沒有；打全體時每個打中的對手都降低', () => {
  // 沒打中、打中、再打中，各看我方兩組［消耗０、下次物理增強］和三個對手的［攻擊、特攻、防禦］多了什麼
  const run = (id, name, moveId, chanceAssume = 'skip') => {
    const st = duo(id, { grid: cellsOf(id, name) });
    st.cfg.chanceAssume = chanceAssume;
    for (const x of Object.values(st.enemies)) x.defDropImmune = false;   // 小剛的對手防禦不會下降
    return [true, false, false].map(miss => {
      for (const u of st.units.slice(0, 2)) { u.freeNext = false; u.upNext = { phys: 0, spec: 0, sync: 0 }; }
      for (const x of Object.values(st.enemies)) Object.assign(x.stages, { atk: 0, spa: 0, def: 0 });
      st.gauge = 6;
      E.act(st, { slot: 0, kind: 'move', moveId, target: 'center', miss });
      return [...st.units.slice(0, 2).map(u => [u.freeNext, u.upNext.phys].join()), ...SIDES.map(pos => ['atk', 'spa', 'def'].map(k => st.enemies[pos].stages[k]).join())].join(' ');
    });
  };
  const none = 'false,0 false,0 0,0,0 0,0,0 0,0,0';
  for (const [id, name, moveId, want] of [
    ['10118400000', '攻擊時下次不消耗計量槽９', 141, 'true,0 false,0 0,0,0 0,0,0 0,0,0'],
    ['10114400000', '攻擊時攻擊特攻下降９', 93, 'false,0 false,0 0,0,0 -1,-1,0 0,0,0'],
    ['10215400000', '攻擊時賦予物理增強(１)９', 98, 'false,1 false,0 0,0,0 0,0,0 0,0,0'],
    ['10028400000', '攻擊時攻擊特攻下降９', 239, 'false,0 false,0 -1,-1,0 -1,-1,0 -1,-1,0'],
    ['10028400000', '攻擊時攻擊特攻下降９', 225, 'false,0 false,0 0,0,0 -1,-1,0 0,0,0'],
  ]) assert.deepStrictEqual(run(id, name, moveId), [none, want, want], id);
  // 波琵：消耗０（鋼鐵領域時）和物理增強是被動，只看防禦；鐵尾打一隻，金剛之鐵頭打全體
  for (const [moveId, want] of [[231, '0,-2,0'], [6099, '-2,-2,-2']])
    assert.deepStrictEqual(run('10303400000', '攻擊時防禦下降２階段９', moveId).map(x => x.split(' ').slice(2).map(foe => foe.split(',')[2]).join()), ['0,0,0', want, want], moveId);
  // 米可利：50% 機率，照「有機率的追加效果」設定
  assert.deepStrictEqual(['攻擊時下次不消耗計量槽４', '拍組招式後賦予特殊增強(５)４'].map(n => realPair('10127400000').grid.find(c => c.name === n).effect.triggers[0].do[0].chance), [0.5, 0.5]);
  const free = c => run('10127400000', '攻擊時下次不消耗計量槽４', 247, c), yes = none.replace('false', 'true');
  assert.deepStrictEqual([free('apply'), free('skip')], [[none, yes, yes], [none, none, none]]);
});

t('2.76 石盤「對手失敗時」「被攻擊時」賦予增強Ｇ：莉莉艾、奇巴納、娜姿', () => {
  // 左邊的對手打這一組兩次，每次之後看我方兩組的［下次物理增強、下次特殊增強］比沒有這一格多幾階
  const up = (id, miss, grid) => { const st = duo(id, { grid }); st.cfg.chanceAssume = 'skip'; return [1, 2].map(() => { E.act(st, foeHit({ miss })); return st.units.slice(0, 2).map(u => [u.upNext.phys, u.upNext.spec]); }); };
  const more = (id, name, miss) => { const off = up(id, miss, []); return up(id, miss, cellsOf(id, name)).map((team, i) => team.map((u, j) => u.map((n, k) => n - off[i][j][k]).join())); };
  const none = [['0,0', '0,0'], ['0,0', '0,0']];
  for (const [id, name, miss, want] of [
    ['10118400000', '對手失敗時賦予物理／特殊增強(１)Ｇ９', true, [['1,1', '1,1'], ['2,2', '2,2']]],
    ['10257410000', '對手失敗時賦予物理／特殊增強(１)Ｇ９', true, [['1,1', '1,1'], ['2,2', '2,2']]],
    ['10114400000', '被攻擊時賦予特殊增強(１)Ｇ９', false, [['0,1', '0,1'], ['0,2', '0,2']]],
  ]) assert.deepStrictEqual([more(id, name, miss), more(id, name, !miss)], [want, none], id);
});

t('2.76 石盤的威力加成：條件成立才加，拍組招式和招式分開；只有奇巴納的沙暴加成也給隊友', () => {
  const added = (id, name, move, setup, slot = 0) => {
    const st = duo(id, { grid: cellsOf(id, name) }), u = st.units[slot];
    setup?.(st);
    return E.calcDamage(st, u, move(u), 'center', { forceCrit: false }).lines.find(l => l[0] === '威力加算區')[1].match(new RegExp(name + '[^＋]*? \\+([\\d.]+)%'))?.[1] ?? null;
  };
  const sync = u => u.sync, attack = u => u.moves.find(m => m.group === 'move' && m.power), weak = type => st => { for (const e of Object.values(st.enemies)) e.weak = type; };
  const weather = key => st => { st.field.weather = { key, until: Infinity }; };
  // when：自己的條件成立；mates：隊友（鋼屬性招式）的條件也成立
  for (const [id, name, when, not, mates, onMove, onSync, onMate = null] of [
    ['10115400000', '效果絕佳時威力提升５', weak('electric'), weak('fire'), weak('steel'), '50', null],
    ['10115400000', '拍組招式效果絕佳時威力↑９', weak('electric'), weak('fire'), weak('steel'), null, '90'],
    ['10127400000', '晴天時拍組招式威力提升５', weather('sunny'), weather('rain'), weather('sunny'), null, '50'],
    ['10257410000', '沙暴時威力↑Ｇ２', weather('sandstorm'), weather('hail'), weather('sandstorm'), '20', null, '20'],
  ]) assert.deepStrictEqual([added(id, name, attack, when), added(id, name, sync, when), added(id, name, attack, not), added(id, name, sync, not), added(id, name, attack, mates, 1), added(id, name, sync, mates, 1)], [onMove, onSync, null, null, onMate, null], name);
  // 阿渡：選招時計量槽 3 格 +50%、6 格 +100%
  const full = (n, move = sync, slot = 0) => added('10111400000', '拍組招式威力隨招式計量槽提升', move, s => { s.gauge = n; }, slot);
  assert.deepStrictEqual([full(0), full(3), full(6), full(6, attack), full(6, sync, 1)], [null, '50', '100', null, null]);
  // 琉琪亞的兩格招式威力：只加在那一招（250、223 → 招式等級 5：300、267）
  const power = (...grid) => { const s = fxBattle('10215400000', { grid }); return [s.units[0].sync, moveOf(s, 416)].map(m => Number(fxLines(s, m)['最終威力'])); };
  assert.deepStrictEqual([power(), power(1021540049), power(1021540052)], [[300, 267], [350, 267], [300, 292]]);
});

t('2.76 石盤的能力值：11 組各兩格，HP +40、其他 +20', () => {
  for (const [id, first, second] of [
    [1011140, 'spa', 'atk'], [1011840, 'def', 'hp'], [1011440, 'spd', 'hp'], [1011540, 'spe', 'spa'], [1011641, 'spa', 'spe'], [1021540, 'atk', 'spe'],
    [1002840, 'def', 'spd'], [1012740, 'spa', 'spd'], [1025741, 'spd', 'def'], [1030340, 'atk', 'spe', 51], [1016040, 'hp', 'def'],
  ].map(([pre, a, b, from = 48]) => [`${pre}0000`, [pre * 1000 + from, a], [pre * 1000 + from + 3, b]])) {
    const own = grid => totals(fxBattle(id, { grid }).units[0]), base = own([]);
    for (const [cell, stat] of [first, second]) assert.deepStrictEqual(own([cell]), { ...base, [stat]: base[stat] + (stat === 'hp' ? 40 : 20) }, `${id} ${cell}`);
  }
});

t('2.76 石盤和拍組招式、樹果、危機有關的：米可利、波琵、水蓮；晴天、沙暴延長５多 50 秒', () => {
  // 開場、第一次、第二次拍組招式後，我方兩組的下次特殊增強
  const wallace = c => { const st = duo('10127400000', { grid: cellsOf('10127400000', '拍組招式後賦予特殊增強(５)４') }); st.cfg.chanceAssume = c; return [0, 1, 2].map(n => { if (n) syncNow(st); return st.units.slice(0, 2).map(u => u.upNext.spec).join(); }); };
  assert.deepStrictEqual([wallace('apply'), wallace('skip')], [['0,0', '5,0', '10,0'], ['0,0', '0,0', '0,0']]);
  // 波琵：文柚果第 3 次用完時倒數多減 2，自己使出或「攻擊時消耗樹果次數」都算，只有一次
  const berry = (grid, use) => { const st = tough(fxBattle('10303400000', { grid })); return [1, 2, 3, 4].map(() => { st.syncCd = 9; st.gauge = 6; use(st); return 9 - st.syncCd; }); };
  const name = '首次樹果次數為０時計數加速２', eat = st => { if (E.availableActions(st, 0).find(a => a.move.id === 18500).ok) useFull(st, 18500); }, tail = st => useFull(st, 231);
  for (const [use, want] of [[eat, [1, 1, 3, 0]], [tail, [1, 1, 3, 1]]])
    assert.deepStrictEqual([berry([], use), berry(cellsOf('10303400000', name), use)], [want.map((n, i) => i === 2 ? 1 : n), want]);
  const used = tough(fxBattle('10303400000', { grid: cellsOf('10303400000', name) })); used.syncCd = 9; useFull(used, 13034);   // 用完「硬梆梆的～！」不算
  assert.strictEqual(used.syncCd, 8);
  // 水蓮：首次拍組招式後倒數 −2；首次危機時（HP 三分之一以下）回復自己 40%
  const lana = duo('10160400000', { grid: cellsOf('10160400000', '首次拍組招式後計數加速２', '首次危機時ＨＰ回復４') }), bare = duo('10160400000');
  assert.deepStrictEqual([1, 2].map(() => { syncNow(lana); syncNow(bare); return bare.syncCd - lana.syncCd; }), [2, 0]);
  E.setAllyHp(lana, lana.units[1], 50);
  assert.deepStrictEqual([45, 30, 20].map(hp => { E.setAllyHp(lana, lana.units[0], hp); return lana.units.slice(0, 2).map(u => u.hpPct); }), [[45, 50], [70, 50], [20, 50]]);
  // 天氣延長：米可利的極巨火爆、奇巴納被打時
  const sun = tough(fxBattle('10127400000', { grid: cellsOf('10127400000', '晴天時間延長５') })), r = maxMove(sun);
  const sand = tough(fxBattle('10257410000', { grid: cellsOf('10257410000', '沙暴時間延長５') })); E.act(sand, foeHit());
  assert.deepStrictEqual([sun.field.weather.key, sun.field.weather.until - r.time, sand.field.weather.key, sand.field.weather.until - sand.t], ['sunny', 100, 'sandstorm', 100]);
});

t('2.76 的專屬幸運技能：辛俐攻擊提高、鎯琊特攻提高時拍組招式 +40%；古魯夏首次拍組招式後全隊下次物理招式增強 +1', () => {
  for (const [id, key, name, stat, other] of [['10302000002', 'arcLucky16014804', '攻擊提升時拍組招式威力提升４', 'atk', 'spa'], ['10066010000', 'arcLucky16013304', '特攻提升時拍組招式威力提升４', 'spa', 'atk']]) {
    const has = (raised, n, move = u => u.sync, slot = 0) => {
      const st = duo(id, { lucky: key }), u = st.units[slot];
      for (const x of st.units.slice(0, 2)) { x.stages.atk = x.stages.spa = 0; if (raised) x.stages[raised] = n; }
      return E.calcDamage(st, u, move(u), 'center', { forceCrit: false }).lines.find(l => l[0] === '威力加算區')[1].includes(name + ' +40%');
    };
    assert.deepStrictEqual([has(), has(stat, 1), has(stat, 6), has(stat, -1), has(other, 6), has(stat, 1, u => u.moves.find(m => m.group === 'move' && m.power)), has(stat, 1, u => u.sync, 1)], [false, true, true, false, false, false, false], id);
  }
  const phys = lucky => { const st = duo('10294000000', { lucky }); return [0, 1, 2].map(n => { if (n) syncNow(st); return st.units.slice(0, 2).map(u => u.upNext.phys).join(); }); };   // 開場、第一次、第二次拍組招式後
  assert.deepStrictEqual([phys(), phys('ex17072401')], [['0,0', '0,0', '0,0'], ['0,0', '1,1', '1,1']]);
});

t('「異常狀態命中率提升１」的石盤格：綁定的招式命中率 ×2、最多 100%，其他招式不變', () => {
  // 莉莉艾（2024冬季）的唱歌 45、莎莉娜（2021春季）的麻痺粉 90
  const shown = (id, grid, moveId, { acc = 0, eva = 0, miss } = {}) => {
    const st = tough(fxBattle(id, { grid }));
    st.gauge = 6; st.units[0].stages.acc = acc; st.enemies.center.stages.eva = eva;
    const r = use(st, moveId, miss ? { miss } : {});
    return [r.acc, r.missed];
  };
  const sing = ['10118420000', cellsOf('10118420000', '唱歌：異常狀態命中率提升１'), 47], stun = ['10130400000', cellsOf('10130400000', '麻痺粉：異常狀態命中率提升１'), 78];
  const pair = ([id, grid, move], o) => [shown(id, [], move, o)[0], shown(id, grid, move, o)[0]];   // 沒點、點了
  assert.deepStrictEqual([pair(sing), pair(stun)], [[45, 90], [90, undefined]]);   // 100% 以上不寫命中率
  // 先乘好、以 100% 為上限，才算命中率、閃避率階段（照 PasioNavi）：麻痺粉只算到 100，100 × 6/7、100 ÷ 2
  assert.deepStrictEqual([pair(sing, { eva: 3 }), pair(sing, { acc: -6 }), pair(stun, { acc: -1 }), pair(stun, { eva: 6 })], [[30, 60], [23, 45], [77, 86], [45, 50]]);
  // 勾了「沒命中」照樣沒命中
  assert.deepStrictEqual(shown(...sing, { miss: true }), [90, true]);
  // 只有綁定的那一招：多帶一招變化招式（鬼火）和一招攻擊招式（月亮之力），命中率都當作 45（100 的加倍也看不出來），都不變
  const other = (move, grid) => { const st = tough(fxBattle(sing[0], { grid })), u = st.units[0]; u.moves = [...u.moves.filter(m => m.id !== move.id), { ...move, acc: 45 }]; return use(st, move.id).acc; };
  for (const move of [realPair('10003100000').moves.find(m => m.id === 261), realPair(sing[0]).moves.find(m => m.id === 585)])
    assert.deepStrictEqual([other(move, []), other(move, sing[1])], [45, 45], move.name);
  // 說明有這句的格子都有編
  const fs = require('fs'), dir = path.join(__dirname, '..', 'data', 'pairs'), found = [];
  for (const f of fs.readdirSync(dir).filter(x => /^\d+\.js$/.test(x))) for (const c of require(path.join(dir, f)).grid) {
    if (!/提高賦予異常狀態的變化招式的成功率/.test(c.desc || '')) continue;
    found.push(c.cell);
    assert.deepStrictEqual([c.effect?.accMultiplier, !!c.moveId, c.encoded], [2, true, true], c.name);
  }
  assert.ok(found.length >= 2, String(found));
});

t('通用幸運技能「異常狀態命中率提升１」：賦予異常狀態的變化招式命中率 ×2、最多 100%；和石盤的那一格合起來是 ×3', () => {
  // acc：把招式的命中率當作這個數字
  const shown = (id, moveId, eva, slot, acc) => {
    const st = squad([id], slot), u = st.units[0];
    st.gauge = 6; st.enemies.center.stages.eva = eva;
    if (acc) u.moves = u.moves.map(m => m.id === moveId ? { ...m, acc } : m);
    return use(st, moveId).acc;
  };
  const lucky = 'troublemaker1', LILLIE = '10118420000', tile = cellsOf(LILLIE, '唱歌：異常狀態命中率提升１');
  // 莉莉艾（2024冬季）的唱歌 45；對手閃避率 +6 是 ÷2，兩個都有時 45 × 3 只算到 100
  const slots = [{}, { lucky }, { grid: tile }, { lucky, grid: tile }];
  assert.deepStrictEqual(slots.map(slot => shown(LILLIE, 47, 6, slot)), [23, 45, 45, 50]);
  assert.deepStrictEqual(slots.map(slot => shown(LILLIE, 47, 0, slot, 30)), [30, 60, 60, 90]);   // 當作 30：兩個都有是 ×3，不是 ×4
  // 每一招有命中率的招式，都當作 40（100 的加倍也看不出來）：說明寫「讓對手陷入（異常狀態）」的變化招式才加倍，攻擊招式、畏縮、混亂、束縛、降低能力的都不變
  const fs = require('fs'), dir = path.join(__dirname, '..', 'data', 'pairs'), kinds = { 麻痺: 0, 中毒: 0, 劇毒: 0, 灼傷: 0, 睡眠: 0, 冰凍: 0 }; let same = 0;
  for (const f of fs.readdirSync(dir).filter(x => /^\d+\.js$/.test(x))) {
    const p = require(path.join(dir, f));
    for (const m of [...p.moves, ...(p.learnable || [])].filter(m => m.acc)) {
      const [off, on] = [{}, { lucky }].map(slot => shown(p.id, m.id, 0, { ...slot, ...(p.learnable && { moves: [m.id] }) }, 40));
      const kind = m.cat === 'status' && m.desc.match(/讓對手陷入(麻痺|中毒|劇毒|灼傷|睡眠|冰凍)狀態/)?.[1];
      if (kind) kinds[kind]++; else same++;
      assert.strictEqual(on, kind && off ? 80 : off, `${p.name} ${m.name}`);   // 必中的不寫命中率
    }
  }
  assert.ok(kinds.麻痺 >= 8 && kinds.劇毒 >= 10 && kinds.灼傷 >= 9 && kinds.睡眠 >= 6 && same >= 600, JSON.stringify({ ...kinds, same }));
});

t('下次必中：下一個寶可夢招式一定命中並用掉，訓練家招式、道具和拍組招式不用掉', () => {
  // 古茲馬（鎧甲）：爆裂拳 223 命中率 50，石盤「失敗時物理招式增強3」在沒命中時提高物理增強
  const GUZMA = '10125400000', LOCK = 19140, PUNCH = 223;
  const start = grid => { const st = tough(fxBattle(GUZMA, { grid })); st.gauge = 6; return st; };
  const punch = st => { st.gauge = 6; st.units[0].upNext.phys = 0; const r = use(st, PUNCH, { miss: true }); return [r.acc, r.missed, st.units[0].upNext.phys]; };
  const MISS = [50, true, 3], SURE = [undefined, false, 0];
  assert.deepStrictEqual(punch(start([])), MISS);
  let st = start([]);
  use(st, LOCK);
  assert.strictEqual(E.snapshot(st).units[0].sureNext, true);
  assert.deepStrictEqual([punch(st), st.units[0].sureNext, punch(st)], [SURE, false, MISS]);
  // 中間使出訓練家招式、道具、拍組招式：都還在
  st = start([]);
  use(st, LOCK); use(st, 11254); st.syncCd = 0;
  assert.ok(E.act(st, { slot: 0, kind: 'sync', target: 'center' }).hits.length);
  use(st, LOCK);
  assert.deepStrictEqual([punch(st), punch(st)], [SURE, MISS]);
  // 石盤「上場時下次必中」：只有上場後的第一招
  st = start(cellsOf(GUZMA, '上場時下次必中'));
  assert.deepStrictEqual([punch(st), punch(st)], [SURE, MISS]);
  // 說明有這句的招式、被動和石盤格都有編
  const fs = require('fs'), dir = path.join(__dirname, '..', 'data', 'pairs'), found = [];
  for (const f of fs.readdirSync(dir).filter(x => /^\d+\.js$/.test(x))) {
    const p = require(path.join(dir, f));
    for (const x of [...p.moves, p.sync, p.max, ...p.passives, ...p.grid].filter(Boolean)) if (/下次必中狀態/.test(x.desc || '')) {
      found.push(x.id || x.cell);
      assert.ok(JSON.stringify(x).includes('"op":"sureNext"'), `${p.name} ${x.name}`);
    }
  }
  assert.deepStrictEqual(found, [LOCK, 1012540043]);
});

t('三旋擊・碎：每打中一下要害率 +1，後面的幾下照提高後的要害率算，威力是 1：2：3', () => {
  const hit = (crit, critAssume, prep) => {
    const st = tough(fxBattle('10133100000', { config: { critAssume } }));
    st.gauge = 6; st.units[0].stages.crit = crit; prep?.(st.units[0]);
    const r = use(st, 6022);
    return { ...r.hits[0].d, after: st.units[0].stages.crit, warn: r.warn };
  };
  const near = (d, key, share, label) => assert.ok(Math.abs(d[key] - (share * d.crit[key] + (1 - share) * d.noCrit[key])) <= 1, `${label} ${key} ${d[key]}`);
  // 出招前的要害率、三下各自的機率、平均時算要害的比例、一定是要害的比例
  for (const [crit, rates, mean, sure] of [[0, [.125, .5, .8], 3.525 / 6, 0], [1, [.5, .8, 1], 5.1 / 6, 3 / 6], [2, [.8, 1, 1], 5.8 / 6, 5 / 6]]) {
    const d = hit(crit, 'expected');
    assert.deepStrictEqual([d.strikeCrit, d.pCrit, d.after], [rates, rates[0], 3], `+${crit}`);
    near(d, 'avg', mean, `+${crit} 期望值`); near(d, 'min', sure, `+${crit} 期望值`);
    assert.strictEqual(d.max, d.crit.max);
    // 固定「沒擊中要害」時，機率 100% 的那幾下照樣是要害；固定「擊中要害」時三下都是
    const miss = hit(crit, 'miss'), all = hit(crit, 'hit');
    for (const key of ['min', 'max', 'avg']) near(miss, key, sure, `+${crit} 沒擊中`);
    assert.deepStrictEqual(['min', 'max', 'avg'].map(k => all[k]), ['min', 'max', 'avg'].map(k => all.crit[k]), `+${crit} 擊中`);
  }
  assert.ok(hit(0, 'expected').warn.some(w => /的要害機率 13%、50%、80%/.test(w)));
  // 已經 +3、或必中要害：三下都是要害，和以前一樣
  for (const d of [hit(3, 'miss'), hit(0, 'miss', u => { u.critNext = true; })]) assert.deepStrictEqual([d.pCrit, d.noCrit, d.avg], [1, null, d.crit.avg]);
  // 沒有這個效果的連續攻擊（三旋擊）只有一個機率
  const st = tough(fxBattle('10133100000')); st.gauge = 6;
  const plain = use(st, 813).hits[0].d;
  assert.strictEqual(plain.strikeCrit, undefined); near(plain, 'avg', plain.pCrit, '三旋擊');
});

t('命中時擊中要害率提升９：吉尼亞的雙光束第 2 下照提高後的要害率算，兩下威力相同', () => {
  const JACQ = '10298000000', CELL = cellsOf(JACQ, '命中時擊中要害率提升９');
  const beam = (grid, crit, critAssume) => {
    const st = tough(fxBattle(JACQ, { grid, config: { critAssume } }));
    st.gauge = 6; st.units[0].stages.crit = crit;
    const d = use(st, 888).hits[0].d;
    return { ...d, after: st.units[0].stages.crit };
  };
  const share = d => +((d.avg - d.noCrit.avg) / (d.crit.avg - d.noCrit.avg)).toFixed(2);   // 傷害裡算成要害的比例
  // 沒點這一格：兩下同一個機率
  const plain = beam([], 1, 'expected');
  assert.deepStrictEqual([plain.strikeCrit, share(plain), plain.after], [undefined, .5, 1]);
  for (const [crit, rates, mean, sure, after] of [[0, [.125, .5], .31, 0, 2], [1, [.5, .8], .65, 0, 3], [2, [.8, 1], .9, .5, 3]]) {
    const d = beam(CELL, crit, 'expected');
    assert.deepStrictEqual([d.strikeCrit, share(d), d.after], [rates, mean, after], `+${crit}`);
    assert.strictEqual(share(beam(CELL, crit, 'miss')), sure, `+${crit} 沒擊中`);
  }
  assert.ok(beam(CELL, 0, 'expected').lines.some(([k, v]) => k === '各下要害機率' && v === '13%、50%（每打中一下要害率 +1）'));
  // 只有一下的招式和拍組招式不受影響
  const st = tough(fxBattle(JACQ, { grid: CELL })); st.syncCd = 0;
  assert.strictEqual(E.act(st, { slot: 0, kind: 'sync', target: 'center' }).hits[0].d.strikeCrit, undefined);
});

t('6★EX 場地型的第一次拍組招式：倒數先回到起始值，再設場地效果；因此引發的被動都算進這一擊，減少的倒數也留得住', () => {
  const lines = r => Object.fromEntries(r.hits.find(h => h.pos === 'center').d.lines);
  const first = (...ids) => { const st = squad(ids, { ex6: true, exRole: true }), r = syncNow(st); return { st, r, lines: lines(r) }; };
  // 設領域時引發的鬥陣（赤日＆瑪狃拉、小悠＆暴飛龍、索妮亞（學院）），和設天氣時引發的（瑪俐＆閃焰王牌）一樣
  for (const [id, circle] of [['10194000001', '神奧鬥陣（物理）'], ['10019000002', '豐緣鬥陣（物理）'], ['10259410000', '伽勒爾鬥陣（防禦）'], ['10245000003', '伽勒爾鬥陣（防禦）']])
    assert.ok(first(id).lines['倍率'].includes(circle), id);
  // 鬥也（冠軍）設的冰柱領域讓隊友阿爾套裝古魯夏帶出冰雹，冰雹時全隊拍組招式 +50%
  assert.match(first('10020900000', '10294900000').lines['威力加算區'], /開拓未來的熱情 \+50%/);
  // 倒數：晴天、電氣場地讓隊友再減少 1 次；鋼鐵領域是索妮亞（學院）自己減少
  const cd = (...ids) => first(...ids).st.syncCd;
  for (const [id, ...mates] of [['10245000003', '10302000002'], ['10020000001', '10303000001', '10004900000', '10293400000']])
    for (const mate of mates) assert.strictEqual(cd(id) - cd(id, mate), 1, `${id} ${mate}`);
  assert.deepStrictEqual([cd('10259410000'), cd('10194000001')], [8, 9]);
  // 氣魄照樣打完才提高；只有第一次拍組招式會設
  const { st, r } = first('10194000001'), order = ['拍組倒數回到 9', '冰柱領域', '神奧鬥陣', '氣魄 → 6'].map(s => r.events.findIndex(x => x.includes(s)));
  assert.ok(order[0] >= 0 && order.every((n, i) => !i || n > order[i - 1]), r.events.join('；'));
  assert.match(lines(r)['倍率'], /氣魄 5 /);
  st.field.zone = null; syncNow(st);
  assert.deepStrictEqual([st.field.zone, st.syncCd], [null, 9]);
  // 場上已經有ＥＸ領域：別的屬性時設不了，也不引發；同屬性時延長，照樣引發
  const under = type => { const x = squad(['10259410000'], { ex6: true, exRole: true }); x.field.zone = { type, ex: true, until: Infinity }; syncNow(x); return [x.syncCd, Object.keys(x.field.circles).length]; };
  assert.deepStrictEqual([under('dragon'), under('steel')], [[9, 0], [8, 1]]);
});

t('每一次拍組招式都先重設倒數，再發揮招式的效果：阿爾套裝可爾妮讓隊友美極套裝彼特的物理增強到 6 階，因此減少的 3 次留得住', () => {
  const st = squad(['10012900000', '10246100000']); st.units[1].upNext.phys = 5;
  syncNow(st);
  assert.strictEqual(st.syncCd, 6);
});

t('超級進化後再發揮一次「上場時」的效果時，因此引發的被動照常發揮；不再發揮的只有「首次上場時」那部分', () => {
  // 美極套裝卡露妮＆蒂安希的「皇家卡洛斯公主」：首次上場時倒數 −1、變成岩石領域；我方使天氣、場地或領域生效時全隊物理增強 +1。
  // 隊友小銀（冠軍）＆班基拉斯超級進化後，再變成沙暴一次
  for (const evolve of [st => E.megaEvolve(st, st.units[1]), st => { st.syncCd = 0; E.act(st, { slot: 1, kind: 'sync', target: 'center' }); }]) {
    const st = squad(['10158100000', '10133900000'], { sa: 5 }), phys = () => st.units.slice(0, 2).map(u => u.upNext.phys), opened = phys(), cd = st.syncCd;
    st.field.weather = st.field.zone = null;
    evolve(st);
    assert.deepStrictEqual([st.units[1].mega, st.field.weather?.key, st.field.zone, st.syncCd], [true, 'sandstorm', null, st.syncBuff > 5 ? 9 : cd]);
    assert.deepStrictEqual(phys().map((n, i) => n - opened[i]), [1, 1]);
  }
});

t('赫普（冠軍）的化朗的堅忍：自己的招式真的降了對手幾階防禦，特防就跟著降幾階；防禦不會降低、已經 −6 或沒命中時不降', () => {
  const HOP = '10244900000';
  const drop = (moveId, { def = 0, immune = false, miss, ...slot } = {}) => {
    const st = squad([HOP], slot), e = st.enemies.center;
    st.cfg.chanceAssume = 'apply'; st.gauge = 6; st.units[0].syncCuts = 6;
    e.defDropImmune = immune; e.stages.def = def;
    const r = use(st, moveId, { miss });
    return [e.stages.def - def, e.stages.spd, r.events.filter(x => x.startsWith('［化朗的堅忍］')).join()];
  };
  const spd = n => `［化朗的堅忍］對手特防${n}`;
  assert.deepStrictEqual([drop(823), drop(6011), drop(823, { def: 2 })], [[-1, -1, spd(-1)], [-3, -3, spd(-3)], [-1, -1, spd(-1)]]);
  assert.deepStrictEqual([drop(6011, { def: -5 }), drop(6011, { def: -6 })], [[-1, -1, spd(-1)], [0, 0, '']]);   // 只剩 1 階可以降、已經 −6
  assert.deepStrictEqual([drop(823, { immune: true }), drop(6011, { immune: true }), drop(823, { miss: true })], Array(3).fill([0, 0, '']));   // 小剛的對手防禦不會降低
  assert.deepStrictEqual(drop(823, { lucky: 'defenseCrush1' }), [-2, -1, spd(-1)]);   // 幸運技能降的不是招式的追加效果
  // 隊友降的也不算：雅典娜的刺耳聲
  const st = squad([HOP, '10142000000']); st.enemies.center.defDropImmune = false; st.gauge = 6;
  E.act(st, { slot: 1, kind: 'move', moveId: 103, target: 'center' });
  assert.deepStrictEqual([st.enemies.center.stages.def, st.enemies.center.stages.spd], [-2, 0]);
  use(st, 823); assert.deepStrictEqual(SIDES.map(p => st.enemies[p].stages.spd), [0, -1, 0]);   // 只有防禦降了的那一隻
});

t('瑪俐（2021夏季）的健美：提高的階段變成２倍，算一次提高；隊友青木（度假服）的「我方能力↑時…」每項能力只發揮一次', () => {
  const st = squad(['10245400000', '10304400000']), u = st.units[0];
  useFull(st, 339);
  assert.deepStrictEqual([u.stages.atk, u.stages.def, u.upNext.sync], [2, 2, 2]);
});

t('望羅（馴化師）的毀壞世界之暗影潛襲：和暗影潛襲一樣，一次行動就攻擊，不用再使出一次', () => {
  const st = tough(fxBattle('10359000000')), u = st.units[0];
  syncNow(st); st.field.zone = null;   // 我方隊伍使出拍組招式後開放；沒有妖怪領域
  const r = useFull(st, 6147);
  assert.deepStrictEqual([r.hits.length, !!r.charging, u.uses[6147], u.stages.eva, isOpen(st, 6147)], [3, false, 1, 2, false]);
});

t('「受到自己所剩ＨＰ的Ｎ％的傷害」的招式都會扣自己的 HP；阿渡＆化石翼龍、阿爾套裝阿渡因此可以進入危機', () => {
  const fs = require('fs'), dir = path.join(__dirname, '..', 'data', 'pairs'), found = [];
  for (const f of fs.readdirSync(dir).filter(x => /^\d+\.js$/.test(x))) for (const m of require(path.join(dir, f)).moves) {
    const pct = m.desc?.match(/受到自己所剩ＨＰ的([０-９]+)％的傷害/)?.[1].normalize('NFKC');
    if (pct) { found.push(m.id); assert.deepStrictEqual((m.onUse || []).filter(ef => ef.op === 'loseCurrentHp').map(ef => ef.percent), [Number(pct)], m.name); }
  }
  assert.deepStrictEqual(found.filter(id => id === 11115 || id === 11118), [11115, 11118]);
  for (const [id, moveId] of [['10111000004', 11115], ['10111900000', 11118]]) {
    const hp = from => { const st = healTeam(id, { hp: from }); trainerMove(st, moveId); return hpOf(st); };
    assert.deepStrictEqual([hp(100), hp(40)], [[80, 100, 100], [32, 40, 40]], id);
  }
});

t('「會幫自己的訓練家招式的使用次數回復」：道具也是訓練家招式，有次數的每一招都回復 1 次', () => {
  const fs = require('fs'), dir = path.join(__dirname, '..', 'data', 'pairs'); let n = 0;
  for (const f of fs.readdirSync(dir).filter(x => /^\d+\.js$/.test(x))) {
    const p = require(path.join(dir, f)), limited = p.moves.filter(m => m.uses && ['trainer', 'item'].includes(m.group)).map(m => m.id).sort();
    for (const x of [...p.passives, p.saPassive, ...p.grid].filter(Boolean)) if (/自己的訓練家招式的使用次數回復/.test(x.desc || '')) {
      n++;
      const back = (x.triggers || x.effect.triggers).flatMap(tr => tr.do).filter(ef => ef.op === 'restoreUse');
      assert.deepStrictEqual([back.map(ef => ef.moveId).sort(), back.every(ef => ef.n === 1)], [limited, true], `${p.name} ${x.name}`);
    }
  }
  assert.ok(n >= 25, String(n));
  // 琴音（冠軍）＆炎帝：絕佳強化、噴湧力量的榮耀，只有第一次拍組招式後
  const st = squad(['10002900000'], { grid: cellsOf('10002900000', '首次拍組招式後訓練家招式次數回復１') }), used = () => [19160, 10027].map(id => st.units[0].uses[id] || 0);
  useFull(st, 19160); useFull(st, 19160); useFull(st, 10027);
  const seen = [used()];
  syncNow(st); seen.push(used());
  syncNow(st); seen.push(used());
  assert.deepStrictEqual(seen, [[2, 1], [1, 0], [1, 0]]);
});

t('全體招式打到好幾個對手時，賦予異常、妨害狀態的機率也降低：２個 ×2/3、３個 ×1/2；先乘機率提升，最後才以 100% 為上限', () => {
  const cast = (id, moveId, foes, { grid = [], chanceAssume = 'skip', rng } = {}) => {
    const st = tough(fxBattle(id, { grid, config: { chanceAssume } }));
    for (const pos of ['left', 'right'].slice(0, 3 - foes)) st.enemies[pos].ko = true;
    if (rng != null) st.rng = () => rng;
    return { st, r: useFull(st, moveId) };
  };
  const odds = (id, moveId, grid) => [1, 2, 3].map(foes => { const x = cast(id, moveId, foes, { grid }).r.events.find(e => /\d+%/.test(e) && e.includes('機率')); return x ? Number(x.match(/(\d+)%/)[1]) : 100; });
  const VICTINI = '10004100000', SINISTCHA = '10356000000', ZAPDOS = '10021900001';   // 美極套裝鬥子＆比克提尼、丹瑜＆來悲粗茶、青綠（冠軍）＆閃電鳥
  assert.deepStrictEqual([odds(VICTINI, 545), odds('10337000000', 157)], Array(2).fill([30, 20, 15]));   // 火焰彈的灼傷、岩崩的畏縮
  assert.deepStrictEqual(odds(VICTINI, 545, cellsOf(VICTINI, '異常機率提升３')), [100, 80, 60]);
  assert.deepStrictEqual(odds(SINISTCHA, 902, cellsOf(SINISTCHA, '刷刷茶炮：異常機率提升４')), [100, 67, 50]);
  assert.deepStrictEqual(odds(ZAPDOS, 435, cellsOf(ZAPDOS, '異常機率提升２')), [90, 60, 45]);
  // 照舊的：寫明「威力與追加效果的成功率也不會降低」的全體招式，和被「寶可夢招式全體化」改打全體的單體招式
  assert.deepStrictEqual([odds('10021400000', 6228), odds('10089400000', 551)], [[30, 30, 30], [20, 20, 20]]);
  // 降低能力的機率也照舊（PasioNavi 不降，遊戲裡還沒確認）：溶解液，被動讓 10% 變 50%
  assert.deepStrictEqual(odds('10142000000', 51), [50, 50, 50]);
  assert.strictEqual(cast('10004400000', 591, 3).st.units[0].stages.def, 2);   // 提高自己能力的機率也是：鬥子（禮服）的鑽石風暴，被動讓 50% 變 100%
  // 算的是出招時瞄準的對手，這一招打倒的也算
  const fall = oneHp(tough(fxBattle('10337000000')), 'left'), log = useFull(fall, 157).events;
  assert.ok(fall.enemies.left.ko && log.some(x => x.includes('畏縮機率 15%')), log.join('；'));
  // 擲骰時每個對手用降低後的機率各擲一次
  const paralyzed = (foes, rng) => Object.values(cast(ZAPDOS, 435, foes, { chanceAssume: 'roll', rng }).st.enemies).filter(e => e.status.paralysis).length;
  assert.deepStrictEqual([[1, .29], [1, .31], [2, .19], [2, .21], [3, .14], [3, .16]].map(x => paralyzed(...x)), [1, 0, 2, 0, 3, 0]);
});

t('說明只寫一個機率的好幾個效果：只擲一次骰，全部發生或全部沒發生；石盤的機率提升照樣有用', () => {
  // 只留下要看的那個被動。第一個亂數剛好在機率的下面或上面，後面的都相反：多擲的話就會只發生一部分
  const check = (id, moveId, skill, read, all, pct, { setup, cells = [] } = {}) => {
    const got = [['skip'], ['apply'], ['roll', pct / 100 - 0.01], ['roll', pct / 100 + 0.01]].map(([chanceAssume, first]) => {
      const draws = [first, ...Array(9).fill(first < pct / 100 ? 0.99 : 0)];
      const st = squad([id], { grid: cells }), u = st.units[0];
      u.passives = u.passives.filter(p => p.name === skill);
      st.enemies.center.defDropImmune = false;
      setup?.(st);
      st.cfg.chanceAssume = chanceAssume; st.rng = () => draws.shift();
      const before = read(st), rolls = st.rolls, r = useFull(st, moveId);
      return [read(st).map((n, i) => n - before[i]).join(), st.rolls - rolls, r.events.filter(x => /機率的效果，/.test(x)).map(x => x.replace(/^［.*］/, '')).join()];
    });
    const none = all.replace(/-?\d+/g, '0');
    assert.deepStrictEqual(got, [[none, 0, `${pct}% 機率的效果，假設沒有發生`], [all, 0, ''], [all, 1, `${pct}% 機率的效果，擲骰發生了`], [none, 1, `${pct}% 機率的效果，擲骰沒有發生`]], `${id} ${skill}`);
  };
  const own = (...keys) => st => keys.map(k => st.units[0].stages[k]), foe = (...keys) => st => keys.map(k => st.enemies.center.stages[k] || 0);
  // 青綠（關都）的原始之力：石盤「提升機率↑1」讓 10% 變成 20%
  const AERO = '10021800000', five = ['atk', 'def', 'spa', 'spd', 'spe'], up = '原始之力：提升機率↑1';
  check(AERO, 246, '', own(...five), '1,1,1,1,1', 10);
  check(AERO, 246, up, own(...five), '1,1,1,1,1', 20, { cells: cellsOf(AERO, up) });
  // 美極套裝丹帝的被動；美極套裝大吾變成攻擊形態後的被動
  check('10247100000', 744, '攻擊時７種能力下降4', foe(...five, 'acc', 'eva'), '-1,-1,-1,-1,-1,-1,-1', 50);
  check('10090100000', 10907, '', st => ['phys', 'spec'].map(k => st.units[0].upNext[k]), '1,1', 30);
  // 石盤：北尚、小菊兒（合眾）、大吾（偵探）
  for (const [id, moveId, skill, read, all, pct, setup] of [
    ['10108000000', 189, '沙暴時寶可夢出招後防禦特防提升１', own('def', 'spd'), '1,1', 20, st => { st.field.weather = { key: 'sandstorm', until: Infinity }; }],
    ['10106800000', 609, '攻擊麻痺中的對手時5種能力下降1', foe(...five), '-1,-1,-1,-1,-1', 20, inflict('paralysis')],
    ['10090410000', 10906, '訓練家出招後防禦特防提升２', own('def', 'spd'), '1,1', 30],
  ]) check(id, moveId, skill, read, all, pct, { setup, cells: cellsOf(id, skill) });
  // 前面有沒發生的效果也不影響，後面的照樣發生；機率提升到 100% 時，跟著的也一定發生
  const stat = (key, chance, sameRoll) => ({ op: 'stat', who: 'self', stat: key, n: 1, chance, sameRoll });
  const made = value => { const { u } = rndAct([{ name: '提升機率提升', statUpChanceMultiplier: value }], { setup: st => { st.units[0].moves = [{ ...rndMove, onHit: [stat('spe', 0.1), stat('def', 0.5), stat('spd', 0.5, true), stat('atk')] }]; } }); return ['spe', 'def', 'spd', 'atk'].map(k => u.stages[k]); };
  assert.deepStrictEqual([made(1), made(2)], [[0, 0, 0, 1], [0, 1, 1, 1]]);
});

t('「有５０％的機率會讓對手全體拍組陷入相同的異常狀態」：只有一個機率，旁邊的對手一起陷入或一起沒陷入；招式自己的追加效果還是每個對手各擲一次', () => {
  const cast = (id, moveId, draws, { grid, burned = [] } = {}) => {
    const st = tough(fxBattle(id, { grid, config: { chanceAssume: 'roll' } }));
    for (const p of burned) st.enemies[p].status.burn = { until: Infinity, acts: Infinity };
    st.rng = () => draws.shift();
    const rolls = st.rolls, r = useFull(st, moveId);
    return [st.rolls - rolls, ...['left', 'right'].map(p => Object.keys(st.enemies[p].status).join()), ...r.events.filter(x => x.includes('擲骰')).map(x => x.replace(/^［.*］/, ''))];
  };
  const LANCE = '10111000001', grid = cellsOf(LANCE, '電磁波：變化招式賦予異常狀態Ｇ４'), [yes, no] = ['發生了', '沒有發生'].map(x => `對手全體麻痺機率 50%，擲骰${x}`);
  assert.deepStrictEqual([cast(LANCE, 86, [0.49, 0.99], { grid }), cast(LANCE, 86, [0.51, 0], { grid })], [[1, 'paralysis', 'paralysis', yes], [1, '', '', no]]);
  // 已經有異常狀態的不會再陷入；兩邊都有時不用擲
  assert.deepStrictEqual([cast(LANCE, 86, [0.49], { grid, burned: ['left'] }), cast(LANCE, 86, [], { grid, burned: ['left', 'right'] })], [[1, 'burn', 'paralysis', yes], [0, 'burn', 'burn']]);
  // 岩崩打三個對手
  assert.deepStrictEqual(cast('10337000000', 157, [0.99, 0.14, 0.16]), [3, 'flinch', '', ...[['烈焰馬', '沒有發生'], ['九尾', '發生了'], ['風速狗', '沒有發生']].map(([mon, x]) => `${mon}畏縮機率 15%，擲骰${x}`)]);
});

t('說明寫幾個機率，資料最多就擲幾次骰：同一個機率的效果，第二個起要標 sameRoll', () => {
  const fs = require('fs'), dir = path.join(__dirname, '..', 'data', 'pairs'), bad = [], shared = new Set();
  // 一個技能裡的效果清單（裡面另外有說明的技能分開看）
  const lists = o => !o || typeof o !== 'object' ? [] : [...(Array.isArray(o) && o.some(x => x?.op) ? [o] : []), ...Object.values(o).filter(x => !x?.desc).flatMap(lists)];
  const check = (who, x) => {
    if (!x || typeof x !== 'object') return;
    if (typeof x.desc === 'string') for (const list of lists(x)) {
      list.forEach((ef, i) => {
        if (!ef.sameRoll) return;
        shared.add(x.name);
        const before = list[i - 1];
        if (!before || before.chance !== ef.chance || [before, ef].some(e => !(e.chance < 1) || e.op === 'status' || e.if || e.hitTargetIf || e.perHit)
          || ef.randomStat || ef.randomCat || before.op === 'cure') bad.push(`${who} ${x.name}：sameRoll 的寫法不對：緊接在前一個後面，chance 一樣，兩個都不能有 if、hitTargetIf、perHit，也不能是 status；randomStat、randomCat 放第一個，cure 放最後`);
      });
      if (/分別有|每次攻擊命中時|隨機發動/.test(x.desc)) continue;   // 各自判定的：「分別有３０％的機率」、連續攻擊的每一下、敬請期待……！
      const rolls = list.filter(ef => ef.chance < 1 && !ef.sameRoll), said = x.desc.match(/％的機率/g)?.length || 0;
      // 條件不同的（薄霧球：超級進化前、後）不會一起擲
      const most = Math.max(0, ...rolls.map(a => rolls.filter(b => JSON.stringify(a.if) === JSON.stringify(b.if)).length));
      if (most > said) bad.push(`${who} ${x.name}：說明 ${said} 個機率，擲 ${most} 次`);
    }
    for (const v of Object.values(x)) check(who, v);
  };
  for (const f of fs.readdirSync(dir).filter(x => /^\d+\.js$/.test(x))) { const p = require(path.join(dir, f)); check(p.short, p); }
  for (const x of Object.values(E.LUCKY)) check('幸運技能', x);
  assert.deepStrictEqual(bad, []);
  assert.deepStrictEqual([...shared].sort(), ['招式後賦予物理／特殊增強(１)２', '攻擊時７種能力下降4', '攻擊麻痺中的對手時5種能力下降1', '沙暴時寶可夢出招後防禦特防提升１', '原始之力', '訓練家出招後防禦特防提升２'].sort());
});

t('「當我方讓對手陷入中毒狀態時，會變成讓對手陷入劇毒狀態」（奧利薇）：隊友造成的也算，其他異常狀態照舊；沒上場、倒下了就還是中毒', () => {
  const OLEANA = '10263000000', GEETA = '10295000000', BALL_GUY = '10282000000', KLARA = '10272000000';
  const status = st => FOES.map(p => Object.keys(st.enemies[p].status).join());
  const cast = (ids, moveId, setup) => { const st = squad(ids); st.cfg.chanceAssume = 'apply'; setup?.(st); const r = useFull(st, moveId); return [status(st), r.events.filter(x => /^對手(中毒|劇毒)/.test(x)).join()]; };
  // 也慈的晶光轉轉一定讓打中的對手全部中毒
  assert.deepStrictEqual(cast([GEETA, OLEANA], 866), [Array(3).fill('toxic'), '對手劇毒']);
  for (const [ids, setup] of [[[GEETA]], [[GEETA, OLEANA], st => E.faintAllies(st, [1])]]) assert.deepStrictEqual(cast(ids, 866, setup), [Array(3).fill('poison'), '對手中毒']);
  // 只給目標、有機率的也算：克拉拉的污泥炸彈
  assert.deepStrictEqual([cast([KLARA], 188), cast([KLARA, OLEANA], 188)], [[['', 'poison', ''], '對手中毒'], [['', 'toxic', ''], '對手劇毒']]);
  // 不會陷入劇毒的、已經有異常狀態的照舊
  assert.deepStrictEqual(cast([GEETA, OLEANA], 866, st => { st.enemies.left.statusImmune = new Set(['poison', 'toxic']); inflict('burn')(st); })[0], ['', 'burn', 'toxic']);
  // 阿球的被動隨機抽一種：抽到中毒也變成劇毒，抽到麻痺不變
  const hit = rng => { const st = squad([BALL_GUY, OLEANA]); st.cfg.randomAssume = 'roll'; st.rng = () => rng; E.act(st, foeHit({ slot: 0 })); return status(st)[0]; };
  assert.deepStrictEqual([hit(0), hit(0.5)], ['toxic', 'paralysis']);
  // 「同步」（卡露妮）讓對手陷入相同的狀態：中毒還是中毒（推測，沒有資料）
  const sync = reflectTeam('erika', ['10158000000', OLEANA]);
  E.act(sync, { kind: 'foe', foe: 'right', slot: 0, move: gymMove('erika', 'right', '污泥波') });
  assert.deepStrictEqual([sync.units[0].status, sync.enemies.right.status].map(s => Object.keys(s).join()), ['poison', 'poison']);
});

// ── 補上的條件：對手首次中、則會失敗、睡眠狀態時、最多發揮Ｎ次 ──
// 每一對拍組的每個被動、超覺醒、專屬幸運技能、其他型態的被動和石盤格
const eachSkill = visit => {
  const dir = path.join(__dirname, '..', 'data', 'pairs');
  for (const f of require('fs').readdirSync(dir).filter(x => /^\d+\.js$/.test(x))) {
    const p = require(path.join(dir, f));
    const cells = (p.grid || []).map(c => ({ ...c.effect, name: c.name, desc: c.desc, moveId: c.moveId, isCell: true }));
    for (const x of [...p.passives, p.saPassive, ...(p.luckyExclusive || []), ...Object.values(p.forms || {}).flatMap(y => Object.values(y.passives || {})), ...cells]) if (x) visit(x, x.desc || '', x.triggers || [], `${p.short} ${x.name}`);
  }
};

t('「首次使出以對手為對象的寶可夢的變化招式時」（杜若、阿渡、葉子（冠軍））：第一次使出就發動，沒命中也算，之後命中不再發動', () => {
  const run = (id, moveId, look) => {
    const st = squad([id]);
    return [true, false, false].map(miss => {
      st.gauge = 6;
      st.field.zone = null;
      for (const p of FOES) Object.assign(st.enemies[p], { brk: { phys: 0, spec: 0 }, rebuff: {} });
      E.act(st, { slot: 0, kind: 'move', moveId, target: 'center', miss });
      return FOES.map(p => look(st, st.enemies[p]) || 0).join();
    });
  };
  assert.deepStrictEqual(run('10360000000', 86, (st, e) => (e.brk.spec > 0) + (st.field.zone?.type === 'dragon')), ['1,2,1', '0,0,0', '0,0,0']);   // 只有中央是對象，領域是全場的
  assert.deepStrictEqual(run('10111000001', 86, (st, e) => e.rebuff.dragon), ['0,-1,0', '0,0,0', '0,0,0']);
  assert.deepStrictEqual(run('10017900000', 43, (st, e) => e.rebuff.fire), ['-1,-1,-1', '0,0,0', '0,0,0']);   // 瞪眼打全體
  let seen = 0;
  eachSkill((x, desc, triggers, who) => {
    if (!/首次使出以對手為對象的寶可夢的變化招式時/.test(desc)) return;
    seen++;
    for (const tr of triggers) if (tr.on !== 'afterSync') assert.deepStrictEqual([tr.on, tr.firstForTrigger], ['afterMoveAtFoe', true], who);
  });
  assert.strictEqual(seen, 3);
});

t('「使出以對手為對象的寶可夢招式時」（沒寫「成功」）：對象是 moveTargets，不要求命中，能力和階段照說明；沒命中時發動的和命中時一樣', () => {
  const bad = [], at = tr => tr.do.map(ef => ef.who).filter(who => ['hitTargets', 'target', 'opps', 'moveTargets'].includes(who));
  const STATS = { 攻擊: 'atk', 防禦: 'def', 特攻: 'spa', 特防: 'spd', 速度: 'spe', 命中率: 'acc', 閃避率: 'eva' };
  const files = require('fs').readdirSync(path.join(__dirname, '../data/pairs')).filter(x => /^\d+\.js$/.test(x));
  let seen = 0, missed = 0;
  for (const f of files) {
    const p = realPair(f.slice(0, -3)), moves = [...p.moves, ...(p.learnable || []), ...(p.formMoves || [])].filter(m => ['move', 'buddy'].includes(m.group));
    const skills = [...p.passives, p.saPassive, ...(p.luckyExclusive || []), ...Object.values(p.forms || {}).flatMap(y => Object.values(y.passives || {})),
      ...p.grid.map(c => ({ ...c.effect, name: c.name, desc: c.desc, cell: c.cell, boundTo: c.moveId }))].filter(Boolean);
    const mine = [];   // 這一對的這種技能
    for (const x of skills) {
      const desc = x.desc || '', quick = /使出有[^，。]*效果的招式時，會降低對手/.test(desc), says = quick || /使出以對手為對象的(寶可夢(的變化)?)?招式時/.test(desc);
      const trs = (x.triggers || []).filter(tr => tr.on !== 'afterSync' && !tr.do.some(ef => ef.op === 'extraDamage'));   // 拍組招式後另外算；小光（2023新春）的追加傷害是 afterMove＋moveTargets
      if (says) seen++;
      if (says && trs.length) mine.push(x);
      const [, what, k] = desc.match(/會降低對手的([^。]+?)([１-６])階段/) || [], stats = (what?.match(/攻擊|防禦|特攻|特防|速度|命中率|閃避率/g) || []).map(s => STATS[s]).join();
      for (const tr of trs) {
        const no = why => bad.push(`${p.short} ${x.name}：${why}`);
        if (!says) { if (tr.on === 'afterMoveAtFoe' || at(tr).includes('moveTargets')) no('說明沒有寫'); continue; }
        const fires = moves.filter(m => (!tr.moveId || tr.moveId === m.id) && (!tr.cat || tr.cat === m.cat));
        // afterMove 給自己的招式也會發動，所以只有招式都以對手為對象時才能用
        if (tr.on !== 'afterMoveAtFoe' && !(tr.on === 'afterMove' && fires.every(m => m.target.startsWith('opp')))) no(tr.on);
        if (tr.requireHit) no('requireHit');
        if (!at(tr).length || at(tr).some(w => w !== 'moveTargets')) no('對象不是 moveTargets');
        if (/的變化招式時/.test(desc) && !fires.every(m => m.cat === 'status')) no('攻擊招式也會發動');
        if ((quick || x.boundTo) && !tr.moveId) no('沒有綁定招式');
        if (k && tr.do.some(ef => ef.n && ef.n !== -' １２３４５６'.indexOf(k))) no(`不是 ${k} 階段`);
        if (stats && stats !== tr.do.flatMap(ef => ef.randomStat || ef.stat).join()) no(`不是 ${stats}`);
      }
    }
    if (!mine.length) continue;
    const mark = x => `［${x.name}］`, fired = new Set();
    for (const m of moves) {
      const [hit, miss] = [false, true].map(miss => {
        const st = cellBattle(p.id, null, m.id, { grid: mine.map(x => x.cell).filter(Boolean) });
        st.cfg.randomAssume = 'best';
        const r = E.act(st, { slot: 0, kind: 'move', moveId: m.id, target: 'center', miss });
        return { fx: r.events.filter(e => mine.some(x => e.startsWith(mark(x)))), missed: r.missed };
      });
      if (!m.target.startsWith('opp')) assert.deepStrictEqual(hit.fx, [], `${p.short} ${m.name}：對象不是對手`);
      if (miss.missed) { missed++; assert.deepStrictEqual(miss.fx, hit.fx, `${p.short} ${m.name}`); }
      for (const x of mine) if (hit.fx.some(e => e.startsWith(mark(x)))) fired.add(x);
    }
    for (const x of mine) if (!fired.has(x)) bad.push(`${p.short} ${x.name}：哪一招都沒有發動`);
  }
  assert.deepStrictEqual(bad, []);
  assert.ok(seen >= 45, `只找到 ${seen} 個，2026-12-29 有 45 個`);
  assert.ok(missed >= 58, `只試到 ${missed} 招，2026-12-29 有 58 招`);
});

t('afterMoveAtFoe：和 afterAttackHit 照被動的順序發動一次；全體招式只漏掉幾個也算到每個對象；0 傷害也算；給自己的招式不算，也不用掉首次', () => {
  const lower = stat => ({ op: 'stat', who: 'moveTargets', stat, n: -1 }), gain = stat => [{ op: 'stat', who: 'self', stat, n: 1 }];
  const passives = [
    { name: '使出時', triggers: [{ on: 'afterMoveAtFoe', do: [lower('spd')] }] },
    { name: '首次', triggers: [{ on: 'afterMoveAtFoe', firstForTrigger: true, do: [lower('def')] }] },
    { name: '攻擊成功時', triggers: [{ on: 'afterAttackHit', if: { k: 'targetStatDown', stat: 'spd' }, do: gain('spe') }] },
    { name: '沒命中時', triggers: [{ on: 'ownMiss', do: gain('eva') }] },
  ];
  const mv = { id: 2, name: '測試', group: 'move', type: 'fighting', cat: 'spec', power: 100, acc: 90, gauge: 1, target: 'oppAll' }, own = { ...mv, id: 3, cat: 'status', power: 0, acc: 0, target: 'self' };
  const start = (over, sure) => {
    const st = tough(battle(testPair(mv, { moves: [mv, own], passives }), over));
    for (const p of FOES) { st.enemies[p].defDropImmune = false; if (sure === p) st.enemies[p].states.noEvade = { until: Infinity, acts: Infinity }; }
    return st;
  };
  const use = (st, moveId, miss) => {
    const was = ['spe', 'eva'].map(k => st.units[0].stages[k]), r = E.act(st, { slot: 0, kind: 'move', moveId, target: 'center', miss });
    return [FOES.map(p => `${st.enemies[p].stages.spd || 0},${st.enemies[p].stages.def || 0}`).join(' '), ...['spe', 'eva'].map((k, i) => st.units[0].stages[k] - was[i]), r.hits.filter(h => h.dealt).length];
  };
  const st = start();
  assert.deepStrictEqual(use(st, 3), ['0,0 0,0 0,0', 0, 0, 0]);
  assert.deepStrictEqual(use(st, 2, false), ['-1,-1 -1,-1 -1,-1', 1, 0, 3]);   // 先降特防，後面的被動看得到
  assert.deepStrictEqual(use(st, 2, true), ['-2,-1 -2,-1 -2,-1', 0, 1, 0]);
  assert.deepStrictEqual(use(start({}, 'left'), 2, true), ['-1,-1 -1,-1 -1,-1', 1, 0, 1]);   // 只打中無法閃避的那一隻
  // 小剛的額外對戰（round 7）有「特殊攻擊傷害０」的規則
  assert.deepStrictEqual(use(start({ round: 7, config: { zeroDamageHit: false } }), 2, false), ['-1,-1 -1,-1 -1,-1', 0, 0, 0]);
  for (const e of Object.values(st.enemies)) Object.assign(e, { hp: 0, ko: true });
  assert.deepStrictEqual(useMove(st, 2).events.filter(e => /使出時/.test(e)), [], '沒有對手可打');
  // 這一招打倒的對手不再降低
  const ko = start();
  ko.enemies.left.hp = 1;
  assert.deepStrictEqual(use(ko, 2, false)[0], '0,0 -1,-1 -1,-1');
  // 失敗的變化招式也是使出了；訓練家招式不算
  const fail = { ...own, id: 4, target: 'opp1', failsUnless: { k: 'targetStatusKind', kind: 'poison' }, failsLabel: '對手沒中毒' }, trainer = { ...own, id: 5, group: 'trainer', target: 'opp1', uses: 1 };
  const other = tough(battle(testPair(mv, { moves: [fail, trainer], passives: passives.slice(0, 1) }))), spd = () => other.enemies.center.stages.spd || 0;
  E.act(other, { slot: 0, kind: 'trainer', moveId: 5, target: 'center' });
  assert.strictEqual(spd(), 0);
  assert.ok(useMove(other, 4).warn.includes('測試失敗（對手沒中毒）'));
  assert.strictEqual(spd(), -1);
});

t('揮指：「使出以對手為對象的寶可夢招式時」只發動一次', () => {
  const id = '10170400000', passives = [{ name: '測試', triggers: [{ on: 'afterMoveAtFoe', do: [{ op: 'stat', who: 'moveTargets', stat: 'spd', n: -1 }] }] }];
  const st = tough(battle(null, { team: [{ pairId: id, level: 150, moveLevel: 5 }, null, null], pairs: { [id]: { ...realPair(id), passives } }, config: { randomAssume: 'best' } }));
  const r = useMove(st, 118);
  assert.ok(r.hits.length, '抽出了攻擊招式');
  assert.strictEqual(r.events.filter(e => e === '［測試］對手特防-1').length, 1);
});

t('毒液陷阱（奧利薇）：沒有對手中毒或劇毒就是招式失敗：沒有效果，也不算招式成功，計量槽和拍組倒數照扣；只降低中毒的對手', () => {
  const OLEANA = '10263000000', [free, refund] = cellsOf(OLEANA, '毒液陷阱：寶可夢出招後下次不消耗計量槽９', '毒液陷阱：招式後招式計量槽增加３');
  const use = (kinds, miss) => {
    const st = cellBattle(OLEANA, null, 599, { grid: [free, refund], lucky: 'moveGaugeRefresh2' }), u = st.units[0], cd = st.syncCd;
    FOES.forEach((p, i) => { if (kinds[i]) st.enemies[p].status[kinds[i]] = { until: Infinity, acts: Infinity }; });
    st.gauge = 4;
    const r = E.act(st, { slot: 0, kind: 'move', moveId: 599, target: 'center', miss });
    return { drops: FOES.map(p => ['atk', 'spa', 'spe'].map(k => st.enemies[p].stages[k] || 0).join()), bars: r.events.filter(x => /計量槽\+1/.test(x)).length,
      free: u.freeNext, cd: st.syncCd - cd, paid: st.gauge < 4, failed: u.lastMove.failed, warn: r.warn.filter(w => /失敗/.test(w)), missed: !!r.missed };
  };
  const ZERO = '0,0,0', DOWN = '-3,-3,-3', none = [ZERO, ZERO, ZERO], all = [DOWN, DOWN, DOWN], WARN = ['毒液陷阱失敗（對手未陷入中毒或劇毒狀態）'];
  const pick = ({ drops, bars, failed, warn, missed }) => [drops, bars, failed, warn, missed];
  const fail = use([]);
  assert.deepStrictEqual(pick(fail), [none, 0, true, WARN, false]);
  assert.deepStrictEqual([fail.cd, fail.paid, fail.free], [-1, true, true]);   // 「在寶可夢使出招式時」不看成不成功
  assert.deepStrictEqual(pick(use(['burn', 'sleep', 'paralysis'])), [none, 0, true, WARN, false]);
  assert.deepStrictEqual(pick(use(['toxic', 'toxic', 'poison'])), [all, 2, false, [], false]);
  // 選的是中央，中毒的是左邊那隻：對它有效就算成功（推測）
  assert.deepStrictEqual(pick(use(['poison', 'burn'])), [[DOWN, ZERO, ZERO], 2, false, [], false]);
  // 沒命中是沒命中，不再寫招式失敗
  assert.deepStrictEqual(pick(use(['toxic', 'toxic', 'poison'], true)), [none, 0, true, [], true]);
  assert.deepStrictEqual(pick(use([], true)), [none, 0, true, [], true]);
});

t('招式失敗（failsUnless）：計量槽、次數照扣，不發動 onMiss，也不算「首次招式成功時」的首次；之後成功才發動', () => {
  const mv = { id: 9, name: '測試', group: 'move', type: 'normal', cat: 'status', power: 0, acc: 100, gauge: 1, uses: 3, target: 'opp1', failsUnless: { k: 'targetStatusKind', kind: 'poison' }, failsLabel: '對手沒中毒',
    onUse: [{ op: 'stat', who: 'self', stat: 'atk', n: 1 }], onMiss: [{ op: 'stat', who: 'self', stat: 'def', n: 1 }] };
  const st = battle(testPair(mv, { passives: [
    { name: '首次', triggers: [{ on: 'afterMove', requireHit: true, firstMoveUse: true, moveId: 9, do: [{ op: 'stat', who: 'self', stat: 'spa', n: 1 }] }] },
    { name: '每次', triggers: [{ on: 'afterMove', do: [{ op: 'stat', who: 'self', stat: 'spe', n: 1 }, { op: 'stat', who: 'hitTargets', stat: 'spd', n: -1 }] }] }] })), u = st.units[0];
  st.gauge = 6;
  const was = ['atk', 'def', 'spa', 'spe'].map(k => u.stages[k]);
  const use = () => { const g = st.gauge, r = useMove(st, 9); return [...['atk', 'def', 'spa', 'spe'].map((k, i) => u.stages[k] - was[i]), u.uses[9], r.warn.includes('測試失敗（對手沒中毒）'), st.gauge < g, r.events.some(x => x.includes('對手特防'))]; };
  assert.deepStrictEqual(use(), [0, 0, 0, 1, 1, true, true, false]);   // 沒有對象，不寫「對手特防-1」
  inflict('toxic')(st);
  assert.deepStrictEqual([use(), use()], [[1, 0, 1, 2, 2, false, true, true], [2, 0, 1, 3, 3, false, true, true]]);
  // 對手都倒下了：沒有對象，不寫招式失敗
  u.uses[9] = 0;
  st.gauge = 6;
  for (const e of Object.values(st.enemies)) Object.assign(e, { hp: 0, ko: true });
  assert.ok(!useMove(st, 9).warn.some(w => /失敗/.test(w)));
});

t('隨機異常狀態當作最有利時，failsUnless 照這一招有幾個效果算：超極巨異毒電場抽到中毒，奧利薇的毒液陷阱才不會失敗', () => {
  // 毒液陷阱的三個效果都看中毒，算三次；只算一次的話，美極套裝赤紅（異裝）、小菊兒（合眾，超覺醒）的麻痺條件比較多
  for (const mate of ['10000100000', '10106800000']) {
    const st = squad([mate, '10011100000', '10263000000'], { sa: 5 });
    st.cfg.randomAssume = 'best';
    E.act(st, { slot: 1, kind: 'max', moveId: 7051, target: 'center' });
    assert.deepStrictEqual(Object.keys(st.enemies.center.status), ['toxic'], mate);   // 奧利薇會把中毒變成劇毒
    assert.deepStrictEqual(E.act(st, { slot: 2, kind: 'move', moveId: 599, target: 'center' }).warn, [], mate);
  }
});

t('說明寫「則會失敗」的招式都有 failsUnless 和 failsLabel，沒寫的都沒有', () => {
  const dir = path.join(__dirname, '..', 'data', 'pairs'), bad = [], got = [];
  for (const f of require('fs').readdirSync(dir).filter(x => /^\d+\.js$/.test(x))) {
    const p = require(path.join(dir, f));
    for (const m of [...movesOf(p), ...(p.otherMax || []), p.followUpMove].filter(Boolean)) {
      if (/則會失敗/.test(m.desc || '')) got.push(m.id);
      if (/則會失敗/.test(m.desc || '') !== !!(m.failsUnless && m.failsLabel && m.cat === 'status')) bad.push(`${p.short} ${m.name}`);
    }
  }
  assert.deepStrictEqual([bad, got], [[], [599]]);
});

t('青木（浴衣）沒有睡著時：同步招式封印，攻擊不讓對手睡眠、不提高能力，隊友也會陷入異常；陷入別的異常狀態也一樣。自己還是只會睡著', () => {
  const ADAMAN = '10284400000', ID = '10304410000';
  const run = (own, hitBy = 'freeze') => {   // own：把自己的異常狀態換成這一種（'' 是沒有），沒寫就照樣睡著；hitBy：對手的攻擊會讓自己陷入的
    const st = squad([ID, ADAMAN], { grid: cellsOf(ID, '睡眠時攻擊時能力↑９') }), u = st.units[0];
    st.cfg.randomAssume = 'best';
    st.mech = { onUs: [{ name: '測試', from: 1, on: 'attack', fx: [{ status: hitBy }] }] };
    if (own != null) ail(u, own);
    const locked = !!whyLocked(st, 6193), raised = SEVEN.reduce((n, k) => n - u.stages[k], 0);
    useMove(st, 317);
    const got = [locked, !!st.enemies.center.status.sleep, raised + SEVEN.reduce((n, k) => n + u.stages[k], 0)];
    E.act(st, { slot: 1, kind: 'trainer', moveId: 12844, target: 'center' });   // 剛石讓自己灼傷
    E.act(st, { kind: 'foe', foe: 'center', slot: 0, move: { zh: '冰凍拳', cat: '物理', target: '單體', typeKey: 'ice', acc: null } });
    return [...got, !!st.units[1].status.burn, Object.keys(u.status).join()];
  };
  assert.deepStrictEqual([run(), run(''), run('paralysis')], [[false, true, 1, false, 'sleep'], [true, false, 0, true, ''], [true, false, 0, true, 'paralysis']]);
  assert.deepStrictEqual(['poison', 'toxic', 'burn', 'paralysis', 'freeze', 'sleep'].map(k => run('', k).pop()), ['', '', '', '', '', 'sleep']);
  const st = squad([ID]);
  ail(st.units[0], '');
  assert.strictEqual(whyLocked(st, 6193), '尚未開放（自己陷入睡眠狀態時）');
});

t('觸發的 maxTimes：整場最多發動Ｎ次；「最多發揮Ｎ次」「對戰中僅會發揮１次」的說明都有對應的欄位', () => {
  const mv = { id: 9, name: '測試', group: 'move', type: 'normal', cat: 'status', power: 0, acc: 0, gauge: 0, uses: 0, target: 'self' };
  const st = battle(testPair(mv, { passives: [{ name: '兩次', triggers: [{ on: 'afterMove', maxTimes: 2, do: [{ op: 'stat', who: 'self', stat: 'spa', n: 1 }] }] }] }));
  const from = st.units[0].stages.spa;
  assert.deepStrictEqual([1, 2, 3, 4].map(() => { useMove(st, 9); return st.units[0].stages.spa - from; }), [1, 2, 2, 2]);
  // 幾個觸發各自算次數；條件不成立的那幾次不算
  const up = (stat, over) => ({ on: 'afterMove', do: [{ op: 'stat', who: 'self', stat, n: 1 }], ...over });
  const two = battle(testPair(mv, { passives: [{ name: '各自', triggers: [up('spa', { maxTimes: 2 }), up('spd', { maxTimes: 1, if: { k: 'enemyStatus', kind: 'poison' } })] }] })), own = two.units[0], was = [own.stages.spa, own.stages.spd];
  const use = () => { useMove(two, 9); return `${own.stages.spa - was[0]},${own.stages.spd - was[1]}`; };
  const seen = [use(), use()];
  inflict('poison')(two);
  assert.deepStrictEqual([...seen, use(), use()], ['1,0', '2,0', '2,1', '2,1']);
  // 火夏（２０２６夏季）：隊友每倒下一對減 9 次，兩對都倒下剛好 2 次
  const arezu = squad(['10312400000', '10090000000', '10250800000']), cuts = [];
  for (const i of [1, 2]) { arezu.syncCd = 20; E.faintAllies(arezu, [i]); cuts.push(arezu.syncCd); }
  assert.deepStrictEqual(cuts, [11, 11]);
  const bad = [], num = s => Number(s.replace(/[０-９]/g, c => c.charCodeAt(0) - 0xFF10));
  let most = 0, once = 0;
  eachSkill((x, desc, triggers, who) => {
    const n = desc.match(/在對戰中最多發揮([０-９]+)次/)?.[1];
    if (n) { most++; if (!triggers.some(tr => tr.maxTimes === num(n))) bad.push(who); }
    if (/在對戰中僅會發揮１次/.test(desc)) { once++; if (!triggers.some(tr => tr.first || tr.firstForTrigger || /^first/.test(tr.on))) bad.push(who); }
  });
  assert.deepStrictEqual([bad, most], [[], 1]);
  assert.ok(once >= 20, String(once));
});

t('「自己使出招式、拍組招式或拍組極巨化招式共Ｎ次時」開放、使出後封印（reseal）：使出後從 0 重新累計，那一次不算', () => {
  const self = { group: 'move', type: 'normal', cat: 'status', power: 0, acc: 0, gauge: 0, uses: 0, target: 'self' };
  const run = reseal => {
    const pair = testPair({ ...self, id: 9, name: '測試', group: 'buddy', requires: { k: 'ownActions', n: 2, reseal }, requiresLabel: '２次' });
    pair.moves.push({ ...self, id: 10, name: '練習' });
    const st = battle(pair), open = () => !whyLocked(st, 9), log = [open()];
    for (const id of [10, 10, 9, 10, 10]) { useMove(st, id); log.push(open()); }
    return log;
  };
  assert.deepStrictEqual(run(true), [false, false, true, false, false, true]);
  assert.deepStrictEqual(run(undefined), [false, false, true, true, true, true]);   // 沒寫 reseal 就一直開放
  // 桄榔的Ｇ・終極衝擊：第 5 次行動後開放，使出後又封印（次數只有 1）
  const palmer = squad(['10134000000']), why = () => whyLocked(palmer, 6028) || '', use = id => { palmer.gauge = 6; useMove(palmer, id); return why(); };
  const got = [why(), ...[462, 462, 462, 462, 462, 6028].map(use)];
  assert.deepStrictEqual(got.map(w => /尚未開放/.test(w)), [true, true, true, true, true, false, true], got.join('／'));
});

t('太晶形態才有的被動要太晶化才發動：小優（2025週年慶）攻擊後下次不消耗計量槽、丹瑜在隊友使出拍組招式後提高下次特殊增強', () => {
  const run = (id, play, look) => [true, false].map(tera => {
    const st = duo(id), u = st.units[0], was = look(u);
    Object.assign(u, { tera });
    play(st);
    return look(u) - was;
  });
  assert.deepStrictEqual(run('10243410000', st => useMove(st, 780), u => +!!u.freeNext), [1, 0]);
  assert.deepStrictEqual(run('10356000000', mateSync, u => u.upNext.spec || 0), [1, 0]);
});

t('石盤、被動的寫法：「招式成功時」要命中，「使用次數首次變成０時」用 firstDepleteMove，綁定一招的威力要寫那一招；太晶招式都要拍組太晶化', () => {
  const bad = [], seen = { success: 0, deplete: 0, power: 0, tera: 0 };
  eachSkill((x, desc, triggers, who) => {
    for (const tr of triggers) {
      // 說明裡另外有「使出招式時」「使出招式攻擊成功時」的不看：分不出這個觸發是哪一句
      if (/招式成功時/.test(desc) && !/攻擊成功時|使出(變化|攻擊)?招式時/.test(desc) && /^afterMove(OrTrainer)?$/.test(tr.on)) { seen.success++; if (!tr.requireHit) bad.push(`${who}：沒有 requireHit`); }
      if (/使用次數首次變成０時/.test(desc)) { seen.deplete++; if (tr.on !== 'firstDepleteMove' || !tr.moveId) bad.push(`${who}：${tr.on}`); }
    }
    if (x.isCell && x.moveId) for (const w of [...x.power || [], ...x.critStage || []]) { seen.power++; if (w.moveId !== x.moveId) bad.push(`${who}：威力沒有寫是哪一招`); }
  });
  const dir = path.join(__dirname, '..', 'data', 'pairs');
  for (const f of require('fs').readdirSync(dir).filter(x => /^\d+\.js$/.test(x))) {
    const { short, teraMove: m } = require(path.join(dir, f));
    if (m) { seen.tera++; if (m.requires?.k !== 'tera' || !m.requiresLabel) bad.push(`${short} ${m.name}`); }
  }
  assert.deepStrictEqual(bad, []);
  assert.ok(seen.success > 1000 && seen.deplete >= 29 && seen.power >= 93 && seen.tera >= 22, JSON.stringify(seen));
});

t('電氣場地：對手不會陷入睡眠，已經睡著的不會醒；別種異常狀態、別的場地不擋', () => {
  const run = (terrain, kind, was) => {
    const st = battle(testPair({ id: 2, name: '變化', group: 'move', type: 'normal', cat: 'status', power: 0, acc: 0, gauge: 0, target: 'opp1', onUse: [{ op: 'status', who: 'opps', kind }] }), { rules: [] });
    if (terrain) st.field.terrain = { type: terrain, ex: false, until: Infinity };
    if (was) st.enemies.center.status[was] = lasting;
    const r = useMove(st, 2);
    return [Object.keys(st.enemies.center.status), r.events.some(x => x.includes('受到電氣場地的保護，不會陷入睡眠'))];
  };
  assert.deepStrictEqual([run('electric', 'sleep'), run('electric', 'sleep', 'sleep'), run('electric', 'paralysis')], [[[], true], [['sleep'], true], [['paralysis'], false]]);
  assert.deepStrictEqual([run(null, 'sleep'), run('grass', 'sleep')], [[['sleep'], false], [['sleep'], false]]);
  // 反彈給對手的睡眠一樣擋下
  const reflected = type => {
    const st = battle(testPair({ id: 2, name: '撞擊', group: 'move', type: 'normal', cat: 'phys', power: 40, acc: 0, gauge: 0, target: 'opp1' }), { gym: { ...G, enemyMoveFx: { 測試: [{ status: 'sleep' }] } }, rules: [] });
    Object.assign(st.field, { statusReflect: { until: Infinity }, terrain: { type, ex: false, until: Infinity } });
    E.act(st, foeHit());
    return Object.keys(st.enemies.left.status);
  };
  assert.deepStrictEqual([reflected('electric'), reflected('grass')], [[], ['sleep']]);
});

t('對手使出拍組招式：打完後解除自己的睡眠、冰凍、畏縮，變成無效化；麻痺、混亂和別的對手不變，一般招式不解除', () => {
  const run = (sync, ...kinds) => {
    const st = squad(['10090000000']);
    for (const pos of ['center', 'left']) for (const k of kinds) st.enemies[pos].status[k] = { ...lasting };
    E.act(st, foeHit({ foe: 'center', sync }));
    return [...['center', 'left'].map(pos => Object.keys(st.enemies[pos].status)), E.snapshot(st).enemies.center.nullified];
  };
  for (const k of ['sleep', 'freeze', 'flinch']) assert.deepStrictEqual([run(true, k), run(false, k)], [[[], [k], true], [[k], [k], false]], k);
  assert.deepStrictEqual(run(true, 'paralysis', 'confusion', 'trap'), [['paralysis', 'confusion', 'trap'], ['paralysis', 'confusion', 'trap'], false]);
  // 整招處理完才解除：被這一招打到時發動的被動，看到的對手還在睡
  const st = battle(testPair({ id: 2, name: '撞擊', group: 'move', type: 'normal', cat: 'phys', power: 40, acc: 0, gauge: 0, target: 'opp1' }, {
    passives: [{ name: '測試', triggers: [{ on: 'hitBySync', hitTargetIf: { k: 'targetStatusKind', kind: 'sleep' }, do: [{ op: 'stat', who: 'self', stat: 'atk', n: 1 }] }] }],
  }), { rules: [] });
  st.enemies.center.status.sleep = { ...lasting };
  E.act(st, foeHit({ foe: 'center', sync: true }));
  assert.deepStrictEqual([st.units[0].stages.atk, Object.keys(st.enemies.center.status)], [1, []]);
});

t('自己睡眠：使出拍組招式、極巨化招式後醒來，那一招還算在睡眠中；一般招式不會，青木（浴衣）一直睡', () => {
  const run = (id, kind, moveId, status = 'sleep') => {
    const st = duo(id), u = st.units[0];
    st.syncCd = 0;
    if (status) u.status[status] = { ...lasting };
    E.act(st, { slot: 0, kind, moveId, target: 'center' });
    return Object.keys(u.status);
  };
  assert.deepStrictEqual([run('10000100000', 'sync'), run('10000100000', 'max'), run('10000100000', 'sync', null, 'burn')], [[], [], ['burn']]);
  assert.deepStrictEqual(run('10000100000', 'move', realPair('10000100000').moves.find(m => m.group === 'move').id), ['sleep']);
  assert.deepStrictEqual(run('10304410000', 'sync', null, null), ['sleep']);
  // 那一招的威力和使出後發動的被動，都還看到自己在睡
  const during = (kind, on) => ['sleep', null].map(status => {
    const id = '10000100000', cond = { k: 'selfStatusKind', kind: 'sleep' };
    const passives = [{ name: '測試', power: [{ scope: 'all', value: 0.5, cond }], triggers: [{ on, if: cond, do: [{ op: 'stat', who: 'self', stat: 'def', n: 1 }] }] }];
    const st = tough(battle(null, { team: [{ pairId: id, level: 150, moveLevel: 5 }, null, null], pairs: { [id]: { ...realPair(id), passives } }, rules: [] })), u = st.units[0];
    ail(u, status); st.syncCd = 0;
    return [E.act(st, { slot: 0, kind, target: 'center' }).dmg, u.stages.def];
  });
  for (const [kind, on] of [['sync', 'afterSync'], ['max', 'afterMax']]) {
    const [asleep, awake] = during(kind, on);
    assert.ok(Math.abs(asleep[0] / awake[0] - 1.5) < 0.01, `${kind} ${asleep[0]} ${awake[0]}`);
    assert.deepStrictEqual([asleep[1], awake[1]], [1, 0], kind);
  }
  // 琴音（2020夏季）：睡眠中的閃亮登場！多提升 1 階，拍組招式之後只有 1 階
  const st = squad(['10002400000']), u = st.units[0];
  ail(u, 'sleep'); st.syncCd = 0;
  E.act(st, { slot: 0, kind: 'sync', target: 'center' });
  const before = u.stages.atk;
  trainerMove(st, 10024);
  assert.strictEqual(u.stages.atk - before, 1);
});

t('奇巴納＆鋁鋼龍的鐵蹄光線：有沒有命中都扣最大ＨＰ的 5%（減輕反衝傷害９之後）；點了「反衝傷害無效９」不扣', () => {
  const hp = (grid, opts) => {
    const st = squad(['10257000000'], { grid });
    E.act(st, { slot: 0, kind: 'move', moveId: 796, target: 'center', ...opts });
    return st.units[0].hpPct;
  };
  assert.deepStrictEqual([hp([]), hp([], { miss: true }), hp([1025700015]), hp([1025700015], { miss: true })], [95, 95, 100, 100]);
});

t('沒有生效的加成：每一種影響威力或攻擊能力值的條件都寫得出缺甚麼', () => {
  const fs = require('fs'), dir = path.join(__dirname, '..', 'data', 'pairs');
  // 從資料裡找出所有這樣的條件：被動、石盤和幸運技能的 power、statMultiplier，和招式的 powerIf
  const each = (x, fn) => { if (x && typeof x === 'object') { fn(x); Object.values(x).forEach(v => each(v, fn)); } };
  const check = (root, unit, who) => each(root, x => {
    const conds = [x.power, x.statMultiplier].filter(v => v && typeof v === 'object').flat().map(v => v.cond).filter(Boolean);
    for (const c of conds) assert.doesNotMatch(String(E.needText(c, unit)), /undefined/, `${who}「${x.name}」${JSON.stringify(c)}`);
    for (const pm of x.powerIf || []) assert.ok(pm.label, `${who}「${x.name}」的 powerIf 沒有 label`);
  });
  check(E.LUCKY, null, '幸運技能');
  for (const f of fs.readdirSync(dir).filter(n => n.endsWith('.js'))) {
    const pair = require(path.join(dir, f));
    check(pair, battle(pair).units[0], pair.name);
  }
  assert.strictEqual(E.needText('沒有這種條件'), undefined);
});

t('沒有生效的加成：缺甚麼要寫對誰、寫對方向', () => {
  const unit = battle(testPair({ id: 1, name: '拳', group: 'move', type: 'fighting', cat: 'phys', power: 100, target: 'opp1' }, { forms: { full: { name: '滿腹花紋' } } })).units[0];
  for (const [cond, text] of [
    ['pinch', '自己的 HP 33% 以下'], ['hpReduced', '自己的 HP 不是全滿'], ['unscathed', '自己的 HP 全滿'], ['hpAtLeastHalf', '自己的 HP 50% 以上'],
    [{ k: 'selfStatUp', stat: 'spa' }, '自己的特攻提高'], [{ k: 'targetStatDown', stat: 'def' }, '對手的防禦降低'],
    [{ k: 'selfStatusKind', kind: 'poison' }, '自己中毒'], [{ k: 'targetStatusKind', kind: 'poison' }, '對手中毒或劇毒'], [{ k: 'targetStatusKind', kind: 'burn' }, '對手灼傷'],
    [{ k: 'circle', key: 'kalos_spec' }, '卡洛斯鬥陣（特殊）'], [{ k: 'terrain', type: 'electric' }, '電氣場地'], [{ k: 'zone', type: 'steel' }, '鋼鐵領域'],
    [{ k: 'form', form: 'full' }, '滿腹花紋'], [{ k: 'usesLeft', moveId: 1, n: 2 }, '「拳」剩餘次數 2'],
    [{ k: 'not', of: 'mega' }, '不是超級進化'], [{ k: 'and', of: [{ k: 'zone', type: 'steel' }, 'mega'] }, '鋼鐵領域、超級進化'],
  ]) assert.strictEqual(E.needText(cond, unit), text);
});

t('沒有生效的加成：隨氣魄、HP、計量槽、下次威力增強變動的，和招式自己的倍率', () => {
  const move = { id: 1, name: '拳', group: 'move', type: 'fighting', cat: 'phys', power: 100, target: 'opp1',
    pinchMultiplier: 1.5, powerByStreak: { per: .2, cap: .6 }, powerByTargetStatus: { burn: .25, confusion: .25 } };
  const passives = [['氣魄', { perSyncBuff: .1, cap: .5 }], ['HP', { byOwnHp: true, value: .3 }], ['每格', { perGauge: .05 }], ['計量槽', { syncPowerFlux: true }], ['增強', { perBoost: .05, boost: 'phys' }]]
    .map(([name, pw], i) => ({ id: 10 + i, name, power: [{ scope: 'move', ...pw }] }));
  const st = battle(testPair(move, { passives }), { rules: [], config: { damageInsights: true } }), [u] = st.units, e = st.enemies.center;
  const look = () => E.calcDamage(st, u, move, 'center', { gaugeBars: 0 }).analysis.inactive.map(x => `${x.name} ${x.bonus} ${x.need}`);
  st.syncBuff = 0; u.hpPct = 10;
  assert.deepStrictEqual(look(), ['氣魄 最多 +50% 氣魄提高', 'HP 最多 +30% 自己的 HP 34% 以上', '每格 每格 +5% 有招式計量槽', '計量槽 最多 +100% 有招式計量槽',
    '增強 每階 +5% 自己的下次物理招式威力增強', '拳 ×1.2 上一次也使出這一招並成功', '拳 ×1.25 對手灼傷', '拳 ×1.25 對手混亂']);
  // 已經灼傷：再混亂是總共 ×1.5，不是再乘 1.25
  st.syncBuff = 1; u.hpPct = 100; u.upNext.phys = 1; e.status.burn = { until: Infinity, acts: Infinity };
  assert.deepStrictEqual(look(), ['每格 每格 +5% 有招式計量槽', '計量槽 最多 +100% 有招式計量槽', '拳 ×1.5 自己的 HP 33% 以下', '拳 ×1.2 上一次也使出這一招並成功', '拳 ×1.25 → ×1.5 對手混亂']);
});

t('阿爾套裝的「神話」和「制裁」：威力照說明的每一對標籤加、有上限，全隊的招式都有、拍組招式沒有；對手全體的屬性抵抗 −1', () => {
  const fs = require('fs'), dir = path.join(__dirname, '..', 'data', 'pairs');
  const half = s => Number(s.replace(/[０-９]/g, c => c.charCodeAt(0) - 0xFF10));
  const arcs = fs.readdirSync(dir).filter(f => /^\d+\.js$/.test(f)).map(f => require(path.join(dir, f))).filter(p => p.category === 'arcsuit');
  assert.ok(arcs.length >= 19);
  for (const arc of arcs) {
    // 標籤和數字都從官方說明讀，不看資料的 power
    const myth = arc.passives.find(p => /標籤的拍組越多/.test(p.desc));
    const [, tag] = myth.desc.match(/擁有(.+?)標籤/), [base, per, cap] = [/招式的威力(.+?)％/, /威力提升＋(.+?)％/, /威力最多可提升(.+?)％/].map(re => half(myth.desc.match(re)[1]));
    for (const count of [1, 2, 3]) {
      const mate = (id, tagged) => testPair({ id: 1, name: '拳', group: 'move', type: 'normal', cat: 'phys', power: 100, acc: 0, gauge: 1, target: 'opp1' }, { id, tags: tagged ? [tag] : [] });
      const pairs = { [arc.id]: arc, a: mate('a', count > 1), b: mate('b', count > 2) };
      const st = battle(arc, { pairs, team: Object.keys(pairs).sort((a, b) => b.length - a.length).map(pairId => ({ pairId, level: 150, moveLevel: 5 })) });
      const bonus = (u, move) => Object.fromEntries(E.calcDamage(st, u, move, 'center').lines)['威力加算區'].match(RegExp(`${myth.name} \\+(\\d+)%`))?.[1];
      const want = String(Math.min(cap, base + per * (count - 1)));
      for (const u of st.units) {
        assert.strictEqual(bonus(u, u.moves.find(m => m.power && m.group !== 'trainer')), want, `${arc.name}：${count} 對${tag}，${u.name}的招式`);
        assert.strictEqual(bonus(u, u.sync), undefined, `${arc.name}：${u.name}的拍組招式`);
      }
      assert.deepStrictEqual(Object.values(st.enemies).map(e => e.rebuff[arc.type]), [-1, -1, -1], arc.name);
    }
  }
});

t('石盤的實際數值（cellValue）：說明只寫「提高」「延長」的寫出多少，和引擎算的一樣', () => {
  const value = (id, name) => E.cellValue(realPair(id).grid.find(c => c.name === name));
  for (const [id, name, text] of [
    ['10357900000', '青草場地時間延長５', '持續時間 +50 秒'], ['10357900000', '青草場地時寶可夢／拍組招式↑３', '威力 +30%'],
    ['10357900000', '青草場地時招式計量槽加速２', '招式計量槽速度 +16.7%（3 對在場時）'],
    ['10357900000', '青草場地時ＨＰ回復１', ''],
  ]) assert.strictEqual(value(id, name), text, name);
  const cell = effect => E.cellValue({ effect });
  assert.deepStrictEqual([
    { power: [{ perStage: .05, cap: .3, stat: 'atk' }] }, { power: [{ byStage: [0, .17, .33, .5, .67, .84, 1], stat: 'atk' }] }, { power: [{ perGauge: .05 }] },
    { power: [{ value: .2 }], extends: [{ field: 'physDR', sec: 50 }, { field: 'specDR', sec: 50 }] }, { statusChanceMultiplier: 3 }, { critStage: [{ scope: 'sync', n: 1 }] }, undefined,
  ].map(cell), ['威力最多 +30%', '威力最多 +100%', '威力每格 +5%', '威力 +20%、持續時間 +50 秒', '成功率 ×3', '擊中要害率 +1 階', '']);
  // 計量槽：３對在場、條件成立時的速度
  const st = squad(['10357900000', '10090000000', '10090000000'], { grid: [realPair('10357900000').grid.find(c => c.name === '青草場地時招式計量槽加速２').cell] });
  const rate = terrain => { st.field.terrain = terrain; return E.gaugeRate(st); }, off = rate(null);
  assert.strictEqual((rate({ type: 'grass', until: Infinity }) / off - 1).toFixed(3), '0.167');
  // 說明已經寫了威力變成幾倍、最多提升多少的，不再寫一次
  assert.deepStrictEqual(['首次使出拍組招式時，會讓拍組招式的威力變成３倍。', '自己的能力提高得越多，我方全體拍組的招式的威力就提高得越多。（威力最多可提升３０％）', '當天氣為下雨時，會提高拍組招式的威力。']
    .map(desc => E.cellValue({ desc, effect: { power: [{ value: 2 }] } })), ['', '', '威力 +200%']);
  // 每一組：有這些欄位的格子都寫得出來
  const fs = require('fs'), dir = path.join(__dirname, '..', 'data', 'pairs');
  for (const f of fs.readdirSync(dir).filter(n => /^\d+\.js$/.test(n))) for (const c of require(path.join(dir, f)).grid) {
    const told = /威力(變成|最多可提升)[０-９]/.test(c.desc), text = E.cellValue(c);
    const has = Object.keys(c.effect || {}).some(k => (k === 'power' && !told) || /^(extends|gaugeAccel|critStage)$|ChanceMultiplier$|^accMultiplier$/.test(k));
    assert.ok(has ? /\d/.test(text) && !/NaN|undefined/.test(text) : text === '', `${f} ${c.name}：${text}`);
  }
});
