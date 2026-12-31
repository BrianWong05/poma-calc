// Run from the repository root with Playwright and Chrome installed.
// 瀏覽器存不進資料的時候：還沒存好的東西不能先刪掉，也不能當成已經存好了
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');

// 模擬存不進去，丟出和真的瀏覽器一樣的錯誤。test-block＝這個 key 存不進去（* 是全部）；test-room＝localStorage 全部最多幾個字
const limit = () => {
  const real = Storage.prototype.setItem;
  Storage.prototype.setItem = function (key, value) {
    if (this === localStorage) {
      const room = sessionStorage.getItem('test-room');
      let used = key.length + String(value).length;
      for (let i = 0; i < this.length; i++) if (this.key(i) !== key) used += this.key(i).length + this.getItem(this.key(i)).length;
      if ([key, '*'].includes(sessionStorage.getItem('test-block')) || room != null && used > Number(room)) throw new DOMException('full', 'QuotaExceededError');
    }
    return real.call(this, key, value);
  };
};
const setting = name => (p, value) => p.evaluate(([name, value]) => { if (value == null) sessionStorage.removeItem(name); else sessionStorage.setItem(name, value); }, [name, value]);
const block = setting('test-block'), room = setting('test-room');
const used = p => p.evaluate(() => Object.entries(localStorage).reduce((n, [k, v]) => n + k.length + v.length, 0));
const card = value => ({ slot: '手繩', tags: [], skills: [], stats: [{ type: '攻擊', value }] });
const batch = (...values) => JSON.stringify([{ file: 'a.png', lang: 'zh-TW', cards: values.map(card) }]);

// 一次少一個檔案打開這一頁。works：正常時看得到的字；broken：跑不起來的（丟出錯誤）；login：在網站上，載到的不是程式（例如公共 Wi-Fi 換成了登入頁）
async function lostScripts({ p, go }, page, works, broken, login) {
  await go('index');
  await p.evaluate(() => {
    S.round = 3; render();
    localStorage.setItem('gym5-calc-teams-v1', JSON.stringify([{ id: 't', name: '測試隊', team: S.team }]));
    localStorage.setItem('gym5-gear-v1', JSON.stringify({ gear: { bracelet: [{ id: 'own', name: '原有', atk: 40, spa: 0, move: 0, sync: 0 }] }, src: 't', mode: 'full' }));
  });
  const saved = q => q.evaluate(() => Object.fromEntries(['gym5-calc-v1', 'gym5-calc-teams-v1', 'gym5-gear-v1', 'gym5-gear-scan-v1'].map(key => [key, localStorage.getItem(key)])));
  const save = await saved(p);
  await go(page);
  const files = await p.evaluate(() => [...document.querySelectorAll('script[src], link[rel="stylesheet"]')].map(el => el.getAttribute('src') || el.getAttribute('href')).filter(file => !/^https:/.test(file)));
  assert.ok(files.length > 15);
  // 最後放進去的是擴充功能的程式：出錯，檔名又取得和我們的一樣
  const open = async (file, answer) => {
    const q = await p.context().newPage();
    await q.route('**/' + file, answer);
    await q.addInitScript(() => { new MutationObserver((_, seen) => { if (document.body) { seen.disconnect(); for (const src of ['https://extension.test/x.js', '//extension.test/x.js']) document.body.append(Object.assign(document.createElement('script'), { src })); document.body.append(Object.assign(document.createElement('script'), { textContent: 'throw 1\n//# sourceURL=inject.js' })); } }).observe(document, { childList: true, subtree: true }); });
    await q.goto(p.url());
    const text = await q.locator('#app').innerText();
    if (/portraits|css/.test(file)) assert.match(text, works, file);
    else assert.match(text, file === 'data/pairs-all.js' ? /拍組資料載入失敗.*都還在/ : /網頁載入失敗.*都還在/, file);
    assert.doesNotMatch(text, /存不進這一頁的計算/, file);
    assert.deepEqual(await saved(q), save, file);
    await q.close();
  };
  const check = async () => { for (let file; (file = files.pop());) await open(file, route => route.abort()); };
  await Promise.all([check(), check(), check()]);
  for (const file of broken) await open(file, route => route.fulfill({ contentType: 'text/javascript', body: 'throw 1' }));
  await p.context().route('http://poma.test/**', route => route.fulfill({ path: '.' + new URL(route.request().url()).pathname }));
  await p.goto(`http://poma.test/${page}.html`);
  save['gym5-gear-scan-v1'] = batch(75);   // 裝備頁還沒收下的截圖裝備也要留著
  await p.evaluate(save => Object.entries(save).forEach(entry => localStorage.setItem(...entry)), save);
  await Promise.all(login.map(file => open(file, route => route.fulfill({ contentType: 'text/html', body: '<!doctype html><title>login</title>' }))));
}

