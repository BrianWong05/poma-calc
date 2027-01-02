// node test/pairs-format.test.js — 拍組資料的格式：欄位寫在對的地方、值對不對、整個拍組合不合理，以及同樣的官方說明在每個拍組都用同樣的寫法。
// 引擎不認得的寫法不會報錯，那個效果只是永遠不發生，所以在這裡擋下來。欄位的意思看 engine.js 用到它的地方。
// 新增拍組：node scripts/check-official.cjs <放資料表的資料夾> <ID> 會寫好檔案，並列出還要做的事
const t = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const E = require(path.join(root, 'engine.js'));
const dir = path.join(root, 'data', 'pairs');
const files = fs.readdirSync(dir).filter(f => /^\d+\.js$/.test(f));
const pairs = files.map(f => require(path.join(dir, f)));
const none = (bad, hint = '') => assert.ok(!bad.length, `${bad.length} 個問題${hint}\n${bad.join('\n')}`);

// ───── 欄位 ─────
// 一格一個欄位：[!]欄位[|欄位…][>欄位|欄位…][:字,字…]
//   !  一定要寫；用 | 分開的，至少寫其中一個      >  要和後面其中一個欄位一起寫      :  只能是這幾個字
const FOE = 'opps,hitTargets,moveTargets', US = 'self,allies,otherAllies,actingAlly,allyTarget';
const CAT = 'phys,spec', UP = 'phys,spec,sync', SCOPE = 'move,sync,max,moveAndSync,syncAndMax,all';
// 數量：n 是固定的；scale 照某個數值算，用 cap 限制或用 table 查表；perTag 每多一對有這個標籤的拍組加 perTagN
const N = '!n|scale|nRange|byTargetDrop|byOwnDrop|byOwnHpSteps offset>scale sign>scale mul>scale table>scale cap>scale|perTag perTag>perTagN perTagN>perTag odds>nRange'
  + ' scale>cap|table:atk,def,spa,spd,spe,acc,eva,crit,syncBoost,syncBuff,hitTargets,spentGauge,spentBoost,allyPairs,burnedFoes';
const EFFECT = {
  '': 'if hitTargetIf chance sameRoll perHit',   // 每一種效果都可以寫的
  stat: `!who:${FOE},${US} !stat|randomStat ${N} times>randomStat sameStat>randomStat gain:self,allies`,
  upNext: `!who:${US} !cat|randomCat cat:${UP} ${N}`, gauge: N, syncCd: N,
  status: `!who:${FOE},self !kind|randomKind`, cure: `!who:${US} kinds`, conditionNull: `!who:${US}`,
  critNext: `!who:${US}`, seNext: `!who:${US}`, freeNext: `!who:${US}`, sureNext: `!who:${US}`,
  healMaxHp: `!percent who:${US} perMoveLevel`, loseCurrentHp: '!percent', loseMaxHp: '!percent',
  restoreUse: '!n moveId who:self', spendUse: '!moveId !effects', randomOne: '!of !best odds', note: '!text syncCdUpTo',
  weather: '!key:sunny,rain,sandstorm,hail ex', terrain: '!type:electric,grass,psychic ex', zone: '!type ex', circle: `!key !name !cat:${CAT},def !tag`,
  gaugeAccelField: '', statGuardField: '', statusReflectField: '', noRaiseField: '', guardField: '!kind:crit,status', reductionField: `!cat:${CAT}`, clearField: '!fields', hazard: '!type',
  rebuff: `!who:${FOE} !type !n`, break: `!who:${FOE} !cat:${CAT}`, resistance: `!type !n who:${US}`,
  resetRaises: `!who:${FOE}`, invertRaises: `!who:${FOE}`, stealRaises: `!who:${FOE}`, doubleStages: `!who:${FOE},${US}`, doubleUpNext: `!who:${US} !cat:${UP}`,
  clearDrops: `who:${US}`, invertDrops: '', clearPositiveStat: '!stat', clearBoost: `!cat:${CAT}`, clearSyncBoost: '',
  syncBuff: '!n', gaugeToCrit: '!max', mega: '', tera: '', form: '!form', explosion: '', extraDamage: `!who:${FOE} !type !cat:${CAT} !power name foeIf`,
};
// 條件：不用其他欄位的直接寫名字（'mega'、'pinch'…），這裡只列有欄位的
const COND = {
  circle: '!key', zone: 'type', terrain: '!type:electric,grass,psychic', weather: 'key:sunny,rain,sandstorm,hail ex', hazard: 'type', setField: '!key',
  selfStatUp: '!stat n', targetStatDown: '!stat', statSum: '!stats !n', statUpTotal: '!n', specialBoost: 'n', physBoost: 'n',
  selfStatusKind: '!kind', targetStatusKind: '!kind', inflictedOnTarget: '!kind', enemyStatus: 'kind', enemyRebuff: 'type', targetWeakTo: '!types', targetBreak: `!cat:${CAT}`, foeMoveCat: `!cat:${CAT}`,
  hpAtMost: '!n', hpAtLeast: '!n', enemyCount: '!n', hitCount: '!n', faintedAllies: '!n', spentGauge: '!n', strikesAtLeast: '!n assume',
  cast: '!moveId min max', usesLeft: '!moveId !n|max', hasUse: '!moveId', form: '!form',
  ownMoves: '!n', ownActions: '!n reseal', ownHits: '!n', teamHits: '!n', syncCuts: '!n', foeHits: '!n reseal', teamMoves: '!n trainer reseal', and: '!of', or: '!of', not: '!of',
};
const TRIGGER = {
  '': `!do if hitTargetIf firstMoveUse>moveId firstForTrigger requireHit moveId group:move,buddy cat:${CAT},status moveType every maxTimes oncePerTarget`,   // 每一種時機都可以寫的
  // first：第一次拍組招式、第一次打中；afterMove 和 afterTrainer 的是「這一招第一次」，每一招都會再發揮一次，所以整場一次的「首次…時」寫 firstForTrigger
  afterSync: 'first', beforeSync: 'first', afterAttackHit: 'first', afterMove: 'first>moveId', afterTrainer: 'first>moveId',
  battleStart: 'refireOnMega', firstDepleteMove: '!moveId', hpDrop: '!if', hitByMove: `foeMoveType foeMoveCat:${CAT}`, hitBySync: `foeMoveType foeMoveCat:${CAT}`, teamSetZone: 'zoneType', selfSetZone: 'zoneType', boostReached: `!boost:${UP} !reach`,
};
const CELL = {
  '': '!cell !energy !orbs !x !y !z !name',
  stat: '!stat:hp,atk,def,spa,spd,spe !value moveLevel', power: '!moveId !value moveLevel', accuracy: '!moveId !value moveLevel', learn: '!moveId', passive: '!desc !effect !encoded moveLevel moveId notes',
};
const SKILL = 'moveId triggers power extends gaugeAccel critStage critPerHit alwaysCritScope sureHit restoreFirstBuddy targetsAllScope maxTargetsAll>maxHitsAllNoSpread maxHitsAllNoSpread>maxTargetsAll spreadMoveDrop minHits maxHits'
  + ' statusChanceMultiplier statDropChanceMultiplier statUpChanceMultiplier statusFamily>statusChanceMultiplier:abnormal,interference cond>statusChanceMultiplier|statDropChanceMultiplier|statUpChanceMultiplier accMultiplier'
  + ' immune teamImmune statImmune teamStatImmune immuneIf>immune|teamImmune|statImmune|teamStatImmune noRaise permanentStatus cureFirst:abnormal,interference reverseStatDrop reflectStatDrop syncStatus syncStatusIf>syncStatus'
  + ' doublesOwnRaises doublesFoeDrops mirrorsFoeDrop poisonToToxic noHeal noRecoil ignoreBurn burnResist paralysisResist dropResist ignoreFoePassiveDR ignoreFoeFieldDR gaugeCostDown powerMultiplier damageMultiplier statMultiplier lastSurvivorStatScale typeToFoeWeakness';
