'use strict';
// 這一頁的存檔。還沒改過任何東西時不存，所以每次打開都照舊的對戰模擬器（頁面已移除）留下的隊伍；改過之後才存在這台裝置上。
// 存檔只有一份（KEY），每個分頁共用：另一個分頁存過之後，這一頁不直接蓋掉，先問要留哪一份。
// 選好之前，或瀏覽器存不進去的時候，這一頁的計算放在這個分頁（ownKey），重新整理還在。
const KEY = 'gym5-calc-v1', SIM_KEY = 'gym5-sim-v2', ownKey = KEY + '-own';
const readJSON = key => { try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; } };
const CalcSave = (() => {
  let freshSnap = null;    // 「一開始的樣子」存起來的字串；和現在一樣就不用存
  let savedSnap = null, saveFailed = false;
  let seen = null;         // 這一頁上次讀到或存進去的存檔；undefined＝這一頁的計算不是從存檔來的
  let otherTab = null, asked = false;   // { raw, data, summary }；asked＝已經捲上來讓人看過
  let beforeTake = null;                // 按「換成那一份」之前，這一頁的計算：{ log: 哪一份編輯紀錄, snap }
  const readSave = () => { try { return localStorage.getItem(KEY); } catch { return null; } };

  // 一開始的樣子：隊伍和對戰設定照舊的對戰模擬器（頁面已移除）留在這台裝置上的資料（只讀不寫），沒有就放第一組拍組
  function initial() {
    const sim = readJSON(SIM_KEY), fromSim = !!(sim && Array.isArray(sim.team));
    const d = shape(fromSim ? { leader: sim.leader, round: sim.round, tickets: sim.tickets, cheer: sim.cheer, ruleSet: sim.ruleSet, config: sim.config, team: sim.team } : null);
    if (!d.team.some(Boolean)) { const id = Object.keys(PAIRS)[0]; if (id) d.team[1] = blankSlot(id); }
    // 先放行動當起點：每一組一開場就能用的第一個攻擊招式，都打中央
    d.team.forEach((t, i) => {
      if (!t) return;
      const o = M.actionsOf(E.buildUnit(PAIRS[t.pairId], t, i)).find(x => x.attack && x.move.group === 'move');
      if (o) d.actions.push({ slot: i, key: o.key, target: 'center', crit: '0' });
    });
    return d;
  }
  // 打開頁面時叫一次：把存檔放進 S，沒有存檔就是一開始的樣子
  function open() {
    let own = null;
    try { seen = localStorage.getItem(KEY); own = JSON.parse(sessionStorage.getItem(ownKey)); } catch {}
    if (own) seen = undefined;
    const stored = own || readJSON(KEY);
    if (stored && Array.isArray(stored.team)) adopt(shape(stored));
    else { adopt(initial()); freshSnap = pack(); }
    savedSnap = pack();
  }

  // 存到這台裝置。存檔是另一個分頁的就不動它，先放在這個分頁；一開始的樣子不用留，重新整理就換成那一份
  function store(snap) {
    const kept = snap === freshSnap ? null : snap;
    if (otherSave()) { keepHere(kept); return; }
    // 存檔被另一個分頁刪掉了（它復原到一開始的樣子）：這一頁還在用的存回去
    if (snap !== savedSnap || seen === undefined || seen != null && readSave() == null) {
      // 存不進去的也先放在這個分頁。savedSnap 不動：內容沒再變，下次重畫也會再試
      try { if (kept) localStorage.setItem(KEY, kept); else localStorage.removeItem(KEY); } catch (e) { saveFailed = true; keepHere(kept); return; }
      savedSnap = snap;
      seen = kept;
    }
    saveFailed = false;
    keepHere(null);
  }
  function keepHere(snap) { try { if (snap) sessionStorage.setItem(ownKey, snap); else sessionStorage.removeItem(ownKey); } catch {} }

  // ── 另一個分頁的存檔 ──
  // 另一個分頁存了、這一頁還沒看過的計算；沒有、或和這一頁的一樣就是 null
  function otherSave() {
    const raw = readSave();
    if (raw !== otherTab?.raw) {
      const data = raw != null && raw !== seen && readJSON(KEY);
      otherTab = Array.isArray(data?.team) ? { raw, data: shape(data) } : null;
    }
    if (otherTab && noIds(otherTab.data) === noIds(S)) settle(raw, pack());
    if (!otherTab) asked = false;
    return otherTab;
  }
  function ask() {
    const other = otherSave();
    return other && h('div', { class: 'notice is-box', role: 'status' }, h('b', { id: 'tab-ask' }, '存檔裡有另一份計算，要留哪一份？'),
      sharePreview(other),
      h('span', null, '可能是在別的分頁改的。這一頁的還沒存檔，關掉分頁就會不見；選「留這一頁的」會蓋掉上面那一份。'),
      h('span', { class: 'btns' },
        h('button', { type: 'button', class: 'btn is-main', 'aria-describedby': 'tab-ask', 'data-fk': 'tab:take', onclick: () => undoable('top', '已換成存檔裡的那一份。', () => {
          beforeTake = { log: editHistory(), snap: pack() };
          adopt(other.data);   // 整份照搬，各拍組的培養也照那一份：那也是自己存的，而且比這一頁的新
          settle(other.raw, pack());
        }) }, '換成那一份'),
        h('button', { type: 'button', class: 'btn', 'aria-describedby': 'tab-ask', 'data-fk': 'tab:keep', onclick: () => {
          settle(other.raw, null);
          beforeTake = freshSnap = null;   // 一開始的樣子也要真的存進去：刪掉存檔的話，另一個分頁就不會問，它的也沒存著
          focusNext = 'battle:mode';
          render();
        } }, '留這一頁的')));
  }
  function settle(raw, snap) { seen = raw; savedSnap = snap; otherTab = null; }
  // 每次重畫後叫。改了東西、但存檔是另一個分頁的：捲回最上面讓人看到要選哪一份，只捲一次。等按下的那一下做完，新增行動自己也會捲
  function remind() {
    if (!otherTab || asked || pack() === savedSnap) return;
    asked = true;
    queueMicrotask(() => scrollTo({ top: 0, behavior: 'instant' }));
  }
  // 復原、重做之後叫。退回「換成那一份」之前：存檔還是另一個分頁的，再問一次
  function wentBack(log) {
    if (log === beforeTake?.log && log.current === beforeTake.snap) seen = undefined;
  }

  return {
    open, store, ask, remind, wentBack,
    isFresh: () => pack() === freshSnap,   // 還是一開始的樣子
    get last() { return savedSnap; },      // 上次讀到或存進去的樣子
    get failed() { return saveFailed; },   // 瀏覽器存不進去
  };
})();
