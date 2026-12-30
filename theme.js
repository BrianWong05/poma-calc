// 淺色／深色：平常跟著系統，按按鈕可以換。每一頁都在樣式之前載入這個檔案，才不會先閃一下淺色
const themeKey = 'poma-theme', darkSystem = matchMedia('(prefers-color-scheme: dark)');
let themeChoice = null;   // 使用者選的 'dark'／'light'；null 是跟著系統
const sunPath = 'M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4', moonPath = 'M20 14A8.5 8.5 0 1 1 10 4a7 7 0 0 0 10 10z';

// 有內容才存，沒有就刪掉那一份
function putItem(store, key, text) { if (text) store.setItem(key, text); else store.removeItem(key); }
function showTheme() {
  document.documentElement.dataset.theme = themeChoice || (darkSystem.matches ? 'dark' : 'light');
  document.querySelectorAll('.theme-switch').forEach(labelThemeButton);
}
function loadTheme() {
  try { themeChoice = localStorage.getItem(themeKey); } catch {}
  showTheme();
}
function labelThemeButton(button) {
  const dark = document.documentElement.dataset.theme === 'dark';
  button.innerHTML = `<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="${dark ? sunPath : moonPath}"/></svg>`;
  button.title = dark ? '切換至淺色模式' : '切換至深色模式';
  button.setAttribute('aria-label', button.title);
}
function themeButton() {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'theme-switch';
  button.dataset.fk = 'theme';
  button.onclick = () => {
    const dark = document.documentElement.dataset.theme !== 'dark';
    themeChoice = dark === darkSystem.matches ? null : dark ? 'dark' : 'light';   // 換回和系統一樣就不記，之後繼續跟著系統
    try { putItem(localStorage, themeKey, themeChoice); } catch {}
    showTheme();
  };
  labelThemeButton(button);
  return button;
}
loadTheme();
darkSystem.addEventListener('change', showTheme);
addEventListener('pageshow', e => { if (e.persisted) loadTheme(); });   // 按上一頁回來時，別頁可能換過了
addEventListener('storage', e => { if (e.key === themeKey || e.key === null) loadTheme(); });   // 另一個分頁換了
addEventListener('beforeprint', () => { document.documentElement.dataset.theme = 'light'; });   // 列印不印背景，淺色字印在白紙上看不清楚
addEventListener('afterprint', showTheme);
