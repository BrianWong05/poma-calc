/* 石盤的盤面：index.html、teams.html 和 gear.html 共用。縮放和拖曳在 hex-zoom.js，能量預算在 grid-budget.js，樣式在 components.css。
 * create 只回傳做好的四塊（縮放按鈕、盤面、說明列、圖例），排在哪裡、旁邊放什麼按鈕由各頁決定。
 * 每次重畫：換掉舊畫面之前叫 keepScroll()，新畫面放上去之後叫 mount()，捲動的位置和倍率才會留著。 */
const GridBoard = (() => {
  // 顏色照遊戲：能力值藍、招式威力綠、招式附加效果紅、被動技能黃、拍組招式威力紫、極巨招式威力粉紅
  const KINDS = [['stat', '能力值'], ['power', '招式威力'], ['move', '招式效果'], ['passive', '被動技能'], ['sync', '拍組招式威力'], ['max', '極巨招式威力'], ['learn', '學習招式']];
  function kindOf(pair, c) {
    if (c.kind === 'passive') return c.moveId ? 'move' : 'passive';
    if (c.kind !== 'power') return c.kind;
    if (c.moveId === pair.sync.id) return 'sync';
    return pair.max && [pair.max, ...(pair.otherMax || [])].some(m => m.id === c.moveId) ? 'max' : 'power';
  }
  const note = c => GymEngine.cellNote(c), idle = c => note(c) === '不影響傷害';
  const value = c => { const text = GymEngine.cellValue(c); return text && `實際數值：${text}`; };
  const seen = {}, scroll = {};   // 每一面盤最後點的格子、捲到哪裡（不存檔）

  function zoomButtons(key) {
    const button = (dir, sign, label) => buttonEl({ 'aria-label': label, 'data-dir': dir, 'data-fk': `zoom:${key}:${sign}`, onclick: () => HexZoom.step(key, dir) }, sign === '-' ? '−' : '+');
    return h('div', { class: 'hexzoom', role: 'group', 'aria-label': '石盤縮放', 'data-hex': key }, button(-1, '-', '縮小'), h('output'), button(1, '+', '放大'));
  }

  // picked：選了的格子。key：這一面盤的代號，換拍組就要不同。fk：格子 data-fk 的開頭。
  // onPick：點了一格，傳回新的一組選了的格子。cost：說明裡寫這一格要花什麼
  function create(pair, picked, { key, fk, onPick, cost = c => `能量 ${c.energy || 0}` }) {
    const cells = pair.grid || [], on = new Set(picked);
    const info = paragraph('hexinfo');
    const show = c => info.replaceChildren(...(c ? [bold(c.name), `　${cost(c)}${c.moveLevel ? `・招式等級 ${c.moveLevel} 以上` : ''}`, note(c) && '・', note(c) && bold(note(c)), c.desc && h('br'), c.desc, value(c) && bold(value(c))].filter(Boolean)
      : ['點格子選取或取消，格子的說明會顯示在這裡。']));
    show(cells.find(c => c.cell === seen[key]));
    // 位置照遊戲資料的 x／z：x 是第幾直行，同一直行裡 z 越大越下面，相鄰直行錯開半格
    const row = c => c.z + c.x / 2;
    const all = [{ x: 0, z: 0 }, ...cells], minX = Math.min(...all.map(c => c.x)), minY = Math.min(...all.map(row));
    const at = c => `--x:${c.x - minX};--y:${row(c) - minY}`;
    const tile = c => buttonEl({ class: 'hex k-' + kindOf(pair, c) + (idle(c) ? ' is-idle' : ''), style: at(c), 'aria-pressed': String(on.has(c.cell)), 'data-fk': `${fk}:cell:${c.cell}`,
      title: `${c.desc ? c.desc + value(c) + '　' : ''}${cost(c)}${note(c) && '・' + note(c)}`, onmouseenter: () => show(c), onfocus: () => show(c),
      onclick: () => { if (!on.delete(c.cell)) on.add(c.cell); seen[key] = c.cell; onPick([...on]); } }, h('span', null, c.name));
    const board = h('div', { class: 'hexwrap', 'data-hex': key },
      h('div', { class: 'hexboard', style: `--w:${Math.max(...all.map(c => c.x)) - minX};--h:${Math.max(...all.map(row)) - minY}` },
        h('div', { class: 'hex is-core', style: at(all[0]) }, h('span', null, pair.mon)), cells.map(tile)));
    const legend = h('ul', { class: 'hexkey', 'aria-label': '格子顏色' },
      KINDS.filter(([k]) => cells.some(c => kindOf(pair, c) === k)).map(([k, label]) => h('li', null, h('i', { style: `--hex-c:var(--hex-${k})` }), label)),
      cells.some(idle) && h('li', null, h('i', { class: 'is-idle', style: '--hex-c:var(--color-fill)' }), '斜線：不影響傷害'));
    return { zoom: zoomButtons(key), board, info, legend };
  }

  const boards = () => document.querySelectorAll('.hexwrap');
  function keepScroll() {
    for (const w of boards()) scroll[w.dataset.hex] = [w.scrollLeft, w.scrollTop];
  }
  function mount() {
    for (const w of boards()) {
      const core = w.querySelector('.is-core');
      HexZoom.bind(w);   // 先套上倍率，再放回捲動的位置。第一次打開就把中心格放在正中間
      [w.scrollLeft, w.scrollTop] = scroll[w.dataset.hex] || [core.offsetLeft + (core.offsetWidth - w.clientWidth) / 2, core.offsetTop + (core.offsetHeight - w.clientHeight) / 2];
    }
  }
  return { create, keepScroll, mount };
})();
