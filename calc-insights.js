// Keep the breakdown on the same basis as the calculator's dealt totals.
function damageSeries(steps) {
  const pairs = new Map(), moves = new Map();
  let total = 0;
  const add = (key, value) => moves.set(key, (moves.get(key) || 0) + value);
  const points = steps.map(({ action, opt, hits, extra = [] }) => {
    const damage = Object.values(hits).reduce((sum, hit) => sum + hit.dealt, 0);
    if (damage) add(opt?.name || '其他傷害', damage);
    let amount = damage;
    for (const hit of extra) {
      if (hit.dealt) add(hit.name || '追加傷害', hit.dealt);
      amount += hit.dealt;
    }
    if (amount) pairs.set(action.slot, (pairs.get(action.slot) || 0) + amount);
    total += amount;
    return { amount, total, name: opt?.name || (action.foe ? '對手行動' : '未選招式') };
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

if (typeof module !== 'undefined') module.exports = { damageSeries, settingChanges };
