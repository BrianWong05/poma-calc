const test=require('node:test');
const assert=require('node:assert/strict');
const o=require('../src/gear/gear-ocr');
const d=require('../data/skill-gear-names.json');
const letter=require('./gear-lettering');
const createPipeline=parts=>require('../src/gear/gear-pipeline')({GearDraw:require('../src/gear/gear-draw'),...parts});
test('caption bank separates languages, colours and conflicting labels',()=>{
  const bank=require('../data/gear-patterns.json').captions;
  for(const lang of ['zh-TW','ja','en']){
    const templates=bank[lang];
    assert.ok(Object.keys(templates).length);
    for(const [id,hashes] of Object.entries(templates)){
      assert.ok(d.skills[id][lang]);
      for(const hash of hashes){
        assert.match(hash,/^[obv][a-f0-9]{1600}$/);
        assert.deepEqual(o.lookupCaption(hash,templates),{id,same:true,score:0});
      }
    }
  }
  const hash=Object.values(bank.en)[0][0];
  assert.equal(o.lookupCaption(hash,{a:[hash],b:[hash]}),null);
  assert.equal(o.lookupCaption('v'+hash.slice(1),bank.en),null);
  assert.equal(o.lookupCaption(hash,undefined),null);
});
test('near-identical captions match, larger differences are suggestions',()=>{
  const hash=Object.values(require('../data/gear-patterns.json').captions.en)[0][0];
  const cells=[...hash.slice(1)];
  // Another image decoder changes scattered cells by one level.
  const noisy=step=>hash[0]+cells.map((c,i)=>i%step?c:Math.min(15,parseInt(c,16)+1).toString(16)).join('');
  assert.equal(o.lookupCaption(noisy(5),{'30010102':[hash]}).same,true);
  const far=o.lookupCaption(noisy(2),{'30010102':[hash]});
  assert.equal(far.id,'30010102');
  assert.equal(far.same,false);
  const shifted=hash[0]+hash.slice(1).match(/.{160}/g).map(row=>'0'+row.slice(0,-1)).join('');
  assert.equal(o.lookupCaption(shifted,{'30010102':[hash]}).same,true);
  assert.equal(o.lookupCaption(shifted,{'30010102':[hash],'30010103':[hash]}),null);
  assert.equal(o.lookupCaption(hash[0]+'f'.repeat(1600),{'30010102':[hash]}),null);
});
test('cropped feather results require all three regularly spaced effect bars',()=>{
  const image={width:500,height:570,data:new Uint8ClampedArray(500*570*4)};
  const bar=top=>{
    for(let y=top;y<top+20;y++)for(let x=270;x<447;x++)
      image.data.set([40,213,239,255],4*(y*500+x));
  };
  bar(400);
  bar(442);
  assert.deepEqual(o.comparisonRows(image),[]);
  bar(484);
  assert.deepEqual(o.comparisonRows(image).map(b=>b.y),[400,442,484]);
  bar(363);
  assert.deepEqual(o.comparisonRows(image),[]);
});
test('colour fallback distinguishes pale blue icons and ignores neutral tiles',()=>{
  const image={width:923,height:220,data:new Uint8ClampedArray(923*220*4)};
  for(const [rgb,type] of [[[160,205,219],'s'],[[159,184,216],'r'],[[210,210,210],'']]){
    for(let y=68;y<100;y++)for(let x=243;x<279;x++)image.data.set(rgb,4*(y*923+x));
    assert.equal(o.statIcon(image,0,0),type);
  }
});
test('a blue icon between Sp. Atk and Sp. Def stays open',()=>{
  const image={width:923,height:220,data:new Uint8ClampedArray(923*220*4)};
  for(const [gap,type] of [[16,'s'],[17,''],[25,'r']]){
    for(let y=68;y<100;y++)for(let x=243;x<279;x++)image.data.set([155,190,190+gap],4*(y*923+x));
    assert.equal(o.statIcon(image,0,0),type,'blue '+gap+' above green');
  }
});
test('Attack and Defense icons keep their hue in edited pictures',()=>{
  const image={width:923,height:220,data:new Uint8ClampedArray(923*220*4)};
  // The third is Attack darkened by 15%, nearer to Defense in plain colour
  // distance. The last is Defense with 30% more saturation, nearer to Attack.
  // Then Attack with 20% less saturation, and pale Defense icons of small pictures.
  for(const [rgb,type] of [[[239,228,122],'a'],[[224,197,128],'d'],[[211,199,101],''],[[204,194,141],'d'],[[246,210,107],''],
    [[210,215,145],''],[[214,213,142],''],[[210,213,150],'d'],[[216,210,140],'d']]){
    for(let y=68;y<100;y++)for(let x=243;x<279;x++)image.data.set(rgb,4*(y*923+x));
    assert.equal(o.statIcon(image,0,0),type,rgb.join());
  }
});
test('team cards check what the patterns filled against the reader and the icon colour',async()=>{
  const GearScan=require('../src/gear/gear-scan'),GearRec=require('../src/gear/gear-rec');
  const image=blank(923,220),id=(kind,text)=>Object.keys(d[kind]).find(k=>d[kind][k]['zh-TW']===text);
  const ice=id('skills','冰屬性招式威力提升1％'),water=id('skills','水屬性招式威力提升2％');
  const run=async(lead,{mode='zh-TW',colour='s',type='s',slot='胸針',value='15'}={})=>{
    let reads=0;
    const {supplement}=createPipeline({GearScan,GearRec,names:d,bank:{},getMode:()=>mode,
      read:async()=>{reads++;return (lang,kind,ids)=>{
        if(kind==='tag')return [{id:id('tags','合眾'),score:0},{id:id('tags','神奧'),score:-lead}];
        if(kind==='skill'){assert.ok(ids.includes(ice) && ids.every(k=>!d.skills[k].isBest));return [{id:ice,score:0},{id:water,score:-lead}];}
        return [{id:value,score:0},{id:'90',score:-9}];
      };},
      GearOCR:{...o,lines:()=>[],statIcon:(source,top,i)=>i===1?colour:''}});
    const card={top:0,slot,tags:[id('tags','神奧'),null,null],stats:[{type:'',value:''},{type,value}],skills:[{id:water,orange:false}]};
    const got=(await supplement(image,{lang:'zh-TW',cards:[card]})).cards[0];
    return [d.tags[got.tags[0]]['zh-TW'],d.skills[got.skills[0].id]['zh-TW'],got.stats[1].type,reads];
  };
  // Only a caption the reader settles on replaces a pattern.
  assert.deepEqual(await run(4),['合眾','冰屬性招式威力提升1％','s',4]);
  assert.deepEqual(await run(3.9),['神奧','水屬性招式威力提升2％','s',4]);
  // Sp. Def is what the pattern mistakes for Sp. Atk; any other clear
  // disagreement leaves the stat open.
  assert.equal((await run(0,{colour:'r'}))[2],'r');
  assert.equal((await run(0,{colour:'r',type:'h'}))[2],'');
  assert.equal((await run(0,{colour:'h'}))[2],'');
  // The Sp. Atk pattern needs the colour, the others do not.
  assert.equal((await run(0,{colour:''}))[2],'');
  assert.equal((await run(0,{colour:'',type:'d'}))[2],'d');
  // A bracelet rolls 10 to 30 Defense.
  assert.equal((await run(0,{slot:'手繩',colour:'d',type:'d',value:'30'}))[2],'d');
  assert.equal((await run(0,{slot:'手繩',colour:'d',type:'d',value:'75'}))[2],'');
  // The patterns-only mode has no reader.
  assert.equal((await run(4,{mode:'off'}))[1],'水屬性招式威力提升2％');
});
test('stat values settle the types the icons leave open',async()=>{
  const {supplement}=createPipeline({GearScan:require('../src/gear/gear-scan'),GearRec:require('../src/gear/gear-rec'),names:d,bank:{},getMode:()=>'ja',
    read:async()=>()=>[{id:'75',score:0},{id:'20',score:0}],GearOCR:{...o,lines:()=>[],statIcon:()=>''}});
  const run=async(slot,stats)=>{
    const card={top:0,slot,tags:[null,null,null],stats:stats.map(([type,value])=>({type,value})),skills:[null,null,null]};
    return (await supplement(blank(923,220),{lang:'ja',cards:[card]})).cards[0].stats.map(stat=>stat.type);
  };
  assert.deepEqual(await run('手繩',[['','75'],['','20']]),['a','d']);
  // The Defense icon does not fit 75.
  assert.deepEqual(await run('手繩',[['d','75'],['','20']]),['a','d']);
  assert.deepEqual(await run('胸針',[['h','75'],['','20']]),['h','']);
});
test('a badly fitting tag on a small card does not replace the pattern',async()=>{
  const GearScan=require('../src/gear/gear-scan'),GearRec=require('../src/gear/gear-rec');
  const id=text=>Object.keys(d.tags).find(k=>d.tags[k]['zh-TW']===text);
  for(const [width,fit,expected] of [[300,3,['神奧','']],[300,1,['合眾','合眾']],[923,3,['合眾','合眾']]]){
    let reads=0;
    const {supplement}=createPipeline({GearScan,GearRec,names:d,bank:{},getMode:()=>'zh-TW',
      read:async()=>{reads++;return ()=>Object.assign([{id:id('合眾'),score:0},{id:id('神奧'),score:-5}],{fit});},
      GearOCR:{...o,lines:()=>[]}});
    const card={top:0,slot:'胸針',tags:[id('神奧'),'',null],stats:[null,null,null],skills:[null,null,null]};
    const got=(await supplement(blank(width,220),{lang:'zh-TW',cards:[card]})).cards[0];
    assert.deepEqual(got.tags.slice(0,2).map(t=>t && d.tags[t]['zh-TW']),expected,`${width} ${fit}`);
    assert.equal(reads,2);
  }
});
test('a picture on which nothing reads as gear shows no cards',async()=>{
  const image=blank(923,1400),empty={type:'',value:''},tag=Object.keys(d.tags)[0],skill=Object.keys(d.skills)[0];
  const run=async(fields,{mode='auto',fail=false}={})=>{
    const warnings=[],card={top:300,slot:'',tags:['','',''],stats:[{...empty},null,null],skills:[{id:''},null,null],...fields};
    const {scanPanels}=createPipeline({GearRec:require('../src/gear/gear-rec'),names:d,bank:{},getMode:()=>mode,
      read:async()=>{if(fail)throw Error('x');return (lang,kind)=>(d[kind+'s']?Object.keys(d[kind+'s']):['10','15']).slice(0,2).map(id=>({id,score:0}));},
      GearScan:{panels:()=>[image],locate:()=>[300],read:()=>({lang:'ja',cards:[card]})},
      GearOCR:{...o,lines:()=>[],feather:()=>null,statIcon:()=>''}});
    const result=await scanPanels(image,text=>warnings.push(text));
    return [result?.cards.length??0,warnings.length];
  };
  assert.deepEqual(await run({}),[0,1]);
  assert.deepEqual(await run({tags:[tag,'','']}),[0,1]);
  assert.deepEqual(await run({slot:'胸針'}),[1,0]);
  assert.deepEqual(await run({stats:[{type:'h',value:'50'},null,null]}),[1,0]);
  assert.deepEqual(await run({stats:[{type:'h',value:''},null,null]}),[0,1]);
  assert.deepEqual(await run({skills:[{id:skill},null,null]}),[1,0]);
  // Without the reader an empty card says nothing about the picture.
  assert.deepEqual(await run({},{mode:'off'}),[1,0]);
  assert.deepEqual(await run({},{fail:true}),[1,1]);
});
test('evenly spaced team cards are not taken for a cut feather screen',async()=>{
  const GearRec=require('../src/gear/gear-rec'),image=blank(923,1400),warnings=[];
  const run=async tops=>{
    const {scanPanels}=createPipeline({GearRec,names:d,bank:{},read:async()=>()=>[],
      GearScan:{panels:()=>[image],locate:()=>tops,read:()=>({lang:'en',cards:tops.map(top=>({top,slot:'胸針',tags:[null,null,null],stats:[],skills:[]}))})},
      GearOCR:{...o,lines:()=>[],feather:()=>({incomplete:true})}});
    warnings.length=0;
    const result=await scanPanels(image,text=>warnings.push(text));
    return [result?.cards.length??0,warnings.length];
  };
  assert.deepEqual(await run([300,590,880]),[3,0]);
  assert.deepEqual(await run([300,602,889]),[3,0]);
  assert.deepEqual(await run([300,880]),[2,0]);
  // Two screenshots in one column of a collage.
  assert.deepEqual(await run([300,590,880,1500,1790,2080]),[6,0]);
  assert.deepEqual(await run([100,390,800]),[0,1]);
  // Distances found on cut feather screens.
  for(const gap of [223,324,562,649,1160])assert.deepEqual(await run([100,100+gap]),[0,1],String(gap));
  assert.deepEqual(await run([300]),[0,1]);
  assert.deepEqual(await run([]),[0,1]);
});
test('locked cyan result is recovered only when aligned with violet effects',()=>{
  const width=540,height=1080,data=new Uint8ClampedArray(width*height*4);
  function fill(x,y,colour){
    for(let j=y;j<y+23;j++)for(let i=x;i<x+192;i++)
      data.set(colour,4*(j*width+i));
  }
  fill(291,617,[143,132,252,255]);
  fill(291,651,[143,132,252,255]);
  fill(57,685,[40,213,239,255]);
  assert.equal(o.lines({width,height,data}).length,2);
  fill(291,685,[40,213,239,255]);
  const rows=o.lines({width,height,data});
  assert.deepEqual(rows.map(b=>b.violet),[true,true,false]);
  assert.ok(rows.every(b=>b.x===291));
});
test('detail dialog rows are found from the first effect bar',()=>{
  const width=600,height=900,data=new Uint8ClampedArray(width*height*4).fill(200);
  const image={width,height,data},bars=[{x:60,y:700,w:430,h:32},{x:60,y:756,w:430,h:32}];
  const paint=({x,y,w,h},colour)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)data.set(colour,4*(j*width+i));};
  for(const bar of bars)paint(bar,[42,208,235]);
  // Nothing is yellow where the first stat belongs: not the dialog.
  assert.equal(o.dialog(image,bars),null);
  // Rows of 44 pixels: two stats, then one tag of the three.
  paint({x:70,y:490,w:440,h:36},[255,238,102]);
  paint({x:70,y:534,w:440,h:36},[255,238,102]);
  paint({x:300,y:262,w:182,h:34},[255,255,255]);
  const found=o.dialog(image,bars);
  assert.deepEqual(found.stats.map(row=>row.filled),[true,true,false]);
  assert.deepEqual(found.tags.map(row=>row.filled),[true,false,false]);
  assert.deepEqual(found.stats[1].value,{x:430,y:540,w:77,h:30});
  assert.deepEqual(found.stats.map(({name:{x,y,w,h}})=>[x,y,w,h]),[[97,496,178,30],[97,540,178,30],[97,584,178,30]]);
  assert.deepEqual(found.tags.map(({x,y,w,h})=>[x,y,w,h]),[[301,263,181,32],[301,318,181,32],[301,374,181,32]]);
  // The layout is as wide as the widest bar.
  assert.deepEqual(o.dialog(image,[bars[0],{...bars[1],x:66,w:424}]).stats,found.stats);
  assert.deepEqual(found.skills.slice(0,2),bars.map(b=>({...b,filled:true})));
  // Nothing but the panel lies where the third effect belongs. A bar or a
  // caption there was missed. A picture cut off there does not tell, nor does
  // one with something else pasted below the cut.
  const effects=(...given)=>o.dialog(...given).skills.map(row=>row.filled);
  assert.deepEqual(effects(image,bars),[true,true,false]);
  const third={x:60,y:810,w:430,h:36},row=[...data];
  for(const [area,colour] of [[third,[42,208,235]],[{...third,x:430,w:20},[90,110,120]],[third,[215,200,200]],[third,[200,215,200]],
    [{...third,w:215},[175,200,200]],[{x:0,y:800,w:600,h:100},[255,255,255]]]){
    paint(area,colour);
    assert.deepEqual(effects(image,bars),[true,true,null]);
    data.set(row);
  }
  assert.deepEqual(effects({...image,height:830},bars),[true,true,null]);
  // Where a bar was missed the others keep their rows.
  const last={x:60,y:812,w:430,h:32};
  paint(last,[42,208,235]);
  for(const [rows,filled] of [[[bars[1],last],[null,true,true]],[[last],[null,null,true]],[[bars[1]],[null,true,null]],[[bars[0],last],[true,null,true]]]){
    const seen=o.dialog(image,rows);
    assert.deepEqual([seen.skills,seen.stats,seen.tags].map(list=>list.map(x=>x.filled)),[filled,[true,true,false],[true,false,false]]);
    assert.ok(Math.abs(seen.stats[0].name.y-496)<=1);
  }
  data.set(row);
  // The tags lie above a screenshot cut off at the stats, or the stats end
  // right of one cut there.
  assert.equal(o.dialog({width,height:580,data:data.slice(4*width*320)},bars.map(b=>({...b,y:b.y-320}))),null);
  assert.equal(o.dialog(cut(image,{x:0,y:0,w:500,h:height}),bars),null);
  // A padlock as cyan as the bar beside it does not widen the layout, and
  // is not left in the bar.
  for(const bar of bars)paint({x:502,y:bar.y+4,w:24,h:24},[42,208,235]);
  assert.deepEqual(o.dialog(image,bars.map(b=>({...b,w:466}))),found);
  // Lettering on a plaque that lost its white, as in a darkened picture,
  // keeps the row from counting as empty.
  paint({x:300,y:262,w:182,h:34},[215,215,215]);
  assert.equal(o.dialog(image,bars).tags[0].filled,false);
  paint({x:380,y:270,w:20,h:16},[90,110,120]);
  assert.equal(o.dialog(image,bars).tags[0].filled,null);
  // On a white plaque it does not matter.
  paint({x:300,y:262,w:182,h:34},[255,255,255]);
  paint({x:360,y:270,w:60,h:16},[90,110,120]);
  assert.equal(o.dialog(image,bars).tags[0].filled,true);
  // A stat row yellow in part is unclear, and so is the header above.
  for(const [w,filled] of [[27,null],[71,true]]){
    paint({x:97,y:584,w,h:30},[255,238,102]);
    assert.equal(o.dialog(image,bars).stats[2].filled,filled);
  }
  paint({x:97,y:452,w:27,h:30},[255,238,102]);
  assert.equal(o.dialog(image,bars),null);
});

