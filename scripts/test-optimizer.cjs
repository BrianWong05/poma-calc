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
      assert.equal(await box.locator('.opt-row').count(), 1);   // 「弱」樣樣比不上「強」，不用試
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
      assert.match(await findBest(), /建議保留目前的配置/);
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
      // 移除一格時，會斷開的格子一起移除：套用後的石盤在遊戲裡選得出來，傷害和列出來的一樣
      const taken = box.locator('.opt-row', { hasText: '連同第' }).first(), takenText = await taken.innerText(), whole = await board();
      await taken.getByText('套用').click();
      const rest = await board();
      assert.deepEqual([rest.over, rest.apart, rest.locked], [0, 0, 0]);
      assert.equal(whole.n - rest.n, takenText.match(/連同第 ([\d、]+) 格/)[1].split('、').length + 1);
      assert.ok(takenText.includes(`總傷害 ${shown(rest.total)}・`) && takenText.includes(`能量 ${whole.energy - rest.energy}・這 ${whole.n - rest.n} 格貢獻`), takenText);
      await click('↶ 復原');

      // 對手都倒下之後扣血不會再多，比溢出前的傷害
      await p.evaluate(() => { S.round = 3; S.team[1].grid = EXAMPLE.team[1].grid; render(); });
      assert.match(await findBest(), /總傷害 11,088,000\s+比目前 0（0\.0%），扣血已經到頂；溢出傷害多 [\d,]+/);

      // 分析目標：預設是實際扣血，已經到頂時提示改選；改選後比得出差別，套用後就是列出來的數字
      const goal = box.getByRole('combobox', { name: '分析目標' }), result = box.locator('.opt-results');
      assert.equal(await goal.inputValue(), 'dealt');
      assert.match(await box.innerText(), /對手已經全部倒下[^]*改成「溢出前傷害」/);
      await run('幸運技能');
      assert.match(await result.innerText(), /目前總傷害 11,088,000\s+試算過的配置都沒有比目前好/);
      const measured = kind => p.evaluate(kind => CalculatorOptimizer.measure(kind, runPlan(S), o => runPlan(S, o)).value, kind);
      for (const [kind, name, mode] of [['raw', '溢出前傷害', '石盤收益'], ['move:1:m6244', '「剛強破壞之十字劈」的傷害', '最佳排軸']]) {
        await goal.selectOption(kind);
        assert.equal(await result.innerText(), '');
        await run(mode);
        const row = await box.locator('.opt-row').first().innerText(), value = Number(row.match(/傷害 ([\d,]+)・差值 \+/)[1].replaceAll(',', ''));
        assert.ok(row.includes(name + ' ' + shown(value)), row);
        assert.ok(value > await measured(kind));
        await box.locator('.opt-row').first().getByText('套用').click();
        assert.equal(await measured(kind), value);
        assert.equal(await goal.inputValue(), kind);
        await click('↶ 復原');
      }
      // 對手提早倒下，後面的行動也照樣算
      await p.evaluate(() => { S.round = 1; render(); });
      await goal.selectOption('raw');
      await run('石盤收益');
      assert.match(await result.innerText(), /^目前溢出前傷害 16,865,534/);
      await p.evaluate(() => { S.round = 3; render(); });
      await goal.selectOption('fewest');
      assert.match(await findBest(), /12 筆行動打倒全部對手\s+和目前一樣，溢出前傷害 \+[\d,]+/);
      // 取消 6★EX 之後拍組招式放不出來：不算擊倒，排在打得倒的後面；套用之後說明是哪一筆
      await run('培養收益');
      assert.match(await box.locator('.opt-row').last().innerText(), /取消 6★EX\s+有行動放不出來，不算擊倒・目前的配置打得倒[^]*拍組倒數/);
      assert.doesNotMatch(await box.innerText(), /筆放不出來/);
      await box.locator('.opt-row', { hasText: '取消 6★EX' }).getByText('套用').click();
      assert.match(await box.innerText(), /目前第 11 筆放不出來/);
      await run('培養收益');
      assert.match(await result.innerText(), /^目前有行動放不出來，不算擊倒\s+試算過最好的：\d+ 筆行動打倒全部對手/);
      // 讓拍組招式放得出來的格子排第一；都放不出來、扣血也一樣的，照溢出前傷害排，並寫出差多少
      await run('石盤收益');
      const tied = await box.locator('.opt-row').allInnerTexts();
      assert.match(tied[0], /計數加速1\s+12 筆行動打倒全部對手・目前的配置有行動放不出來/);
      const spares = tied.flatMap(t => t.match(/扣血一樣，溢出前傷害 ([+-][\d,]+)/)?.[1].replaceAll(',', '') ?? []).map(Number);
      assert.ok(spares[0] > 0 && spares.at(-1) < 0 && spares.every((n, i) => !i || n <= spares[i - 1]), spares.join());
      await click('↶ 復原');
      // 擊倒成功率也一樣：套用之後是 0%
      await goal.selectOption('chance');
      await run('培養收益');
      assert.match(await result.innerText(), /^目前擊倒成功率 100%/);
      assert.match(await box.locator('.opt-row', { hasText: '取消 6★EX' }).innerText(), /擊倒成功率 0%・差值 -100 個百分點[^]*拍組倒數/);
      assert.doesNotMatch(await box.innerText(), /筆放不出來/);
      await box.locator('.opt-row', { hasText: '取消 6★EX' }).getByText('套用').click();
      assert.match(await box.innerText(), /目前第 11 筆放不出來/);
      await run('培養收益');
      assert.match(await result.innerText(), /^目前擊倒成功率 0%/);
      await click('↶ 復原');
      // 每次都贏的石盤不只一個時，要選傷害留最多的
      await p.evaluate(() => { S.team[1].grid = []; render(); });
      assert.match(await findBest(), /^擊倒成功率 100%/);
      await box.locator('.opt-best').getByText('套用').click();
      const spare = await measured('raw');
      await p.evaluate(() => { S.team[1].grid = []; render(); });
      await goal.selectOption('raw');
      await findBest();
      await box.locator('.opt-best').getByText('套用').click();
      assert.ok(spare > .99 * await measured('raw'));
      // 模擬 20 次看起來比較好，照 100 次算沒有比較好：不推薦
      await goal.selectOption('chance');
      await p.evaluate(() => {
        const O = CalculatorOptimizer;
        window.realMeasuring = O.measuring;
        O.measuring = function* (kind, R, rerun, trials) { return { ...O.measure(kind, R, rerun, 1), rank: [trials ? -R.units[1].slot.grid.length : 0] }; };
      });
      assert.match(await findBest(), /^找不到更好的石盤/);
      await p.evaluate(() => { CalculatorOptimizer.measuring = window.realMeasuring; });
      // 那一招不在行動裡了，或對手打不倒：回到實際扣血
      await goal.selectOption('move:1:m6244');
      await p.evaluate(() => { window.kept = S.actions; S.actions = S.actions.filter(a => a.key !== 'm6244'); render(); });
      assert.equal(await goal.inputValue(), 'dealt');
      await p.evaluate(() => { S.actions = window.kept; render(); });
      assert.equal(await goal.inputValue(), 'move:1:m6244');
      await goal.selectOption('chance');
      await p.evaluate(() => { S.mode = 'challenge'; render(); });
      assert.equal(await goal.inputValue(), 'dealt');
      assert.deepEqual(await goal.locator('> option').allInnerTexts(), ['實際扣血（道館對戰）', '溢出前傷害（測試輸出上限）']);
      await p.evaluate(() => { undoable('top', '', () => swapAll(shape(EXAMPLE))); render(); });
      assert.equal(await goal.inputValue(), 'chance');
      await goal.selectOption('dealt');

      // 石盤收益：加入的每一列都接得到中心、不超過預算
      await p.evaluate(() => { S.round = 7; S.team[1].grid = []; render(); });
      await run('石盤收益');
      assert.match(await box.innerText(), /（連同第 \d+/);
      await box.locator('.opt-row', { hasText: '連同第' }).first().getByText('套用').click();
      const single = await board();
      assert.deepEqual([single.over, single.apart, single.locked], [0, 0, 0]);
      assert.ok(single.n > 1);

      // 能量預算調低就照調低的算；剛打完數字就按「套用」，照新的數字再算一次，不套用舊的結果
      await p.evaluate(() => { S.team[1].grid = []; render(); });
      assert.match(await findBest(), /能量 (69|70)\/70/);
      await p.evaluate(() => { S.team[1].gridBudget = 60; renderTyped(); document.querySelector('.opt-best .btn').click(); });
      await box.locator('.opt-best').getByText('/60・').waitFor();
      assert.deepEqual(await p.evaluate(() => S.team[1].grid), []);
      await box.locator('.opt-best').getByText('套用').click();
      const low = await board();
      assert.ok(low.over === 0 && low.energy > 50 && low.energy <= 60);
      await p.evaluate(() => { delete S.team[1].gridBudget; S.team[1].grid = []; render(); });
      await run('石盤收益');
      await p.evaluate(() => { S.team[1].gridBudget = 60; renderTyped(); document.querySelector('.opt-list .btn').click(); });
      await box.locator('.opt-row').first().waitFor();
      assert.deepEqual(await p.evaluate(() => S.team[1].grid), []);
      await p.evaluate(() => { delete S.team[1].gridBudget; render(); });

      // 算到一半換拍組，舊的結果不會出現；按了停止就停
      await p.evaluate(() => {
        document.querySelector('[data-fk="opt:best"]').click();
        const picker = document.querySelector('.optimizer select');
        picker.value = 0;
        picker.dispatchEvent(new Event('change'));
      });
      await p.waitForTimeout(1500);
      assert.equal(await box.locator('.opt-best').count(), 0);
      assert.match(await box.locator('[role=status]').innerText(), /^選擇項目/);
      await p.evaluate(() => {
        document.querySelector('[data-fk="opt:best"]').click();
        [...document.querySelectorAll('.optimizer button')].find(b => b.textContent === '停止搜尋').click();
      });
      await box.getByText('已停止，還沒有結果。').waitFor();
      assert.equal(await box.locator('.opt-best').count(), 0);

      // 行動很多時，模擬 100 次要一段時間：一組還沒算完也停得下來
      const plan = await p.evaluate(() => pack());
      await p.evaluate(() => {
        undoable('top', '', () => swapAll(shape({ ...EXAMPLE, actions: Array.from({ length: 5 }, () => EXAMPLE.actions.map(a => ({ ...a }))).flat() })));
        optimizerSlot = 1; optimizerGoal = 'chance'; render();
      });
      const press = name => p.evaluate(name => [...document.querySelectorAll('.optimizer button')].find(b => b.textContent === name).click(), name);
      await p.evaluate(() => { const real = M.run; window.battles = 0; M.run = (...args) => { battles++; return real(...args); }; });
      for (const mode of ['幸運技能', '最佳石盤']) {
        await p.evaluate(mode => {
          const button = name => [...document.querySelectorAll('.optimizer button')].find(b => b.textContent === name);
          battles = 0;
          button(mode).click();
          button('停止搜尋').click();
          // 按下停止時正在算的那一段：16 毫秒，不是整整 100 次
          window.tried = battles;
        }, mode);
        if (mode === '幸運技能') assert.ok(await p.evaluate(() => tried > 0 && tried < 90), String(await p.evaluate(() => tried)));
        await box.getByText('已停止，還沒有結果。').waitFor();
        assert.deepEqual([await result.innerText(), await box.getByRole('button', { name: '停止搜尋' }).count()], ['', 0]);
      }
      // 切到別的分頁時，瀏覽器會把計時器拖得很慢：不靠它也算得完
      await p.evaluate(() => {
        Object.defineProperty(document, 'hidden', { value: true, configurable: true });
        window.realTimeout = setTimeout;
        window.setTimeout = () => 0;
        [...document.querySelectorAll('.optimizer button')].find(b => b.textContent === '培養收益').click();
      });
      await box.locator('.opt-row').first().waitFor();
      await p.evaluate(() => { delete document.hidden; window.setTimeout = realTimeout; });
      // 算到一半換目標再算一次：只有新的結果，舊的不會再寫進來
      await press('幸運技能');
      await box.getByText(/^已試算 \d+ 組…$/).waitFor();
      await goal.selectOption('raw');
      await run('培養收益');
      const latest = await result.innerText(), said = await box.locator('[role=status]').innerText();
      assert.match(latest, /^目前溢出前傷害/);
      await p.waitForTimeout(500);
      assert.deepEqual([await result.innerText(), await box.locator('[role=status]').innerText()], [latest, said]);
      // 算完一些才停：列出算好的
      await goal.selectOption('chance');
      await press('幸運技能');
      await box.getByText(/^已試算 [2-9] 組…$/).waitFor();
      await press('停止搜尋');
      await box.getByText(/^已停止，僅列部分結果。/).waitFor();
      const partly = Number((await box.locator('[role=status]').innerText()).match(/已試算 (\d+) 組/)[1]);
      assert.equal(await box.locator('.opt-row').count(), partly);
      await goal.selectOption('dealt');
      await p.evaluate(() => { optimizerSlot = 0; });   // 上面換到的那一組
      await click('↶ 復原');
      assert.equal(await p.evaluate(() => pack()), plan);

      // 有剩能量也有格子可以加時才提示；學院拍組的格子全選了，沒有別的可以加
      await p.evaluate(() => { S.team[0].grid = []; render(); });
      assert.match(await findBest(), /還有 \d+ 點能量，可以自己選其他格子/);
      const solo = (id, grid, moves) => p.evaluate(([id, find, moves]) => {
        const pair = PAIRS[id], slot = { ...blankSlot(id), moveLevel: 5, grid: [] };
        if (find) slot.grid = [...CalculatorOptimizer.grid(slot, pair, 70)].find(r => r.label.includes(find)).patch.grid;
        S.round = 7; S.team = [null, slot, null]; optimizerSlot = 1;
        const attack = M.actionsOf(runPlan({ ...S, actions: [] }).units[1]).find(o => o.attack).key;
        S.actions = moves.map((key, i) => ({ id: i + 1, slot: 1, key: key || attack, target: 'center' }));
        render();
      }, [id, grid, moves]);
      await solo('10242410001', '', ['']);
      const academy = await findBest();
      assert.match(academy, /・126 格/);
      assert.doesNotMatch(academy, /可以自己選其他格子/);

      // 美極套裝大吾：變了型態才有精神突進，先用別招代替的不算擊倒；換成照選的招式都放得出來的順序就算
      await solo('10090100000', '', ['m354', 'm10901']);
      await p.evaluate(() => { S.round = 1; S.foes = { left: { present: false }, center: { hpPct: .1 }, right: { present: false } }; render(); });
      await goal.selectOption('fewest');
      assert.match(await box.innerText(), /目前第 1、2 筆放不出來/);
      await run('最佳排軸');
      assert.match(await result.innerText(), /^目前有行動放不出來，不算擊倒\s+試算過最好的：2 筆行動打倒全部對手\s+2 → 1\s+2 筆行動打倒全部對手・目前的配置有行動放不出來/);
      await box.locator('.opt-row').first().getByText('套用').click();
      assert.doesNotMatch(await box.innerText(), /筆放不出來/);
      assert.deepEqual(await p.evaluate(() => runPlan(S).steps.map(s => [s.action.key, s.opt.key, s.lost])), [['m10901', 'm10901', null], ['m354', 'm354', null]]);
      // 換了順序就要用別招代替的，還是不列
      await box.getByRole('button', { name: '最佳排軸', exact: true }).click();
      await box.getByText('沒有可比較的其他排軸').waitFor();
      // 換了順序多一筆放不出來的：列出來的那一組要說是哪一招
      const keys = list => p.evaluate(list => { S.actions = list.map((key, i) => ({ id: i + 1, slot: 1, key, target: 'center' })); render(); }, list);
      await keys(['m223', 'm354', 'm10901']);
      await run('最佳排軸');
      assert.match(await box.locator('.opt-row').first().innerText(), /1 → 3 → 2\s+有行動放不出來，不算擊倒・放不出來的行動多 1 筆\s+[^]*這時沒有「試試看吧！」可以用/);
      // 對手倒下之後才放不出來的，不用調整
      await keys(['m10901', 'm354', 'm223']);
      assert.doesNotMatch(await box.innerText(), /筆放不出來/);
      await goal.selectOption('chance');
      assert.match(await box.innerText(), /目前第 3 筆放不出來。/);
      // 沒選招式的行動照目前算的那一招比：會悄悄換成別招的順序不列
      await keys(['', '']);
      assert.deepEqual(await p.evaluate(() => runPlan(S).steps.map(s => s.opt.key)), ['m10901', 'm354']);
      await box.getByRole('button', { name: '最佳排軸', exact: true }).click();
      await box.getByText('沒有可比較的其他排軸').waitFor();
      await goal.selectOption('dealt');
      await p.evaluate(() => { S.foes = {}; });

      // 招式不會變的拍組，沒選招式的、用別招代替的行動都可以換順序
      await solo('10250800000', '', ['m223']);
      await keys(['', 'm8221', 'm354']);
      await run('最佳排軸');
      assert.equal(await box.locator('.opt-row').count(), 5);

      // 狙射樹梟：拿掉倒數加速傷害更高，但第 8 筆的拍組招式就放不出來，所以要留著
      await solo('10290000000', '首次上場時計數加速１', [...Array(7).fill(''), 'sync']);
      const warnings = () => p.evaluate(() => runPlan(S).steps.flatMap(s => s.warn)), cut = await board();
      assert.deepEqual(await warnings(), []);
      assert.doesNotMatch(await findBest(), /多出的問題/);
      await box.locator('.opt-best').getByText('套用').click();
      assert.deepEqual(await warnings(), []);
      const working = (await board()).total;
      assert.ok(working > cut.total * 1.3);
      // 本來就放不出來的不算新問題，照樣只比傷害
      await solo('10290000000', '', [...Array(7).fill(''), 'sync']);
      assert.equal((await warnings()).length, 1);
      assert.doesNotMatch(await findBest(), /多出的問題/);
      await box.locator('.opt-best').getByText('套用').click();
      assert.ok((await board()).total > working);
      await solo('10290000000', '首次上場時計數加速１', [...Array(7).fill(''), 'sync']);
      await findBest();
      await box.locator('.opt-best').getByText('套用').click();
      // 保留之後沒有更好的，要說明搜尋有保留格子的限制
      await findBest();
      await box.getByRole('checkbox').check();
      await box.getByText('保留目前的格子後，這次搜尋沒有找到更好的組合。').waitFor();
      await box.getByRole('checkbox').uncheck();
      await box.getByText('建議保留目前的配置').waitFor();
      // 目前的石盤不合規則，換成合規則的一定會少掉倒數加速：說明會多出什麼問題
      await p.evaluate(() => { S.team[1].moveLevel = 1; render(); });
      assert.match(await findBest(), /格的招式等級不夠。[^]*套用後會多出的問題：第 8 筆・拍組倒數還剩 1/);
      // 擲骰時說明只看這一次；沒有傷害就沒得比
      assert.doesNotMatch(await box.locator('[role=status]').innerText(), /擲骰/);
      await p.evaluate(() => { S.config.chanceAssume = 'roll'; render(); });
      await findBest();
      assert.match(await box.locator('[role=status]').innerText(), /照這一次擲出的結果找的/);
      await p.evaluate(() => { S.actions = []; render(); });
      assert.match(await findBest(), /沒有造成傷害，沒有東西可以比較/);

      // 琴音＆水伊布：20 次初篩選了命中率，100 次複算應保留換格前的威力格。
      await p.evaluate(() => {
        const pairId = '10002000001', grid = [0, 2, 3, 5, 6, 7, 8, 9, 10, 11, 13, 16, 17, 18, 35, 41, 42, 45, 47, 48, 52]
          .map(i => PAIRS[pairId].grid[i].cell);
        Object.assign(S, shape({ leader: 'brock', round: 1, rules: [],
          team: [null, { pairId, grid, extra: { spa: 210 }, ex6: false, exRole: false }, null],
          foes: { left: { present: false }, right: { present: false }, center: { hpPct: 1 } },
          actions: [{ slot: 1, key: 'm330', seed: 0, target: 'center' }] }));
        keepGrid = true;
        render();
      });
      await goal.selectOption('chance');
      assert.match(await findBest(), /^擊倒成功率 31%/);
      await box.locator('.opt-best').getByText('套用').click();
      assert.equal(await measured('chance'), .31);
      // 同分盤不能擠走第九名的威力格，評分不同的盤也不能擠走前五名的命中率格。
      for (const [budget, spa, seed, hp, percent, fixed] of [
        [68, 226, 12, 1, 29, [0, 3, 5, 6, 7, 9, 11, 12, 13, 14, 15, 16, 18, 21, 23, 32, 35, 41, 42, 43, 45, 47, 48, 52]],
        [66, 310, 109, 1, 100, [0, 1, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 18, 21, 23, 24, 27, 32, 41, 43, 45, 48]],
        [70, 210, 0, .7, 90, [0, 2, 3, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 32, 35, 41, 42, 43, 45, 47, 52]],
      ]) {
        await p.evaluate(({ budget, spa, seed, hp, fixed }) => {
          const t = S.team[1];
          t.grid = fixed.map(i => PAIRS[t.pairId].grid[i].cell);
          t.gridBudget = budget;
          t.extra.spa = spa;
          S.actions[0].seed = seed;
          S.foes.center.hpPct = hp;
          render();
        }, { budget, spa, seed, hp, fixed });
        assert.ok((await findBest()).startsWith(`擊倒成功率 ${percent}%`));
        await box.locator('.opt-best').getByText('套用').click();
        assert.equal(await measured('chance'), percent / 100);
      }
      assert.deepEqual(errors, []);
      await p.context().close();
      console.log(width + 'px optimizer passed');
    }
  } finally { await browser.close(); }
})();
