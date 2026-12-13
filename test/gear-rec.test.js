const test=require('node:test');
const assert=require('node:assert/strict');
const rec=require('../gear-rec');
const names=require('../data/skill-gear-names.json');
// A stand-in recogniser: one confident frame per visible glyph, blanks between.
function setup(lang){
  const vocab=['',...new Set(Object.values({...names.skills,...names.tags}).flatMap(x=>[...x[lang]])),'+',...'0123456789',' '];
  const reader=rec.reader(vocab,names);
  return (text,kind,ids)=>{
    const glyphs=[...text].filter(c=>c.trim()),T=2*glyphs.length,probs=new Float32Array(T*vocab.length).fill(.001/vocab.length);
    glyphs.forEach((c,i)=>{
      probs[2*i*vocab.length+vocab.indexOf(c)]=.999;
      probs[(2*i+1)*vocab.length]=.999;
    });
    return reader.rank(probs,T,lang,kind,ids);
  };
}
const tier=best=>Object.keys(names.skills).filter(id=>names.skills[id].isBest===best);
test('every caption of the three languages settles on its own entry',()=>{
  for(const lang of ['zh-TW','ja','en']){
    const read=setup(lang);
    for(const [id,x] of Object.entries(names.skills))assert.equal(rec.settle(read(x[lang],'skill',tier(x.isBest))),id,x[lang]);
    for(const [id,x] of Object.entries(names.tags))assert.equal(rec.settle(read(x[lang],'tag')),id,x[lang]);
  }
});
test('forms of one glyph in other scripts count as the same character',()=>{
  assert.equal(rec.fold('天气场地领域变化时'),rec.fold('天氣場地領域變化時'));
  assert.equal(rec.fold('Ｂ技ダメージ軽減２％'),rec.fold('B技ダメージ輕減2%'));
  assert.equal(rec.fold('S-Moves ↑ 3%'),'s-moves↑3%');
});
test('a clipped orange caption settles and a clipped blue one keeps its tiers open',()=>{
  const read=setup('en');
  const orange=read('Opp Interference or Status Cond: Mov','skill',tier(true));
  assert.equal(orange.clipped,true);
  assert.equal(rec.settle(orange),'30011403');
  const blue=read('Opp Interference or Status Cond: Mov','skill',tier(false));
  assert.equal(rec.settle(blue),'');
  assert.deepEqual(rec.near(blue).sort(),['30011401','30011402']);
});
test('a scrolled caption that still shows its percentage settles',()=>{
  const ranked=setup('en')('nt or Status Cond: S-Moves ↑ 2%','skill',tier(false));
  assert.equal(ranked.clipped,true);
  assert.equal(rec.settle(ranked),'30021402');
});
test('a caption that fits is not taken for part of a longer one',()=>{
  const read=setup('zh-TW');
  const ranked=read('物理招式威力提升3％','skill',tier(true));
  assert.equal(ranked.clipped,false);
  assert.equal(rec.settle(ranked),'30010103');
  assert.equal(rec.settle(setup('en')('Battle Facility','tag')),'20030016');
  assert.equal(rec.settle(read('設施的強者','tag')),'20030016');
});
test('a lone digit decides a tier only when the caption is whole',()=>{
  const ranked=[{id:'30010102',score:-1},{id:'30010101',score:-7}];
  ranked.tiers=true;
  assert.equal(rec.settle(ranked),'30010102');
  ranked.clipped=true;
  assert.equal(rec.settle(ranked),'');
  ranked[1].score=-9;
  assert.equal(rec.settle(ranked),'30010102');
  assert.equal(rec.settle([{id:'a',score:-1},{id:'b',score:-4}]),'');
});
test('values are read whole, with or without the plus sign',()=>{
  assert.equal(rec.settle(setup('zh-TW')('+15','value')),'15');
  assert.equal(rec.settle(setup('en')('100','value')),'100');
});
test('each slot limits a stat to the values it can roll',()=>{
  assert.deepEqual(rec.values('手繩','a'),['40','45','50','55','60','65','70','75','80']);
  assert.deepEqual(rec.values('領巾','r'),['10','15','20','25','30']);
  assert.deepEqual(rec.values('胸針','v'),['10','15','20','25','30']);
  assert.equal(rec.values('胸針','h').at(-1),'100');
  // A stat the slot never shows, or an unread slot or stat, sets no limit.
  for(const [slot,type] of [['手繩','s'],['','a'],['胸針','']])assert.ok(!rec.values(slot,type));
});
test('crops are scaled to 48 rows of BGR planes in the range -1 to 1',()=>{
  const image={width:40,height:20,data:new Uint8ClampedArray(40*20*4)};
  for(let i=0;i<800;i++)image.data.set([255,0,51,255],4*i);
  const {data,width}=rec.input(image,{x:10,y:5,w:20,h:10});
  // The margin of 2 pixels gives a 24 by 14 crop.
  assert.equal(width,82);
  assert.equal(data.length,3*48*82);
  assert.ok(Math.abs(data[0]+.6)<1e-6 && data[48*82]===-1 && data[2*48*82]===1);
  assert.equal(rec.input(image,{x:0,y:0,w:40,h:20}).width,96);
});
