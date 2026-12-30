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
      await p.evaluate(() => {
        S.field.weather = 'rain';
        S.field.zone = 'fighting';
        S.actions[0].actor = { atk: 2 };
        render();
      });
      const toggle = key => p.locator(`[data-fk="det:${key}"]`).click();
      await toggle('act:1');
      const [low, high, average] = (await p.locator('.roll-stats').innerText()).match(/\d[\d,]*/g).map(x => Number(x.replaceAll(',', '')));
      assert.ok(low < average && average < high);
      const hits = p.locator('.damage-details .hit-row'), chances = p.locator('.damage-details .hit-row .chance');
      assert.deepEqual(await chances.allTextContents(), ['0%']);
      assert.match(await p.locator('.damage-details .hit-head').innerText(), /實際扣血\s+扣血比例\s+溢出傷害/);
      await p.locator('.formula-detail summary').click();
      assert.match(await p.locator('.factor-group').last().innerText(), /拳頭領域/);
      // 沒有生效的加成：預設收著；缺的條件（對手混亂）補上之後就不再列
      const idle = p.locator('.damage-details .damage-fold', { hasText: '沒有生效的加成' });
      await p.evaluate(() => { S.team[1].grid = [1025080017]; render(); });
      assert.equal(await idle.locator('li').first().isVisible(), false);
      await idle.locator('summary').click();
      const confused = idle.locator('li', { hasText: '對手混亂時威力提升3' });
      // 補上條件之後的傷害，和真的把這一筆的對手改成混亂一樣；前面還有別筆（伽勒爾的熱情）時，也從那一筆之後的狀態算起
      const dealt = async () => Number((await p.locator('.act .hit b').first().innerText()).replaceAll(',', ''));
      const totals = [];
      for (const first of [false, true]) {
        if (first) await p.evaluate(() => { S.actions.unshift({ id: 99, slot: 1, key: M.actionsOf(runPlan(S).units[1]).find(o => o.name === '伽勒爾的熱情').key }); render(); });
        const [, percent, now, met] = (await confused.innerText()).match(/^需要：對手混亂\s+\+([\d.]+)%\s+對手混亂時威力提升3 \+30%\s+([\d,]+) → ([\d,]+)$/).map(x => Number(x.replaceAll(',', '')));
        assert.equal(percent, +(met / now * 100 - 100).toFixed(2));
        assert.match(await idle.locator('summary').innerText(), new RegExp(`補上最多 \\+${percent}%`));
        assert.equal(await dealt(), now);
        await p.evaluate(() => { S.actions.at(-1).foes = { center: { confusion: true } }; render(); });
        assert.deepEqual([await dealt(), await confused.count()], [met, 0]);
        await p.evaluate(() => { delete S.actions.at(-1).foes; render(); });
        totals.push(now);
      }
      assert.ok(totals[1] > totals[0]);
      await p.evaluate(() => { S.actions.shift(); render(); });
      assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), width);
      await p.evaluate(() => { S.foes.center.confusion = true; render(); });
      assert.equal(await confused.count(), 0);
      await p.evaluate(() => { S.foes.center.confusion = false; S.team[1].grid = []; render(); });
      // 現在的傷害是 0、補上條件才有傷害的：沒有百分比可以寫
      await p.evaluate(() => { window.before = pack(); });
      await p.evaluate(() => {
        const pair = Object.values(PAIRS).find(x => x.name.startsWith('鬥子（冠軍）'));
        Object.assign(S, { mode: 'challenge', challenge: { ...S.challenge, weak: 'psychic', def: 9999, spd: 9999 }, field: {} }); S.det['act:1'] = true;
        S.team[1] = { ...blankSlot(pair.id), level: 1, moveLevel: 1, ex6: false, exRole: false };
        S.actions = [{ id: 1, slot: 1, key: M.actionsOf(runPlan({ ...S, actions: [] }).units[1]).find(o => o.name === '光刃之精神劍').key, target: 'center' }];
        render();
      });
      assert.equal(await idle.locator('summary').innerText().then(t => t.split('・').at(-1)), '補上就有傷害');
      assert.match((await idle.locator('li').first().innerText()).replace(/\s+/g, ' '), /^需要：場地變化 有傷害 .* 0 → 1$/);
      // 補上也還是 0 的寫「不變」，排在補上就有傷害的後面
      await p.evaluate(() => {
        const pair = Object.values(PAIRS).find(x => x.name.startsWith('阿爾套裝青綠'));   // 暴風・聖嵐
        S.challenge = { ...S.challenge, count: 1, rule: 'M80', weak: pair.type };
        S.team = [{ ...blankSlot(pair.id), level: 1, moveLevel: 1, ex6: false, exRole: false, potential: 0, grid: pair.grid.map(c => c.cell) }, null, null];
        S.actions = [{ id: 1, slot: 0, key: 'm6158', target: 'center' }];
        render();
      });
      assert.equal(await idle.locator('summary').innerText().then(t => t.split('・').at(-1)), '補上就有傷害');
      assert.deepEqual((await idle.locator('li .stat-line:first-child').allInnerTexts()).map(t => t.replace(/\s+/g, ' ')), ['需要：超級進化 有傷害', '需要：對手混亂 不變']);
      await p.evaluate(() => { putBack(shape(JSON.parse(before))); render(); });
      await toggle('acts:timeline');
      const timeline = p.locator('.timeline');
      await timeline.waitFor();
      assert.match(await timeline.innerText(), /下雨/);
      assert.match(await timeline.innerText(), /攻擊/);
      await click('A/B 比較');
      await click('＋我方行動');
      await toggle('compare:actions');
      const rows = p.locator('button.action-pick');
      await rows.last().waitFor();
      assert.equal(await rows.count(), 2);
      const text = await rows.allTextContents();
      assert.match(text[1], /—/);
      await p.locator('.plan').first().click();
      assert.deepEqual(await rows.allTextContents(), text);
      await p.evaluate(() => {
        S.actions[0].key = 'm6244';
        S.foes.center.hpPct = 0.01;
        S.det['act:1'] = true;
        S.det['acts:analysis'] = true;
        render();
      });
      assert.equal(await hits.count(), 3);
      assert.match(await p.locator('.analysis-body').innerText(), /總溢出傷害 [1-9]/);
      assert.deepEqual(await chances.allTextContents(), ['0%', '100%', '0%']);
      assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), width);
      // 打三個目標、傷害用隨機亂數：合計等於真的把條件補上之後的傷害，加最多的在前面，變少的寫負的
      const gains = await p.evaluate(() => {
        const id = '10098100000', sum = R => Object.values(R.steps[0].hits).reduce((n, hit) => n + hit.avg, 0);   // 美極套裝哈烏的瘋狂電網
        S.team = [{ ...blankSlot(id), grid: PAIRS[id].grid.map(c => c.cell) }, null, null];
        S.rules = [];
        S.foes.center.hpPct = 100;
        Object.assign(S.field, { weather: 'none', zone: 'none', terrain: 'electric' });
        S.config.damageRoll = 'roll';
        const base = { id: 1, slot: 0, key: 'm6015' }, all = x => Object.fromEntries(M.POS.map(pos => [pos, x]));
        const met = [['妖精領域', { field: { zone: 'fairy' } }], ['對手的速度降低', { foes: all({ spe: -1 }) }], ['精神場地', { field: { terrain: 'psychic' } }]];
        const now = sum(runPlan({ ...S, actions: [base] }));
        const want = met.map(([need, over]) => {
          const damage = sum(runPlan({ ...S, actions: [{ ...base, ...over }] })), change = +((damage / now - 1) * 100).toFixed(2);
          return [need, (change > 0 ? '+' : '−') + Math.abs(change) + '%', `平均 合計 ${fmt(now)} → ${fmt(damage)}`];
        });
        S.actions = [base];
        render();
        return want;
      });
      const shown = await p.locator('.inactive li').evaluateAll(rows => rows.map(li => [li.querySelector('.stat-line').firstChild.textContent.replace('需要：', ''), ...[...li.querySelectorAll('.num')].map(x => x.textContent)]));
      assert.deepEqual(shown.filter(row => row.length > 1), gains);
      assert.match(gains[2][1], /^−/);
      // 條件補上了也不會生效的（小剛的對手防禦不會降低）沒有數字
      await p.evaluate(() => {
        const id = '10111900000';   // 阿爾套裝阿渡的破壞光線
        S.team = [{ ...blankSlot(id), grid: PAIRS[id].grid.map(c => c.cell) }, null, null];
        S.actions = [{ id: 1, slot: 0, key: 'm63', target: 'center' }];
        render();
      });
      assert.deepEqual(await p.locator('.inactive li', { hasText: '需要：對手的防禦降低' }).evaluateAll(rows => rows.map(li => li.querySelectorAll('.num').length)), [0]);
      assert.deepEqual(errors, []);
      await p.context().close();
      console.log(width + 'px damage analysis passed');
    }
  } finally {
    await browser.close();
  }
})();
