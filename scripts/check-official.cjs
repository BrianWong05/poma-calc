// node scripts/check-official.cjs <資料夾> [ID 或名字…] — 拿遊戲的資料表核對 data/pairs/<ID>.js，沒有給 ID 就核對全部。
// 新增拍組：給名字會列出 ID；給還沒有檔案的 ID，會寫好新檔（資料表裡的能力值、招式、被動、石盤、主題技能和官方說明，加上別的拍組寫過的編碼），再列出還要做的事。
// 資料夾裡沒有的資料表會先從 brybry 下載，全部約 38 MB。
// 真的要和資料表不同時，把原因寫進 notes：招式被常駐被動改掉的欄位寫「屬性（對象、必中、計量槽）照被動「名稱」改寫」，其他的寫明「資料表」是什麼；另外處理的招式和被動寫出編號。
const fs = require('fs');
const path = require('path');
const E = require('../engine.js');
const dir = path.join(__dirname, '..', 'data', 'pairs'), order = path.join(dir, 'order.json');
const [folder, ...ids] = process.argv.slice(2);

const DATA = 'Trainer TrainerBase TrainerExRole TrainerSpecialAwaking Schedule Scout ScoutPickup Monster MonsterBase MonsterVariation Move Ability AbilityPanel AbilityReleaseCondition'
  + ' PotentialItem PotentialLot TeamSkill TeamSkillEffect TeamSkillGrowth MoveAndPassiveSkillDigit PassiveSkillChild PassiveSkillElement PassiveSkillExtra PassiveSkillPiece';
const TEXT = 'trainer_name trainer_verbose_name monster_name team_skill_tag tag_name_with_prepositions move_name move_description move_description_parts'
  + ' passive_skill_name passive_skill_name_parts passive_skill_description passive_skill_description_parts';
let made = Infinity;
async function table(name, url) {
  const file = path.join(folder, path.basename(url));
  if (!fs.existsSync(file)) {
    const r = await fetch('https://pokemon.brybry.ch/masters/data/' + url);
    if (!r.ok) throw Error(`${r.url} 下載失敗（${r.status}）`);
    fs.writeFileSync(file, await r.text());
  }
  made = Math.min(made, fs.statSync(file).mtimeMs);
  const json = JSON.parse(fs.readFileSync(file, 'utf8'));
  return [name, json.entries || json];
}
const by = (rows, key) => Object.fromEntries(rows.map(r => [r[key], r]));
const all = (rows, key) => rows.reduce((out, r) => { (out[r[key]] ??= []).push(r); return out; }, {});
const some = list => [...new Set(list.map(Number).filter(n => n > 0))];   // 0 和 -1 是沒有
const each = (rows, name, n) => some([].concat(rows).flatMap(r => Array.from({ length: n }, (_, i) => r[name.replace('#', i + 1)])));

const TYPE = { ...[null, ...Object.keys(E.TYPE_ZH).slice(0, 18)], 99: 'stellar' }, STAT = ['hp', 'atk', 'def', 'spa', 'spd', 'spe'], STAT_ZH = ['HP', '攻擊', '防禦', '特攻', '特防', '速度'];
const GROUP = { Buddy: 'buddy', Sync: 'sync', Unity: 'sync', Maxmove: 'max' }, CAT = { Physical: 'phys', Special: 'spec', Status: 'status' };
const TARGET = { OpponentSingle: 'opp1', OpponentAll: 'oppAll', OpponentField: 'oppField', Self: 'self', AllySingle: 'ally1', AllyAll: 'allyAll', AllyField: 'allyField', EntireField: 'field' };
const CHANGED = { type: '屬性', target: '對象', acc: '必中', gauge: '計量槽' };   // 常駐被動會改掉的招式欄位，notes 裡怎麼稱呼

