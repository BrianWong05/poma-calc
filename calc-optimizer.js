// Candidates describe a single edit. The caller runs the same battle as the calculator.
const CalculatorOptimizer = (() => {
  function* grid(slot, pair) {
    const selected = new Set(slot.grid);
    for (const [i, cell] of (pair.grid || []).entries()) {
      const on = selected.has(cell.cell);
      if (!on && cell.moveLevel > slot.moveLevel) continue;
      const grid = on ? slot.grid.filter(id => id !== cell.cell) : [...slot.grid, cell.cell];
      yield { label: (on ? '移除' : '加入') + `第 ${i + 1} 格・${cell.name}`, energy: cell.energy || 0,
        selected: on, patch: { grid } };
    }
  }

  function* training(slot, pair) {
    for (let level = 1; level <= 5; level++) {
      if (level !== slot.moveLevel && !(slot.sa && level < 5) &&
          !pair.grid?.some(c => slot.grid.includes(c.cell) && c.moveLevel > level))
        yield { label: '招式等級 ' + level, patch: { moveLevel: level } };
    }
    if (pair.saPassive) for (let sa = 0; sa <= 5; sa++) {
      if (sa !== slot.sa) yield { label: (sa && slot.moveLevel < 5 ? '招式等級 5 ＋ ' : '') + '超覺醒 ' + sa,
        patch: sa ? { sa, moveLevel: 5 } : { sa } };
    }
    yield { label: (slot.ex6 ? '取消' : '開啟') + ' 6★EX', patch: { ex6: !slot.ex6 } };
    if (pair.exRole) yield { label: (slot.exRole ? '取消' : '開啟') + ' EX 體系', patch: { exRole: !slot.exRole } };
  }

  function* lucky(slot, pair, skills) {
    const all = [['', '無幸運技能'], ...Object.entries(skills).filter(([, x]) => x).map(([id, x]) => [id, x.name]),
      ...(pair.luckyExclusive || []).map(x => [x.key, '專屬・' + x.name])];
    for (const [key, label] of all) if (key !== slot.lucky) yield { label, patch: { lucky: key } };
  }

  function* equipment(slot, inventory, model) {
    const lists = model.SLOTS.map(({ key }) => {
      const items = (inventory?.gear?.[key] || []).filter(Boolean);
      return items.length ? items : [null];
    });
    if (lists.every(list => !list[0])) return;
    // 那一頁沒打勾的不算：裝備已經刪掉的，還有和那一頁的「場上」同類的
    const ticks = model.onGear(inventory.conds || [], inventory.gear), shown = model.oneOfEach([...ticks, ...model.fieldConds(inventory.field || {})]);
    const conds = ticks.filter(c => shown.includes(c));
    for (const bracelet of lists[0]) for (const bandana of lists[1]) for (const pin of lists[2]) {
      const pick = { bracelet, bandana, pin };
      const names = [], extra = { ...slot.extra, atk: 0, spa: 0 };
      for (const { key, zh, stats } of model.SLOTS) {
        const g = pick[key];
        if (!g) continue;
        names.push(zh + ' ' + g.name);
        for (const stat of stats) extra[stat] += Number(g[stat]) || 0;
      }
      yield { label: names.join('／'), patch: { extra, gearPct: 0, gearSyncPct: 0, gearSet: { pick, conds } } };
    }
  }

  function gearBonus(model, labels, unit, move, kind, type, field) {
    const { pick, conds = [] } = unit.slot.gearSet;
    const active = model.fieldConds({ weather: field.weather?.key, terrain: field.terrain?.type, zone: field.zone?.type });
    const env = { labels, tags: unit.pair.tags || [], conds: model.oneOfEach([...conds, ...active]) };
    return model.sum(pick, { kind, type, cat: move.cat }, env)[kind];
  }

  // Keep enemy turns fixed. Enumerate short plans, use pairwise swaps for longer plans.
  function* orders(actions) {
    const positions = actions.flatMap((a, i) => a.foe || a.paused ? [] : [i]);
    const order = actions.map((_, i) => i);
    function swap(i, j) {
      const a = positions[i], b = positions[j];
      [order[a], order[b]] = [order[b], order[a]];
    }
    function candidate() {
      return { label: order.map(i => i + 1).join(' → '), actions: order.map(i => actions[i]) };
    }
    function* permute(i) {
      if (i === positions.length) {
        if (order.some((v, k) => v !== k)) yield candidate();
        return;
      }
      for (let j = i; j < positions.length; j++) {
        swap(i, j);
        yield* permute(i + 1);
        swap(i, j);
      }
    }
    if (positions.length <= 6) yield* permute(0);
    else for (let distance = 1; distance < positions.length; distance++) {
      for (let i = 0; i + distance < positions.length; i++) {
        swap(i, i + distance);
        yield candidate();
        swap(i, i + distance);
      }
    }
  }

  function issues(plan, result, pairs) {
    const notes = [];
    const bonuses = result.steps.flatMap(s => [...Object.values(s.hits), ...(s.extra || [])]
      .flatMap(hit => hit.analysis?.additive || []));
    plan.team.forEach((slot, i) => {
      if (!slot) return;
      const pair = pairs[slot.pairId], name = pair.short || pair.name;
      const seen = new Set();
      if (slot.sa && slot.moveLevel < 5) notes.push(name + '：超覺醒需招式等級 5');
      for (const id of slot.grid) {
        const cell = pair.grid?.find(c => c.cell === id);
        if (seen.has(id)) notes.push(name + '：重複選取石盤格 ' + id);
        seen.add(id);
        if (!cell) { notes.push(name + '：找不到石盤格 ' + id); continue; }
        if (cell.moveLevel > slot.moveLevel) notes.push(name + '：' + cell.name + ' 需要招式等級 ' + cell.moveLevel);
        if (cell.kind === 'passive' && !cell.effect) notes.push(name + '：' + cell.name + ' 尚未納入引擎');
        if (cell.kind === 'power' && !result.steps.some(s => !s.action.paused && !s.foe && s.action.slot === i && s.opt?.move?.id === cell.moveId))
          notes.push(name + '：本次沒有使用「' + cell.name + '」對應的招式');
      }
      const names = new Set();
      for (const passive of result.units[i]?.passives || []) {
        if (!passive.name) continue;
        if (names.has(passive.name)) notes.push(name + '：重複的被動「' + passive.name + '」，請確認是否需要疊加');
        names.add(passive.name);
        if (passive.power?.length && (passive.fromGrid || passive.fromLucky) &&
            !bonuses.some(part => part.startsWith(passive.name + ' ') || part.startsWith(passive.name + '（')))
          notes.push(name + '：「' + passive.name + '」未出現在本次傷害的威力加算中');
      }
    });
    result.steps.forEach((s, i) => {
      if (s.action.paused) return;
      const prefix = `第 ${i + 1} 筆・`;
      for (const warning of s.warn) notes.push(prefix + warning);
      for (const reason of new Set(Object.values(s.hits).map(hit => hit.zero).filter(Boolean))) notes.push(prefix + reason);
      if (s.charging && !result.steps.slice(i + 1).some(next => !next.action.paused && !next.foe && next.action.slot === s.action.slot &&
        next.opt?.key === s.opt?.key && !next.charging)) notes.push(prefix + '等待攻擊後未再次出招');
    });
    return [...new Set(notes)];
  }

  return { grid, training, lucky, equipment, gearBonus, orders, issues };
})();
if (typeof module !== 'undefined') module.exports = CalculatorOptimizer;
