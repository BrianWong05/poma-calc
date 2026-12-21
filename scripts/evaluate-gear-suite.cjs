// node scripts/evaluate-gear-suite.cjs <tune|holdout|all> <output dir> [samples dir]
// Runs benchmark-gear.cjs on every verified set at several widths, side by
// side, and prints one row per run. Exits 1 on any wrong or invented field.
// Needs what benchmark-gear.cjs needs (NODE_PATH with pngjs and
// onnxruntime-web, ImageMagick). Each run's full output is saved as JSON.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const {execFile}=require('node:child_process');
const [part,out,samples=path.join(__dirname,'../../gear-samples')]=process.argv.slice(2);
if(!['tune','holdout','all'].includes(part) || !out){
  console.error('usage: evaluate-gear-suite.cjs <tune|holdout|all> <output dir> [samples dir]');
  process.exit(2);
}
// Feather screens are 1290 px wide phone captures, team cards 600-700 px
// Mac captures. Smaller widths stand for other phones and resized uploads.
const SETS=[
  ['zh-20261221b/verified-feather.json',[0,1170,828,740,640,540]],
  ['zh-20261221/verified-feather.json',[0,828,740,640,530]],
  ['zh-20261220/verified-fields.json',[0,540,460]],
];
fs.mkdirSync(out,{recursive:true});
const jobs=SETS.flatMap(([file,widths])=>widths.map(width=>({file,width})));
const run=({file,width})=>new Promise((resolve,reject)=>{
  const args=[path.join(__dirname,'benchmark-gear.cjs'),path.join(samples,file),String(width)];
  if(part!=='all')args.push(part);
  execFile(process.execPath,args,{maxBuffer:256e6},(error,stdout,stderr)=>{
    if(error)return reject(Error(file+' '+width+': '+stderr));
    const name=file.split('/')[0]+'-'+(width||'full')+'.json';
    fs.writeFileSync(path.join(out,name),stdout);
    resolve({file,width,...JSON.parse(stdout)});
  });
});
(async()=>{
  const results=[],queue=[...jobs];
  await Promise.all(Array.from({length:Math.max(1,os.cpus().length-2)},async()=>{
    while(queue.length){const job=queue.shift();results.push(await run(job));}
  }));
  results.sort((a,b)=>jobs.findIndex(j=>j.file===a.file&&j.width===a.width)-jobs.findIndex(j=>j.file===b.file&&j.width===b.width));
  let bad=0;
  const rows=results.map(r=>{
    const t=Object.values(r.totals);
    const sum=key=>t.reduce((s,x)=>s+x[key],0);
    const shown=sum('ok')+sum('wrong')+sum('pending');
    bad+=sum('wrong')+sum('falseFill');
    return {set:r.file.split('/')[0],width:r.width||'full',images:r.images,
      filled:(100*sum('ok')/shown).toFixed(1)+'%',ok:sum('ok'),wrong:sum('wrong'),pending:sum('pending'),
      falseFill:sum('falseFill'),unknownFilled:sum('unknownFilled'),
      complete:r.complete+'/'+r.eligible,ms:Math.round(r.msPerImage)};
  });
  console.table(rows);
  if(bad)process.exitCode=1;
})();
