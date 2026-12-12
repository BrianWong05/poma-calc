// NODE_PATH points to the local npm installation. No requests at scan time.
// npm install tesseract.js@6.0.1 tesseract.js-core@6.1.2 @tesseract.js-data/{chi_tra,jpn,eng}@1.0.0
const fs=require('node:fs'),path=require('node:path');
const read=(pkg,file)=>fs.readFileSync(path.join(path.dirname(require.resolve(pkg+'/package.json')),file));
const payload={};
for(const code of ['chi_tra','jpn','eng']){
  payload[code]=read('@tesseract.js-data/'+code,'4.0.0_best_int/'+code+'.traineddata.gz').toString('base64');
}
// Run the worker and WASM glue in the same scope so file:// needs no imports.
const worker=read('tesseract.js-core','tesseract-core-lstm.wasm.js')+'\n;'+
  'const models='+JSON.stringify(payload)+';\n'+
  `self.fetch=async url=>{
    const code=String(url).split('/').pop().split('.')[0];
    if(!Object.hasOwn(models,code)) throw Error("Missing OCR language");
    return new Response(Uint8Array.from(atob(models[code]),c=>c.charCodeAt(0)));
  };\n`+read('tesseract.js','dist/worker.min.js');
const notices=[read('tesseract.js','LICENSE.md'),read('tesseract.js-core','LICENSE'),
  ...['worker.min.js','tesseract.min.js'].map(f=>read('tesseract.js','dist/'+f+'.LICENSE.txt'))];
const bundle='/* Tesseract.js, Tesseract.js-core and tessdata (Apache-2.0)\n'+notices.join('\n').replaceAll('*/','* /')+'\n*/\n'+
  read('tesseract.js','dist/tesseract.min.js')+'\n;window.gearWorkerSource='+JSON.stringify(worker)+';\n';
fs.writeFileSync(path.join(__dirname,'../data/gear-ocr-runtime.js'),bundle);
