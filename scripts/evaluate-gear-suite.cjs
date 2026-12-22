// node scripts/evaluate-gear-suite.cjs <tune|holdout|all> <output dir> [samples dir] [quick]
// Runs benchmark-gear.cjs on every verified set in several variants, side by
// side, and prints one row per run. Exits 1 on any field that is wrong,
// invented, or dropped (shown, but reported as empty). With quick, only every
// eighth image is read: use it while working and the full run before a merge.
// Needs what benchmark-gear.cjs needs (NODE_PATH with pngjs and
// onnxruntime-web, ImageMagick). Each run's full output is saved as JSON.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const {execFile}=require('node:child_process');
const args=process.argv.slice(2),quick=args.at(-1)==='quick' && !!args.pop();
const [part,out,samples=path.join(__dirname,'../../gear-samples')]=args;
if(!['tune','holdout','all'].includes(part) || !out){
  console.error('usage: evaluate-gear-suite.cjs <tune|holdout|all> <output dir> [samples dir] [quick]');
  process.exit(2);
}
// Feather screens are 1290 px wide phone captures, team cards 600-700 px
// Mac captures. Smaller widths stand for other phones and resized uploads,
// JPEG qualities for messaging apps, p3 for wide-gamut captures converted by
// an image editor. The last five sets were all looked at while choosing
// thresholds, so their holdout part is not unseen.
const EDITED=['0','125%','84%','72%','60%','360','q50','80%+q40','p3'];
const SETS=[
  ['zh-20261221b/verified-feather.json',[0,1170,828,740,640,540]],
  ['zh-20261221/verified-feather.json',[0,828,740,640,530]],
  ['zh-20261220/verified-fields.json',EDITED],
  ['chinese/verified-fields.json',EDITED],
  ['english/verified-fields.json',EDITED],
  ['web/verified-fields.json',EDITED],
  ['web2-20261222/verified-fields.json',EDITED],
];
const PARTS=8;
fs.mkdirSync(out,{recursive:true});
const jobs=SETS.flatMap(([file,variants])=>variants.map(variant=>({file,variant:String(variant),parts:[]})));
const run=(job,shard)=>new Promise((resolve,reject)=>{
  const args=[path.join(__dirname,'benchmark-gear.cjs'),path.join(samples,job.file),job.variant,part,shard+'/'+PARTS];
  execFile(process.execPath,args,{maxBuffer:256e6},(error,stdout,stderr)=>{
    if(error)return reject(Error(job.file+' '+job.variant+': '+stderr));
    job.parts.push(JSON.parse(stdout));
    resolve();
  });
});
function merge({file,variant,parts}){
  const total=key=>parts.reduce((s,p)=>s+p[key],0),totals={};
  for(const p of parts)for(const [key,t] of Object.entries(p.totals))
    for(const [k,n] of Object.entries(t))(totals[key]??={})[k]=(totals[key][k]||0)+n;
  const images=total('images');
  const result={images,complete:total('complete'),eligible:total('eligible'),
    msPerImage:parts.reduce((s,p)=>s+p.msPerImage*p.images,0)/images,totals,errors:parts.flatMap(p=>p.errors)};
  const name=file.split('/')[0]+'-'+(variant==='0'?'full':variant)+'.json';
  fs.writeFileSync(path.join(out,name),JSON.stringify(result,null,2));
  return {file,variant,...result};
}
(async()=>{
  const queue=jobs.flatMap(job=>Array.from({length:quick?1:PARTS},(_,i)=>[job,i+1]));
  await Promise.all(Array.from({length:Math.max(1,os.cpus().length-2)},async()=>{
    while(queue.length)await run(...queue.shift());
  }));
  let bad=0;
  const rows=jobs.map(merge).map(r=>{
    const t=Object.values(r.totals);
    const sum=key=>t.reduce((s,x)=>s+x[key],0);
    const shown=sum('ok')+sum('wrong')+sum('pending')+sum('dropped');
    bad+=sum('wrong')+sum('falseFill')+sum('dropped');
    return {set:r.file.split('/')[0],variant:r.variant==='0'?'full':r.variant,images:r.images,
      filled:(100*sum('ok')/shown).toFixed(1)+'%',ok:sum('ok'),wrong:sum('wrong'),pending:sum('pending'),
      dropped:sum('dropped'),falseFill:sum('falseFill'),unknownFilled:sum('unknownFilled'),
      complete:r.complete+'/'+r.eligible,ms:Math.round(r.msPerImage)};
  });
  console.table(rows);
  if(bad)process.exitCode=1;
})();
