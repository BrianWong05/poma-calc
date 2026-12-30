// 拍組的培養：三頁共用。招式等級和超覺醒的選項、收合時的圖示都照 LEVELS
const LEVELS = {
  moveLevel: { id: 'move-level', zh: '招式等級', icon: 'sync-move', levels: [1, 2, 3, 4, 5],
    image: level => `data/status/move-level-${level}.png`, name: level => `招式等級 ${level}` },
  sa: { id: 'awakening-level', zh: '超覺醒等級', icon: 'super-awakening', levels: [0, 1, 2, 3, 4, 5],
    image: level => `data/status/super-awakening-${level || 'off'}.png`, name: level => (level ? `超覺醒 ${level}` : '未超覺醒') },
};
const levelOf = (t, key) => Number(t[key]) || LEVELS[key].levels[0];

function levelPicker(prefix, i, t, key, set) {
  const { id, zh, icon, levels, image, name } = LEVELS[key], selected = levelOf(t, key);
  return controlGroup('level-picker', `${SLOT_ZH[i]}・${zh}`,
    span('label-with-icon', zh, h('img', { src: `data/status/${icon}.png`, alt: '' })),
    div('level-options', levels.map(level => buttonEl({
      id: `${prefix}-${id}-${i}-${level}`,
      'data-fk': `${prefix}-${id}-${i}-${level}`,
      'aria-label': name(level),
      'aria-pressed': String(level === selected),
      onclick: () => { if (level !== selected) { set(key, level); edit(); } },
    }, h('img', { src: image(level), alt: String(level), width: 32, height: 32 })))));
}

function potentialPicker(key, position, value, max, onSelect) {
  const selected = Math.max(0, Math.min(Number(value) || 0, max));
  const options = [...new Set([...Array(max + 1).keys(), selected])].sort((a, b) => a - b);   // 存的值不是整數時也列得出來

  return h('label', { class: 'fld' },
    span('label-with-icon', '潛力',
      h('img', { class: 'potential-icon', src: 'data/status/potential.png', alt: '' })),
    span('sel',
      h('select', { class: 'inp', 'aria-label': `${position}・潛力`, 'data-fk': key, disabled: max === 0,
        onchange: event => onSelect(Number(event.target.value)),
      }, options.map(amount => h('option', { value: amount, selected: amount === selected }, amount)))));
}

const levelBadge = (t, key) => h('img', { class: 'move-level-badge', src: LEVELS[key].image(levelOf(t, key)), alt: LEVELS[key].name(levelOf(t, key)) });
const moveLevelSummary = t => [levelBadge(t, 'moveLevel'), PAIRS[t.pairId].saPassive && levelBadge(t, 'sa')];
const buildHint = t => [`Lv ${t.level}・`, moveLevelSummary(t), t.ex6 ? '・6★EX' : '', t.exRole ? '・EX 體系' : ''];
// 培養寫入的位置由呼叫頁決定。裝備比較會在第一次編輯時才複製隊伍。
function trainingFields(prefix, i, t, pair, set) {
  const label = SLOT_ZH[i], fk = prefix + ':' + i, potMax = E.potentialMax(pair, t);
  return [
    levelPicker(prefix, i, t, 'moveLevel', set),
    pair.saPassive && levelPicker(prefix, i, t, 'sa', set),
    div('g2 build-fields',
      fld('等級', numIn(fk + ':level', label + '・等級', t.level, 1, 200, v => set('level', v))),
      potentialPicker(fk + ':potential', label, t.potential, potMax, v => { set('potential', v); edit(); })),
    div('line', chk(fk + ':ex6', '6★EX', !!t.ex6, v => set('ex6', v)),
      pair.exRole && chk(fk + ':exRole', 'EX 體系', !!t.exRole, v => set('exRole', v)))];
}
// 手動填的裝備加成和額外能力值。fields：[欄位, 名稱]，改了直接寫進 o
const numberFields = (cls, fk, i, o, min, max, fields) => div(cls, fields.map(([k, label]) =>
  fld(label, numIn(`${fk}:${k}`, `${SLOT_ZH[i]}・${label}`, o[k] || 0, min, max, v => { o[k] = v; }))));
const gearFields = (fk, i, t) => numberFields('g2', fk, i, t, 0, 60, [['gearPct', '招式裝備加成 %'], ['gearSyncPct', '拍組招式裝備加成 %']]);
const extraFields = (fk, i, t) =>
  numberFields('g3', fk + ':ex', i, t.extra, -999, 9999, [['atk', '額外攻擊'], ['spa', '額外特攻'], ['spe', '額外速度']]);
