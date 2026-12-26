const MIN_GRID_BUDGET = 60;
const MAX_GRID_BUDGET = 70;

// 預算隨拍組配置保存。預設值不寫入舊配置。
function gridBudget(slot) {
  return Number.isInteger(slot.gridBudget) ? Math.max(MIN_GRID_BUDGET, Math.min(MAX_GRID_BUDGET, slot.gridBudget)) : MIN_GRID_BUDGET;
}

// typed：直接打數字時用的重畫（傷害計算頁要等按著的那一下放開），沒給就和按鈕一樣
function budgetControl(h, slot, key, label, refresh, typed = refresh) {
  const value = gridBudget(slot);
  function set(n, done = refresh) {
    const next = Math.round(Math.max(MIN_GRID_BUDGET, Math.min(MAX_GRID_BUDGET, n)));
    if (next === MIN_GRID_BUDGET) delete slot.gridBudget;
    else slot.gridBudget = next;
    done();
  }
  const button = delta => h('button', {
    type: 'button', class: 'stp-b', 'data-fk': key + (delta < 0 ? ':-' : ':+'),
    'aria-label': (delta < 0 ? '減少' : '增加') + label,
    disabled: delta < 0 ? value === MIN_GRID_BUDGET : value === MAX_GRID_BUDGET, onclick: () => set(gridBudget(slot) + delta),
  }, delta < 0 ? '−' : '+');
  return h('div', { class: 'stp', role: 'group', 'aria-label': label }, button(-2),
    h('input', { class: 'stp-v num', type: 'number', inputmode: 'numeric', min: MIN_GRID_BUDGET, max: MAX_GRID_BUDGET, step: 2,
      value, 'data-fk': key, 'aria-label': label,
      onchange: e => Number.isFinite(e.target.valueAsNumber) ? set(e.target.valueAsNumber, typed) : typed() }),
    button(2));
}
