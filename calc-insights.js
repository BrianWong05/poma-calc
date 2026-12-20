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
      for (const k of new Set([...Object.keys(x || {}), ...Object.keys(y || {})])) {
        visit(x?.[k], y?.[k], [...path, k]);
      }
    } else if (x != null || y != null) rows.push([path, x, y]);
  }
  visit(a, b, []);
  return rows;
}

// Match the engine's single roll per attack. For variable hit counts each
// count in the supported interval is equally likely, independent of the roll.
function hitRangeStats({ per, counts: [low, high], hp }) {
  let wins = 0;
  for (let n = low; n <= high; n++) {
    for (const damage of per) if (damage * n >= hp) wins++;
  }
  return { min: per[0] * low, max: per.at(-1) * high,
    chance: Number.isFinite(hp) && hp > 0 ? wins / (per.length * (high - low + 1)) : null };
}

function compareActions(a, b) {
  const left = damageSeries(a).points, right = damageSeries(b).points;
  return Array.from({ length: Math.max(left.length, right.length) }, (_, i) => {
    const first = left[i], second = right[i];
    return { first, second, delta: (second?.amount ?? 0) - (first?.amount ?? 0),
      cumulative: (second?.total ?? right.at(-1)?.total ?? 0) - (first?.total ?? left.at(-1)?.total ?? 0) };
  });
}

if (typeof module !== 'undefined') module.exports = { damageSeries, settingChanges, hitRangeStats, compareActions };
