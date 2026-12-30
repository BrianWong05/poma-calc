'use strict';
// 復原、重做，和換掉整份計算：配置存檔、看範例、全部重設。範例的內容在 index.html。

// 大量變更後就地顯示復原提示，下一次編輯後仍可從工具列回溯。
function undoable(where, text, change, at) {
  const before = pack();
  const note = change();
  batch = null;
  if (before === pack()) { render(); return; }
  S.undo = { where, text: typeof text === 'function' ? text(note) : text, after: pack(), at };
  focusNext = 'undo';
  render();
  // 批次編輯、套用排軸可能改掉整份清單：提示在清單上方，不在畫面裡就捲過去
  const shown = where === 'acts' && app.querySelector('[data-fk="undo"]');
  if (shown) reveal(shown.closest('.notice').getBoundingClientRect());
}
// Each live plan has its own bounded edit history. Switching plans does not add an edit.
const histories = new Map();
function editHistory() {
  const key = editingPlan();
  if (!histories.has(key)) histories.set(key, { past: [], future: [], current: CalcSave.last });
  return histories.get(key);
}
function recordEdit(snap) {
  const log = editHistory();
  if (log.current === snap) return;
  log.past.push(log.current);
  if (S.undo) S.undo.steps = (S.undo.steps || 0) + 1;
  if (log.past.length > 50) log.past.shift();
  log.current = snap;
  log.future.length = 0;
}
function travel(redo) {
  const log = editHistory();
  const from = redo ? log.future : log.past;
  if (!from.length) return;
  (redo ? log.past : log.future).push(log.current);
  const editing = editingAction?.id;
  putBack(shape(JSON.parse(from.pop())));
  log.current = pack();
  CalcSave.wentBack(log);
  S.undo = null;
  batch = null;
  editingAction = S.actions.find(a => a.id === editing) || null;
  const drawer = app.querySelector('.build-drawer[open]');   // 開著的「配置存檔」留著，打到一半的名稱才不會不見
  render();
  if (drawer) app.querySelector('.build-drawer').replaceWith(drawer);
}
// 正在打字時 ⌘Z 留給瀏覽器；勾選框、滑桿、選單，還有已經送出的數字不算
let typedIn = null;   // 最後打字的欄位。數字送出後會重畫，換成新的欄位，就不是它了
document.addEventListener('input', e => { typedIn = e.target; });
const typing = el => el.matches('input:not([type=checkbox], [type=range])') && (el.type !== 'number' || el === typedIn);
document.addEventListener('keydown', e => {
  if (e.defaultPrevented || e.isComposing || e.altKey || !(e.metaKey || e.ctrlKey) ||
      typing(e.target) || e.target.closest('textarea,[contenteditable],dialog')) return;
  const key = e.key.toLowerCase();
  // 展示模式是唯讀的；看別人的計算時 S 也不是自己的，不能跳到自己的編輯紀錄。批次編輯的勾選不是修改，剛勾完沒得復原
  if ((key !== 'z' && key !== 'y') || viewing() || batch?.snap === pack()) return;
  e.preventDefault();
  travel(e.shiftKey || key === 'y');
});

const buildsKey = 'poma-calc-builds-v1';
function workflow() {
  const log = editHistory();
  const note = h('span', { class: 'note', role: 'status' });
  const input = h('input', { class: 'inp', maxlength: 60, placeholder: '配置名稱', 'aria-label': '配置名稱' });
  const list = h('div', { class: 'build-list' });
  const read = () => arr(readJSON(buildsKey)).filter(b => typeof b?.name === 'string' && Array.isArray(b.data?.team) && Array.isArray(b.data.actions));
  function write(items, message) {
    try { localStorage.setItem(buildsKey, JSON.stringify(items)); }
    catch { note.textContent = '無法寫入瀏覽器，請檢查儲存權限或剩餘空間。'; return; }
    input.value = '';
    askAgain();
    note.textContent = message;
    refresh();
  }
  function refresh() {
    const items = read();
    list.replaceChildren(...items.map(({ name, data }) => {
      let confirming = false;
      const remove = h('button', { type: 'button', class: 'btn', onclick: () => {
        if (!confirming) { confirming = true; remove.textContent = '確認刪除'; return; }
        write(read().filter(b => b.name !== name), '已刪除「' + name + '」');
      } }, '刪除');
      return h('div', { class: 'line' }, h('b', null, name), h('small', null, data.actions.length + ' 筆行動'),
        h('button', { type: 'button', class: 'btn', onclick: () => {
          S.det = {}; S.open = { ally: null, foe: null }; batch = editingAction = null;
          undoable('top', cleared => '已載入「' + name + '」' + (cleared && '。換下來的拍組，' + cleared), () => swapAll(shape(data)));
        } }, '載入'), remove);
    }));
  }
  // 同名的再按一次才覆蓋；改了名稱就重新問。連點兩下、按住 Enter 都只算一下
  let replacing = false, pressed = -Infinity;   // pressed：上一次按下去的時間
  const askAgain = () => { replacing = false; save.textContent = '儲存'; note.textContent = ''; };
  input.oninput = () => { pressed = -Infinity; askAgain(); };
  const save = h('button', { type: 'button', class: 'btn is-main', onkeydown: e => { if (e.repeat && e.key === 'Enter') e.preventDefault(); }, onclick: e => {
    const again = e.timeStamp - pressed < 500;
    pressed = e.timeStamp;
    if (again) return;
    const name = input.value.trim(), items = read(), others = items.filter(b => b.name !== name);
    if (!name) { note.textContent = '請輸入名稱。'; input.focus(); return; }
    if (others.length < items.length && !replacing) {
      replacing = true;
      save.textContent = '確認覆蓋';
      note.textContent = '已經有「' + name + '」。再按一次，就換成目前的方案。';
      return;
    }
    write([{ name, data: JSON.parse(pack()) }, ...others], (replacing ? '已覆蓋「' : '已儲存「') + name + '」');
  } }, '儲存');
  const drawer = h('details', { class: 'build-drawer', ontoggle: e => { if (e.target.open) refresh(); } },
    h('summary', { class: 'btn' }, '配置存檔'),
    h('div', { class: 'card build-body' }, h('small', null, '將目前方案的對戰、隊伍、裝備與行動存到此瀏覽器。'),
      h('div', { class: 'line' }, input, save), note, list));
  // 還沒開始自己算的時候才有：第一次打開，或全部清空。有自己調過的培養（留著的，或從模擬器帶來的）就不給：載入範例會換掉同一組的培養
  const unused = (CalcSave.isFresh() || packOf({ ...S, bench: {} }) === blankSnap) &&
    [...S.team, ...Object.values(S.bench)].every(t => !t || isExample(t) || codeOf(t) === codeOf(blankSlot(t.pairId)));
  return h('div', { class: 'line workflow' },
    h('button', { type: 'button', class: 'btn', 'data-fk': 'history:undo', disabled: !log.past.length, title: 'Ctrl / ⌘ Z', onclick: () => travel(false) }, '↶ 復原'),
    h('button', { type: 'button', class: 'btn', 'data-fk': 'history:redo', disabled: !log.future.length, title: 'Ctrl / ⌘ Shift Z', onclick: () => travel(true) }, '↷ 重做'), drawer,
    unused && h('button', { type: 'button', class: 'btn is-main', 'data-fk': 'example', title: '換成排好的三人隊伍和行動，可以復原', onclick: loadExample }, '看範例'));
}