const FIELDS = {
  拍組: '!id !releaseDate !name !short !mon !type !weak !role !rarity !exRole !category !tags !themeSkills !stats !moves !sync !max !passives !saPassive !grid !luckyExclusive !notes'
    + ' megaScale teraScale teraMove otherMax>max followUpMove learnable>defaultMoves defaultMoves>learnable forms startForm>forms formMoves>forms',
  招式: `!id !name !desc !group:move,buddy,trainer,item,sync,max !type !cat:${CAT},status !power !acc !gauge !uses target:opp1,oppAll,oppField,self,ally1,allyAll,allyField,field notes anim animTotal`
    + ' onUse onHit onMiss onCrit onFirstHit beforeHit afterSync onCharge>charges|chargeUnless onGuard>protect counter>protect chanceBonus'
    + ' requires>requiresLabel requiresLabel opensOnce>requires hideWhenUnavailable>requires requiresRaisedStat opensOnceStatRaised lockedUntilTeamSync lockedUntilOwnSync lockedUntilOwnMove failsUnless>failsLabel failsLabel>failsUnless'
    + ' noSpread critStage alwaysCrit sureHitIf thawsUser ignoreRaisedDefense ignoreFoePassiveDR defStat hits hitRange strikePower>hits critPerHit>hits protect:all,spread releaseAttacks>protect charges chargeUnless'
    + ' powerIf powerMultiplier pinchMultiplier powerByHp powerByTargetDrops targetDropBonus>powerByTargetDrops powerByStatStage powerBySpeedStage statStageTable>powerByStatStage|powerBySpeedStage statStageDivisor>powerByStatStage|powerBySpeedStage'
    + ' powerByTotalStages syncByTotalStages:self,enemy powerByOwnDrop powerByBoost:phys,spec powerByBoostPer>powerByBoost powerBySyncBuff powerBySyncBoost powerByResistance powerByTargetStatus powerByStreak powerByFoeHits>requires'
    + ' variableGauge powerByGaugeSpent>variableGauge spendsAllUses powerByUsesSpent>spendsAllUses gaugeCostDownIf megaGaugeReduction freeIf restoreUseIf resetsCast replaces overrideIf teraOverride',
  被動: `!id !name !desc key notes notCounted teamOnce>triggers|power ${SKILL}`, 石盤效果: `id name desc notes teamOnce>triggers|power ${SKILL}`,
  威力加成: `!scope:${SCOPE} !value|byStage|perStage|perTotalStage|perSyncBuff|perGauge|perBoost|syncPowerFlux byOwnHp>value perTag>tag tag>perTag cap>perTag|perStage|perTotalStage|perSyncBuff|perGauge`
    + ` stat>byStage|perStage target>byStage|perStage|perTotalStage:enemy includeCrit>perTotalStage boost>perBoost:${UP} who:self,allies,otherAllies cond cat:${CAT} type moveId`,
  延長: '!field:circle,zone,weather,terrain,gaugeAccel,oppNoRaise,critGuard,statusGuard,statGuard,statusReflect,physDR,specDR key !sec', 計量槽加速: '!n !cond', 容易擊中要害: `!scope:${SCOPE} !n cond moveId`,
  招式威力條件: '!cond !mult !label', 變招: '!cond !set', 少用計量槽: '!cond !n', 型態: 'name moves sync passives scale byFoe',
  chanceBonus: '!chance !powerMult onHit', counter: '!powerMult onHit', powerByHp: '!who:self,target !steps', powerByTotalStages: '!perStage cap', targetDropBonus: '!perStage !cap selected',
  powerByOwnDrop: '!stat !bonus', powerByFoeHits: '!perHit !cap', powerByStreak: '!per !cap', byTargetDrop: '!stat !amounts', byOwnDrop: '!stat !amounts',
  spreadMoveDrop: '!chance statusOnly', minHits: '!moveId !n cond', maxHits: '!moveId !n cond', damageMultiplier: `!cat:${CAT} !value`, statMultiplier: '!stat !cond !value label', 威力倍率: '!value moveId',
};

// ───── 值 ─────
const int = Number.isInteger, num = Number.isFinite, str = v => typeof v === 'string' && v !== '', map = ok => v => !!v && typeof v === 'object' && !Array.isArray(v) && Object.entries(v).every(([k, x]) => ok(k, x));
const list = ok => v => Array.isArray(v) && v.length > 0 && v.every(ok), one = (...names) => v => names.includes(v), or = (...oks) => v => oks.some(ok => ok(v));
const TYPE = Object.keys(E.TYPE_ZH), BASE = ['hp', 'atk', 'def', 'spa', 'spd', 'spe'], STAT = [...BASE.slice(1), 'acc', 'eva', 'crit'], STATUS = Object.keys(E.STATUS_ZH), STATE = [...STATUS, ...Object.keys(E.OTHER_STATES)];
const type = one(...TYPE), stat = one(...STAT), steps = list(v => list(num)(v) && v.length === 2);
// [應該是什麼, 檢查, 哪些欄位]。同一個名字在不同地方意思不一樣的寫「物件.欄位」
const VALUES = [
  ['true（不成立就整個不寫）', one(true), 'first firstMoveUse requireHit oncePerTarget refireOnMega sameRoll perHit sameStat noSpread alwaysCrit opensOnce thawsUser hideWhenUnavailable powerBySpeedStage ignoreRaisedDefense ignoreFoePassiveDR ignoreFoeFieldDR charges spendsAllUses powerBySyncBoost lockedUntilOwnSync releaseAttacks sureHit maxTargetsAll maxHitsAllNoSpread reverseStatDrop doublesFoeDrops doublesOwnRaises reflectStatDrop restoreFirstBuddy poisonToToxic ignoreBurn noRecoil noHeal includeCrit byOwnHp syncPowerFlux byFoe reseal trainer assume statusOnly selected'],
  ['true 或 false', one(true, false), 'ex encoded'],
  ['0～1 的機率（５０％ 是 0.5）', v => v > 0 && v <= 1, 'chance'],
  ['整數', int, 'n max min every maxTimes reach moveId 招式.id 被動.id 招式.power 效果.power 招式.critStage acc gauge uses hits variableGauge sec times offset sign mul perTagN megaGaugeReduction gaugeCostDown critPerHit resetsCast replaces syncCdUpTo cell energy orbs x y z moveLevel 石盤.value teraScale'],
  ['數字', num, 'percent perMoveLevel mult powerMult anim statStageDivisor powerByBoostPer powerByGaugeSpent powerByUsesSpent powerBySyncBuff pinchMultiplier 招式.powerMultiplier powerByFoeHits.perHit perStage perTotalStage perSyncBuff perGauge perBoost perTag per cap value statusChanceMultiplier statDropChanceMultiplier statUpChanceMultiplier accMultiplier burnResist paralysisResist lastSurvivorStatScale'],
  ['一串數字', list(num), 'byStage table odds strikePower statStageTable defaultMoves bonus amounts 型態.moves'],
  ['[最少, 最多]', v => list(int)(v) && v.length === 2 && v[0] < v[1], 'nRange hitRange'],
  ['[[門檻, 數值], …]', steps, 'steps byOwnHpSteps'],
  ['數字，或一串數字（第 1 次、第 2 次…）', or(num, list(num)), 'animTotal'], ['第幾組（從 0 算），或一串：依序取第一個不會換掉場上別種領域的', or(int, list(int)), 'best'],
  ['文字', str, 'name desc notes notCounted label text requiresLabel failsLabel short mon teamOnce tag 效果.perTag 效果.form 條件.form startForm category 拍組.id 被動.key 條件.key 效果.key 延長.key'],
  ["['phys', 'spec']", v => v?.join() === CAT, 'randomCat'],
  ['一串文字', or(list(str), v => Array.isArray(v) && !v.length), '拍組.notes tags fields'],
  ['屬性：' + TYPE.join(' '), type, 'type moveType zoneType foeMoveType powerByResistance weak'],
  ['屬性，變化招式和訓練家招式是 null', or(type, one(null)), '招式.type'],
  ['屬性，或 weak（對手的弱點屬性）', or(type, one('weak')), '效果.type'],
  ['一串屬性：' + TYPE.join(' '), list(type), 'types'],
  ["一串屬性，或 'any'", or(list(type), one('any')), 'typeToFoeWeakness'],
  ['能力：' + STAT.join(' '), stat, 'stat requiresRaisedStat opensOnceStatRaised defStat'],
  ['一串能力：' + STAT.join(' '), list(stat), 'stats randomStat powerByTargetDrops statImmune teamStatImmune noRaise'],
  ['能力，或一串能力：' + STAT.join(' '), or(stat, list(stat)), 'powerByStatStage statMultiplier.stat'],
  ['{ 能力: 能力 }', map((k, v) => stat(k) && stat(v)), 'mirrorsFoeDrop'],
  ['{ 能力: 數字 }', map((k, v) => [...BASE, ...STAT].includes(k) && num(v)), 'megaScale scale dropResist'],
  ['{ 能力: [7 個等級的數值] }', map((k, v) => BASE.includes(k) && list(int)(v) && v.length === 7), '拍組.stats'],
  ['狀態：' + STATE.join(' '), one(...STATE), 'kind permanentStatus'],
  ['一串狀態：' + STATUS.join(' '), list(one(...STATUS)), 'kinds randomKind immune teamImmune syncStatus'],
  ['{ 狀態: 數字 }', map((k, v) => STATE.includes(k) && num(v)), 'powerByTargetStatus'],
  ['範圍：' + SCOPE, one(...SCOPE.split(',')), 'alwaysCritScope targetsAllScope'],
  ['體系：' + E.ROLE.join(' '), one(...E.ROLE), 'role'], ['體系：' + E.ROLE.join(' ') + '，沒有是 null', one(...E.ROLE, null), 'exRole'], ['3、4 或 5', one(3, 4, 5), 'rarity'],
  ['日期 YYYY-MM-DD', v => /^\d{4}-\d\d-\d\d$/.test(v), 'releaseDate'],
  ['true，或幾個觸發共用的名字', or(one(true), str), 'firstForTrigger'],
  ["true 或 'max'", one(true, 'max'), 'lockedUntilTeamSync'], ["true、'move'、'trainer' 或招式編號", or(one(true, 'move', 'trainer'), int), 'lockedUntilOwnMove'],
  ['遊戲的技能編號，沒有是 null', or(int, one(null)), '石盤效果.id'],
  ['', () => true, 'themeSkills'],   // test/calc-model.test.js 檢查
];
const valueOf = Object.fromEntries(VALUES.flatMap(([zh, ok, names]) => names.split(' ').map(k => [k, [zh, ok]])));