const blank=(width,height)=>({width,height,data:new Uint8ClampedArray(width*height*4)});
// A feather result screen with the proportions of real ones: header bars of
// width W and thickness thick*W with a caption in the middle, two glyphs wide
// on the first and four on the others, the second and third gaps[0] and
// gaps[1] widths below the one before. Fields are painted
// where the headers place them. A header above the top is left out.
function featherScreen({gaps=[.370,.400],first=150,W=400,last=W,thick=.055,panel=[192,224,224]}={}){
  const L=50,width=W+2*L,height=Math.round(first+1.2*W+100),image=blank(width,height);
  const paint=({x,y,w,h},colour)=>{
    for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)image.data.set([...colour,255],4*(j*width+i));
  };
  paint({x:0,y:0,w:width,h:height},panel);
  let y=first;
  for(const [k,gap] of [0,...gaps].entries()){
    y+=gap*W;
    if(y<0)continue;
    const w=k===2?last:W,h=Math.round(thick*W);
    paint({x:L+Math.round((W-w)/2),y:Math.round(y-h/2),w,h},[48,112,128]);
    const caption=k?.16:.08;
    paint({x:L+Math.round((.5-caption/2)*W),y:Math.round(y-.4*h),w:Math.round(caption*W),h:Math.round(.8*h)},[255,255,255]);
  }
  return {image,paint};
}
// Part of a picture, or the picture placed on a larger one of one colour.
function cut(image,{x,y,w,h}){
  const part=blank(w,h);
  for(let j=0;j<h;j++)part.data.set(image.data.subarray(4*((y+j)*image.width+x),4*((y+j)*image.width+x+w)),4*j*w);
  return part;
}
function place(images,{width,height,colour=[20,60,80]}){
  const canvas=blank(width,height);
  for(let k=0;k<width*height;k++)canvas.data.set([...colour,255],4*k);
  for(const {image,x,y} of images){
    for(let j=0;j<image.height;j++)canvas.data.set(image.data.subarray(4*j*image.width,4*(j+1)*image.width),4*((y+j)*width+x));
  }
  return canvas;
}
// The icon sits left of the tag's text, one text height wide.
const tagIcon=box=>({x:box.x-box.h,y:box.y,w:box.h,h:box.h});
const green=[0,160,128],slate=[150,200,215],pale=[240,240,160],yellow=[240,224,96],cyan=[32,208,240],violet=[143,132,252];
// A stat row is yellow, with its value on a paler cell when it is filled.
const statRow=(paint,row,name,value=name)=>{paint(row.name,name);paint(row.value,value);};

