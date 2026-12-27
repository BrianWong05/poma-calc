// Keep the breakdown on the same basis as the calculator's dealt totals.
function damageSeries(steps) {
  const pairs = new Map(), moves = new Map();
  let total = 0;
  const add = (key, value) => moves.set(key, (moves.get(key) || 0) + value);
  const points = steps.map(({ action, opt, hits, extra = [] }) => {
    const damage = Object.values(hits).reduce((sum, hit) => sum + hit.dealt, 0);
    if (damage) add(opt?.name || '其他傷害', damage);
    let amount = damage;
    if (damage) pairs.set(action.slot, (pairs.get(action.slot) || 0) + damage);
    for (const hit of extra) {
      if (hit.dealt) add(hit.name || '追加傷害', hit.dealt);
      // 對手行動那一筆的反擊算給出手的拍組（action.slot 是被打的位置）
      const by = hit.slot ?? action.slot;
      if (hit.dealt) pairs.set(by, (pairs.get(by) || 0) + hit.dealt);
      amount += hit.dealt;
    }
    total += amount;
    // 對手行動那一筆的傷害只會是反擊，名字寫反擊的招式
    return { amount, total, name: (action.foe && extra[0]?.name) || opt?.name || (action.foe ? '對手行動' : '未選招式') };
  });
  return { pairs, moves, points, total };
}

// Compare ordered action slots, but treat selected grid cells as a set.
function settingChanges(a, b) {
  const rows = [];
  function visit(x, y, path) {
    if (x === y) return;
    const key = path.at(-1);
    if (key === 'grid') {
      const left = new Set(x), right = new Set(y);
      for (const cell of new Set([...left, ...right])) {
        if (left.has(cell) !== right.has(cell)) rows.push([[...path, cell], left.has(cell), right.has(cell)]);
      }
      return;
    }
    if ((x && typeof x === 'object') || (y && typeof y === 'object')) {
      // 清單清空了，和沒有設定（照開場的）不一樣
      if (Array.isArray(x) !== Array.isArray(y) && !(x ?? y).length) rows.push([path, x, y]);
      for (const k of new Set([...Object.keys(x || {}), ...Object.keys(y || {})])) {
        visit(x?.[k], y?.[k], [...path, k]);
      }
    } else if (x != null || y != null) rows.push([path, x, y]);
  }
  visit(a, b, []);
  return rows;
}

// 每擊獨立。相同總傷害合併計數，保留取整或封頂造成的重複結果。
function hitRangeStats({ per, strikes, counts: [low, high], hp }) {
  const min = strikes ? strikes.reduce((sum, row) => sum + row[0], 0) : per[0] * low;
  const max = strikes ? strikes.reduce((sum, row) => sum + row.at(-1), 0) : per.at(-1) * high;
  if (!Number.isFinite(hp) || hp <= 0) return { min, max, chance: null };
  if (hp <= min || hp > max) return { min, max, chance: hp <= min ? 1 : 0 };
  let totals = new Map([[0, 1]]), ways = 1, chance = 0;
  for (let n = 1; n <= high; n++) {
    const row = strikes ? strikes[n - 1] : per;
    const next = new Map();
    for (const [sum, count] of totals) for (const damage of row) {
      const total = Math.min(hp, sum + damage);
      next.set(total, (next.get(total) || 0) + count);
    }
    totals = next;
    ways *= row.length;
    // 先算各次數自己的機率，避免組合較多的長連擊佔比較高。
    if (n >= low) chance += (totals.get(hp) || 0) / ways;
  }
  return { min, max, chance: chance / (high - low + 1) };
}

// 範圍相同不代表算式相同。各目標的 HP 和這次抽到的亂數只屬於該列。
function hitComparison(hits) {
  const groups = new Map();
  const rows = Object.entries(hits).map(([pos, hit]) => {
    if (!hit.analysis) return { pos, hit };
    const { hp, ...formula } = hit.analysis;
    const lines = hit.lines.filter(([k]) => k !== '本次傷害');
    const sample = hit.lines.find(([k]) => k === '本次傷害')?.[1];
    const row = { pos, hit, sample, ...hitRangeStats(hit.analysis) };
    const key = JSON.stringify([formula, lines]);
    if (!groups.has(key)) groups.set(key, { lines, rows: [] });
    groups.get(key).rows.push(row);
    return row;
  });
  const first = rows[0];
  const sharedRange = rows.length > 0 && rows.every(r => r.hit.analysis &&
    r.min === first.min && r.hit.avg === first.hit.avg && r.max === first.max);
  return { rows, sharedRange, formulas: [...groups.values()] };
}

// 同一招只有一個連擊次數。固定次數後，各目標的擊倒機率才可直接相乘。
function allKoChance(targets) {
  if (targets.length < 2 || targets.some(t => !Number.isFinite(t?.hp) || t.hp <= 0)) return null;
  if (targets.some(t => t.zero)) return 0;   // 沒命中或規則擋下，該目標不可能被這招打倒。
  const [low, high] = targets[0].counts;
  let chance = 0;
  for (let n = low; n <= high; n++) {
    chance += targets.reduce((p, t) => p * hitRangeStats({ ...t, counts: [n, n] }).chance, 1);
  }
  return chance / (high - low + 1);
}

function compareActions(a, b) {
  const left = damageSeries(a).points, right = damageSeries(b).points;
  return Array.from({ length: Math.max(left.length, right.length) }, (_, i) => {
    const first = left[i], second = right[i];
    return { first, second, delta: (second?.amount ?? 0) - (first?.amount ?? 0),
      cumulative: (second?.total ?? right.at(-1)?.total ?? 0) - (first?.total ?? left.at(-1)?.total ?? 0) };
  });
}

if (typeof module !== 'undefined') module.exports = { damageSeries, settingChanges, hitRangeStats, hitComparison, allKoChance, compareActions };
