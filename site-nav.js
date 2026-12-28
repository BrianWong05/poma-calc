function siteNav(h, current) {
  const pages = [
    ['calc', 'index.html', '傷害計算', 'M14 2 4 14h7l-1 8 10-12h-7z'],
    ['teams', 'teams.html', '我的隊伍', 'M15 21v-2a6 6 0 0 0-12 0v2M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M16 3a4 4 0 0 1 0 8m1 3q5 1 5 7'],
    ['gear', 'gear.html', '裝備比較', 'M2 9l5-6h10l5 6-10 12zM2 9h20M12 3 8 9l4 12 4-12z'],
  ];
  return h('nav', { class: 'site-nav', 'aria-label': '主導覽' }, pages.map(([key, href, label, path]) => {
    const link = h('a', { href, 'data-fk': key, 'aria-current': key === current ? 'page' : null }, label);
    link.insertAdjacentHTML('afterbegin', `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="${path}"/></svg>`);
    return link;
  }), themeButton());
}