test('feather screens are found by three section headers at fixed spacing',()=>{
  // Each gap must fit on its own. (The gear detail dialog has only two
  // headers of one width, .400 apart; its tags header is narrower.)
  assert.equal(o.feather(featherScreen({gaps:[.390,.400]}).image),null);
  assert.equal(o.feather(featherScreen({gaps:[.370,.420]}).image),null);
  // All three headers have one width, are thick enough and lie on the
  // light panel.
  assert.equal(o.feather(featherScreen({last:360}).image),null);
  assert.equal(o.feather(featherScreen({thick:.01}).image),null);
  assert.equal(o.feather(featherScreen({panel:[20,60,80]}).image),null);
  const {image,paint}=featherScreen();
  // Another dark bar between the headers does not hide them, nor does a
  // row that an edit has blurred where the header ends.
  paint({x:50,y:262,w:400,h:20},[48,112,128]);
  paint({x:40,y:150,w:420,h:1},[120,150,160]);
  const layout=o.feather(image);
  assert.ok(layout && !layout.incomplete);
  assert.equal(layout.others,0);
  // The right column spans 55-97% of the header, below each header.
  for(const box of [...layout.tags,...layout.stats.map(s=>s.value),...layout.skills]){
    assert.ok(box.x>=50+.54*400 && box.x+box.w<=50+.98*400);
  }
  assert.ok(layout.tags.every(t=>t.y>150 && t.y<298));
  assert.ok(layout.stats.every(s=>s.value.y>298 && s.value.y<458));
  assert.ok(layout.skills.every(s=>s.y>458));
  // Nothing painted yet: every field is unclear.
  assert.deepEqual([...layout.tags,...layout.stats,...layout.skills].map(x=>x.filled),Array(9).fill(null));
  paint(tagIcon(layout.tags[0]),green);
  // Darker than the grey of an empty field.
  paint(tagIcon(layout.tags[1]),[80,130,150]);
  paint(tagIcon(layout.tags[2]),slate);
  statRow(paint,layout.stats[0],yellow,pale);
  // Cells that differ only a little.
  statRow(paint,layout.stats[1],yellow,[240,230,116]);
  statRow(paint,layout.stats[2],yellow);
  paint(layout.skills[0],cyan);
  paint(layout.skills[1],violet);
  paint(layout.skills[2],slate);
  let found=o.feather(image);
  assert.deepEqual(found.tags.map(t=>t.filled),[true,null,false]);
  assert.deepEqual(found.stats.map(s=>s.filled),[true,null,false]);
  assert.deepEqual(found.skills.map(s=>[s.filled,s.violet]),[[true,false],[true,true],[false,false]]);
  // A lighter picture turns an empty row's yellow pale, and a duller one
  // greys a filled row. Both cells of a row change alike.
  statRow(paint,layout.stats[1],[250,244,136]);
  statRow(paint,layout.stats[2],[220,212,150],[230,226,200]);
  // A bar that is only partly cyan is unclear.
  paint(layout.skills[1],[192,224,224]);
  for(let x=layout.skills[1].x;x<layout.skills[1].x+layout.skills[1].w;x+=10)paint({...layout.skills[1],x,w:1},cyan);
  found=o.feather(image);
  assert.deepEqual(found.stats.map(s=>s.filled),[true,false,true]);
  assert.deepEqual(found.skills.map(s=>s.filled),[true,null,false]);
  // A tag icon or a bar that is only half grey is unclear, not empty.
  for(const area of [tagIcon(layout.tags[2]),layout.skills[2]]){
    paint(area,[192,224,224]);
    paint({...area,w:Math.round(area.w/2)},slate);
  }
  found=o.feather(image);
  assert.deepEqual([found.tags[2].filled,found.skills[2].filled],[null,null]);
});

