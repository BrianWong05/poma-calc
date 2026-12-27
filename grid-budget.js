const MIN_GRID_BUDGET = 60;

function maxGridBudget(slot) {
  const level = Math.max(1, Math.min(5, Math.trunc(slot.moveLevel) || 1));
  return MIN_GRID_BUDGET + 2 * level;
}

// 預設跟隨招式等級上限，只保存手動調低的預算。
function gridBudget(slot) {
  const max = maxGridBudget(slot);
  return Number.isInteger(slot.gridBudget) ? Math.max(MIN_GRID_BUDGET, Math.min(max, slot.gridBudget)) : max;
}

// typed：直接打數字時用的重畫（傷害計算頁要等按著的那一下放開），沒給就和按鈕一樣
function budgetControl(h, slot, key, label, refresh, typed = refresh) {
  const value = gridBudget(slot), max = maxGridBudget(slot);
  const clamp = n => Math.round(Math.max(MIN_GRID_BUDGET, Math.min(max, n)));
  function set(n, done = refresh) {
    const next = clamp(n);
    if (next === max) delete slot.gridBudget;
    else slot.gridBudget = next;
    done();
  }
  const button = delta => h('button', {
    type: 'button', class: 'stp-b', 'data-fk': key + (delta < 0 ? ':-' : ':+'),
    'aria-label': (delta < 0 ? '減少' : '增加') + label,
    onclick: () => set(gridBudget(slot) + delta),
  }, delta < 0 ? '−' : '+');
  const minus = button(-2), plus = button(2);
  // 按下按鈕時 change 還沒發生，輸入時先更新按鈕，確認後才存值和重畫。
  function syncButtons(n) {
    const current = Number.isFinite(n) ? clamp(n) : gridBudget(slot);
    minus.disabled = current === MIN_GRID_BUDGET;
    plus.disabled = current === max;
  }
  syncButtons(value);
  return h('div', { class: 'stp', role: 'group', 'aria-label': label }, minus,
    h('input', { class: 'stp-v num', type: 'number', inputmode: 'numeric', min: MIN_GRID_BUDGET, max, step: 2,
      value, 'data-fk': key, 'aria-label': label,
      oninput: e => syncButtons(e.target.valueAsNumber),
      onchange: e => Number.isFinite(e.target.valueAsNumber) ? set(e.target.valueAsNumber, typed) : typed() }),
    plus);
}

function gridEnergyStatus(h, used, budget, count) {
  const left = budget - used;
  const state = left < 0 ? ' is-over' : left === 0 ? ' is-full' : '';
  const balance = left < 0 ? `⚠ 超出 ${-left} 點` : left === 0 ? '已用完' : `剩餘 ${left} 點`;
  return {
    hint: h('span', { class: 'grid-energy-hint' + state },
      h('strong', null, balance), `・${used}/${budget} 點・${count} 格`),
    meter: () => h('div', { class: 'grid-energy' + state, role: 'status' },
      h('span', null, '已用能量 ', h('b', { class: 'num' }, used), ` / ${budget}`),
      h('strong', null, balance),
      h('div', { class: 'grid-energy-track', 'aria-hidden': 'true' },
        h('div', { style: `width:${Math.min(100, used / budget * 100)}%` }))),
  };
}
