// Run from the repository root with Playwright and Chrome installed.
// Serves the repository over HTTP so pair portraits can be drawn into the shared images.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.png': 'image/png', '.json': 'application/json' };
const server = http.createServer((req, res) => {
  const file = path.join(process.cwd(), decodeURIComponent(new URL(req.url, 'http://x').pathname));
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
    res.end(data);
  });
});

(async () => {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const base = `http://127.0.0.1:${server.address().port}/index.html`;
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const width of [390, 1440]) {
      const errors = [];
      const open = async () => {
        const ctx = await browser.newContext({ viewport: { width, height: 900 }, timezoneId: 'Asia/Taipei' });
        await ctx.route('https://**/*', route => route.abort());
        const p = await ctx.newPage();
        p.setDefaultTimeout(20000);
        p.on('pageerror', e => errors.push(e.message));
        return p;
      };
      const click = (p, name) => p.getByRole('button', { name, exact: true }).click();
      const toActs = async p => { if (width < 960) await click(p, '行動計算'); };
      const noOverflow = async p => assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), width);
      const fmt = n => Math.round(n).toLocaleString('en-US');
      const packNoIds = () => { const x = JSON.parse(pack()); return JSON.stringify({ ...x, actions: x.actions.map(({ id, ...a }) => a) }); };
      const menu = async (p, item) => { await click(p, '分享選單'); await p.locator('#share-menu').getByText(item, { exact: true }).click(); };
      const image = async (p, item) => {
        await menu(p, item);
        const dialog = p.locator('.img-dialog');
        await dialog.locator('img').waitFor();
        await p.waitForFunction(() => document.querySelector('.img-dialog img')?.complete);
        const size = await dialog.locator('img').evaluate(img => [img.naturalWidth, img.naturalHeight]);
        assert.equal(size[0], 1080);
        assert.ok(size[1] > 600, 'image height ' + size[1]);
        assert.match(await dialog.locator('a', { hasText: '下載圖片' }).getAttribute('download'), /^poma-.+\.png$/);
        const caption = await dialog.locator('.img-caption').innerText();
        await dialog.getByRole('button', { name: '關閉', exact: true }).click();
        await p.locator('.img-dialog').waitFor({ state: 'detached' });
        return caption;
      };

      // Sharer: a plan with two actions.
      const p = await open();
      await p.goto(base);
      await toActs(p);
      await click(p, '＋我方行動');
      const total = await p.evaluate(() => runPlan(S).total);

      // Result image matches the total and draws the portraits.
      assert.equal(await image(p, '結果圖片'), `總傷害 ${fmt(total)}・2 筆行動`);
      const sizes = await p.evaluate(async () => {
        const sum = resultSummary(S, runPlan(S));
        const bare = { ...sum, team: sum.team.map(t => t && { ...t, icon: null }), steps: sum.steps.map(s => ({ ...s, icon: null })) };
        return [(await CalcCard.result(sum)).size, (await CalcCard.result(bare)).size];
      });
      assert.ok(sizes[0] > sizes[1] + 5000, 'portraits drawn: ' + sizes);
      assert.equal(await p.locator('#share-menu').getByText('A/B 比較圖片').count(), 0);

      // A foe action names whom it hits: everyone, nobody, or the first pair still standing when the chosen one has fainted.
      // A foe that did nothing (nobody left to hit, or not on the field) names nobody, and a move that a guard blocked did not miss.
      // Our own action says what the engine did, not what is ticked: missed when at least one foe really evaded it, critical when some hit was.
      const [foeNotes, ownNotes] = await p.evaluate(() => {
        const team = ['10116410000', '10336000000', '10202000000'].map(blankSlot);
        const faint = slot => ({ slot, key: M.FAINT.key }), miss = { miss: true }, noEvade = { noEvade: true }, crit = { crit: '1' };
        const note = (key, more, before = [], foes = {}) => {
          const plan = { ...S, leader: 'blue', rules: [], team, foes, actions: [...before, { slot: 1, foe: 'center', key, ...more }] };
          return resultSummary(plan, runPlan(plan)).steps.at(-1).note;
        };
        const own = (slot, key, more, foes) => note(key, { foe: undefined, slot, ...more }, [], foes);
        return [
          [note('惡之波動'), note('岩崩'), note('力量強化Ｇ'), note('拍組惡之衝擊'), note('拍組惡之衝擊', { all: false }), note('惡之波動', {}, [faint(1)]),
            note('惡之波動', miss), note('惡之波動', miss, [{ slot: 1, key: 'm623' }]), note('岩崩', miss, [0, 1, 2].map(faint)), note('岩崩', miss, [], { center: { present: false } })],
          [...[{}, { center: noEvade }, { left: noEvade, center: noEvade, right: noEvade }].map(foes => own(2, 'm298', miss, foes)),
            own(2, 'm330', {}), own(2, 'm330', crit), own(2, 'm330', { ...crit, ...miss }), own(2, 'm330', { actor: { crit: 3 } }), own(2, 'sync', crit), own(0, 'm297', crit), own(0, 'm297', {})],
        ];
      });
      assert.deepEqual(foeNotes, ['打我方中央', '打我方全體', '', '打我方全體', '打我方中央', '打我方左', '打我方中央・沒命中', '打我方中央', '', '班基拉斯不在場上，不能行動']);
      assert.deepEqual(ownNotes, ['沒命中', '沒命中・班基拉斯無法閃避：「沒命中」對它不算，照樣命中', '班基拉斯、月亮伊布、狃拉無法閃避：「沒命中」對它不算，照樣命中',
        '打左、中央、右', '打左、中央、右・擊中要害', '打左、中央、右・沒命中', '打左、中央、右・擊中要害', '打左、中央、右・拍組倒數還剩 8，這時還不能使出拍組招式', '擊中要害・含追加傷害', '含追加傷害']);

      // A/B image: plan B adds one more action.
      await click(p, 'A/B 比較');
      await click(p, '＋我方行動');
      const totalB = await p.evaluate(() => runPlan(S).total);
      assert.equal(await image(p, 'A/B 比較圖片'), await p.evaluate(([a, b]) => damageDifference(a, b), [total, totalB]));
      // The settings table draws the whole text: two pieces of gear with one name may differ only in the last skill.
      assert.ok(await p.evaluate(async () => {
        const gear = 'A、標籤：格鬥／伽勒爾／道館館主、特殊招式威力提升1％、物理招式威力提升3％', drawn = [], { fillText } = CanvasRenderingContext2D.prototype;
        CanvasRenderingContext2D.prototype.fillText = function (text, ...at) { drawn.push(text); fillText.call(this, text, ...at); };
        await CalcCard.compare({ ...compareModel(runPlan(S)), changes: { rows: [['手繩', gear, gear]], more: '' } });
        CanvasRenderingContext2D.prototype.fillText = fillText;
        return drawn.join('').includes(gear + gear);
      }));
      await click(p, '移除方案 B');
      await click(p, '保留方案 A 並結束比較');
      assert.equal(await p.evaluate(() => runPlan(S).total), total);

      // Local presentation mode hides every editing control and changes nothing.
      const before = await p.evaluate(() => pack());
      await menu(p, '展示模式');
      await p.getByText('展示模式・唯讀').waitFor();
      for (const name of ['＋我方行動', '批次編輯', '分享選單', 'A/B 比較']) assert.equal(await p.getByRole('button', { name, exact: true }).count(), 0, name);
      assert.equal(await p.locator('.view-steps li').count(), 2);
      assert.match(await p.locator('.view-total').innerText(), new RegExp(fmt(total)));
      await noOverflow(p);
      await click(p, '結束展示');
      await toActs(p);
      await p.getByRole('button', { name: '＋我方行動', exact: true }).waitFor();
      assert.equal(await p.evaluate(() => pack()), before);

      // The menu copies a view link (or shows it when the clipboard is blocked).
      await menu(p, '複製展示連結（唯讀）');
      const notice = await p.locator('#share-done').innerText();
      assert.match(notice, /已複製展示連結|沒辦法自動複製/);
      if (notice.includes('沒辦法')) assert.match(await p.locator('.share-url').inputValue(), /#view=/);
      const [shareUrl, viewUrl] = await p.evaluate(async () => {
        const snap = JSON.stringify({ ...JSON.parse(pack()), bench: undefined });
        return [await shareLink(snap, 'share'), await shareLink(snap, 'view')];
      });

      // Receiver with a saved calculation of their own.
      const q = await open();
      await q.goto(base);
      await q.evaluate(() => { S.round = 4; render(); });
      const own = await q.evaluate(() => pack());
      const saved = await q.evaluate(() => localStorage.getItem('gym5-calc-v1'));
      assert.ok(saved);
      const banner = q.locator('.view-banner');

      // View link: read-only, own data untouched, survives reload, closes back to own data.
      await q.goto(viewUrl);
      await banner.getByText('別人分享的計算・唯讀').waitFor();
      assert.match(await q.locator('.view-total').innerText(), new RegExp(fmt(total)));
      assert.equal(await q.evaluate(() => localStorage.getItem('gym5-calc-v1')), saved);
      await noOverflow(q);
      // Undo shortcuts must not reach the viewer's own edit history.
      await q.keyboard.press('ControlOrMeta+z');
      await banner.waitFor();
      assert.equal(await q.evaluate(() => runPlan(S).total), total);
      await q.reload();
      await banner.waitFor();
      assert.equal(await q.evaluate(() => localStorage.getItem('gym5-calc-v1')), saved);
      await click(q, '關閉');
      assert.equal(await banner.count(), 0);
      assert.equal(await q.evaluate(() => pack()), own);
      assert.equal(await q.evaluate(() => location.hash), '');

      // My own A/B comparison does not name the total of someone else's calculation.
      await toActs(q);
      await click(q, 'A/B 比較');
      assert.match(await q.locator('.tally-sum').innerText(), /^方案 B 總傷害/);
      await q.goto(viewUrl);
      await banner.waitFor();
      assert.match(await q.locator('.tally-sum').innerText(), /^總傷害/);
      await click(q, '關閉');
      assert.match(await q.locator('.tally-sum').innerText(), /^方案 B 總傷害/);
      await q.evaluate(() => setComparison(null));

      // The browser's Back button leaves someone else's calculation too, and Forward opens it again.
      await q.goto(viewUrl);
      await banner.waitFor();
      const mine = await q.evaluate(() => { history.back(); return JSON.parse(localStorage.getItem('gym5-calc-v1')).round; });
      await banner.waitFor({ state: 'detached' });
      assert.deepEqual(await q.evaluate(() => [S.round, location.hash]), [mine, '']);
      await q.goForward();
      await banner.waitFor();

      // Two quick clicks on the picture button open one window. The file name has the local time.
      await q.clock.setFixedTime(new Date('2026-12-29T23:30:00Z'));
      const picture = q.locator('.img-dialog'), viewer = q.locator('[data-fk="view:image"]');
      // Count the finished pictures instead of waiting a fixed time: a slow machine needs seconds for one.
      await q.evaluate(() => { const draw = CalcCard.result; window.drawn = 0; CalcCard.result = sum => draw(sum).finally(() => { drawn++; }); });
      await viewer.evaluate(el => { el.click(); el.click(); });
      await q.waitForFunction(() => drawn === 2);
      assert.equal(await picture.count(), 1);
      assert.equal(await picture.locator('a', { hasText: '下載圖片' }).getAttribute('download'), 'poma-damage-202612300730.png');
      // Going back to my own calculation closes the window with someone else's picture.
      await q.evaluate(() => history.back());
      await banner.waitFor({ state: 'detached' });
      await picture.waitFor({ state: 'detached' });
      // The same when the picture is still being drawn.
      await q.goForward();
      await banner.waitFor();
      await q.evaluate(() => {
        const draw = CalcCard.result;
        CalcCard.result = async sum => { CalcCard.result = draw; history.back(); await new Promise(done => addEventListener('hashchange', done, { once: true })); return draw(sum); };
      });
      await viewer.click();
      await q.waitForFunction(() => drawn === 3);
      assert.equal(await banner.count(), 0);
      assert.equal(await picture.count(), 0);

      // A number still being typed belongs to my own calculation, not to the one the link opens.
      await q.evaluate(() => { S.mode = 'challenge'; S.det['challenge:defenses'] = true; panel = 'foes'; render(); });
      await q.locator('[data-fk="challenge:def"]').fill('500');
      await q.evaluate(url => { location.hash = new URL(url).hash; }, viewUrl);
      await banner.waitFor();
      assert.equal(await q.evaluate(() => S.challenge.def), 83);
      await click(q, '關閉');
      assert.equal(await q.evaluate(() => S.challenge.def), 500);
      await q.evaluate(() => { S.mode = 'gym'; S.challenge.def = 83; render(); });
      await toActs(q);

      // View link → load into my calculation, then undo back to my own.
      await q.goto(viewUrl);
      await click(q, '載入到我的計算');
      assert.equal(await banner.count(), 0);
      assert.equal(await q.getByText('已換成分享的計算。', { exact: true }).count(), 1);
      assert.equal(await q.evaluate(() => runPlan(S).total), total);
      await click(q, '↶ 復原');
      const ownNoIds = await q.evaluate(packNoIds);
      await q.evaluate(() => { location.hash = ''; });

      // Share link asks first, with a preview; "look first" opens the read-only view.
      await q.goto(shareUrl);
      const ask = q.locator('.notice', { hasText: '這是別人分享的計算' });
      await ask.waitFor();
      const preview = await ask.locator('.share-preview').innerText();
      assert.match(preview, new RegExp(`2 筆行動・總傷害 ${fmt(total)}`));
      assert.ok(preview.includes(await p.evaluate(() => PAIRS[S.team[1].pairId].name)));
      await noOverflow(q);
      await click(q, '先看看');
      await banner.getByText('別人分享的計算・唯讀').waitFor();
      await click(q, '關閉');
      assert.equal(await q.evaluate(packNoIds), ownNoIds);
      // Own builds stay; gear conditions ticked for the replaced battle do not.
      await q.evaluate(() => { S.team[0] = { ...blankSlot('10000100000'), level: 150, gearSet: { pick: {}, conds: [16] } }; render(); });
      await q.goto(shareUrl.replace('#', '?again#'));
      await click(q, '取代');
      assert.equal(await q.evaluate(() => runPlan(S).total), total);
      assert.deepEqual(await q.evaluate(() => { const t = S.bench['10000100000']; return [t.level, t.gearSet.conds]; }), [150, []]);
      assert.equal(await q.getByText('已換成分享的計算。換下來的拍組，裝備勾選的對戰條件已清除').count(), 1);
      // Loading from a view: a broken one keeps my own team, a good one does not carry my broken team over. A bench in the link is ignored.
      const broken = await q.evaluate(() => shareLink(JSON.stringify({ ...S, team: S.team.map(t => t && { ...blankSlot('10356000000'), gearSet: {} }), bench: { x: null } }), 'view'));
      for (const [url, bench] of [[broken, ['10000100000', '10250800000']], [viewUrl, ['10000100000']]]) {
        await q.goto(url);
        await click(q, '載入到我的計算');
        assert.deepEqual(await q.evaluate(() => Object.keys(S.bench).sort()), bench);
      }

      // A share link opened during my own presentation leaves it first: the question or the warning shows, and an untouched page is not swapped behind the banner.
      for (const [url, edited, text] of [[shareUrl, true, '這是別人分享的計算'], [base + '#share=broken', true, '分享連結不完整'], [base + '#view=broken', true, '分享連結不完整'], [shareUrl, false, '已換成分享的計算。']]) {
        const v = await open();
        await v.goto(base);
        if (edited) await v.evaluate(() => { S.round = 4; render(); });
        await v.evaluate(() => enterView());
        await v.getByText('展示模式・唯讀').waitFor();
        await v.goto(url);
        await v.getByText(text).first().waitFor();
        assert.equal(await v.locator('.view-banner').count(), 0, text);
        await v.context().close();
      }

      // Opened from disk, the image still exports (without portraits if the browser blocks them).
      const r = await open();
      await r.goto(pathToFileURL('index.html').href);
      assert.ok(await r.evaluate(async () => (await CalcCard.result(resultSummary(S, runPlan(S)))).size > 10000));

      assert.deepEqual(errors, []);
      for (const page of [p, q, r]) await page.context().close();
      console.log(width + 'px sharing passed');
    }
  } finally {
    await browser.close();
    server.close();
  }
})();
