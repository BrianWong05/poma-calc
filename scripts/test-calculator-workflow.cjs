// Run from the repository root with Playwright and Chrome installed.
// Uses isolated browser contexts, never the user's saved calculator data.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const width of [390, 1440]) {
      const p = await browser.newPage({ viewport: { width, height: 900 } });
      const errors = [];
      p.on('pageerror', (e) => {
        errors.push(e.message);
        console.log(e.message);
      });
      p.setDefaultTimeout(4000);
      await p.route('https://**', (r) => r.abort());
      const go = (file) => p.goto(pathToFileURL(file + '.html').href);
      const click = (name) => p.getByRole('button', { name, exact: true }).click();
      const count = async (n) => assert.equal(await p.locator('.act').count(), n);
      await go('index');
      if (width < 960) await click('行動計算');
      await count(1);
      await click('＋我方行動');
      await click('＋我方行動');
      await count(3);
      await click('↶ 復原');
      await count(2);
      await p.keyboard.press('Control+z');
      await count(1);
      await p.keyboard.press('Control+Shift+z');
      await count(2);
      await click('↷ 重做');
      await count(3);
      await click('批次編輯');
      await click('全選');
      await click('打左');
      assert.equal(await p.evaluate(() => S.actions.every((a) => a.target === 'left')), true);
      await click('批次編輯');
      await p.locator('.batch-row').first().click();
      await click('複製所選');
      await count(4);
      await click('批次編輯');
      await click('全選');
      await click('刪除所選');
      await count(0);
      await click('↶ 復原');
      await count(4);
      await p.locator('.build-drawer summary').click();
      await p.getByLabel('配置名稱').fill('測試');
      await click('儲存');
      await click('＋我方行動');
      await count(5);
      await p.reload();
      if (width < 960) await click('行動計算');
      await p.locator('.build-drawer summary').click();
      await click('載入');
      await count(4);
      await click('↶ 復原');
      await count(5);
      await click('A/B 比較');
      await click('＋我方行動');
      await count(6);
      await p.locator('.plan').first().click();
      await count(5);
      await p.locator('.plan').last().click();
      await click('↶ 復原');
      await count(5);
      await click('↷ 重做');
      await count(6);
      // 設定差異裡的專屬幸運技能要顯示名稱，不是內部代號
      const lucky = await p.evaluate(() => {
        const t = S.team.find((x) => PAIRS[x?.pairId]?.luckyExclusive?.length), was = t.lucky;
        const skill = PAIRS[t.pairId].luckyExclusive[0];
        t.lucky = skill.key;
        const row = settingRows(runPlan(S), editingPlan()).find((r) => r.label.endsWith('幸運技能'));
        t.lucky = was;
        return [editingPlan() === 'A' ? row.a : row.b, skill.name];
      });
      assert.equal(lucky[0], lucky[1]);
      await click('移除方案 A');
      await click('保留方案 B 並結束比較');
      await click('↶ 復原');
      await count(5);
      await click('＋我方行動');
      assert.equal(await p.getByRole('button', { name: '↷ 重做' }).isDisabled(), true);
      if (width < 960) await click('我方隊伍');
      await p.locator('[data-fk="head:ally:0"]').click();
      await p.locator('.pair-trigger').first().click();
      await p.locator('.pair-star').first().click();
      await click('收藏');
      assert.equal(await p.locator('.pair-tile:visible').count(), 1);
      await p.locator('.pair-option:visible').first().click();
      await p.locator('.pair-trigger').first().click();
      await click('最近使用');
      assert.equal(await p.locator('.pair-tile:visible').count(), 1);
      await click('關閉');
      for (const file of ['index', 'teams', 'gear', 'simulator', 'gear-scan']) {
        await go(file);
        assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), width);
      }
      assert.deepEqual(errors, []);
      await p.context().close();
      console.log(width + 'px workflow passed');
    }
  } finally {
    await browser.close();
  }
})();
