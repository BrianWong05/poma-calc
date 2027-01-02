'use strict';
// 行動清單：一筆行動的卡片，新增、複製、移動、拖曳排序和批次編輯，還有固定在下面的那一列。

let batch = null;   // 批次編輯勾選的行動；snap＝最後一次勾選時的計算

// 固定在頂端的分頁列有多高；寬版沒有分頁列，手機橫放時它不固定
function tabsHeight() {
  const tabs = app.querySelector('.calc-tabs');
  return tabs && getComputedStyle(tabs).position === 'sticky' ? tabs.offsetHeight : 0;
}
// 上面的分頁列和下面的總傷害列之間，看得到的範圍
const clearRoom = () => [tabsHeight() + 8, app.querySelector('.action-dock').getBoundingClientRect().top - 8];
function reveal(box) {
  const [top, bottom] = clearRoom(), offset = Math.min(box.top - top, Math.max(0, box.bottom - bottom));
  if (offset) window.scrollBy(0, offset);
}
function revealAction(index, highlight = false) {
  const card = app.querySelectorAll('.act')[index];
  if (!card) return;
  const box = card.getBoundingClientRect(), [top, bottom] = clearRoom();
  // 卡片過高時，移動和複製優先保留工具列，新增和展開則顯示頂端。
  const anchor = highlight && box.height > bottom - top ? card.querySelector('.tools').getBoundingClientRect() : box;
  reveal(anchor);
  if (highlight) {
    card.classList.add('highlight');
    setTimeout(() => card.classList.remove('highlight'), 1100);
  }
}

function batchEditor(R) {
  const chosen = S.actions.filter(a => batch.has(a));
  const targets = S.actions.filter((a, i) => batch.has(a) && !a.foe && R.steps[i].opt?.pickFoe);
  // 一次改 list 這幾筆
  const edit = (text, list, change) => buttonEl({ class: 'btn', disabled: !list.length, onclick: () => {
    editingAction = null;
    undoable('acts', `已批次編輯 ${list.length} 筆行動。`, change);
  } }, text);
  const all = chosen.length === S.actions.length;
  return div('batch-editor card',
    div('line',
      btn(null, () => { batch = new Set(all ? [] : S.actions); batch.snap = pack(); render(); }, all ? '取消全選' : '全選'),
      h('span', null, '已選 ' + chosen.length + ' 筆'),
      edit('複製所選', chosen, () => {
        const copies = chosen.map(a => ({ ...structuredClone(a), id: ++S.seq, seed: newSeed() }));
        S.actions.splice(S.actions.indexOf(chosen.at(-1)) + 1, 0, ...copies);
      }),
      edit('刪除所選', chosen, () => { S.actions = S.actions.filter(a => !batch.has(a)); })),
    div('line', small('更改單體目標（' + targets.length + ' 筆）'),
      POS.filter(p => R.foes[p].present).map(p => edit('打' + POS_ZH[p], targets, () => targets.forEach(a => { a.target = p; })))),
    R.steps.map((s, i) => {
      const a = S.actions[i];
      return h('label', { class: 'batch-row' }, h('input', { type: 'checkbox', checked: batch.has(a), 'data-fk': 'batch:' + i,
        onchange: e => { if (e.target.checked) batch.add(a); else batch.delete(a); batch.snap = pack(); render(); } }),
        (i + 1) + '・' + (a.foe ? '對手' + POS_ZH[a.foe] : R.units[a.slot]?.name) + '・' + (s.opt?.name || '未選招式') +
        (s.opt?.pickFoe ? ' → ' + POS_ZH[a.target || 'center'] : ''));
    }));
}

function moveAction(from, to) {
  if (from === to) return;
  S.actions.splice(to, 0, S.actions.splice(from, 1)[0]);
  render();
  revealAction(to, true);
}

