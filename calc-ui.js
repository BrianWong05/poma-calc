'use strict';
// 傷害計算頁共用的名稱、數字格式和控制項。控制項改了值就自己重畫：render()，數字欄是 renderTyped()。這兩個和 S（目前的計算）在 index.html。
const E = window.GymEngine, gyms = window.GymEvents, PAIRS = window.PAIRS, M = window.CalcModel;
const POS = M.POS;
const { blankSlot, readSlot } = window.PairSlot;
const { shape, packOf, noIds, codeOf, blankFoes, currentFoes, damageMode, damageNote, luckCfg, rolling, luckyName,
  POS_ZH, SLOT_ZH, MODE_ZH, RULE_ORDER, CHALLENGE_RULES, BOOST_LABEL, stageLabels, BREAKS } = window.CalcPlan;
const { battleLabels, resultSummary, compareSummary, damageDifference, planDiff, planSettings, critRates } = window.CalcReport;
// 上面的 luckyName、battleLabels、planSettings 這一頁沒有直接用到，是給 scripts/ 的瀏覽器測試看的
const fmt = n => (Math.round(n) + 0).toLocaleString('en-US');   // + 0：-0 變成 0，不寫「-0」
const wan = n => (n >= 1e8 ? (n / 1e8).toFixed(2) + ' 億' : n >= 1e4 ? (n / 1e4).toFixed(1) + ' 萬' : fmt(n));
const sgn = v => (v > 0 ? '+' : '') + v;
const pct = x => (x * 100).toFixed(1) + '%';
const koPct = x => x > 0 && x < 0.000001 ? '<0.0001%' : x < 1 && x > 0.999999 ? '>99.9999%' : +(x * 100).toFixed(4) + '%';
const dealtPct = x => x > 0 && x < 0.0001 ? '<0.01%' : x < 1 && x > 0.9999 ? '>99.99%' : +(x * 100).toFixed(2) + '%';
const app = document.getElementById('app');
const newSeed = E.newSeed;
const arr = v => (Array.isArray(v) ? v : []);
let focusNext = null;   // 下一次重畫後，焦點放在哪個 data-fk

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

