const test=require('node:test');
const assert=require('node:assert/strict');
const o=require('../gear-ocr');
const d=require('../data/skill-gear-names.json');
test('three languages resolve identical gear IDs including full width symbols',()=>{
  for(const lang of Object.keys(o.codes)){
    for(const [id,x] of Object.entries(d.skills))assert.equal(o.match(x[lang],lang,d).id,id,x[lang]);
    for(const [id,t] of Object.entries(d.tags))assert.equal(o.tag(t[lang],lang,d),id);
  }
});
test('missing tier or ambiguous short text stays pending',()=>{
  assert.equal(o.match('物理招式威力提升','zh-TW',d).id,'');
  assert.equal(o.match('招式','zh-TW',d).id,'');
  assert.equal(o.tag('霧','zh-TW',d),'');
});
test('OCR tolerates spaces and a misread character',()=>{
  assert.equal(o.match('地 面 屬性 拍 組 操 式 威力 提升 2％','zh-TW',d).id,'30024402');
});
test('English gear OCR distinguishes a misread S from a missing percentage',()=>{
  assert.equal(o.match('Dark 5-Moves ↑ 2%', 'en', d).id,'30025102');
  assert.equal(o.match('Dark Zone: P-Move DR & S-Move DR', 'en', d).id,'');
});
test('scrolling fragments suggest tiers without choosing one',()=>{
  for(const [lang,text,id] of [
    ['ja','ィールドゾーン変化時Ｐ技Ｂ技軽減3％','30032703'],
    ['zh-TW','天氣場地領域變化時寶可夢／拍組','30032702'],
    ['en','Dark Zone: P-Move DR & S-Move DR','30032403']
  ]){
    const result=o.match(text,lang,d);
    assert.equal(result.id,'');
    assert.ok(result.suggestions.includes(id));
  }
});
test('a clipped digit alone cannot confirm an effect percentage',()=>{
  assert.equal(o.match('Critastrophe 2','en',d).id,'');
  assert.equal(o.match('對手麻痺時招式威力提升5%%','zh-TW',d).id,'30010605');
});
test('small English plaques and Japanese outlined text',()=>{
  assert.equal(o.tag('Main Charact','en',d),'20030001');
  assert.equal(o.tag('Main','en',d),'');
  assert.equal(o.match('急所 時 技 万 力 上 昇 ヨ 3%','ja',d).id,'30010303');
  assert.equal(o.match('Physical Moves t 2%','en',d).id,'30010102');
});
test('additional channel passes retain the tier and reject cropped text',()=>{
  assert.equal(o.match('急所 時 技 臓 力 上 昇 ヨ 39%','ja',d).id,'30010303');
  assert.equal(o.match('こわ も て ソー ン 時 技 †39%','ja',d).id,'30013203');
  assert.equal(o.match('Unscathed: Moves t 5%','en',d).id,'30015505');
  assert.equal(o.match('こわ も て ソー ン 時 技','ja',d).id,'');
});
test('compressed Traditional Chinese captions retain percentage evidence',()=>{
  assert.equal(o.match('對 手 麻痺 時 招式 產 力 繼 升 5.96','zh-TW',d,true).id,'30010605');
  assert.equal(o.match('對 手 麻痺 時 招式 產 力 繼 升','zh-TW',d).id,'');
});
test('Japanese channel reads distinguish sync and regular moves',()=>{
  const sync=o.match('EF 時 日 技 左 力 上 昇 4%', 'ja', d,true);
  const move=o.match('EF 時 技 左 力 上 昇 4%', 'ja', d,true);
  assert.equal(sync.id,'30021904');
  assert.equal(move.id,'30011904');
});
test('vote requires repeated independent evidence for both family and tier',()=>{
  const read=line=>({line,hit:o.match(line,'en',d,true)});
  const body=read('Physical Moves ↑');
  const digits=read('2%');
  assert.equal(o.consensus([body,body,digits,digits],d,false),'30010102');
  for(const group of [[body,body],[body,digits,digits],[body,body,digits],
    [body,body,digits,digits,read('3%')],[body,body,digits,digits,read('Special Moves ↑')]]){
    assert.equal(o.consensus(group,d,false),'');
  }
  assert.equal(o.consensus([body,body,digits,digits],d,true),'');
});
test('caption bank separates languages, colours and conflicting labels',()=>{
  const bank=require('../data/gear-patterns.json').captions;
  for(const lang of Object.keys(o.codes)){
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
test('smooth resizing uses the same horizontal scale for pixel and fraction',()=>{
  const data=new Uint8ClampedArray(12*4*4);
  for(let i=0;i<48;i++)data[i*4]=120+20*(i%12);
  const patch=o.channelPixels({width:12,height:4,data},{x:0,y:0,w:12,h:4},10,0,true);
  // Column 3 samples source column 1.2, red=144.
  assert.equal(patch.data[4*(11*patch.width+13)],222);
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
test('stat values need two agreeing reads or one read that agrees with the template',async()=>{
  const image={width:923,height:220,data:new Uint8ClampedArray(923*220*4)};
  const read=(texts,template)=>o.readStat(image,0,0,async()=>texts.shift()??'',template);
  assert.equal(await read(['LL]','15','15']),'15');
  assert.equal(await read(['LL]','15']),'');
  assert.equal(await read(['LL]','15'],'15'),'15');
  assert.equal(await read(['90','70','90','90']),'');
  assert.equal(await read(['80','80'],'60'),'80');
  assert.equal(await read(['80'],'60'),'');
  assert.equal(await read([],'60'),'60');
  assert.equal(await read(['5','5','5','5']),'');
});
test('colour fallback distinguishes pale blue icons and ignores neutral tiles',()=>{
  const image={width:923,height:220,data:new Uint8ClampedArray(923*220*4)};
  for(const [rgb,type] of [[[160,205,219],'s'],[[159,184,216],'r'],[[210,210,210],'']]){
    for(let y=68;y<100;y++)for(let x=243;x<279;x++)image.data.set(rgb,4*(y*923+x));
    assert.equal(o.statIcon(image,0,0),type);
  }
});
test('scrolling English conditions need agreement before suggesting a family',()=>{
  const lines=['Opp Interference or Status Cond: Moy','Opp Interference or Status Cond: Mov'];
  assert.deepEqual(o.fragmentCandidates(lines,'en',d,true),['30011403']);
  assert.equal(o.match(lines[0],'en',d,true).id,'');
  assert.deepEqual(o.fragmentCandidates([lines[0],'Opp Int or Status Cond: S-Moves'],'en',d,true),[]);
  assert.deepEqual(o.fragmentCandidates(['It or Status Cond: S-Moves 1 2%','ht or Status Cond: S-Moves t 2%'],'en',d,false),[]);
});
test('compressed skill terminology does not provide a missing percentage',()=>{
  for(const [lang,body,tier,id] of [
    ['zh-TW','飛行屬性紹式諾力提升','3%','30014503'],
    ['zh-TW','拳頭領域時拍組紹式護力繼升','4%','30022404'],
    ['en','WI1Z Change: S-Moves ↑','3%','30023503'],
  ]){
    assert.equal(o.match(body+tier,lang,d,true).id,id);
    assert.equal(o.match(body,lang,d,true).id,'');
  }
});
test('traditional Chinese retry rejects contradictory percentages',()=>{
  const read=line=>({line,hit:o.match(line,'zh-TW',d,true)});
  const lines=['飛行屬性紹式諾力提升3%','飛行屬性招式威力提升3%'].map(read);
  assert.equal(o.consensus(lines,d,true),'30014503');
  assert.equal(o.consensus([...lines,read('飛行屬性招式威力提升2%')],d,true),'');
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
test('small Chinese captions need agreeing sharpened reads and a visible tier',()=>{
  const read=t=>o.sharpReading(t,d);
  const hits=['物理招式威力提升3.%','物理招式威力提升3.9%'].map(read);
  assert.equal(o.sharpVote(hits,d,true).hit.id,'30010103');
  assert.equal(o.sharpVote(hits,d,false),null);
  assert.equal(o.sharpVote([hits[0]],d,true),null);
  assert.equal(o.sharpVote([...hits,read('特殊招式威力提升3%')],d,true),null);
  assert.equal(o.sharpVote([...hits,read('2%')],d,true),null);
  assert.equal(read('物理招式威力提升3').hit.id,'');
});
test('English OCR text shows the arrow that the model cannot read',()=>{
  for(const [raw,shown] of [
    ['Opp Paralyzed: Moves 1 5%','Opp Paralyzed: Moves ↑ 5%'],
    ['Sandstorm: Moves t 3%','Sandstorm: Moves ↑ 3%'],
    ['Opp Poisoned: Moves tT 5%','Opp Poisoned: Moves ↑ 5%'],
    ['Rock Moves 11%','Rock Moves ↑ 1%'],
    ['Opp Int or Status Cond: S-Moves 1','Opp Int or Status Cond: S-Moves ↑'],
    ['Rock Moves 1%','Rock Moves 1%'],
    ['Attack Move DR 2%','Attack Move DR 2%'],
    ['Critastrophe 1%','Critastrophe 1%']
  ])assert.equal(o.arrow(raw),shown);
});
test('English S-Moves is never read as plain Moves',()=>{
  assert.equal(o.match('Opp Burned: $ Moves 1 4%','en',d).id,'30020404');
  assert.equal(o.match('Rock Zane: $-Moves t 3%','en',d,true).id,o.match('Rock Zone: S-Moves ↑ 3%','en',d).id);
  assert.equal(o.match('Opp Burned: §-Moves 1 4%','en',d).id,'');
  assert.equal(o.match('Opp Burned: Moves 1 4%','en',d).id,'30010404');
  assert.equal(o.match('Crit. Moves 1 2%','en',d,true).id,o.match('Crit: Moves ↑ 2%','en',d).id);
});
