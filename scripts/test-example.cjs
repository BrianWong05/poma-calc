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
      const loaded = await p.evaluate(() => noIds(S));
      // 三組都有行動，每一筆都能用、沒有警告，攻擊都有傷害；石盤和中心連著，沒有超過能量上限；幸運技能是那一組能用的
      assert.deepEqual(await p.evaluate(() => {
        const R = runPlan(S);
        return {
          slots: [...new Set(S.actions.map(a => a.slot))].sort(),
          problems: R.steps.filter((s, i) => s.opt?.key !== S.actions[i].key || s.warn.length || s.opt.attack && !s.dmg).map(s => [s.opt?.name, s.warn]),
          grids: S.team.map(t => {
            const cells = PAIRS[t.pairId].grid.filter(c => t.grid.includes(c.cell)), linked = [{ x: 0, z: 0 }];
            for (const at of linked) linked.push(...cells.filter(c => !linked.includes(c) && Math.max(Math.abs(c.x - at.x), Math.abs(c.z - at.z), Math.abs(c.x + c.z - at.x - at.z)) === 1));
            return [linked.length === cells.length + 1, cells.reduce((sum, c) => sum + c.energy, 0) <= gridBudget(t), !!luckyName(t, PAIRS[t.pairId])];
          }),
        };
      }), { slots: [0, 1, 2], problems: [], grids: Array(3).fill([true, true, true]) });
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
      // 改過範例的行動之後，再載入的還是原本的範例
      await p.evaluate(() => { S.actions[0].crit = '1'; S.actions[4].paused = true; render(); });
      await reset.click();
      await example.click();
      assert.equal(await p.evaluate(() => noIds(S)), loaded);
      await reset.click();
      assert.deepEqual(await p.evaluate(() => S.bench), {});
      assert.doesNotMatch(await p.locator('.notice', { hasText: '已全部重設' }).innerText(), /培養仍保留/);
      assert.equal(await example.count(), 1);
      // 單獨移除範例的一組會說「培養仍保留」：選回來還在，重新整理也停在行動計算
      await example.click();
      await p.reload();
      assert.ok(await p.locator('.act').first().isVisible());
      assert.ok(await p.evaluate(() => {
        const grid = S.team[1].grid.length;
        setPair(1, '');
        setPair(1, '10250800000');
        render();
        return grid > 0 && S.team[1].grid.length === grid;
      }));
      // 移除一組再全部重設，沒改過的範例培養也不留；全部手動移除的話，一樣可以再看範例
      await p.evaluate(() => { setPair(2, ''); render(); });
      await reset.click();
      assert.deepEqual(await p.evaluate(() => S.bench), {});
      await example.click();
      await p.evaluate(() => { for (const i of [0, 1, 2]) setPair(i, ''); S.actions = []; S.round = 7; render(); });
      assert.deepEqual([await p.evaluate(() => Object.keys(S.bench).length), await example.count()], [3, 1]);
      // 範例的培養改過就是自己的，會留著；有自己的培養時不再給範例，才不會換掉它
      await example.click();
      await p.evaluate(() => { S.team[1].potential = 1; render(); });
      await reset.click();
      assert.deepEqual(await p.evaluate(() => Object.keys(S.bench)), ['10250800000']);
      assert.equal(await example.count(), 0);
      // 第一次打開就帶著模擬器裡調過的隊伍：也不給範例
      for (const gearPct of [0, 17]) {
        await p.evaluate(gearPct => {
          localStorage.clear();
          localStorage.setItem(SIM_KEY, JSON.stringify({ leader: 'brock', round: 7, team: [null, { ...blankSlot('10250800000'), gearPct }, null] }));
        }, gearPct);
        await p.reload();
        assert.deepEqual([await p.evaluate(() => S.team[1].gearPct), await example.count()], [gearPct, gearPct ? 0 : 1]);
      }
      // 舊的對戰模擬器留下的計算設定，這一頁看不到也改不了的一律不用：計算器自己的存檔、模擬器的存檔都一樣。看得到的（機率、亂數、效果絕佳＋50%）照舊
      const total = () => p.evaluate(() => runPlan(S).total);
      await p.evaluate(() => { localStorage.clear(); localStorage.setItem(KEY, packOf({ ...shape(EXAMPLE), cheer: true })); });
      await p.reload();
      const plain = await total();
      for (const key of ['KEY', 'SIM_KEY']) {
        await p.evaluate(key => {
          const other = m => m.options ? m.options.find(([v]) => v !== m.def)[0] : m.bool ? !m.def : m.max;
          const config = { ...Object.fromEntries(E.CONFIG_META.map(m => [m.key, other(m)])), animOverrides: { '10250800000:8221': 9 }, chanceAssume: 'skip', randomAssume: 'skip', damageRoll: 'min', randomSeed: 5 };
          localStorage.clear();
          localStorage.setItem({ KEY, SIM_KEY }[key], JSON.stringify({ ...JSON.parse(packOf(shape(EXAMPLE))), cheer: true, config }));
        }, key);
        await p.reload();
        assert.deepEqual(await p.evaluate(() => [S.config, S.seMode]), [{ damageRoll: 'min', chanceAssume: 'skip', randomAssume: 'skip', randomSeed: 5 }, 'multiply'], key);
        if (key === 'KEY') assert.equal(await total(), plain);   // 模擬器的存檔不帶行動，總傷害不能比
      }
      // 存檔裡不認得、超出範圍的值換成能用的，舊的寫法換成現在的；能用的值照舊
      const burn = { ailment: 'burn', flinch: false, confusion: false, trap: false };
      assert.deepEqual(await p.evaluate(() => {
        const foes = { left: { status: 'burn' } }, G = gyms.forLeader('x'), region = M.REGIONS[0][1];
        const d = shape({
          mode: 'x', leader: 'x', round: 99, tickets: 9, rules: ['x', 'N', 'S'], team: [{ pairId: 'x' }, { pairId: '10250800000', grid: 'x' }],
          sparring: { stage: 'x' }, tower: { type: 'x', floor: 41 }, challenge: { weak: 'x', count: 2, def: 99999, spd: -5, rule: 'x' },
          foes, actions: [null, { slot: 3 }, { slot: 1, key: 'sync', foes }],
          field: { weather: 'rain', circlePhys: 2, circles: [null, { region: 'x', cat: 'phys' }, { region, cat: 'x' }, { region, cat: 'phys', level: 9 }] },
        });
        return {
          battle: [d.mode, d.leader === G.leaders[0].key, d.round === G.rounds.length, d.tickets, d.rules, d.sparring.stage, d.tower.type, d.tower.floor],
          challenge: d.challenge, team: d.team.map(t => t && [t.pairId, t.level, t.grid]), foes: d.foes.left, actions: d.actions,
          field: { ...d.field, circles: d.field.circles.map(c => [c.region === region, c.cat, c.level]) },
        };
      }), {
        battle: ['gym', true, true, 3, ['S', 'N'], 'hop', 'normal', 1],
        challenge: { weak: 'fighting', count: 1, def: 9999, spd: 1, rule: '', seRule: false, cheer: false },
        team: [null, ['10250800000', 200, []], null], foes: { ...burn, rebuff: {} }, actions: [{ slot: 1, key: 'sync', foes: { left: burn } }],
        field: { weather: 'rain', circles: [[true, 'phys', 3]] },
      });
      const good = { mode: 'tower', leader: 'misty', round: 2, tickets: 1, sparring: { stage: 'n' }, tower: { type: 'fire', floor: 40 }, challenge: { weak: 'ice', count: 3, def: 120, spd: 90, rule: 'F', seRule: true, cheer: true } };
      assert.deepEqual(await p.evaluate(good => {
        const d = shape(good);
        delete d.sparring.foes; delete d.tower.foes;
        return Object.fromEntries(Object.keys(good).map(k => [k, d[k]]));
      }, good), good);
      assert.deepEqual(errors, []);
      await p.context().close();
      console.log(width + 'px example passed');
    }
  } finally {
    await browser.close();
  }
})();