test('feather screens cut too closely or put together are recognised but not read',()=>{
  const {image,paint}=featherScreen();
  const W=400,L=50;
  // Only the right column, or cut exactly at the ends of the headers.
  assert.deepEqual(o.feather(cut(image,{x:L+.45*W,y:0,w:image.width-L-.45*W,h:image.height})),{incomplete:true});
  assert.deepEqual(o.feather(cut(image,{x:L,y:0,w:W,h:image.height})),{incomplete:true});
  // Without the tags header, only stat rows in two columns tell this screen
  // from the detail dialog, whose rows run across the panel.
  const stats=150+.370*W,lower={x:0,y:Math.round(stats-.1*W),w:image.width,h:Math.round(image.height-stats+.1*W)};
  const rows=[0,1,2].map(i=>Math.round(stats+(.1052+.0825*i)*W-.025*W));
  assert.equal(o.feather(cut(image,lower)),null);
  for(const y of rows)paint({x:L+.03*W,y,w:.94*W,h:.05*W},yellow);
  assert.equal(o.feather(cut(image,lower)),null);
  for(const y of rows)paint({x:L+.45*W,y,w:.1*W,h:.05*W},[192,224,224]);
  assert.deepEqual(o.feather(cut(image,lower)),{incomplete:true});
  // Two screens side by side.
  const {width,height}=image;
  assert.deepEqual(o.feather(place([{image,x:0,y:0},{image,x:width,y:0}],{width:2*width,height})),{incomplete:true});
  // Two screens one above the other: the first is read.
  const stacked=o.feather(place([{image,x:0,y:0},{image,x:0,y:height}],{width,height:2*height}));
  assert.equal(stacked.others,1);
  assert.ok(stacked.tags[0].y<height);
  // A screen narrower than half the picture is still read.
  const narrow=o.feather(place([{image,x:width,y:0}],{width:3*width,height}));
  assert.equal(narrow.others,0);
  assert.equal(narrow.tags[0].x,o.feather(image).tags[0].x+width);
});

// Panels cut from public screenshots. The field rectangles were measured
// apart from the scanner, as the extent of each white plaque, yellow name
// cell, pale value cell and cyan effect bar.
test('feather fields fall on the plaques, cells and bars of real screens',()=>{
  for(const panel of require('./gear-feather-panels.json')){
    const rgb=require('node:zlib').inflateSync(Buffer.from(panel.rgb,'base64'));
    const image=blank(panel.width,panel.height);
    for(let k=0;k<panel.width*panel.height;k++)image.data.set([rgb[3*k]|4,rgb[3*k+1]|4,rgb[3*k+2]|4,255],4*k);
    const found=o.feather(image),{fields}=panel;
    assert.deepEqual({tags:found.tags.map(t=>t.filled),stats:found.stats.map(s=>s.filled),skills:found.skills.map(s=>s.filled)},panel.filled,panel.name);
    const on=(box,[x,y,w,h],what)=>{
      // Each box lies inside its field, give or take 2 pixels, and within
      // 1.5 pixels of its middle line.
      assert.ok(box.x>=x-2 && box.x+box.w<=x+w+2,what);
      assert.ok(Math.abs(box.y+box.h/2-(y+h/2))<=1.5,what);
    };
    found.tags.forEach((box,i)=>on(box,fields.tags[i],`${panel.name} tag ${i}`));
    found.stats.forEach((row,i)=>{
      on(row.name,fields.names[i],`${panel.name} stat ${i}`);
      on(row.value,fields.values[i],`${panel.name} value ${i}`);
    });
    found.skills.forEach((box,i)=>fields.skills[i] && on(box,fields.skills[i],`${panel.name} effect ${i}`));
  }
});

