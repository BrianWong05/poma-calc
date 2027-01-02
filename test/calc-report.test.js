// node test/calc-report.test.js — 把計算寫成文字：摘要、設定差異、比較圖片的內容（calc-report.js）
const assert = require('node:assert/strict');
const test = require('node:test');
const E = require('../engine');
const M = require('../calc-model')(E);
const gyms = require('../data/gym-events');
const insights = require('../calc-insights');
const PAIRS = Object.fromEntries(['10250800000', '10116410000'].map(id => [id, require('../data/pairs/' + id)]));
const Plan = require('../calc-plan')(PAIRS, E, gyms, M, require('../pair-slot')(PAIRS), require('../data/pasio-towers'));
const { battleLabels, resultSummary, compareSummary, damageDifference, planDiff } = require('../calc-report')(Plan, PAIRS, E, gyms, M, require('../gear-model')(E, M),
  { t1: '格鬥', s1: '招式威力提升1' }, t => t.gridBudget || 70, insights, pair => pair.id + '.png', { protocol: 'https:', host: 'poma.test', pathname: '/calc/index.html' });

// 一份計算和它的結果，跟頁面給的一樣
const solve = d => {
  const data = Plan.shape(d);
  return { data, result: M.run({ mode: data.mode, challenge: data.challenge, sparringStage: data.sparring.stage, gym: gyms.forLeader(data.leader), pairs: PAIRS, team: data.team, leader: data.leader, round: data.round,
    tickets: data.tickets, cheer: data.cheer, rules: data.rules, config: data.config, foes: Plan.currentFoes(data), allies: data.allies, field: data.field, actions: data.actions }) };
};
const team = [null, { pairId: '10250800000' }, null], hit = { slot: 1, key: 'm223', target: 'center', crit: '0' };
const base = { leader: 'brock', round: 3, team, actions: [hit] };
const plan = d => ({ data: Plan.shape(d), result: null });   // 不用算的
const fmt = n => n.toLocaleString('en-US');
const diff = (a, b) => planDiff(solve({ ...base, ...a }), solve({ ...base, ...b })).map(r => [r.label, r.a, r.b]);

test('the same plan twice has no differences', () => {
  assert.deepEqual(diff({}, {}), []);
});

test('differences name the setting and both values, and swap with the plans', () => {
  const change = { team: [null, { ...team[1], level: 150 }, null], field: { weather: 'rain' }, foes: { center: { hpPct: 50 } } };
  const rows = diff({}, change);
  assert.deepEqual(rows, [['場地效果・天氣', '—', '下雨'], ['對手・中央・HP %', '—', '50'], ['我方・中央・等級', '200', '150']]);
  assert.deepEqual(diff(change, {}), rows.map(([label, a, b]) => [label, b, a]));
});

test('a value put back to its default is not a difference', () => {
  assert.deepEqual(diff({}, { foes: { center: { hpPct: 100, present: true } }, allies: [{}, { ko: false, halfHpUsed: false }] }), []);
});

test('action differences give the move, not its code, and skip what neither plan uses', () => {
  const rows = diff({}, { actions: [{ ...hit, key: 'sync', ally: 0 }] });
  assert.deepEqual(rows.map(r => r[0]), ['行動・第 1 筆・招式']);
  assert.ok(rows[0].slice(1).every(name => name && !/^m\d|^sync$/.test(name)), rows[0].join());
  assert.deepEqual(diff({}, { actions: [hit, hit] }), [['我方位置', '中央'], ['目標', '中央'], ['停用', '否'], ['招式', '爆裂拳'], ['擊中要害', '否']].map(([k, b]) => ['行動・第 2 筆・' + k, '—', b]));
});

test('differences in the battle itself and in the lucky skill are listed', () => {
  const only = (a, b) => planDiff(plan(a), plan(b)).map(r => [r.label, r.a, r.b]);
  assert.deepEqual(only({}, { cheer: true }), [['對戰・聲援', '否', '是']]);
  assert.deepEqual(only({ mode: 'tower' }, { mode: 'tower', tower: { floor: 12 } }), [['對戰・層數', '1', '12']]);
  assert.deepEqual(only({ team }, { team: [null, { ...team[1], lucky: 'ex13010603' }, null] }), [['我方・中央・幸運技能', '—', '擊中要害時威力提升３']]);
});

