/* 一組拍組的培養（隊伍的一格）：{ pairId, level, moveLevel, sa, ex6, exRole, potential, lucky, gearPct, gearSyncPct, grid, extra, moves, … }。
 * index.html、teams.html 和 gear.html 存的格式一樣，預設值和舊存檔的補法都在這裡。沒有 DOM，瀏覽器和 node 都能用 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory;
  else root.PairSlot = factory(root.PAIRS);
})(typeof self !== 'undefined' ? self : this, function (PAIRS) {
  'use strict';

  const obj = v => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
  const arr = v => (Array.isArray(v) ? v : []);
  const SLOT_ZH = ['左', '中央', '右'];   // 隊伍的三格
  // 新拍組的預設培養
  const blankSlot = id => ({ pairId: id, level: 200, moveLevel: 5, sa: 0, ex6: true, exRole: !!PAIRS[id]?.exRole, potential: 0, lucky: '', gearPct: 0, gearSyncPct: 0, grid: [], extra: {}, moves: [] });
  // 讀進來的一格：空位和沒收錄的拍組是 null，舊存檔缺的欄位補上預設。回傳的是複本，改了不會動到原本那一份
  const readSlot = t => (t && PAIRS[t.pairId] ? structuredClone({ ...blankSlot(t.pairId), ...t,
    grid: arr(t.grid), extra: obj(t.extra) }) : null);

  return { obj, arr, SLOT_ZH, blankSlot, readSlot };
});
