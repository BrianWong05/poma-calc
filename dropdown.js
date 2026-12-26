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
  const offset = { ArrowDown: columns, ArrowUp: -columns,
    ...(columns === 2 ? { ArrowRight: 1, ArrowLeft: -1 } : {}) }[e.key];
  if (!offset && e.key !== 'Home' && e.key !== 'End') return;
  e.preventDefault();
  const buttons = [...e.currentTarget.querySelectorAll('button:enabled')];
  const next = buttons.indexOf(document.activeElement) + offset;
  const index = e.key === 'Home' ? 0 : e.key === 'End' ? buttons.length - 1 : (next + buttons.length) % buttons.length;
  buttons[index]?.focus();
};

if (!CSS.supports('(appearance: base-select) and selector(::picker(select))') && 'showPopover' in HTMLElement.prototype) {
  // 只在展開時讀取選項，讓裝備辨識隨時能更新清單，也不用每次重畫都複製拍組資料。
  function openSelect(select) {
    select.focus({ preventScroll: true });
    const menu = document.createElement('div');
    menu.className = 'action-menu select-menu';
    menu.popover = 'auto';
    menu.setAttribute('role', 'group');
    const label = select.getAttribute('aria-label') || select.labels[0]?.firstChild?.textContent.trim();
    if (label) menu.setAttribute('aria-label', label);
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
        if (group.tagName === 'OPTGROUP') {
          const heading = document.createElement('div');
          heading.textContent = group.label;
          menu.append(heading);
        }
      }
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'action-option';
      if (option.dataset.swatch) item.dataset.swatch = option.dataset.swatch;
      item.disabled = option.matches(':disabled');
      item.autofocus = option.selected;
      item.setAttribute('aria-pressed', String(option.selected));
      item.textContent = option.label;
      item.onclick = () => {
        menu.hidePopover();
        if (option.selected || !select.isConnected || select.disabled) return;
        select.selectedIndex = option.index;
        select.dispatchEvent(new Event('input', { bubbles: true }));
        select.dispatchEvent(new Event('change', { bubbles: true }));
      };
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
  document.addEventListener('click', e => {
    if (!single(e.target)) return;
    e.preventDefault();
    openSelect(e.target);
  });
  document.addEventListener('keydown', e => {
    if (!single(e.target) || !['Enter', ' ', 'ArrowDown', 'ArrowUp'].includes(e.key)) return;
    e.preventDefault();
    openSelect(e.target);
  });
}
