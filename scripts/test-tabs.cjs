// Run from the repository root with Playwright and Chrome installed.
// 同時開兩個計算器分頁：存檔只有一份，不能互相蓋掉。每一種情況各用一個全新的瀏覽器環境，同時跑
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');

const root = process.cwd();
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
const server = http.createServer((req, res) => {
  const file = decodeURIComponent(req.url.split('?')[0]);
  fs.readFile(path.join(root, file), (err, data) => {
    if (err) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' });
    res.end(data);
  });
});

const ask = p => p.locator('.notice', { hasText: '存檔裡有另一份計算' });
const choose = (p, name) => ask(p).getByRole('button', { name, exact: true }).click();
const press = (p, key) => p.locator(`[data-fk="${key}"]`).click();
const add = p => press(p, 'acts:add'), undo = p => press(p, 'history:undo'), redo = p => press(p, 'history:redo');
const noIds = ({ actions, ...rest }) => ({ ...rest, actions: actions.map(({ id, ...a }) => a) });
const plan = async p => noIds(await p.evaluate(() => JSON.parse(pack())));
const raw = p => p.evaluate(() => localStorage.getItem(KEY));
const saved = async p => noIds(JSON.parse(await raw(p)));
const own = p => p.evaluate(() => sessionStorage.getItem(ownKey));
const count = async (p, n) => assert.equal((await plan(p)).actions.length, n);
// 另一頁存檔之後，這一頁收到通知才重畫：等它變成那樣
const asks = p => ask(p).waitFor(), quiet = p => ask(p).waitFor({ state: 'detached' });

