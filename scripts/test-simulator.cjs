// Run from the repository root with Playwright and Chrome installed.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');

(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const width of [390, 768, 1440]) {
      const p = await browser.newPage({ viewport: { width, height: 900 } });
      p.setDefaultTimeout(4000);
      const errors = [];
      p.on('pageerror', e => errors.push(e.message));
      await p.route('https://**/*', route => route.abort());
      await p.goto(pathToFileURL('simulator.html').href);
      const show = (tab, ids, actions = [], config = {}) => p.evaluate(([tab, ids, actions, config]) => {
        const team = ids.map(pairId => ({ pairId, level: 200, moveLevel: 5, sa: 0, ex6: true, exRole: false, potential: 0, lucky: '', gearPct: 0, gearSyncPct: 0, grid: [], extra: {}, moves: [] }));
        S = { ...S, tab, team, actions, config: { foeActs: false, ...config }, isSample: false };
        update();
      }, [tab, ids, actions, config]);

      // 排軸：招式名稱不會被後面的開放條件擠成一行一兩個字（彩豆、派帕、美極套裝小銀）
      await show('rotation', ['10250800000', '10317000000', '10133100000']);
      const names = await p.locator('.composer .mv .n').evaluateAll(els => els.map(el => {
        const range = document.createRange();
        range.selectNodeContents(el);
        return [el.textContent, new Set([...range.getClientRects()].map(r => Math.round(r.top))).size];
      }));
      assert.ok(names.length > 12);
      for (const [name, lines] of names) assert.ok(lines === 1 || name.length / lines >= 6, `${name} 折成 ${lines} 行`);
      assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), width);

      // 天氣寫中文，ＥＸ 天氣和 ＥＸ 領域一樣標出來
      for (const [weather, text] of [[{ key: 'sunny' }, '晴天'], [{ key: 'rain', ex: true }, 'ＥＸ下雨'], [{ key: 'hail' }, '冰雹'], [{ key: 'sandstorm' }, '沙暴']]) {
        const chips = await p.evaluate(weather => {
          SIM.steps = [];
          SIM.start = { ...SIM.start, field: { ...SIM.start.field, weather } };
          return ['rotation', 'play'].map(tab => { S.tab = tab; render(); return [...document.querySelectorAll('.statebar .chip, .hud .chip')].map(x => x.textContent); });
        }, weather);
        for (const list of chips) assert.ok(list.includes(text), `${text}：${list}`);
      }

      // 對手和我方在異常／妨害無效的期間都有標籤
      const nulled = on => p.evaluate(on => {
        const { units, enemies } = SIM.start;
        SIM.start = { ...SIM.start, units: units.map(u => ({ ...u, nullified: on })), enemies: { ...enemies, center: { ...enemies.center, nullified: on } } };
        render();
        return [...document.querySelectorAll('.foe2 .chip, .ally .chip')].map(x => x.textContent);
      }, on);
      assert.deepEqual([await nulled(false), await nulled(true)], [[], ['無效化', ...Array(3).fill('異常／妨害無效')]]);
      assert.deepEqual(errors, []);
      await p.context().close();
      console.log(width + 'px simulator passed');
    }
  } finally { await browser.close(); }
})();