// 只在握把上接管觸控，卡片其餘部分仍可捲動。
function startSort(e, from) {
  if (!e.isPrimary || e.button !== 0) return;
  const grip = e.currentTarget;
  const rows = [...grip.closest('.acts').querySelectorAll('.act')];
  const dock = app.querySelector('.action-dock');
  const tabs = app.querySelector('.calc-tabs');
  let y = e.clientY, to = from, frame, dragging = false;
  grip.setPointerCapture(e.pointerId);
  function update(final = false) {
    if (!grip.isConnected) return;
    if (!dragging && Math.abs(y - e.clientY) < 5) return;
    dragging = true;
    rows[from].classList.add('sorting');
    const top = Math.max(0, tabs?.getBoundingClientRect().bottom || 0);
    const bottom = dock.getBoundingClientRect().top;
    const speed = y < top + 40 ? -10 : y > bottom - 40 ? 10 : 0;
    if (speed && !final) window.scrollBy(0, speed);
    rows[to].classList.remove('drop-before', 'drop-after');
    const above = rows.findIndex((row, i) => i < from && y < row.getBoundingClientRect().bottom);
    const below = rows.findLastIndex((row, i) => i > from && y > row.getBoundingClientRect().top);
    to = below >= 0 ? below : above >= 0 ? above : from;
    if (to !== from) rows[to].classList.add(to < from ? 'drop-before' : 'drop-after');
    if (speed && !final) frame = requestAnimationFrame(() => update());
  }
  function finish(event) {
    if (event.pointerId !== e.pointerId) return;
    cancelAnimationFrame(frame);
    if (event.type === 'pointerup') {
      y = event.clientY;
      update(true);
    }
    rows[from].classList.remove('sorting');
    rows[to].classList.remove('drop-before', 'drop-after');
    grip.onpointermove = grip.onpointerup = grip.onlostpointercapture = null;
    if (event.type === 'pointerup') moveAction(from, to);
  }
  grip.onpointermove = event => {
    if (event.pointerId !== e.pointerId) return;
    y = event.clientY;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => update());
  };
  grip.onpointerup = grip.onlostpointercapture = finish;
}

function copyAction(idx, at = idx + 1) {
  const duplicate = { ...structuredClone(S.actions[idx]), id: ++S.seq, seed: newSeed() };
  delete duplicate.fold;
  if (simpleActions) editingAction = duplicate;
  S.actions.splice(at, 0, duplicate);
  focusNext = `act:${duplicate.id}:copy`;
  render();
  revealAction(at, true);
}