// 裡面是哪一種物件；[…] 是一串，{…} 是「名字: 物件」
const INSIDE = {
  ...Object.fromEntries('cond if hitTargetIf foeIf requires failsUnless chargeUnless freeIf immuneIf syncStatusIf restoreUseIf sureHitIf'.split(' ').map(k => [k, '條件'])),
  ...Object.fromEntries('do effects onUse onHit onMiss onCrit onFirstHit beforeHit afterSync onCharge onGuard'.split(' ').map(k => [k, '[效果]'])),
  triggers: '[觸發]', extends: '[延長]', gaugeAccel: '[計量槽加速]', powerIf: '[招式威力條件]', overrideIf: '變招', set: '換上的招式', teraOverride: '換上的招式', gaugeCostDownIf: '少用計量槽',
  '被動.power': '[威力加成]', '石盤效果.power': '[威力加成]', '被動.critStage': '[容易擊中要害]', '石盤效果.critStage': '[容易擊中要害]', '被動.powerMultiplier': '威力倍率', '石盤效果.powerMultiplier': '威力倍率',
  '拍組.moves': '[招式]', formMoves: '[招式]', learnable: '[招式]', otherMax: '[招式]', sync: '招式', '拍組.max': '招式', teraMove: '招式', followUpMove: '招式',
  '拍組.passives': '[被動]', saPassive: '被動', luckyExclusive: '[被動]', forms: '{型態}', '型態.passives': '{被動}', grid: '[石盤]', effect: '石盤效果',
};
const KEY = { 效果: 'op', 條件: 'k', 觸發: 'on', 石盤: 'kind' }, BY = { 效果: EFFECT, 條件: COND, 觸發: TRIGGER, 石盤: CELL };
const parse = spec => spec.split(' ').filter(Boolean).map(token => {
  const [, must, names, needs, words] = token.match(/^(!?)([\w|]+)(?:>([\w|]+))?(?::(.+))?$/);
  return { must, names: names.split('|'), needs: needs?.split('|'), words: words?.split(',') };
});
const RULES = Object.fromEntries([...Object.entries(FIELDS), ...Object.entries(BY).flatMap(([kind, table]) => Object.entries(table).map(([k, spec]) => [`${kind} ${k}`, (table[''] || '') + ' ' + spec]))].map(([k, spec]) => [k, parse(spec)]));
RULES.換上的招式 = RULES.招式.map(r => ({ names: r.names, words: r.words }));   // 只寫會變的欄位

// 檢查一個物件（和它裡面的），每個問題交給 say(位置, 說明)
function check(kind, x, at, say) {
  if (kind === '條件' && typeof x === 'string') x = { k: x };
  const key = KEY[kind], name = key && x[key], rules = RULES[key ? `${kind} ${name}` : kind] || (kind === '觸發' ? RULES['觸發 '] : kind === '條件' ? [] : null);
  if (!rules) return say(at, `${kind} ${name} 還沒寫在 test/pairs-format.test.js：把它的欄位加進去`);
  const has = k => x[k] !== undefined;
  for (const { must, names, needs, words } of rules) {
    const got = names.filter(has);
    if (must && !got.length) say(at, `${name || kind}要寫 ${names.join(' 或 ')}`);
    for (const k of got) {
      if (needs && !needs.some(has)) say(at, `${k} 要和 ${needs.join(' 或 ')} 一起寫`);
      if (words && !words.includes(x[k])) say(at, `${k} 是 ${JSON.stringify(x[k])}，只能是 ${words.join('、')}`);
    }
  }
  for (const [k, v] of Object.entries(x)) {
    if (k === key) continue;
    const here = `${at}.${k}`, rule = rules.find(r => r.names.includes(k));
    if (!rule) { say(at, `${name || kind}沒有 ${k} 這個欄位，可以寫的是 ${rules.flatMap(r => r.names).join(' ')}`); continue; }
    if (v === null && (kind === '換上的招式' || ['max', 'saPassive', 'effect'].includes(k))) continue;
    const inner = INSIDE[`${kind}.${k}`] || INSIDE[k] || (FIELDS[k] && k);
    if (k === 'of') [].concat(v).flat().forEach((o, i) => check(kind, o, `${here}[${i}]`, say));
    else if (inner?.[0] === '[') Array.isArray(v) ? v.forEach((o, i) => check(inner.slice(1, -1), o, `${here}[${i}]`, say)) : say(here, '要是一串 […]');
    else if (inner?.[0] === '{') Object.entries(v).forEach(([n, o]) => check(inner.slice(1, -1), o, `${here}.${n}`, say));
    else if (inner) check(inner, v, here, say);
    else if (!rules.some(r => r.words && r.names.includes(k))) {
      const [zh, ok] = valueOf[`${kind === '換上的招式' ? '招式' : kind}.${k}`] || valueOf[k] || ['（還沒寫在 VALUES）', () => false];
      if (!ok(v)) say(here, `是 ${JSON.stringify(v)}，要是${zh}`);
    }
  }
}

t('每個欄位都寫在對的地方，值也對', () => {
  const bad = [];
  for (const p of pairs) check('拍組', p, `${p.id} ${p.short}`, (at, text) => bad.push(`${at}：${text}`));
  none(bad);
});

