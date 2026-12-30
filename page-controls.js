'use strict';
// 計算器、隊伍、裝備共用。控制項只回傳變動的值，再叫 edit()：各頁自己的存檔和重畫。
const E = window.GymEngine, PAIRS = window.PAIRS, app = document.getElementById('app');
const { obj, arr, SLOT_ZH, blankSlot, readSlot } = window.PairSlot;
const TEAMS_KEY = 'gym5-calc-teams-v1', CALC_KEY = 'gym5-calc-v1', SIM_KEY = 'gym5-sim-v2';
const readJSON = key => { try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; } };
const savedTeams = () => arr(readJSON(TEAMS_KEY)).filter(x => x && typeof x.id === 'string' && typeof x.name === 'string' && Array.isArray(x.team));
let focusNext = null;   // 下一次重畫後，焦點放在哪個 data-fk
const byFk = fk => app.querySelector(`[data-fk="${CSS.escape(fk)}"]`);
const fmt = n => (Math.round(n) + 0).toLocaleString('en-US');   // + 0：-0 變成 0，不寫「-0」
// 改過的才存：和原本的值一樣就拿掉
const ovSet = (o, key, v, base) => { if (JSON.stringify(v) === JSON.stringify(base)) delete o[key]; else o[key] = v; };

function h(tag, attrs, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'class') el.className = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const c of kids.flat(Infinity)) if (c != null && c !== false) el.append(c.nodeType ? c : document.createTextNode(String(c)));
  return el;
}

// 常用元素保留原生標籤語意，額外屬性仍用 h。
const div = (cls, ...kids) => h('div', { class: cls }, ...kids);
const span = (cls, ...kids) => h('span', { class: cls }, ...kids);
const paragraph = (cls, ...kids) => h('p', { class: cls }, ...kids);
const statusNote = (cls, ...kids) => h('p', { class: cls, role: 'status' }, ...kids);
const bold = (...kids) => h('b', null, ...kids);
const small = (...kids) => h('small', null, ...kids);
const strong = (...kids) => h('strong', null, ...kids);
const buttonEl = (attrs, ...kids) => h('button', { type: 'button', ...attrs }, ...kids);
const btn = (fk, onclick, ...kids) => buttonEl({ class: 'btn', 'data-fk': fk, onclick }, ...kids);
const controlGroup = (cls, label, ...kids) => h('div', { class: cls, role: 'group', 'aria-label': label }, ...kids);

const fld = (label, control, note) => h('label', { class: 'fld' }, h('span', null, label, note || null), control);
const grp = (label, control, note) => div('fld', h('span', null, label, note || null), control);
const statusIcon = key => key && h('img', { class: 'status-icon', src: `data/status/${key === 'gaugeAccel' ? 'gauge-acceleration' : key}.png`, alt: '' });
// 線條圖示放在 el 的最前面
function addIcon(el, path, width) {
  el.insertAdjacentHTML('afterbegin', `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"><path d="${path}"/></svg>`);
  return el;
}
// before、after：放在圖示（沒有就是文字）前後的記號
const statusButton = (fk, text, pressed, on, icon, before, after) => buttonEl({ class: 'btn status-btn', 'data-fk': fk,
  'aria-pressed': String(pressed), 'aria-label': icon && text, title: icon && text, onclick: () => { on(); edit(); },
}, before, statusIcon(icon) || text, after);