// ── 控制項 ──
const fld = (label, control, note) => h('label', { class: 'fld' }, h('span', null, label, note || null), control);
const grp = (label, control, note) => h('div', { class: 'fld' }, h('span', null, label, note || null), control);
function hpBadge(pct, showValue = true) {
  const [tone, label] = pct === 0 ? ['faint', '瀕死'] : pct <= E.PINCH_HP_PCT ? ['pinch', '危機'] : pct <= 50 ? ['low', '半血以下']
    : pct < 100 ? ['reduced', '非滿血'] : ['full', '滿血'];
  return h('span', { class: 'hp-badge hp-' + tone }, showValue ? [h('span', { class: tone === 'full' ? 'hp-val' : null }, `HP ${+pct.toFixed(2)}% · `), label] : label);
}
function hpField(fk, name, label, value, on, min = 0) {
  const title = `${name}・${label}`;
  const badge = hpBadge(value, false);
  const number = numIn(fk, title, +value.toFixed(2), min, 100, on, 0.1);
  const slider = h('input', { type: 'range', min, max: 100, step: 0.1, value,
    'aria-label': title + '滑桿', 'data-fk': fk + ':slider',
    onchange: () => { on(slider.valueAsNumber); render(); } });
  // 拖曳時只更新這組控制項，放開後才重算行動並重建頁面。
  function preview(pct) {
    const next = hpBadge(pct, false);
    badge.className = next.className;
    badge.textContent = next.textContent;
  }
  slider.oninput = () => {
    number.value = slider.value;
    preview(slider.valueAsNumber);
  };
  number.oninput = () => {
    if (!Number.isFinite(number.valueAsNumber)) return;
    slider.value = number.value;
    preview(slider.valueAsNumber);
  };
  return grp([changedDot((fk.startsWith('foe:') || fk.startsWith('ally:')) && value !== 100), label + '　'], h('div', { class: 'hp-input' }, slider, number), badge);
}
function numIn(fk, label, value, min, max, on, step) {
  return h('input', { class: 'inp', type: 'number', inputmode: 'decimal', 'aria-label': label, min, max, step: step || 1, value: value == null ? '' : value, 'data-fk': fk,
    onchange: e => { if (e.target.value !== '') on(Math.max(min, Math.min(max, Number(e.target.value)))); renderTyped(); } });
}
function sel(fk, label, value, options, on, fit) {
  return h('span', { class: 'sel' + (fit ? ' is-fit' : '') }, h('select', { class: 'inp', 'aria-label': label, 'data-fk': fk, onchange: e => { on(e.target.value); render(); } },
    options.map(o => (Array.isArray(o) ? opt(o) : h('optgroup', { label: o.label }, o.items.map(opt))))));
  function opt([v, t, off, swatch]) { return h('option', { value: v, selected: String(v) === String(value), disabled: off, 'data-swatch': swatch }, t); }
}
function stepper(fk, label, v, min, max, on, o) {
  o = o || {};
  return h('div', { class: 'stp', role: 'group', 'aria-label': label },
    h('button', { type: 'button', class: 'stp-b', 'aria-label': '減少', disabled: v <= min, 'data-fk': fk + ':-', onclick: () => { on(Math.max(min, v - 1)); render(); } }, '−'),
    o.control || h('output', { class: 'stp-v num' }, (o.signed ? sgn(v) : v) + (o.unit || '')),
    h('button', { type: 'button', class: 'stp-b', 'aria-label': '增加', disabled: v >= max, 'data-fk': fk + ':+', onclick: () => { on(Math.min(max, v + 1)); render(); } }, '+'));
}
function seg(fk, label, cur, options, on) {
  return h('div', { class: 'seg', role: 'group', 'aria-label': label }, options.map(([v, t, off]) =>
    h('button', { type: 'button', 'aria-pressed': String(String(cur) === String(v)), disabled: off, 'data-fk': `${fk}:${v}`, onclick: () => { on(v); render(); } }, t)));
}
// Status icons from https://pomatools.site/assets/images/filter/
const STATE_ICONS = { restrained: 'restrained', noEvade: null };   // 無法閃避沒有圖示，按鈕直接寫字（要寫 null，undefined 會變成預設的圖示名稱）
const statusIcon = key => h('img', { class: 'status-icon', src: `data/status/${key === 'gaugeAccel' ? 'gauge-acceleration' : key}.png`, alt: '' });
// Mega and Tera icons from https://github.com/pomasters/SyncPairsTracker/tree/main/images
const formOf = s => s.mega ? 'mega' : s.tera ? 'tera' : null;
const FORM_LABELS = { tera: '太晶化', mega: '超級進化' };
const formBadge = form => form && h('span', { class: `form-badge is-${form}` }, statusIcon(form), FORM_LABELS[form]);
const statField = (label, icon, control) => h('label', { class: 'fld stat-field' }, h('span', null, label), icon, control);
// Type icons from https://pomatools.site/assets/images/
function typeIcon(type, rebuff = 0) {
  const variant = rebuff > 0 ? '-raise' : rebuff < 0 ? '-lower' : '';
  return E.TYPE_ZH[type] ? h('img', { class: 'status-icon', src: `data/types/${type}${variant}.png`, alt: '' }) : null;
}
function typeLabel(type, suffix = '', rebuff = 0) {
  return h('span', { class: 'type-label' }, typeIcon(type, rebuff), (E.TYPE_ZH[type] || '—') + suffix);
}
function statusButton(fk, text, pressed, on, icon, ex = false, inherit = false, changed = false) {
  return h('button', {
    type: 'button', class: 'btn status-btn', 'data-fk': fk,
    'aria-pressed': String(pressed), 'aria-label': icon ? text : null,
    title: icon ? text : null, onclick: () => { on(); render(); },
  }, changedDot(changed), inherit && icon ? '沿用（' : null, icon ? statusIcon(icon) : text,
  ex ? h('span', { class: 'ex-mark', 'aria-hidden': 'true' }, 'EX') : null,
  inherit && icon ? '）' : null,
  icon && text.match(/^(我方|對手)/)?.[0]);   // 雙方共用同一張圖示，寫出是哪一邊的
}
function ailmentPicker(fk, label, value, choices, on) {
  const inherited = choices.find(([key, , icon]) => key === 'inherit' && icon);
  const ailments = M.AILMENTS.map(k => k === inherited?.[2] ? inherited : [k, E.STATUS_ZH[k], k]);
  return h('div', { class: 'status-options', role: 'group', 'aria-label': label },
    [...choices.filter(choice => choice !== inherited), ...ailments]
      .map(([key, text, icon]) => statusButton(`${fk}:${key}`, text, value === key, () => on(key), icon, false, key === 'inherit')));
}
const actionAilments = () => M.AILMENTS.map(key => ({ value: key, name: E.STATUS_ZH[key], icon: () => statusIcon(key) }));
function actionAilmentPicker(fk, label, fixed, base, on) {
  const clear = { value: '', name: '清除', triggerName: '無' };
  const text = E.STATUS_ZH[base] || '無';
  const inherit = { value: 'inherit', name: `沿用（${text}）`, triggerName: text, icon: base && (() => statusIcon(base)) };
  const choices = [inherit, ...(base || fixed === '' ? [clear] : []), ...actionAilments().filter(o => o.value !== base || fixed === base)];
  return actionPicker(fk, label, fixed ?? 'inherit', choices, v => on(v === 'inherit' ? null : v));
}
const chk = (fk, label, checked, on, off, icon) => h('label', { class: 'chk', 'data-icon': icon },
  h('input', { type: 'checkbox', checked, disabled: off, 'data-fk': fk, onchange: e => { on(e.target.checked); render(); } }),
  icon ? statusIcon(icon) : null, label);