// ───── 整個拍組 ─────
const skillsOf = p => [...p.passives, p.saPassive, ...p.luckyExclusive, ...Object.values(p.forms || {}).flatMap(f => Object.values(f.passives || {})), ...p.grid.filter(c => c.effect).map(c => ({ ...c.effect, name: c.name, desc: c.desc, moveId: c.moveId || c.effect.moveId }))].filter(Boolean);
const maxOf = p => [p.max, ...(p.otherMax || [])].filter(Boolean);
const syncOf = p => [p.sync, ...Object.values(p.forms || {}).map(f => f.sync)].filter(Boolean);
const swapped = m => m.overrideIf?.set.id && Object.fromEntries(Object.entries({ ...m, ...m.overrideIf.set }).filter(([k, v]) => v !== null && k !== 'overrideIf'));   // 超級進化後換上的招式
const movesOf = p => [...p.moves, ...syncOf(p), ...maxOf(p), ...(p.formMoves || []), ...(p.learnable || []), p.teraMove, p.followUpMove].filter(Boolean).flatMap(m => [m, swapped(m)]).filter(Boolean);
const uniq = l => new Set(l).size === l.length, bare = s => s.replace(/（.+）$/, ''), needs = (p, k) => p.moves.filter(m => (m.requires?.k || m.requires) === k).length;
const inside = (x, key, out = []) => { if (x && typeof x === 'object') { if (key in x) out.push(x); Object.values(x).forEach(v => inside(v, key, out)); } return out; };   // 裡面所有寫了這個欄位的物件
const formOf = (p, key, word) => inside(p, key).filter(o => o[key] === word).map(o => o.form);
// 主題技能（等級 4）：自己屬性的那一項是五種其中一種，其他標籤的數值跟著它：[地區和身分的標籤, 其他標籤]
const STYLE = { hp60: ['hp13', 'hp15'], hp24atk24: ['hp7atk4', 'hp8atk5'], atk30: ['atk8', 'atk9'], hp24spe24: ['hp7spe7', 'hp8spe8'], atk24spe24: ['atk4spe7', 'atk5spe8'] };
const REGION = Object.values(E.REGION_ZH), GROUPS = [...REGION, '主角', '冠軍', '四天王', '道館館主', '勁敵', '邪惡組織', '給予考驗之人', '對戰設施的強者', '天星隊'];
const give = s => ['hp', 'atk', 'spe'].filter(k => s[k]).map(k => k + s[k]).join('');
const WHOLE = [
  ['id 是檔名（字串）', p => files.includes(p.id + '.js') && typeof p.id === 'string'],
  ['name 是「訓練家＆寶可夢」，short 是訓練家，mon 是寶可夢', p => { const [who, mon] = p.name.split('＆'); return bare(who) === bare(p.short) && [mon, bare(mon)].includes(p.mon); }],
  ['tags 先寫自己的屬性，剛好一個地區，不重複', p => p.tags[0] === E.TYPE_ZH[p.type] && p.tags.filter(x => REGION.includes(x)).length === 1 && uniq(p.tags)],
  ['themeSkills 的數值要是 STYLE 其中一種；只有第一項寫 type，有攻擊才寫', ({ type, themeSkills: [own, ...rest] }) => own.type === (own.atk ? type : undefined) && rest.every(s => !s.type && give(s) === STYLE[give(own)]?.[GROUPS.includes(s.tag) ? 0 : 1])],
  ['category 和標籤要對得上（阿爾套裝、季節服裝、特別服裝）', p => (p.category === 'arcsuit') === p.tags.includes('阿爾套裝') && (p.category !== 'seasonal' || p.tags.includes('季節服裝')) && (p.category !== 'special' || p.tags.includes('特別服裝'))],
  ['stats 一級比一級高', p => Object.values(p.stats).every(v => v.every((n, i) => !i || n > v[i - 1]))],
  ['會超級進化（拍組招式說明「變成超級…」）才有 megaScale：五項能力，提升的合計 40，阿爾套裝每項 10', p => /^變成超級.+直到對戰結束。/.test(p.sync.desc) === !!p.megaScale
    && (!p.megaScale || Object.keys(p.megaScale).length === 5 && !p.megaScale.hp && Object.values(p.megaScale).reduce((a, b) => a + b - 100, 0) === (p.category === 'arcsuit' ? 50 : 40))],
  ['「拍組太晶化中５種能力↑１」（23012301）的倍率寫在 teraScale: 110', p => p.passives.some(s => s.id === 23012301) === (p.teraScale === 110)],
  ['moves 是四招；超級進化換掉一招、兩招都寫的有五招（舊的 requires notMega，新的 requires mega）；學院的只有一招', p => p.moves.length === (p.learnable ? 1 : 4) || p.moves.length === 5 && !!p.megaScale && needs(p, 'mega') === 1 && needs(p, 'notMega') === 1],
  ['學院的拍組：learnable 是石盤 learn 格的招式，defaultMoves 是其中四招', p => { const learn = p.grid.filter(c => c.kind === 'learn').map(c => c.moveId).sort().join(), own = [...p.moves, ...(p.learnable || [])].map(m => m.id);
    return (p.category === 'academy') === !!p.learnable && (p.learnable || []).map(m => m.id).sort().join() === learn && (!p.learnable || p.defaultMoves.length === 4 && uniq(p.defaultMoves) && p.defaultMoves.every(id => own.includes(id))); }],
  ['group：拍組招式是 sync，極巨化招式是 max，其他的都不是', p => syncOf(p).every(m => m.group === 'sync') && maxOf(p).every(m => m.group === 'max') && p.moves.every(m => !['sync', 'max'].includes(m.group))],
  ['max 和 otherMax：每一種攻擊招式（屬性、分類）都要有，有變化招式就有極巨防壁，不重複', p => !p.max || uniq(maxOf(p).map(m => m.id)) && p.moves.filter(m => m.group === 'move').every(m => maxOf(p).some(x => m.cat === 'status' ? x.name === '極巨防壁' : x.type === m.type && x.cat === m.cat))],
  ['forms 要有每一個用到的型態；有條件看型態就要寫 startForm 和型態的 name', p => [...formOf(p, 'op', 'form'), ...formOf(p, 'k', 'form'), ...[p.startForm || []].flat()].every(f => p.forms?.[f]) && !!p.startForm === formOf(p, 'k', 'form').length > 0 && formOf(p, 'k', 'form').every(f => p.forms[f].name)],
  ['型態的 moves 是四個招式編號，passives 換掉的是自己的被動', p => Object.values(p.forms || {}).every(f => (!f.moves || f.moves.length === 4 && f.moves.every(id => movesOf(p).some(m => m.id === id))) && Object.keys(f.passives || {}).every(id => [...p.passives, p.saPassive].some(s => String(s?.id) === id)))],
  ['受到招式攻擊（hitByMove）才會變的型態要寫 byFoe', p => Object.entries(p.forms || {}).every(([k, f]) => !!f.byFoe === inside(p, 'on').some(tr => tr.on === 'hitByMove' && formOf(tr, 'op', 'form').includes(k)))],
  ['passives 和 saPassive 的 id 不重複', p => uniq([...p.passives, p.saPassive].filter(Boolean).map(s => s.id))],
  ['saPassive：pokefairEx、gym 和 5★ 的 pokefair 都有，其他是 null', p => !!p.saPassive === (['pokefairEx', 'gym'].includes(p.category) || p.category === 'pokefair' && p.rarity === 5)],
  ['luckyExclusive 的 key 不重複，也不能是引擎 LUCKY 有的', p => uniq(p.luckyExclusive.map(s => s.key)) && p.luckyExclusive.every(s => s.key && !(s.key in E.LUCKY))],
];
const triggersOf = x => x.triggers || [];
// 每一個招式、被動、石盤（招式有 group）
const EACH = [
  ['說明只寫一個機率（不是「分別」）的好幾個效果一起發生：第二個起寫 sameRoll', x => x.desc.split('％的機率').length !== 2 || /分別/.test(x.desc) || /被動「/.test(x.notes)
    || [...Object.values(x), ...triggersOf(x).map(tr => tr.do)].filter(Array.isArray).every(l => l.filter(e => e?.chance < 1 && !e.sameRoll).length < 2)],
  ['說明寫「即使對象為複數…不會降低」的招式，和 notes 寫「對象照被動「…」改寫」的全體招式，才寫 noSpread：沒寫的打２隻是 ×2/3、３隻 ×1/2', x => !x.group || !!x.noSpread === (/即使對象為複數/.test(x.desc) || x.target === 'oppAll' && /對象.*照被動「/.test(x.notes))],
  ['說明（括號外）寫「攻擊的威力」的威力加成，scope 是 all：招式、拍組招式、極巨化招式都算', x => x.group || !x.power || !/攻擊的威力/.test(x.desc.replace(/（[^）]*）/g, '')) || x.power.some(w => w.scope === 'all' || w.moveId)],
  ['超級進化時「上場時」的效果再發揮一次，說明有「首次上場時」的被動不會：超級進化後才有的（if: mega），和兩種都寫的說明裡「上場時」的那幾個 trigger，要寫 refireOnMega', (x, p) => !p.megaScale || x.group || !/首次上場時/.test(x.desc)
    || (l => l.every(tr => tr.if !== 'mega' || tr.refireOnMega) && (!/(^|。)上場時/.test(x.desc) || l.some(tr => tr.refireOnMega)))(triggersOf(x).filter(tr => tr.on === 'battleStart'))],
  ['說明（括號外）的每一個「首次」、「僅會發揮１次」都要有限制：first、firstForTrigger、maxTimes、oncePerTarget，或本來就只有一次的時機；引擎不算的那一段寫 notCounted', x => !x.triggers || x.notCounted || x.teamOnce
    || (x.desc.replace(/（[^）]*）/g, '').match(/首次|僅會發揮/g) || []).length <= x.triggers.filter(tr => tr.first || tr.firstForTrigger || tr.firstMoveUse || tr.maxTimes || tr.oncePerTarget || /^(battleStart|first|onTera|afterMax)/.test(tr.on)).flatMap(tr => tr.do).length],
  ['「首次使出…時」沒打中也算，寫 firstForTrigger；firstMoveUse 要和 requireHit 一起寫（不會落空的招式除外），不然沒打中發動一次，下次打中又發動一次', (x, p) => triggersOf(x)
    .every(tr => !tr.firstMoveUse || tr.on !== 'afterMove' || tr.requireHit || movesOf(p).find(m => m.id === tr.moveId)?.acc === 0)],
  ['「首次使出招式攻擊成功時」（afterAttackHit）：綁一招的寫 firstMoveUse（那一招第一次），沒有綁的寫 first（第一次打中，哪一招都算）', x => triggersOf(x).every(tr => tr.on !== 'afterAttackHit' || !(tr.moveId ? tr.first : tr.firstMoveUse))],
  ['「當隊伍中存在多對擁有同名被動技能的拍組，效果不會重複發揮」要寫 teamOnce', x => !/效果不會重複發揮/.test(x.desc) || x.teamOnce],
  ['提高「陷入異常狀態」或「陷入畏縮、混亂或束縛」機率的只提高那一種：寫 statusFamily', x => !x.statusChanceMultiplier
    || x.statusFamily === (/使對手陷入異常狀態時/.test(x.desc) ? 'abnormal' : /使對手陷入畏縮、混亂或束縛狀態時/.test(x.desc) ? 'interference' : undefined)],
  ['「陷入異常狀態」是 targetAilment；targetStatus 連畏縮、混亂、束縛都算，說明是「狀態變化」', x => !JSON.stringify(x).includes('"targetStatus"') || /狀態變化/.test(x.desc)],
  ['「則提高Ｎ階段」取代前面較小的，不是再加上去：兩個數字用相反的條件（not）分開寫', x => [...half(x.desc).matchAll(/則(?:提高|增加)(\d+)(?:階段|條)/g)].every(([, n]) => inside(x, 'n').some(e => e.if && e.n === +n) && inside(x, 'k').some(c => c.k === 'not'))],
  ['「不會受到反衝對自己所造成的傷害」：拍組有招式寫 loseMaxHp 就要寫 noRecoil: true', (x, p) => !/不會受到反衝/.test(x.desc) || x.noRecoil || !inside(p, 'op').some(e => e.op === 'loseMaxHp')],
  ['statMultiplier 的條件不是看 HP 就要寫 label，不然明細會寫成「剩餘 HP」', x => !x.statMultiplier || x.statMultiplier.label || /^hp/.test(x.statMultiplier.cond.k || x.statMultiplier.cond)],
  ['同步招式和寶可夢招式有 powerByStatStage、powerBySpeedStage 就要寫 statStageTable；沒寫是拍組招式的算法，最多 ×2', x => x.group === 'sync' || !x.powerByStatStage && !x.powerBySpeedStage || x.statStageTable],
  ['沒有打到誰的時機，hitTargets 和 moveTargets 是空的，效果不會發生：寫 opps。被攻擊時，攻擊自己的對手是 hitTargets，moveTargets 是空的', x => triggersOf(x).every(tr => { const who = inside(tr.do, 'who').map(e => e.who);
    return /^(hitBy|foeMiss|teamHit|protectGuard)/.test(tr.on) ? !who.includes('moveTargets') : !who.some(w => /Targets$/.test(w)) || !/^(battleStart|before(Faint|Sync|Move)|allyFainted|otherFainted|firstPinch|firstHalfHp|crossHalfHp|hpDrop|teamPinch|boostReached|allyStatUp|(team|self)Set)/.test(tr.on); })],
  ['syncCd（減少行動數）和 rebuff（降低屬性抵抗）的 n、sign 是負的', x => inside(x, 'op').every(e => !['syncCd', 'rebuff'].includes(e.op) || !(e.n > 0 || e.sign > 0))],
  ['restoreUse 沒寫 moveId 是每一招都回復，只有說明寫「自己的招式」才可以；其他的一招一招寫 moveId', x => /幫自己的招式的使用次數回復/.test(x.desc) || inside(x, 'op').every(e => e.op !== 'restoreUse' || e.moveId)],
  ['鬥陣的 key 是 <地區>_<cat>，name 和 tag 照地區的名稱', x => inside(x, 'op').every(e => { if (e.op !== 'circle') return true;
    const [region, cat] = e.key.split('_'), zh = E.REGION_ZH[region]; return cat === e.cat && e.tag === zh && e.name === `${zh}鬥陣（${{ phys: '物理', spec: '特殊', def: '防禦' }[cat]}）`; })],
  ['「自己使出１次訓練家招式時」封印條件是無：requires 用 cast 列出每一個訓練家招式和道具', (x, p) => !/自己使出１次訓練家招式時【封印條件】無/.test(x.desc)
    || inside(x.requires, 'moveId').map(c => c.moveId).sort().join() === p.moves.filter(m => ['trainer', 'item'].includes(m.group)).map(m => m.id).sort().join()],
  ['「使用最多Ｎ條自己的招式計量槽」：招式寫 variableGauge: N，不然一條都不用，scale: spentGauge 永遠是 0（只提高擊中要害率的是 gaugeToCrit 的 max）', x => !x.group
    || +(half(x.desc).match(/使用最多(\d+)條自己的招式計量槽/)?.[1] || 0) === (x.variableGauge || inside(x, 'max').find(e => e.op === 'gaugeToCrit')?.max || 0)],
  ['randomOne 的 best 是 of 的第幾組（從 0 算）；那一組會設領域就寫成一串，最後一個不設領域：場上有別種領域時才有得選，不然引擎會出錯。odds 每一組（nRange 每一階）一個', x => inside(x, 'best').every(({ best, of, odds }) => { const l = [].concat(best);
    return l.every(i => of[i]) && !of[l.at(-1)].some(e => e.op === 'zone') && (!odds || odds.length === of.length); }) && inside(x, 'nRange').every(({ nRange: [a, b], odds }) => !odds || odds.length === b - a + 1)],
  ['「Ａ或Ｂ，或是兩種皆…」：randomOne 的 of 是 [[Ａ], [Ｂ], [Ａ, Ｂ]]，best 是 2', x => !/或是兩種皆/.test(x.desc) || inside(x, 'best').length && inside(x, 'best').every(({ best, of }) => best === 2 && of.length === 3 && of[2].length === 2)],
  ['說明照官方的全形數字寫，不留換行', x => !/[\n0-9]/.test(x.desc)],
];
// 說明和編碼對照：說明有這句話，就要寫這一種（| 是其中一個）；沒有就不能寫。少寫的不會報錯，那個效果只是永遠不發生
// 故意不寫的，照 EXCUSE 說明；常駐被動給招式的，招式的 notes 寫 被動「名稱」
const WHY = /沒有寫|不用寫|寫在|未編碼|未模擬|不模擬|不計算|不影響|不列入/;
const EXCUSE = `。「寫了 0 個…」是故意的，就在 notes 說明：招式的欄位寫「沒有寫 <欄位>」；效果引用說明的那句話，並寫明原因（${WHY.source.replace(/\|/g, '、')}）`;
const SAYS = {   // 招式的欄位
  alwaysCrit: /只要攻擊命中就必定會擊中要害/, critStage: /容易擊中要害。/, critPerHit: /每次攻擊命中時[^。]*擊中要害率/, ignoreRaisedDefense: /就算對手的能力處於提高狀態/, ignoreFoePassiveDR: /無視/, defStat: /不根據對手的/, sureHitIf: /時，攻擊必定會命中/, failsUnless: /則會失敗/,
  'hits|hitRange': /連續攻擊/, freeIf: /不會消耗/, 'gaugeCostDownIf|megaGaugeReduction': /減少使用[^。]*招式計量槽/, spendsAllUses: /所有次數/, resetsCast: /使用「[^」]*」的次數越多/, thawsUser: /解除自己的冰凍/,
  onFirstHit: /首次使出此招式攻擊成功時/, onCrit: /擊中對手要害時/, onMiss: /攻擊失敗時/, beforeHit: /後攻擊。/,   // onHit 是每次
  'charges|chargeUnless': /變成等待攻擊狀態。/, protect: /變成防禦狀態/, releaseAttacks: /解除防禦狀態並且攻擊/, counter: /再以[^。]*威力攻擊/,
  restoreUseIf: /幫此招式的使用次數回復|^buddy.*幫自己的同步招式的使用次數回復/,   // 自己的 onHit 寫 restoreUse 沒有作用：那時還沒扣這一次
  'powerIf|powerBy\\w+|syncByTotalStages|pinchMultiplier|chanceBonus|strikePower': /威力(就|會|都會|也會|還會)|會提高威力|威力提高。/,
};
const AB = '攻擊|防禦|特攻|特防|速度|命中率|閃避率|擊中要害率';
const DOES = {   // 效果（op）和技能的欄位：看「…時，」後面的話，有幾句就要寫幾個
  'stat|gaugeToCrit': `(提高|降低)[^。]*(${AB}|(?<!超)能力)[^。]*階段|(${AB})(就|也同等|從[^。]*)提高`, gaugeToCrit: /使用的量越多[^。]*擊中要害率/, doubleStages: /幅度變成２倍/, upNext: /提高[^。]*下次..招式威力增強|下次..招式威力增強(從|就提高)/, doubleUpNext: /階段數變成２倍/,
  gauge: /增加[^。]*條/, syncCd: /行動數[^。]*減少|減少[^。]*行動數/, freeNext: /下次計量槽消耗０/, critNext: /下次必中要害/, sureNext: /下次(招式)?必中(?!要害)/, seNext: /下次效果絕佳/,
  rebuff: /降低[^。]*屬性抵抗/, resistance: /提高[^。]*屬性抵抗/, break: /對手[^。]*招式爆擊狀態/, 'status|permanentStatus|syncStatus|poisonToToxic': /(讓|自己)[^。]*(?<!不會|因|場地上)陷入(?!瀕死|危機|..招式爆擊)/,
  'cure|cureFirst': /(?<!不會)解除(該狀態|[^。]*(異常狀態|狀態變化|畏縮|混亂|束縛|睡眠|麻痺))([^。]*。解除[^。]*束縛)?/, conditionNull: /妨害賦予無效/,
  healMaxHp: /回復[^。]*ＨＰ/, loseMaxHp: /最大ＨＰ的[^。]*傷害/, loseCurrentHp: /所剩ＨＰ的[^。]*傷害/, 'restoreUse|restoreUseIf|restoreFirstBuddy': /使用次數回復/, spendUse: /減少[^。]*使用次數|使用次數減少/,
  zone: /領域變成/, weather: /天氣變成/, terrain: /將場地變成/, clearField: /解除[^。]*(天氣|場地|領域)/, circle: /變成[^。]*鬥陣/, gaugeAccelField: /變成招式計量槽加速狀態/, noRaiseField: /變成能力無法提升/, statGuardField: /能力下降防禦狀態/,
  guardField: /場地變成[^。]*(要害|異常狀態|狀態變化)[^。]*防禦狀態/, reductionField: /場地變成減輕/, statusReflectField: /反彈狀態/, hazard: /變成[^。]*傷害場地/,
  clearDrops: /降低的能力[^。]*(回到|恢復)/, invertDrops: /負值轉為正值/, resetRaises: /提高的能力[^。]*回到/, invertRaises: /正值轉為負值/, stealRaises: /也同等提高，並讓對手的能力回到/, clearPositiveStat: /消耗自己提高的所有/,
  clearBoost: /消耗自己的所有下次(物理|特殊)/, clearSyncBoost: /消耗自己的所有下次拍組/, syncBuff: /提高[^。]*氣魄/, mega: /變成(超級|原始)/, tera: /讓自己拍組太晶化|變成太晶形態/,
  form: /變成[^。]*(形態|樣子|模式|花紋|頭」)|切換|變化成其他(招式。[^。]*變化成其他)?/, explosion: /使出大爆炸/, extraDamage: /追加傷害/, randomOne: /隨機(發動其中|發揮)|或是兩種皆|，或(提高|讓)/,
};
const WHEN = {   // 觸發的時機（on）：「Ａ或Ｂ」是兩個觸發。「招式成功時」連訓練家招式和道具都算；綁一招的（moveId）看那一招是誰出的
  battleStart: /(?<![^。])(首次)?上場時/, afterMoveOrTrainer: /(?<![^。，])招式成功時/, 'afterMove|afterMoveAtFoe': /寶可夢(首次)?使出[^。，]*招式時/, afterTrainer: /訓練家(首次)?使出招式時/, 'afterAttackHit|teamAttackHit': /使出(物理|特殊)?招式攻擊(成功|命中)時/, hitByMove: /受到招式攻擊時，/,
  'afterSync|beforeSync|restoreFirstBuddy': /(?<!我方[^。]*)使出拍組招式[時後或]/, afterMax: /(?<!隊伍 ?)使出(拍組招式或)?(物理|特殊)?拍組極巨化招式|拍組極巨化招式成功|使出「(超極巨|極巨)/, teamSync: /我方[^。]*使出拍組招式/, teamMax: /我方隊伍[^。]*使出拍組極巨化/,
  teamSetWeather: /我方(使|將)天氣/, teamSetTerrain: /我方使(天氣、)?場地/, teamSetZone: /我方使[^。時]*領域/, teamSetCircle: /我方將我方場地/, selfSetWeather: /自己使(天氣|全場地)/, selfSetTerrain: /自己使(天氣、|全)?場地/, selfSetZone: /自己使([^。時]*領域|全場地)/, selfSetCircle: /自己(首次)?(將我方|使全)場地/,
};
const encoded = s => Object.keys(s || {}).some(k => !['id', 'key', 'name', 'desc', 'moveId', 'notes', 'notCounted'].includes(k));
function untold(x) {
  const bad = [], plain = split(x)[0].desc.replace(/（[^）]*）|若[^。]*有連續效果的招式[^。]*。/g, ''), note = `${x.notes || ''}${x.notCounted || ''}`, keys = Object.keys(x);
  const compare = (table, text, wrote, excused) => { for (const [names, words] of Object.entries(table)) {
    const n = wrote.filter(k => RegExp(`^(${names})$`).test(k)).length, said = text.match(RegExp(words, 'g')) || [], need = table === DOES ? said.length : Math.min(said.length, 1);
    const why = table === SAYS ? RegExp(`沒有寫 (${names})`).test(note) : WHY.test(note) && RegExp(words).test(note);
    if (!why && (n < need ? !excused : n && !need && table !== WHEN && !/被動「|各種追加效果/.test(note + text))) bad.push(`「${x.name}」寫了 ${n} 個 ${names}，說明有 ${said.length} 句${need ? `：「${said.join('」「')}」` : `（${words}）`}`);
  } };
  if (x.group) {
    const said = /【開放條件】/.test(x.desc), wrote = LOCK.filter(k => k in x && (said || !/^(mega|notMega|tera)$/.test(x[k].k || x[k])));   // 超級進化和太晶才有的招式，說明沒有寫
    if (said === !wrote.length) bad.push(`「${x.name}」${said ? '有【開放條件】，沒有寫 requires、opensOnce 或 locked…' : `寫了 ${wrote}，說明沒有【開放條件】`}`);
    compare(SAYS, `${x.group} ${x.desc}`, keys);
  }
  compare(DOES, plain.replace(/[^。]*(時|後|前)，/g, ''), [...inside({ ...x, overrideIf: 0 }, 'op').map(e => e.op), ...keys.filter(k => !OWN.has(k))], note && !encoded(x));
  if (x.triggers) compare(WHEN, plain, [...x.triggers.map(tr => tr.on), ...keys, ...x.moveId ? ['afterMoveOrTrainer', 'afterAttackHit'] : []], x.notCounted);
  return bad;
}
const RESIST = new Set(pairs.flatMap(p => inside(p, 'powerByResistance').map(m => m.powerByResistance)));

