const test=require('node:test');
const assert=require('node:assert/strict');
const o=require('../gear-ocr');
const d=require('../data/skill-gear-names.json');
const letter=require('./gear-lettering');
const createPipeline=parts=>require('../gear-pipeline')({GearDraw:require('../gear-draw'),...parts});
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
  for(const [rgb,type] of [[[239,228,122],'a'],[[224,197,128],'d'],[[211,199,101],''],[[204,194,141],'d'],[[246,210,107],'']]){
    for(let y=68;y<100;y++)for(let x=243;x<279;x++)image.data.set(rgb,4*(y*923+x));
    assert.equal(o.statIcon(image,0,0),type,rgb.join());
  }
});
test('team cards check what the patterns filled against the reader and the icon colour',async()=>{
  const GearScan=require('../gear-scan'),GearRec=require('../gear-rec');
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
  const {supplement}=createPipeline({GearScan:require('../gear-scan'),GearRec:require('../gear-rec'),names:d,bank:{},getMode:()=>'ja',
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
  const GearScan=require('../gear-scan'),GearRec=require('../gear-rec');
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
    const {scanPanels}=createPipeline({GearRec:require('../gear-rec'),names:d,bank:{},getMode:()=>mode,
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
  const GearRec=require('../gear-rec'),image=blank(923,1400),warnings=[];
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
  const image={width,height,data},bars=[{x:60,y:700,w:430,h:32},{x:60,y:754,w:430,h:32}];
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
  // Nothing but the panel lies where the third effect belongs. A bar or a
  // caption there was missed, and a picture cut off there does not tell.
  assert.deepEqual(found.empty,[false,false,true]);
  const third={x:60,y:808,w:430,h:32},row=[...data];
  for(const [area,colour] of [[third,[42,208,235]],[{...third,w:60},[90,110,120]],[third,[150,160,160]]]){
    paint(area,colour);
    assert.deepEqual(o.dialog(image,bars).empty,[false,false,false]);
    data.set(row);
  }
  assert.deepEqual(o.dialog({...image,height:830},bars).empty,[false,false,false]);
  // From the second bar every row would be read one line too low.
  assert.equal(o.dialog(image,bars.slice(1)),null);
  // The tags lie above a screenshot cut off at the stats.
  assert.equal(o.dialog(image,bars.map(b=>({...b,y:b.y-300}))),null);
  // A padlock as cyan as the bar beside it does not widen the layout.
  for(const bar of bars)paint({x:502,y:bar.y+4,w:24,h:24},[42,208,235]);
  assert.deepEqual(o.dialog(image,bars.map(b=>({...b,w:466}))),found);
  // Lettering on a plaque that lost its white, as in a darkened picture,
  // keeps the row from counting as empty.
  paint({x:300,y:262,w:182,h:34},[215,215,215]);
  assert.equal(o.dialog(image,bars).tags[0].filled,false);
  paint({x:380,y:270,w:20,h:16},[90,110,120]);
  assert.equal(o.dialog(image,bars).tags[0].filled,null);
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
  const GearScan=require('../gear-scan'),GearRec=require('../gear-rec');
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
  const GearScan=require('../gear-scan'),GearRec=require('../gear-rec');
  const card=()=>({top:0,slot:'胸針',tags:[null,null,null],stats:[null,null,null],skills:[null,null,null]});
  const skills=Object.keys(d.skills).slice(0,2);
  const run=async dialog=>{
    const {supplement}=createPipeline({GearScan,GearRec,names:d,bank:{},getMode:()=>'zh-TW',
      read:async()=>()=>skills.map((id,i)=>({id,score:-i})),
      GearOCR:{...o,feather:()=>null,comparisonRows:()=>[],lines:()=>[{x:0,y:200,w:200,h:30}],orange:()=>false,dialog:()=>dialog}});
    return (await supplement(blank(400,300),{lang:'zh-TW',cards:[card(),card()]})).cards.map(c=>!!c.full);
  };
  assert.deepEqual(await run({tags:[],stats:[]}),[true]);
  assert.deepEqual(await run(null),[false,false]);
});

test('a detail dialog names the slot from Attack alone only when no stat row is unclear',async()=>{
  const GearScan=require('../gear-scan'),GearRec=require('../gear-rec');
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
        dialog:()=>({tags:[],stats})}});
    const card=(await supplement(blank(400,300),null)).cards[0];
    return [card.slot,card.stats];
  };
  // With the other rows known to be empty, a pin is ruled out: it always
  // has HP.
  assert.deepEqual(await run([true,false,false]),['手繩',[{type:'a',value:'75'},null,null]]);
  // A row left unclear may hold HP, so a pin stays possible.
  assert.deepEqual(await run([true,false,null]),['',[{type:'a',value:''},null,{type:'',value:''}]]);
});

