'use strict';
// A/B 比較：另一個方案存在哪裡、切換和結束，還有比較的面板。正在編輯的方案就是 S。
// 目前編輯的方案沿用計算器存檔，另一份只在這個分頁保留。
const compareKey = KEY + '-compare';
let comparison = null;
try {
  const saved = JSON.parse(sessionStorage.getItem(compareKey));
  if (saved && ['A', 'B'].includes(saved.name) && Array.isArray(saved.data?.actions)) comparison = saved;
} catch {}
// 另一個方案的總傷害照它存著的資料算；同一個方案只算一次，換了方案才再算。算不出來是 null
let otherCache = { plan: null, result: null };
function otherTotal() {
  if (otherCache.plan !== comparison) {
    let result = null;
    try { result = runPlan(shape(comparison.data)); } catch {}
    otherCache = { plan: comparison, result };
  }
  return otherCache.result?.total ?? null;
}

// 兩個方案和各自的結果，A 一定在前面。R 是正在編輯的結果；另一個先叫 otherTotal() 才有
function bothPlans(R) {
  const mine = { data: S, result: R }, other = { data: shape(comparison.data), result: otherCache.result };
  return editingPlan() === 'A' ? [mine, other] : [other, mine];
}
const settingRows = R => planDiff(...bothPlans(R)), compareModel = R => compareSummary(...bothPlans(R));

function setComparison(next, keep = editingPlan()) {
  batch = editingAction = null;
  if (!next) {
    delete S.det['compare:step'];
    const kept = histories.get(keep);
    histories.clear();
    if (kept) histories.set('A', kept);
  }
  comparison = next;
  editHistory().current = pack();
  try {
    if (next) sessionStorage.setItem(compareKey, JSON.stringify(next));
    else sessionStorage.removeItem(compareKey);
  } catch {}
  render();
}
// comparison 存的是沒在編輯的那一個
function editingPlan() { return comparison?.name === 'A' ? 'B' : 'A'; }

function compareSettings(R) {
  const changes = settingRows(R);
  return more('compare:changes', '設定差異', changes.length ? `${changes.length} 項` : '設定相同', () =>
    changes.length ? h('div', { class: 'diff-scroll' }, h('table', { class: 'diff-table' },
      h('thead', null, h('tr', null, ['設定','方案 A','方案 B'].map(t => h('th', { scope: 'col' }, t)))),
      h('tbody', null, changes.map(({ label, a, b }) => h('tr', null, h('th', { scope: 'row' }, label),
        h('td', null, a), h('td', null, b)))))) :
      h('p', { class: 'note' }, '兩個方案的設定相同。'));
}

// R＝null：正在編輯的方案算不出來，面板照樣顯示，還能切到另一個方案或結束比較
function comparePanel(R) {
  const current = editingPlan();
  const snapshot = () => ({ name: current, data: JSON.parse(pack()) });
  if (!comparison) return h('button', { type: 'button', class: 'btn', 'data-fk': 'compare',
    title: '保留目前方案 A，複製一份編輯方案 B', onclick: () => {
      focusNext = 'compare:B';
      S.undo = null;   // 提示的「復原」是方案 A 的，接下來編輯的是 B
      setComparison(snapshot());
    } }, 'A/B 比較');

  function loadOtherPlan() {
    putBack(shape(comparison.data));
    S.det = { 'compare:step': S.det['compare:step'], 'compare:actions': S.det['compare:actions'], 'compare:changes': S.det['compare:changes'], 'acts:analysis': S.det['acts:analysis'] };
    S.open = { foe: null, ally: null };
    S.undo = null;
  }
  function option(name) {
    const active = name === current;
    const plan = active ? { data: S, total: R?.total } : { data: comparison.data, total: otherTotal() };
    const select = h('button', { type: 'button', class: 'plan', 'data-fk': 'compare:' + name,
      'aria-pressed': String(active), onclick: () => {
        if (active) return;
        const saved = snapshot();
        loadOtherPlan();
        setComparison(saved);
      } },
      h('span', null, '方案 ' + name, active ? ' · 編輯中' : ''),
      h('b', null, plan.total == null ? '算不出來' : fmt(plan.total)), h('small', null, plan.data.actions.length + ' 筆行動'));
    const label = '移除方案 ' + name;
    const close = h('button', { type: 'button', class: 'plan-close', title: label, 'aria-label': label,
      onclick: () => confirmRemoval(name, close) }, '×');
    return h('div', { class: 'plan-wrap' }, select, close);
  }
  const different = S.mode !== comparison.data.mode;
  const difference = different || !R ? '' : current === 'A'
    ? damageDifference(R.total, otherTotal()) : damageDifference(otherTotal(), R.total);
  const controls = h('div', { class: 'line' });
  const hint = h('small', null, different ? '兩個方案的對戰模式不同' : '總傷害比較・點選方案切換編輯');
  function confirmRemoval(remove, trigger) {
    const keep = remove === current ? comparison.name : current;
    // 內嵌預覽可能封鎖 window.confirm，直接在比較列確認。
    const cancel = h('button', { type: 'button', class: 'btn', onclick: () => {
      controls.replaceChildren(hint);
      trigger.focus();
    } }, '取消');
    controls.replaceChildren(
      h('small', null, `結束比較後將保留方案 ${keep}，移除方案 ${remove}。`),
      h('div', { class: 'line' }, cancel,
        h('button', { type: 'button', class: 'btn is-main', onclick: () => {
          focusNext = 'compare';
          if (remove === current) loadOtherPlan();
          setComparison(null, keep);
        } }, `保留方案 ${keep} 並結束比較`)));
    cancel.focus();
  }
  controls.append(hint);
  return h('section', { class: 'comparison', 'aria-label': '方案比較' },
    option('A'), option('B'),
    difference && h('strong', { class: 'damage-difference' }, difference),
    controls, R && otherCache.result && compareSettings(R),
    R && otherCache.result && !different && (R.steps.length || otherCache.result.steps.length) > 0 && CalcAnalysis.compare(...bothPlans(R).map(x => x.result)));
}