test('feather screens read only the new roll and leave unclear fields unread',async()=>{
  const GearScan=require('../src/gear/gear-scan'),GearRec=require('../src/gear/gear-rec');
  // Wide enough to compare the lettering of its tags.
  const {image,paint}=featherScreen({W:600});
  const layout=o.feather(image);
  for(const i of [0,1,2])paint(tagIcon(layout.tags[i]),i<2?green:slate);
  for(const [i,text] of ['關都','蟲'].entries()){
    paint(layout.tags[i],[255,255,255]);
    letter(image,layout.tags[i],'zh-TW',text,layout.tags[i].w*.0791,[70,90,100]);
  }
  statRow(paint,layout.stats[0],yellow,pale);
  statRow(paint,layout.stats[1],yellow,pale);
  statRow(paint,layout.stats[2],yellow);
  paint(layout.skills[0],cyan);
  paint(layout.skills[2],slate);
  // The reader settles both stats and the first effect. The tags are close
  // calls in any language: Kanto against Johto, and Bug against Electric.
  // Effects and stats fit only Traditional Chinese captions, and stat values,
  // which carry no plus sign, only English ones.
  const key=box=>[box.x,box.y,box.w,box.h].join();
  const answers=new Map([
    [key(layout.tags[0]),{tag:[['20020001',0],['20020002',-3.4],['20010001',-15]]}],
    [key(layout.tags[1]),{tag:[['20010012',0],['20010004',-2]]}],
    [key(layout.stats[0].name),{stat:[['h',0],['a',-10]]}],
    [key(layout.stats[0].value),{value:[['25',0],['20',-10]]}],
    [key(layout.stats[1].name),{stat:[['a',0],['h',-10]]}],
    [key(layout.stats[1].value),{value:[['60',0],['50',-10]]}],
    [key(layout.skills[0]),{skill:[['30010102',0],['30010101',-10]]}],
  ]);
  let reads=0;
  const read=async(image,box)=>{
    reads++;
    const answer=answers.get(key(box));
    assert.ok(answer,'unexpected read at '+key(box));
    // Captions of another language or kind fit no better than each other.
    return (lang,kind)=>(answer[kind]||Object.values(answer)[0]).map(([id,score])=>({id,
      score:kind in answer && (kind==='tag' || lang===(kind==='value'?'en':'zh-TW'))?score:-50}));
  };
  const pipeline=(mode,scan=GearScan)=>createPipeline({GearScan:scan,GearOCR:o,GearRec,names:d,bank:{},read,getMode:()=>mode});
  // What the template matcher made of the screen is discarded.
  const fake=()=>({lang:'en',cards:[{top:700,slot:'',tags:[null,null,null],stats:[{type:'s',value:'10'},null,null],skills:[null,null,null]}]});
  let result=await pipeline('auto').supplement(image,fake());
  assert.equal(result.lang,'zh-TW');
  assert.equal(result.feather,true);
  assert.equal(result.cards.length,1);
  let card=result.cards[0];
  assert.equal(card.full,true);
  assert.equal(card.slot,'手繩');
  assert.deepEqual(card.tags,['20020001','20010012',null]);
  assert.deepEqual(card.stats,[{type:'h',value:'25'},{type:'a',value:'60'},null]);
  // The second effect is neither cyan nor slate: pending, never read.
  assert.deepEqual(card.skills.map(s=>s && s.id),['30010102','',null]);
  const warnings=[];
  await pipeline('auto').scanPanels(image,w=>warnings.push(w));
  assert.deepEqual(warnings,['羽毛結果只讀右欄的新結果。']);
  // Two screens in one picture: only the first is read.
  const stacked=place([{image,x:0,y:0},{image,x:0,y:image.height}],{width:image.width,height:2*image.height});
  warnings.length=0;
  result=await pipeline('auto').scanPanels(stacked,w=>warnings.push(w));
  assert.equal(result.cards.length,1);
  assert.deepEqual(warnings,['羽毛結果只讀右欄的新結果。','圖中有 2 個羽毛結果，只讀了第一個，其餘請分開匯入。']);
  // A stat read only in part stays pending as a whole: its row may be empty.
  answers.set(key(layout.stats[1].value),{value:[['60',0],['50',0]]});
  result=await pipeline('auto').supplement(image,fake());
  assert.deepEqual(result.cards[0].stats,[{type:'h',value:'25'},{type:'',value:''},null]);
  // A stat row neither filled nor empty is not read.
  answers.delete(key(layout.stats[1].name));
  answers.delete(key(layout.stats[1].value));
  paint(layout.stats[1].name,[192,224,224]);
  result=await pipeline('auto').supplement(image,fake());
  assert.deepEqual(result.cards[0].stats,[{type:'h',value:'25'},{type:'',value:''},null]);
  // A tag whose icon is unclear is not read.
  paint(tagIcon(layout.tags[0]),[255,255,255]);
  answers.delete(key(layout.tags[0]));
  result=await pipeline('auto').supplement(image,fake());
  assert.deepEqual(result.cards[0].tags,['','20010012',null]);
  // With templates only nothing is read; empty fields are still known.
  reads=0;
  result=await pipeline('off').supplement(image,fake());
  assert.equal(reads,0);
  assert.equal(result.lang,null);
  card=result.cards[0];
  assert.deepEqual([card.tags,card.stats,card.skills.map(s=>s && s.id)],
    [['','',null],[{type:'',value:''},{type:'',value:''},null],['','',null]]);
  warnings.length=0;
  await pipeline('off').scanPanels(image,w=>warnings.push(w));
  assert.deepEqual(warnings,['只用圖像範本時不讀羽毛結果，只標出顯示「--」的空欄，其餘請手動填寫或改用 OCR。']);
  // Nothing is taken from the template matcher: not if OCR fails, nor on a
  // screen cut too closely to read.
  const broken=createPipeline({GearScan:{...GearScan,read:fake},GearOCR:o,GearRec,names:d,bank:{},
    read:async()=>{throw Error('model');}});
  warnings.length=0;
  assert.equal(await broken.scanPanels(image,w=>warnings.push(w)),null);
  assert.deepEqual(warnings,['OCR 未完成，無法讀取羽毛結果。model']);
  reads=0;
  warnings.length=0;
  const right=cut(image,{x:image.width-650,y:0,w:650,h:image.height});
  assert.equal(await pipeline('auto').supplement(right,fake()),null);
  assert.equal(await pipeline('auto',{...GearScan,read:fake}).scanPanels(right,w=>warnings.push(w)),null);
  assert.equal(reads,0);
  assert.deepEqual(warnings,['第 1 欄像是羽毛結果，但截得不完整或與其他圖拼在一起。請單獨匯入完整截圖，需包含標籤、基礎能力、追加效果三個標題。']);
});

test('a detail dialog is read even when its frame passes for two team cards',async()=>{
  const GearScan=require('../src/gear/gear-scan'),GearRec=require('../src/gear/gear-rec');
  const card=()=>({top:0,slot:'胸針',tags:[null,null,null],stats:[null,null,null],skills:[null,null,null]});
  const skills=Object.keys(d.skills).slice(0,2);
  const run=async dialog=>{
    const {supplement}=createPipeline({GearScan,GearRec,names:d,bank:{},getMode:()=>'zh-TW',
      read:async()=>()=>skills.map((id,i)=>({id,score:-i})),
      GearOCR:{...o,feather:()=>null,comparisonRows:()=>[],lines:()=>[{x:0,y:200,w:200,h:30}],orange:()=>false,dialog:()=>dialog}});
    return (await supplement(blank(400,300),{lang:'zh-TW',cards:[card(),card()]})).cards.map(c=>!!c.full);
  };
  assert.deepEqual(await run({tags:[],stats:[],skills:[]}),[true]);
  assert.deepEqual(await run(null),[false,false]);
});

