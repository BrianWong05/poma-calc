// NODE_PATH points to the local npm installation. No requests at scan time.
// npm install onnxruntime-web@1.31.1
// node scripts/package-rec.cjs <ch_PP-OCRv5_rec_mobile.onnx> <ppocrv5_dict.txt>
// Both files are in https://www.modelscope.cn/models/RapidAI/RapidOCR (v3.10.0):
// onnx/PP-OCRv5/rec/ch_PP-OCRv5_rec_mobile.onnx
//   (SHA-256 5825fc7ebf84ae7a412be049820b4d86d77620f204a041697b0494669b1742c5)
// paddle/PP-OCRv5/rec/ch_PP-OCRv5_rec_mobile/ppocrv5_dict.txt
const fs=require('node:fs'),path=require('node:path');
const [model,dict]=process.argv.slice(2);
const dist=path.dirname(require.resolve('onnxruntime-web'));
const data=file=>path.join(__dirname,'../data',file);
// The page and the offline file load the WASM from memory, so file:// needs no requests.
fs.writeFileSync(data('gear-rec-runtime.js'),`/* onnxruntime-web ${JSON.parse(fs.readFileSync(path.join(dist,'../package.json'))).version}
Copyright (c) Microsoft Corporation. MIT License.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
`+fs.readFileSync(path.join(dist,'ort.wasm.min.js'),'utf8')+'\n;const gearRecRuntime='+JSON.stringify({
  glue:fs.readFileSync(path.join(dist,'ort-wasm-simd-threaded.mjs'),'utf8'),
  wasm:fs.readFileSync(path.join(dist,'ort-wasm-simd-threaded.wasm')).toString('base64')
}).replaceAll('<','\\u003c')+';\n');
const characters=fs.readFileSync(dict,'utf8').split('\n');
if(characters.at(-1)==='')characters.pop();
fs.writeFileSync(data('gear-rec-model.js'),`/* PP-OCRv5 mobile text recognition model and character list.
Copyright (c) PaddlePaddle Authors (PaddleOCR), ONNX conversion by RapidOCR Authors.
Licensed under the Apache License, Version 2.0: https://www.apache.org/licenses/LICENSE-2.0
*/
const gearRecModel=`+JSON.stringify({
  // Output class 0 is the CTC blank and the last class is a space.
  vocab:['',...characters,' '],
  model:fs.readFileSync(model).toString('base64')
}).replaceAll('<','\\u003c')+';\nif(typeof module!==\'undefined\')module.exports=gearRecModel;\n');
