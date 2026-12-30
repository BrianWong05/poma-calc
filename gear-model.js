/* 裝備比較頁（gear.html）的計算層：一組拍組＋每個部位的候選裝備 → 招式和拍組招式各自最強的組合，和每個部位每一件的差距。
 * 沒有 DOM，瀏覽器和 node 都能用。傷害交給 calc-model.js（再交給 engine.js），對手是一隻固定的標準對手；場上（天氣、場地、領域、鬥陣）可以指定，石盤和被動「鬥陣時…」這類條件才會成立。
 * 裝備的威力加成是獨立的倍率，攻擊／特攻是加在能力值上，所以哪一件比較強、差幾 %，換成別的對手、場地、能力階段都一樣
 *（只有碰到單發傷害上限時才會不同）。 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory;
  else root.GearModel = factory(root.GymEngine, root.CalcModel);
})(typeof self !== 'undefined' ? self : this, function (E, M) {
  'use strict';

  // 遊戲的三個部位（遊戲表 DeckItem、SkillDeckItemParamLot）：手繩是攻擊、領巾是特攻、胸針是 HP，
  // 技能胸針另外可能有攻擊、特攻。這裡只收會影響傷害的攻擊和特攻。
  // range：技能羽毛的能力範圍（遊戲「開放技能」確認畫面，2026-12-12 截圖；資料表的抽選值 ×5，所以都是 5 的倍數）。
  // 手繩的攻擊、領巾的特攻一定有；胸針的攻擊、特攻不一定抽到，可以是 0
  const SLOTS = [
    { key: 'bracelet', zh: '手繩', stats: ['atk'], range: { atk: [40, 80] } },
    { key: 'bandana', zh: '領巾', stats: ['spa'], range: { spa: [40, 80] } },
    { key: 'pin', zh: '胸針', stats: ['atk', 'spa'], range: { atk: [10, 20], spa: [10, 20] }, optional: true },
  ];
  const STAT_ZH = { atk: '攻擊', spa: '特攻' };
  const DEF = 83;   // 道館對戰第 5 次、傷害挑戰的對手防禦和特防

  const num = v => (Number.isFinite(Number(v)) ? Number(v) : 0);

  // 能力值選單的選項：範圍內每 5 一格，胸針多一個 0（沒抽到）。current 不在裡面時也放進去，舊存檔的數字不會被偷偷換掉
  function statOptions(slotKey, stat, current) {
    const s = SLOTS.find(x => x.key === slotKey), [lo, hi] = s.range[stat];
    const out = s.optional ? [0] : [];
    for (let v = lo; v <= hi; v += 5) out.push(v);
    if (current != null && !out.includes(current)) { out.push(current); out.sort((a, b) => a - b); }
    return out;
  }

  // ── 截圖辨識來的裝備（gear-scan.html 匯出的格式）──
  // 一件 = { slot: '手繩'|'領巾'|'胸針', tags: [標籤 id], stats: [{ type: '攻擊', value }], skills: [技能 id] }
  // 技能 id 是 8 碼：3001＝招式威力、3002＝拍組招式威力、其他（3003 減傷）不影響傷害；第 5–6 碼是條件，最後兩碼是 %。
  // 條件 1／2＝物理／特殊、36–53＝招式的屬性：照要比的那一招判斷。其他條件（天氣、對手的狀態、擊中要害…）要看那場對戰，由使用者勾
  const TYPES = ['normal', 'fire', 'water', 'electric', 'grass', 'ice', 'fighting', 'poison', 'ground', 'flying', 'psychic', 'bug', 'rock', 'ghost', 'dragon', 'dark', 'steel', 'fairy'];
  function skillOf(id) {
    const kind = { 3001: 'move', 3002: 'sync' }[id.slice(0, 4)] || null, cond = Number(id.slice(4, 6));
    return { kind, cond, pct: Number(id.slice(6)), cat: [null, 'phys', 'spec'][cond] || null, type: TYPES[cond - 36] || null };
  }
  // 辨識器匯出的一件 → { slot: 部位, gear: 這一頁的裝備（還沒有 id 和名稱）}；格式不對回 null。
  // 留著 tags、skills 的裝備不看 move／sync 兩個 %，每次照拍組和招式從技能算（fires）
  function fromScan(card) {
    const slot = SLOTS.find(s => s.zh === (card && card.slot)), id = x => typeof x === 'string' && /^\d{8}$/.test(x);
    if (!slot || ![card.tags, card.stats, card.skills].every(Array.isArray) || !card.tags.every(id) || !card.skills.every(id)) return null;
    const stat = (k, zh) => (slot.stats.includes(k) ? num((card.stats.find(x => x && x.type === zh) || {}).value) : 0);
    return { slot: slot.key, gear: { atk: stat('atk', '攻擊'), spa: stat('spa', '特攻'), move: 0, sync: 0, tags: card.tags, skills: card.skills } };
  }
  // 勾了的條件（conds）裡，cond 成不成立。有些條件包含別的：有天氣、場地或領域（15–34）就是「天氣場地領域變化時」（35）；
  // 對手灼傷、冰凍、麻痺、中毒、睡眠（4–8）是「對手異常狀態時」（9），混亂、畏縮、束縛（10–12）是「對手妨害時」（13），兩種都算「對手異常狀態妨害時」（14）
  const IMPLIED = { 35: [15, 34], 9: [4, 8], 13: [10, 12], 14: [4, 13] };
  function holds(conds, cond) {
    const [lo, hi] = IMPLIED[cond] || [];
    return conds.includes(cond) || conds.some(c => c >= lo && c <= hi);
  }
  // 勾著的條件裡，這些裝備上還有的（減傷技能的條件編號是另一套，不看）。裝備刪掉後，它的條件畫面上看不到，留著的勾就不算
  const onGear = (conds, gear) => conds.filter(c => SLOTS.some(s => (gear[s.key] || []).some(g => (g?.skills || []).some(id => { const k = skillOf(id); return k.kind && k.cond === c; }))));
  // 同時只會有一種的條件：對手的異常狀態、天氣、場地、領域、自己的危機和無傷（HP）。同一類的只留最後一個
  const KINDS = [[4, 8], [15, 18], [19, 21], [22, 34], [54, 55]];
  const kindOf = cond => KINDS.find(([lo, hi]) => cond >= lo && cond <= hi) || cond;
  const oneOfEach = conds => conds.filter((c, i) => !conds.slice(i + 1).some(x => kindOf(x) === kindOf(c)));
  /* 截圖來的裝備 g 的技能 id，對這一招（act）算不算。env = { tags: 拍組的標籤（中文）, labels: { 標籤 id: 中文 }, conds: [成立的條件] }
   * 'on' 算；'tag' 裝備和拍組沒有相同的標籤（技能都不發動）；'move' 這一招的分類或屬性不合；'cond' 條件沒勾；
   * null 跟這一招無關（減傷技能，或招式的技能碰上拍組招式） */
  function fires(g, id, act, env) {
    const s = skillOf(id);
    if (!s.kind || s.kind !== act.kind) return null;
    if (!g.tags.some(t => env.tags.includes(env.labels[t]))) return 'tag';
    if (s.cat) return s.cat === act.cat ? 'on' : 'move';
    if (s.type) return s.type === act.type ? 'on' : 'move';
    return holds(env.conds, s.cond) ? 'on' : 'cond';
  }

  // pick = { bracelet: 裝備|null, bandana, pin } → 加總。截圖來的裝備（有 skills）要給 act、env：只加這一招用得到的那一種 %
  function sum(pick, act, env) {
    const t = { atk: 0, spa: 0, move: 0, sync: 0 };
    for (const s of SLOTS) {
      const g = pick[s.key];
      if (!g) continue;
      for (const k of s.stats) t[k] += num(g[k]);
      if (g.skills) {
        for (const id of g.skills) if (fires(g, id, act, env) === 'on') t[act.kind] += skillOf(id).pct;
      } else {
        t.move += num(g.move);
        t.sync += num(g.sync);
      }
    }
    return t;
  }

  /* 同一個部位（s，SLOTS 的一項）裡值得拿去試的裝備：有別件樣樣不輸的不留，加得一模一樣的留第一件。
   * 推薦整套時每多一件就多很多組合，比不上的先拿掉。env 同 fires()；標籤不合、條件沒勾的技能不算。
   * 要看招式（分類、屬性）或行動當下的場上（條件 15–35）才知道發不發動的技能，照對那一件最不利的情況比，不會錯丟 */
  function unbeaten(s, list, env) {
    const gains = list.map(g => {
      const t = { sure: { move: num(g.move), sync: num(g.sync) }, maybe: {} };
      if (!g.skills) return t;
      t.sure = { move: 0, sync: 0 };
      for (const id of g.skills) {
        const k = skillOf(id), fired = fires(g, id, k, env);
        if (!fired || fired === 'tag') continue;
        if (k.cat || k.type || k.cond >= 15 && k.cond <= 35) t.maybe[id.slice(0, 6)] = { kind: k.kind, pct: (t.maybe[id.slice(0, 6)]?.pct || 0) + k.pct };
        else if (fired === 'on') t.sure[k.kind] += k.pct;
      }
      return t;
    });
    // 第 a 件樣樣不輸第 b 件
    const covers = (a, b) => s.stats.every(k => num(list[a][k]) >= num(list[b][k])) && ['move', 'sync'].every(kind =>
      gains[a].sure[kind] >= gains[b].sure[kind] + Object.entries(gains[b].maybe).reduce((n, [key, m]) => n + (m.kind === kind ? Math.max(0, m.pct - (gains[a].maybe[key]?.pct || 0)) : 0), 0));
    return list.filter((_, b) => !list.some((_, a) => a !== b && covers(a, b) && (a < b || !covers(b, a))));
  }

  // 標準對手：只有中央一隻，防禦／特防 83（下降抗性 5），弱點是這一招的屬性，沒有規則
  function neutralGym(weak) {
    const stats = { hp: Infinity, def: DEF, spd: DEF };
    const npc = { mon: '標準對手' };
    return {
      leaders: [{ key: 'gear', weakKey: weak, npcs: { left: npc, center: npc, right: npc }, rules: [[[]]] }],
      rounds: [{ center: stats, side: stats }],
      mechanics: { gear: { defMit: 5, spdMit: 5 } },
      tickets: Array(3).fill({ buff: 0, time: '3:00' }),
    };
  }
  // field：這一頁「場上」改過的天氣、場地、領域、鬥陣（格式同 calc-model.js 的 field）；沒填的照開場
  const setup = (ctx, weak, team, actions) => ({ gym: neutralGym(weak), leader: 'gear', round: 1, tickets: 3, pairs: ctx.pairs, team, config: {},
    foes: { left: { present: false }, right: { present: false } }, field: ctx.field, actions });

  // 場上的天氣、場地、領域 → 裝備技能的條件編號（15–34），截圖裝備「晴天時…」「拳頭領域時…」不用另外勾
  const FIELD_COND = {
    weather: { sunny: 15, rain: 16, hail: 17, sandstorm: 18 },
    terrain: { electric: 19, grass: 20, psychic: 21 },
    zone: { normal: 22, ice: 23, fighting: 24, poison: 25, ground: 26, flying: 27, bug: 28, rock: 29, ghost: 30, dragon: 31, dark: 32, steel: 33, fairy: 34 },
  };
  const fieldConds = field => Object.keys(FIELD_COND).map(k => FIELD_COND[k][String(field[k]).replace('+ex', '')]).filter(Boolean);

  // 培養裡原本的裝備（額外攻擊／特攻、裝備加成 %）換成這一套
  const withGear = (slot, t) => ({ ...slot, extra: { ...(slot.extra || {}), atk: t.atk, spa: t.spa }, gearPct: t.move, gearSyncPct: t.sync });

  // 這一格拍組可以比的攻擊：招式（寶可夢招式、同步招式）和拍組招式。訓練家招式、變化招式不列
  function attacksOf(ctx) {
    const r = M.run(setup(ctx, null, ctx.team, [])), u = r.units[ctx.slot];
    if (!u) return null;
    // base＝開場的場上（含上場時的被動）；field＝實際拿來算的（開場蓋上這一頁改過的）
    const base = Object.fromEntries(['weather', 'terrain', 'zone', 'circles'].map(k => [k, r.base[k]]));
    const field = Object.fromEntries(Object.keys(base).map(k => [k, (ctx.field || {})[k] ?? base[k]]));
    const list = M.actionsOf(u).filter(o => o.attack && (o.kind === 'move' || o.kind === 'sync'))
      .map(o => ({ key: o.key, kind: o.kind, name: o.name, group: o.group, buddy: o.move.group === 'buddy', type: o.move.type || u.pair.type, cat: o.move.cat }));
    return { unit: u, moves: list.filter(o => o.kind === 'move'), sync: list.find(o => o.kind === 'sync') || null, base, field, regionCount: r.regionCount, profile: r.profile };
  }

  /* ctx = { pairs, team: [培養|null ×3], slot, moveKey, gear: { bracelet: [裝備], bandana: [...], pin: [...] }, labels, conds, field, boosts }
   * 裝備 = { id, atk, spa, move（招式 %）, sync（拍組招式 %） }；截圖來的多了 tags、skills，% 改從技能算（要 labels＝標籤 id 對中文、conds＝成立的條件）
   * 回傳 { unit, moves, move, sync, env, base, field, regionCount, profile }：move／sync = { key, name, …, best: { ids, dmg, max, totals, lines }, rows: { 部位: [{ id, dmg, rel }] } }
   * base／field＝開場的、實際拿來算的場上 { weather, terrain, zone, circles }；regionCount＝隊伍裡每個地區有幾對（鬥陣的強度）；profile＝隊伍會打的屬性和分類。
   * boosts＝{ move: { up, seNext }, sync: { up, seNext } }：出招前的下次物理／特殊招式↑（照招式的分類）或下次拍組招式↑的階數、下次效果絕佳威力提升；沒填的照開場。
   * move／sync 的 before＝{ kind: 'phys'|'spec'|'sync', stages, seNext }：這一招開場本來的階數和下次效果絕佳。
   * 傷害（dmg）是開場第一個行動、沒擊中要害、亂數最低，跟計算器格子裡的數字一樣；max 是亂數最高。rel＝跟最強那件比差多少（0＝最強，−0.05＝少 5%）。
   * 等待攻擊的招式第一次只進入等待：算再次使用、攻擊的那一次（等待時的效果也算進去）。 */
  function compare(ctx) {
    const info = attacksOf(ctx);
    if (!info) return null;
    // 這一招出招前的增強（ctx.boosts 裡招式、拍組招式各一份）→ calc-model 行動的 boosts；沒設的照開場
    function boostsOf(act) {
      const b = (ctx.boosts || {})[act.kind] || {}, out = {};
      if (Number.isInteger(b.up)) out[act.kind === 'sync' ? 'sync' : act.cat] = b.up;
      if (typeof b.seNext === 'boolean') out.seNext = b.seNext;
      return out;
    }
    const gear = ctx.gear || {}, env = { tags: info.unit.pair.tags || [], labels: ctx.labels || {}, conds: oneOfEach([...(ctx.conds || []), ...fieldConds(info.field)]) };
    const lists = SLOTS.map(s => (gear[s.key] && gear[s.key].length ? gear[s.key] : [null]));
    function rank(act) {
      if (!act) return null;
      // 這一招只讀一項攻擊能力和一種裝備倍率。分類可能在出招前改變，
      // 先讓引擎決定實際用的能力，再合併等效的裝備，平手保留原本的第一件。
      const memo = new Map();
      let stat;
      const keyOf = t => t[stat] + '|' + t[act.kind];
      function hit(t) {
        if (stat && memo.has(keyOf(t))) return memo.get(keyOf(t));
        const team = ctx.team.map((s, i) => (i === ctx.slot ? withGear(s, t) : s));
        const use = { slot: ctx.slot, key: act.key, target: 'center' }, first = { ...use, boosts: boostsOf(act) };
        const run = actions => M.run(setup(ctx, act.type === 'stellar' ? null : act.type, team, actions)).steps;
        let steps = run([first]);
        if (steps[0].charging || steps[0].protecting) steps = run([first, use]);   // 增強照開場設定，在進入等待（或防禦狀態）之前
        const h = steps.at(-1).hits.center;
        stat = h?.analysis?.attackStat || (act.cat === 'phys' ? 'atk' : 'spa');
        const result = { dmg: h?.min ?? 0, max: h?.max ?? 0, lines: h?.lines || [], before: steps[0].beforeBoosts };
        memo.set(keyOf(t), result);
        return result;
      }
      hit(sum({}, act, env));
      const uniq = SLOTS.map((s, i) => {
        const seen = new Set();
        return lists[i].filter(g => {
          const k = keyOf(sum({ [s.key]: g }, act, env));
          return !seen.has(k) && seen.add(k);
        });
      });
      let best = null;
      for (const b of uniq[0]) for (const d of uniq[1]) for (const p of uniq[2]) {
        const pick = { bracelet: b, bandana: d, pin: p }, dmg = hit(sum(pick, act, env)).dmg;
        if (!best || dmg > best.dmg) best = { pick, dmg };
      }
      const rows = {};
      for (const s of SLOTS) {
        rows[s.key] = (gear[s.key] || []).map(g => {
          const dmg = hit(sum({ ...best.pick, [s.key]: g }, act, env)).dmg;
          return { id: g.id, dmg, rel: best.dmg ? dmg / best.dmg - 1 : 0 };
        });
      }
      const totals = sum(best.pick, act, env), top = hit(totals);
      return { ...act, best: { ids: Object.fromEntries(SLOTS.map(s => [s.key, best.pick[s.key] ? best.pick[s.key].id : null])), dmg: best.dmg, max: top.max, totals, lines: top.lines }, rows, before: top.before };
    }
    const move = info.moves.find(m => m.key === ctx.moveKey) || info.moves[0] || null;
    return { unit: info.unit, moves: info.moves, move: rank(move), sync: rank(info.sync), env, base: info.base, field: info.field, regionCount: info.regionCount, profile: info.profile };
  }

  // ── 簡單比較：不選拍組，兩套裝備直接比 ──
  // 傷害和（原本的攻擊＋裝備的攻擊）×（1＋裝備威力 %）成正比，其他倍率兩套一樣，相除就約掉，所以只有「原本的攻擊」（不含裝備）要假設。
  // Lv 200、6★EX 的拍組，中位數大約 525，七成在 400–700（2026-12-17 統計已收錄的 399 組）
  const TYPICAL = { lo: 400, mid: 525, hi: 700 };
  /* a、b = { stat: 攻擊或特攻合計, pct: 威力 % 合計 }
   * 回傳 { win: 0（a 強）|1（b 強）|null（一樣強）, lo, mid, hi, flip }：win 照 at.mid；lo／mid／hi＝原本的攻擊是那個數字時，b 比 a 多多少（0.03＝多 3%，負的是 a 強）。
   * flip＝原本的攻擊高低會換贏家時的分界 { at, below, above }（below／above＝低於、高於時強的那一套），不會換就是 null */
  function duel(a, b, at = TYPICAL) {
    const rel = s => (s + b.stat) * (100 + b.pct) / ((s + a.stat) * (100 + a.pct)) - 1;
    const r = { lo: rel(at.lo), mid: rel(at.mid), hi: rel(at.hi) };
    const even = (b.stat * (100 + b.pct) - a.stat * (100 + a.pct)) / (a.pct - b.pct);   // 威力 % 一樣時是 ±Infinity 或 NaN，不會換贏家
    // 已收錄的拍組（Lv 140 以上，含石盤、超覺醒、超級進化）原本的攻擊都在 150–1000，分界在外面就等於不會換
    const flip = even > 150 && even < 1000 ? { at: Math.round(even), below: a.pct < b.pct ? 0 : 1, above: a.pct < b.pct ? 1 : 0 } : null;
    return { win: r.mid > 0 ? 1 : r.mid < 0 ? 0 : null, ...r, flip };
  }

  return { SLOTS, STAT_ZH, DEF, TYPICAL, duel, statOptions, skillOf, fromScan, holds, onGear, oneOfEach, fires, ZONE_TYPES: Object.keys(FIELD_COND.zone), fieldConds, sum, unbeaten, neutralGym, attacksOf, compare };
});