test('the additive +50% rule is named, not left blank', () => {
  for (const mode of [{ leader: 'gym6-fighting', round: 5, rules: ['S'] }, { mode: 'challenge', challenge: { seRule: true } }])
    assert.deepEqual(planDiff(plan(mode), plan({ ...mode, seMode: 'multiply' })), [{ label: '對戰・效果絕佳', a: '加算', b: '乘算' }]);
  // 只有一邊有這條規則：預設的加算不多列一項，選過乘算才列
  const rows = seMode => planDiff(plan({ mode: 'challenge' }), plan({ mode: 'challenge', challenge: { seRule: true }, seMode })).map(r => [r.label, r.a, r.b]);
  const rule = ['對戰・' + E.RULE_ZH.S, '否', '是'];
  assert.deepEqual(rows(), [rule]);
  assert.deepEqual(rows('multiply'), [rule, ['對戰・效果絕佳', '—', '乘算']]);
});

test('opponent settings that have no effect in this battle are not differences', () => {
  // 小剛的防禦不會下降，激鬥訓練 N 的對手不會陷入異常／妨害；其他設定照列
  const foes = { center: { def: -3, spd: -3 } }, spd = ['對手・中央・特防', '—', '-3'];
  assert.deepEqual(diff({}, { foes }), [spd]);
  assert.deepEqual(diff({}, { foes: { center: { def: 3 } } }), [['對手・中央・防禦', '—', '3']]);
  assert.deepEqual(diff({}, { actions: [{ ...hit, foes: { center: { def: -3 } } }] }), [['行動・第 1 筆・對手・中央・防禦', '—', '-3']]);   // 這一筆是指定成 0
  assert.deepEqual(diff({ leader: 'gym6-fighting' }, { leader: 'gym6-fighting', foes }), [['對手・中央・防禦', '—', '-3'], spd]);
  const status = { center: { ailment: 'burn', flinch: true, restrained: true } }, n = foes => ({ mode: 'sparring', sparring: { stage: 'n', foes } });
  assert.deepEqual(diff(n(), n(status)), [['對手・中央・禁止替換', '—', '是']]);
  assert.deepEqual(diff(n(), { ...n(), actions: [{ ...hit, foes: status }] }), [['行動・第 1 筆・對手・中央・禁止替換', '—', '是']]);
  assert.deepEqual(diff({}, { actions: [{ ...hit, foes: status }] }).map(r => r[0].split('・').at(-1)), ['異常狀態', '畏縮', '禁止替換']);
});

test('an opponent status from an old save is one difference, not one for every status it does not have', () => {
  // 很舊的存檔只有一個 status，讀進來時沒有的狀態都存成「否」
  const old = { foes: { center: { status: 'burn' } } }, burn = ['對手・中央・異常狀態', '灼傷', '—'];
  assert.deepEqual(diff(old, {}), [burn]);
  assert.deepEqual(diff({}, old), [[burn[0], '—', '灼傷']]);
  assert.deepEqual(diff({ foes: { center: { status: '' } } }, {}), []);
  const challenge = rule => ({ ...old, mode: 'challenge', challenge: { rule } });   // 只有一邊的對手不會陷入異常／妨害
  assert.deepEqual(diff(challenge(''), challenge('I')), [['對戰・規則', '—', E.RULE_ZH.I], burn]);
  // 另一邊有的狀態，這一邊的「否」照列
  assert.deepEqual(diff(old, { foes: { center: { ailment: 'burn', flinch: true } } }), [['對手・中央・畏縮', '否', '是']]);
  // 開場就有的狀態，關掉也照列
  const off = solve({ ...base, foes: { center: { flinch: false } } }), same = solve(base);
  for (const x of [off, same]) x.result.base.foes.center.status = ['flinch'];
  assert.deepEqual(planDiff(off, same), [{ label: '對手・中央・畏縮', a: '否', b: '—' }]);
});