const undoNote = where => (S.undo && S.undo.where === where ? h('p', { class: 'notice', role: 'status' }, h('span', null, S.undo.text),
  h('button', { type: 'button', class: 'btn', 'data-fk': 'undo', onclick: () => {
    for (let n = S.undo.steps; n > 0; n--) travel(false);   // 剛打完、還沒重畫的數字也各是一步，先退掉才輪到這裡說的那一步
  } }, '復原')) : null);
// 載入、分享帶進來的培養記下代碼。之後代碼沒變就是沒改過，不算自己調的
const cameKey = KEY + '-came';
const isExample = t => exampleCodes.includes(codeOf(t));
function loadExample() {
  panel = 'actions';   // 手機直接看行動和傷害
  keepLayout();
  undoable('top', cleared => '已載入範例隊伍，每一項都可以改。要從自己的隊伍開始，按「' + resetLabel() + '」。' + cleared, () => swapAll(shape(structuredClone(EXAMPLE))));   // 複本：不然改了行動，範例也跟著變
}
// 換掉整個計算，自己調的培養留著：原本隊伍裡的放進 bench，之後換回那一組還在。算不出來時隊伍裡的不留，不然選回來又算不出來。
// 裝備勾的是這一場的條件（下雨、對手麻痺…），下一場不一定成立，留著的培養不帶這些勾；有清掉就傳回要接在提示後面的話
function swapAll(data) {
  const bench = Object.fromEntries(Object.entries(S.bench).filter(([, t]) => !isExample(t))), came = new Set(arr(readJSON(cameKey))), tuned = t => codeOf(t) !== codeOf(blankSlot(t.pairId));
  if (!broken) for (const t of S.team) if (t && !isExample(t)) bench[t.pairId] = t;
  for (const t of [...Object.values(data.bench), ...data.team]) if (t) {
    const now = bench[t.pairId], same = now && codeOf(now) === codeOf(t);
    // 兩邊都有、內容不同：隊伍照帶進來的；換下來的，現在的是自己調的、或帶進來的沒調過，就留現在的
    if (now && !same && !data.team.includes(t) && (tuned(now) && !came.has(codeOf(now)) || !tuned(t))) continue;
    if (!same) came.add(codeOf(t));
    delete bench[t.pairId];
  }
  try { localStorage.setItem(cameKey, JSON.stringify([...came])); } catch {}
  const ticked = Object.values(bench).filter(t => t.gearSet?.conds?.length);
  for (const t of ticked) t.gearSet.conds = [];
  adopt({ ...data, bench: { ...data.bench, ...bench } });
  return ticked.length ? '裝備勾選的對戰條件已清除，需要時請重新套用「裝備推薦」。' : '';
}

const blankSnap = packOf(shape(null));   // 全部清空的樣子；和現在一樣（不看 bench）就不用重設
// 重設＝隊伍三格空位、沒有行動、對手設定回預設（不是開頁時放的範例）。各拍組的培養留著。
// 比較中只清正在編輯的方案，另一個方案留著（按 × 選擇移除哪一份）
const reset = () => undoable('top', cleared => (comparison ? '已重設方案 ' + editingPlan() + '。' : '已全部重設。') + (broken || !Object.keys(S.bench).length ? '' : '各拍組的培養仍保留。') + cleared, () => swapAll(shape(null)));
const resetLabel = () => (comparison ? '重設方案 ' + editingPlan() : '全部重設');
