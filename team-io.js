/* 隊伍的匯入和匯出（沒有 DOM，瀏覽器和 node 都能用）：
 * 傷害計算頁自己的隊伍代碼（PoMaCalc1:…），和 PoMaTools 的拍組／隊伍分享連結（#/sync?data=…、#/team?data=…）。
 * 讀出來的是每一格的培養（只有讀得到的欄位），要不要跟原本的設定合併由頁面決定。 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory;
  else root.TeamIO = factory(root.GymEngine);
})(typeof self !== 'undefined' ? self : this, function (E) {
  'use strict';

  const PREFIX = 'PoMaCalc1:';
  const SLOT_ZH = ['左', '中央', '右'];
  // PoMaTools 存的幸運技能編號（遊戲的被動技能編號）→ 引擎 LUCKY 的 key；引擎沒收錄的不列
  const LUCKY_ID = {
    13016401: 'superPowered1', 13016402: 'superPowered2', 13016403: 'superPowered3',
    13010401: 'superduper1', 13010402: 'superduper2', 13010403: 'superduper3',
    13010601: 'critStrike1', 13010602: 'critStrike2', 13010603: 'critStrike3',
    15010101: 'headStart1', 15010301: 'adrenaline1',
    13016303: 'weathered3', 17043701: 'supremeEntry',
  };
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

  const toB64 = bytes => btoa(Array.from(bytes, b => String.fromCharCode(b)).join('')).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const fromB64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));

  /* PoMaTools 分享連結 data= 後面那一段（base64url）：
   * 第 1 個位元組是 254，或 253（253 每組多 12 個位元組），第 2 個是有幾組，每組依序是
   * 有沒有拍組（0／1）、訓練家編號 6 位元組、等級、招式等級（6 以上是超覺醒）、潛力、星級<<5｜EX 體系<<4、幸運技能編號 4 位元組、
   * 戰鬥設定（這一頁用不到，跳過）、石盤格數、每一格在拍組石盤資料裡的位置。 */
  function readPoMaTools(data) {
    let b;
    try { b = fromB64(data); } catch (e) { b = new Uint8Array(0); }
    let o = 0;
    const u8 = () => { if (o >= b.length) throw new Error('short'); return b[o++]; };
    try {
      const magic = u8();
      if (magic !== 253 && magic !== 254) throw new Error('magic');
      const n = u8(), out = [];
      for (let k = 0; k < n; k++) {
        if (!u8()) { out.push(null); continue; }
        let id = 0;
        for (let j = 0; j < 6; j++) id = id * 256 + u8();
        const level = u8(), bonus = u8(), potential = u8(), rb = u8();
        let cookie = 0;
        for (let j = 0; j < 4; j++) cookie = cookie * 256 + u8();
        o += 4 + 2 + 3;              // 能力階段、增強、氣魄／HP／異常
        u8();                        // 妨害狀態
        const rebuffs = u8();
        o += rebuffs * 2;            // 屬性抵抗
        if (magic === 253) o += 12;  // 戰鬥用的能力值
        const grid = [];
        for (let j = u8(); j > 0; j--) grid.push(u8());
        out.push({ id: String(id), level, bonus, potential, rarity: rb >> 5 & 7, exRole: !!(rb >> 4 & 1), cookie, grid });
      }
      return out;
    } catch (e) {
      throw new Error('看不懂這個 PoMaTools 連結：可能沒複製完整，或是舊版的連結（請在 PoMaTools 打開後重新分享）。');
    }
  }

  // PoMaTools 的一組 → 這一頁的培養欄位。裝備加成、額外能力值連結裡沒有，不給
  function fromPoMaTools(s, pair) {
    const notes = [];
    const ex6 = s.rarity >= 6;
    const potential = ex6 ? 0 : clamp((s.rarity - (pair.rarity || 5)) * 20 + s.potential, 0, E.potentialMax(pair, {}));
    const own = (pair.luckyExclusive || []).find(x => x.id === s.cookie);
    const lucky = !s.cookie ? '' : own ? own.key : LUCKY_ID[s.cookie] || '';
    if (s.cookie && !lucky) notes.push(`${pair.short || pair.name}的幸運技能（編號 ${s.cookie}）這一頁沒有收錄，先當作沒有。`);
    const cells = pair.grid || [], picked = [...new Set(s.grid)];
    const grid = picked.filter(i => i < cells.length).map(i => cells[i].cell);
    if (grid.length < picked.length) notes.push(`${pair.short || pair.name}有 ${picked.length - grid.length} 格石盤對不上，略過了。`);
    return {
      slot: { pairId: pair.id, level: clamp(s.level, 1, 200), moveLevel: clamp(s.bonus, 1, 5), sa: clamp(s.bonus - 5, 0, 5), ex6, exRole: s.exRole && !!pair.exRole, potential, lucky, grid },
      notes,
    };
  }

  // 這一頁的隊伍 → 隊伍代碼。石盤存成格子在拍組資料裡的位置，代碼比較短
  function encodeTeam(name, team, pairs) {
    const slots = team.map(t => {
      if (!t) return null;
      const cells = (pairs[t.pairId] && pairs[t.pairId].grid) || [];
      return { ...t, grid: (t.grid || []).map(c => cells.findIndex(x => x.cell === c)).filter(i => i >= 0) };
    });
    return PREFIX + toB64(new TextEncoder().encode(JSON.stringify({ name, team: slots })));
  }

  function decodeTeam(text, pairs) {
    // 聊天軟體可能把代碼斷行：先連同換行一起讀，讀不出來再只取到第一個空白（代碼後面還有別的字）
    const after = text.slice(text.indexOf(PREFIX) + PREFIX.length);
    const tries = [after.match(/^[A-Za-z0-9_\-\s]*/)[0].replace(/\s+/g, ''), after.match(/^[A-Za-z0-9_-]*/)[0]];
    let d = null;
    for (const body of tries) {
      try { d = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(fromB64(body))); break; } catch (e) { d = null; }
    }
    if (!d || !Array.isArray(d.team)) throw new Error('隊伍代碼不完整，請重新複製一次。');
    const notes = [];
    const team = [0, 1, 2].map(i => {
      const t = d.team[i];
      if (!t || typeof t !== 'object') return null;
      const pair = pairs[t.pairId];
      if (!pair) { notes.push(`${SLOT_ZH[i]}的拍組（編號 ${t.pairId}）這一頁還沒有資料，空著。`); return null; }
      const cells = pair.grid || [];
      return { ...t, grid: (Array.isArray(t.grid) ? t.grid : []).filter(k => Number.isInteger(k) && cells[k]).map(k => cells[k].cell) };
    });
    return { from: 'code', name: typeof d.name === 'string' ? d.name : '', team, notes };
  }

  // 貼上的文字 → { from: 'code'|'pomatools', name, team: [培養|null ×3], notes }；看不懂就丟出寫給使用者看的錯誤
  function parseImport(text, pairs) {
    text = String(text || '').trim();
    if (!text) throw new Error('先貼上隊伍代碼或 PoMaTools 連結。');
    if (text.includes(PREFIX)) return decodeTeam(text, pairs);
    const found = Array.from(text.matchAll(/[?&]data=([A-Za-z0-9_-]+)/g), m => m[1]);
    if (!found.length && /^[A-Za-z0-9_-]{8,}$/.test(text)) found.push(text);
    if (!found.length) throw new Error('沒有找到隊伍代碼或 PoMaTools 連結。');
    const snaps = found.flatMap(readPoMaTools);
    const notes = [];
    if (snaps.length > 3) notes.push(`一隊只放得下三組，後面 ${snaps.length - 3} 組略過了。`);
    const seen = new Set();
    const team = [0, 1, 2].map(i => {
      const s = snaps[i];
      if (!s) return null;
      const pair = pairs[s.id];
      if (!pair) { notes.push(`${SLOT_ZH[i]}的拍組（編號 ${s.id}）這一頁還沒有資料，空著。`); return null; }
      if (seen.has(s.id)) { notes.push(`${pair.short || pair.name}重複了，${SLOT_ZH[i]}空著。`); return null; }
      seen.add(s.id);
      const r = fromPoMaTools(s, pair);
      notes.push(...r.notes);
      return r.slot;
    });
    return { from: 'pomatools', name: '', team, notes };
  }

  return { PREFIX, LUCKY_ID, readPoMaTools, encodeTeam, parseImport };
});