const cases = {
  // 兩頁都是剛打開的：第一頁載入範例，第二頁再改東西，第一頁的不會被蓋掉
  async 'keeps both plans'({ open, width }) {
    const a = await open(), b = await open();
    assert.equal(await ask(b).count(), 0);
    await press(a, 'example');
    const ofA = await plan(a);
    assert.equal(ofA.actions.length, 12);
    await asks(b);   // 還沒動手就先問
    assert.match(await ask(b).innerText(), /12 筆行動・總傷害 [\d,]+/);
    await add(a);
    await ask(b).filter({ hasText: '13 筆行動' }).waitFor();   // 另一頁又存了：換成新的那一份
    await undo(a);
    await ask(b).filter({ hasText: '12 筆行動' }).waitFor();
    const before = await raw(a);
    await b.evaluate(() => scrollTo(0, 600));
    await add(b);
    await b.waitForFunction(() => scrollY === 0);   // 改的東西還沒存：捲上來讓人看到
    assert.equal(await b.evaluate(() => document.documentElement.scrollWidth), width);
    const ofB = await plan(b);
    await b.evaluate(() => { scrollTo(0, 600); S.tickets = 2; render(); });   // 只捲一次
    assert.ok(await b.evaluate(() => scrollY) > 0);
    await undo(b);
    // 兩頁重新整理都還是自己的，第二頁照樣問
    await a.reload();
    assert.deepEqual(await plan(a), ofA);
    assert.equal(await ask(a).count(), 0);
    await b.reload();
    assert.deepEqual(await plan(b), ofB);
    assert.equal(await ask(b).count(), 1);

    // 換成那一份：不會去動存檔，第一頁不用跟著問；復原就回到自己的，再問一次
    await choose(b, '換成那一份');
    assert.deepEqual(await plan(b), ofA);
    assert.deepEqual([await ask(b).count(), await own(b)], [0, null]);
    await press(b, 'undo');
    assert.deepEqual(await plan(b), ofB);
    assert.equal(await ask(b).count(), 1);
    // 重做：和存檔一樣，不用問，之後照常存
    await redo(b);
    assert.deepEqual(await plan(b), ofA);
    assert.deepEqual([await ask(b).count(), await own(b)], [0, null]);
    await undo(b);
    assert.equal(await ask(b).count(), 1);
    assert.equal(await raw(a), before);
    assert.equal(await ask(a).count(), 0);

    // 留這一頁的：存進去，之後照常存；第一頁換它問，重新整理也還在
    await choose(b, '留這一頁的');
    assert.deepEqual([await ask(b).count(), await own(b)], [0, null]);
    assert.deepEqual(await saved(b), ofB);
    await add(b);
    assert.deepEqual(await saved(b), await plan(b));
    await undo(b);   // 復原到剛才那個樣子：存檔是這一頁自己的，不再問
    assert.equal(await ask(b).count(), 0);
    assert.deepEqual(await saved(b), ofB);
    await asks(a);
    await a.evaluate(() => scrollTo(0, 600));
    await add(a);
    await a.waitForFunction(() => scrollY === 0);
    await undo(a);
    await a.reload();
    assert.deepEqual(await plan(a), ofA);
    assert.equal(await ask(a).count(), 1);
    await add(a);   // 這一次的已經捲過
    await undo(a);
    await b.close();
    await choose(a, '留這一頁的');
    const c = await open();
    assert.deepEqual(await plan(c), ofA);   // 新開的分頁照存檔
    assert.equal(await ask(c).count(), 0);
    // 同一頁之後再有衝突，照樣捲上來
    await add(c);
    await asks(a);
    await a.evaluate(() => scrollTo(0, 600));
    await add(a);
    await a.waitForFunction(() => scrollY === 0);
  },

  // 一頁停著，連通知都沒收到；另一頁改完就關掉。停著的那一頁再改也不會蓋掉
  async 'missed notice'({ open }) {
    for (const typed of [false, true]) {
      const a = await open(), b = await open('index.html', () => addEventListener('storage', e => e.stopImmediatePropagation(), true));
      await add(a);
      const latest = await raw(a);
      await a.close();
      assert.equal(await ask(b).count(), 0);
      if (typed) await b.evaluate(() => { S.team.find(Boolean).level = 150; renderTyped(); });   // 打數字的那條路
      else await add(b);
      assert.equal(await raw(b), latest);
      await asks(b);
      await b.close();
    }
  },

  // 剛打開、什麼都沒改過的分頁
  async 'first visit'({ open, fresh }) {
    let a = await open(), b = await open();
    await press(a, 'example');
    await asks(b);
    await choose(b, '留這一頁的');   // 一開始的樣子也真的存進去，第一頁才會問、才留得住
    await asks(a);
    await a.reload();
    await count(a, 12);
    assert.equal(await ask(a).count(), 1);
    assert.equal(await ask(b).count(), 0);

    await fresh();
    [a, b] = [await open(), await open()];
    await press(a, 'example');
    await asks(b);
    await add(b);
    await choose(b, '留這一頁的');
    await asks(a);
    await undo(b);   // 退回一開始的樣子，也不能把存檔刪掉
    await count(b, 1);
    await a.reload();
    await count(a, 12);
    assert.equal(await ask(a).count(), 1);

    // 存的那一頁復原到一開始、存檔刪掉了：另一頁還在用的那一份存回去
    await fresh();
    [a, b] = [await open(), await open()];
    await press(a, 'example');
    await asks(b);
    await choose(b, '換成那一份');
    await undo(a);
    await asks(a);
    assert.deepEqual(await saved(b), await plan(b));
    await count(b, 12);
    await b.reload();
    await count(b, 12);

    // 沒改過的重新整理，直接換成最新的存檔
    await fresh();
    [a, b] = [await open(), await open()];
    await press(a, 'example');
    await asks(b);
    await b.reload();
    await count(b, 12);
    assert.equal(await ask(b).count(), 0);
  },

  // 兩份內容一樣就不問：行動的編號每一頁自己編，不算不同
  async 'same plan'({ open }) {
    const a = await open();
    await press(a, 'example');
    const b = await open();
    await add(b);
    await asks(a);
    await undo(b);
    await quiet(a);
    assert.equal(await own(a), null);
    await add(a);
    assert.deepEqual(await saved(a), await plan(a));
    // 複製的分頁帶著同一份：其中一頁選了，另一頁也不用再選
    await asks(b);
    const own2 = await b.evaluate(() => sessionStorage.getItem(ownKey));
    const c = await open('index.html', `if (!sessionStorage.getItem('copied')) { sessionStorage.setItem('copied', 1); sessionStorage.setItem('gym5-calc-v1-own', ${JSON.stringify(own2)}); }`);
    assert.equal(await ask(c).count(), 1);
    await choose(c, '留這一頁的');
    await quiet(b);
  },

  // A/B 比較：退到「換成那一份」之前，只看那一個方案的紀錄
  async 'comparison'({ open }) {
    const a = await open();
    await press(a, 'example');
    const b = await open();
    await press(a, 'compare');
    await add(b);
    await asks(a);
    await choose(a, '換成那一份');
    await b.close();
    await press(a, 'compare:A');
    await count(a, 12);
    await add(a);
    await undo(a);
    assert.equal(await ask(a).count(), 0);
    assert.deepEqual(await saved(a), await plan(a));
    await press(a, 'compare:B');
    await count(a, 13);
    await undo(a);
    await count(a, 12);
  },

  // 還沒選的時候：別頁看到的是這個分頁的隊伍；套用隊伍、分享連結都不會蓋掉存檔
  async 'while asking'({ open, base }) {
    const a = await open(), b = await open();
    await press(a, 'example');
    await asks(b);
    await add(b);
    const team = (await plan(b)).team.map(t => t?.pairId || null), before = await raw(a);
    assert.notDeepEqual(team, (await plan(a)).team.map(t => t?.pairId || null));
    await b.goto(base + 'teams.html');
    assert.deepEqual(await b.evaluate(() => calcNow().team.map(t => t?.pairId || null)), team);
    await b.goto(base + 'gear.html');
    assert.deepEqual(await b.evaluate(() => calcTeam().map(t => t?.pairId || null)), team);
    await b.evaluate(() => localStorage.setItem(TEAMS_KEY, JSON.stringify([{ id: 'x', name: '隊', team: [null, null, { pairId: '10250800000' }] }])));
    await b.goto(base + 'index.html?team=x');
    assert.deepEqual((await plan(b)).team.map(t => t?.pairId || null), [null, null, '10250800000']);
    assert.equal(await ask(b).count(), 1);
    const link = kind => a.evaluate(kind => shareLink(JSON.stringify({ ...JSON.parse(pack()), bench: undefined, round: 2 }), kind), kind);
    const go = (p, url) => p.evaluate(hash => { location.hash = hash; }, url.slice(url.indexOf('#')));
    await go(b, await link('share'));
    await press(b, 'share:use');
    assert.equal((await plan(b)).round, 2);
    assert.equal(await ask(b).count(), 1);
    assert.equal(await raw(a), before);
    // 看別人的展示連結時不問，關掉才問
    await go(b, await link('view'));
    await b.locator('.view-banner').waitFor();
    assert.equal(await ask(b).count(), 0);
    await press(b, 'view:exit');
    assert.equal(await ask(b).count(), 1);
    assert.equal(await raw(a), before);
  },

  // 另一頁存檔或改了隊伍時，這一頁開著的「配置存檔」和打到一半的名稱還在
  async 'open drawer'({ open }) {
    const a = await open(), b = await open();
    await press(a, 'example');
    await asks(b);
    await choose(b, '換成那一份');
    await b.locator('.build-drawer summary').click();
    await b.locator('.build-drawer input').fill('我的配');
    await add(a);
    await asks(b);
    assert.equal(await b.locator('.build-drawer[open] input').inputValue(), '我的配');
    await a.evaluate(() => localStorage.setItem(TEAMS_KEY, JSON.stringify([{ id: 'x', name: '隊', team: [null, null, null] }])));
    await b.locator('[data-fk="team:pick"]').waitFor({ state: 'attached' });
    assert.equal(await b.locator('.build-drawer[open] input').inputValue(), '我的配');
  },

  // 隊伍頁和裝備頁：別頁存了計算，開著的選拍組視窗不會被關掉，關掉之後才換成新的；別頁存了這兩頁用不到的東西就不重畫
  async 'open picker'({ open, base }) {
    const a = await open();
    await a.evaluate(() => {
      localStorage.setItem('gym5-calc-teams-v1', JSON.stringify([{ id: 'x', name: '隊', team: [{ pairId: '10250800000' }, null, null] }]));
      localStorage.setItem('gym5-gear-v1', JSON.stringify({ mode: 'full', slot: 1 }));
    });
    for (const [file, now] of [['teams.html', 'calcNow().team'], ['gear.html', 'calcTeam()']]) {
      const b = await open(), ids = () => b.evaluate(`${now}.map(t => t?.pairId || null)`);
      await b.goto(base + file);
      await b.locator('.pair-trigger').first().click();
      const dialog = b.locator('.pair-dialog[open]');
      await dialog.waitFor();
      await b.evaluate(() => { window.drawn = 0; new MutationObserver(() => { drawn++; }).observe(app, { childList: true }); });
      const before = await ids();
      await a.evaluate(() => localStorage.setItem('poma-pairs-favorites', JSON.stringify(['10250800000'])));
      await a.evaluate(() => { S.team[2] = S.team[2] ? null : blankSlot('10012900000'); render(); });
      await b.waitForFunction(() => redrawDue);
      assert.notDeepEqual(await ids(), before);
      assert.deepEqual([await dialog.count(), await b.evaluate(() => drawn)], [1, 0], file);
      await b.keyboard.press('Escape');
      await b.waitForFunction(() => !redrawDue && drawn === 1);
    }
  },
};

(async () => {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const base = `http://127.0.0.1:${server.address().port}/`;
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const width of [390, 1440]) {
      const results = await Promise.all(Object.entries(cases).map(async ([name, run]) => {
        const errors = [];
        let ctx;
        const fresh = async () => {
          await ctx?.close();
          ctx = await browser.newContext({ viewport: { width, height: 900 } });
          await ctx.route('https://**/*', route => route.abort());
        };
        const open = async (page = 'index.html', init) => {
          const p = await ctx.newPage();
          p.setDefaultTimeout(20000);
          p.on('pageerror', e => errors.push(e.message));
          if (init) await p.addInitScript(init);
          await p.goto(base + page);
          if (width < 960) await press(p, 'panel:actions');   // 手機的新增按鈕在這個分頁
          return p;
        };
        await fresh();
        try { await run({ open, fresh, width, base }); assert.deepEqual(errors, []); } catch (e) { return `${width}px ${name}: ${e.stack}`; }
        await ctx.close();
      }));
      const failed = results.filter(Boolean);
      if (failed.length) throw new Error(failed.join('\n\n'));
      console.log(width + 'px tabs passed');
    }
  } finally {
    await browser.close();
    server.close();
  }
})();
