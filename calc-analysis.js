'use strict';
// 看結果的面板：一筆行動的算式與經過、逐筆傷害比較、狀態時間軸、傷害分析。只讀結果，不改計算
const CalcAnalysis = (() => {
  // ── 單次行動的算式與經過 ──
  function damageDetails(R, s, hitPos, extras, id) {
    const key = 'act:' + id, changes = s.events;
    const main = hitComparison(Object.fromEntries(hitPos.map(p => [p, s.hits[p]])));
    const events = changes.length ? h('ul', { class: 'evs' }, changes.map(t => h('li', null, t))) : null;
    if (!main.rows.length && !extras.length) return events || h('p', { class: 'note' }, '這一筆沒有造成其他變化。');

    const analyses = [...main.rows.map(r => r.hit), ...extras].map(hit => hit.analysis).filter(Boolean);
    const variable = analyses.some(info => info.counts[0] !== info.counts[1]);
    return h('div', { class: 'damage-details' },
      main.rows.length ? hitTable(R, main, key, s, (step, pos) => step.hits[pos]) : null,
      extras.map((hit, i) => [
        h('h4', null, hit.name || '追加傷害'),
        hitTable(R, hitComparison({ [hit.pos]: hit }), `${key}:extra:${i}`, s, (step, pos) => step.extra.find(x => x.pos === pos && x.name === hit.name)),
      ]),
      events && foldOut(key + ':events', 'damage-fold', false, ['行動經過', h('small', null, changes.length + ' 個變化')], events),
      analyses.length > 0 && foldOut(key + ':rolls', 'damage-fold roll-help', false, '擊倒機率怎麼算？',
        h('p', { class: 'note' }, '依本次命中、要害與攻擊前 HP 估算。每一擊、每個目標各自從 11 段等機率抽取。追加傷害分開計算。',
          variable && (damageMode(S) === 'roll' ? '連擊次數等機率抽取。' : '擊倒機率假設連擊次數等機率，主計算採平均次數。'))));
  }

  function hitTable(R, { rows, sharedRange, formulas }, key, step, hitOf) {
    const first = rows[0];
    const allChance = allKoChance(rows.map(({ pos, hit }) => hit.analysis || { hp: R.foes[pos].startHp, zero: hit.zero }));
    const grid = sharedRange ? 'hit-grid' : 'hit-grid by-target';
    const wide = text => h('span', { class: 'hit-wide' }, text);
    return [
      sharedRange && h('div', { class: 'roll-stats' },
        h('span', null, rows.length > 1 ? '每個目標的傷害範圍' : '傷害範圍'),
        h('b', { class: 'num' }, fmt(first.min), ' ～ ', fmt(first.max)),
        h('small', null, '（平均 ', fmt(first.hit.avg), '）')),
      formulas.length > 0 && h('div', { class: grid + ' hit-head' }, h('span', null, '目標'),
        sharedRange ? [wide('攻擊前 HP'), h('span', null, '實際扣血')]
          : [h('span', { class: 'hit-range-compact' }, '傷害範圍'), ['最低', '平均', '最高'].map(t => h('span', { class: 'hit-range-part' }, t))],
        h('span', { title: '實際扣血 ÷ 對手最大 HP' }, '扣血比例'),
        sharedRange && h('span', null, '溢出傷害'),
        h('span', null, '擊倒', !sharedRange ? wide('機率') : '機率')),
      rows.map(({ pos, hit, min, max, chance, sample }) => {
        const title = POS_ZH[pos] + '・' + R.foes[pos].mon;
        const info = hit.analysis;
        if (!info) return h('p', { class: 'note' }, title + '：' + (hit.zero || fmt(hit.min)));
        const hp = Number.isFinite(info.hp) ? fmt(info.hp) : '∞';
        const over = hit.overkill ? 'over' : '';
        const single = info.counts[0] === 1 && info.counts[1] === 1;
        const rolls = info.strikes?.[0] || info.per;
        const maxHp = R.foes[pos].maxHp;
        const portion = Number.isFinite(maxHp) && maxHp > 0 ? hit.dealt / maxHp : null;
        const after = info.hp - hit.dealt;
        return foldOut(key + ':target:' + pos, 'hit-row', false,
          h('span', { class: grid },
            h('b', { class: 'hit-label' }, h('span', null, POS_ZH[pos], wide('・' + R.foes[pos].mon))),
            sharedRange ? [wide(hp), h('span', null, fmt(hit.dealt))]
              : [h('span', { class: 'hit-range-compact' }, fmt(min), '～', fmt(max), h('small', null, '平均 ', fmt(hit.avg))),
                [min, hit.avg, max].map(v => h('span', { class: 'hit-range-part' }, fmt(v)))],
            h('span', { class: 'hit-portion' }, portion == null ? '—' : dealtPct(portion)),
            sharedRange && h('span', { class: over }, fmt(hit.overkill)),
            h('b', { class: 'chance' }, chance == null ? '不適用' : koPct(chance))),
          h('div', { class: 'hit-extra' },
            h('span', { class: 'hit-narrow' }, R.foes[pos].mon),
            portion == null ? h('span', null, '攻擊前 HP ' + hp + '，不計算扣血比例。') :
              h('div', { class: 'hp-change' },
                h('div', { class: 'stat-line' }, h('b', null, 'HP ', hp, ' → ', fmt(after), after === 0 ? '（擊倒）' : ''),
                  h('span', null, '最大 HP ', fmt(maxHp), '・扣血 ', koPct(portion))),
                h('div', { class: 'hp-track', 'aria-hidden': 'true' },
                  h('span', { style: 'width:' + (100 * after / maxHp) + '%' }),
                  h('span', { style: 'width:' + (100 * portion) + '%' }))),
            (!sharedRange || hit.overkill > 0) && h('span', null, '實際扣血 ', fmt(hit.dealt),
              hit.overkill > 0 && h('span', { class: over }, ' ＋ 溢出 ', fmt(hit.overkill), ' ＝ ', fmt(hit.dealt + hit.overkill))),
            chance != null && single && h('span', null, `${rolls.length} 段亂數中有 ${rolls.filter(n => n >= info.hp).length} 段可擊倒`),
            sample && h('span', null, '本次傷害 ' + sample)));
      }),
      allChance != null && h('div', { class: 'stat-line all-ko' }, '同時擊倒全部目標（不含追加傷害）', h('b', null, koPct(allChance))),
      formulas.map(group => {
        const positions = group.rows.map(r => r.pos);
        const title = rows.length === 1 ? '倍率與算式' : positions.length === rows.length ? '共用算式' : positions.map(p => POS_ZH[p]).join('、') + '算式';
        return hitFormula(key + ':formula:' + positions.join('-'), title, group);
      }),
      inactiveBonuses(R, rows, key, step, hitOf),
    ];
  }

  // 沒有生效的加成：每個目標缺的條件可能不同（例如只有中央中毒），內容一樣的目標合成一份
  function inactiveBonuses(R, rows, key, step, hitOf) {
    const groups = {};
    for (const { pos, hit } of rows) if (hit.analysis?.inactive.length) (groups[JSON.stringify(hit.analysis.inactive)] ||= []).push(pos);
    return Object.entries(groups).map(([json, positions]) => {
      const list = JSON.parse(json), now = damageOf(positions.map(p => hitOf(step, p)));
      const title = (positions.length === rows.length ? '' : positions.map(p => POS_ZH[p]).join('、') + '：') + '沒有生效的加成';
      // 同一個條件的合在一起，補上之後傷害加最多的在前面，估不出來的在最後
      const byNeed = {};
      for (const x of list) (byNeed[x.need] ||= []).push(x);
      const needs = Object.entries(byNeed).map(([need, items]) => {
        const damage = damageIfMet(R, step, items, positions, hitOf);
        return { need, items, damage, change: damage == null ? null : damage === now ? 0 : damage / now - 1 };   // 現在是 0 的是 Infinity
      }).sort((a, b) => (b.change ?? -Infinity) - (a.change ?? -Infinity));
      const percent = x => x === Infinity ? '有傷害' : (x > 0 ? '+' : x < 0 ? '−' : '') + dealtPct(Math.abs(x));
      return foldOut(key + ':inactive:' + positions.join('-'), 'damage-fold', false,
        [title, h('small', null, list.length + ' 項', needs[0].change > 0 && (needs[0].change === Infinity ? '・補上就有傷害' : '・補上最多 ' + percent(needs[0].change)))],
        h('p', { class: 'note' }, '右邊是補上條件後這一筆的傷害變化。能力和增強算 1 階；天氣、屬性抵抗降低等條件本身的加成也算在內。沒有數字的是這一筆改不了，或改了也不會生效的條件。'),
        h('ul', { class: 'inactive' }, needs.map(({ need, items, damage, change }) => h('li', null,
          h('div', { class: 'stat-line' }, '需要：' + need, change != null && h('b', { class: 'num ' + deltaClass(change) }, change ? percent(change) : '不變')),
          h('div', { class: 'stat-line' }, h('small', null, items.map(x => x.name + ' ' + x.bonus).join('、')),
            damage != null && h('small', { class: 'num' }, damageMode(S) === 'roll' && '平均 ', positions.length > 1 && '合計 ', fmt(now), ' → ', fmt(damage)))))));
    });
  }
  const damageOf = hits => hits.reduce((sum, hit) => sum + (hit ? damageMode(S) === 'roll' ? hit.avg : hit.min : 0), 0);
  // 補上缺的條件之後，這一筆打這些目標的傷害：改這一筆出招前的設定重算，和自己去改的結果一樣。改不了、改了也不會生效的是 null
  function damageIfMet(R, step, items, positions, hitOf) {
    if (!step.beforeField) return null;   // 退場、對手行動沒有出招前的設定
    const action = M.meetAction(items[0].cond, step, positions, R), i = R.steps.indexOf(step);
    if (!action) return null;
    const after = runPlan({ ...S, actions: [...S.actions.slice(0, i), action] }).steps[i], hits = positions.map(p => hitOf(after, p));
    const met = hits.some(hit => hit?.analysis && !hit.analysis.inactive.some(x => items.some(y => y.name === x.name && y.need === x.need)));
    return met ? damageOf(hits) : null;
  }

  function hitFormula(key, title, { rows, lines }) {
    const info = rows[0].hit.analysis;
    const bonus = sgn(+info.bonus.toFixed(2)) + '%', multiplier = '×' + +info.multiplier.toFixed(4);
    const group = (name, parts, total) => h('div', { class: 'factor-group' },
      h('div', { class: 'stat-line' }, name, h('b', null, total)),
      parts.map(text => h('span', { class: 'chip' }, text)));
    return foldOut(key, 'damage-fold formula-detail', false, [title, h('small', null, `威力 ${bonus}　傷害 ${multiplier}`)],
      h('div', { class: 'formula-core' },
        [['最終威力', fmt(info.power)], [stageLabels[info.attackStat], fmt(info.attack)], [stageLabels[info.defenseStat], fmt(info.defense)], ['傷害倍率', multiplier]]
          .map(([name, value]) => h('div', null, h('small', null, name), h('b', { class: 'num' }, value)))),
      info.counts[1] === 1 && h('p', { class: 'formula-rule' },
        `最終威力 × ${stageLabels[info.attackStat]} × 0.5 ÷ ${stageLabels[info.defenseStat]} × 傷害倍率 × 亂數（0.90～1.00），無條件捨去小數。`),
      info.additive.length > 0 && group('威力加算', info.additive, bonus),
      info.factors.length > 0 && group('傷害乘算', info.factors, multiplier),
      h('dl', { class: 'bd', 'aria-label': title },
        lines.filter(([k]) => !['倍率', '威力加算區', '最終威力'].includes(k)).map(([k, t]) => [h('dt', null, k), h('dd', null, t)])));
  }

  const signedDamage = n => (n > 0 ? '+' : '') + fmt(n);
  const deltaClass = n => n > 0 ? 'gain' : n < 0 ? 'loss' : '';

  function damageChangeValue(label, value) {
    if (value == null || Array.isArray(value) && !value.length) return '—';
    if (Array.isArray(value)) return value.map(text => h('div', null, text));
    if (typeof value !== 'number') return value;
    if (label === '威力加算') return sgn(+value.toFixed(2)) + '%';
    if (label === '傷害倍率') return '×' + +value.toFixed(4);
    return Number.isFinite(value) ? fmt(value) : '∞';
  }

  function actionExplanation(A, B, i, row, groups) {
    const a = A.steps[i], b = B.steps[i];
    function name(s) {
      if (!s) return '無此行動';
      const who = s.foe ? '對手' + POS_ZH[s.foe] : s.unit?.pair.name || '空位';
      return who + '・' + (s.opt?.name || '未選招式');
    }
    const diff = row.first?.amount && row.second ? row.delta / row.first.amount : null;
    const change = !diff ? '' : '（' + (diff > 0 ? '+' : '−') + dealtPct(Math.abs(diff)) + '）';
    const overflow = s => s ? [...Object.values(s.hits), ...(s.extra || [])].reduce((n, hit) => n + (hit.overkill || 0), 0) : 0;
    const wasted = overflow(b) - overflow(a);
    const main = groups.filter(group => !group.extra);
    const common = commonHitChanges(main);
    function section(title, rows, subtotal) {
      return h('tbody', null,
        h('tr', null, h('th', { scope: 'rowgroup', colspan: 3 },
          h('div', { class: 'reason-label' }, h('span', null, title), subtotal))),
        rows.map(([label, x, y]) => h('tr', { class: label === '實際扣血' ? 'reason-amount' : null },
          h('th', { scope: 'row' }, label), h('td', null, damageChangeValue(label, x)), h('td', null, damageChangeValue(label, y)))));
    }
    function target({ positions, extra, slot, rows, delta }) {
      const labels = positions.map(p => {
        const left = A.foes[p]?.mon, right = B.foes[p]?.mon;
        return POS_ZH[p] + (positions.length > 1 ? '' : '・' + (left === right ? left : [left || '—', right || '—'].join(' → ')));
      });
      const source = extra ? SLOT_ZH[slot] + '位・' + extra + '／' : '';
      const title = source + labels.join('、') + (positions.length > 1 ? '（各目標）' : '');
      return section(title, extra ? rows : rows.filter(([key]) => !common.has(key)),
        h('b', { class: deltaClass(delta) }, (positions.length > 1 ? '合計 ' : '') + signedDamage(delta)));
    }
    return h('div', null,
      h('div', { class: 'reason-title' }, h('strong', null, '第 ' + (i + 1) + ' 筆・實際扣血差'),
        h('b', { class: deltaClass(row.delta) }, signedDamage(row.delta), change)),
      name(a) === name(b) ? h('p', { class: 'note' }, name(a)) :
        [h('p', { class: 'note' }, 'A　', name(a)), h('p', { class: 'note' }, 'B　', name(b))],
      h('p', { class: 'note narrow-total' }, '累積差 ' + signedDamage(row.cumulative)),
      wasted !== 0 && h('p', { class: 'overflow-note' },
        '溢出前傷害差 ', signedDamage(row.delta + wasted), '，溢出傷害差 ', signedDamage(wasted), '。', !row.delta && '兩者抵銷，實際扣血相同。'),
      groups.length ? h('table', { class: 'diff-table reason-table', 'aria-label': '第 ' + (i + 1) + ' 筆傷害差異' },
        h('thead', null, h('tr', null, ['項目', '方案 A', '方案 B'].map(t => h('th', { scope: 'col' }, t)))),
        common.size > 0 && section(POS.filter(p => main.some(g => g.positions.includes(p))).map(p => POS_ZH[p]).join('、') + '的共同差異', [...common.values()]),
        groups.map(target)) : h('p', { class: 'no-diff' },
        row.first?.amount ? '這一筆的傷害算式和實際扣血相同。' : '這一筆兩邊都沒有扣血。'));
  }

  function actionComparison(A, B) {
    const rows = compareActions(A.steps, B.steps);
    const largest = rows.reduce((best, r, i) => Math.abs(r.delta) > Math.abs(rows[best].delta) ? i : best, 0);
    const hint = rows[largest].delta ? '最大差距・第 ' + (largest + 1) + ' 筆 ' + signedDamage(rows[largest].delta) : rows.length + ' 筆・逐筆扣血相同';
    return more('compare:actions', '逐筆傷害比較', hint, () => {
      // 只在展開時比對來源。扣血相同也可能是傷害溢出，預設選第一個有差異的算式。
      const groups = rows.map((_, i) => actionDamageChanges(A.steps[i], B.steps[i]));
      const fallback = rows[largest].delta ? largest : Math.max(0, groups.findIndex(list => list.length));
      const key = 'compare:step', selected = rows[S.det[key]] ? S.det[key] : fallback;
      const detail = h('section', { class: 'action-reason', id: 'action-reason', 'aria-live': 'polite' });
      const point = x => h('span', null, x ? [h('b', null, fmt(x.amount)), h('small', null, x.name)] : '—');
      const buttons = rows.map(({ first, second, delta, cumulative }, i) =>
        h('button', { type: 'button', class: 'action-pick', 'data-fk': key + ':' + i, 'aria-controls': 'action-reason',
          'aria-label': `第 ${i + 1} 筆，方案 A ${first?.name || '無'} ${fmt(first?.amount || 0)}，方案 B ${second?.name || '無'} ${fmt(second?.amount || 0)}，單筆差 ${signedDamage(delta)}，累積差 ${signedDamage(cumulative)}`,
          onclick: () => { S.det[key] = i; select(i); } },
        h('span', null, i + 1), point(first), point(second),
        h('b', { class: deltaClass(delta) }, signedDamage(delta)), h('span', null, signedDamage(cumulative))));
      function select(i) {
        buttons.forEach((button, j) => button.setAttribute('aria-pressed', String(i === j)));
        detail.replaceChildren(actionExplanation(A, B, i, rows[i], groups[i]));
      }
      select(selected);
      const list = h('div', { class: 'action-diff', role: 'group', 'aria-label': '選擇要分析的行動' },
        h('div', { class: 'action-pick' }, ['筆','方案 A','方案 B','單筆差','累積差'].map(t => h('span', null, t))), buttons);
      requestAnimationFrame(() => {
        if (list.isConnected && buttons[selected].offsetTop + buttons[selected].offsetHeight > list.clientHeight) {
          list.scrollTop = buttons[selected].offsetTop - list.firstChild.offsetHeight;
        }
      });
      return [
        h('p', { class: 'note' }, '點選行動查看差異。按順序比較實際扣血，差值為 B 減 A，缺少的行動以 0 計。來源欄只列兩邊不同的加成。'),
        h('div', { class: 'action-analysis' }, list, detail),
      ];
    });
  }

  function timeline(R) {
    function states(snapshot) {
      const result = {};
      function add(name, state) {
        if (!state) return;
        if (state.ko) { result[name] = '已瀕死'; return; }
        for (const [key, n] of Object.entries(state.stages)) {
          if (n) result[name + '・' + (stageLabels[key] || key)] = sgn(n);
        }
        for (const [type, n] of Object.entries(state.rebuff || {})) {
          if (n) result[name + '・' + E.TYPE_ZH[type] + '抵抗'] = sgn(n);
        }
        const effects = [state.brk?.phys && BREAKS.brkPhys, state.brk?.spec && BREAKS.brkSpec, ...state.status.map(x => E.STATUS_ZH[x.k || x] || x.k || x),
          ...(state.states || []).map(k => E.OTHER_STATES[k] || k), ...(state.nullified ? ['異常／妨害無效'] : [])].filter(Boolean);
        if (effects.length) result[name + '・狀態'] = effects.join('、');
      }
      snapshot.units.forEach((u, i) => add('我方' + SLOT_ZH[i], u));
      POS.filter(p => R.foes[p].present).forEach(p => add('對手' + POS_ZH[p], snapshot.enemies[p]));
      return result;
    }
    let previous = {};
    function entry(title, snapshot, field) {
      const current = states(snapshot);
      const changes = settingChanges(previous, current);
      previous = current;
      const effects = fieldLabels(field);
      return h('li', null, h('div', { class: 'stat-line' }, h('strong', null, title), h('b', null, '氣魄 ' + field.syncBuff)),
        h('div', { class: 'chips' }, effects.length ? effects.map(t => h('span', { class: 'chip' }, t)) : h('small', null, '無天氣、場地或領域')),
        changes.map(([[label], before, after]) => h('div', { class: 'stat-line' }, label,
          h('span', null, (before ?? '—') + ' → ' + (after ?? '解除')))));
    }
    return h('ol', { class: 'timeline card' }, entry('開場', R.opening, R.opening.field),
      R.steps.map((s, i) => entry(`第 ${i + 1} 筆後・${s.opt?.name || '未選招式'}`, s.after, s.fieldAfter)));
  }

  // 對手倒下之後多打的傷害
  const overflowOf = R => R.steps.reduce((sum, step) => sum + [...Object.values(step.hits), ...(step.extra || [])].reduce((n, hit) => n + hit.overkill, 0), 0);
  function damageChart(R) {
    const { pairs, moves, points, total } = damageSeries(R.steps);
    const bars = (data, label) => [...data].sort((a, b) => b[1] - a[1]).map(([key, value]) =>
      h('div', null, h('div', { class: 'stat-line' }, h('span', null, label(key)), h('b', null, fmt(value), ' · ', pct(value / total))),
        h('div', { class: 'bar' }, h('i', { style: 'width:' + pct(value / total) }))));
    const wasted = overflowOf(R);
    const graph = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    graph.setAttribute('viewBox', '0 0 400 100');
    graph.setAttribute('preserveAspectRatio', 'none');
    graph.setAttribute('aria-hidden', 'true');
    const line = document.createElementNS(graph.namespaceURI, 'polyline');
    const coords = [[0, 98], ...points.map((p, i) => [400 * (i + 1) / points.length, 98 - 96 * p.total / (total || 1)])];
    line.setAttribute('points', coords.join(' '));
    line.setAttribute('vector-effect', 'non-scaling-stroke');
    graph.append(line);
    const marker = h('i', { class: 'plot-marker' });
    const readout = h('output', { class: 'stat-line' });
    function select(i) {
      const point = points[i - 1];
      marker.style.left = coords[i][0] / 4 + '%';
      marker.style.top = coords[i][1] + '%';
      readout.replaceChildren(h('span', null, point ? `第 ${i} 筆・${point.name} +${fmt(point.amount)}` : '開場'), h('b', null, '累計 ', fmt(point?.total ?? 0)));
    }
    select(points.length);
    return h('div', { class: 'analysis-body' },
      h('div', { class: 'stat-line' }, h('strong', null, '累積傷害'), '總溢出傷害 ' + fmt(wasted)), readout,
      h('div', { class: 'damage-plot' }, graph, marker),
      h('input', { type: 'range', min: 0, max: points.length, value: points.length,
        'aria-label': '檢視第幾筆行動的累積傷害', oninput: e => select(e.target.valueAsNumber) }),
      h('div', { class: 'stat-line' }, h('span', null, '開場'), h('span', null, `第 ${points.length} 筆`)),
      total ? [h('strong', null, '拍組傷害佔比'), bars(pairs, i => SLOT_ZH[i] + '・' + R.units[i]?.name),
        h('strong', null, '招式與追加傷害佔比'), bars(moves, name => name)] : h('p', { class: 'note' }, '目前沒有造成傷害。'));
  }

  return { details: damageDetails, compare: actionComparison, timeline, chart: damageChart };
})();
