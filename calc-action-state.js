'use strict';
// 一筆行動「出招前」的狀態：摘要，和逐筆改我方、對手、場上的面板。沒改的沿用前面行動留下來的，行動裡只存改過的（a.actor、a.boosts、a.foes、a.field）
const ActionState = (() => {
  // Boost icons from https://pomatools.site/assets/images/
  const BOOST_ICONS = { phys: 'boost_physical', spec: 'boost_special', sync: 'boost_sync' };
  const BOOST_STAGES = Array.from({ length: 11 }, (_, n) => [n, `${n} 階`]);
  // 沿用值取代原位置的選項。前面的行動改變後，固定值可能剛好等於沿用值。
  function boostOptions(stages, fixed) {
    const options = BOOST_STAGES.slice(), inherit = ['', `沿用（${stages} 階）`];
    if (!options[stages]) options.unshift(inherit);
    else if (fixed === stages) {
      options[stages] = [stages, `固定 ${stages} 階`];
      options.push(['', '恢復沿用']);
    } else options[stages] = inherit;
    return options;
  }
  // 恢復沿用：清掉這一筆的設定，焦點回到原來的控制項
  const restore = (fk, set) => () => { set(null); focusNext = fk; render(); };
  const restoreButton = (fk, name, text, set) => buttonEl({ class: 'btn', 'aria-label': name + '・恢復沿用',
    onclick: restore(fk, set) }, '↺', h('span', null, '沿用' + text));
  // 勾成和沿用的一樣就是沒改
  const inheritCheck = (fk, name, fixed, base, set) => h('label', { class: 'chk' },
    h('input', { type: 'checkbox', 'data-fk': fk, 'aria-label': name, checked: fixed ?? base,
      onchange: e => { set(e.target.checked === !!base ? null : e.target.checked); render(); } }));
  const countTab = (id, title, n) => [id, n ? [title, small(n)] : title];   // 類別的頁籤：改過幾項寫在名稱後面

  function actionBoosts(a, before, idx) {
    const setBoost = (key, value) => setActionOverride(a, 'boosts', key, value);
    const ups = before.both ? Object.entries(before.both) : before.stages != null ? [[before.kind, before.stages]] : [];
    return [
      ups.map(([kind, stages]) => {
        const fixed = a.boosts?.[kind], fk = `act:${a.id}:${kind}`;
        const label = BOOST_LABEL[kind].replace('↑', '威力提升');
        const name = stepLabel(idx) + '・' + label;
        const set = v => setBoost(kind, v === stages ? null : v);
        const control = sel(fk, name, fixed ?? '', boostOptions(stages, fixed), v => set(v === '' ? null : Number(v)));
        return div('actor-boost',
          span('type-label stage-label', statusIcon(BOOST_ICONS[kind]), label),
          fixed != null && restoreButton(fk, name, ` ${stages}`, set),
          stepper(fk, name, fixed ?? stages, 0, BOOST_STAGES.length - 1, set, { control }));
      }),
      actorFlag(`act:${a.id}:seNext`, '下次效果絕佳威力提升', 'seNext', before.seNext, a.boosts?.seNext, v => setBoost('seNext', v)),
    ];
  }

  function actorFlag(fk, label, icon, base, fixed, set) {
    return div('actor-boost actor-flag',
      span('type-label stage-label', statusIcon(icon), label),
      fixed != null && restoreButton(fk, label, base ? '有' : '無', set),
      inheritCheck(fk, label, fixed, base, set));
  }

  function legacyBoostNotice() {
    const keys = ['upPhys', 'upSpec', 'upSync', 'seNext'];
    if (!S.allies.some(o => keys.some(k => o[k] != null))) return null;
    return div('notice', '「沿用」包含舊存檔設定的開場增強。',
      btn(null, () => undoable('acts', '已清除舊存檔的開場增強。', () => {
        for (const o of S.allies) for (const k of keys) delete o[k];
      }), '清除舊開場增強'));
  }

  // 只有超過兩行才換成摘要。展開時清單改成分組排列，收合後才再量行數。
  function foldStages(lists) {
    const shown = lists.filter(list => list.offsetWidth && !list.closest('.stage-summary.is-open'));
    // 全部量完再改，中間不用重新排版
    const long = shown.map(list => new Set(Array.from(list.querySelectorAll('.stage-chip'), chip => chip.offsetTop)).size > 2);
    shown.forEach((list, i) => list.closest('.stage-summary').classList.toggle('is-long', long[i]));
  }
  const stageSizes = new ResizeObserver(entries => foldStages(entries.map(e => e.target)));
  function stageGroups(stages) {
    const { actor, foes, field, ignored } = stages;
    const groups = {
      field: fieldLabels(field, true).map(parts => ({ parts })),
      boost: [], ally: [], all: [], left: [], center: [], right: [],
    };
    for (const [key, side, label, icon] of fieldEffects('cheer')) {
      if (field[key]) groups.field.push({ parts: [statusIcon(icon), (side === '共用' ? '' : side) + label] });
    }
    // why：要害或招式效果讓公式沒算這個階段，照列但改成灰色並註明
    function add(target, { label, n, why, icon }) {
      if (!n) return;
      // 爆擊、異常、妨害等狀態沒有階段
      const change = n === true ? '' : (n < 0 ? ' ↓' : ' ↑') + Math.abs(n);
      groups[target].push({ parts: [icon(), label + change + (why ? ` ${why}不計` : '')], label, change, why });
    }
    // 能力、抵抗、爆擊和其他狀態。抵抗和爆擊只有對手有
    const linesOf = (x, ignored = {}) => [
      ...Object.entries(stageLabels).map(([key, label]) => ({ label, n: x[key], why: ignored[key], icon: () => stageIcon(key, x[key]) })),
      ...Object.entries(x.rebuff || {}).map(([type, n]) => ({ label: E.TYPE_ZH[type] + '抵抗', n, icon: () => typeIcon(type, n) })),
      ...Object.entries(BREAKS).map(([key, label]) => ({ label, n: x[key], icon: () => statusIcon(key) })),
      ...x.status.map(k => {
        const left = x.remaining[k];
        const duration = left ? '（剩 ' + left + (k === 'restrained' ? ' 次寶可夢招式' : ' 次行動') + '）' : '';
        return { label: STATE_LABELS[k] + duration, n: true, icon: () => statusIcon(stateIcon(k)) };
      })].filter(line => line.n);
    for (const line of linesOf(actor, ignored.actor)) add('ally', line);
    for (const [label, n, icon] of [
      ...Object.entries(BOOST_LABEL).map(([key, label]) => [label.replace('↑', ''), actor.upNext[key], BOOST_ICONS[key]]),
      ['下次必中要害', actor.critNext, 'sure-crit-next'], ['下次效果絕佳威力提升', actor.seNext, 'seNext'], ['氣魄', actor.syncBuff, 'sync-move'],
    ]) add('boost', { label, n, icon: () => statusIcon(icon) });
    const shown = POS.filter(p => foes[p]);
    const lines = shown.flatMap(p => linesOf(foes[p], ignored.foes[p]).map(line => ({ p, ...line })));
    // 共用狀態只列一次，顯示順序由 groups 決定。
    for (const line of lines) {
      const all = shown.length > 1 && lines.filter(x => x.label === line.label && x.n === line.n && x.why === line.why).length === shown.length;
      if (!all || line.p === shown[0]) add(all ? 'all' : line.p, line);
    }
    return groups;
  }

  function stageSummary(stages, id) {
    if (!stages) return null;
    const names = { field: '場上', boost: '我方增強', ally: '我方', all: '對手全體', ...POS_ZH };
    const rows = [], previews = { field: [], ally: [], foe: [] };
    for (const [target, items] of Object.entries(stageGroups(stages))) {
      if (!items.length) continue;
      const side = target === 'field' ? 'field' : ['boost', 'ally'].includes(target) ? 'ally' : 'foe';
      const name = names[target];
      const chips = items.map(item => {
        const who = target !== 'field' && span('stage-who', (target === 'boost' ? '我方' : name) + ' ');
        const chip = span('stage-chip ' + (item.why ? 'ignored' : side), who, item.parts);
        previews[side].push({ ...item, target, text: chip.textContent });
        return chip;
      });
      rows.push(h('strong', { class: side }, name), div('stage-items', chips));
    }
    if (!rows.length) return null;
    const key = `act:${id}:stages`, open = !!S.det[key];
    const counts = Object.entries(previews).map(([side, items]) => {
      if (!items.length) return null;
      const name = side === 'foe' ? '對手' : names[side];
      // 預覽只放算入傷害的項目。每項連同位置、圖示和階段一起換行，只露出排得下的一行。
      const peek = items.filter(item => !item.why).slice(0, 3).map(({ target, parts, label, change }, i) => {
        const position = side === 'foe' ? (target === 'all' ? '全' : names[target][0]) : '';
        const icons = parts.slice(0, -1).filter(Boolean).map(node => node.cloneNode(true));
        const short = label || parts.at(-1);
        return h('span', null, position, icons, !icons.length ? short :
          i === 0 && short.length <= 5 && span('peek-name', short), change);
      });
      return h('span', { class: 'stage-count ' + side, title: items.map(item => item.text).join('\n') },
        h('span', null, name + ' ', bold(items.length)),
        h('span', { class: 'stage-peek', 'aria-hidden': 'true' }, peek));
    });
    const toggle = buttonEl({ class: 'stage-toggle', 'data-fk': key, 'aria-controls': key, 'aria-expanded': String(open),
      onclick() {
        S.det[key] = box.classList.toggle('is-open');
        this.setAttribute('aria-expanded', String(S.det[key]));
      } }, bold('出招前'), counts);
    const list = div('stage-list', h('span', null, '出招前'), rows);
    const box = div('stage-summary' + (open ? ' is-open is-long' : ''), toggle, h('div', { class: 'stage-body', id: key }, list));
    stageSizes.observe(list);
    return box;
  }

  function actionActorStatus(s, idx) {
    const { action: a, beforeActor: before, beforeBoosts } = s;
    const prefix = `act:${a.id}:actor`, name = `${stepLabel(idx)}・${s.unit.name}`;
    const overrides = a.actor || {}, boosts = Object.keys(a.boosts || {}).length;
    const spirit = s.beforeField && a.field?.syncBuff;
    const spiritKey = prefix + ':syncBuff';
    const changed = Object.keys(overrides).length + boosts + (spirit != null ? 1 : 0);
    const setOverride = (key, value) => setActionOverride(a, 'actor', key, value);
    function abilities() {
      const quick = (key, label, value) => btn(prefix + ':quick:' + key, () => { setOverride(key, value); render(); }, label);
      return [
        div('line', quick('atk', '攻擊 +6', 6), quick('spa', '特攻 +6', 6), quick('crit', '要害 +3', 3),
          btn(prefix + ':resetStages', () => { Object.keys(stageLabels).forEach(k => setOverride(k, null)); render(); }, '能力全部沿用')),
        div('actor-grid', Object.entries(stageLabels).map(([key, label]) => {
          const base = before.stages[key], fixed = overrides[key], value = fixed ?? base;
          const choices = key === 'crit' ? stageOptions(0, 3) : stageOptions(-6, 6);
          const control = sel(`${prefix}:${key}`, `${name}・${label}`, fixed ?? 'inherit',
            [['inherit', `沿用（${sgn(base)}）`], ...choices], v => setOverride(key, v === 'inherit' ? null : Number(v)));
          control.dataset.level = sgn(value);
          if (fixed != null) control.classList.add(value === 0 ? 'fixed' : 'changed');
          return statField(label, statusIcon(key + (value < 0 ? '-lower' : '-raise')), control);
        })),
        small('灰字為沿用，外框為指定 0'),
      ];
    }
    function condition(key) {
      const fk = `${prefix}:${key}`, label = STATE_LABELS[key], base = hasState(before, key), active = overrides[key] ?? base;
      return div('line',
        buttonEl({ class: 'btn status-btn', 'data-fk': fk, 'aria-pressed': String(active),
          onclick: () => { setOverride(key, active === base ? !active : null); render(); } }, statusIcon(key), label),
        overrides[key] != null && buttonEl({ class: 'btn', 'aria-label': name + '・沿用' + label,
          onclick: restore(fk, v => setOverride(key, v)) }, '沿用'));
    }
    function conditions() {
      const inherited = before.status.find(k => M.AILMENTS.includes(k));
      return div('actor-status',
        grp('異常狀態', actionAilmentPicker(prefix + ':ailment', name + '・異常狀態', overrides.ailment, inherited, v => setOverride('ailment', v))),
        grp('妨害狀態', div('status-options', E.INTERFERENCE.map(condition))),
        grp('其他狀態', condition('restrained')));
    }

    // 前面已經變身就沿用；這一筆有手動指定時仍要能取消。
    const canChange = { tera: before.canTera, mega: before.canMega };
    const forms = Object.keys(canChange).filter(key => canChange[key] && (!before[key] || overrides[key]));
    const toggleForm = key => setOverride(key, overrides[key] ? null : true);
    const formGroup = (key, title, text) => grp(title, div('line',
      statusButton(`${prefix}:${key}`, '這一筆之前' + text, !!overrides[key], () => toggleForm(key))));
    const { foeForm } = before;
    const hpKey = `${prefix}:hpPct`;
    const hp = overrides.hpPct ?? before.hpPct;
    const setHp = v => setOverride('hpPct', v);
    const hpControls = () => [
      hpField(hpKey, name, '出招前剩餘 HP %', hp, setHp),
      div('line',
        overrides.hpPct == null ? small('沿用目前血量') :
          btn(hpKey + ':reset', restore(hpKey, setHp), `恢復沿用（${+before.hpPct.toFixed(2)}%）`),
        s.actingHpPct > hp ? small('被動回復後 ', hpBadge(s.actingHpPct)) : null),
    ];
    const item = { key: prefix, title: '我方狀態', short: '我方', full: '我方出招前狀態', hint: changed ? `已改 ${changed} 項` : null };
    if (s.actingHpPct === 0) return { ...item, build: hpControls };
    const tabKey = prefix + ':group', tab = S.det[tabKey] || 'ability';
    const count = keys => keys.filter(k => overrides[k] != null).length;
    const quickForms = forms.map(key => chk(`${prefix}:quick:${key}`, FORM_LABELS[key], !!overrides[key], () => toggleForm(key), false, key));
    const setSpirit = v => setActionOverride(a, 'field', 'syncBuff', v);
    return { ...item, quickForms, build: () => [
      div('actor-base',
        h('div', null, hpControls()),
        h('div', null, span('type-label stage-label', statusIcon('sync-move'), '氣魄'),
          stepper(spiritKey, name + '・氣魄', spirit ?? s.beforeField.syncBuff, 0, 20, setSpirit),
          div('line', spirit == null ? small('沿用目前氣魄') :
            btn(spiritKey + ':reset', restore(spiritKey + (s.beforeField.syncBuff < 20 ? ':+' : ':-'), setSpirit), `恢復沿用（${s.beforeField.syncBuff}）`)))),
      forms.map(key => formGroup(key, FORM_LABELS[key], FORM_LABELS[key])),
      // 被對手打到才會換的型態：可以加對手行動，也可以在這一筆之前手動換
      foeForm && (!foeForm.on || overrides.form) && formGroup('form', '型態', '變成' + foeForm.name),
      seg(tabKey, name + '・我方設定類別', tab, [
        countTab('ability', '能力', count(Object.keys(stageLabels))),
        countTab('boost', '招式強化', boosts + count(['critNext'])),
        countTab('status', '狀態', count(['ailment', ...E.INTERFERENCE, 'restrained'])),
      ], v => { S.det[tabKey] = v; }),
      div('actor-pane', tab === 'ability' ? abilities() : tab === 'status' ? conditions() : [
        beforeBoosts && actionBoosts(a, beforeBoosts, idx),
        actorFlag(prefix + ':critNext', '下次必中要害', 'sure-crit-next', before.critNext, overrides.critNext, v => setOverride('critNext', v)),
      ]),
    ] };
  }

  function actionFoes(R, s, idx) {
    const shown = POS.filter(p => s.beforeFoes[p]);
    if (!shown.length) return null;
    // 這一關的對手不會陷入異常／妨害、HP 無限打不倒時，之前勾的沒有作用，也沒有地方可以取消
    const immune = R.base.rules.includes('I'), endless = R.foes[shown[0]].maxHp === Infinity;
    const counts = { status: 0, defense: 0, break: 0 };
    for (const p of shown) {
      const { rebuff, ...foe } = s.action.foes?.[p] || {};
      counts.break += Object.keys(rebuff || {}).length;
      for (const key of Object.keys(foe)) {
        if (immune && (key === 'ailment' || E.INTERFERENCE.includes(key)) || endless && key === 'fallen') continue;
        counts[key in stageLabels ? 'defense' : key in BREAKS ? 'break' : 'status']++;
      }
    }
    const changed = counts.status + counts.defense + counts.break;
    const key = `act:${s.action.id}:foes`, tab = key + ':group', filter = key + ':filter:';
    // 收合後重新判斷；同一次展開期間，兩個分頁各自保留篩選。
    if (!S.det[key]) {
      delete S.det[filter + 'defense'];
      delete S.det[filter + 'break'];
    }
    const group = S.det[tab] || 'status';
    return { key, title: '對手狀態', short: '對手', full: '出招前的對手狀態', hint: changed ? `已改 ${changed} 項` : null,
      build: () => [
        seg(tab, '對手設定類別', group, [['status', '狀態'], ['defense', '能力'], ['break', '抵抗・爆擊']].map(([id, label]) => countTab(id, label, counts[id])),
          v => { S.det[tab] = v; }),
        foeMatrix(R, s, idx, shown, group, filter + group),
      ] };
  }

  function matrixLabel(label, icon, all) {
    const wrap = (...content) => h('th', { scope: 'row' }, div('matrix-label', content, all));
    if (!icon) return wrap(span('matrix-text', label));
    const button = h('button', { class: 'matrix-help', type: 'button', 'aria-label': label }, icon.cloneNode());
    const tip = h('span', { class: 'matrix-tip', popover: 'auto', onbeforetoggle: e => {
      if (e.newState !== 'open') return;
      const rect = button.getBoundingClientRect();
      tip.style.left = rect.left + 'px';
      tip.style.top = (rect.top > 48 ? rect.top - 4 : rect.bottom + 4) + 'px';
      tip.style.transform = rect.top > 48 ? 'translateY(-100%)' : '';
    } }, label);
    button.popoverTargetElement = tip;
    return wrap(span('matrix-name', icon, label), button, tip);
  }

  // 每隻對手一欄，每個狀態一列；對手不只一隻時，第一欄還有「全體」可以一起改
  function foeMatrix(R, s, idx, shown, group, filter) {
    const a = s.action, prefix = stepLabel(idx) + '・';
    const nameOf = (p, label) => prefix + POS_ZH[p] + '・' + R.foes[p].mon + '・' + label;
    const set = (p, ...path) => setActionOverride(a, 'foes', p, ...path);
    const row = (label, icon, all, cell) => h('tr', null, matrixLabel(label, icon, shown.length > 1 && all()), shown.map(cell));
    const allPicker = (fk, label, choices, on) => sel(fk, prefix + '全體・' + label, '',
      [['', '全體', true], ['inherit', '全部沿用'], ...choices], v => shown.forEach(p => on(p, v)));
    const section = (title, rows) => h('tbody', null,
      h('tr', null, h('th', { scope: 'rowgroup', colspan: shown.length + 1 }, title)), rows);
    const table = (label, heading, ...bodies) => h('table', { 'aria-label': prefix + label },
      h('thead', null, h('tr', null, h('th', { scope: 'col' }, heading),
        shown.map(p => h('th', { scope: 'col', title: R.foes[p].mon }, POS_ZH[p], h('span', null, '對手'))))),
      bodies);

    function flagRow(key, label = STATE_LABELS[key], shownLabel = label) {
      const all = () => allPicker(`act:${a.id}:foes:all:${key}`, label, [['on', '全部開啟'], ['off', '全部關閉']],
        (p, v) => set(p, key, v === 'inherit' ? null : v === 'on'));
      return row(shownLabel, statusIcon(stateIcon(key)), all, p => {
        const fk = `act:${a.id}:${p}:${key}`, name = nameOf(p, label), fixed = a.foes?.[p]?.[key];
        const change = v => set(p, key, v);
        return h('td', null, div('matrix-flag',
          inheritCheck(fk, name, fixed, hasState(s.beforeFoes[p], key), change),
          fixed != null && buttonEl({ title: '恢復沿用', 'aria-label': name + '・恢復沿用', onclick: restore(fk, change) }, '↺')));
      });
    }
    function ailmentRow() {
      const all = () => actionPicker(`act:${a.id}:foes:all:ailment`, prefix + '全體・異常狀態', null,
        [{ value: 'inherit', name: '全部沿用' }, { value: '', name: '全部清除' }, ...actionAilments()],
        v => shown.forEach(p => set(p, 'ailment', v === 'inherit' ? null : v)), '全體');
      return row(['異常', span('long', '狀態')], null, all, p => {
        const base = s.beforeFoes[p].status.find(k => M.AILMENTS.includes(k));
        const fixed = a.foes?.[p]?.ailment;
        return h('td', { class: fixed == null ? 'inherited' : 'assigned' },
          actionAilmentPicker(`act:${a.id}:${p}:ailment`, nameOf(p, '異常狀態'), fixed, base, v => set(p, 'ailment', v)));
      });
    }
    if (group === 'status') {
      const immune = R.base.rules.includes('I');
      return div('foe-matrix',
        immune && paragraph('field-picker', E.RULE_ZH.I),
        table('對手狀態', '狀態',
          Number.isFinite(R.foes[shown[0]].maxHp) && h('tbody', null, flagRow('fallen', '已倒下', [span('long', '已'), '倒下'])),
          !immune && [h('tbody', null, ailmentRow()), section('妨害狀態', E.INTERFERENCE.map(key => flagRow(key)))],
          section('其他狀態', M.STATES.map(key => flagRow(key)))));
    }

    const resistance = group === 'break', heading = resistance ? '屬性抵抗' : '能力';
    const rows = !resistance ? Object.keys(stageLabels) :
      [...new Set([...R.profile.types, ...shown.flatMap(p => Object.keys(a.foes?.[p]?.rebuff || {}))])];
    const labelOf = key => resistance ? E.TYPE_ZH[key] + '抵抗' : stageLabels[key];
    const valueOf = (foe, key) => (resistance ? foe?.rebuff : foe)?.[key];
    const changed = key => shown.some(p => valueOf(a.foes?.[p], key) != null);
    const hasChanges = rows.some(changed);
    const view = S.det[filter] ||= { only: hasChanges, added: [] };
    if (!hasChanges) { view.only = false; view.added = []; }
    const visible = key => !view.only || changed(key) || view.added.includes(key);
    const hidden = rows.filter(key => !visible(key));

    function stageRow(key) {
      const label = labelOf(key), ranges = shown.map(p => resistance ? [-3, 3] : foeStatRange(R.foes[p], key));
      const change = (p, v) => set(p, ...(resistance ? ['rebuff'] : []), key, v === 'inherit' ? null : Number(v));
      const all = () => allPicker(filter + ':all:' + key, label,
        stageOptions(Math.max(...ranges.map(r => r[0])), Math.min(...ranges.map(r => r[1]))), change);
      return row(label, resistance ? typeIcon(key, -1) : stageIcon(key, 0), all, (p, i) => {
        const base = valueOf(s.beforeFoes[p], key) || 0, fixed = valueOf(a.foes?.[p], key);
        const value = fixed == null ? base : Math.max(fixed, ranges[i][0]);
        const control = sel(`act:${a.id}:${p}:${key}`, nameOf(p, label), fixed == null ? 'inherit' : value,
          [['inherit', `沿用（${sgn(base)}）`], ...stageOptions(...ranges[i])], v => change(p, v));
        control.dataset.level = sgn(value);
        control.title = (fixed == null ? '沿用 ' : '指定 ') + sgn(value);
        return h('td', { class: fixed == null ? '' : value === 0 ? 'fixed' : 'changed' }, control);
      });
    }
    return div('foe-matrix',
      div('line', small('灰字為沿用，外框為指定 0'),
        hasChanges && rows.length > 1 && btn(filter, () => { view.only = !view.only; view.added = []; render(); },
          (view.only ? '顯示全部' : '只看已改') + (resistance ? '抵抗' : ''))),
      table(resistance ? '對手抵抗與爆擊' : '對手能力', heading,
        h('tbody', null, rows.filter(visible).map(stageRow)),
        resistance && section('爆擊狀態', Object.keys(BREAKS).map(key => flagRow(key, BREAKS[key].slice(0, -2))))),
      hidden.length > 0 && sel(filter + ':add', '新增' + heading, '',
        [['', '＋ 新增' + heading, true], ...hidden.map(key => [key, labelOf(key)])], key => {
          view.added.push(key);
          focusNext = `act:${a.id}:${shown[0]}:${key}`;
        }, true));
  }

  function actionField(R, s, idx) {
    const a = s.action, cheer = M.cheerKey(S.mode);
    const count = Object.keys(a.field || {}).filter(k => k !== 'syncBuff' && (k === cheer || !/cheer/i.test(k))).length;
    return { key: `act:${a.id}:field`, title: '場上狀態', short: '場上', full: '出招前的場上狀態',
      hint: count ? `已改 ${count} 項` : null, build: () => fieldEditor(R, s, idx) };
  }

  return { summary: stageSummary, actor: actionActorStatus, foes: actionFoes, field: actionField, legacyNotice: legacyBoostNotice,
    unwatch: () => stageSizes.disconnect(), fold: () => foldStages([...app.querySelectorAll('.stage-list')]) };   // 重畫時換掉畫面之前 unwatch()，之後 fold()
})();