test('a foe set as fallen before an action is a difference, except where foes have no HP limit', () => {
  const fallen = { actions: [{ ...hit, foes: { left: { fallen: true } } }] };
  assert.deepEqual(diff({}, fallen), [['行動・第 1 筆・對手・左・已倒下', '—', '是']]);
  const challenge = { mode: 'challenge', challenge: { count: 3 } };
  assert.deepEqual(diff(challenge, { ...challenge, ...fallen }), []);
  const { data, result } = solve({ ...base, ...fallen }), left = resultSummary(data, result).foes.find(f => f.pos === '左');
  assert.deepEqual([left.dealt, left.left], [0, 0]);
});

test('gear in the differences shows its name, bonuses and tags', () => {
  const wear = gear => ({ team: [null, { ...team[1], gearSet: { pick: { bracelet: gear }, conds: [] } }, null] });
  const [row] = diff({}, wear({ name: '紅手繩', move: 5, tags: ['t1'], skills: ['s1'] })).filter(r => r[2].includes('紅手繩'));
  assert.equal(row[2], '紅手繩、招式 +5%、標籤：格鬥、招式威力提升1');
});

test('battle labels for every mode', () => {
  const of = d => battleLabels(Plan.shape(d));
  assert.deepEqual(of({ mode: 'challenge', challenge: { weak: 'ice', count: 3, rule: 'T80', seRule: true } }), ['傷害挑戰', '冰弱點', '三體', E.RULE_ZH.T80, E.RULE_ZH.S]);
  assert.deepEqual(of({ mode: 'challenge' }), ['傷害挑戰', '格鬥弱點', '單體']);
  assert.deepEqual(of({ mode: 'tower', tower: { type: 'fire', floor: 12 } }), ['帕希歐塔', '火塔', '第 12 層']);
  assert.equal(of({ mode: 'sparring', sparring: { stage: 'n' } })[1], `${M.SPARRING.n.trainer}＆${M.SPARRING.n.mon}`);
  assert.deepEqual(of({ leader: 'brock', round: 3 }), ['道館對戰', '第 5 次', '小剛', '第3輪']);
  const gym6 = { leader: 'gym6-fighting', round: 5 }, start = ['道館對戰', '第 6 次（預覽）', '弱格鬥', '額外對戰 2'];
  assert.deepEqual(of(gym6), [...start, 'A・' + E.RULE_ZH.B, '3 張券・氣魄 +5']);
  assert.deepEqual(of({ ...gym6, rules: ['P'], tickets: 2 }), [...start, '自訂規則', '2 張券・氣魄 +2']);
  assert.deepEqual(of({ ...gym6, round: 3 }), [...start.slice(0, 3), '第3輪']);
});

test('the summary has the team, the opponents, the score and the page address', () => {
  const { data, result } = solve(base), sum = resultSummary(data, result);
  assert.deepEqual(sum.team.map(t => t && t.icon), [null, '10250800000.png', null]);
  assert.equal(sum.total, result.total);
  assert.equal(sum.score, result.score);
  assert.deepEqual(sum.foes.map(f => [f.pos, f.dealt, f.left]), [['左', 0, 1], ['中央', result.total, 1 - result.total / result.foes.center.maxHp], ['右', 0, 1]]);
  assert.equal(sum.footer, '傷害採最低亂數，照順序算。　poma.test/calc/');
  // 傷害挑戰：沒有分數，對手的 HP 沒有上限
  const build = { ...team[1], level: 150, moveLevel: 3, sa: 2, lucky: 'ex13010603', grid: PAIRS['10250800000'].grid.filter(c => c.energy).slice(0, 2).map(c => c.cell), gearPct: 5, gearSyncPct: 7 };
  const other = solve({ ...base, mode: 'challenge', team: [null, build, null] }), its = resultSummary(other.data, other.result);
  assert.deepEqual([its.score, its.foes.map(f => [f.pos, f.left])], [null, [['中央', null]]]);
  assert.deepEqual(its.team[1].build, ['Lv 150・招式等級 3・超覺醒 2・6★EX・EX 體系', '石盤 2 格・能量 16', '幸運技能：擊中要害時威力提升３', '裝備：招式 +5%・拍組招式 +7%']);
});

