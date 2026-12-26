// Run with node scripts/build-gear-scan.cjs > gear-scan-offline.html
const fs = require('node:fs');
const path = require('node:path');
const read = file => fs.readFileSync(path.join(__dirname,'..',file),'utf8');
const html = read('gear-scan.html')
  .replace('<a href="gear.html">裝備比較</a>', '離線版')
  .replace(/ <button id="send" disabled>.*?<\/button>/,'<button id="send" hidden></button>')
  .replace('全部欄位確認後，「加到裝備比較」會把這些裝備加進裝備比較頁的候選清單，並清空此頁的辨識結果。','')
  .replace(/<link rel="stylesheet" href="(tokens.css|dropdown.css)">/g,(_,file)=>'<style>'+read(file)+'</style>')
  .replace(/<script src="(dropdown.js|data\/gear-scan-data.js|gear-scan.js|data\/gear-rec-runtime.js|data\/gear-rec-model.js|data\/gear-font.js|gear-ocr.js|gear-rec.js|gear-draw.js|gear-pipeline.js)"><\/script>/g,(_,file)=>'<script>'+read(file)+'\n</script>')
  .replace('<script src="gear-scan-ui.js"></script>',()=>'<script>'+read('gear-scan-ui.js')+'</script>');
process.stdout.write(html);
