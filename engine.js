/* GymEngine — 傷害計算、我的隊伍和裝備比較共用的計算核心（沒有 DOM，瀏覽器和 node 都能用）
 *
 * 傷害公式（PoMaTools 程式碼、StDk 公式文件、日文 wiki 三方一致）：
 *   傷害 = floor(招式威力 × 攻擊 × 0.5 / 防禦 × 各種倍率 × 亂數)，亂數 0.90–1.00
 *   招式威力 = floor(floor((基本威力 + 石盤威力) × (1 + 加算區)) × 招式本身的條件倍率)
 * 不確定的機制都放在 CONFIG_META，conf 是把握的程度。
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.GymEngine = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // ───────────────────────── 常數 ─────────────────────────
  const TYPE_KEYS = [null, 'normal', 'fire', 'water', 'electric', 'grass', 'ice', 'fighting', 'poison', 'ground', 'flying', 'psychic', 'bug', 'rock', 'ghost', 'dragon', 'dark', 'steel', 'fairy'];
  const TYPE_ZH = { normal: '一般', fire: '火', water: '水', electric: '電', grass: '草', ice: '冰', fighting: '格鬥', poison: '毒', ground: '地面', flying: '飛行', psychic: '超能力', bug: '蟲', rock: '岩石', ghost: '幽靈', dragon: '龍', dark: '惡', steel: '鋼', fairy: '妖精', stellar: '星晶' };
  // 場上的天氣（key）、場地和領域（type）在遊戲裡的名稱；場地、領域的不是屬性名加「場地」「領域」
  const ZONE_ZH = { normal: '淨空領域', ice: '冰柱領域', fighting: '拳頭領域', poison: '劇毒領域', ground: '大地領域', flying: '藍天領域', bug: '玉蟲領域', rock: '岩石領域', ghost: '妖怪領域', dragon: '龍之領域', dark: '惡顏領域', steel: '鋼鐵領域', fairy: '妖精領域' };
  const FIELD_ZH = { sunny: '晴天', rain: '下雨', sandstorm: '沙暴', hail: '冰雹', electric: '電氣場地', grass: '青草場地', psychic: '精神場地', ...ZONE_ZH };
  const fieldName = f => (f.ex ? 'ＥＸ' : '') + FIELD_ZH[f.key || f.type];
  const STAGE_MULT = [0.55, 0.58, 0.62, 0.66, 0.71, 0.80, 1, 1.25, 1.40, 1.50, 1.60, 1.70, 1.80];
  const SPEED_MULT = [0.38, 0.41, 0.45, 0.50, 0.55, 0.66, 1, 1.5, 1.8, 2.0, 2.2, 2.4, 2.6];
  const ROLLS = [0.90, 0.91, 0.92, 0.93, 0.94, 0.95, 0.96, 0.97, 0.98, 0.99, 1.00];
  const DAMAGE_CAP = 9999999;                      // 單發傷害上限（參考影片實測每發都停在這個數字）
  const REBUFF_DOWN = [1, 1.3, 1.5, 1.6];          // 對手屬性抵抗被降低 1/2/3 階
  const REBUFF_UP = [1, 10 / 13, 2 / 3, 0.625];    // 對手屬性抵抗被提高
  const LEVEL_BREAKS = [1, 30, 45, 100, 120, 140, 200];
  const ROLE = ['strikeP', 'strikeS', 'support', 'tech', 'sprint', 'field', 'multi'];
  const ROLE_ZH = { strikeP: '攻擊型（物理）', strikeS: '攻擊型（特殊）', support: '輔助型', tech: '技術型', sprint: '速戰型', field: '場地型', multi: '複合型' };
  // EX體系能力值加成（遊戲表 ExRoleStatusUp，以體系編號為鍵）。升上 6★EX 本身不加能力值
  const EX_ROLE_STATS = {
    strikeP: { hp: 60, atk: 40, spa: 40 }, strikeS: { hp: 60, atk: 40, spa: 40 },
    support: { hp: 60, def: 40, spd: 40 }, tech: { hp: 60, atk: 20, spa: 20, def: 20, spd: 20 },
    sprint: { hp: 60, atk: 20, spa: 20, spe: 40 }, field: { hp: 60, def: 20, spd: 20, spe: 40 }, multi: {},
  };
  const STATUS_ZH = { confusion: '混亂', flinch: '畏縮', trap: '束縛', poison: '中毒', toxic: '劇毒', burn: '灼傷', paralysis: '麻痺', sleep: '睡眠', freeze: '冰凍' };
  // 禁止替換、無法閃避：不是異常也不是妨害狀態，另外放在 states。只有指名這兩種的條件會看（targetStatusKind 等），
  // 規則 I（異常／妨害無效）和異常／妨害解除後的無效時間都擋不住
  const OTHER_STATES = { restrained: '禁止替換', noEvade: '無法閃避' };
  const RULE_ZH = {
    A: '特殊攻擊傷害０', B: '未陷入異常／妨害時傷害０', C: '我方計量槽上限－2',
    N: '只受一般屬性或效果絕佳的傷害', S: '效果絕佳的傷害＋50%', E: '非效果絕佳的傷害０',
    P: '物理攻擊傷害０', D: '對手招式傷害增加',   // D 只影響我方承傷，目前不計算我方 HP 損失
    // 傷害激鬥（傷害計算頁的傷害挑戰模式）每一關一條：遊戲文字 score_attack_battle_rule_5060_*、damage_challenge_rule_*
    P80: '物理攻擊傷害－80%', A80: '特殊攻擊傷害－80%', M80: '招式傷害－80%', Y80: '拍組招式及拍組極巨化招式傷害－80%',
    B80: '未陷入異常／妨害時傷害－80%', T80: '沒有邪惡組織標籤的拍組傷害－80%',
    I: '對手不會陷入異常／畏縮／混亂／束縛', F: '場地效果永續',
  };

  // 不確定的機制：預設值 + 可選值 + 可信度
  const CONFIG_META = [
    { key: 'cheerMode', group: '傷害', label: '聲援（接手別人的對戰）＋50% 怎麼算', def: 'additive', conf: '中',
      options: [['additive', '併入威力加算區（PoMastersTool 實測）'], ['multiply', '最後再 ×1.5（PoMaTools）']] },
    { key: 'seRuleMode', group: '傷害', label: '額外對戰 4 起「效果絕佳傷害＋50%」怎麼算', def: 'additive', conf: '低',
      options: [['additive', '併入威力加算區（PoMastersTool 的做法）'], ['multiply', '另外 ×1.5']] },
    { key: 'upNextMode', group: '傷害', label: '「下次物理／特殊招式威力增強」怎麼算', def: 'additive', conf: '中',
      options: [['additive', '併入威力加算區（PoMaTools、PoMastersTool、日文 wiki）'], ['multiply', '另外 ×(1＋0.4×階數)（少數說法；參考影片的十字劈比較吻合這個）']] },
    { key: 'gearMode', group: '傷害', label: '裝備技能（例如 HP 全滿時威力↑5%）怎麼算', def: 'separate', conf: '低',
      options: [['separate', '另外一層乘算（日文 wiki）'], ['additive', '併入威力加算區']] },
    { key: 'critBase', group: '傷害', label: '要害等級 0 時的要害機率', def: 0.125, conf: '中',
      options: [[0.125, '12.5%（Bulbapedia）'], [0.05, '5%（日文 wiki）'], [1 / 24, '4.2%（GamePress、巴哈姆特）']] },
    { key: 'critAssume', group: '傷害', label: '要害機率不是 0% 或 100% 時', def: 'expected', conf: '—',
      options: [['expected', '傷害用期望值，「擊中要害時」效果在 ≥50% 時觸發'], ['hit', '一律當作擊中'], ['miss', '一律當作沒擊中']] },
    { key: 'damageRoll', group: '傷害', label: '傷害亂數', def: 'avg', conf: '—',
      options: [['avg', '取 11 段平均'], ['roll', '每一擊、每個目標分別抽取']] },
    // chanceAssume、randomAssume 另外接受 'roll'（用 randomSeed 擲骰）：只有傷害計算頁會設
    { key: 'chanceAssume', group: '傷害', label: '有機率的追加效果（例如 30% 畏縮）', def: 'skip', conf: '—',
      options: [['skip', '當作沒發生'], ['apply', '當作發生']] },
    { key: 'randomAssume', group: '傷害', label: '隨機抽選的效果（例如隨機降低一種能力）', def: 'skip', conf: '—',
      options: [['skip', '當作沒發生'], ['best', '當作抽到對傷害最有利的']] },
    { key: 'zeroDamageHit', group: '傷害', label: '被規則變成 0 傷害的攻擊，算不算「攻擊成功」（觸發攻擊時效果、用掉下次增強）', def: true, conf: '低', bool: true },
    { key: 'syncCdStart', group: '時間', label: '拍組招式倒數起始值', def: 9, conf: '高', number: true, min: 1, max: 12 },
    { key: 'trainerMoveCountsCd', group: '時間', label: '訓練家招式也會推進拍組倒數', def: true, conf: '高', bool: true },
    { key: 'maxMoveCountsCd', group: '時間', label: '拍組極巨化招式也會推進拍組倒數', def: false, conf: '中', bool: true },
    { key: 'gaugeStart', group: '時間', label: '開場計量槽（格）', def: 3, conf: '低', number: true, min: 0, max: 6, step: 0.5 },
    { key: 'gaugeMax', group: '時間', label: '計量槽上限（格）', def: 6, conf: '高', number: true, min: 2, max: 8 },
    { key: 'secPerBar', group: '時間', label: '計量槽每格秒數（空白＝用實測公式依隊伍速度計算）', def: null, conf: '高', number: true, min: 0.5, max: 20, step: 0.1 },
    { key: 'fxPassive', group: '動畫', label: '每個被動技能觸發一次（秒；名稱提示和它帶來的能力變化、下次增強、減拍等標籤一起排隊，不另外計時；錄影逐格量測每個約 0.53–0.6）', def: 0.6, conf: '中', number: true, min: 0, max: 5, step: 0.05 },
    { key: 'fxField', group: '動畫', label: '鬥陣、領域、天氣、場地的設定動畫（秒）', def: 2.6, conf: '中', number: true, min: 0, max: 8, step: 0.05 },
    { key: 'fxStatUp', group: '動畫', label: '招式本身的能力上升（秒；同一個效果算一次，不管升幾個能力、幾階段、幾個目標；錄影逐格量測 1.47–1.55）', def: 1.5, conf: '高', number: true, min: 0, max: 5, step: 0.05 },
    { key: 'fxStatDown', group: '動畫', label: '招式本身的能力下降（秒；同一個效果算一次，不管降幾個能力、幾階段、幾個目標；錄影逐格量測 1.5–1.6）', def: 1.55, conf: '高', number: true, min: 0, max: 5, step: 0.05 },
    { key: 'fxSyncCd', group: '動畫', label: '招式本身的減拍（拍組倒數減少）（秒；錄影逐格量測 1.45–1.5）', def: 1.5, conf: '中', number: true, min: 0, max: 5, step: 0.05 },
    { key: 'fxBuff', group: '動畫', label: '招式本身的下次增強、必中要害、效果絕佳↑、免計量槽（每一筆）（秒；錄影逐格量測 1.5–1.6）', def: 1.55, conf: '中', number: true, min: 0, max: 5, step: 0.05 },
    { key: 'fxStatus', group: '動畫', label: '招式本身讓對手陷入異常／妨害、爆擊狀態、屬性抵抗下降（每一筆）（秒）', def: 0.75, conf: '中', number: true, min: 0, max: 5, step: 0.05 },
    { key: 'fxOther', group: '動畫', label: '招式本身的計量槽增加、回復、氣魄、次數回復等其他效果（每一筆）（秒）', def: 0.6, conf: '中', number: true, min: 0, max: 5, step: 0.05 },
    { key: 'fxMega', group: '動畫', label: '超級進化（秒；錄影裡沒有另外的超級進化動畫）', def: 0.8, conf: '中', number: true, min: 0, max: 15, step: 0.1 },
    { key: 'animMove', group: '時間', label: '寶可夢招式的基本動畫（秒，不含效果提示；錄影實測 3.5–3.8）', def: 3.6, conf: '中', number: true, min: 0, max: 10, step: 0.1 },
    { key: 'animTrainer', group: '時間', label: '訓練家招式的基本動畫（秒，不含效果提示；錄影實測 0.9–1.45）', def: 1.3, conf: '中', number: true, min: 0, max: 10, step: 0.1 },
    { key: 'animBuddy', group: '時間', label: '同步招式的基本動畫（秒，不含效果提示；錄影實測 5.5–6.4）', def: 5.9, conf: '中', number: true, min: 0, max: 15, step: 0.1 },
    { key: 'animSync', group: '時間', label: '拍組招式：過場後到效果結束的基本時間（秒；過場期間計時器停止，錄影實測）', def: 1.0, conf: '中', number: true, min: 0, max: 30, step: 0.5 },
    { key: 'animMax', group: '時間', label: '拍組極巨化招式：過場後的基本時間（秒；過場期間計時器停止，錄影實測）', def: 0.3, conf: '中', number: true, min: 0, max: 30, step: 0.5 },
    { key: 'enemyAnim', group: '時間', label: '對手攻擊招式佔用的時間（秒；錄影實測，開始到下一招開始約 4.8 秒；小剛的招式另有逐招實測值）', def: 4.8, conf: '中', number: true, min: 0, max: 15, step: 0.1 },
    { key: 'foeSyncAnim', group: '時間', label: '對手拍組招式佔用的時間（秒；只有「要認真了！」橫幅約 1.5 秒算時間，過場期間計時器停止）', def: 1.5, conf: '中', number: true, min: 0, max: 10, step: 0.1 },
    { key: 'startDelay', group: '時間', label: '開場固定時間（秒；聲援訊息和館主的登場被動，另加我方開場被動提示；4 場道館錄影開場共 12.9–14.7 秒）', def: 2.5, conf: '中', number: true, min: 0, max: 20, step: 0.5 },
    { key: 'enemyMode', group: '時間', label: '對手什麼時候行動', def: 'gauge', conf: '中',
      options: [['gauge', '依對手計量槽：對手共用一條計量槽，隨時間累積，夠付輪到的招式就出招'], ['actions', '依我方行動數：我方每幾次行動對手行動一次']] },
    { key: 'foeGaugeRate', group: '時間', label: '對手計量槽恢復速度（跟同樣速度的我方相比；datamine「Speed Recovery Gauge (Enemy)」68.7%）', def: 0.687, conf: '中', number: true, min: 0.1, max: 2, step: 0.01 },
    { key: 'foeGaugeStart', group: '時間', label: '對手開場時的計量槽（格；小剛錄影擬合是 0）', def: 0, conf: '低', number: true, min: 0, max: 4, step: 0.5 },
    { key: 'foeRefresh', group: '時間', label: '對手出招後回復的計量槽（格；對手全體都有「招式後計量槽回復９」，90% 機率 +1 格，取平均 0.9）', def: 0.9, conf: '中', number: true, min: 0, max: 2, step: 0.1 },
    { key: 'foeTrainerCost', group: '時間', label: '對手訓練家招式（速度強化Ｇ等）用掉的計量槽（格；資料沒寫，小剛錄影擬合是 2）', def: 2, conf: '低', number: true, min: 0, max: 4, step: 1 },
    { key: 'enemyEvery', group: '時間', label: '依行動數時：我方每幾次行動對手行動一次（拍組招式、極巨化不計）', def: 3, conf: '低', number: true, min: 1, max: 6 },
    { key: 'gaugeDuringAnim', group: '時間', label: '招式動畫期間計量槽繼續累積', def: true, conf: '低', bool: true },
    { key: 'fieldSec', group: '狀態', label: '領域／天氣／場地／鬥陣的持續秒數', def: 50, conf: '中', number: true, min: 5, max: 300 },   // 照 PasioNavi
    { key: 'breakActs', group: '狀態', label: '爆擊狀態維持到該對手行動幾次', def: 2, conf: '高', number: true, min: 1, max: 10 },
    { key: 'confusionActs', group: '狀態', label: '混亂維持到該對手行動幾次（實際 1–4 次）', def: 2, conf: '中', number: true, min: 1, max: 10 },
    { key: 'trapActs', group: '狀態', label: '束縛維持到該對手行動幾次（實際 5–6 次）', def: 5, conf: '中', number: true, min: 1, max: 10 },
    { key: 'flinchSec', group: '狀態', label: '畏縮秒數（畏縮中的對手不會行動）', def: 16, conf: '中', number: true, min: 1, max: 60 },
    { key: 'foeActs', group: '狀態', label: '模擬對手出招（照資料裡的招式順序輪流使出；對我方的效果會影響計量槽和行動）', def: true, conf: '低', bool: true },
    { key: 'foeSyncCd', group: '狀態', label: '對手拍組招式倒數（中央）', def: 6, conf: '高', number: true, min: 1, max: 12 },
    { key: 'restrainedActs', group: '狀態', label: '禁止替換維持到陷入的那一方使出寶可夢招式幾次（遊戲資料沒寫，用 PasioNavi 的 5 次）', def: 5, conf: '低', number: true, min: 1, max: 10 },
    { key: 'noEvadeSec', group: '狀態', label: '無法閃避秒數（攻擊這個對手必定命中；遊戲資料沒寫，用 PasioNavi 的 48 秒）', def: 48, conf: '低', number: true, min: 1, max: 120 },
    { key: 'nullSec', group: '狀態', label: '異常狀態妨害賦予無效狀態的秒數（對手的異常／妨害解除後；我方由招式或被動變成這個狀態時）', def: 48, conf: '中', number: true, min: 0, max: 120 },   // 照 PasioNavi
  ];
  const DEFAULT_CONFIG = Object.assign(Object.fromEntries(CONFIG_META.map(m => [m.key, m.def])), { animOverrides: {} });

  // ───────────────────────── 小工具 ─────────────────────────
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const fmt = n => (Math.round(n) + 0).toLocaleString('en-US');   // + 0：-0 變成 0，不寫「-0」
  // on[key] 加 n 階，最多 ±max 階
  const shift = (on, key, n, max) => { on[key] = clamp((on[key] || 0) + n, -max, max); };
  const namesOf = units => units.map(u => u.name).join('、');
  const zhList = (table, keys) => keys.map(k => table[k]).join('、');

  function statAtLevel(arr, level) {
    const L = LEVEL_BREAKS;
    level = clamp(level, 1, 200);
    let a = 0;
    while (a < L.length - 2 && level > L[a + 1]) a++;
    const b = a + 1;
    return arr[a] + (level - L[a]) * (arr[b] - arr[a]) / (L[b] - L[a]);
  }

  // 被降能力時的抗性：最終倍率 = 1 − (1 − 階段倍率) × (1 − 0.1 × 等級)
  function stageMult(stage, mitigation, isSpeed) {
    const tbl = isSpeed ? SPEED_MULT : STAGE_MULT;
    let m = tbl[clamp(stage, -6, 6) + 6];
    if (stage < 0 && mitigation) m = 1 - (1 - m) * (1 - 0.1 * mitigation);
    return m;
  }

  // 超覺醒 2 和 4 加強的是寶可夢招式還是拍組招式（含極巨化），另一種在 3 加強；其他體系都不加強
  const SA_FIRST = { strikeP: 'move', strikeS: 'move', sprint: 'move', tech: 'sync', field: 'sync' };
  // 招式威力（招式等級 1–5，超覺醒 2–4 依體系加成）
  function powerAtLevel(base, moveLevel, sa, role, kind) {
    if (!base) return 0;
    if (!(moveLevel >= 5 && sa >= 2)) return Math.floor(base + Math.floor(base * (clamp(moveLevel, 1, 5) - 1) * 5 / 100));
    const first = SA_FIRST[role], group = kind === 'sync' || kind === 'max' ? 'sync' : 'move';
    const bonus = !first ? 0 : first === group ? (sa >= 4 ? 40 : 10) : (sa >= 3 ? 20 : 0);
    return Math.floor(base * (120 + bonus) / 100);
  }

  function critChance(stage, isSyncLike, cfg) {
    const s = clamp(stage - (isSyncLike ? 1 : 0), -1, 3);
    return [0, cfg.critBase, 0.5, 0.8, 1][s + 1];
  }

  // ───────────────────────── 對手 ─────────────────────────
  function rulesFor(gym, leader, round, ruleSet) {
    const sets = leader.rules[round - 1];
    return sets?.length ? sets[clamp(ruleSet || 0, 0, sets.length - 1)] : [];
  }

  function buildEnemies(gym, leaderKey, round, start, cfg) {
    const leader = gym.leaders.find(l => l.key === leaderKey);
    const r = gym.rounds[round - 1];
    const mech = gym.mechanics?.[leaderKey] || {};
    const out = {};
    for (const pos of ['center', 'left', 'right']) {
      const unit = pos === 'center' ? 'center' : 'side';
      const s = r[unit];
      const npc = leader.npcs[pos];
      const st = start?.[pos] || {};
      const hpPct = clamp(st.hpPct ?? 100, 0, 100);
      const startHp = hpPct === 0 ? 0 : Math.round(s.hp * hpPct / 100);
      const tm = mech.trainedMind?.[unit];
      out[pos] = {
        pos, unit, trainer: npc.trainer, mon: npc.mon,
        maxHp: s.hp, hp: startHp, startHp,
        def: s.def, spd: s.spd, spe: s.spe || 0, weak: npc.weakKey ?? leader.weakKey,
        stages: { def: 0, spd: 0, ...st.stages },
        // GvG Lv4 預設被動：防禦／特防下降抗性 5；館主自己的被動可以覆蓋
        mit: { def: mech.defDropImmune ? 0 : mech.defMit ?? 5, spd: tm ? tm[Math.min(round, tm.length) - 1] : mech.spdMit ?? 5 },
        defDropImmune: !!mech.defDropImmune,
        rebuff: {},
        brk: { phys: 0, spec: 0 },
        // 延續下來的妨害狀態照一般持續時間計算（從這場開始算）；異常狀態不會自然解除
        status: Object.fromEntries((st.status || []).map(k => [k, foeStatusDuration({ cfg, t: 0 }, k)])),
        states: {},
        nullUntil: 0,
        moves: npc.moves || [], sync: npc.sync || null, moveIdx: 0, moveUses: {},
        statusImmune: new Set(mech.statusImmune),
        ko: hpPct <= 0,
      };
    }
    return { leader, enemies: out, mech };
  }

  // ───────────────────────── 我方拍組 ─────────────────────────
  const cureFirstOf = passives => new Set(passives.map(p => p.cureFirst).filter(Boolean));
  // 潛力欄位最多可以填多少：沒勾 6★EX 是 6★EX 以前的每個階段各 20 級（天生 5★：20，4★：40，3★：60）；勾了是 0，6★EX 之後沒有成長潛力可用
  const potentialMax = (pair, slot) => (slot.ex6 ? 0 : (6 - (pair.rarity || 5)) * 20);
  // slot = { pairId, level, moveLevel, sa, ex6, exRole, potential（潛力等級，上限見 potentialMax）, grid:[cellId], lucky, gearPct（招式用）, gearSyncPct（拍組招式用）, extra:{atk,...}, moves:[moveId...] }
  function buildUnit(pair, slot, idx) {
    const { role, exRole } = pair;
    const sa = pair.saPassive ? slot.sa || 0 : 0;
    // 潛力＝遊戲的「成長潛力」（遊戲表 TrainerBuildupParameter）：★1–★5 每個階段 20 個，天生 5★ 每個 HP +5、其他 +2，
    // 天生 3★／4★ 每個只有 HP +2、其他 +1。★5 階段用滿 20 個才能用冠軍魂升 6★EX（2020/08/28 官方公告），
    // 所以勾了 6★EX 就把前面全部算滿；6★EX 之後沒有成長潛力可用（沒有對應的道具，PoMaTools、pasionavi 在 6★EX 也停用這一欄），
    // 資料表裡第 6 段的數值不算。沒勾時 slot.potential 是 6★EX 以前總共用了幾個。查證：PoMa/潛力_6★EX_能力強化.md
    const potLv = slot.ex6 ? potentialMax(pair, {}) : clamp(slot.potential || 0, 0, potentialMax(pair, slot));
    const [potHp, potOther] = (pair.rarity || 5) === 5 ? [5, 2] : [2, 1];
    const base = {}, flat = {};
    for (const k of ['hp', 'atk', 'def', 'spa', 'spd', 'spe']) {
      base[k] = Math.floor(Math.floor(statAtLevel(pair.stats[k], slot.level || 200)) * (sa >= 1 ? 1.1 : 1));
      flat[k] = (k === 'hp' ? potHp : potOther) * potLv;
    }
    const add = o => { for (const k in o) if (k in flat) flat[k] += o[k] || 0; };
    if (slot.exRole) add(EX_ROLE_STATS[exRole]);
    add(slot.extra);
    // 潛力＋EX 體系＋裝備（＝遊戲隊伍畫面的能力值）：超級進化和型態變化的倍率連這一段一起乘（見 formStat），石盤和主題技能之後才加。
    // 裝備也乘：影片實測（莎莉娜（2026）裝備攻擊 +80，超級進化後的光霞和兩次拍組招式都要 (444＋40＋80)×1.2 才對到個位數）。
    const formFlat = { ...flat };
    const gridSel = new Set(slot.grid || []);
    const gridPower = {};        // moveId → 威力加成
    const gridAccuracy = {};
    const gridPassives = [];     // 石盤上的被動技能（已編碼的）
    const gridLearn = [];
    for (const cell of pair.grid || []) {
      if (!gridSel.has(cell.cell)) continue;
      if (cell.kind === 'stat') flat[cell.stat] += cell.value;
      else if (cell.kind === 'power') gridPower[cell.moveId] = (gridPower[cell.moveId] || 0) + cell.value;
      else if (cell.kind === 'accuracy') gridAccuracy[cell.moveId] = (gridAccuracy[cell.moveId] || 0) + cell.value;
      else if (cell.kind === 'passive' && cell.effect) gridPassives.push({ ...cell.effect, name: cell.name, desc: cell.desc, moveId: cell.moveId || cell.effect.moveId || null, fromGrid: true });
      else if (cell.kind === 'learn') gridLearn.push(cell.moveId);
    }
    // 招式：學院拍組這類可以從石盤學招式的，slot.moves 指定要帶哪 4 招
    let moves = pair.moves;
    if (pair.learnable) {
      const pool = pair.moves.concat(pair.learnable);
      const pick = slot.moves?.length ? slot.moves : pair.defaultMoves;
      if (pick.length) moves = pick.map(id => pool.find(m => m.id === id));
    }
    const withGridAcc = m => gridAccuracy[m.id] ? { ...m, acc: Math.min(100, m.acc + gridAccuracy[m.id]) } : m;
    moves = [...moves, pair.teraMove, pair.followUpMove].filter(Boolean).map(withGridAcc);
    const lucky = LUCKY[slot.lucky] || (pair.luckyExclusive || []).find(x => x.key === slot.lucky);
    const passives = [...(sa >= 5 ? [pair.saPassive] : []), ...pair.passives, ...gridPassives, ...(lucky ? [{ ...lucky, fromLucky: true }] : [])];
    return {
      idx, pair, slot, role, exRole, hpPct: 100, ko: false, lastSurvivor: false, name: pair.short || pair.name,
      base, flat, formFlat, gridPower, gridLearn,
      moveLevel: slot.moveLevel || 1, sa, gearPct: slot.gearPct || 0, gearSyncPct: slot.gearSyncPct || 0,
      moves, sync: pair.sync, max: pair.max || null, otherMax: pair.otherMax || [], passives,
      form: pair.startForm || null, formMoves: (pair.formMoves || []).map(withGridAcc), formScale: null,
      opening: { moves, sync: pair.sync, passives },   // 開場的樣子：換型態時沒寫到的照這個
      stages: { atk: 0, def: 0, spa: 0, spd: 0, spe: 0, acc: 0, eva: 0, crit: 0 },
      upNext: { phys: 0, spec: 0, sync: 0 },
      critNext: false, seNext: false, freeNext: false, sureNext: false,
      mega: false, maxUsed: false, uses: {}, depleted: new Set(), open: {}, firstSyncDone: false, firstAttackHitDone: false, firstHitDone: {},
      status: Object.fromEntries(passives.filter(p => p.permanentStatus).map(p => [p.permanentStatus, { until: Infinity, acts: Infinity }])),
      states: {}, nullUntil: 0, cureUsed: {}, resistance: {},
      cureFirst: cureFirstOf(passives),
    };
  }

  // 通用幸運技能（只收錄跟傷害或節奏有關的）；id 是遊戲的被動技能編號，匯入 PoMaTools 連結時用
  const LUCKY = { none: null };
  const wide = n => '０１２３４５６７８９'[n];
  const power = (scope, cond) => n => ({ power: [{ scope, value: n / 10, cond }] });
  const when = (on, ef) => ({ triggers: [{ on, do: [ef] }] });
  // 上場時把自己的一項能力提高 n 階段
  const entry = (stat, zh) => n => ({ desc: `上場時，會提高自己的${zh}${wide(n)}階段。`, ...when('battleStart', { op: 'stat', who: 'self', stat, n }) });
  // 攻擊成功時（afterAttackHit）或寶可夢使出招式時（afterMove）有機率改變一項能力：１級 20%、２級 30%
  const sometimes = (on, who, stat, zh) => n => ({
    desc: `${on === 'afterMove' ? '在寶可夢使出招式' : '使出招式攻擊成功'}時，有${wide(n + 1)}０％的機率會${who === 'self' ? '提高自己' : '降低對手'}的${zh}１階段。`,
    ...when(on, { op: 'stat', who, stat, n: who === 'self' ? 1 : -1, chance: (n + 1) / 10 }),
  });
  const LEVELS = [1, 2, 3, 4, 5, 6, 7, 8, 9], ONE = [0];   // ONE：不分級的
  // [id（第 n 級是 id + n）, key, 名稱, 英文名稱, 有哪幾級, n => 說明和效果]
  for (const [id, key, zh, en, levels, make] of [
    // 13016403「寶可夢招式及拍組招式效果絕佳時威力↑３」（Super Powered 3）：寶可夢招式和拍組招式。１、２沒有餅乾會給，不列
    [13016400, 'superPowered', '寶可夢招式及拍組招式效果絕佳時威力↑', 'Super Powered', [3], power('moveAndSync', 'superEffective')],
    // 13010401、03「效果絕佳時威力提升N」（Superduper Effective N）：只有寶可夢招式。２沒有餅乾會給，不列
    [13010400, 'superduper', '效果絕佳時威力提升', 'Superduper Effective', [1, 3], power('move', 'superEffective')],
    [13010600, 'critStrike', '擊中要害時威力提升', 'Critical Strike', [1, 2, 3], power('all', 'crit')],
    // 13016303：「天氣變化時」指有任何一種天氣的期間（官方日文「天気が変化しているときだけ」），和奇巴納的石盤格子同一個技能
    [13016300, 'weathered', '天氣變化時寶可夢招式及拍組招式↑', 'Weathered Warrior', [3], n => ({ desc: '只有在天氣變化時，會提高招式的威力。只有在天氣變化時，會提高拍組招式的威力。', ...power('moveAndSync', { k: 'weather' })(n) })],
    [15010100, 'headStart', '首次上場時計數加速', 'Head Start', [1], () => ({ desc: '首次上場時，發動拍組招式所需的行動數會減少１次。', ...when('battleStart', { op: 'syncCd', n: -1 }) })],
    [15010300, 'adrenaline', '首次拍組招式後計數加速', 'Adrenaline', [1], () => ({ desc: '首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。', triggers: [{ on: 'afterSync', first: true, do: [{ op: 'syncCd', n: -1 }] }] })],
    [17043701, 'supremeEntry', '上場時下次效果絕佳威力提升', 'Supreme Entry', ONE, () => ({ desc: '上場時，會讓自己變成下次效果絕佳威力提升狀態。', ...when('battleStart', { op: 'seNext', who: 'self' }) })],
    // 威力：危機、沙暴、異常狀態時，和招式計量槽每格 +N%（Power Flux），都只加寶可夢招式
    [13010100, 'powerReserves', '危機時威力提升', 'Power Reserves', [1, 2], n => ({ desc: '在陷入危機時，會提高招式的威力。', ...power('move', 'pinch')(n) })],
    [13010200, 'surgingSand', '沙暴時威力提升', 'Surging Sand', [1, 2, 3], n => ({ desc: '當天氣為沙暴時，會提高招式的威力。', ...power('move', { k: 'weather', key: 'sandstorm' })(n) })],
    [13010300, 'gritty', '異常狀態時威力提升', 'Gritty', [1, 2, 3], n => ({ desc: '當自己陷入異常狀態時，會提高招式的威力。', ...power('move', 'selfAilment')(n) })],
    [13010500, 'powerFlux', '威力隨招式計量槽提升', 'Power Flux', [1, 2, 3], n => ({ desc: '選擇招式時，招式計量槽的剩餘量越多，招式的威力就提高得越多。', power: [{ scope: 'move', perGauge: n / 100 }] })],
    // 上場時提升自己的能力
    [18045900, 'fierceEntry', '上場時攻擊提升', 'Fierce Entry', [1, 2], entry('atk', '攻擊')],
    [18045100, 'grandEntry', '上場時特攻提升', 'Grand Entry', [1, 2], entry('spa', '特攻')],
    [18045600, 'sentryEntry', '上場時防禦提升', 'Sentry Entry', [1, 2], entry('def', '防禦')],
    [18046600, 'wiseEntry', '上場時特防提升', 'Wise Entry', [1, 2], entry('spd', '特防')],
    [18041800, 'speedyEntry', '上場時速度提升', 'Speedy Entry', [1, 2], entry('spe', '速度')],
    [18041900, 'sharpEntry', '上場時擊中要害率提升', 'Sharp Entry', [1], entry('crit', '擊中要害率')],
    [18090100, 'pinpointEntry', '上場時命中率提升', 'Pinpoint Entry', [2], entry('acc', '命中率')],
    // 攻擊時、出招後、被攻擊時有機率發生的
    [18040600, 'madStrength', '攻擊時攻擊提升', 'Mad Strength', [1, 2], sometimes('afterAttackHit', 'self', 'atk', '攻擊')],
    [18097900, 'wittyHit', '攻擊時特攻提升', 'Witty Hit', [2], sometimes('afterAttackHit', 'self', 'spa', '特攻')],
    [18040700, 'defenseCrush', '攻擊時防禦下降', 'Defense Crush', [1, 2], sometimes('afterAttackHit', 'hitTargets', 'def', '防禦')],
    [18046400, 'mindGames', '攻擊時特防下降', 'Mind Games', [2], sometimes('afterAttackHit', 'hitTargets', 'spd', '特防')],
    [18040500, 'fastTrack', '寶可夢出招後速度↑', 'Fast-Track', [1, 2], sometimes('afterMove', 'self', 'spe', '速度')],
    [18040800, 'stoic', '寶可夢出招後防禦↑', 'Stoic', [1, 2], sometimes('afterMove', 'self', 'def', '防禦')],
    [12020100, 'moveGaugeRefresh', '招式後招式計量槽增加', 'Move Gauge Refresh', [2], () => ({ desc: '招式成功時，有３０％的機率會幫自己增加１條招式計量槽。', triggers: [{ on: 'afterMoveOrTrainer', requireHit: true, do: [{ op: 'gauge', n: 1, chance: 0.3 }] }] })],
    [12020400, 'revengeBoost', '被攻擊時招式計量槽增加', 'Revenge Boost', [4], () => ({ desc: '受到招式攻擊時，有５０％的機率會幫自己增加１條招式計量槽。', ...when('hitByMove', { op: 'gauge', n: 1, chance: 0.5 }) })],
    // 只影響命中率
    [18050300, 'troublemaker', '異常狀態命中率提升', 'Troublemaker', [1], () => ({ desc: '提高賦予異常狀態的變化招式的成功率。', accMultiplier: 2 })],
    // 自己的能力不會降低、不會陷入異常／妨害狀態。睡眠無效（17010601）、束縛無效（17010901）沒有收錄：道館對手和我方拍組都不會讓我方陷入這兩種狀態（青木（浴衣）自己會睡著，但睡眠無效擋不了）
    [18020101, 'headstrong', '攻擊下降無效', 'Headstrong', ONE, () => ({ desc: '攻擊不會降低。', statImmune: ['atk'] })],
    [18020201, 'unbending', '防禦下降無效', 'Unbending', ONE, () => ({ desc: '防禦不會降低。', statImmune: ['def'] })],
    [18020301, 'dauntless', '特攻下降無效', 'Dauntless', ONE, () => ({ desc: '特攻不會降低。', statImmune: ['spa'] })],
    [18020401, 'stalwart', '特防下降無效', 'Stalwart', ONE, () => ({ desc: '特防不會降低。', statImmune: ['spd'] })],
    [18020501, 'haste', '速度下降無效', 'Haste', ONE, () => ({ desc: '速度不會降低。', statImmune: ['spe'] })],
    [18020601, 'acuity', '命中率下降無效', 'Acuity', ONE, () => ({ desc: '命中率不會降低。', statImmune: ['acc'] })],
    [17010101, 'antitoxin', '中毒無效', 'Antitoxin', ONE, () => ({ desc: '不會陷入中毒狀態和劇毒狀態。', immune: ['poison', 'toxic'] })],
    [17010201, 'flameproof', '灼傷無效', 'Flameproof', ONE, () => ({ desc: '不會陷入灼傷狀態。', immune: ['burn'] })],
    [17010301, 'lithe', '麻痺無效', 'Lithe', ONE, () => ({ desc: '不會陷入麻痺狀態。', immune: ['paralysis'] })],
    [17010401, 'antifreeze', '冰凍無效', 'Antifreeze', ONE, () => ({ desc: '不會陷入冰凍狀態。', immune: ['freeze'] })],
    [17010701, 'clearheaded', '混亂無效', 'Clearheaded', ONE, () => ({ desc: '不會陷入混亂狀態。', immune: ['confusion'] })],
    [17010801, 'unflappable', '畏縮無效', 'Unflappable', ONE, () => ({ desc: '不會陷入畏縮狀態。', immune: ['flinch'] })],
    [17011201, 'interferenceImmunity', '妨害狀態無效', 'Interference Immunity', ONE, () => ({ desc: '不會陷入畏縮狀態、混亂狀態或束縛狀態。', immune: ['flinch', 'confusion', 'trap'] })],
    [17011701, 'statusImmunity', '異常無效', 'Status Immunity', ONE, () => ({ desc: '不會陷入異常狀態。', immune: ['paralysis', 'poison', 'toxic', 'burn', 'sleep', 'freeze'] })],
    // 灼傷抗性：減輕的灼傷傷害沒有模擬，只算攻擊少降多少
    [17020400, 'lessenBurn', '灼傷抗性', 'Lessen Burn', LEVELS, n => ({ desc: '減輕灼傷狀態所造成的傷害。減低灼傷狀態所造成的攻擊下降率。', burnResist: n / 10, notCounted: '減輕灼傷造成的傷害：不計算我方受到的傷害。' })],
    // 麻痺抗性、能力下降抗性：１～９級，每級少 10%。只抗防禦或特防下降的沒有收錄：我方受到的傷害沒有模擬
    [17020200, 'lessenParalysis', '麻痺抗性', 'Lessen Paralysis', LEVELS, n => ({ desc: '減低麻痺狀態所造成的行動失敗率。減低麻痺狀態所造成的速度下降率。', paralysisResist: n / 10 })],
    [18010100, 'stoutHeart', '攻擊下降抗性', 'Stout Heart', LEVELS, n => ({ desc: '當攻擊降低時，會減低攻擊的下降率。', dropResist: { atk: n } })],
    [18010300, 'steadyResolve', '特攻下降抗性', 'Steady Resolve', LEVELS, n => ({ desc: '當特攻降低時，會減低特攻的下降率。', dropResist: { spa: n } })],
    [18010500, 'suddenSprint', '速度下降抗性', 'Sudden Sprint', LEVELS, n => ({ desc: '當速度降低時，會減低速度的下降率。', dropResist: { spe: n } })],
    [18010600, 'mindsEye', '命中率下降抗性', 'Mind’s Eye', LEVELS, n => ({ desc: '當命中率降低時，會減低命中率的下降率。', dropResist: { acc: n } })],
    [18010900, 'enlightenment', '全種類下降抗性', 'Enlightenment', LEVELS, n => ({ desc: '當某項能力降低時，會減低該能力的下降率。', dropResist: { atk: n, def: n, spa: n, spd: n, spe: n, acc: n, eva: n } })],
  ]) for (const n of levels) {
    const name = zh + (n ? `${wide(n)}（${en} ${n}）` : `（${en}）`);
    LUCKY[key + (n || '')] = { id: id + n, key: key + (n || ''), name, ...make(n) };
  }
  /** 幸運技能的選單：[{ label, items: [[key, 名稱]] }]，專屬的排最前面；nameOf 可以把通用技能的名稱換一種寫法 */
  function luckyMenu(pair, nameOf = name => name) {
    const groups = { 專屬: [], 威力提升: [], 上場時: [], 戰鬥中: [], '能力下降、狀態無效': [], 抗性: [] };
    const groupOf = x => (x.power ? '威力提升' : x.immune || x.statImmune ? '能力下降、狀態無效'
      : x.triggers?.[0].on === 'battleStart' ? '上場時' : x.triggers || x.accMultiplier ? '戰鬥中' : '抗性');
    for (const x of pair.luckyExclusive || []) groups.專屬.push([x.key, '專屬：' + x.name]);
    for (const x of Object.values(LUCKY)) if (x) groups[groupOf(x)].push([x.key, nameOf(x.name)]);
    return Object.entries(groups).map(([label, items]) => ({ label, items })).filter(g => g.items.length);
  }

  const newSeed = () => Math.floor(Math.random() * 2 ** 32);
  // 可重現的亂數（mulberry32）：同一個種子每次抽到的結果都一樣
  function makeRng(seed) {
    let a = seed >>> 0;
    return () => {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), a | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  // 傷害和技能效果使用不同序列，切換傷害模式不會改變同一筆的技能擲骰。
  function seedRolls(state, seed) {
    state.rng = makeRng(seed);
    state.damageRng = makeRng(seed ^ 0xD1B54A35);
  }
  // 成功率試算讓走相同分支的種子共用戰鬥狀態。各自保留兩組亂數和敵方 HP。
  // 命中、機率效果或擊倒時機不同的種子交回搜尋器，從頭照自己的分支重跑。
  // 隨機抽選、連擊次數不定、反擊及讀取敵方 HP 的條件一律單獨跑。
  function separate(state) { if (state?.peers) state.peers = null; }
  function keepPeers(state, same) {
    if (!state.peers) return;
    const before = state.peers, peers = before.filter(same);
    // 算另一種要害結果時也可能遇到需要單獨跑的條件。
    state.peers = state.peers === before && peers.length ? peers : null;
  }
  const roll = state => { separate(state); state.rolls++; return state.rng(); };
  const drawDamageIndex = (state, size) => { state.rolls++; return Math.floor(state.damageRng() * size); };
  // 有機率的效果發不發生：skip 不發生、apply 發生、roll 擲骰
  function chanceHappens(state, chance) {
    if (state.cfg.chanceAssume !== 'roll') return state.cfg.chanceAssume === 'apply';
    state.rolls++;
    const hit = state.rng() < chance;
    if (state.peers) keepPeers(state, peer => (peer.rng() < chance) === hit);
    return hit;
  }

  // ───────────────────────── 戰鬥狀態 ─────────────────────────
  function gaugeCap(cfg, rules) { return cfg.gaugeMax - (rules.has('C') ? 2 : 0); }

  function createBattle(setup) {
    const cfg = { ...DEFAULT_CONFIG, ...setup.config };
    const gym = setup.gym;
    const { leader, enemies, mech } = buildEnemies(gym, setup.leader, setup.round, setup.enemyStart, cfg);
    const rules = new Set(setup.rules || rulesFor(gym, leader, setup.round, setup.ruleSet));
    if (rules.has('F')) cfg.fieldSec = Infinity;   // 場地效果永續
    const tickets = setup.round >= 4 ? clamp(setup.tickets || 3, 1, 3) : 3;
    const tk = gym.tickets[tickets - 1];
    const [mm, ss] = tk.time.split(':').map(Number);
    const state = {
      cfg, setup, leader, mech, rules, tickets,
      timeLimit: mm * 60 + ss,
      syncBuff: Number(tk.buff) || 0,
      cheer: !!setup.cheer,
      t: 0,
      gaugeMax: gaugeCap(cfg, rules),
      gauge: 0,
      syncCd: cfg.syncCdStart,
      syncCount: 0,
      teamMaxUsed: false,
      playerActs: 0,
      enemyIdx: 0,
      // 對手共用的計量槽（datamine「Enemy Gauge Limit: 4」）
      foeGaugeMax: Number(leader.gauge) || 4,
      foeGauge: 0,
      foeSyncCd: cfg.foeSyncCd,
      foeSyncPending: 0,
      foeSyncBuff: 0,   // 對手的氣魄：對手每使出 1 次拍組招式 +1
      foeActs: [],
      field: { circles: {}, zone: null, weather: null, terrain: null, hazard: null, oppPhysDR: false, oppSpecDR: false, oppNoRaise: null, critGuard: null, statusGuard: null, physDR: null, specDR: null },
      units: setup.team.map((slot, i) => slot && slot.pairId && setup.pairs[slot.pairId] ? buildUnit(setup.pairs[slot.pairId], slot, i) : null),
      enemies,
      log: [],
      events: [],
      // 擲骰／隨機抽用的亂數；計算頁每一筆行動前會換成那一筆自己的亂數
      rolls: 0,
    };
    if (cfg.trialOnly && !cfg.foesStand && setup.peers?.length) state.peers = setup.peers.map(seed => {
      const peer = { seed, rolls: 0, total: 0, hp: { left: enemies.left.hp, center: enemies.center.hp, right: enemies.right.hp } };
      seedRolls(peer, seed);
      return peer;
    });
    seedRolls(state, cfg.randomSeed || 0);
    state.gauge = Math.min(cfg.gaugeStart, state.gaugeMax);
    state.foeGauge = clamp(Number(cfg.foeGaugeStart) || 0, 0, state.foeGaugeMax);
    // 主題技能：隨時都有的部分直接加進每對拍組的能力值，只限某屬性攻擊的部分在算傷害時才加（statsFor）
    state.theme = teamTheme(state.units);
    for (const u of state.units) if (u) for (const k in state.theme.all) u.flat[k] += state.theme.all[k];
    markLastSurvivor(state);
    // 館主開場效果（首次上場類被動，每次挑戰都會重新觸發）
    applyEnemyDebut(state, setup.round);
    // 我方開場：首次上場時的被動（這些提示也要時間）
    state.anim = { parts: {}, passives: new Set() };
    fireAll(state, 'battleStart', {});
    state.startAnim = { base: cfg.startDelay, parts: state.anim.parts, total: cfg.startDelay + animTotal(state, state.anim.parts) };
    state.anim = null;
    // 排名時每步前補滿，開場仍要照常結束到期的場地。
    if (cfg.summary) state.gauge = state.gaugeMax;
    advanceTime(state, state.startAnim.total, true);
    return state;
  }

  // 主題技能（遊戲隊伍畫面的「隊伍技能」）。每對拍組的每個主題各有自己的數值（pair.themeSkills，等級 4：2.59.0 起全部固定等級 4，
  // 遊戲表 TeamSkill／TeamSkillEffect／TeamSkillGrowth）。發動條件是遊戲文字「編制２對以上與自己同屬性／同標籤的拍組」，
  // 效果對象是我方全體，所以同主題的每一對各加各的、加在全隊身上（ポケモンWiki「チームスキル」：效果會重複）。
  // 屬性主題的攻擊和特攻只在使出那個屬性的攻擊時才加（byType），其他的隨時都加（all）。
  function teamTheme(units) {
    const us = units.filter(Boolean);
    const all = { hp: 0, atk: 0, spa: 0, spe: 0 }, byType = {}, tags = {};
    for (const u of us) for (const s of u.pair.themeSkills || []) {
      const pairs = us.filter(o => (o.pair.tags || []).includes(s.tag)).length;
      if (pairs < 2) continue;
      const { type, hp = 0, atk = 0, spe = 0 } = s, g = tags[s.tag] ||= { tag: s.tag, pairs, type: null, hp: 0, atk: 0, spe: 0 };
      g.hp += hp; g.spe += spe; g.atk += atk;
      all.hp += hp; all.spe += spe;
      if (type) { g.type = type; byType[type] = (byType[type] || 0) + atk; }
      else { all.atk += atk; all.spa += atk; }
    }
    return { all, byType, active: Object.values(tags) };
  }

  function applyEnemyDebut(state, round) {
    const m = state.mech;
    if (m.physDR && round >= m.physDR) state.field.oppPhysDR = true;
    if (m.specDR && round >= m.specDR) state.field.oppSpecDR = true;
    if (m.weather) state.field.weather = { key: m.weather, until: Infinity, byEnemy: true };
    if (m.sun && round >= m.sun) state.field.weather = { key: 'sunny', permanent: true, byEnemy: true };
    if (m.entrySpdUp && round >= m.entrySpdUp.from) {
      for (const e of liveFoes(state)) shift(e.stages, 'spd', m.entrySpdUp.n, 6);
    }
  }

  // ───────────────────────── 被動觸發 ─────────────────────────
  const tagCount = (units, tag) => units.filter(u => (u?.pair.tags || []).includes(tag)).length;
  const teamTagCount = (state, tag) => tagCount(state.units.filter(alive), tag);

  // hitTargetIf：打到的對手裡，各自符合條件的那些
  function matchingHits(state, unit, cond, ctx) {
    return (ctx.hitTargets || []).filter(pos => {
      const e = state.enemies[pos];
      return checkCond(state, unit, cond, { ...ctx, target: pos, targetEnemy: e, superEffective: e.weak === ctx.move?.type });
    });
  }

  // 「當我方的某項能力提高時，會提高該我方拍組的…」（allyStatUp）：7 種能力真的提高了才算（擊中要害率不算），
  // 每個效果、每對拍組各一次；被提高的那對拍組是 ctx.actor（who: 'actingAlly'）。奪來的能力不算一般的能力提高（照 PasioNavi，和「提高的階段變成２倍」一樣）
  function allyStatUp(state, raised) {
    for (const u of raised) for (const holder of state.units) fire(state, holder, 'allyStatUp', { actor: u });
  }
  function fire(state, unit, on, ctx) {
    if (!alive(unit)) return;
    const { move } = ctx, seenTeamOnce = state._teamOnce ||= new Set();
    for (const p of unit.passives) {
      if (!p.triggers) continue;
      const skipOnReentry = ctx.reentry && on === 'battleStart' && /首次上場時/.test(p.desc || '');   // 再發揮時引發的其他效果（使天氣生效時…）照常
      for (const tr of p.triggers) {
        if (skipOnReentry && !tr.refireOnMega) continue;   // 只有標了 refireOnMega 的再發揮：說明同時有「上場時」的那部分，或超級進化後才有的被動
        if (tr.on !== on && !(tr.on === 'afterMoveOrTrainer' && (on === 'afterMove' || on === 'afterTrainer'))
          && !(tr.on === 'afterMoveAtFoe' && ctx.moveTargets?.length && on === (move.cat === 'status' ? 'afterMove' : 'afterAttackHit'))) continue;
        if (tr.first && ctx.notFirst) continue;
        if (tr.firstMoveUse && ctx.notFirstMoveUse) continue;
        if (tr.kind && ctx.kind !== tr.kind) continue;
        if (tr.requireHit && !ctx.hit) continue;
        if (tr.moveId && move?.id !== tr.moveId) continue;
        if (tr.group && move?.group !== tr.group) continue;
        if (tr.cat && move?.cat !== tr.cat) continue;
        if (tr.moveType && move?.type !== tr.moveType) continue;
        if (tr.zoneType && tr.zoneType !== ctx.zoneType) continue;
        if (tr.foeMoveType && tr.foeMoveType !== ctx.foeMoveType) continue;   // 「受到Ｘ屬性的招式攻擊時」
        if (tr.foeMoveCat && tr.foeMoveCat !== ctx.foeMoveCat) continue;   // 「受到物理招式攻擊時」
        // 「下次…威力增強首次變成Ｎ階段以上時」：這次提高才跨過 N 階的才算
        if (tr.boost && !(tr.boost === ctx.boost && ctx.from < tr.reach && unit.upNext[tr.boost] >= tr.reach)) continue;
        if (tr.if && !checkCond(state, unit, tr.if, { ...ctx, targetEnemy: state.enemies[ctx.target] })) continue;
        let hitTargets = ctx.hitTargets;
        // 「當對手陷入…且攻擊成功時」：PassiveSkillElement 代碼 129 看每一隻打中的對手（hitTargetIf）；代碼 145 寫成看選擇的對手（if），是推測
        if (tr.hitTargetIf) {
          hitTargets = matchingHits(state, unit, tr.hitTargetIf, ctx);
          if (!hitTargets.length) continue;
        }
        if (tr.every) {   // 「每使出２次招式時」：符合的第 every、2×every…次才發揮
          unit.triggerCounts ||= new Map();
          const n = (unit.triggerCounts.get(tr) || 0) + 1;
          unit.triggerCounts.set(tr, n);
          if (n % tr.every) continue;
        }
        if (p.teamOnce) {
          if (seenTeamOnce.has(p.teamOnce + ':' + on)) continue;
          seenTeamOnce.add(p.teamOnce + ':' + on);
        }
        if (tr.firstForTrigger) {
          const once = tr.firstForTrigger === true ? tr : tr.firstForTrigger;   // 寫名字的：同名的幾個觸發合起來只有一次
          unit.firedTriggers ||= new Set();
          if (unit.firedTriggers.has(once)) continue;
          unit.firedTriggers.add(once);
        }
        if (tr.maxTimes) {   // 「此效果在對戰中最多發揮Ｎ次」
          unit.timesFired ||= new Map();
          const n = unit.timesFired.get(tr) || 0;
          if (n >= tr.maxTimes) continue;
          unit.timesFired.set(tr, n + 1);
        }
        if (tr.oncePerTarget) {   // 「此效果針對各個對手僅會發揮１次」
          hitTargets = (hitTargets || []).filter(pos => {
            const firedBy = state.enemies[pos].firedBy ||= new Set();
            return !firedBy.has(tr) && firedBy.add(tr);
          });
          if (!hitTargets.length) continue;
        }
        applyEffects(state, unit, tr.do, { ...ctx, hitTargets, source: p.name });
      }
    }
  }

  function alive(u) { return !!u && !u.ko; }

  // 「我方隊伍中的寶可夢只有１隻時」：空位不算一隻，開場就只有一對也算（火夏（2026夏季）單獨出戰的錄影，2027-01-02）
  function markLastSurvivor(state) {
    const left = state.units.filter(alive);
    if (left.length === 1) left[0].lastSurvivor = true;
  }

  // Mark the whole batch before notifying survivors of each knockout.
  // res：這次行動的結果，瀕死前使出的大爆炸記在裡面；沒給（開場前就已瀕死）時大爆炸當作已經打完，不再扣對手 HP
  function faintAllies(state, slots, res) {
    const fallen = [...new Set(slots)].map(i => state.units[i]).filter(alive);
    if (!fallen.length) return;
    for (const unit of fallen) fire(state, unit, 'beforeFaint', { actor: unit, res });
    for (const unit of fallen) {
      unit.ko = true;
      unit.hpPct = 0;
      note(state, unit.name + '陷入瀕死');
    }
    markLastSurvivor(state);
    for (const actor of fallen) {
      fireAll(state, 'allyFainted', { actor });
      fireAll(state, 'otherFainted', { actor });
    }
    foesFainted(state);   // 瀕死前的大爆炸打倒的對手
  }

  // 「當自己以外的拍組陷入瀕死狀態時」也算對手，倒下一隻發動一次。strikeFoe 只記倒下幾隻，招式處理完才發動，
  // 所以同一招打多隻時，提高的攻擊不會算進這一招對其他對手的傷害
  function foesFainted(state) {
    for (; state.foesDown > 0; state.foesDown--) fireAll(state, 'otherFainted', {});
  }

  function fireAll(state, on, ctx) {
    for (const u of state.units) if (u) fire(state, u, on, ctx);
  }

  // ───────────────────────── 效果 ─────────────────────────
  function unitsFor(state, actor, who, ctx) {
    if (who === 'self') return [actor];
    if (who === 'allies') return state.units.filter(alive);
    if (who === 'otherAllies') return state.units.filter(u => alive(u) && u !== actor);
    if (who === 'actingAlly') return [ctx.actor];
    const ally = state.units[ctx.allyTarget];   // allyTarget
    return [alive(ally) ? ally : actor];
  }
  // hitTargets：打到的對手，被攻擊時是攻擊自己的對手；moveTargets：招式的對象，沒命中的也算
  function enemiesFor(state, who, ctx) {
    const at = who === 'opps' ? Object.keys(state.enemies) : who === 'target' ? [ctx.target] : ctx[who] || [];
    return at.map(p => state.enemies[p]).filter(e => e && !e.ko);
  }

  function note(state, text) { state.events.push(text); }
  const pct = p => `${Math.round(p * 100)}%`;
  const signed = n => `${n > 0 ? '+' : ''}${n}`;
  const rolledZh = happened => `擲骰${happened ? '發生了' : '沒有發生'}`;
  const secText = sec => (sec === Infinity ? '永續' : `${Math.round(sec * 100) / 100} 秒`);   // 四捨五入到 0.01 秒，不顯示浮點誤差
  // 動畫時間：只在我方行動的效果階段累積（開場和對手行動不算）
  const FX_KEY = { passive: 'fxPassive', field: 'fxField', statUp: 'fxStatUp', statDown: 'fxStatDown', syncCd: 'fxSyncCd', buff: 'fxBuff', status: 'fxStatus', other: 'fxOther', mega: 'fxMega' };
  function addAnim(state, cat, src) {
    const a = state.anim;
    if (!a) return;
    if (src && !a.passives.has(src)) { a.passives.add(src); a.parts.passive = (a.parts.passive || 0) + 1; }
    if (cat) a.parts[cat] = (a.parts[cat] || 0) + 1;
  }
  // 被動技能觸發的能力變化、下次增強、減拍、異常等標籤：跟名稱提示一起排隊，約 0.6 秒一個，不另外佔一格（10 支錄影逐格量測）
  const PASSIVE_IN_BANNER = new Set(['statUp', 'statDown', 'buff', 'syncCd', 'status', 'other']);
  const animTotal = (state, parts) => Object.entries(parts).reduce((t, [k, n]) => t + n * (state.cfg[FX_KEY[k]] || 0), 0);
  // 「每增加１對擁有某標籤的拍組，效果再增加」：n + perTagN × (數量 − 1)，絕對值不超過 cap
  function effN(state, ef, actor, ctx) {
    const byDrop = ef.byTargetDrop || ef.byOwnDrop;   // byOwnDrop：「自己的防禦降低得越多…」，看自己這項能力降低的階數
    if (byDrop) {
      const { stat, amounts } = byDrop, stage = (ef.byTargetDrop ? state.enemies[ctx.target] : actor)?.stages[stat] || 0;
      return amounts[clamp(-stage, 0, amounts.length - 1)];
    }
    // 「自己所剩ＨＰ的比例越低…」：[HP ≥ 門檻 %, 數量]，取第一個符合的（照 PasioNavi，HP% 取整數）
    if (ef.byOwnHpSteps) return ef.byOwnHpSteps.find(([min]) => Math.floor(actor.hpPct) >= min)[1];
    if (ef.scale) {
      const values = {
        ...actor.stages, syncBoost: actor.upNext.sync, syncBuff: state.syncBuff,
        hitTargets: ctx.hitTargets?.length || 0, spentGauge: ctx.spentGauge ?? 0, spentBoost: ctx.spentBoost ?? 0,
        allyPairs: state.units.filter(alive).length,   // 「場上的我方拍組每１對」：還在場上的我方拍組，自己也算；瀕死的不算是推測
        burnedFoes: liveFoes(state).filter(e => hasStatusKind(e, state.t, 'burn')).length,   // 「對手的場地上陷入灼傷狀態的寶可夢」
      };
      const x = (values[ef.scale] || 0) + (ef.offset || 0);
      // table：照 PasioNavi 的分段表，用數值當索引（超過表長取最後一格）；沒有 table 時每 1 算 1，最多 cap
      return (ef.sign || 1) * (ef.mul || 1) * (ef.table ? ef.table[clamp(x, 0, ef.table.length - 1)] : clamp(x, 0, ef.cap));
    }
    let n = ef.n || 0;
    if (ef.perTag) {
      n += (ef.perTagN || 0) * (teamTagCount(state, ef.perTag) - 1);
      if (ef.cap != null) n = Math.sign(n) * Math.min(Math.abs(n), ef.cap);
    }
    return n;
  }
  function fieldExt(state, field, key) {
    let sec = 0;
    for (const u of state.units) if (alive(u)) for (const p of u.passives) for (const x of p.extends || []) {
      if (x.field === field && (!x.key || x.key === key)) sec += x.sec;
    }
    return sec;
  }
  const FIELD_PROP = { weather: ['key', '天氣'], terrain: ['type', '場地'], zone: ['type', '領域'] };
  // 天氣、場地、領域（field）變成 key，回傳說明文字。一般的遇到同種 EX 時延長 30 秒，遇到異種 EX 則無法覆蓋。
  // 同一種的剩餘時間比較長就留著：EX 的，和不是 6★EX 場地型（bonus）設定的領域
  function setField(state, field, key, ex, bonus = 0, more = {}) {
    const cur = state.field[field], [prop, label] = FIELD_PROP[field], zone = field === 'zone', same = cur?.[prop] === key;
    const sec = state.cfg.fieldSec + bonus + fieldExt(state, field, key), until = state.t + sec;
    const kept = text => (zone ? fieldName(cur) : 'ＥＸ' + label) + text;
    if (cur?.ex && !ex && cur.until > state.t) {
      if (!same) return `ＥＸ${label}期間無法設定其他${label}`;
      cur.until += 30;
      return kept('延長 30 秒');
    }
    if (same && cur.ex === ex && (zone ? !bonus : ex) && cur.until > until) return kept('保留較長的剩餘時間');
    state.field[field] = { [prop]: key, ex, until, ...more };
    return fieldName(state.field[field]) + (zone ? `（${bonus ? `延長 ${bonus} 秒` : secText(sec)}）` : '');
  }
  // 我方設定天氣、場地或領域：寫紀錄，場上真的是這一種了才觸發
  function allySetsField(state, actor, field, key, src, { ex = false, bonus, ctx } = {}) {
    note(state, src + setField(state, field, key, ex, bonus));
    const cur = state.field[field], fieldCtx = { ...ctx, actor, fieldKey: key };
    if ((cur.key || cur.type) !== key) return;
    if (field === 'weather') {
      fire(state, actor, 'selfSetWeather', fieldCtx);
      fireAll(state, 'teamSetWeather', fieldCtx);
    } else if (field === 'terrain') {
      fire(state, actor, 'selfSetTerrain', fieldCtx);
      fireAll(state, 'teamSetTerrain', fieldCtx);
    } else {
      fireAll(state, 'teamSetZone', { actor, zoneType: key });
      fire(state, actor, 'selfSetZone', { actor, zoneType: key });
    }
  }
  const liveIn = (on, t) => Object.keys(on).filter(k => on[k]?.until > t && on[k].acts > 0);
  const liveStatus = (x, t) => liveIn(x.status, t), liveStates = (x, t) => liveIn(x.states, t);
  const statusOrState = (x, t) => liveStatus(x, t).concat(liveStates(x, t));
  // 這時的能力階段、下次威力增強、氣魄、異常／妨害等狀態、對手的爆擊狀態和場上狀態（計算頁的「出招前」）
  function stageStatus(x, t) {
    const status = statusOrState(x, t), acts = k => (x.status[k] || x.states[k]).acts;
    // 在招式消耗次數之前複製數值。按秒解除的狀態沒有剩餘行動次數。
    const counted = status.filter(k => Number.isFinite(acts(k)) && k !== 'noEvade');
    return { status, remaining: Object.fromEntries(counted.map(k => [k, acts(k)])) };
  }
  const stagesNow = (state, u) => ({
    t: state.t, cheer: state.cheer, syncBuff: state.syncBuff, foeSyncBuff: state.foeSyncBuff,
    actor: { ...u.stages, upNext: { ...u.upNext }, seNext: u.seNext, critNext: u.critNext, syncBuff: state.syncBuff, ...stageStatus(u, state.t) },
    foes: Object.fromEntries(Object.entries(state.enemies).map(([p, e]) => [p, { ...e.stages, rebuff: { ...e.rebuff },
      brkPhys: e.brk.phys > 0, brkSpec: e.brk.spec > 0, ...stageStatus(e, state.t) }])),
    field: { ...state.field, circles: { ...state.field.circles } },
  });
  // 對手 e 陷不陷入得了 kind：'immune' 不會陷入、'null' 無效化狀態、'has' 已經有了（或已經有別的異常）、'terrain' 電氣場地擋下睡眠、null 可以
  function statusBlock(state, e, kind) {
    if (e.statusImmune.has(kind) || state.rules.has('I')) return 'immune';
    if (e.nullUntil > state.t) return 'null';
    if (statusTaken(e, state.t, kind)) return 'has';
    return kind === 'sleep' && state.field.terrain?.type === 'electric' ? 'terrain' : null;
  }
  const BLOCK_ZH = { null: '處於無效化狀態，', terrain: '受到電氣場地的保護，', has: '已經有異常狀態，' };
  /** 被 statusBlock 擋下時的說明文字 */
  const blockedZh = (e, kind, block) => `${e.mon}${BLOCK_ZH[block] || ''}不會陷入${STATUS_ZH[kind]}`;
  const STATUS_SEC = { flinch: 'flinchSec', noEvade: 'noEvadeSec' };
  const STATUS_ACTS = { confusion: 'confusionActs', trap: 'trapActs', restrained: 'restrainedActs' };
  /** 陷入的狀態 kind 持續多久：畏縮、無法閃避照秒數，混亂、束縛、禁止替換照次數，異常狀態不會自然解除 */
  const foeStatusDuration = ({ t, cfg }, kind) => ({
    until: t + (cfg[STATUS_SEC[kind]] ?? Infinity), acts: cfg[STATUS_ACTS[kind]] ?? Infinity,
  });
  /** 我方陷入的：冰凍和畏縮一樣照秒數解除；束縛不會自己解除 */
  const ownStatusDuration = (state, kind) => (kind === 'trap' ? { until: Infinity, acts: Infinity }
    : foeStatusDuration(state, kind === 'freeze' ? 'flinch' : kind));
  // 禁止替換：陷入的那一方使出寶可夢招式，那一招的效果都處理完才扣一次，照 PasioNavi（讓自己陷入的那一招也算第 1 次；
  // 拍組招式、極巨化、訓練家招式和道具不算）
  function countRestrained(state, x) {
    const r = x.states.restrained;
    if (!r || --r.acts > 0) return;
    delete x.states.restrained;
    note(state, `${x.mon || x.name}的禁止替換解除`);
  }
  function endStatus(state, e, k, at) {
    delete e.status[k];
    if (state.mech.noStatusNull) { note(state, `${e.mon}的${STATUS_ZH[k]}解除`); return; }
    e.nullUntil = (at ?? state.t) + state.cfg.nullSec;
    note(state, `${e.mon}的${STATUS_ZH[k]}解除，${state.cfg.nullSec} 秒內不會再陷入異常／妨害`);
  }

  const PINCH_HP_PCT = 100 / 3;
  function setAllyHp(state, unit, percent) { setAlliesHp(state, [[unit, percent]]); }
  // list：[[拍組, HP%], …]。全部改完才發動，門檻看剛設定的 HP：前一組的回復不會讓後一組的被動漏掉
  function setAlliesHp(state, list) {
    const changed = [];
    for (const [unit, percent] of list) {
      if (!alive(unit)) continue;
      if (percent <= 0) { faintAllies(state, [unit.idx]); continue; }
      const from = unit.hpPct, hp = unit.hpPct = Math.min(percent, 100);
      changed.push([unit, from, hp]);
    }
    for (const [unit, from, hp] of changed) if ((hp <= 50) !== (from <= 50)) fire(state, unit, 'crossHalfHp', { actor: unit, form: unit.form });
    for (const [unit, from, hp] of changed) if (hp < from && !unit.hpDropUsed) fire(state, unit, 'hpDrop', { actor: unit, hpPct: hp });
    for (const [unit, , hp] of changed) {
      if (hp <= 50 && !unit.halfHpUsed) {
        unit.halfHpUsed = true;
        fire(state, unit, 'firstHalfHp', { actor: unit });
      }
      if (hp <= PINCH_HP_PCT && !unit.pinchUsed) {
        unit.pinchUsed = true;
        fire(state, unit, 'firstPinch', { actor: unit });
      }
    }
    if (changed.some(([, from, hp]) => from > PINCH_HP_PCT && hp <= PINCH_HP_PCT)) for (const u of state.units) if (u && !u.teamPinchOff) fire(state, u, 'teamPinch', {});
  }

  // 「異常／妨害／下降／提升機率提升」：只提高寶可夢招式本身的追加效果（被動觸發的效果、拍組招式不算）。
  // 被動沒有 moveId 時套用到這組的所有寶可夢招式；有 moveId 時只套用那一招。
  // 多個來源時倍率的增加量相加（×2 和 ×3 → ×4）：遊戲資料沒有寫，這是推測。
  const ENEMY_WHO = new Set(['target', 'opps', 'hitTargets', 'moveTargets']);
  // 寶可夢招式下降Ｇ：先決定降能力的對象，再判定招式本身的降能力機率。
  function spreadMoveDrop(state, actor, ctx) {
    const move = ctx.move;
    if (ctx.source || !move || kindOf(move) !== 'move' || move.target !== 'opp1') return false;
    for (const p of actor.passives) {
      const spread = p.spreadMoveDrop;
      if (!spread || !boundTo(p, move) || (spread.statusOnly && move.cat !== 'status')) continue;
      const ok = spread.chance === 1 || chanceHappens(state, spread.chance);
      const rolled = spread.chance < 1 && state.cfg.chanceAssume === 'roll';
      note(state, `［${p.name}］${pct(spread.chance)}${rolled ? ' 擲骰' : ''}：降能力判定範圍${ok ? '擴及對手全體' : '只作用於原目標'}`);
      if (ok) return true;
    }
    return false;
  }

  function chanceOf(state, actor, ef, ctx) {
    const base = ef.chance;
    if (base >= 1 || ctx.source || !ctx.move || kindOf(ctx.move) !== 'move') return base;
    const onFoes = ENEMY_WHO.has(ef.who), raises = (ef.n ?? ef.sign) > 0;
    const field = ef.op === 'status' ? 'statusChanceMultiplier'
      : ef.op !== 'stat' || onFoes === raises ? null : onFoes ? 'statDropChanceMultiplier' : 'statUpChanceMultiplier';
    if (!field) return base;
    const family = ef.op === 'status' ? (ABNORMAL.includes(ef.kind) ? 'abnormal' : 'interference') : null;
    let extra = 0;
    for (const p of actor.passives) {
      if (!p[field] || !boundTo(p, ctx.move)) continue;
      if (family && p.statusFamily && p.statusFamily !== family) continue;
      if (!checkCond(state, actor, p.cond, ctx)) continue;
      extra += p[field] - 1;
    }
    // 全體招式打到好幾個對手時，賦予異常／妨害狀態的機率也降低：２個 ×2/3、３個 ×1/2（照 PasioNavi；遊戲只在例外的招式寫「威力與追加效果的成功率也不會降低」）。
    // 降低能力的機率沒有一起降：PasioNavi 不降，遊戲裡還沒確認
    const foes = field === 'statusChanceMultiplier' && ctx.move.target === 'oppAll' && !ctx.move.noSpread ? ctx.moveTargets.length : 1;
    return Math.min(1, base * (1 + extra) * (foes > 1 ? 2 / (foes + 1) : 1));
  }

  // 「當作抽到對傷害最有利的」：
  // 隨機降對手一種能力 → 每個對手、每一次各自選（寫明「相同能力」時所有對手選同一種）：隊伍主力（基礎攻擊或特攻最高的拍組）打物理就降防禦、打特殊就降特防（拍組招式有 defStat 就降那一項），
  //   那一項已經 −6 或不會降低時，改降隊伍條件用得到、對手還沒被降的能力，再來是隊上有人用得到的另一項防禦方能力，都沒有就不套用；
  // 隨機提高我方一種能力 → 各自攻擊或特攻較高的那一項，寫明「相同能力」時大家都照隊伍主力，已經 +6 就不套用；
  //   以上兩種選到的那一項現在不會讓傷害變高時（或沒有選到），改選會變得最高的那一項（mostDamage）；
  // 隨機狀態 → 有對手陷入得了（不免疫、還沒有）、傷害會變得最高的那一種（mostDamage），一樣高時選隊伍條件最常用到的，再來依混亂、畏縮、束縛、清單順序；
  // 隨機物理或特殊增強 → 隊伍主力的那一種；
  // 隨機追加效果清單 → 資料的 best 標的那一組（清單時取第一個不會換掉場上領域的）。
  const ownAttackStat = u => (u.base.spa > u.base.atk ? 'spa' : 'atk');
  function mainAttacker(state) {
    return state.units.filter(alive).reduce((a, u) => (!a || Math.max(u.base.atk, u.base.spa) > Math.max(a.base.atk, a.base.spa) ? u : a), null);
  }
  const mainAttackStat = (top) => top ? ownAttackStat(top) : 'atk';
  // 這一招看對手的哪一項。defStat：「不根據對手的特防，而根據對手的防禦給予傷害」
  const defenseStat = move => move.defStat || (move.cat === 'phys' ? 'def' : 'spd');
  const COND_KEYS = new Set(['cond', 'if', 'hitTargetIf', 'requires', 'sureHitIf', 'failsUnless']);
  // 走過還在場的拍組的被動、招式和拍組招式：每個字串和物件都交給 visit，inCond＝是不是在條件裡
  function walkTeam(state, visit) {
    const walk = (x, inCond) => {
      if (Array.isArray(x)) { x.forEach(v => walk(v, inCond)); return; }
      if (typeof x === 'string') { visit(x, inCond); return; }
      if (!x || typeof x !== 'object') return;
      visit(x, inCond);
      for (const [k, v] of Object.entries(x)) {
        // failsUnless 管整招：有幾個效果就算幾次，和每個效果各寫一個 hitTargetIf 一樣
        const times = k === 'failsUnless' ? Math.max(1, (x.onUse?.length || 0) + (x.onHit?.length || 0)) : 1;
        for (let i = 0; i < times; i++) walk(v, inCond || COND_KEYS.has(k));
      }
    };
    for (const u of state.units) if (alive(u)) walk([u.passives, u.moves, u.sync], false);
  }
  // 沒有一個對手陷入得了（免疫、無效化或已經有了）的不選；都不行就回傳 null
  function bestStatusKind(state, kinds, targets) {
    kinds = kinds.filter(k => targets.some(e => !statusBlock(state, e, k)));
    if (!kinds.length) return null;
    const count = Object.fromEntries(kinds.map(k => [k, 0]));
    walkTeam(state, (x, inCond) => {
      if (typeof x === 'string') {
        if (inCond && x === 'targetConfused' && 'confusion' in count) count.confusion++;
        if (inCond && x === 'targetFlinched' && 'flinch' in count) count.flinch++;
        return;
      }
      if (inCond && x.k !== 'inflictedOnTarget' && x.k !== 'selfStatusKind' && x.kind in count) count[x.kind]++;
      for (const k in x.powerByTargetStatus || {}) if (k in count) count[k]++;
    });
    const order = ['confusion', 'flinch', 'trap'].filter(k => kinds.includes(k)).concat(kinds.filter(k => !INTERFERENCE.includes(k)));
    order.sort((a, b) => count[b] - count[a]);
    return mostDamage(state, targets, null, order,
      k => targets.filter(e => !statusBlock(state, e, k)).map(e => [e, 'status', { ...e.status, [k]: { until: Infinity, acts: Infinity } }])) || order[0];
  }
  // 抽到 own 現在就會讓全隊招式和拍組招式打 foes 的傷害總和變高，就是 own；不會的話（或 own 是 null），是 options 裡變得最高的那一種（一樣高取第一個），都不會變高還是 own。
  // change(選項) 是抽到之後的樣子 [[誰, 'stages' 或 'status', 新的值], …]，只在試算時換上
  function mostDamage(state, foes, own, options, change) {
    // 每一招打每一隻的傷害（打全體的不算分攤）；揮指算抽得到的招式裡最高的，跟著型態變的招式算兩種型態裡高的（可能這一招用完就換型態）
    const attacks = (u, base) => {
      const { cond, set } = base.overrideIf || {};
      const forms = cond?.k === 'form' ? [base, { ...base, ...set }].map(m => ({ ...m, overrideIf: null })) : [moveInForm(u, base)];
      return forms.flatMap(m => (METRONOME[m.id] || [m]).map(x => ({ ...m, ...x }))).filter(x => x.power);
    };
    // 都照沒擊中要害算：要害會無視對手提高和我方降低的能力，那幾階升降就看不出差別，但繼續升降下去傷害會變高
    const opts = { chanceBonus: state.cfg.chanceAssume === 'apply', forceCrit: false };
    const hits = state.units.filter(alive).flatMap(u => [...u.moves, u.sync].flatMap(m => foes.map(e =>
      () => Math.max(0, ...attacks(u, m).map(x => calcDamage(state, u, x, e.pos, opts).avg)))));
    const during = (changes, run) => {
      const before = changes.map(([x, key]) => x[key]);
      for (const [x, key, value] of changes) x[key] = value;
      const result = run();
      changes.forEach(([x, key], i) => { x[key] = before[i]; });
      return result;
    };
    // 先照現在的樣子算一次，記下每一招看了哪幾項能力或狀態：沒看的那幾項怎麼變，那一招的傷害都一樣，不用再算
    let read;
    const watch = o => new Proxy(o, { get: (t, k) => (read.add(k), t[k]), ownKeys: t => (read.add('*'), Reflect.ownKeys(t)) });
    const now = during(options.flatMap(change).map(([x, key]) => [x, key, watch(x[key])]), () => hits.map(hit => { read = new Set(); return { hit, avg: hit(), read }; }));
    const damage = option => during(change(option), () => now.reduce((sum, x) => sum + (x.read.has(option) || x.read.has('*') ? x.hit() : x.avg), 0));
    let most = now.reduce((sum, x) => sum + x.avg, 0);
    if (own && damage(own) > most + 1e-6) return own;
    for (const option of options) {
      const sum = damage(option);
      if (sum > most + 1e-6) [own, most] = [option, sum];
    }
    return own;
  }
  const doublesRaises = u => u.passives.some(p => p.doublesOwnRaises);
  const doublesDrops = u => u.passives.some(p => p.doublesFoeDrops);
  // 試算用：u 的能力 stat 提高 n 階之後的樣子（mostDamage 的 change）
  const raisedBy = (u, stat, n) => [u, 'stages', { ...u.stages, [stat]: Math.min(6, u.stages[stat] + n * (doublesRaises(u) ? 2 : 1)) }];
  const NO_GAIN = '隨機抽選的效果沒有對傷害有利的選項，假設沒有發生';
  // 替一組對手選降低哪些能力：回傳 (這一組, 名稱) => { text, picks: [[能力, 次數, 理由], …] }
  function bestDrops(state, actor, ef, ctx, count, n) {
    const { randomStat } = ef, drop = n * (doublesDrops(actor) ? -2 : -1);   // 一次實際降幾階
    const top = mainAttacker(state);
    const mainDef = top?.sync?.defStat;
    const main = mainDef || (mainAttackStat(top) === 'atk' ? 'def' : 'spd'), other = main === 'def' ? 'spd' : 'def';
    // 主力的拍組招式有 defStat 時，主力自己的其他招式也可能看另一項（卡露妮（鎧甲）的波導彈看特防）
    const otherUsed = state.units.some(u => (u !== top || mainDef) && alive(u) &&
      [u.sync, ...u.moves].some(m => m && m.cat !== 'status' && defenseStat(m) === other));
    const wanted = {};   // 隊伍條件「對手某能力下降時」用到的能力
    walkTeam(state, (x, inCond) => { if (inCond && x.k === 'targetStatDown') wanted[x.stat] = (wanted[x.stat] || 0) + 1; });
    const gainers = ef.gain ? unitsFor(state, actor, ef.gain, ctx) : [];
    return (group, name) => {
      const lost = (e, s) => (s === 'def' && e.defDropImmune ? 0 : Math.min(drop, (e.stages[s] || 0) + 6));   // 這個對手這一次會降幾階
      const blocked = s => group.every(e => !lost(e, s));   // 有一個對手還能降就算能降
      const choose = () => {
        const cond = randomStat.filter(s => wanted[s] && !group.every(e => (e.stages[s] || 0) < 0) && !blocked(s)).sort((a, b) => wanted[b] - wanted[a])[0];
        return [[main, ''], [cond, '隊伍條件用得到'], [otherUsed && other, '隊上有人用得到']]
          .find(([s]) => randomStat.includes(s) && !blocked(s)) || [null];
      };
      const change = s => {
        const gained = group.reduce((sum, e) => sum + lost(e, s), 0);
        return [...group.map(e => [e, 'stages', { ...e.stages, [s]: (e.stages[s] || 0) - lost(e, s) }]),
          ...gainers.map(u => raisedBy(u, s, gained))];
      };
      const why = name + (randomStat.includes(main) && blocked(main) ? `${STAT_ZH[main]}${main === 'def' && group.every(e => e.defDropImmune) ? '不會降低' : '已經 −6'}，` : '');
      const picks = [], before = [...group, ...gainers].map(x => [x, x.stages]);
      let left = count;
      for (; left; left--) {
        const [own, reason] = choose(), stat = mostDamage(state, group, own, randomStat.filter(s => !blocked(s)), change);
        if (!stat) break;
        for (const [x, , stages] of change(stat)) x.stages = stages;   // 下一次照降低之後的階數選，全部選好才真的套用
        const p = picks.find(x => x[0] === stat);
        if (p) p[1]++; else picks.push([stat, 1, stat === own && reason ? `（${reason}）` : '']);
      }
      for (const [x, stages] of before) x.stages = stages;
      const text = picks.map(([stat, m, reason]) => `${STAT_ZH[stat]}${m > 1 ? `×${m}` : ''}${reason}`).join('、');
      return { picks, text: text ? `隨機抽選，${why}當作抽到${text}${left ? `，其餘 ${left} 次沒有對傷害有利的選項` : ''}` : why + NO_GAIN };
    };
  }
  // 替我方選提高哪一種能力
  function bestRaise(state, { randomStat, sameStat, who }, units, name, count, n) {
    const main = sameStat && who !== 'self' ? mainAttackStat(mainAttacker(state)) : ownAttackStat(units[0]);
    const open = randomStat.filter(s => units.some(u => u.stages[s] < 6));
    const why = randomStat.includes(main) && !open.includes(main) ? `${name}${STAT_ZH[main]}已經 +6，` : '';
    const stat = mostDamage(state, Object.values(state.enemies), open.includes(main) ? main : null, open,
      s => units.map(u => raisedBy(u, s, n * count)));
    return stat ? { text: `隨機抽選，${why}當作抽到${STAT_ZH[stat]}`, picks: [[stat, count]] } : { text: why + NO_GAIN, picks: [] };
  }
  // 「真的隨機抽」：每一次各自抽
  function rollStats(state, randomStat, name, count) {
    const drawn = Array.from({ length: count }, () => randomStat[randomIndex(state, randomStat.length)]), times = {};
    for (const x of drawn) times[x] = (times[x] || 0) + 1;
    return { text: `隨機抽選，${name}擲骰抽到${zhList(STAT_ZH, drawn)}`, picks: Object.entries(times) };
  }

  // 隨機抽選的效果（隨機一種能力、隨機物理或特殊、隨機追加效果清單）：依設定當作沒發生、換成對傷害最有利的那一個，或擲骰抽
  function applyRandom(state, actor, ef, ctx, src, targets) {
    const how = state.cfg.randomAssume, best = how === 'best';
    if (!best && how !== 'roll') { note(state, `${src}隨機抽選的效果，假設沒有發生`); return; }
    if (ef.op === 'randomOne') {
      const { of, odds } = ef;
      // best 是清單時依序選，會換掉場上別種領域的不選。擲骰時有寫 odds 就照各組的比重抽，沒有寫就每組機率相同
      const i = best ? [].concat(ef.best).find(k => !of[k].some(e => e.op === 'zone' && state.field.zone && state.field.zone.type !== e.type))
        : randomIndex(state, of.length, odds);
      const text = `「${groupText(of[i]) || `第 ${i + 1} 組`}」`;
      note(state, `${src}隨機抽選，${best ? `當作抽到對傷害最有利的${text}`
        : `擲骰抽到${text}（${odds ? `機率 ${pct(odds[i] / odds.reduce((a, b) => a + b, 0))}` : `共 ${of.length} 組`}）`}`);
      applyEffects(state, actor, of[i], ctx);
      return;
    }
    const { randomStat, randomCat, sameStat, times, chance, if: _if, byTargetDrop, ...rest } = ef;
    if (randomCat) {
      const cat = !best ? randomCat[randomIndex(state, randomCat.length)] : mainAttackStat(mainAttacker(state)) === 'atk' ? 'phys' : 'spec';
      note(state, `${src}隨機抽選，${best ? '當作' : '擲骰'}抽到${CAT_ZH[cat]}`);
      applyEffects(state, actor, [{ ...rest, cat }], ctx);
      return;
    }
    const n0 = effN(state, ef, actor, ctx);
    // 「依照降低的階段發揮相同次數」：每一階（±1）各算一次
    const [count, n] = byTargetDrop ? [Math.abs(n0), Math.sign(n0)] : [times || 1, n0];
    if (!count || !n || !targets.length) return;
    const foes = ENEMY_WHO.has(ef.who);
    // 每個對象各自抽；寫明「相同能力」或只給自己時，同一次大家抽同一種
    const groups = sameStat || ef.who === 'self' ? [[targets, ef.who, ctx, '']]
      : foes ? targets.map(e => [[e], 'target', { ...ctx, target: e.pos }, e.mon])
        : targets.map(u => [[u], 'allyTarget', { ...ctx, allyTarget: u.idx }, u.name]);
    const pickDrops = best && foes && bestDrops(state, actor, ef, ctx, count, n);
    for (const [group, who, c, name] of groups) {
      const { text, picks } = !best ? rollStats(state, randomStat, name, count)
        : foes ? pickDrops(group, targets.length > 1 ? name : '') : bestRaise(state, ef, group, name, count, n);
      note(state, src + text);
      for (const [stat, m] of picks) {   // 我方「發揮Ｎ次」：每次各算一次能力提高（allyStatUp）
        const one = { ...rest, who, stat };
        applyEffects(state, actor, foes ? [{ ...one, n: n * m }] : Array(m).fill({ ...one, n, skipCapped: best }), c);
      }
    }
  }

  // 隨機追加效果清單抽到的那一組，寫成看得懂的字；有認不得的效果就回傳 null
  const WHO_ZH = { self: '自己', allies: '我方全體', hitTargets: '對手', target: '對手', opps: '對手全體' };
  const CAT_ZH = { phys: '物理', spec: '特殊', sync: '拍組', def: '防禦' };
  const NEXT_ZH = { critNext: '必中要害', seNext: '效果絕佳威力提升', freeNext: '計量槽消耗０', sureNext: '必中' };
  // 場地一邊持續一段時間的狀態（state.field 的欄位）：oppNoRaise 是對手場地（對手的能力都不會提高，照 PasioNavi：能力提高前看對象的場地），其他是我方場地
  const SIDE_ZH = {
    gaugeAccel: '招式計量槽加速', statGuard: '能力下降防禦', statusReflect: '異常狀態反彈', oppNoRaise: '能力無法提升',
    critGuard: '要害防禦', statusGuard: '異常狀態防禦', physDR: '減輕物理傷害', specDR: '減輕特殊傷害',
  };
  const sideOn = (state, key) => !!liveField(state, state.field[key]);
  const sideKey = ef => (ef.op === 'guardField' ? ef.kind + 'Guard' : ef.op === 'reductionField' ? ef.cat + 'DR'
    : ef.op === 'noRaiseField' ? 'oppNoRaise' : ef.op.replace('Field', ''));
  function groupText(g) {
    if (!g.length) return '沒有效果';
    const parts = g.map(ef => {
      const who = WHO_ZH[ef.who] || '', side = SIDE_ZH[sideKey(ef)];
      return ef.op === 'stat' ? `${who}${STAT_ZH[ef.stat]}${signed(ef.n)}`
        : ef.op === 'upNext' ? `${who}下次${CAT_ZH[ef.cat]}招式威力增強+${ef.n}`
          : NEXT_ZH[ef.op] ? `${ef.op === 'freeNext' ? '' : who}下次${NEXT_ZH[ef.op]}`
            : side ? `我方場地變成${side}狀態`
              : ef.op === 'status' ? `對手${STATUS_ZH[ef.kind]}`
                : ef.op === 'zone' ? fieldName(ef)
                  : ef.op === 'syncCd' ? `拍組倒數${ef.n}`
                    : ef.op === 'healMaxHp' ? `${who}回復最大 HP 的 ${ef.percent}%`
                      : ef.op === 'note' ? ef.text : null;
    });
    return parts.every(Boolean) ? parts.join('、') : null;
  }

  function randomIndex(state, count, odds) {
    if (!odds) return Math.floor(roll(state) * count);
    let left = roll(state) * odds.reduce((a, b) => a + b, 0);
    return odds.findIndex(weight => (left -= weight) < 0);
  }

  // 每個對手先判定發動機率，成功的對手共用一次狀態抽選。
  function applyRandomStatus(state, actor, ef, ctx, src, foes, chance) {
    const { chanceAssume, randomAssume } = state.cfg, kinds = ef.randomKind, chanceText = `隨機狀態機率 ${pct(chance)}，`;
    if (chance < 1 && chanceAssume === 'skip') { note(state, `${src}${chanceText}假設沒有發生`); return; }
    if (randomAssume === 'skip') { note(state, `${src}隨機抽選的效果，假設沒有發生`); return; }
    const targets = foes.filter(e => {
      if (chance >= 1 || chanceAssume !== 'roll') return true;
      const hit = chanceHappens(state, chance);
      note(state, `${src}${e.mon}${chanceText}${rolledZh(hit)}`);
      return hit;
    });
    if (!targets.length) return;
    const rolling = randomAssume === 'roll';
    const kind = rolling ? kinds[randomIndex(state, kinds.length)] : bestStatusKind(state, kinds, targets);
    if (!kind) { note(state, `${src}對手都不會再陷入${zhList(STATUS_ZH, kinds)}，${NO_GAIN}`); return; }
    note(state, `${src}隨機抽選，${rolling ? '擲骰抽到' : '當作陷入'}${STATUS_ZH[kind]}`);
    applyEffects(state, actor, [{ op: 'status', who: 'hitTargets', kind }], { ...ctx, hitTargets: targets.map(e => e.pos) });
  }

  // 單獨的招式次數回復只改 uses。照常擲骰，等後面真的讀到這一招的
  // 剩餘次數才分開不同結果的種子（不少訓練家招式整場只用一次）。
  function rollRestore(state, actor, ef, chance) {
    const id = ef.moveId, used = actor.uses[id];
    const hit = state.rng() < chance;
    state.rolls++;
    const same = state.peers?.filter(peer => (peer.rng() < chance) === hit);
    if (!used || !actor.moves.some(m => moveInForm(actor, m).id === id)) return;
    const value = hit ? Math.max(0, used - (ef.n || 1)) : used;
    if (!same || !state.peers || same.length === state.peers.length) { actor.uses[id] = value; return; }
    const store = n => Object.defineProperty(actor.uses, id, { value: n, writable: true, configurable: true, enumerable: true });
    Object.defineProperty(actor.uses, id, {
      configurable: true, enumerable: true, set: store,
      get() {
        keepPeers(state, peer => same.includes(peer));
        store(value);
        return value;
      },
    });
  }

  // 動畫時間的種類（FX_KEY）。其他效果真的發生時才算，寫在各自的 case
  const OP_FX = { upNext: 'buff', critNext: 'buff', seNext: 'buff', freeNext: 'buff', sureNext: 'buff', syncCd: 'syncCd', gauge: 'other', gaugeAccelField: 'other', statGuardField: 'other', statusReflectField: 'other', guardField: 'other', reductionField: 'other', noRaiseField: 'other', conditionNull: 'other', syncBuff: 'other', restoreUse: 'other', healMaxHp: 'other', circle: 'field', zone: 'field', weather: 'field', terrain: 'field', hazard: 'field', break: 'status', rebuff: 'status' };
  const clampStage = (stat, n) => (stat === 'crit' ? clamp(n, 0, 3) : clamp(n, -6, 6));

  function applyEffects(state, actor, effects, baseCtx) {
    if (!effects) return;
    const { cfg } = state, src = baseCtx.source ? `［${baseCtx.source}］` : '';
    const say = text => note(state, src + text);
    const fx = cat => addAnim(state, baseCtx.source && PASSIVE_IN_BANNER.has(cat) ? null : cat, baseCtx.source);
    // 同一個效果一次升／降好幾個能力：標籤錯開約 0.6 秒，但只佔一格時間（不論幾個能力、幾階段、幾個目標）
    const statShown = new Set();
    const statFx = (side, cat) => { if (!statShown.has(side + cat)) { statShown.add(side + cat); fx(cat); } };
    let hit = false;   // 前一個有機率的效果有沒有發生（sameRoll 用）
    for (let ef of effects) {
      // 每一下獨立判定，使用出招當下的招式，消耗最後一顆樹果也不改變下數。
      // 打中好幾隻時，給我方的效果每一隻各算一次（影片實測：也慈的晶光轉轉打中三隻，下次物理招式威力增強 +3）；給對手的本來就是每一隻各一份
      if (ef.perHit) {
        const { perHit, ...single } = ef;
        const strikes = baseCtx.strikeCount ?? Math.floor(avgHits(hitRange(state, baseCtx.actor || actor, baseCtx.move)));
        const hits = ef.op === 'note' ? 1 : strikes * (ENEMY_WHO.has(ef.who) ? 1 : baseCtx.hitTargets?.length || 1);   // note 只是說明，寫一次就好
        for (let i = 0; i < hits; i++) applyEffects(state, actor, [single], baseCtx);
        continue;
      }
      let ctx = baseCtx;
      if (ef.hitTargetIf) {
        ctx = { ...baseCtx, hitTargets: matchingHits(state, actor, ef.hitTargetIf, baseCtx) };
        if (!ctx.hitTargets.length) continue;
      }
      if (ef.if && !checkCond(state, actor, ef.if, { ...ctx, targetEnemy: state.enemies[ctx.target] })) continue;
      // 命中後即使原目標已倒下，仍可擴及其餘對手。只改這次效果的對象，不改傷害目標。
      if (ef.op === 'stat' && ef.n < 0 && (ef.who === 'hitTargets' || ef.who === 'target')
          && ctx.hit && !ctx.source && ctx.hitTargets?.length) {
        baseCtx.spreadDrops ??= spreadMoveDrop(state, actor, ctx);
        if (baseCtx.spreadDrops) ef = { ...ef, who: 'opps' };
      }
      // 效果的對象：對手，或我方拍組（沒寫 who 的是自己）
      const onFoes = ENEMY_WHO.has(ef.who);
      const targets = onFoes ? enemiesFor(state, ef.who, ctx) : unitsFor(state, actor, ef.who || 'self', ctx);
      // 沒有狀態可以解除：跳過，不算機率
      if (ef.op === 'cure' && !targets.some(u => curable(u, ef, state.t).length)) continue;
      // 有機率的效果：依設定當作沒發生、發生或擲骰（status 自己處理，提示文字比較清楚）
      const chance = ef.chance != null ? chanceOf(state, actor, ef, ctx) : 1, rolling = cfg.chanceAssume === 'roll';
      if (ef.sameRoll) {   // 說明只寫一個機率的好幾個效果：第二個起照第一個的結果，不再擲一次
        if (!hit) continue;
      } else if (ef.op !== 'status' && chance < 1) {
        if (state.peers && effects.length === 1 && ef.op === 'restoreUse' && ef.moveId != null
            && Object.keys(ef).every(k => ['op', 'moveId', 'chance', 'n', 'if'].includes(k))) {
          rollRestore(state, actor, ef, chance);
          continue;
        }
        hit = chanceHappens(state, chance);
        if (rolling || !hit) say(`${pct(chance)} 機率的效果，${rolling ? rolledZh(hit) : '假設沒有發生'}`);
        if (!hit) continue;
      } else hit = true;
      if (ef.randomKind) {   // 隨機妨害狀態
        applyRandomStatus(state, actor, ef, ctx, src, targets, chance);
        continue;
      }
      if (ef.randomStat || ef.randomCat || ef.op === 'randomOne') {
        applyRandom(state, actor, ef, ctx, src, targets);
        continue;
      }
      // 「從Ｎ～Ｍ提高任一階段」：下限一定會有，所以「當作沒發生」時只算下限；對象有好幾個時共用同一個結果
      if (ef.nRange) {
        const [lo, hi] = ef.nRange, how = cfg.randomAssume;
        const n = how === 'best' ? hi : how === 'roll' ? lo + randomIndex(state, hi - lo + 1, ef.odds) : lo;
        say(`隨機提高 ${lo}～${hi} 階，${how === 'best' ? `當作抽到 ${n} 階` : how === 'roll' ? `擲骰抽到 ${n} 階` : n ? `只算一定會有的 ${n} 階` : '假設沒有發生'}`);
        if (!n) continue;
        ef = { ...ef, n };
      }
      let n = effN(state, ef, actor, ctx);
      if (ef.byOwnDrop && !n) continue;   // 自己這項能力沒有降低：沒有效果，也不寫紀錄
      if (OP_FX[ef.op]) fx(OP_FX[ef.op]);
      // 這招沒命中（計算頁指定）或失敗：沒有對象就不寫紀錄（對手被打倒、全倒時照舊）。status 要寫機率的假設，自己處理
      if (ctx.missed && onFoes && !targets.length && ef.op !== 'status') continue;
      switch (ef.op) {
        case 'loseCurrentHp':
        case 'loseMaxHp': {   // 「受到自己最大ＨＰ的Ｎ％的傷害」；「反衝傷害無效」不受傷
          const ofMax = ef.op === 'loseMaxHp';
          if (ofMax && actor.passives.some(p => p.noRecoil && boundTo(p, ctx.move))) break;
          note(state, `${actor.name} 消耗${ofMax ? '最大' : '當前'} HP 的 ${ef.percent}%`);
          const hp = ofMax ? actor.hpPct - ef.percent : actor.hpPct * (100 - ef.percent) / 100;
          if (ofMax && hp <= 0) { faintAllies(state, [actor.idx], ctx.res); break; }
          setAllyHp(state, actor, hp);
          note(state, `${actor.name} 剩餘 HP ${+actor.hpPct.toFixed(2)}%`);
          break;
        }
        case 'healMaxHp': {
          const healed = targets.filter(u => !u.passives.some(p => p.noHeal));   // 「ＨＰ回復量變成０」
          if (!healed.length) break;
          const percent = ef.percent + (ef.perMoveLevel || 0) * (actor.moveLevel - 1);
          say(`${ef.who === 'allies' && healed.length === targets.length ? whoZh('allies') : namesOf(healed)} 回復最大 HP 的 ${percent}%`);
          for (const u of healed) setAllyHp(state, u, u.hpPct + percent);
          break;
        }
        case 'stat': {
          const { stat } = ef, zh = STAT_ZH[stat];
          if (!onFoes) {
            const affected = targets.filter(u => {
              if (ef.skipCapped && u.stages[stat] >= 6) return false;
              const blocked = n > 0 ? u.passives.some(p => p.noRaise?.includes(stat)) : n < 0 && statGuarded(state, u, stat);
              if (blocked) say(`${u.name}的${zh}不會${n > 0 ? '提高' : '降低'}`);
              return !blocked;
            });
            if (!affected.length) break;
            // 「當自己的能力提高時，提高的階段變成２倍」：誰提高的都算，擊中要害率也算（遊戲的說明把它列為能力之一）
            const doubled = affected.filter(u => n > 0 && doublesRaises(u));
            // 「當自己的能力降低時，不但不會降低反而等量提高該能力」：自己的招式造成的降低也算
            const reversed = affected.filter(u => n < 0 && reversesDrop(u));
            const normal = affected.filter(u => !reversed.includes(u));
            const dropped = [], raised = [];
            for (const u of affected) {
              const before = u.stages[stat];
              u.stages[stat] = clampStage(stat, before + (reversed.includes(u) ? -n : doubled.includes(u) ? n * 2 : n));
              if (reversed.includes(u) || u.stages[stat] < before) dropped.push(u);
              if (u.stages[stat] > before && STAT_KEYS.includes(stat)) raised.push(u);
            }
            if (normal.length) say(`${normal.length === targets.length ? whoZh(ef.who, actor) : namesOf(normal)}${zh}${signed(n)}`);
            for (const u of reversed) say(`${u.name}的能力下降反轉：${zh}+${-n}`);
            for (const u of doubled) note(state, `${u.name}的${zh}提升變成２倍（+${n * 2}）`);
            statFx('us', n > 0 || !normal.length ? 'statUp' : 'statDown');
            // 一次改變好幾種能力時，每一種各發動一次，是推測
            for (const u of dropped) fire(state, u, 'ownStatDrop', { ...ctx, actor: u });
            allyStatUp(state, raised);
            break;
          }
          // 「降低對手的能力時，降低階段會變成２倍」：這組拍組造成的都算（招式、被動、石盤）
          if (n < 0 && doublesDrops(actor)) n *= 2;
          if (n > 0 && targets.length && sideOn(state, 'oppNoRaise')) { say(`對手場地處於能力無法提升狀態，對手${zh}沒有提高`); break; }
          let absorbed = 0;
          const mirror = n < 0 && !ctx.source && actor.passives.find(p => p.mirrorsFoeDrop?.[stat]), mirrored = [];
          for (const e of targets) {
            if (stat === 'def' && n < 0 && e.defDropImmune) { say(`${e.mon}防禦不會降低`); continue; }
            const before = e.stages[stat] || 0;
            shift(e.stages, stat, n, 6);
            const drop = before - e.stages[stat];
            if (drop <= 0) continue;
            if (mirror) mirrored.push([e, drop]);
            if (ef.gain) {
              absorbed += drop;
              say(`${e.mon}${zh}-${drop}`);
            }
          }
          if (ef.gain && !absorbed) break;
          if (!ef.gain) say(`對手${zh}${signed(n)}`);
          statFx('foe', n < 0 ? 'statDown' : 'statUp');
          if (absorbed) applyEffects(state, actor, [{ op: 'stat', who: ef.gain, stat, n: absorbed }], ctx);
          // 「當招式的追加效果降低對手的防禦時，會讓特防也同等降低」：每個對手照這一次真的降低的階數
          for (const [e, drop] of mirrored) {
            applyEffects(state, actor, [{ op: 'stat', who: 'hitTargets', stat: mirror.mirrorsFoeDrop[stat], n: -drop }], { ...ctx, hitTargets: [e.pos], source: mirror.name });
          }
          break;
        }
        // 「當能力處於降低（對手）／提高（我方）狀態時，還會再讓該能力降低／提高的幅度變成２倍」：我方的擊中要害率也算（遊戲裡看過吉尼亞的，最多 +3）
        case 'doubleStages': {
          let any = false;
          for (const x of targets) {
            const old = { ...x.stages }, twice = k => clampStage(k, old[k] * 2);
            const changed = STATS_WITH_CRIT.filter(k => (onFoes ? old[k] < 0 : old[k] > 0) && twice(k) !== old[k]);
            if (!changed.length) continue;
            any = true;
            for (const k of changed) x.stages[k] = twice(k);
            say(`${x.mon || x.name}${onFoes ? '已降低' : '已提高'}的能力變成２倍：${changed.map(k => `${STAT_ZH[k]}${old[k]}→${x.stages[k]}`).join('、')}`);
            if (!onFoes && changed.some(k => k !== 'crit')) allyStatUp(state, [x]);   // 只有擊中要害率提高時不算
          }
          if (any) fx(onFoes ? 'statDown' : 'statUp');
          break;
        }
        case 'doubleUpNext': {
          const units = targets.filter(u => u.upNext[ef.cat] > 0 && u.upNext[ef.cat] < 10);
          for (const u of units) {
            const before = u.upNext[ef.cat];
            u.upNext[ef.cat] = clamp(before * 2, 0, 10);
            say(`${u.name}下次${CAT_ZH[ef.cat]}招式威力增強變成２倍：${before}→${u.upNext[ef.cat]}`);
            fire(state, u, 'boostReached', { actor: u, boost: ef.cat, from: before });
          }
          if (units.length) fx('buff');
          break;
        }
        case 'gaugeToCrit':
          n = Math.min(ef.max, Math.floor(state.gauge));
          state.gauge -= n;
          if (n) applyEffects(state, actor, [{ op: 'stat', who: 'allies', stat: 'crit', n }], ctx);
          break;
        case 'cure':
          for (const u of targets) {
            const gone = curable(u, ef, state.t);
            for (const k of gone) delete u.status[k];
            if (gone.length) say(`${u.name}的${zhList(STATUS_ZH, gone)}解除了`);
          }
          break;
        case 'upNext': {
          const raised = targets.map(u => [u, u.upNext[ef.cat]]);
          for (const [u, from] of raised) u.upNext[ef.cat] = clamp(from + n, 0, 10);
          say(`${whoZh(ef.who, actor)}下次${CAT_ZH[ef.cat]}招式威力增強+${n}`);
          for (const [u, from] of raised) fire(state, u, 'boostReached', { actor: u, boost: ef.cat, from });
          break;
        }
        case 'critNext': case 'seNext': case 'freeNext': case 'sureNext':
          for (const u of targets) u[ef.op] = true;
          say(`${whoZh(ef.who, actor)}下次${NEXT_ZH[ef.op]}`);
          break;
        case 'syncCd': {
          const before = state.syncCd;
          cutSyncCd(state, -n);
          say(`拍組倒數 ${before}→${state.syncCd}`);
          break;
        }
        case 'gauge':
          state.gauge = Math.min(state.gaugeMax, state.gauge + n);
          say(`計量槽+${n}`);
          break;
        // 我方場地變成招式計量槽加速、能力下降防禦、異常狀態反彈狀態。異常狀態反彈：對手給我方的異常狀態反彈給出招的對手（hitUs）
        case 'gaugeAccelField': case 'statGuardField': case 'statusReflectField': {
          const key = sideKey(ef);
          state.field[key] = { until: state.t + cfg.fieldSec + fieldExt(state, key, key) };
          say(`我方場地變成${SIDE_ZH[key]}狀態${key === 'gaugeAccel' ? '（×1.5）' : ''}`);
          if (key === 'statGuard') fire(state, actor, 'selfSetStatGuard', { ...ctx, actor, fieldKey: key });
          break;
        }
        // 我方場地變成要害防禦／異常狀態防禦（critGuard／statusGuard）或減輕物理／特殊傷害（physDR／specDR）狀態、對手場地變成能力無法提升狀態。
        // 異常狀態防禦擋下對手給的異常狀態（hitUs）；要害防禦和減輕傷害只給條件用，引擎不算我方受到的傷害。
        // 已經是這個狀態時留下剩餘時間較長的那一個（照 PasioNavi）
        case 'guardField': case 'reductionField': case 'noRaiseField': {
          const key = sideKey(ef);
          const until = state.t + (cfg.fieldSec + fieldExt(state, key, key));
          if (!(state.field[key]?.until >= until)) state.field[key] = { until };
          say(`${key === 'oppNoRaise' ? '對手' : '我方'}場地變成${SIDE_ZH[key]}狀態（${secText(state.field[key].until - state.t)}）`);
          break;
        }
        // 「變成異常狀態妨害賦予無效狀態」：這段時間不會陷入異常狀態、畏縮、混亂、束縛（hitUs），已經有的不解除；再給一次重新計時（照 PasioNavi）
        case 'conditionNull':
          for (const u of targets) u.nullUntil = state.t + cfg.nullSec;
          say(`${ef.who === 'allies' ? whoZh('allies') : namesOf(targets)}變成異常狀態妨害賦予無效狀態（${secText(cfg.nullSec)}）`);
          break;
        // 「讓對手提高的能力回到初始狀態」：提高的能力（含命中率、閃避率）回到 0，降低的不變。
        // stealRaises「當對手的能力處於提高狀態時，會讓自己的能力也同等提高，並讓對手的能力回到初始狀態」：
        // 每個對象提高的階段直接加到自己身上（超過 +6 的部分沒有），對手的回到 0。照 PasioNavi：
        // 奪來的不算一般的能力提高，「提高的階段變成２倍」不加倍
        case 'resetRaises': case 'invertRaises': case 'stealRaises': {
          const invert = ef.op === 'invertRaises', gained = {};
          for (const e of targets) {
            const raised = Object.keys(e.stages).filter(k => e.stages[k] > 0 && !(invert && k === 'crit'));
            if (!raised.length) continue;
            if (ef.op === 'stealRaises') say(`${actor.name}奪走${e.mon}提高的能力（${raised.map(k => `${STAT_ZH[k]}+${e.stages[k]}`).join('、')}）`);
            else say(`${e.mon}提高的能力${invert ? '轉為負值' : '回到初始狀態'}（${zhList(STAT_ZH, raised)}）`);
            for (const k of raised) {
              gained[k] = (gained[k] || 0) + e.stages[k];
              e.stages[k] = invert ? -e.stages[k] : 0;
            }
            statFx('foe', 'statDown');   // 動畫：和 stat 一樣，同一串效果裡對手能力下降、我方能力上升各算一次
          }
          const stats = Object.keys(gained);
          if (ef.op !== 'stealRaises' || !stats.length) break;
          for (const k of stats) actor.stages[k] = clampStage(k, (actor.stages[k] || 0) + gained[k]);
          say(`${actor.name}${stats.map(k => `${STAT_ZH[k]}+${gained[k]}`).join('、')}`);
          statFx('us', 'statUp');
          break;
        }
        case 'syncBuff': state.syncBuff += ef.n; say(`氣魄+${ef.n}`); break;
        case 'circle': {
          const level = clamp(teamTagCount(state, ef.tag), 1, 4);
          const ext = fieldExt(state, 'circle', ef.key);
          // 不同的鬥陣可以同時存在、倍率相乘；同一種鬥陣重新設定時重新計時
          state.field.circles[ef.key] = { key: ef.key, name: ef.name, cat: ef.cat, tag: ef.tag, level, by: actor.idx, until: state.t + cfg.fieldSec + ext };
          say(`${ef.name}（${ef.tag} ${level} 對，${secText(cfg.fieldSec + ext)}）`);
          const fieldCtx = { ...ctx, actor, fieldKey: ef.key, notFirst: false };
          fire(state, actor, 'selfSetCircle', fieldCtx);
          fireAll(state, 'teamSetCircle', fieldCtx);
          break;
        }
        case 'zone': case 'terrain': case 'weather':
          if (ef.op === 'weather' && state.field.weather?.permanent) say('蓋掉對手的永久晴天（推測可行，改成一般持續時間）');
          allySetsField(state, actor, ef.op, ef.key || ef.type, src, { ex: !!ef.ex, ctx });
          break;
        case 'break':
          for (const e of targets) e.brk[ef.cat] = Math.max(e.brk[ef.cat], cfg.breakActs);
          say(`對手${CAT_ZH[ef.cat]}招式爆擊狀態`);
          break;
        case 'status': {
          let { kind } = ef;
          if (OTHER_STATES[kind]) {   // 禁止替換、無法閃避（不支援 chance）；再陷入一次就重新計算
            const list = onFoes ? targets.filter(e => !e.statusImmune.has(kind)) : targets;
            for (const x of list) x.states[kind] = foeStatusDuration(state, kind);
            if (list.length) { say(`${onFoes ? '對手' : actor.name}陷入${OTHER_STATES[kind]}狀態`); fx('status'); }
            break;
          }
          if (!onFoes) {   // 「讓自己陷入…狀態」：和對手的效果一樣看免疫
            const text = hitUs(state, actor, { status: kind });
            if (text) say(text);
            break;
          }
          // 「當我方讓對手陷入中毒狀態時，會變成讓對手陷入劇毒狀態」（奧利薇）：隊友造成的也算
          if (kind === 'poison' && state.units.some(u => alive(u) && u.passives.some(p => p.poisonToToxic))) kind = 'toxic';
          const zh = STATUS_ZH[kind], rollEach = chance < 1 && rolling;
          if (chance < 1 && !rolling && cfg.chanceAssume !== 'apply') { say(`${zh}機率 ${pct(chance)}，假設沒有發生`); break; }
          let any = false, rolled;
          for (const e of targets) {
            const block = statusBlock(state, e, kind);
            if (block) {
              if (block !== 'has') say(blockedZh(e, kind, block));
              continue;
            }
            // 擲骰時每個對手各擲一次；「有Ｎ％的機率會讓對手全體…」（opps）只寫一個機率，只擲一次，其他對手照同一個結果
            if (rollEach && (rolled == null || ef.who !== 'opps')) {
              rolled = chanceHappens(state, chance);
              say(`${ef.who === 'opps' ? '對手全體' : e.mon}${zh}機率 ${pct(chance)}，${rolledZh(rolled)}`);
            }
            if (rollEach && !rolled) continue;
            if (e === state.enemies[ctx.target]) (ctx.inflictedOnTarget ??= new Set()).add(kind);
            e.status[kind] = foeStatusDuration(state, kind);
            any = true;
          }
          if (any) { say(`對手${zh}`); fx('status'); }
          break;
        }
        case 'rebuff': {
          const typeOf = e => (ef.type === 'weak' ? e.weak : ef.type);   // weak：各個對手自己的弱點屬性
          for (const e of targets) shift(e.rebuff, typeOf(e), n, 3);
          const types = ef.type === 'weak' ? [...new Set(targets.map(typeOf))] : [ef.type];
          if (types.length) say(`對手${zhList(TYPE_ZH, types)}屬性抵抗${ef.n}`);
          break;
        }
        case 'invertDrops':   // 「讓自己處於降低狀態的能力之負值轉為正值」：7 種能力，−N 變成 +N
        case 'clearDrops': {
          const invert = ef.op === 'invertDrops';
          for (const u of targets) {
            const lowered = STAT_KEYS.filter(k => u.stages[k] < 0);
            if (!lowered.length) continue;
            say(`${u.name}被降低的能力${invert ? `轉為提高：${lowered.map(k => `${STAT_ZH[k]}${u.stages[k]}→+${-u.stages[k]}`).join('、')}` : '回到初始狀態'}`);
            for (const k of lowered) u.stages[k] = invert ? -u.stages[k] : 0;
            if (invert) { fx('statUp'); allyStatUp(state, [u]); }
          }
          break;
        }
        case 'clearPositiveStat': actor.stages[ef.stat] = Math.min(actor.stages[ef.stat], 0); break;
        case 'clearSyncBoost': case 'clearBoost': actor.upNext[ef.cat || 'sync'] = 0; break;
        case 'clearField':
          for (const key of ef.fields) {
            const wall = { oppPhysDR: '物理', oppSpecDR: '特殊' }[key];   // 劈瓦：解除對手場地的減輕物理／特殊傷害狀態（這兩個是 true／false）；打完才解除是推測
            if (state.field[key] && key !== 'hazard') say(wall ? `解除對手場地的減輕${wall}傷害狀態` : `${fieldName(state.field[key])}解除了`);
            state.field[key] = wall ? false : null;
          }
          break;
        // 對手場地的傷害場地（隱形岩等）：只記種類，持續傷害和持續時間不模擬
        case 'hazard': state.field.hazard = ef.type; say(`對手場地變成${TYPE_ZH[ef.type]}傷害場地`); break;
        case 'resistance':
          for (const u of targets) {
            shift(u.resistance, ef.type, ef.n, 3);
            say(`${u.name}${TYPE_ZH[ef.type]}屬性抵抗 ${u.resistance[ef.type]}`);
          }
          break;
        case 'tera':
          if (actor.tera) break;
          actor.tera = true;
          say(`${actor.name}拍組太晶化`);
          fire(state, actor, 'onTera', { ...ctx, actor });
          break;
        case 'spendUse': {
          const move = actor.moves.find(m => m.id === ef.moveId);
          if (!move?.uses || usesLeft(actor, move) <= 0) break;
          spendUse(state, actor, move, ctx);
          applyEffects(state, actor, ef.effects, ctx);
          break;
        }
        case 'restoreUse':
          // 沒有 moveId（「自己的招式」沒指定哪一招，日文「自分の技」）：每個有使用次數限制的招式各回復 n 次，訓練家招式和道具也算，和 PasioNavi 一樣。
          // 「寶可夢的招式」不含道具和同步招式（日文另外叫「シンクロわざ」），這種一招一招寫 moveId
          for (const u of targets) {
            // 照當下的樣子找招式：超級進化後換掉的那一格（overrideIf）用換上去的招式編號和次數
            for (const m of u.moves.map(x => moveInForm(u, x)).filter(x => ef.moveId != null ? x.id === ef.moveId : x.uses > 0)) {
              if (u.uses[m.id]) { u.uses[m.id] = Math.max(0, u.uses[m.id] - (ef.n || 1)); say(`${m.name}的使用次數回復 ${ef.n || 1}`); }
            }
          }
          break;
        case 'form': changeForm(state, actor, ef.form, src); break;
        case 'explosion': {
          if (!ctx.res) break;
          say(`${actor.name}使出${EXPLOSION.name}`);
          const tg = targetsOf(state, EXPLOSION, {}, actor), aside = ctx.res.hits.length > 0;
          for (const pos of tg) strikeFoe(state, ctx.res, actor, EXPLOSION, pos, { nTargets: tg.length, aside });
          break;
        }
        case 'extraDamage': {
          // 被動的追加傷害：用這對拍組的能力算一下（不是招式，威力依招式等級每級 +5%，PoMaTools 和 PasioNavi 一致），記在這次行動的 res.extra。
          // 打到好幾隻時和全體招式一樣降低威力：３隻 ×1/2 已用小光（2023新春）的遊戲錄影確認（2027-01-02），２隻沒有直接看到
          if (!ctx.res) break;
          const move = { id: 'extraDamage', name: ef.name || '追加傷害', group: 'extra', type: ef.type, cat: ef.cat, power: ef.power };
          const at = targets.filter(e => checkCond(state, actor, ef.foeIf, { ...ctx, target: e.pos, targetEnemy: e }));
          for (const e of at) {
            say(`${move.name}打${e.mon}`);
            strikeFoe(state, ctx.res, actor, move, e.pos, { nTargets: at.length, extraDamage: true });
          }
          break;
        }
        case 'mega': break;   // 使出拍組招式時就已經超級進化了（act）
        case 'note':
          say(`${ef.text}`);
          if (ef.syncCdUpTo) state.syncCdUpTo = { n: ef.syncCdUpTo, name: ctx.move.name };   // 減多少不知道，只給拍組招式的提醒用
          break;
        default: note(state, `（未支援的效果 ${ef.op}）`);
      }
    }
    keepOpen(state);
  }
  const STAT_KEYS = ['atk', 'def', 'spa', 'spd', 'spe', 'acc', 'eva'];
  const STATS_WITH_CRIT = [...STAT_KEYS, 'crit'];
  const STAT_ZH = { atk: '攻擊', def: '防禦', spa: '特攻', spd: '特防', spe: '速度', acc: '命中率', eva: '閃避率', crit: '要害等級' };
  const REGION_ZH = { kanto: '關都', johto: '城都', hoenn: '豐緣', sinnoh: '神奧', unova: '合眾', kalos: '卡洛斯', alola: '阿羅拉', galar: '伽勒爾', paldea: '帕底亞', pasio: '帕希歐' };
  // 不經過招式直接讓一組拍組太晶化（傷害計算頁的開場設定用）
  function terastallize(state, unit) { applyEffects(state, unit, [{ op: 'tera' }], {}); }
  // 不經過拍組招式直接超級進化（傷害計算頁的手動開關用）：和拍組招式時的超級進化一樣，
  // 自己「上場時」的效果再發揮一次（「首次上場時」的不會，除非標了 refireOnMega）。之後的拍組招式不會再超級進化。
  function megaEvolve(state, unit) {
    if (unit.mega || !unit.pair.megaScale) return;
    unit.mega = true;
    note(state, `${unit.name}超級進化`);
    fire(state, unit, 'battleStart', { reentry: true });
  }
  // 型態變化：招式、拍組招式、部分被動和能力值倍率換成這個型態的，型態沒寫的照開場。石盤和幸運技能不變
  function changeForm(state, unit, key, src = '') {
    if (unit.form === key) return;
    const form = unit.pair.forms[key], { opening } = unit, oldMoves = unit.moves, oldSync = unit.sync;
    unit.form = key;
    unit.moves = form.moves ? form.moves.map(id => [...unit.formMoves, ...opening.moves].find(m => m.id === id)) : opening.moves;
    unit.sync = form.sync || opening.sync;
    unit.passives = opening.passives.map(p => (!p.fromGrid && !p.fromLucky && form.passives?.[p.id]) || p);
    unit.formScale = form.scale || null;
    unit.cureFirst = cureFirstOf(unit.passives);
    const added = namesOf(unit.moves.filter(m => !oldMoves.includes(m)));
    const parts = [form.name && `變成${form.name}`, added && `${form.name ? '' : '的'}招式換成${added}`, unit.sync !== oldSync && `拍組招式換成${unit.sync.name}`];
    note(state, `${src}${unit.name}${parts.filter(Boolean).join('，')}`);
  }
  function whoZh(who, actor) { return who === 'self' ? actor.name : who === 'allies' ? '我方全體' : who === 'otherAllies' ? '其他隊友' : '隊友'; }

  // 這個招式還剩幾次；沒有次數限制的是 Infinity
  const usesLeft = (u, move) => (move.uses ? move.uses - (u.uses[move.id] || 0) : Infinity);
  // 拍組倒數減少 n。「封印狀態下…所需的行動數減少Ｎ次時」開放的招式照實際減少的數字累計：倒數已經是 0 就沒有減少，那一招剩餘次數是 0 時也不累計（彼特的說明）。
  // 上場時的計數加速也累計，是推測
  function cutSyncCd(state, n) {
    const before = state.syncCd;
    state.syncCd = Math.max(0, before - n);
    for (const u of state.units) {
      const m = u?.moves.find(x => x.requires?.k === 'syncCuts');
      if (m && usesLeft(u, m) > 0) u.syncCuts = (u.syncCuts || 0) + before - state.syncCd;
    }
  }

  const teamMoveCount = (state, c) => (c.trainer ? state.movesUsed : state.pokemonMoves) || 0;
  const ownActionCount = unit => Object.values(unit.casts || {}).reduce((a, b) => a + b, 0);
  // 還在持續的天氣、場地、領域或鬥陣：時間到了但還沒清掉的（拍組招式後不會清）不算
  const liveField = (state, f) => (f && !(f.until <= state.t) ? f : null);

  // ───────────────────────── 條件 ─────────────────────────
  // 對手所剩 HP 的 %。計算頁挑戰／對練模式和裝備比較的對手 HP 沒有上限，當作全滿
  const foeHpPct = e => (e.maxHp > 0 && e.maxHp < Infinity ? e.hp * 100 / e.maxHp : 100);
  const liveFoes = state => Object.values(state.enemies).filter(e => !e.ko);
  const hasAilment = (x, t) => liveStatus(x, t).some(k => ABNORMAL.includes(k));
  // 已經陷入 kind，或 kind 是異常狀態而已經有別的異常狀態：不會再陷入
  const statusTaken = (x, t, kind) => liveStatus(x, t).includes(kind) || (ABNORMAL.includes(kind) && hasAilment(x, t));
  // 指名中毒的條件，劇毒也算
  const hasStatusKind = (x, t, kind) => statusOrState(x, t).some(k => k === kind || (kind === 'poison' && k === 'toxic'));
  // 能力提高（sign 1）或降低（−1）的階數加總，反方向的不算
  const stageTotal = (stages, sign, keys = STATS_WITH_CRIT) => keys.reduce((sum, k) => sum + Math.max(0, (stages[k] || 0) * sign), 0);
  function checkCond(state, unit, cond, ctx) {
    if (!cond || cond === 'always') return true;
    const c = typeof cond === 'string' ? { k: cond } : cond;
    const tgt = ctx.targetEnemy;
    switch (c.k) {
      case 'hpReduced': return unit.hpPct < 100;
      // 看觸發當下的 HP（ctx.hpPct：剛降到的、或使出招式時的），同一次已經回復的不算
      case 'pinch': case 'hpAtMost': return (ctx.actor === unit && ctx.hpPct !== undefined ? ctx.hpPct : unit.hpPct) <= (c.k === 'pinch' ? PINCH_HP_PCT : c.n);
      case 'hpAtLeastHalf': return unit.hpPct >= 50;
      case 'hpAtLeast': return unit.hpPct >= c.n;
      case 'targetHpHalf': separate(state); return !!tgt && foeHpPct(tgt) <= 50;
      case 'superEffective': return !!ctx.superEffective;
      case 'crit':
        // 威力加算已逐擊計算。只有後續效果真的讀取這一招的要害結果才需要分開。
        if (state?.peers && ctx.res && ctx.hit) keepPeers(state, peer => peer.crit === ctx.crit);
        return !!ctx.crit;
      case 'tera': return !!unit.tera;
      case 'anyTerrain': return !!liveField(state, state.field.terrain);
      case 'lastSurvivor': return alive(unit) && unit.lastSurvivor;
      case 'faintedAllies': return state.units.filter(u => u && u.ko).length === c.n;
      case 'multipleAllies': return state.units.filter(alive).length >= 2;
      case 'ownSyncUsed': return !!unit.firstSyncDone;
      case 'specialBoost': return unit.upNext.spec >= (c.n || 1);
      case 'physBoost': return unit.upNext.phys >= (c.n || 1);
      case 'physBoostHigher': return unit.upNext.phys > unit.upNext.spec;
      // 自己的型態：招式和它觸發的效果看出招當下的（ctx.form），打完才換型態的不影響這一招
      case 'form': return (ctx.actor === unit && ctx.form !== undefined ? ctx.form : unit.form) === c.form;
      case 'gaugeAccel': return hasGaugeAccel(state);
      case 'physDR': case 'specDR': return sideOn(state, c.k);
      // 僅影響我方場地的效果發揮時（PasioNavi 的「味方の場効果対象」，不含鬥陣）：只看引擎有記錄的這七種。
      // PasioNavi 還算變化招式防禦、能力下降反彈、天氣變化防禦、我方的能力無法提升和屬性傷害場地，引擎沒有記錄
      case 'allyFieldEffect': return Object.keys(SIDE_ZH).some(k => k !== 'oppNoRaise' && sideOn(state, k));
      case 'anyField': return [state.field.weather, state.field.terrain, state.field.zone].some(f => liveField(state, f));
      case 'and': return (c.of || []).every(x => checkCond(state, unit, x, ctx));
      case 'or': return c.of.some(x => checkCond(state, unit, x, ctx));
      case 'not': return !checkCond(state, unit, c.of, ctx);
      // 這個招式之前用過幾次（不含這一次）：min 預設 1；只給 max 時下限是 0
      case 'cast': {   // resetsCast 之後從那時候重新算；u.casts 本身不歸零（ownActions、replaces、動畫時間照舊看全部次數）
        const n = (unit.casts?.[c.moveId] || 0) - (unit.castsAtReset?.[c.moveId] || 0);
        return n >= (c.min ?? (c.max != null ? 0 : 1)) && (c.max == null || n <= c.max);
      }
      case 'enemyCount': return liveFoes(state).length === c.n;
      case 'hitCount': return (ctx.hitTargets || []).length === c.n;
      case 'strikesAtLeast':
        // 不抽次數時，沿用招式資料指定的假設。固定次數（例如消耗文柚果）仍照實判定。
        if (ctx.move?.hitRange && ctx.strikeCount == null) return !!c.assume;
        return (ctx.strikeCount ?? ctx.move?.hits ?? 1) >= c.n;
      // 「當使用３條自己的招式計量槽時」：這次行動用 variableGauge 多用的計量槽至少 n 條
      case 'spentGauge': return (ctx.spentGauge || 0) >= c.n;
      case 'hazard': return !!state.field.hazard && (!c.type || state.field.hazard === c.type);
      case 'hasSyncBuff': return state.syncBuff > 0;
      case 'targetInterference': return tgt && liveStatus(tgt, state.t).some(k => INTERFERENCE.includes(k));
      case 'hasUse': return unit.moves.some(m => m.id === c.moveId && m.uses > (unit.uses[m.id] || 0));
      case 'anyCircle': return Object.values(state.field.circles).some(f => liveField(state, f));
      case 'circle': return !!liveField(state, state.field.circles[c.key]);
      case 'terrain': return liveField(state, state.field.terrain)?.type === c.type;
      case 'targetWeakTo': return !!tgt && c.types.includes(tgt.weak);
      case 'targetStatDown': return (tgt?.stages[c.stat] || 0) < 0;
      // 「對手沒有處於提高狀態的能力」：這個目標現在沒有任何一項是正的
      case 'targetNotRaised': return !!tgt && !Object.values(tgt.stages).some(n => n > 0);
      case 'targetStatus': return tgt && liveStatus(tgt, state.t).length > 0;
      case 'inflictedOnTarget': return !!ctx.inflictedOnTarget?.has(c.kind);
      case 'selfAilment': return hasAilment(unit, state.t);
      case 'selfStatusKind': return statusOrState(unit, state.t).includes(c.kind);
      case 'targetStatusKind': return tgt && hasStatusKind(tgt, state.t, c.kind);
      case 'targetAilment': return tgt && hasAilment(tgt, state.t);
      case 'targetRebuff': return tgt && Object.values(tgt.rebuff).some(n => n < 0);
      case 'enemyRebuff': return liveFoes(state).some(e => c.type ? e.rebuff[c.type] < 0 : Object.values(e.rebuff).some(n => n < 0));
      case 'enemyStatus': return liveFoes(state).some(e => c.kind ? hasStatusKind(e, state.t, c.kind) : hasAilment(e, state.t));
      case 'ownMoveUsed': return !!unit.hasUsedMove;
      case 'ownMoves': return (unit.movesUsed || 0) >= c.n;   // 「自己使出Ｎ次招式時」：訓練家招式和道具也算
      case 'ownActions': return ownActionCount(unit) - (unit.ownActionsAtSeal || 0) >= c.n;   // 「自己使出招式、拍組招式或拍組極巨化招式共Ｎ次時」
      case 'ownHits': case 'teamHits': case 'syncCuts': return (unit[c.k] || 0) >= c.n;   // 「封印狀態下自己／我方使出招式攻擊命中Ｎ次時」「…發動拍組招式所需的行動數減少Ｎ次時」
      case 'foeHits': return !state.cfg.foeActs || (unit.foeHits || 0) >= c.n;   // 「受到Ｎ次招式攻擊時」；對手不出招就算不出來，當作成立
      // 「我方的寶可夢使出Ｎ次招式時」；trainer：沒寫「寶可夢」的（「我方使出Ｎ次招式時」），訓練家招式和道具也算
      case 'teamMoves': return teamMoveCount(state, c) - (unit.teamMovesAtSeal || 0) >= c.n;
      case 'teamSyncUsed': return state.syncCount > 0;
      case 'syncBoost': return unit.upNext.sync > 0;
      case 'noSyncBuff': return state.syncBuff === 0;
      case 'foeSyncBuff': return state.foeSyncBuff > 0;   // 「當對手的氣魄提高時」；沒有提高時用 not
      case 'notMega': return !unit.mega;
      case 'setField': return ctx.fieldKey === c.key;
      case 'targetConfused': return tgt && liveStatus(tgt, state.t).includes('confusion');
      case 'targetFlinched': return tgt && liveStatus(tgt, state.t).includes('flinch');
      case 'targetBreak': return tgt && tgt.brk[c.cat || 'phys'] > 0;
      case 'unscathed': return unit.hpPct >= 100;
      case 'mega': return unit.mega;
      case 'lastMoveFailed': return !!unit.lastMove?.failed;   // 「當自己上次使出的招式失敗時」：上一次寶可夢招式沒命中或失敗
      case 'foeMoveCat': return ctx.foeMoveCat === c.cat;   // 「若受到物理招式攻擊」：受到的對手招式是物理／特殊（onGuard、受到攻擊時的觸發）
      case 'teamMega': return state.units.some(u => u?.mega);
      case 'selfStatUp': return unit.stages[c.stat] >= (c.n || 1);
      case 'selfStatDown': return STAT_KEYS.some(k => unit.stages[k] < 0);   // 自己有被降低的能力
      case 'statSum': return c.stats.reduce((sum, stat) => sum + unit.stages[stat], 0) >= c.n;
      case 'statUpTotal': return stageTotal(unit.stages, 1) >= c.n;   // 「自己提高的能力總計為Ｎ階段以上時」：擊中要害率也算（遊戲裡看過）
      case 'firstUse': return !ctx.notFirst;
      case 'usesLeft': {   // 剩下的次數 = n；有 max 時是 max 以下（不管是使出還是被動扣掉的）
        const m = unit.moves.find(x => x.id === c.moveId);
        const left = m?.uses > 0 ? usesLeft(unit, m) : null;
        return left != null && (c.max != null ? left <= c.max : left === (c.n || 0));
      }
      case 'zone': { const z = liveField(state, state.field.zone); return !!z && (!c.type || z.type === c.type); }
      case 'noWeather': return !liveField(state, state.field.weather);
      case 'sunny': case 'rain': return liveField(state, state.field.weather)?.key === c.k;
      case 'weather': { const w = liveField(state, state.field.weather); return !!w && (!c.key || w.key === c.key) && (!c.ex || !!w.ex); }
      default: return false;
    }
  }

  // 傷害明細「沒有生效的加成」：條件要怎樣才成立。只寫會影響威力和攻擊能力值的條件，資料用到新的種類時測試會提醒
  const NEED_ZH = {
    superEffective: '效果絕佳', crit: '擊中要害', firstUse: '第一次使出', mega: '超級進化', lastSurvivor: '我方只剩自己',
    pinch: `自己的 HP ${PINCH_HP_PCT | 0}% 以下`, hpReduced: '自己的 HP 不是全滿', unscathed: '自己的 HP 全滿', hpAtLeastHalf: '自己的 HP 50% 以上',
    selfAilment: '自己陷入異常狀態', targetAilment: '對手陷入異常狀態', targetInterference: '對手陷入妨害狀態（畏縮、混亂、束縛）',
    targetConfused: '對手混亂', targetFlinched: '對手畏縮', targetNotRaised: '對手沒有提高的能力', targetRebuff: '對手的屬性抵抗降低',
    sunny: FIELD_ZH.sunny, rain: FIELD_ZH.rain, noWeather: '沒有天氣變化', anyTerrain: '場地變化', anyField: '天氣、場地或領域變化',
    anyCircle: '任何一種鬥陣', gaugeAccel: '招式計量槽加速', allyFieldEffect: '僅影響我方場地的效果',
  };
  function needText(cond, unit) {
    const c = typeof cond === 'string' ? { k: cond } : cond;
    const moveName = () => `「${unit.moves.find(m => m.id === c.moveId)?.name}」`;
    const kind = STATUS_ZH[c.kind] || OTHER_STATES[c.kind];
    switch (c.k) {
      case 'selfStatusKind': return '自己' + kind;
      case 'targetStatusKind': return '對手' + (c.kind === 'poison' ? '中毒或劇毒' : kind);
      case 'selfStatUp': return `自己的${STAT_ZH[c.stat]}提高`;
      case 'targetStatDown': return `對手的${STAT_ZH[c.stat]}降低`;
      case 'hazard': return `對手${TYPE_ZH[c.type]}傷害場地`;
      case 'weather': return c.key ? FIELD_ZH[c.key] : '天氣變化';
      case 'terrain': case 'zone': return FIELD_ZH[c.type];
      case 'circle': { const [region, cat] = c.key.split('_'); return `${REGION_ZH[region]}鬥陣（${CAT_ZH[cat]}）`; }
      case 'form': return unit.pair.forms?.[c.form]?.name;
      case 'hasUse': return `${moveName()}還有剩餘次數`;
      case 'usesLeft': return `${moveName()}剩餘次數 ${c.n}`;
      case 'not': return '不是' + needText(c.of, unit);
      case 'and': return c.of.map(x => needText(x, unit)).join('、');
      default: return NEED_ZH[c.k];
    }
  }
  // 被動的 power 成立時加多少：會變動的寫最多、每格或每階多少
  function powerText(pw) {
    const pct = v => `+${+(v * 100).toFixed(2)}%`;
    return pw.byStage ? '最多 ' + pct(pw.byStage.at(-1)) : pw.perStage || pw.perTotalStage || pw.perSyncBuff ? '最多 ' + pct(pw.cap) : pw.byOwnHp ? '最多 ' + pct(pw.value)
      : pw.perGauge ? '每格 ' + pct(pw.perGauge) : pw.syncPowerFlux ? '最多 +100%' : pw.perBoost ? '每階 ' + pct(pw.perBoost) : pct(pw.value);
  }
  // 被動的 power 這次沒有加成：成立時加多少、缺甚麼。met 是 cond 有成立、但依能力階數等算出來是 0。
  // holder 是這個被動的持有者：能力總和、HP、下次威力增強看的是持有者，不是出招的 unit
  // 回傳的 cond 是剛好開始有加成的條件（能力和增強 1 階），計算頁拿來估補上之後的傷害；看隊友的能力、HP、增強的沒有
  function idlePower(name, pw, met, unit, holder) {
    const own = holder === unit ? '自己' : holder.name;
    const enemy = pw.target === 'enemy', change = `${enemy ? '對手' : pw.perTotalStage ? own : '自己'}的${STAT_ZH[pw.stat] || '能力'}${enemy ? '降低' : '提高'}`;
    const stage = (up, down) => (enemy ? { k: 'targetStatDown', stat: down } : { k: 'selfStatUp', stat: up });
    const [need, least] = pw.byStage || pw.perStage ? [change, stage(pw.stat, pw.stat)]
      : pw.perTotalStage ? [change, (enemy || holder === unit) && stage('acc', 'eva')]   // 哪一項都可以，用不影響傷害的
      : pw.perSyncBuff ? ['氣魄提高', 'hasSyncBuff']
      : pw.byOwnHp ? [`${own}的 HP 34% 以上`, holder === unit && { k: 'hpAtLeast', n: 34 }]
      : pw.perGauge || pw.syncPowerFlux ? ['有招式計量槽']
      : pw.perBoost ? [`${own}的下次${CAT_ZH[pw.boost]}招式威力增強`, holder === unit && { phys: 'physBoost', spec: 'specialBoost', sync: 'syncBoost' }[pw.boost]]
      : [];
    return { name, bonus: powerText(pw), need: met ? need : needText(pw.cond, unit), cond: (met ? least : pw.cond) || null };
  }

  // 6★EX 效果：本來的體系（需 6★EX）或 EX 體系（需解放）
  function hasExRole(u, role) { return (u.slot.ex6 && u.role === role) || (u.slot.exRole && u.exRole === role); }

  // ───────────────────────── 傷害 ─────────────────────────
  function kindOf(move) { return move.group === 'sync' ? 'sync' : move.group === 'max' ? 'max' : move.group === 'trainer' || move.group === 'item' ? 'trainer' : 'move'; }

  // 「威力隨ＨＰ提升」的分段：HP 全滿 1、超過 50% 一半、34%～50% 四分之一、不到 34% 沒有；% 無條件進位（官方效果資料 13011001～13011005，例如 25／13／7）
  function hpTierBonus(value, hpPct) { return Math.ceil(+(value * 100 * (hpPct >= 100 ? 1 : hpPct > 50 ? 0.5 : hpPct >= 34 ? 0.25 : 0)).toFixed(4)) / 100; }

  const scopeMatches = (scope, kind) => scope === 'all' || scope === kind
    || (scope === 'moveAndSync' && (kind === 'move' || kind === 'sync')) || (scope === 'syncAndMax' && (kind === 'sync' || kind === 'max'));

  // 寫了 moveId 的只對那一招
  const boundTo = (x, move) => !x.moveId || x.moveId === move?.id;

  // 招式現在的樣子：太晶化，或 overrideIf 的條件（型態、超級進化、下次增強的高低、hasUse 指定招式的剩餘次數；只看這組拍組自己，所以不用 state）成立時換掉的欄位
  function moveInForm(unit, move) {
    if (unit.tera && move?.teraOverride) return { ...move, ...move.teraOverride, teraOverride: null };
    const o = move?.overrideIf;
    return o && checkCond(null, unit, o.cond, {}) ? { ...move, ...o.set, overrideIf: null } : move;
  }
  // 「攻擊弱點屬性為…中任一屬性的對手時，會將攻擊招式的屬性變更成對手的弱點屬性後進行攻擊」：只有寶可夢的攻擊招式，拍組招式不變。
  // 回傳這一招打這個對手時的樣子；屬性已經依所選的目標決定過（typeFrom）就不再變，打全體時其他對手也用同一個屬性
  function moveAgainst(unit, move, e) {
    if (move.typeFrom || !e?.weak || kindOf(move) !== 'move' || move.cat === 'status') return move;
    const p = unit.passives.find(x => x.typeToFoeWeakness && boundTo(x, move) && (x.typeToFoeWeakness === 'any' || x.typeToFoeWeakness.includes(e.weak)));
    return p ? { ...move, type: e.weak, typeFrom: p.name } : move;
  }
  // 連續攻擊的次數 [最少, 最多]：hits 是固定次數；hitRange（「連續攻擊對手２～５次」）是隨機的，
  // 「連續招式次數３次以上化」（minHits）提高最少的次數，「連續招式次數最大化」（maxHits）固定成 n 次
  function hitRange(state, unit, move) {
    if (!move.hitRange) return [move.hits || 1, move.hits || 1];
    const n = key => unit.passives.find(p => p[key]?.moveId === move.id && checkCond(state, unit, p[key].cond, {}))?.[key].n;
    const max = n('maxHits');
    return max ? [max, max] : [Math.max(move.hitRange[0], n('minHits') || 0), move.hitRange[1]];
  }
  // 未抽樣時傷害用平均次數，逐擊效果和命中累計則無條件捨去。
  const avgHits = ([lo, hi]) => (lo + hi) / 2;

  // 天氣、場地、領域讓同屬性招式的威力變高多少
  const fieldPower = f => (f.ex ? 3 : 1.5);

  /** 計算一次攻擊對一個目標的傷害（不改變 state） */
  function calcDamage(state, unit, move, targetPos, opts = {}) {
    const cfg = state.cfg;
    const e = state.enemies[targetPos];
    const absent = unit.ko ? '拍組已瀕死' : !e || e.ko ? '目標已被打倒' : '';
    if (absent) return { zero: absent, min: 0, max: 0, avg: 0, lines: [] };
    const kind = kindOf(move);
    let zero = null;
    const lines = [];
    const L = (label, value) => { if (!cfg.summary) lines.push([label, value]); };
    // 被動的追加傷害（extraDamage）「不受一部分狀態變化的效果影響」：被動的威力加成照算（條件符合的才算，和其他加成加總），
    // 綁定某一招的（moveId）和石盤的「威力+N」對不上它的 id 所以不算，下次招式威力增強不算（PoMaTools 實測）；
    // 照 PasioNavi 不吃被動的能力倍率、下次必中要害和必中要害的被動、超覺醒的威力、太晶化的 ×1.5；裝備、能力階段、效果絕佳、氣魄、場地、鬥陣、屬性抵抗照算
    const bare = !!opts.extraDamage;
    if (!bare) move = moveAgainst(unit, moveInForm(unit, move), e);
    const { type } = move;
    const fieldType = type === 'stellar' ? 'normal' : type;
    const attackStat = move.cat === 'phys' ? 'atk' : 'spa', defStat = defenseStat(move);
    // 裝備的威力加成分「招式」和「拍組招式」兩組，各管各的；極巨化招式都不吃
    const geared = kind === 'move' || kind === 'sync';
    const gearPct = geared && unit.slot.gearSet && typeof cfg.gearBonus === 'function' ? cfg.gearBonus(unit, move, kind, type, state.field)
      : kind === 'move' ? unit.gearPct : kind === 'sync' ? unit.gearSyncPct : 0;
    const se = type === e.weak;
    const nTargets = opts.nTargets || 1;
    // 規則
    if (state.rules.has('P') && move.cat === 'phys') zero = '規則：物理攻擊傷害０';
    if (state.rules.has('A') && move.cat === 'spec') zero = '規則：特殊攻擊傷害０';
    if (state.rules.has('N') && !(type === 'normal' || se)) zero = '規則：只受一般屬性或效果絕佳的傷害';
    if (state.rules.has('E') && !se) zero = '規則：非效果絕佳的傷害０';
    if (state.rules.has('B') && !liveStatus(e, state.t).length) zero = '規則：對手未陷入異常／妨害狀態';
    const hr = hitRange(state, unit, move), nHits = avgHits(hr), hits = opts.strikeCount ?? Math.floor(nHits);
    // 要害
    let pCrit, strikeCrit;   // strikeCrit：每打中一下要害率就提高的連續攻擊（招式或被動的 critPerHit），每一下各自的要害機率
    const critPerHit = !bare && kind === 'move' && move.hits > 1 ? unit.passives.reduce((a, p) => a + (p.critPerHit || 0), move.critPerHit || 0) : 0;
    if (opts.forceCrit != null) pCrit = opts.forceCrit ? 1 : 0;
    else if (!bare && (unit.critNext || move.alwaysCrit || unit.passives.some(p => p.alwaysCritScope && scopeMatches(p.alwaysCritScope, kind)))) pCrit = 1;
    else {
      // 被動「使出拍組招式攻擊時，容易擊中要害」之類：critStage: [{ scope, n }]
      let extra = 0;
      for (const p of unit.passives) for (const c of p.critStage || []) if (scopeMatches(c.scope, kind) && boundTo(c, move) && checkCond(state, unit, c.cond, {})) extra += c.n;
      // 拍組招式／極巨化招式本來低一階；有「容易擊中要害」時不再減一階，另外 +1（巴哈姆特 DaSi 實測 18/18）
      const easy = (move.critStage || 0) + extra;
      const at = n => critChance(unit.stages.crit + n + easy + (kind !== 'move' && easy > 0 ? 1 : 0), kind !== 'move', cfg);
      pCrit = at(0);
      if (critPerHit && pCrit < 1) strikeCrit = Array.from({ length: move.hits }, (_, i) => at(i * critPerHit));
    }
    // 照機率抽（只有計算頁的擊倒成功率會設）：每一下各抽一次，抽完就當作一定是或一定不是要害
    if (cfg.critAssume === 'roll' && opts.forceCrit == null) {
      const odds = strikeCrit || [pCrit];
      strikeCrit = Array.from({ length: hits }, (_, i) => state.damageRng() < (odds[i] ?? odds.at(-1)) ? 1 : 0);
      if (state.peers) for (const peer of state.peers) {
        peer.crits = strikeCrit.map((_, i) => peer.damageRng() < (odds[i] ?? odds.at(-1)) ? 1 : 0);
        peer.crit ||= peer.crits.includes(1);
      }
      pCrit = Math.max(...strikeCrit);
    }
    // 威力
    const lvl = unit.moveLevel;
    let basePow = powerAtLevel(move.power, lvl, bare ? 0 : unit.sa, unit.role, kind);
    if (kind === 'sync' && hasExRole(unit, 'tech')) basePow = Math.floor(basePow * 1.5);
    const levelPow = basePow;
    // 「計量槽消耗增加威力提升Ｎ」「小智的熱忱」：和形態變化的威力倍率一樣算在招式本身的威力上，石盤的「威力+N」之後才加。
    // 依據：官方資料是同一個欄位（moveOverrideParams），日文 wiki 和遊戲的招式詳細畫面顯示的威力也已經含這個倍率。
    // 每一步都捨去小數：在遊戲的詳細畫面確認過（2027-01-02，小智 184、莉莉艾（2024冬季） 193；這個畫面不含石盤）。
    // 石盤「威力+N」的先後：用實戰傷害確認過（2027-01-02，莉莉艾（2024冬季）的錄影，193＋6＝199 才對得上）。
    let ownPower = '';
    if (kind === 'move') for (const p of unit.passives) {
      if (!p.powerMultiplier || !boundTo(p.powerMultiplier, move)) continue;
      basePow = Math.floor(basePow * Math.round(p.powerMultiplier.value * 100) / 100);
      ownPower += ` → ${p.name} ×${p.powerMultiplier.value}：${basePow}`;
    }
    // 同一場搜尋裡每一組的加成都記下，包含目前沒有點的格子。
    state.setup?.reads?.add(move.id);
    state.setup?.reads?.add(attackStat);
    const gridPow = unit.gridPower[move.id] || 0;
    if (move.typeFrom) L('招式屬性', `${TYPE_ZH[type]}（${move.typeFrom}）`);
    L('基本威力', `${move.power} → 招式等級 ${lvl}${unit.sa && !bare ? `、超覺醒 ${unit.sa}` : ''}：${levelPow}${ownPower}${gridPow ? ` ＋ 石盤 ${gridPow}` : ''}`);

    const gaugeBars = opts.gaugeBars ?? Math.floor(state.gauge);
    const boost = kind === 'move' && !bare ? unit.upNext[move.cat] || 0 : 0;   // 下次物理／特殊招式威力增強
    function bucketFor(isCrit) {
      let add = 0, gaugeSixths = 0;
      const parts = [], idle = [];   // idle：符合這一招、但這次沒有加成的 [名稱, power, cond 有沒有成立, 持有者]
      const ctx = { superEffective: se, crit: isCrit, targetEnemy: e, kind, notFirst: kind === 'sync' ? unit.firstSyncDone : !!unit.firstHitDone[move.id] };
      const push = (v, label) => { if (v) { add += v; parts.push(`${label} +${pct(v)}`); } };
      for (const u of state.units) {
        if (!u) continue;
        for (const p of u.passives) {
          for (const pw of p.power || []) {
            // 「當我方隊伍中擁有…標籤的拍組越多」（perTag：先驅、神話、鬥志…）：持有者瀕死後仍然有效，瀕死的拍組也照算一對。
            // 依據：影片實測（帕底亞的先驅、劇毒神話），同類的其他被動當作一樣；同一位瀕死拍組石盤上的全體威力加成就沒有了
            if (!alive(u) && !pw.perTag) continue;
            const who = pw.who || 'self';
            if (who === 'self' ? u !== unit : who === 'otherAllies' && u === unit) continue;
            if (!scopeMatches(pw.scope, kind)) continue;
            if (pw.cat && pw.cat !== move.cat) continue;
            if (pw.type && pw.type !== type && pw.type !== fieldType) continue;
            if (!boundTo(pw, move)) continue;
            if (!checkCond(state, unit, pw.cond, ctx)) { idle.push([p.name, pw, false, u]); continue; }
            if (pw.syncPowerFlux) {
              const bars = Math.min(6, gaugeBars);
              gaugeSixths += bars;
              if (!bars) idle.push([p.name, pw, true, u]);
              else parts.push(`${p.name}（計量槽 ${bars} 格） +${+(bars * 100 / 6).toFixed(2)}%`);
              continue;
            }
            let v = pw.value;
            if (pw.perTag) v = Math.min(pw.cap || 9, pw.value + pw.perTag * (tagCount(state.units, pw.tag) - 1));
            if (pw.perSyncBuff) v = Math.min(pw.cap, pw.perSyncBuff * state.syncBuff);
            // 「自己的攻擊提高得越多」「對手的速度降低得越多」：自己這項能力提升的階數；target:'enemy' 是這個目標降低的階數
            const foe = pw.target === 'enemy', stage = clamp((foe ? -e.stages[pw.stat] : unit.stages[pw.stat]) || 0, 0, 6);
            if (pw.byStage) v = pw.byStage[stage];   // 官方逐階數字（0～6 階），拍組招式用
            if (pw.perStage) v = Math.min(pw.cap, pw.perStage * stage);   // 每階 perStage，上限 cap（招式每階 5% 上限 30%）
            // 「依能力升幅／降幅」把所有能力的階數加總：每階 perTotalStage，上限 cap。
            // target:'enemy' 看這個目標對手降低的階數，否則看這個被動持有者自己提升的階數（降低的不算）。
            if (pw.perTotalStage) v = Math.min(pw.cap, pw.perTotalStage
              * stageTotal((foe ? e : u).stages, foe ? -1 : 1, pw.includeCrit ? STATS_WITH_CRIT : STAT_KEYS));
            // 「威力隨ＨＰ提升Ｎ」：value 是 HP 全滿時的加成（等級 × 5%），依被動持有者剩餘 HP 分段
            if (pw.byOwnHp) v = hpTierBonus(pw.value, u.hpPct);
            // 「威力隨招式計量槽提升Ｎ」：選擇招式時每格計量槽 perGauge（Bulbapedia Power Flux：格數 × 等級 / 100），只算整格
            if (pw.perGauge) v = Math.min(pw.cap ?? Infinity, pw.perGauge * gaugeBars);
            // 「自己的下次物理招式威力增強提高得越多，…威力就提高得越多」：每階 perBoost，沒有上限（PoMaTools BoostScaling）；看這一擊用掉之前的階數
            if (pw.perBoost) v = pw.perBoost * u.upNext[pw.boost];
            if (!v) idle.push([p.name, pw, true, u]);
            push(v, pw.byOwnHp ? `${p.name}（剩餘 HP ${+u.hpPct.toFixed(2)}%）` : pw.perGauge ? `${p.name}（計量槽 ${gaugeBars} 格）` : pw.perBoost ? `${p.name}（下次${CAT_ZH[pw.boost]}招式威力增強 ${u.upNext[pw.boost]} 階）` : p.name);
          }
        }
      }
      if (boost && cfg.upNextMode !== 'multiply') push(boost * 0.4, `下次${CAT_ZH[move.cat]}招式威力增強 ${boost} 階`);
      if (kind === 'sync') push(unit.upNext.sync * 0.1, `下次拍組招式威力增強 ${unit.upNext.sync} 階`);
      if (state.cheer && cfg.cheerMode === 'additive' && kind !== 'trainer') push(0.5, '聲援');
      if (state.rules.has('S') && se && cfg.seRuleMode === 'additive') push(0.5, '規則：效果絕佳＋50%');
      if (gearPct && cfg.gearMode === 'additive') push(gearPct / 100, '裝備技能');
      // 其他加成先按原規則取整，每格計量槽精確加 1/6。
      const denominator = gaugeSixths ? 6 : 1;
      const numerator = Math.round(add * 100) * denominator + gaugeSixths * 100;
      return { numerator, denominator, parts, idle };
    }

    function powerFor(isCrit) {
      const b = bucketFor(isCrit);
      // 形態變化的威力倍率（星晶形態 ×2）算在招式本身的威力上，石盤的「威力+N」之後才加：220×2＋2＝442，不是 (220＋2)×2。
      // 依據：影片實測（小青（2026）寶3 的星晶形態極彩晶光星群，三個目標都對到個位數）。
      let ownPow = basePow * (move.powerMultiplier || 1) + gridPow;
      let modifier = 1;
      const modParts = [], idleMods = [];
      function multiply(label, mult, decimals = 2) {
        modifier *= mult;
        if (!cfg.summary) modParts.push(`${label} ×${decimals ? mult.toFixed(decimals) : mult}`);
      }
      // mult 是條件成立之後的總倍率；now 是現在已經有的倍率
      const idleMove = (mult, need, cond = null, now = 1) => idleMods.push({ name: move.name, bonus: (now > 1 ? `×${+now.toFixed(3)} → ` : '') + `×${+mult.toFixed(3)}`, need, cond });
      if (move.powerMultiplier) modParts.push(`招式威力 ×${move.powerMultiplier}`);
      // 拍組太晶化後，和太晶屬性（＝拍組的屬性）相同的寶可夢招式威力 ×1.5；太晶招式和拍組招式不變。
      // 依據：官方更新公告（太晶屬性招式威力提高）、Serebii（1.5 倍）、PoMaTools 與 pasionavi 的太晶形態招式威力。星晶是招式自己的 ×2（teraOverride）。
      // 這個 ×1.5 在石盤的「威力+N」之後、威力加成之前乘，先取整：72×1.5＝108，×2.3 是 248；不是 72×2.3＝165 再 ×1.5。
      // 依據：赤紅（2025週年慶）寶鱗之逆鱗的錄影（2027-01-02），和 PoMaTools 的順序相同。
      if (unit.tera && (move.group === 'move' || move.group === 'buddy') && move.type === unit.pair.type && move.id !== unit.pair.teraMove?.id) {
        ownPow = Math.floor(ownPow * 1.5);
        modParts.push('太晶屬性招式 ×1.5');
      }
      if (move.pinchMultiplier) {
        if (checkCond(state, unit, 'pinch', {})) multiply('危機時威力', move.pinchMultiplier, 0);
        else idleMove(move.pinchMultiplier, needText('pinch', unit), 'pinch');
      }
      if (move.powerBySyncBuff) multiply('依氣魄提升威力', 1 + Math.min(10, state.syncBuff) * move.powerBySyncBuff);
      // ×(1 + 階數 × powerByBoostPer)，沒寫 powerByBoostPer 時每階 +100%（6143，PoMaTools；1 階和 6 階已用錄影確認）
      if (move.powerByBoost) multiply('依下次威力增強提升威力', 1 + unit.upNext[move.powerByBoost] * (move.powerByBoostPer ?? 1));
      if (move.powerByUsesSpent) {   // 「減少此招式的所有次數。減少的次數越多，威力就越大」：這一擊用掉的次數 = 出招前剩下的次數（倍率照 PoMaTools）
        const n = usesLeft(unit, move);
        multiply(`減少 ${n} 次`, 1 + n * move.powerByUsesSpent);
      }
      if (move.powerByFoeHits) {   // 「每受到１次招式攻擊威力提升」；最少照開放條件要被打的次數算（還沒被打過時的試算、對手不出招時）
        const { perHit, cap } = move.powerByFoeHits;
        const n = Math.max(unit.foeHits || 0, move.requires.n);
        multiply(`受到 ${n} 次招式攻擊`, 1 + Math.min(cap, n * perHit));
      }
      if (move.powerByStreak) {   // 「此招式連續成功時，威力會提高（每使出１次＋２０％，最多６０％）」：之前連續成功的次數
        const { per, cap } = move.powerByStreak;
        const n = unit.lastMove?.id === move.id ? unit.lastMove.streak : 0;
        if (n) multiply(`連續成功 ${n} 次`, 1 + Math.min(cap, n * per));
        else idleMove(1 + per, '上一次也使出這一招並成功');
      }
      if (move.powerByTargetStatus) {
        const live = liveStatus(e, state.t), mult = 1 + live.reduce((sum, k) => sum + (move.powerByTargetStatus[k] || 0), 0);
        if (mult > 1) multiply('依異常／妨害提升威力', mult);
        for (const [k, v] of Object.entries(move.powerByTargetStatus)) if (!live.includes(k)) idleMove(mult + v, '對手' + STATUS_ZH[k], { k: 'targetStatusKind', kind: k }, mult);
      }
      if (move.powerByResistance) multiply('依屬性抵抗提升威力', 1 + Math.max(0, unit.resistance[move.powerByResistance] || 0) * 0.5);
      let met = 1;
      const unmet = [];
      for (const pm of move.powerIf || []) {
        if (checkCond(state, unit, pm.cond, { targetEnemy: e, superEffective: se })) { met *= pm.mult; multiply(pm.label || pm.cond, pm.mult, 0); }
        else unmet.push(pm);
      }
      // 一招有好幾項時只會成立一項（剩 3 次、2 次、1 次），比現在還低的不用列；「使用過Ｎ次以上」（cast）是一項一項乘上去的
      let casts = met;
      for (const pm of unmet) {
        if (pm.cond.k === 'cast') idleMove(casts *= pm.mult, pm.label, pm.cond, met);
        else if (pm.mult > met) idleMove(pm.mult, pm.label, pm.cond, met);
      }
      if (opts.powerMult) multiply('反擊', opts.powerMult, 0);   // 防禦狀態的反擊（counter）
      if (opts.chanceBonus && move.chanceBonus?.powerMult) {   // act() 已經判定這次有發生
        multiply(`${pct(move.chanceBonus.chance)} 機率的追加效果`, move.chanceBonus.powerMult, 0);
      }
      const powerStat = move.powerByStatStage || (move.powerBySpeedStage ? 'spe' : null);
      if (powerStat) {
        const stats = [].concat(powerStat), s = stageTotal(unit.stages, 1, stats);   // 多個能力時把各自提高的階數加總（咬碎・暴食：防禦＋特防）
        const mult = move.statStageTable ? move.statStageTable[Math.min(s, move.statStageTable.length - 1)]   // 分段（照 PoMaTools）
          : 1 + Math.min(1, move.statStageDivisor ? s / move.statStageDivisor : s * 0.167);
        multiply(`${stats.map(k => STAT_ZH[k]).join('＋')}提高 ${s} 階`, mult, 3);
      }
      if (move.powerByOwnDrop) {   // 「自己的防禦降低得越多，威力就越大」：自己降低的階數查表（倍率照 PoMaTools）
        const { stat, bonus } = move.powerByOwnDrop;
        const s = clamp(-unit.stages[stat], 0, 6);
        if (s) multiply(`自己${STAT_ZH[stat]}降低 ${s} 階`, 1 + bonus[s]);
        else idleMods.push({ name: move.name, bonus: `最多 ×${1 + bonus.at(-1)}`, need: `自己的${STAT_ZH[stat]}降低`, cond: { k: 'selfStatDown', stat } });
      }
      if (move.syncByTotalStages) {
        const self = move.syncByTotalStages === 'self', total = self ? stageTotal(unit.stages, 1) : stageTotal(e.stages, -1);
        multiply(`${self ? '自己能力提高' : '對手能力降低'} ${total} 階`, 1 + Math.min(total, 18) / 15, 3);
      }
      if (move.powerByTotalStages) {
        const { perStage, cap = Infinity } = move.powerByTotalStages, total = stageTotal(unit.stages, 1);
        multiply(`自己能力提高 ${total} 階`, 1 + Math.min(cap, total * perStage));
      }
      if (move.powerByTargetDrops) {
        // selected：說明寫「目標對手」的招式，打全體時每一隻都照選定的那一隻的降幅算
        const bonus = move.targetDropBonus, foe = bonus?.selected && state.enemies[opts.target] || e;
        const drops = stageTotal(foe.stages, -1, move.powerByTargetDrops);
        const gain = bonus ? Math.min(bonus.cap, drops * bonus.perStage) : Math.min(1, drops / (6 * move.powerByTargetDrops.length));
        multiply(`${bonus?.selected ? '目標' : ''}對手能力降低 ${drops} 階`, 1 + gain, 3);
      }
      if (move.powerByHp) {
        const self = move.powerByHp.who !== 'target';
        if (!self) separate(state);
        const hp = self ? unit.hpPct : foeHpPct(e);
        multiply(`${self ? '自己' : '對手'}剩餘 HP ${+hp.toFixed(2)}%`, move.powerByHp.steps.find(([min]) => hp >= min)?.[1] ?? 1, 0);
      }
      if (move.powerBySyncBoost) multiply(`下次拍組招式威力增強 ${unit.upNext.sync} 階`, 1 + unit.upNext.sync / 10, 3);
      if (move.variableGauge) {
        const spent = opts.spentGauge ?? Math.min(move.variableGauge, Math.floor(state.gauge));
        multiply(`消耗 ${spent} 格計量槽`, 1 + spent * (move.powerByGaugeSpent ?? 1 / move.variableGauge), 3);   // 沒有 powerByGaugeSpent：舊估算，用滿 ×2
      }
      if (boost && cfg.upNextMode === 'multiply') multiply(`下次${CAT_ZH[move.cat]}招式威力增強 ${boost} 階`, 1 + 0.4 * boost, 1);
      // 分子先相乘再除，避免 4/6 等循環小數讓整數威力少 1。
      const scale = 100 * b.denominator;
      const boosted = Math.floor(ownPow * (scale + b.numerator) / scale);
      return { p: Math.floor(boosted * Math.round(modifier * 1000) / 1000), b, modParts, idleMods };
    }

    const statPassives = bare ? [] : unit.passives.filter(p => multiplies(p, attackStat));
    const statBoosts = statPassives.filter(p => checkCond(state, unit, p.statMultiplier.cond, {}));
    const idleStat = (p, mult, cond) => ({ name: p.name, bonus: `${STAT_ZH[attackStat]} ×${mult}`, need: needText(cond, unit), cond });
    for (const p of statBoosts) L(p.name, `${p.statMultiplier.label || `剩餘 HP ${+unit.hpPct.toFixed(2)}%`} ×${p.statMultiplier.value}`);

    function statsFor(isCrit) {
      // 屬性主題技能（byType）：只在使出這個屬性的攻擊時加
      const rawA = rawStat(unit, attackStat, !bare && statBoosts, state.theme?.byType[fieldType]);
      let aStage = unit.stages[attackStat];
      if (isCrit && aStage < 0) aStage = 0;
      let A = Math.floor(rawA * Math.round(stageMult(aStage, dropResist(unit, attackStat), false) * 1000) / 1000);
      if (move.cat === 'phys' && unit.status.burn) {   // 灼傷：攻擊下降 20%；灼傷抗性讓下降的部分減少，「無視…攻擊下降」＝全部減掉
        const resist = Math.max(0, ...unit.passives.map(p => p.ignoreBurn ? 1 : p.burnResist || 0));
        A = Math.floor(A * Math.round(80 + 20 * resist) / 100);
      }
      let dStage = e.stages[defStat] || 0;
      if ((isCrit || move.ignoreRaisedDefense) && dStage > 0) dStage = 0;
      const D = Math.max(1, Math.floor(e[defStat] * Math.round(stageMult(dStage, e.mit[defStat], false) * 1000) / 1000));
      return { A, D, rawA, aStage, dStage };
    }

    function multFor(isCrit) {
      let m = 1;
      const parts = [], f = state.field;
      const mul = (v, label) => { if (v !== 1) { m *= v; if (!cfg.summary) parts.push(`${label} ×${+v.toFixed(4)}`); } };
      if (se) mul(unit.seNext ? 3 : 2, unit.seNext ? '效果絕佳＋下次效果絕佳威力提升' : '效果絕佳');
      if (isCrit) mul(1.5, '擊中要害');
      if (kind !== 'trainer') mul(1 + 0.5 * state.syncBuff, `氣魄 ${state.syncBuff}`);
      // 天氣／場地／領域
      // 遊戲沒有的領域（火、水、電、草、超能力）：照屬性寫，不要和場地混在一起
      if (f.zone && f.zone.type === fieldType) mul(fieldPower(f.zone), (f.zone.ex ? 'ＥＸ' : '') + (ZONE_ZH[f.zone.type] || TYPE_ZH[f.zone.type] + '領域'));
      if (f.weather && ((f.weather.key === 'sunny' && type === 'fire') || (f.weather.key === 'rain' && type === 'water'))) mul(fieldPower(f.weather), '天氣');
      if (f.terrain && f.terrain.type === type) mul(fieldPower(f.terrain), '場地');
      // 鬥陣（招式和拍組招式，不含極巨化招式）
      if (kind !== 'max') for (const c of Object.values(f.circles)) {
        // 鬥陣：設定者自己也算 1 對 → 1 對 ×1.2、2 對 ×1.3、3 對 ×1.4（PoMaTools、PoMastersTool）
        if (c.cat === move.cat) mul(Math.min(1.4, 1.1 + 0.1 * c.level), `${c.name}（${c.level} 對）`);
        // 防禦鬥陣：物理、特殊都算，1 對 ×1.1、2 對 ×1.15、3 對 ×1.2（遊戲內文「提高招式和拍組招式威力」；數值照日文 wiki 的 (21＋對數)÷20）
        else if (c.cat === 'def') mul(Math.min(1.2, 1.05 + 0.05 * c.level), `${c.name}（${c.level} 對）`);
      }
      // 屬性抵抗
      // 星晶屬性的攻擊也吃對手的一般屬性抵抗下降；兩種都被降低時加成相加（-3 和 -3 是 +60%＋60%＝×2.2，不是 1.6×1.6）。
      // 依據：影片實測（小青（2026）對同時 -3／-3 的中間目標是只有星晶 -3 的兩側的 1.375 倍，兩次都對到個位數）。
      const rb = e.rebuff[type] || 0;
      const rbNormal = type === 'stellar' ? Math.min(0, e.rebuff.normal || 0) : 0;
      if (rb < 0 && rbNormal < 0) mul(REBUFF_DOWN[-rb] + REBUFF_DOWN[-rbNormal] - 1, `星晶屬性抵抗 ${rb}＋一般屬性抵抗 ${rbNormal}`);
      else {
        if (rb) mul(rb < 0 ? REBUFF_DOWN[-rb] : REBUFF_UP[rb], `${TYPE_ZH[type]}屬性抵抗 ${signed(rb)}`);
        if (rbNormal) mul(REBUFF_DOWN[-rbNormal], `一般屬性抵抗 ${rbNormal}`);
      }
      // 爆擊狀態（只對寶可夢招式）
      if (kind === 'move' && e.brk[move.cat] > 0) mul(1.5, `${CAT_ZH[move.cat]}招式爆擊狀態`);
      // 「增加對手受到物理／特殊…攻擊時造成的傷害」（damageMultiplier）：持有者在場上時，全隊這個分類的攻擊另外相乘（照 PoMaTools 和 PasioNavi）。
      // 追加傷害也乘：PasioNavi 把它當作寶可夢招式，沒有在遊戲裡確認
      for (const u of state.units) {
        if (!alive(u)) continue;
        for (const p of u.passives) if (p.damageMultiplier?.cat === move.cat) mul(p.damageMultiplier.value, p.name);
      }
      // 多目標
      const spread = kind === 'move' ? !move.noSpread : kind === 'max' && !opts.maxNoSpread;
      if (spread && nTargets > 1) mul(nTargets === 2 ? 2 / 3 : 0.5, `${nTargets} 個目標`);
      // 「場地貫通攻擊」（ignoreFoeFieldDR）無視對手場地的減傷、「傷害貫通攻擊」（ignoreFoePassiveDR）無視對手的減傷被動：
      // 寫在招式上的只對那一招，寫在被動上的有 moveId 時也只對那一招。明細寫出來源的名稱（招式名或被動、石盤名）
      const reduce = (v, label, pierce) => {
        const by = move[pierce] ? move.name : unit.passives.find(p => p[pierce] && boundTo(p, move))?.name;
        if (by) parts.push(`${label} ×1（${by}）`);
        else mul(v, label);
      };
      // 對手的減輕傷害場地（要害可以無視）
      if (!isCrit && f[move.cat === 'phys' ? 'oppPhysDR' : 'oppSpecDR']) reduce(2 / 3, `對手場地減輕${CAT_ZH[move.cat]}傷害`, 'ignoreFoeFieldDR');
      // 晴天時攻擊招式威力↓５（只對寶可夢招式）：對手的被動
      const sunscreen = kind === 'move' && f.weather?.key === 'sunny' && state.mech?.sunscreen;
      if (sunscreen && state.setup.round >= sunscreen) reduce(0.5, '對手：晴天時攻擊招式威力↓５', 'ignoreFoePassiveDR');
      // 帕希歐塔的小菘、菊野：冰雹／沙暴時攻擊招式威力↓２（1 級 10%），我方換掉天氣就不算
      const shelter = kind === 'move' && f.weather?.key === state.mech?.weather && state.mech?.weatherDR;
      if (shelter) reduce(1 - shelter / 10, `對手：${FIELD_ZH[f.weather.key]}時攻擊招式威力↓${wide(shelter)}`, 'ignoreFoePassiveDR');
      if (state.cheer && cfg.cheerMode === 'multiply') mul(1.5, '聲援');
      if (state.rules.has('S') && se && cfg.seRuleMode === 'multiply') mul(1.5, '規則：效果絕佳＋50%');
      for (const [code, hit] of [['P80', move.cat === 'phys'], ['A80', move.cat === 'spec'], ['M80', kind === 'move'], ['Y80', kind === 'sync' || kind === 'max'],
        ['B80', !liveStatus(e, state.t).length], ['T80', !(unit.pair.tags || []).includes('邪惡組織')]]) {
        if (hit && state.rules.has(code)) mul(0.2, '規則：' + RULE_ZH[code]);
      }
      if (gearPct && cfg.gearMode === 'separate') mul(1 + gearPct / 100, '裝備技能');
      return { m, parts };
    }

    // 相同的各擊共用一張「可能傷害表」，抽取時仍每擊各抽一次。
    // 不同威力或要害率的連擊則逐擊建表，先取整和封頂再相加。
    const rates = strikeCrit || move.strikePower?.map(() => pCrit) || [pCrit];
    const weightSum = move.strikePower?.reduce((a, b) => a + b, 0);
    // 保留原本固定模式的平均次數。抽樣時，範圍要涵蓋最少到最多次。
    const [minHits, maxHits] = cfg.damageRoll === 'roll' ? hr : [nHits, nHits];
    const total = (rows, value, count = nHits) => rows.reduce((sum, row, i) => sum + value(row, i), 0) * (count / rows.length);
    const rowSum = row => row.reduce((a, b) => a + b, 0);
    const average = rows => total(rows, rowSum) / ROLLS.length;
    // 成功率試算只取抽中的那一段。先抽完所有要害，再依原順序逐擊抽傷害。
    function baseFor(isCrit) {
      const pw = powerFor(isCrit), st = statsFor(isCrit), mu = multFor(isCrit);
      return { pw, st, mu, core: pw.p * st.A * 0.5 / st.D * mu.m };
    }
    const strikeBase = (core, i) => weightSum ? core * (move.strikePower[i] * rates.length / weightSum) : core;
    const damageAt = (base, r) => Math.min(DAMAGE_CAP, Math.floor(base * r));
    if (opts.sampleOnly) {
      const cache = [];
      function sample(rng, crits) {
        let damage = 0;
        for (let i = 0; i < hits; i++) {
          const crit = crits[i] ?? pCrit;
          const core = cache[crit] ??= baseFor(crit === 1).core;
          damage += damageAt(strikeBase(core, i), ROLLS[drawDamageIndex(rng, ROLLS.length)]);
        }
        return Math.round(damage);
      }
      const sampleTotal = zero ? 0 : sample(state, rates);
      if (!zero && state.peers) keepPeers(state, peer => {
        const dealt = Math.min(peer.hp[targetPos], sample(peer, peer.crits));
        peer.total += dealt;
        peer.hp[targetPos] -= dealt;
        return (peer.hp[targetPos] <= 0) === (sampleTotal >= e.hp);
      });
      return { zero, hits, strikeCrit, pCrit, sampleTotal };
    }
    function rollsFor(isCrit) {
      const { pw, st, mu, core } = baseFor(isCrit);
      const bases = rates.map((_, i) => strikeBase(core, i));
      const rows = bases.map(base => ROLLS.map(r => damageAt(base, r)));
      return { pw, st, mu, rows, capped: bases.some(base => Math.floor(base) > DAMAGE_CAP) };
    }

    const nc = rates.some(p => p < 1) ? rollsFor(false) : null;
    const cr = rates.some(p => p > 0) ? rollsFor(true) : null;
    // 固定沒擊中要害時，必定要害的那幾擊照算。期望值模式保留要害機率加權。
    const rows = rates.map((p, i) => {
      if (p >= 1 || (p > 0 && cfg.critAssume === 'hit')) return cr.rows[i];
      if (p <= 0 || cfg.critAssume === 'miss') return nc.rows[i];
      return cr.rows[i].map((v, j) => p * v + (1 - p) * nc.rows[i][j]);
    });
    const expected = cfg.critAssume === 'expected';
    const min = zero ? 0 : Math.round(total(rows, (row, i) => (expected && rates[i] < 1 ? nc.rows[i] : row)[0], minHits));
    const max = zero ? 0 : Math.round(total(rows, (row, i) => (expected && rates[i] > 0 ? cr.rows[i] : row).at(-1), maxHits));
    // 先加總各自的 11 段整數，再加權一次，避免逐段累加浮點誤差把 136.5 算成 136.499…。
    const avg = zero ? 0 : Math.round(expected && nc && cr ? total(rows, (_, i) => {
      const plain = rowSum(nc.rows[i]);
      return plain + rates[i] * (rowSum(cr.rows[i]) - plain);
    }) / ROLLS.length : average(rows));
    if (cfg.summary) return { zero, min, avg, pCrit, strikeCrit, hits,
      analysis: { per: rows[0], strikes: rows.length > 1 ? rows : null }, lines };
    const mean = rates.reduce((a, p, i) => a + p * (move.strikePower?.[i] ?? 1), 0) / (weightSum || rates.length);
    const show = cr && (mean >= 0.5 || cfg.critAssume === 'hit') && cfg.critAssume !== 'miss' ? cr : (nc || cr);
    const { pw, st, mu } = show, { b } = pw, bonus = b.numerator / b.denominator;
    L('威力加算區', b.parts.length ? b.parts.join('、') + `＝+${+bonus.toFixed(2)}%` : '無');
    if (pw.modParts.length) L('招式條件', pw.modParts.join('、'));
    L('最終威力', fmt(pw.p));
    // 卡片上的能力值＝遊戲隊伍裝備畫面（不含石盤和主題技能），這裡列出石盤能力格和加到這一招的每一個主題（全隊的，加上跟這一招同屬性的）
    const gridA = unit.flat[attackStat] - unit.formFlat[attackStat] - (state.theme?.all[attackStat] || 0);
    const themeParts = (state.theme?.active || []).filter(a => a.atk && (!a.type || a.type === fieldType)).map(a => `${a.tag} +${a.atk}`);
    const addParts = [gridA ? `石盤 +${gridA}` : '', themeParts.length ? `主題技能 ${themeParts.join('、')}` : ''].filter(Boolean);
    const stageText = (stage, resist) => stage ? `，${signed(stage)} 階${stage < 0 && resist ? `（下降抗性 ${resist}）` : ''}` : '';
    L('攻擊方', `${STAT_ZH[attackStat]} ${st.rawA}${addParts.length ? `（含${addParts.join('、')}）` : ''}${stageText(st.aStage, dropResist(unit, attackStat))} → ${st.A}`);
    L('防禦方', `${STAT_ZH[defStat]} ${e[defStat]}${stageText(st.dStage, e.mit[defStat])} → ${st.D}`);
    L('倍率', mu.parts.length ? mu.parts.join('、') + `＝×${+mu.m.toFixed(3)}` : '×1');
    if (show.capped) L('單發傷害上限', fmt(DAMAGE_CAP));
    if (hr[1] > 1) {
      const count = opts.strikeCount ? `本次 ${opts.strikeCount}` : `平均 ${nHits}`;
      L('連續攻擊', hr[0] === hr[1] ? `${hr[1]} 次` : `${count} 次（${hr[0]}～${hr[1]} 次隨機）`);
    }
    if (strikeCrit) L('各下要害機率', `${strikeCrit.map(pct).join('、')}（每打中一下要害率 +${critPerHit}${move.strikePower ? `；威力 ${move.strikePower.join('：')}` : ''}）`);
    const range = x => x && {
      min: Math.round(total(x.rows, row => row[0], minHits)),
      max: Math.round(total(x.rows, row => row.at(-1), maxHits)),
      avg: Math.round(average(x.rows)),
    };
    return {
      zero, min, max, avg, pCrit, ...(strikeCrit && { strikeCrit }), se, kind, hits,
      // 計算頁固定要害與命中結果，保留同一次算式取整後的單發亂數。
      ...((cfg.damageInsights || cfg.damageRoll === 'roll') && !zero && { analysis: {
        hp: e.hp, per: rows[0], ...(rows.length > 1 && { strikes: rows }), counts: hr, additive: b.parts, factors: mu.parts,
        power: pw.p, attack: st.A, defense: st.D, attackStat, defenseStat: defStat, multiplier: mu.m, bonus,
        // 符合這一招、但這次條件不成立的加成：{ name, bonus, need, cond }
        inactive: [...b.idle.map(([name, power, met, holder]) => idlePower(name, power, met, unit, holder)), ...pw.idleMods,
          ...statPassives.filter(p => !statBoosts.includes(p)).map(p => idleStat(p, p.statMultiplier.value, p.statMultiplier.cond)),
          ...(bare || unit.lastSurvivor ? [] : unit.passives.filter(p => p.lastSurvivorStatScale).map(p => idleStat(p, p.lastSurvivorStatScale, 'lastSurvivor')))],
      } }),
      lines, crit: range(cr), noCrit: range(nc),
      // 公式實際用的階段（和上面「攻擊方／防禦方」同一種情形）：要害或招式效果可能讓某些階段不算
      usedStages: { crit: show === cr, sk: attackStat, aStage: st.aStage, dk: defStat, dStage: st.dStage },
    };
  }

  // ───────────────────────── 時間 ─────────────────────────
  // 計量槽（全隊共用）每秒回復格數 = 0.1 + (3A + 2B + C) / 22500，A ≥ B ≥ C 是三對拍組「目前」的速度（含速度階段）。
  // 來源：日本 seppin 與台灣巴哈姆特小狐狸兩份獨立的逐格實測，誤差 < 0.2%。場地「計量槽加速」狀態 ×1.5。
  // 超級進化或型態變化後的能力值（不含之後才加的 flat）：倍率乘在「等級能力值＋潛力＋EX 體系＋裝備」上，石盤能力格、主題技能之後才加。
  // 依據：PoMaTools 拍組信息頁的 Mega 形態數值和 pasionavi 一致（生彩 Lv140 6★EX 攻擊 (356＋40)×1.2＝475），
  // PoMaTools 開 EX 體系是 523、點滿攻擊格是 515。遊戲內沒有實測過。
  // 型態變化（美極套裝大吾）的倍率跟超級進化在同一張遊戲表（MonsterVariation），乘的位置當作一樣，沒有實測過。
  function formStat(u, k) {
    const scale = (u.mega && u.pair.megaScale) || u.formScale;
    return scale ? Math.floor((u.base[k] + u.formFlat[k]) * scale[k] / 100) - u.formFlat[k] : u.base[k];
  }
  function survivorStat(u, stat, value) {
    if (stat === 'hp' || !u.lastSurvivor || u.ko) return value;
    const passive = u.passives.find(p => p.lastSurvivorStatScale);
    return passive ? value * passive.lastSurvivorStatScale : value;
  }
  // statMultiplier 的 stat 可以是一項或一串（「攻擊、…和速度會變成Ｎ倍」）
  const multiplies = (p, k) => p.statMultiplier && (Array.isArray(p.statMultiplier.stat) ? p.statMultiplier.stat.includes(k) : p.statMultiplier.stat === k);
  // 「…下降抗性Ｎ」：這項能力下降時少降 N × 10%；「麻痺抗性Ｎ」：麻痺的速度下降和行動失敗率少 N × 10%
  const dropResist = (u, stat) => Math.max(0, ...u.passives.map(p => p.dropResist?.[stat] || 0));
  const paralysisResist = u => Math.max(0, ...u.passives.map(p => p.paralysisResist || 0));
  // 能力階段之前的能力值。theme 是只在這一招加的主題技能；boosts 是條件成立的 statMultiplier 被動，沒給就不算被動的能力倍率
  function rawStat(u, stat, boosts, theme = 0) {
    let value = formStat(u, stat) + u.flat[stat] + theme;
    // teraScale 是被動技能「拍組太晶化中５種能力↑」的倍率：太晶化不改基礎能力值，乘在加總後的數值上（pasionavi：376 → 413.6）
    if (u.tera && u.pair.teraScale) value = value * u.pair.teraScale / 100;
    if (!boosts) return value;
    value = survivorStat(u, stat, value);
    for (const p of boosts) value = value * Math.round(p.statMultiplier.value * 100) / 100;
    return value;
  }
  function unitSpeed(state, u) {
    state.setup?.reads?.add('spe');
    // 「…時，速度會變成Ｎ倍」：和攻擊一樣乘在加總後的數值上、能力階段之前；速度只影響計量槽累積的速度
    const boosts = u.passives.filter(p => multiplies(p, 'spe') && checkCond(state, u, p.statMultiplier.cond, {}));
    let sp = Math.floor(rawStat(u, 'spe', boosts) * stageMult(u.stages.spe, dropResist(u, 'spe'), true));
    if (u.status.paralysis) sp = Math.floor(sp * Math.round(50 + 50 * paralysisResist(u)) / 100);
    return sp;
  }
  // 「不會解除自己的睡眠狀態」（permanentStatus）的解除不了
  function curable(u, ef, t) { return liveStatus(u, t).filter(k => (!ef.kinds || ef.kinds.includes(k)) && !u.passives.some(p => p.permanentStatus === k)); }
  const hasGaugeAccel = state => sideOn(state, 'gaugeAccel');
  const teamSpeed = state => state.units.filter(alive).map(u => unitSpeed(state, u));
  const barsPerSec = speeds => 0.1 + speeds.sort((a, b) => b - a).reduce((sum, s, i) => sum + [3, 2, 1][i] * s, 0) / 22500;
  function gaugeRate(state) {
    let rate = barsPerSec(teamSpeed(state));
    if (hasGaugeAccel(state)) rate *= 1.5;
    // 「…時招式計量槽加速Ｎ」：×[1 + Σ(N × 25%) ÷ 拍組數]
    const us = state.units.filter(alive);
    let n = 0;
    for (const u of us) for (const p of u.passives) for (const g of p.gaugeAccel || []) if (checkCond(state, u, g.cond, {})) n += g.n;
    if (n) rate *= 1 + n * 0.25 / us.length;
    // 我方畏縮／冰凍中的拍組會讓計量槽變慢（單一拍組實測 ×0.1，多拍組時依人數分攤；推測）
    const stuck = us.filter(u => liveStatus(u, state.t).some(k => k === 'flinch' || k === 'freeze')).length;
    if (stuck) rate *= 1 - 0.9 * stuck / us.length;
    return rate;
  }
  const secPerBar = state => state.cfg.secPerBar || 1 / gaugeRate(state);
  // 對手計量槽：跟我方同一條公式（還活著的對手速度 A≥B≥C），再乘上 datamine 的恢復速度 68.7%
  function foeSpeed(e, t) {
    let sp = Math.floor((e.spe || 0) * stageMult(e.stages.spe || 0, 0, true));
    if (liveStatus(e, t).includes('paralysis')) sp = Math.floor(sp / 2);
    return sp;
  }
  function foeGaugeRate(state) {
    const speeds = liveFoes(state).map(e => foeSpeed(e, state.t));
    return speeds.length ? state.cfg.foeGaugeRate * barsPerSec(speeds) : 0;
  }
  // 時間前進。對手計量槽在對手自己出招時不累積（小剛錄影擬合）
  function advanceTime(state, sec, fillGauge, isEnemy) {
    const foe = state.cfg.enemyMode === 'gauge' && !isEnemy;
    // 分成小段累積，場地效果（計量槽加速、領域等）中途結束時速度跟著改變
    while (sec > 1e-9) {
      const step = Math.min(sec, 0.5);
      if (fillGauge && state.gauge < state.gaugeMax) state.gauge = Math.min(state.gaugeMax, state.gauge + step / secPerBar(state));
      if (foe) state.foeGauge = Math.min(state.foeGaugeMax, state.foeGauge + step * foeGaugeRate(state));
      state.t += step; sec -= step;
      if (fillGauge) expireField(state);
    }
  }
  // 等待（等計量槽、畏縮中、或選擇等待）：依對手計量槽時，對手的計量槽夠了會先出招。回傳純等待的秒數
  // 每次最多前進 0.5 秒（和 advanceTime 的一小段一樣）就重算還要等多久，跟上等待中計量槽速度的變化（例如畏縮、冰凍結束）；
  // 速度只在每一段開頭重算，段中間變的最多差半段（近似；PoMaTools、PasioNavi 都沒有計量槽等待的模擬，0.5 秒是引擎自己選的精度）。
  // 等待中消耗改變（場地結束）也照重算後的消耗等。
  // 每一種等待都會結束（等計量槽時最多等到計量槽滿），10000 段（約 5000 秒）只是保險
  function waitFor(state, needFn) {
    let waited = 0;
    for (let guard = 0; guard < 10000; guard++) {
      const need = needFn();
      if (need <= 1e-9) break;
      const nx = state.cfg.enemyMode === 'gauge' ? foePeek(state) : null;
      const r = nx ? foeGaugeRate(state) : 0;
      const tf = r > 0 ? Math.max(0, (nx.cost - state.foeGauge) / r) : Infinity;
      const step = Math.min(need, 0.5);
      if (tf < need && tf <= step) { advanceTime(state, tf, true); waited += tf; foeGaugeTurn(state); continue; }
      advanceTime(state, step, true); waited += step;
    }
    return waited;
  }

  // ───────────────────────── 行動 ─────────────────────────
  /** action = { slot, kind:'move'|'sync'|'max'|'wait', moveId, target:'center'|'left'|'right', allyTarget, seconds } */
  function moveReplacementBlock(unit, move) {
    if (move.replaces && !unit.casts?.[move.replaces]) {
      const original = unit.moves.find(m => m.id === move.replaces);
      return `尚未開放（需先使出「${original.name}」）`;
    }
    if (move.replaces && usesLeft(unit, move) <= 0) return '這個招式的次數已經用完';
    if (unit.casts?.[move.id] && unit.moves.some(m => m.replaces === move.id)) return '這個招式已被替換';
    return '';
  }

  function moveRequirementBlock(state, unit, move, previewWarnings) {
    if (unit.chargingMove && unit.chargingMove !== move.id) return '等待攻擊中，請再次選擇同一招式';
    if (unit.protecting && unit.protecting !== move.id) return '防禦狀態中，無法做出其他行動（再次選擇同一招式解除）';
    if (move.lockedUntilOwnSync && !unit.open[move.id]) return '尚未開放（自己要先使出拍組招式）';
    if (move.requires && !(move.opensOnce && unit.open[move.id]) && !checkCond(state, unit, move.requires, {})) {
      const reason = `尚未開放（${move.requiresLabel}）`;
      if (!previewWarnings || move.group !== 'buddy') return reason;
      previewWarnings.push(reason + '，已按開放後計算傷害');
    }
    return '';
  }

  // 封印條件是「無」的招式：開放條件成立過一次，之後就一直開放。每次效果發揮後、每次行動開始時檢查
  function keepOpen(state) {
    for (const u of state.units) if (u) for (const m of u.moves) {
      if ((m.opensOnce && checkCond(state, u, m.requires, {})) || u.stages[m.opensOnceStatRaised] > 0) u.open[m.id] = true;
    }
  }

  // 封印中的招式要等甚麼才開放（requires 和 lockedUntilOwnSync 見 moveRequirementBlock）；已經開放是 ''
  function closedUntil(u, m) {
    const open = u.open[m.id];
    if (m.lockedUntilTeamSync && !open) return `我方隊伍使出１次拍組${m.lockedUntilTeamSync === 'max' ? '極巨化' : ''}招式時`;
    if (m.lockedUntilOwnMove && !open) return m.lockedUntilOwnMove === true ? '自己使出１次招式時' : m.requiresLabel;
    const stat = m.requiresRaisedStat || (open ? null : m.opensOnceStatRaised);
    // 防禦狀態中的解除不看這個封印條件，和次數一樣（遊戲裡防禦中被降防禦會怎樣沒有確認，這樣才不會卡住）
    return stat && u.stages[stat] <= 0 && u.protecting !== m.id ? `自己的${STAT_ZH[stat]}需要提升` : '';
  }

  function moveGaugeCost(state, unit, move) {
    if (unit.freeNext || unit.chargingMove === move.id || unit.protecting === move.id) return 0;
    // 「當場地為青草場地時，不會消耗招式計量槽」：freeIf 成立時這一招不耗計量槽
    if (move.freeIf && checkCond(state, unit, move.freeIf, {})) return 0;
    // 「使出寶可夢招式時，會減少使用…」：變化招式也算，道具類招式不算（小銀（冠軍）的「城都的熱情」在遊戲裡仍是 2 格）。
    // 負數是「使出攻擊招式時，會多使用…」：變化招式不算。拍組招式、極巨化招式不用計量槽，兩種都不算
    const cuts = n => kindOf(move) === 'move' && (n > 0 || move.cat !== 'status');
    const passiveCut = unit.passives.reduce((n, p) => n + (p.gaugeCostDown && cuts(p.gaugeCostDown) ? p.gaugeCostDown : 0), 0);
    // 「當場地為精神場地時，會減少使用２條招式計量槽」：gaugeCostDownIf 成立時少用 n 條
    const condCut = move.gaugeCostDownIf && checkCond(state, unit, move.gaugeCostDownIf.cond, {}) ? move.gaugeCostDownIf.n : 0;
    return Math.max(0, (move.gauge || 0) - (unit.mega ? move.megaGaugeReduction || 0 : 0) - passiveCut - condCut);
  }

  function spendUse(state, unit, move, ctx) {
    unit.uses[move.id] = move.spendsAllUses ? move.uses : (unit.uses[move.id] || 0) + 1;
    if (unit.uses[move.id] === move.uses && !unit.depleted.has(move.id)) {
      unit.depleted.add(move.id);
      fire(state, unit, 'firstDepleteMove', { ...ctx, move });
    }
  }

  function availableActions(state, slotIdx) {
    const u = state.units[slotIdx];
    if (!alive(u)) return [];
    const out = [];
    for (const baseMove of u.moves) {
      const m = moveInForm(u, baseMove);
      const left = usesLeft(u, m);
      const requirement = moveRequirementBlock(state, u, m);
      if (m.hideWhenUnavailable && requirement) continue;
      const closed = closedUntil(u, m);
      const why = moveReplacementBlock(u, m) || requirement || (left > 0 || u.protecting === m.id ? '' : '次數用完')
        || (closed && `尚未開放（${closed}）`);
      out.push({ kind: kindOf(m), move: m, ok: !why, why, usesLeft: left, cost: moveGaugeCost(state, u, m) });
    }
    if (u.sync) {
      const move = moveInForm(u, u.sync);
      const why = moveRequirementBlock(state, u, move) || (state.syncCd > 0 ? `拍組倒數還剩 ${state.syncCd}` : '');
      out.push({ kind: 'sync', move, ok: !why, why, cost: 0 });
    }
    if (u.max) for (const move of [u.max, ...u.otherMax]) out.push({ kind: 'max', move, ok: !u.maxUsed, why: u.maxUsed ? '這對拍組本場已極巨化' : '', cost: 0 });
    return out;
  }

  function targetsAllByPassive(unit, move) {
    return unit.passives.some(p => p.targetsAllScope && scopeMatches(p.targetsAllScope, kindOf(move)));
  }

  // 這一招打不打對手全體
  const hitsAll = (unit, move) => move.target === 'oppAll' || (move.group === 'max' && unit.passives.some(p => p.maxTargetsAll))
      // 「招式的對象會變成全體」的被動：原本以１隻對手為對象的招式（含變化招式）改成全體，威力不分攤（act 的 nTargets 只看招式原本的目標）
      || (move.target === 'opp1' && targetsAllByPassive(unit, move))
      // 6★EX 攻擊型：拍組招式攻擊對手全體，威力不會降低（拍組招式本來就沒有多目標減傷）
      || (move.group === 'sync' && (hasExRole(unit, 'strikeP') || hasExRole(unit, 'strikeS')));
  function targetsOf(state, move, action, unit) {
    const live = ['center', 'left', 'right'].filter(p => !state.enemies[p].ko);
    if (!live.length) return [];
    if (hitsAll(unit, move)) return live;
    return move.target === 'opp1' ? [live.includes(action.target) ? action.target : live[0]] : [];
  }

  // 「瀕死時爆炸」使出的大爆炸（遊戲表 Move 153；沒有拍組直接帶這一招，所以放在引擎裡）
  const EXPLOSION = { id: 153, name: '大爆炸', group: 'move', type: 'normal', cat: 'phys', power: 350, acc: 100, target: 'oppAll' };

  // 揮指（118）和妙技・揮指（6053）會使出的招式。清單依 Serebii，屬性、威力、命中率、對象依遊戲表 Move，追加效果依招式說明
  const drop = (stat, chance) => [{ op: 'stat', who: 'hitTargets', stat, n: -1, chance }];
  const inflict = (kind, chance = 1) => [{ op: 'status', who: 'hitTargets', kind, chance }];
  const METRONOME = {
    118: [
      { name: '暴風雪', type: 'ice', cat: 'spec', power: 126, acc: 70, target: 'oppAll', sureHitIf: { k: 'weather', key: 'hail' }, onHit: inflict('freeze', 0.1) },
      { name: '蟲鳴', type: 'bug', cat: 'spec', power: 99, acc: 100, target: 'opp1', onHit: drop('spd', 0.1) },
      { name: '惡之波動', type: 'dark', cat: 'spec', power: 95, acc: 100, target: 'opp1', onHit: inflict('flinch', 0.2) },
      { name: '龍之波動', type: 'dragon', cat: 'spec', power: 100, acc: 100, target: 'opp1' },
      { name: '啄鑽', type: 'flying', cat: 'phys', power: 100, acc: 100, target: 'opp1' },
      { name: '地震', type: 'ground', cat: 'phys', power: 100, acc: 100, target: 'oppAll' },
      { name: '大字爆炎', type: 'fire', cat: 'spec', power: 116, acc: 85, target: 'opp1', onHit: inflict('burn', 0.1) },
      { name: '地裂', cat: 'status' },   // 最大ＨＰ的１００％傷害，有「特定情況」的例外：不計算
      { name: '真氣彈', type: 'fighting', cat: 'spec', power: 142, acc: 70, target: 'opp1', onHit: drop('spd', 0.1) },
      { name: '鐵尾', type: 'steel', cat: 'phys', power: 132, acc: 75, target: 'opp1', onHit: drop('def', 0.3) },
      { name: '嬉鬧', type: 'fairy', cat: 'phys', power: 111, acc: 90, target: 'opp1', onHit: drop('atk', 0.1) },
      { name: '強力鞭打', type: 'grass', cat: 'phys', power: 118, acc: 85, target: 'opp1' },
      { name: '精神強念', type: 'psychic', cat: 'spec', power: 99, acc: 100, target: 'opp1', onHit: drop('spd', 0.1) },
      { name: '岩崩', type: 'rock', cat: 'phys', power: 105, acc: 90, target: 'oppAll', onHit: inflict('flinch', 0.3) },
      { name: '暗影球', type: 'ghost', cat: 'spec', power: 99, acc: 100, target: 'opp1', onHit: drop('spd', 0.2) },
      { name: '污泥炸彈', type: 'poison', cat: 'spec', power: 92, acc: 100, target: 'opp1', onHit: inflict('poison', 0.3) },
      { name: '衝浪', type: 'water', cat: 'spec', power: 100, acc: 100, target: 'oppAll' },
      { name: '打雷', type: 'electric', cat: 'spec', power: 124, acc: 70, target: 'opp1', sureHitIf: { k: 'weather', key: 'rain' }, onHit: inflict('paralysis', 0.3) },
      { name: '三重攻擊', type: 'normal', cat: 'spec', power: 117, acc: 100, target: 'opp1', onHit: [{ op: 'status', who: 'hitTargets', randomKind: ['burn', 'paralysis', 'freeze'], chance: 0.2 }] },
    ],
    // 只有望羅有這一招：「深受刺激的好奇心」把一般屬性的終極衝擊和破壞光線變成妖精屬性
    6053: [
      { name: '爆炸烈焰', type: 'fire', cat: 'spec', power: 178, acc: 90, target: 'opp1' },
      { name: '爆裂拳', type: 'fighting', cat: 'phys', power: 198, acc: 50, target: 'opp1', onHit: inflict('confusion') },
      { name: '瘋狂植物', type: 'grass', cat: 'spec', power: 178, acc: 90, target: 'opp1' },
      { name: '終極衝擊', type: 'fairy', cat: 'phys', power: 223, acc: 90, target: 'opp1' },
      { name: '垃圾射擊', type: 'poison', cat: 'phys', power: 194, acc: 80, target: 'opp1', onHit: inflict('poison', 0.3) },
      { name: '加農水炮', type: 'water', cat: 'spec', power: 178, acc: 90, target: 'opp1' },
      { name: '破壞光線', type: 'fairy', cat: 'spec', power: 223, acc: 90, target: 'opp1' },
      { name: '煉獄', type: 'fire', cat: 'spec', power: 183, acc: 50, target: 'opp1', onHit: inflict('burn') },
      { name: '超級角擊', type: 'bug', cat: 'phys', power: 189, acc: 85, target: 'opp1' },
      { name: '電磁炮', type: 'electric', cat: 'spec', power: 183, acc: 50, target: 'opp1', onHit: inflict('paralysis') },
    ],
  };

  // 揮指這次使出的招式，沒有抽就回傳 null。編號留著揮指的：石盤「揮指：效果絕佳時威力提升５」也算在抽到的招式上
  function drawMove(state, u, move, action) {
    const list = METRONOME[move.id], how = state.cfg.randomAssume;
    if (!list) return null;
    if (how === 'skip') { note(state, `${move.name}：隨機使出一種招式，假設沒有造成傷害`); return null; }
    const moves = list.map(m => ({ ...move, ...m }));
    const damage = m => {
      const tg = m.cat === 'status' ? [] : targetsOf(state, m, action, u);
      return tg.reduce((sum, pos) => sum + calcDamage(state, u, m, pos, { nTargets: m.target === 'oppAll' ? tg.length : 1 }).avg, 0);
    };
    let pick, why = '擲骰抽到';
    if (how === 'roll') pick = moves[randomIndex(state, moves.length)];
    else {
      const [top, most] = moves.map(m => [m, damage(m)]).reduce((a, b) => (b[1] > a[1] ? b : a));
      // 每一招都是 0（例如道館規則擋下）：分不出哪一招有利，不要多送追加效果
      pick = most > 0 ? top : moves.find(m => m.cat !== 'status' && !m.onHit);
      why = most > 0 ? '當作抽到傷害最高的' : '每一招都沒有傷害，當作抽到沒有追加效果的';
    }
    note(state, `${move.name}隨機抽選，${why}「${pick.name}」（共 ${list.length} 種）${pick.cat === 'status' ? '，傷害未模擬' : ''}`);
    return pick.cat === 'status' ? null : pick;
  }

  function foeDown(state, e) {
    e.hp = 0; e.ko = true;
    state.foesDown = (state.foesDown || 0) + 1;
    note(state, `${e.mon}倒下了`);
  }
  // 計算頁手動設的「已倒下」（劇毒等持續傷害打倒的）：不是我方招式打倒的，所以沒有「打倒對手時」的效果
  function dropFoe(state, pos) {
    foeDown(state, state.enemies[pos]);
    foesFainted(state);
  }

  // 打一隻對手：算傷害、扣 HP、記進這次行動的結果
  function strikeFoe(state, res, u, move, pos, opts) {
    // 被動的追加傷害、反擊、招式讓自己瀕死時的大爆炸另外記，計算頁才不會蓋掉招式本身打同一隻的結果
    const extra = opts.counter || opts.extraDamage || opts.aside;
    if (extra || move === EXPLOSION) separate(state);
    if (state.cfg.trialOnly) opts.sampleOnly = true;
    const d = calcDamage(state, u, move, pos, opts);
    const e = state.enemies[pos];
    let damage = d.sampleTotal ?? (state.cfg.damageRoll === 'min' ? d.min : d.avg);
    if (!opts.sampleOnly && !d.zero && state.cfg.damageRoll === 'roll') {
      const { per, strikes } = d.analysis;
      d.sample = Array.from({ length: d.hits }, (_, i) => {
        const row = strikes ? strikes[i] : per;
        return row[drawDamageIndex(state, row.length)];
      });
      damage = Math.round(d.sample.reduce((sum, x) => sum + x, 0));
      const parts = d.hits > 1 && d.sample.every(Number.isInteger) ? d.sample.map(fmt).join(' ＋ ') + ' ＝ ' : '';
      d.lines.push(['本次傷害', parts + fmt(damage)]);
    }
    const dealt = Math.min(e.hp, damage);
    if (extra) (res.extra ||= []).push({ pos, mon: e.mon, name: opts.counter ? `${move.name}（反擊）` : move.name, ...(opts.counter ? { slot: u.idx, moveId: move.id } : {}), d, dealt, overkill: damage - dealt });
    else res.hits.push({ pos, mon: e.mon, d, dealt, overkill: damage - dealt });
    if (!d.zero) {
      e.hp -= dealt; res.dmg += dealt;
      if (e.hp <= 0 && state.cfg.foesStand) e.hp = 1;   // 計算頁的「溢出前傷害」：對手不會倒下，後面的行動才打得到
      else if (e.hp <= 0) foeDown(state, e);
    }
    return d;
  }

  function act(state, action, capture = true) {
    const res = performAction(state, action);
    if (capture) res.after = snapshot(state);
    return res;
  }

  // 行動到這裡為止：記下時間、事件和這段期間對手的出招
  function finish(state, res) {
    res.t1 = state.t; res.events = state.events; res.foeActs = state.foeActs.slice();
    return res;
  }
  // 不能行動：只留下原因
  function refuse(state, res, reason) {
    res.warn.push(reason);
    res.t1 = state.t; res.events = [];
    return res;
  }
  // 打中之後用掉這一種下次威力增強，回傳用掉的階數
  function spendBoost(state, u, cat) {
    const n = u.upNext[cat] || 0;
    if (n) { note(state, `${u.name}下次${CAT_ZH[cat]}招式威力增強 ${n} 階用掉`); u.upNext[cat] = 0; }
    return n;
  }
  function spendSeNext(state, u) {
    if (u.seNext) { u.seNext = false; note(state, `${u.name}下次效果絕佳威力提升用掉`); }
  }
  // 要害機率 p 的這一下，「擊中要害時」的效果算不算
  const critLands = (cfg, p) => p >= 1 || (p > 0 && (cfg.critAssume === 'hit' || (cfg.critAssume === 'expected' && p >= 0.5)));
  function attackLanded(state, u, ctx) {
    fire(state, u, 'afterAttackHit', { ...ctx, notFirst: u.firstAttackHitDone });
    u.firstAttackHitDone = true;
    fireAll(state, 'teamAttackHit', ctx);
  }

  function performAction(state, action) {
    state.events = [];
    state.foeActs = [];
    state.anim = null;
    keepOpen(state);
    const cfg = state.cfg, u = state.units[action.slot];
    const res = { action, t0: state.t, waits: 0, hits: [], dmg: 0, warn: [], events: null, mega: !!u?.mega, tera: !!u?.tera };
    state.curRes = res;   // 對手出招時的反擊傷害記在這一筆（計算頁的對手行動，或我方等計量槽時對手先出招）
    // 計算頁的「對手行動」：對手用指定的招式打 slot，不花時間和計量槽
    if (action.kind === 'foe') {
      const e = state.enemies[action.foe];
      if (e.ko) res.warn.push(`${e.mon}不在場上，不能行動`);
      else foeMove(state, action.foe, e, action);
      return finish(state, res);
    }
    if (action.kind === 'faint' || u?.ko) {
      if (action.kind === 'faint') faintAllies(state, [action.slot], res);
      else res.warn.push('瀕死的拍組無法行動或成為目標');
      return finish(state, res);
    }
    if (action.kind === 'wait') {
      const end = state.t + (action.seconds || 1);
      waitFor(state, () => end - state.t);
      expireUs(state);
      return finish(state, res);
    }
    if (!u) return refuse(state, res, '這個位置沒有拍組');
    let move;
    if (action.kind === 'sync') move = u.sync;
    else if (action.kind === 'max') move = u.otherMax.find(m => m.id === action.moveId) || u.max;   // 沒指定或不是其他極巨化招式：用 max
    else move = u.moves.find(m => m.id === action.moveId || m.overrideIf?.set.id === action.moveId);   // 會換招的欄位，用哪一招的編號都可以；實際使出的看當下的樣子
    move = moveInForm(u, move);
    // overrideIf 在選招時決定：同一個動作裡途中才成立的（第一次拍組招式之前的超級進化）不換這一招，算傷害時也不再換
    if (move?.overrideIf) move = { ...move, overrideIf: null };
    if (!move) return refuse(state, res, '找不到這個招式');
    const previewWarnings = cfg.previewBuddyMoves ? res.warn : null;
    const blocked = move.target === 'ally1' && state.units[action.allyTarget]?.ko
      ? '所選的隊友已瀕死' : moveReplacementBlock(u, move) || moveRequirementBlock(state, u, move, previewWarnings);
    if (blocked) {
      res.unusable = true;
      return refuse(state, res, blocked);
    }
    const openAtStart = !moveRequirementBlock(state, u, move);   // 等待之後再檢查一次
    const kind = kindOf(move), syncLike = kind === 'sync' || kind === 'max';
    const charging = (move.charges || move.chargeUnless) && !u.chargingMove && !(move.chargeUnless && checkCond(state, u, move.chargeUnless, {}));
    res.move = move; res.kind = kind;
    // 超級進化：在第一次拍組招式之前自動發生，這次拍組招式就吃得到超級進化的能力值
    state.anim = { parts: {}, passives: new Set() };
    const megaNow = kind === 'sync' && u.pair.megaScale && !u.mega;
    if (megaNow) { u.mega = true; note(state, `${u.name}超級進化`); addAnim(state, 'mega'); }
    // beforeSync（小春（2026）的「首次使出拍組招式時拍組太晶化」）：也在拍組招式打出去之前發生。
    // 遊戲畫面裡對手還沒受傷，太晶化和「拍組太晶化中５種能力↑」的被動就跳出來了。
    if (kind === 'sync') fire(state, u, 'beforeSync', { actor: u, kind, move, notFirst: u.firstSyncDone });
    // beforeMove（「在使出水屬性的招式前，會讓自己的拍組招式和部分被動技能變化」）：這一招就照變化後的被動算
    if (kind === 'move') fire(state, u, 'beforeMove', { actor: u, kind, move });
    const hpPct = u.hpPct;
    // 這一招打出去當下的樣子（拍組招式打完才太晶化的，這一招不算）
    res.mega = !!u.mega; res.tera = !!u.tera;

    // 我方畏縮／冰凍：等到解除才能行動
    expireUs(state);
    const stuck = liveStatus(u, state.t).filter(k => k === 'flinch' || (k === 'freeze' && !move.thawsUser));
    if (stuck.length) {
      const until = Math.max(...stuck.map(k => u.status[k].until));
      res.warn.push(`${u.name}${zhList(STATUS_ZH, stuck)}中，等 ${(until - state.t).toFixed(1)} 秒才能行動`);
      waitFor(state, () => until - state.t);
      expireUs(state);
    }
    // 會解除冰凍的招式：和原本一樣，等計量槽的期間就當作已經解除（計量槽照常累積；近似處理，遊戲裡的時序沒有確認）；
    // 又被封印而沒使出時恢復冰凍
    const thawed = move.thawsUser && u.status.freeze;
    if (thawed) delete u.status.freeze;
    // 防禦狀態可能在上面等畏縮的期間被對手打掉：等完再看是不是解除
    const releasingProtect = u.protecting === move.id;
    // 可用性
    if (kind === 'sync' && state.syncCd > 0) {
      const cut = state.syncCdUpTo;
      res.warn.push(`拍組倒數還剩 ${state.syncCd}，` + (cut?.n >= state.syncCd ? `但「${cut.name}」會再減少 0～${cut.n}（未模擬），不一定能使出拍組招式` : '這時還不能使出拍組招式'));
    }
    if (kind === 'max' && u.maxUsed) res.warn.push('這對拍組本場已經極巨化過了');
    if (usesLeft(u, move) <= 0 && !releasingProtect) res.warn.push('這個招式的次數已經用完');
    const closed = closedUntil(u, move);
    if (closed) res.warn.push(`這個招式還沒開放（${closed}）`);
    res.unusable = res.warn.length > 0;   // 到這裡的警告都是現在還不能使出；傷害照算

    // 計量槽：等到夠用再出招
    let cost = moveGaugeCost(state, u, move);
    if (cost > state.gaugeMax) { res.warn.push(`計量槽上限 ${state.gaugeMax} 格，放不出需要 ${cost} 格的招式`); res.unusable = true; }
    if (cost > state.gauge) {
      // 等計量槽期間，對手的計量槽夠了會先出招（對手出招時間不算在「等待」裡）；被打到而變成消耗０狀態時不用再等。
      // 消耗超過計量槽上限時只等到計量槽滿（上面已經加了警告），不會一直等下去；這是讓模擬能繼續的處理，遊戲實際行為沒有確認
      res.waits = waitFor(state, () => (Math.min(cost = moveGaugeCost(state, u, move), state.gaugeMax) - state.gauge) * secPerBar(state));
    }
    // 等待（畏縮、冰凍、計量槽）的期間開放條件不再成立，例如最後一個天氣、場地或領域結束了：招式又被封印，不使出
    // （計算頁的拍組招式照算，和一開始就沒開放的一樣只加警告）
    if (openAtStart && state.t > res.t0 && moveRequirementBlock(state, u, move, previewWarnings)) {
      if (thawed) u.status.freeze = thawed;
      res.warn.push(`等待的期間開放條件（${move.requiresLabel}）不再成立，${move.name}又被封印，沒有使出`);
      return finish(state, res);
    }
    if (thawed) note(state, `${u.name}的${STATUS_ZH.freeze}解除了`);
    // 出招那一刻的狀態：等待中才陷入的麻痺、混亂也算，等待中結束的不算
    const statusNow = liveStatus(u, state.t);
    if (statusNow.includes('paralysis') && !syncLike) res.warn.push(`${u.name}麻痺中：有 ${Math.round(250 * (1 - paralysisResist(u))) / 10}% 機率行動失敗（模擬當作成功）`);
    const confused = kind === 'move' && move.cat !== 'status' && statusNow.includes('confusion') && u.status.confusion;
    if (confused) res.warn.push(`${u.name}混亂中：有機率攻擊自己（模擬當作成功）`);
    const form = u.form;   // 等待的期間被打到，可能換了型態
    // 這一次本來就不用計量槽的（解除等待、防禦狀態）也會用掉，是推測
    if (u.freeNext && move.gauge) { u.freeNext = false; note(state, `${u.name}下次計量槽消耗０狀態被用掉`); }
    expireField(state);
    expireStatus(state);
    const gaugeBars = Math.floor(state.gauge);   // 選擇招式時的計量槽格數（「威力隨招式計量槽提升」看這個）
    const spentGauge = move.variableGauge ? Math.min(move.variableGauge, Math.max(0, Math.floor(state.gauge - cost))) : 0;
    state.gauge = Math.max(0, state.gauge - cost - spentGauge);

    // 等待攻擊和只解除防禦的那一次沒有傷害，也不減拍組倒數、不算「招式後」。
    // 防禦狀態（碉堡、廣域防守）：再次使用同一招只解除，不耗計量槽和次數，也沒有其他效果（次數照 PasioNavi 在進入時算）
    // releaseAttacks（絕冰雪崩）：解除並攻擊，照一般招式打，只是不再扣次數、不減拍組倒數（照 PasioNavi）
    if (u.chargingMove === move.id) u.chargingMove = null;
    if (charging || (releasingProtect && !move.releaseAttacks)) {
      if (charging) {
        u.chargingMove = move.id;
        note(state, `${u.name}進入等待攻擊狀態`);
        // 「變成等待攻擊狀態時…」：招式自己的效果（onCharge），和「變成等待出招狀態或等待攻擊狀態時」的被動（charge）
        const chargeCtx = { actor: u, kind, move, form, hpPct, target: action.target, hitTargets: [], hit: false };
        applyEffects(state, u, move.onCharge, chargeCtx);
        fire(state, u, 'charge', chargeCtx);
        if (confused) confused.acts--;
      } else {
        u.protecting = null;
        note(state, `${u.name}解除了防禦狀態`);
      }
      countRestrained(state, u);   // 這一次也是使出寶可夢招式：算禁止替換的次數（沒有在遊戲裡確認）
      advanceTime(state, animFor(state, u, move).sec, true);
      res[charging ? 'charging' : 'protectReleased'] = true;
      res.foeActs = state.foeActs.slice();
      res.t1 = state.t;
      res.events = state.events;
      return res;
    }
    if (releasingProtect) { u.protecting = null; note(state, `${u.name}解除防禦狀態並攻擊`); }
    else if (move.protect) { u.protecting = move.id; note(state, `${u.name}進入防禦狀態`); }
    const protectEntry = !!move.protect && !releasingProtect && move.cat !== 'status';   // 攻擊招式進入防禦狀態的那一次不打對手
    if (protectEntry) res.protectEntry = true;   // 計算頁、裝備比較頁：這一筆不攻擊，再選一次才會攻擊
    // 拍組招式：倒數先回到起始值（遊戲畫面上，打中的時候倒數已經重設），6★EX 場地型再設定和拍組招式同屬性的場地效果（只有第一次，持續時間較長）。
    // 所以設定場地效果引發的被動都在傷害之前發揮，減少的是重設之後的倒數（順序照 PasioNavi）
    if (kind === 'sync') {
      state.syncCd = cfg.syncCdStart;
      delete state.syncCdUpTo;
      note(state, `拍組倒數回到 ${cfg.syncCdStart}`);
      if (!u.firstSyncDone && hasExRole(u, 'field') && move.type) fieldRoleEffect(state, u, move.type);
    }

    // 傷害
    const used = move, drawn = drawMove(state, u, move, action);
    if (drawn) move = drawn;
    const tg = protectEntry ? [] : targetsOf(state, move, action, u);
    // 選定的目標（全體招式也是，條件和「對手」單體效果都看它）；選的已經倒下就用第一個打得到的
    const target = tg.includes(action.target) ? action.target : tg[0] || action.target;
    res.target = tg.length ? target : null;   // 實際打的那一隻（計算頁：和選的不同時要說出來）
    move = moveAgainst(u, move, state.enemies[target]);
    const n = tg.length;
    const isAttack = move.cat === 'phys' || move.cat === 'spec';
    // 無法閃避的對手必定命中：每個對象分開看（全體招式只有其他對手沒命中），照 PasioNavi
    const noEvade = p => liveStates(state.enemies[p], state.t).includes('noEvade');
    // 命中率＝招式的命中 × 自己的命中率階段 ÷ 對象的閃避率階段（照 PasioNavi，兩邊用同一張倍率表）；無法閃避的對手不算。
    // 「異常狀態命中率提升Ｎ」（accMultiplier）只乘讓對手陷入異常狀態的變化招式，石盤格只乘它綁定的那一招。
    // 好幾個時把增加的部分相加，先乘在招式的命中上，以 100% 為上限，才算兩邊的階段：這個算法照 PasioNavi，還沒在遊戲裡確認。它另外設的最低 50%、最高 2 倍標了未檢證，沒有加。
    let odds = null;   // 對閃避率階段 eva 的命中率；一定命中的是 null
    if ((isAttack || n) && kind === 'move' && move.acc && !sureHitNow(state, u, move)) {
      const rate = s => (s >= 0 ? (6 + s) / 6 : 6 / (6 - s));
      const ailing = !isAttack && [...(move.onUse || []), ...(move.onHit || [])].some(ef => ef.op === 'status' && ABNORMAL.includes(ef.kind));
      const accUp = u.passives.reduce((sum, p) => sum + (ailing && p.accMultiplier && boundTo(p, move) ? p.accMultiplier - 1 : 0), 1);
      const own = rate(u.stages.acc), ownAcc = own < 1 ? 1 - (1 - own) * (1 - 0.1 * dropResist(u, 'acc')) : own;
      odds = eva => Math.min(100, Math.round(Math.min(100, move.acc * accUp) * ownAcc / rate(eva || 0)));
    }
    // 指定沒命中（action.miss）：只有不是必中的寶可夢招式會沒命中，拍組招式和極巨化招式一定命中
    const canMiss = !!action.miss && n > 0 && !!odds;
    // 照機率抽（missAssume 是 'roll'，只有計算頁的擊倒成功率會設）：每個對象各抽一次。一定命中的也抽，換了配置後面抽到的數字才會一樣
    const rollMiss = cfg.missAssume === 'roll';
    const aimed = tg.filter(p => {   // 有命中的對手
      if (!rollMiss) return !canMiss || noEvade(p);
      const accuracy = odds && !noEvade(p) ? odds(state.enemies[p].stages.eva) : 100;
      const lands = state.damageRng() * 100 < accuracy;
      if (state.peers) keepPeers(state, peer => (peer.damageRng() * 100 < accuracy) === lands);
      return lands;
    });
    const missed = n > 0 && !aimed.length;   // 整招都沒命中
    // 「當對手未陷入…時，則會失敗」（failsUnless，變化招式）：打到的對手逐隻看，一隻都不符合就是招式失敗。
    // 失敗的招式沒有效果，也不算招式成功；計量槽、次數、拍組倒數照算。只有部分對手符合時算成功（沒有資料，是推測）
    const reached = move.failsUnless ? matchingHits(state, u, move.failsUnless, { hitTargets: aimed, move }) : aimed;
    const failed = aimed.length > 0 && !reached.length;
    if (failed) res.warn.push(`${move.name}失敗（${move.failsLabel}）`);
    res.missed = aimed.length < n;   // 有對手真的沒被打中（變化招式沒有 hits，計算頁的標籤看這個）
    if (canMiss && !rollMiss && tg.some(noEvade)) res.warn.push(`${tg.filter(noEvade).map(p => state.enemies[p].mon).join('、')}無法閃避：「沒命中」對它不算，照樣命中`);
    // 指定沒命中時也記下來（res.acc，全體招式各對象不同時是最低的，最高的在 res.accMax），計算頁要寫在「沒命中」旁邊
    if (odds) {
      const all = n ? tg.filter(p => !noEvade(p)).map(p => odds(state.enemies[p].stages.eva)) : [odds(0)];
      const acc = Math.min(...all), accMax = Math.max(...all);
      if (acc < 100) {
        Object.assign(res, { acc, accMax });
        if (!missed) res.warn.push(`命中率約 ${acc < accMax ? `${acc}–${accMax}` : acc}%（模擬當作命中）`);
      }
    }
    // 「…後攻擊」：這些效果在傷害之前發揮（奪走對手提高的能力後攻擊），沒命中的對手不算
    if (move.beforeHit) applyEffects(state, u, move.beforeHit, { actor: u, kind, move, form, hpPct, target, hitTargets: aimed, hit: !missed, missed });
    // 傷害當下的樣子（等計量槽時對手出招、beforeHit、拍組招式之前設的場地效果都可能改過），計算頁的「出招前」照這個列
    if (!cfg.summary) res.stagesAtHit = stagesNow(state, u);
    // 「有Ｎ％的機率還會再發揮下列所有效果」（chanceBonus）：每次使出只判定一次，威力倍率和 onHit 一起發生或一起不發生
    let bonusHit = false;
    if (move.chanceBonus && isAttack && n && !missed) {
      const { chance } = move.chanceBonus;
      bonusHit = chanceHappens(state, chance);
      const outcome = cfg.chanceAssume === 'roll' ? rolledZh(bonusHit) : bonusHit ? '' : '假設沒有發生';
      if (outcome) note(state, `${move.name}的 ${pct(chance)} 機率追加效果，${outcome}`);
    }
    // 次數由整招決定，傷害則在 strikeFoe 內對各目標的每一擊分別抽取。
    let strikeCount;
    if (isAttack && n && !missed && move.hitRange && cfg.damageRoll === 'roll') {
      const [low, high] = hitRange(state, u, move);
      if (low !== high) separate(state);
      strikeCount = low === high ? low : low + drawDamageIndex(state, high - low + 1);
    }
    if (state.peers) for (const peer of state.peers) peer.crit = false;
    let critHappened = false, anyHit = false, kos = 0, landedHits = 0;
    if (isAttack && n) {
      const nTargets = move.target === 'oppAll' || (kind === 'max' && u.passives.some(p => p.maxTargetsAll)) ? n : 1;
      const maxNoSpread = kind === 'max' && u.passives.some(p => p.maxHitsAllNoSpread);
      for (const pos of tg) {
        const e = state.enemies[pos];
        if (!aimed.includes(pos)) { res.hits.push({ pos, mon: e.mon, d: { zero: '沒命中', avg: 0, min: 0, max: 0, pCrit: 0, lines: [] }, dealt: 0, overkill: 0 }); continue; }
        const d = strikeFoe(state, res, u, move, pos, { target, nTargets, maxNoSpread, spentGauge, gaugeBars, chanceBonus: bonusHit, strikeCount });
        if (!d.zero) anyHit = true;
        if (!d.zero || cfg.zeroDamageHit) landedHits += d.hits;
        if (e.ko) kos++;
        const rates = d.strikeCrit || [d.pCrit];   // 有一下是要害就算擊中要害
        if (rates.some(p => critLands(cfg, p))) critHappened = true;
        if (rates.some(p => p > 0 && p < 1)) res.warn.push(`對${e.mon}的要害機率 ${rates.map(pct).join('、')}（傷害用${cfg.critAssume === 'expected' ? '期望值' : cfg.critAssume === 'hit' ? '擊中' : '未擊中'}）`);
      }
    }
    // 「攻擊成功」：有打到目標；依設定決定被規則變成 0 傷害算不算
    const landed = cfg.zeroDamageHit ? isAttack && aimed.length > 0 : anyHit;
    if (state.peers && landed && move.onCrit) keepPeers(state, peer => peer.crit === critHappened);
    res.time = state.t;
    // 消耗下次類狀態
    const spentBoost = landed && kind === 'move' ? spendBoost(state, u, move.cat) : 0;
    if (landed && kind === 'sync') spendBoost(state, u, 'sync');
    if (landed) u.critNext = false;
    if (kind === 'move' && n && u.sureNext) { u.sureNext = false; note(state, `${u.name}下次必中用掉`); }   // 只有以對手為對象的寶可夢招式用掉，照 PasioNavi
    if (landed && tg.some(p => state.enemies[p].weak === move.type)) spendSeNext(state, u);

    // 招式效果。missed：沒命中或失敗（onMiss 和 res.missed 只看沒命中）
    const notFirst = !!u.firstHitDone[move.id];
    const ctx = { res, actor: u, kind, move, form, hpPct, spentGauge, spentBoost, strikeCount, target, moveTargets: tg, hitTargets: isAttack && !landed ? [] : reached, hit: isAttack ? landed : !missed && !failed, missed: missed || failed, superEffective: landed && aimed.some(p => state.enemies[p].weak === move.type), crit: critHappened && landed, allyTarget: action.allyTarget, notFirst, notFirstMoveUse: notFirst };
    const restores = move.restoreUseIf && ctx.hit && checkCond(state, u, move.restoreUseIf, ctx);   // 看招式效果發揮之前的樣子（木子果會被這一招用掉）
    if (!failed) applyEffects(state, u, move.onUse, ctx);
    // 攻擊招式要打中；變化招式只要沒失敗、沒被標記沒命中就算（和 ctx.hit 相同）
    if (ctx.hit) applyEffects(state, u, move.onHit, ctx);
    if (missed) applyEffects(state, u, move.onMiss, ctx);
    if (bonusHit && ctx.hit) applyEffects(state, u, move.chanceBonus.onHit, ctx);
    if (confused) confused.acts--;   // 這一次行動還在混亂中，打完才扣
    if (move.onFirstHit && landed && !notFirst) {
      const limit = move.onFirstHit.find(ef => ef.syncCdUpTo)?.syncCdUpTo;
      if (limit) res.syncCutMax = limit;
      const cut = action.syncCut, chosen = Number.isInteger(cut) && cut >= 0 && cut <= limit;
      applyEffects(state, u, move.onFirstHit.map(ef => chosen && ef.syncCdUpTo ? { op: 'syncCd', n: -cut } : ef), ctx);
    }
    if (ctx.crit) applyEffects(state, u, move.onCrit, ctx);
    if (ctx.hit) u.firstHitDone[move.id] = true;
    // 上一次寶可夢招式的結果（跺腳的「上次使出的招式失敗時」、千重濤的「連續成功時」）；拍組招式、訓練家招式、道具不算也不中斷
    if (kind === 'move') {
      const ok = protectEntry || ctx.hit, prev = u.lastMove;
      u.lastMove = { id: move.id, failed: !ok, streak: ok ? (prev?.id === move.id ? prev.streak : 0) + 1 : 0 };
    }
    if (move.uses && !releasingProtect) {
      spendUse(state, u, move, ctx);
      if (restores) applyEffects(state, u, [{ op: 'restoreUse', moveId: move.id }], ctx);
    }
    u.casts ||= {}; u.casts[move.id] = (u.casts[move.id] || 0) + 1;
    if (move.resetsCast != null) {   // 「在使出招式後，威力會恢復原狀」：記下那一招現在的次數，cast 條件從這裡重新算
      u.castsAtReset ||= {}; u.castsAtReset[move.resetsCast] = u.casts[move.resetsCast] || 0;
    }
    if (move.lockedUntilTeamSync || move.lockedUntilOwnSync || move.lockedUntilOwnMove) u.open[move.id] = false;
    if (!syncLike) {
      u.hasUsedMove = true;
      u.movesUsed = (u.movesUsed || 0) + 1;
      state.movesUsed = (state.movesUsed || 0) + 1;
      for (const m of u.moves) if (m.id !== move.id && [true, kind, move.id].includes(m.lockedUntilOwnMove)) u.open[m.id] = true;
    }

    // 拍組倒數
    const countsCd = kind === 'move' || (kind === 'trainer' && cfg.trainerMoveCountsCd) || (kind === 'max' && cfg.maxMoveCountsCd);
    if (countsCd && !releasingProtect) cutSyncCd(state, 1);

    // 被動觸發
    if (kind === 'sync') {
      const first = !u.firstSyncDone;
      state.syncCount++;
      // 先加氣魄，再處理「使出拍組招式後」的效果（例如首次拍組招式後計數加速）
      state.syncBuff += 1;
      note(state, `氣魄 → ${state.syncBuff}`);
      if (first) applyEffects(state, u, move.afterSync, ctx);
      fire(state, u, 'afterSync', { ...ctx, notFirst: !first });
      // 用拍組招式超級進化之後，自己「上場時」的效果再發揮一次（「首次上場時」的不會，除非標了 refireOnMega），在拍組倒數重設之後。
      // 依據：影片實測（莎莉娜（2026）第一次拍組招式打完，檢查儀容！、威風凜凜的忍者、上場時物理／特殊增強５ 都再跳出來，
      // 卡洛斯鬥陣重新出現，下次物理招式威力增強多 5 階，第二次拍組招式也提早 3 次行動就能用）。
      if (megaNow) fire(state, u, 'battleStart', { ...ctx, reentry: true });
      for (const o of state.units) if (o !== u) fire(state, o, 'allyAfterSync', ctx);
      u.firstSyncDone = true;
      for (const m of u.moves) if (m.lockedUntilOwnSync) u.open[m.id] = true;
      if (first && u.passives.some(p => p.restoreFirstBuddy)) {
        applyEffects(state, u, u.moves.filter(m => m.group === 'buddy').map(m => ({ op: 'restoreUse', moveId: m.id })), ctx);
      }
      // 6★EX
      if (first && u.slot.ex6) ex6Effect(state, u, u.role);
      if (first && u.slot.exRole) ex6Effect(state, u, u.exRole);
      // 開放「隊伍使出拍組招式時」開放的招式
      for (const o of state.units) if (o) for (const m of o.moves) if (m.lockedUntilTeamSync === true) o.open[m.id] = true;
      fireAll(state, 'teamSync', ctx);
    } else if (kind === 'max') {
      state.teamMaxUsed = true; u.maxUsed = true;
      for (const o of state.units) if (o) for (const m of o.moves) if (m.lockedUntilTeamSync === 'max') o.open[m.id] = true;
      fire(state, u, 'afterMax', ctx);
      fireAll(state, 'teamMax', ctx);
    } else if (kind === 'trainer') {
      fire(state, u, 'afterTrainer', ctx);
      for (const o of state.units) if (o !== u) fire(state, o, 'allyTrainer', ctx);
    } else {
      if (landed) attackLanded(state, u, ctx);
      else if (isAttack) {
        if (n) fire(state, u, 'afterMoveAtFoe', ctx);   // 有打中時和 afterAttackHit 一起，變化招式和 afterMove 一起（fire）。沒命中也算：杜若的變化招式在遊戲裡確認過（2026-12-29），攻擊招式還沒有
        if (missed) fire(state, u, 'ownMiss', ctx);
      }
      state.pokemonMoves = (state.pokemonMoves || 0) + 1;
      // 連續攻擊每一下、全體攻擊每隻對手都算一次（遊戲資料沒寫，玩家 2026-12-16 確認）。
      // 使出需要累計的那一招就再次封印，從 0 開始；那一招自己是在封印前使出的，不算
      u.ownHits = (u.ownHits || 0) + landedHits;
      for (const o of state.units) if (o) o.teamHits = (o.teamHits || 0) + landedHits;
      const { k, reseal } = move.requires || {};
      if (['ownHits', 'teamHits', 'syncCuts'].includes(k) || (k === 'foeHits' && reseal)) u[k] = 0;
      if (k === 'teamMoves' && reseal) u.teamMovesAtSeal = teamMoveCount(state, move.requires);
      if (k === 'ownActions' && reseal) u.ownActionsAtSeal = ownActionCount(u);
      fire(state, u, 'afterMove', drawn ? { ...ctx, move: used, moveTargets: [] } : ctx);   // 揮指本身是變化招式，對對手使出的是它抽出的那一招
    }
    // 「使出招式打倒對手時」：這次行動打倒至少一隻就發動一次（範圍招式打倒多隻也只算一次）。
    // 拍組招式、拍組極巨化招式不算：遊戲資料的條件是招式（PassiveSkillElement 67 的 param4 是 2；拍組招式是 3、拍組極巨化招式是 4，對照 51704011 和 51704021）
    if (kos && !syncLike) fire(state, u, 'afterKO', ctx);
    foesFainted(state);
    if (kind === 'move') countRestrained(state, u);
    if (syncLike) for (const k of curable(u, { kinds: SYNC_CURES }, state.t)) { delete u.status[k]; note(state, `${u.name}的${STATUS_ZH[k]}解除了`); }

    // 對手行動：我方每 enemyEvery 次行動（拍組招式、極巨化不計），對手依 中央→右→中央→左 行動一次
    if (!syncLike) {
      state.playerActs++;
      if (cfg.enemyMode === 'actions' && state.playerActs % cfg.enemyEvery === 0) enemyTurn(state);
    }

    // 對手的拍組招式：倒數到 0 之後，我方再行動一次就輪到中央額外使出
    if (state.foeSyncPending && kind !== 'sync' && --state.foeSyncPending === 0) {
      const c = state.enemies.center;
      if (!c.ko && c.sync && cfg.foeActs) { foeMove(state, 'center', c, { sync: true }); advanceTime(state, cfg.foeSyncAnim, true, true); }
      else state.foeSyncCd = cfg.foeSyncCd;
    }

    // 時間
    const { sec, src, whole = false } = animFor(state, u, move), { parts } = state.anim;
    state.anim = null;
    const total = sec + (whole ? 0 : animTotal(state, parts));
    res.animParts = { base: sec, baseSrc: src, whole, parts, total };
    const flinchedAtHit = new Set(Object.keys(state.enemies).filter(p => liveStatus(state.enemies[p], state.t).includes('flinch')));
    advanceTime(state, total, cfg.gaugeDuringAnim && !syncLike);
    // 依對手計量槽：這一招做完後，輪到的對手計量槽夠了就出招（一個空檔最多一次）
    if (cfg.enemyMode === 'gauge') foeGaugeTurn(state, flinchedAtHit);
    return finish(state, res);
  }

  const ABNORMAL = ['paralysis', 'poison', 'toxic', 'burn', 'sleep', 'freeze'];
  const INTERFERENCE = ['flinch', 'confusion', 'trap'];
  // 「會隨著時間經過，或藉由使用拍組招式／拍組極巨化招式而解除」（遊戲的載入提示）：使出的那一方，整招處理完才解除，照 PasioNavi
  const SYNC_CURES = ['sleep', 'freeze', 'flinch'];
  /** kinds 有沒有被擋下：自己被動的 own 欄位，或在場拍組（含自己）的 team 欄位有列到；有 immuneIf 的要條件成立 */
  function guarded(state, u, own, team, ...kinds) {
    const blocks = (x, field) => x.passives.some(p => kinds.some(k => p[field]?.includes(k)) && checkCond(state, x, p.immuneIf, {}));
    return blocks(u, own) || state.units.some(x => alive(x) && blocks(x, team));
  }
  /** u 不會陷入異常／妨害狀態 k。中毒無效也擋劇毒 */
  const usImmune = (state, u, k) => guarded(state, u, 'immune', 'teamImmune', ...(k === 'toxic' ? ['toxic', 'poison'] : [k]));
  const reversesDrop = u => u.passives.some(p => p.reverseStatDrop);
  /**
   * u 的能力 stat 不會降低。自己有「能力下降反轉」的先反轉，不會被擋（順序沒有資料，是推測）。
   * 「能力下降防禦狀態」只擋對手造成的降低（byFoe；照本傳的白霧，是推測）
   */
  const statGuarded = (state, u, stat, byFoe) => !reversesDrop(u)
    && ((byFoe && sideOn(state, 'statGuard')) || guarded(state, u, 'statImmune', 'teamStatImmune', stat));
  /** 反彈：對手 e 的能力 stat 變化 n 階（防禦下降無效的照樣擋下）；回傳說明文字 */
  function reflectDrop(e, stat, n) {
    if (stat === 'def' && e.defDropImmune) return `${e.mon}防禦不會降低`;
    shift(e.stages, stat, n, 6);
    return `${e.mon}${STAT_ZH[stat]}${n}`;
  }
  /** 反彈：對手 e 陷入異常狀態 k（看對手的免疫、無效化和已經有的異常狀態）；回傳說明文字 */
  function reflectStatus(state, e, k) {
    const block = statusBlock(state, e, k);
    if (block) return blockedZh(e, k, block);
    e.status[k] = foeStatusDuration(state, k);
    return `${e.mon}${STATUS_ZH[k]}`;
  }
  /**
   * 對手或自己的效果落在我方拍組 u：能力變化或異常／妨害；回傳說明文字（沒發生則回傳 null）。能力降低（或反轉）的拍組記進 dropped。
   * foe：造成這個效果的對手（對手的招式和被動才有），反彈效果反彈給他
   */
  function hitUs(state, u, fx, dropped, odds, foe) {
    if (fx.chance != null && fx.chance < 1) {
      const happened = chanceHappens(state, fx.chance), text = `${fx.stat ? STAT_ZH[fx.stat] + signed(fx.n) : STATUS_ZH[fx.status]}機率 ${pct(fx.chance)}，`;
      if (state.cfg.chanceAssume === 'roll') odds.add(u.name + text + rolledZh(happened));
      else if (!happened) odds.add(`${text}假設沒有發生`);
      if (!happened) return null;
    }
    if (fx.stat) {
      // 「被對手降低能力時，會反彈該能力下降的效果」：自己不降，同樣的階段改降出招的對手。
      // 比能力下降防禦狀態和能力下降免疫先處理（和能力下降反轉一樣；順序沒有資料，是推測）
      if (fx.n < 0 && foe && u.passives.some(p => p.reflectStatDrop)) return `${u.name}的能力下降反彈：${reflectDrop(foe, fx.stat, fx.n)}`;
      if (fx.n < 0 && statGuarded(state, u, fx.stat, true)) return `${u.name}的${STAT_ZH[fx.stat]}不會降低`;
      const before = u.stages[fx.stat];
      const n = fx.n < 0 && reversesDrop(u) ? -fx.n : fx.n;
      shift(u.stages, fx.stat, n, 6);
      if (fx.n < 0 && (reversesDrop(u) || u.stages[fx.stat] < before)) dropped.push(u);
      return u.stages[fx.stat] === before ? null : `${u.name}${STAT_ZH[fx.stat]}${signed(n)}`;
    }
    const k = fx.status;
    const fam = ABNORMAL.includes(k) ? 'abnormal' : 'interference';
    if (usImmune(state, u, k)) return `${u.name}不會陷入${STATUS_ZH[k]}`;
    if (statusTaken(u, state.t, k)) return null;   // 已經有異常狀態就不會再中別的
    // 異常狀態妨害賦予無效狀態：畏縮、混亂、束縛和自己造成的都擋，比場地的異常狀態防禦、反彈先處理（照 PasioNavi）
    if (u.nullUntil > state.t) return `${u.name}處於無效化狀態，不會陷入${STATUS_ZH[k]}`;
    // 我方場地的異常狀態防禦狀態：只擋對手給的異常狀態，畏縮、混亂、束縛不擋（照 PasioNavi）。
    // 自己造成的不擋、比異常狀態反彈先處理（中不了的不反彈），沒有資料，是推測
    if (foe && fam === 'abnormal' && sideOn(state, 'statusGuard')) return `異常狀態防禦狀態：${u.name}不會陷入${STATUS_ZH[k]}`;
    // 我方場地的異常狀態反彈狀態：這一組中得了的異常狀態（不免疫、還沒有異常狀態）不會陷入，改由出招的對手陷入；
    // 中不了的不反彈（使用者決定）。畏縮、混亂、束縛不算
    if (foe && fam === 'abnormal' && sideOn(state, 'statusReflect')) return `異常狀態反彈狀態：${reflectStatus(state, foe, k)}`;
    // 「當自己陷入…狀態時，會讓賦予自己異常狀態的對手陷入相同的異常狀態」：只算對手給的；陷入後馬上解除的也算陷入過（推測）。
    // 先讓對手陷入，說明接在自己的後面
    let synced = '';
    if (foe && u.passives.some(p => p.syncStatus?.includes(k) && checkCond(state, u, p.syncStatusIf, {}))) synced = `，${u.name}的同步：${reflectStatus(state, foe, k)}`;
    if (u.cureFirst.has(fam) && !u.cureUsed[fam]) { u.cureUsed[fam] = true; return `${u.name}陷入${STATUS_ZH[k]}，但馬上解除了${synced}`; }
    u.status[k] = ownStatusDuration(state, k);
    return `${u.name}${STATUS_ZH[k]}${synced}`;
  }
  function expireUs(state) {
    for (const u of state.units) if (u) for (const k of Object.keys(u.status)) {
      const s = u.status[k];
      if (s.until <= state.t || s.acts <= 0) { delete u.status[k]; note(state, `${u.name}的${STATUS_ZH[k]}解除了`); }
    }
  }

  const POS_IDX = { left: 0, center: 1, right: 2 };
  // 對手攻擊招式的分類；變化招式、訓練家招式不在裡面
  const FOE_CAT = { 物理: 'phys', 特殊: 'spec' };
  // 我方這一招這時會不會必中：自己有必中的被動、在下次必中狀態（sureNext），或這時的天氣讓它必中（sureHitIf）。計算頁看它決定給不給勾「沒命中」
  const sureHitNow = (state, u, move) => u.sureNext || u.passives.some(p => p.sureHit) || !!(move.sureHitIf && checkCond(state, u, move.sureHitIf, {}));
  // 對手這一招會不會沒命中：只有攻擊招式會；沒有命中率的、這時的天氣讓它必中的和拍組招式一定命中
  const foeCanMiss = (state, m, sync) => !sync && !!FOE_CAT[m.cat] && m.acc !== null && !(m.sureHitIf && checkCond(state, null, m.sureHitIf, {}));
  /**
   * 對手出招：照資料裡的招式順序輪流；中央的拍組招式倒數到 0 時改用拍組招式。
   * opts.move：指定用這一招（sync＝它是拍組招式），不動順序、次數和倒數；slot＝單體時打哪一格，all＝有沒有打全體（沒寫就照招式），
   * miss＝沒命中（只對 foeCanMiss 的招式有效）
   */
  function foeMove(state, pos, e, opts = {}) {
    const { cfg, setup: { gym, leader } } = state;
    if (!cfg.foeActs && !opts.move) return;
    const us = state.units.filter(alive);
    if (!us.length) return;
    const isSync = !!opts.sync;
    let m = opts.move;
    if (!m && isSync) { m = e.sync; state.foeSyncCd = cfg.foeSyncCd; state.foeSyncPending = 0; }
    else if (!m) {
      const idx = foeMoveIndex(e);
      if (idx >= 0) { m = e.moves[idx]; e.moveIdx = idx + 1; e.moveUses[idx] = (e.moveUses[idx] || 0) + 1; }
      // 對手每次行動（含左右）拍組倒數 −1；到 0 後，中央在我方再行動一次之後額外使出拍組招式（不佔行動順序；錄影實測）
      state.foeSyncCd = Math.max(0, state.foeSyncCd - 1);
      if (state.foeSyncCd === 0 && !state.foeSyncPending) state.foeSyncPending = 2;
    }
    if (!m) return;
    const foeMoveCat = FOE_CAT[m.cat];
    const one = state.units[opts.slot ?? POS_IDX[pos]];
    const aimedAll = opts.all ?? (isSync || m.target === '全體');
    const aimed = aimedAll ? us : m.target === '單體' ? [alive(one) ? one : us[0]] : [];
    // 防禦狀態：對手的物理／特殊寶可夢招式打到防禦中的拍組就無效（拍組招式、變化招式擋不下）。
    // 廣域防守（protect: 'spread'）只擋以我方全體為對象的招式，擋下時我方全體都不受這一招影響（照 PasioNavi）
    const guardOf = u => u.protecting && u.moves.find(x => x.id === u.protecting);
    const guards = !isSync && foeMoveCat ? aimed.filter(u => guardOf(u) && (guardOf(u).protect !== 'spread' || aimedAll)) : [];
    const blocked = guards.some(u => guardOf(u).protect === 'spread') ? aimed : guards;
    const targets = aimed.filter(u => !blocked.includes(u));
    const nullified = blocked.length > 0 && !targets.length;   // 整招都被擋下：連對手自己的效果也沒有
    // 沒命中：沒有追加效果，也不算受到攻擊。沒命中的招式也會解除防禦狀態、全體招式對每一組都沒命中，都是推測
    const missed = !nullified && !!opts.miss && foeCanMiss(state, m, isSync);
    const out = missed ? ['沒命中'] : [], dropped = [], odds = new Set();   // odds：有機率的追加效果有沒有發生
    if (blocked.length) out.push(`${namesOf(guards)}的防禦狀態擋下了${nullified ? '這一招' : `對${namesOf(blocked)}的攻擊`}`);
    const land = (u, fx, by = '') => { const r = hitUs(state, u, fx, dropped, odds, e); if (r) out.push(by + r); };
    for (const fx of (!missed && !nullified && gym.enemyMoveFx?.[m.zh]) || []) {
      if (fx.who === 'foeTeam') {
        if (sideOn(state, 'oppNoRaise')) { out.push(`對手場地處於能力無法提升狀態，${STAT_ZH[fx.stat]}沒有提高`); continue; }
        for (const o of liveFoes(state)) shift(o.stages, fx.stat, fx.n, 6);
        out.push(`對手全體${STAT_ZH[fx.stat]}+${fx.n}`);
      } else if (fx.who === 'field') {
        out.push(setField(state, 'terrain', fx.terrain, false, 0, { byEnemy: true }));
      } else for (const u of targets) land(u, fx);
    }
    for (const p of (!missed && state.mech.onUs) || []) {
      if (state.setup.round < p.from || (p.unit === 'center' && pos !== 'center')) continue;
      if (p.on === 'attack' && (isSync || !foeMoveCat)) continue;
      if (p.on === 'sync' && !isSync) continue;
      for (const u of targets) for (const fx of p.fx) land(u, fx, `［${p.name}］`);
    }
    const tgtTxt = aimed.length === us.length && aimed.length > 1 ? '我方全體' : namesOf(aimed);
    // 錄影實測：對手道具類招式約 4.1 秒；對手拍組招式只有「要認真了！」橫幅算時間，約 1.5 秒
    state.lastFoeAnim = isSync ? cfg.foeSyncAnim : gym.enemyAnimByLeader?.[leader]?.[m.zh] ?? gym.enemyAnim?.[m.zh] ?? cfg.enemyAnim;
    state.foeActs.push({ pos, mon: e.mon, move: m.zh, sync: isSync, target: tgtTxt, fx: out, sec: state.lastFoeAnim });
    note(state, `${e.mon}使出${isSync ? '拍組招式' : ''}「${m.zh}」${tgtTxt ? '→' + tgtTxt : ''}${out.length ? '：' + out.join('、') : ''}`);
    for (const text of odds) note(state, text);
    if (isSync) { state.foeSyncBuff += 1; note(state, `對手的氣魄 → ${state.foeSyncBuff}`); }
    // 對手出招時觸發的效果，不算進我方這一招的動畫時間
    const anim = state.anim;
    state.anim = null;
    // 對手造成的降低被反轉成提高時（reverseStatDrop），還沒有發動 allyStatUp
    for (const u of dropped) fire(state, u, 'ownStatDrop', { actor: u });
    // 「藉由防禦狀態使對手的招式無效時」：擋下的那對拍組防禦狀態解除，發揮招式自己的 onGuard 和被動的 protectGuard
    for (const u of guards) {
      const guard = guardOf(u);
      u.protecting = null;
      note(state, `${u.name}的防禦狀態解除了`);
      const ctx = { actor: u, hitTargets: [pos], foeMoveType: m.typeKey, foeMoveCat };
      if (guard.counter) counterAttack(state, u, guard, pos);
      applyEffects(state, u, guard.onGuard, { ...ctx, source: guard.name });
      fire(state, u, 'protectGuard', ctx);
    }
    // 攻擊招式沒命中，或打到了（記次數，發動「受到攻擊時」的效果）。拍組招式不算次數、連續攻擊只算一次，是推測
    if (foeMoveCat) for (const u of targets) {
      const ctx = { actor: u, hitTargets: [pos] };
      if (missed) { fire(state, u, 'foeMiss', ctx); continue; }   // 「失敗」是沒命中（英文說明寫 misses），被防禦狀態擋下的不算
      if (!isSync) u.foeHits = (u.foeHits || 0) + 1;
      fire(state, u, isSync ? 'hitBySync' : 'hitByMove', { ...ctx, foeMoveType: m.typeKey, foeMoveCat });
      fireAll(state, 'teamHit', ctx);
    }
    if (isSync) for (const k of SYNC_CURES) if (e.status[k]) endStatus(state, e, k);
    state.anim = anim;
    return m;
  }
  // 「若受到…攻擊，將會使該攻擊無效，並且解除防禦狀態，再以２倍的威力攻擊對手」：用這一招打出招的對手，威力 × counter.powerMult。
  // 照 PasioNavi（重跑進入防禦的那一招，目標換成攻擊者）；傷害記在這一筆的 res.extra。算「攻擊成功」，
  // 不算「招式後」、不扣次數、不減拍組倒數（PasioNavi 的反擊會不會觸發「招式後」沒有確認）
  function counterAttack(state, u, move, pos) {
    const res = state.curRes, e = state.enemies[pos];
    if (!res || !e || e.ko) return;
    note(state, `${u.name}以${move.name}反擊${e.mon}`);
    const d = strikeFoe(state, res, u, move, pos, { nTargets: 1, powerMult: move.counter.powerMult, counter: true });
    if (d.zero && !state.cfg.zeroDamageHit) return;
    // 下次類狀態照 act() 的攻擊成功用掉（PasioNavi 把反擊當一般的出招重跑，有沒有用掉沒有確認）
    const superEffective = e.weak === move.type, crit = critLands(state.cfg, d.pCrit);
    spendBoost(state, u, move.cat);
    u.critNext = false;
    if (superEffective) spendSeNext(state, u);
    const ctx = { res, actor: u, kind: 'move', move, form: u.form, hpPct: u.hpPct, target: pos, hitTargets: [pos], hit: true, superEffective, crit };
    applyEffects(state, u, move.counter.onHit, ctx);
    attackLanded(state, u, ctx);
    if (e.ko) fire(state, u, 'afterKO', ctx);   // 「打倒對手時」；ownHits／teamHits 不加（不是出招）
    foesFainted(state);
  }
  /** 對手照順序輪到的招式在 e.moves 的位置，跳過次數用完的；都用完是 -1 */
  function foeMoveIndex(e) {
    for (let i = 0; i < e.moves.length; i++) {
      const idx = (e.moveIdx + i) % e.moves.length, { uses } = e.moves[idx];
      if (!uses || (e.moveUses[idx] || 0) < uses) return idx;
    }
    return -1;
  }
  function foeNext(state, pos, e) {
    if (pos === 'center' && e.sync && state.foeSyncPending) return e.sync.zh + '（拍組招式）';
    return e.moves[foeMoveIndex(e)]?.zh ?? '';
  }

  /** 招式動畫佔用的倒數時間：自訂 → 錄影實測（move.anim）→ 分類預設 */
  function animFor(state, u, move) {
    const cfg = state.cfg, custom = cfg.animOverrides?.[`${u.pair.id}:${move.id}`];
    // whole＝整招時間（已含每次都會出現的效果提示），不再另加
    if (custom != null && custom !== '') return { sec: Number(custom), src: 'custom', whole: move.animTotal != null };
    if (move.animTotal != null) {
      // [第一次, 之後] 或單一數字，好幾位玩家的錄影取中位數；第一次常多出首次觸發的被動和場地
      const secs = [].concat(move.animTotal), nth = u.casts?.[move.id] || 1;
      return { sec: secs[Math.min(nth, secs.length) - 1], src: 'measuredTotal', whole: true };
    }
    if (move.anim != null) return { sec: move.anim, src: 'measured' };
    const kind = kindOf(move);
    const sec = kind === 'sync' ? cfg.animSync : kind === 'max' ? cfg.animMax : kind === 'trainer' ? cfg.animTrainer : move.group === 'buddy' ? cfg.animBuddy : cfg.animMove;
    return { sec, src: 'default' };
  }

  const ENEMY_ORDER = ['center', 'right', 'center', 'left'];
  /** 下一個輪到的對手和他要用的招式要用掉幾格計量槽（不改變狀態） */
  function foePeek(state) {
    for (let i = 0; i < 4; i++) {
      const pos = ENEMY_ORDER[(state.enemyIdx + i) % 4], e = state.enemies[pos];
      if (e.ko) continue;
      const cost = Number(e.moves[foeMoveIndex(e)]?.gauge ?? state.cfg.foeTrainerCost);
      return { pos, cost: Math.min(cost, state.foeGaugeMax) };
    }
    return null;
  }
  /** 依對手計量槽：計量槽夠付輪到的招式就出招，出招後依「招式後計量槽回復」補回一些 */
  function foeGaugeTurn(state, flinchedAtHit) {
    const nx = foePeek(state);
    if (!nx || state.foeGauge < nx.cost - 1e-6) return;
    state.foeGauge = Math.max(0, state.foeGauge - nx.cost);
    if (enemyTurn(state, flinchedAtHit)) state.foeGauge = Math.min(state.foeGaugeMax, state.foeGauge + state.cfg.foeRefresh);
    // 拍組倒數到 0：一樣在我方再行動一次之後使出（這裡已經在我方行動之後）
    if (state.foeSyncPending === 2) state.foeSyncPending = 1;
  }
  // 輪到的對手行動，時間照他出招的動畫前進；沒有行動就不花時間，回傳 false。
  // flinchedAtHit：我方這一招打中時就畏縮的位置（畏縮會取消對手排好的招式，就算動畫結束時已經過了畏縮秒數）
  function enemyTurn(state, flinchedAtHit) {
    state.lastFoeAnim = null;
    for (let tries = 0; tries < 4; tries++) {
      const pos = ENEMY_ORDER[state.enemyIdx % 4];
      state.enemyIdx++;
      const e = state.enemies[pos];
      if (e.ko) continue;
      if (liveStatus(e, state.t).includes('flinch') || flinchedAtHit?.has(pos)) { note(state, `${e.mon}畏縮中，沒有行動`); return false; }
      const used = foeMove(state, pos, e);
      if (used?.cat !== '訓練家招式') countRestrained(state, e);   // 道具不算；沒有模擬對手出招時照樣扣，和混亂、束縛一樣
      for (const c of ['phys', 'spec']) if (e.brk[c] > 0 && !--e.brk[c]) note(state, `${e.mon}的${CAT_ZH[c]}招式爆擊狀態解除`);
      for (const k of ['confusion', 'trap']) if (e.status[k] && --e.status[k].acts <= 0) endStatus(state, e, k);
      advanceTime(state, state.lastFoeAnim ?? state.cfg.enemyAnim, true, true);
      return true;
    }
    return false;
  }
  function expireStatus(state) {
    for (const e of Object.values(state.enemies)) {
      const { flinch } = e.status;
      if (flinch?.until <= state.t) endStatus(state, e, 'flinch', flinch.until);
      if (e.states.noEvade?.until <= state.t) { delete e.states.noEvade; note(state, `${e.mon}的無法閃避解除`); }
    }
  }

  function expireField(state) {
    const f = state.field;
    for (const [key, c] of Object.entries(f.circles)) if (state.t >= c.until) { note(state, `${c.name}結束了`); delete f.circles[key]; }
    for (const key in SIDE_ZH) if (f[key]?.until <= state.t) {
      const at = ['gaugeAccel', 'statGuard', 'statusReflect'].includes(key) ? '' : key === 'oppNoRaise' ? '對手場地的' : '我方場地的';
      note(state, `${at}${SIDE_ZH[key]}狀態結束了`);
      f[key] = null;
    }
    for (const k of ['zone', 'weather', 'terrain']) if (f[k]?.until <= state.t) { note(state, `${fieldName(f[k])}結束了`); f[k] = null; }
  }

  function fieldRoleEffect(state, u, type) {
    const key = { fire: 'sunny', water: 'rain' }[type] || type;
    const field = key !== type ? 'weather' : ['electric', 'grass', 'psychic'].includes(type) ? 'terrain' : 'zone';
    allySetsField(state, u, field, key, '［6★EX 場地型］', { bonus: 50 });
  }

  function ex6Effect(state, u, role) {
    switch (role) {
      case 'support': state.syncBuff += 1; note(state, '［6★EX 輔助型］氣魄額外+1'); break;
      case 'sprint': cutSyncCd(state, 3); note(state, `［6★EX 速戰型］拍組倒數−3 → ${state.syncCd}`); break;
      case 'multi': if (u.pair.type) for (const e of liveFoes(state)) shift(e.rebuff, u.pair.type, -1, 3); note(state, `［6★EX 複合型］對手${TYPE_ZH[u.pair.type]}屬性抵抗−1`); break;
    }
  }

  function snapshot(state) {
    if (state.cfg.summary) {
      const { left, center, right } = state.enemies;
      return { enemies: { left: { hp: left.hp }, center: { hp: center.hp }, right: { hp: right.hp } } };
    }
    return {
      t: state.t, gauge: state.gauge, syncCd: state.syncCd, syncBuff: state.syncBuff, foeSyncCd: state.foeSyncCd, foeGauge: state.foeGauge,
      field: JSON.parse(JSON.stringify(state.field)),
      units: state.units.map(u => u && { ko: u.ko, stages: { ...u.stages }, upNext: { ...u.upNext }, critNext: u.critNext, seNext: u.seNext, freeNext: u.freeNext, sureNext: u.sureNext, mega: u.mega,
        status: liveStatus(u, state.t).map(k => ({ k, left: u.status[k].until !== Infinity ? Math.max(0, u.status[k].until - state.t) : null })),
        states: liveStates(u, state.t), nullified: u.nullUntil > state.t }),
      enemies: Object.fromEntries(Object.entries(state.enemies).map(([k, e]) => [k, {
        hp: e.hp, ko: e.ko, stages: { ...e.stages }, rebuff: { ...e.rebuff },
        status: liveStatus(e, state.t), states: liveStates(e, state.t),
        brk: { phys: e.brk.phys > 0, spec: e.brk.spec > 0 },
        nullified: e.nullUntil > state.t,
        next: state.cfg.foeActs && !e.ko ? foeNext(state, k, e) : '',
      }])),
    };
  }

  /** 跑完整條軸，回傳每一步的結果。只剩測試在用（模擬器頁已移除） */
  function simulate(setup, actions) {
    const state = createBattle(setup);
    const start = snapshot(state);
    const startEvents = state.events.slice();
    const steps = actions.map(a => act(state, a));
    // 出手時間（等完計量槽、動畫開始前）超過時間限制的步驟不算傷害
    for (const s of steps) s.late = (s.time ?? s.t0 + s.waits) > state.timeLimit + 1e-9;
    const inTime = steps.filter(s => !s.late), lastInTime = inTime.at(-1)?.after ?? start;
    const damage = list => list.reduce((a, s) => a + s.dmg, 0);
    const totalMax = Object.values(state.enemies).reduce((a, e) => a + e.maxHp, 0);
    return { state, start, startEvents, startAnim: state.startAnim, steps, total: damage(inTime), totalAll: damage(steps),
      lastInTime, totalMax, overTime: inTime.length < steps.length };
  }

  // ───────────────────────── 分數 ─────────────────────────
  // 官方：依「基本分數」和「對戰中給予的傷害比例」計分；分母推測為三隻敵人 HP 總和（只有一則社群留言支持）
  function scoreOf(gym, round, damage) {
    const r = gym.rounds[round - 1];
    const base = Number(String(r.score).replace(/,/g, ''));
    const total = r.center.hp + 2 * r.side.hp;
    return Math.floor(base * Math.min(1, damage / total));
  }

  // 石盤格子的效果對傷害沒有作用時，告訴玩家的話。沒有計算的效果（encoded: false）裡，會讓對手多受到傷害的，和看不出減輕哪一方傷害的，不能說不影響傷害。
  // 整格只有計量槽增加、計量槽加速或時間延長的，實戰有幫助，但各頁每個行動前都補滿計量槽、時間也不走，算不出來
  const WAITING_ONLY = /^([^。]*(增加[^。]+條招式計量槽|招式計量槽會累積得較快|延長[^。]+持續時間)。）?)+$/;
  const cellNote = c => {
    const uncounted = c.encoded === false ? /增加對手受到的|攻擊自身|延長.+傷害場地|會減輕.屬性的/ : WAITING_ONLY;
    return uncounted.test(c.desc) ? '對傷害的影響沒有計入' : c.encoded === false ? '不影響傷害' : '';
  };
  // 官方說明只寫「提高」「延長」「較快」、沒有寫多少的格子：實際的數值。計量槽加速照 gaugeRate，3 對在場時每一級 +25%÷3
  const cellValue = c => {
    const e = c.effect || {};
    const chance = e.statusChanceMultiplier || e.statDropChanceMultiplier || e.statUpChanceMultiplier || e.accMultiplier;
    return [...new Set([
      ...(/威力[^。]*[\d０-９][倍％]/.test(c.desc) ? [] : e.power || []).map(pw => '威力' + powerText(pw).replace(/^\+/, ' +')),
      ...(e.extends || []).map(x => `持續時間 +${x.sec} 秒`),
      ...(e.gaugeAccel || []).map(x => `招式計量槽速度 +${+(x.n * 25 / 3).toFixed(1)}%（3 對在場時）`),
      ...(e.critStage || []).map(x => `擊中要害率 +${x.n} 階`),
      ...(chance ? [`成功率 ×${chance}`] : []),
    ])].join('、');
  };

  return {
    PINCH_HP_PCT, EXPLOSION, METRONOME, FX_KEY, TYPE_KEYS, TYPE_ZH, STAGE_MULT, SPEED_MULT, ROLLS, ROLE, ROLE_ZH, STATUS_ZH, OTHER_STATES, INTERFERENCE, RULE_ZH, ZONE_ZH, REGION_ZH, fieldName, needText, cellNote, cellValue, CONFIG_META, DEFAULT_CONFIG, LUCKY, luckyMenu, EX_ROLE_STATS,
    clamp, fmt, boundTo, clampStage, defenseStat, hitsAll, liveStatus, ownStatusDuration, teamTagCount,
    statAtLevel, stageMult, powerAtLevel, critChance, hasGaugeAccel, stagesNow, gaugeRate, foeGaugeRate, foePeek,
    buildUnit, potentialMax, teamTheme, newSeed, makeRng, seedRolls, gaugeCap, createBattle, scopeMatches, setAllyHp, setAlliesHp, faintAllies, dropFoe, survivorStat, calcDamage, moveInForm, moveAgainst, targetsAllByPassive, terastallize, megaEvolve, changeForm, keepOpen, act, simulate, animFor, availableActions, foeCanMiss, sureHitNow, snapshot, scoreOf, rulesFor, secPerBar, teamSpeed,
  };
});
