// node scripts/build-pairs.cjs — 把 data/pairs/<id>.js 照 data/pairs/order.json 的順序接成 data/pairs-all.js。
// 網頁只載入 data/pairs-all.js（一個檔，不用每組拍組發一個請求）；拍組資料照舊在 data/pairs/<id>.js 改，測試也直接讀那些檔。
// 新增、刪除或修改任何一個拍組檔之後都要跑一次；test/pairs-bundle.test.js 會檢查有沒有忘記。
// 只留資料：去掉縮排、註解和 notes（資料來源、編碼說明，只給維護的人看，佔下載量三成），每組一行（手機少下載三成，git diff 也只動到改過的那幾組）。
// 順序就是 PAIRS 的鍵順序（例如計算頁沒有隊伍時放第一組），新拍組加在 order.json 最後面。
const fs = require('fs');
const path = require('path');
const dir = path.join(__dirname, '..', 'data', 'pairs');
const out = path.join(__dirname, '..', 'data', 'pairs-all.js');

function build() {
  const order = JSON.parse(fs.readFileSync(path.join(dir, 'order.json'), 'utf8'));
  return '/* 自動產生，不要直接改：改 data/pairs/<id>.js 或 data/pairs/order.json 之後執行 node scripts/build-pairs.cjs */\n' +
    'self.PAIRS = {\n' + order.map(id => `"${id}":${JSON.stringify(require(path.join(dir, id + '.js')), (k, v) => k === 'notes' ? undefined : v)},\n`).join('') + '};\n';
}

if (require.main === module) fs.writeFileSync(out, build());
module.exports = { build, out };
