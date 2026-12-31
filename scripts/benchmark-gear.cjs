// node scripts/benchmark-gear.cjs <verified-feather.json|verified-fields.json> [variant] [tune|holdout|all] [shard/of]
// Images live beside their manifest. Requires pngjs and onnxruntime-web;
// install ImageMagick for JPEGs or resizing. Keep unseen captures separate.
// A variant is one or more steps joined by +: a width in pixels (0 keeps the
// original size), a size such as 72%, a JPEG quality such as q50, or p3, which
// converts the colours the way a Mac does (macOS only).
// The third argument keeps only one part of the images: holdout is about a
// quarter, chosen by a hash of the file name, and is run only to report, never
// while choosing thresholds. 1/4 as the last argument runs every fourth image.
const fs=require('node:fs'),path=require('node:path'),{PNG}=require('pngjs');
const names=require('../data/skill-gear-names.json');
const {scanPanels}=require('../src/gear/gear-pipeline')({
  GearScan:require('../src/gear/gear-scan'),GearOCR:require('../src/gear/gear-ocr'),GearRec:require('../src/gear/gear-rec'),GearDraw:require('../src/gear/gear-draw'),
  names,bank:require('../data/gear-patterns.json'),read:require('./gear-reader.cjs')
});
const [,,file,variant='0',part='all',shard='1/1']=process.argv,data=JSON.parse(fs.readFileSync(file));
const steps=variant.split('+'),quality=steps.find(s=>/^q\d+$/.test(s))?.slice(1);
const profile=name=>['-profile','/System/Library/ColorSync/Profiles/'+name+'.icc'];
const edits=steps.flatMap(s=>s==='0' || /^q\d+$/.test(s)?[]:/^\d+$/.test(s)?['-resize',s+'x']:/^\d+%$/.test(s)?['-resize',s]:
  s==='p3'?['+profile','*',...profile('Display P3'),...profile('sRGB Profile')]:(()=>{throw Error('unknown variant '+s);})());
// Reading from a pipe, magick now and then hangs without using any CPU.
const magick=(args,input,tries=3)=>{
  try{return require('node:child_process').execFileSync('magick',args,{input,maxBuffer:256e6,timeout:60000,killSignal:'SIGKILL'});}
  catch(e){if(e.code!=='ETIMEDOUT' || tries<2)throw e;return magick(args,input,tries-1);}
};
function load(source){
  if(!edits.length && !quality && /\.png$/i.test(source))return fs.readFileSync(source);
  if(!quality)return magick([source,...edits,'png32:-']);
  return magick(['jpeg:-','png32:-'],magick([source,...edits,'-quality',quality,'jpeg:-']));
}
const held=name=>require('node:crypto').createHash('sha1').update(name).digest()[0]<64;
const totals={},errors=[];
let complete=0,eligible=0,ms=0;
(async()=>{
  const [k,of]=shard.split('/').map(Number);
  const rows=(data.images||data.rows).filter(row=>part==='all' || held(row.file)===(part==='holdout'))
    .filter((_,i)=>i%of===k-1);
  for(const entry of rows){
    const source=path.join(path.dirname(file),entry.file);
    const image=PNG.sync.read(load(source));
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
        const t=totals[key]??={ok:0,wrong:0,pending:0,unknown:0,empty:0,falseFill:0,dropped:0,pendingTop3:0,unknownFilled:0};
        if(expected==='?'){t.unknown++;if(actual)t.unknownFilled++;return;}
        if(expected===null){
          if(actual===null){t.empty++;return;}
          if(actual)t.falseFill++;
        }else if(actual===expected){t.ok++;return;}
        else if(!actual && suggestions.slice(0,3).includes(expected))t.pendingTop3++;
        good=false;
        // A shown field reported as empty: the page does not ask about it.
        if(actual===null)t.dropped++;
        else t[actual?'wrong':'pending']++;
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
  console.log(JSON.stringify({images:rows.length,complete,eligible,msPerImage:rows.length?ms/rows.length:0,totals,errors},null,2));
})();
