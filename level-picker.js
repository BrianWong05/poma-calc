function moveLevelPicker(h, id, value, position, onSelect) {
  return levelPicker(h, id, position, '招式等級', 'data/status/sync-move.png', [1, 2, 3, 4, 5], Number(value) || 1,
    level => `data/status/move-level-${level}.png`, level => `招式等級 ${level}`, onSelect);
}

function awakeningLevelImage(level) {
  return `data/status/super-awakening-${level || 'off'}.png`;
}

function awakeningLevelLabel(level) {
  return level ? `超覺醒 ${level}` : '未超覺醒';
}

function awakeningLevelPicker(h, id, value, position, onSelect) {
  return levelPicker(h, id, position, '超覺醒等級', 'data/status/super-awakening.png', [0, 1, 2, 3, 4, 5], Number(value) || 0,
    awakeningLevelImage, awakeningLevelLabel, onSelect);
}

function levelPicker(h, id, position, label, labelIcon, levels, selected, image, levelLabel, onSelect) {
  return h('div', { class: 'level-picker', role: 'group', 'aria-label': `${position}・${label}` },
    h('span', { class: 'label-with-icon' }, label, h('img', { src: labelIcon, alt: '' })),
    h('div', { class: 'level-options' }, levels.map(level => {
      const buttonId = `${id}-${level}`;
      return h('button', {
        id: buttonId,
        'data-fk': buttonId,
        type: 'button',
        'aria-label': levelLabel(level),
        'aria-pressed': String(level === selected),
        onclick: event => {
          if (level === selected) return;
          const hadFocus = document.activeElement === event.currentTarget;
          onSelect(level);
          if (hadFocus) document.getElementById(buttonId)?.focus({ preventScroll: true });
        },
      }, h('img', { src: image(level), alt: String(level), width: 32, height: 32 }));
    })));
}

function potentialPicker(h, fieldClass, key, position, value, max, onSelect) {
  const selected = Math.max(0, Math.min(Number(value) || 0, max));
  const options = Array.from({ length: max + 1 }, (_, amount) => amount);
  if (!Number.isInteger(selected)) options.splice(Math.ceil(selected), 0, selected);

  return h('label', { class: fieldClass },
    h('span', { class: 'label-with-icon' }, '潛力',
      h('img', { class: 'potential-icon', src: 'data/status/potential.png', alt: '' })),
    h('span', { class: 'sel' },
      h('select', { class: 'inp', 'aria-label': `${position}・潛力`, 'data-fk': key, disabled: max === 0,
        onchange: event => onSelect(Number(event.target.value)),
      }, options.map(amount => h('option', { value: amount, selected: amount === selected }, amount)))));
}