function actRow(R, s, idx) {
  const { action: a, unit: u, opts, opt: o } = s;
  const nth = stepLabel(idx), fk = key => `act:${a.id}:${key}`;
  const foeName = p => `對手${POS_ZH[p]}・${R.foes[p].mon}`, foeAt = p => `${POS_ZH[p]} ${R.foes[p].mon}`;
  const actor = s.foe ? foeName(s.foe) : u?.name || `${SLOT_ZH[a.slot]}（空位）`;
  const paused = a.paused === true, syncClass = o?.kind === 'sync' ? ' sync-step' : '';
  const folded = simpleActions ? editingAction !== a : !!a.fold;
  const fold = () => {
    if (simpleActions) editingAction = folded ? a : null;
    else ovSet(a, 'fold', !folded, false);
    focusNext = fk('fold');
    render();
    revealAction(idx);
  };
  const copy = () => copyAction(idx);
  const del = () => undoable('del', `已刪除${nth}：${actor}${o ? '・' + o.name : ''}`, () => { S.actions.splice(idx, 1); }, idx);
  const tool = (key, label, onclick, attrs, icon = key) => withIcon(buttonEl({ class: 'btn is-icon', 'aria-label': label, title: label.replace(nth, ''),
    'data-fk': fk(key), onclick, ...attrs }), icon);
  const wide = { class: 'btn is-icon t-wide' };
  const foldWord = folded ? '展開' : '收合', foldIcon = folded ? 'unfold' : 'fold';
  const more = buttonEl({ class: 'btn is-icon t-more', 'aria-label': nth + '的更多動作', title: '更多',
    popovertarget: `act-menu-${a.id}`, 'data-fk': fk('more') });
  const insert = add => () => insertAction(add, runPlan({ ...S, actions: S.actions.slice(0, idx) }), idx, true);
  const canAct = s.alive.some(Boolean);
  const menu = toolMenu(more, nth + '的更多動作', 208, [
    !paused && [foldIcon, foldWord, fold],
    ['copy', '複製', copy],
    canAct && ['insert', '在這筆前插入我方行動', insert(addAction)],
    canAct && POS.some(p => R.foes[p].present) && ['insert', '在這筆前插入對手行動', insert(addFoeAction)],
    ['del', '刪除', del]]);
  const tools = div('tools',
      buttonEl({ class: 'btn pause-step', 'data-fk': fk('pause'), 'aria-label': (paused ? '啟用' : '停用') + nth,
        onclick: () => { ovSet(a, 'paused', !paused, false); render(); } }, paused ? '啟用' : '停用'),
      S.actions.length > 1 && h('span', { class: 'grip', title: '拖曳調整順序', 'aria-hidden': 'true',
        onpointerdown: e => startSort(e, idx) }, '⠿'),
      !paused && tool('fold', foldWord + nth, fold, { ...wide, 'aria-expanded': String(!folded) }, foldIcon),
      tool('copy', '複製' + nth, copy, wide),
      tool('up', nth + '往上移', () => moveAction(idx, idx - 1), { disabled: idx === 0 }),
      tool('down', nth + '往下移', () => moveAction(idx, idx + 1), { disabled: idx === S.actions.length - 1 }),
      tool('del', '刪除' + nth, del, wide),
      withIcon(more, 'more'), menu);
  if (paused) {
    return h('li', { class: 'act card is-folded paused-step' + syncClass },
      h('span', null, `${idx + 1} · ${s.foe || u ? actor : SLOT_ZH[a.slot]} · ${o.name}`), tools);
  }
  const picker = (key, label, ...rest) => actionPicker(fk(key), `${nth}・${label}`, ...rest);
  const allies = R.units.map((unit, i) => {
    const pair = S.team[i] && PAIRS[S.team[i].pairId];
    return { value: i, name: unit?.name || `${SLOT_ZH[i]}（空位）`, disabled: !s.alive[i] && i !== a.slot,
      icon: () => PairPicker.icon(pair), detail: () => [SLOT_ZH[i], pair?.mon].filter(Boolean).join('・') };
  });
  // 對手也可以行動：這一筆就是那隻對手用哪一招打我方
  const foes = POS.filter(p => p === s.foe || R.foes[p].present).map(p => ({ value: p, name: foeName(p), icon: () => foePortrait(p, R.foes[p].mon), detail: () => '使出招式打我方' }));
  const moves = s.foe ? opts.map(({ key, name, move: m, aim, sync, noData }) => ({ value: key, name, icon: sync ? () => statusIcon('sync-move') : null,
    detail: () => noData ? '打我方一組或全體' : aim ? typeLabel(m.typeKey, `・${m.cat}・${aim === 'one' ? '單體' : aim === 'all' ? '全體' : '拍組招式'}`) : m.cat })) : opts.map(x => {
    const icon = { sync: 'sync-move', max: 'dynamax' }[x.kind] || (x.move.group === 'buddy' ? 'bmove' : null);
    return { value: x.key, name: x.name,
      icon: icon ? () => statusIcon(icon) : null,
      detail: () => x.attack ? typeLabel(x.move.type || u.pair.type, `・${x.group}`) : x.group };
  });
  if (!s.foe && s.alive[a.slot]) moves.push({ value: M.FAINT.key, name: M.FAINT.name, detail: () => '這一步退場，之後不能再行動' });
  const who = picker('slot', '誰行動', s.foe || a.slot, [...allies, ...foes],
    v => { if (POS.includes(v)) { a.foe = v; a.slot = hitSlot(R, v); } else { delete a.foe; a.slot = v; } a.key = ''; delete a.boosts; delete a.actor; delete a.all; delete a.miss; delete a.syncCut; }, '選擇拍組');
  const mv = picker('key', '招式', o?.key, moves,
    v => { a.key = v; delete a.syncCut; delete a.boosts; delete a.all; if (a.actor?.hpPct === 0) delete a.actor.hpPct; }, '選擇招式', 1, !!a.key && a.key !== o?.key);
  const living = allies.filter(({ value }) => s.alive[value]);
  const tg = o?.pickFoe ? picker('target', '目標',
    (S.mode === 'challenge' || S.mode === 'sparring') && !R.foes.left.present ? 'center' : a.target || 'center',
    POS.filter(p => S.mode === 'gym' || R.foes[p].present).map(p => ({
      value: p, name: `打${POS_ZH[p]}・${R.foes[p].mon}`, icon: () => foePortrait(p, R.foes[p].mon),
    })), v => { a.target = v; }, '選擇目標')
    : o?.pickAlly ? picker('ally', '對象', a.ally ?? a.slot,
      living.map(({ value, name, icon }) => ({ value, name: `給${name}`, icon })), v => { a.ally = v; }, '選擇對象')
    : o && (o.aim === 'one' || o.aim === 'pick') ? picker('hits', '打我方哪一組',
      s.all ? 'all' : s.alive[a.slot] ? a.slot : s.alive.indexOf(true),
      [...living.map(({ value, name, icon }) => ({ value, name: `打${SLOT_ZH[value]}・${name}`, icon })),
        ...(o.aim === 'pick' ? [{ value: 'all', name: '打我方全體' }] : [])],
      v => { a.all = v === 'all'; if (!a.all) a.slot = v; }, '選擇目標') : null;
  // 要害機率是 0% 或 100% 時勾不勾都一樣，不給勾，直接寫結果
  // 被動的追加傷害（破滅之願等）另外列在招式打到的對手後面，要害勾選也管它
  const extras = s.extra || [];
  const pc = critRates(s);   // 每一下機率不同的連續攻擊寫範圍
  const hitPos = POS.filter(p => s.hits[p]);
  // 會打出傷害的行動：攻擊招式，或瀕死前使出大爆炸的「瀕死退場」、帶出追加傷害的變化招式。只進入等待攻擊（或防禦狀態）的那一次不算
  const attacks = o && (o.attack && !s.charging && !s.protecting || hitPos.length > 0 || extras.length > 0);
  const fixed = pc.length > 0 && (pc.every(p => p >= 1) || pc.every(p => p <= 0));
  // 勾選框旁邊寫發生的機率：要害只看勾不勾會不一樣的目標（全體招式各目標不同時寫範圍），沒命中＝100% − 命中率
  const odds = t => h('small', { class: 'odds' }, t);
  const critPct = [...new Set(pc.filter(p => p > 0 && p < 1).map(p => Math.round(p * 100)))].sort((x, y) => x - y);
  const critOdds = critPct.length ? odds(critPct.length > 1 ? `${critPct[0]}–${critPct.at(-1)}%` : `${critPct[0]}%`) : null;
  const crit = !attacks ? null : fixed ? span('locked', pc[0] >= 1 ? [statusIcon('sure-crit-next'), '必中要害'] : '不會擊中要害')
    : chk(fk('crit'), ['擊中要害', critOdds], a.crit === '1', v => { a.crit = v ? '1' : '0'; }, false, 'sure-crit-next');
  // 必中的招式、拍組招式、極巨化招式不會沒命中，只進入等待攻擊的那一筆不會攻擊，都不給勾
  const miss = o && o.canMiss ? chk(fk('miss'), ['沒命中', s.acc != null ? odds(`${s.accMax > s.acc ? 100 - s.accMax + '–' : ''}${100 - s.acc}%`) : null], a.miss === true, v => ovSet(a, 'miss', v, false)) : null;
  // 沒有對手招式資料時：隊上有「受到火屬性的招式攻擊時」「受到物理招式攻擊時」這種效果才給勾
  const foeTypes = s.foe ? s.foeMoveTypes.map(t => chk(fk('foeType:' + t), `${E.TYPE_ZH[t]}屬性`, a.foeMoveType === t, v => ovSet(a, 'foeMoveType', v && t, false))) : [];
  if (s.foeMovePhys) foeTypes.push(chk(fk('foePhys'), '物理招式', a.foeMovePhys === true, v => ovSet(a, 'foeMovePhys', v, false)));
  // 真的擲骰時：這一筆有擲骰才給「重抽」，只換這一筆的種子
  const reroll = rolling(S) && s.rolled ? buttonEl({ class: 'btn', 'aria-label': nth + '重新抽', 'data-fk': fk('reroll'), onclick: () => { a.seed = newSeed(); render(); } }, '重抽') : null;
  const rollNotes = rolling(S) ? s.events.filter(t => t.includes('擲骰')) : [];
  // 打不出傷害的行動直接列出變化；對手行動整筆都是變化，全部列。只進入等待攻擊的那一筆，等待寫在下面的提示裡，不佔兩個名額
  const waiting = s.charging ? `進入等待攻擊狀態，再次選擇「${o.name}」才會攻擊` : s.protecting ? `進入防禦狀態，再次選擇「${o.name}」才會攻擊` : null;
  const told = s.events.filter(t => !rollNotes.includes(t) && !(waiting && (t.endsWith('進入等待攻擊狀態') || t.endsWith('進入防禦狀態')))), shown = s.foe ? told : told.slice(0, 2);
  const rawDamage = hit => hit.dealt + hit.overkill;
  const hits = [...Object.values(s.hits), ...extras];
  const sum = hits.reduce((t, hit) => t + rawDamage(hit), 0);
  const dealt = hits.reduce((t, hit) => t + hit.dealt, 0);
  const share = R.total > 0 && span('portion', '佔總傷害 ' + pct(dealt / R.total));
  // 傷害是 0 的原因（規則、目標已被打倒…）寫在數字下面，不用打開算式才知道；勾了沒命中的不用再寫一次
  const zeroWhy = [...new Set(hitPos.map(p => s.hits[p].zero).filter(z => z && z !== '沒命中'))].map(z => {
    const at = hitPos.filter(p => s.hits[p].zero === z);
    return (at.length === hitPos.length ? '' : at.map(foeAt).join('、') + ' ') + `傷害是 0（${z}）`;
  });
  // 對手都倒下（或都不在場）之後的攻擊沒有打到任何對象
  if (o?.attack && !hitPos.length && !Object.keys(s.activeStages.foes).length) zeroWhy.push('傷害是 0（場上已經沒有對手）');
  // 選的那一隻已經倒下或不在場時，會改打別隻
  const redirected = s.redirect && `${foeAt(s.redirect.from)}${R.foes[s.redirect.from].present ? '已經倒下' : '不在場'}，改打${foeAt(s.redirect.to)}`;
  // 對手行動那一筆的傷害只有反擊，0 的原因也寫出來
  if (s.foe) for (const x of extras) if (x.zero) zeroWhy.push(`${x.name}傷害是 0（${x.zero}）`);
  const form = o && formOf(s);
  const face = s.foe ? (foePortrait(s.foe, R.foes[s.foe].mon) || '對手') : PairPicker.icon(S.team[a.slot] && PAIRS[S.team[a.slot].pairId]);
  const syncCut = s.syncCutMax ? sel(fk('syncCut'), nth + '・首次命中額外減少拍組倒數', a.syncCut ?? '',
    [['', '額外減拍未指定'], ...Array.from({ length: s.syncCutMax + 1 }, (_, n) => [n, `額外減拍 ${n} 次`])],
    v => ovSet(a, 'syncCut', v && Number(v), ''), true) : null;
  if (folded) {
    return h('li', { class: 'act card is-folded' + syncClass },
      h('div', { class: 'face', 'aria-hidden': 'true' }, face),
      buttonEl({ class: 'act-summary', onclick: fold, 'aria-expanded': 'false' },
        small(idx + 1), h('span', null, actor, '・', o?.name || '未選招式', waiting ? (s.protecting ? '（防禦狀態）' : '（等待攻擊）') : '', s.warn.length ? '（注意）' : ''),
        attacks ? bold(fmt(sum), R.total > 0 && small(` (${pct(dealt / R.total)})`)) : null), tools);
  }
  const notes = [redirected, ...zeroWhy, rollNotes.join('；'), waiting, (!o?.attack || waiting) && shown.join('；')]
    .filter(Boolean).map(t => h('p', null, t));
  notes.push(...s.warn.map(w => paragraph('warn', '注意：' + w)));
  const actorStatus = s.beforeActor ? ActionState.actor(s, idx) : null;
  const flags = [actorStatus ? hpBadge(s.actingHpPct) : null, ...(actorStatus?.quickForms || []), crit, miss, syncCut, ...foeTypes, reroll].filter(Boolean);
  return h('li', { class: 'act card' + syncClass + (form ? ` is-${form}` : '') },
    div('face', face, formBadge(form), h('span', { class: 'n num', 'aria-hidden': 'true' }, idx + 1)),
    div('who', who),
    div('mv', mv),
    tg ? div('tg', tg) : null,
    tools,
    attacks || flags.length ? div('sum',
      ActionState.summary(s.activeStages, a.id),
      flags.length ? div('flags', flags) : null,
      attacks ? div('hits' + (hitPos.length + extras.length > 1 ? ' is-all' : ''),
        hitPos.map(p => div('hit', small(hitPos.length === 1 && !extras.length && !redirected ? '本次傷害' : foeAt(p)), bold(fmt(rawDamage(s.hits[p]))))),
        extras.map(x => div('hit', small(x.name + '・' + foeAt(x.pos)), bold(fmt(rawDamage(x))))),
        hits.length !== 1 && div('hit is-sum', small('合計'), bold(fmt(sum))),
        sum > dealt ? div('hit-account',
          h('span', null, '實際扣血 ', bold(fmt(dealt))), span('over', '溢出 ', fmt(sum - dealt)), share) : share) : null) : null,
    notes.length > 0 && div('notes', notes),
    toggles([
      o && s.beforeField ? ActionState.field(R, s, idx) : null,
      actorStatus,
      ActionState.foes(R, s, idx),
      { key: `act:${a.id}`, title: '算式與經過', hint: s.events.length ? `${s.events.length} 個變化` : null,
        build: () => CalcAnalysis.details(R, s, hitPos, extras, a.id) },
    ].filter(Boolean)));
}

