'use strict';
// 場上：天氣、場地、領域、鬥陣和其他場上狀態。開場的設定和每一筆行動「出招前」的共用。

// 開場與逐筆共用選單。頁籤及瀏覽中的 EX 分類只放在 S.det，不寫進計算或分享資料。
const environments = [
  ['weather', '天氣', M.WEATHER], ['terrain', '場地', M.TERRAIN], ['zone', '領域', M.ZONE],
];
function fieldName(names, value) {
  if (value === 'none') return '無';
  const type = value.replace(/\+ex$/, '');
  return [statusIcon('field-' + type), value !== type && h('span', { class: 'ex-mark' }, 'EX'), names[type] || type];
}
function fieldEffects(cheer) {
  return [
    ...(cheer ? [[cheer, '共用', '聲援']] : []),
    ['gaugeAccel', '我方', '計量槽加速', 'gaugeAccel'],
    ['physDR', '我方', '物理減傷', 'oppPhysDR'], ['specDR', '我方', '特殊減傷', 'oppSpecDR'],
    ['oppPhysDR', '對手', '物理減傷', 'oppPhysDR'], ['oppSpecDR', '對手', '特殊減傷', 'oppSpecDR'],
    ['oppSyncBuff', '對手', '氣魄提高'], ['oppNoRaise', '對手', '能力無法提升'],
  ];
}
function fieldStrip(R) {
  return h('div', { class: 'strip card' }, h('h3', null, '場上'), fieldEditor(R));
}
function fieldEditor(R, step, idx) {
  const action = step?.action, base = step ? step.beforeField : R.base;
  const prefix = action ? `act:${action.id}:field` : 'field';
  const scope = action ? `第 ${idx + 1} 筆・` : '開場・';
  const inherit = action ? '沿用' : '照開場';
  const cheer = M.cheerKey(S.mode), effects = fieldEffects(cheer);
  const battle = S.mode === 'challenge' ? S.challenge : S;
  const overrides = action ? action.field || {} : S.field;
  // 開場聲援屬於對戰模式。逐筆聲援才存放在行動的 field，氣魄則由我方狀態管理。
  const openingCheer = key => !action && key === cheer;
  const changed = key => openingCheer(key) ? battle.cheer : overrides[key] != null;
  const current = key => openingCheer(key) ? battle.cheer : overrides[key] ?? base[key];
  function set(key, value) {
    if (action) setActionField(action, key, value);
    else if (openingCheer(key)) battle.cheer = !!value;
    else if (value == null) delete overrides[key];
    else ovSet(overrides, key, value, base[key]);
  }
  const tabKey = prefix + ':tab', modeKey = prefix + ':browseEx';
  const tab = S.det[tabKey] || 'overview';
  const selected = environments.find(([key]) => key === tab);
  function show(key) {
    S.det[tabKey] = key;
    delete S.det[modeKey];
  }
  function button(id, title, on, cls = 'btn', attrs = {}) {
    return h('button', { type: 'button', class: cls, 'data-fk': prefix + ':' + id, ...attrs,
      onclick: () => { on(); render(); } }, title);
  }
  function back(key) {
    show('overview');
    focusNext = prefix + ':' + (key || 'tab:overview');
  }
  function trigger([key, label, names]) {
    const value = current(key), expanded = tab === key;
    const text = action && !changed(key) ? `沿用（${names[value]}）` : names[value];
    return h('div', { class: 'field-choice' }, h('small', null, label),
      button(key, [value === 'none' ? text : fieldName(names, value), h('span', { 'aria-hidden': 'true' }, expanded ? '▴' : '▾')],
        () => show(expanded ? 'overview' : key), 'btn field-trigger' + (changed(key) ? ' is-set' : ''),
        { 'aria-expanded': String(expanded), 'aria-label': scope + label + '：' + text, title: text }));
  }
  function picker([key, label, names]) {
    const value = current(key), type = value.replace(/\+ex$/, '');
    const hasEx = Object.hasOwn(names, type + '+ex');
    // 尚未選擇或是沙暴、冰雹時，EX 只切換可選清單，不產生不存在的場上效果。
    const ex = hasEx ? value.endsWith('+ex') : !!S.det[modeKey];
    // 開場優先顯示隊伍用得到的領域，並保留開場被動和已選的種類。逐筆列出全部。
    const types = key === 'zone' && !action
      ? new Set([...R.profile.types, base.zone.replace(/\+ex$/, ''), type]) : null;
    const options = Object.keys(names).filter(v => v !== 'none' && v.endsWith('+ex') === ex
      && (!types || types.has(v.replace(/\+ex$/, ''))));
    if (base[key] !== 'none' || overrides[key] === 'none') options.unshift('none');
    function choose(v) {
      set(key, v === base[key] ? null : v);
      back(key);
    }
    return h('div', { class: 'field-options' },
      h('div', { class: 'field-head' }, h('strong', null, label),
        seg(prefix + ':' + key + ':mode', scope + label + '種類', ex ? 'ex' : 'normal', [['normal', '一般'], ['ex', 'EX']], mode => {
          S.det[modeKey] = mode === 'ex';
          if (hasEx && ex !== S.det[modeKey]) {
            const next = type + (S.det[modeKey] ? '+ex' : '');
            set(key, next === base[key] ? null : next);
          }
        }),
        button(key + ':inherit', '↺ ' + inherit, () => { set(key, null); back(key); }, 'lnk',
          { 'aria-label': inherit + label + '（' + names[base[key]] + '）' })),
      base[key] !== 'none' && h('small', { class: 'note' }, inherit + '：' + names[base[key]]),
      options.length === 0 ? h('p', { class: 'note' }, '目前隊伍沒有對應的領域。') :
      h('div', { class: 'field-tiles', role: 'group', 'aria-label': scope + label }, options.map(v =>
        button(key + ':' + v, fieldName(names, v), () => choose(v), 'btn status-btn', { 'aria-pressed': String(value === v), 'aria-label': names[v] }))));
  }
  const effectKeys = effects.map(([k]) => k);
  const counts = { effects: effectKeys.filter(changed).length + ' 項', circles: current('circles').length + ' 個' };
  const categories = [['overview', '總覽'], ...environments, ['effects', '場上效果'], ['circles', '鬥陣']];
  function flags() {
    return h('div', { class: 'field-effects' }, (cheer ? ['共用', '我方', '對手'] : ['我方', '對手']).map(side =>
      h('div', { class: 'field-group' }, h('strong', null, side), h('div', { class: 'status-options' },
        effects.filter(([, group]) => group === side).map(([key, , label, icon]) => {
          const active = !!current(key), name = key === cheer ? '有聲援' : side + label;
          return h('div', { class: 'field-flag' },
            key === cheer ? chk(prefix + ':' + (action ? key : 'cheer'), [changedDot(changed(key)), name], active, v => set(key, v)) :
            button(key, [changedDot(changed(key)), icon && statusIcon(icon), label], () => set(key, !active), 'btn status-btn',
              { 'aria-pressed': String(active), 'aria-label': scope + name }),
            changed(key) && !openingCheer(key) && button(key + ':inherit', '↺', () => { set(key, null); focusNext = prefix + ':' + key; },
              'lnk', { 'aria-label': inherit + name, title: inherit + (base[key] ? '（開）' : '（關）') }));
        })))));
  }
  const changes = [];
  for (const [key, label, names] of environments) if (changed(key)) {
    changes.push(current(key) === 'none' ? '無' + label : fieldName(names, current(key)));
  }
  if (changed('circles')) changes.push(...(current('circles').length
    ? current('circles').map(circleLabel) : ['無鬥陣']));
  for (const [key, side, label] of effects) if (changed(key)) {
    changes.push((side === '共用' ? '' : side) + label + (current(key) ? '' : '（關）'));
  }
  return h('div', { class: 'field-editor' },
    changes.length > 0 && h('div', { class: 'field-changes' }, changes.map(t => h('span', { class: 'chip' }, t)),
      button('reset', '↺ 全部' + inherit, () => {
        for (const key of [...environments.map(([k]) => k), ...effectKeys, 'circles']) set(key, null);
        back();
      }, 'lnk')),
    h('div', { class: 'field-layout' },
      h('div', { class: 'field-tabs', role: 'group', 'aria-label': scope + '場上分類' }, categories.map(([key, title]) =>
        button('tab:' + key, [title, key !== 'overview' && h('small', null, counts[key] || (changed(key) ? '已改' : inherit))],
          () => show(key), 'btn' + (tab === key ? ' is-main' : ''), { 'aria-pressed': String(tab === key) }))),
      h('div', { class: 'field-body' },
        h('div', { class: 'field-row' }, environments.map(trigger)),
        selected && picker(selected),
        (tab === 'overview' || tab === 'effects') && flags(),
        (tab === 'overview' || tab === 'circles') && [
          circleList(R, (step || R).regionCount, overrides, base.circles, prefix, action ? list => set('circles', list) : null),
          changed('circles') && button('circles:inherit', '↺ ' + inherit + '鬥陣', () => {
            set('circles', null); focusNext = prefix + ':circle:add';
          }, 'lnk')],
        tab !== 'overview' && button('back', '返回總覽', () => back(), 'btn is-main field-back'))));
}

