// 預算隨拍組配置保存。預設值不寫入舊配置。
function gridBudget(slot) {
  return Number.isInteger(slot.gridBudget) ? Math.max(0, Math.min(200, slot.gridBudget)) : 60;
}

function budgetControl(h, slot, key, label, refresh) {
  const value = gridBudget(slot);
  function set(n) {
    const next = Math.round(Math.max(0, Math.min(200, n)));
    if (next === 60) delete slot.gridBudget;
    else slot.gridBudget = next;
    refresh();
  }
  const button = delta => h('button', {
    type: 'button', class: 'stp-b', 'data-fk': key + (delta < 0 ? ':-' : ':+'),
    'aria-label': (delta < 0 ? '減少' : '增加') + label,
    disabled: delta < 0 ? value === 0 : value === 200, onclick: () => set(value + delta),
  }, delta < 0 ? '−' : '+');
  return h('div', { class: 'stp', role: 'group', 'aria-label': label }, button(-1),
    h('input', { class: 'stp-v num', type: 'number', inputmode: 'numeric', min: 0, max: 200, step: 1,
      value, 'data-fk': key, 'aria-label': label,
      onchange: e => Number.isFinite(e.target.valueAsNumber) ? set(e.target.valueAsNumber) : refresh() }),
    button(1));
}