const cases = {
  // 原樣寫回暫存還行，但正式存檔、刪除後放回暫存都失敗。
  async 'scan recovery after consecutive failures'({ p, go }) {
    await go('gear');
    await p.evaluate(scan => {
      D.gear.bracelet = [{ id: 'own', name: '原有', atk: 40, spa: 0, move: 0, sync: 0 }];
      edit();
      localStorage.setItem(SCAN_KEY, scan);
    }, batch(75));
    await p.addInitScript(() => {
      const write = Storage.prototype.setItem;
      Storage.prototype.setItem = function (key, value) {
        const fail = sessionStorage.getItem('test-fail');
        if (fail && key === 'gym5-gear-scan-v1' &&
            (this === localStorage ? this.getItem(key) === null : fail === 'both')) {
          throw new DOMException('full', 'QuotaExceededError');
        }
        return write.call(this, key, value);
      };
    });
    const fail = setting('test-fail');
    const held = () => p.evaluate(() => D.gear.bracelet.map(g => g.atk));
    const stored = () => p.evaluate(() => readJSON(GEAR_KEY).gear.bracelet.map(g => g.atk));
    const pending = () => p.evaluate(() => [localStorage.getItem(SCAN_KEY), sessionStorage.getItem(SCAN_KEY)]);
    const warning = p.locator('.notice.is-warn');
    await block(p, 'gym5-gear-v1');
    // 分頁也沒空間，不能刪原件
    await fail(p, 'both');
    await p.reload();
    assert.deepEqual(await pending(), [batch(75), null]);
    assert.deepEqual(await held(), [40, 75]);
    // 放不回去，只剩分頁備份。重新整理不能丟失或重複加入
    await fail(p, 'local');
    for (let n = 0; n < 2; n++) {
      await p.reload();
      assert.deepEqual([await held(), await stored()], [[40, 75], [40]]);
      assert.deepEqual(await pending(), [null, batch(75)]);
      assert.match(await warning.innerText(), /請勿關閉/);
    }
    await fail(p, null);
    await block(p, null);
    // 另一批也送來了，兩份都要收好
    await p.evaluate(scan => localStorage.setItem(SCAN_KEY, scan), batch(80));
    for (let n = 0; n < 2; n++) {
      await p.reload();
      assert.deepEqual([await held(), await stored()], [[40, 75, 80], [40, 75, 80]]);
      assert.deepEqual(await pending(), [null, null]);
      assert.equal(await warning.count(), 0);
    }
  },

  // 截圖加入的裝備：存好之前，送來的那一份要留著；不管試幾次，都只加一次
  async 'scanned gear'({ p, go }) {
    const held = () => p.evaluate(() => D.gear.bracelet.map(g => g.atk));
    const stored = () => p.evaluate(() => (readJSON(GEAR_KEY)?.gear.bracelet || []).map(g => g.atk));
    const sent = () => p.evaluate(() => localStorage.getItem(SCAN_KEY));
    const warning = p.locator('.notice.is-warn');
    await go('gear');
    await p.evaluate(scan => { D.gear.bracelet = [{ id: 'own', name: '原有', atk: 40, spa: 0, move: 0, sync: 0 }]; edit(); localStorage.setItem(SCAN_KEY, scan); }, batch(75));

    // 完全存不進去：看得到，也說明還沒存好；重新整理再試，不會不見也不會變兩件
    await block(p, 'gym5-gear-v1');
    for (let n = 0; n < 2; n++) {
      await p.reload();
      assert.deepEqual([await held(), await stored(), await sent()], [[40, 75], [40], batch(75)]);
      assert.match(await warning.innerText(), /從截圖加入的裝備還留著，重新整理會再加一次/);
    }
    // 什麼都存不進去：刪了會放不回去，所以不能先刪
    await block(p, '*');
    await p.reload();
    assert.deepEqual([await held(), await sent()], [[40, 75], batch(75)]);
    await block(p, 'gym5-gear-v1');
    // 同一頁上改別的，還是存不進去也一樣
    await p.evaluate(() => { D.gear.bracelet[0].atk = 45; edit(); });
    assert.deepEqual([await stored(), await sent()], [[40], batch(75)]);
    // 存得進去之後，下一次存檔就收好
    await block(p, null);
    await p.evaluate(() => edit());
    assert.deepEqual([await held(), await stored(), await sent(), await warning.count()], [[45, 75], [45, 75], null, 0]);
    for (let n = 0; n < 2; n++) {
      await p.reload();
      assert.deepEqual(await held(), [45, 75]);
    }

    // 重新整理時已經存得進去
    await p.evaluate(scan => localStorage.setItem(SCAN_KEY, scan), batch(80));
    await block(p, 'gym5-gear-v1');
    await p.reload();
    await block(p, null);
    for (let n = 0; n < 2; n++) {
      await p.reload();
      assert.deepEqual([await held(), await stored(), await sent()], [[45, 75, 80], [45, 75, 80], null]);
    }

    // 空間快滿：兩份一起放不下，拿掉送來的那一份就剛好放得下
    await p.evaluate(scan => localStorage.setItem(SCAN_KEY, scan), batch(60));
    await room(p, await used(p) + 20);
    await p.reload();
    assert.deepEqual([await held(), await stored(), await sent(), await warning.count()], [[45, 75, 80, 60], [45, 75, 80, 60], null, 0]);
    await room(p, null);

    // 還沒存好的時候按「復原」：不要了就不會再跑出來
    await p.evaluate(scan => localStorage.setItem(SCAN_KEY, scan), batch(50));
    await block(p, 'gym5-gear-v1');
    await p.reload();
    await block(p, null);
    await p.locator('[data-fk="undo"]').click();
    await p.reload();
    assert.deepEqual([await held(), await sent()], [[45, 75, 80, 60], null]);

    // 還沒存好的時候，另一個分頁改了裝備：換成那一份，截圖的照樣只加一次
    await p.evaluate(scan => localStorage.setItem(SCAN_KEY, scan), batch(55));
    await block(p, 'gym5-gear-v1');
    await p.reload();
    await block(p, null);
    const other = await p.context().newPage();
    await other.goto(pathToFileURL('teams.html').href);
    await other.evaluate(() => {
      const d = JSON.parse(localStorage.getItem('gym5-gear-v1'));
      d.gear.bracelet = d.gear.bracelet.slice(0, 1);
      localStorage.setItem('gym5-gear-v1', JSON.stringify(d));
    });
    await p.waitForFunction(() => D.gear.bracelet.length === 2);
    assert.deepEqual([await held(), await stored(), await sent()], [[45, 55], [45, 55], null]);

    // 還沒存好的時候，另一個分頁又送來一批（接在後面）：先存好這一頁的，後來那一批留著，兩批都只加一次
    const both = JSON.stringify([...JSON.parse(batch(65)), ...JSON.parse(batch(70))]);
    await p.evaluate(scan => localStorage.setItem(SCAN_KEY, scan), batch(65));
    await block(p, 'gym5-gear-v1');
    await p.reload();
    await other.evaluate(scan => localStorage.setItem('gym5-gear-scan-v1', scan), both);
    await p.evaluate(() => edit());
    assert.deepEqual([await stored(), await sent()], [[45, 55], both]);   // 還是存不進去：兩批都放回去
    await block(p, null);
    await p.evaluate(() => edit());
    assert.deepEqual([await stored(), await sent()], [[45, 55, 65], batch(70)]);
    for (let n = 0; n < 2; n++) {
      await p.reload();
      assert.deepEqual([await held(), await stored(), await sent()], [[45, 55, 65, 70], [45, 55, 65, 70], null]);
    }
    await other.close();
  },

  // 計算器：存不進去的不能當成存過了。內容沒再變也要再試，重新整理還在；另一個分頁先存了別的，照樣要問
  async 'calculation'({ p, go }) {
    const count = () => p.evaluate(() => S.actions.length);
    const stored = () => p.evaluate(() => readJSON(KEY)?.actions.length ?? null);
    const kept = () => p.evaluate(() => JSON.parse(sessionStorage.getItem(ownKey))?.actions.length ?? null);
    const warning = p.locator('.notice.is-warn', { hasText: '存不進' }), ask = p.locator('.notice', { hasText: '存檔裡有另一份計算' });
    const warned = async () => [await warning.isVisible(), await ask.count()];
    await go('index');
    assert.deepEqual(await warned(), [false, 0]);
    await block(p, 'gym5-calc-v1');
    await p.locator('[data-fk="example"]').click();
    assert.deepEqual([await count(), await stored(), await kept(), await warned()], [12, null, 12, [true, 0]]);
    // 還是存不進去：重新整理，這個分頁的還在
    await p.reload();
    assert.deepEqual([await count(), await stored(), await kept(), await warned()], [12, null, 12, [true, 0]]);
    // 存得進去了：一樣的內容，下一次重畫就存好，警告收起來
    await block(p, null);
    await p.evaluate(() => render());
    assert.deepEqual([await count(), await stored(), await kept(), await warned()], [12, 12, null, [false, 0]]);
    await p.reload();
    assert.deepEqual([await count(), await warned()], [12, [false, 0]]);

    // 存不進去之後退回存過的樣子：沒有東西沒存，警告收起來
    await block(p, 'gym5-calc-v1');
    await p.locator('[data-fk="acts:add"]').click();
    assert.deepEqual([await count(), await stored(), await kept(), await warned()], [13, 12, 13, [true, 0]]);
    await p.locator('[data-fk="history:undo"]').click();
    assert.deepEqual([await count(), await kept(), await warned()], [12, null, [false, 0]]);
    // 復原、重做的步數不受影響
    await p.locator('[data-fk="history:redo"]').click();
    assert.deepEqual([await count(), await kept(), await warned()], [13, 13, [true, 0]]);

    // 打完數字的那條路也一樣
    await p.evaluate(() => { S.team.find(Boolean).level = 150; renderTyped(); });
    await p.waitForFunction(() => !redrawDue);
    assert.equal(await p.evaluate(() => JSON.parse(sessionStorage.getItem(ownKey)).team.find(Boolean).level), 150);

    // 存不進去的時候，另一個分頁存了別的：先問，不直接蓋掉
    const other = await p.context().newPage();
    await other.goto(pathToFileURL('index.html').href);
    await other.locator('[data-fk="acts:add"]').click();
    await other.locator('[data-fk="acts:add"]').click();
    await block(p, null);
    await p.evaluate(() => render());
    assert.deepEqual([await count(), await stored(), await ask.count()], [13, 14, 1]);
    // 留這一頁的，但又存不進去：還沒存好，下一次再試
    await other.close();
    await block(p, 'gym5-calc-v1');
    await p.locator('[data-fk="tab:keep"]').click();
    assert.deepEqual([await stored(), await kept(), await warned()], [14, 13, [true, 0]]);
    await block(p, null);
    await p.evaluate(() => render());
    assert.deepEqual([await stored(), await kept(), await warned()], [13, null, [false, 0]]);
  },

  // 上一批還沒存好就再掃一批：兩批都在
  async 'second scan'({ p, go }) {
    await go('gear-scan');
    await p.waitForFunction(() => bank);
    await p.evaluate(scan => localStorage.setItem('gym5-gear-scan-v1', scan), batch(75));
    const send = value => p.evaluate(value => {
      const c = { slot: '手繩', tags: [], skills: [], stats: [{ type: Object.keys(stats).find(k => stats[k] === '攻擊'), value }] };
      duplicates.set(c, { check: { checked: false } });
      entries.push({ file: 'b.png', lang: 'zh-TW', cards: [c] });
      document.getElementById('send').onclick();
    }, value);
    await send(80);
    await p.waitForURL(/gear\.html/);
    assert.deepEqual(await p.evaluate(() => D.gear.bracelet.map(g => g.atk)), [75, 80]);
    // 沒有在等的，或留下來的壞掉了：照樣送得過去
    const want = [75, 80];
    for (const [value, left] of [[45, null], [50, '{oops'], [55, '{"a":1}'], [60, 'null']]) {
      await go('gear-scan');
      await p.waitForFunction(() => bank);
      if (left) await p.evaluate(left => localStorage.setItem('gym5-gear-scan-v1', left), left);
      await send(value);
      await p.waitForURL(/gear\.html/);
      want.push(value);
      assert.deepEqual(await p.evaluate(() => [D.gear.bracelet.map(g => g.atk), localStorage.getItem(SCAN_KEY)]), [want, null]);
    }
  },

  // 裝備比較開在另一個分頁：Chrome 先通知存好的裝備、後通知暫存被刪掉，那個分頁不能再收一次。一批有兩張截圖，兩張都要收到
  async 'scanned gear with a second tab open'({ p, go }) {
    await go('gear');
    const other = await p.context().newPage(), want = [];
    for (const value of [45, 55, 65]) {
      await other.goto(pathToFileURL('gear-scan.html').href);
      await other.waitForFunction(() => bank);
      await other.evaluate(value => {
        for (const v of [value, value + 5]) {
          const c = { slot: '手繩', tags: [], skills: [], stats: [{ type: 'a', value: v }] };
          duplicates.set(c, { check: { checked: false } });
          entries.push({ file: v + '.png', lang: 'zh-TW', cards: [c] });
        }
        document.getElementById('send').onclick();
      }, value);
      await other.waitForURL(/gear\.html/);
      want.push(value, value + 5);
      await p.waitForFunction(n => D.gear.bracelet.length >= n, want.length);
      await p.waitForTimeout(300);   // 多收的那一次會晚一點才出現
      for (const q of [p, other]) assert.deepEqual(await q.evaluate(() => [D.gear.bracelet.map(g => g.atk), readJSON(GEAR_KEY).gear.bracelet.map(g => g.atk), localStorage.getItem(SCAN_KEY)]), [want, want, null]);
    }
    await other.close();
  },

  // 每一頁都分成很多檔案，少了任何一個（或載到了但跑不起來）都要停在說明那一頁，不能動到存檔。人像、擴充功能放進來的檔案少了照樣能用
  'a script that does not load on the calculator page': ctx => lostScripts(ctx, 'index', /總傷害/, ['calc-ui.js', 'calc-compare.js'], ['theme.js', 'data/pairs-all.js', 'data/challenge-lineups.js', 'data/tower-portraits.js', 'hex-zoom.js', 'calc-settings.js', 'calc-analysis.js']),
  'a script that does not load on the teams page': ctx => lostScripts(ctx, 'teams', /加入隊伍/, ['team-io.js'], ['theme.js', 'data/pairs-all.js', 'engine.js', 'grid-board.js']),
  'a script that does not load on the gear page': ctx => lostScripts(ctx, 'gear', /從截圖加入裝備/, ['gear-model.js'], ['theme.js', 'data/pairs-all.js', 'engine.js', 'hex-zoom.js']),

  // 還在載入時按了復原：那時有些檔案還沒到，按鍵會出錯，但頁面照樣要打開
  async 'undo pressed while the page is loading'({ p }) {
    const q = await p.context().newPage();
    let release;
    const held = new Promise(resolve => { release = resolve; });
    await q.route('http://poma.test/**', async route => {
      const { pathname } = new URL(route.request().url());
      if (pathname === '/calc-share.js') await held;
      await route.fulfill({ path: '.' + pathname });
    });
    const failed = q.waitForEvent('pageerror');
    const opened = q.goto('http://poma.test/index.html');
    await q.waitForFunction(() => typeof travel === 'function');
    await q.keyboard.press('Control+z');
    await failed;
    release();
    await opened;
    assert.match(await q.locator('#app').innerText(), /總傷害/);
  },
};

(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    const results = await Promise.all(Object.entries(cases).map(async ([name, run]) => {
      const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } }), errors = [];
      await ctx.route('https://**/*', route => route.abort());
      await ctx.addInitScript(limit);
      const p = await ctx.newPage();
      p.setDefaultTimeout(20000);
      p.on('pageerror', e => errors.push(e.message));
      try { await run({ p, go: file => p.goto(pathToFileURL(file + '.html').href) }); assert.deepEqual(errors, []); } catch (e) { return `${name}: ${e.stack}`; }
      await ctx.close();
    }));
    const failed = results.filter(Boolean);
    if (failed.length) throw new Error(failed.join('\n\n'));
    console.log('saving passed');
  } finally { await browser.close(); }
})();