function whole(p) {
  const all = [...movesOf(p), ...skillsOf(p)], own = new Map(movesOf(p).map(m => [m.id, m.name]));
  const bad = [...WHOLE.filter(([, ok]) => !ok(p)).map(([text]) => text), ...EACH.flatMap(([text, ok]) => all.filter(x => !ok(x, p)).map(x => `「${x.name}」：${text}`)), ...all.flatMap(untold)];
  for (const { moveId } of inside(p, 'moveId')) if (!own.has(moveId) && moveId !== 7022) bad.push(`moveId ${moveId} 不是這個拍組的招式`);   // 7022：瑪俐的石盤，遊戲資料就是這樣（見她的 notes）
  for (const s of [...p.passives, p.saPassive, ...p.luckyExclusive, ...Object.values(p.forms || {}).flatMap(f => Object.values(f.passives || {}))])
    if (s && !encoded(s) && !s.notCounted && !s.notes && !untold(s).length) bad.push(`被動「${s.name}」沒有編碼，這個效果不會發生：${s.desc}引擎不能算的，把原因寫進 notCounted；寫在別的地方的，在 notes 寫是哪裡`);
  for (const m of movesOf(p)) if (!m.notes && !m.teraOverride && !/^(沒有追加效果|攻擊必定會命中)。$/.test(split(m)[0].desc) && Object.keys(m).every(k => k === 'power' || OWN.has(k) || LOCK.includes(k)) && !untold(m).length)
    bad.push(`招式「${m.name}」沒有編碼，這個效果不會發生：${m.desc}引擎不能算的，把原因寫進 notes`);
  for (const x of all) for (const type of RESIST) if (RegExp(`提高我方[^。]*${E.TYPE_ZH[type]}屬性抵抗`).test(x.desc) && !inside(x, 'op').some(e => e.op === 'resistance' && e.type === type))
    bad.push(`「${x.name}」要寫 resistance（${type}）：有招式的威力看自己的這個屬性抵抗（powerByResistance）`);
  for (const s of skillsOf(p)) for (const m of movesOf(p)) if (s.desc.includes(`「${m.name}」`) && encoded(s) && !s.notCounted && !inside(s, 'moveId').some(x => x.moveId === m.id) && !m.notes?.includes(`被動「${s.name}」`))
    bad.push(`「${s.name}」的說明寫的是「${m.name}」，要寫 moveId: ${m.id}，不然別的招式也會發動`);
  for (const c of p.grid) {
    const move = c.name.replace(/ /g, '').split('：')[0], coded = encoded(c.effect);
    if ([...own.values()].includes(move) && own.get(c.moveId) !== move && c.moveId !== 7022) bad.push(`石盤「${c.name}」的 moveId 要是「${move}」的編號`);
    if (c.moveId && c.effect?.triggers?.some(t => t.moveId !== c.moveId)) bad.push(`石盤「${c.name}」的每個 trigger 都要寫 moveId: ${c.moveId}，不然每一招都會發動`);
    if (c.kind === 'passive' && c.encoded !== coded) bad.push(`石盤「${c.name}」的 encoded：效果有編碼是 true，沒有是 false`);
  }
  return bad;
}

