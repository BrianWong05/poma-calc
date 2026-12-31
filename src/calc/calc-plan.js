/* 一份計算（隊伍、對手、場上、行動和計算設定）的資料格式。存檔、「配置存檔」、A/B 的另一個方案和分享連結都是這一種，讀進來的一律先過 shape()。
 * 欄位的中文名稱也在這裡。沒有 DOM，瀏覽器和 node 都能用 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory;
  else root.CalcPlan = factory(root.PAIRS, root.GymEngine, root.GymEvents, root.CalcModel, root.PairSlot, PasioTowers);
})(typeof self !== 'undefined' ? self : this, function (PAIRS, E, gyms, M, PairSlot, PasioTowers) {
  'use strict';

  const { obj, arr, SLOT_ZH, readSlot } = PairSlot;
  const POS_ZH = { left: '左', center: '中央', right: '右' };
  const MODE_ZH = { gym: '道館對戰', challenge: '傷害挑戰', sparring: '激鬥訓練', tower: '帕希歐塔' };
  const DATA = ['mode', 'challenge', 'sparring', 'tower', 'leader', 'round', 'tickets', 'cheer', 'ruleSet', 'rules', 'seMode', 'config', 'team', 'foes', 'allies', 'field', 'actions', 'bench'];
  // 這一頁改得到的計算設定。舊的對戰模擬器還留下別的（下次增強怎麼算、要害機率…），這裡看不到也改不了，一律不用
  const CONFIG_KEYS = ['damageRoll', 'chanceAssume', 'randomAssume', 'randomSeed'];
  const within = (v, lo, hi, other) => E.clamp(Number(v) || other, lo, hi);
  const blankFoes = () => M.byPos(() => ({ rebuff: {} }));
  const RULE_ORDER = ['S', 'N', 'P', 'A', 'E', 'B', 'C', 'D'];   // 特殊規則在選單裡的順序（引擎 RULE_ZH 的代碼）
  const CHALLENGE_RULES = ['P80', 'A80', 'I', 'B80', 'M80', 'Y80', 'F', 'T80'];   // 傷害激鬥的規則（照遊戲資料的編號順序）

  // 把讀進來的資料補成這一頁要的形狀：不認得的館主換成第一位，不認得的拍組當空位，舊存檔缺的欄位補上
  const readFoes = value => M.byPos(p => {
    const f = M.migrateFoeStatus(obj(obj(value)[p]));
    return { ...f, rebuff: obj(f.rebuff) };
  });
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
    const challenge = obj(d.challenge), sparring = obj(d.sparring), tower = obj(d.tower);
    const { circlePhys, circleSpec, circleDef, ...field } = obj(d.field);   // 前三項是舊欄位，鬥陣現在記在 circles
    const team = [0, 1, 2].map(i => readSlot(arr(d.team)[i]));
    return {
      mode: ['challenge', 'sparring', 'tower'].includes(d.mode) ? d.mode : 'gym',
      sparring: {
        stage: Object.hasOwn(M.SPARRING, sparring.stage) ? sparring.stage : 'hop',
        foes: readFoes(sparring.foes),
      },
      tower: {
        foes: readFoes(tower.foes),
        type: Object.hasOwn(PasioTowers.types, tower.type) ? tower.type : 'normal',
        floor: Number.isInteger(tower.floor) && tower.floor >= 1 && tower.floor <= 40 ? tower.floor : 1,
      },
      challenge: {
        weak: E.TYPE_KEYS.slice(2).includes(challenge.weak) ? challenge.weak : 'fighting',
        count: challenge.count === 3 ? 3 : 1,
        def: within(challenge.def, 1, 9999, 83),
        spd: within(challenge.spd, 1, 9999, 83),
        rule: CHALLENGE_RULES.includes(challenge.rule) ? challenge.rule : '',
        seRule: !!challenge.seRule,
        cheer: !!challenge.cheer,   // 和道館對戰的分開存：舊存檔可能是在道館對戰勾了聲援才切過來的，總傷害不能變
      },
      leader: G.leaders.some(l => l.key === d.leader) ? d.leader : G.leaders[0].key,
      round: within(d.round, 1, G.rounds.length, 7),
      tickets: within(d.tickets, 1, 3, 3),
      cheer: !!d.cheer, ruleSet: Number(d.ruleSet) || 0,
      config: Object.fromEntries(Object.entries(obj(d.config)).filter(([k]) => CONFIG_KEYS.includes(k))),
      // 特殊規則：null＝照這一輪；seMode：null＝加算（模擬器的存檔寫在 config.seRuleMode）
      rules: Array.isArray(d.rules) ? RULE_ORDER.filter(c => d.rules.includes(c)) : null,
      seMode: (d.seMode || obj(d.config).seRuleMode) === 'multiply' ? 'multiply' : null,
      team,
      foes: readFoes(d.foes),
      allies: [0, 1, 2].map(i => readAlly(arr(d.allies)[i], team[i], i, challenge.cheer == null)),   // challenge.cheer 是分開之後才加的，每份新存檔都有
      field: field.circles == null ? field : { ...field, circles: M.readCircles(arr(field.circles)) },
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

  return { arr, shape, packOf, noIds, codeOf, blankFoes, currentFoes, damageMode, damageNote, luckCfg, rolling, luckyName,
    POS_ZH, SLOT_ZH, MODE_ZH, RULE_ORDER, CHALLENGE_RULES, BOOST_LABEL, stageLabels, BREAKS };
});