// 機率和隨機效果：計算頁只給三種組合，引擎的「有機率的追加效果」和「隨機抽選的效果」一起切
const LUCK = {
  skip: { chanceAssume: 'skip', randomAssume: 'skip', label: '機率和隨機效果都當作沒發生' },
  best: { chanceAssume: 'apply', randomAssume: 'best', label: '機率效果當作發生，隨機效果取對傷害最有利的' },
  roll: { chanceAssume: 'roll', randomAssume: 'roll', label: '真的擲骰、隨機抽' },
};
function luckRow(R) {
  const now = luckCfg(S.config);
  // 沿用對戰模擬器的設定時可能不是這三種組合：顯示成「其他組合」，選任何一種都會生效
  const luck = Object.keys(LUCK).find(k => LUCK[k].chanceAssume === now.chanceAssume && LUCK[k].randomAssume === now.randomAssume) || 'other';
  const optLabel = key => E.CONFIG_META.find(x => x.key === key).options.find(([v]) => v === now[key])?.[1] || now[key];
  const options = Object.entries(LUCK).map(([k, x]) => [k, x.label]);
  if (luck === 'other') options.unshift(['other', `其他組合（機率：${optLabel('chanceAssume')}；隨機：${optLabel('randomAssume')}）`, true]);
  function setLuck(v, changes) {
    S.config = { ...S.config, ...changes };
    if (v === 'roll' && S.config.randomSeed == null) S.config.randomSeed = newSeed();
  }
  return div('luck',
    sel('luck:damage', '傷害亂數', damageMode(S), [['min', '傷害：最低亂數'], ['roll', '傷害：逐擊、逐目標抽取']],
      v => setLuck(v, { damageRoll: v }), true),
    sel('luck:mode', '有機率和隨機抽選的效果', luck, options,
      v => { const { chanceAssume, randomAssume } = LUCK[v]; setLuck(v, { chanceAssume, randomAssume }); }, true),
    rolling(S) ? btn('luck:reroll', () => { S.config = { ...S.config, randomSeed: newSeed() }; render(); }, '全部重新抽') : null,
    rolling(S) && R.startRolls.length ? paragraph('sec-note', '開場：' + R.startRolls.join('；') + '（只有「全部重新抽」會換）') : null);
}

