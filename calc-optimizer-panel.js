'use strict';
// 「配置優化」的面板：配置檢查、最佳石盤、裝備推薦、排軸…。候選和排名在 calc-optimizer.js，這裡是畫面、進度和套用。
let optimizerSlot = 1, optimizerGoal = 'dealt', keepGrid = false;   // keepGrid：最佳石盤保留目前選的格子
function optimizer(R) {
  const O = CalculatorOptimizer;
  const slots = S.team.flatMap((t, i) => t ? [i] : []);
  if (!slots.length) return h('p', { class: 'note' }, '請先選擇我方拍組。');
  const notes = O.issues(S, R, PAIRS);
  const output = h('div', { class: 'opt-results' });
  const status = h('p', { class: 'note', role: 'status' });
  const picker = h('select', { class: 'inp', 'aria-label': '分析拍組', onchange: () => { optimizerSlot = Number(picker.value); reset(); } },
    slots.map(i => h('option', { value: i, selected: i === optimizerSlot }, SLOT_ZH[i] + '・' + PAIRS[S.team[i].pairId].name)));
  // 分析目標：有傷害的招式各一項，同一招用幾次就加幾次
  const aimed = new Map();
  for (const s of R.steps) {
    if (s.foe || s.action.paused || !(s.opt?.attack || Object.keys(s.hits).length || s.extra?.length)) continue;
    const key = `move:${s.action.slot}:${s.opt.key}`, move = aimed.get(key) || { name: s.opt.name, slot: s.action.slot, n: 0 };
    aimed.set(key, { ...move, n: move.n + (s.charging || s.protecting ? 0 : 1) });
  }
  const canClear = Object.values(R.foes).some(f => f.present && Number.isFinite(f.maxHp));   // 傷害挑戰、激鬥訓練的對手打不倒
  const goals = [['dealt', '實際扣血（道館對戰）'], ['raw', '溢出前傷害（測試輸出上限）'], ...(canClear ? [['fewest', '最少行動擊倒（攻略關卡）'], ['chance', '擊倒成功率（評估穩定性）']] : [])];
  // 選的那一招不在了（刪掉、停用、換模式）就先比實際扣血；復原之後選的還在
  let goal = aimed.has(optimizerGoal) || goals.some(([k]) => k === optimizerGoal) ? optimizerGoal : 'dealt';
  const option = ([k, text]) => h('option', { value: k, selected: k === goal }, text);
  const target = h('select', { class: 'inp', 'aria-label': '分析目標', onchange: () => { goal = optimizerGoal = target.value; reset(); } }, goals.map(option),
    aimed.size > 0 && h('optgroup', { label: '指定招式傷害（測試核拍配置）' }, [...aimed].map(([k, m]) =>
      option([k, `${PAIRS[S.team[m.slot].pairId].name}・${m.name}${m.n > 1 ? `（用 ${m.n} 次）` : ''}`]))));
  const goalNote = h('p', { class: 'note' });
  const stuck = R.steps.flatMap((s, i) => s.unusable ? [i + 1] : []), cleared = O.clearedAt(R);
  const stuckText = (list, end) => list.length ? `目前第 ${list.join('、')} 筆放不出來${end}` : '';
  const stop = h('button', { type: 'button', class: 'btn', hidden: true, onclick: () => { stopped = true; } }, '停止搜尋');
  const modes = [['best','最佳石盤'], ['grid','石盤收益'], ['equipment','裝備推薦'], ['lucky','幸運技能'], ['training','培養收益'], ['orders','最佳排軸']];
  // 剛打完數字、還沒重畫：先重畫再算一次，結果才不會照舊的數字算，也不會跟著舊的畫面一起消失
  function retyped(mode) {
    if (!redrawDue) return false;
    render();
    app.querySelector(`[data-fk="opt:${mode}"]`)?.click();
    return true;
  }
  const buttons = modes.map(([mode, label]) => h('button', { type: 'button', class: 'btn', 'aria-pressed': 'false', 'data-fk': 'opt:' + mode,
    onclick: () => {
      if (retyped(mode)) return;
      search(mode).catch(err => { stop.hidden = true; status.textContent = '分析失敗：' + err.message; });
    } }, label));
  const keep = h('label', { class: 'chk', hidden: true }, h('input', { type: 'checkbox', checked: keepGrid, 'data-fk': 'opt:keep',
    onchange: e => { keepGrid = e.target.checked; buttons[0].click(); } }), '保留目前選的格子，只用剩下的能量');
  let revision = 0, stopped = false;
  function reset() {
    revision++;
    stopped = false;
    stop.hidden = keep.hidden = true;
    buttons.forEach(b => b.setAttribute('aria-pressed', 'false'));
    output.replaceChildren();
    status.textContent = `選擇項目，以${goalName()}比較。套用後可復原。`;
    goalNote.textContent = {
      dealt: !canClear || cleared < 0 ? '' : '對手已經全部倒下，扣血不會再增加。要繼續比較，把分析目標改成「溢出前傷害」。',
      raw: '包含溢出的傷害。假設對手不會倒下，每一筆行動都打得到，所以可能比行動清單上的總和多。',
      fewest: '只算我方行動，停用的和退場的不算。筆數一樣時，溢出前傷害多的排前面。照目前勾的要害、命中和傷害亂數計算。對手倒下前有我方行動放不出來（例如拍組倒數沒結束，或選的招式這時不能用），就不算擊倒。'
        + stuckText(stuck.filter(n => cleared < 0 || n <= cleared + 1), '，要先調整。'),
      chance: '模擬整串行動 100 次，看幾次能打倒全部對手。最佳石盤先模擬 20 次，取排名前 5 的石盤，再從前 5 種不同評分中各取 1 組，連同換格前的最佳配置，去重後各模擬 100 次。傷害亂數、要害、命中和機率效果都照機率抽，不看我方行動勾的「擊中要害」和「沒命中」。對手倒下前有我方行動放不出來（例如拍組倒數沒結束，或選的招式這時不能用），也算失敗。差幾 % 可能只是運氣。'
        + stuckText(stuck, '。'),
    }[goal] ?? '這一招用幾次就加幾次，包含追加傷害和溢出的傷害。假設對手不會倒下。';
    goalNote.hidden = !goalNote.textContent;
  }
  function goalName() {
    return { dealt: '總傷害', raw: '溢出前傷害', fewest: '擊倒全部對手的行動數', chance: '擊倒成功率' }[goal] || `「${aimed.get(goal).name}」的傷害`;
  }
  const measure = (d, result, trials, reads) => O.measuring(goal, result, options => runPlan(d, { ...options, ranking: true, reads }), trials);   // 用 yield* 取結果
  const goalText = m => goal === 'fewest' ? (m.value == null ? (m.stuck ? '有行動放不出來，不算擊倒' : '沒有打倒全部對手') : `${m.value} 筆行動打倒全部對手`)
    : goalName() + ' ' + (goal === 'chance' ? Math.round(m.value * 100) + '%' : fmt(m.value));
  // 和目前（now）差多少。筆數或成功率一樣時，寫決定先後的傷害差多少
  function goalDiff(m, now, word = '差值') {
    const delta = m.value - now.value, dealt = m.dealt - now.dealt, raw = m.raw - now.raw;
    if (goal === 'chance') return delta ? `${word} ${signed(delta * 100)} 個百分點` : '和目前相同' + (dealt ? '，平均扣血 ' + signed(dealt) : raw ? '，溢出前傷害 ' + signed(raw) : '');
    if (goal !== 'fewest') return `${word} ${signed(delta)}` + (now.value ? `（${delta > 0 ? '+' : ''}${pct(delta / now.value)}）` : '');
    if (m.value == null) return now.value != null ? '目前的配置打得倒' : m.stuck !== now.stuck ? `放不出來的行動${m.stuck < now.stuck ? '少' : '多'} ${Math.abs(m.stuck - now.stuck)} 筆` : dealt || !raw ? '扣血 ' + signed(dealt) : '扣血一樣，溢出前傷害 ' + signed(raw);
    return now.value == null ? (now.stuck ? '目前的配置有行動放不出來' : '目前的配置打不倒') : delta ? `比目前${delta < 0 ? '少' : '多'} ${Math.abs(delta)} 筆` : '和目前一樣' + (raw ? '，溢出前傷害 ' + signed(raw) : '');
  }
  reset();
  const signed = n => (n > 0 ? '+' : '') + fmt(n);
  // 招式要重選的提示在配置檢查列過了，和這裡比較的配置無關
  const warned = s => s.warn.filter(w => w !== s.lost);
  // 目前沒問題、換了配置才出問題的行動，例如少了倒數加速，拍組招式還不能使出（傷害照樣算進總傷害）
  const broken = result => result.steps.flatMap((s, k) => warned(R.steps[k]).length ? [] : warned(s).map(w => `第 ${k + 1} 筆・${w}`));
  // 跑一次搜尋。每 16 毫秒停一下，讓畫面更新、按得到「停止搜尋」；按了停止，回傳的 done 是 false。
  // 換了拍組或目標、整頁重畫過，舊的搜尋就不能再動畫面：回傳 null
  async function run(work, progress) {
    const version = revision, current = () => version === revision && output.isConnected;
    const end = await O.inSlices(work, async () => {
      status.textContent = progress();
      // 切到別的分頁時，瀏覽器一秒以上才叫一次計時器，改用不會被拖慢的訊息
      await new Promise(resolve => {
        if (!document.hidden) { setTimeout(resolve, 0); return; }
        const { port1, port2 } = new MessageChannel();
        port1.onmessage = resolve;
        port2.postMessage(null);
      });
      return current() && !stopped;
    });
    return current() ? end : null;
  }
  // 搜尋連著中心、不超過能量預算的石盤。先避開會讓行動出問題的
  async function searchGrid(i, slot, pair) {
    const budget = gridBudget(slot), faults = O.gridFaults(slot, pair, budget);
    const planOf = grid => ({ ...S, team: S.team.map((t, k) => k === i ? { ...slot, grid } : t) });
    const confirmed = new Map(), scores = O.gridScores(pair);
    let count = 0, finals = false;
    function* find() {
      const steps = O.bestGrid(slot, pair, budget, keepGrid, goal);
      let step = steps.next();
      while (!step.done) {
        const { grid, trials, final } = step.value;
        finals = !!final;
        yield;
        const { found, reads, save } = scores(grid, trials);
        let entry = found;
        if (!entry) {
          const d = planOf(grid), result = runPlan(d, { ranking: true, reads });
          entry = save(yield* measure(d, result, trials, reads), broken(result).length);
        }
        const { m, rank } = entry;
        if (final) confirmed.set(grid, m);
        else count++;
        step = steps.next(rank);
      }
      const grid = step.value;
      if (!grid) return null;
      const d = planOf(grid), result = runPlan(d);
      return { grid, problems: broken(result), m: confirmed.get(grid) ?? (yield* measure(d, result)), now: yield* measure(S, R) };
    }
    const end = await run(find(), () => finals ? '正在複算候選石盤…' : '已試算 ' + count + ' 組…');
    if (!end) return;
    stop.hidden = true;
    if (!end.done) { status.textContent = '已停止，還沒有結果。'; return; }
    status.textContent = (rolling(S) && goal !== 'chance' ? '目前用擲骰計算，這是照這一次擲出的結果找的，重擲後不一定最好。' : '') + `先避開會讓招式放不出來的石盤，再比${goalName()}；` + '計量槽、回復、防禦這類格子可能被換掉，要留的先選好，再勾上面的「保留」。只選連得到中心、招式等級足夠的格子，不超過能量預算 ' + budget + ' 點。已試算 ' + count + ' 組。';
    const cells = ids => pair.grid.filter(c => ids.includes(c.cell));
    const bad = [faults.over && `超出 ${faults.over} 點能量`, faults.apart && `${faults.apart} 格沒有連到中心`, faults.locked && `${faults.locked} 格的招式等級不夠`].filter(Boolean).join('、');
    output.append(h('div', { class: 'opt-best' },
      bad && h('p', { class: 'notice is-warn' }, '目前的石盤在遊戲裡選不出來：' + bad + '。'),
      end.value ? found(end.value) : h('p', { class: 'note' }, '目前選的格子沒辦法全部保留。請先取消一些格子，或不要勾選保留。')));
    function found({ grid, problems, m, now }) {
      const added = cells(grid.filter(c => !slot.grid.includes(c))), removed = cells(slot.grid.filter(c => !grid.includes(c)));
      if (!m.dealt) return h('p', { class: 'note' }, '目前的行動沒有造成傷害，沒有東西可以比較。');
      // 目前的石盤合規則時，只推薦真的比較好的：成功率少模擬幾次時看起來比較好，仔細算不一定
      if (!added.length && !removed.length || !bad && O.compare(m.rank, now.rank) <= 0) return h('strong', null, keepGrid && slot.grid.length ? '保留目前的格子後，這次搜尋沒有找到更好的組合。' : '找不到更好的石盤，建議保留目前的配置。');
      const used = cells(grid).reduce((sum, c) => sum + (c.energy || 0), 0);
      // 名稱一樣的格子合成一項
      const chips = (label, list) => list.length > 0 && h('div', null, h('small', null, `${label} ${list.length} 格`), h('div', { class: 'chips' },
        [...new Set(list.map(c => c.name))].map(name => h('span', { class: 'chip' }, name + (n => n > 1 ? ' ×' + n : '')(list.filter(c => c.name === name).length)))));
      return [h('div', { class: 'opt-row' }, h('div', null, h('strong', null, goalText(m)),
          h('p', { class: 'note' }, goalDiff(m, now, '比目前') + (goal === 'dealt' && m.value === now.value && m.raw > now.raw ? '，扣血已經到頂；溢出傷害多 ' + fmt(m.raw - now.raw) : '')),
          h('small', null, `能量 ${used}/${budget}・${grid.length} 格`)),
        h('button', { type: 'button', class: 'btn is-main', onclick: () => retyped('best') || undoable('acts', '已套用最佳石盤。', () => { slot.grid = grid; }) }, '套用')),
        problems.length > 0 && h('p', { class: 'notice is-warn' }, '套用後會多出的問題：' + problems.join('、')),
        chips('加入', added), chips('移除', removed),
        [...O.grid({ ...slot, grid }, pair, budget)].some(r => !r.selected) && h('p', { class: 'note' }, `還有 ${budget - used} 點能量，可以自己選其他格子。`)];
    }
  }
  async function search(mode) {
    reset();
    buttons[modes.findIndex(([k]) => k === mode)].setAttribute('aria-pressed', 'true');
    const i = Number(picker.value), slot = S.team[i], pair = PAIRS[slot.pairId];
    if (mode === 'best') { stop.hidden = keep.hidden = false; status.textContent = '計算中…'; return searchGrid(i, slot, pair); }
    const order = mode === 'orders', gear = mode === 'equipment', grid = mode === 'grid';
    const turns = S.actions.filter(a => !a.foe && !a.paused).length;
    const originalKeys = new Map(R.steps.map((step, index) => [S.actions[index], step.opt?.key]));
    // 目前排軸已有警告的行動，換順序後仍有警告不算新問題；只排除多出警告的排軸。招式要和目前算的一樣，或換回原本選的那一招（目前是先用別招代替的）
    const originalWarned = new Set(R.steps.flatMap((step, index) => warned(step).length ? [S.actions[index]] : []));
    const description = order ? (turns <= 6 ? '固定對手行動和已停用的行動位置，全排列我方行動。' : '固定對手行動和已停用的行動位置，搜尋所有兩筆互換。') :
      gear ? '讀取裝備比較頁的候選與勾選條件，逐招判斷屬性、分類及場地。替換所選拍組的攻擊、特攻與裝備加成。同一個部位裡，有別件樣樣不輸的裝備先略過。' :
      grid ? '每次加入或移除一格。加入時連同接到中心要經過的格子一起算，超過能量預算的不列；移除時連同會因此斷開的格子一起算。' : `其他配置保持不變，依${goalName()}排序。`;
    const candidates = order ? O.orders(S.actions) : gear ? O.equipment(slot, pair, readJSON('gym5-gear-v1'), GearModel, gearLabels)
      : grid ? O.grid(slot, pair, gridBudget(slot)) : mode === 'training' ? O.training(slot, pair) : O.lucky(slot, pair, E.LUCKY);
    // 筆數和成功率不能分攤到每一格、每點能量；用別招代替的行動會影響這兩個，所以要列出來
    const damage = goal !== 'fewest' && goal !== 'chance';
    const rows = [];
    let now, count = 0, skipped = 0;
    function* tryAll() {
      now = yield* measure(S, R);
      // 先讓「停止搜尋」生效，才開始累積候選結果。
      if (goal === 'chance') yield 'progress';
      for (const candidate of candidates) {
        yield;
        const d = order ? { ...S, actions: candidate.actions } : { ...S, team: S.team.map((t, k) => k === i ? { ...slot, ...candidate.patch } : t) };
        const result = runPlan(d);
        if (order && result.steps.some((s, j) => !s.action.paused && ((warned(s).length && !originalWarned.has(candidate.actions[j])) || !s.opt || ![originalKeys.get(candidate.actions[j]), s.action.key].includes(s.opt.key)))) {
          count++; skipped++; continue;
        }
        const m = yield* measure(d, result);
        count++;
        rows.push({ ...candidate, m, warnings: result.steps.flatMap(damage ? warned : s => s.warn) });
        if ((gear || order) && rows.length > 10) {
          rows.sort((a, b) => O.compare(b.m.rank, a.m.rank));
          rows.length = 10;
        }
      }
    }
    stop.hidden = false;
    status.textContent = '計算中…';
    const end = await run(tryAll(), () => '已試算 ' + count + ' 組…');
    if (!end) return;
    stop.hidden = true;
    if (!end.done && !rows.length) { status.textContent = '已停止，還沒有結果。'; return; }
    rows.sort((a, b) => O.compare(b.m.rank, a.m.rank));
    const prefix = end.done ? '' : '已停止，僅列部分結果。';
    status.textContent = prefix + description + ' 已試算 ' + count + ' 組。' + (count - skipped > rows.length ? '列出前 10 組。' : '') + (skipped ? '排除新增警告或招式不符的 ' + skipped + ' 組。' : '');
    if (!rows.length) {
      output.append(gear ? h('a', { class: 'lnk', href: 'gear.html' }, '前往裝備比較新增候選裝備') :
        h('p', { class: 'note' }, order ? '沒有可比較的其他排軸，請確認我方行動筆數及出招條件。' : '沒有可比較的項目。'));
      return;
    }
    const best = rows[0].m;
    output.append(h('strong', null, '目前' + goalText(now)),
      h('p', { class: 'note' }, (damage ? best.value > now.value : O.compare(best.rank, now.rank) > 0) ? '試算過最好的：' + (now.value == null && best.value != null ? goalText(best) : goalDiff(best, now, '比目前')) : '試算過的配置都沒有比目前好。'),
      h('div', { class: 'opt-list' }, rows.map(row => {
        const contribution = (row.m.value - now.value) * (row.selected ? -1 : 1);
        const efficiency = row.energy ? '・每點能量收益 ' + signed(contribution / row.energy) : '';
        return h('div', { class: 'opt-row' },
          h('div', null, h('strong', null, row.label),
            h('p', { class: 'note' }, goalText(row.m) + '・' + goalDiff(row.m, now)),
            grid && h('small', null, '能量 ' + row.energy + (damage ? (row.cells > 1 ? '・這 ' + row.cells + ' 格貢獻 ' : '・此格貢獻 ') + signed(contribution) + efficiency : '')),
            row.warnings.length > 0 && h('p', { class: 'warn' }, row.warnings.join('、'))),
          h('button', { type: 'button', class: 'btn', onclick: () => grid && retyped('grid') || undoable('acts', '已套用：' + row.label, () => {
            if (order) { S.actions = row.actions; S.det = { 'acts:optimize': true }; }
            else Object.assign(slot, row.patch, gear && { extra: { ...slot.extra, atk: row.patch.extra.atk, spa: row.patch.extra.spa } });   // 額外速度照現在的
          }) }, '套用'));
      })));
  }
  return h('div', { class: 'optimizer card' },
    foldOut('acts:issues', '', notes.length > 0, '配置檢查・' + notes.length + ' 項提示',
      notes.length ? h('ul', null, notes.map(text => h('li', null, text))) : h('p', { class: 'note' }, '未發現已知問題。')),
    h('div', { class: 'opt-picks' }, fld('分析拍組', picker), fld('分析目標', target)), goalNote, h('div', { class: 'opt-buttons' }, buttons, stop), keep, status, output);
}
