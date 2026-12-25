// node test/team-io.test.js — 隊伍代碼和 PoMaTools 分享連結的匯入匯出（team-io.js）
const assert = require('assert');
const path = require('path');
const root = path.join(__dirname, '..');
const E = require(path.join(root, 'engine.js'));
const T = require(path.join(root, 'team-io.js'))(E);

const BEA = '10250800000', KORRINA = '10012900000', HOP = '10242410001';
const PAIRS = Object.fromEntries([BEA, KORRINA, HOP].map(id => [id, require(path.join(root, 'data', 'pairs', id + '.js'))]));

// 使用者筆記裡的真實連結（gym-5/fighting/小剛_參考軸_凰檗彩豆可爾妮.md）
const LINK = {
  dendra: 'https://pomatools.site/?p=dendra#/sync?data=_QEBAAJoq26AjAUAoADGnVPMzMzGAAAAZAAAAABkACgAKAAoACgAKBAAAQIDBAUMLg0xEAgzERQW',
  bea: 'https://pomatools.site/?p=bea#/sync?data=_QEBAAJi_suAjAUAoADGnVPMzMzGAAAAZAAAAABkACgAKAAoACgAKA0AAQIDBAUXGRwdCwon',
  korrina70: 'https://pomatools.site/?p=korrina70#/sync?data=_QEBAAJU0LqgjAUAoADlCTXMzMzGAAAAZAAAAABkACgAKAAoACgAKBMAAQIDBAUUBhYHGhIIMBwTMQkv',
};

// 照 PoMaTools 的格式自己組一段 data，用來測連結裡沒出現過的值（6★EX、超覺醒、空位、屬性抵抗…）
function pack(entries, magic = 253, rebuffs = 0) {
  const b = [magic, entries.length];
  for (const s of entries) {
    if (!s) { b.push(0); continue; }
    b.push(1);
    let id = BigInt(s.id);
    const idBytes = [];
    for (let j = 0; j < 6; j++) { idBytes.unshift(Number(id & 255n)); id >>= 8n; }
    b.push(...idBytes, s.level, s.bonus, s.potential, (s.rarity << 5) | (s.exRole ? 16 : 0));
    b.push(s.cookie >>> 24 & 255, s.cookie >>> 16 & 255, s.cookie >>> 8 & 255, s.cookie & 255);
    b.push(0xcc, 0xcc, 0xcc, 0xc6, 0, 0, 0, 100, 0, 0, rebuffs);
    for (let j = 0; j < rebuffs; j++) b.push(j, 7);
    if (magic === 253) b.push(0, 100, 0, 40, 0, 40, 0, 40, 0, 40, 0, 40);
    b.push(s.grid.length, ...s.grid);
  }
  return Buffer.from(b).toString('base64url');
}
const snap = over => ({ id: BEA, level: 200, bonus: 5, potential: 0, rarity: 5, exRole: false, cookie: 0, grid: [], ...over });

let pass = 0;
function t(name, fn) {
  try { fn(); pass++; console.log('ok  ', name); }
  catch (e) { console.log('FAIL', name, '\n     ', e.message); process.exitCode = 1; }
}

t('PoMaTools 拍組連結：彩豆的等級、招式等級、星級、幸運技能、石盤都讀得出來', () => {
  const r = T.parseImport(LINK.bea, PAIRS);
  assert.strictEqual(r.from, 'pomatools');
  assert.deepStrictEqual(r.team[0], {
    pairId: BEA, level: 140, moveLevel: 5, sa: 0, ex6: false, exRole: false, potential: 0, lucky: 'superPowered3',
    grid: [0, 1, 2, 3, 4, 5, 23, 25, 28, 29, 11, 10, 39].map(i => PAIRS[BEA].grid[i].cell),
  });
  assert.deepStrictEqual(r.team.slice(1), [null, null]);
  assert.deepStrictEqual(r.notes, []);
});