// 收合區塊：打開才建內容
function more(key, title, hint, build, defOpen) {
  const open = key in S.det ? S.det[key] : !!defOpen;
  return h('details', { class: 'more', open: open || null, ontoggle: e => { if (open !== e.target.open) { S.det[key] = e.target.open; render(); } } },
    h('summary', { 'data-fk': 'det:' + key }, h('span', null, title), hint ? h('small', null, hint) : null), open ? h('div', { class: 'in' }, build()) : null);
}
// 內容一直都在、按了不用重畫的收合：開關也記在 S.det，之後整頁重畫才會照樣
const foldOut = (key, cls, defOpen, title, ...kids) => h('details', { class: cls, open: (S.det[key] ?? defOpen) || null },
  h('summary', { onclick: e => { S.det[key] = !e.currentTarget.parentElement.open; } }, title), kids);
// 標題位置固定的收合鈕：開關和 more() 共用 S.det，內容由呼叫的地方放在下面
// short：手機上只寫前面這幾個字（例如「場上狀態」寫「場上」），讀出來的名稱仍是完整的
const toggle = (key, title, hint, short) => h('button', { type: 'button', class: 'toggle', 'aria-expanded': String(!!S.det[key]), 'data-fk': 'det:' + key,
  'aria-label': short ? [title, hint].filter(Boolean).join(' ') : null,
  onclick: () => { S.det[key] = !S.det[key]; render(); } }, short ? h('span', null, short, h('span', { class: 'tl-tail' }, title.slice(short.length))) : title, hint ? h('small', null, hint) : null);
// 一列收合鈕加上打開的內容。items：{ key, title 按鈕上的短名, short 手機上更短的名稱, full 內容的標題, hint, build }
const toggles = items => h('div', { class: 'states' },
  h('div', { class: 'toggles' }, items.map(x => toggle(x.key, x.title, x.hint, x.short))),
  items.filter(x => S.det[x.key]).map(x => h('section', { class: 'panel' }, h('h3', null, x.full || x.title), x.build())));
// 開場狀態的欄位：沒改過就照開場（含首次上場時的被動），改過的在名稱下面寫原本的值
const ovSet = (o, key, v, base) => { if (String(v) === String(base)) delete o[key]; else o[key] = v; };
const changedDot = changed => changed && h('span', { class: 'changed-dot', title: '已修改', 'aria-hidden': 'true' }, '●');
function stageControl(fk, label, value, min, set) {
  return h('div', { class: 'stage-control' }, stepper(fk, label, value, min, 6, set, { signed: true }),
    h('div', { class: 'stage-shortcuts' }, [-6, 0, 6].filter(n => n >= min).map(n => h('button', {
      type: 'button', class: 'btn', 'aria-pressed': String(n === value), 'data-fk': fk + ':set:' + n,
      'aria-label': `${label}設為 ${sgn(n)}`, onclick: () => { set(n); render(); }
    }, String(sgn(n))))));
}
const ovRow = (label, changed, baseText, control, hint) => h('div', { class: 'rowc' }, h('span', { class: 'lab' }, changedDot(changed), label, changed ? h('small', null, `開場是 ${baseText}`) : hint ? h('small', { class: 'is-hint' }, hint) : null), control);

