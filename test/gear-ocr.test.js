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
});

test('local glyph evidence confirms only a matching first character with an unambiguous suffix',()=>{
  const bank=require('../data/gear-glyphs');
  const skills={a:{'zh-TW':'水屬性招式威力提升2％'},b:{'zh-TW':'冰屬性招式威力提升2％'},
    c:{'zh-TW':'水屬性招式威力提升3％'}};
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
    assert.equal(check([{id:'a',score:.24},rank[1]]),'');
    assert.equal(check(Object.assign([...rank],{clipped:true})),'');
    assert.equal(check(Object.assign([...rank],{tiers:true})),'');
    assert.equal(o.verifyType(image,{...box,x:-1},false,rank,skills),'');
  }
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

test('large Bug tags and blue skills need matching ink as well as the OCR lead',()=>{
  const refs=require('../data/gear-glyphs');
  for(const tag of [true,false]){
    const w=tag?240:648,h=tag?52:59;
    const image={width:w,height:h,data:new Uint8ClampedArray(w*h*4)};
    const box={x:0,y:0,w,h};
    const rank=[{id:tag?'20010012':'30014702',score:1},{id:tag?'20010004':'30013902',score:0}];
    const check=()=>tag?o.verifyBugTag(image,box,rank,d.tags):o.verifyType(image,box,false,rank,d.skills);
    function draw(letter){
      image.data.fill(tag?255:50);
      for(let y=0;y<28;y++)for(let x=0;x<28;x++){
        const ink=parseInt(refs[letter][14][Math.floor(y/2)*14+Math.floor(x/2)],16);
        image.data[4*((y+12)*w+x+(tag?106:150))]=tag?210-ink*12:120+ink*9;
      }
      if(!tag)image.data[4*(20*w+480)]=255;
    }
    draw('電');
    assert.equal(check(),'');
    draw('蟲');
    assert.equal(check(),rank[0].id);
    rank.clipped=true;
    assert.equal(check(),'');
    rank.clipped=false;
    rank[0].score=.24;
    assert.equal(check(),'');
    rank[0].score=1;
    if(!tag){
      assert.equal(o.verifyType(image,box,true,rank,d.skills),'');
      rank.push({id:'30014701',score:-1});
      assert.equal(check(),'');
    }
  }
});