t('PoMaTools：一次貼好幾條連結，照順序放左、中央、右；這一頁沒有的拍組空著並說明', () => {
  const text = `- 凰檗（寶5，52 能量）：${LINK.dendra}\n- 彩豆（寶5，55 能量）：${LINK.bea}\n- 可爾妮：${LINK.korrina70}`;
  const r = T.parseImport(text, PAIRS);
  assert.strictEqual(r.team[0], null);
  assert.strictEqual(r.team[1].pairId, BEA);
  assert.strictEqual(r.team[2].pairId, KORRINA);
  assert.strictEqual(r.team[2].lucky, 'headStart1');   // 15010101 首次上場時計數加速１
  assert.strictEqual(r.team[2].grid.length, 19);
  assert.ok(r.notes.some(n => n.startsWith('左') && n.includes('還沒有資料')), r.notes.join('／'));
});

t('PoMaTools：6★EX、EX 體系、超覺醒、專屬幸運技能', () => {
  const data = pack([snap({ bonus: 7, rarity: 6, exRole: true, potential: 3, cookie: 13010603, grid: [0, 1] })]);
  const s = T.parseImport('https://pomatools.site/#/sync?data=' + data, PAIRS).team[0];
  assert.strictEqual(s.ex6, true);
  assert.strictEqual(s.potential, 0);         // 6★EX 之後沒有潛力
  assert.strictEqual(s.exRole, true);
  assert.strictEqual(s.moveLevel, 5);
  assert.strictEqual(s.sa, 2);
  assert.strictEqual(s.lucky, 'ex13010603');  // 彩豆自己的幸運技能清單裡有就用那一個
});

t('PoMaTools：★5 的潛力照填；沒收錄的幸運技能當作沒有；對不上的格子略過', () => {
  const r = T.parseImport(pack([snap({ potential: 12, cookie: 16011004, grid: [0, 53, 54, 200] })]), PAIRS);
  const s = r.team[0];
  assert.strictEqual(s.potential, 12);
  assert.strictEqual(s.lucky, '');
  assert.deepStrictEqual(s.grid, [PAIRS[BEA].grid[0].cell, PAIRS[BEA].grid[53].cell]);
  assert.ok(r.notes.some(n => n.includes('16011004')));
  assert.ok(r.notes.some(n => n.includes('2 格石盤對不上')));
});

t('PoMaTools 隊伍連結：空位留在原本的位置；沒有能力值那一段（254）和有屬性抵抗也讀得對', () => {
  const data = pack([snap({ id: KORRINA, grid: [0] }), null, snap({ id: HOP, grid: [100, 125] })], 254, 2);
  const r = T.parseImport('https://pomatools.site/#/team?data=' + data, PAIRS);
  assert.strictEqual(r.team[0].pairId, KORRINA);
  assert.strictEqual(r.team[1], null);
  assert.deepStrictEqual(r.team[2].grid, [PAIRS[HOP].grid[100].cell, PAIRS[HOP].grid[125].cell]);
});

t('PoMaTools：同一組拍組貼兩次只放第一次；超過三組的略過', () => {
  const one = pack([snap()]);
  const r = T.parseImport(['?data=' + one, '?data=' + one, '?data=' + pack([snap({ id: KORRINA })]), '?data=' + pack([snap({ id: HOP })])].join('\n'), PAIRS);
  assert.deepStrictEqual(r.team.map(s => s && s.pairId), [BEA, null, KORRINA]);
  assert.ok(r.notes.some(n => n.includes('重複')));
  assert.ok(r.notes.some(n => n.includes('後面 1 組略過')));
});

