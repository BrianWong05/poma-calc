'use strict';

window.PairPicker = (() => {
  // Base-rarity portraits from https://pomasters.github.io/SyncPairsTracker/icons/ (the six v2.76.0 pairs: https://pokemon.brybry.ch/masters/data/icons/trainers/)
  // 圖片以 trainerId 命名，和拍組資料共用同一個鍵。
  const pairIconSrc = pair => window.PAIRS?.[pair?.id] ? `data/pokemon/${pair.id}.png` : null;
  // loading 要寫在 src 前面，設好 src 就會開始下載
  const pairIcon = (pair, loading) => pairIconSrc(pair) && h('img', { loading, src: pairIconSrc(pair), alt: '' });

  // 體系圖示來自 https://pomatools.site/assets/images/icon_role_*.png；物理／特殊攻擊型共用同一個
  const roleKey = role => role.replace(/^strike[PS]$/, 'strike');
  const tag = (folder, file, name) => h('img', { src: `data/${folder}/${file}.png`, alt: name, title: name });
  const roleIcon = role => tag('roles', roleKey(role), E.ROLE_ZH[role]);
  const exRoleIcon = role => tag('ex-roles', roleKey(role), `EX 體系：${E.ROLE_ZH[role]}`);
  // 拍組分類（PAIR.category），名稱和順序照 PoMaTools 的「拍組分類」篩選
  const CATEGORY_ZH = { regular: '普池', pokefair: '群星', seasonal: '季節', special: '特別服裝', variety: '繁星', mix: '繽紛',
    pokefairEx: 'EX群星', gym: '道館', bpMaster: 'BP大師', masterEx: 'EX大師', academy: '學院', arcsuit: '阿爾', master: '大師' };

  const preferences = { recent: [], favorites: [] };
  function loadIds(key) {
    try {
      const ids = JSON.parse(localStorage.getItem('poma-pairs-' + key));
      if (Array.isArray(ids)) preferences[key] = ids.map(String);
    } catch {}
    return preferences[key];
  }
  function storeIds(key, ids) {
    preferences[key] = ids;
    try { localStorage.setItem('poma-pairs-' + key, JSON.stringify(ids)); } catch {}
  }

  // button：改用自己的按鈕打開（計算頁的卡片標題），不畫有頭像和名字的那一顆
  function pairPicker({ fk, team, slot, onSelect, button }) {
    const selected = PAIRS[team[slot]?.pairId], position = SLOT_ZH[slot], types = E.TYPE_ZH;
    const titleId = `pair-title-${fk}`;
    let pressedBackdrop = false;
    const dialog = h('dialog', { class: 'pair-dialog', 'aria-labelledby': titleId,
      onpointerdown: event => { pressedBackdrop = isBackdrop(event); },
      onclick: event => {
        if (pressedBackdrop && isBackdrop(event)) dialog.close();
        pressedBackdrop = false;
      } });
    const trigger = button || buttonEl({ class: 'inp pair-trigger', 'data-fk': fk, 'aria-haspopup': 'dialog',
      'aria-label': `${position}的拍組：${selected?.name || '空位'}`,
    }, pairIcon(selected), h('span', null, selected?.name || '選擇拍組'));
    trigger.addEventListener('click', open);
    return div(button ? null : 'sel', trigger, dialog);

    function isBackdrop(event) {
      if (event.target !== dialog) return false;
      const { left, right, top, bottom } = dialog.getBoundingClientRect();
      const { clientX, clientY } = event;
      return clientX < left || clientX >= right || clientY < top || clientY >= bottom;
    }

    function open() {
      const recent = loadIds('recent');
      const favorites = new Set(loadIds('favorites'));
      let view = '全部';
      const taken = new Set(team.flatMap((member, i) => member && i !== slot ? [String(member.pairId)] : []));
      const choose = id => {
        if (id) storeIds('recent', [id, ...recent.filter(x => x !== id)].slice(0, 12));
        dialog.close();
        if (id !== (selected?.id ?? '')) onSelect(id);
      };
      const cards = Object.values(PAIRS).sort((a, b) =>
        (b.releaseDate ?? '').localeCompare(a.releaseDate ?? '') || a.name.localeCompare(b.name, 'zh-Hant')
      ).map(pair => {
        const { id } = pair, [trainer, pokemon = pair.mon] = pair.name.split('＆');
        const used = taken.has(id);
        const active = id === selected?.id;
        const type = types[pair.type];
        const role = E.ROLE_ZH[pair.role];
        const state = used ? '已在隊伍中' : active ? '已選擇' : null;
        const star = buttonEl({ class: 'pair-star', 'aria-label': '收藏' + pair.name,
          onclick: () => {
            if (!favorites.delete(id)) favorites.add(id);
            storeIds('favorites', [...favorites]);
            updateStar();
            filter(false);
          } });
        function updateStar() {
          star.textContent = favorites.has(id) ? '★' : '☆';
          star.setAttribute('aria-pressed', String(favorites.has(id)));
        }
        updateStar();
        const tile = div('pair-tile',
          buttonEl({ class: 'pair-option', disabled: used, 'aria-pressed': String(active), onclick: () => choose(id) },
            pairIcon(pair, 'lazy'), strong(trainer), small(pokemon),
            span('pair-tags', tag('types', pair.type, type), roleIcon(pair.role),
              pair.exRole && span('pair-ex', 'EX', exRoleIcon(pair.exRole))),
            state && small(state)),
          star);
        return { id, tile, facets: { type: pair.type, role: roleKey(pair.role), category: pair.category },
          terms: [trainer, pokemon, type, role].join(' ').normalize('NFKC').toLowerCase() };
      });
      // 篩選：同一列內多選為「或」，屬性、體系與分類之間為「且」；沒有拍組的選項停用
      // 體系不分物理／特殊：攻擊型（物理）和攻擊型（特殊）合併成「攻擊型」
      const roleNames = Object.fromEntries(Object.entries(E.ROLE_ZH).map(([role, name]) =>
        [roleKey(role), roleKey(role) === 'strike' ? '攻擊型' : name]));
      const picked = { type: new Set(), role: new Set(), category: new Set() };
      const chips = (label, key, names) => controlGroup(key === 'category' ? 'pair-filter pair-filter-text' : 'pair-filter', `依${label}篩選`,
        h('span', null, label),
        Object.entries(names).map(([value, text]) => {
          const chip = buttonEl({ class: 'pair-chip', 'aria-pressed': 'false', title: text, 'aria-label': text,
            disabled: !cards.some(card => card.facets[key] === value), onclick: () => {
            const on = !picked[key].delete(value);
            if (on) picked[key].add(value);
            chip.setAttribute('aria-pressed', String(on));
            const n = Object.values(picked).reduce((sum, set) => sum + set.size, 0);
            fold.textContent = n ? `篩選（${n}）` : '篩選';
            filter();
          } }, key === 'category' ? text : h('img', { src: `data/${key}s/${value}.png`, alt: '' }));
          return chip;
        }));
      const status = statusNote();
      // 窄或矮的視窗：三組篩選先收起來，搜尋的結果才看得到；寬的視窗一直顯示（這顆按鈕由 CSS 藏起來）
      const filters = div('pair-filters', chips('屬性', 'type', types), chips('體系', 'role', roleNames), chips('分類', 'category', CATEGORY_ZH));
      const fold = buttonEl({ class: 'btn pair-fold', 'aria-expanded': 'false', onclick: () => {
        fold.setAttribute('aria-expanded', String(filters.classList.toggle('is-open')));
      } }, '篩選');
      const grid = div('pair-grid', cards.map(card => card.tile));
      const views = ['全部', '最近使用', '收藏'].map(name => buttonEl({ class: 'btn',
        'aria-pressed': String(name === view), onclick: () => {
          view = name;
          views.forEach(b => b.setAttribute('aria-pressed', String(b.textContent === name)));
          filter();
        } }, name));
      const search = h('input', { type: 'search', class: 'pair-search', autofocus: true,
        placeholder: '搜尋訓練家、寶可夢、屬性或體系', 'aria-label': '搜尋拍組', oninput: filter });
      dialog.replaceChildren(
        h('header', { class: 'pair-head' }, h('h2', { id: titleId }, `選擇拍組（${position}）`),
          btn(null, () => dialog.close(), '關閉')),
        div('pair-body', search, div('pair-views', views, fold), filters,
          div('pair-foot', status, buttonEl({ class: 'btn', 'aria-pressed': String(!selected), onclick: () => choose('') }, '設為空位')),
          grid));
      filter();
      dialog.showModal();

      function filter(reset = true) {
        const query = search.value.trim().normalize('NFKC').toLowerCase();
        const active = Object.entries(picked).filter(([, values]) => values.size);
        let matches = 0;
        for (const { id, tile, facets, terms } of cards) {
          const rank = recent.indexOf(id);
          tile.style.order = favorites.has(id) && view !== '最近使用' ? -1 : rank < 0 ? 12 : rank;
          tile.hidden = !terms.includes(query) || (view === '收藏' && !favorites.has(id)) || (view === '最近使用' && rank < 0)
            || active.some(([key, values]) => !values.has(facets[key]));
          if (!tile.hidden) matches++;
        }
        status.textContent = matches ? `${matches} 個拍組` : '找不到符合的拍組';
        if (reset) grid.scrollTop = 0;
      }
    }
  }

  return { create: pairPicker, icon: pairIcon, iconSrc: pairIconSrc, roleIcon, exRoleIcon };
})();
