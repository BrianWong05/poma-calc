// 淺色／深色：平常跟著系統，按按鈕可以換。每一頁都在樣式之前載入這個檔案，才不會先閃一下淺色
const themeKey = 'poma-theme', darkSystem = matchMedia('(prefers-color-scheme: dark)');
let themeChoice = null;   // 使用者選的 'dark'／'light'；null 是跟著系統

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
  button.textContent = dark ? '☀︎' : '☾';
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
    try { if (themeChoice) localStorage.setItem(themeKey, themeChoice); else localStorage.removeItem(themeKey); } catch {}
    showTheme();
  };
  labelThemeButton(button);
  return button;
}
loadTheme();
darkSystem.addEventListener('change', showTheme);
addEventListener('pageshow', e => { if (e.persisted) loadTheme(); });   // 按上一頁回來時，別頁可能換過了