// 對手的能力：0 階時用降低的圖示（要害等級只有提高的）；要害等級 0～3，防禦不會下降的對手最低 0
const stageIcon = (key, n) => statusIcon(`${key}-${n > 0 || key === 'crit' ? 'raise' : 'lower'}`);
const stageOptions = (min, max) => Array.from({ length: max - min + 1 }, (_, i) => [min + i, sgn(min + i)]);
const foeStatRange = (foe, key) => key === 'crit' ? [0, 3] : [key === 'def' && foe.defDropImmune ? 0 : -6, 6];

// unset：現在顯示的不是使用者選的（原本選的不能用，先照這個算），再按一次同一項就是選定它
function actionPicker(fk, label, value, options, on, placeholder, columns = 1, unset = false) {
  const id = `picker-${fk}`;
  const selected = options.find(option => option.value === value);
  const triggerName = selected?.triggerName || selected?.name || placeholder;
  const trigger = h('button', {
    type: 'button', class: 'inp action-trigger', 'data-fk': fk, popovertarget: id,
    'aria-label': `${label}：${triggerName}`, disabled: !options.length,
  }, selected?.icon?.(), h('span', null, triggerName));
  const menu = h('div', { id, class: columns === 2 ? 'action-menu type-menu' : 'action-menu', popover: 'auto', role: 'group', 'aria-label': label,
    onbeforetoggle: e => { if (e.newState === 'open') positionPicker(menu, trigger, columns); },
    onkeydown: menuKeys(columns),
  }, options.map(option => h('button', {
    type: 'button', class: 'action-option', disabled: option.disabled,
    autofocus: option === selected, 'aria-pressed': String(option === selected),
    onclick: () => {
      menu.hidePopover();
      if (option === selected && !unset) return;
      on(option.value);
      focusNext = fk;
      render();
    },
  }, option.icon?.(), h('span', null, h('strong', null, option.name), option.detail && h('small', null, option.detail())))));
  return h('div', { class: 'sel' }, trigger, menu);
}

// 選單貼著按鈕：下面放不下就往上開，左右不超出畫面
function placeMenu(menu, button, width) {
  const r = button.getBoundingClientRect(), below = innerHeight - r.bottom, above = below < 250 && r.top > below;
  Object.assign(menu.style, { maxHeight: `${Math.max(48, (above ? r.top : below) - 12)}px`, width: `${width}px`, left: `${Math.max(8, Math.min(r.right - width, document.documentElement.clientWidth - width - 8))}px`,
    top: above ? 'auto' : `${r.bottom + 4}px`, bottom: above ? `${innerHeight - r.top + 4}px` : 'auto' });
}
// 行動卡工具列的圖示，線條跟導覽列一樣
const TOOL_ICONS = { insert: 'M12 5v14M5 12h14', fold: 'm7 20 5-5 5 5M7 4l5 5 5-5', unfold: 'm7 15 5 5 5-5M7 9l5-5 5 5', copy: 'M8 8h13v13H8zM5 16H3V3h13v2',
  undo: 'M9 14 4 9l5-5M4 9h10a5.5 5.5 0 0 1 0 11h-3', up: 'M12 19V5m-6 6 6-6 6 6', down: 'M12 5v14m-6-6 6 6 6-6', del: 'M6 6l12 12M18 6 6 18', more: 'M5 12h.01M12 12h.01M19 12h.01',
  swap: 'M4 8h15m-4-4 4 4-4 4M20 16H5m4-4-4 4 4 4',
  link: 'M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1',
  eye: 'M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z',
  image: 'M4 5h16v14H4zM4 16l5-5 4 4 2.5-2.5L20 17M15.5 9h.01', columns: 'M4 5h7v14H4zM13 5h7v14h-7z' };
const withIcon = (el, name) => { el.insertAdjacentHTML('afterbegin', `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${name === 'more' ? 3.2 : 2}" stroke-linejoin="round" stroke-linecap="round"><path d="${TOOL_ICONS[name]}"/></svg>`); return el; };
