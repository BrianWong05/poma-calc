/* 一份計算（隊伍、對手、場上、行動和計算設定）的資料格式。存檔、「配置存檔」、A/B 的另一個方案和分享連結都是這一種，讀進來的一律先過 shape()。
 * 欄位的中文名稱也在這裡。沒有 DOM，瀏覽器和 node 都能用 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory;
  else root.CalcPlan = factory(root.PAIRS, root.GymEngine, root.GymEvents, root.CalcModel, root.PairSlot, PasioTowers);
})(typeof self !== 'undefined' ? self : this, function (PAIRS, E, gyms, M, PairSlot, PasioTowers) {
  'use strict';

  const { readSlot } = PairSlot;
  const POS = M.POS, POS_ZH = { left: '左', center: '中央', right: '右' }, SLOT_ZH = ['左', '中央', '右'];
  const MODE_ZH = { gym: '道館對戰', challenge: '傷害挑戰', sparring: '激鬥訓練', tower: '帕希歐塔' };
  const DATA = ['mode', 'challenge', 'sparring', 'tower', 'leader', 'round', 'tickets', 'cheer', 'ruleSet', 'rules', 'seMode', 'config', 'team', 'foes', 'allies', 'field', 'actions', 'bench'];
  // 這一頁改得到的計算設定。舊的對戰模擬器還留下別的（下次增強怎麼算、要害機率…），這裡看不到也改不了，一律不用
  const CONFIG_KEYS = ['damageRoll', 'chanceAssume', 'randomAssume', 'randomSeed'];
  const obj = v => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
  const arr = v => (Array.isArray(v) ? v : []);
  const blankFoes = () => Object.fromEntries(POS.map(p => [p, { rebuff: {} }]));
  const RULE_ORDER = ['S', 'N', 'P', 'A', 'E', 'B', 'C', 'D'];   // 特殊規則在選單裡的順序（引擎 RULE_ZH 的代碼）
  const CHALLENGE_RULES = ['P80', 'A80', 'I', 'B80', 'M80', 'Y80', 'F', 'T80'];   // 傷害激鬥的規則（照遊戲資料的編號順序）

  // 把讀進來的資料補成這一頁要的形狀：不認得的館主換成第一位，不認得的拍組當空位，舊存檔缺的欄位補上
  function readFoes(value) {
    return Object.fromEntries(POS.map(p => {
      const f = M.migrateFoeStatus(obj(obj(value)[p]));
      return [p, { ...f, rebuff: obj(f.rebuff) }];
    }));
  }
  const currentFoes = d => d.mode === 'tower' ? d.tower.foes : d.mode === 'sparring' ? d.sparring.foes : d.foes;
  // 舊存檔：消耗次數的「剩下一半以下時」以前和「首次ＨＰ減半時」共用「開場前已觸發」，現在是自己的「不要發動」。
  // 新的存檔不換：那是清掉石盤的「首次ＨＰ減半時」之後留著的勾，沒有要關掉別的被動
  function readAlly(a, t, i, old) {
    a = obj(a);
    if (!old || !a.halfHpUsed || !t) return a;
    const triggers = E.buildUnit(PAIRS[t.pairId], t, i).passives.flatMap(p => p.triggers || []);
    if (triggers.some(x => x.on === 'firstHalfHp') || !triggers.some(x => x.on === 'hpDrop' && !x.firstForTrigger)) return a;
    const { halfHpUsed, ...rest } = a;
    return { ...rest, hpDropUsed: true };
  }
  function shape(d) {
    d = obj(d);
    const G = gyms.forLeader(d.leader);
    const team = [0, 1, 2].map(i => readSlot(arr(d.team)[i]));
    return {
      mode: ['challenge', 'sparring', 'tower'].includes(d.mode) ? d.mode : 'gym',
      sparring: {
        stage: Object.hasOwn(M.SPARRING, d.sparring?.stage) ? d.sparring.stage : 'hop',
        foes: readFoes(d.sparring?.foes),
      },
      tower: {
        foes: readFoes(d.tower?.foes),
        type: Object.hasOwn(PasioTowers.types, d.tower?.type) ? d.tower.type : 'normal',
        floor: Number.isInteger(d.tower?.floor) && d.tower.floor >= 1 && d.tower.floor <= 40 ? d.tower.floor : 1,
      },
      challenge: {
        weak: E.TYPE_KEYS.slice(2).includes(d.challenge?.weak) ? d.challenge.weak : 'fighting',
        count: d.challenge?.count === 3 ? 3 : 1,
        def: Math.max(1, Math.min(9999, Number(d.challenge?.def) || 83)),
        spd: Math.max(1, Math.min(9999, Number(d.challenge?.spd) || 83)),
        rule: CHALLENGE_RULES.includes(d.challenge?.rule) ? d.challenge.rule : '',
        seRule: !!d.challenge?.seRule,
        cheer: !!d.challenge?.cheer,   // 和道館對戰的分開存：舊存檔可能是在道館對戰勾了聲援才切過來的，總傷害不能變
      },
      leader: G.leaders.some(l => l.key === d.leader) ? d.leader : G.leaders[0].key,
      round: Math.min(G.rounds.length, Math.max(1, Number(d.round) || 7)),
      tickets: Math.min(3, Math.max(1, Number(d.tickets) || 3)),
      cheer: !!d.cheer, ruleSet: Number(d.ruleSet) || 0,
      config: Object.fromEntries(Object.entries(obj(d.config)).filter(([k]) => CONFIG_KEYS.includes(k))),
      // 特殊規則：null＝照這一輪；seMode：null＝加算（模擬器的存檔寫在 config.seRuleMode）
      rules: Array.isArray(d.rules) ? RULE_ORDER.filter(c => d.rules.includes(c)) : null,
      seMode: (d.seMode || obj(d.config).seRuleMode) === 'multiply' ? 'multiply' : null,
      team,
      foes: readFoes(d.foes),
      allies: [0, 1, 2].map(i => readAlly(arr(d.allies)[i], team[i], i, d.challenge?.cheer == null)),   // challenge.cheer 是分開之後才加的，每份新存檔都有
      field: (({ circlePhys, circleSpec, circleDef, ...f }) => (f.circles == null ? f : { ...f, circles: arr(f.circles)
        .filter(c => c && M.REGIONS.some(r => r[1] === c.region) && M.CIRCLE_CAT[c.cat])
        .map(c => ({ region: c.region, cat: c.cat, level: Math.min(3, Math.max(1, Number(c.level) || 1)) })) }))(obj(d.field)),
      actions: arr(d.actions).filter(a => a && [0, 1, 2].includes(a.slot)).map(a => a.foes ? { ...a, foes: Object.fromEntries(Object.entries(a.foes).map(([p, f]) => [p, M.migrateFoeStatus(obj(f))])) } : a),
      bench: obj(d.bench),
    };
  }

  // 存檔的字串，兩份計算一不一樣也照它比
  const packOf = d => JSON.stringify(Object.fromEntries(DATA.map(k => [k, d[k]])));
  const noIds = d => packOf({ ...d, actions: d.actions.map(({ id, ...a }) => a) });   // 行動的編號每一頁自己編，不算不同
  // 一份培養的代碼：內容一樣就一樣，石盤點選的順序、填回 0 的額外能力都沒關係。裝備勾的對戰條件不算
  const codeOf = t => [...JSON.stringify(Object.entries({ ...t, grid: [...arr(t.grid)].sort(), extra: Object.entries(obj(t.extra)).filter(x => x[1]).sort(),
    gearSet: t.gearSet && { ...t.gearSet, conds: [] } }).sort())].reduce((code, c) => Math.imul(code, 31) + c.charCodeAt(0) | 0, 0);

  // 傷害亂數、機率和隨機效果的設定
  const damageMode = d => d.config.damageRoll === 'roll' ? 'roll' : 'min';
  const damageNote = d => damageMode(d) === 'roll' ? '每一擊、每個目標分別抽傷害。' : '傷害採最低亂數，照順序算。';
  const luckCfg = c => ({ chanceAssume: c.chanceAssume || E.DEFAULT_CONFIG.chanceAssume, randomAssume: c.randomAssume || E.DEFAULT_CONFIG.randomAssume });
  const rolling = d => { const v = luckCfg(d.config); return damageMode(d) === 'roll' || v.chanceAssume === 'roll' || v.randomAssume === 'roll'; };

  // 欄位的名稱
  const BOOST_LABEL = { phys: '下次物理招式↑', spec: '下次特殊招式↑', sync: '下次拍組招式↑' };
  const stageLabels = { atk: '攻擊', spa: '特攻', def: '防禦', spd: '特防', spe: '速度', acc: '命中率', eva: '閃避率', crit: '要害等級' };
  const BREAKS = { brkPhys: '物理爆擊狀態', brkSpec: '特殊爆擊狀態' };
  // 幸運技能的名稱。沒有的、舊存檔選過但選單已經拿掉的（引擎也當作沒有），都是空字串
  const luckyName = (t, pair) => E.LUCKY[t.lucky]?.name || pair?.luckyExclusive?.find(x => x.key === t.lucky)?.name || '';

  return { shape, packOf, noIds, codeOf, blankFoes, currentFoes, damageMode, damageNote, luckCfg, rolling, luckyName,
    POS_ZH, SLOT_ZH, MODE_ZH, RULE_ORDER, CHALLENGE_RULES, BOOST_LABEL, stageLabels, BREAKS };
});
