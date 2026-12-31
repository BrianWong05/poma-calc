const test=require('node:test');
const assert=require('node:assert/strict');
const zlib=require('node:zlib');
const draw=require('../src/gear/gear-draw');
const letter=require('./gear-lettering');
const names=require('../data/skill-gear-names.json');
const {STATS}=require('../src/gear/gear-rec');
const lead=(a,b)=>Math.log((1-b*b)/(1-a*a));
const id=(kind,text,lang='zh-TW')=>Object.keys(names[kind]).find(k=>names[kind][k][lang]===text);
const list=(kind,lang='zh-TW',keep=()=>true)=>Object.keys(names[kind]).filter(k=>keep(names[kind][k])).map(id=>({id,text:names[kind][id][lang]}));
const blue=lang=>list('skills',lang,x=>!x.isBest),orange=lang=>list('skills',lang,x=>x.isBest);
function field(w,h,colour){
  const image={width:w+6,height:h+6,data:new Uint8ClampedArray((w+6)*(h+6)*4)};
  for(let k=0;k<image.width*image.height;k++)image.data.set([...colour,255],4*k);
  return {image,box:{x:3,y:3,w,h}};
}
const INK={tag:[[255,255,255],[70,90,100]],blue:[[42,208,235],[255,255,255]],violet:[[143,132,252],[255,255,255]],orange:[[232,232,232],[240,120,30]]};
// A field with a caption in lettering of the given size, ranked.
// size and up change the lettering without telling the comparison.
function written(style,lang,text,{w=style==='tag'?240:440,h=style==='tag'?52:40,em=w*(style==='tag'?.1418:.0526),shift=0,size=1,up=0,paper=INK[style][0],ink=INK[style][1],from=style==='tag'?list('tags',lang):style==='orange'?orange(lang):blue(lang)}={}){
  const {image,box}=field(w,h,paper);
  letter(image,{...box,y:Math.round(box.y-up*em)},lang,text,em*size,ink,shift);
  return draw.rank(image,{...box,em},lang,style,from);
}

test('every tag, effect and stat name can be drawn',()=>{
  const font=require('../data/gear-font'),{h,...stats}=STATS;
  for(const lang of ['zh-TW','ja'])for(const x of Object.values({...names.tags,...names.skills,...stats})){
    for(const c of x[lang])assert.match(font[lang][c]||'',/^[0-9a-f]{1024}$/,c);
  }
});

test('a caption in the game lettering fits its own drawing best',()=>{
  for(const [style,lang,text] of [['tag','zh-TW','蟲'],['tag','zh-TW','關都'],['tag','ja','カントー'],
    ['blue','zh-TW','水屬性招式威力提升2％'],['violet','zh-TW','冰屬性招式威力提升2％'],['orange','zh-TW','物理招式威力提升3％'],['orange','ja','物理技威力上昇3％']]){
    const kind=style==='tag'?'tags':'skills',ranked=written(style,lang,text);
    assert.equal(names[kind][ranked[0].id][lang],text);
    assert.ok(ranked[0].fit>.85 && ranked[0].fit<=1,text+' '+ranked[0].fit);
    assert.ok(lead(ranked[0].fit,ranked[1].fit)>.1,text);
  }
});

test('each lettering is read in the channel that tells it from its bar',()=>{
  for(const [style,paper,ink,text] of [['tag',[255,255,255],[70,255,255],'蟲'],['blue',[42,255,255],[255,255,255],'水屬性招式威力提升2％'],['violet',[255,132,255],[255,255,255],'冰屬性招式威力提升2％']]){
    const [best]=written(style,'zh-TW',text,{paper,ink});
    assert.equal(best.text,text);
    assert.ok(best.fit>.9,style+' '+best.fit);
  }
});

test('lettering a little larger, smaller, higher or lower than expected is found',()=>{
  const text='水屬性招式威力提升2％';
  for(const size of [.96,1.04])for(const up of [-.3,.3]){
    const [best]=written('blue','zh-TW',text,{size,up});
    assert.equal(best.text,text);
    assert.ok(best.fit>.92,size+' '+up+' '+best.fit);
  }
});

