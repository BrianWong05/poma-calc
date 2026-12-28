// Run from the repository root with Playwright and Chrome installed.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');

const pages = ['index', 'teams', 'gear', 'gear-scan', 'simulator'];
const url = name => pathToFileURL(name + '.html').href;
const theme = p => p.evaluate(() => {
  const ink = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  ink.fillStyle = getComputedStyle(document.body).backgroundColor;
  ink.fillRect(0, 0, 1, 1);
  return { name: document.documentElement.dataset.theme, dark: ink.getImageData(0, 0, 1, 1).data[1] < 60, saved: localStorage.getItem('poma-theme') };
});
// 對比不到 4.5 的字（不能按的不算）
const faint = p => p.evaluate(() => {
  const ink = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const over = (bg, color, opacity = 1) => {
    ink.globalAlpha = 1; ink.fillStyle = `rgb(${bg})`; ink.fillRect(0, 0, 1, 1);
    ink.globalAlpha = opacity; ink.fillStyle = color; ink.fillRect(0, 0, 1, 1);
    return [...ink.getImageData(0, 0, 1, 1).data].slice(0, 3);
  };
  const light = c => { const [r, g, b] = c.map(v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
  return [...document.body.querySelectorAll('*:not(script, style, option)')].filter(el => !el.closest(':disabled, svg')
    && [...el.childNodes].some(n => n.nodeType === 3 && n.nodeValue.trim()) && el.checkVisibility({ opacityProperty: true, visibilityProperty: true })).flatMap(el => {
    const line = []; for (let e = el; e; e = e.parentElement) line.unshift(getComputedStyle(e));
    const bg = line.reduce((c, style) => over(c, style.backgroundColor), [255, 255, 255]);
    const [a, b] = [light(bg), light(over(bg, getComputedStyle(el).color, line.reduce((o, style) => o * style.opacity, 1)))];
    const ratio = (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
    return ratio < 4.5 ? [`${ratio.toFixed(2)} ${el.className} ${el.textContent.trim().slice(0, 20)}`] : [];
  });
});

(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const width of [390, 1280]) {
      const context = await browser.newContext({ viewport: { width, height: 900 } });
      const p = await context.newPage();
      p.setDefaultTimeout(20000);
      const errors = [];
      p.on('pageerror', e => errors.push(e.message));
      await context.route('https://**/*', route => route.abort());
      const system = colorScheme => p.emulateMedia({ colorScheme });
      const button = p.locator('.theme-switch');

      // 沒選過：跟著系統，開著的時候系統換了也跟著換
      for (const name of pages) {
        await system('dark');
        await p.goto(url(name));
        assert.deepEqual(await theme(p), { name: 'dark', dark: true, saved: null }, name);
        assert.equal(await button.getAttribute('aria-label'), '切換至淺色模式', name);
        const box = await button.boundingBox();
        assert.ok(box.width >= 32 && box.height >= 32 && box.x >= 0 && box.x + box.width <= width, name);
        assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), width, name);
        assert.deepEqual(await faint(p), [], name);
        await system('light');
        await p.waitForFunction(() => document.documentElement.dataset.theme === 'light');
        assert.equal(await button.getAttribute('aria-label'), '切換至深色模式', name);
      }

      // 掃描頁：連結和按鈕一起在標題右邊；模擬器：「潛力」和旁邊的數字欄一樣寬
      await p.goto(url('gear-scan'));
      const [title, link, last] = await p.locator('header > *:not(script)').evaluateAll(all => all.map(e => e.getBoundingClientRect().toJSON()));
      assert.ok(last.top < title.bottom && last.left - link.right < 20 && last.right > width - 100, 'gear-scan header');
      await p.goto(url('simulator'));
      await p.getByRole('tab', { name: '隊伍' }).click();
      const potential = await p.locator('label.f', { hasText: '潛力' }).first().evaluate(label => [label.querySelector('select').offsetWidth, label.parentElement.querySelector('input[type="number"]').offsetWidth]);
      assert.equal(potential[0], potential[1], '潛力');

      // 列印用淺色，印完換回來
      const print = type => p.evaluate(type => { dispatchEvent(new Event(type)); return document.documentElement.dataset.theme; }, type);
      await system('dark');
      await p.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
      assert.deepEqual([await print('beforeprint'), await print('afterprint')], ['light', 'dark']);
      await system('light');

      // 按按鈕：換到別頁、系統再變都照選的；換回和系統一樣就不記，繼續跟著系統
      const other = await context.newPage();   // 開著的另一個分頁也跟著換
      await other.goto(url('teams'));
      await p.goto(url('index'));
      await button.click();
      await other.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
      await other.close();
      for (const name of pages) {
        await p.goto(url(name));
        assert.deepEqual(await theme(p), { name: 'dark', dark: true, saved: 'dark' }, name);
      }
      await button.click();
      assert.deepEqual(await theme(p), { name: 'light', dark: false, saved: null });
      await system('dark');
      await p.waitForFunction(() => document.documentElement.dataset.theme === 'dark');

      // 樣式和拍組資料還沒載入，就已經是深色：不會先閃一下淺色
      for (const name of pages) {
        const early = await context.newPage();
        await early.emulateMedia({ colorScheme: 'dark' });
        await early.route(/^https:|\/(engine|gear-scan-data|dropdown)\.js$/, route => route.abort());
        await early.addInitScript(() => {
          new MutationObserver((_, o) => {
            if (!document.querySelector('link[href="tokens.css"]')) return;
            window.early = document.documentElement.dataset.theme;
            o.disconnect();
          }).observe(document, { childList: true, subtree: true });
        });
        await early.goto(url(name));
        assert.equal(await early.evaluate(() => window.early), 'dark', name);
        await early.close();
      }
      assert.deepEqual(errors, []);
      await context.close();
      console.log(width + 'px theme passed');
    }
  } finally {
    await browser.close();
  }
})();