test('team cards re-read a Traditional Chinese stat value the reader left open or contradicted',async()=>{
  const GearScan=require('../gear-scan'),GearRec=require('../gear-rec');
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
  const GearScan=require('../gear-scan'),GearRec=require('../gear-rec');
  const id=(kind,text,lang)=>Object.keys(d[kind]).find(k=>d[kind][k][lang]===text);
  const ink=[70,90,100],white=[255,255,255];
  const paint=(image,{x,y,w,h},colour)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)image.data.set([...colour,255],4*(j*image.width+i));};
  // The first tag and effect of a screen, and the name of its second stat,
  // written at a share of their box. The reader is 1 behind on each.
  const run=async(screen,{lang='zh-TW',width=923,tag=['關都','城都'],skill=['水屬性招式威力提升2％','冰屬性招式威力提升2％'],
    stat=['r','d'],written=[tag[0],skill[0]],lead=-1,pattern='',orange=false}={})=>{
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
      layout={tags:[{...boxes.tag,filled:true},{filled:false},{filled:false}],empty:[false,true,true],
        stats:[{name:{x:50,y:240,w:300,h:50},value:{x:400,y:240,w:90,h:50},filled:true},{name:boxes.stat,value:{x:400,y:300,w:90,h:50},filled:true},{filled:false}]};
    }
    paint(image,boxes.tag,white);
    letter(image,boxes.tag,lang,written[0],boxes.tag.w*share[0],ink);
    paint(image,boxes.skill,orange?[232,232,232]:cyan);
    letter(image,boxes.skill,lang,written[1],boxes.skill.w*share[1],orange?[240,120,30]:white);
    if(boxes.stat){
      paint(image,boxes.stat,yellow);
      const em=boxes.stat.w*share[2],text=GearRec.STATS[stat[0]][lang];
      letter(image,{...boxes.stat,x:boxes.stat.x+Math.round(.13*em),w:Math.round(em*[...text].length)},lang,text,em,ink);
    }
    const near=([own,other],rest)=>[{id:other,score:0},{id:own,score:lead},...rest.filter(k=>k!==own && k!==other).map(k=>({id:k,score:-20}))].sort((a,b)=>b.score-a.score);
    const {supplement}=createPipeline({GearScan,GearRec,names:d,bank:{},getMode:()=>lang,
      GearOCR:{...o,comparisonRows:()=>[],orange:()=>orange,lines:()=>screen==='dialog'?[boxes.skill]:[],...screen==='dialog'?{feather:()=>null,dialog:()=>layout}:{}},
      read:async(source,box)=>(l,kind,ids)=>{
        if(kind==='tag')return near(tag.map(t=>id('tags',t,lang)),Object.keys(d.tags));
        if(kind==='skill')return near(skill.map(t=>id('skills',t,lang)),ids||Object.keys(d.skills));
        if(kind==='stat')return box.y===layout.stats[0].name.y?[{id:'h',score:0},{id:'a',score:-20}]:near(stat,Object.keys(GearRec.STATS));
        return [box.y===layout?.stats[0].value.y?'50':'15','10'].map((value,i)=>({id:value,score:-20*i}));
      }});
    const card={top:0,slot:'胸針',tags:[pattern && id('tags',pattern,lang),null,null],stats:[null,null,null],skills:[{id:'',orange},null,null]};
    const got=(await supplement(image,screen==='team'?{lang,cards:[card]}:null)).cards[0];
    return [d.tags[got.tags[0]]?.[lang],d.skills[got.skills[0].id]?.[lang],got.stats[1]?.type,got.skills.slice(1)];
  };
  const empty=[null,null];
  assert.deepEqual(await run('team'),['關都','水屬性招式威力提升2％',undefined,empty]);
  assert.deepEqual(await run('feather'),['關都','水屬性招式威力提升2％','r',empty]);
  // On a dialog, effect rows known to be empty are not left open.
  assert.deepEqual(await run('dialog'),['關都','水屬性招式威力提升2％','r',empty]);
  const ja={lang:'ja',tag:['カントー','ジョウト'],skill:['みず技威力上昇2％','こおり技威力上昇2％']};
  assert.deepEqual((await run('team',ja)).slice(0,2),[ja.tag[0],ja.skill[0]]);
  // There are no English letters to draw, and small ones are not compared.
  const en={lang:'en',tag:['Kanto','Johto'],skill:['Water Moves ↑ 2%','Ice Moves ↑ 2%'],written:['','']};
  assert.deepEqual((await run('team',en)).slice(0,2),[undefined,undefined]);
  assert.deepEqual((await run('team',{width:270})).slice(0,2),['關都','水屬性招式威力提升2％']);
  assert.deepEqual((await run('team',{width:220})).slice(0,2),[undefined,undefined]);
  // The reader is sure of another caption than the one written, or a stored
  // pattern gave one.
  assert.deepEqual((await run('team',{lead:-9,written:['關都','水屬性招式威力提升2％']})).slice(0,2),[undefined,undefined]);
  assert.deepEqual((await run('team',{pattern:'合眾',lead:-4})).slice(0,1),[undefined]);
  assert.deepEqual((await run('team',{pattern:'合眾',written:['合眾','']})).slice(0,1),['合眾']);
  assert.deepEqual((await run('team',{lead:9})).slice(0,2),['關都','水屬性招式威力提升2％']);
  // Orange lettering.
  const best=['水屬性招式威力提升3％','冰屬性招式威力提升3％'];
  assert.equal((await run('team',{skill:best,orange:true}))[1],best[0]);
});