// 威力加成的 %：說明裡沒有寫，在 PassiveSkillElement，每種 elementType 寫在不同的欄
const PERCENT = {
  1006: r => [r.param3 - 100], 1035: r => [r.param2 / 10 - 100], 1048: r => [r.param1 / 1.5 - 100], 1084: r => [r.param2 / 10], 1174: r => [r.param1 / 1.5 - 100],
  1119: r => [Math.abs(r.param5) / 10, r.param6 / 10 - 100], 1126: r => [r.param2 - 100, r.param3 - 100, r.param4 - 100], 1176: r => [Math.abs(r.param5) / 10, r.param6 / 10 - 100],
  ...Object.fromEntries([1128, 1148, 1150, 1159, 1162, 1163, 1168, 1169].map(t => [t, r => [r.param5 - 100]])),
};
// 其他說明裡沒有寫的數字：elementType: [欄位, 怎麼算]
const NUMBER = {
  1014: ['statusChanceMultiplier statDropChanceMultiplier statUpChanceMultiplier', r => r.param3 / 100], 1045: ['burnResist paralysisResist', r => r.param2 / 100], 1047: ['critStage', r => r.param2],
  1080: ['dropResist', r => -r.param3 / 10], 1085: ['gaugeAccel', r => (r.param1 - 100) / 25], 1087: ['accMultiplier', r => r.param3 / 100],
  1130: ['extends', r => r.param4], 1178: ['damageMultiplier', r => 1 + r.param2 / 100],
};
const numbers = v => typeof v === 'number' ? [v] : Object.entries(v || {}).flatMap(([k, x]) => k === 'cond' || k === 'moveId' || typeof x === 'string' ? [] : numbers(x));
// 觸發時機：事件 → 資料表的那一段要是什麼樣子。at 是 PassiveSkillPiece 的 triggerTiming，has 是同一段 PassiveSkillElement 的 elementType
const at = (...t) => b => b.at.some(x => t.includes(x)), after = (...codes) => b => b.at.includes(42) && codes.some(c => b.has[c]), or = (...l) => b => l.some(f => f(b));
const named = or(after(34, 182), at(10, 14, 47, 58));   // 使出指定的招式、擊中要害時、給予狀態時、解除等待時：哪一種招式都可能
// 自己使出招式後：elementType 8 的 param2 是 1 寶可夢招式、2 訓練家招式、-1 都算；triggerOnFailure 是失敗也算
const own = (who, fail) => b => (after(8)(b) ? b.has[8].some(r => who.includes(r.param2)) : named(b) || at(40)(b) && b.has[66]) && b.fail !== fail;
const EVENT = {
  battleStart: at(8, 63, 64), onTera: at(63), beforeFaint: at(13), allyStatUp: at(15), protectGuard: at(51), beforeSync: at(40), ownStatDrop: or(at(11), after(127)), beforeMove: or(at(59), after(8)),
  ...Object.fromEntries('firstPinch firstHalfHp crossHalfHp hpDrop teamPinch afterKO allyFainted otherFainted'.split(' ').map(on => [on, or(at(9), after(13))])),
  afterSync: or(after(114), named, b => at(40)(b) && b.has[58]), afterMax: or(after(144), named), teamSync: after(169), teamMax: after(169), teamAttackHit: after(202), teamHit: after(192),
  hitByMove: or(after(62), at(49)), hitBySync: after(200), foeMiss: after(10), ownMiss: after(10), firstDepleteMove: after(184, 193), charge: after(164), boostReached: after(195),
  afterAttackHit: own([1, -1], 1), afterMoveAtFoe: own([1], 0), afterTrainer: own([2, -1]), afterMove: or(own([1, -1], 0), at(47)), 'afterMove requireHit': own([1, -1], 1), afterMoveOrTrainer: own([-1], 0), 'afterMoveOrTrainer requireHit': own([-1], 1),
};
// 觸發後的效果，拿來和別的拍組比：機率、條件不看，對象只分自己、我方、對手
const effects = s => (s.triggers || []).flatMap(t => t.do).flatMap(function flat(e) { return e.op === 'spendUse' ? e.effects.flatMap(flat) : e.op === 'randomOne' ? e.of.flat().flatMap(flat) : [e]; });
const sign = e => JSON.stringify([e.op, e.stat || e.randomStat, e.n, e.percent, e.cat, e.kind || e.kinds, e.key, e.type, /^(hitTargets|moveTargets|opps)$/.test(e.who) ? 'foe' : e.who && e.who !== 'self' ? 'ally' : '']);
// 一個 power 項目用到的 %
const percent = p => (p.byStage ? p.byStage.slice(1) : p.perTag ? [0, 1, 2].map(n => Math.min(p.cap || 9, p.value + p.perTag * n)) : p.byOwnHp ? [p.value, p.value / 2, p.value / 4]
  : [p.value || p.perStage || p.perTotalStage || p.perSyncBuff || p.perGauge, p.cap].filter(Boolean)).map(v => v * 100);

