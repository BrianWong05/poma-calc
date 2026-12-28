// Run from the repository root with Playwright and Chrome installed.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');

(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const width of [390, 1440]) {
      const p = await browser.newPage({ viewport: { width, height: 900 } });
      p.setDefaultTimeout(20000);
      const errors = [];
      p.on('pageerror', e => errors.push(e.message));
      await p.route('https://**/*', route => route.abort());
      await p.goto(pathToFileURL('index.html').href);
      const click = name => p.getByRole('button', { name, exact: true }).click();
      if (width < 960) await click('行動計算');
      const open = () => p.locator('[data-fk="det:acts:optimize"]').click();
      await click('＋我方行動');
      await open();
      const box = p.locator('.optimizer');
      const run = async name => {
        await box.getByRole('button', { name, exact: true }).click();
        await box.locator('.opt-row').first().waitFor();
        assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), width);
      };
      const initial = await p.evaluate(() => pack());
      for (const mode of ['石盤收益', '幸運技能', '培養收益', '最佳排軸']) {
        await run(mode);
        assert.equal(await p.evaluate(() => pack()), initial);
      }
      await box.getByRole('button', { name: '裝備推薦' }).click();
      await box.locator('a').waitFor();
      await p.evaluate(() => localStorage.setItem('gym5-gear-v1', JSON.stringify({ gear: {
        bracelet: [{ name: '弱', atk: 40 }, { name: '強', atk: 80, move: 5 }],
        pin: [{ name: '胸針', atk: 20 }],
      } })));
      await run('裝備推薦');
      const best = box.locator('.opt-row').first();
      assert.match(await best.innerText(), /手繩 強/);
      const total = Number((await best.innerText()).match(/總傷害 ([\d,]+)/)[1].replaceAll(',', ''));
      await best.getByText('套用').click();
      assert.equal(await p.evaluate(() => runPlan(S).total), total);
      await click('↶ 復原');
      assert.equal(await p.evaluate(() => pack()), initial);
      await click('↷ 重做');
      await p.reload();
      if (width < 960) await click('行動計算');
      assert.equal(await p.evaluate(() => runPlan(S).total), total);
      await p.evaluate(() => { S.team[1].lucky = 'critStrike3'; render(); });
      await open();
      assert.match(await box.innerText(), /未出現在本次傷害的威力加算中/);
      // A warning the current order already has does not rule out every other order.
      await p.evaluate(() => {
        const own = S.actions.filter(a => !a.foe).slice(0, 1);
        S.actions = [{ ...own[0], id: ++S.seq, key: 'sync' }, { ...own[0], id: ++S.seq, key: 'm8221' }, own[0]];
        render();
      });
      assert.ok((await p.evaluate(() => runPlan(S).steps[0].warn.length)) > 0);
      await run('最佳排軸');
      assert.match(await box.innerText(), /拍組倒數/);
      // Phones scroll the page, not a box behind the sticky action bar.
      if (width < 640) assert.equal(await box.locator('.opt-list').evaluate(e => getComputedStyle(e).maxHeight), 'none');
      // A picked tile that adds no damage contributes 0, not -0.
      await p.evaluate(() => { const t = S.team[1]; t.grid = [PAIRS[t.pairId].grid.find(c => c.stat === 'hp').cell]; render(); });
      await run('石盤收益');
      assert.match(await box.innerText(), /此格貢獻 0/);
      assert.doesNotMatch(await box.innerText(), /-0(?![\d.])/);
      // Applying gear right after typing the extra speed keeps the typed speed.
      await run('裝備推薦');
      await p.evaluate(() => { const t = S.team[optimizerSlot]; t.extra = { ...t.extra, spe: 123 }; });
      await box.locator('.opt-row').first().getByText('套用').click();
      const extra = await p.evaluate(() => S.team[optimizerSlot].extra);
      assert.equal(extra.spe, 123);
      assert.ok(extra.atk > 0);
      assert.deepEqual(errors, []);
      await p.context().close();
      console.log(width + 'px optimizer passed');
    }
  } finally { await browser.close(); }
})();
