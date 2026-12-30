// Run from the repository root with Playwright and Chrome installed.
// Uses isolated browser contexts, never the user's saved calculator data.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const width of [390, 1440]) {
      const phone = width < 960;
      const p = await browser.newPage({ viewport: { width, height: 900 }, hasTouch: phone });
      const errors = [];
      p.on('pageerror', (e) => {
        errors.push(e.message);
        console.log(e.message);
      });
      p.setDefaultTimeout(20000);
      await p.route('https://**/*', (r) => r.abort());
      const go = (file) => p.goto(pathToFileURL(file + '.html').href);
      const click = (name) => p.getByRole('button', { name, exact: true }).click();
      const fk = (key) => p.locator(`[data-fk="${key}"]`);
      const focused = () => p.evaluate(() => document.activeElement.dataset.fk || document.activeElement.id || document.activeElement.tagName);
      const focus = (key) => p.waitForFunction((key) => document.activeElement.dataset.fk === key, key);
      const settled = () => p.waitForFunction(() => !redrawDue);
      // 前一個欄位打完、重畫好了才開始打下一個
      const type = async (target, text) => {
        await target.focus();
        await settled();
        await target.fill(text);
      };
      // 手機用手指點；電腦按下和放開之間隔一下，和真的滑鼠一樣
      const press = async (target) => {
        await target.scrollIntoViewIfNeeded();
        if (phone) return target.tap();
        const b = await target.boundingBox();
        await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
        await p.mouse.down();
        await p.waitForTimeout(60);
        await p.mouse.up();
      };
      // 滑鼠停在石盤上，盤面捲到底之後換頁面捲；左右照樣只捲盤面，不會變成上一頁
      const wheel = async () => {
        const board = p.locator('.hexwrap').first();
        await board.evaluate((el) => { el.scrollIntoView(); el.scrollTop = el.scrollHeight; });
        const b = await board.boundingBox(), y = await p.evaluate(() => scrollY);
        await p.mouse.move(b.x + b.width / 2, b.y + 60);
        await p.mouse.wheel(0, 200);
        await p.waitForFunction((y) => scrollY > y, y);
        assert.equal(await board.evaluate((el) => getComputedStyle(el).overscrollBehaviorX), 'contain');
      };
      const slot = (pairId, more) => ({ pairId, level: 200, moveLevel: 5, sa: 0, ex6: true, exRole: false, potential: 0, lucky: '', gearPct: 0, gearSyncPct: 0, grid: [], extra: {}, moves: [], ...more });
      const team = [slot('10356000000'), slot('10090000000'), slot('10000100000')];

      // ── 我的隊伍：打完數字後的第一下就有作用 ──
      await go('index');
      await p.evaluate((team) => {
        localStorage.clear();
        localStorage.setItem('gym5-calc-v1', JSON.stringify({ team }));
        localStorage.setItem('gym5-calc-teams-v1', JSON.stringify([{ id: 'a', name: '甲', team }, { id: 'b', name: '乙', team }]));
      }, team);
      await go('teams');
      const saved = (want) => p.waitForFunction((want) => {
        const t = JSON.parse(localStorage.getItem('gym5-calc-teams-v1')).find((x) => x.id === 'a');
        return Object.entries(want).every(([k, v]) => (k === 'name' ? t.name : t.team[0][k]) === v);
      }, want);
      const level = fk('ed:0:level');
      await fk('det:ed:0:build').click();
      await type(level, '150');
      await press(fk('ed:0:ex6'));
      await saved({ level: 150, ex6: false });
      await type(level, '145');
      await press(fk('det:ed:0:grid'));
      await settled();
      await wheel();
      await type(fk('ed:0:budget'), '64');
      await press(fk('ed:0:budget:+'));
      await saved({ level: 145, gridBudget: 66 });
      await type(level, '140');
      await press(p.locator('.pair-trigger').first());
      await saved({ level: 140 });
      assert.equal(await p.locator('.pair-dialog').first().isVisible(), true);
      await p.waitForTimeout(400);
      assert.equal(await p.locator('.pair-dialog').first().isVisible(), true);
      await click('關閉');
      // Tab、Shift+Tab 照樣走到下一格、上一格
      await type(level, '135');
      await p.keyboard.press('Tab');
      await focus('ed:0:potential');
      await type(level, '130');
      await p.keyboard.press('Shift+Tab');
      await p.waitForTimeout(100);
      assert.match(await focused(), /^ed-(move|awakening)-level-0-\d$/);
      // 重畫之後接著打字：數字欄是換掉整個數字，名稱欄接在原來的位置
      await type(fk('ed:0:ex:atk'), '11');
      await p.keyboard.press('Tab');
      await settled();
      await p.keyboard.type('7');
      await p.keyboard.press('Enter');
      await p.waitForFunction(() => teams[0].team[0].extra.spa === 7 && !redrawDue);
      await type(level, '128');
      await fk('ed:name').evaluate((el) => { el.focus(); el.setSelectionRange(1, 1); });
      await settled();
      await p.keyboard.type('隊');
      assert.equal(await fk('ed:name').inputValue(), '甲隊');
      await p.keyboard.press('Enter');
      await settled();
      await type(fk('team:paste'), 'AC');
      await type(level, '127');
      await fk('team:paste').evaluate((el) => { el.focus(); el.setSelectionRange(1, 1); });
      await settled();
      await p.keyboard.type('B');
      assert.equal(await fk('team:paste').inputValue(), 'ABC');
      await type(fk('team:paste'), '');
      // Safari 拖曳按鈕裡的圖片時只有 dragend，沒有 pointerup
      await type(level, '126');
      await fk('ed:0:ex6').evaluate((el) => el.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })));
      await level.blur();
      await p.waitForTimeout(50);
      assert.equal(await p.evaluate(() => redrawDue), true);
      await fk('ed:0:ex6').evaluate((el) => el.dispatchEvent(new DragEvent('dragend', { bubbles: true })));
      await settled();
      // 隊伍名稱也一樣；代碼開著的時候，打完數字直接按「複製」，複製的是新的數字
      await type(fk('ed:name'), '新名');
      await press(fk('ed:export'));
      await fk('ed:copy').waitFor();
      await saved({ name: '新名' });
      await p.evaluate(() => Object.defineProperty(navigator, 'clipboard', { value: { writeText: async (code) => { window.copied = code; } } }));
      await type(level, '120');
      await press(fk('ed:copy'));
      await p.getByRole('button', { name: '已複製' }).waitFor();
      assert.equal(await p.evaluate(() => T.parseImport(copied, PAIRS).team[0].level), 120);
      // 「復原」只退回提示說的那一隊，剛打的數字留著。名稱是很長的英文時，提示會換行，不會超出畫面
      await fk('pick:b').click();
      await p.evaluate(() => { teams.find((x) => x.id === 'b').name = 'W'.repeat(40); edit(); });
      await fk('ed:del').click();
      assert.ok(await p.locator('.notice', { has: fk('undo') }).evaluate((el) => el.scrollWidth <= el.clientWidth));
      await type(level, '110');
      await press(fk('undo'));
      await p.waitForFunction(() => teams.length === 2);
      await saved({ level: 110 });
      assert.deepEqual(await p.evaluate(() => [teams.map((x) => x.id), U.sel, U.done]), [['a', 'b'], 'b', null]);
      await fk('pick:a').click();
      await fk('ed:update').click();
      await saved({ level: 200, ex6: true });
      await type(level, '190');
      await press(fk('undo'));
      await saved({ level: 110, ex6: false });
      // 清除石盤、改用手動加成：就地復原，只放回那一項，剛打的數字留著；換到別隊看不到這一隊的提示
      const slot0 = () => p.evaluate(() => JSON.parse(localStorage.getItem('gym5-calc-teams-v1')).find((x) => x.id === 'a').team[0]);
      const note = p.locator('.notice', { has: fk('undo') });
      const cells = await p.evaluate(() => {
        const t = teams.find((x) => x.id === 'a').team[0];
        t.grid = PAIRS[t.pairId].grid.slice(0, 3).map((c) => c.cell);
        t.gearSet = { pick: { bracelet: { name: '甲' }, bandana: null, pin: { name: '乙' } }, conds: [] };
        U.det['ed:0:grid'] = true;
        edit();
        return t.grid;
      });
      // 復原只動那一組：同一隊的另外兩組照舊
      const others = () => p.evaluate(() => JSON.stringify(JSON.parse(localStorage.getItem('gym5-calc-teams-v1')).find((x) => x.id === 'a').team.slice(1)));
      const rest = await others();
      const seen = () => note.evaluate((el) => { const { top, bottom } = el.getBoundingClientRect(); return top >= 0 && bottom <= innerHeight; });
      await fk('ed:0:grid:none').evaluate((el) => el.scrollIntoView({ block: 'end' }));
      await fk('ed:0:grid:none').click();
      assert.match(await note.innerText(), /^已清除「.+」的石盤。/);
      assert.equal(await seen(), true);
      assert.deepEqual((await slot0()).grid, []);
      await fk('pick:b').click();
      await p.evaluate(() => { U.det['ed:0:grid'] = true; render(); });
      assert.equal(await note.count(), 0);
      await fk('pick:a').click();
      await type(level, '170');
      await press(fk('undo'));
      await saved({ level: 170 });
      assert.deepEqual((await slot0()).grid, cells);
      assert.equal(await others(), rest);
      await focus('ed:0:grid:none');
      // 套用推薦裝備時，手動的 % 不算，所以不顯示
      assert.equal(await fk('ed:0:gearPct').count(), 0);
      await p.getByText('已套用推薦裝備：甲／乙', { exact: false }).waitFor();
      await press(fk('ed:0:gear:manual'));
      assert.equal('gearSet' in await slot0(), false);
      assert.equal(await fk('ed:0:gearPct').count(), 1);
      await fk('pick:b').click();
      assert.equal(await note.count(), 0);
      await fk('pick:a').click();
      await type(level, '110');
      await press(fk('undo'));
      await saved({ level: 110 });
      assert.equal((await slot0()).gearSet.pick.pin.name, '乙');
      assert.equal(await others(), rest);
      await focus('ed:0:gear:manual');
      await press(fk('ed:0:gear:manual'));
      await type(fk('ed:0:gearPct'), '25');
      await press(fk('ed:0:ex6'));
      await saved({ gearPct: 25, ex6: true, level: 110 });
      await press(fk('ed:0:ex6'));
      await saved({ ex6: false });
      // 直接套用到計算器，帶過去的是新的數字
      await type(level, '105');
      await press(fk('ed:use'));
      await p.waitForURL(/index\.html/);
      assert.equal(await p.evaluate(() => S.team[0].level), 105);

      // ── 裝備比較 ──
      await go('gear');
      const gear = (fn, arg) => p.waitForFunction(fn, arg);
      await type(fk('duel:0:move'), '10');
      await press(fk('duel:1:sync'));
      await gear(() => D.duel.sets[0].move === 10 && JSON.parse(localStorage.getItem('gym5-gear-v1')).duel.sets[0].move === 10);
      await p.getByText('A 套強').waitFor();
      await focus('duel:1:sync');
      await settled();
      await p.keyboard.type('5');
      await p.keyboard.press('Enter');
      await gear(() => D.duel.sets[1].sync === 5 && !redrawDue);
      // 結果的文字少一行時，按著的按鈕不能跟著頁面變短而移開
      await p.evaluate(() => { D.duel.sets = [{ main: 60, pin: 0, move: 10, sync: 5 }, { main: 80, pin: 20, move: 0, sync: 0 }]; edit(); });
      await type(fk('duel:0:sync'), '0');
      const tall = () => p.evaluate(() => app.firstChild.offsetHeight), height = await tall();
      await p.evaluate(() => app.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })));
      await fk('duel:0:sync').blur();
      assert.equal(await tall(), height);
      await p.evaluate(() => app.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerType: 'mouse' })));
      await settled();
      if (phone) assert.ok(await tall() < height);
      // 打完數字打開下拉選單、什麼都沒選：選單不會被換掉，結果已經是新的
      const same = (part) => p.evaluate((part) => {
        const now = [...app.querySelectorAll(part)].map((el) => el.textContent);
        render();
        return now.length > 0 && now.join() === [...app.querySelectorAll(part)].map((el) => el.textContent).join();
      }, part);
      await type(fk('duel:0:move'), '12');
      const pin = await fk('duel:1:pin').elementHandle();
      await press(fk('duel:1:pin'));
      await p.waitForTimeout(100);
      assert.equal(await pin.evaluate((el) => el.isConnected), true);
      assert.equal(await same('.duel-out'), true);
      await p.keyboard.press('Escape');
      await press(fk('mode:full'));
      await gear(() => D.mode === 'full' && D.duel.sets[0].move === 12);
      await fk('det:build:0').click();
      await type(fk('b:0:level'), '150');
      await press(fk('b:0:ex6'));
      await gear(() => D.over.calc[0].level === 150 && D.over.calc[0].ex6 === true);
      for (const n of [1, 2]) {
        await fk('add:bracelet').click();
        await gear((n) => D.gear.bracelet.length === n, n);
      }
      const [one, two] = await p.evaluate(() => D.gear.bracelet.map((g) => g.id));
      // 名稱欄本身的寬度不能撐開裝備卡，不然刪除鈕會跑到畫面外。Safari、Firefox 的預設寬度比 Chrome 寬，用 size 模擬
      assert.equal(await fk(`g:${one}:name`).evaluate((el) => {
        el.size = 60;
        const right = (at) => el.closest(at).getBoundingClientRect().right;
        return right('.gear') < right('.col');
      }), true);
      await type(fk(`g:${one}:name`), '甲');
      await press(fk(`g:${one}:move`));
      await settled();
      await focus(`g:${one}:move`);
      await type(fk(`g:${one}:move`), '6');
      const lucky = await fk('b:0:lucky').elementHandle(), hit = await p.locator('.bc .big').first().textContent();
      await press(fk('b:0:lucky'));
      await p.waitForTimeout(100);
      assert.equal(await lucky.evaluate((el) => el.isConnected), true);
      assert.notEqual(await p.locator('.bc .big').first().textContent(), hit);
      assert.equal(await same('.bc .big, .bc .combo, .gear .res'), true);
      await p.keyboard.press('Escape');
      await type(fk(`g:${one}:move`), '7');
      await press(fk('add:pin'));
      await gear(() => D.gear.pin.length === 1 && D.gear.bracelet[0].name === '甲' && D.gear.bracelet[0].move === 7);
      // 只改名稱不用重算；改一個數字只比較一次，立刻更新的結果和之後的重畫用同一份。接下來那一下照樣有作用
      await p.evaluate(() => {
        const compare = GM.compare;
        window.compared = 0;
        GM.compare = (...args) => { compared++; return compare(...args); };
      });
      const compared = async (want) => { assert.equal(await p.evaluate(() => { const n = compared; compared = 0; return n; }), want); };
      const top = await p.evaluate(() => D.gear.bracelet.find((g) => app.querySelector('.bc .combo dd').textContent === g.name).id);
      await type(fk(`g:${top}:name`), '最強');
      await press(fk('det:bd:move'));
      await p.locator('.bc .bd').first().waitFor();
      assert.equal(await p.locator('.bc .combo dd').first().innerText(), '最強');
      await compared(0);
      await type(fk(`g:${top}:name`), '甲');
      await press(fk('det:bd:move'));
      await p.locator('.bc .bd').first().waitFor({ state: 'detached' });
      await compared(0);
      await type(fk(`g:${one}:sync`), '3');
      await press(fk('add:bandana'));
      await gear(() => D.gear.bandana.length === 1);
      await compared(2);   // 一次是改數字，一次是新增的那一件
      await fk(`g:${await p.evaluate(() => D.gear.bandana[0].id)}:del`).click();
      await compared(1);
      // 隊伍、場上、增強、條件、要比的招式改了都要重算
      for (const change of [() => { D.slot = 1; }, () => { D.slot = 0; }, () => { D.field = { weather: 'rain' }; }, () => { D.field = {}; }, () => { D.boosts.move = { up: 3 }; }, () => { D.boosts.move = {}; },
        () => { D.move = 'm902'; }, () => { D.move = ''; }, () => { D.over.calc[0].level = 149; }, () => { D.over.calc[0].level = 150; }, () => { D.gear.bracelet.reverse(); }, () => { D.gear.bracelet.reverse(); }]) {
        await p.evaluate(`(${change})(); render(); render();`);
        await compared(1);
      }
      // 「復原」只退回提示說的那一件、那一格，剛打的數字留著
      await fk(`g:${two}:del`).click();
      await type(fk(`g:${one}:move`), '9');
      await press(fk('undo'));
      await gear(() => D.gear.bracelet.length === 2 && D.gear.bracelet[0].move === 9 && !U.done);
      await fk('revert:0').click();
      await type(fk('b:0:level'), '140');
      await press(fk('undo'));
      await gear(() => D.over.calc[0].level === 150);
      await fk('revert:0').click();
      await type(fk(`g:${one}:move`), '11');
      await press(fk('undo'));
      await gear(() => D.over.calc[0].level === 150 && D.gear.bracelet[0].move === 11);
      await fk('revert:0').click();
      await fk('slot:1').click();
      await fk('det:build:1').click();
      await type(fk('b:1:level'), '130');
      await press(fk('undo'));
      await gear(() => D.over.calc[0].level === 150 && D.over.calc[1].level === 130);
      await fk('det:grid:1').click();
      await wheel();
      // 清除石盤：就地復原，剛打的等級留著；沒打別的就回到「照隊伍」
      const picked = await p.evaluate(() => {
        const t = D.over.calc[1];
        t.grid = PAIRS[t.pairId].grid.slice(0, 3).map((c) => c.cell);
        edit();
        return t.grid;
      });
      await fk('b:1:grid:none').evaluate((el) => el.scrollIntoView({ block: 'end' }));
      await fk('b:1:grid:none').click();
      assert.match(await p.locator('.notice', { has: fk('undo') }).innerText(), /^已清除「.+」的石盤。/);
      assert.equal(await seen(), true);
      await gear(() => D.over.calc[1].grid.length === 0);
      // 換成從別隊開始，看不到這一隊的提示
      const from = (src) => p.evaluate((src) => { D.src = src; D.slot = 1; U.det['grid:1'] = true; edit(); }, src);
      await from('a');
      assert.deepEqual([await fk('b:1:grid:none').count(), await note.count()], [1, 0]);
      await from('calc');
      await type(fk('b:1:level'), '125');
      await press(fk('undo'));
      await gear((want) => D.over.calc[1].level === 125 && String(D.over.calc[1].grid) === want && !U.done, String(picked));
      await focus('b:1:grid:none');
      // 這一頁還沒改過任何一格
      await p.evaluate((grid) => {
        const calc = JSON.parse(localStorage.getItem('gym5-calc-v1'));
        calc.team[1].grid = grid;
        localStorage.setItem('gym5-calc-v1', JSON.stringify(calc));
        D.over = {};
        edit();
      }, picked);
      await press(fk('b:1:grid:none'));
      await gear(() => D.over.calc[1].grid.length === 0);
      await press(fk('undo'));
      await gear(() => D.over.calc[1] === null && !U.done);
      await p.evaluate(() => { D.over = {}; edit(); });

      // 截圖裝備的條件：同一類的勾了一個就取消另一個；場上已經有的，同類的不能勾也不算。舊存檔勾了好幾個的只留最後一個
      const ticks = () => p.evaluate(() => [...app.querySelectorAll('.conds input')].filter((el) => el.checked).map((el) => el.dataset.fk.slice(5)).join());
      await p.evaluate(() => {
        const id = (zh) => Object.keys(gearLabels).find((k) => gearLabels[k] === zh);
        // 減傷技能的「火屬性」和「岩石領域時」編號都是 29，不能當成同一個條件
        D.gear.bracelet = [{ id: 'z', name: '截圖', atk: 60, spa: 0, move: 0, sync: 0, tags: [],
          skills: ['晴天時招式威力提升4％', '拳頭領域時招式威力提升4％', '岩石領域時招式威力提升4％', '天氣場地領域變化時招式威力提升2％', '火屬性寶可夢／拍組招式傷害↓3％'].map(id) }];
        D.conds = [29, 15, 24];
        edit();
      });
      await p.reload();
      assert.equal(await ticks(), '15,24,35');
      for (const [cond, want] of [[24, '15,35'], [24, '15,24,35'], [29, '15,29,35'], [29, '15,35'], [29, '15,29,35']]) {   // 取消勾選，先前那一個不會自己回來
        await fk('cond:' + cond).click();
        assert.equal(await ticks(), want);
      }
      for (const zone of [() => { D.field = { zone: 'fighting' }; edit(); }, () => { D.field = {}; D.over = { calc: [null, { pairId: '10091100000' }] }; edit(); }]) {   // 這一頁改的、上場時自己開的
        await p.evaluate(zone);
        assert.equal(await ticks(), '15,24,35');
        assert.deepEqual([await fk('cond:29').isDisabled(), await fk('cond:35').isDisabled(), await fk('cond:15').isDisabled()], [true, true, false]);
        assert.match(await p.getByRole('group', { name: '領域' }).locator('[aria-pressed=true]').getAttribute('aria-label'), /^(EX )?拳頭領域$/);
      }
      await p.evaluate(() => { D.field = {}; D.over = { calc: [null, null, false] }; D.slot = 2; edit(); });   // 選到空位也看得到勾選
      assert.equal(await ticks(), '15,29,35');
      await p.evaluate(() => { D.slot = 1; edit(); });
      // 裝備刪掉後留著的勾不算：不會擠掉看得到的那一個，也不會讓「天氣場地領域變化時」一直成立
      await p.evaluate(() => { D.gear.bracelet[0].skills.splice(1, 1); D.conds = [29, 24]; edit(); });
      assert.equal(await ticks(), '29,35');
      await p.reload();
      assert.equal(await ticks(), '29,35');
      await p.evaluate(() => { D.gear.bracelet[0].skills.splice(1, 1); edit(); });
      for (const slot of [1, 2]) {   // 2 是空位
        await p.evaluate((slot) => { D.slot = slot; edit(); }, slot);
        assert.deepEqual([await ticks(), await fk('cond:35').isDisabled()], ['', false]);
      }

      // 選的格子超過能量預算：裝備頁和隊伍頁一樣會警告，調低過的預算也照用
      await p.evaluate(() => {
        const t = { pairId: '10250800000', gridBudget: 62, grid: PAIRS['10250800000'].grid.map((c) => c.cell) };
        localStorage.clear();
        localStorage.setItem('gym5-calc-v1', JSON.stringify({ team: [t, null, null] }));
        localStorage.setItem('gym5-calc-teams-v1', JSON.stringify([{ id: 'a', name: '甲', team: [t, null, null] }]));
      });
      const warned = {};
      for (const [file, folds] of [['teams', ['ed:0:grid']], ['gear', ['build:0', 'grid:0']]]) {
        await go(file);
        await p.evaluate((folds) => { if (window.GearModel) D.mode = 'full'; for (const k of folds) U.det[k] = true; render(); }, folds);
        warned[file] = [await p.locator('.grid-energy-hint.is-over').first().innerText(), await p.locator('.grid-energy.is-over').innerText()];
      }
      assert.match(warned.teams[0], /⚠ 超出 \d+ 點・\d+\/62 點/);
      assert.deepEqual(warned.gear, warned.teams);

      // 石盤的標示和計算頁一樣：不影響傷害的格子畫斜線，計算機沒有算到的傷害另外說明，不畫斜線（杜娟（2023秋季））
      await p.evaluate((team) => {
        localStorage.clear();
        localStorage.setItem('gym5-calc-v1', JSON.stringify({ team }));
        localStorage.setItem('gym5-calc-teams-v1', JSON.stringify([{ id: 'a', name: '甲', team }]));
      }, [slot('10044400000'), null, null]);
      for (const [file, cell, folds] of [['teams', 'ed:0:cell:', ['ed:0:grid']], ['gear', 'b:0:cell:', ['build:0', 'grid:0']]]) {
        await p.mouse.move(0, 0);   // a pointer left over the board would take over the info line
        await go(file);
        await p.evaluate((folds) => { if (window.GearModel) D.mode = 'full'; for (const k of folds) U.det[k] = true; render(); }, folds);
        const notes = [];
        for (const id of ['1004440036', '1004440022']) {
          await fk(cell + id).focus();
          notes.push([await fk(cell + id).evaluate((el) => getComputedStyle(el, '::before').backgroundImage !== 'none'), (await p.locator('.hexinfo').innerText()).split('\n')[0].split('・').at(-1), (await fk(cell + id).getAttribute('title')).split('・').at(-1)]);
        }
        assert.deepEqual(notes, [[true, '不影響傷害', '不影響傷害'], [false, '對傷害的影響沒有計入', '對傷害的影響沒有計入']], file);
        assert.deepEqual([await p.locator('.hex.is-idle').count(), await p.locator('.hexkey li').last().innerText()], [2, '斜線：不影響傷害'], file);
      }

      assert.deepEqual(errors, []);
      await p.context().close();
      console.log(width + 'px teams and gear passed');
    }
  } finally {
    await browser.close();
  }
})();
