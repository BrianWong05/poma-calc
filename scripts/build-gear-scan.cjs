// Run with node scripts/build-gear-scan.cjs > gear-scan-offline.html
const fs = require('node:fs');
const path = require('node:path');
const read = file => fs.readFileSync(path.join(__dirname,'..',file),'utf8');
const html = read('gear-scan.html')
  .replace('<a href="gear.html">裝備比較</a>', '離線版')
  .replace(/ <button id="send" disabled>.*?<\/button>/,'<button id="send" hidden></button>')
  .replace('全部欄位確認後，「加到裝備比較」會把這些裝備加進裝備比較頁的候選清單，並清空此頁的辨識結果。','')
  // 網頁選圖時才下載辨識模型，離線版直接放進來
  .replace('<script src="data/gear-font.js">','<script src="data/gear-rec-runtime.js"></script>\n<script src="data/gear-rec-model.js"></script>\n$&')
  // 依頁面原有順序嵌入本機資源，避免新增共用元件時漏掉檔案。
  .replace(/<link rel="stylesheet" href="([\w/-]+\.css)">/g,(_,file)=>'<style>'+read(file)+'</style>')
  .replace(/<script src="([\w/-]+\.js)"><\/script>/g,(_,file)=>'<script>'+read(file)+'\n</script>');
process.stdout.write(html);
