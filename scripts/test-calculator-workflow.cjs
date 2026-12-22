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
      // 舊存檔的「開場前已觸發」：小青、小勝的轉成「不要發動」；有「首次ＨＰ減半時」格子的、阿渡的照舊
      const half = (pairId, name) => p.evaluate(([pairId, name]) => shape({ team: [{ pairId, grid: PAIRS[pairId].grid.filter((c) => c.name === name).map((c) => c.cell) }],
        allies: [{ hpPct: 40, halfHpUsed: true }] }).allies[0], [pairId, name]);
      const moved = { hpPct: 40, hpDropUsed: true }, kept = { hpPct: 40, halfHpUsed: true };
      assert.deepEqual([await half('10287400000'), await half('10242400000'), await half('10242400000', '首次ＨＰ減半時閃避率提升２'), await half('10111000000', '首次ＨＰ６０％時ＨＰ回復4')], [moved, moved, kept, kept]);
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
      // 四個頁面的幸運技能選單：存檔選的技能是選取狀態，專屬的排在第一組
      const slot = (pairId, lucky) => ({ pairId, level: 200, moveLevel: 5, sa: 0, ex6: true, exRole: false, potential: 0, lucky, gearPct: 0, gearSyncPct: 0, grid: [], extra: {}, moves: [] });
      await p.evaluate((team) => {
        localStorage.setItem('gym5-calc-v1', JSON.stringify({ team }));
        localStorage.setItem('gym5-calc-teams-v1', JSON.stringify([{ id: 't', name: '測試', team }]));
        localStorage.setItem('gym5-sim-v2', JSON.stringify({ team, isSample: false, tab: 'team' }));
      }, [slot('10356000000', 'arcLucky17087303'), slot('10090000000', 'haste'), slot('10000100000', '')]);
      for (const file of ['index', 'teams', 'gear', 'simulator']) {
        await go(file);
        if (file === 'index') await p.evaluate(() => { S.open.ally = 0; S.det['ally:0:build'] = true; render(); });
        if (file === 'gear') {
          await click('詳細');
          await p.locator('summary', { hasText: '培養' }).click();
        }
        const menu = p.locator('select', { has: p.locator('option[value="superPowered3"]') }).first();
        await menu.waitFor({ state: 'attached' });
        assert.deepEqual(await menu.evaluate((s) => [s.value, s.querySelector('optgroup').label, s.querySelectorAll('optgroup').length]), ['arcLucky17087303', '專屬', 5], file);
      }
      await p.evaluate(() => localStorage.clear());
      // 消耗次數的「剩下一半以下時」：開場可以整場關掉；首次的仍是「開場前已觸發」
      await go('index');
      if (width < 960) await click('我方隊伍');
      const open = (pairId, name) => p.evaluate(([pairId, name]) => {
        adopt(shape({ team: [{ pairId, grid: PAIRS[pairId].grid.filter((c) => c.name === name).map((c) => c.cell) }], allies: [{ hpPct: 40 }] }));
        S.open.ally = 0;
        render();
      }, [pairId, name]);
      await open('10111000000', '首次ＨＰ６０％時ＨＰ回復4');
      assert.equal(await p.getByText('開場前已觸發「首次ＨＰ６０％時ＨＰ回復4」').count(), 1);
      await open('10287400000');
      assert.equal(await p.getByText('被動發動後').count(), 1);
      await p.getByText('不要發動「太晶化的甲殼」').click();
      assert.deepEqual(await p.evaluate(() => S.allies[0]), { hpPct: 40, hpDropUsed: true });
      assert.equal(await p.getByText('被動發動後').count(), 0);
      await open('10015900000');
      assert.match(await p.getByText('被動發動後').textContent(), /，下次物理招式威力增強 \+2 階$/);
      assert.deepEqual(errors, []);
      await p.context().close();
      console.log(width + 'px workflow passed');
    }
  } finally {
    await browser.close();
  }
})();
