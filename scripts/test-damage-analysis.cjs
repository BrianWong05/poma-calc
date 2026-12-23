// Run from the repository root with Playwright and Chrome installed.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');

(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const width of [390, 1440]) {
      const p = await browser.newPage({ viewport: { width, height: 900 } });
      p.setDefaultTimeout(4000);
      const errors = [];
      p.on('pageerror', e => errors.push(e.message));
      await p.route('https://**/*', route => route.abort());
      await p.goto(pathToFileURL('index.html').href);
      const click = name => p.getByRole('button', { name, exact: true }).click();
      if (width < 960) await click('行動計算');
      await p.evaluate(() => {
        S.field.weather = 'rain';
        S.field.zone = 'fighting';
        S.actions[0].actor = { atk: 2 };
        render();
      });
      const toggle = key => p.locator(`[data-fk="det:${key}"]`).click();
      await toggle('act:1');
      const stats = p.locator('.roll-stats b');
      const rolls = (await stats.allTextContents()).map(x => Number(x.replaceAll(',', '')));
      assert.equal(rolls.length, 3);
      assert.ok(rolls[0] < rolls[1] && rolls[1] < rolls[2]);
      assert.match(await p.locator('.hit-detail').innerText(), /擊倒機率 0.0%/);
      assert.match(await p.locator('.hit-detail .stat-line').nth(1).innerText(), /^實際扣血 [\d,]+\s+溢出傷害 [\d,]+$/);
      await p.locator('.formula-detail summary').click();
      assert.match(await p.locator('.factor-group').last().innerText(), /格鬥領域/);
      await toggle('acts:timeline');
      const timeline = p.locator('.timeline');
      await timeline.waitFor();
      assert.match(await timeline.innerText(), /下雨/);
      assert.match(await timeline.innerText(), /攻擊/);
      await click('A/B 比較');
      await click('＋我方行動');
      await toggle('compare:actions');
      const rows = p.locator('.action-diff tbody tr');
      await rows.last().waitFor();
      assert.equal(await rows.count(), 2);
      const text = await rows.allTextContents();
      assert.match(text[1], /—/);
      await p.locator('.plan').first().click();
      assert.deepEqual(await rows.allTextContents(), text);
      await p.evaluate(() => {
        S.actions[0].key = 'm6244';
        S.foes.center.hpPct = 0.01;
        S.det['act:1'] = true;
        S.det['acts:analysis'] = true;
        render();
      });
      assert.equal(await p.locator('.hit-detail').count(), 3);
      assert.match(await p.locator('.analysis-body').innerText(), /總溢出傷害 [1-9]/);
      assert.match(await p.locator('.panel .hit-detail').allInnerTexts().then(a => a.join(' ')), /擊倒機率 100.0%/);
      assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), width);
      assert.deepEqual(errors, []);
      await p.context().close();
      console.log(width + 'px damage analysis passed');
    }
  } finally {
    await browser.close();
  }
})();
