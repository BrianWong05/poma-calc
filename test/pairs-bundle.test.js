// node test/pairs-bundle.test.js — 網頁載入的 data/pairs-all.js 有沒有照 data/pairs/<id>.js 重建（scripts/build-pairs.cjs）
const assert = require('assert');
const t = require('node:test');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const root = path.join(__dirname, '..');
const dir = path.join(root, 'data', 'pairs');
const { build, out } = require(path.join(root, 'scripts', 'build-pairs.cjs'));
const order = JSON.parse(fs.readFileSync(path.join(dir, 'order.json'), 'utf8'));

t('order.json 剛好列出每一個拍組檔一次', () => {
  const files = fs.readdirSync(dir).filter(f => /^\d+\.js$/.test(f)).map(f => f.slice(0, -3)).sort();
  assert.deepStrictEqual([...new Set(order)].length, order.length, 'order.json 有重複的 ID');
  assert.deepStrictEqual([...order].sort(), files, 'order.json 和 data/pairs/ 的檔案對不上');
});

t('data/pairs-all.js 是最新的（沒有的話執行 node scripts/build-pairs.cjs）', () => {
  assert.ok(fs.readFileSync(out, 'utf8') === build(), 'data/pairs-all.js 和 data/pairs/ 不一致');
});

t('瀏覽器裡跑 data/pairs-all.js：PAIRS 照 order.json 的順序有每一組', () => {
  const sandbox = {};
  sandbox.self = sandbox;
  vm.runInNewContext(fs.readFileSync(out, 'utf8'), sandbox);
  assert.deepStrictEqual(Object.keys(sandbox.PAIRS), order);
  // 除了 notes（只給維護的人看），壓成一行時不能少了什麼（JSON 不收 undefined、Infinity 和函式）
  const noNotes = v => Array.isArray(v) ? v.map(noNotes)
    : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).filter(([k]) => k !== 'notes').map(([k, x]) => [k, noNotes(x)])) : v;
  for (const id of order) assert.deepStrictEqual(JSON.parse(JSON.stringify(sandbox.PAIRS[id])), noNotes(require(path.join(dir, id + '.js'))), id);
});

t('三個頁面只載入 data/pairs-all.js，不再逐一載入拍組檔', () => {
  for (const page of ['index.html', 'teams.html', 'gear.html']) {
    const html = fs.readFileSync(path.join(root, page), 'utf8');
    assert.strictEqual((html.match(/<script src="data\/pairs-all\.js"/g) || []).length, 1, page);
    assert.ok(!/data\/pairs\/\d+\.js/.test(html), page + ' 還有單獨的拍組檔');
  }
});

t('每個拍組的頭像都能由編號直接找到，空位和未知拍組沒有頭像', () => {
  const window = { PAIRS: Object.fromEntries(order.map(id => [id, { id }])) };
  vm.runInNewContext(fs.readFileSync(path.join(root, 'src/team/pair-picker.js'), 'utf8'), { window });
  const src = window.PairPicker.iconSrc;
  assert.strictEqual(src(null), null);
  assert.strictEqual(src({ id: 'unknown' }), null);
  for (const pair of Object.values(window.PAIRS)) {
    assert.strictEqual(src(pair), `data/pokemon/${pair.id}.png`);
    assert.ok(fs.existsSync(path.join(root, src(pair))), pair.id);
  }
});