test('a detail dialog names the slot from Attack alone only when no stat row is unclear',async()=>{
  const GearScan=require('../src/gear/gear-scan'),GearRec=require('../src/gear/gear-rec');
  // The first row reads as Attack 75, only 3.9 ahead of 15, which a pin
  // could roll.
  const values=[{id:'75',score:0},{id:'15',score:-3.9},{id:'70',score:-12},{id:'10',score:-13}];
  const skills=Object.keys(d.skills).slice(0,2);
  const run=async filled=>{
    const stats=filled.map((f,i)=>({name:{x:0,y:40*i,w:100,h:20},value:{x:100,y:40*i,w:50,h:20},filled:f}));
    const {supplement}=createPipeline({GearScan,GearRec,names:d,bank:{},getMode:()=>'zh-TW',
      read:async()=>(lang,kind,ids)=>kind==='stat'?[{id:'a',score:0},{id:'h',score:-10}]:
        kind==='value'?values.filter(x=>!ids || ids.includes(x.id)):skills.map((id,i)=>({id,score:-i})),
      GearOCR:{...o,feather:()=>null,comparisonRows:()=>[],lines:()=>[{x:0,y:200,w:200,h:30}],orange:()=>false,
        dialog:()=>({tags:[],stats,skills:[]})}});
    const card=(await supplement(blank(400,300),null)).cards[0];
    return [card.slot,card.stats];
  };
  // With the other rows known to be empty, a pin is ruled out: it always
  // has HP.
  assert.deepEqual(await run([true,false,false]),['手繩',[{type:'a',value:'75'},null,null]]);
  // A row left unclear may hold HP, so a pin stays possible.
  assert.deepEqual(await run([true,false,null]),['',[{type:'a',value:''},null,{type:'',value:''}]]);
});

test('an effect bar missed on a detail dialog does not move the others up',async()=>{
  const id=Object.keys(d.skills)[0],bar=y=>({x:0,y,w:200,h:15});
  const {supplement}=createPipeline({GearScan:require('../src/gear/gear-scan'),GearRec:require('../src/gear/gear-rec'),names:d,bank:{},getMode:()=>'zh-TW',
    read:async()=>(lang,kind,ids)=>ids.map(k=>({id:k,score:k===id?0:-20})),
    GearOCR:{...o,feather:()=>null,comparisonRows:()=>[],lines:()=>[bar(230)],orange:()=>d.skills[id].isBest,
      dialog:()=>({tags:[],stats:[],skills:[{...bar(204),filled:null},{...bar(230),filled:true},{...bar(256),filled:false}]})}});
  const card=(await supplement(blank(400,300),null)).cards[0];
  assert.deepEqual(card.skills.map(skill=>skill && skill.id),['',id,null]);
});

test('team cards re-read a Traditional Chinese stat value the reader left open or contradicted',async()=>{
  const GearScan=require('../src/gear/gear-scan'),GearRec=require('../src/gear/gear-rec');
  const image=blank(923,220),open=[{id:'45',score:0},{id:'15',score:-.5}];
  const run=async(lang,value,retry,reading=open)=>{
    let calls=0;
    const {supplement}=createPipeline({GearScan,names:d,bank:{},getMode:()=>lang,read:async()=>()=>reading,
      GearRec:{...GearRec,retryValue:async(read,source,box,language,ranked,rolls)=>{
        assert.deepEqual([box,language,ranked,rolls],[o.valueBox(image,0,0),lang,reading,GearRec.values('手繩','a')]);
        calls++;
        return retry;
      }},GearOCR:{...o,lines:()=>[]}});
    const card={top:0,slot:'手繩',tags:[null,null,null],stats:[{type:'a',value}],skills:[]};
    const result=await supplement(image,{lang,cards:[card]});
    return [calls,result.cards[0].stats[0].value];
  };
  assert.deepEqual(await run('zh-TW','','45'),[1,'45']);
  assert.deepEqual(await run('zh-TW','',''),[1,'']);
  // A value the template matcher gave is kept unless the reader contradicts
  // it by 1 or more: then the re-read decides, or it is left open. Other
  // languages are not re-read.
  assert.deepEqual(await run('zh-TW','50','45'),[0,'50']);
  const against=[{id:'45',score:0},{id:'15',score:-1}];
  assert.deepEqual(await run('zh-TW','50','45',against),[1,'45']);
  assert.deepEqual(await run('zh-TW','50','',against),[1,'']);
  assert.deepEqual(await run('zh-TW','50','45',[against[0],{...against[1],score:-.99}]),[0,'50']);
  // A reader that ranks the template's value first keeps it without a re-read.
  assert.deepEqual(await run('zh-TW','45','',against),[0,'45']);
  assert.deepEqual(await run('ja','50','45',against),[0,'']);
  assert.deepEqual(await run('ja','','45'),[0,'']);
});

