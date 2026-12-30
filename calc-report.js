/* 把算好的計算寫成文字：結果摘要（展示模式、圖片和分享預覽共用）、A/B 比較的「設定差異」和比較圖片的內容。
 * 只看傳進來的計算和結果，不管現在編輯的是哪一個方案。沒有 DOM，瀏覽器和 node 都能用 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory;
  else root.CalcReport = factory(root.CalcPlan, root.PAIRS, root.GymEngine, root.GymEvents, root.CalcModel, root.GearModel, gearLabels, gridBudget,
    { settingChanges, compareActions, damageSeries }, root.PairPicker.iconSrc, root.location);
})(typeof self !== 'undefined' ? self : this, function (Plan, PAIRS, E, gyms, M, GearModel, gearLabels, gridBudget, insights, iconSrc, location) {
  'use strict';

  const { settingChanges, compareActions, damageSeries } = insights;
  const { currentFoes, damageMode, damageNote, luckCfg, rolling, luckyName, POS_ZH, SLOT_ZH, MODE_ZH, BOOST_LABEL, stageLabels, BREAKS } = Plan, { POS } = M;
  const arr = v => (Array.isArray(v) ? v : []);
  const fmt = n => (Math.round(n) + 0).toLocaleString('en-US');   // 和 calc-ui.js 的一樣
  // 這一筆每一下的要害機率，追加的傷害也算
  const critRates = s => [...Object.values(s.hits), ...s.extra || []].flatMap(x => x.strikeCrit || x.pCrit);

  // ── 結果摘要：展示模式、圖片和分享預覽共用 ──
  function battleLabels(d) {
    if (d.mode === 'challenge') return [MODE_ZH.challenge, E.TYPE_ZH[d.challenge.weak] + '弱點', d.challenge.count === 3 ? '三體' : '單體', d.challenge.rule ? E.RULE_ZH[d.challenge.rule] : null, d.challenge.seRule ? E.RULE_ZH.S : null].filter(Boolean);
    if (d.mode === 'sparring') { const st = M.SPARRING[d.sparring.stage]; return [MODE_ZH.sparring, st ? st.trainer + '＆' + st.mon : d.sparring.stage]; }
    if (d.mode === 'tower') return [MODE_ZH.tower, E.TYPE_ZH[d.tower.type] + '塔', '第 ' + d.tower.floor + ' 層'];
    const G = gyms.forLeader(d.leader);
    const ticket = d.round >= 4 && G.tickets.find(t => Number(t.n) === Number(d.tickets));
    return [MODE_ZH.gym, G.label, G.leaders.find(l => l.key === d.leader)?.name, G.rounds.find(r => r.n === d.round)?.stage,
      G.ruleOptions && d.round >= 4 && (d.rules ? '自訂規則' : G.ruleName(d)),
      ticket ? `${ticket.n} 張券・氣魄 +${ticket.buff}` : null].filter(Boolean);
  }
  function buildLabels(t, pair) {
    const cells = (pair.grid || []).filter(c => t.grid.includes(c.cell));
    const lucky = luckyName(t, pair);
    const gear = t.gearSet ? Object.values(t.gearSet.pick).filter(Boolean).map(g => g.name).join('／')
      : [t.gearPct ? `招式 +${t.gearPct}%` : null, t.gearSyncPct ? `拍組招式 +${t.gearSyncPct}%` : null].filter(Boolean).join('・');
    return [[`Lv ${t.level}`, `招式等級 ${t.moveLevel || 1}`, pair.saPassive && t.sa ? `超覺醒 ${t.sa}` : null, t.ex6 ? '6★EX' : null, t.exRole ? 'EX 體系' : null].filter(Boolean).join('・'),
      `石盤 ${cells.length} 格・能量 ${cells.reduce((sum, c) => sum + (c.energy || 0), 0)}`,
      lucky ? '幸運技能：' + lucky : null, gear ? '裝備：' + gear : null].filter(Boolean);
  }
  const teamSummary = d => d.team.map((t, i) => {
    const pair = t && PAIRS[t.pairId];
    return pair ? { pos: SLOT_ZH[i], name: pair.name, icon: iconSrc(pair), build: buildLabels(t, pair) } : null;
  });
  const cardFooter = (d, other) => (other && damageMode(d) !== damageMode(other) ? 'A、B 使用不同的傷害亂數設定。' : damageNote(d)) + (location.protocol.startsWith('http') ? '　' + location.host + location.pathname.replace(/index\.html$/, '') : '');
  function resultSummary(d, R) {
    return {
      date: new Date().toLocaleDateString('zh-TW'),
      battle: battleLabels(d),
      total: R.total,
      score: d.mode === 'gym' ? R.score : null,
      foes: POS.filter(p => R.foes[p].present).map(p => {
        const f = R.foes[p];
        return { pos: POS_ZH[p], mon: f.mon, dealt: f.dealt, left: f.maxHp === Infinity ? null : f.hp / f.maxHp };
      }),
      team: teamSummary(d),
      steps: R.steps.map((s, i) => {
        const a = s.action, hits = POS.filter(p => s.hits[p]);
        // 對手的招式：有的打全體，有的不打我方；指定的那一格瀕死時，和引擎一樣改打最前面還在場的。對手沒有行動（不在場、我方都瀕死）就沒有 foeAct
        const aimed = s.foeAct && (s.all || s.opt?.aim === 'all' ? '全體' : s.opt?.aim ? SLOT_ZH[s.alive[a.slot] ? a.slot : s.alive.indexOf(true)] : '');
        const target = s.foe ? (aimed ? '打我方' + aimed : '') : hits.length ? '打' + hits.map(p => POS_ZH[p]).join('、') : '';
        // 沒有傷害時寫出原因（和行動卡片一樣用引擎的 zero）
        const zero = new Set(hits.map(p => s.hits[p].zero).filter(Boolean));
        // 「沒命中」：有打到對象的看 zero（真的沒命中才有）；其他的看引擎的紀錄，不看勾選：被防禦狀態擋下的、對手無法閃避的、沒有使出的都不算
        const missed = s.foe ? s.foeAct?.fx.includes('沒命中') : !hits.length && s.missed;
        // 「擊中要害」和行動卡片一致：必中要害的不用勾也寫，要害機率 0% 的（例如沒命中）勾了也不寫
        const pc = critRates(s);
        const crit = pc.length > 0 && pc.every(p => p >= 1) || a.crit === '1' && pc.some(p => p > 0);
        const note = a.paused ? '' : [target, crit ? '擊中要害' : null, missed ? '沒命中' : null, s.foeMovePhys && a.foeMovePhys ? '物理招式' : null,
          (s.extra || []).some(x => x.dealt) ? '含' + [...new Set(s.extra.filter(x => x.dealt).map(x => x.name))].join('、') : null, ...zero, ...s.warn].filter(Boolean).join('・');
        return { n: i + 1, foe: !!s.foe, actor: s.foe ? `對手${POS_ZH[s.foe]}・${R.foes[s.foe].mon}` : R.units[a.slot]?.name || SLOT_ZH[a.slot],
          icon: s.foe ? null : iconSrc(PAIRS[d.team[a.slot]?.pairId]), move: s.opt?.name || '未選招式', note, damage: damageSeries([s]).total };
      }),
      footer: cardFooter(d),
    };
  }
  // A/B 比較圖片的內容。A、B 是 { data, result }：一份計算和它的結果，算不出來的 result 是 null
  function compareSummary(A, B) {
    const plan = (name, { data: d, result: r }) => ({ name, total: r?.total ?? null, steps: d.actions.length, team: teamSummary(d) });
    const changes = planDiff(A, B);
    const sameMode = A.data.mode === B.data.mode;
    const actions = sameMode && A.result && B.result ? compareActions(A.result.steps, B.result.steps) : [];
    const point = x => (x ? fmt(x.amount) + ' ' + x.name : '—');
    return {
      date: new Date().toLocaleDateString('zh-TW'),
      battle: sameMode ? battleLabels(A.data) : ['兩個方案的對戰模式不同'],
      a: plan('A', A), b: plan('B', B),
      difference: sameMode && A.result && B.result ? damageDifference(A.result.total, B.result.total) : '',
      changes: { rows: changes.slice(0, 12).map(c => [c.label, c.a, c.b]), more: changes.length > 12 ? `…另 ${changes.length - 12} 項` : '' },
      actions: { rows: actions.slice(0, 20).map((r, i) => ({ n: i + 1, a: point(r.first), b: point(r.second), delta: r.delta, cumulative: r.cumulative })),
        more: actions.length > 20 ? `…另 ${actions.length - 20} 筆` : '' },
      footer: cardFooter(A.data, B.data),
    };
  }
  function damageDifference(a, b) {
    if (!Number.isFinite(a) || !Number.isFinite(b)) return '';
    const delta = Math.round(b) - Math.round(a);
    if (!delta) return '兩方案總傷害相同';
    const sign = delta > 0 ? '+' : '−';
    const pct = Math.abs(delta) * 100 / a;
    const percent = !a ? '' : pct < 0.05 ? '（變化小於 0.1%）' : `（${sign}${pct.toFixed(1)}%）`;
    return `B 相較 A：${sign}${fmt(Math.abs(delta))}${percent}`;
  }

  // ── 設定差異 ──
  // 一件裝備的名稱和加成：名稱一樣的，數值可能不一樣
  const gearText = g => g && [g.name, g.move && `招式 +${g.move}%`, g.sync && `拍組招式 +${g.sync}%`,
    g.tags?.length && '標籤：' + g.tags.map(id => gearLabels[id] || id).join('／'), ...arr(g.skills).map(id => gearLabels[id] || id)].filter(Boolean).join('、');
  function planSettings(d, result) {
    const firstMove = slot => result?.units[slot] && M.actionsOf(result.units[slot])[0]?.name;   // 沒有指定招式時用的那一招
    const G = gyms.forLeader(d.leader);
    const battle = d.mode === 'gym' ? { period: G.label, leader: G.leaders.find(l => l.key === d.leader)?.name, round: G.rounds.find(r => r.n === d.round)?.stage,
      tickets: d.round >= 4 ? d.tickets : 3, cheer: d.cheer, ruleSet: G.ruleName?.(d) ?? `第 ${d.ruleSet + 1} 組`, rules: d.rules == null ? '依輪次' : d.rules.map(k => E.RULE_ZH[k] || k).join('、') || '無', seMode: d.seMode || 'additive' }
      : d.mode === 'challenge' ? { ...d.challenge, ...(d.challenge.seRule && { seMode: d.seMode || 'additive' }) } : d.mode === 'tower' ? { type: d.tower.type, floor: d.tower.floor }
      : { stage: M.SPARRING[d.sparring.stage]?.trainer };
    const config = { ...d.config, ...luckCfg(d.config), damageRoll: damageMode(d) };
    if (!rolling(d)) delete config.randomSeed;
    // 留著但沒有作用的不列，和卡片一樣：不會陷入異常／妨害的關卡之前勾的狀態、不會降防禦的對手（小剛）開場的負數
    const immune = result?.base.rules.includes('I');
    const foesOf = (foes, opening) => Object.fromEntries(Object.entries(foes).map(([p, x]) => [p, Object.fromEntries(Object.entries(x).filter(([k, v]) =>
      !(immune && (k === 'ailment' || E.INTERFERENCE.includes(k))) && !(opening && k === 'def' && v < 0 && result?.foes[p]?.defDropImmune)))]));
    return { mode: d.mode, battle, config, field: d.field, foes: foesOf(currentFoes(d), true), allies: d.allies,
      team: d.team.map(t => t && { ...t, lucky: luckyName(t, PAIRS[t.pairId]) && t.lucky, gridBudget: gridBudget(t), gearSet: t.gearSet && {
        ...Object.fromEntries(GearModel.SLOTS.map(s => [s.zh, gearText(t.gearSet.pick[s.key])])),
        條件: arr(t.gearSet.conds).map(c => gearLabels[`3001${String(c).padStart(2, '0')}03`]?.replace(/招式威力提升.*$/, '') || c).join('、'),
      }, moves: arr(t.moves).map(id => M.keyName(PAIRS, 'm' + id)).join('、') || null, grid: t.grid.map(cell => {
        const grid = PAIRS[t.pairId]?.grid || [];
        const index = grid.findIndex(c => c.cell === cell);
        return index < 0 ? String(cell) : `第 ${index + 1} 格・${grid[index].name}`;
      }) }),
      actions: d.actions.map(({ id, fold, seed, key, crit, ...a }, i) => ({
        ...a, ...(a.foes && { foes: foesOf(a.foes) }), paused: !!a.paused, key: result?.steps[i]?.opt?.name?.replace(/^已停用・/, '') || M.keyName(PAIRS, key) || firstMove(a.slot) || '預設招式', crit: crit === '1',
        seed: result?.steps[i]?.rolled ? seed : undefined,
      })) };
  }

  // 兩個方案設定不同的地方：[{ label, a, b }]。A、B 和 compareSummary 的一樣
  function planDiff(A, B) {
    const here = planSettings(A.data, A.result), other = planSettings(B.data, B.result);
    // 選的招式一樣，只是有一邊沒有發動（瀕死、空位、停用）：不算換了招式
    const idle = (d, result, i) => d.actions[i].paused || !result?.steps[i]?.opt?.key;
    // 換過招式，之前選的目標、勾選還留著：兩邊這一筆都用不到的不列
    const uses = { target: s => s.opt.pickFoe, ally: s => s.opt.pickAlly, all: s => s.opt.aim === 'pick', slot: s => !s.foe || s.opt.aim === 'one' || s.all === false,
      miss: s => s.opt.canMiss, syncCut: s => s.syncCutMax,
      crit: s => {   // 行動卡給不給勾
        const pc = critRates(s);
        return pc.length ? pc.some(p => p < 1) && pc.some(p => p > 0) : s.opt.attack && !s.charging && !s.protecting;
      },
      foeMoveType: s => s.foeMoveTypes?.length, foeMovePhys: s => s.foeMovePhys, field: s => s.beforeField, foes: s => s.beforeField, actor: s => s.beforeActor };
    // 只有一邊選過的，另一邊照卡片上寫的比；沒有招式的（空位、瀕死）照預設的
    function fill(a, b, step) {
      const unset = { target: 'center', ally: a.slot, all: a.foe && !!step?.opt?.sync };
      for (const k in unset) if (a[k] == null && b[k] != null && (!step?.opt || uses[k](step))) a[k] = unset[k];
    }
    const flags = x => ({ ailment: x.status.find(k => M.AILMENTS.includes(k)) || '', brkPhys: x.brkPhys, brkSpec: x.brkSpec, ...Object.fromEntries([...E.INTERFERENCE, ...M.STATES].map(k => [k, [...x.status, ...x.states].includes(k)])) });
    const rest = (x, y, base) => Object.fromEntries(Object.entries(x).filter(([k, v]) => y?.[k] != null || JSON.stringify(v) !== JSON.stringify(base[k])));
    // 按鈕、鬥陣、HP 設成和沿用的一樣：和沒設過一樣，不列。選單看得出「固定」和「沿用」，照列。
    // 這一筆沒有出招（停用、瀕死退場、對手行動、空位），或沒有那隻對手：看另一邊沿用的
    function trim(a, b, s, other) {
      if (!s?.beforeActor?.stages) s = other;
      if (!s?.beforeActor?.stages) return;
      const base = { field: { ...s.beforeField, weather: null, terrain: null, zone: null, syncBuff: null }, boosts: { seNext: s.beforeBoosts?.seNext },
        actor: { ...flags(s.beforeActor), hpPct: +s.beforeActor.hpPct.toFixed(2) } };
      for (const k of ['confusion', 'restrained']) if (base.actor[k]) delete base.actor[k];   // 自己的混亂、禁止替換有次數，重新設定會重算
      for (const k in base) if (a[k]) a[k] = rest(a[k], b?.[k], base[k]);
      const foes = { ...other?.beforeFoes, ...s.beforeFoes };
      if (a.foes) a.foes = Object.fromEntries(Object.entries(a.foes).map(([p, x]) => [p, rest(x, b?.foes?.[p], foes[p] ? flags(foes[p]) : {})]));
    }
    const steps = A.result?.steps || [], itsSteps = B.result?.steps || [];
    B.data.actions.slice(0, A.data.actions.length).forEach(({ key }, i) => {
      const mine = here.actions[i], its = other.actions[i], step = steps[i], itsStep = itsSteps[i];
      if (!idle(A.data, A.result, i) && !idle(B.data, B.result, i)) {
        for (const k in uses) if (!uses[k](step) && !uses[k](itsStep)) mine[k] = its[k];
      } else if (key === A.data.actions[i].key) mine.key = its.key;
      fill(mine, its, step);
      fill(its, mine, itsStep);
    });
    // 對手開場的狀態也一樣：很舊的存檔會把沒有的狀態都存成「否」
    const trimOpening = (a, b, result) => { if (result) a.foes = Object.fromEntries(Object.entries(a.foes).map(([p, x]) => [p, rest(x, b.foes[p], flags(result.base.foes[p]))])); };
    trimOpening(here, other, A.result);
    trimOpening(other, here, B.result);
    here.actions.forEach((a, i) => trim(a, other.actions[i], steps[i], itsSteps[i]));
    other.actions.forEach((a, i) => trim(a, here.actions[i], itsSteps[i], steps[i]));
    // 改過又填回預設值的，和沒改過一樣
    const start = { present: true, hpPct: 100, ko: false, hpDropUsed: false, halfHpUsed: false, pinchUsed: false, teamPinchOff: false };
    const preset = path => path[2] === 'extra' ? 0 : ['foes', 'allies'].includes(path[0]) ? start[path.at(-1)] : path[1] === 'seMode' ? 'additive' : undefined;
    const changes = settingChanges(here, other).filter(([path, a, b]) => (a ?? preset(path)) !== (b ?? preset(path)));
    const labels = { ...stageLabels, mode:'對戰模式', battle:'對戰', config:'計算', field:'場地效果', foes:'對手', allies:'我方開場',
      ...BREAKS, ...E.OTHER_STATES, ...BOOST_LABEL, upPhys:BOOST_LABEL.phys, upSpec:BOOST_LABEL.spec, upSync:BOOST_LABEL.sync, seNext:'下次效果絕佳威力提升', critNext:'下次必中要害', boosts:'下次增強',
      gaugeAccel:'我方招式計量槽加速', physDR:'我方物理減傷', specDR:'我方特殊減傷', oppPhysDR:'對手物理減傷', oppSpecDR:'對手特殊減傷', oppSyncBuff:'對手氣魄提高', oppNoRaise:'對手能力無法提升', all:'打我方全體', foeMoveType:'招式屬性',
      team:'我方', pairId:'拍組', level:'等級', moveLevel:'招式等級', sa:'超覺醒', potential:'潛力', ex6:'6★EX', exRole:'EX 體系',
      gearSet:'推薦裝備', gearPct:'招式裝備加成 %', gearSyncPct:'拍組招式裝備加成 %', extra:'額外能力', hp:'HP', lucky:'幸運技能', grid:'石盤', gridBudget:'石盤能量預算', paused:'停用', moves:'招式',
      period:'期數', leader:'關卡', round:'輪次', tickets:'票券', cheer:'聲援', challengeCheer:'聲援（傷害挑戰）', ruleSet:'規則組', rules:'特殊規則', seRule:E.RULE_ZH.S, seMode:'效果絕佳', weak:'弱點',
      count:'對手數量', rule:'規則', type:'屬性', floor:'層數', stage:'關卡', hpPct:'HP %', present:'在場', ko:'瀕死', rebuff:'抵抗',
      syncBuff:'氣魄', weather:'天氣', terrain:'場地', zone:'領域', circles:'鬥陣', region:'地區', cat:'類別', tera:'太晶化', mega:'超級進化', form:'型態', hpDropUsed:'HP 降低時的被動已觸發或關閉', halfHpUsed:'半血時已觸發', pinchUsed:'危機時已觸發', teamPinchOff:'關閉危機被動', slot:'我方位置', key:'招式', foe:'對手位置', target:'目標',
      ally:'我方目標', miss:'沒命中', syncCut:'額外減拍', foeMovePhys:'物理招式', seed:'擲骰種子', randomSeed:'整體亂數種子', damageRoll:'傷害亂數', chanceAssume:'機率效果', randomAssume:'隨機效果', actor:'行動者', ailment:'異常狀態' };
    function label(path) {
      return path.map((k, i) => {
        if (i === 0 && k === 'actions') return '行動';
        if (i === 1 && path[0] === 'actions') return `第 ${Number(k) + 1} 筆`;
        if (i === 1 && ['team','allies'].includes(path[0])) return SLOT_ZH[k];
        if (k === 'crit' && path[0] === 'actions' && i === 2) return '擊中要害';
        if (k === 'field' && path[i + 1] === 'syncBuff') return '我方';
        if (path[i - 1] === 'circles') return `第 ${Number(k) + 1} 個`;
        return POS_ZH[k] || labels[k] || E.TYPE_ZH[k] || E.STATUS_ZH[k] || k;
      }).join('・');
    }
    function value(k, v) {
      if (Array.isArray(v) || k === 'ailment' && v === '') return '無';   // 清空的鬥陣、清除的異常狀態
      if (v == null || v === '') return '—';
      if (typeof v === 'boolean') return v ? '是' : '否';
      if (k === 'damageRoll') return v === 'roll' ? '逐擊抽取' : '最低';
      if (k === 'rule') return E.RULE_ZH[v] || v;
      if (k === 'pairId') return PAIRS[v]?.name || v;
      if (k === 'lucky') return E.LUCKY[v]?.name || Object.values(PAIRS).flatMap(p => p.luckyExclusive || []).find(x => x.key === v)?.name || v;
      if (k === 'slot' || k === 'ally') return SLOT_ZH[v] || v;
      // 同一個代號在不同欄位是不同的東西：electric 是電氣場地、poison 是中毒，不是屬性
      const own = { terrain: M.TERRAIN, zone: M.ZONE, cat: M.CIRCLE_CAT, ailment: E.STATUS_ZH }[k];
      if (own) return own[v] || v;
      return MODE_ZH[v] || POS_ZH[v] || E.TYPE_ZH[v] || M.WEATHER[v] ||
        ({ roll:'擲骰', skip:'不發生', best:'最有利', apply:'發生', additive:'加算', multiply:'乘算' })[v] || String(v);
    }
    return changes.map(([path, a, b]) => ({ label: label(path), a: value(path.at(-1), a), b: value(path.at(-1), b) }))
      .filter(row => row.a !== '—' || row.b !== '—');
  }

  return { battleLabels, resultSummary, compareSummary, damageDifference, planDiff, planSettings, critRates };
});
