/* 傷害計算頁（index.html）的計算層：隊伍＋對手＋開場狀態＋一串行動 → 引擎逐筆執行 → 每筆的結果和每隻對手的累計。
 * 沒有 DOM，瀏覽器和 node 都能用。計算全部交給 engine.js（createBattle、act），這裡只負責接線。
 * 這是傷害計算，不是對戰模擬：時間不走、每次行動前計量槽都是滿的、對手不會自己行動。
 * 前面行動帶來的能力、狀態、場地變化會留到後面；有時間長度的效果（領域、鬥陣、畏縮…）不會自己結束。 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory;
  else root.CalcModel = factory(root.GymEngine);
})(typeof self !== 'undefined' ? self : this, function (E) {
  'use strict';

  const POS = ['left', 'center', 'right'];
  // PoMastersTool「傷害排名 激鬥訓練！」2026/12/12。三個中央對手的防禦與特防皆為 83。
  const SPARRING = {
    tierno: { trainer: '提耶魯諾', mon: '鐵螯龍蝦', weak: 'fighting', count: 3, rule: '' },
    cheren: { trainer: '黑連', mon: '酷豹', weak: 'bug', count: 1, rule: 'A80' },
    marnie: { trainer: '瑪俐', mon: '頭巾混混', weak: 'fairy', count: 3, rule: 'M80' },
    hop: { trainer: '赫普', mon: '鋼鎧鴉', weak: 'fire', count: 3, rule: '' },
    n: { trainer: 'N', mon: '始祖大鳥', weak: 'water', count: 1, rule: 'I' },
    nemona: { trainer: '妮莫', mon: '巴布土撥', weak: 'psychic', count: 3, rule: 'P80' },
  };
  const GROUP_ZH = { move: '招式', buddy: '同步招式', trainer: '訓練家招式', item: '訓練家招式', sync: '拍組招式', max: '極巨化招式' };
  // 鬥陣：每個地區各有物理、特殊、防禦三種，強度看隊伍裡有這個地區標籤的拍組數。
  // key 跟拍組資料一樣是「地區_種類」：同一個 key 後放的取代先放的，不同 key（含同類不同地區）同時存在、倍率相乘
  const REGIONS = Object.entries(E.REGION_ZH);
  const CIRCLE_CAT = { phys: '物理', spec: '特殊', def: '防禦' };

  const circleLevel = count => Math.min(3, Math.max(1, count));
  const countRegion = (units, region) => units.filter(u => u && !u.ko && u.pair.tags?.includes(region)).length;
  const countRegions = units => Object.fromEntries(REGIONS.map(([, zh]) => [zh, countRegion(units, zh)]));
  // 只在換隊時回寫設定。開場和每筆行動各自依當下還在場的拍組計算。
  function refreshCircleLevels(units, field) {
    if (!Array.isArray(field?.circles)) return;
    for (const c of field.circles) {
      if (c?.region) c.level = circleLevel(countRegion(units, c.region));
    }
  }

  const WEATHER = { none: '無', sunny: '晴天', 'sunny+ex': 'EX 晴天', rain: '下雨', 'rain+ex': 'EX 下雨', sandstorm: '沙暴', hail: '冰雹' };
  const TERRAIN = { none: '無', electric: '電氣場地', 'electric+ex': 'EX 電氣場地', grass: '青草場地', 'grass+ex': 'EX 青草場地', psychic: '精神場地', 'psychic+ex': 'EX 精神場地' };
  const ZONE = { none: '無', ...Object.fromEntries(Object.entries(E.ZONE_ZH).flatMap(([type, zh]) => [[type, zh], [type + '+ex', 'EX ' + zh]])) };

  // 行動清單裡的「瀕死退場」：這一筆讓拍組退場，之後不能再行動
  const FAINT = { key: 'faint', kind: 'faint', name: '瀕死退場', attack: false };
  // 對手行動：這一筆是對手用某一招打我方，發動招式、被打到和沒命中時的效果，不算我方受到的傷害。
  // aim：'one' 選打誰、'all' 打我方全體、null 沒有打我方；'pick' 兩種都能選：拍組招式（資料寫單體，模擬器當成打全體，沒有實測）和沒有招式資料的對手
  const PLAIN = { zh: '招式攻擊', cat: '物理', target: '單體' }, PLAIN_SYNC = { ...PLAIN, zh: '拍組招式' };
  function foeActionsOf(st, e) {
    const known = e.moves.length > 0, sync = known ? e.sync : PLAIN_SYNC;
    const out = (known ? e.moves : [PLAIN]).filter((m, i, all) => all.findIndex(x => x.zh === m.zh) === i).map(m => ({ move: m, sync: false, aim: !known ? 'pick' : m.target === '單體' ? 'one' : m.target === '全體' ? 'all' : null }));
    if (sync) out.push({ move: sync, sync: true, aim: 'pick' });
    return out.map(o => ({ ...o, key: o.move.zh, kind: 'foe', name: o.move.zh, attack: false, noData: !known, canMiss: E.foeCanMiss(st, o.move, o.sync) }));
  }

  // 這一格拍組能排進清單的行動
  function selectMove(opts, key, foe) {
    return opts.find(o => o.key === key) ||
      (foe ? opts.find(o => o.move.cat === '物理' || o.move.cat === '特殊') : opts[0]) || null;
  }

  // 行動清單記的是招式的 key：從拍組資料找回名稱，找不到是 undefined
  function moveName(pairs, key) {
    for (const p of pairs) {
      const m = [...p.moves, ...(p.learnable || []), ...(p.formMoves || []), p.teraMove, p.followUpMove].find(x => x && 'm' + x.id === key) || (p.otherMax || []).find(x => 'max' + x.id === key);
      if (m) return m.name;
    }
  }
  // 沒有算出招式的那一筆（拍組瀕死、格子空著）：照選的 key 寫，不認得的照原樣
  const keyName = (pairs, key) => key === FAINT.key ? FAINT.name : moveName(Object.values(pairs), key) || GROUP_ZH[key] || key;

  function actionsOf(u) {
    const out = u.moves.map(m => ({ key: 'm' + m.id, kind: 'move', moveId: m.id, move: E.moveInForm(u, m) }));
    if (u.sync) out.push({ key: 'sync', kind: 'sync', move: E.moveInForm(u, u.sync) });
    // 極巨化招式：max 的 key 是 'max'（舊的行動清單照用），其他的是 'max' + 編號
    if (u.max) out.push({ key: 'max', kind: 'max', move: u.max }, ...u.otherMax.map(m => ({ key: 'max' + m.id, kind: 'max', moveId: m.id, move: m })));
    const strike = (u.slot.ex6 && /^strike/.test(u.role)) || (u.slot.exRole && /^strike/.test(u.exRole || ''));
    return out.map(o => {
      const attack = o.move.cat === 'phys' || o.move.cat === 'spec';
      const all = o.move.target === 'oppAll' || (o.kind === 'max' && u.passives.some(p => p.maxTargetsAll)) || (o.kind === 'sync' && strike) || E.targetsAllByPassive(u, o.move);
      const twin = out.some(x => x !== o && x.move.name === o.move.name);   // 有 6 組的兩個極巨化招式同名，一個物理、一個特殊
      return { ...o, name: o.move.name + (twin ? `（${CIRCLE_CAT[o.move.cat]}）` : ''), group: GROUP_ZH[o.move.group] || '招式', attack, canMiss: o.kind === 'move' && o.move.acc > 0 && (attack || o.move.target === 'oppAll' || o.move.target === 'opp1') && !u.passives.some(p => p.sureHit), pickFoe: o.move.target === 'opp1' && !all, pickAlly: o.move.target === 'ally1' };
    });
  }

  // 隊伍會打出哪些屬性、物理還是特殊、看對手的防禦還是特防：決定對手和我方卡片上要列哪些欄位
  function profileOf(units, foes = []) {
    const types = [], cats = [], defs = [], dropStats = new Set();
    const addCondition = cond => {
      if (cond?.k === 'targetStatDown') dropStats.add(cond.stat);
      if (cond?.k === 'and' || cond?.k === 'or') cond.of.forEach(addCondition);
    };
    for (const u of units) {
      if (!u) continue;
      // 設定欄位也要涵蓋每一種型態的招式和瀕死前的被動攻擊。
      const moves = actionsOf(u).map(o => o.move);
      if (u.pair?.forms) moves.push(...u.opening.moves, u.opening.sync, ...u.formMoves, ...Object.values(u.pair.forms).flatMap(f => f.sync || []));
      moves.push(...moves.filter(m => m.overrideIf).map(m => ({ ...m, ...m.overrideIf.set })));
      if (u.passives.some(p => p.triggers?.some(t => t.on === 'beforeFaint' && t.do.some(e => e.op === 'explosion')))) moves.push(E.EXPLOSION);
      for (const move of moves) {
        if (move.cat !== 'phys' && move.cat !== 'spec') continue;
        if (!cats.includes(move.cat)) cats.push(move.cat);
        const def = move.defStat || (move.cat === 'phys' ? 'def' : 'spd');
        if (!defs.includes(def)) defs.push(def);
        // 只把指定能力的降幅放到前面；看七種能力總降幅的招式保留收合。
        const drops = move.powerByTargetDrops;
        if (drops && drops.length < 7) for (const stat of drops) dropStats.add(stat);
        for (const bonus of move.powerIf || []) addCondition(bonus.cond);
        // 「鬥也的策略」這類被動：招式屬性會變成對手的弱點屬性，那些屬性也要列
        for (const m of [move, ...foes.map(e => E.moveAgainst(u, move, e))]) {
          const t = m.type || u.pair.type;
          if (t && !types.includes(t)) types.push(t);
        }
      }
      // 已套用的被動包含所選的石盤與潛能。自己升能力增傷不需要對手欄位。
      for (const passive of u.passives) for (const bonus of passive.power || []) {
        if (bonus.target === 'enemy' && bonus.stat) dropStats.add(bonus.stat);
        addCondition(bonus.cond);
      }
      // 揮指會使出的招式物理、特殊都有；屬性太多，不列
      if (moves.some(m => E.METRONOME[m.id])) for (const [list, all] of [[cats, ['phys', 'spec']], [defs, ['def', 'spd']]]) list.push(...all.filter(x => !list.includes(x)));
    }
    return { types, cats, defs, dropStats: [...dropStats] };
  }

  // 這一組有沒有「拍組太晶化」的被動（開場還沒太晶化的才需要手動開關）
  const canTera = u => u.passives.some(p => (p.triggers || []).some(tr => (tr.do || []).some(ef => ef.op === 'tera')));
  // 這一組會不會超級進化（遊戲裡是第一次拍組招式時才超級進化，這裡可以手動提早）
  const canMega = u => !!u.pair.megaScale;
  // 受到對手攻擊才會換的型態（露璃娜（2021冬季）的解凍頭）：可以加對手行動，也可以手動換
  const foeFormKey = u => Object.keys(u.pair.forms || {}).find(k => u.pair.forms[k].byFoe) || null;
  const foeForm = u => { const k = foeFormKey(u); return k && { name: u.pair.forms[k].name, on: u.form === k, by: u.passives.some(p => p.triggers?.some(t => t.foeMoveCat)) ? '物理招式' : '招式' }; };

  const set = (v, apply) => { if (v != null && v !== '') apply(v); };
  const AILMENTS = Object.keys(E.STATUS_ZH).filter(k => !E.INTERFERENCE.includes(k));
  const STATES = Object.keys(E.OTHER_STATES);   // 禁止替換、無法閃避：規則「異常／妨害無效」擋不住
  function migrateFoeStatus(foe) {
    if (foe.status !== '' && !Object.hasOwn(E.STATUS_ZH, foe.status)) return foe;
    const { status, ...rest } = foe;
    const converted = { ailment: AILMENTS.includes(status) ? status : '' };
    for (const k of E.INTERFERENCE) converted[k] = status === k;
    return { ...converted, ...rest };
  }

  const NO_STAGES = { atk: 0, def: 0, spa: 0, spd: 0, spe: 0, acc: 0, eva: 0, crit: 0 };
  // 手動設定的能力階段：要害等級 0～3，其他 −6～+6；不是這個範圍的整數就不套用
  function applyStages(unit, overrides) {
    for (const stat of Object.keys(NO_STAGES)) {
      const value = overrides[stat];
      const min = stat === 'crit' ? 0 : -6, max = stat === 'crit' ? 3 : 6;
      if (Number.isInteger(value) && value >= min && value <= max) unit.stages[stat] = value;
    }
  }

  function applyFoeStatus(e, overrides, rules) {
    overrides = migrateFoeStatus(overrides);
    applyStages(e, overrides);
    if (e.defDropImmune && overrides.def < 0) e.stages.def = 0;
    for (const t of Object.keys(overrides.rebuff || {})) set(overrides.rebuff[t], v => { e.rebuff[t] = v; });
    if (typeof overrides.brkPhys === 'boolean') e.brk.phys = overrides.brkPhys ? Infinity : 0;
    if (typeof overrides.brkSpec === 'boolean') e.brk.spec = overrides.brkSpec ? Infinity : 0;
    if (!rules.has('I')) applyStatus(e, overrides);
    applyStates(e, overrides);
  }

  function applyStates(unit, overrides, lasting = () => ({ until: Infinity, acts: Infinity })) {
    for (const k of STATES) {
      if (overrides[k] === true) unit.states[k] = lasting(k);
      if (overrides[k] === false) delete unit.states[k];
    }
  }

  function applyStatus(unit, overrides, lasting = () => ({ until: Infinity, acts: Infinity })) {
    if (overrides.ailment === '' || AILMENTS.includes(overrides.ailment)) {
      for (const k of AILMENTS) delete unit.status[k];
      if (overrides.ailment) unit.status[overrides.ailment] = lasting(overrides.ailment);
    }
    for (const k of E.INTERFERENCE) {
      if (overrides[k] === true) unit.status[k] = lasting(k);
      if (overrides[k] === false) delete unit.status[k];
    }
  }

  function applyActorStatus(st, u, overrides) {
    if (Number.isFinite(overrides.hpPct)) E.setAllyHp(st, u, overrides.hpPct);
    applyStages(u, overrides);
    if (typeof overrides.critNext === 'boolean') u.critNext = overrides.critNext;
    applyStatus(u, overrides, k => ({
      until: k === 'flinch' || k === 'freeze' ? st.t + st.cfg.flinchSec : Infinity,
      acts: k === 'confusion' ? st.cfg.confusionActs : Infinity,
    }));
    applyStates(u, overrides, () => ({ until: Infinity, acts: st.cfg.restrainedActs }));
  }

  // 引擎和拍組資料裡的說明是寫給對戰模擬器的：這一頁每次行動前計量槽都是滿的，只講計量槽增減的那幾行不列（隨機抽到什麼、講的是「招式計量槽填充」這一招的還是要列）；「模擬」的說法換掉
  const plain = list => (list || []).filter(t => !/計量槽(?!填充)/.test(t.replace(/^［[^］]*］/, '')) || /隨機抽選，/.test(t))
    .map(t => t.replace(/模擬當作/g, '這裡當作').replace(/未模擬/g, '這裡不算'));
  // 命中率、要害機率寫在「沒命中」「擊中要害」旁邊（step.acc、hits[pos].pCrit），不另外列成注意事項；文字照 engine.js 的 res.warn
  const ODDS = /^命中率約 [\d–]+%|^對.+的要害機率 \d+%/;
  const notes = list => plain((list || []).filter(t => !ODDS.test(t)));

  // 逐筆的聲援記在 field 的哪一項：道館對戰和傷害挑戰分開存，切換模式互不影響；激鬥訓練和塔沒有聲援
  const cheerKey = mode => (mode === 'challenge' ? 'challengeCheer' : mode === 'sparring' || mode === 'tower' ? null : 'cheer');

  function readZones(field) {
    const fieldValue = (effect, key) => effect ? effect[key] + (effect.ex ? '+ex' : '') : 'none';
    return {
      zone: fieldValue(field.zone, 'type'),
      weather: fieldValue(field.weather, 'key'),
      terrain: fieldValue(field.terrain, 'type'),
      circles: Object.values(field.circles).map(c => ({ region: c.tag, cat: c.cat, level: Math.min(3, c.level || 1) })),
    };
  }
  function readField(st) {
    return {
      ...readZones(st.field),
      cheer: st.cheer, challengeCheer: st.cheer,
      syncBuff: st.syncBuff,
      gaugeAccel: E.hasGaugeAccel(st),
      physDR: st.field.physDR?.until > st.t, specDR: st.field.specDR?.until > st.t,
      oppPhysDR: st.field.oppPhysDR, oppSpecDR: st.field.oppSpecDR, oppSyncBuff: st.foeSyncBuff > 0,
      oppNoRaise: st.field.oppNoRaise?.until > st.t,
    };
  }

  function applyField(st, fieldIn, cheer) {
    if (typeof fieldIn[cheer] === "boolean") st.cheer = fieldIn[cheer];
    if (typeof fieldIn.gaugeAccel === 'boolean') st.field.gaugeAccel = fieldIn.gaugeAccel ? { until: Infinity } : null;
    for (const key of ['physDR', 'specDR']) {
      if (typeof fieldIn[key] === 'boolean') st.field[key] = fieldIn[key] ? { until: Infinity } : null;
    }
    set(fieldIn.syncBuff, v => { st.syncBuff = v; });
    set(fieldIn.zone, v => { st.field.zone = v === 'none' ? null : { type: v.replace('+ex', ''), ex: /\+ex$/.test(v), until: Infinity }; });
    for (const [field, key, choices] of [['weather', 'key', WEATHER], ['terrain', 'type', TERRAIN]]) {
      const value = fieldIn[field];
      if (typeof value !== 'string' || !Object.hasOwn(choices, value)) continue;
      const [name, ex] = value.split('+');
      st.field[field] = name === 'none' ? null : { [key]: name, ex: ex === 'ex', until: Infinity };
    }
    for (const key of ['oppPhysDR', 'oppSpecDR']) {
      if (typeof fieldIn[key] === 'boolean') st.field[key] = fieldIn[key];
    }
    if (typeof fieldIn.oppNoRaise === 'boolean') st.field.oppNoRaise = fieldIn.oppNoRaise ? { until: Infinity } : null;
    // 對手的氣魄：手動設，或加一筆對手的拍組招式；現有的效果都只看有沒有提高
    if (typeof fieldIn.oppSyncBuff === 'boolean') st.foeSyncBuff = fieldIn.oppSyncBuff ? 1 : 0;
    if (Array.isArray(fieldIn.circles)) {
      for (const k of Object.keys(st.field.circles)) delete st.field.circles[k];
      for (const c of fieldIn.circles) {
        const r = REGIONS.find(x => x[1] === c.region);
        if (!r || !CIRCLE_CAT[c.cat]) continue;
        const key = `${r[0]}_${c.cat}`;
        st.field.circles[key] = { key, name: `${c.region}鬥陣（${CIRCLE_CAT[c.cat]}）`, cat: c.cat, tag: c.region, level: c.level, until: Infinity };
      }
    }
  }

  /* ctx = {
   *   gym, pairs, team, leader, round, tickets, cheer, ruleSet, config,
   *   rules:  [ 'A', 'N', 'S', … ]（引擎 RULE_ZH 的代碼；沒填就照這一輪的規則）,
   *   mode:'challenge' 時另有 challenge: { weak, count:1|3, def, spd, rule?（傷害激鬥的規則代碼）, seRule?:true（再加道館對戰的規則 S：效果絕佳的傷害＋50%）, cheer?（道館對戰的聲援；不看上面的 cheer，逐筆的 field 看 challengeCheer，不看 cheer） },
   *   foes:   { left|center|right: { present, hpPct, atk, def, spa, spd, spe, acc, eva, crit, rebuff:{屬性:階}, brkPhys, brkSpec, status } },
   *   allies: [ { hpPct, halfHpUsed, pinchUsed, hpDropUsed, teamPinchOff, atk, spa, tera?:true（開場就太晶化，不用等拍組招式）, mega?:true（開場就超級進化）, form?:true（開場就是被對手打過才會變的型態） } ×3 ],
   *   field:  { syncBuff, weather, terrain, gaugeAccel, physDR, specDR（我方場地的減輕物理／特殊傷害狀態）, oppPhysDR, oppSpecDR, oppSyncBuff（對手的氣魄有沒有提高，true／false）, oppNoRaise（對手場地的能力無法提升狀態）, zone:'none'|'屬性'|'屬性+ex', circles:[ { region:'伽勒爾', cat:'phys'|'spec'|'def', level:1..3 } ] },
   *   actions:[ { slot, key, target, ally, crit:'1'|'0', miss?:true, seed?（這一筆擲骰用的種子，沒有就用第幾筆）, actor?:{hpPct, atk, def, spa, spd, spe, acc, eva, crit, critNext, ailment, confusion, flinch, trap, tera?:true（這一筆之前太晶化）, mega?:true（這一筆之前超級進化）, form?:true（這一筆之前被對手打到換了型態）}, boosts?:{phys, spec, sync, seNext} } ],
   *   miss＝這一招沒命中（只對 canMiss 的招式有效）。
   *   對手行動：{ foe:'left'|'center'|'right', key:對手招式的名稱, slot:打我方哪一格, all?:true|false（打不打全體，只有拍組招式和沒有招式資料的對手看這個）, foeMoveType?:沒有招式資料時那一招的屬性, foeMovePhys?:true（沒有招式資料時，那一招是物理招式）, miss?:true（沒命中）, seed? }。
   *   config.randomSeed＋每一筆的 seed 決定擲骰結果：同樣的種子每次算出來都一樣。
   *   boosts 只覆寫這一招適用的出招前狀態，未指定就延用引擎累積的值。
   * }
   * foes／allies／field 裡沒填（null）的欄位照開場狀態，含首次上場時的被動。 */
  // 每一筆行動自己的亂數種子：整頁的種子混合這一筆的種子
  // 行動卡片「出招前」的階段和場上狀態：打到對手的招式照傷害當下的（等計量槽時對手出招、奪走能力後攻擊都會改），
  // 再標出公式沒算的：要害不算對手提高的防禦和自己下降的攻擊，招式效果無視對手提高的防禦
  function shownStages(before, present, res) {
    if (!before) return null;
    const at = res.stagesAtHit || before;
    const out = { actor: at.actor, foes: Object.fromEntries(present.map(p => [p, at.foes[p]])), field: readField(at) };
    const ignored = { actor: {}, foes: {} };
    const used = res.hits.map(hh => [hh.pos, hh.d.usedStages]).filter(([, x]) => x);
    for (const [p, x] of used) {
      if ((out.foes[p]?.[x.dk] || 0) > 0 && x.dStage === 0) (ignored.foes[p] ||= {})[x.dk] = x.crit ? '要害' : '招式';
    }
    if (used.length && used.every(([, x]) => (out.actor[x.sk] || 0) < 0 && x.aStage === 0)) ignored.actor[used[0][1].sk] = '要害';
    return { ...out, ignored };
  }

  // 「沒有生效的加成」缺的條件，換成這一筆出招前的設定（和卡片上能改的是同一組），剛好成立就好：HP 剛到、能力和增強 1 階。
  // 這一筆的設定裡改不了的（對手的弱點和 HP、招式用過幾次、只剩自己…）回傳 null
  // 沒指定哪一種的（任一天氣、任一異常…）用拍組自己沒有另外加成的那一種：冰雹、睡眠、和招式不同屬性的場地和領域。隊友對冰雹、睡眠有加成的話會算進去
  function meetCond(cond, step, pos, R) {
    const c = typeof cond === 'string' ? { k: cond } : cond || {};
    const { unit, action, opt, beforeField, beforeFoes } = step;
    const move = E.moveAgainst(unit, opt.move, R.foes[pos]), type = move.type === 'stellar' ? 'normal' : move.type || unit.pair.type;
    const foe = x => ({ foes: { [pos]: x } }), ailing = k => (AILMENTS.includes(k) ? { ailment: k } : { [k]: true });
    const other = list => Object.keys(list).find(k => k !== 'none' && !k.startsWith(type));
    const circle = (region, cat) => ({ field: { circles: [...(action.field?.circles || beforeField.circles).filter(x => x.region !== region || x.cat !== cat), { region, cat, level: circleLevel(step.regionCount[region]) }] } });
    switch (c.k) {
      case 'crit': return { crit: '1' };
      case 'pinch': return { actor: { hpPct: Math.floor(E.PINCH_HP_PCT) } };
      case 'hpReduced': return { actor: { hpPct: 99 } };
      case 'unscathed': return { actor: { hpPct: 100 } };
      case 'hpAtLeastHalf': return { actor: { hpPct: 50 } };
      case 'hpAtLeast': return { actor: { hpPct: c.n } };
      case 'selfAilment': return { actor: { ailment: 'poison' } };   // 灼傷會降攻擊，冰凍一輪到自己就解除
      case 'selfStatusKind': return { actor: ailing(c.kind) };
      case 'selfStatUp': return { actor: { [c.stat]: c.n || 1 } };
      case 'selfStatDown': return { actor: { [c.stat]: -1 } };
      case 'mega': return unit.pair.megaScale ? { actor: { mega: true } } : null;
      case 'form': return foeFormKey(unit) === c.form ? { actor: { form: true } } : null;
      case 'physBoost': return { boosts: { phys: c.n || 1 } };
      case 'specialBoost': return { boosts: { spec: c.n || 1 } };
      case 'syncBoost': return { boosts: { sync: 1 } };
      case 'targetStatDown': return foe({ [c.stat]: -1 });
      case 'targetNotRaised': { const now = { ...beforeFoes[pos], ...action.foes?.[pos] }; return foe(Object.fromEntries(Object.keys(NO_STAGES).filter(k => now[k] > 0).map(k => [k, 0]))); }
      case 'targetRebuff': return foe({ rebuff: { ...action.foes?.[pos]?.rebuff, [type]: -1 } });
      case 'targetBreak': return foe({ [c.cat === 'spec' ? 'brkSpec' : 'brkPhys']: true });
      case 'targetStatusKind': return foe(ailing(c.kind));
      case 'targetAilment': case 'targetStatus': return foe({ ailment: 'sleep' });
      case 'targetInterference': return foe({ flinch: true });
      case 'targetConfused': return foe({ confusion: true });
      case 'targetFlinched': return foe({ flinch: true });
      case 'sunny': case 'rain': return { field: { weather: c.k } };
      case 'weather': return { field: { weather: (c.key || 'hail') + (c.ex ? '+ex' : '') } };
      case 'anyField': return { field: { weather: 'hail' } };
      case 'noWeather': return { field: { weather: 'none' } };
      case 'terrain': return { field: { terrain: c.type } };
      case 'anyTerrain': return { field: { terrain: other(TERRAIN) } };
      case 'zone': return { field: { zone: c.type || other(ZONE) } };
      case 'circle': { const [region, cat] = c.key.split('_'); return circle(E.REGION_ZH[region], cat); }
      case 'anyCircle': return circle(REGIONS[0][1], move.cat === 'phys' ? 'spec' : 'phys');
      case 'gaugeAccel': case 'allyFieldEffect': return { field: { gaugeAccel: true } };
      case 'physDR': case 'specDR': return { field: { [c.k]: true } };
      case 'hasSyncBuff': return { field: { syncBuff: 1 } };
      case 'noSyncBuff': return { field: { syncBuff: 0 } };
      case 'foeSyncBuff': return { field: { oppSyncBuff: true } };
      case 'not': return ['physDR', 'specDR'].includes(c.of) || ['physDR', 'specDR'].includes(c.of?.k) ? { field: { [c.of.k || c.of]: false } } : null;
      case 'and': { const all = c.of.map(x => meetCond(x, step, pos, R)); return all.every(Boolean) ? all.reduce(addSettings, {}) : null; }
      case 'or': return c.of.map(x => meetCond(x, step, pos, R)).find(Boolean) || null;
      default: return null;
    }
  }
  // 兩份設定合在一起，後面的優先；foes 逐個目標合
  function addSettings(a, b) {
    const out = { ...a, ...b };
    for (const k of ['actor', 'boosts', 'field']) if (a[k] && b[k]) out[k] = { ...a[k], ...b[k] };
    if (a.foes && b.foes) out.foes = Object.fromEntries([...new Set([...Object.keys(a.foes), ...Object.keys(b.foes)])].map(p => [p, { ...a.foes[p], ...b.foes[p] }]));
    return out;
  }
  // 補上條件之後的這一筆行動（step 是 R 的其中一筆）：看對手的條件，positions 每一隻都要成立。改不了的是 null
  function meetAction(cond, step, positions, R) {
    const all = positions.map(p => meetCond(cond, step, p, R));
    return all.every(Boolean) ? all.reduce(addSettings, step.action) : null;
  }

  const mixSeed = (a, b) => Math.imul((a ^ Math.imul(b >>> 0, 0x9E3779B1)) >>> 0, 0x85EBCA6B) >>> 0;

  function run(ctx) {
    const sparring = ctx.mode === 'sparring' ? SPARRING[ctx.sparringStage] || SPARRING.hop : null;
    const challenge = sparring ? { ...sparring, def: 83, spd: 83 } : ctx.mode === 'challenge' ? ctx.challenge : null;
    const tower = ctx.mode === 'tower';
    if (tower) {
      ctx = { ...ctx, gym: ctx.towerStage, leader: 'tower', round: 1, cheer: false, rules: null, ruleSet: 0 };
    }
    if (challenge) {
      const { weak, def, spd, rule, seRule } = challenge;
      const stats = { hp: Infinity, def, spd };
      const npcs = Object.fromEntries(POS.map(p => [p, { mon: ctx.challengeLineup?.[p]?.mon || '挑戰對手' }]));
      if (sparring) npcs.center = { trainer: sparring.trainer, mon: sparring.mon };
      const gym = {
        leaders: [{ key: 'challenge', weakKey: weak, npcs, rules: [[['E', ...(rule ? [rule] : []), ...(seRule ? ['S'] : [])]]] }],
        rounds: [{ center: stats, side: stats }],
        // 下降抗性：防禦、特防都是 5（校正影片 2–4）。沒有「異常狀態妨害解除後無效」（傷害挑戰照 PasioNavi；激鬥訓練沒有資料，是推測）
        mechanics: { challenge: { defMit: 5, spdMit: 5, noStatusNull: true } },
        tickets: Array(3).fill({ buff: 0, time: '3:00' }),
      };
      ctx = { ...ctx, gym, leader: 'challenge', round: 1, cheer: challenge.cheer, rules: null, ruleSet: 0 };
    }
    const foesIn = ctx.foes || {}, alliesIn = ctx.allies || [], fieldIn = ctx.field || {};
    const enemyStart = {};
    for (const p of POS) {
      const f = foesIn[p] || {};
      enemyStart[p] = { hpPct: challenge ? (p === 'center' || challenge.count === 3 ? 100 : 0) : (f.present === false ? 0 : (f.hpPct ?? 100)), stages: NO_STAGES, status: [] };
    }
    // trial：擊倒成功率的其中一次模擬。傷害亂數、要害、命中、機率效果全部照機率抽，用它當種子
    const trial = ctx.trial != null, trialOnly = trial && !!ctx.trialOnly;
    const summary = trialOnly || ctx.ranking;
    const seed = (Number(trial ? ctx.trial : ctx.config?.randomSeed) || 0) >>> 0;
    // 對手不自己行動：引擎的「我方每 N 次行動，對手行動一次」設成 N＝Infinity，永遠輪不到。foeActs: false 讓需要受擊的同步招式視為已開放。
    // gaugeDuringAnim: false：計量槽每次都會補滿（still），動畫期間不用一段一段累積，計算快兩三成，結果一樣
    const st = E.createBattle({
      peers: trialOnly && ctx.peers, reads: ctx.reads,
      gym: ctx.gym, leader: ctx.leader, round: ctx.round, tickets: ctx.tickets, cheer: ctx.cheer, ruleSet: ctx.ruleSet, rules: ctx.rules,
      team: ctx.team, pairs: ctx.pairs, config: { ...(ctx.config || {}), randomSeed: seed, trialOnly, summary, previewBuddyMoves: true, damageInsights: !summary, damageRoll: trial || ctx.config?.damageRoll === 'roll' ? 'roll' : 'min',
        ...(trial && { chanceAssume: 'roll', randomAssume: 'roll', missAssume: 'roll' }), foesStand: ctx.standing === true, enemyMode: 'actions', enemyEvery: Infinity, foeActs: false, gaugeDuringAnim: false }, enemyStart,
    });
    // 時間不走、計量槽補滿：每次引擎動過之後都撥回去。有些威力看計量槽的格數，所以補到真正的上限，不能當成無限。
    const still = () => { st.t = 0; st.gauge = st.gaugeMax = E.gaugeCap(E.DEFAULT_CONFIG, st.rules); };
    still();
    const profile = !summary && profileOf(st.units, Object.values(st.enemies));

    // 開場狀態（還沒套用手動調整）：畫面上的預設值。場地和對手的在下面，要套用它們自己的手動調整之前才讀
    const base = !summary && {
      rules: [...E.rulesFor(ctx.gym, st.leader, ctx.round, ctx.ruleSet)],
      allies: st.units.map(u => u && { atk: u.stages.atk, spa: u.stages.spa, upPhys: u.upNext.phys, upSpec: u.upNext.spec, upSync: u.upNext.sync, seNext: u.seNext,
        tera: !!u.tera, canTera: canTera(u), mega: !!u.mega, canMega: canMega(u), foeForm: foeForm(u) }),
    };

    // 手動調整
    const zeroHp = a => Number.isFinite(a?.hpPct) && a.hpPct <= 0;
    const startsFainted = a => a.ko || zeroHp(a);
    st.units.forEach((u, i) => {
      const a = alliesIn[i] || {};
      if (!u) return;
      set(a.atk, v => { u.stages.atk = v; }); set(a.spa, v => { u.stages.spa = v; });
      // 舊存檔的起始增強仍然先套用，後續隊友給的階數才能照原本順序累加。
      set(a.upPhys, v => { u.upNext.phys = v; }); set(a.upSpec, v => { u.upNext.spec = v; }); set(a.upSync, v => { u.upNext.sync = v; });
      if (typeof a.seNext === 'boolean') u.seNext = a.seNext;
      u.halfHpUsed = a.halfHpUsed === true;
      u.pinchUsed = a.pinchUsed === true;
      u.hpDropUsed = a.hpDropUsed === true;
      u.teamPinchOff = a.teamPinchOff === true;
    });
    // 先退場、再一次設定三組的 HP：輸入的是被動回復之前的 HP，和拍組的順序無關
    E.faintAllies(st, alliesIn.flatMap((a, i) => a && startsFainted(a) ? [i] : []));
    const openHp = st.units.flatMap((u, i) => u && !u.ko && Number.isFinite(alliesIn[i]?.hpPct) ? [[u, alliesIn[i].hpPct]] : []);
    const openUp = st.units.map(u => u && { ...u.upNext });
    E.setAlliesHp(st, openHp);
    for (const [u, typed] of openHp) {
      const [phys, spec] = ['phys', 'spec'].map(k => u.upNext[k] - openUp[u.idx][k]);
      if (!summary && (u.hpPct > typed || phys || spec)) base.allies[u.idx].hpResult = { hp: u.hpPct, phys, spec };
    }
    st.units.forEach((u, i) => {
      const a = alliesIn[i] || {};
      if (!u) return;
      if (!startsFainted(a) && a.tera === true) E.terastallize(st, u);
      if (!startsFainted(a) && a.mega === true) E.megaEvolve(st, u);
      if (!startsFainted(a) && a.form === true && foeFormKey(u)) E.changeForm(st, u, foeFormKey(u));
    });
    // 結果裡的 units 是整串行動跑完之後的，所以卡片上開場的能力值、鬥陣的拍組數現在先算好
    const startStats = !summary && st.units.map(u => u && Object.fromEntries(['hp', 'atk', 'spa', 'spe'].map(k => [k, Math.floor(E.survivorStat(u, k, u.base[k] + u.formFlat[k]))])));
    const regionCount = !summary && countRegions(st.units);
    const startForms = !summary && st.units.map(u => u && { mega: !!u.mega, tera: !!u.tera });
    // 輸入的 HP、開場就超級進化或太晶化都可能改變場地和對手，所以現在才讀
    if (!summary) Object.assign(base, readField(st), {
      foes: Object.fromEntries(POS.map(p => {
        const e = st.enemies[p];
        return [p, { ...e.stages, rebuff: { ...e.rebuff }, brkPhys: e.brk.phys > 0, brkSpec: e.brk.spec > 0, status: Object.keys(e.status), states: Object.keys(e.states) }];
      })),
    });
    if (ctx.refreshCircles) refreshCircleLevels(st.units, fieldIn);
    applyField(st, fieldIn, cheerKey(ctx.mode));
    for (const p of POS) {
      const f = foesIn[p] || {}, e = st.enemies[p];
      applyFoeStatus(e, f, st.rules);
    }
    E.keepOpen(st);   // 開場設定讓「封印條件：無」的招式開放過，第一筆再改掉也一直開放

    // 開場（首次上場時的被動、手動超級進化等）擲骰抽到的結果：用整頁的種子，只有換整頁的種子才會重抽
    const startRolls = !summary && plain(st.events).filter(t => t.includes('擲骰'));

    // 逐筆執行
    const critDefault = st.cfg.critAssume;
    const dealt = { left: 0, center: 0, right: 0 };
    const steps = [];
    const opening = !summary && { ...E.snapshot(st), field: readField(st) };
    // 這次行動打到每隻對手的結果，順便加進累計
    const readHit = hh => {
      const hit = { analysis: hh.d.analysis, overkill: hh.overkill || 0, avg: hh.d.avg, min: hh.d.min, max: hh.d.max, dealt: hh.d.zero ? 0 : hh.dealt, zero: hh.d.zero || null, pCrit: hh.d.pCrit, ...(hh.d.strikeCrit && { strikeCrit: hh.d.strikeCrit }), lines: hh.d.lines };
      dealt[hh.pos] += hit.dealt;
      return hit;
    };
    const readHits = res => Object.fromEntries(res.hits.map(hh => [hh.pos, readHit(hh)]));
    // 被動的追加傷害（破滅之願等）：同一隻可能也被招式打到，另外列
    const readExtra = res => (res.extra || []).map(hh => ({ ...readHit(hh), pos: hh.pos, name: hh.name, slot: hh.slot, moveId: hh.moveId }));
    // 搜尋只看有沒有在擊倒前卡住、各目標扣了多少血。一般試算仍保留完整時間軸。
    let stuck = false, cleared = false;
    function record(res, lost = false) {
      stuck ||= lost || !!res?.unusable;
      for (const hit of res?.hits || []) if (!hit.d.zero) dealt[hit.pos] += hit.dealt;
      for (const hit of res?.extra || []) if (!hit.d.zero) dealt[hit.pos] += hit.dealt;
      cleared = POS.every(p => !(st.enemies[p].hp > 0));
    }
    for (const [i, a] of (ctx.actions || []).entries()) {
      if (cleared) break;
      const u = st.units[a.slot];
      // 行動當下誰還在場：選單照這一筆的狀態列，後面才退場的拍組前面仍可選
      if (ctx.refreshCircles) refreshCircleLevels(st.units, a.field);
      const alive = st.units.map(x => !!x && !x.ko);
      const hpFaint = a.key !== FAINT.key && zeroHp(a.actor);
      const only = challenge && challenge.count === 1;
      // 保留排軸索引供編輯、比較與時間軸使用，跳過所有行動效果。
      if (a.paused === true) {
        if (trialOnly) { record(); continue; }
        const foe = a.foe && (only ? 'center' : a.foe);
        const opts = foe ? foeActionsOf(st, st.enemies[foe]) : u ? actionsOf(u) : [];
        const move = !foe && a.key === FAINT.key ? FAINT : selectMove(opts, a.key, foe);
        const opt = { ...move, name: '已停用・' + (move?.name || keyName(ctx.pairs, a.key) || '行動') };
        steps.push({ action: a, unit: foe ? null : u, foe, alive, opts, opt, hits: {}, dmg: 0,
          warn: [], events: [], after: E.snapshot(st), fieldAfter: readField(st), rolled: false });
        continue;
      }
      E.seedRolls(st, mixSeed(seed, a.seed ?? i));
      if (st.peers) for (const peer of st.peers) E.seedRolls(peer, mixSeed(peer.seed, a.seed ?? i));
      const rolls = st.rolls;
      st.cfg.critAssume = trial ? 'roll' : a.crit === '1' ? 'hit' : 'miss';
      if (a.foe) {
        const foe = only ? 'center' : a.foe, opts = foeActionsOf(st, st.enemies[foe]);
        const opt = selectMove(opts, a.key, true);
        // 沒有對手招式的資料時，隊上有效果看屬性、看是不是物理招式才需要選
        const asks = opt.noData ? st.units.filter((x, k) => alive[k]).flatMap(x => x.passives).flatMap(p => p.triggers || []).filter(t => t.on === (opt.sync ? 'hitBySync' : 'hitByMove')) : [];
        // 擋下對手招式時的效果也可能看是不是物理招式（米莫莎的碉堡）；對手的拍組招式擋不下
        const guards = opt.noData && !opt.sync ? st.units.filter((x, k) => alive[k] && x.protecting).flatMap(x => x.moves.find(m => m.id === x.protecting).onGuard || []) : [];
        const foeMoveTypes = [...new Set(asks.map(t => t.foeMoveType).filter(Boolean))], foeMovePhys = asks.some(t => t.foeMoveCat) || guards.some(ef => ef.if?.k === 'foeMoveCat');
        const all = opt.aim === 'pick' ? a.all ?? opt.sync : undefined;
        const res = E.act(st, { kind: 'foe', foe, move: opt.noData ? { ...opt.move, typeKey: a.foeMoveType, cat: a.foeMovePhys ? '物理' : '特殊' } : opt.move, sync: opt.sync, slot: a.slot, all, miss: a.miss === true }, !trialOnly);
        still();
        if (trialOnly) { record(res); continue; }
        // 對手的招式不算我方傷害；防禦狀態的反擊（絕冰雪崩）記在 res.extra，算進總傷害
        steps.push({ action: a, unit: null, foe, foeAct: res.foeActs[0], all, alive, opts, opt, foeMoveTypes, foeMovePhys, beforeField: null, beforeFoes: {}, beforeActor: null, actingHpPct: null, beforeBoosts: null, hits: {}, extra: readExtra(res), dmg: res.dmg, mega: false, tera: false,
          warn: [...(a.key && opt.key !== a.key ? [`這時沒有「${a.key}」可以用，先照「${opt.name}」計算`] : []), ...plain(res.warn)], events: plain(res.events), after: res.after, fieldAfter: readField(st), rolled: st.rolls > rolls });
        continue;
      }
      if ((a.key === FAINT.key || hpFaint) && alive[a.slot]) {
        const beforeActor = hpFaint ? { hpPct: u.hpPct, status: [] } : null;
        const res = E.act(st, { slot: a.slot, kind: 'faint' }, !trialOnly);
        still();
        if (trialOnly) { record(res); continue; }
        steps.push({ action: a, unit: u, alive, opts: actionsOf(u), opt: FAINT, beforeField: null, beforeFoes: {}, beforeActor, actingHpPct: 0, beforeBoosts: null,
          hits: readHits(res), dmg: res.dmg, mega: res.mega, tera: res.tera, warn: notes(res.warn), events: plain(res.events), after: res.after, fieldAfter: readField(st), rolled: st.rolls > rolls });
        continue;
      }
      // 手動太晶化、超級進化、換型態要在列出招式之前：太晶化會換招式的形態，都可能改變場上狀態
      // 這時跳出來的紀錄（例如超級進化後「上場時」的效果再發揮一次）放在這一筆紀錄的最前面
      const teraBefore = !!(u && u.tera), megaBefore = !!(u && u.mega), foeFormBefore = u && foeForm(u);
      st.events = [];
      if (u && !u.ko && a.actor?.tera === true) E.terastallize(st, u);
      if (u && !u.ko && a.actor?.mega === true) E.megaEvolve(st, u);
      if (u && !u.ko && a.actor?.form === true && foeFormKey(u)) E.changeForm(st, u, foeFormKey(u));
      const formEvents = st.events;
      const opts = alive[a.slot] ? actionsOf(u) : [];
      let opt = selectMove(opts, a.key, false);
      // 選好的招式不能用：照第一個招式算，但要說出來。自己的招式是這時不存在（例如前面換型態的那一筆被刪掉或移走了）；
      // 換了拍組，或學院拍組沒帶那一招的，要重選（repick）：行動清單記的還是原本那一招，換回去就會恢復
      const lost = !!a.key && !!opt && opt.key !== a.key, own = lost && !u.pair.learnable && moveName([u.pair], a.key), repick = lost && !own;
      const was = repick && (moveName(Object.values(ctx.pairs), a.key) || (a.key === 'max' ? '極巨化招式' : ''));
      const lostText = lost ? (own ? `這時沒有「${own}」可以用` : `原本選的${was ? `「${was}」` : '招式'}要重選`) + `，先照「${opt.name}」計算` : null;
      const beforeField = !summary && readField(st), regionCount = !summary && countRegions(st.units);
      if (opt && a.field) applyField(st, a.field, cheerKey(ctx.mode));
      const beforeFoes = {};
      for (const p of POS) {
        const e = st.enemies[p];
        if (!opt || e.ko || e.hp <= 0) continue;
        if (!summary) beforeFoes[p] = { ...e.stages, rebuff: { ...e.rebuff },
          status: Object.keys(e.status), states: Object.keys(e.states), brkPhys: e.brk.phys > 0, brkSpec: e.brk.spec > 0 };
        if (a.foes?.[p]) applyFoeStatus(e, a.foes[p], st.rules);
      }
      const beforeActor = !summary && opt ? {
        hpPct: u.hpPct, stages: { ...u.stages }, critNext: u.critNext, tera: teraBefore, canTera: canTera(u), mega: megaBefore, canMega: canMega(u), foeForm: foeFormBefore,
        status: Object.keys(u.status).filter(k => u.status[k].until > st.t && u.status[k].acts > 0), states: Object.keys(u.states),
      } : null;
      if (opt && a.actor) applyActorStatus(st, u, a.actor);
      // 記下被動回復後、招式扣血前的 HP，後續行動還會修改同一個 unit。
      const actingHpPct = opt ? u.hpPct : null;
      let beforeBoosts = null;
      const metronome = !!opt && !!E.METRONOME[opt.move.id];
      if (opt && (!summary || a.boosts) && (opt.attack || metronome)) {
        const kind = opt.kind === 'move' ? opt.move.cat : opt.kind;
        const hasStages = Object.hasOwn(u.upNext, kind);
        // 分類看兩種下次增強哪個高的招式（克拉拉的毒辣辣臂貝武器）：兩種都能改，改完再決定分類。揮指抽到物理、特殊都有可能，也兩種都能改
        const both = metronome || u.moves.some(m => 'm' + m.id === opt.key && m.overrideIf?.cond === 'physBoostHigher');
        // 威力還看別種增強的：招式本身（黑連（冠軍）黑風・枯葉風暴、赤紅（2025週年慶）寶鱗之逆鱗的 powerByBoost；
        // 皮拿 完美仆斬、阿爾套裝卡露妮 月亮之力・天輪的 powerBySyncBoost）或自己的被動（perBoost：黑連（冠軍）新手老師的機智、
        // 赤紅（冠軍）真新的啟程），那種增強也能改。範圍、分類、指定招式照引擎（scopeMatches）；屬性（type）和條件（cond）不看，目前的 perBoost 都沒有
        // 有拍組增強才開放的招式（阿爾套裝阿響 氣旋攻擊・聖海）也一樣
        const other = new Set([opt.move.powerByBoost, opt.move.powerBySyncBoost || opt.move.requires?.k === 'syncBoost' ? 'sync' : undefined, ...u.passives.flatMap(p => (p.power || [])
          .filter(pw => pw.perBoost && pw.who !== 'otherAllies' && E.scopeMatches(pw.scope, opt.kind)
            && (!pw.cat || pw.cat === opt.move.cat) && (!pw.moveId || pw.moveId === opt.move.id))
          .map(pw => pw.boost))]);
        other.delete(kind); other.delete(undefined);
        // 可以改的增強：自己分類的在前面，再來是別種（拍組招式可能是 拍組＋物理）
        const keys = both ? ['phys', 'spec'] : [...(hasStages ? [kind] : []), ...other];
        beforeBoosts = { kind, stages: hasStages ? u.upNext[kind] : null, seNext: u.seNext,
          ...((both || other.size) && { both: Object.fromEntries(keys.map(k => [k, u.upNext[k]])) }) };
        const overrides = a.boosts || {};
        for (const k of keys) if (Number.isInteger(overrides[k])) u.upNext[k] = Math.max(0, Math.min(10, overrides[k]));
        if (both) opt = actionsOf(u).find(o => o.key === opt.key);
        if (typeof overrides.seNext === 'boolean') u.seNext = overrides.seNext;
      }
      // 套用手動設定後、招式改變能力前的階段；有打到對手時改用傷害當下的（shownStages）
      const activeStages = !summary && opt && E.stagesNow(st, u);
      // 時間不走：畏縮、冰凍不用等，輪到自己行動就解除。讓引擎等的話，對手身上的畏縮會先過期
      for (const k of ['flinch', 'freeze']) if (u?.status[k]) u.status[k].until = st.t;
      // 在下次必中狀態，或這時的天氣讓它必中（下雨時的打雷、枯葉風暴這類 sureHitIf）：和對手的招式一樣，不給勾「沒命中」
      if (opt?.canMiss && E.sureHitNow(st, u, opt.move)) opt = { ...opt, canMiss: false };
      // 沒有目標選單的招式（打全體）照預設的中央：之前選過的目標留著，但畫面上看不到
      const res = E.act(st, opt ? { slot: a.slot, kind: opt.kind, moveId: opt.moveId, target: only || !opt.pickFoe ? 'center' : a.target, allyTarget: a.ally, syncCut: a.syncCut, miss: a.miss === true && opt.canMiss } : { slot: a.slot, kind: 'move', moveId: null }, false);
      if (summary) {
        still();
        if (trialOnly) record(res, lost);
        else steps.push({ action: a, opt, dmg: res.dmg, hits: readHits(res), extra: readExtra(res), lost: lostText,
          warn: [...(lost ? [lostText] : []), ...notes(res.warn)], unusable: lost || !!res.unusable, after: E.snapshot(st) });
        continue;
      }
      if (res.charging || res.protectEntry) opt = { ...opt, canMiss: false };   // 只進入等待攻擊、防禦狀態，沒有打出去
      still();
      const aim = only ? 'center' : a.target || 'center';
      steps.push({ action: a, unit: u, alive, opts, opt, beforeField, regionCount, beforeFoes, beforeActor, actingHpPct, beforeBoosts, activeStages: shownStages(activeStages, Object.keys(beforeFoes), res), hits: readHits(res), extra: readExtra(res), dmg: res.dmg, mega: res.mega, tera: res.tera,
        repick, lost: lostText, unusable: lost || !!res.unusable, accMax: res.accMax ?? null, warn: [...(lost ? [lostText] : []), ...notes(res.warn)],
        // 揮指抽到全體招式、或當作沒造成傷害時，沒有「改打哪一隻」
        redirect: opt?.pickFoe && res.target && res.target !== aim && (!metronome || res.hits.length === 1) ? { from: aim, to: res.target } : null, events: plain([...formEvents, ...res.events]), after: E.snapshot(st), fieldAfter: readField(st), rolled: st.rolls > rolls, syncCutMax: res.syncCutMax, acc: res.acc ?? null, missed: !!res.missed, charging: !!res.charging, protecting: !!res.protectEntry });
    }
    st.cfg.critAssume = critDefault;

    const total = dealt.left + dealt.center + dealt.right;
    if (trialOnly) {
      const won = cleared && !stuck;
      return { total, won, peers: st.peers?.map(({ seed, total }) => ({ seed, total, won })) };
    }
    const foes = Object.fromEntries(POS.map(p => {
      const e = st.enemies[p];
      return [p, { pos: p, mon: e.mon, trainer: e.trainer, def: e.def, spd: e.spd, weak: e.weak, maxHp: e.maxHp, startHp: e.startHp, present: e.startHp > 0, dealt: dealt[p], hp: Math.max(0, e.startHp - dealt[p]), defDropImmune: e.defDropImmune }];
    }));
    return {
      steps, opening, startRolls, foes, total, score: tower ? null : challenge ? total : E.scoreOf(ctx.gym, ctx.round, total), totalMax: POS.reduce((a, p) => a + st.enemies[p].maxHp, 0),
      base, startStats, startForms, profile, units: st.units, theme: st.theme, final: E.snapshot(st), syncCd: st.syncCd, syncBuff: st.syncBuff,
      regionCount,
    };
  }

  return { SPARRING, AILMENTS, STATES, migrateFoeStatus, POS, REGIONS, CIRCLE_CAT, circleLevel, WEATHER, TERRAIN, ZONE, FAINT, cheerKey, keyName, actionsOf, profileOf, meetAction, run };
});