const aliveSlots = R => R.units.map(u => !!u && !u.ko);
// 對手打單體時先當成打同一個位置的那一組，不在場就打第一組
const hitSlot = (R, foe) => { const alive = aliveSlots(R), i = POS.indexOf(foe); return alive[i] ? i : Math.max(0, alive.indexOf(true)); };
// 用 add 加一筆行動，R 是到那一筆之前的計算。已經沒有拍組能行動、加不進去時，停在最後一筆
function insertAction(add, R, index = S.actions.length, highlight = false) {
  add(R, index);
  const at = Math.min(index, S.actions.length - 1);
  if (simpleActions) editingAction = S.actions[at];
  render();
  revealAction(at, highlight);
}
function addFoeAction(R, index) {
  const last = S.actions.slice(0, index).findLast(a => !a.paused)?.foe, foe = last && R.foes[last].present ? last : R.foes.center.present ? 'center' : POS.find(p => R.foes[p].present);
  S.actions.splice(index, 0, { id: ++S.seq, foe, slot: hitSlot(R, foe), key: '', seed: newSeed() });
}
function addAction(R, index) {
  const last = S.actions.slice(0, index).findLast(a => !a.foe && !a.paused);
  const alive = aliveSlots(R), slot = last && alive[last.slot] ? last.slot : alive.indexOf(true);
  if (slot < 0) return;
  // 換型態之後，上一筆的招式可能已經不在了：留空白＝新招式的第一個
  const again = last && last.slot === slot && M.actionsOf(R.units[slot]).some(o => o.key === last.key);
  S.actions.splice(index, 0, { id: ++S.seq, slot, key: again ? last.key : '', target: last ? last.target : 'center', crit: '0', seed: newSeed() });
}

