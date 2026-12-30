'use strict';
// 一筆行動「出招前」的狀態：摘要，和逐筆改我方、對手、場上的面板。沒改的沿用前面行動留下來的，行動裡只存改過的（a.actor、a.boosts、a.foes、a.field）
const ActionState = (() => {
  // Boost icons from https://pomatools.site/assets/images/
  const BOOST_ICONS = { phys: 'boost_physical', spec: 'boost_special', sync: 'boost_sync' };
  const BOOST_STAGES = Array.from({ length: 11 }, (_, n) => [n, `${n} 階`]);
  // 沿用值取代原位置的選項。前面的行動改變後，固定值可能剛好等於沿用值。
  function inheritedOptions(choices, base, fixed, fallback, inherit = 'inherit') {
    const options = choices.slice();
    const index = choices.findIndex(([value]) => value === base);
    if (index < 0) {
      options.unshift([inherit, `沿用（${fallback}）`]);
    } else if (fixed === base) {
      options[index] = [base, `固定 ${choices[index][1]}`];
      options.push([inherit, '恢復沿用']);
    } else {
      options[index] = [inherit, `沿用（${choices[index][1]}）`];
    }
    return options;
  }
  function actionBoosts(a, before, idx) {
    function setBoost(key, value) {
      if (value != null) (a.boosts ||= {})[key] = value;
      else if (a.boosts) {
        delete a.boosts[key];
        if (!Object.keys(a.boosts).length) delete a.boosts;
      }
    }
    const ups = before.both ? Object.entries(before.both) : before.stages != null ? [[before.kind, before.stages]] : [];
    const fk = `act:${a.id}:seNext`;
    return [
      ups.map(([kind, stages]) => {
        const fixed = a.boosts?.[kind], fk = `act:${a.id}:${kind}`;
        const label = BOOST_LABEL[kind].replace('↑', '威力提升');
        const name = `第 ${idx + 1} 筆・${label}`;
        const set = v => setBoost(kind, v === stages ? null : v);
        const control = sel(fk, name, fixed ?? '', inheritedOptions(BOOST_STAGES, stages, fixed, `${stages} 階`, ''),
          v => set(v === '' ? null : Number(v)));
        return h('div', { class: 'actor-boost' },
          h('span', { class: 'type-label stage-label' }, statusIcon(BOOST_ICONS[kind]), label),
          fixed != null && h('button', { type: 'button', class: 'btn', 'aria-label': name + '・恢復沿用',
            onclick: () => { set(null); focusNext = fk; render(); } }, '↺', h('span', null, `沿用 ${stages}`)),
          stepper(fk, name, fixed ?? stages, 0, BOOST_STAGES.length - 1, set, { control }));
      }),
      actorFlag(fk, '下次效果絕佳威力提升', 'seNext', before.seNext, a.boosts?.seNext, v => setBoost('seNext', v)),
    ];
  }

  function actorFlag(fk, label, icon, base, fixed, set) {
    return h('div', { class: 'actor-boost actor-flag' },
      h('span', { class: 'type-label stage-label' }, statusIcon(icon), label),
      fixed != null && h('button', { type: 'button', class: 'btn', 'aria-label': label + '・恢復沿用',
        onclick: () => { set(null); focusNext = fk; render(); } }, '↺', h('span', null, `沿用${base ? '有' : '無'}`)),
      h('label', { class: 'chk' }, h('input', { type: 'checkbox', 'aria-label': label, 'data-fk': fk, checked: fixed ?? base,
        onchange: e => { set(e.target.checked === !!base ? null : e.target.checked); render(); } })));
  }

  function legacyBoostNotice() {
    const keys = ['upPhys', 'upSpec', 'upSync', 'seNext'];
    if (!S.allies.some(o => keys.some(k => o[k] != null))) return null;
    return h('div', { class: 'notice' }, '「沿用」包含舊存檔設定的開場增強。',
      h('button', { type: 'button', class: 'btn', onclick: () => undoable('acts', '已清除舊存檔的開場增強。', () => {
        for (const o of S.allies) for (const k of keys) delete o[k];
      }) }, '清除舊開場增強'));
  }

  // 只有超過兩行才換成摘要。展開時清單改成分組排列，收合後才再量行數。
  function foldStages(lists) {
    const sizes = [];
    for (const target of lists) {
      const box = target.closest('.stage-summary');
      if (!target.offsetWidth || box.classList.contains('is-open')) continue;
      const rows = new Set();
      for (const chip of target.querySelectorAll('.stage-chip')) {
        rows.add(chip.offsetTop);
        if (rows.size > 2) break;
      }
      sizes.push([box, rows.size > 2]);
    }
    for (const [box, long] of sizes) box.classList.toggle('is-long', long);
  }
  const stageSizes = new ResizeObserver(entries => foldStages(entries.map(e => e.target)));
  function stageGroups(stages) {
    const groups = {
      field: fieldLabels(stages.field, true).map(parts => ({ parts })),
      boost: [], ally: [], all: [], left: [], center: [], right: [],
    };
    for (const [key, side, label, icon] of fieldEffects('cheer')) {
      if (!stages.field[key]) continue;
      groups.field.push({ parts: [icon && statusIcon(icon), (side === '共用' ? '' : side) + label] });
    }
    // why：要害或招式效果讓公式沒算這個階段，照列但改成灰色並註明
    function add(target, label, n, why, icon) {
      if (!n) return;
      // 爆擊、異常、妨害等狀態沒有階段
      const change = n === true ? '' : (n < 0 ? ' ↓' : ' ↑') + Math.abs(n);
      groups[target].push({ parts: [icon?.(), label + change + (why ? ` ${why}不計` : '')], label, change, why });
    }
    for (const [key, label] of Object.entries(stageLabels)) add('ally', label, stages.actor[key], stages.ignored.actor[key], () => stageIcon(key, stages.actor[key]));
    for (const [key, label] of Object.entries(BOOST_LABEL)) {
      add('boost', label.replace('↑', ''), stages.actor.upNext[key], null, () => statusIcon(BOOST_ICONS[key]));
    }
    add('boost', '下次必中要害', stages.actor.critNext, null, () => statusIcon('sure-crit-next'));
    add('boost', '下次效果絕佳威力提升', stages.actor.seNext, null, () => statusIcon('seNext'));
    add('boost', '氣魄', stages.actor.syncBuff, null, () => statusIcon('sync-move'));
    const conditions = ({ status, remaining }) => status.map(k => {
      const icon = E.STATUS_ZH[k] ? k : STATE_ICONS[k];
      const left = remaining[k];
      const duration = left ? '（剩 ' + left + (k === 'restrained' ? ' 次寶可夢招式' : ' 次行動') + '）' : '';
      return { label: (E.STATUS_ZH[k] || E.OTHER_STATES[k]) + duration, n: true, icon: icon ? () => statusIcon(icon) : null };
    });
    for (const { label, n, icon } of conditions(stages.actor)) add('ally', label, n, null, icon);
    const foes = POS.filter(p => stages.foes[p]);
    const lines = foes.flatMap(p => [
      ...Object.entries(stageLabels).map(([key, label]) => ({ p, label, n: stages.foes[p][key], why: stages.ignored.foes[p]?.[key],
        icon: () => stageIcon(key, stages.foes[p][key]) })),
      ...Object.entries(stages.foes[p].rebuff).map(([type, n]) => ({ p, label: E.TYPE_ZH[type] + '抵抗', n, icon: () => typeIcon(type, n) })),
      ...Object.entries(BREAKS).map(([key, label]) => ({ p, label, n: stages.foes[p][key], icon: () => statusIcon(key) })),
      ...conditions(stages.foes[p]).map(x => ({ p, ...x }))]);
    // 共用狀態只列一次，顯示順序由 groups 決定。
    for (const { p, label, n, why, icon } of lines) {
      if (!n) continue;
      const all = foes.length > 1 && lines.filter(x => x.label === label && x.n === n && x.why === why).length === foes.length;
      if (!all || p === foes[0]) add(all ? 'all' : p, label, n, why, icon);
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
        const { parts, why } = item;
        const who = target !== 'field' && h('span', { class: 'stage-who' }, (target === 'boost' ? '我方' : name) + ' ');
        const chip = h('span', { class: 'stage-chip ' + (why ? 'ignored' : side) }, who, parts);
        previews[side].push({ ...item, target, text: chip.textContent });
        return chip;
      });
      rows.push(h('strong', { class: side }, name), h('div', { class: 'stage-items' }, chips));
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
          i === 0 && short.length <= 5 && h('span', { class: 'peek-name' }, short), change);
      });
      return h('span', { class: 'stage-count ' + side, title: items.map(item => item.text).join('\n') },
        h('span', null, name + ' ', h('b', null, items.length)),
        h('span', { class: 'stage-peek', 'aria-hidden': 'true' }, peek));
    });
    const toggle = h('button', { type: 'button', class: 'stage-toggle', 'data-fk': key, 'aria-controls': key, 'aria-expanded': String(open),
      onclick() {
        S.det[key] = box.classList.toggle('is-open');
        this.setAttribute('aria-expanded', String(S.det[key]));
      } }, h('b', null, '出招前'), counts);
    const list = h('div', { class: 'stage-list' }, h('span', null, '出招前'), rows);
    const box = h('div', { class: 'stage-summary' + (open ? ' is-open is-long' : '') }, toggle, h('div', { class: 'stage-body', id: key }, list));
    stageSizes.observe(list);
    return box;
  }

  function actionActorStatus(s, idx) {
    const { action: a, beforeActor: before, beforeBoosts } = s;
    const prefix = `act:${a.id}:actor`, name = `第 ${idx + 1} 筆・${s.unit.name}`;
    const overrides = a.actor || {};
    const spirit = s.beforeField && a.field?.syncBuff;
    const spiritKey = prefix + ':syncBuff';
    const changed = Object.keys(overrides).length + Object.keys(a.boosts || {}).length + (spirit != null ? 1 : 0);
    function setOverride(key, value) {
      if (value != null) (a.actor ||= {})[key] = value;
      else if (a.actor) {
        delete a.actor[key];
        if (!Object.keys(a.actor).length) delete a.actor;
      }
    }
    function abilities() {
      const quick = (key, label, value) => h('button', { type: 'button', class: 'btn', 'data-fk': prefix + ':quick:' + key,
        onclick: () => { setOverride(key, value); render(); } }, label);
      return [
        h('div', { class: 'line' }, quick('atk', '攻擊 +6', 6), quick('spa', '特攻 +6', 6), quick('crit', '要害 +3', 3),
          h('button', { type: 'button', class: 'btn', 'data-fk': prefix + ':resetStages',
            onclick: () => { Object.keys(stageLabels).forEach(k => setOverride(k, null)); render(); } }, '能力全部沿用')),
        h('div', { class: 'actor-grid' }, Object.entries(stageLabels).map(([key, label]) => {
          const base = before.stages[key], fixed = overrides[key], value = fixed ?? base;
          const choices = key === 'crit' ? stageOptions(0, 3) : stageOptions(-6, 6);
          const control = sel(`${prefix}:${key}`, `${name}・${label}`, fixed ?? 'inherit',
            [['inherit', `沿用（${sgn(base)}）`], ...choices], v => setOverride(key, v === 'inherit' ? null : Number(v)));
          control.dataset.level = sgn(value);
          if (fixed != null) control.classList.add(value === 0 ? 'fixed' : 'changed');
          return statField(label, statusIcon(key + (value < 0 ? '-lower' : '-raise')), control);
        })),
        h('small', null, '灰字為沿用，外框為指定 0'),
      ];
    }
    function condition(key, label, base, icon = key) {
      const fk = `${prefix}:${key}`, active = overrides[key] ?? base;
      return h('div', { class: 'line' },
        h('button', { type: 'button', class: 'btn status-btn', 'data-fk': fk, 'aria-pressed': String(active),
          onclick: () => { setOverride(key, active === base ? !active : null); render(); } }, statusIcon(icon), label),
        overrides[key] != null && h('button', { type: 'button', class: 'btn', 'aria-label': name + '・沿用' + label,
          onclick: () => { setOverride(key, null); focusNext = fk; render(); } }, '沿用'));
    }
    function conditions() {
      return h('div', { class: 'actor-status' },
        grp('異常狀態', actionAilmentPicker(prefix + ':ailment', name + '・異常狀態', overrides.ailment, inherited, v => setOverride('ailment', v))),
        grp('妨害狀態', h('div', { class: 'status-options' }, E.INTERFERENCE.map(k => condition(k, E.STATUS_ZH[k], before.status.includes(k))))),
        grp('其他狀態', condition('restrained', E.OTHER_STATES.restrained, before.states.includes('restrained'), STATE_ICONS.restrained)));
    }

    const inherited = before.status.find(k => M.AILMENTS.includes(k));
    // 前面已經變身就沿用；這一筆有手動指定時仍要能取消。
    const forms = [];
    if (before.canTera && (!before.tera || overrides.tera)) forms.push('tera');
    if (before.canMega && (!before.mega || overrides.mega)) forms.push('mega');
    const toggleForm = key => setOverride(key, overrides[key] ? null : true);
    // 被對手打到才會換的型態：可以加對手行動，也可以在這一筆之前手動換
    const formKey = `${prefix}:form`, foeForm = before.foeForm;
    const form = foeForm && (!foeForm.on || overrides.form) ? grp('型態', h('div', { class: 'line' },
      statusButton(formKey, `這一筆之前變成${foeForm.name}`, !!overrides.form, () => setOverride('form', overrides.form ? null : true)))) : null;
    const hpKey = `${prefix}:hpPct`;
    const hp = overrides.hpPct ?? before.hpPct;
    const inheritedHp = +before.hpPct.toFixed(2);
    const hpControls = () => [
      hpField(hpKey, name, '出招前剩餘 HP %', hp, v => setOverride('hpPct', v)),
      h('div', { class: 'line' },
        overrides.hpPct == null ? h('small', null, '沿用目前血量') :
          h('button', { type: 'button', class: 'btn', 'data-fk': hpKey + ':reset',
            onclick: () => { setOverride('hpPct', null); focusNext = hpKey; render(); } }, `恢復沿用（${inheritedHp}%）`),
        s.actingHpPct > hp ? h('small', null, '被動回復後 ', hpBadge(s.actingHpPct)) : null),
    ];
    const item = { key: prefix, title: '我方狀態', short: '我方', full: '我方出招前狀態', hint: changed ? `已改 ${changed} 項` : null };
    if (s.actingHpPct === 0) return { ...item, build: hpControls };
    const tabKey = prefix + ':group', tab = S.det[tabKey] || 'ability';
    const count = keys => keys.filter(k => overrides[k] != null).length;
    const option = (id, title, n) => [id, n ? [title, h('small', null, n)] : title];
    const quickForms = forms.map(key => chk(`${prefix}:quick:${key}`, FORM_LABELS[key], !!overrides[key], () => toggleForm(key), false, key));
    return { ...item, quickForms, build: () => [
      h('div', { class: 'actor-base' },
        h('div', null, hpControls()),
        h('div', null, h('span', { class: 'type-label stage-label' }, statusIcon('sync-move'), '氣魄'),
          stepper(spiritKey, name + '・氣魄', spirit ?? s.beforeField.syncBuff, 0, 20, v => setActionField(a, 'syncBuff', v)),
          h('div', { class: 'line' }, spirit == null ? h('small', null, '沿用目前氣魄') :
            h('button', { type: 'button', class: 'btn', 'data-fk': spiritKey + ':reset',
              onclick: () => { setActionField(a, 'syncBuff', null); focusNext = spiritKey + (s.beforeField.syncBuff < 20 ? ':+' : ':-'); render(); } },
              `恢復沿用（${s.beforeField.syncBuff}）`)))),
      forms.map(key => grp(FORM_LABELS[key], h('div', { class: 'line' },
        statusButton(`${prefix}:${key}`, '這一筆之前' + FORM_LABELS[key], !!overrides[key], () => toggleForm(key))))),
      form,
      seg(tabKey, name + '・我方設定類別', tab, [
        option('ability', '能力', count(Object.keys(stageLabels))),
        option('boost', '招式強化', Object.keys(a.boosts || {}).length + count(['critNext'])),
        option('status', '狀態', count(['ailment', ...E.INTERFERENCE, 'restrained'])),
      ], v => { S.det[tabKey] = v; }),
      h('div', { class: 'actor-pane' }, tab === 'ability' ? abilities() : tab === 'status' ? conditions() : [
        beforeBoosts && actionBoosts(a, beforeBoosts, idx),
        actorFlag(prefix + ':critNext', '下次必中要害', 'sure-crit-next', before.critNext, overrides.critNext, v => setOverride('critNext', v)),
      ]),
    ] };
  }

  // immune：這一關的對手不會陷入異常／妨害，之前勾的沒有作用，也沒有地方可以取消
  function foeCounts(foe = {}, immune) {
    const counts = { status: 0, defense: 0, break: Object.keys(foe.rebuff || {}).length };
    for (const key of Object.keys(foe)) {
      if (key === 'rebuff' || immune && (key === 'ailment' || E.INTERFERENCE.includes(key))) continue;
      if (key in stageLabels) counts.defense++;
      else if (key in BREAKS) counts.break++;
      else counts.status++;
    }
    return counts;
  }
  function actionFoes(R, s, idx) {
    const shown = POS.filter(p => s.beforeFoes[p]);
    if (!shown.length) return null;
    const counts = shown.map(p => foeCounts(s.action.foes?.[p], R.base.rules.includes('I')));
    const total = group => counts.reduce((n, c) => n + c[group], 0);
    const changed = total('status') + total('defense') + total('break');
    const key = `act:${s.action.id}:foes`, tab = key + ':group', filter = key + ':filter:';
    // 收合後重新判斷；同一次展開期間，兩個分頁各自保留篩選。
    if (!S.det[key]) {
      delete S.det[filter + 'defense'];
      delete S.det[filter + 'break'];
    }
    const group = S.det[tab] || 'status';
    const option = (id, label) => {
      const n = total(id);
      return [id, n ? [label, h('small', null, n)] : label];
    };
    return { key, title: '對手狀態', short: '對手', full: '出招前的對手狀態', hint: changed ? `已改 ${changed} 項` : null,
      build: () => [
        seg(tab, '對手設定類別', group, [option('status', '狀態'), option('defense', '能力'), option('break', '抵抗・爆擊')], v => { S.det[tab] = v; }),
        group === 'status' ? actionFoeStatus(R, s, idx, shown) :
          foeMatrix(R, s, idx, shown, filter + group, group === 'break'),
      ] };
  }

  function setFoeOverride(a, p, key, value, group) {
    if (value == null) {
      const foe = a.foes?.[p], target = group ? foe?.[group] : foe;
      if (!target) return;
      delete target[key];
      if (group && !Object.keys(target).length) delete foe[group];
      if (!Object.keys(foe).length) delete a.foes[p];
      if (!Object.keys(a.foes).length) delete a.foes;
    } else {
      a.foes ||= {};
      const foe = a.foes[p] ||= {};
      const target = group ? (foe[group] ||= {}) : foe;
      target[key] = value;
    }
  }

  function matrixLabel(label, icon, all) {
    const wrap = (...content) => h('th', { scope: 'row' }, h('div', { class: 'matrix-label' }, content, all));
    if (!icon) return wrap(h('span', { class: 'matrix-text' }, label));
    const button = h('button', { class: 'matrix-help', type: 'button', 'aria-label': label }, icon.cloneNode());
    const tip = h('span', { class: 'matrix-tip', popover: 'auto', onbeforetoggle: e => {
      if (e.newState !== 'open') return;
      const rect = button.getBoundingClientRect();
      tip.style.left = rect.left + 'px';
      tip.style.top = (rect.top > 48 ? rect.top - 4 : rect.bottom + 4) + 'px';
      tip.style.transform = rect.top > 48 ? 'translateY(-100%)' : '';
    } }, label);
    button.popoverTargetElement = tip;
    return wrap(h('span', { class: 'matrix-name' }, icon, label), button, tip);
  }

  function foeTableHead(R, shown, heading) {
    return h('thead', null, h('tr', null, h('th', { scope: 'col' }, heading),
      shown.map(p => h('th', { scope: 'col', title: R.foes[p].mon }, POS_ZH[p], h('span', null, '對手')))));
  }

  function foeMatrix(R, s, idx, shown, filter, resistance) {
    const a = s.action, prefix = `第 ${idx + 1} 筆・`;
    const types = new Set([...R.profile.types, ...shown.flatMap(p => Object.keys(a.foes?.[p]?.rebuff || {}))]);
    const heading = resistance ? '屬性抵抗' : '能力';
    const rows = resistance
      ? Array.from(types, key => ({ key, label: E.TYPE_ZH[key] + '抵抗', group: 'rebuff' }))
      : Object.entries(stageLabels).map(([key, label]) => ({ key, label }));
    const stored = ({ key, group }, p) => group ? a.foes?.[p]?.rebuff?.[key] : a.foes?.[p]?.[key];
    const changed = row => shown.some(p => stored(row, p) != null);
    const hasChanges = rows.some(changed);
    const view = S.det[filter] ||= { only: hasChanges, added: [] };
    if (!hasChanges) { view.only = false; view.added = []; }
    const visible = row => !view.only || changed(row) || view.added.includes(row.key);
    const hidden = rows.filter(row => !visible(row));

    function rowControls(row) {
      const { key, label, group } = row;
      const ranges = shown.map(p => group ? [-3, 3] : foeStatRange(R.foes[p], key));
      const common = stageOptions(Math.max(...ranges.map(r => r[0])), Math.min(...ranges.map(r => r[1])));
      const set = (p, v) => setFoeOverride(a, p, key, v === 'inherit' ? null : Number(v), group);
      const all = shown.length > 1 && sel(filter + ':all:' + key, prefix + '全體・' + label, '',
        [['', '全體', true], ['inherit', '全部沿用'], ...common], v => shown.forEach(p => set(p, v)));
      return h('tr', null,
        matrixLabel(label, group ? typeIcon(key, -1) : stageIcon(key, 0), all),
        shown.map((p, i) => {
          const before = s.beforeFoes[p], base = group ? before.rebuff[key] || 0 : before[key];
          const fixed = stored(row, p), value = fixed == null ? base : Math.max(fixed, ranges[i][0]);
          const name = prefix + POS_ZH[p] + '・' + R.foes[p].mon + '・' + label;
          const control = sel(`act:${a.id}:${p}:${key}`, name, fixed == null ? 'inherit' : value,
            [['inherit', `沿用（${sgn(base)}）`], ...stageOptions(...ranges[i])], v => set(p, v));
          control.dataset.level = sgn(value);
          control.title = (fixed == null ? '沿用 ' : '指定 ') + sgn(value);
          return h('td', { class: fixed == null ? '' : value === 0 ? 'fixed' : 'changed' }, control);
        }));
    }
    return h('div', { class: 'foe-matrix' },
      h('div', { class: 'line' }, h('small', null, '灰字為沿用，外框為指定 0'),
        hasChanges && rows.length > 1 && h('button', { type: 'button', class: 'btn', 'data-fk': filter,
          onclick: () => { view.only = !view.only; view.added = []; render(); } }, resistance ? (view.only ? '顯示全部抵抗' : '只看已改抵抗') : (view.only ? '顯示全部' : '只看已改'))),
      h('table', { 'aria-label': prefix + (resistance ? '對手抵抗與爆擊' : '對手能力') },
        foeTableHead(R, shown, heading),
        h('tbody', null, rows.filter(visible).map(rowControls)),
        resistance && h('tbody', null, h('tr', null, h('th', { colspan: shown.length + 1, scope: 'rowgroup' }, '爆擊狀態')),
          Object.entries(BREAKS).map(([key, label]) => foeFlagRow(R, s, idx, shown, key, label.slice(0, -2), key, before => before[key])))),
      hidden.length > 0 && sel(filter + ':add', '新增' + heading, '',
        [['', '＋ 新增' + heading, true], ...hidden.map(r => [r.key, r.label])], key => {
          view.added.push(key);
          focusNext = `act:${a.id}:${shown[0]}:${key}`;
        }, true));
  }

  function foeFlagRow(R, s, idx, shown, key, label, icon, inherited) {
    const a = s.action, prefix = `第 ${idx + 1} 筆・`;
    const all = shown.length > 1 && sel(`act:${a.id}:foes:all:${key}`, prefix + '全體・' + label, '',
      [['', '全體', true], ['inherit', '全部沿用'], ['on', '全部開啟'], ['off', '全部關閉']],
      v => shown.forEach(p => setFoeOverride(a, p, key, v === 'inherit' ? null : v === 'on')));
    return h('tr', null,
      matrixLabel(label, icon && statusIcon(icon), all),
      shown.map(p => {
        const fk = `act:${a.id}:${p}:${key}`, name = prefix + POS_ZH[p] + '・' + R.foes[p].mon + '・' + label;
        const fixed = a.foes?.[p]?.[key], base = inherited(s.beforeFoes[p]);
        return h('td', null, h('div', { class: 'matrix-flag' },
          h('label', { class: 'chk' }, h('input', { type: 'checkbox', 'data-fk': fk, 'aria-label': name, checked: fixed ?? base,
            onchange: e => { setFoeOverride(a, p, key, e.target.checked === base ? null : e.target.checked); render(); } })),
          fixed != null && h('button', { type: 'button', title: '恢復沿用', 'aria-label': name + '・恢復沿用',
            onclick: () => { setFoeOverride(a, p, key, null); focusNext = fk; render(); } }, '↺')));
      }));
  }

  function actionFoeStatus(R, s, idx, shown) {
    const a = s.action, prefix = `第 ${idx + 1} 筆・`;
    const immune = R.base.rules.includes('I');
    function ailmentRow() {
      const all = shown.length > 1 && actionPicker(`act:${a.id}:foes:all:ailment`, prefix + '全體・異常狀態', null,
        [{ value: 'inherit', name: '全部沿用' }, { value: '', name: '全部清除' }, ...actionAilments()],
        v => shown.forEach(p => setFoeOverride(a, p, 'ailment', v === 'inherit' ? null : v)), '全體');
      return h('tr', null, matrixLabel(['異常', h('span', { class: 'long' }, '狀態')], null, all),
        shown.map(p => {
          const base = s.beforeFoes[p].status.find(k => M.AILMENTS.includes(k));
          const fixed = a.foes?.[p]?.ailment;
          return h('td', { class: fixed == null ? 'inherited' : 'assigned' },
            actionAilmentPicker(`act:${a.id}:${p}:ailment`, prefix + POS_ZH[p] + '・' + R.foes[p].mon + '・異常狀態',
              fixed, base, v => setFoeOverride(a, p, 'ailment', v)));
        }));
    }
    const section = (title, rows) => h('tbody', null,
      h('tr', null, h('th', { scope: 'rowgroup', colspan: shown.length + 1 }, title)), rows);
    return h('div', { class: 'foe-matrix' },
      immune && h('p', { class: 'field-picker' }, E.RULE_ZH.I),
      h('table', { 'aria-label': prefix + '對手狀態' },
        foeTableHead(R, shown, '狀態'),
        !immune && h('tbody', null, ailmentRow()),
        !immune && section('妨害狀態', E.INTERFERENCE.map(key =>
          foeFlagRow(R, s, idx, shown, key, E.STATUS_ZH[key], key, before => before.status.includes(key)))),
        section('其他狀態', M.STATES.map(key =>
          foeFlagRow(R, s, idx, shown, key, E.OTHER_STATES[key], STATE_ICONS[key], before => before.states.includes(key))))));
  }

  function actionField(R, s, idx) {
    const a = s.action, cheer = M.cheerKey(S.mode);
    const count = Object.keys(a.field || {}).filter(k => k !== 'syncBuff' && (k === cheer || !/cheer/i.test(k))).length;
    return { key: `act:${a.id}:field`, title: '場上狀態', short: '場上', full: '出招前的場上狀態',
      hint: count ? `已改 ${count} 項` : null, build: () => fieldEditor(R, s, idx) };
  }

  return { summary: stageSummary, actor: actionActorStatus, foes: actionFoes, field: actionField, legacyNotice: legacyBoostNotice,
    unwatch: () => stageSizes.disconnect(), fold: () => foldStages(app.querySelectorAll('.stage-list')) };   // 重畫時換掉畫面之前 unwatch()，之後 fold()
})();