test('fields the reader leaves open are compared with captions drawn at the size of their screen',async()=>{
  const GearScan=require('../src/gear/gear-scan'),GearRec=require('../src/gear/gear-rec'),GearDraw=require('../src/gear/gear-draw');
  const id=(kind,text,lang)=>Object.keys(d[kind]).find(k=>d[kind][k][lang]===text);
  const ink=[70,90,100],white=[255,255,255];
  const paint=(image,{x,y,w,h},colour)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)image.data.set([...colour,255],4*(j*image.width+i));};
  // Reads the first tag and effect of a screen and the name of its second
  // stat, written at a share of their box. tag, skill and stat list what the
  // reader ranks: the caption written, which it puts at score lead, then the
  // one it puts first. pattern holds the tag and effect of stored patterns.
  const run=async(screen,{lang='zh-TW',width=923,tag=['關都','城都'],skill=['水屬性招式威力提升2％','冰屬性招式威力提升2％'],
    stat=['r','d'],written=[tag[0],skill[0]],font=lang,lead=-1,fit,extra,pattern=[],orange=false}={})=>{
    const share={team:[.1418,.0526],feather:[.0791,.0696,.1565],dialog:[.096,.041,.0935]}[screen];
    let image=blank(width,Math.round(width*.24)),boxes,layout;
    if(screen==='team')boxes={tag:o.tagBox(image,0,0),skill:o.rowBox(image,0,0)};
    else if(screen==='feather'){
      const made=featherScreen({W:600});
      image=made.image;
      layout=o.feather(image);
      layout.tags.forEach((box,i)=>made.paint(tagIcon(box),i?slate:green));
      layout.stats.forEach((row,i)=>i<2?statRow(made.paint,row,yellow,pale):statRow(made.paint,row,yellow));
      layout.skills.forEach((box,i)=>made.paint(box,i?slate:cyan));
      boxes={tag:layout.tags[0],skill:layout.skills[0],stat:layout.stats[1].name};
    }else{
      image=blank(700,900);
      boxes={tag:{x:300,y:20,w:300,h:50},skill:{x:50,y:800,w:560,h:40},stat:{x:50,y:300,w:300,h:50}};
      layout={tags:[{...boxes.tag,filled:true},{filled:false},{filled:false}],skills:[{...boxes.skill,filled:true},{filled:false},{filled:false}],
        stats:[{name:{x:50,y:240,w:300,h:50},value:{x:400,y:240,w:90,h:50},filled:true},{name:boxes.stat,value:{x:400,y:300,w:90,h:50},filled:true},{filled:false}]};
    }
    paint(image,boxes.tag,white);
    letter(image,boxes.tag,font,written[0],boxes.tag.w*share[0],ink);
    // Orange lettering stands out from this bar in brightness, not in red.
    paint(image,boxes.skill,orange?[232,232,232]:cyan);
    letter(image,boxes.skill,lang,written[1],boxes.skill.w*share[1],orange?[232,120,30]:white);
    if(boxes.stat && lang!=='en'){
      paint(image,boxes.stat,yellow);
      const em=boxes.stat.w*share[2],text=GearRec.STATS[stat[0]][lang];
      letter(image,{...boxes.stat,x:boxes.stat.x+Math.round(.13*em),w:Math.round(em*[...text].length)},lang,text,em,ink);
    }
    const near=([own,other,third],rest)=>Object.assign([[other,0],[own,lead],...third?[[third,-5]]:[],...rest.filter(k=>![own,other,third].includes(k)).map(k=>[k,-20])]
      .map(([id,score])=>({id,score})).sort((a,b)=>b.score-a.score),{fit,extra});
    const sizes=[];
    const {supplement}=createPipeline({GearScan,GearRec,names:d,bank:{},getMode:()=>lang,
      GearDraw:{...GearDraw,rank(source,box,...rest){sizes.push(box.em);return GearDraw.rank(source,box,...rest);}},
      GearOCR:{...o,comparisonRows:()=>[],orange:()=>orange,lines:()=>screen==='dialog'?[boxes.skill]:[],...screen==='dialog'?{feather:()=>null,dialog:()=>layout}:{}},
      read:async(source,box)=>(l,kind,ids)=>{
        if(kind==='tag')return near(tag.map(t=>id('tags',t,lang)),Object.keys(d.tags));
        if(kind==='skill')return near(skill.map(t=>id('skills',t,lang)),ids||Object.keys(d.skills));
        if(kind==='stat')return near(box.y===layout.stats[0].name.y?['a','h']:stat,Object.keys(GearRec.STATS));
        return [box.y===layout?.stats[0].value.y?'50':'15','10'].map((value,i)=>({id:value,score:-20*i}));
      }});
    const card={top:0,slot:'胸針',tags:[pattern[0]?id('tags',pattern[0],lang):'',null,null],stats:[null,null,null],
      skills:[{id:pattern[1]?id('skills',pattern[1],lang):'',orange},null,null]};
    const got=(await supplement(image,screen==='team'?{lang,cards:[card]}:null)).cards[0];
    assert.deepEqual([got.tags.slice(1),got.skills.slice(1)],[[null,null],[null,null]]);
    // Every caption is drawn at the size it was written in.
    const expected=Object.values(boxes).map((box,i)=>box.w*share[i]);
    for(const em of sizes)assert.ok(expected.some(size=>Math.abs(em/size-1)<.01),`${screen} ${em} ${expected}`);
    return [d.tags[got.tags[0]]?.[lang],d.skills[got.skills[0].id]?.[lang],...got.stats[1]?[got.stats[1].type]:[]];
  };
  const [water,ice]=['水屬性招式威力提升2％','冰屬性招式威力提升2％'];
  assert.deepEqual(await run('team'),['關都',water]);
  assert.deepEqual(await run('feather'),['關都',water,'r']);
  assert.deepEqual(await run('dialog'),['關都',water,'r']);
  const ja={lang:'ja',tag:['カントー','ジョウト'],skill:['みず技威力上昇2％','こおり技威力上昇2％']};
  assert.deepEqual(await run('team',ja),[ja.tag[0],ja.skill[0]]);
  assert.deepEqual(await run('dialog',ja),[ja.tag[0],ja.skill[0],'r']);
  // Lettering this small is not compared. A pattern stays unless the reader
  // is sure of another caption.
  assert.deepEqual(await run('team',{width:270}),['關都',water]);
  assert.deepEqual(await run('team',{width:220}),[undefined,undefined]);
  assert.deepEqual(await run('team',{width:220,pattern:['關都',water]}),['關都',water]);
  assert.deepEqual(await run('team',{width:220,pattern:['關都',water],lead:-9}),['城都',ice]);
  // Nor are English captions, for which there are no letters to draw.
  const en={lang:'en',tag:['Kanto','Johto'],skill:['Water Moves ↑ 2%','Ice Moves ↑ 2%'],written:['','']};
  assert.deepEqual(await run('team',en),[undefined,undefined]);
  assert.deepEqual(await run('team',{...en,pattern:[en.tag[0],en.skill[0]]}),[en.tag[0],en.skill[0]]);
  assert.deepEqual(await run('dialog',en),[undefined,undefined,'']);
  // The reader is sure of another caption than the one written, even if that
  // is only its third choice, or a stored pattern gave another one.
  assert.deepEqual(await run('team',{lead:-9}),[undefined,undefined]);
  assert.equal((await run('team',{lead:-6,skill:[water,ice,'火屬性招式威力提升2％']}))[1],undefined);
  assert.equal((await run('team',{lead:-6,written:['關都','草屬性招式威力提升2％']}))[1],undefined);
  // So does one glyph more than the runner-up, on a small lead.
  const glyph={...ja,skill:['みず技威力上昇2％','みずＢ技威力上昇2％'],lead:-2};
  assert.equal((await run('team',glyph))[1],glyph.skill[0]);
  assert.equal((await run('team',{...glyph,extra:true}))[1],undefined);
  // The drawing can replace a pattern where the reader is not sure.
  assert.deepEqual(await run('team',{pattern:['城都',ice]}),['關都',water]);
  assert.deepEqual(await run('team',{pattern:['城都',ice],lead:-4}),[undefined,undefined]);
  assert.deepEqual(await run('team',{pattern:['合眾',ice],written:['合眾',ice],lead:-2}),['合眾',ice]);
  assert.deepEqual(await run('team',{lead:9}),['關都',water]);
  // A reader that recognises next to nothing of its best effect does not
  // back the drawing: the picture may be in another language.
  assert.equal((await run('team',{lead:1,fit:5.8}))[1],undefined);
  assert.equal((await run('team',{lead:1,fit:5.6}))[1],water);
  // Tags have no such limit, but have to fit better.
  assert.equal((await run('team',{fit:9}))[0],'關都');
  assert.equal((await run('team',{...ja,width:462,tag:['悪の組織','カントー'],written:['道館館主',ja.skill[0]],font:'zh-TW'}))[0],undefined);
  // Nor is a stat name taken from it: the slot and the values decide.
  assert.equal((await run('dialog',{fit:5.9}))[2],'r');
  assert.equal((await run('dialog',{fit:6.1,stat:['r','h'],lead:-9}))[2],'');
  // On a small bar a caption that fits badly does not replace a pattern.
  assert.equal((await run('team',{width:210,pattern:['',water],lead:-5,fit:1.5}))[1],water);
  // Orange lettering.
  const best=['水屬性招式威力提升3％','冰屬性招式威力提升3％'];
  assert.equal((await run('team',{skill:best,orange:true}))[1],best[0]);
  assert.equal((await run('team',{skill:best,orange:true,pattern:['',best[1]]}))[1],best[0]);
});

