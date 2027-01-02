// Run from the repository root with Playwright and Chrome installed.
// Uses isolated browser contexts, never the user's saved calculator data.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const width of [390, 1440]) {
      const p = await browser.newPage({ viewport: { width, height: 900 } });
      const errors = [];
      p.on('pageerror', (e) => {
        errors.push(e.message);
        console.log(e.message);
      });
      p.setDefaultTimeout(20000);
      await p.route('https://**/*', (r) => r.abort());
      const go = (file) => p.goto(pathToFileURL(file + '.html').href);
      const click = (name) => p.getByRole('button', { name, exact: true }).click();
      const count = async (n) => assert.equal(await p.locator('.act').count(), n);
      await go('index');
      assert.deepEqual(await p.evaluate(() => [panel, simpleActions]), ['foes', false]);
      const mode = p.getByRole('button', { name: /^對戰模式：/ });
      if (width >= 960) {
        await mode.focus();
        await p.keyboard.press('Tab');
        assert.ok(await p.getByRole('button', { name: /^道館對戰期數：/ }).evaluate(el => {
          const style = getComputedStyle(el);
          const ring = parseFloat(style.outlineWidth) + parseFloat(style.outlineOffset);
          const top = el.closest('.settings').getBoundingClientRect().top;
          return el.matches(':focus-visible') && ring > 0 && el.getBoundingClientRect().top - ring >= top;
        }), '期數選單的焦點外框不應被設定欄頂端裁切');
      }
      await mode.click();
      const modes = p.getByRole('group', { name: '對戰模式', exact: true });
      assert.equal(await modes.locator('[aria-pressed="true"]').innerText(), '道館對戰');
      await p.keyboard.press('ArrowDown');
      await p.keyboard.press('Enter');
      assert.equal(await mode.innerText(), '傷害挑戰');
      assert.ok(await mode.evaluate(el => el === document.activeElement));
      await mode.click();
      await modes.getByRole('button', { name: '道館對戰' }).click();
      // 第 5 次館主選單與收起時的按鈕都標示弱點。
      const leader = p.locator('[data-fk="battle:leader"]');
      assert.equal(await leader.innerText(), '小剛・弱格鬥');
      await leader.click();
      const leaders = p.getByRole('group', { name: '館主', exact: true });
      assert.deepEqual(await leaders.locator('button').evaluateAll(items => items.map(item => [
        item.querySelector('strong').textContent, item.querySelector('small').textContent, item.querySelector('img').getAttribute('src'),
      ])), require('../data/gym5').leaders.map(l => [l.name, '弱' + l.weak, 'data/types/' + l.weakKey + '.png']));
      await p.keyboard.press('Escape');
      if (width < 960) await click('行動計算');
      await count(1);
      await click('＋我方行動');
      await click('＋我方行動');
      await count(3);
      await click('↶ 復原');
      await count(2);
      await p.keyboard.press('Control+z');
      await count(1);
      await p.keyboard.press('Control+Shift+z');
      await count(2);
      await click('↷ 重做');
      await count(3);
      await click('批次編輯');
      await click('全選');
      await click('打左');
      assert.equal(await p.evaluate(() => S.actions.every((a) => a.target === 'left')), true);
      await click('批次編輯');
      await p.locator('.batch-row').first().click();
      await click('複製所選');
      await count(4);
      await click('批次編輯');
      await click('全選');
      await click('刪除所選');
      await count(0);
      await click('↶ 復原');
      await count(4);
      await p.locator('.build-drawer summary').click();
      await p.getByLabel('配置名稱').fill('測試');
      await click('儲存');
      await click('＋我方行動');
      await count(5);
      await p.reload();
      assert.equal(await p.locator('.acts').isVisible(), true);   // 手機留在原本的分頁
      await p.locator('.build-drawer summary').click();
      await click('載入');
      await count(4);
      await click('↶ 復原');
      await count(5);
      await click('A/B 比較');
      // 只在抽取亂數時比較種子，切回最低仍保留種子供下次重播。
      const comparesSeed = () => p.evaluate(() => settingRows(runPlan(S)).some(r => r.label.endsWith('整體亂數種子')));
      const damageMode = p.getByLabel('傷害亂數', { exact: true });
      await damageMode.click();
      const current = p.locator('select:open option:checked, .select-menu:popover-open [aria-pressed="true"]');
      assert.ok(await current.evaluate(el => getComputedStyle(el, '::after').content.includes('✓')));
      await p.keyboard.press('ArrowDown');
      await p.keyboard.press('Enter');
      assert.equal(await comparesSeed(), true);
      await damageMode.selectOption('min');
      assert.equal(await comparesSeed(), false);
      await click('＋我方行動');
      await count(6);
      await p.locator('.plan').first().click();
      await count(5);
      await p.locator('.plan').last().click();
      await click('↶ 復原');
      await count(5);
      await click('↷ 重做');
      await count(6);
      // 設定差異裡的專屬幸運技能要顯示名稱，不是內部代號；選單拿掉的技能（superduper2）和沒有幸運技能一樣
      const lucky = await p.evaluate(() => {
        const t = S.team.find((x) => PAIRS[x?.pairId]?.luckyExclusive?.length), was = t.lucky;
        const skill = PAIRS[t.pairId].luckyExclusive[0];
        const shown = (key) => {
          t.lucky = key;
          const row = settingRows(runPlan(S)).find((r) => r.label.endsWith('幸運技能'));
          return row ? (editingPlan() === 'A' ? row.a : row.b) : '沒有差異';
        };
        const rows = { own: shown(skill.key), removed: shown('superduper2'), none: shown('') };
        t.lucky = was;
        return { ...rows, name: skill.name };
      });
      assert.equal(lucky.own, lucky.name);
      assert.equal(lucky.removed, lucky.none);
      // 傷害挑戰的規則和聲援（開場、逐筆）也是
      assert.deepEqual(await p.evaluate(() => {
        const a = S.actions[0], { mode, challenge } = S, { field } = a;
        a.field = { challengeCheer: false };
        Object.assign(S, { mode: 'challenge', challenge: { ...challenge, seRule: true, cheer: true } });
        const labels = settingRows(runPlan(S)).map((r) => r.label);
        Object.assign(S, { mode, challenge });
        a.field = field;
        return labels.filter((l) => /cheer|rule|聲援|效果絕佳/i.test(l)).sort();
      }), ['對戰・效果絕佳的傷害＋50%', '對戰・聲援', '行動・第 1 筆・場地效果・聲援（傷害挑戰）'].sort());
      // 氣魄（開場、逐筆）列在我方，不列在場地效果
      assert.deepEqual(await p.evaluate(() => {
        const a = S.actions[0], { field } = S, own = a.field;
        S.field = { ...field, syncBuff: 9 };
        a.field = { syncBuff: 8 };
        const labels = settingRows(runPlan(S)).map((r) => r.label);
        S.field = field;
        a.field = own;
        return labels.filter((l) => /syncBuff|氣魄/.test(l)).sort();
      }), ['我方・氣魄', '行動・第 1 筆・我方・氣魄']);
      // 場上和雙方的狀態（開場、逐筆）都寫遊戲的名稱，不是內部代號；同一個代號也是屬性的（電、毒、格鬥），寫的是場地、異常狀態、領域
      assert.deepEqual(await p.evaluate(() => {
        const a = S.actions[0], { field, foes, allies } = S, own = { ...a }, on = (keys) => Object.fromEntries(keys.split(' ').map((k) => [k, true]));
        const circles = [{ region: '伽勒爾', cat: 'phys', level: 2 }, { region: '關都', cat: 'def', level: 1 }];
        S.field = { ...field, weather: 'rain+ex', terrain: 'electric', zone: 'poison+ex', ...on('gaugeAccel physDR specDR oppPhysDR oppSpecDR oppSyncBuff oppNoRaise'), circles };
        S.foes = { ...foes, center: { ailment: 'poison', ...on('brkPhys brkSpec confusion flinch trap restrained noEvade'), rebuff: { poison: -1 } } };
        S.allies = [{ ailment: 'sleep', upPhys: 3, upSpec: 2, upSync: 1 }, ...allies.slice(1)];
        Object.assign(a, { field: { weather: 'hail', terrain: 'grass+ex', zone: 'fighting', circles: circles.slice(0, 1) }, actor: { ailment: 'toxic' }, boosts: { phys: 3, spec: 2, sync: 1, seNext: true, critNext: true }, foes: { left: { ailment: 'freeze' } } });
        const rows = settingRows(runPlan(S)).filter((r) => /^(場地效果|對手|我方開場|行動・第 1 筆)・/.test(r.label));
        Object.assign(S, { field, foes, allies });
        for (const k of Object.keys(a)) delete a[k];
        Object.assign(a, own);
        return rows.map((r) => r.label + '：' + (editingPlan() === 'A' ? r.a : r.b));
      }), [
        ...['天氣：EX 下雨', '場地：電氣場地', '領域：EX 劇毒領域', '我方招式計量槽加速：是', '我方物理減傷：是', '我方特殊減傷：是', '對手物理減傷：是', '對手特殊減傷：是', '對手氣魄提高：是', '對手能力無法提升：是',
          '鬥陣・第 1 個・地區：伽勒爾', '鬥陣・第 1 個・類別：物理', '鬥陣・第 1 個・等級：2', '鬥陣・第 2 個・地區：關都', '鬥陣・第 2 個・類別：防禦', '鬥陣・第 2 個・等級：1'].map((x) => '場地效果・' + x),
        ...['抵抗・毒：-1', '異常狀態：中毒', '物理爆擊狀態：是', '特殊爆擊狀態：是', '混亂：是', '畏縮：是', '束縛：是', '禁止替換：是', '無法閃避：是'].map((x) => '對手・中央・' + x),
        ...['異常狀態：睡眠', '下次物理招式↑：3', '下次特殊招式↑：2', '下次拍組招式↑：1'].map((x) => '我方開場・左・' + x),
        ...['場地效果・天氣：冰雹', '場地效果・場地：EX 青草場地', '場地效果・領域：拳頭領域', '場地效果・鬥陣・第 1 個・地區：伽勒爾', '場地效果・鬥陣・第 1 個・類別：物理', '場地效果・鬥陣・第 1 個・等級：2', '行動者・異常狀態：劇毒',
          '下次增強・下次物理招式↑：3', '下次增強・下次特殊招式↑：2', '下次增強・下次拍組招式↑：1', '下次增強・下次效果絕佳威力提升：是', '下次增強・下次必中要害：是', '對手・左・異常狀態：冰凍'].map((x) => '行動・第 1 筆・' + x),
      ]);
      // 計算、對戰、我方也是：機率效果和亂數種子、輪次和規則組、裝備的條件、匯入裝備的 HP、學院拍組選的招式
      assert.deepEqual(await p.evaluate(() => {
        const { round, ruleSet, config, team } = S;
        Object.assign(S, { round: 15, ruleSet: 1, config: { chanceAssume: 'roll', randomSeed: 5 },
          team: [{ ...blankSlot('10242410001'), moves: [818, 249], extra: { hp: 120 }, gearSet: { pick: {}, conds: [3, 15, 24] } }, { ...blankSlot('10250800000'), gearSet: { pick: {} } }, null] });
        const rows = settingRows(runPlan(S)).filter((r) => /^(計算|對戰)・|^我方・左・(招式|額外能力・HP|推薦裝備・條件)$/.test(r.label));
        Object.assign(S, { round, ruleSet, config, team });
        return rows.map((r) => r.label + '：' + (editingPlan() === 'A' ? r.a : r.b));
      }), ['對戰・輪次：額外對戰 12（含之後）', '對戰・規則組：第 2 組', '計算・機率效果：擲骰', '計算・整體亂數種子：5',
        '我方・左・額外能力・HP：120', '我方・左・招式：水流連打、碎岩', '我方・左・推薦裝備・條件：擊中要害時、晴天時、拳頭領域時']);
      // 招式沒換，只是有一邊沒有發動（瀕死、空位、停用）：不列成換了招式，也不多一列空的。會換型態的拍組（大吾）也一樣
      const moveRows = (pairId, keys, ...plans) => p.evaluate(([pairId, keys, plans]) => {
        const was = { ...S }, kept = comparison;
        const plan = ({ keys: own = keys, paused, ...over }) => shape({ team: [{ pairId }], actions: own.map((key) => ({ slot: 0, key, target: 'center', paused })), ...over });
        const rows = plans.map(([a, b]) => {
          const [inB, inA] = [['A', a, b], ['B', b, a]].map(([name, other, own]) => {
            comparison = { name, data: plan(other) };
            adopt(plan(own));
            otherTotal();
            return settingRows(runPlan(S)).filter((r) => r.label.endsWith('・招式')).map((r) => [r.label, r.a, r.b].join('｜'));
          });
          if (String(inA) !== String(inB)) throw new Error(`在 A 編輯：${inA}\n在 B 編輯：${inB}`);
          return inB;
        });
        comparison = kept;
        Object.assign(S, was);
        return rows;
      }, [pairId, keys, plans]);
      const all = ['m6244', 'sync', 'max', '', 'faint'], forms = ['m10908', 'm354', '', 'sync'], ko = { allies: [{ ko: true }] }, none = { team: [] }, paused = { paused: true };
      assert.deepEqual(await moveRows('10250800000', all, [{}, ko], [{}, none], [ko, none], [{}, paused], [none, { ...none, ...paused }]), [[], [], [], [], []]);
      assert.deepEqual(await moveRows('10090100000', forms, [{}, ko], [{}, none], [paused, {}]), [[], [], []]);
      // 一邊沒有指定招式（用第一招）、另一邊指定了同一招，瀕死時也不算換
      assert.deepEqual(await moveRows('10250800000', [''], [{}, { keys: ['m223'] }], [ko, { keys: ['m223'] }], [ko, { ...ko, keys: ['m223'] }]), [[], [], []]);
      // 真的換了、換拍組跟著變的照列；沒有發動的那一邊照代號寫名稱，停用的不寫「已停用」
      assert.deepEqual(await moveRows('10250800000', ['m6244'], [{}, { ...paused, keys: ['m223'] }]), [['行動・第 1 筆・招式｜剛強破壞之十字劈｜爆裂拳']]);
      assert.deepEqual(await moveRows('10090100000', forms, [ko, { ...ko, keys: ['m10908', 'm322', '', 'sync'] }]), [['行動・第 2 筆・招式｜精神突進｜宇宙力量']]);
      assert.deepEqual(await moveRows('10250800000', all, [{}, { ...none, keys: ['sync', 'max', 'faint', 'm6244', ''] }], [{}, { team: [{ pairId: '10012900000' }], keys: ['m6244'] }]), [
        ['剛強破壞之十字劈｜拍組招式', '擊碎牆壁之格鬥衝擊｜極巨化招式', '超極巨會心一擊｜瀕死退場', '爆裂拳｜剛強破壞之十字劈', '瀕死退場｜預設招式'],
        ['剛強破壞之十字劈｜吸取拳', '擊碎牆壁之格鬥衝擊｜—', '超極巨會心一擊｜—', '爆裂拳｜—', '瀕死退場｜—'],
      ].map((list) => list.map((x, i) => `行動・第 ${i + 1} 筆・招式｜${x}`)));
      // 兩個同名的極巨化招式（青綠（關都）的極巨火爆）：換成另一個也列得出來
      assert.deepEqual(await moveRows('10021800001', ['max'], [{}, { keys: ['max7021'] }]), [['行動・第 1 筆・招式｜極巨火爆（特殊）｜極巨火爆（物理）']]);
      // 推薦裝備：名稱一樣、數值換了也要列；截圖加入的寫標籤和技能
      const slotRows = (...slots) => p.evaluate((slots) => {
        const { team } = S, kept = comparison, plan = (x) => [{ ...blankSlot('10250800000'), ...x }, null, null];
        comparison = { name: 'A', data: { ...JSON.parse(pack()), team: plan(slots[0]) } };
        S.team = plan(slots[1]);
        otherTotal();
        const rows = settingRows(runPlan(S)).map((r) => [r.label, r.a, r.b].join('｜'));
        S.team = team;
        comparison = kept;
        return rows;
      }, slots), gearRows = (...list) => slotRows(...list.map((bracelet) => ({ gearSet: { pick: { bracelet, bandana: null, pin: null }, conds: [] } })));
      const typed = { id: '1', name: 'A', atk: 60, spa: 0, move: 5, sync: 0 }, scanned = { ...typed, move: 0, tags: ['20010001', '20020008'], skills: ['30010103', '30021704'] };
      assert.deepEqual(await gearRows(typed, { ...typed, id: '2' }), []);
      assert.deepEqual(await gearRows(typed, { ...typed, move: 15, sync: 3 }), ['我方・左・推薦裝備・手繩｜A、招式 +5%｜A、招式 +15%、拍組招式 +3%']);
      assert.deepEqual(await gearRows(scanned, { ...scanned, tags: ['20020008'], skills: ['30011704'] }), ['我方・左・推薦裝備・手繩｜A、標籤：一般／伽勒爾、物理招式威力提升3％、冰雹時拍組招式威力提升4％｜A、標籤：伽勒爾、冰雹時招式威力提升4％']);
      assert.deepEqual(await gearRows(typed, { ...scanned, tags: [] }), ['我方・左・推薦裝備・手繩｜A、招式 +5%｜A、物理招式威力提升3％、冰雹時拍組招式威力提升4％']);
      assert.deepEqual(await gearRows(typed, null), ['我方・左・推薦裝備・手繩｜A、招式 +5%｜—']);
      assert.deepEqual(await slotRows({ extra: { atk: 50 } }, { extra: { atk: 0 } }), ['我方・左・額外能力・攻擊｜50｜0']);
      // 匯入裝備留下的 0、兩邊都寫「—」的不列
      const bare = { extra: { hp: 0, atk: 0, def: 0, spa: 0, spd: 0, spe: 0 }, gearSet: { pick: {}, conds: [] } };
      assert.deepEqual([await slotRows({}, bare), await slotRows(bare, {})], [[], []]);
      // 舊存檔的「開場前已觸發」：小青、小勝的轉成「不要發動」；有「首次ＨＰ減半時」格子的、阿渡的照舊
      const half = (pairId, name) => p.evaluate(([pairId, name]) => shape({ team: [{ pairId, grid: PAIRS[pairId].grid.filter((c) => c.name === name).map((c) => c.cell) }],
        allies: [{ hpPct: 40, halfHpUsed: true }] }).allies[0], [pairId, name]);
      const moved = { hpPct: 40, hpDropUsed: true }, kept = { hpPct: 40, halfHpUsed: true };
      assert.deepEqual([await half('10287400000'), await half('10242400000'), await half('10242400000', '首次ＨＰ減半時閃避率提升２'), await half('10111000000', '首次ＨＰ６０％時ＨＰ回復4')], [moved, moved, kept, kept]);
      await click('移除方案 A');
      await click('保留方案 B 並結束比較');
      await click('↶ 復原');
      await count(5);
      await click('＋我方行動');
      assert.equal(await p.getByRole('button', { name: '↷ 重做' }).isDisabled(), true);
      if (width < 960) await click('我方隊伍');
      await p.locator('[data-fk="head:ally:0"]').click();
      await p.locator('.pair-trigger').first().click();
      await p.locator('.pair-star').first().click();
      await click('收藏');
      assert.equal(await p.locator('.pair-tile:visible').count(), 1);
      await p.locator('.pair-option:visible').first().click();
      await p.locator('.pair-trigger').first().click();
      await click('最近使用');
      assert.equal(await p.locator('.pair-tile:visible').count(), 1);
      await click('關閉');
      for (const file of ['index', 'teams', 'gear', 'gear-scan']) {
        await go(file);
        assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), width);
      }
      // 三個頁面的幸運技能選單：存檔選的技能是選取狀態，專屬的排在第一組
      const slot = (pairId, lucky) => ({ pairId, level: 200, moveLevel: 5, sa: 0, ex6: true, exRole: false, potential: 0, lucky, gearPct: 0, gearSyncPct: 0, grid: [], extra: {}, moves: [] });
      await p.evaluate((team) => {
        localStorage.setItem('gym5-calc-v1', JSON.stringify({ team }));
        localStorage.setItem('gym5-calc-teams-v1', JSON.stringify([{ id: 't', name: '測試', team }]));
      }, [slot('10356000000', 'arcLucky17087303'), slot('10090000000', 'haste'), slot('10000100000', '')]);
      for (const file of ['index', 'teams', 'gear']) {
        await go(file);
        if (file === 'index') await p.evaluate(() => { S.open.ally = 0; S.det['ally:0:build'] = true; render(); });
        if (file === 'gear') {
          await click('詳細');
          await p.locator('summary', { hasText: '培養' }).click();
        }
        const menu = p.locator('select', { has: p.locator('option[value="superPowered3"]') }).first();
        await menu.waitFor({ state: 'attached' });
        assert.deepEqual(await menu.evaluate((s) => [s.value, s.querySelector('optgroup').label, s.querySelectorAll('optgroup').length]), ['arcLucky17087303', '專屬', 6], file);
      }
      await p.evaluate(() => localStorage.clear());
      // 消耗次數的「剩下一半以下時」：開場可以整場關掉；首次的仍是「開場前已觸發」
      await go('index');
      if (width < 960) await click('我方隊伍');
      const open = (pairId, name) => p.evaluate(([pairId, name]) => {
        adopt(shape({ team: [{ pairId, grid: PAIRS[pairId].grid.filter((c) => c.name === name).map((c) => c.cell) }], allies: [{ hpPct: 40 }] }));
        S.open.ally = 0;
        render();
      }, [pairId, name]);
      await open('10111000000', '首次ＨＰ６０％時ＨＰ回復4');
      assert.equal(await p.getByText('開場前已觸發「首次ＨＰ６０％時ＨＰ回復4」').count(), 1);
      await open('10287400000');
      assert.equal(await p.getByText('被動發動後').count(), 1);
      await p.getByText('不要發動「太晶化的甲殼」').click();
      assert.deepEqual(await p.evaluate(() => S.allies[0]), { hpPct: 40, hpDropUsed: true });
      assert.equal(await p.getByText('被動發動後').count(), 0);
      await open('10015900000');
      assert.match(await p.getByText('被動發動後').textContent(), /，下次物理招式威力增強 \+2 階$/);
      // 換拍組：行動卡和我方卡都說出要重選；再選一次現在顯示的招式就是選定它
      const phone = width < 960, fk = (key) => p.locator(`[data-fk="${key}"]`), tab = (name) => phone ? click(name) : null;
      const KICK = 'm6244';
      const seed = (first, over) => p.evaluate(([first, over, key]) => {
        adopt(shape({ team: [{ pairId: first }, { pairId: '10012900000' }], actions: [{ slot: 0, key, target: 'center' }, { slot: 0, key, target: 'center' }], ...over }));
        S.open.ally = 0;
        S.det = { 'ally:0:build': true, 'ally:0:grid': true, 'acts:optimize': true };
        render();
      }, [first, over, KICK]);
      await seed('10015900000', { actions: [0, 0, 1].map((slot) => ({ slot, key: KICK, target: 'center' })) });
      await tab('我方隊伍');
      assert.equal(await p.getByText(/^有 2 筆行動的招式要到行動清單重選/).count(), 1);
      await tab('行動計算');
      const lost = p.locator('.act').getByText(/原本選的「剛強破壞之十字劈」要重選/);
      assert.equal(await lost.count(), 3);
      // 最佳排軸和收益不受要重選的提示影響，每一列也不重複它
      for (const mode of ['grid', 'orders']) {
        await fk('opt:' + mode).click();
        await p.locator('.opt-row').first().waitFor();
        assert.equal(await p.locator('.opt-row').getByText(/要重選/).count(), 0);
      }
      await p.locator('.act .action-trigger[aria-label^="第 1 筆・招式"]').click();
      await p.locator(':popover-open [aria-pressed="true"]').click();
      assert.equal(await lost.count(), 2);
      // 要重選的那一筆換了順序才多出來的警告（尚未開放）照樣排除
      await seed('10146000000', { actions: ['m8212', KICK].map((key) => ({ slot: 0, key, target: 'center' })) });
      assert.deepEqual(await p.evaluate(() => runPlan(S).steps.map((s) => s.warn.length)), [0, 1]);
      await fk('opt:orders').click();
      await p.getByText(/排除新增警告或招式不符的 1 組/).waitFor();
      assert.equal(await p.locator('.opt-row').count(), 0);
      // 我方卡片標題的按鈕：卡片收著也能換拍組、移除；移除後就地復原，培養、開場狀態和行動都回來
      await seed('10015900000', { team: [{ pairId: '10015900000', level: 150 }, { pairId: '10012900000' }], allies: [{ hpPct: 40 }], actions: [0, 0, 1].map((slot) => ({ slot, key: KICK, target: 'center' })) });
      await p.evaluate(() => { S.open.ally = null; render(); });
      await tab('我方隊伍');
      const ally = () => p.evaluate(() => [S.team[0]?.pairId, S.team[0]?.level, S.allies[0].hpPct, S.actions.map((a) => a.key), S.open.ally]);
      const start = await ally();
      await fk('ally:0:remove').click();
      assert.deepEqual(await p.evaluate(() => [S.team[0], S.team[1].pairId, S.actions.length]), [null, '10012900000', 3]);
      assert.equal(await p.getByText(/^已移除「.+」，培養仍保留。有 2 筆行動沒有拍組。$/).count(), 1);
      assert.equal(await fk('ally:0:remove').count(), 0);
      await fk('undo').click();
      assert.deepEqual(await ally(), start);
      const swapTo = async (name) => {
        const dialog = p.locator('.unit-top dialog[open]');
        await fk('ally:0:swap').click();
        await dialog.getByRole('searchbox').fill(name);
        await dialog.locator('.pair-option:visible').first().click();
      };
      await swapTo('小勝');
      assert.deepEqual(await p.evaluate(() => [PAIRS[S.team[0].pairId].name.includes('小勝'), S.open.ally, S.bench['10015900000'].level, document.activeElement.dataset.fk]), [true, null, 150, 'ally:0:swap']);
      // 選擇視窗的「設為空位」和移除一樣能就地復原；空位的按鈕直接選拍組，換回來培養還在
      await fk('ally:0:swap').click();
      await click('設為空位');
      assert.equal(await fk('undo').count(), 1);
      await swapTo(await p.evaluate(() => PAIRS['10015900000'].name.split('＆')[1]));
      assert.deepEqual(await p.evaluate(() => [S.team[0].pairId, S.team[0].level]), ['10015900000', 150]);
      // 套用存起來的一隊：說出有幾筆要重選
      await p.evaluate(() => {
        const before = JSON.stringify([S.foes, S.field]);
        localStorage.setItem('gym5-calc-teams-v1', JSON.stringify([{ id: 'x', name: '新隊', team: [{ pairId: '10012900000' }, null, null] }]));
        S.actions.forEach((a) => { a.key = 'm6244'; });
        useSaved('x', 'team');
        if (before !== JSON.stringify([S.foes, S.field])) throw new Error('套用隊伍改動了對手或場上設定');
      });
      assert.equal(await p.getByText('已套用「新隊」。有 2 筆行動的招式要重選。').count(), 1);
      const PUNCH = await p.evaluate(() => 'm' + PAIRS['10250800000'].moves.find((m) => m.name === '爆裂拳').id);
      const punch = { slot: 0, key: PUNCH, target: 'center' };
      // 出招前超過兩行才收合。摘要顯示每組的數量、圖示和階段，滑鼠提示保留所有位置。
      {
        const field = { zone: 'fighting+ex', circles: [{ region: '卡洛斯', cat: 'spec', level: 1 }], syncBuff: 9 };
        const shared = { spd: -6, rebuff: { fighting: -3 } };
        const foes = {
          left: { ...shared, def: -4, brkPhys: true, ailment: 'poison', flinch: true, confusion: true, restrained: true },
          center: { ...shared, atk: 3, def: -3, brkSpec: true, ailment: 'toxic', flinch: true, trap: true },
          right: { ...shared, def: -3, brkPhys: true, brkSpec: true, ailment: 'toxic', confusion: true, trap: true },
        };
        const action = { ...punch, field, foes, actor: { spa: 6, spe: 2, crit: 3 }, boosts: { phys: 3 } };
        await seed('10250800000', { mode: 'challenge', challenge: { weak: 'fighting', count: 3 }, actions: [action, action] });
        await tab('行動計算');
        const summary = p.locator('.stage-summary').first(), toggle = summary.locator('.stage-toggle');
        await toggle.waitFor();
        assert.deepEqual(await toggle.locator('.stage-count b:not([data-swatch])').allTextContents(), ['2', '6', '20']);
        assert.equal(await toggle.locator('[data-swatch]').textContent(), '卡洛斯');
        assert.match(await toggle.locator('.ally .stage-peek').textContent(), /↑3 .*↑9/);
        assert.match(await toggle.locator('.foe').getAttribute('title'), /對手全體 特防 ↓6[\s\S]*中央 攻擊 ↑3[\s\S]*右 束縛/);
        assert.equal(await summary.locator('.stage-list').isVisible(), false);
        const before = await p.evaluate(() => pack());
        await toggle.press('Enter');
        assert.deepEqual(await summary.locator('.stage-list > strong').allInnerTexts(), ['場上', '我方增強', '我方', '對手全體', '左', '中央', '右']);
        assert.equal(await summary.locator('.stage-chip:visible').count(), 28);
        assert.equal(await p.locator('.stage-toggle[aria-expanded="true"]').count(), 1);
        await p.evaluate(() => render());
        assert.equal(await toggle.getAttribute('aria-expanded'), 'true');
        await toggle.click();
        assert.equal(await toggle.getAttribute('aria-expanded'), 'false');
        // 重畫當下就收合，不等 ResizeObserver：捲到新卡片之後，上面的高度不能再變
        assert.equal(await p.evaluate(() => { render(); return app.querySelectorAll('.stage-summary.is-long').length; }), 2);
        assert.equal(await p.evaluate(() => pack()), before);
        if (!phone) {
          // 同一筆行動換欄寬，兩行內直接列出，縮窄後再收合。
          await seed('10250800000', { actions: [{ ...punch, actor: { spa: 3, spe: -2, crit: 3, def: 2, acc: 3 } }] });
          await summary.locator('.stage-list').waitFor();
          await p.setViewportSize({ width: 960, height: 900 });
          await toggle.waitFor();
          await p.setViewportSize({ width, height: 900 });
          await toggle.waitFor({ state: 'hidden' });
          assert.equal(await summary.locator('.stage-chip:visible').count(), 9);
        }
      }
      // 選的對手不在場或已經倒下：說出改打哪一隻；全部不在場時說出 0 的原因
      await seed('10250800000', { actions: [punch, punch], foes: { center: { hpPct: 0.01 } } });
      assert.equal(await p.getByText(/^中央 .+已經倒下，改打左 /).count(), 1);
      await seed('10250800000', { actions: [punch], foes: { center: { present: false } } });
      assert.equal(await p.getByText(/^中央 .+不在場，改打左 /).count(), 1);
      assert.match(await p.locator('.act .hit small').first().textContent(), /^左 /);
      await p.evaluate(() => { for (const at of ['left', 'right']) S.foes[at].present = false; render(); });
      assert.equal(await p.getByText('傷害是 0（場上已經沒有對手）').count(), 1);
      // 傷害挑戰也能勾道館對戰的聲援，逐筆也能改。和道館對戰的分開存：舊存檔在道館對戰勾過的（開場、行動裡）不算進來，切回去也還在
      const cheer = fk('field:cheer'), sum = () => p.evaluate(() => runPlan(S).total);
      await seed('10250800000', { mode: 'challenge', actions: [punch] });
      const plain = await sum();
      await seed('10250800000', { mode: 'challenge', cheer: true, actions: [{ ...punch, field: { cheer: true } }] });
      await tab('我方隊伍');
      assert.deepEqual([await sum(), await cheer.isChecked()], [plain, false]);
      await cheer.click();
      assert.equal(await cheer.isChecked(), true);
      assert.ok(await sum() > plain);
      await tab('行動計算');
      const single = await p.evaluate(() => { const key = `act:${S.actions[0].id}:field`; S.det[key] = true; render(); return key; });
      const actCheer = fk(single + ':challengeCheer'), actGymCheer = fk(single + ':cheer');
      assert.equal(await actCheer.isChecked(), true);
      await actCheer.click();
      assert.equal(await sum(), plain);
      // 存檔再打開，兩個模式的都還在；激鬥訓練和塔沒有這一項，也不說「已改」
      assert.deepEqual(await p.evaluate(() => { const d = shape(JSON.parse(pack())); return [d.cheer, d.challenge.cheer, d.actions[0].field]; }), [true, true, { cheer: true, challengeCheer: false }]);
      for (const [mode, boxes, hint] of [['challenge', [1, 0, 1], ['已改 1 項']], ['gym', [1, 1, 0], ['已改 1 項']], ['sparring', [0, 0, 0], []], ['tower', [0, 0, 0], []]]) {
        await p.evaluate((mode) => { S.mode = mode; render(); }, mode);
        assert.deepEqual([await cheer.count(), await actGymCheer.count(), await actCheer.count()], boxes, mode);
        assert.deepEqual(await fk('det:' + single).locator('small').allTextContents(), hint, mode);
        if (mode === 'gym') assert.deepEqual([await cheer.isChecked(), await actGymCheer.isChecked()], [true, true]);
      }
      // 傷害挑戰也能加道館對戰的規則「效果絕佳的傷害＋50%」，算法（加算、乘算）和道館對戰共用；其他模式沒有這個勾選
      const seRule = fk('challenge:seRule'), multiply = fk('rules:seMode:multiply'), RULE_S = '效果絕佳的傷害＋50%';
      const labels = () => p.evaluate(() => battleLabels(S));
      await seed('10250800000', { mode: 'challenge', challenge: { cheer: true }, actions: [punch] });
      await tab('對手設定');
      assert.deepEqual([await seRule.isChecked(), await multiply.count(), await labels()], [false, 0, ['傷害挑戰', '格鬥弱點', '單體']]);
      const without = await sum();
      await seRule.click();
      assert.equal(await p.getByText('加算／乘算的選擇和道館對戰共用').count(), 1);
      const added = await sum();
      assert.ok(added > without);
      await multiply.click();
      assert.ok(await sum() > added);   // 聲援已經加算，乘算比加算多
      assert.deepEqual(await labels(), ['傷害挑戰', '格鬥弱點', '單體', RULE_S]);
      assert.deepEqual(await p.evaluate(() => { const d = shape(JSON.parse(pack())); return [d.challenge.seRule, d.seMode]; }), [true, 'multiply']);
      // 設定差異：有這條規則才列算法
      assert.deepEqual(await p.evaluate(() => [false, true].map((seRule) => {
        const rows = settingChanges(planSettings({ ...S, challenge: { ...S.challenge, seRule } }), planSettings({ ...S, challenge: { ...S.challenge, seRule }, seMode: null }));
        return rows.map(([path]) => path.join('.'));
      })), [[], ['battle.seMode']]);
      for (const mode of ['gym', 'sparring', 'tower']) {
        await p.evaluate((mode) => { S.mode = mode; S.det['gym:rules'] = true; render(); }, mode);
        assert.equal(await seRule.count(), 0, mode);
        if (mode === 'gym') assert.equal(await multiply.getAttribute('aria-pressed'), 'true');
      }
      // 打完數字後的第一下就有作用（按下和放開之間隔一下，和真的滑鼠、手指一樣），數字和那一下各是一步復原
      const press = async (target) => {
        await target.scrollIntoViewIfNeeded();
        const b = await target.boundingBox();
        await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
        await p.mouse.down();
        await p.waitForTimeout(60);
        await p.mouse.up();
      };
      const level = fk('ally:0:level'), stored = () => p.evaluate(() => JSON.parse(localStorage.getItem('gym5-calc-v1')).team[0].level);
      await seed('10250800000');
      await tab('我方隊伍');
      await level.fill('150');
      await press(fk('ally:0:ex6'));
      await p.waitForFunction(() => S.team[0].level === 150 && S.team[0].ex6 === false);
      await click('↶ 復原');
      assert.deepEqual(await p.evaluate(() => [S.team[0].level, S.team[0].ex6]), [150, true]);
      await click('↶ 復原');
      assert.equal(await p.evaluate(() => S.team[0].level), 200);
      // 上下限原本停用的按鈕，輸入新預算時就應能按，第一次按下就調整 2 點。
      const budget = fk('ally:0:budget'), plus = fk('ally:0:budget:+'), minus = fk('ally:0:budget:-');
      assert.ok(await plus.isDisabled());
      await budget.fill('64');
      assert.ok(await plus.isEnabled());
      await press(plus);
      await p.waitForFunction(() => S.team[0].gridBudget === 66);
      await budget.fill('40');
      await budget.press('Enter');
      await p.waitForFunction(() => S.team[0].gridBudget === 60 && !redrawDue);
      assert.ok(await minus.isDisabled());
      await budget.fill('64');
      assert.ok(await minus.isEnabled());
      await press(minus);
      await p.waitForFunction(() => S.team[0].gridBudget === 62);
      // 那一下打開的視窗、選單、下拉選單不會被重畫關掉；總傷害和存檔不用等
      const total = () => p.locator('.tally-sum b').first().textContent(), real = () => p.evaluate(() => fmt(runPlan(S).total));
      const before = await total();
      await level.fill('140');
      await press(p.locator('.pair-trigger').first());
      await p.waitForTimeout(100);
      const box = p.locator('.pair-dialog[open]');
      assert.equal(await box.isVisible(), true);
      assert.deepEqual([await total(), await stored()], [await real(), 140]);
      assert.notEqual(await total(), before);
      // 搜尋的結果不用捲就看得到，結果變少時搜尋欄留在原處；窄的視窗篩選先收起來，寬的一直顯示
      const search = box.getByRole('searchbox'), top = async () => (await search.boundingBox()).y, at = await top();
      await search.fill('小勝');
      assert.equal(await top(), at);
      assert.equal(await box.locator('.pair-tile:visible').first().evaluate((el) => el.getBoundingClientRect().bottom < innerHeight), true);
      assert.deepEqual([await box.locator('.pair-fold').isVisible(), await box.locator('.pair-filters').isVisible()], [phone, !phone]);
      if (phone) await box.locator('.pair-fold').click();
      // 剛點選的分類，游標還在上面時底色也是選取的顏色，字才看得到
      const chip = box.locator('.pair-filter-text button').first();
      await chip.click();
      assert.equal(await chip.evaluate((el) => getComputedStyle(el).backgroundColor === getComputedStyle(el).borderColor), true);
      if (phone) assert.equal(await box.locator('.pair-fold').textContent(), '篩選（1）');
      await click('關閉');
      await p.waitForFunction(() => !redrawDue);
      await level.fill('130');
      const select = await fk('ally:0:lucky').elementHandle();
      await press(fk('ally:0:lucky'));
      await p.waitForTimeout(100);
      assert.deepEqual([await select.evaluate((el) => el.isConnected), await total(), await stored()], [true, await real(), 130]);
      // 觸控的 click 在放開之後才來，先不重畫；手指從下拉選單開始捲動（取消）也算放開
      const touch = (target, types) => target.evaluate((el, types) => types.forEach((type) => el.dispatchEvent(new PointerEvent(type, { bubbles: true, pointerType: 'touch' }))), types);
      const ex6 = await fk('ally:0:ex6').elementHandle();
      await touch(ex6, ['pointerdown', 'pointerup']);
      await p.waitForTimeout(100);
      assert.equal(await ex6.evaluate((el) => el.isConnected), true);
      await p.waitForFunction(() => !redrawDue);
      await level.fill('125');
      await touch(fk('ally:0:lucky'), ['pointerdown', 'pointercancel']);
      await level.blur();
      await p.waitForFunction(() => !redrawDue && S.team[0].level === 125);
      if (!phone) {
        await level.fill('120');
        await press(fk('share'));
        await p.waitForTimeout(100);
        assert.equal(await p.locator(':popover-open').count(), 1);
        await p.keyboard.press('Escape');
      }
      // 「配置存檔」開著時打完數字再點名稱欄，可以直接打字
      await p.locator('.build-drawer summary').click();
      await level.fill('110');
      await press(p.getByLabel('配置名稱'));
      await p.waitForFunction(() => !redrawDue);
      await p.keyboard.type('abc');
      assert.equal(await p.getByLabel('配置名稱').inputValue(), 'abc');
      await p.locator('.build-drawer summary').click();
      // 提示裡的「復原」退回它說的那一步，不是剛打的數字
      await p.evaluate(() => undoable('team', '測試清空。', () => { S.actions = []; }));
      await level.fill('100');
      await press(p.locator('.notice', { hasText: '測試清空。' }).getByRole('button', { name: '復原' }));
      await p.waitForFunction(() => S.actions.length === 2 && S.team[0].level === 110);
      // 打完數字後的第一下也能打開算式；兩個數字之後，提示裡的「復原」照樣退回它說的那一步
      await tab('行動計算');
      await p.evaluate(() => { const { id } = S.actions[0]; Object.assign(S.det, { [`act:${id}`]: true, [`act:${id}:actor`]: true }); render(); });
      const hp = p.locator('.act').first().getByRole('spinbutton').first();
      await hp.fill('44');
      await press(p.locator('.formula-detail summary').first());
      await p.waitForFunction(() => !redrawDue);
      assert.equal(await p.locator('.formula-detail').first().evaluate((el) => el.open), true);
      // 「恢復沿用」把焦點放回數字欄，接著打字是換掉整個數字
      await p.locator('.act').first().locator('[data-fk$=":hpPct:reset"]').click();
      await p.keyboard.type('30');
      await p.keyboard.press('Enter');
      await p.waitForFunction(() => !redrawDue);
      assert.equal(await hp.inputValue(), '30');
      await tab('我方隊伍');
      await p.evaluate(() => undoable('team', '測試清空。', () => { S.actions = []; }));
      await p.evaluate(() => { for (const level of [90, 80]) { S.team[0].level = level; renderTyped(); } app.querySelector('[data-fk="undo"]').click(); });
      assert.deepEqual(await p.evaluate(() => [S.actions.length, S.team[0].level]), [2, 110]);
      // 第一次修改就是打數字：直接按「復原」也有作用
      await p.evaluate(() => { histories.clear(); render(); });
      await level.fill('100');
      await press(fk('history:undo'));
      await p.waitForFunction(() => S.team[0].level === 110);
      // 打完數字直接按配置優化、＋我方行動，用的是新的數字
      if (!phone) {
        await level.fill('100');
        await press(fk('opt:grid'));
        await p.locator('.opt-row').first().waitFor();
        assert.equal(await p.locator('.opt-results strong, .optimizer strong').first().textContent(), '目前總傷害 ' + await real());
        await fk('ally:0:hp').last().fill('0');
        await press(fk('acts:add'));
        await p.waitForFunction(() => S.actions.length === 3);
        assert.equal(await p.evaluate(() => S.actions[2].slot), 1);
      }
      // 打開下一張我方卡、對手卡，剛按的標題留在原處
      for (const kind of phone ? ['ally:1'] : ['ally:1', 'foe:center']) {   // 手機的對手設定頁不夠長，沒得捲
        if (kind === 'foe:center') await fk('head:foe:left').click();
        const head = fk('head:' + kind);
        await head.evaluate((el) => { el.style.scrollMarginTop = '150px'; el.scrollIntoView(); });
        const y = (await head.boundingBox()).y;
        await head.click();
        assert.ok(Math.abs((await head.boundingBox()).y - y) < 2, kind);
      }
      // 手機版三個分頁都看得到總傷害；列印時不蓋住設定
      if (phone) for (const name of ['對手設定', '我方隊伍', '行動計算']) {
        await click(name);
        for (const y of [0, 1e6]) {
          await p.evaluate((top) => scrollTo(0, top), y);
          const b = await p.locator('.tally').boundingBox();
          assert.ok(b.y >= 0 && b.y + b.height <= 901, `${name} 的總傷害在畫面外`);
        }
      }
      // 手機第一次打開「行動計算」就看得到行動；新增的卡片不被分頁列蓋住；分頁列的「復原」在原地就能按
      if (phone) {
        await seed('10250800000', { actions: [punch, punch, punch] });
        await p.reload();
        await click('對手設定');
        await p.evaluate(() => { panelScroll.clear(); scrollTo(0, 0); });
        await click('行動計算');
        const box = (el) => el.evaluate((x) => { const { top, bottom } = x.getBoundingClientRect(); return { top, bottom }; });
        const tabs = p.locator('.calc-tabs'), undo = p.getByRole('button', { name: '復原上一步', exact: true });
        assert.ok(Math.abs((await box(tabs)).top) < 2);
        assert.ok((await box(p.locator('.act').first())).top < 300);
        await p.setViewportSize({ width, height: 600 });
        await click('＋我方行動');
        assert.ok((await box(p.locator('.act').last())).top >= (await box(tabs)).bottom);
        await undo.click();
        await count(3);
        // 批次編輯：按鈕貼著分頁列時按下去，「復原」的提示也在清單上方看得到
        await p.evaluate(() => { for (let i = 0; i < 9; i++) S.actions.push({ ...S.actions[0], id: ++S.seq }); render(); });
        await click('批次編輯');
        await click('全選');
        const left = p.getByRole('button', { name: '打左', exact: true });
        await left.evaluate((el) => scrollBy(0, el.getBoundingClientRect().top - tabsHeight() - 4));
        assert.ok((await box(left)).top < (await box(tabs)).bottom + 10);
        await left.click();
        assert.deepEqual(await p.evaluate(() => {
          const note = app.querySelector('[data-fk="undo"]').closest('.notice'), { top, bottom } = note.getBoundingClientRect(), [from, to] = clearRoom();
          return [note.firstChild.textContent, top >= from - 1, bottom <= to + 1, note.nextElementSibling.className];
        }), ['已批次編輯 12 筆行動。', true, true, 'acts']);
        // 下一次編輯會收掉提示：按的那張卡片留在原位（提示已經捲到上面，或還看得到）
        for (const n of [7, 0]) {
          const card = p.locator('.act').nth(n);
          if (n) await card.evaluate((el) => scrollBy(0, el.getBoundingClientRect().top - tabsHeight() - 60));
          const { top } = await box(card);
          assert.equal(await p.evaluate(() => app.querySelector('[data-fk="undo"]').getBoundingClientRect().top > tabsHeight()), n === 0);
          await card.locator('[data-fk$=":pause"]').click();
          assert.equal(await p.locator('[data-fk="undo"]').count(), 0);
          assert.ok(Math.abs((await box(card)).top - top) < 1);
          await undo.click();
          await undo.click();
          await click('批次編輯');
          await click('全選');
          await left.click();
        }
        await p.locator('[data-fk="undo"]').click();
        assert.equal(await p.evaluate(() => S.actions.some((a) => a.target === 'left')), false);
        // 提示還在時切到別的分頁編輯，也停在原來的位置（清單沒有顯示，量不到位置；假的捲動見下面）
        await click('批次編輯');
        await click('全選');
        await left.click();
        await click('我方隊伍');
        assert.deepEqual(await p.evaluate(() => {
          scrollTo(0, 100);
          const y = scrollY, real = draw, noted = !!app.querySelector('[data-fk="undo"]');
          draw = (err) => { real(err); scrollTo(0, 0); };
          app.querySelector('[data-fk="field:syncBuff:+"]').click();
          draw = real;
          return [noted, !!app.querySelector('[data-fk="undo"]'), y, scrollY];
        }), [true, false, 100, 100]);
        await undo.click();
        await undo.click();
        await click('行動計算');
        await undo.click();
        await count(3);
        // 重畫之後停在原來的位置（Safari 和 Firefox 換掉整頁時會自己捲動，這裡用假的捲動代替）
        assert.deepEqual(await p.evaluate(() => {
          const y = scrollY, real = draw;
          draw = (err) => { real(err); scrollTo(0, 0); };
          render();
          draw = real;
          return [y > 0, scrollY === y];
        }), [true, true]);
        // 重新整理時，瀏覽器會回到上次看的位置：圖片還沒下載完也不能被拉回頂端
        {
          const slow = (route) => new Promise((done) => setTimeout(done, 1500)).then(() => route.continue()).catch(() => {});
          await p.route('**/*.png', slow);
          await p.reload({ waitUntil: 'domcontentloaded' });
          await p.waitForFunction(() => scrollY > 0, null, { timeout: 1000 });
          assert.equal(await p.evaluate(() => document.readyState), 'interactive');
          await p.unroute('**/*.png', slow);
          await p.waitForLoadState();
        }
        // 打完數字、還沒重畫時，兩顆「復原」都已經能按
        assert.deepEqual(await p.evaluate(() => {
          S.open.ally = 0; editHistory().past.length = 0; render();
          const off = () => [...app.querySelectorAll('[data-fk^="history:undo"]')].map((b) => b.disabled);
          const before = off(), n = app.querySelector('input[type="number"][data-fk="ally:0:hp"]');
          n.value = 50; n.dispatchEvent(new Event('change', { bubbles: true }));
          return [before, off()];
        }), [[true, true], [false, false]]);
        await undo.click();
        await p.setViewportSize({ width, height: 900 });
        await click('A/B 比較');
        assert.match(await p.locator('.tally-sum').innerText(), /^方案 B 總傷害/);
        await p.evaluate(() => setComparison(null));
      }
      await p.emulateMedia({ media: 'print' });
      if (phone) assert.equal(await p.locator('.action-dock').evaluate((el) => getComputedStyle(el).position), 'static');
      await p.emulateMedia({ media: null });
      // 對手的八項能力都能改：單筆改的會沿用到下一筆，算進傷害、寫在「出招前」，選「沿用」就還原；開場狀態也能改
      {
        const sync = { slot: 0, key: 'sync', target: 'center' }, dmg = () => p.evaluate(() => runPlan(S).steps.map((s) => s.dmg));
        await seed('10141000000', { mode: 'challenge', challenge: { weak: 'dark', count: 3 }, actions: [sync, { ...sync }] });   // 阿波羅的拍組招式：對手的速度降得越低越強（降 6 階 2 倍），打完再降 2 階
        await tab('行動計算');
        const foeTab = (id, group) => fk(`act:${id}:foes:group:${group}`).click();
        const openFoes = async (id, group) => {
          await fk(`det:act:${id}:foes`).click();
          if (group) await foeTab(id, group);
        };
        const ability = p.getByRole('table', { name: '第 1 筆・對手能力' });
        const resistance = p.getByRole('table', { name: '第 1 筆・對手抵抗與爆擊' });
        const [first, second] = await p.evaluate(() => S.actions.map(a => a.id));
        await openFoes(first, 'defense');
        await openFoes(second, 'defense');
        const was = await dmg(), doubled = async () => (await dmg()).map((n, i) => Math.round(n / was[i] * 10) / 10);
        const speedChips = () => p.locator('.act').nth(1).locator('.stage-chip.foe').filter({ hasText: '速度' }).allTextContents();
        assert.deepEqual(await ability.locator('thead th').allTextContents(), ['能力', '左對手', '中央對手', '右對手']);
        assert.deepEqual(await ability.locator('.matrix-name').allTextContents(), ['攻擊', '特攻', '防禦', '特防', '速度', '命中率', '閃避率', '要害等級']);
        assert.equal(await fk(`act:${first}:center:def`).locator('option[value="-6"]').count(), 1);
        await foeTab(first, 'break');
        assert.ok((await resistance.locator('.matrix-name').allTextContents()).includes('惡抵抗'));
        await foeTab(first, 'defense');
        // 窄欄以可點的圖示代替名稱，三個位置的選單仍能完整顯示。
        await p.setViewportSize({ width: phone ? 320 : 1000, height: 900 });
        assert.ok(await ability.evaluate(table => {
          const bounds = table.getBoundingClientRect();
          return [...table.tBodies[0].rows].every(row => {
            const menus = row.querySelectorAll('td select');
            return menus.length === 3 && [...menus].every(menu => {
              const rect = menu.getBoundingClientRect();
              return rect.width > 0 && rect.left >= bounds.left && rect.right <= bounds.right;
            });
          });
        }));
        if (phone) {
          await ability.getByRole('button', { name: '速度', exact: true }).click();
          assert.equal(await ability.locator('.matrix-tip:popover-open').textContent(), '速度');
          await p.keyboard.press('Escape');
        } else assert.ok(await ability.locator('.matrix-name').first().isVisible());
        await p.setViewportSize({ width, height: 900 });
        await fk(`act:${first}:center:spe`).selectOption('-6');
        assert.deepEqual([await doubled(), await fk(`act:${second}:center:spe`).locator('option:checked').textContent()], [[2, 1.5], '沿用（-6）']);
        assert.deepEqual(await speedChips(), ['左 速度 ↓2', '中央 速度 ↓6', '右 速度 ↓2']);
        const allSpeed = ability.getByLabel('第 1 筆・全體・速度', { exact: true });
        await allSpeed.selectOption('-6');
        assert.deepEqual(await speedChips(), ['對手全體 速度 ↓6']);
        await allSpeed.selectOption('inherit');
        assert.deepEqual([await dmg(), await p.evaluate(() => S.actions[0].foes)], [was, undefined]);
        await tab('對手設定');
        // 阿波羅依速度降幅增傷，開場速度可以直接調整，不用展開進階設定。
        await p.evaluate(() => { S.open.foe = 'center'; render(); });
        await fk('foe:center:spe:set:-6').click();
        assert.deepEqual([await doubled(), await fk('det:foe:center:start').locator('small').textContent(), await p.locator('.foe-start').getByText('開場是 0').isVisible()], [[2, 1.5], '照開場', true]);
        await fk('foe:center:spe:set:0').click();
        assert.deepEqual([await dmg(), await p.evaluate(() => S.foes.center)], [was, { rebuff: {} }]);
        // 對手的閃避率算進「沒命中」旁邊的機率
        await seed('10250800000', { actions: [{ ...punch, foes: { center: { eva: 6 } } }] });
        await tab('行動計算');
        const miss = () => p.locator('.act').getByText('沒命中').textContent();
        assert.equal(await miss(), '沒命中75%');
        // 選單的範圍和圖示：小剛的對手防禦最低 0，要害等級 0～3
        const punchId = await p.evaluate(() => S.actions[0].id);
        await openFoes(punchId, 'defense');
        const abilityNames = () => ability.locator('.matrix-name').allTextContents();
        assert.deepEqual(await abilityNames(), ['閃避率']);
        assert.equal(await fk(`act:${punchId}:center:eva`).inputValue(), '6');
        await click('顯示全部');
        const ranges = menus => menus.evaluateAll(list => list.map(s => [s.options[0].value, s.options[1].value, s.options[s.length - 1].value]));
        const normal = ['inherit', '-6', '6'];
        assert.deepEqual(await ranges(ability.locator('td select[data-fk*=":center:"]')),
          [normal, normal, ['inherit', '0', '6'], normal, normal, normal, normal, ['inherit', '0', '3']]);
        const icons = table => table.locator('.matrix-label img:visible').evaluateAll(list => Promise.all(list.map(async img => {
          await img.decode();
          return img.src.split('/').pop();
        })));
        assert.deepEqual(await icons(ability), ['atk-lower.png', 'spa-lower.png', 'def-lower.png', 'spd-lower.png', 'spe-lower.png', 'acc-lower.png', 'eva-lower.png', 'crit-raise.png']);
        await click('只看已改');
        assert.deepEqual(await abilityNames(), ['閃避率']);
        await foeTab(punchId, 'break');
        const fighting = fk(`act:${punchId}:center:fighting`);
        assert.deepEqual(await ranges(fighting), [['inherit', '-3', '3']]);
        assert.ok((await icons(resistance)).includes('fighting-lower.png'));
        await fighting.selectOption('-3');
        assert.deepEqual(await p.evaluate(() => S.actions[0].foes.center), { eva: 6, rebuff: { fighting: -3 } });
        // 全體招式：各對手的機率不同時寫範圍
        await seed('10012900000', { actions: [{ slot: 0, key: 'm6186', target: 'center', foes: { center: { eva: 6 }, left: { eva: -6 } } }] });
        assert.equal(await miss(), '沒命中0–50%');
        // 只有無法閃避的中央命中，兩側沒命中，全體擊倒率仍要列出。
        await seed('10012900000', { rules: [], actions: [{ slot: 0, key: 'm6186', miss: true, foes: { center: { noEvade: true } } }] });
        await p.evaluate(() => { S.det[`act:${S.actions[0].id}`] = true; render(); });
        assert.equal(await p.locator('.stat-line').filter({ hasText: '同時擊倒全部目標' }).locator('b').textContent(), '0%');
        // 劇毒等持續傷害打倒的對手：勾「已倒下」，這一筆起不在場，下一筆的表也沒有牠；取消就還原。對手 HP 無限的關卡沒有這一列，之前勾的不算
        await seed('10012900000', { rules: [], actions: [1, 2].map(() => ({ slot: 0, key: 'm6186', target: 'left' })) });
        const [before, after] = await p.evaluate(() => S.actions.map(a => a.id)), fallen = fk(`act:${before}:left:fallen`);
        const places = () => p.locator('.act').evaluateAll(cards => cards.map(card => [...card.querySelectorAll('.hit:not(.is-sum) small')].map(x => x.textContent[0]).join('')));
        await openFoes(before);
        await openFoes(after);
        assert.deepEqual(await places(), ['左中右', '左中右']);
        await fallen.check();
        assert.deepEqual(await places(), ['中右', '中右']);
        assert.deepEqual(await p.getByRole('table', { name: '第 2 筆・對手狀態' }).locator('thead th').allTextContents(), ['狀態', '中央對手', '右對手']);
        assert.match(await fk(`det:act:${before}:foes`).innerText(), /已改 1 項/);
        assert.match(await p.locator('.tally-foes .tf').first().innerText(), /剩 0\.0%/);
        await p.evaluate(() => { S.mode = 'challenge'; S.challenge.count = 3; render(); });
        assert.deepEqual([await fallen.count(), await places()], [0, ['左中右', '左中右']]);
        assert.doesNotMatch(await fk(`det:act:${before}:foes`).innerText(), /已改/);
        await p.evaluate(() => { S.mode = 'gym'; render(); });
        await fallen.uncheck();
        assert.deepEqual([await places(), await p.evaluate(() => S.actions[0].foes)], [['左中右', '左中右'], undefined]);
        await p.getByLabel('第 1 筆・全體・已倒下', { exact: true }).selectOption('on');
        assert.equal(await p.locator('.act').getByText('傷害是 0（場上已經沒有對手）').count(), 2);
        // 「對手全體」：場上每一隻的數值和「不計」都一樣才合寫；只有一隻時照寫位置
        const all = (foe) => ({ left: foe, center: foe, right: foe }), one = { mode: 'challenge', challenge: { weak: 'dark', count: 1, rule: 'I' } };
        const raised = ['我方 下次物理招式 ↑1', '我方 下次特殊招式 ↑1'], opened = [...raised, '我方 氣魄 ↑5'];   // 第 2 格可爾妮的「登場時物理／特殊增強」；道館的票券給氣魄
        const chipsOf = async (id, over) => { await seed(id, over); return p.locator('.stage-chip').allTextContents(); };
        assert.deepEqual(await chipsOf('10250800000', { actions: [{ ...punch, crit: '1', foes: all({ def: 2 }) }] }), [...opened, '對手全體 格鬥抵抗 ↓1', '左 防禦 ↑2', '中央 防禦 ↑2 要害不計', '右 防禦 ↑2']);
        // 顏色區分我方與對手，升降看箭頭。
        await seed('10250800000', { actions: [{ ...punch, actor: { spa: 3, spe: -2, ailment: 'burn' }, foes: { center: { atk: 3, spd: -6 } } }] });
        const colors = await p.locator('.stage-chip').evaluateAll(chips =>
          Object.fromEntries(chips.map(chip => [chip.textContent, getComputedStyle(chip).color])));
        assert.ok(colors['我方 特攻 ↑3'] && colors['中央 攻擊 ↑3']);
        assert.notEqual(colors['我方 特攻 ↑3'], colors['中央 攻擊 ↑3']);
        assert.equal(colors['我方 速度 ↓2'], colors['我方 特攻 ↑3']);
        assert.equal(colors['我方 灼傷'], colors['我方 特攻 ↑3']);
        assert.equal(colors['中央 特防 ↓6'], colors['中央 攻擊 ↑3']);
        assert.equal(colors['對手全體 格鬥抵抗 ↓1'], colors['中央 攻擊 ↑3']);
        // 天氣、場地、領域、鬥陣和雙方的狀態也列；狀態時間軸也寫爆擊狀態
        const field = { weather: 'rain', terrain: 'grass+ex', zone: 'poison+ex', circles: [{ region: '帕底亞', cat: 'spec', level: 3 }] };
        assert.deepEqual(await chipsOf('10250800000', { actions: [{ ...punch, field, actor: { ailment: 'burn' }, foes: { ...all({ brkPhys: true, ailment: 'toxic' }), left: { brkPhys: true, brkSpec: true, ailment: 'toxic', noEvade: true } } }] }), ['下雨', 'EX青草場地', 'EX劇毒領域', '帕底亞特殊鬥陣 Lv.3', ...opened, '我方 灼傷', '對手全體 格鬥抵抗 ↓1', '對手全體 物理爆擊狀態', '對手全體 劇毒', '左 特殊爆擊狀態', '左 無法閃避']);
        await p.evaluate(() => { S.det['acts:timeline'] = true; render(); });
        assert.deepEqual([await p.getByText('— → 物理爆擊狀態、特殊爆擊狀態、劇毒、無法閃避', { exact: true }).count(), await p.getByText('— → 物理爆擊狀態、劇毒', { exact: true }).count()], [1, 1]);
        // 下次威力增強和氣魄也列（沒用到的分類也列），用掉之後的那一筆就沒有
        await seed('10250800000', { field: { syncBuff: 2 }, allies: [{ upSpec: 4, upSync: 3 }], actions: [{ ...punch, boosts: { phys: 10, seNext: true } }, punch] });
        assert.deepEqual(await p.locator('.act').evaluateAll((list) => list.map((act) => [...act.querySelectorAll('.stage-chip.ally')].map((x) => x.textContent))),
          [['我方 下次物理招式 ↑10', '我方 下次特殊招式 ↑4', '我方 下次拍組招式 ↑3', '我方 下次效果絕佳威力提升', '我方 氣魄 ↑2'], ['我方 下次特殊招式 ↑4', '我方 下次拍組招式 ↑3', '我方 氣魄 ↑2']]);
        assert.deepEqual(await chipsOf('10141000000', { foes: { left: { present: false } }, actions: [{ ...sync, foes: all({ spe: -6 }) }] }), [...opened, '對手全體 速度 ↓6', '對手全體 格鬥抵抗 ↓1']);
        assert.deepEqual(await chipsOf('10141000000', { ...one, actions: [{ ...sync, foes: all({ spe: -6 }) }] }), [...raised, '中央 速度 ↓6', '中央 格鬥抵抗 ↓1']);
        // 規則「對手不會陷入異常…」的那一句佔一整列，不會擠成一欄
        const immuneId = await p.evaluate(() => S.actions[0].id);
        await openFoes(immuneId);
        const warning = p.locator('.foe-matrix > p.field-picker');
        assert.equal(await warning.textContent(), await p.evaluate(() => E.RULE_ZH.I));
        assert.ok(await warning.evaluate(el => el.offsetWidth === el.parentElement.querySelector('table').offsetWidth));
        assert.equal(await fk(`act:${immuneId}:center:ailment`).count(), 0);
        // 開場狀態的選單：拍組開場就降低的能力（小悠＆暴飛龍）從那個數值開始，也能改回 0；防禦已經有加減鈕，不重複給
        await seed('10019000002', { team: [{ pairId: '10019000002' }], foes: { center: { eva: 1, crit: 2 } } });
        await tab('對手設定');
        await p.evaluate(() => { S.open.foe = 'center'; render(); });
        const hp = fk('foe:center:hp'), slider = fk('foe:center:hp:slider');
        for (const [typed, expected] of [['99.99', '100'], ['50.01', '50'], ['0', '1']]) {
          await hp.fill(typed);
          await hp.press('Tab');
          await p.waitForFunction(() => !redrawDue);
          assert.deepEqual([await hp.inputValue(), await slider.inputValue(), await p.evaluate(() => S.foes.center.hpPct)], [expected, expected, Number(expected)]);
        }
        await slider.fill('37.5');
        assert.equal(await hp.inputValue(), '37.5');
        const advanced = fk('det:foe:center:start');
        await advanced.click();
        await fk('foe:center:atk').waitFor();
        assert.deepEqual(await p.locator('.unit-b .foe-fields select').evaluateAll((list) => list.map((s) => [s.getAttribute('aria-label'), s.value, s.length].join())), ['攻擊,-2,13', '特攻,-2,13', '特防,0,13', '速度,0,13', '命中率,0,13', '閃避率,1,13', '要害等級,2,4'].map((x) => '對手中央・' + x));
        await fk('foe:center:atk').selectOption('0');
        assert.deepEqual([await fk('foe:center:atk').inputValue(), await p.getByText('開場是 -2').count(), await p.getByText('改了 3 項').count()], ['0', 1, 1]);
        assert.match(await p.locator('.stat-field', { has: fk('foe:center:eva') }).locator('img').getAttribute('src'), /eva-raise/);
        await advanced.click();
        await fk('foe:center:atk').waitFor({ state: 'detached' });
        if (phone) await p.setViewportSize({ width: 320, height: 900 });
        assert.match(await advanced.textContent(), /攻擊 0.*閃避率 \+1.*要害等級 \+2/);
        assert.ok(await advanced.locator('small').evaluate(el => el.scrollWidth <= el.clientWidth));
        if (phone) await p.setViewportSize({ width, height: 900 });
        // 換了拍組之後，隊伍用不到、但已經改過的抵抗和爆擊照樣列出來，改回去就不列；我方狀態的選單也和欄位一樣寬
        await seed('10141000000', { mode: 'challenge', challenge: { weak: 'dark', count: 3 }, team: [{ pairId: '10141000000' }], foes: { center: { rebuff: { poison: -1 }, brkSpec: true } }, actions: [{ ...sync, foes: { left: { rebuff: { poison: -3 } } } }] });
        const [id, { types, cats }] = await p.evaluate(() => {
          const { id } = S.actions[0], key = `act:${id}`;
          S.open.foe = 'center';
          Object.assign(S.det, { 'foe:center:start': true, [key + ':actor']: true });
          render();
          return [id, runPlan(S).profile];
        });
        assert.deepEqual([types.includes('poison'), cats], [false, ['phys']]);
        assert.equal(await fk('foe:center:brkSpec').count(), 1);
        await fk('foe:center:reb:poison:+').click();
        await fk('foe:center:brkSpec').click();
        assert.deepEqual([await p.evaluate(() => S.foes.center), await fk('foe:center:reb:poison:+').count(), await fk('foe:center:brkSpec').count()], [{ rebuff: {} }, 0, 0]);
        await tab('行動計算');
        assert.deepEqual(await fk(`act:${id}:actor:atk`).evaluate((el) => { const f = el.closest('.stat-field'), [name, icon] = [...f.children].map((x) => x.getBoundingClientRect()); return [icon.top < name.bottom, el.offsetWidth === f.offsetWidth]; }), [true, true]);
        await openFoes(id, 'break');
        assert.equal(await fk(`act:${id}:center:poison`).inputValue(), 'inherit');
        await fk(`act:${id}:left:poison`).selectOption('inherit');
        assert.deepEqual([await p.evaluate(() => S.actions[0].foes), await fk(`act:${id}:left:poison`).count()], [undefined, 0]);
        // 換成防禦不會下降的對手（小剛）之後，之前選的負數顯示成實際在算的 0；選的值還留著，換回來照用
        await seed('10141000000', { mode: 'challenge', challenge: { weak: 'dark', count: 1 }, team: [{ pairId: '10141000000' }], foes: { center: { def: -3 } }, actions: [{ ...sync, foes: { center: { def: 2 } } }, { ...sync, foes: { center: { def: -3 } } }] });
        const defs = (mode) => p.evaluate((mode) => {
          Object.assign(S, { mode, leader: 'brock' });
          Object.assign(S.det, { 'foe:center:start': true });
          S.open.foe = 'center';
          for (const a of S.actions) Object.assign(S.det, { [`act:${a.id}:foes`]: true, [`act:${a.id}:foes:group`]: 'defense' });
          render();
          return [document.querySelector('[data-fk="foe:center:def:+"]').parentElement.querySelector('output').textContent, ...S.actions.map((a) => document.querySelector(`[data-fk="act:${a.id}:center:def"]`).selectedOptions[0].textContent)];
        }, mode);
        assert.deepEqual([await defs('challenge'), await defs('gym'), await defs('challenge')], [['-3', '+2', '-3'], ['0', '+2', '0'], ['-3', '+2', '-3']]);
        // 氣魄是我方狀態，不在場上狀態裡：開場的在我方那一區，逐筆的在「我方狀態」，項數也算在那裡；存檔的位置不變
        await seed('10141000000', { field: { syncBuff: 3 }, actions: [{ ...sync, field: { syncBuff: 7, weather: 'rain' } }] });
        await tab('我方隊伍');
        assert.deepEqual([await p.locator('.strip [data-fk^="field:syncBuff"]').count(), await p.locator('.spirit output').textContent()], [0, '3']);
        await fk('field:syncBuff:+').click();
        assert.equal(await p.evaluate(() => S.field.syncBuff), 4);
        await tab('行動計算');
        const own = await p.evaluate(() => { const key = `act:${S.actions[0].id}`; Object.assign(S.det, { [key + ':actor']: true, [key + ':field']: true }); render(); return key; });
        const spirit = p.locator('.actor-base').getByRole('group', { name: /氣魄/ }).locator('output'), spiritButton = key => fk(own + ':actor:syncBuff:' + key);
        const edited = () => Promise.all(['actor', 'field'].map((k) => fk(`det:${own}:${k}`).locator('small').allTextContents()));
        assert.deepEqual([await p.locator('.act [data-fk$=":syncBuff:+"]').count(), await spirit.textContent(), await edited()], [1, '7', [['已改 1 項'], ['已改 1 項']]]);
        await spiritButton('-').click();
        await spiritButton('-').click();
        await p.evaluate(() => { S.field.syncBuff = 5; render(); });
        assert.deepEqual([await spirit.textContent(), await p.evaluate(() => S.actions[0].field)], ['5', { syncBuff: 5, weather: 'rain' }]);
        await spiritButton('reset').click();
        assert.deepEqual([await spirit.textContent(), await p.evaluate(() => S.actions[0].field), await edited()], ['5', { weather: 'rain' }, [[], ['已改 1 項']]]);
        await spiritButton('+').click();
        assert.deepEqual(await p.evaluate(() => [S.actions[0].field.syncBuff, S.field.syncBuff]), [6, 5]);
        // 領域的選項寫遊戲的名稱：開場只列隊伍會打的屬性，逐筆全部都列
        await seed('10250800000', { field: { circles: [{ region: '伽勒爾', cat: 'phys', level: 2 }] }, actions: [{ ...punch, field: { zone: 'dragon+ex' } }] });
        await tab('我方隊伍');
        const zones = (name) => p.getByRole('group', { name, exact: true }).getByRole('button').evaluateAll((list) => list.map((x) => (x.getAttribute('aria-label') || x.textContent) + (x.ariaPressed === 'true' ? '（選了）' : '')));
        // 窄欄也要能直接從鬥陣切到天氣、場地、領域。
        const checkFieldTabs = async prefix => {
          await fk(prefix + ':tab:circles').click();
          for (const key of ['weather', 'terrain', 'zone']) {
            const button = fk(prefix + ':tab:' + key);
            assert.ok(await button.isVisible(), prefix + ':tab:' + key);
            await button.click();
            assert.equal(await button.getAttribute('aria-pressed'), 'true');
            assert.ok(await fk(prefix + ':' + key + ':mode:ex').isVisible());
          }
        };
        await checkFieldTabs('field');
        assert.deepEqual(await zones('開場・領域'), ['拳頭領域']);
        await fk('field:zone:mode:ex').click();
        assert.deepEqual(await zones('開場・領域'), ['EX 拳頭領域']);
        assert.equal(await p.evaluate(() => S.field.zone), undefined);
        await fk('field:zone:fighting+ex').click();
        await fk('field:zone').click();
        assert.deepEqual(await zones('開場・領域'), ['EX 拳頭領域（選了）']);
        await fk('field:zone:inherit').click();
        assert.equal(await p.evaluate(() => S.field.zone), undefined);
        // 「場上」的鬥陣一列放得進卡片，移除鈕看得到
        for (const w of phone ? [320, 390] : [960, 1200, 1440]) {
          await p.setViewportSize({ width: w, height: 900 });
          await p.locator('.strip').getByRole('button', { name: /^移除/ }).click({ trial: true });
          assert.deepEqual(await p.locator('.strip').evaluate((card) => [...card.querySelectorAll('.crow > *')].filter((x) => x.getBoundingClientRect().right > card.getBoundingClientRect().right).map((x) => x.textContent)), [], `${w} px`);
        }
        await p.setViewportSize({ width, height: 900 });
        await tab('行動計算');
        const fieldKey = await p.evaluate(() => `act:${S.actions[0].id}:field`);
        const fieldButton = key => fk(fieldKey + ':' + key).click();
        await fk('det:' + fieldKey).click();
        await checkFieldTabs(fieldKey);
        const zoneTypes = ['淨空', '冰柱', '拳頭', '劇毒', '大地', '藍天', '玉蟲', '岩石', '妖怪', '龍之', '惡顏', '鋼鐵', '妖精'];
        const zoneLabels = prefix => zoneTypes.map(x => prefix + x + '領域' + (x === '龍之' ? '（選了）' : ''));
        assert.deepEqual(await zones('第 1 筆・領域'), zoneLabels('EX '));
        await fieldButton('zone:mode:normal');
        assert.deepEqual(await zones('第 1 筆・領域'), zoneLabels(''));
        assert.equal(await p.evaluate(() => S.actions[0].field.zone), 'dragon');
        await fieldButton('zone:fighting');
        const ordinary = await sum();
        await fieldButton('zone');
        await fieldButton('zone:mode:ex');
        assert.ok(await sum() > ordinary);
        await fieldButton('weather');
        await fieldButton('weather:mode:ex');
        assert.deepEqual(await zones('第 1 筆・天氣'), ['EX 晴天', 'EX 下雨']);
        await fieldButton('weather:rain+ex');
        await fieldButton('terrain');
        await fieldButton('terrain:grass');
        assert.deepEqual(await p.evaluate(() => S.actions[0].field), { zone: 'fighting+ex', weather: 'rain+ex', terrain: 'grass' });
        await fieldButton('reset');
        assert.equal(await p.evaluate(() => S.actions[0].field), undefined);
        // 第二筆可解除第一筆的領域。全部沿用只清除本模式的場上修改。
        await seed('10250800000', { actions: [
          { ...punch, field: { zone: 'fighting+ex' } },
          { ...punch, field: { syncBuff: 3, challengeCheer: true } },
        ] });
        const secondField = await p.evaluate(() => `act:${S.actions[1].id}:field`);
        const amounts = () => p.evaluate(() => runPlan(S).steps.map(s => s.dmg));
        const inherited = await amounts();
        await fk('det:' + secondField).click();
        await fk(secondField + ':zone').click();
        await fk(secondField + ':zone:none').click();
        const cleared = await amounts();
        assert.equal(cleared[0], inherited[0]);
        assert.ok(cleared[1] < inherited[1]);
        await fk(secondField + ':reset').click();
        assert.deepEqual(await amounts(), inherited);
        assert.deepEqual(await p.evaluate(() => S.actions[1].field), { syncBuff: 3, challengeCheer: true });
        // 改了再改回來就和沒改過一樣，A/B 比較不多列一項。沒寫值的按兩下；數字、選單（第幾個）先改成前面的值再改成後面的；後面的是名稱就依序按那幾顆
        const changeBack = (list) => p.evaluate((list) => {
          const kept = comparison, bad = [];
          comparison = { name: 'A', data: JSON.parse(pack()) };
          const rows = () => { otherTotal(); return settingRows(runPlan(S)).map((r) => r.label); };
          const find = (fk) => {   // 不在目前的分類裡，就換過去找
            for (const group of ['', 'status', 'break', 'boost']) {
              if (group) for (const a of S.actions) S.det[`act:${a.id}:actor:group`] = S.det[`act:${a.id}:foes:group`] = group;
              if (group) render();
              const el = document.querySelector(`[data-fk="${fk}"]`);
              if (el) return el;
            }
          };
          const set = (fk, v) => {
            const el = find(fk);
            if (v == null) return el.click();
            if (el.type !== 'number') return document.getElementById('picker-' + fk).querySelectorAll('button')[v].click();
            el.value = v;
            el.dispatchEvent(new Event('change'));
            render();
          };
          for (const [fk, other, was] of list) {
            if (fk.startsWith('ally:')) { S.open.ally = Number(fk[5]); S.det[fk.slice(0, 7) + 'advanced'] = true; render(); }
            set(fk, other);
            const changed = rows();
            if (Array.isArray(was)) was.forEach((x) => set(x));
            else set(fk, was);
            if (!changed.length || rows().length) bad.push([fk, changed, rows()]);
          }
          comparison = kept;
          return bad;
        }, list);
        const openAll = () => p.evaluate(() => {
          S.open.foe = 'center';
          for (const a of S.actions) {
            const key = `act:${a.id}`;
            Object.assign(S.det, { [key + ':actor']: true, [key + ':field']: true, [key + ':foes']: true });
          }
          render();
          return S.actions.map((a) => 'act:' + a.id);
        });
        await seed('10015900000', { team: ['10015900000', '10246800000', '10124400000'].map((pairId) => ({ pairId })), field: { circles: [{ region: '伽勒爾', cat: 'phys', level: 2 }] },
          actions: [{ slot: 0, key: 'm6172', target: 'center' }, { slot: 0, key: 'm19000', target: 'center' }, { slot: 1, foe: 'center', key: '又強又硬之岩崩' }] });
        const [hit, help, foe] = await openAll();
        assert.deepEqual(await changeBack([['foe:center:present'], ['foe:center:hp', 40, 100],
          ['ally:0:hp', 40, 100], ['ally:0:ko'], ['ally:0:hpDropUsed'], ['ally:1:teamPinchOff'], ['ally:2:halfHpUsed'], ...['atk', 'spa', 'spe'].map((k) => ['ally:0:ex:' + k, 50, 0]),
          ...['seNext', 'field:physDR', 'field:cheer', 'center:flinch', 'center:noEvade', 'left:brkPhys', 'left:brkSpec', 'actor:flinch', 'actor:restrained', 'actor:confusion'].map((k) => [`${hit}:${k}`]), [hit + ':actor:hpPct', 40, 100],
          [hit + ':field:circle:0:lv:3', null, [hit + ':field:circle:0:lv:2']], [hit + ':field:circle:add', null, [hit + ':field:circle:1:del']], [help + ':ally', 1, 0], [foe + ':hits', 0, 3],
          [hit + ':field:cheer', null, [help + ':field:cheer', hit + ':field:cheer']]]), []);   // 前面打開、後面關掉，再把前面關掉
        // 沿用的是「有」、剩餘 HP 不是 100%（有小數）也一樣；複製來的行動自己也記著同樣的設定。自己的混亂、禁止替換有次數，重新設定會重算：一邊重新設定、一邊改回沿用的照列
        const on = { field: { physDR: true, circles: [{ region: '伽勒爾', cat: 'phys', level: 2 }] }, foes: { center: { flinch: true, noEvade: true, ailment: 'poison' }, left: { brkPhys: true } }, actor: { confusion: true, restrained: true, ailment: 'burn' } };
        for (const [copy, left] of [[{}, 0], [{ ...on, actor: { ...on.actor, hpPct: 90.13 }, boosts: { seNext: true } }, 1]]) {
          await seed('10015900000', { allies: [{ hpPct: 40.125, seNext: true }], actions: [{ slot: 0, key: 'm10159', ...on }, { slot: 0, key: 'm6172', ...structuredClone(copy) }] });
          const [, later] = await openAll();
          assert.deepEqual(await changeBack([...['seNext', 'field:physDR', 'center:flinch', 'center:noEvade', 'left:brkPhys'].map((k) => [`${later}:${k}`]),
            ...['actor', 'center'].map((k) => [`${later}:${k}:ailment`, 1, 0]),
            [later + ':field:circle:0:lv:3', null, [later + ':field:circle:0:lv:2']], [later + ':actor:hpPct', 100, 90.13]]), []);   // 40.125% 開場，被動回復 50%，欄位寫 90.13
          for (const k of ['confusion', 'restrained']) assert.equal((await changeBack([[`${later}:actor:${k}`]])).length, left);
        }
        await seed('10042000001', { mode: 'challenge', actions: [{ slot: 1, foe: 'center', key: '' }] });
        const [plain] = await openAll();
        assert.deepEqual(await changeBack([['ally:0:pinchUsed'], [plain + ':hits', 2, 1]]), []);
        // 換過招式、誰行動之後，之前選的目標和勾選還留著：這一筆用得到的才列
        const state = { field: { weather: 'rain' }, foes: { left: { def: -1 } }, actor: { atk: 3 } };
        const leftover = { target: 'left', ally: 1, miss: true, crit: '1', syncCut: 1, foeMoveType: 'fire', foeMovePhys: true, ...state };
        const listed = (pairId, act, more = leftover, mode = 'gym', battle = {}, opening = {}) => p.evaluate(([pairId, act, more, mode, battle, opening]) => {
          const kept = comparison, plan = (x) => ({ mode, team: [{ pairId }, { pairId: '10002900000' }], actions: [{ slot: 0, target: 'center', ...act, ...x }], ...battle });
          comparison = { name: 'A', data: plan() };
          adopt(shape({ ...plan(more), ...opening }));
          otherTotal();
          const rows = settingRows(runPlan(S)).map((r) => [r.label.replace('行動・第 1 筆・', ''), r.a, r.b].join('｜'));
          comparison = kept;
          return rows;
        }, [pairId, act, more, mode, battle, opening]);
        const [TARGET, CRIT, MISS, ...around] = ['目標｜中央｜左', '擊中要害｜否｜是', '沒命中｜—｜是', '場地效果・天氣｜—｜下雨', '對手・左・防禦｜—｜-1', '行動者・攻擊｜—｜3'];
        assert.deepEqual(await listed('10250800000', punch), [TARGET, CRIT, MISS, ...around]);
        const gone = { foes: Object.fromEntries(['left', 'center', 'right'].map((x) => [x, { present: false }])) };
        assert.deepEqual(await listed('10250800000', punch, leftover, 'gym', gone), [TARGET, CRIT, MISS, ...around]);   // 沒有對手可以打
        assert.deepEqual(await listed('10250800000', { ...punch, actor: { critNext: true } }, { ...leftover, actor: { critNext: true } }), [TARGET, MISS, ...around.slice(0, 2)]);
        assert.deepEqual(await listed('10250800000', { key: KICK }), [CRIT, ...around]);
        assert.deepEqual(await listed('10250800000', { key: 'faint' }), []);
        assert.deepEqual(await listed('10250800000', { key: 'faint' }, { ...punch, actor: { hpPct: 0 } }), ['行動者・HP %｜—｜0']);
        assert.deepEqual(await listed('10015900000', { key: 'm19000' }), ['我方目標｜左｜中央', ...around]);
        assert.deepEqual(await listed('10335000000', { key: 'm6167' }), ['額外減拍｜—｜1', ...around]);
        for (const [pairId, key] of [['10089100000', 'm553'], ['10294000000', 'm6043']]) assert.deepEqual(await listed(pairId, { key }), [TARGET, ...around]);   // 等待攻擊、防禦狀態
        for (const [pairId, row] of [['10329000000', '招式屬性｜—｜火'], ['10249400000', '物理招式｜—｜是']]) assert.deepEqual(await listed(pairId, { foe: 'center' }, leftover, 'tower'), [MISS, row]);
        // 換誰行動、只有一邊用得到的照列；沒有發動的（停用、空位）也照列
        assert.deepEqual(await listed('10250800000', { key: 'faint' }, { slot: 1 }), ['我方位置｜左｜中央']);
        assert.deepEqual(await listed('10250800000', { key: KICK }, { ...punch, target: 'left' }), [TARGET, '招式｜剛強破壞之十字劈｜爆裂拳']);
        for (const idle of [{ paused: true }, { slot: 2 }]) assert.deepEqual(await listed('10250800000', { ...punch, ...idle }, { target: 'left', ...state }), [TARGET, ...around]);
        assert.deepEqual(await listed('10329000000', { foe: 'center', paused: true }, { slot: 1, foeMoveType: 'fire' }, 'tower'), ['我方位置｜左｜中央', '招式屬性｜—｜火']);
        // 只有一邊選過的，另一邊照卡片上寫的比：打中央、給自己，對手的拍組招式打全體；卡片上沒有這一欄的寫「—」，空位照預設的
        const unset = { ...punch, target: undefined }, hits = { foe: 'center', key: '招式攻擊' };
        assert.deepEqual([await listed('10250800000', unset, { target: 'center' }), await listed('10250800000', unset, { target: 'left' }), await listed('10250800000', { ...unset, slot: 2 }, { target: 'left' })], [[], [TARGET], [TARGET]]);
        assert.deepEqual([await listed('10250800000', { ...unset, key: KICK }, { ...punch, target: 'left' }), await listed('10250800000', { ...unset, key: KICK }, { key: punch.key })],
          [['目標｜—｜左', '招式｜剛強破壞之十字劈｜爆裂拳'], ['招式｜剛強破壞之十字劈｜爆裂拳']]);
        assert.deepEqual([await listed('10015900000', { key: 'm19000' }, { ally: 0 }), await listed('10015900000', { key: 'm19000', ally: 1 }, { slot: 1, key: 'm19160', ally: undefined })],
          [[], ['我方位置｜左｜中央', '招式｜傷藥｜絕佳強化']]);
        assert.deepEqual([await listed('10250800000', hits, { all: false }, 'tower'), await listed('10250800000', hits, { all: true }, 'tower'), await listed('10250800000', { ...hits, all: true }, { key: '拍組招式', all: undefined }, 'tower')],
          [[], ['打我方全體｜否｜是'], ['招式｜招式攻擊｜拍組招式']]);
        assert.deepEqual(await listed('10250800000', { ...hits, all: true }, { slot: 2, foe: undefined, key: '', all: undefined }, 'tower'), ['我方位置｜左｜右', '對手位置｜中央｜—', '打我方全體｜是｜—', '招式｜招式攻擊｜預設招式']);
        // 選單看得出「固定」和「沿用」：值一樣也列
        assert.deepEqual(await listed('10250800000', punch, { field: { weather: 'none', terrain: 'none', zone: 'none', syncBuff: 5 }, actor: { critNext: false, atk: 0 } }),
          ['場地效果・天氣｜—｜無', '場地效果・場地｜—｜無', '場地效果・領域｜—｜無', '我方・氣魄｜—｜5', '行動者・下次必中要害｜—｜否', '行動者・攻擊｜—｜0']);
        // 和自己沿用的一樣才不列：開場不同時，改回沿用的一樣不列；一邊在開場打開、一邊在這一筆打開，兩個都列；前面打開、後面關掉的也列。兩邊都設過的照列
        const both = { field: { physDR: true }, foes: { center: { flinch: true } } };
        assert.deepEqual(await listed('10250800000', punch, both, 'gym', { rules: [] }, both), ['場地效果・我方物理減傷｜—｜是', '對手・中央・畏縮｜—｜是']);
        assert.deepEqual(await listed('10250800000', { ...punch, field: { physDR: true } }, { field: undefined }, 'gym', {}, { field: { physDR: true } }), ['場地效果・我方物理減傷｜—｜是', '場地效果・我方物理減傷｜是｜—']);
        assert.deepEqual(await listed('10250800000', punch, { field: { physDR: false } }, 'gym', {}, { field: { physDR: true } }), ['場地效果・我方物理減傷｜—｜是', '場地效果・我方物理減傷｜—｜否']);
        const set = (v) => ({ field: { physDR: v }, foes: { left: { flinch: v } } });
        assert.deepEqual(await listed('10250800000', { ...punch, ...set(false) }, set(true)), ['場地效果・我方物理減傷｜否｜是', '對手・左・畏縮｜否｜是']);
        // 有一邊停用這一筆，或沒有那隻對手：改了又改回來的一樣不列
        const { field: off, foes: calm } = set(false);
        assert.deepEqual([await listed('10250800000', { ...punch, paused: true }, { paused: false, field: off, foes: calm }), await listed('10250800000', punch, { paused: true, field: off, foes: calm })], [['停用｜是｜否'], ['停用｜否｜是']]);
        assert.deepEqual(await listed('10250800000', punch, { actor: { hpPct: 0 }, field: off, foes: calm }), ['招式｜爆裂拳｜瀕死退場', '行動者・HP %｜—｜0']);
        for (const [was, now, row] of [[false, true, '否｜是'], [true, false, '是｜否']]) {
          const foes = (present) => ({ foes: { left: { present } } });
          assert.deepEqual(await listed('10250800000', punch, { foes: calm }, 'gym', foes(was), foes(now)), ['對手・左・在場｜' + row]);
        }
        // 只有一邊有的那一筆也一樣
        const longer = [punch, { ...punch, field: off, foes: calm, actor: { hpPct: 40 } }];
        const added = ['我方位置｜左', '目標｜中央', '行動者・HP %｜40', '停用｜否', '招式｜爆裂拳', '擊中要害｜否'].map((x) => '行動・第 2 筆・' + x + '｜—');
        assert.deepEqual(await listed('10250800000', punch, {}, 'gym', { actions: longer }, { actions: [punch] }), added);
        assert.deepEqual(await listed('10250800000', punch, {}, 'gym', { actions: [punch] }, { actions: longer }), added.map((x) => x.replace(/｜(.*)｜—/, '｜—｜$1')));
        // 另一個方案算不出來也列得出來
        assert.deepEqual(await p.evaluate(() => {
          const kept = [comparison, otherCache], a = S.actions[0], { field } = a;
          comparison = { name: 'A', data: JSON.parse(pack()) };
          otherCache = { plan: comparison, result: null };
          Object.assign(a, { field: { physDR: true, specDR: false } });
          const rows = settingRows(runPlan(S)).map((r) => [r.label, r.a, r.b].join('｜'));
          a.field = field;
          [comparison, otherCache] = kept;
          return rows;
        }), ['行動・第 1 筆・場地效果・我方物理減傷｜—｜是']);
        // 對戰模式的名稱和選單一樣
        assert.ok((await listed('10250800000', punch, {}, 'gym', {}, { mode: 'challenge' })).includes('對戰模式｜道館對戰｜傷害挑戰'));
        // 塔和激鬥訓練的對手另外存
        assert.deepEqual(await listed('10250800000', punch, {}, 'tower', {}, { tower: { foes: { center: { hpPct: 40 } } } }), ['對手・中央・HP %｜—｜40']);
        // 清除異常狀態和沿用不一樣；設成和沿用的一樣，按鈕看起來也一樣
        const poison = { ailment: 'poison' }, ail = (ailment, battle) => listed('10250800000', punch, { actor: { ailment }, foes: { center: { ailment } } }, 'gym', battle);
        const poisoned = { rules: [], foes: { center: poison } }, dazed = { rules: [], foes: { center: { flinch: true } } };
        assert.deepEqual([await ail('', poisoned), await ail('poison', poisoned), await ail(''), await ail('', dazed)], [['對手・中央・異常狀態｜—｜無'], ['行動者・異常狀態｜—｜中毒'], [], []]);
        // 對手的招式打我方全體時，之前選過哪一組也一樣
        const hitRows = (key, all) => listed('10250800000', { foe: 'center', key, all }, { slot: 1 });
        assert.deepEqual([await hitRows('狂舞揮打'), await hitRows('力量強化Ｇ'), await hitRows('又強又硬之岩崩'), await hitRows('又強又硬之岩崩', false), await hitRows('尖石攻擊')], [[], [], [], ['我方位置｜左｜中央'], ['我方位置｜左｜中央']]);
        // 被動帶來的開場鬥陣整個移除（小光（冠軍））：開場、逐筆都要列
        await seed('10116900000', { actions: [punch] });
        const [only] = await openAll();
        for (const [fk, row] of [[only + ':field', '行動・第 1 筆・場地效果・鬥陣｜—｜無'], ['field', '場地效果・鬥陣｜—｜無']]) assert.deepEqual(await p.evaluate((fk) => {
          const kept = comparison;
          comparison = { name: 'A', data: JSON.parse(pack()) };
          document.querySelector(`[data-fk="${fk}:circle:0:del"]`).click();
          otherTotal();
          const rows = settingRows(runPlan(S)).map((r) => [r.label, r.a, r.b].join('｜'));
          comparison = kept;
          return rows;
        }, fk), [row]);
        // 要害機率也看追加的傷害（羽毛舞）；每一下不同的寫範圍（三旋擊・碎）
        for (const [pairId, key, text] of [['10116410000', 'm297', '擊中要害13%'], ['10133100000', 'm6022', '擊中要害13–80%']]) {
          await seed(pairId, { actions: [{ slot: 0, key, target: 'center' }] });
          assert.equal(await p.locator('.act').getByText('擊中要害').textContent(), text);
        }
        // 給對手的變化招式也寫沒命中的機率
        await seed('10101900000', { actions: [{ slot: 0, key: 'm47', target: 'center' }] });
        assert.equal(await miss(), '沒命中55%');
        // 打好幾隻時，「佔總傷害」和自己的文字一樣大，不會被格子拉高或擠窄；窄的畫面自己一行，寬的和傷害同一行
        for (const present of [true, false]) {
          await seed('10012900000', { foes: { left: { present } }, actions: [{ slot: 0, key: 'm6186', target: 'center' }] });
          assert.deepEqual(await p.locator('.is-all .portion').evaluate((el) => {
            const size = () => [el.offsetWidth, el.offsetHeight], now = size(), below = el.getBoundingClientRect().top >= el.previousElementSibling.getBoundingClientRect().bottom;
            el.style.position = 'absolute';
            return [below, ...now.map((n, i) => n - size()[i])];
          }), [phone, 0, 0]);
        }
      }
      // 復原、重做不收起打開的石盤和細節，焦點留在剛改的那一格；勾選、選單、滑桿、打好的數字改完直接按 Ctrl＋Z 就有作用
      const settled = () => p.waitForFunction(() => !redrawDue), focused = () => p.evaluate(() => document.activeElement.dataset.fk);
      const undoKey = (mod = 'Control') => p.keyboard.press(mod + '+z'), past = () => p.evaluate(() => editHistory().past.length);
      const build = () => p.evaluate(() => [S.team[0].ex6, S.team[0].lucky, S.team[0].level, S.allies[0].hpPct ?? 100].join());
      await seed('10250800000');
      await tab('我方隊伍');
      const first = await build();
      for (const [key, change] of [['ally:0:ex6', () => p.keyboard.press('Space')], ['ally:0:lucky', (el) => el.selectOption({ index: 2 })],
        ['ally:0:hp:slider', (el) => el.fill('50')], ['ally:0:level', async (el) => { await el.fill('150'); await p.keyboard.press('Enter'); }]]) {
        await fk(key).focus();
        await change(fk(key));
        await settled();
        assert.notEqual(await build(), first, key);
        await undoKey(key === 'ally:0:ex6' ? 'Meta' : 'Control');
        assert.deepEqual([await build(), await focused(), await p.locator('.hexwrap').isVisible()], [first, key, true]);
      }
      // 數字、名稱打到一半的時候，復原和重做都留給瀏覽器
      const edits = await past();
      await level.click({ clickCount: 3 });
      await p.keyboard.type('150');
      await p.keyboard.press('ControlOrMeta+z');
      assert.equal(await level.inputValue(), '200');
      await p.keyboard.press('ControlOrMeta+Shift+z');
      assert.deepEqual([await past(), await level.inputValue()], [edits, '150']);
      await level.fill('200');
      await p.locator('.build-drawer summary').click();
      await p.getByLabel('配置名稱').fill('甲');
      await undoKey();
      assert.deepEqual([await past(), await p.getByLabel('配置名稱').inputValue()], [edits, '甲']);
      // 行動的細節和精簡模式打開的那一筆也一樣：刪過行動之後，打開的還是同一筆
      await tab('行動計算');
      await click('＋我方行動');
      await p.evaluate(() => { undoable('del', '測試刪除。', () => { S.actions.splice(1, 1); }, 1); });
      const opened = () => p.locator('.act').evaluateAll((list) => list.map((el) => el.querySelectorAll('.panel').length).join());
      for (const simple of [false, true]) {
        if (simple) await click('精簡模式');
        await p.evaluate(() => { if (simpleActions) editingAction = S.actions[1]; S.det[`act:${S.actions[1].id}:foes`] = true; render(); });
        const crit = await p.evaluate(() => `act:${S.actions[1].id}:crit`);
        await fk(crit).focus();
        await p.keyboard.press('Space');
        assert.equal(await p.evaluate(() => S.actions[1].crit), '1');
        await undoKey();
        assert.deepEqual([await p.evaluate(() => S.actions[1].crit), await opened(), await focused()], ['0', '0,1', crit]);
        await undoKey();
        assert.equal(await opened(), '0,0,1');
        await p.keyboard.press('Control+Shift+z');
        assert.equal(await opened(), '0,1');
      }
      // 重新整理之後留在原本的分頁和精簡模式
      await p.reload();
      assert.deepEqual(await p.evaluate(() => [panel, simpleActions]), [phone ? 'actions' : 'foes', true]);
      assert.deepEqual([await p.locator('.acts').isVisible(), await p.locator('.act.is-folded').count()], [true, 2]);
      await click('精簡模式');
      // 按上一頁回到這一頁時，記住的是現在看到的分頁，不是離開後在另一頁選的
      const layout = () => p.evaluate(() => sessionStorage.getItem(layoutKey)), shown = await layout();
      await p.evaluate(() => { sessionStorage.setItem(layoutKey, '{"panel":"allies","simpleActions":true}'); dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true })); });
      assert.equal(await layout(), shown);
      // 看完別人的展示再關閉：自己的重做和打開的細節都還在（刪過行動，編號不是從 1 連著數）
      await click('＋我方行動');
      await p.evaluate(() => { undoable('del', '測試刪除。', () => { S.actions.splice(1, 1); }, 1); });
      await click('＋我方行動');
      await click('↶ 復原');
      await p.evaluate(() => { S.det = { [`act:${S.actions[1].id}:foes`]: true }; render(); });
      const mine = () => p.evaluate(() => [pack(), editHistory().past.length, editHistory().future.length].join()), own = await mine();
      await p.evaluate(async () => { location.hash = (await shareLink(pack(), 'view')).split('#')[1]; });
      await click('關閉');
      assert.deepEqual([await mine(), await opened()], [own, '0,1']);
      // 批次編輯的勾選不是修改，剛勾完按 Ctrl＋Z 不會退掉別的；勾完又改了別的，就退掉那一個
      await click('批次編輯');
      await fk('batch:1').focus();
      await p.keyboard.press('Space');
      await undoKey();
      assert.deepEqual([await mine(), await fk('batch:1').isChecked()], [own, true]);
      await click('全選');
      await undoKey();
      assert.deepEqual([await mine(), await fk('batch:0').isChecked()], [own, true]);
      await tab('我方隊伍');
      await fk('field:weather').click();
      await fk('field:weather:rain').click();
      assert.notEqual(await mine(), own);
      await undoKey();
      assert.equal(await mine(), own);
      await tab('行動計算');
      // 比較時換過方案再復原，打開的也是同一筆
      await click('A/B 比較');
      await fk('compare:A').click();
      await p.evaluate(() => { S.det[`act:${S.actions[1].id}:foes`] = true; render(); });
      await click('↶ 復原');
      assert.equal(await opened(), '0,0,1');
      await p.evaluate(() => setComparison(null));
      await click('↶ 復原');
      // 全部重設：各拍組的培養留著，再選同一組還在；沒有別的可以清就不能再按。復原之後新加的行動不用舊的編號
      const reset = fk('reset'), used = await p.evaluate(() => S.seq);
      await p.evaluate(() => { Object.assign(S.team[0], { level: 150, gearSet: { pick: {}, conds: [16] } }); S.bench['10000100000'] = { ...blankSlot('10000100000'), level: 160 }; render(); });
      await reset.click();
      assert.deepEqual(await p.evaluate(() => [S.team, S.actions, S.bench['10000100000'].level]), [[null, null, null], [], 160]);
      assert.deepEqual([await reset.isDisabled(), await p.getByText('已全部重設。各拍組的培養仍保留。裝備勾選的對戰條件已清除').isVisible()], [true, true]);
      await p.evaluate(() => { setPair(2, '10250800000'); render(); });
      assert.deepEqual([await p.evaluate(() => [S.team[2].level, S.team[2].gearSet.conds]), await reset.isDisabled()], [[150, []], false]);   // 裝備勾的是上一場的條件，不留
      await click('↶ 復原');
      await click('↶ 復原');
      await click('＋我方行動');
      assert.equal(await p.evaluate(() => S.actions[2].id), used + 1);
      // 算不出來時，隊伍裡的培養不留，不然再選同一組又會算不出來；別組的還在
      await p.evaluate(() => { S.team[0].gearSet = {}; render(); });
      await p.getByRole('alert').waitFor();
      await reset.click();
      assert.deepEqual([await p.evaluate(() => Object.keys(S.bench)), await p.getByText(/仍保留|已清除/).count()], [['10000100000'], 0]);
      await click('↶ 復原');
      await p.evaluate(() => { delete S.team[0].gearSet; render(); });
      // 出錯時主控台留得到紀錄：畫面的程式當成網頁錯誤，計算的只寫一次
      const logged = [], log = (m) => { if (m.type() === 'error') logged.push(m.text()); };
      p.on('console', log);
      const broke = p.waitForEvent('pageerror');
      await p.evaluate(() => { const kept = fieldStrip; fieldStrip = () => { throw new Error('測試：畫面出錯'); }; render(); fieldStrip = kept; });
      assert.equal((await broke).message, '測試：畫面出錯');
      assert.match(await p.getByRole('alert').innerText(), /算不出來：測試：畫面出錯/);
      assert.deepEqual([errors.splice(0), logged], [['測試：畫面出錯'], []]);
      await p.evaluate(() => { const kept = M.run; M.run = () => { throw new Error('測試：計算出錯'); }; render(); M.run = kept; render(); });
      assert.deepEqual([logged.length, /測試：計算出錯/.test(logged[0]), await p.getByRole('alert').count()], [1, true, 0]);
      p.off('console', log);
      // 配置存檔：同名的再按一次就覆蓋，改了名稱就取消。連點兩下、按住 Enter 都只算一下
      const name = p.getByLabel('配置名稱'), save = p.locator('.build-body .is-main'), clickSave = (times = 1) => save.click({ clickCount: times });
      const saves = () => p.evaluate(() => JSON.parse(localStorage.getItem('poma-calc-builds-v1')).map((b) => [b.name, b.data.team[0].level]));
      await p.evaluate(() => localStorage.removeItem('poma-calc-builds-v1'));
      await p.locator('.build-drawer summary').click();
      for (const text of ['甲', '乙']) {
        await name.fill(text);
        await clickSave(2);
        assert.equal(await p.getByText('已儲存「' + text + '」').count(), 1);
      }
      await p.evaluate(() => { S.team[0].level = 140; });
      await name.fill('甲');
      await clickSave(2);
      assert.deepEqual([await saves(), await save.textContent()], [[['乙', 150], ['甲', 150]], '確認覆蓋']);
      assert.equal(await p.getByText('再按一次').count(), 1);
      await name.fill('甲甲');
      assert.equal(await p.getByText('再按一次').count(), 0);
      await clickSave();
      await name.fill('甲');
      await save.focus();
      await p.keyboard.down('Enter');
      await p.waitForTimeout(500);
      await p.keyboard.down('Enter');   // 沒放開，算是重複
      await p.keyboard.up('Enter');
      assert.deepEqual([await saves(), await save.textContent()], [[['甲甲', 140], ['乙', 150], ['甲', 150]], '確認覆蓋']);
      await p.waitForTimeout(500);
      await clickSave(2);
      assert.deepEqual([await saves(), await name.inputValue(), await save.textContent()], [[['甲', 140], ['甲甲', 140], ['乙', 150]], '', '儲存']);
      assert.equal(await p.getByText('已覆蓋「甲」').count(), 1);
      await name.fill('A'.repeat(60));   // 復原時開著的留著，打到一半的名稱也還在
      await click('↶ 復原');
      assert.equal(await name.inputValue(), 'A'.repeat(60));
      await click('↷ 重做');
      await clickSave();
      await name.fill('A'.repeat(60));   // 沒有空格的長名稱也不會把按鈕擠出畫面
      await clickSave();
      const confirm = await p.getByRole('button', { name: '確認覆蓋' }).boundingBox();
      assert.ok(confirm.x + confirm.width <= width);
      await p.locator('.build-drawer summary').click();
      // 載入：自己調的培養留著，現在沒有的用存檔裡的；裝備勾的是上一場的條件，換下來的不留
      const [a, b, c, d] = ['10250800000', '10000100000', '10012900000', '10356000000'];
      const builds = () => p.evaluate(() => [S.team, Object.values(S.bench)].map((list) =>
        Object.fromEntries(list.filter(Boolean).map((t) => [t.pairId, [t.level, ...t.gearSet?.conds || []].join()]))));
      const setBuilds = (team, ...bench) => p.evaluate(([team, bench]) => {
        const make = ([id, level, ...conds]) => ({ ...blankSlot(id), level, ...conds.length && { gearSet: { pick: {}, conds } } });
        S.team = [make(team), null, null];
        S.bench = Object.fromEntries(bench.map((x) => [x[0], make(x)]));
        render();
      }, [team, bench]);
      const drawer = p.locator('.build-drawer summary');
      const keep = async (text) => { await drawer.click(); await name.fill(text); await clickSave(); await drawer.click(); };
      const load = async (text) => {
        if (!await name.isVisible()) await drawer.click();
        await p.locator('.build-list .line', { hasText: text }).getByRole('button', { name: '載入' }).click();
      };
      await setBuilds([a, 170], [c, 90], [d, 200]);
      const cells = await p.evaluate(() => S.team[0].grid = PAIRS[S.team[0].pairId].grid.slice(0, 2).map((x) => x.cell));
      await keep('丁');
      await setBuilds([b, 160, 16], [a, 150, 16], [c, 110, 16], [d, 100, 16]);
      await keep('丙');
      await setBuilds([a, 140, 6], [b, 120, 6], [d, 130, 6]);
      const was = await builds(), lastId = await p.evaluate(() => S.seq);
      await load('丙');
      assert.deepEqual(await builds(), [{ [b]: '160,16' }, { [a]: '140', [c]: '110,16', [d]: '130' }]);
      assert.equal(await p.getByText('已載入「丙」。換下來的拍組，裝備勾選的對戰條件已清除').count(), 1);
      assert.ok(await p.evaluate(() => S.actions[0].id) > lastId);   // 編號不重複，打開的細節才不會跑到別筆
      await click('↶ 復原');
      assert.deepEqual(await builds(), was);
      // 和存檔一樣的，照存檔，勾選的條件也在。不算自己調的也照存檔：沒調過的預設值，載入、分享帶進來之後沒再改的（重新整理、復原過也一樣）
      const asSaved = { [a]: '150,16', [c]: '110,16', [d]: '100,16' };
      const change = (patch) => p.evaluate(([id, patch]) => { Object.assign(S.team.find((t) => t?.pairId === id) || S.bench[id], patch); render(); }, [a, patch]);
      for (const [before, kept] of [
        [() => setBuilds([a, 150, 6], [d, 100, 6])],
        [() => setBuilds([a, 200], [d, 200])],
        [() => load('丙')],
        [async () => { await load('丁'); assert.deepEqual((await builds())[1], { [b]: '160', [c]: '90', [d]: '100' }); await p.reload(); }],   // 丁的 d 沒調過，不蓋掉調過的
        [async () => {   // 格子點掉再點回來、填了又填回 0、能量預算改了又改回來：內容沒變，只是順序不同
          await load('丁');
          await p.evaluate(() => { const t = S.team[0]; S.team[0] = Object.fromEntries(Object.entries({ ...t, grid: [...t.grid].reverse(), extra: { atk: 0 } }).reverse()); render(); });
        }],
        [async () => { await load('丁'); await load('丙'); await click('↶ 復原'); }],
        [() => p.evaluate((a) => useShare(shape({ team: [{ ...blankSlot(a), level: 50 }] })), a)],
        // 自己調的：等級、石盤、裝備都算
        [async () => { await load('丁'); await change({ level: 171 }); }, '171'],
        [async () => { await load('丁'); await change({ grid: cells.slice(1) }); }, '170'],
        [async () => { await setBuilds([a, 150]); await change({ gearSet: { pick: { pin: { name: '胸針', atk: 10 } }, conds: [] } }); }, '150'],
        [async () => { await setBuilds([a, 140]); await keep('戊'); await load('丙'); await load('戊'); }, '140'],   // 戊就是自己調的那一份
      ]) {
        await before();
        await load('丙');
        assert.deepEqual((await builds())[1], { ...asSaved, ...kept && { [a]: kept } }, String(before));
        assert.equal(await p.getByText('已載入「丙」', { exact: true }).count(), 1, String(before));
      }
      // 瀏覽器存不進資料時，照樣載得進來
      await setBuilds([a, 140]);
      await p.evaluate(() => { Storage.prototype.setItem = () => { throw new Error('full'); }; });
      await load('丙');
      assert.deepEqual((await builds())[1], { ...asSaved, [a]: '140' });
      await p.reload();
      // 算不出來時，隊伍裡的不留；退回算得出來的那一步，開著的「配置存檔」照樣留得住
      await setBuilds([a, 140], [b, 120, 6]);
      await p.evaluate(() => { S.team[0].gearSet = {}; render(); });
      for (const kept of ['150,16', '140']) {
        await p.getByRole('alert').waitFor();
        await drawer.click();
        if (kept === '140') await click('↶ 復原');
        await load('丙');
        assert.deepEqual((await builds())[1], { ...asSaved, [a]: kept });
        assert.equal(await p.getByText('已載入「丙」', { exact: true }).count(), 1);
        await click('↶ 復原');
      }
      await load('A'.repeat(60));   // 長名稱在提示裡也會換行，不會超出畫面
      assert.ok(await p.locator('.notice', { hasText: '已載入' }).evaluate((el) => el.scrollWidth <= el.clientWidth));
      await click('↶ 復原');
      // 重新整理後換到另一個方案，新加的行動也不用那邊已有的編號
      await p.evaluate(() => { for (const a of S.actions) a.id = ++S.seq; render(); });
      await click('A/B 比較');
      await p.reload();
      await fk('compare:A').click();
      await click('＋我方行動');
      const ids = await p.evaluate(() => S.actions.map((a) => a.id));
      assert.ok(ids.at(-1) > Math.max(...ids.slice(0, -1)));
      await p.evaluate(() => setComparison(null));
      // 滑鼠停在石盤上，盤面捲到底之後換外面捲（寬版先捲左邊那一欄，到底了再捲頁面）；左右照樣只捲盤面
      await tab('我方隊伍');
      await p.reload();
      if (phone) assert.equal(await p.evaluate(() => panel), 'allies');
      await p.evaluate(() => { S.open.ally = 0; S.det = { 'ally:0:grid': true }; render(); });
      const board = p.locator('.hexwrap');
      await board.evaluate((el) => { el.scrollIntoView(); el.scrollTop = el.scrollHeight; });
      if (!phone) await p.evaluate(() => scrollTo(0, 0));
      const spot = await board.boundingBox(), y = await p.evaluate(() => scrollY);
      await p.mouse.move(spot.x + spot.width / 2, spot.y + 60);
      await p.mouse.wheel(0, phone ? 200 : 5000);
      if (!phone) {
        await p.waitForFunction(() => { const el = app.querySelector('.settings'); return el.scrollTop + el.clientHeight >= el.scrollHeight - 1; });
        await p.waitForTimeout(1600);   // 同一次滾動不會換地方捲：Chrome 等 0.5 秒，Firefox 等 1.5 秒
        await p.mouse.wheel(0, 200);
      }
      await p.waitForFunction((y) => scrollY > y, y);
      assert.equal(await board.evaluate((el) => getComputedStyle(el).overscrollBehaviorX), 'contain');
      // 石盤上不影響傷害的格子畫斜線，說明和圖例也寫出來；計算機沒有算到的傷害另外說明，不畫斜線（杜娟（2023秋季））
      await p.evaluate(() => { S.team[0] = { ...S.team[0], pairId: '10044400000', grid: [] }; render(); });
      const notes = [];
      for (const cell of ['1004440036', '1004440022', '1004440001']) {
        const hex = fk('ally:0:cell:' + cell);
        await hex.focus();
        notes.push([await hex.evaluate((el) => getComputedStyle(el, '::before').backgroundImage !== 'none'), (await p.locator('.hexinfo').innerText()).split('\n')[0].split('・').at(-1), (await hex.getAttribute('title')).split('・').at(-1)]);
      }
      assert.deepEqual(notes.slice(0, 2), [[true, '不影響傷害', '不影響傷害'], [false, '對傷害的影響沒有計入', '對傷害的影響沒有計入']]);
      assert.deepEqual([notes[2][0], /傷害/.test(notes[2][1])], [false, false]);
      assert.deepEqual([await p.locator('.hex.is-idle').count(), await p.locator('.hexkey li').last().innerText()], [2, '斜線：不影響傷害']);
      // 官方說明沒寫多少的格子，說明後面和游標提示都寫實際數值；沒有數值的不寫（阿爾套裝烏栗）
      await p.evaluate(() => { S.team[0] = { ...S.team[0], pairId: '10357900000', grid: [] }; render(); });
      const values = [];
      for (const name of ['青草場地時間延長５', '青草場地時寶可夢／拍組招式↑３', '青草場地時ＨＰ回復１']) {
        const hex = p.locator('.hex').filter({ hasText: name });
        await hex.focus();
        values.push([(await p.locator('.hexinfo').innerText()).split('。')[1], (await hex.getAttribute('title')).split(/。|　/)[1]]);
      }
      assert.deepEqual(values, ['實際數值：持續時間 +50 秒', '實際數值：威力 +30%', ''].map((x) => [x, x]));
      // 「開場前已觸發」列出的被動很多時會換行，不會把卡片裡的欄位撐到卡片外，勾選框也不會被擠扁（美極套裝小光的 HP 格子全開）
      assert.deepEqual(await p.evaluate(() => {
        const pairId = '10116100000';
        S.team[0] = { ...S.team[0], pairId, grid: PAIRS[pairId].grid.filter((c) => /firstHalfHp/.test(JSON.stringify(c.effect))).map((c) => c.cell) };
        render();
        const box = app.querySelector('[data-fk="ally:0:halfHpUsed"]').closest('label'), body = box.parentElement;
        return [box.offsetHeight > 44, box.scrollHeight <= box.offsetHeight, body.scrollWidth <= body.clientWidth, box.control.offsetWidth];   // 一行高 44
      }), [true, true, true, 18]);
      // 開始 A/B 比較後，上一個方案的「復原」提示收掉：那一顆只管方案 A
      await p.evaluate(() => { S.actions = [{ id: 1, slot: 0, key: '' }]; undoable('acts', '測試', () => { S.actions = []; }); });
      assert.equal(await fk('undo').count(), 1);
      await click('A/B 比較');
      assert.equal(await fk('undo').count(), 0);
      await p.evaluate(() => setComparison(null));
      // 用鍵盤加到上限、移到最前或最後之後，按鈕停用了：焦點留在那一組按鈕，不會跑回頁首
      const nextTab = async () => { await p.keyboard.press('Tab'); return p.evaluate(() => document.activeElement.dataset.fk); };
      await p.evaluate(() => { S.field.syncBuff = 19; S.actions = [1, 2, 3].map(id => ({ id, slot: 0, key: '' })); render(); });
      await tab('我方隊伍');
      await fk('field:syncBuff:+').focus();
      for (let i = 0; i < 3; i++) await p.keyboard.press('Enter');   // 按住不放也不會變成減少
      assert.deepEqual([await p.evaluate(() => [S.field.syncBuff, document.activeElement.getAttribute('aria-label')]), await nextTab()], [[20, '我方氣魄'], 'field:syncBuff:-']);
      await tab('行動計算');
      for (const [key, order] of [['act:2:up', [2, 1, 3]], ['act:1:down', [2, 3, 1]]]) {
        await fk(key).focus();
        await p.keyboard.press('Enter');
        assert.deepEqual(await p.evaluate(() => [S.actions.map(a => a.id), document.activeElement.className]), [order, 'tools']);
      }
      // 小剛的防禦不會下降：在傷害挑戰調的負數不算改過，也不寫成 -3；換回去還在
      await p.evaluate(() => { Object.assign(S, { mode: 'gym', leader: 'brock', foes: blankFoes(), open: { foe: 'center', ally: 0 }, det: { 'foe:center:start': true } }); S.foes.center.def = -3; render(); });
      await tab('對手設定');
      const foldHead = fk('det:foe:center:start'), def = fk('foe:center:def');
      for (const pairId of ['10365000000', '10250800000']) {   // 特殊和物理攻擊的拍組：防禦在「進階設定」裡、或在外面
        await p.evaluate(pairId => { S.team = [blankSlot(pairId), null, null]; render(); }, pairId);
        assert.match(await foldHead.innerText(), /照開場$/);
        assert.equal(await p.locator('.foe-start .changed-dot').count(), 0, pairId);
      }
      await p.evaluate(() => { S.mode = 'challenge'; S.team = [blankSlot('10365000000'), null, null]; render(); });
      assert.match(await foldHead.innerText(), /防禦 -3$/);
      assert.equal(await def.inputValue(), '-3');
      // 對手不會陷入異常／妨害的關卡：之前勾的畏縮、灼傷沒有作用，不算在「已改」裡；禁止替換有作用，照算
      await p.evaluate(() => { S.sparring.stage = 'n'; S.actions = [{ id: 1, slot: 0, key: '', foes: { center: { flinch: true, ailment: 'burn' } } }]; S.det = { 'act:1:foes': true }; render(); });
      await tab('行動計算');
      const foeStates = fk('det:act:1:foes');
      assert.match(await foeStates.innerText(), /已改 2 項/);
      await p.evaluate(() => { S.mode = 'sparring'; render(); });
      assert.doesNotMatch(await foeStates.innerText(), /已改/);
      assert.equal(await fk('act:1:foes:group:status').innerText(), '狀態');
      await p.evaluate(() => { S.actions[0].foes.center.restrained = true; render(); });
      assert.match(await foeStates.innerText(), /已改 1 項/);
      // 開場就超級進化、輸入的 HP 讓被動再加能力階段：「開場狀態」收合時也寫出實際從幾階開始
      const opening = fk('det:ally:0:start').locator('small'), stages = () => p.evaluate(() => { const { atk, spa } = runPlan(S).opening.units[0].stages; return [atk, spa]; });
      const useAlly = (id, det, grid) => p.evaluate(([id, det, grid]) => {
        Object.assign(S, { mode: 'gym', leader: 'blue', team: [blankSlot(id), null, null], allies: [{}, {}, {}], det }); if (grid) S.team[0].grid = PAIRS[id].grid.map(c => c.cell); render();
      }, [id, det, grid]);
      await useAlly('10368000000', { 'ally:0:start': true });
      await tab('我方隊伍');
      assert.equal(await opening.innerText(), '照開場');
      await fk('ally:0:mega').click();
      assert.deepEqual([await opening.innerText(), (await stages())[0]], ['改了 1 項 · 被動發動後攻擊 +6', 6]);
      await fk('ally:0:atk:set:0').click();
      assert.equal(await opening.innerText(), '改了 2 項 · 被動發動後攻擊 +4');
      await useAlly('10003100000', { 'ally:0:start': true });   // 特殊攻擊的拍組寫特攻
      await fk('ally:0:mega').click();
      await fk('ally:0:spa:set:0').click();
      assert.deepEqual([await opening.innerText(), (await stages())[1]], ['改了 2 項 · 被動發動後特攻 +6', 6]);
      await useAlly('10111000000', {}, true);
      const typedHp = fk('ally:0:hp');
      await typedHp.fill('40');
      await typedHp.press('Tab');
      await opening.and(p.getByText('照開場 · 被動發動後攻擊 +6、特攻 +6', { exact: true })).waitFor();
      assert.deepEqual(await stages(), [6, 6]);
      assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), width);
      assert.deepEqual(errors, []);
      await p.context().close();
      console.log(width + 'px workflow passed');
    }
  } finally {
    await browser.close();
  }
})();
