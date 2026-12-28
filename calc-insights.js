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
    const { hp, inactive, ...formula } = hit.analysis;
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

// 同一個被動可以出現多次。兩邊各抵消一次，保留多出來的項目和列出的順序。
function changedParts(a, b) {
  const right = b.slice(), left = [];
  for (const part of a) {
    const i = right.indexOf(part);
    if (i < 0) left.push(part);
    else right.splice(i, 1);
  }
  return [left, right];
}

function hitChanges(a, b) {
  const rows = [];
  function change(label, x, y) {
    if (x !== y) rows.push([label, x, y]);
  }
  function parts(label, x, y) {
    const [left, right] = changedParts(x, y);
    if (left.length || right.length) rows.push([label, left, right]);
  }
  const result = hit => !hit ? '無此傷害' : hit.zero || '命中';
  change('結果', result(a), result(b));
  const x = a?.analysis, y = b?.analysis;
  if (x && y) {
    // 只比較兩邊都有算式的命中。落空或換了目標時不把整張算式當成新增的效果。
    change('威力加算', x.bonus, y.bonus);
    parts('加算來源', x.additive, y.additive);
    change('傷害倍率', x.multiplier, y.multiplier);
    parts('乘算來源', x.factors, y.factors);
    change('最終威力', x.power, y.power);
    const skip = ['威力加算區', '倍率', '最終威力'];
    const labels = new Set([...a.lines, ...b.lines].map(([k]) => k));
    for (const label of labels) {
      if (skip.includes(label)) continue;
      const values = hit => hit.lines.filter(([k]) => k === label).map(([, v]) => v);
      parts(label === '本次傷害' ? '逐擊抽取' : label, values(a), values(b));
    }
  }
  if (a?.overkill || b?.overkill) {
    const raw = hit => hit && hit.dealt + (hit.overkill || 0);
    change('攻擊前 HP', x?.hp, y?.hp);
    change('溢出前傷害', raw(a), raw(b));
    change('溢出傷害', a?.overkill, b?.overkill);
  }
  if (rows.length || a?.dealt !== b?.dealt) rows.unshift(['實際扣血', a?.dealt, b?.dealt]);
  return rows;
}

// 主招式按位置比較。反擊與追加傷害另按來源和同名招式的出現次序配對。
function actionDamageChanges(a, b) {
  const pairs = new Map();
  function collect(step, side) {
    if (!step) return;
    const seen = new Map();
    function put(pos, hit, extra, slot) {
      const source = JSON.stringify([pos, extra, slot]);
      const n = seen.get(source) || 0;
      seen.set(source, n + 1);
      const key = source + n;
      if (!pairs.has(key)) pairs.set(key, { pos, extra, slot, n });
      pairs.get(key)[side] = hit;
    }
    for (const [pos, hit] of Object.entries(step.hits)) put(pos, hit);
    for (const hit of step.extra || []) put(hit.pos, hit, hit.name || '追加傷害', hit.slot ?? step.action.slot);
  }
  collect(a, 'left');
  collect(b, 'right');
  const groups = new Map();
  for (const { pos, extra, slot, n, left, right } of pairs.values()) {
    const rows = hitChanges(left, right);
    if (!rows.length) continue;
    const key = JSON.stringify([extra, slot, n, rows]);
    if (!groups.has(key)) groups.set(key, { positions: [], extra, slot, rows, delta: 0 });
    const group = groups.get(key);
    group.positions.push(pos);
    group.delta += (right?.dealt ?? 0) - (left?.dealt ?? 0);
  }
  return [...groups.values()].sort((a, b) => Number(!!a.extra) - Number(!!b.extra));
}

// 相同的算式差異只顯示一次，HP、亂數和扣血仍然留在各目標下。
function commonHitChanges(groups) {
  const common = new Map();
  if (groups.length < 2) return common;
  const individual = ['實際扣血', '攻擊前 HP', '溢出前傷害', '溢出傷害', '結果', '逐擊抽取'];
  for (const row of groups[0].rows) {
    const key = row[0];
    if (individual.includes(key)) continue;
    const same = groups.every(group => JSON.stringify(group.rows.find(([k]) => k === key)) === JSON.stringify(row));
    if (same) common.set(key, row);
  }
  return common;
}

if (typeof module !== 'undefined') module.exports = { damageSeries, settingChanges, hitRangeStats, hitComparison, allKoChance, compareActions, actionDamageChanges, commonHitChanges };
