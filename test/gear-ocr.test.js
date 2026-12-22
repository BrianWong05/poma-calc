const test=require('node:test');
const assert=require('node:assert/strict');
const o=require('../gear-ocr');
const d=require('../data/skill-gear-names.json');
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
    const {supplement}=require('../gear-pipeline')({GearScan,GearRec,names:d,bank:{},getMode:()=>mode,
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
  const {supplement}=require('../gear-pipeline')({GearScan:require('../gear-scan'),GearRec:require('../gear-rec'),names:d,bank:{},getMode:()=>'ja',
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
test('a badly fitting tag on a small card neither replaces the pattern nor is re-read',async()=>{
  const GearScan=require('../gear-scan'),GearRec=require('../gear-rec');
  const id=text=>Object.keys(d.tags).find(k=>d.tags[k]['zh-TW']===text);
  for(const [width,fit,expected] of [[300,3,['神奧','']],[300,1,['合眾','合眾']],[923,3,['合眾','合眾']]]){
    let reads=0;
    const {supplement}=require('../gear-pipeline')({GearScan,GearRec,names:d,bank:{},getMode:()=>'zh-TW',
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
    const {scanPanels}=require('../gear-pipeline')({GearRec:require('../gear-rec'),names:d,bank:{},getMode:()=>mode,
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
    const {scanPanels}=require('../gear-pipeline')({GearRec,names:d,bank:{},read:async()=>()=>[],
      GearScan:{panels:()=>[image],locate:()=>tops,read:()=>({lang:'en',cards:tops.map(top=>({top,slot:'胸針',tags:[],stats:[],skills:[]}))})},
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

test('local glyph evidence confirms only a matching first character with an unambiguous suffix',()=>{
  const bank=require('../data/gear-glyphs');
  const skills={a:{'zh-TW':'水屬性招式威力提升2％'},b:{'zh-TW':'冰屬性招式威力提升2％'},
    c:{'zh-TW':'水屬性招式威力提升3％'},e:{'zh-TW':'冰屬性招式威力提升3％'}};
  for(const size of [7,9,12,14]){
    const w=Math.round(size*442/20),h=size+6;
    const image={width:w,height:h,data:new Uint8ClampedArray(w*h*4)};
    const box={x:0,y:0,w,h};
    const rank=[{id:'a',score:1},{id:'b',score:0}];
    const check=(r=rank)=>o.verifyType(image,box,false,r,skills);
    assert.equal(check(),'');
    for(const [i,v] of [...bank.水[size]].entries()){
      image.data[4*((3+Math.floor(i/size))*w+Math.floor(w*.15)+i%size)]=95+parseInt(v,16)*10;
    }
    assert.equal(check(),'a');
    assert.equal(check([{id:'b',score:1},{id:'a',score:0}]),'');
    assert.equal(check([...rank,{id:'c',score:-2}]),'');
    assert.equal(check([...rank,{id:'e',score:-2}]),'');
    assert.equal(check([{id:'a',score:.24},rank[1]]),'');
    assert.equal(check(Object.assign([...rank],{clipped:true})),'');
    assert.equal(check(Object.assign([...rank],{tiers:true})),'');
    assert.equal(o.verifyType(image,{...box,x:-1},false,rank,skills),'');
  }
  // A 12 px 水 mixed with noise or with 冰. At .78 it is just strong enough
  // and at .777 too weak; .156 above 冰 it is just clear and .148 above it
  // too close.
  const size=12,w=Math.round(size*442/20),cells=letter=>Array.from(bank[letter][size],c=>parseInt(c,16));
  let seed=1;
  const noise=cells('水').map(()=>Math.floor((seed=seed*16807%2147483647)/2147483647*16));
  const mixed=(other,share)=>{
    const image={width:w,height:size+6,data:new Uint8ClampedArray(w*(size+6)*4)};
    for(const [i,v] of blend(cells('水'),other,share).entries()){
      image.data[4*((3+Math.floor(i/size))*w+Math.floor(w*.15)+i%size)]=95+v*10;
    }
    return o.verifyType(image,{x:0,y:0,w,h:size+6},false,[{id:'a',score:1},{id:'b',score:0}],skills);
  };
  assert.equal(mixed(noise,.56),'a');
  assert.equal(mixed(noise,.555),'');
  assert.equal(mixed(cells('冰'),.62),'a');
  assert.equal(mixed(cells('冰'),.615),'');
});

// Real 315px team rows from baha-23.webp (blue and orange) and baha-12.jpg
// (blue Ice). Force a Water-first OCR ranking even on the Ice image.
test('team imports confirm Water by glyph, reject Ice and defer unclear orange text',async()=>{
  const GearScan=require('../gear-scan'),GearRec=require('../gear-rec');
  for(const [i,crop] of require('./gear-glyph-crops.json').entries()){
    const orange=i===1;
    const image={width:315,height:180,data:Buffer.alloc(315*180*4)};
    const box=o.rowBox(image,0,0);
    const pixels=require('node:zlib').inflateSync(Buffer.from(crop.rgba,'base64'));
    assert.deepEqual([box.w,box.h],[crop.width,crop.height]);
    for(let y=0;y<box.h;y++)pixels.copy(image.data,4*((box.y+y)*315+box.x),4*y*box.w,4*(y+1)*box.w);
    const suffix=i===2?'屬性招式威力提升2％':'屬性拍組招式威力提升'+(orange?3:2)+'％';
    const ranked=['水','冰'].map((type,j)=>({
      id:Object.keys(d.skills).find(id=>d.skills[id]['zh-TW']===type+suffix),score:1-j
    }));
    let lookups=0;
    const {supplement}=require('../gear-pipeline')({
      GearScan,GearRec,names:d,bank:{},getMode:()=>'zh-TW',read:async()=>()=>ranked,
      GearOCR:{...o,lines:()=>[],lookupCaption(...args){lookups++;return o.lookupCaption(...args)}}
    });
    const card={top:0,slot:'',tags:[],stats:[],skills:[{id:'',orange}]};
    const result=await supplement(image,{lang:'zh-TW',cards:[card]});
    const skill=result.cards[0].skills[0];
    assert.equal(lookups,1);
    assert.equal(skill.id,i===0?ranked[0].id:'');
    assert.equal(skill.source,i===0?'glyph':undefined);
    if(i)assert.equal(skill.suggestions[0],ranked[0].id);
  }
});

test('orange glyphs use red-green contrast and ignore white outlines',()=>{
  const box={x:0,y:0,w:151,h:14};
  const image={width:151,height:14,data:new Uint8ClampedArray(151*14*4).fill(255)};
  const skills={a:{'zh-TW':'水屬性招式威力提升3％'},b:{'zh-TW':'冰屬性招式威力提升3％'}};
  const ranked=[{id:'a',score:1},{id:'b',score:0}];
  for(const [i,v] of [...require('../data/gear-glyphs').水[7]].entries()){
    image.data[4*((3+Math.floor(i/7))*151+23+i%7)+1]=243-parseInt(v,16)*12;
  }
  assert.equal(o.verifyType(image,box,true,ranked,skills),'a');
  assert.equal(o.verifyType(image,box,false,ranked,skills),'');
});

// Real tag plaques and skill bars cut from screenshots, 3 px around the
// scanner's box. Only the red channel, which the Bug check reads, is stored.
// Each crop records the Bug reading forced on the OCR and the true caption.
const bugCrops=require('./gear-bug-crops.json');
function paste(image,crop,x=0){
  const red=require('node:zlib').inflateSync(Buffer.from(crop.red,'base64'));
  for(let y=0;y<crop.height;y++)for(let i=0;i<crop.width;i++){
    const k=4*(y*image.width+x+i);
    image.data.fill(red[y*crop.width+i],k,k+3);
    image.data[k+3]=255;
  }
  return image;
}
const blank=(width,height)=>({width,height,data:new Uint8ClampedArray(width*height*4)});
// The OCR ranks the Bug reading first and its Electric twin second.
function bugRank(crop){
  const names=crop.kind==='tag'?d.tags:d.skills;
  const id=text=>Object.keys(names).find(k=>names[k]['zh-TW']===text);
  return [{id:id(crop.reading),score:1},{id:id('電'+crop.reading.slice(1)),score:0}];
}
function bugCheck(crop,image,box,rank,orange=false){
  return crop.kind==='tag'?o.verifyTypeTag(image,box,rank,d.tags):o.verifyType(image,box,orange,rank,d.skills);
}

test('real Bug glyphs settle and look-alikes stay pending at every small offset',()=>{
  assert.deepEqual(bugCrops.map(c=>c.caption===c.reading),[true,true,false,false,true,false,false,false,false,false]);
  for(const crop of bugCrops){
    const image=paste(blank(crop.width,crop.height),crop),rank=bugRank(crop);
    assert.ok(rank.every(r=>r.id),crop.name);
    for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){
      const box={x:3+dx,y:3+dy,w:crop.width-6,h:crop.height-6},at=`${crop.name} ${dx},${dy}`;
      assert.equal(bugCheck(crop,image,box,rank),crop.caption===crop.reading?rank[0].id:'',at);
      // Bug ink never settles any other reading. On a tag it settles 蟲 from
      // less than 1 behind the first reading, but only real 蟲 ink.
      const behind=gap=>bugCheck(crop,image,box,[{...rank[1],score:gap},{...rank[0],score:0}]);
      assert.equal(behind(1),'',at);
      assert.equal(behind(.99),crop.kind==='tag' && crop.caption===crop.reading?rank[0].id:'',at);
    }
  }
});

test('a light edge that runs into a caption keeps the skill pending',()=>{
  // As when the box slides onto the light card beside the bar: the edge
  // merges with 玉, and skipping both would read the 蟲 of 玉蟲.
  const crop=bugCrops.find(c=>c.name==='private 玉蟲 skill');
  const image=paste(blank(crop.width,crop.height),crop),rank=bugRank(crop);
  const w=crop.width-6;
  for(let y=0;y<crop.height;y++)for(let x=0;x<3+Math.round(w*.05);x++)image.data[4*(y*crop.width+x)]=255;
  for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){
    assert.equal(bugCheck(crop,image,{x:3+dx,y:3+dy,w,h:crop.height-6},rank),'',`${dx},${dy}`);
  }
});

test('Bug ink does not override clipped, orange or tier-ambiguous readings, or close skill readings',()=>{
  for(const crop of bugCrops.filter(c=>c.caption===c.reading)){
    const image=paste(blank(crop.width,crop.height),crop),rank=bugRank(crop);
    const box={x:3,y:3,w:crop.width-6,h:crop.height-6};
    const check=()=>bugCheck(crop,image,box,rank);
    assert.equal(check(),rank[0].id,crop.name);
    rank.clipped=true;
    assert.equal(check(),'',crop.name);
    rank.clipped=false;
    // A close skill reading stays pending. The tag check does not rest on
    // the OCR's lead, so a close 蟲 tag settles.
    rank[0].score=.24;
    assert.equal(check(),crop.kind==='tag'?rank[0].id:'',crop.name);
    rank[0].score=1;
    if(crop.kind==='skill'){
      assert.equal(bugCheck(crop,image,box,rank,true),'');
      rank.tiers=true;
      assert.equal(check(),'');
      rank.tiers=false;
      rank.push({id:'30014701',score:-1});
      assert.equal(d.skills['30014701']['zh-TW'],'蟲屬性招式威力提升1％');
      assert.equal(check(),'');
    }
  }
});

test('team cards try Bug ink only on pending Traditional Chinese tags',async()=>{
  const GearScan=require('../gear-scan'),GearRec=require('../gear-rec');
  const bug=bugCrops.find(c=>c.name==='baha-22 蟲 tag'),electric=bugCrops.find(c=>c.name==='baha-15 電 tag');
  // Both come from 1340 px screenshots, so they share one card's layout.
  assert.deepEqual([bug.imageWidth,bug.top,bug.slot,electric.imageWidth,electric.top,electric.slot],[1340,-13,2,1340,-13,0]);
  const image=paste(paste(blank(1340,bug.height),bug,bug.x),electric,electric.x);
  const rank=bugRank(bug);
  for(const lang of ['zh-TW','ja']){
    let reads=0;
    const {supplement}=require('../gear-pipeline')({
      GearScan,GearRec,names:d,bank:{},getMode:()=>lang,
      read:async()=>{reads++;return ()=>rank},GearOCR:{...o,lines:()=>[]}
    });
    const card={top:bug.top,slot:'',tags:['','20020008',''],stats:[],skills:[]};
    const result=await supplement(image,{lang,cards:[card]});
    // Every tag is read once, the filled one to check the pattern. In
    // Traditional Chinese the one the glyph checks leave open, the blank
    // first tag, is read three more times.
    assert.equal(reads,lang==='zh-TW'?6:3);
    assert.deepEqual(result.cards[0].tags,['','20020008',lang==='zh-TW'?rank[0].id:'']);
  }
});

test('a tag the glyph checks leave open is re-read, and a one-glyph answer must look like its glyph',async()=>{
  const GearScan=require('../gear-scan'),GearRec=require('../gear-rec');
  const bug=bugCrops.find(c=>c.name==='baha-22 蟲 tag');
  const image=paste(blank(1340,bug.height),bug,bug.x);
  const id=text=>Object.keys(d.tags).find(k=>d.tags[k]['zh-TW']===text);
  // The first reading leaves first close ahead of 蟲; every other crop
  // settles it.
  const run=async(first,behind=1)=>{
    const variants=[],shapes=[];
    const ranked=[{id:id(first),score:0},{id:id('蟲'),score:-behind},{id:id('一般'),score:-1.5}];
    const settled=[{id:id(first),score:0},{id:id('一般'),score:-5}];
    const {supplement}=require('../gear-pipeline')({GearScan,GearRec,names:d,bank:{},getMode:()=>'zh-TW',
      read:async(source,box,variant)=>{
        if(variant)variants.push(variant);
        return ()=>variant?settled:ranked;
      },
      GearOCR:{...o,lines:()=>[],oneGlyph:(...args)=>{shapes.push(args[2]);return o.oneGlyph(...args);}}});
    const card={top:bug.top,slot:'',tags:['20020008','20020008',''],stats:[],skills:[]};
    const tag=(await supplement(image,{lang:'zh-TW',cards:[card]})).cards[0].tags[2];
    return [tag,variants.join(),shapes.join()];
  };
  // As on small real plaques, every crop settles 電, but this plaque
  // looks like 蟲, not 電.
  assert.deepEqual(await run('電'),['','tight,medium,contrast','電']);
  // A longer tag is not one glyph, so the glyph does not decide it.
  assert.deepEqual(await run('合眾'),[id('合眾'),'tight,medium,contrast','']);
  // A tag the glyph checks settle is not read again.
  assert.deepEqual(await run('電',.5),[id('蟲'),'','']);
});

// Real 關都 and 城都 plaques, stored like the Bug crops. baha-11 is a public
// 關都 plaque. Of the private crops, two 城都 plaques and a 關都 plaque
// enlarged from a small one, whose blurred 關 looks more like 城, must stay
// pending. The small 關都 plaque itself, 24 px high, is sharp and settles.
const kantoCrops=require('./gear-kanto-crops.json');
const tagId=text=>Object.keys(d.tags).find(id=>d.tags[id]['zh-TW']===text);
// The OCR ranks the given tag first, its twin close behind and 一般 far back.
const twinRank=(text,lead=3.4)=>[{id:tagId(text),score:0},
  {id:tagId(text==='關都'?'城都':'關都'),score:-lead},{id:tagId('一般'),score:-15}];

test('only a sharp 關 settles 關都, at every small offset, and 城都 is left to the OCR',()=>{
  assert.deepEqual(kantoCrops.map(c=>[c.caption,c.height-6]),
    [['關都',34],['城都',50],['城都',53],['關都',24],['關都',38]]);
  const sharp=[kantoCrops[0],kantoCrops[3]];
  for(const crop of kantoCrops){
    const image=paste(blank(crop.width,crop.height),crop);
    for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){
      const box={x:3+dx,y:3+dy,w:crop.width-6,h:crop.height-6},at=`${crop.name} ${dx},${dy}`;
      const settled=o.verifyKantoTag(image,box,twinRank('關都'),d.tags);
      // Two pixels off, the small plaque's caption can leave the scanned rows.
      if(crop!==kantoCrops[3] || Math.max(Math.abs(dx),Math.abs(dy))<2){
        assert.equal(settled,sharp.includes(crop)?tagId('關都'):'',at);
      }
      assert.equal(o.verifyKantoTag(image,box,twinRank('城都'),d.tags),'',at);
    }
  }
});

test('a plaque fits a one-glyph tag only with one square glyph that looks most like it',()=>{
  const plaque=crop=>[paste(blank(crop.width,crop.height),crop),{x:3,y:3,w:crop.width-6,h:crop.height-6}];
  const [bug,bugBox]=plaque(bugCrops.find(c=>c.name==='baha-22 蟲 tag'));
  assert.equal(o.oneGlyph(bug,bugBox,'蟲'),true);
  assert.equal(o.oneGlyph(bug,bugBox,'電'),false);
  // Two glyphs, as when the OCR reads a longer tag as one glyph.
  const [kanto,kantoBox]=plaque(kantoCrops[0]);
  for(const letter of ['電','蟲','草'])assert.equal(o.oneGlyph(kanto,kantoBox,letter),false,letter);
});

test('the 關都 glyph does not settle clipped, close or unrelated readings',()=>{
  const crop=kantoCrops[0],image=paste(blank(crop.width,crop.height),crop);
  const check=rank=>o.verifyKantoTag(image,{x:3,y:3,w:crop.width-6,h:crop.height-6},rank,d.tags);
  const rank=twinRank('關都');
  assert.equal(check(rank),rank[0].id);
  assert.equal(check(Object.assign(twinRank('關都'),{clipped:true})),'');
  assert.equal(check(twinRank('關都',.2)),'');
  // A third reading this close is not settled by the first glyph.
  assert.equal(check([rank[0],rank[1],{...rank[2],score:-3.9}]),'');
  // Only 城都 is the rival the first glyph can rule out, and only 關都 is
  // settled by it.
  assert.equal(check([rank[0],{id:tagId('豐緣'),score:-3.4},rank[2]]),'');
  assert.equal(check([{id:tagId('豐緣'),score:0},rank[1],rank[2]]),'');
});

test('team cards try the 關都 glyph only on pending Traditional Chinese tags',async()=>{
  const GearScan=require('../gear-scan'),GearRec=require('../gear-rec');
  const crop=kantoCrops[0],rank=twinRank('關都');
  const image=paste(blank(crop.imageWidth,crop.height),crop,crop.x);
  for(const lang of ['zh-TW','ja']){
    const {supplement}=require('../gear-pipeline')({
      GearScan,GearRec,names:d,bank:{},getMode:()=>lang,
      read:async()=>()=>rank,GearOCR:{...o,lines:()=>[]}
    });
    const card={top:crop.top,slot:'',tags:['20010001','',null],stats:[],skills:[]};
    const result=await supplement(image,{lang,cards:[card]});
    assert.deepEqual(result.cards[0].tags,['20010001',lang==='zh-TW'?rank[0].id:'',null]);
  }
});

// Plaques and bars drawn from the glyph references (14 x 14 unless a size
// is given), each cell cellHeight pixels high and cellWidth wide. Ink is
// dark on white plaques and light on blue bars, as the checks read the red
// channel; orange lettering is red without green on a grey bar.
const glyphCells=(letter,size=14)=>Array.from(require('../data/gear-glyphs')[letter][size],c=>parseInt(c,16));
const blend=(a,b,share)=>a.map((v,i)=>share*v+(1-share)*b[i]);
function lettering({width,tag,glyphs,left,cellWidth=2,cellHeight=2,height=59,orange=false}){
  const image=blank(width,height);
  image.data.fill(255);
  if(!tag)for(let k=0;k<width*height;k++)image.data.fill(40,4*k,4*k+3);
  glyphs.forEach((cells,n)=>{
    const size=Math.sqrt(cells.length),top=Math.round((height-size*cellHeight)/2),x0=left+n*(size*cellWidth+4);
    for(let j=0;j<size*cellHeight;j++)for(let i=0;i<size*cellWidth;i++){
      const v=cells[Math.floor(j/cellHeight)*size+Math.floor(i/cellWidth)],k=4*((top+j)*width+x0+i);
      if(orange)image.data.set([40+v*13,40,40],k);
      else image.data.fill(tag?210-v*12:120+v*12,k,k+3);
    }
  });
  return {image,box:{x:3,y:3,w:width-6,h:height-6}};
}

test('the Bug check needs a strong, clear and glyph-shaped match',()=>{
  const bug=glyphCells('蟲');
  // Fixed noise, so the test is the same on every run.
  let seed=1;
  const noise=bug.map(()=>Math.floor((seed=seed*16807%2147483647)/2147483647*16));
  const tag=(glyphs,cellWidth)=>{
    const {image,box}=lettering({width:248,tag:true,glyphs,left:110,cellWidth});
    return o.verifyTypeTag(image,box,[{id:'20010012',score:1},{id:'20010004',score:0}],d.tags);
  };
  assert.equal(tag([bug]),'20010012');
  // The cases on either side of a limit sit just past it, so moving the
  // limit either way fails a test.
  // Matches 蟲 at .56 and nothing else above .30, like the faint 蟲 tags of
  // small or resized screenshots: enough.
  assert.equal(tag([blend(bug,noise,.475)]),'20010012');
  // Matches 蟲 at .549: too weak to settle.
  assert.equal(tag([blend(bug,noise,.47)]),'');
  // A plaque 16 px high is checked, a smaller one is left pending.
  const small=height=>{
    const {image,box}=lettering({width:248,tag:true,glyphs:[glyphCells('蟲',10)],left:117,cellWidth:1,cellHeight:1,height});
    return o.verifyTypeTag(image,box,[{id:'20010012',score:1},{id:'20010004',score:0}],d.tags);
  };
  assert.equal(small(22),'20010012');
  assert.equal(small(21),'');
  // Matches 蟲 at .93 but 毒 at .77: too close to settle. With 毒 .163
  // behind it is clear enough.
  assert.equal(tag([blend(bug,glyphCells('毒'),.7)]),'');
  assert.equal(tag([blend(bug,glyphCells('毒'),.705)]),'20010012');
  // A tag is one square glyph, about half as high as its plaque.
  assert.equal(tag([bug],3),'');
  const shaped=(cellWidth,cellHeight,left)=>{
    const {image,box}=lettering({width:248,tag:true,glyphs:[bug],left,cellWidth,cellHeight});
    return o.verifyTypeTag(image,box,[{id:'20010012',score:1},{id:'20010004',score:0}],d.tags);
  };
  assert.equal(shaped(1,2,117),'');
  assert.equal(shaped(1,1,117),'');
  assert.equal(shaped(3,3,103),'');
  // A glyph that barely stands out from its own grey surround is too flat
  // to compare; a little more contrast is enough.
  assert.equal(tag([bug.map(v=>(v+13)/3.1)]),'');
  assert.equal(tag([bug.map(v=>(v+13)/3)]),'20010012');
  const names=Object.keys(d.skills);
  const rank=['蟲','電'].map((type,i)=>({id:names.find(id=>d.skills[id]['zh-TW']===type+'屬性招式威力提升2％'),score:1-i}));
  const skill=(count,left,first=bug,size={})=>{
    const glyphs=[first,...['火','水','草','冰','毒','龍','惡','鋼','電'].slice(0,count-1).map(letter=>glyphCells(letter))];
    const {image,box}=lettering({width:651,glyphs,left,...size});
    return o.verifyType(image,box,false,rank,d.skills);
  };
  assert.equal(skill(10,20),rank[0].id);
  // A blue skill bar has the same limits as a tag: 蟲 at .555 settles it,
  // at .545 it does not.
  assert.equal(skill(10,20,blend(bug,noise,.475)),rank[0].id);
  assert.equal(skill(10,20,blend(bug,noise,.47)),'');
  // A bar 20 px high is checked, a smaller one is left pending.
  assert.equal(skill(10,20,bug,{cellWidth:1,cellHeight:1,height:26}),rank[0].id);
  assert.equal(skill(10,20,bug,{cellWidth:1,cellHeight:1,height:25}),'');
  // A skill caption runs on for at least six glyphs from the bar's left third.
  assert.equal(skill(3,20),'');
  assert.equal(skill(10,230),'');
});

// Glyphs drawn from the 7 x 7 tag references onto a white plaque, each cell
// cellWidth wide (or widths[n] for glyph n) and cellHeight high. 城 stands
// in for the second glyph, 都, which has no reference: only the first glyph
// is compared.
const tagCells=letter=>Array.from(require('../data/gear-tag-glyphs')[letter],c=>parseInt(c,16));
function drawTagCaption(image,glyphs,left,top,{cellWidth=4,cellHeight=4,contrast=12,space=4,widths=glyphs.map(()=>cellWidth)}={}){
  let x0=left;
  glyphs.forEach((cells,n)=>{
    const cellWidth=widths[n];
    for(let j=0;j<7*cellHeight;j++)for(let i=0;i<7*cellWidth;i++){
      const k=4*((top+j)*image.width+x0+i);
      image.data.fill(210-cells[Math.floor(j/cellHeight)*7+Math.floor(i/cellWidth)]*contrast,k,k+3);
    }
    x0+=7*cellWidth+space;
  });
}

test('the 關都 glyph needs a strong, clear match on a two-glyph caption',()=>{
  const kanto=tagCells('關'),johto=tagCells('城');
  let seed=1;
  const noise=kanto.map(()=>Math.floor((seed=seed*16807%2147483647)/2147483647*16));
  const tag=(glyphs,{height=59,boxHeight=height-6,left=86,top=15,...cells}={})=>{
    const width=248,image=blank(width,height);
    image.data.fill(255);
    drawTagCaption(image,glyphs,left,top,cells);
    return o.verifyKantoTag(image,{x:3,y:3,w:width-6,h:boxHeight},twinRank('關都'),d.tags);
  };
  // The cases that must stay pending sit just past each limit, so loosening
  // a limit fails a test; the fills are clear, so tightening one does not.
  assert.equal(tag([kanto,johto]),tagId('關都'));
  // Matches 關 at .49: too weak to settle.
  assert.equal(tag([blend(kanto,noise,.58),johto]),'');
  // Matches 關 at .77 but 城 at .56: too close to settle.
  assert.equal(tag([blend(kanto,johto,.62),johto]),'');
  // Matches 關 at .88 and 城 at .40: clear enough to settle.
  assert.equal(tag([blend(kanto,johto,.7),johto]),tagId('關都'));
  // A caption a little paler than the check allows is too flat to compare.
  assert.equal(tag([kanto,johto].map(cells=>cells.map(v=>v+7)),{contrast:7}),'');
  // One glyph, three glyphs, squeezed or stretched glyphs, a caption running
  // past either side of the plaque's middle half, or one too short or too
  // tall for the plaque is not a two-glyph tag.
  assert.equal(tag([kanto]),'');
  assert.equal(tag([kanto,johto,kanto]),'');
  assert.equal(tag([kanto,johto],{cellWidth:3}),'');
  assert.equal(tag([kanto,johto],{cellWidth:5}),'');
  assert.equal(tag([kanto,johto],{left:60}),'');
  assert.equal(tag([kanto,johto],{left:130}),'');
  // The glyphs part at the emptiest column near the middle of the caption,
  // and blank columns before it are not part of the first glyph. Here 關 is
  // narrower than the glyph after it, so the middle falls on that glyph.
  assert.equal(tag([kanto,johto],{widths:[3,5]}),tagId('關都'));
  assert.equal(tag([kanto,johto],{cellWidth:3,cellHeight:3}),'');
  assert.equal(tag([kanto,johto],{cellWidth:6,cellHeight:6,left:76,top:8}),'');
  // A plaque reaching past the image is left pending.
  assert.equal(tag([kanto,johto],{boxHeight:59}),'');
  // A plaque under 16 px high is left pending, however sharp its glyph.
  const small={cellWidth:1,cellHeight:1,space:3,top:8,left:116};
  assert.equal(tag([kanto,johto],{...small,height:22}),tagId('關都'));
  assert.equal(tag([kanto,johto],{...small,height:21}),'');
});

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
  // Wide enough for the Bug ink check, which needs tags 24 pixels high.
  const {image,paint}=featherScreen({W:1130});
  const layout=o.feather(image);
  for(const i of [0,1,2])paint(tagIcon(layout.tags[i]),i<2?green:slate);
  for(const box of layout.tags.slice(0,2))paint(box,[255,255,255]);
  // A drawn caption whose first glyph is 關, centred in the first tag.
  const first=layout.tags[0];
  drawTagCaption(image,[tagCells('關'),tagCells('城')],first.x+Math.round((first.w-60)/2),first.y+Math.round((first.h-28)/2));
  // A real 蟲 plaque, centred in the second tag.
  const bug=bugCrops.find(c=>c.name==='baha-22 蟲 tag');
  const at={x:layout.tags[1].x+Math.round((layout.tags[1].w-bug.width)/2),y:layout.tags[1].y-3};
  const plaque=paste(blank(bug.width,bug.height),bug);
  for(let j=0;j<bug.height;j++)image.data.set(plaque.data.subarray(4*j*bug.width,4*(j+1)*bug.width),4*((at.y+j)*image.width+at.x));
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
  const pipeline=(mode,scan=GearScan)=>require('../gear-pipeline')({GearScan:scan,GearOCR:o,GearRec,names:d,bank:{},read,getMode:()=>mode});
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
  // The glyph checks are for Traditional Chinese only. A tag whose icon
  // is unclear is not read.
  paint(tagIcon(layout.tags[0]),[255,255,255]);
  answers.delete(key(layout.tags[0]));
  result=await pipeline('ja').supplement(image,fake());
  assert.deepEqual(result.cards[0].tags,['','',null]);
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
  const broken=require('../gear-pipeline')({GearScan:{...GearScan,read:fake},GearOCR:o,GearRec,names:d,bank:{},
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

test('the gear detail dialog does not try glyph checks, tag re-reads or the tier digit',async()=>{
  const GearScan=require('../gear-scan'),GearRec=require('../gear-rec');
  const bug=bugCrops.find(c=>c.name==='baha-22 蟲 tag');
  const image=paste(blank(bug.width,200),bug),box={x:3,y:3,w:bug.width-6,h:bug.height-6};
  const skills=Object.keys(d.skills).slice(0,2);
  let checks=0;
  const {supplement}=require('../gear-pipeline')({GearScan,names:d,bank:{},getMode:()=>'zh-TW',
    read:async()=>(lang,kind)=>kind==='tag'?bugRank(bug):skills.map((id,i)=>({id,score:-i})),
    GearRec:{...GearRec,featherTier:async()=>{checks++;return '';},retryTag:async()=>{checks++;return '';}},
    GearOCR:{...o,feather:()=>null,comparisonRows:()=>[],lines:()=>[{x:0,y:100,w:200,h:30}],orange:()=>false,
      dialog:()=>({tags:[{...box,filled:true}],stats:[]}),oneGlyph:()=>{checks++;return true;},verifyTypeTag:(...args)=>{checks++;return o.verifyTypeTag(...args);},
      verifyKantoTag:(...args)=>{checks++;return o.verifyKantoTag(...args);},verifyType:()=>{checks++;return '';}}});
  const result=await supplement(image,null);
  assert.equal(result.cards[0].tags[0],'');
  // The effect is left open too, with the reader's two candidates.
  assert.deepEqual([result.cards[0].skills[0].id,result.cards[0].skills[0].suggestions],['',skills]);
  assert.equal(checks,0);
});

test('a detail dialog is read even when its frame passes for two team cards',async()=>{
  const GearScan=require('../gear-scan'),GearRec=require('../gear-rec');
  const card=()=>({top:0,slot:'胸針',tags:[null,null,null],stats:[null,null,null],skills:[null,null,null]});
  const skills=Object.keys(d.skills).slice(0,2);
  const run=async dialog=>{
    const {supplement}=require('../gear-pipeline')({GearScan,GearRec,names:d,bank:{},getMode:()=>'zh-TW',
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
    const {supplement}=require('../gear-pipeline')({GearScan,GearRec,names:d,bank:{},getMode:()=>'zh-TW',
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

test('an open feather effect tries the tier digit on blue bars, then the type glyph on blue and orange ones, in Traditional Chinese only',async()=>{
  const GearScan=require('../gear-scan'),GearRec=require('../gear-rec');
  // The reader leaves the effect open: two tiers of one skill, cut off.
  const ids=['30023202','30023203'];
  const ranked=Object.assign(ids.map((id,i)=>({id,score:-6*i})),{tiers:true,clipped:true});
  const run=async({mode='zh-TW',bar=cyan,orange=false,pattern=null,digit='',glyph=''}={})=>{
    const {image,paint}=featherScreen();
    const layout=o.feather(image);
    for(const tag of layout.tags)paint(tagIcon(tag),slate);
    for(const row of layout.stats)statRow(paint,row,yellow);
    layout.skills.forEach((box,i)=>paint(box,i?slate:bar));
    const calls=[];
    const {supplement}=require('../gear-pipeline')({GearScan,names:d,bank:{},getMode:()=>mode,read:async()=>()=>ranked,
      GearRec:{...GearRec,featherTier:async(read,source,box,rank,skills,allowed)=>{
        assert.deepEqual([box.x,box.y,rank,skills],[layout.skills[0].x,layout.skills[0].y,ranked,d.skills]);
        assert.ok(ids.every(id=>allowed.includes(id)));
        calls.push('digit');
        return digit;
      }},
      GearOCR:{...o,orange:()=>orange,lookupCaption:()=>pattern,verifyType:()=>{calls.push('glyph');return glyph;}}});
    const skill=(await supplement(image,null)).cards[0].skills[0];
    return [calls.join(),skill.id,skill.source];
  };
  assert.deepEqual(await run({digit:ids[0]}),['digit',ids[0],'digit']);
  assert.deepEqual(await run({glyph:ids[0]}),['digit,glyph',ids[0],'glyph']);
  assert.deepEqual(await run(),['digit,glyph','',undefined]);
  // A stored caption that looks alike may point to the same skill, not another.
  assert.deepEqual(await run({pattern:{id:ids[0],same:false},digit:ids[0]}),['digit',ids[0],'digit']);
  assert.deepEqual(await run({pattern:{id:ids[1],same:false},digit:ids[0],glyph:ids[0]}),['','',undefined]);
  // An orange bar is always its skill's highest tier: only the type glyph
  // is tried.
  assert.deepEqual(await run({orange:true,digit:ids[0]}),['glyph','',undefined]);
  // A violet bar, or another language: neither is tried.
  assert.deepEqual(await run({bar:violet,digit:ids[0],glyph:ids[0]}),['','',undefined]);
  assert.deepEqual(await run({mode:'ja',digit:ids[0],glyph:ids[0]}),['','',undefined]);
});

test('team cards re-read a Traditional Chinese stat value the reader left open or contradicted',async()=>{
  const GearScan=require('../gear-scan'),GearRec=require('../gear-rec');
  const image=blank(923,220),open=[{id:'15',score:0},{id:'75',score:-.5}];
  const run=async(lang,value,retry,reading=open)=>{
    let calls=0;
    const {supplement}=require('../gear-pipeline')({GearScan,names:d,bank:{},getMode:()=>lang,read:async()=>()=>reading,
      GearRec:{...GearRec,retryValue:async(read,source,box,language,ranked,rolls)=>{
        assert.deepEqual([box,language,ranked,rolls],[o.valueBox(image,0,0),lang,reading,GearRec.values('胸針','v')]);
        calls++;
        return retry;
      }},GearOCR:{...o,lines:()=>[]}});
    const card={top:0,slot:'胸針',tags:[],stats:[{type:'v',value}],skills:[]};
    const result=await supplement(image,{lang,cards:[card]});
    return [calls,result.cards[0].stats[0].value];
  };
  assert.deepEqual(await run('zh-TW','','15'),[1,'15']);
  assert.deepEqual(await run('zh-TW','',''),[1,'']);
  // A value the template matcher gave is kept unless the reader contradicts
  // it by 1 or more: then the re-read decides, or it is left open. Other
  // languages are not re-read.
  assert.deepEqual(await run('zh-TW','20','15'),[0,'20']);
  const against=[{id:'15',score:0},{id:'75',score:-1}];
  assert.deepEqual(await run('zh-TW','20','15',against),[1,'15']);
  assert.deepEqual(await run('zh-TW','20','',against),[1,'']);
  assert.deepEqual(await run('zh-TW','20','15',[against[0],{...against[1],score:-.99}]),[0,'20']);
  // A reader that ranks the template's value first keeps it without a re-read.
  assert.deepEqual(await run('zh-TW','15','',against),[0,'15']);
  assert.deepEqual(await run('ja','20','15',against),[0,'']);
  assert.deepEqual(await run('ja','','15'),[0,'']);
});

test('an orange type caption is read by its orange fill, without the Bug exception',()=>{
  const id=text=>Object.keys(d.skills).find(k=>d.skills[k]['zh-TW']===text);
  const water=glyphCells('水'),bug=glyphCells('蟲');
  let seed=1;
  const noise=water.map(()=>Math.floor((seed=seed*16807%2147483647)/2147483647*16));
  const check=(first,{type='水',rival='冰',drawn=true,lead=3}={})=>{
    const rank=[type,rival].map((t,i)=>({id:id(t+'屬性拍組招式威力提升3％'),score:lead*(1-i)}));
    const rest=['火','草','冰','毒','龍','惡','鋼','電','水'].map(letter=>glyphCells(letter));
    const {image,box}=lettering({width:651,glyphs:[first,...rest],left:20,orange:drawn});
    return o.verifyType(image,box,true,rank,d.skills)===rank[0].id;
  };
  assert.equal(check(water),true);
  // Light lettering without the orange colour has no fill to read.
  assert.equal(check(water,{drawn:false}),false);
  assert.equal(check(water,{lead:1.99}),false);
  // 水 at .681 with nothing else above .33 settles it; at .676 it does not.
  assert.equal(check(blend(water,noise,.465)),true);
  assert.equal(check(blend(water,noise,.46)),false);
  // 水 at .93 and 冰 .319 behind settles it; .297 behind does not.
  assert.equal(check(blend(water,glyphCells('冰'),.68)),true);
  assert.equal(check(blend(water,glyphCells('冰'),.66)),false);
  // A faint 蟲 that settles a blue bar at .60 does not settle an orange one
  // at .61: the Bug limits were measured on blue bars and tags only.
  seed=1;
  const faint=blend(bug,bug.map(()=>Math.floor((seed=seed*16807%2147483647)/2147483647*16)),.5);
  assert.equal(check(faint,{type:'蟲',rival:'電'}),false);
  const blueRank=['蟲','電'].map((t,i)=>({id:id(t+'屬性拍組招式威力提升3％'),score:3*(1-i)}));
  const {image,box}=lettering({width:651,glyphs:[faint,...['火','水','草','冰','毒','龍','惡','鋼','電'].map(letter=>glyphCells(letter))],left:20});
  assert.equal(o.verifyType(image,box,false,blueRank,d.skills),blueRank[0].id);
});

test('a single type plaque needs a matching glyph and a clear OCR lead',()=>{
  const water=glyphCells('水'),tags={a:{'zh-TW':'水'},b:{'zh-TW':'冰'}};
  let seed=1;
  const noise=water.map(()=>Math.floor((seed=seed*16807%2147483647)/2147483647*16));
  const check=(cells,id='a',score=3)=>{
    const {image,box}=lettering({width:248,tag:true,glyphs:[cells],left:110});
    return o.verifyTypeTag(image,box,[{id,score},{id:id==='a'?'b':'a',score:0}],tags);
  };
  assert.equal(check(water),'a');
  assert.equal(check(water,'a',2),'a');
  assert.equal(check(water,'a',1.99),'');
  assert.equal(check(water,'b'),'');
  // Matches 水 at .68 and nothing else above .35: just enough. At .672 it
  // is too weak.
  assert.equal(check(blend(water,noise,.47)),'a');
  assert.equal(check(blend(water,noise,.465)),'');
  // Matches 水 at .95 but 冰 at .66: too close to settle. With 冰 at .64
  // it is clear enough.
  assert.equal(check(blend(water,glyphCells('冰'),.7)),'');
  assert.equal(check(blend(water,glyphCells('冰'),.72)),'a');
});