test('the summary tells what every action did', () => {
  const { data, result } = solve({ ...base, team: [{ pairId: '10116410000' }, team[1], null], actions: [hit, { ...hit, crit: '1' }, { ...hit, miss: true }, { ...hit, paused: true }, { slot: 1, foe: 'center' }, { slot: 0, key: 'm8044', target: 'center' }] });
  const steps = resultSummary(data, result).steps, me = [false, '彩豆', '10250800000.png'], dealt = i => result.steps[i].hits.center.dealt;
  assert.deepEqual(steps.map(s => [s.foe, s.actor, s.icon, s.move, s.note, s.damage]), [
    [...me, '爆裂拳', '打中央', dealt(0)],
    [...me, '爆裂拳', '打中央・擊中要害', dealt(1)],
    [...me, '爆裂拳', '打中央・沒命中', 0],
    [...me, '已停用・爆裂拳', '', 0],
    [true, '對手中央・大岩蛇', null, '狂舞揮打', '打我方全體', 0],
    [false, '小光（2023新春）', '10116410000.png', '覺醒之舞', '打中央・含追加傷害', dealt(5) + result.steps[5].extra[0].dealt],
  ]);
  assert.equal(steps.reduce((sum, s) => sum + s.damage, 0), result.total);
});

test('the comparison picture lists both plans side by side, and still works when one cannot be calculated', () => {
  const A = solve(base), B = solve({ ...base, team: [null, { ...team[1], level: 150 }, null], actions: [hit, { ...hit, key: 'm6244' }], config: { damageRoll: 'roll' } }), both = compareSummary(A, B);
  assert.deepEqual([both.a.total, both.b.total, both.a.steps, both.b.steps], [A.result.total, B.result.total, 1, 2]);
  assert.equal(both.difference, damageDifference(A.result.total, B.result.total));
  assert.deepEqual([both.changes.rows[0], both.changes.more], [['計算・傷害亂數', '最低', '逐擊抽取'], '']);
  assert.ok(both.changes.rows.some(r => r.join() === '我方・中央・等級,200,150'));
  const [first, second] = B.result.steps.map(s => Object.values(s.hits).reduce((sum, h) => sum + h.dealt, 0)), gap = first - A.result.total;
  assert.deepEqual(both.actions, { more: '', rows: [
    { n: 1, a: fmt(A.result.total) + ' 爆裂拳', b: fmt(first) + ' 爆裂拳', delta: gap, cumulative: gap },
    { n: 2, a: '—', b: fmt(second) + ' 剛強破壞之十字劈', delta: second, cumulative: gap + second }] });
  assert.match(both.footer, /^A、B 使用不同的傷害亂數設定。/);
  const broken = compareSummary(A, { data: B.data, result: null });
  assert.deepEqual([broken.b.total, broken.difference, broken.actions.rows], [null, '', []]);
  assert.deepEqual(compareSummary(A, solve({ ...base, mode: 'challenge' })).battle, ['兩個方案的對戰模式不同']);
  const many = key => solve({ ...base, actions: Array(22).fill({ ...hit, key }) }), long = compareSummary(many('m223'), many('m6244'));
  assert.deepEqual([long.changes.rows.length, long.changes.more, long.actions.rows.length, long.actions.more], [12, '…另 10 項', 20, '…另 2 筆']);
});

test('damage difference is B minus A, with small and undefined percentages spelled out', () => {
  assert.equal(damageDifference(100, 150), 'B 相較 A：+50（+50.0%）');
  assert.equal(damageDifference(200, 150), 'B 相較 A：−50（−25.0%）');
  assert.equal(damageDifference(1000, 1002), 'B 相較 A：+2（+0.2%）');
  assert.equal(damageDifference(1e6, 1e6 + 1), 'B 相較 A：+1（變化小於 0.1%）');
  assert.equal(damageDifference(0, 5), 'B 相較 A：+5');
  assert.equal(damageDifference(5, 5.2), '兩方案總傷害相同');
  assert.deepEqual([damageDifference(null, 5), damageDifference(5, null)], ['', '']);
});
