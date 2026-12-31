// 圖示選單和不支援自訂 select 的瀏覽器共用同一套定位和鍵盤操作。
function positionPicker(menu, trigger, columns = 1) {
  const rect = trigger.getBoundingClientRect();
  const width = Math.min(Math.max(rect.width, columns === 2 ? 288 : 240), document.documentElement.clientWidth - 16);
  const below = innerHeight - rect.bottom;
  const above = below < 180 && rect.top > below;
  Object.assign(menu.style, {
    width: `${width}px`, left: `${Math.max(8, Math.min(rect.left, document.documentElement.clientWidth - width - 8))}px`,
    top: above ? 'auto' : `${rect.bottom + 4}px`, bottom: above ? `${innerHeight - rect.top + 4}px` : 'auto',
    maxHeight: `${Math.min(320, (above ? rect.top : below) - 12)}px`,
  });
}

// 方向鍵移動到底就繞回另一頭，兩欄的選單左右鍵也能移動。
const menuKeys = (columns = 1) => e => {
  const offset = { ArrowDown: columns, ArrowUp: -columns, ArrowRight: columns - 1, ArrowLeft: 1 - columns }[e.key];
  if (!offset && e.key !== 'Home' && e.key !== 'End') return;
  e.preventDefault();
  const buttons = [...e.currentTarget.querySelectorAll('button:enabled')];
  const next = (buttons.indexOf(document.activeElement) + offset) % buttons.length;
  buttons.at(e.key === 'Home' ? 0 : e.key === 'End' ? -1 : next)?.focus();
};

if (!CSS.supports('(appearance: base-select) and selector(::picker(select))') && 'showPopover' in HTMLElement.prototype) {
  // 只在展開時讀取選項，讓裝備辨識隨時能更新清單，也不用每次重畫都複製拍組資料。
  const make = (tag, props) => Object.assign(document.createElement(tag), props);
  function openSelect(select) {
    select.focus({ preventScroll: true });
    const label = select.ariaLabel || select.labels[0]?.firstChild?.textContent.trim();
    const menu = make('div', { className: 'action-menu select-menu', popover: 'auto', role: 'group', ariaLabel: label || null });
    menu.addEventListener('keydown', menuKeys());
    menu.addEventListener('keydown', e => {
      // 讓 Tab 從原欄位繼續，避免逐一走過整份拍組名單。
      if (e.key === 'Tab') menu.hidePopover();
    });
    let group;
    for (const option of select.options) {
      if (option.hidden || option.parentElement.hidden) continue;
      if (group !== option.parentElement) {
        group = option.parentElement;
        if (group.tagName === 'OPTGROUP') menu.append(make('div', { textContent: group.label }));
      }
      const item = make('button', { type: 'button', className: 'action-option', disabled: option.matches(':disabled'),
        autofocus: option.selected, ariaPressed: String(option.selected), textContent: option.label,
        onclick: () => {
          menu.hidePopover();
          if (option.selected || !select.isConnected || select.disabled) return;
          select.selectedIndex = option.index;
          for (const type of ['input', 'change']) select.dispatchEvent(new Event(type, { bubbles: true }));
        } });
      if (option.dataset.swatch) item.dataset.swatch = option.dataset.swatch;
      menu.append(item);
    }
    menu.ontoggle = e => { if (e.newState === 'closed') menu.remove(); };
    (select.closest('dialog') || document.body).append(menu);
    positionPicker(menu, select);
    menu.showPopover({ source: select });
  }

  const single = el => el instanceof HTMLSelectElement && !el.multiple && el.size <= 1 && el.matches(':enabled');
  document.addEventListener('mousedown', e => {
    if (e.button === 0 && single(e.target)) e.preventDefault();
  });
  for (const type of ['click', 'keydown']) document.addEventListener(type, e => {
    if (!single(e.target) || type === 'keydown' && !['Enter', ' ', 'ArrowDown', 'ArrowUp'].includes(e.key)) return;
    e.preventDefault();
    openSelect(e.target);
  });
}