test('a scrolled caption is found, and a tier or condition out of sight stays open',()=>{
  const run=(text,size,shift)=>{
    const em=440*size,over=([...text].length*em-440)/2;
    return written('blue','zh-TW',text,{em,shift:shift(over,em)}).slice(0,2);
  };
  const long='天氣場地領域變化時寶可夢／拍組招式傷害↓2％',own=id('skills',long);
  // The end of the caption in sight, a letter past it, and three past it.
  for(const past of [0,1,3]){
    const [best,next]=run(long,.0526,(over,em)=>-over-past*em);
    assert.equal(best.id,own,past);
    assert.ok(lead(best.fit,next.fit)>.05,past+' '+lead(best.fit,next.fit));
  }
  // On a feather result 14 letters fit the bar. A caption of 15 scrolls too.
  const from=blue('zh-TW'),tied=from.map(x=>({id:x.id,score:0})),em=440*.0696,short='對手異常狀態時招式威力提升2％';
  for(const past of [2,3])assert.equal(draw.settle(tied,written('blue','zh-TW',short,{em,shift:(440-15*em)/2-past*em}),''),id('skills',short),past);
  // The start in sight, up to .7 of a letter to the right: the tier is cut off.
  let first,second;
  for(const past of [0,.7]){
    [first,second]=run(long,.0526,(over,em)=>over+past*em);
    assert.deepEqual([first,second].map(r=>r.id.slice(0,6)),Array(2).fill(own.slice(0,6)),past);
    assert.ok(lead(first.fit,second.fit)<.02,past);
  }
  // The end in sight on a feather result, whose lettering is larger: which
  // terrain it is about is cut off.
  [first,second]=run('精神場地時寶可夢／拍組招式傷害↓3％',.0696,over=>-over);
  assert.deepEqual([first,second].map(r=>names.skills[r.id]['zh-TW'].slice(2)),Array(2).fill('場地時寶可夢／拍組招式傷害↓3％'));
  assert.ok(lead(first.fit,second.fit)<.02);
});

// Real tag plaques and skill bars cut from screenshots, 3 px around the
// scanner's box. Only the red channel, which the comparison reads on them, is
// stored. Private crops only show that a wrong caption is turned down.
const crops=[...require('./gear-bug-crops.json').map(crop=>({...crop,wrong:crop.reading!==crop.caption && crop.reading || '電'+crop.caption.slice(1)})),
  ...require('./gear-kanto-crops.json').map(crop=>({...crop,kind:'tag',wrong:crop.caption==='關都'?'城都':'關都'}))].map(crop=>{
  const red=zlib.inflateSync(Buffer.from(crop.red,'base64')),{width,height}=crop;
  const image={width,height,data:new Uint8ClampedArray(4*width*height)};
  red.forEach((v,i)=>image.data.set([v,v,v,255],4*i));
  return {...crop,image,box:{x:3,y:3,w:width-6,h:height-6}};
});
test('real tags and effects are told from their look-alikes at every small offset',()=>{
  for(const {name,kind,caption,wrong,image,box} of crops){
    const style=kind==='tag'?'tag':'blue',from=kind==='tag'?list('tags'):blue('zh-TW');
    const em=box.w*(kind==='tag'?name.includes('feather')?.0791:.1418:.0526);
    const [own,other]=[caption,wrong].map(text=>id(kind+'s',text));
    const read=(first,second,lead)=>[{id:first,score:0},{id:second,score:-lead},...from.filter(x=>x.id!==first && x.id!==second).map(x=>({id:x.id,score:-20}))];
    for(const dy of [-2,0,2])for(const dx of [-2,0,2]){
      const at=`${name} ${dx},${dy}`,moved={...box,x:3+dx,y:3+dy,em};
      const drawn=draw.rank(image,moved,'zh-TW',style,from);
      // The reader ranks the look-alike first, close or not.
      for(const lead of [.1,1,3.9])assert.notEqual(draw.settle(read(other,own,lead),drawn,''),other,at);
      // The first glyph alone tells 電 from 蟲 on the blurred bar of baha-20.
      if(name.startsWith('private') || name==='baha-20 電 skill')continue;
      assert.equal(drawn[0].id,own,at);
      // Nearly centred, 蟲 on the blurred plaque of baha-22 leads too little.
      if(!dx && !dy && name!=='baha-22 蟲 tag')assert.equal(draw.settle(read(own,other,3),drawn,''),own,at);
    }
  }
});