t('整個拍組', () => {
  const cells = pairs.flatMap(p => p.grid.map(c => c.cell)), seen = new Set();
  none([...pairs.flatMap(p => whole(p).map(text => `${p.id} ${p.short}：${text}`)), ...cells.filter(c => seen.has(c) || !seen.add(c)).map(c => `石盤 ${c} 寫了兩次`)], EXCUSE);
});

// ───── 說明一樣，寫法就一樣 ─────
// 常駐被動改了招式的效果，就直接寫在招式上，招式的 notes 寫出是哪一個被動：被動「能力下降反轉」。這種招式不比；其他刻意不一樣的寫在這裡
const DIFFERENT = {
  '10126100000 寶可夢招式計量槽消耗量減少１': '超級進化後才有，寫在招式的 megaGaugeReduction',
  '10123400000 鋼鐵領域時招式計量槽加速2': '超級進化後換成加速３，兩個等級寫在一起', '10123400000 鋼鐵領域時威力提升2': '超級進化後換成威力提升５，兩個等級寫在一起',
  '10099400000 連續招式次數３次以上化': '超級進化後換成最大化，兩個寫在一起', '10130900000 連續招式次數最大化': '寫在飛水手裡劍的 hits，因為換型態後沒有這個被動',
  '10357900000 碧綠制裁': '同屬性的隊友有招式看草屬性抵抗，所以我方的抵抗也寫',
};
// 代號在說明裡叫什麼
const NAMES = {}, call = o => Object.entries(o).forEach(([code, name]) => (NAMES[code] ??= []).push(name));
[E.TYPE_ZH, E.ZONE_ZH, E.STATUS_ZH, { electric: '電氣場地', grass: '青草場地', psychic: '精神場地', sunny: '日照強烈', rain: '下雨', sandstorm: '沙暴', hail: '冰雹' }, { phys: '物理', spec: '特殊' },
  { atk: '攻擊', def: '防禦', spa: '特攻', spd: '特防', spe: '速度', acc: '命中率', eva: '閃避率', crit: '要害' }].forEach(call);
