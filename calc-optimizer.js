// Candidates describe a single edit. The caller runs the same battle as the calculator.
const CalculatorOptimizer = (() => {
  // The board: a cell opens next to the centre or to an open cell, and the open cells share an energy budget.
  const CENTRE = { x: 0, z: 0 };
  const near = (a, b) => Math.max(Math.abs(a.x - b.x), Math.abs(a.z - b.z), Math.abs(a.x + a.z - b.x - b.z)) === 1;
  const energyOf = cells => cells.reduce((sum, c) => sum + (c.energy || 0), 0);
  const openCells = (slot, pair) => (pair.grid || []).filter(c => !(c.moveLevel > slot.moveLevel));
  const picked = (slot, pair) => (pair.grid || []).filter(c => slot.grid.includes(c.cell));
  // Ranks and worths are lists of numbers: the first one that differs decides, however little, the later ones break ties.
  const minus = (a, b) => a.map((n, i) => n - b[i]);
  function compare(a, b) {   // above 0 when a is better
    for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] - b[i];
    return 0;
  }
  function linked(cells) {
    const found = [CENTRE];
    for (const at of found) found.push(...cells.filter(c => !found.includes(c) && near(at, c)));
    return found.slice(1);
  }

  // What keeps the picked cells from being a board of the game.
  function gridFaults(slot, pair, budget) {
    const cells = picked(slot, pair);
    return { over: Math.max(0, energyOf(cells) - budget), apart: cells.length - linked(cells).length,
      locked: cells.filter(c => c.moveLevel > slot.moveLevel).length };
  }

  // The cheapest cells to open so that each cell is linked. Picked cells cost nothing.
  function routes(slot, pair) {
    const on = picked(slot, pair), found = new Map([[CENTRE, []]]), done = new Set();
    for (;;) {
      const at = [...found.keys()].filter(c => !done.has(c)).sort((a, b) => energyOf(found.get(a)) - energyOf(found.get(b)) || found.get(a).length - found.get(b).length)[0];
      if (!at) return found;
      done.add(at);
      for (const c of openCells(slot, pair)) {
        if (done.has(c) || !near(at, c)) continue;
        const route = on.includes(c) ? found.get(at) : [...found.get(at), c], old = found.get(c);
        if (!old || energyOf(route) < energyOf(old) || energyOf(route) === energyOf(old) && route.length < old.length) found.set(c, route);
      }
    }
  }

  // Remove one cell together with the cells that lose their link to the centre, or add one together with the cells that
  // link it, within the budget. Cells that were not linked before stay as they are.
  function* grid(slot, pair, budget) {
    const now = picked(slot, pair), left = budget - energyOf(now), found = routes(slot, pair), number = c => pair.grid.indexOf(c) + 1;
    const joined = linked(now);
    function without(cell) {
      const rest = linked(now.filter(c => c !== cell));
      return now.filter(c => c === cell || joined.includes(c) && !rest.includes(c));
    }
    for (const cell of pair.grid || []) {
      const on = slot.grid.includes(cell.cell), route = on ? without(cell) : found.get(cell);
      if (!route || !on && energyOf(route) > left) continue;
      const via = route.filter(c => c !== cell).map(number);
      yield { label: (on ? '移除' : '加入') + `第 ${number(cell)} 格・${cell.name}` + (via.length ? `（連同第 ${via.join('、')} 格）` : ''),
        energy: energyOf(route), cells: route.length, selected: on,
        patch: { grid: on ? slot.grid.filter(id => !route.some(c => c.cell === id)) : [...slot.grid, ...route.map(c => c.cell)] } };
    }
  }

  // The linked cells within the budget with the highest summed worth (a list), the cheaper ones on a tie; null when the
  // cells in `must` do not fit. Exact: it decides cell by cell and remembers only how the cells that still touch
  // undecided ones are grouped (0 = closed, 1 = linked to the centre, 2+ = not linked yet), with the best sum per energy.
  function heaviest(cells, budget, worth, must, links = new Map()) {
    const order = [...cells].sort((a, b) => a.x - b.x || a.z - b.z);
    const none = cells.length ? worth(cells[0]).map(() => 0) : [];
    // The shape of the frontier depends on the board, not the scores. Reuse its transitions
    // across rounds of this search. Forced cells can change, so filter those edges at run time.
    let edge = [], states = new Map([['', { groups: [], best: [{ sum: none, energy: 0 }] }]]);
    for (const [i, cell] of order.entries()) {
      const rest = order.slice(i + 1), all = [...edge, cell], stays = all.map(c => rest.some(d => near(c, d)));
      const touches = edge.map(c => near(c, cell)), inner = near(CENTRE, cell), innerLeft = rest.some(c => near(CENTRE, c));
      const next = new Map(), own = worth(cell), changesRank = own.some(Boolean), required = must(cell);
      function connect(groups, take) {
        const joins = take ? groups.filter((g, k) => g && touches[k]) : [];
        if (take && inner) joins.push(1);
        const group = !take ? 0 : joins.length ? Math.min(...joins) : Infinity;
        const now = [...groups.map(g => joins.includes(g) ? group : g), group], kept = now.filter((_, k) => stays[k]);
        if (now.some(g => g > 1 && !kept.includes(g)) || !innerLeft && !kept.includes(1) && kept.some(Boolean)) return null;
        const names = [0, 1, ...new Set(kept.filter(g => g > 1))], ids = kept.map(g => names.indexOf(g));
        return { key: ids.join(), groups: ids };
      }
      if (!links.has(i)) links.set(i, new Map());
      const layer = links.get(i);
      for (const [key, { groups, best }] of states) {
        if (!layer.has(key)) layer.set(key, [connect(groups, false), connect(groups, true)]);
        const branches = layer.get(key);
        for (let take = required ? 1 : 0; take <= 1; take++) {
          const dest = branches[take];
          if (!dest) continue;
          if (!next.has(dest.key)) next.set(dest.key, { groups: dest.groups, best: [] });
          const to = next.get(dest.key).best, cost = take ? cell.energy || 0 : 0;
          for (const from of best) {
            const energy = from.energy + cost;
            if (energy > budget) break;
            const sum = take && changesRank ? from.sum.map((n, k) => n + own[k]) : from.sum;
            if (!to[energy] || compare(to[energy].sum, sum) < 0) to[energy] = take ? { sum, cell, from, energy } : from;
          }
        }
      }
      // Compact in energy order. Only a strictly better rank can justify spending more.
      for (const { best } of next.values()) {
        let n = 0;
        for (const b of best) if (b && (!n || compare(b.sum, best[n - 1].sum) > 0)) best[n++] = b;
        best.length = n;
      }
      edge = all.filter((_, k) => stays[k]);
      states = next;
    }
    let last = states.get('')?.best.at(-1);
    if (!last) return null;
    const found = [];
    for (; last.cell; last = last.from) found.push(last.cell);
    return found;
  }

  // Count subsets that fit the budget before checking links. Stop as soon as a full search is too large.
  function affordableBoards(cells, fixed, budget) {
    const boards = [{ set: fixed, left: budget - energyOf(fixed) }];
    for (const c of cells) {
      if (fixed.includes(c)) continue;
      const cost = c.energy || 0, n = boards.length;
      for (let i = 0; i < n; i++) {
        const { set, left } = boards[i];
        if (cost > left) continue;
        if (boards.length === 256) return null;
        boards.push({ set: [...set, c], left: left - cost });
      }
    }
    return boards;
  }

  // Search for a high-ranking board. Yields grids to measure; send each rank back with next(). Returns the grid,
  // or null when the picked cells have to stay (keep) and do not fit. Each round measures every cell against the
  // current board and takes the heaviest board of those worths; cells rarely affect each other, so a few rounds settle it.
  // On equal ranks the picked cells stay, so cells that do not add damage (healing, defence) are kept where they fit;
  // then the cheaper board wins.
  function* bestGrid(slot, pair, budget, keep, goal) {
    const cells = openCells(slot, pair), now = picked(slot, pair), ranks = new Map();
    const gridOf = set => pair.grid.filter(c => set.includes(c)).map(c => c.cell);
    const chance = goal === 'chance', candidates = new Map(), links = new Map();
    function* rank(set) {
      const grid = gridOf(set), key = grid.join();
      if (!ranks.has(key)) ranks.set(key, yield chance ? { grid, trials: 20 } : { grid });
      return ranks.get(key);
    }
    const faults = gridFaults(slot, pair, budget);
    if (keep && (faults.locked || faults.over)) return null;
    let best = null;
    const tieBreak = set => [set.filter(c => now.includes(c)).length, -energyOf(set)];
    function* consider(set) {
      const value = yield* rank(set), candidate = { set, value, full: [...value, ...tieBreak(set)] };
      if (chance) candidates.set(gridOf(set).join(), candidate);
      if (!best || compare(candidate.full, best.full) > 0) best = candidate;
      return value;
    }
    // Only legal boards enter consider(). Never compare a 20-trial rank with a full one.
    // Keep the pre-swap winner even if several lucky swaps pushed it out of the top five.
    function* result(beforeSwaps) {
      if (!best || !chance) return best && gridOf(best.set);
      // Ties can split over 100 trials. Keep the first five boards as well as
      // the best representative of each of the first five distinct battle ranks.
      const limit = 5, ranked = [...candidates.values()].sort((a, b) => compare(b.full, a.full));
      const top = new Set(ranked.slice(0, limit));
      let distinct = 0;
      for (const [i, candidate] of ranked.entries()) {
        if (i && compare(candidate.value, ranked[i - 1].value) === 0) continue;
        top.add(candidate);
        if (++distinct === limit) break;
      }
      if (beforeSwaps) top.add(candidates.get(gridOf(beforeSwaps.set).join()));
      let winner = null;
      for (const { set } of top) {
        const grid = gridOf(set), value = yield { grid, final: true };
        const full = [...value, ...tieBreak(set)];
        if (!winner || compare(full, winner.full) > 0) winner = { grid, full };
      }
      return winner.grid;
    }
    if (!faults.over && !faults.apart && !faults.locked) yield* consider(now);
    if (cells.every(c => !c.energy)) {   // Academy boards have no budget
      const all = linked(cells);
      if (keep && now.some(c => !all.includes(c))) return null;
      yield* consider(all);
      return yield* result();
    }
    const fixed = keep ? now : [], boards = affordableBoards(cells, fixed, budget);
    if (boards) {
      for (const { set } of boards.reverse()) if (linked(set).length === set.length) yield* consider(set);
      return yield* result();
    }
    const proposals = new Map();
    for (const start of [now.filter(c => cells.includes(c)), cells]) {
      let at = start, value = null;
      for (let round = 0; round < 8; round++) {
        // Two cells with the same effect both look worthless while both are in: take spare cells out first, dear ones first
        for (const c of [...at].sort((a, b) => (b.energy || 0) - (a.energy || 0))) {
          const without = at.filter(x => x !== c);
          if (compare(yield* rank(without), yield* rank(at)) >= 0) at = without;
        }
        // Both starts can reduce to the same board. Its marginal scores and proposal are identical.
        const key = gridOf(at).join();
        if (!proposals.has(key)) {
          const base = yield* rank(at), worth = new Map();
          for (const c of cells) {
            const change = at.includes(c) ? minus(base, yield* rank(at.filter(x => x !== c))) : minus(yield* rank([...at, c]), base);
            worth.set(c, [...change, now.includes(c) ? 1 : 0]);
          }
          const free = c => !c.energy && near(CENTRE, c) && (worth.get(c).find(Boolean) ?? 0) >= 0;
          proposals.set(key, heaviest(cells, budget, c => worth.get(c), c => free(c) || fixed.includes(c), links));
        }
        const set = proposals.get(key);
        if (!set) return null;
        const next = yield* consider(set);
        if (value && compare(next, value) <= 0) break;
        value = next;
        at = set;
      }
    }
    // Summing individual gains can alternate between stacking attack and stacking power.
    // Score additions, removals and swaps as complete boards, including a new link replacing an old one.
    const beforeSwaps = best;
    for (let round = 0; round < 3; round++) {
      const base = best.set, outside = cells.filter(c => !base.includes(c) && (near(CENTRE, c) || base.some(d => near(c, d))));
      for (const drop of [null, ...base]) {
        if (drop && (fixed.includes(drop) || !drop.energy && near(CENTRE, drop))) continue;
        const rest = base.filter(c => c !== drop), left = budget - energyOf(rest);
        for (const add of [null, ...outside]) {
          if (!drop && !add || (add?.energy || 0) > left) continue;
          const set = add ? [...rest, add] : rest;
          if (linked(set).length === set.length) yield* consider(set);
        }
      }
      if (best.set === base) break;
    }
    return yield* result(beforeSwaps);
  }

  // One cache per search. Keep passive/learn cells in board order. For the additive
  // tiles, compare only values actually read across all runs (including zero bonuses).
  function gridScores(pair) {
    const scores = new Map();
    return (grid, trials) => {
      const fixed = [], values = new Map();
      for (const c of pair.grid) {
        if (!grid.includes(c.cell)) continue;
        if (c.kind === 'passive' && !c.effect) continue;
        if (c.kind === 'power' || c.kind === 'stat') {
          const key = c.kind === 'power' ? c.moveId : c.stat;
          values.set(key, (values.get(key) || 0) + c.value);
        } else fixed.push(c.cell);
      }
      const key = trials + ':' + fixed.join();
      if (!scores.has(key)) scores.set(key, []);
      const list = scores.get(key);
      const found = list.find(entry => entry.inputs.every(([k, n]) => (values.get(k) || 0) === n));
      const reads = new Set();
      return { found, reads, save(m, problems) {
        const entry = { m, rank: [-problems, ...m.rank], inputs: Array.from(reads, k => [k, values.get(k) || 0]) };
        list.push(entry);
        return entry;
      } };
    };
  }

  // ── What the searches compare ──
  const sum = hits => hits.reduce((n, hit) => n + hit.dealt + hit.overkill, 0);
  const fullDamage = steps => steps.reduce((n, s) => n + sum([...Object.values(s.hits), ...(s.extra || [])]), 0);
  // One move of one pair. A counter is dealt in the foe's step.
  const moveDamage = (steps, slot, key) => steps.reduce((n, s) => n + (s.foe ? sum((s.extra || []).filter(x => x.slot === slot && 'm' + x.moveId === key))
    : !s.action.paused && s.action.slot === slot && s.opt?.key === key ? fullDamage([s]) : 0), 0);
  // The step that leaves no foe standing, or -1.
  const clearedAt = R => R.steps.findIndex(s => Object.values(s.after.enemies).every(e => !(e.hp > 0)));
  const TRIALS = 100;

  // The worth of a plan for a goal: 'dealt', 'raw' (before overflow), 'move:slot:key', 'fewest' (moves until every foe
  // is down) or 'chance' (that every foe goes down). R is the plan's normal run; rerun(options) runs it again in another way.
  // `value` is the number to show, null when 'fewest' has none; `rank` orders the plans of one goal, see compare().
  // Yields after each trial, where a search can be interrupted.
  function* measuring(goal, R, rerun, trials = TRIALS) {
    const [kind, slot, key] = goal.split(':'), dealt = R.total;
    if (kind === 'dealt') {
      const raw = fullDamage(R.steps);
      return { value: dealt, dealt, raw, rank: [dealt, raw] };
    }
    // A stronger team knocks the foes out earlier, which leaves later moves without a target. Here no foe goes down.
    const { steps } = Object.values(R.foes).some(f => f.present && !f.hp) ? rerun({ standing: true }) : R, raw = fullDamage(steps);
    if (kind === 'fewest') {
      // A move that cannot be used yet (e.g. the sync countdown did not drop) would not have been made: nothing to count
      // before that is settled. Plans with fewer of those come first, then the stronger ones: with more damage the foes
      // may fall before that move.
      const at = clearedAt(R), stuck = R.steps.filter((s, i) => s.unusable && (at < 0 || i <= at)).length;
      if (at < 0 || stuck) return { value: null, stuck, dealt, raw, rank: [0, -stuck, dealt, raw] };
      const value = R.steps.slice(0, at + 1).filter(s => !s.foe && !s.action.paused && s.opt && s.opt.key !== 'faint').length;
      return { value, stuck, dealt, raw, rank: [1, -value, raw, 0] };
    }
    if (kind === 'chance') {
      let wins = 0, all = 0;
      const scores = new Map();
      // The same seeds for every plan, so plans differ by their settings and not by luck
      for (let trial = 1; trial <= trials; trial++) {
        let T = scores.get(trial);
        if (!T) {
          const peers = [];
          for (let seed = trial + 1; seed <= Math.min(trials, trial + TRIALS - 1); seed++) if (!scores.has(seed)) peers.push(seed);
          T = rerun({ trial, trialOnly: true, peers });
          for (const other of T.peers || []) scores.set(other.seed, other);
        }
        const at = T.won == null ? clearedAt(T) : -1;
        if (T.won || at >= 0 && !T.steps.slice(0, at + 1).some(s => s.unusable)) wins++;
        all += T.total;
        yield;
      }
      // Once every trial is won, the damage dealt is the foes' HP for every plan and only `raw` shows the margin
      return { value: wins / trials, dealt: all / trials, raw, rank: [wins, all, raw] };
    }
    const value = kind === 'raw' ? raw : moveDamage(steps, Number(slot), key);
    return { value, dealt, raw, rank: [value, raw] };
  }
  // The same in one go.
  function measure(...args) {
    const work = measuring(...args);
    for (;;) { const { done, value } = work.next(); if (done) return value; }
  }

  // Runs a search, a generator that yields wherever it can be interrupted. After every 16 ms of work it waits for pause(),
  // which lets the page draw and answers whether to go on. Resolves to { done, value }; done is false when it was told to stop.
  async function inSlices(work, pause) {
    for (let last = performance.now(); ;) {
      const step = work.next();
      if (step.done) return step;
      if (step.value !== 'progress' && performance.now() - last <= 16) continue;
      if (!await pause()) return { done: false };
      last = performance.now();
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

  function* equipment(slot, pair, inventory, model, labels) {
    if (!model.SLOTS.some(({ key }) => inventory?.gear?.[key]?.some(Boolean))) return;
    // 那一頁沒打勾的不算：裝備已經刪掉的，還有和那一頁的「場上」同類的
    const ticks = model.onGear(inventory.conds || [], inventory.gear), shown = model.oneOfEach([...ticks, ...model.fieldConds(inventory.field || {})]);
    const conds = ticks.filter(c => shown.includes(c));
    const lists = model.SLOTS.map(s => {
      const items = model.unbeaten(s, (inventory.gear[s.key] || []).filter(Boolean), { labels, tags: pair.tags || [], conds });
      return items.length ? items : [null];
    });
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
      // 擋下對手的招式會反擊、解除防禦，不用再次出招：看最後是不是還在防禦
      if (s.protecting && result.units[s.action.slot].protecting && !result.steps.slice(i + 1).some(next => next.protecting && next.action.slot === s.action.slot))
        notes.push(prefix + '進入防禦狀態後未再次出招');
    });
    return [...new Set(notes)];
  }

  return { compare, measuring, measure, inSlices, clearedAt, gridScores, gridFaults, grid, heaviest, bestGrid, training, lucky, equipment, gearBonus, orders, issues };
})();
if (typeof module !== 'undefined') module.exports = CalculatorOptimizer;
