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
      // 換拍組：行動卡和我方卡都說出要重選；再選一次現在顯示的招式就是選定它
      const phone = width < 960, fk = (key) => p.locator(`[data-fk="${key}"]`), tab = (name) => phone ? click(name) : null;
      const seed = (first) => p.evaluate((first) => {
        adopt(shape({ team: [{ pairId: first }, { pairId: '10012900000' }], actions: [{ slot: 0, key: 'm6244', target: 'center' }, { slot: 0, key: 'm6244', target: 'center' }] }));
        S.open.ally = 0;
        render();
      }, first);
      await seed('10015900000');
      await tab('我方隊伍');
      assert.equal(await p.getByText(/^有 2 筆行動選的招式這一組沒有/).count(), 1);
      await tab('行動計算');
      const lost = p.getByText(/這一組沒有「剛強破壞之十字劈」/);
      assert.equal(await lost.count(), 2);
      await p.locator('.act .action-trigger[aria-label^="第 1 筆・招式"]').click();
      await p.locator(':popover-open [aria-pressed="true"]').click();
      assert.equal(await lost.count(), 1);
      // 選的對手不在場：說出改打哪一隻；全部不在場時說出 0 的原因
      await p.evaluate(() => {
        adopt(shape({ team: [{ pairId: '10250800000' }], actions: [{ slot: 0, key: 'm' + PAIRS['10250800000'].moves.find((m) => m.name === '爆裂拳').id, target: 'center' }], foes: { center: { present: false } } }));
        render();
      });
      assert.equal(await p.getByText(/^中央 .+不在場，改打左 /).count(), 1);
      await p.evaluate(() => { for (const at of ['left', 'right']) S.foes[at].present = false; render(); });
      assert.equal(await p.getByText('傷害是 0（場上已經沒有對手）').count(), 1);
      // 打完數字後的第一下就有作用（按下和放開之間隔一下，和真的滑鼠、手指一樣），數字和那一下各是一步復原
      const press = async (target) => {
        await target.scrollIntoViewIfNeeded();
        const b = await target.boundingBox();
        await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
        await p.mouse.down();
        await p.waitForTimeout(60);
        await p.mouse.up();
      };
      await seed('10250800000');
      await tab('我方隊伍');
      const build = () => p.evaluate(() => { S.det['ally:0:build'] = true; render(); });   // 復原會把細節收起來
      await build();
      await fk('ally:0:level').fill('150');
      await press(fk('ally:0:ex6'));
      await p.waitForFunction(() => S.team[0].level === 150 && S.team[0].ex6 === false);
      await click('↶ 復原');
      assert.deepEqual(await p.evaluate(() => [S.team[0].level, S.team[0].ex6]), [150, true]);
      await click('↶ 復原');
      assert.equal(await p.evaluate(() => S.team[0].level), 200);
      // 那一下打開的視窗不會被重畫關掉，關起來之後數字才更新到畫面上
      await build();
      await fk('ally:0:level').fill('140');
      await press(p.locator('.pair-trigger').first());
      await p.waitForTimeout(100);
      assert.equal(await p.locator('.pair-dialog').isVisible(), true);
      // 搜尋的結果不用捲就看得到；窄的視窗篩選先收起來，寬的一直顯示
      const box = p.locator('.pair-dialog');
      await box.getByRole('searchbox').fill('小勝');
      assert.equal(await box.locator('.pair-tile:visible').first().evaluate((el) => el.getBoundingClientRect().bottom < innerHeight), true);
      assert.deepEqual([await box.locator('.pair-fold').isVisible(), await box.locator('.pair-filters').isVisible()], [phone, !phone]);
      if (phone) {
        await box.locator('.pair-fold').click();
        await box.locator('.pair-filters button').nth(1).click();
        assert.equal(await box.locator('.pair-fold').textContent(), '篩選（1）');
      }
      await click('關閉');
      await p.waitForFunction(() => !redrawDue);
      // 打開下一張我方卡，剛按的標題留在原處
      const head = fk('head:ally:1');
      await head.evaluate((el) => el.scrollIntoView({ block: 'center' }));
      const y = (await head.boundingBox()).y;
      await head.click();
      assert.ok(Math.abs((await head.boundingBox()).y - y) < 2);
      // 手機版三個分頁都看得到總傷害
      if (phone) for (const name of ['對手設定', '我方隊伍', '行動計算']) {
        await click(name);
        for (const at of [0, 1e6]) {
          await p.evaluate((top) => scrollTo(0, top), at);
          const b = await p.locator('.tally').boundingBox();
          assert.ok(b.y >= 0 && b.y + b.height <= 901, `${name} 的總傷害在畫面外`);
        }
      }
      assert.deepEqual(errors, []);
      await p.context().close();
      console.log(width + 'px workflow passed');
    }
  } finally {
    await browser.close();
  }
})();
