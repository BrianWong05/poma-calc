/* 裝備比較頁（gear.html）的計算層：一組拍組＋每個部位的候選裝備 → 招式和拍組招式各自最強的組合，和每個部位每一件的差距。
 * 沒有 DOM，瀏覽器和 node 都能用。傷害交給 calc-model.js（再交給 engine.js），對手是一隻固定的標準對手。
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

  // pick = { bracelet: 裝備|null, bandana, pin } → 加總
  function sum(pick) {
    const t = { atk: 0, spa: 0, move: 0, sync: 0 };
    for (const s of SLOTS) {
      const g = pick[s.key];
      if (!g) continue;
      for (const k of s.stats) t[k] += num(g[k]);
      t.move += num(g.move);
      t.sync += num(g.sync);
    }
    return t;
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
  const setup = (ctx, weak, team, actions) => ({ gym: neutralGym(weak), leader: 'gear', round: 1, tickets: 3, pairs: ctx.pairs, team, config: {},
    foes: { left: { present: false }, right: { present: false } }, actions });

  // 培養裡原本的裝備（額外攻擊／特攻、裝備加成 %）換成這一套
  const withGear = (slot, t) => ({ ...slot, extra: { ...(slot.extra || {}), atk: t.atk, spa: t.spa }, gearPct: t.move, gearSyncPct: t.sync });

  // 這一格拍組可以比的攻擊：招式（寶可夢招式、同步招式）和拍組招式。訓練家招式、變化招式不列
  function attacksOf(ctx) {
    const u = M.run(setup(ctx, null, ctx.team, [])).units[ctx.slot];
    if (!u) return null;
    const list = M.actionsOf(u).filter(o => o.attack && (o.kind === 'move' || o.kind === 'sync'))
      .map(o => ({ key: o.key, kind: o.kind, name: o.name, group: o.group, type: o.move.type || u.pair.type, cat: o.move.cat }));
    return { unit: u, moves: list.filter(o => o.kind === 'move'), sync: list.find(o => o.kind === 'sync') || null };
  }

  /* ctx = { pairs, team: [培養|null ×3], slot, moveKey, gear: { bracelet: [裝備], bandana: [...], pin: [...] } }
   * 裝備 = { id, atk, spa, move（招式 %）, sync（拍組招式 %） }
   * 回傳 { unit, moves, move, sync }：move／sync = { key, name, …, best: { ids, dmg, max, totals, lines }, rows: { 部位: [{ id, dmg, rel }] } }
   * 傷害（dmg）是開場第一個行動、沒擊中要害、亂數最低，跟計算器格子裡的數字一樣；max 是亂數最高。rel＝跟最強那件比差多少（0＝最強，−0.05＝少 5%）。 */
  function compare(ctx) {
    const info = attacksOf(ctx);
    if (!info) return null;
    const memo = new Map();
    function hit(act, t) {
      const key = `${act.key}|${t.atk}|${t.spa}|${t.move}|${t.sync}`;
      if (!memo.has(key)) {
        const team = ctx.team.map((s, i) => (i === ctx.slot ? withGear(s, t) : s));
        const h = M.run(setup(ctx, act.type === 'stellar' ? null : act.type, team, [{ slot: ctx.slot, key: act.key, target: 'center' }])).steps[0].hits.center;
        memo.set(key, h ? { dmg: h.min, max: h.max, lines: h.lines } : { dmg: 0, max: 0, lines: [] });
      }
      return memo.get(key);
    }
    const gear = ctx.gear || {};
    const lists = SLOTS.map(s => (gear[s.key] && gear[s.key].length ? gear[s.key] : [null]));
    const combos = [];
    for (const b of lists[0]) for (const d of lists[1]) for (const p of lists[2]) combos.push({ bracelet: b, bandana: d, pin: p });
    function rank(act) {
      if (!act) return null;
      let best = null;
      for (const pick of combos) {
        const dmg = hit(act, sum(pick)).dmg;
        if (!best || dmg > best.dmg) best = { pick, dmg };
      }
      const rows = {};
      for (const s of SLOTS) {
        rows[s.key] = (gear[s.key] || []).map(g => {
          const dmg = hit(act, sum({ ...best.pick, [s.key]: g })).dmg;
          return { id: g.id, dmg, rel: best.dmg ? dmg / best.dmg - 1 : 0 };
        });
      }
      const totals = sum(best.pick), top = hit(act, totals);
      return { ...act, best: { ids: Object.fromEntries(SLOTS.map(s => [s.key, best.pick[s.key] ? best.pick[s.key].id : null])), dmg: best.dmg, max: top.max, totals, lines: top.lines }, rows };
    }
    const move = info.moves.find(m => m.key === ctx.moveKey) || info.moves[0] || null;
    return { unit: info.unit, moves: info.moves, move: rank(move), sync: rank(info.sync) };
  }

  return { SLOTS, STAT_ZH, DEF, statOptions, sum, neutralGym, attacksOf, compare };
});
