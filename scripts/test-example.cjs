// Run from the repository root with Playwright and Chrome installed.
// 第一次打開時的「看範例」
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
      const example = p.locator('[data-fk="example"]'), reset = p.locator('[data-fk="reset"]'), notice = p.locator('.notice', { hasText: '已載入範例隊伍' });
      const first = await p.evaluate(() => pack());
      await example.click();
      // 三組都有行動，每一筆都能用、沒有警告，攻擊都有傷害；石盤和中心連著，沒有超過能量上限
      assert.deepEqual(await p.evaluate(() => {
        const R = runPlan(S);
        return {
          slots: [...new Set(S.actions.map(a => a.slot))].sort(),
          problems: R.steps.filter((s, i) => s.opt?.key !== S.actions[i].key || s.warn.length || s.opt.attack && !s.dmg).map(s => [s.opt?.name, s.warn]),
          grids: S.team.map(t => {
            const cells = PAIRS[t.pairId].grid.filter(c => t.grid.includes(c.cell)), linked = [{ x: 0, z: 0 }];
            for (const at of linked) linked.push(...cells.filter(c => !linked.includes(c) && Math.max(Math.abs(c.x - at.x), Math.abs(c.z - at.z), Math.abs(c.x + c.z - at.x - at.z)) === 1));
            return [linked.length === cells.length + 1, cells.reduce((sum, c) => sum + c.energy, 0) <= gridBudget(t)];
          }),
        };
      }), { slots: [0, 1, 2], problems: [], grids: Array(3).fill([true, true]) });
      assert.ok(await p.locator('.act').first().isVisible());   // 手機直接切到行動計算
      assert.equal(await example.count(), 0);
      assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), width);
      await notice.getByRole('button', { name: '復原' }).click();
      assert.equal(await p.evaluate(() => pack()), first);
      // 改了東西就收起來；全部重設之後又有，範例的培養不會留在拍組選單裡
      await p.evaluate(() => { S.actions[0].crit = '1'; render(); });
      assert.equal(await example.count(), 0);
      await reset.click();
      await example.click();
      await reset.click();
      assert.deepEqual(await p.evaluate(() => S.bench), {});
      assert.equal(await example.count(), 1);
      // 範例的培養改過就是自己的，會留著；有自己的培養時不再給範例，才不會換掉它
      await example.click();
      await p.evaluate(() => { S.team[1].potential = 1; render(); });
      await reset.click();
      assert.deepEqual(await p.evaluate(() => Object.keys(S.bench)), ['10250800000']);
      assert.equal(await example.count(), 0);
      assert.deepEqual(errors, []);
      await p.context().close();
      console.log(width + 'px example passed');
    }
  } finally {
    await browser.close();
  }
})();