// 鬥陣：照地區分開。同地區同類只能有一個；同類不同地區可以同時在場上，倍率相乘
function circleLabel(c) {
  return [h('b', { 'data-swatch': c.region }, c.region), M.CIRCLE_CAT[c.cat] + '鬥陣 Lv.' + c.level];
}
// count：開場或這一筆行動前，每個地區還有幾組拍組在場
function circleList(R, count, o = S.field, b = R.base.circles, prefix = 'field', update) {
  const cur = o.circles || b;
  const set = update || (list => { if (JSON.stringify(list) === JSON.stringify(b)) delete o.circles; else o.circles = list; });
  const id = c => c.region + '|' + c.cat;
  const nameOf = c => `${c.region}鬥陣（${M.CIRCLE_CAT[c.cat]}）`;
  const lvOf = region => M.circleLevel(count[region]);
  // 隊伍裡拍組多的地區排前面
  const regions = M.REGIONS.map(r => r[1]).sort((x, y) => count[y] - count[x]);
  const kinds = regions.flatMap(region => Object.keys(M.CIRCLE_CAT).map(cat => ({ region, cat })));
  const used = cur.map(id);
  const takenBy = (i, region, cat) => cur.some((x, j) => j !== i && x.region === region && x.cat === cat);
  const regionOpts = (i, c) => {
    const o = r => [r, r, takenBy(i, r, c.cat), r];
    const mine = regions.filter(r => count[r] > 0), other = regions.filter(r => !count[r]);
    return mine.length && other.length ? [{ label: '隊伍裡有的', items: mine.map(o) }, { label: '其他地區', items: other.map(o) }] : regions.map(o);
  };
  const add = () => {
    const free = kinds.filter(k => !used.includes(id(k)));
    const k = free.find(x => x.cat === 'def' || R.profile.cats.includes(x.cat)) || free[0];
    set([...cur, { ...k, level: lvOf(k.region) }]);
    focusNext = `${prefix}:circle:${cur.length}:region`;
  };
  const baseText = b.length ? b.map(c => `${nameOf(c)} ${c.level} 對`).join('、') : '無';
  return h('div', { class: 'circles' },
    h('p', { class: 'circles-h' }, changedDot(!update && !!o.circles), '鬥陣', o.circles ? h('small', null, `${update ? '沿用' : '開場是'} ${baseText}`) : null),
    cur.length ? h('ul', { class: 'cl' }, cur.map((c, i) => h('li', { class: 'crow', 'data-swatch': c.region },
      sel(`${prefix}:circle:${i}:region`, `第 ${i + 1} 個鬥陣・地區`, c.region, regionOpts(i, c),
        v => { set(cur.map((x, j) => (j === i ? { ...x, region: v, level: v === c.region ? c.level : lvOf(v) } : x))); }),
      seg(`${prefix}:circle:${i}:cat`, `第 ${i + 1} 個鬥陣・種類`, c.cat, Object.entries(M.CIRCLE_CAT).map(([k, t]) => [k, t, takenBy(i, c.region, k)]),
        v => { set(cur.map((x, j) => (j === i ? { ...x, cat: v } : x))); }),
      seg(`${prefix}:circle:${i}:lv`, `第 ${i + 1} 個鬥陣・拍組數`, c.level, [[1, '1 對'], [2, '2 對'], [3, '3 對']], v => { set(cur.map((x, j) => (j === i ? { ...x, level: Number(v) } : x))); }),
      h('button', { type: 'button', class: 'btn is-icon', 'aria-label': `移除${nameOf(c)}`, 'data-fk': `${prefix}:circle:${i}:del`,
        onclick: () => { set(cur.filter((x, j) => j !== i)); focusNext = `${prefix}:circle:add`; render(); } }, '✕')))) : h('p', { class: 'note' }, '場上沒有鬥陣。'),
    h('button', { type: 'button', class: 'btn', 'data-fk': `${prefix}:circle:add`, disabled: used.length >= kinds.length, onclick: () => { add(); render(); } }, '加一個鬥陣'));
}

// 天氣、場地、領域、鬥陣的名稱：「出招前」和狀態時間軸共用
function fieldLabels(field, withIcons = false) {
  const labels = [];
  for (const [key, , names] of environments) {
    const value = field[key];
    if (value !== 'none' && names[value]) labels.push(withIcons ? fieldName(names, value) : names[value]);
  }
  return [...labels, ...field.circles.map(circleLabel)];
}

// 改這一筆的場上設定（氣魄也存在這裡），null 是改回沿用
function setActionField(a, key, value) {
  if (value != null) (a.field ||= {})[key] = value;
  else if (a.field) {
    delete a.field[key];
    if (!Object.keys(a.field).length) delete a.field;
  }
}