t('隊伍代碼：匯出再匯入，培養和名稱都一樣', () => {
  const team = [
    { pairId: HOP, level: 180, moveLevel: 1, sa: 0, ex6: true, exRole: true, potential: 0, lucky: 'adrenaline1', gearPct: 0, gearSyncPct: 0, grid: [PAIRS[HOP].grid[3].cell, PAIRS[HOP].grid[120].cell], extra: {}, moves: [] },
    { pairId: BEA, level: 200, moveLevel: 5, sa: 1, ex6: true, exRole: true, potential: 0, lucky: 'superPowered3', gearPct: 29, gearSyncPct: 5, grid: PAIRS[BEA].grid.slice(0, 20).map(c => c.cell), extra: { atk: 85 }, moves: [] },
    null,
  ];
  const code = T.encodeTeam('格鬥隊', team, PAIRS);
  assert.ok(code.startsWith('PoMaCalc1:'));
  const r = T.parseImport(`看這隊：\n${code.slice(0, 40)}\n${code.slice(40)}`, PAIRS);   // 聊天軟體斷行也要讀得到
  assert.strictEqual(r.from, 'code');
  assert.strictEqual(r.name, '格鬥隊');
  assert.deepStrictEqual(r.team, team);
  assert.deepStrictEqual(T.parseImport(`${code} 這隊打小剛\nok`, PAIRS).team, team);   // 代碼後面還有別的字
});

t('隊伍代碼：這一頁沒有的拍組空著並說明', () => {
  const code = T.encodeTeam('x', [{ pairId: '99999999999', level: 1, grid: [] }, null, null], PAIRS);
  const r = T.parseImport(code, PAIRS);
  assert.deepStrictEqual(r.team, [null, null, null]);
  assert.ok(r.notes[0].includes('99999999999'));
});

t('看不懂的輸入：給看得懂的錯誤', () => {
  const err = (text, re) => assert.throws(() => T.parseImport(text, PAIRS), e => re.test(e.message), text);
  err('', /先貼上/);
  err('隨便打的字', /沒有找到/);
  err(LINK.bea.slice(0, -30), /看不懂這個 PoMaTools 連結/);
  err('https://pomatools.site/#/sync?data=N4IgdghgtgpiBcIDKAXAlgO', /看不懂這個 PoMaTools 連結/);   // 舊版（lz-string）
  err(T.encodeTeam('x', [null, null, null], PAIRS).slice(0, 20), /隊伍代碼不完整/);
});

