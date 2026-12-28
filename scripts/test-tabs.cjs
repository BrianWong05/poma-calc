// Run from the repository root with Playwright and Chrome installed.
// 同時開兩個計算器分頁：存檔只有一份，不能互相蓋掉
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');

const root = process.cwd();
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
const server = http.createServer((req, res) => {
  fs.readFile(path.join(root, decodeURIComponent(req.url.split('?')[0])), (err, data) => {
    if (err) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'content-type': types[path.extname(req.url.split('?')[0])] || 'application/octet-stream' });
    res.end(data);
  });
});

(async () => {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const url = `http://127.0.0.1:${server.address().port}/index.html`;
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const width of [390, 1440]) {
      const errors = [];
      let ctx;
      const start = async () => {
        await ctx?.close();
        ctx = await browser.newContext({ viewport: { width, height: 900 } });
        await ctx.route('https://**/*', route => route.abort());
      };
      const open = async () => {
        const p = await ctx.newPage();
        p.setDefaultTimeout(8000);
        p.on('pageerror', e => errors.push(e.message));
        await p.goto(url);
        return p;
      };
      const ask = p => p.locator('.notice', { hasText: '另一個分頁存了不同的計算' });
      const choose = (p, name) => ask(p).getByRole('button', { name, exact: true }).click();
      const plan = p => p.evaluate(() => { const { actions, ...rest } = JSON.parse(pack()); return { ...rest, actions: actions.map(({ id, ...a }) => a) }; });
      const saved = p => p.evaluate(() => { const { actions, ...rest } = readJSON(KEY); return { ...rest, actions: actions.map(({ id, ...a }) => a) }; });
      const example = p => p.locator('[data-fk="example"]').click();
      const edit = (p, tickets) => p.evaluate(n => { S.tickets = n; render(); }, tickets);

      // 兩頁都是剛打開的：第一頁載入範例，第二頁再改東西，第一頁的不會被蓋掉
      await start();
      let a = await open(), b = await open();
      assert.equal(await ask(b).count(), 0);
      await example(a);
      const ofA = await plan(a);
      assert.equal(ofA.actions.length, 12);
      await ask(b).waitFor();   // 還沒動手就先問
      assert.match(await ask(b).innerText(), /12 筆行動・總傷害 [\d,]+/);
      await b.evaluate(() => scrollTo(0, 600));
      await edit(b, 2);
      assert.ok(await ask(b).isVisible());
      await b.waitForFunction(() => scrollY === 0);   // 改的東西還沒存：捲上來讓人看到
      const ofB = await plan(b);
      assert.deepEqual(await saved(a), ofA);
      assert.equal(await ask(a).count(), 0);
      assert.equal(await b.evaluate(() => document.documentElement.scrollWidth), width);
      await b.evaluate(() => scrollTo(0, 600));   // 只捲一次
      await edit(b, 1);
      await edit(b, 2);
      assert.ok(await b.evaluate(() => scrollY) > 0);
      // 兩頁重新整理都還是自己的，第二頁照樣問
      await a.reload();
      assert.deepEqual(await plan(a), ofA);
      assert.equal(await ask(a).count(), 0);
      await b.reload();
      assert.deepEqual(await plan(b), ofB);
      assert.equal(await ask(b).count(), 1);
      assert.deepEqual(await saved(a), ofA);

      // 換成那一份：不會去動存檔，第一頁不用跟著問；復原就回到自己的，存檔還是第一頁的
      await choose(b, '換成那一份');
      assert.deepEqual(await plan(b), ofA);
      assert.equal(await ask(b).count(), 0);
      assert.equal(await ask(a).count(), 0);
      await b.locator('[data-fk="undo"]').click();
      assert.deepEqual(await plan(b), ofB);
      assert.deepEqual(await saved(a), ofA);
      assert.equal(await ask(b).count(), 1);
      await b.locator('[data-fk="history:redo"]').click();
      assert.deepEqual(await plan(b), ofA);
      await b.locator('[data-fk="history:undo"]').click();

      // 留這一頁的：存進去，之後照常存；第一頁換它問，重新整理也還在
      await choose(b, '留這一頁的');
      assert.equal(await ask(b).count(), 0);
      assert.deepEqual(await saved(b), ofB);
      await edit(b, 1);
      assert.equal((await saved(b)).tickets, 1);
      await b.locator('[data-fk="history:undo"]').click();   // 復原到剛才那個樣子：存檔是這一頁自己的，不再問
      assert.equal(await ask(b).count(), 0);
      assert.deepEqual(await saved(b), ofB);
      await ask(a).waitFor();
      await a.reload();
      assert.deepEqual(await plan(a), ofA);
      assert.equal(await ask(a).count(), 1);
      await b.close();
      await choose(a, '留這一頁的');
      a = await a.context().newPage().then(async p => { await a.close(); await p.goto(url); return p; });
      assert.deepEqual(await plan(a), ofA);   // 新開的分頁照存檔
      assert.equal(await ask(a).count(), 0);

      // 已經有存檔：一頁停著沒動（連通知都沒收到），另一頁改完就關掉，停著的那一頁再改也不會蓋掉
      b = await open();
      await b.evaluate(() => addEventListener('storage', e => e.stopImmediatePropagation(), true));
      await edit(a, 2);
      const latest = await plan(a);
      await a.close();
      await b.evaluate(() => { const box = S.team[0]; box.level = 150; renderTyped(); });   // 打數字的那條路也一樣
      assert.deepEqual(await saved(b), latest);
      await ask(b).waitFor();

      // 什麼都沒改過的新分頁重新整理，直接換成最新的存檔，不留一開始的樣子
      await start();
      [a, b] = [await open(), await open()];
      await example(a);
      await ask(b).waitFor();
      await b.reload();
      assert.deepEqual(await plan(b), await plan(a));
      assert.equal(await ask(b).count(), 0);

      // 看別人的展示連結時不問，關掉才問
      const link = await a.evaluate(() => shareLink(JSON.stringify({ ...JSON.parse(pack()), bench: undefined }), 'view'));
      await b.evaluate(hash => { location.hash = hash; }, link.slice(link.indexOf('#')));
      await b.locator('.view-banner').waitFor();
      await edit(a, 1);
      await b.waitForFunction(() => readJSON(KEY).tickets === 1);
      assert.equal(await ask(b).count(), 0);
      await b.locator('[data-fk="view:exit"]').click();
      assert.equal(await ask(b).count(), 1);

      assert.deepEqual(errors, []);
      console.log(width + 'px tabs passed');
    }
  } finally {
    await browser.close();
    server.close();
  }
})();