async function main() {
  const T = Object.fromEntries(await Promise.all([...DATA.split(' ').map(n => table(n, `proto/${n}.json`)), ...TEXT.split(' ').map(n => table(n, `lsd/${n}_zh-TW.json`))]));
  if (Date.now() - made > 864e5) console.error(`資料表是 ${new Date(made).toISOString().slice(0, 10)} 下載的：遊戲之後更新過的話，換一個空的資料夾才有新的內容`);
  const trainers = by(T.Trainer, 'trainerId'), trainerBase = by(T.TrainerBase, 'id'), exRole = by(T.TrainerExRole, 'trainerId'), awaking = by(T.TrainerSpecialAwaking, 'trainerId');
  const schedule = by(T.Schedule, 'scheduleId'), scouts = by(T.Scout, 'scoutId'), pickup = all(T.ScoutPickup, 'trainerId'), items = all(T.PotentialItem, 'trainerId'), lots = all(T.PotentialLot, 'potentialLotId');
  const monsters = by(T.Monster, 'monsterId'), monsterBase = by(T.MonsterBase, 'monsterBaseId'), variations = all(T.MonsterVariation, 'monsterId'), moves = by(T.Move, 'moveId');
  const panel = all(T.AbilityPanel, 'trainerId'), abilities = by(T.Ability, 'abilityId'), unlock = by(T.AbilityReleaseCondition, 'conditionId');
  const digits = by(T.MoveAndPassiveSkillDigit, 'id'), children = by(T.PassiveSkillChild, 'passiveSkillId'), elements = all(T.PassiveSkillElement, 'passiveId'), extra = by(T.PassiveSkillExtra, 'passiveId'), pieces = all(T.PassiveSkillPiece, 'passiveId');
  const common = new Set(Object.values(E.LUCKY).map(l => l?.id));   // 引擎的通用幸運技能，專屬清單寫不寫都一樣

  // 官方說明是模板：[Digit…] 和 ReferencedMessageTag 填這個技能的第 Idx 個數值，其他的 [Name:…] 是另一段文字
  function fill(text = '', id, parts) {
    const value = n => digits[id]?.[`param${2 * (n || 0) + 2}`];
    const next = text.replace(/\[(?:Digit:\w+|Name:(\w+))\s*(?:Idx="(p?\d+)")?\s*\]/g, (_, name, n) => !name ? value(n) : name === 'PassiveSkillNameDigit' ? id % 10
      : name === 'ReferencedMessageTag' ? T.tag_name_with_prepositions[value(n)] : { PassiveSkillNameParts: T.passive_skill_name_parts, PassiveSkillId: T.passive_skill_name, MoveId: T.move_name }[name]?.[n] ?? parts[n]);
    return next === text ? text.replace(/\n|per_/g, '').replace(/\d/g, d => '０１２３４５６７８９'[d]) : fill(next, id, parts);
  }
  const skill = id => ({ id, name: fill(T.passive_skill_name[id], id), desc: fill(T.passive_skill_description[id], id, T.passive_skill_description_parts) });
  const parts = id => [id, ...(children[id]?.passiveSkillChildIds || []).flatMap(i => parts(+i))], rows = id => parts(id).flatMap(i => elements[i] || []);   // 組合技能的內容在子技能
  const blocks = id => parts(id).flatMap(i => (pieces[i] || []).map(p => ({ at: [1, 2, 3, 4].map(n => p['triggerTiming' + n]), fail: p.triggerOnFailure, once: extra[i]?.u3, has: all((elements[i] || []).filter(r => r.pieceIndex === p.pieceIndex), 'elementType') })));
  const hidden = id => [...new Set(rows(id).filter(r => r.elementType === 1090).map(r => r.param1))];   // 每個效果是一個隱藏招式
  const cells = id => Object.values(all(panel[id] || [], 'cellId')).map(l => l.reduce((a, b) => b.version > a.version ? b : a));   // 每格只看最新的版本
  // 已經收錄的拍組。同一個技能、同一個隱藏招式，每一組的寫法都一樣
  const pairs = fs.readdirSync(dir).filter(f => /^\d+\.js$/.test(f)).map(f => require(path.join(dir, f)));
  const skillsOf = p => {
    const passive = Object.fromEntries(cells(p.id).map(c => [c.cellId % 2 ** 32, abilities[c.abilityId].passiveId]));   // 有些檔的 cell 只留後 32 位元
    return [...p.passives, p.saPassive, ...Object.values(p.forms || {}).flatMap(f => Object.values(f.passives || {})), ...p.luckyExclusive, ...p.grid.filter(c => c.effect).map(c => ({ ...c.effect, id: passive[c.cell % 2 ** 32], name: c.name, bound: c.moveId }))].filter(Boolean);
  };
  const movesOf = p => [...p.moves, ...(p.formMoves || []), ...(p.learnable || []), p.sync, ...Object.values(p.forms || {}).map(f => f.sync), p.max, ...(p.otherMax || []), p.teraMove, p.followUpMove].filter(Boolean);
  const told = {};
  for (const p of pairs) for (const s of skillsOf(p)) if (s.triggers && hidden(s.id).length === 1) (told[hidden(s.id)[0]] ??= []).push({ p, s, signs: effects(s).map(sign) });
  const isOnce = b => b.once || b.has[154] || b.has[173], once = id => blocks(id).some(b => isOnce(b) && !b.at.includes(8));   // 整場只發動一次（154 是最多幾次，173 是每個對手一次）；上場時（8）本來就只有一次
  // 直接改招式威力的倍率：moveOverrideParams 每 6 個一組，[對象, 招式, 1 是倍率, 威力 %, …]
  const override = id => parts(id).flatMap(i => extra[i]?.moveOverrideParams || []).filter((n, i, l) => i % 6 === 3 && l[i - 1] === 1 && n !== 100);
  function move(id) {
    const m = moves[id];
    return { id, name: fill(T.move_name[id], id), desc: fill(T.move_description[id], id, T.move_description_parts), group: m.user === 'Trainer' ? 'trainer' : GROUP[m.group] || (m.u3 === 2 ? 'item' : 'move'),
      type: TYPE[m.type], cat: CAT[m.category], power: m.power, acc: m.accuracy, gauge: m.gaugeDrain, uses: m.uses, target: TARGET[m.target] };
  }
  function tile(c) {
    const { type, moveId, value, passiveId } = abilities[c.abilityId], own = moveId ? { moveId } : {}, title = moveId ? T.move_name[moveId].replace(/\n/g, '') + '：' : '';
    const level = c.conditionIds.map(i => unlock[i]).find(r => r.type === 6 || r.type === 7)?.parameter;   // 要招式等級幾才能開
    const at = { cell: +c.cellId, x: c.x, y: c.y, z: c.z, energy: c.energyCost, orbs: c.orbCost, moveLevel: level || 1 };
    if (type < 7) return { ...at, name: `${STAT_ZH[type - 1]}+${value}`, kind: 'stat', stat: STAT[type - 1], value };
    if (type === 9) return { ...at, name: `${title}威力+${value}`, kind: 'power', ...own, value };
    if (type === 10) return { ...at, name: `${title}命中率+${value}`, kind: 'accuracy', ...own, value };
    if (type === 11) return { ...at, name: title + '學習招式', kind: 'learn', ...own };
    const { id, name, desc } = skill(passiveId);
    return { ...at, name: title + name, kind: 'passive', ...own, effect: { id }, encoded: false, desc };
  }
  function theme(id) {
    const out = { tag: T.team_skill_tag[T.TeamSkill.find(r => +r.teamSkillId === id && r.teamSkillPropNum === 1).teamSkillPropValue] };
    for (const r of T.TeamSkillEffect.filter(r => +r.teamSkillId === id)) {
      const effect = +r.teamSkillEffectId, growth = T.TeamSkillGrowth.find(g => +g.teamSkillGrowthId === +r.teamSkillGrowthId && g.teamSkillLevel === 4);   // 2.59.0 起主題技能都是等級 4
      out[{ 40010001: 'hp', 40040001: 'spe' }[effect] || 'atk'] = growth.teamSkillStatGrowth;
      if (effect > 40020000 && effect < 40030000) out.type = TYPE[effect % 100];   // 只在使出這個屬性的攻擊時
    }
    return out;
  }
  function category(t, tags) {   // 用對戰點數換的★5 要自己改成 bpMaster，資料表分不出來
    const fair = kind => (pickup[t.trainerId] || []).some(r => String((scouts[r.scoutId]?.includePairTypes || []).filter(k => k !== 'PokeFair')) === kind);   // 有只加了這一種的精選搜尋
    return { 1: { 4: 'gym', 5: 'academy' }[t.scoutMethod] || 'regular', 2: tags.includes('阿爾套裝') ? 'arcsuit' : fair('MasterFair') ? 'master' : 'pokefair',
      3: 'seasonal', 4: 'special', 5: 'variety', 6: 'mix', 7: fair('EXMasterFair') ? 'masterEx' : 'pokefairEx' }[t.exclusivity];
  }
  const trainer = t => (T.trainer_verbose_name[t.trainerId] || T.trainer_name[trainerBase[t.trainerBaseId]?.trainerNameId] || '').replace(/\n/g, ''), pokemon = t => T.monster_name[monsterBase[monsters[t.monsterId]?.monsterBaseId]?.monsterNameId];
  // 資料表裡的拍組，照 data/pairs/<ID>.js 的格式。moves、passives 包括換型態後才有的，要自己分開
  function official(id) {
    const t = trainers[id], monster = monsters[t.monsterId], base = monsterBase[monster.monsterBaseId], forms = variations[t.monsterId] || [], mega = forms.find(v => v.form === 1);
    const start = +schedule[t.scheduleId]?.startDate, who = trainer(t), mon = pokemon(t);
    const themeSkills = each(t, 'teamSkill#Id', 5).map(theme), tags = themeSkills.map(s => s.tag);
    return {
      id, releaseDate: start ? new Date(start * 1000).toISOString().slice(0, 10) : null, name: `${who}＆${mon}`, short: who, mon, type: TYPE[t.type], weak: TYPE[t.weakness],
      role: E.ROLE[t.role], rarity: t.rarity, exRole: E.ROLE[exRole[id]?.role] || null, category: category(t, tags), tags, themeSkills,
      scales: forms.filter(v => v !== mega).map(v => STAT.slice(1).map(k => v[k + 'Scale']).join('/')).filter(s => s !== '100/100/100/100/100'),   // 換型態後的能力值倍率：攻擊/防禦/特攻/特防/速度
      stats: Object.fromEntries(STAT.map(k => [k, monster[k + 'Values']])), ...mega && { megaScale: Object.fromEntries(STAT.slice(1).map(k => [k, mega[k + 'Scale']])) },
      moves: each([t, ...forms], 'move#Id', 4).map(move), sync: some([monster, ...forms].map(v => v.syncMoveId)).map(move), max: each(forms, 'moveDynamax#Id', 4).map(move), teraMove: some(forms.map(v => v.terastalMoveId)).map(move),
      passives: some([...each([t, ...forms], 'passive#Id', 5), base.formPassiveId]).map(skill), saPassive: awaking[id] ? skill(+awaking[id].passiveSkillId) : null,
      grid: cells(id).map(tile),
      luckyExclusive: some((items[id] || []).flatMap(i => lots[i.potentialLotId]).map(l => l.potentialId)).filter(i => !common.has(i)).map(skill),
    };
  }

  // 新拍組：寫好檔案，別的拍組寫過的技能和招式照抄最多組用的編碼，再列出還要做的事
  function create(id) {
    const o = official(id), votes = {}, todo = [], kind = to => to ? moves[to].u3 + (moves[to].category === 'Status') : '';   // 綁定的石盤：綁攻擊、變化招式和訓練家招式（道具類）的觸發時機不同
    const vote = (key, { key: _, name, desc, notes, bound, ...rest }) => {
      const code = JSON.stringify(rest, (k, v) => k === 'moveId' && v === bound ? 'bound' : v), l = votes[key] ??= {};
      l[code] = (l[code] || 0) + 1;
    };
    for (const p of pairs) { for (const s of skillsOf(p)) vote(`${s.id} ${kind(s.bound)}`, s); for (const m of movesOf(p)) vote(m.id, m); }
    const copy = (x, to) => {
      const [best] = Object.entries(votes[x.group ? x.id : `${x.id} ${kind(to)}`] || {}).sort((a, b) => b[1] - a[1]), open = x.desc.match(/【開放條件】(.*?)【封印條件】/)?.[1];
      if (!best) todo.push(`${x.id}「${x.name}」${x.desc}`);
      return { ...best ? JSON.parse(best[0], (k, v) => v === 'bound' ? to : v) : open && { requiresLabel: open }, ...x };
    };
    const list = l => l.map(x => copy(x)), [max = null, ...otherMax] = list(o.max), [teraMove] = list(o.teraMove), [sync] = list(o.sync), learnable = list(o.grid.filter(c => c.kind === 'learn').map(c => move(c.moveId)));
    const pair = { ...o, scales: undefined, moves: list(o.moves), learnable: learnable.length ? learnable : undefined, sync, max, otherMax: otherMax.length ? otherMax : undefined, teraMove, passives: list(o.passives), saPassive: o.saPassive && copy(o.saPassive),
      luckyExclusive: list(o.luckyExclusive).map(s => ({ key: 'ex' + s.id, ...s })), notes: [],
      grid: o.grid.map(c => {
        if (c.kind !== 'passive') return c;
        const { name, desc, ...effect } = copy({ ...c.effect, name: c.name, desc: c.desc }, c.moveId);
        return { ...c, effect, encoded: Object.keys(effect).some(k => k !== 'id' && k !== 'notCounted') };
      }) };
    const rows = v => Array.isArray(v) && v[0]?.name ? `[\n${v.map(x => `      ${JSON.stringify(x)},\n`).join('')}    ]` : JSON.stringify(v);   // 招式、被動、石盤一行一個
    fs.writeFileSync(path.join(dir, id + '.js'), `/* ${o.name} — 來源：brybry 遊戲資料表（trainerId ${id}）；格式見 test/pairs-format.test.js */\n(function (root) {\n  const PAIR = {\n${
      Object.entries(pair).filter(([, v]) => v !== undefined).map(([k, v]) => `    ${k}: ${rows(v)},\n`).join('')}  };\n  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;\n  if (typeof module === 'object' && module.exports) module.exports = PAIR;\n})(typeof self !== 'undefined' ? self : this);\n`);
    fs.writeFileSync(order, JSON.stringify([...JSON.parse(fs.readFileSync(order, 'utf8')), id], null, 2) + '\n');
    const base = [...each(trainers[id], 'move#Id', 4), ...each(trainers[id], 'passive#Id', 5)], later = [...o.moves, ...o.passives].filter(x => !base.includes(x.id));
    console.log(`寫好了 data/pairs/${id}.js，編碼照抄別的拍組寫過的，也加進了 order.json。接下來：\n${[
      todo.length && `別的拍組沒有寫過，照說明編碼（引擎不算的部分，被動寫進 notCounted，招式和石盤寫進 notes）：\n  ${[...new Set(todo)].join('\n  ')}`,
      later.length && `換型態後才有的要分開寫：${later.map(x => x.name).join('、')}`,
      o.scales.length && `換型態後的能力值倍率（攻擊/防禦/特攻/特防/速度）寫在 forms 那個型態的 scale：${o.scales.join('、')}`,
      !o.releaseDate && 'releaseDate 資料表沒有：用 PoMaTools 的 meta._startDate（UTC 日期）或遊戲的公告',
      o.category === 'regular' && o.rarity === 5 && '用對戰點數換的拍組，category 改成 bpMaster（資料表分不出來）',
      `頭像放在 data/pokemon/${id}.png，執行 node scripts/build-pairs.cjs`, `再執行 node --test test/*.test.js 和這個腳本，直到都沒有問題；最後在傷害計算器對照一次遊戲裡的傷害`,
    ].filter(Boolean).map(l => `- ${l}`).join('\n')}`);
  }

  // 數字的全形半形、官方說明換行留下的空格、欄位的順序都不算不同
  const plain = x => typeof x === 'string' ? x.replace(/[０-９]/g, d => String.fromCharCode(d.charCodeAt(0) - 0xfee0)).replace(/\s/g, '') : Array.isArray(x) ? x.map(plain)
    : x && typeof x === 'object' ? Object.fromEntries(Object.keys(x).sort().map(k => [k, plain(x[k])])) : x ?? null;
  const same = (a, b) => JSON.stringify(plain(a)) === JSON.stringify(plain(b));
  // 組合技能要有子技能單獨出現時都寫的東西（觸發的效果、威力加成另外比）
  const facts = s => Object.entries(s).filter(([k]) => !/^(id|key|name|desc|notes|notCounted|moveId|bound|triggers|power|cond|teamOnce|restoreFirstBuddy)$/.test(k)).flatMap(([k, v]) => [].concat(v).map(x => `${k} ${JSON.stringify(plain(x), (n, y) => n === 'moveId' || n === 'label' ? undefined : y)}`));
  const alone = {};
  for (const p of pairs) for (const s of skillsOf(p)) { const f = facts(s); alone[s.id] = alone[s.id]?.filter(x => f.includes(x)) || f; }
  // 說明裡看不到、只有資料表才有的：威力加成、NUMBER、招式威力倍率、整場發動幾次
  function checkSkill(s, say, id) {
    if (/資料表/.test(s.notes)) return;
    const its = rows(s.id).flatMap(r => PERCENT[r.elementType]?.(r) || []), off = [].concat(s.power || []).flatMap(percent).filter(v => !its.some(n => Math.abs(n - v) < 1));
    const list = `資料表（PassiveSkillElement）是 ${[...new Set(its)].join('、') || '沒有加成'}`, times = override(s.id), limits = t => t.first || t.maxTimes || t.firstMoveUse || t.firstForTrigger || t.oncePerTarget, limited = s.triggers?.some(limits);
    if (off.length) say(`${s.name} 的威力加成 ${off.join('、')} %，${list}`);
    if (its.length && !s.power && !s.powerMultiplier && !/威力/.test(s.notCounted)) say(`${s.name} 沒有寫威力加成，${list}；引擎不能算的，被動寫進 notCounted，石盤在 notes 寫明資料表的數字`);
    if (times.length ? !same(s.powerMultiplier?.value * 100, times[0]) : s.powerMultiplier) say(`${s.name} 的 powerMultiplier 是 ${s.powerMultiplier?.value}，資料表（PassiveSkillExtra）是 ${times.join('、') || '沒有'} %`);
    if (limited && !once(s.id)) say(`${s.name} 限制了次數（first、maxTimes 等），資料表沒有限制`);
    if (once(s.id) && s.triggers?.length && !limited && !s.teamOnce && !/挺住/.test(s.notCounted) && !s.triggers.some(t => /^(battleStart|first|onTera|afterMax)/.test(t.on))) say(`${s.name} 在資料表一場只發動一次，要寫 firstForTrigger（首次使出拍組招式是 first）或 maxTimes；沒有編碼的那一段才有限制，就寫 notCounted`);
    const bs = blocks(s.id), fits = on => bs.some(EVENT[on] || at(5)), event = t => t.on + (t.requireHit && EVENT[`${t.on} requireHit`] ? ' requireHit' : '');   // 其他事件都是 selfSet…、teamSet…：使場地效果生效時
    for (const t of s.triggers || []) if (!fits(event(t))) say(`${s.name} 的觸發時機 ${t.on}${t.requireHit ? ' requireHit' : ''}，資料表（PassiveSkillPiece）是 ${Object.keys(EVENT).filter(fits).join('、') || 'selfSet…、teamSet…'}`);
    for (const t of s.triggers || []) {   // 每一段各有自己的限制：時機一樣的那幾段都是整場一次，這個 trigger 就要有限制
      const its = bs.filter(EVENT[event(t)] || at(5));
      if (its.length && its.every(isOnce) && !s.teamOnce && !/^(battleStart|first|onTera|afterMax)/.test(t.on) && !limits(t)) say(`${s.name} 的 ${t.on} 在資料表一場只發動一次，要寫 firstForTrigger（首次使出拍組招式是 first）或 maxTimes`);
    }
    if (s.triggers && bs.some(b => b.has[158]) !== effects(s).some(e => e.perHit)) say(`${s.name} 的效果${bs.some(b => b.has[158]) ? '要寫' : '不是'}每次攻擊命中都判定（perHit）：資料表${bs.some(b => b.has[158]) ? '有' : '沒有'} elementType 158`);
    if (s.triggers && !s.notCounted && !effects(s).some(e => e.perTag || e.type === 'weak')) {   // 這兩種一個效果就是資料表的好幾個
      const mine = effects(s).map(sign), may = new Set();
      let unknown = 0;
      for (const k of hidden(s.id)) {
        const others = (told[k] || []).filter(o => o.p.id !== id);
        if (!others.length) unknown++; else if (!others.some(o => o.signs.every(x => mine.includes(x)))) say(`${s.name} 少了效果 ${JSON.stringify(others[0].s.triggers[0].do)}（資料表的隱藏招式 ${k}，見 ${others[0].p.id}「${others[0].s.name}」）`);
        others.forEach(o => o.signs.forEach(x => may.add(x)));
      }
      const extra = effects(s).filter(e => !may.has(sign(e)) && !rows(s.id).some(r => r.elementType === { syncBuff: 1154, status: 1112, tera: 1101, form: 1009 }[e.op]));   // 這幾種不是隱藏招式
      if (unknown ? !extra.length : hidden(s.id).length && extra.length) say(`${s.name} ${unknown ? `少了效果：資料表還有 ${unknown} 個別的拍組沒有的` : `多了資料表沒有的效果 ${JSON.stringify(extra)}`}`);
    }
    const odds = rows(s.id).filter(r => r.elementType === 3 && r.param1 < 100).length;   // 一列代碼 3 擲一次
    for (const t of s.triggers || []) {
      const lucky = t.do.filter(e => e.chance < 1), n = lucky.filter(e => !e.sameRoll).length;
      if (odds && lucky.length > 1 && n !== odds) say(`${s.name} 的 ${lucky.length} 個效果擲 ${n} 次機率，資料表（PassiveSkillElement 3）是 ${odds} 次：和前一個一起發生的效果要寫 sameRoll`);
    }
    for (const e of effects(s)) if (e.op === 'extraDamage' && !hidden(s.id).some(k => ['type', 'cat', 'power'].every(f => move(k)[f] === e[f]))) say(`${s.name} 的追加傷害 ${e.type} ${e.cat} 威力 ${e.power} 和資料表的隱藏招式 ${hidden(s.id).join('、')} 不同（Move 的 type、category、power，威力是招式等級 1 的）`);
    for (const [code, [fields, value]] of Object.entries(NUMBER)) {
      const its = rows(s.id).filter(r => r.elementType === +code).map(value), mine = fields.split(' ').flatMap(k => k === 'burnResist' && s.ignoreBurn ? 1 : numbers(s[k]));
      if (mine.some(v => !its.some(n => Math.abs(n - v) < 0.01)) || its.length && !mine.length && !s.notCounted && !/未編碼|未模擬/.test(s.notes)) say(`${s.name} 的 ${fields.replace(/ /g, '／')} 是 ${mine.join('、') || '沒有寫'}，資料表（PassiveSkillElement ${code}）是 ${[...new Set(its)].join('、') || '沒有'}`);
    }
  }
  function check(p) {
    const o = official(p.id), bad = [], say = s => bad.push(`${p.id} ${p.short}：${s}`);
    let notes = '';
    JSON.stringify(p, (k, v) => { if (k === 'notes') notes += v; return v; });
    const compare = (at, mine, its, keys) => keys.split(' ').forEach(k => { if (!same(mine[k], its[k])) say(`${at}${k} 是 ${JSON.stringify(mine[k])}，資料表是 ${JSON.stringify(its[k])}`); });
    const match = (what, mine, its, ok) => {   // 用 id 對起來，兩邊要剛好一樣
      const left = new Map(mine.map(x => [x.id, x]));
      for (const x of its) if (left.has(x.id)) { ok(left.get(x.id), x); left.delete(x.id); } else if (!RegExp(`\\b${x.id}\\b`).test(notes)) say(`少了${what} ${x.id}「${x.name}」${x.desc || ''}${what === '石盤' ? '（接在 grid 最後面：隊伍代碼和 PoMaTools 連結用順序認格子）' : ''}`);
      for (const x of left.values()) say(`資料表沒有${what} ${x.id}「${x.name}」`);
    };
    const forms = Object.values(p.forms || {}), skills = [...p.passives, p.saPassive, ...forms.flatMap(f => Object.values(f.passives || {}))].filter(Boolean), lucky = p.luckyExclusive.filter(s => !common.has(s.id));
    const names = [...skills, ...p.luckyExclusive, ...p.grid].map(s => `被動「${s.name}」`), key = c => ({ ...c, id: c.cell % 2 ** 32, moveLevel: c.moveLevel || 1 });   // 有些檔的 cell 只留後 32 位元

    compare('', p, o, `${o.releaseDate ? 'releaseDate ' : ''}type weak role rarity exRole tags themeSkills stats megaScale`);
    const [who, mon] = p.name.split('＆');
    if (!same(mon.replace(/（.+）$/, ''), o.mon.replace(/（.+）$/, '')) || T.trainer_verbose_name[p.id] && !same(who, o.short)) say(`name 是「${p.name}」，資料表是「${o.name}」`);
    if (o.category !== (p.category === 'bpMaster' ? 'regular' : p.category)) say(`category 是 ${p.category}，資料表是 ${o.category}`);
    match('招式', movesOf(p).flatMap(m => m.overrideIf?.set.id ? [m, { ...m, ...m.overrideIf.set }] : [m]), [...o.moves, ...o.grid.filter(c => c.kind === 'learn').map(c => move(c.moveId)), ...o.sync, ...o.max, ...o.teraMove], (m, x) => {
      const told = names.some(n => m.notes?.includes(n)), free = k => /資料表/.test(m.notes) || told && m.notes.includes(CHANGED[k]);
      compare(`${m.name} 的 `, m, x, ['name', 'desc', ...['group', 'type', 'cat', 'power', 'acc', 'gauge', 'uses', 'target'].filter(k => !free(k))].join(' '));
    });
    match('被動', skills, [...o.passives, o.saPassive].filter(Boolean), (s, x) => compare(`${s.name} 的 `, s, x, 'name desc'));
    match('專屬幸運技能', lucky, o.luckyExclusive, (s, x) => compare(`${s.name} 的 `, s, x, 'name desc'));
    match('石盤', p.grid.map(key), o.grid.map(key), (c, x) => compare(`石盤 ${c.cell}「${c.name}」的 `, c, x, 'x y z name energy orbs moveLevel kind stat value moveId desc'));
    for (const s of o.scales) if (!forms.some(f => f.scale && STAT.slice(1).map(k => f.scale[k]).join('/') === s)) say(`forms 沒有一個型態的 scale 是 ${s}（攻擊/防禦/特攻/特防/速度，資料表是 MonsterVariation）`);
    for (const s of skillsOf(p)) checkSkill(s, say, p.id);
    for (const s of skillsOf(p)) if (!movesOf(p).some(m => m.notes?.includes(`被動「${s.name}」`))) for (const f of parts(s.id).slice(1).flatMap(i => alone[i] || [])) if (!facts(s).includes(f)) say(`${s.name} 少了 ${f}：它的子技能（PassiveSkillChild）單獨出現時都這樣寫`);
    return bad;
  }

  const list = ids.length ? ids : JSON.parse(fs.readFileSync(order, 'utf8')), bad = [];
  for (const id of list) {
    if (!/^\d+$/.test(id)) for (const t of T.Trainer.filter(t => panel[t.trainerId] && `${trainer(t)}＆${pokemon(t)}`.includes(id))) console.log(t.trainerId, `${trainer(t)}＆${pokemon(t)}`);
    else if (!trainers[id]) bad.push(`${id}：資料表裡沒有這個拍組`);
    else if (fs.existsSync(path.join(dir, id + '.js'))) bad.push(...check(require(path.join(dir, id + '.js'))));
    else create(id);
  }
  if (!ids.length) for (const l of Object.values(E.LUCKY)) if (l?.id) {   // 引擎的通用幸運技能
    const x = skill(l.id), say = s => bad.push(`engine.js LUCKY ${l.key}：${s}`);
    if (!same(l.name.replace(/（[^（]+）$/, ''), x.name) || l.desc && !same(l.desc, x.desc)) say(`是「${l.name}」${l.desc || ''}，資料表是「${x.name}」${x.desc}`);
    checkSkill(l, say);
  }
  if (bad.length) { console.error(`${bad.length} 個地方和資料表不同\n${bad.join('\n')}`); process.exitCode = 1; }
}
main();
