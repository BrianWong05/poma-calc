// node scripts/benchmark-gear.cjs <verified-feather.json|verified-fields.json> [width] [tune|holdout]
// Images live beside their manifest. Requires pngjs and onnxruntime-web;
// install ImageMagick for JPEGs or resizing. Keep unseen captures separate.
// A width of 0 keeps the original size. The last argument keeps only one
// part of the images: holdout is about a quarter, chosen by a hash of the
// file name, and is run only to report, never while choosing thresholds.
const fs=require('node:fs'),path=require('node:path'),{PNG}=require('pngjs');
const names=require('../data/skill-gear-names.json');
const {scanPanels}=require('../gear-pipeline')({
  GearScan:require('../gear-scan'),GearOCR:require('../gear-ocr'),GearRec:require('../gear-rec'),
  names,bank:require('../data/gear-patterns.json'),read:require('./gear-reader.cjs')
});
const file=process.argv[2],data=JSON.parse(fs.readFileSync(file)),width=Number(process.argv[3]),part=process.argv[4];
const held=name=>require('node:crypto').createHash('sha1').update(name).digest()[0]<64;
const totals={},errors=[];
let complete=0,eligible=0,ms=0;
(async()=>{
  const rows=(data.images||data.rows).filter(row=>!part || held(row.file)===(part==='holdout'));
  for(const entry of rows){
    const source=path.join(path.dirname(file),entry.file);
    const image=PNG.sync.read(!width && /\.png$/i.test(source)?fs.readFileSync(source):
      require('node:child_process').execFileSync('magick',[source,...(width?['-resize',width+'x']:[]),'png32:-'],{maxBuffer:64e6}));
    const start=performance.now();
    const result=await scanPanels(image,msg=>{if(msg.includes('OCR 未完成'))throw Error(msg)});
    ms+=performance.now()-start;
    const expectedCards=entry.cards?.map(fields=>({
      file:entry.file,slot:fields[0],tags:fields.slice(1,4),
      stats:fields.slice(4,7).map(v=>v&&{type:v[0],value:v.slice(1)}),skills:fields.slice(7)
    }))||[entry];
    for(const [index,row] of expectedCards.entries()){
      const card=result?.cards.length===expectedCards.length?result.cards[index]:undefined;
      let good=true;
      function check(key,expected,actual,suggestions=[]){
        const t=totals[key]??={ok:0,wrong:0,pending:0,unknown:0,empty:0,falseFill:0,pendingTop3:0,unknownFilled:0};
        if(expected==='?'){t.unknown++;if(actual)t.unknownFilled++;return;}
        if(expected===null){
          if(actual===null){t.empty++;return;}
          if(actual)t.falseFill++;
        }else if(actual===expected){t.ok++;return;}
        else if(!actual && suggestions.slice(0,3).includes(expected))t.pendingTop3++;
        good=false;
        t[actual?'wrong':'pending']++;
        errors.push([row.file,index,key,expected,actual,suggestions]);
      }
      check('slot',row.slot,card?.slot);
      row.tags.forEach((id,i)=>check('tag',id,card?.tags[i]));
      row.stats.forEach((s,i)=>{
        const a=card?.stats[i];
        check('stat',s&&s.type+s.value,a&&a.type&&a.value?a.type+a.value:a===null?null:'');
      });
      row.skills.forEach((id,i)=>{
        const s=card?.skills[i];
        check('skill',id,s&&s.id,s?.suggestions);
      });
      if(!row.skills.includes('?')){eligible++;if(good)complete++;}
    }
  }
  console.log(JSON.stringify({images:rows.length,complete,eligible,msPerImage:ms/rows.length,totals,errors},null,2));
})();