function actionSection(R) {
  if (!S.actions.length) batch = null;
  // 刪掉一筆之後，復原的提示放在那一筆原來的位置
  const actRows = batch ? [] : R.steps.map((s, i) => actRow(R, s, i));
  if (S.undo?.where === 'del') actRows.splice(S.undo.at, 0, h('li', { class: 'act-gone' }, undoNote('del')));
  const tools = [['acts:optimize', '配置優化', '石盤、裝備、技能與排軸', () => optimizer(R)],
    ...(R.steps.length ? [CalcAnalysis.chart(R),
      ['acts:timeline', '狀態時間軸', '開場與每筆行動後', () => CalcAnalysis.timeline(R)]] : [])];
  return h('section', { class: 'sec', 'aria-label': '行動' },
      div('sec-h acts-h', h('h2', null, '行動'), paragraph('sec-note', damageNote(S)), toggle('acts:help', '計算方式說明'),
        // 分享整個計算（對手、我方、場上、行動）；標題列在手機上已經放不下第三個按鈕
        div('acts-tools',
          S.actions.length > 0 && switchButton('acts:batch', !!batch, batch ? '退出批次' : '批次編輯',
            () => { batch = batch ? null : new Set(); render(); }),
          switchButton('acts:simple', simpleActions, '精簡模式', () => {
            simpleActions = !simpleActions;
            keepLayout();
            editingAction = null;
            render();
          }, !!batch),
          buttonEl({ class: 'btn', 'data-fk': 'acts:clear', disabled: !!batch || !S.actions.length, onclick: () => undoable('acts', `已清空 ${S.actions.length} 筆行動。`, () => { S.actions = []; }) }, '清空'),
          // 分享選單：連結、圖片和展示模式。複製好了按鈕本身也變色，手指按的地方就看得到
          shareMenu()),
        S.det['acts:help'] ? paragraph('sec-note', '前面行動帶來的變化會留到後面。不算時間，每次行動前計量槽都當作是滿的。對手不會自己出招：要算被打到或對手沒命中時的效果，就加一筆對手行動（不算我方受到的傷害；對手的拍組招式會解除牠自己的睡眠、冰凍和畏縮，在道館和帕希歐塔，解除後牠會變成「異常／妨害無效」，一直到最後一筆；其他狀態不會因此結束）。中毒、劇毒等持續扣的血也不算：對手因此先倒下時，在下一筆行動的「對手狀態」勾「已倒下」。') : null),
      shareDone(),
      luckRow(R),
      ActionState.legacyNotice(),
      // 手機上三個標題排成一行，第一筆行動才不會被擠到畫面外
      compact.matches ? toggles(tools.map(([key, title, , build]) => ({ key, title, build }))) : tools.map(x => more(...x)),
      undoNote('acts'),
      batch ? batchEditor(R) : actRows.length ? h('ol', { class: 'acts' }, actRows) : paragraph('empty card', S.team.some(Boolean) ? '還沒有行動。加一筆就會算出傷害。' : '我方還沒有拍組，先選拍組才能加行動。'),
      R.steps.length ? paragraph('after end-state', '行動結束後',
        h('span', null, '氣魄 ', bold(R.syncBuff)), h('span', null, '拍組倒數 ', bold(R.syncCd))) : null);
}