// 315 px team cards: a blue Water and an orange Water bar of baha-23, whose
// first glyph is 8 px high, and a blue Ice bar of baha-12.
test('type effects 8 pixels high are read when clear, and never wrongly',()=>{
  for(const [i,crop] of require('./gear-glyph-crops.json').entries()){
    const image={width:crop.width,height:crop.height,data:zlib.inflateSync(Buffer.from(crop.rgba,'base64'))};
    const text=['水屬性拍組招式威力提升2％','水屬性拍組招式威力提升3％','冰屬性招式威力提升2％'][i];
    const own=id('skills',text),other=id('skills',(i<2?'冰':'水')+text.slice(1)),style=i===1?'orange':'blue';
    const from=i===1?orange('zh-TW'):blue('zh-TW');
    const drawn=draw.rank(image,{x:0,y:0,w:crop.width,h:crop.height,em:crop.width*.0526},'zh-TW',style,from);
    const read=(first,second,lead)=>[{id:first,score:0},{id:second,score:-lead},...from.filter(x=>x.id!==first && x.id!==second).map(x=>({id:x.id,score:-20}))];
    // Only the orange bar is clear, even where the reader names the other type.
    for(const lead of [.1,1])assert.equal(draw.settle(read(other,own,lead),drawn,''),i===1?own:'',text+' '+lead);
    assert.equal(draw.settle(read(own,other,1),drawn,''),i===1?own:'',text);
  }
});

test('a tag in one language is not taken for a tag in another',()=>{
  const from=list('tags','ja'),tied=from.map(x=>({id:x.id,score:0}));
  for(const {id:own,text} of list('tags')){
    const {image,box}=field(240,52,INK.tag[0]),em=240*.1418;
    letter(image,box,'zh-TW',text,em,INK.tag[1]);
    assert.equal(draw.settle(tied,draw.rank(image,{...box,em},'ja','tag',from),''),'',text);
  }
});

test('a tag shrunk to 5 pixels and enlarged again is not taken for another',()=>{
  const from=list('tags'),tied=from.map(x=>({id:x.id,score:0}));
  for(const text of ['草','電','惡']){
    const {image,box}=field(34,8,INK.tag[0]),own=id('tags',text);
    letter(image,box,'zh-TW',text,34*.1418,INK.tag[1]);
    const width=2*image.width,height=2*image.height,data=new Uint8ClampedArray(4*width*height);
    for(let y=0;y<height;y++)for(let x=0;x<width;x++){
      const u=Math.max(0,x/2-.25),v=Math.max(0,y/2-.25),a=Math.floor(u),b=Math.floor(v),f=u-a,g=v-b;
      const at=(i,j)=>image.data[4*(Math.min(image.height-1,b+j)*image.width+Math.min(image.width-1,a+i))];
      data[4*(y*width+x)]=(1-g)*((1-f)*at(0,0)+f*at(1,0))+g*((1-f)*at(0,1)+f*at(1,1));
    }
    const drawn=draw.rank({width,height,data},{x:6,y:6,w:68,h:16,em:68*.1418},'zh-TW','tag',from);
    assert.notEqual(drawn[0].id,own,text);
    assert.equal(draw.settle(tied,drawn,''),'',text);
  }
});

