const test=require('node:test');
const assert=require('node:assert/strict');
const zlib=require('node:zlib');
const draw=require('../gear-draw');
const letter=require('./gear-lettering');
const names=require('../data/skill-gear-names.json');
const {STATS}=require('../gear-rec');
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
function written(style,lang,text,{w=style==='tag'?240:440,h=style==='tag'?52:40,em=w*(style==='tag'?.1418:.0526),shift=0,from=style==='tag'?list('tags',lang):style==='orange'?orange(lang):blue(lang)}={}){
  const [paper,ink]=INK[style],{image,box}=field(w,h,paper);
  letter(image,box,lang,text,em,ink,shift);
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
  // The start in sight: the tier is cut off.
  let [first,second]=run(long,.0526,over=>over);
  assert.deepEqual([first,second].map(r=>r.id.slice(0,6)),Array(2).fill(own.slice(0,6)));
  assert.ok(lead(first.fit,second.fit)<.02);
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
      assert.equal(draw.settle(read(own,other,3),drawn,''),own,at);
    }
  }
});

// 315 px team cards: a blue Water and an orange Water bar of baha-23, whose
// first glyph is 8 px high, and a blue Ice bar of baha-12.
test('type effects 8 pixels high stay open when the reader is unsure or errs',()=>{
  for(const [i,crop] of require('./gear-glyph-crops.json').entries()){
    const image={width:crop.width,height:crop.height,data:zlib.inflateSync(Buffer.from(crop.rgba,'base64'))};
    const text=['水屬性拍組招式威力提升2％','水屬性拍組招式威力提升3％','冰屬性招式威力提升2％'][i];
    const own=id('skills',text),other=id('skills',(i<2?'冰':'水')+text.slice(1)),style=i===1?'orange':'blue';
    const from=i===1?orange('zh-TW'):blue('zh-TW');
    const drawn=draw.rank(image,{x:0,y:0,w:crop.width,h:crop.height,em:crop.width*.0526},'zh-TW',style,from);
    const read=(first,second,lead)=>[{id:first,score:0},{id:second,score:-lead},...from.filter(x=>x.id!==first && x.id!==second).map(x=>({id:x.id,score:-20}))];
    for(const lead of [.1,1])assert.equal(draw.settle(read(other,own,lead),drawn,''),'',text+' '+lead);
    // The orange bar is clear enough when the reader leads the same way.
    assert.equal(draw.settle(read(own,other,1),drawn,''),i===1?own:'',text);
  }
});

test('the reader and the drawing settle a caption together',()=>{
  const reading=lead=>[{id:'a',score:0},{id:'b',score:-lead},{id:'c',score:-9}];
  // Two fits with the given lead.
  const fits=(fit,clear,[first,second]=['a','b'])=>[{id:first,fit},{id:second,fit:Math.sqrt(1-(1-fit*fit)*Math.exp(clear))},{id:'c',fit:.1}];
  const settle=(lead,drawn,...known)=>draw.settle(reading(lead),drawn,...known.length?known:['']);
  // The same first caption: the two leads count together, from a fit of .6.
  assert.equal(settle(1,fits(.6001,.051)),'a');
  assert.equal(settle(1,fits(.6001,.049)),'');
  assert.equal(settle(3,fits(.6001,.017)),'a');
  assert.equal(settle(3,fits(.6001,.016)),'');
  assert.equal(settle(3,fits(.5999,.3)),'');
  // Another caption than the reader's first: a good, clear drawing that the
  // reader ranks less than 4 behind.
  assert.equal(settle(3.99,fits(.8001,.101,['b','a'])),'b');
  assert.equal(settle(4,fits(.8001,.101,['b','a'])),'');
  assert.equal(settle(1,fits(.7999,.101,['b','a'])),'');
  assert.equal(settle(1,fits(.8001,.099,['b','a'])),'');
  // A caption the reader is sure of, or a stored pattern gave, is kept
  // unless a fair drawing clearly prefers another.
  for(const known of [['a'],['','a']]){
    assert.equal(settle(5,fits(.9,.2),...known),'a');
    assert.equal(settle(5,fits(.6999,.2,['b','a']),...known),'a');
    assert.equal(settle(5,fits(.7001,.049,['b','a']),...known),'a');
    assert.equal(settle(5,fits(.7001,.051,['b','a']),...known),'');
  }
  // The reader wins over a pattern.
  assert.equal(settle(5,fits(.9,.02),'a','b'),'a');
});

test('a field without lettering fits nothing',()=>{
  const {image,box}=field(240,52,[255,255,255]);
  const ranked=draw.rank(image,{...box,em:34},'zh-TW','tag',list('tags'));
  assert.ok(ranked.every(r=>r.fit<.01));
  assert.equal(draw.settle(list('tags').map((x,i)=>({id:x.id,score:-i})),ranked,''),'');
});