function tally(R) {
  return h('footer', { class: 'tally', 'aria-label': '累計結果', 'aria-live': 'polite' },
    div('tally-foes', POS.filter(p => R.foes[p].present).map(p => {
      const f = R.foes[p], limited = f.maxHp !== Infinity;
      return div('tf', div('tf-n', POS_ZH[p], limited && span('tf-mon', ' ' + f.mon)), div('tf-d', fmt(f.dealt)), limited && [
        h('div', { class: 'bar', role: 'img', 'aria-label': `剩餘 HP ${pct(f.hp / f.maxHp)}` }, h('i', { class: f.hp <= f.maxHp * .2 ? "low" : f.hp <= f.maxHp * .5 ? "mid" : "", style: `width:${(f.hp / f.maxHp * 100).toFixed(2)}%` })),
        div('tf-r', span('tf-mon', `打掉 ${pct(f.dealt / f.maxHp)}・`), `剩 ${pct(f.hp / f.maxHp)}`,
          span('tf-hp', '剩餘 HP ' + fmt(f.hp)))]);
    })),
    div('tally-sum', h('span', null, comparison && viewing() !== 'theirs' ? `方案 ${editingPlan()} 總傷害 ` : '總傷害 ', bold(fmt(R.total))), S.mode === 'gym' && h('span', null, '分數 ', bold(fmt(R.score)))));
}

// 固定在下面的一列：新增行動和總傷害
function actionDock(R) {
  const canAct = aliveSlots(R).includes(true);
  const append = add => () => { batch = null; insertAction(add, redrawDue ? runPlan(S) : R); };
  const repeatIndex = S.actions.findLastIndex(a => !a.paused);
  return div('action-dock',
    div('addrow',
      buttonEl({ class: 'btn is-main', 'data-fk': 'acts:add', disabled: !canAct, onclick: append(addAction) }, '＋我方行動'),
      buttonEl({ class: 'btn', 'data-fk': 'acts:add-foe', disabled: !canAct || !POS.some(p => R.foes[p].present), onclick: append(addFoeAction) }, '＋對手行動'),
      repeatIndex >= 0 && buttonEl({ class: 'btn', 'data-fk': 'acts:repeat',
        disabled: !!batch, onclick: () => copyAction(repeatIndex, S.actions.length) }, '重複上一步')),
    tally(R));
}
