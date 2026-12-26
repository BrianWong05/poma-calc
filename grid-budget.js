const MAX_GRID_BUDGET = 70;

// 預算隨拍組配置保存。預設值不寫入舊配置。
function gridBudget(slot) {
  return Number.isInteger(slot.gridBudget) ? Math.max(0, Math.min(MAX_GRID_BUDGET, slot.gridBudget)) : 60;
}

// typed：直接打數字時用的重畫（傷害計算頁要等按著的那一下放開），沒給就和按鈕一樣
function budgetControl(h, slot, key, label, refresh, typed = refresh) {
  const value = gridBudget(slot);
  function set(n, done = refresh) {
    const next = Math.round(Math.max(0, Math.min(MAX_GRID_BUDGET, n)));
    if (next === 60) delete slot.gridBudget;
    else slot.gridBudget = next;
    done();
  }
  const button = delta => h('button', {
    type: 'button', class: 'stp-b', 'data-fk': key + (delta < 0 ? ':-' : ':+'),
    'aria-label': (delta < 0 ? '減少' : '增加') + label,
    disabled: delta < 0 ? value === 0 : value === MAX_GRID_BUDGET, onclick: () => set(gridBudget(slot) + delta),
  }, delta < 0 ? '−' : '+');
  return h('div', { class: 'stp', role: 'group', 'aria-label': label }, button(-2),
    h('input', { class: 'stp-v num', type: 'number', inputmode: 'numeric', min: 0, max: MAX_GRID_BUDGET, step: 2,
      value, 'data-fk': key, 'aria-label': label,
      onchange: e => Number.isFinite(e.target.valueAsNumber) ? set(e.target.valueAsNumber, typed) : typed() }),
    button(2));
}
