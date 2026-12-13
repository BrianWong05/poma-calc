// Run with node scripts/build-gear-scan.cjs > gear-scan-offline.html
const fs = require('node:fs');
const path = require('node:path');
const read = file => fs.readFileSync(path.join(__dirname,'..',file),'utf8');
const data = ['skill-gear-names','gear-patterns'].map(key=>JSON.parse(read('data/'+key+'.json')));
const html = read('gear-scan.html')
  .replace('<a href="gear.html">裝備比較</a>', '離線版')
  .replace('<link rel="stylesheet" href="tokens.css">',()=>'<style>'+read('tokens.css')+'</style>')
  .replace('<script src="gear-scan.js"></script>',()=>'<script>window.gearScanData='+JSON.stringify(data).replaceAll('<','\\u003c')+';</script>\n<script>'+read('gear-scan.js')+'</script>')
  .replace(/<script src="(data\/gear-rec-runtime.js|data\/gear-rec-model.js|gear-ocr.js|gear-rec.js)"><\/script>/g,(_,file)=>'<script>'+read(file)+'\n</script>')
  .replace('<script src="gear-scan-ui.js"></script>',()=>'<script>'+read('gear-scan-ui.js')+'</script>');
process.stdout.write(html);
