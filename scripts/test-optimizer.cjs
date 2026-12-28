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
      for (const mode of ['最佳石盤', '石盤收益', '幸運技能', '培養收益', '最佳排軸']) {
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

      // 最佳石盤：遊戲裡選得出來，套用後就是列出來的傷害，可以復原
      await p.evaluate(() => {
        undoable('top', '', () => swapAll(shape(EXAMPLE)));
        S.round = 7; S.team[1].grid = []; optimizerSlot = 1; render();
      });
      const findBest = async () => {
        await box.getByRole('button', { name: '最佳石盤', exact: true }).click();
        await box.locator('.opt-best').waitFor();
        return box.locator('.opt-best').innerText();
      };
      const board = () => p.evaluate(() => {
        const t = S.team[1], pair = PAIRS[t.pairId], cells = pair.grid.filter(c => t.grid.includes(c.cell));
        return { ...CalculatorOptimizer.gridFaults(t, pair, gridBudget(t)), n: cells.length, energy: cells.reduce((sum, c) => sum + c.energy, 0), total: runPlan(S).total };
      });
      const empty = await p.evaluate(() => pack()), before = await board();
      const text = await findBest();
      assert.equal(await p.evaluate(() => pack()), empty);
      assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), width);
      await box.locator('.opt-best').getByText('套用').click();
      const after = await board();
      assert.deepEqual([after.over, after.apart, after.locked], [0, 0, 0]);
      assert.ok(after.total > before.total * 1.1);
      const shown = n => n.toLocaleString('en-US');
      for (const part of ['總傷害 ' + shown(after.total), '比目前 +' + shown(after.total - before.total), `能量 ${after.energy}/70・${after.n} 格`, `加入 ${after.n} 格`]) assert.ok(text.includes(part), part);
      assert.match(await findBest(), /目前的就是最好的/);
      await click('↶ 復原');
      assert.equal(await p.evaluate(() => pack()), empty);

      // 保留選好的格子：勾了就一定留著，傷害少一些；勾選框的焦點不會跑掉
      const wanted = await p.evaluate(() => {
        const t = S.team[1], pair = PAIRS[t.pairId], rows = [...CalculatorOptimizer.grid(t, pair, 70)].filter(r => /混亂無效|解除異常狀態/.test(r.label));
        t.grid = [...new Set(rows.flatMap(r => r.patch.grid))];
        render();
        return t.grid;
      });
      assert.ok(wanted.length > 3);
      await findBest();
      await box.getByRole('checkbox').press('Space');
      await p.waitForFunction(() => /已試算 \d+ 組。$/.test(document.querySelector('.optimizer [role=status]').textContent));
      assert.equal(await p.evaluate(() => document.activeElement.dataset.fk), 'opt:keep');
      await box.locator('.opt-best').getByText('套用').click();
      const kept = await board();
      assert.deepEqual([kept.over, kept.apart, kept.locked], [0, 0, 0]);
      assert.ok(kept.total > before.total && kept.total < after.total);
      assert.ok(await p.evaluate(ids => ids.every(id => S.team[1].grid.includes(id)), wanted));

      // 全選：說明哪裡不合規則；要全部保留就排不出來
      await p.evaluate(() => { const t = S.team[1]; t.grid = PAIRS[t.pairId].grid.map(c => c.cell); render(); });
      const over = (await board()).over;
      assert.match(await findBest(), new RegExp(`選不出來：超出 ${over} 點能量。[^]*沒辦法全部保留`));
      await box.getByRole('checkbox').uncheck();
      await box.locator('.opt-best .opt-row').waitFor();
      assert.match(await box.locator('.opt-best').innerText(), /比目前 [−-][\d,]+/);
      await box.locator('.opt-best').getByText('套用').click();
      assert.equal((await board()).total, after.total);
      // 能量用完了，石盤收益不再列出加不進去的格子
      await run('石盤收益');
      const listed = await box.locator('.opt-row strong').allInnerTexts(), left = 70 - (await board()).energy;
      assert.ok(left < 2 && listed.length > 0 && listed.every(t => t.startsWith('移除')));

      // 對手都倒下之後扣血不會再多，比溢出前的傷害
      await p.evaluate(() => { S.round = 3; S.team[1].grid = EXAMPLE.team[1].grid; render(); });
      assert.match(await findBest(), /總傷害 11,088,000\s+比目前 0（0\.0%），扣血已經到頂；溢出傷害多 [\d,]+/);

      // 石盤收益：加入的每一列都接得到中心、不超過預算
      await p.evaluate(() => { S.round = 7; S.team[1].grid = []; render(); });
      await run('石盤收益');
      assert.match(await box.innerText(), /（連同第 \d+/);
      await box.locator('.opt-row', { hasText: '連同第' }).first().getByText('套用').click();
      const single = await board();
      assert.deepEqual([single.over, single.apart, single.locked], [0, 0, 0]);
      assert.ok(single.n > 1);
      assert.deepEqual(errors, []);
      await p.context().close();
      console.log(width + 'px optimizer passed');
    }
  } finally { await browser.close(); }
})();
