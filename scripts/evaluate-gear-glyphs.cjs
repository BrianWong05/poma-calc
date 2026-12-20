// Usage: node scripts/evaluate-gear-glyphs.cjs 300
// Stress the final skill decisions at labelled card positions. Bypass initial
// card template matches, but preserve caption checks and the UI's OCR path.
const fs=require('node:fs'),path=require('node:path'),{execFileSync}=require('node:child_process');
const GearScan=require('../gear-scan'),GearOCR=require('../gear-ocr'),GearRec=require('../gear-rec');
const names=require('../data/skill-gear-names.json'),bank=require('../data/gear-patterns.json');
const read=require('./gear-reader.cjs'),{PNG}=require('pngjs');
const width=Number(process.argv[2]);
const dir=path.join(__dirname,'../../gear-samples/chinese');
const {supplement,scanPanels}=require('../gear-pipeline')({
  GearScan,GearOCR,GearRec,names,bank,read,getMode:()=>'zh-TW'
});
let added=0,wrong=0,total=0;
(async()=>{
  for(const row of require(path.join(dir,'scan.json')).rows){
    const image=PNG.sync.read(execFileSync('magick',[path.join(dir,row.file),'-resize',width+'x','png32:-'],{maxBuffer:32e6}));
    const panel=GearScan.panels(image)[0];
    const cards=row.cards.map(c=>({top:Math.round(c.top*panel.width/row.width),stats:[],tags:[],
      skills:c.skills.map(t=>t?{id:'',orange:t.orange}:null)}));
    const result=await supplement(panel,{cards,lang:'zh-TW'});
    result.cards.forEach((card,i)=>card.skills.forEach((skill,j)=>{
      if(!skill)return;
      total++;
      if(skill.source!=='glyph')return;
      added++;
      if(skill.id!==row.cards[i].skills[j].id){
        wrong++;
        console.error(row.file,i,j,skill.id,row.cards[i].skills[j].id);
      }
    }));
  }
  console.log({width,total,added,wrong});
  if(!added)console.log('No glyph confirmations in this batch. Checking real screenshot controls.');
  const assert=require('node:assert/strict');
  for(const [file,index,slot,expected] of [
    ['baha-23.webp',2,0,'水屬性拍組招式威力提升2％'],
    ['baha-12.jpg',0,1,'冰屬性招式威力提升2％']
  ]){
    const image=PNG.sync.read(execFileSync('magick',[path.join(dir,'../web/zh-TW',file),'-resize','315x','png32:-']));
    const result=await scanPanels(image,message=>{throw Error(message)});
    const skill=result.cards[index].skills[slot];
    console.log(file,skill);
    if(index===2)assert.equal(skill.source,'glyph');
    assert.equal(names.skills[skill.id]?.['zh-TW'],expected);
  }
  if(wrong)process.exitCode=1;
})();