for (const [region, zh] of Object.entries(E.REGION_ZH)) call({ [`${region}_phys`]: `${zh}鬥陣（物理）`, [`${region}_spec`]: `${zh}鬥陣（特殊）`, [`${region}_def`]: `${zh}鬥陣（防禦）` });
const WORDS = new RegExp(Object.values(NAMES).flat().sort((a, b) => b.length - a.length).join('|') + '|\\d+(\\.\\d+)?', 'g');
const half = s => s.replace(/[０-９．]/g, c => c === '．' ? '.' : String.fromCharCode(c.charCodeAt(0) - 0xfee0));
// 說明的樣子：數字換成 #、詞換成 @；「」裡的名字和括號裡的解釋不看
const shape = desc => half(desc).replace(/「[^」]+」/g, "「」").replace(/\s/g, "").replace(WORDS, w => /\d/.test(w) ? '#' : '@');

// 同一件事的不同寫法換成同一種
const AFTER = { afterMove: '招式後', afterMoveAtFoe: '招式後', afterTrainer: '招式後', afterMoveOrTrainer: '招式後', teamSync: '拍組招式後', afterSync: '拍組招式後', afterMax: '拍組招式後' };
const LONG = { targetConfused: { k: 'targetStatusKind', kind: 'confusion' }, targetFlinched: { k: 'targetStatusKind', kind: 'flinch' }, sunny: { k: 'weather', key: 'sunny' }, rain: { k: 'weather', key: 'rain' }, ownMoveUsed: { k: 'ownMoves', n: 1 }, hpAtLeastHalf: { k: 'hpAtLeast', n: 50 } };
function cond(c) {   // 超級進化或換型態才有的，遊戲是另外換上的技能，說明不會寫，所以不比
  if (typeof c === 'string') c = { k: c };
  if (!c || ['mega', 'notMega', 'form', 'inflictedOnTarget'].includes(c.k)) return null;
  if (!c.of) return plain(Object.keys(c).length === 1 && LONG[c.k] || c);
  const of = [].concat(c.of).map(cond).filter(Boolean);
  return !of.length ? null : of.length === 1 && c.k !== 'not' ? of[0] : { ...c, of };
}
function plain(x) {
  if (Array.isArray(x)) return x.every(v => typeof v === 'string') ? [...x].sort() : x.map(plain);
  if (!x || typeof x !== 'object') return x;
  const y = { ...x, cond: cond(x.cond) };
  for (const [k, v] of Object.entries(y)) if (v == null || v === false || ['moveId', 'if', 'hitTargetIf', 'perHit', 'label', 'effects', 'of'].includes(k) || k === 'chance' && v === 1 || k === 'value' && !v || k === 'who' && v === 'self') delete y[k];
  return Object.fromEntries(Object.keys(y).sort().map(k => [k, plain(y[k])]));
}
// 一個技能或招式做的每一件事，一件一行：什麼時候 什麼條件 做什麼
const OWN = new Set(('id key name desc notes notCounted moveId group type cat acc gauge uses target field anim animTotal requiresLabel failsLabel'   // 官方的欄位、給人看的字
  + ' noRecoil replaces hideWhenUnavailable overrideIf teraOverride megaGaugeReduction statStageDivisor statStageTable').split(' '));   // 跟著那一組變的
function deeds(x) {
  const out = [], line = (when, conds, what) => out.push([when, ...conds.map(cond).filter(Boolean).map(c => JSON.stringify(c)).sort(), JSON.stringify(what)].join(' '));
  const add = (when, ef, conds = []) => {
    if (ef.op === 'note') return;
    [ef.effects, ef.of].flat(2).filter(Boolean).forEach(e => add(when, e, conds));
    line(when, [...conds, ef.if, ef.hitTargetIf], plain(ef.kind && /相同的(異常狀態|狀態變化)/.test(x.desc) ? { ...ef, kind: '相同' } : ef));
  };
  for (const [k, v] of Object.entries(x)) {
    if (k === 'triggers') for (const tr of v) {
      const on = tr.moveId && (AFTER[tr.on] || tr.on === 'afterAttackHit') && !['teamSync', 'afterMax'].includes(tr.on) ? '那一招後' : AFTER[tr.on] || tr.on;
      const when = [on, tr.first || tr.firstForTrigger || tr.firstMoveUse ? '首次' : '', !tr.moveId && (tr.requireHit || tr.on === 'afterTrainer') ? '命中' : ''];
      for (const f of ['every', 'zoneType', 'moveType', 'maxTimes', 'oncePerTarget', 'foeMoveType', 'foeMoveCat', 'boost', 'reach', ...(tr.moveId ? [] : ['group', 'cat'])]) if (tr[f]) when.push(`${f}=${JSON.stringify(tr[f])}`);
      for (const ef of tr.do) add(when.filter(Boolean).join(' '), ef, [tr.if, tr.hitTargetIf]);
    } else if (v?.[0]?.op) v.forEach(ef => add(k === 'onHit' ? 'onUse' : k, ef));
    else if (INSIDE[k] === '條件') { if (cond(v)) line(k, [v], ''); }
    else if (k === 'powerBySpeedStage') line('powerByStatStage', [], 'spe');
    else if (k === 'requiresRaisedStat') line('requires', [{ k: 'selfStatUp', stat: v }], '');
    else if (!OWN.has(k) && !(x.group && k === 'power') && !(k === 'noSpread' && !/不會降低/.test(x.desc))) for (const o of v?.[0]?.constructor === Object ? v : [v]) line(k, [], plain(o));
  }
  // 連續招式多打幾下就多寫幾次、狀態招式另外綁：不綁招式的已經寫了一樣的，就不算
  const what = d => blank(d.slice(d.lastIndexOf(' '))).text.replace('"times":#,', ''), bound = d => /^那一招後|cat="status"/.test(d);
  return [...new Set(out)].filter(d => !bound(d) || !out.some(o => what(o) === what(d) && !bound(o) && !o.startsWith('battleStart')));
}
// 寫法的樣子：數字換成 #、代號換成 @
function blank(line) {
  const numbers = [], codes = [];
  const text = line.replace(/"(?:k|op)":"\w+"|"\w+":|(?<=teamOnce |"form":)"\w+"|"([^"]*)"|\d+(?:\.\d+)?/g, (all, code) => {
    if (/^\d/.test(all)) return numbers.push(+all) && '#';
    return NAMES[code] || /[^\x00-\x7f]/.test(code) ? codes.push(code) && '@' : code === undefined && !/:/.test(all) ? '@' : all;
  });
  return { text, numbers, codes };
}