function pageControls(typed, details, { integer = false, step } = {}) {
  function numIn(fk, label, value, min, max, on, increment = step) {
    return h('input', { class: 'inp', type: 'number', inputmode: integer ? 'numeric' : 'decimal',
      'aria-label': label, min, max, step: increment, value: value ?? '', 'data-fk': fk,
      onchange: e => {
        const n = Number(e.target.value);
        if (e.target.value !== '') on(Math.max(min, Math.min(max, integer ? Math.round(n) : n)));
        typed();
      } });
  }
  function sel(fk, label, value, options, on, fit) {
    return span('sel' + (fit === true ? ' is-fit' : fit ? ' ' + fit : ''), h('select', { class: 'inp', 'aria-label': label, 'data-fk': fk, onchange: e => { on(e.target.value); edit(); } },
      options.map(o => (Array.isArray(o) ? opt(o) : h('optgroup', { label: o.label }, o.items.map(opt))))));
    function opt([v, t, off, swatch]) { return h('option', { value: v, selected: String(v) === String(value), disabled: off, 'data-swatch': swatch }, t); }
  }
  function seg(fk, label, cur, options, on) {
    return controlGroup('seg', label, options.map(([v, t, off]) =>
      buttonEl({ 'aria-pressed': String(String(cur) === String(v)), disabled: off, 'data-fk': `${fk}:${v}`, onclick: () => { on(v); edit(); } }, t)));
  }
  const chk = (fk, label, checked, on, off, icon) => h('label', { class: 'chk', 'data-icon': icon },
    h('input', { type: 'checkbox', checked, disabled: off, 'data-fk': fk, onchange: e => { on(e.target.checked); edit(); } }),
    statusIcon(icon), label);
  // 收合區塊：打開才建內容
  function more(key, title, hint, build) {
    const open = !!details()[key];
    return h('details', { class: 'more', open, ontoggle: e => { if (open !== e.target.open) { details()[key] = e.target.open; render(); } } },
      h('summary', { 'data-fk': 'det:' + key }, h('span', null, title), hint ? small(hint) : null), open ? div('in', build()) : null);
  }
  // unset：現在顯示的不是使用者選的（原本選的不能用，先照這個算），再按一次同一項就是選定它
  function actionPicker(fk, label, value, options, on, placeholder, columns = 1, unset = false) {
    const id = `picker-${fk}`;
    const selected = options.find(option => option.value === value);
    const triggerName = selected?.triggerName || selected?.name || placeholder;
    const trigger = buttonEl({ class: 'inp action-trigger', 'data-fk': fk, popovertarget: id,
      'aria-label': `${label}：${triggerName}`, disabled: !options.length,
    }, selected?.icon?.(), h('span', null, triggerName));
    const menu = h('div', { id, class: columns === 2 ? 'action-menu type-menu' : 'action-menu', popover: 'auto', role: 'group', 'aria-label': label,
      onbeforetoggle: e => { if (e.newState === 'open') positionPicker(menu, trigger, columns); },
      onkeydown: menuKeys(columns),
    }, options.map(option => buttonEl({ class: 'action-option', disabled: option.disabled,
      autofocus: option === selected, 'aria-pressed': String(option === selected),
      onclick: () => {
        menu.hidePopover();
        if (option === selected && !unset) return;
        on(option.value);
        focusNext = fk;
        edit();
      },
    }, option.icon?.(), h('span', null, strong(option.name), option.detail && small(option.detail())))));
    return div('sel', trigger, menu);
  }

  return { numIn, sel, seg, chk, more, actionPicker };
}

// 鬥陣的清單：傷害計算（開場和每一筆行動前）和裝備比較共用。同地區同種類只能有一個；同種類不同地區可以同時在場上，倍率相乘。
// count：每個地區有幾組拍組，強度預設照它。base：原本的鬥陣，was 是它在標題後面怎麼稱呼，沒改過就不寫。
// prefer：加一個時先挑哪一種。swatch：地區要不要上色。relevel：選回同一個地區時，強度也照拍組數重設
function circleEditor({ fk, list, count, base, was, dot, prefer, set, swatch, relevel }) {
  const nameOf = c => `${c.region}鬥陣（${M.CIRCLE_CAT[c.cat]}）`, lvOf = region => M.circleLevel(count[region]);
  const regions = M.REGIONS.map(r => r[1]).sort((x, y) => count[y] - count[x]);   // 隊伍裡拍組多的地區排前面
  const taken = (region, cat, own) => list.some(x => x !== own && x.region === region && x.cat === cat);
  const free = regions.flatMap(region => Object.keys(M.CIRCLE_CAT).map(cat => ({ region, cat }))).filter(k => !taken(k.region, k.cat));
  const change = (c, values) => set(list.map(x => (x === c ? { ...x, ...values } : x)));
  function redraw(next, focus) {
    set(next);
    focusNext = `${fk}:${focus}`;
    edit();
  }
  function add() {
    const k = free.find(prefer) || free[0];
    redraw([...list, { ...k, level: lvOf(k.region) }], list.length + ':region');
  }
  function regionOptions(c) {
    const o = r => [r, r, taken(r, c.cat, c), swatch && r];
    const mine = regions.filter(r => count[r] > 0), other = regions.filter(r => !count[r]);
    return mine.length && other.length ? [{ label: '隊伍裡有的', items: mine.map(o) }, { label: '其他地區', items: other.map(o) }] : regions.map(o);
  }
  return div('circles',
    paragraph('circles-h', dot, '鬥陣', was && small(`${was} ${base.map(c => `${nameOf(c)} ${c.level} 對`).join('、') || '無'}`)),
    list.length ? h('ul', { class: 'cl' }, list.map((c, i) => {
      const at = `${fk}:${i}`, name = `第 ${i + 1} 個鬥陣・`;
      return h('li', { class: 'crow', 'data-swatch': swatch && c.region },
        sel(at + ':region', name + '地區', c.region, regionOptions(c),
          v => change(c, { region: v, level: v === c.region && !relevel ? c.level : lvOf(v) })),
        seg(at + ':cat', name + '種類', c.cat, Object.entries(M.CIRCLE_CAT).map(([k, t]) => [k, t, taken(c.region, k, c)]),
          v => change(c, { cat: v })),
        seg(at + ':lv', name + '拍組數', c.level, [[1, '1 對'], [2, '2 對'], [3, '3 對']], v => change(c, { level: v })),
        buttonEl({ class: 'btn is-icon', 'data-fk': at + ':del', 'aria-label': '移除' + nameOf(c),
          onclick: () => redraw(list.filter(x => x !== c), 'add') }, '✕'));
    })) : paragraph('note', '場上沒有鬥陣。'),
    buttonEl({ class: 'btn', 'data-fk': fk + ':add', disabled: !free.length, onclick: add }, '加一個鬥陣'));
}
