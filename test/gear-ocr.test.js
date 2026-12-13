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
