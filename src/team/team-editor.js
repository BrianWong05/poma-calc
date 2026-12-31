'use strict';
// 我的隊伍和裝備比較共用的培養與存檔
const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const pairShort = id => (PAIRS[id] ? PAIRS[id].short || PAIRS[id].name : id);
const shortName = name => name.replace(/（[^（]*[A-Za-z][^（]*）$/, '');   // 幸運技能的名稱去掉後面的英文

const readTeam = team => [0, 1, 2].map(i => readSlot(team?.[i]));
const loadTeams = () => savedTeams().map(x => ({ ...x, team: readTeam(x.team) }));
// 計算器現在的隊伍：計算器還沒存過，就和計算器一樣照舊的對戰模擬器（頁面已移除）留下的那一隊。
// 計算器正在問要留哪一份時，這個分頁的還沒存檔，放在 sessionStorage
function calcNow() {
  let own = null;
  try { own = JSON.parse(sessionStorage.getItem(CALC_KEY + '-own')); } catch {}
  const c = own || readJSON(CALC_KEY), d = obj(Array.isArray(c?.team) ? c : readJSON(SIM_KEY));
  return { team: readTeam(d.team), bench: obj(d.bench) };
}

function edit() { save(); render(); }
// 換上整頁的新畫面，焦點和石盤捲到的位置留著。lost：存不進去時的警告；body：標題列下面的內容
function drawPage(nav, title, lost, body) {
  redrawDue = false;
  if (U.done && U.done.after !== snapshot()) U.done = null;
  const fk = focusNext || document.activeElement?.dataset?.fk;
  focusNext = null;
  GridBoard.keepScroll();
  app.replaceChildren(div('page',
    h('header', { class: 'top' }, h('h1', null, title), siteNav(nav)),
    saveFailed && statusNote('notice is-warn', lost),
    body()));
  GridBoard.mount();
  const el = fk && byFk(fk);
  if (el) el.focus({ preventScroll: true });
  if (el?.type === 'number') el.select();
}
// 另一個分頁改了這一頁的存檔（key），或從別頁按上一頁回來：重新讀。改的是這一頁只讀的存檔（others）：重畫就好
function watchSaves(key, reload, ...others) {
  window.addEventListener('storage', e => {
    if (e.key === key || e.key === null) reload();
    else if (others.includes(e.key)) redrawLater();   // 正在用的選單和視窗不能被換掉
  });
  window.addEventListener('pageshow', e => { if (e.persisted) reload(); });
}

// ── 復原 ──
// 一次改掉一整隊、刪掉一件裝備這類動作可以復原。各頁的 snapshot() 是復原管的資料，restore(done) 放回去。
// where：提示放在哪裡；back：復原後焦點放在哪個 data-fk；more 是 restore 要用的其他資料，
// 只改掉一組裡的一項時（清除石盤、改用手動加成），more.was 是那一項原本的內容
function change(where, back, text, fn, more) {
  const before = snapshot();
  fn();
  U.done = { where, back, text, before, after: snapshot(), ...more };
  focusNext = 'undo';
  edit();
  if (more?.was) byFk('undo')?.closest('.notice').scrollIntoView({ block: 'nearest' });   // 按鈕在畫面最底時，提示會被切掉
}
function undo() {
  focusNext = U.done.back;
  restore(U.done);
  U.done = null;
  edit();
}
const doneNote = (where, link) => U.done?.where === where && statusNote('notice',
  h('span', null, U.done.text), link, btn('undo', undo, '復原'));

const bench = {};   // 換下來的拍組培養，換回來還在（這一頁開著的時候）
function swapPair(old, id) {
  if (old) bench[old.pairId] = old;
  const next = id ? bench[id] || blankSlot(id) : null;
  delete bench[id];
  return next;
}

const section = (id, title, ...kids) => h('section', { class: 'sec', 'aria-labelledby': id }, div('sec-h', h('h2', { id }, title)), kids);
// 名稱：按 Enter 也算打完
const nameIn = (fk, label, value, maxlength, on) => h('input', {
  class: 'inp', type: 'text', maxlength, value, 'aria-label': label, 'data-fk': fk,
  onchange: e => { on(e.target.value.trim()); typed(); }, onkeydown: e => { if (e.key === 'Enter') e.target.blur(); },
});
// 隊伍三格的切換鈕。extra：名稱下面多寫什麼
const slotTabs = (cls, label, fk, team, cur, pick, extra) => controlGroup(cls, label, team.map((t, i) =>
  buttonEl({ class: 'sc' + (t ? '' : ' is-empty'), 'aria-pressed': String(i === cur), 'data-fk': `${fk}:${i}`, onclick: () => pick(i) },
    span('pos', SLOT_ZH[i]), bold(t ? pairShort(t.pairId) : '空位'), extra(t, i))));

function potentialNote(pair, t) {
  return paragraph('note', t.ex6 ? '潛力是遊戲裡的「成長潛力」，6★EX 已經算滿。' :
    `潛力是遊戲裡的「成長潛力」，填 6★EX 以前總共用了幾個（0–${E.potentialMax(pair, t)}）。`);
}

const luckySel = (prefix, i, t, pair, set, fit) => sel(`${prefix}:${i}:lucky`, `${SLOT_ZH[i]}・幸運技能`,
  typeof t.lucky === 'string' ? t.lucky : '', [['', '沒有幸運技能'], ...E.luckyMenu(pair, shortName)], v => set('lucky', v), fit);

function teamPickerField(label, fk, team, slot, choose) {
  return grp(label, PairPicker.create({ fk, team, slot,
    onSelect: id => { choose(id); focusNext = fk; edit(); },
  }));
}

// owner：哪一隊的石盤。換到別隊時，看不到這一隊的「復原」
function editableGrid(prefix, i, t, pair, set, { owner, key, cost }) {
  const fk = `${prefix}:${i}`, clear = fk + ':grid:none', where = `${owner}:${clear}`;
  const grid = GridBoard.create(pair, t.grid, { key, fk, cost, onPick: cells => { set('grid', cells); edit(); } });
  const reset = () => change(where, clear, `已清除「${pairShort(pair.id)}」的石盤。`, () => set('grid', []),
    { id: owner, slot: i, was: { grid: t.grid } });
  return [div('line', grid.zoom), grid.board, grid.info, doneNote(where),
    div('line', buttonEl({ class: 'btn', 'data-fk': clear, disabled: !t.grid.length, onclick: reset }, '清除石盤'), grid.legend)];
}
