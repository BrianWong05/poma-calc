// Run from the repository root with Playwright and Chrome installed.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');

(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const width of [390, 768, 1440]) {
      const p = await browser.newPage({ viewport: { width, height: 900 } });
      p.setDefaultTimeout(20000);
      const errors = [];
      p.on('pageerror', e => errors.push(e.message));
      await p.route('https://**/*', route => route.abort());
      await p.goto(pathToFileURL('simulator.html').href);
      // 選單的文字再長，每個分頁都不會比畫面寬
      for (const tab of ['play', 'team', 'rotation', 'calc', 'score', 'settings']) assert.equal(await p.evaluate(tab => {
        S.tab = tab; update();
        return document.documentElement.scrollWidth;
      }, tab), width, tab);
      // 選到的文字太長時，箭頭還在原來的位置，字不會疊上去
      await p.evaluate(() => { S.tab = 'team'; update(); });
      const lucky = p.locator('.slotcard').first().getByLabel('幸運技能');
      const arrow = async text => {
        await lucky.evaluate((el, text) => { el.selectedOptions[0].textContent = text; }, text);
        await lucky.scrollIntoViewIfNeeded();
        const { x, y, width: w, height } = await lucky.boundingBox();
        return (await p.screenshot({ clip: { x: x + w - 18, y, width: 18, height } })).toString('base64');
      };
      const short = await arrow('短');
      assert.equal(await arrow('長'.repeat(40)), short);
      const show = (tab, ids, actions = [], config = {}) => p.evaluate(([tab, ids, actions, config]) => {
        const team = ids.map(pairId => ({ pairId, level: 200, moveLevel: 5, sa: 0, ex6: true, exRole: false, potential: 0, lucky: '', gearPct: 0, gearSyncPct: 0, grid: [], extra: {}, moves: [] }));
        S = { ...S, tab, team, actions, config: { foeActs: false, ...config }, isSample: false };
        update();
      }, [tab, ids, actions, config]);

      // 排軸：招式名稱不會被後面的開放條件擠成一行一兩個字（彩豆、派帕、美極套裝小銀）
      const readable = async css => {
        const lines = await p.locator(css).evaluateAll(els => els.map(el => {
          const range = document.createRange();
          range.selectNodeContents(el);
          return [el.textContent, new Set([...range.getClientRects()].map(r => Math.round(r.top))).size];
        }));
        for (const [text, n] of lines) assert.ok(n === 1 || text.length / n >= 5, `${text} 折成 ${n} 行`);
        return lines.map(([text]) => text);
      };
      await show('rotation', ['10250800000', '10317000000', '10133100000']);
      assert.ok((await readable('.composer .mv .n')).length > 12);
      assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), width);

      // 隊伍：真的有一部分沒有計算的被動才標「（部分未計入）」，原因在提示文字；註記只是資料來源、編碼說明的不標
      await show('team', ['10133900000', '10263000000', '10111900000']);
      const marks = Object.fromEntries(await p.locator('.plist > div').evaluateAll(els => els.map(el => [el.querySelector('b').textContent, el.querySelector('span') && [el.querySelector('span').textContent, el.querySelector('span').title]])));
      assert.deepEqual(['破壞的本能', '寶可夢對中毒中的對手使出變化招式時能力下降效果３倍', '歷盡千辛萬苦'].map(name => marks[name]),
        [null, null, ['（部分未計入）', '減輕受到的傷害：不計算我方受到的傷害。回復ＨＰ：說明沒有寫回復多少。']]);

      // 排軸、操作：開放條件寫在按鈕裡面，不會超出去
      for (const tab of ['rotation', 'play']) assert.deepEqual(await p.evaluate(tab => {
        S.tab = tab; render();
        return [...document.querySelectorAll('.mv')].filter(b => b.scrollWidth > b.clientWidth).map(b => b.textContent);
      }, tab), [], tab);

      // 操作：場上的標籤很多時，狀態列的說明和標籤都不會被擠窄
      await show('play', ['10112910000', '10000400000', '10116900000'], [], { foeActs: true });
      assert.ok((await readable('.hud small, .hud .chip')).some(text => text.startsWith('對手計量槽')));
      assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), width);

      // 天氣、場地、領域寫遊戲的名稱，ＥＸ 的也標出來
      for (const [field, text] of [[{ weather: { key: 'sunny' } }, '晴天'], [{ weather: { key: 'rain', ex: true } }, 'ＥＸ下雨'], [{ weather: { key: 'hail' } }, '冰雹'], [{ weather: { key: 'sandstorm' } }, '沙暴'],
        [{ terrain: { type: 'electric' } }, '電氣場地'], [{ terrain: { type: 'grass', ex: true } }, 'ＥＸ青草場地'], [{ zone: { type: 'ice' } }, '冰柱領域'], [{ zone: { type: 'fighting', ex: true } }, 'ＥＸ拳頭領域']]) {
        const chips = await p.evaluate(field => {
          SIM.steps = [];
          SIM.start = { ...SIM.start, field: { ...SIM.start.field, ...field } };
          return ['rotation', 'play'].map(tab => { S.tab = tab; render(); return [...document.querySelectorAll('.statebar .chip, .hud .chip')].map(x => x.textContent); });
        }, field);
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

      // 存不進去的時候說一聲，存得進去就收起來
      const note = p.getByText('這個瀏覽器不讓這一頁存資料', { exact: false });
      assert.equal(await note.isVisible(), false);
      await p.evaluate(() => { Storage.prototype.realSet = Storage.prototype.setItem; Storage.prototype.setItem = () => { throw new Error('QuotaExceededError'); }; });
      await p.getByRole('tab', { name: '排軸' }).click();
      assert.equal(await note.isVisible(), true);
      assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), width);
      await p.evaluate(() => { Storage.prototype.setItem = Storage.prototype.realSet; delete Storage.prototype.realSet; });
      await p.getByRole('tab', { name: '隊伍' }).click();
      assert.equal(await note.isVisible(), false);
      assert.deepEqual(errors, []);

      // 拍組資料載入失敗：只顯示原因，不改寫存檔；資料回來之後重新整理就照舊
      await show('team', ['10250800000', '10317000000', '10133100000']);
      const store = () => p.evaluate(() => JSON.stringify(localStorage)), saved = await store();
      await p.route('**/data/pairs-all.js', route => route.abort());
      await p.reload();
      assert.equal(await p.getByRole('alert').innerText(), '拍組資料載入失敗，請檢查網路後重新整理。這台裝置上存的資料都還在。');
      assert.equal(await p.locator('button:visible, select:visible, input:visible').count(), 0);
      assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), width);
      assert.equal(await store(), saved);
      assert.deepEqual(errors.splice(0), ['data/pairs-all.js 載入失敗']);
      await p.unroute('**/data/pairs-all.js');
      await p.reload();
      assert.deepEqual(await p.evaluate(() => [S.tab, S.team.map(t => t.pairId)]), ['team', ['10250800000', '10317000000', '10133100000']]);
      assert.deepEqual(errors, []);
      await p.context().close();
      console.log(width + 'px simulator passed');
    }
  } finally { await browser.close(); }
})();