// 招式的【開放條件】和後面的效果分開比（太晶招式和超級進化才有的招式也有條件，說明沒有寫，不比）
const LOCK = ['requires', 'requiresRaisedStat', 'opensOnce', 'opensOnceStatRaised', 'lockedUntilTeamSync', 'lockedUntilOwnSync', 'lockedUntilOwnMove'];
function split(x) {
  if (!x.group) return [x];
  const open = x.desc.match(/【開放條件】.*?【封印條件】(無|.*?時)/)?.[0], part = lock => Object.fromEntries(Object.entries(x).filter(([k]) => LOCK.includes(k) === lock));
  return [{ ...part(false), desc: x.desc.replace(open, '') }, ...open ? [{ ...part(true), id: x.id, name: x.name, notes: x.notes, desc: open, group: '開放條件' }] : []];
}
const official = x => x.group ? JSON.stringify([x.desc, x.group, x.type, x.cat, x.power, x.acc, x.gauge, x.uses, x.target]) : x.desc;
function unitsOf(p) {
  const skills = skillsOf(p), names = new Set(skills.map(s => s.name)), changed = m => [...(m.notes || '').matchAll(/被動「([^」]+)」/g)].some(([, name]) => names.has(name));
  return [...skills, ...movesOf(p).filter(m => !changed(m))].filter(x => x.desc).flatMap(split).map(x => {
    const kind = x.group === '開放條件' ? x.group : x.group ? `招式 ${x.cat === 'status' ? '變化' : '攻擊'} ${x.group === 'sync' ? '拍組' : ''}` : x.moveId ? '綁一招的技能' : '技能';
    const lines = deeds(x), parts = lines.map(blank).sort((a, b) => a.text < b.text ? -1 : a.text > b.text ? 1 : 0);
    return { x, key: `${p.id} ${x.name}`, at: `${p.id} ${p.short}「${x.name}」`, id: `${kind} ${x.group ? x.id : half(x.name.split('：').at(-1)) + x.desc}`, text: `${kind} ${shape(x.desc)}`, exact: [official(x), ...lines.sort()].join('\n'), way: parts.map(q => q.text).join('\n') || '（沒有效果）', numbers: parts.flatMap(q => q.numbers), codes: parts.flatMap(q => q.codes) };
  });
}

// 同一個技能（名稱、說明一樣）、同一個招式（編號一樣）、說明只差在數字和詞的，都放在一起，挑出寫得和大部分不一樣的
const numbersIn = text => (half(text).match(/\d+(\.\d+)?/g) || []).map(Number);
function differences(units) {
  const bad = new Map(), report = (u, ex, why) => bad.has(u) || bad.set(u, { u, ex, why });
  const by = (list, key) => { const out = new Map(); for (const u of list) if (u[key]) out.set(u[key], [...out.get(u[key]) || [], u]); return [...out.values()].sort((a, b) => b.length - a.length); };
  for (const [best, ...rest] of by(units, 'id').map(list => by(list, 'exact'))) for (const u of rest.flat()) report(u, best[0], `和另外 ${best.length} 個是同一個，寫法不一樣`);
  for (const [best, ...rest] of by(units, 'text').map(list => by(list, 'way'))) {
    if (best.length > 1) for (const u of rest.flat()) report(u, best[0], `說明和 ${best.length} 個只差在數字和詞，寫法不一樣`);
    // 每個數字，別人的都看得出來自說明（或名字的級數），只有一個不是
    for (const i of best[0].numbers.keys()) for (const [where, from] of [['desc', n => [n, n / 100, n - 1]], ['name', n => [n, n / 10, n * 10]]]) {
      const list = best.filter(u => numbersIn(u.x[where]).length), odd = list.filter(u => !numbersIn(u.x[where]).some(n => from(n).some(m => Math.abs(m - u.numbers[i]) < 1e-6)));
      if (odd.length === 1 && list.length > 3 && list.some(u => u.numbers[i] !== odd[0].numbers[i])) report(odd[0], list.find(u => u !== odd[0]), `${odd[0].numbers[i]} 和說明對不上，另外 ${list.length - 1} 個都照說明的數字寫`);
    }
  }
  return [...bad.values()];
}
const written = x => JSON.stringify(Object.fromEntries(Object.entries(x).filter(([k]) => !['id', 'key', 'name', 'notes', 'notCounted', 'anim', 'animTotal'].includes(k))));
const units = pairs.flatMap(unitsOf);

t('同樣的說明用同樣的寫法', () => {
  const found = differences(units), keys = new Set(found.map(({ u }) => u.key));
  none([...found.filter(({ u }) => !DIFFERENT[u.key]).map(({ u, ex, why }) => `${u.at}：${why}\n  ${ex.at} 寫 ${written(ex.x)}\n  這裡寫 ${written(u.x)}`),
    ...Object.keys(DIFFERENT).filter(key => !keys.has(key)).map(key => `DIFFERENT 的「${key}」已經和別人一樣，拿掉`)]);
});

// 效果給誰，說明裡也要有。沒寫 who 的這幾種是給自己；打對手全體的招式，說明只寫「對手」也可以
const FOES = /對手(?!全體)/, WHO = { self: /自己/, allies: /我方全體/, otherAllies: /以外/, allyTarget: /我方(?!全體|場地|隊伍)/, opps: /對手全體/, hitTargets: FOES, moveTargets: FOES };
t('效果給誰（who）照說明，說明沒有寫的寫在 notes', () => {
  const who = e => e.who || (['clearDrops', 'invertDrops', 'healMaxHp', 'resistance'].includes(e.op) ? 'self' : '');
  none(units.flatMap(({ at, x }) => [...new Set(inside(x, 'op').map(who))].filter(w => WHO[w] && !WHO[w].test(x.desc + x.notes) && !(x.target === 'oppAll' && /^opps$|arget/.test(w))).map(w => `${at}：寫 who: ${w}，說明和 notes 都沒有 ${WHO[w]}`)));
});

// 抽一種的效果，要列出說明寫的每一種：[說明怎麼寫, 讀成什麼]。times 是發揮幾次；gain 是「並且等量提高」誰，只提高對手真的降低的那一種、那幾階，所以不能另外寫一個效果
const codesIn = (from, text) => (text.match(RegExp(from.flatMap(k => NAMES[k]).join('|'), 'g')) || []).map(zh => from.find(k => NAMES[k].includes(zh)));
const PICK = {
  randomStat: [/的([^。，的]*)(?:中的|其中)一種能力/g, m => codesIn(STAT, m[1])], randomKind: [/讓[^。，]*?陷入([^。，]*或[^。，]*?)狀態(?!時)/g, m => codesIn(STATUS, m[1])],
  randomCat: [/下次物理招式威力增強或下次特殊招式威力增強\d/g, () => CAT], nRange: [/從(\d+)～(\d+)/g, m => m.slice(1)],
  times: [/(?<!僅會|隨機|擇一|最多)發揮(?:下列效果)?(\d+)次/g, m => m[1]], gain: [/對手.*並且等量提高(自己|我方全體拍組)/g, m => m[1] === '自己' ? 'self' : 'allies'],
};
t('「…中的一種能力」「陷入Ａ、Ｂ或Ｃ狀態」「從Ｎ～Ｍ」「發揮Ｎ次」「並且等量提高」：randomStat、randomKind、nRange、times、gain 照說明寫', () => {
  const said = l => [...new Set(l.map(String))].sort().join('；') || '（沒有）';
  none(units.flatMap(({ at, x }) => Object.entries(PICK).map(([k, [words, read]]) => [k, said(inside({ ...x, overrideIf: null }, k).map(e => e[k])), said([...half(x.desc).matchAll(words)].map(read))])
    .filter(([, mine, its]) => mine !== its).map(([k, mine, its]) => `${at}：${k} 是 ${mine}，說明是 ${its}：${x.desc}`)));
});

// 資料裡的屬性、能力、狀態、天氣、鬥陣、標籤，說明裡都要有；說明沒有寫的，notes 要寫出來
const WIDE = { 能力: STAT, 妨害狀態: E.INTERFERENCE, 狀態變化: E.INTERFERENCE, 異常狀態: STATUS.filter(k => !E.INTERFERENCE.includes(k)), 鬥陣: ['def'] };
const told = (code, { x }) => [...NAMES[code] || [code], ...Object.keys(WIDE).filter(zh => WIDE[zh].includes(code)), ...(/_/.test(code) ? ['任一'] : [])].some(zh => (x.desc + x.name + x.notes).includes(zh));
t('寫出來的屬性、能力、狀態、場地都在說明裡，說明沒有的寫在 notes', () => {
  none(units.flatMap(u => [...new Set(u.codes)].filter(code => !told(code, u)).map(code => `${u.at}：說明和 notes 都沒有「${(NAMES[code] || [code])[0]}」`)));
});