test('the reader and the drawing settle a caption together',()=>{
  const reading=lead=>[{id:'a',score:0},{id:'b',score:-lead},{id:'c',score:-9}];
  // Two fits, the first with the given lead over the second at a width of 1.
  const fits=(fit,clear,[first,second]=['a','b'],width=1,least=.8)=>
    Object.assign([{id:first,fit},{id:second,fit:Math.sqrt(Math.max(0,1-(1-fit*fit)*Math.exp(clear/width)))},{id:'c',fit:.1}],{width,least});
  const settle=(lead,drawn,...known)=>draw.settle(reading(lead),drawn,...known.length?known:['']);
  // The same first caption: the two leads count together, from a fit of .6.
  for(const width of [20,200]){
    const same=(fit,clear)=>fits(fit,clear,['a','b'],width);
    assert.equal(settle(1,same(.6001,3.01)),'a');
    assert.equal(settle(1,same(.6001,2.99)),'');
    assert.equal(settle(3,same(.6001,1.01)),'a');
    assert.equal(settle(3,same(.6001,.99)),'');
    assert.equal(settle(3,same(.5999,5)),'');
  }
  // A first the reader itself lost much on needs a drawing that fits better.
  for(const [loss,fit,expected] of [[4,.6001,'a'],[4.01,.8499,''],[4.01,.8501,'a']]){
    const drawn=fits(fit,4,['a','b'],20,1);
    assert.equal(draw.settle(Object.assign(reading(1),{fit:loss}),drawn,''),expected,loss+' '+fit);
  }
  // Another caption than the reader's first: a good, clear drawing that the
  // reader ranks less than 4 behind.
  for(const width of [20,200])for(const least of [.8,.9]){
    const other=(fit,clear)=>fits(fit,clear,['b','a'],width,least);
    assert.equal(settle(3.99,other(least+.001,5.01)),'b');
    assert.equal(settle(4,other(least+.001,5.01)),'');
    assert.equal(settle(1,other(least-.001,5.01)),'');
    assert.equal(settle(1,other(least+.001,4.99)),'');
  }
  // A caption the reader is sure of, or a stored pattern gave, is kept
  // unless a fair drawing clearly prefers another, whatever its width.
  for(const width of [1,20])for(const known of [['a'],['','a']]){
    const other=(fit,clear)=>fits(fit,clear*width,['b','a'],width,1);
    assert.equal(settle(5,fits(.9,.2),...known),'a');
    assert.equal(settle(5,other(.6999,.2),...known),'a');
    assert.equal(settle(5,other(.7001,.039),...known),'a');
    assert.equal(settle(5,other(.7001,.041),...known),'');
  }
  // One missing from the drawings is not kept either.
  assert.equal(settle(5,fits(.75,.01,['b','a']),'','z'),'');
  // The drawing does not replace a caption the reader is sure of.
  assert.equal(settle(1,fits(.9,20,['b','a'],20),'a'),'');
  // The reader wins over a pattern.
  assert.equal(settle(5,fits(.9,.02),'a','b'),'a');
});

test('a drawing tells the width in sight and the fit it needs',()=>{
  const tag=written('tag','ja','カントー'),small=written('tag','zh-TW','水',{w:71,h:17});
  assert.ok(Math.abs(tag.width-4*16)<1e-9 && Math.abs(small.width-71*.1418)<1e-9);
  assert.equal(tag.least,.95);
  const text='天氣場地領域變化時寶可夢／拍組招式傷害↓2％',long=written('blue','zh-TW',text);
  // Of a caption longer than its bar only the part in sight counts.
  assert.ok(Math.abs(long.width-16*.985/.0526)<1e-6);
  assert.deepEqual([long,written('violet','zh-TW',text),written('orange','zh-TW','物理招式威力提升3％')].map(r=>r.least),[.8,.8,.8]);
});

test('a field without lettering fits nothing',()=>{
  const {image,box}=field(240,52,[255,255,255]);
  const ranked=draw.rank(image,{...box,em:34},'zh-TW','tag',list('tags'));
  assert.ok(ranked.every(r=>r.fit<.01));
  assert.equal(draw.settle(list('tags').map((x,i)=>({id:x.id,score:-i})),ranked,''),'');
});