t('通用幸運技能的編號、名稱和等級：匯入時每一個都對得上', () => {
  assert.deepStrictEqual(T.LUCKY_ID, {
    13016401: 'superPowered1', 13016402: 'superPowered2', 13016403: 'superPowered3', 13010401: 'superduper1', 13010402: 'superduper2', 13010403: 'superduper3',
    13010601: 'critStrike1', 13010602: 'critStrike2', 13010603: 'critStrike3', 13016303: 'weathered3', 15010101: 'headStart1', 15010301: 'adrenaline1', 17043701: 'supremeEntry',
    13010101: 'powerReserves1', 13010102: 'powerReserves2', 13010201: 'surgingSand1', 13010202: 'surgingSand2', 13010203: 'surgingSand3',
    13010301: 'gritty1', 13010302: 'gritty2', 13010303: 'gritty3', 13010501: 'powerFlux1', 13010502: 'powerFlux2', 13010503: 'powerFlux3',
    18045901: 'fierceEntry1', 18045902: 'fierceEntry2', 18045101: 'grandEntry1', 18045102: 'grandEntry2', 18045601: 'sentryEntry1', 18045602: 'sentryEntry2',
    18046601: 'wiseEntry1', 18046602: 'wiseEntry2', 18041801: 'speedyEntry1', 18041802: 'speedyEntry2', 18041901: 'sharpEntry1', 18090102: 'pinpointEntry2',
    18040601: 'madStrength1', 18040602: 'madStrength2', 18097902: 'wittyHit2', 18040701: 'defenseCrush1', 18040702: 'defenseCrush2', 18046402: 'mindGames2',
    18040501: 'fastTrack1', 18040502: 'fastTrack2', 18040801: 'stoic1', 18040802: 'stoic2', 12020102: 'moveGaugeRefresh2', 12020404: 'revengeBoost4', 18050301: 'troublemaker1',
    18020101: 'headstrong', 18020201: 'unbending', 18020301: 'dauntless', 18020401: 'stalwart', 18020501: 'haste', 18020601: 'acuity',
    17010101: 'antitoxin', 17010201: 'flameproof', 17010301: 'lithe', 17010401: 'antifreeze', 17010701: 'clearheaded', 17010801: 'unflappable',
    17011201: 'interferenceImmunity', 17011701: 'statusImmunity',
    17020401: 'lessenBurn1', 17020402: 'lessenBurn2', 17020403: 'lessenBurn3', 17020404: 'lessenBurn4', 17020405: 'lessenBurn5',
    17020406: 'lessenBurn6', 17020407: 'lessenBurn7', 17020408: 'lessenBurn8', 17020409: 'lessenBurn9',
    17020201: 'lessenParalysis1', 17020202: 'lessenParalysis2', 17020203: 'lessenParalysis3', 17020204: 'lessenParalysis4', 17020205: 'lessenParalysis5', 17020206: 'lessenParalysis6', 17020207: 'lessenParalysis7', 17020208: 'lessenParalysis8', 17020209: 'lessenParalysis9',
    18010101: 'stoutHeart1', 18010102: 'stoutHeart2', 18010103: 'stoutHeart3', 18010104: 'stoutHeart4', 18010105: 'stoutHeart5', 18010106: 'stoutHeart6', 18010107: 'stoutHeart7', 18010108: 'stoutHeart8', 18010109: 'stoutHeart9',
    18010301: 'steadyResolve1', 18010302: 'steadyResolve2', 18010303: 'steadyResolve3', 18010304: 'steadyResolve4', 18010305: 'steadyResolve5', 18010306: 'steadyResolve6', 18010307: 'steadyResolve7', 18010308: 'steadyResolve8', 18010309: 'steadyResolve9',
    18010501: 'suddenSprint1', 18010502: 'suddenSprint2', 18010503: 'suddenSprint3', 18010504: 'suddenSprint4', 18010505: 'suddenSprint5', 18010506: 'suddenSprint6', 18010507: 'suddenSprint7', 18010508: 'suddenSprint8', 18010509: 'suddenSprint9',
    18010601: 'mindsEye1', 18010602: 'mindsEye2', 18010603: 'mindsEye3', 18010604: 'mindsEye4', 18010605: 'mindsEye5', 18010606: 'mindsEye6', 18010607: 'mindsEye7', 18010608: 'mindsEye8', 18010609: 'mindsEye9',
    18010901: 'enlightenment1', 18010902: 'enlightenment2', 18010903: 'enlightenment3', 18010904: 'enlightenment4', 18010905: 'enlightenment5', 18010906: 'enlightenment6', 18010907: 'enlightenment7', 18010908: 'enlightenment8', 18010909: 'enlightenment9',
  });
  for (const [key, x] of Object.entries(E.LUCKY).filter(([, x]) => x)) {
    const n = key.match(/\d$/)?.[0];
    assert.strictEqual(x.key, key);
    if (n) assert.ok(x.name.includes(`${'０１２３４５６７８９'[n]}（`) && x.name.endsWith(` ${n}）`), `${key} ${x.name}`);
  }
  const r = T.parseImport('?data=' + pack([snap({ cookie: 18045102 })]), PAIRS);
  assert.deepStrictEqual([r.team.find(Boolean).lucky, r.notes.filter(n => n.includes('幸運技能'))], ['grandEntry2', []]);
});

t('匯入的培養可以直接交給引擎', () => {
  const s = T.parseImport(LINK.bea, PAIRS).team[0];
  const u = E.buildUnit(PAIRS[BEA], { gearPct: 0, gearSyncPct: 0, extra: {}, moves: [], ...s }, 1);
  assert.ok(u.flat.atk > 0, '石盤的攻擊格有算進去');
});

console.log(`\n${pass} passed`);