test('bars without a card are compared at the size of the screen they come from',async()=>{
  const id=text=>Object.keys(d.skills).find(k=>d.skills[k]['zh-TW']===text),[water,ice]=['水屬性招式威力提升2％','冰屬性招式威力提升2％'].map(id);
  const run=async(share,height,bar,compared=false)=>{
    const image=blank(460,height),box={x:10,y:40,w:442,h:40,...bar};
    for(let y=40;y<80;y++)for(let x=10;x<452;x++)image.data.set([...bar?[255,132,255]:cyan,255],4*(y*460+x));
    letter(image,box,'zh-TW',d.skills[water]['zh-TW'],442*share,[255,255,255]);
    const {supplement}=createPipeline({GearScan:require('../src/gear/gear-scan'),GearRec:require('../src/gear/gear-rec'),names:d,bank:{},getMode:()=>'zh-TW',
      GearOCR:{...o,feather:()=>null,comparisonRows:()=>compared?[box]:[],orange:()=>false,lines:()=>[box]},
      read:async()=>(lang,kind,ids)=>[[ice,0],[water,-1],...ids.filter(k=>k!==ice && k!==water).map(k=>[k,-20])].map(([id,score])=>({id,score}))});
    return (await supplement(image,null)).cards[0].skills[0].id;
  };
  // A strip of a team card, of a detail dialog, and two feather results whose
  // headers are out of sight.
  assert.equal(await run(.0526,120),water);
  assert.equal(await run(.041,120),water);
  assert.equal(await run(.0696,400,{violet:true}),water);
  assert.equal(await run(.0696,400,undefined,true),water);
});

test('stats that contradict each other are not used to name another',async()=>{
  // The Sp. Atk tile of a picture with stronger colours passes for Sp. Def,
  // which the next row shows too.
  const GearScan=require('../src/gear/gear-scan'),GearRec=require('../src/gear/gear-rec'),values=['80','15','10'];
  const run=async colours=>{
    const {supplement}=createPipeline({GearScan,GearRec,names:d,bank:{},getMode:()=>'en',
      GearOCR:{...o,feather:()=>null,comparisonRows:()=>[],lines:()=>[],statIcon:(image,top,i)=>colours[i]},
      read:async(image,box)=>()=>{const i=Math.round((box.y-66)/48);return [{id:values[i],score:0},{id:'95',score:-20}];}});
    const card={top:0,slot:'胸針',tags:[null,null,null],stats:['h','s','r'].map((type,i)=>({type,value:values[i]})),skills:[null,null,null]};
    return (await supplement(blank(923,220),{lang:'en',cards:[card]})).cards[0].stats.map(stat=>stat.type).join();
  };
  assert.equal(await run(['h','s','r']),'h,s,r');
  assert.equal(await run(['h','r','r']),'h,,');
});

test('a feather result is read in its own numbers and rows',async()=>{
  const GearScan=require('../src/gear/gear-scan'),GearRec=require('../src/gear/gear-rec');
  const run=async(filled,names,values)=>{
    const {image,paint}=featherScreen({W:600}),layout=o.feather(image);
    for(const box of [...layout.tags.map(tagIcon),...layout.skills])paint(box,slate);
    layout.stats.forEach((row,i)=>filled[i]===null || statRow(paint,row,yellow,filled[i]?pale:yellow));
    const {supplement}=createPipeline({GearScan,GearRec,names:d,bank:{},getMode:()=>'zh-TW',GearOCR:o,read:async(source,box)=>(lang,kind)=>{
      const i=layout.stats.findIndex(row=>row.name.y===box.y);
      // Read as a number with a plus sign, 60 is another one.
      const list=kind==='stat'?names[i]:lang==='en'?values[i]:[...values[i]].reverse();
      return [...list].map((id,k)=>({id,score:-20*k}));
    }});
    const card=(await supplement(image,null)).cards[0];
    return [card.slot,card.stats.map(stat=>stat && stat.type+stat.value)];
  };
  assert.deepEqual(await run([true,true,false],['ha','ah'],[['20','90'],['60','15']]),['手繩',['h20','a60',null]]);
  // An unclear first row does not move the others up.
  assert.deepEqual(await run([null,true,true],['','ah','dh'],[[],['60','15'],['20','90']]),['手繩',['','a60','d20']]);
});

test('stored captions that disagree about a bar do not help the reader',async()=>{
  const id=text=>Object.keys(d.skills).find(k=>d.skills[k]['zh-TW']===text),[water,ice]=['水屬性招式威力提升2％','冰屬性招式威力提升2％'].map(id);
  const image=blank(923,220),row=o.rowBox(image,0,0);
  const run=async bar=>{
    const {supplement}=createPipeline({GearScan:require('../src/gear/gear-scan'),GearRec:require('../src/gear/gear-rec'),names:d,bank:{},getMode:()=>'zh-TW',
      GearOCR:{...o,feather:()=>null,comparisonRows:()=>[],lines:()=>[{...row,x:row.x-1}],caption:(source,box)=>box.x===row.x?ice:bar,
        lookupCaption:id=>({id,same:false,score:9})},
      // Close at first, sure in the crops of a retry.
      read:async(source,box,variant)=>(lang,kind,ids)=>[ice,water,...ids.filter(k=>k!==ice && k!==water)].map((id,i)=>({id,score:!i?0:i===1?variant?-5:-1:-20}))});
    const card={top:0,slot:'胸針',tags:[null,null,null],stats:[null,null,null],skills:[{id:'',orange:false},null,null]};
    return (await supplement(image,{lang:'zh-TW',cards:[card]})).cards[0].skills[0].id;
  };
  assert.equal(await run(ice),ice);
  assert.equal(await run(water),'');
});

test('the scanner page loads the reader scripts in a working order',()=>{
  const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
  const root=path.join(__dirname,'..'),html=fs.readFileSync(path.join(root,'gear-scan.html'),'utf8');
  const files=[...html.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]).filter(file=>!/gear-rec-(runtime|model)|gear-scan-ui|theme/.test(file));
  // 模擬支援原生選單的瀏覽器，讓 dropdown.js 不需要安裝 DOM 事件。
  const page=vm.createContext({window:{},CSS:{supports:()=>true}});
  vm.runInContext(files.map(file=>fs.readFileSync(path.join(root,file),'utf8')).join('\n'),page);
  assert.deepEqual(vm.runInContext('[typeof GearDraw.rank,typeof createGearPipeline]',page).join(),'function,function');
  assert.match(fs.readFileSync(path.join(root,'src/gear/gear-scan-ui.js'),'utf8'),/createGearPipeline\(\{[^}]*GearDraw/);
});

test('the offline scanner embeds scripts and stylesheets, including the dropdown',()=>{
  const fs=require('node:fs'),path=require('node:path');
  const root=path.join(__dirname,'..');
  const offline=require('node:child_process').execFileSync(process.execPath,[path.join(root,'scripts/build-gear-scan.cjs')],{maxBuffer:1e8,encoding:'utf8'});
  const external=offline.match(/<script\b[^>]*\bsrc\s*=[^>]*>|<link\b[^>]*\brel\s*=\s*["']stylesheet["'][^>]*>/gi);
  assert.deepEqual(external,null);
  for(const file of ['src/ui/dropdown.js','styles/dropdown.css']){
    assert.ok(offline.includes(fs.readFileSync(path.join(root,file),'utf8')),file+' missing from offline scanner');
  }
});
