const test=require('node:test');
const assert=require('node:assert/strict');
const rec=require('../gear-rec');
const names=require('../data/skill-gear-names.json');
const statNames={'zh-TW':['HP','攻擊','防禦','特攻','特防','速度'],ja:['HP','こうげき','ぼうぎょ','とくこう','とくぼう','すばやさ'],
  en:['HP','Attack','Defense','Sp. Atk','Sp. Def','Speed']};
// A stand-in recogniser: one confident frame per visible glyph, blanks between.
function setup(lang){
  const vocab=['',...new Set([...Object.values({...names.skills,...names.tags}).map(x=>x[lang]),...statNames[lang]].flatMap(x=>[...x])),'+',...'0123456789',' '];
  const reader=rec.reader(vocab,names);
  // margin adds blank frames at both ends, as around a caption that fits.
  return (text,kind,ids,margin=0)=>{
    const glyphs=[...text].filter(c=>c.trim()),T=2*(glyphs.length+margin),probs=new Float32Array(T*vocab.length).fill(.001/vocab.length);
    for(let t=0;t<T;t++)probs[t*vocab.length]=.999;
    glyphs.forEach((c,i)=>{
      const at=(margin+2*i)*vocab.length;
      probs[at]=.001/vocab.length;
      probs[at+vocab.indexOf(c)]=.999;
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
test('a skill caption must fit the bar, not only lead',async()=>{
  // Every frame shows some other character, as on a bar too small to read;
  // blur sets how much of each frame is still left to the caption's glyphs.
  const text='水屬性招式威力提升2％',glyphs=[...text],id=Object.keys(names.skills).find(k=>names.skills[k]['zh-TW']===text);
  const vocab=['',...new Set(Object.values(names.skills).flatMap(x=>[...x['zh-TW']])),'?'];
  const reader=rec.reader(vocab,names),T=2*glyphs.length;
  const rank=(share,kind='skill')=>{
    const probs=new Float32Array(T*vocab.length);
    for(let t=0;t<T;t++){
      const at=t*vocab.length;
      if(t%2)probs[at]=1;
      else{probs[at+vocab.indexOf(glyphs[t/2])]=share;probs[at+vocab.indexOf('?')]=1-share;}
    }
    return reader.rank(probs,T,'zh-TW',kind);
  };
  const clear=rank(Math.exp(-2.4)),faint=rank(Math.exp(-2.6));
  for(const ranked of [clear,faint]){
    assert.equal(ranked[0].id,id);
    assert.ok(ranked[0].score-ranked[1].score>=4);
  }
  assert.equal(rec.settle(clear),id);
  assert.equal(rec.settle(faint),'');
  // A re-read of the same bar must not settle it either.
  const again=await rec.resolve(async()=>()=>faint,{height:99},{x:0,y:9,w:90,h:14},'zh-TW','skill',undefined,{id});
  assert.equal(again.id,'');
});
test('a skill caption that fits less well needs a longer lead',()=>{
  // Each glyph is read at the given cost; the digit leads the next tier by lead.
  const text='水屬性招式威力提升2％',glyphs=[...text],id=Object.keys(names.skills).find(k=>names.skills[k]['zh-TW']===text);
  const vocab=['',...new Set(Object.values(names.skills).flatMap(x=>[...x['zh-TW']])),'?'];
  const reader=rec.reader(vocab,names),T=2*glyphs.length;
  const settle=(cost,lead)=>{
    const probs=new Float32Array(T*vocab.length);
    for(let t=0;t<T;t++){
      const at=t*vocab.length;
      if(t%2){probs[at]=1;continue;}
      const glyph=glyphs[t/2],share=Math.exp(-cost),next=glyph==='2'?Math.exp(-cost-lead):0;
      probs[at+vocab.indexOf(glyph)]=share;
      if(next)probs[at+vocab.indexOf('3')]=next;
      probs[at+vocab.indexOf('?')]=1-share-next;
    }
    return rec.settle(reader.rank(probs,T,'zh-TW','skill'));
  };
  assert.equal(settle(.9,5),id);
  assert.equal(settle(1.5,8),'');
  assert.equal(settle(1.5,10),id);
});
test('a badly fitting tag on a small plaque needs a longer lead',async()=>{
  const settle=(fit,lead,h)=>{
    const ranked=[{id:'a',score:0},{id:'b',score:-lead}];
    ranked.fit=fit;
    return rec.settle(ranked,h && {h});
  };
  assert.equal(settle(2.1,8.3,14),'');
  assert.equal(settle(2.1,8.5,14),'a');
  assert.equal(settle(2,4,14),'a');
  // Larger plaques and other fields keep the usual lead.
  assert.equal(settle(6,4,15),'a');
  assert.equal(settle(6,4),'a');
  const ranked=setup('zh-TW')('合眾','tag');
  assert.ok(Math.abs(ranked.fit)<.01);
  for(const [kind,id] of [['tag',''],['value','a']]){
    const row=[{id:'a',score:0},{id:'b',score:-5}];
    row.fit=3;
    assert.equal((await rec.resolve(async()=>()=>row,{height:99},{x:0,y:9,w:60,h:12},'zh-TW',kind)).id,id);
  }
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
test('stat names of the detail dialog settle in the three languages',()=>{
  for(const lang in statNames)statNames[lang].forEach((name,i)=>assert.equal(rec.settle(setup(lang)(name,'stat')),'hadsrv'[i],name));
});
test('complete stats tell the slot',()=>{
  const stats=text=>text.split(' ').map(x=>({type:x[0],value:x.slice(1)}));
  assert.equal(rec.slot(stats('h20 a75')),'手繩');
  assert.equal(rec.slot(stats('a50')),'手繩');
  assert.equal(rec.slot(stats('h15 s55 r25')),'領巾');
  assert.equal(rec.slot(stats('h70 a20')),'胸針');
  assert.equal(rec.slot(stats('h85 s20 v30')),'胸針');
  // No main stat, a value the slot cannot roll, or an unread row: no slot.
  for(const text of ['h20','a15','h20 a75 s40','h70 a45','h20 a75 d'])assert.equal(rec.slot(stats(text)),'',text);
  assert.equal(rec.slot([{type:'',value:'75'},{type:'h',value:'20'}]),'');
});
test('only an effect that reaches an end of its bar can be cut off',()=>{
  const read=setup('zh-TW'),part='屬性招式威力提升3％';
  assert.equal(read(part,'skill',tier(false)).clipped,true);
  assert.equal(read(part,'skill',tier(false),3).clipped,true);
  assert.equal(read(part,'skill',tier(false),4).clipped,false);
  // Tags are shortened in place, so a centred one can still be partial.
  const foe=Object.keys(names.tags).find(id=>names.tags[id].en==='Battle Facility Foe');
  assert.equal(rec.settle(setup('en')('Battle Facility','tag',undefined,4)),foe);
});
test('the stat order of a bracelet or bandanna fills the types left open',()=>{
  assert.deepEqual(rec.types('手繩',['h','','']),['h','a','d']);
  assert.deepEqual(rec.types('領巾',['s','']),['s','r']);
  assert.deepEqual(rec.types('領巾',['','s']),['h','s']);
  assert.deepEqual(rec.types('手繩',['']),['a']);
  // Two stats can start with HP or not, and a pin has no fixed order.
  assert.deepEqual(rec.types('手繩',['','']),['','']);
  assert.deepEqual(rec.types('胸針',['h','']),['h','']);
  // One stat out of order was misread, and it is not known which.
  assert.deepEqual(rec.types('手繩',['h','s','']),['','','']);
  assert.deepEqual(rec.types('手繩',['d']),['']);
  assert.deepEqual(rec.types('',['h','']),['h','']);
});
test('one glyph more than the runner-up settles on a small lead',()=>{
  const read=setup('ja'),id=text=>Object.keys(names.skills).find(id=>names.skills[id].ja===text);
  const pair=[id('物理Ｂ技威力上昇1％'),id('物理技威力上昇1％')];
  const ranked=read('物理Ｂ技威力上昇1％','skill',pair);
  assert.deepEqual(ranked.map(r=>r.id),pair);
  assert.equal(ranked.extra,true);
  ranked[1].score=ranked[0].score-2;
  assert.equal(rec.settle(ranked),pair[0]);
  ranked[1].score=ranked[0].score-1;
  assert.equal(rec.settle(ranked),'');
  // The shorter caption in front needs the usual lead.
  const short=read('物理技威力上昇1％','skill',pair);
  assert.deepEqual(short.map(r=>r.id),[pair[1],pair[0]]);
  assert.equal(short.extra,false);
  short[1].score=short[0].score-2;
  assert.equal(rec.settle(short),'');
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

async function retryCase({kind='skill',pattern={id:'a',score:1},y=10,h=15,
  gaps={},flag,expected='',calls=['base']}={}){
  const image={width:100,height:100},box={x:5,y,w:80,h},seen=[];
  const read=async(source,area,variant)=>{
    assert.equal(source,image);
    const dy=area.y-y;
    assert.deepEqual(area,{...box,y:y+dy});
    if(dy)assert.equal(variant,undefined);
    const key=dy?String(dy):variant||'base';
    seen.push(key);
    const gap=gaps[key]??1;
    const row=[{id:gap<0?'b':'a',score:Math.abs(gap)},{id:'other',score:0}];
    if(flag && key==='base')row[flag]=true;
    return ()=>row;
  };
  const result=await rec.resolve(read,image,box,'zh-TW',kind,null,pattern);
  assert.equal(result.id,expected);
  assert.equal(rec.near(result.ranked)[0],'a');
  assert.deepEqual(seen,calls);
}

test('ambiguous tags and skills without matching captions stay pending without retries',async()=>{
  await retryCase({kind:'tag',gaps:{base:.5,tight:6,contrast:6}});
  await retryCase({pattern:null,gaps:{base:2,tight:2,contrast:2,'-1':2,1:2}});
  await retryCase({pattern:{id:'b'}});
  for(const flag of ['tiers','clipped'])await retryCase({flag});
  for(const base of [0,.49])await retryCase({gaps:{base}});
  await retryCase({kind:'tag',gaps:{base:4},expected:'a'});
});

test('a tag retry needs every crop to rank it first, two to settle it and a plaque that fits',async()=>{
  const image={},box={x:5,y:10,w:80,h:15},first=[{id:'a',score:.1},{id:'b',score:0}];
  const run=async(gaps,{fits=()=>true,clipped}={})=>{
    const seen=[];
    const id=await rec.retryTag(async(source,area,variant)=>{
      assert.deepEqual([source,area],[image,box]);
      seen.push(variant);
      const gap=gaps[variant];
      const row=[{id:gap<0?'b':'a',score:Math.abs(gap)},{id:'other',score:0}];
      if(variant===clipped)row.clipped=true;
      return (lang,kind)=>{
        assert.deepEqual([lang,kind],['zh-TW','tag']);
        return row;
      };
    },image,box,first,fits);
    return [id,seen.join()];
  };
  assert.deepEqual(await run({tight:4,medium:4,contrast:.1}),['a','tight,medium,contrast']);
  assert.deepEqual(await run({tight:.1,medium:4,contrast:4}),['a','tight,medium,contrast']);
  // One crop alone has settled 電 on a real 龍.
  assert.deepEqual(await run({tight:4,medium:3.99,contrast:3.99}),['','tight,medium,contrast']);
  // As the crops do with 電 ahead of a real 蟲, agreement alone is not
  // enough; a crop that disagrees or sees the tag cut off ends the retry.
  assert.deepEqual(await run({tight:-6,medium:6,contrast:6}),['','tight']);
  assert.deepEqual(await run({tight:6,medium:6,contrast:6},{clipped:'medium'}),['','tight,medium']);
  // The plaque must fit the tag the crops settle.
  const asked=[];
  assert.deepEqual(await run({tight:6,medium:6,contrast:6},{fits:id=>{asked.push(id);return false;}}),['','tight,medium,contrast']);
  assert.deepEqual(asked,['a']);
  // A tag cut off in the first reading is not read again.
  const cut=Object.assign([...first],{clipped:true});
  assert.equal(await rec.retryTag(async()=>assert.fail('read'),image,box,cut,()=>true),'');
});

test('a close caption and tight crop alone cannot confirm a skill',async()=>{
  const calls=['base','tight','contrast'];
  await retryCase({gaps:{base:.5,tight:4,contrast:4},calls,expected:'a'});
  await retryCase({gaps:{tight:5,contrast:-5},calls});
  await retryCase({gaps:{tight:-5},calls:calls.slice(0,2)});
});

test('shifted skill crops require room on both sides, agreement and a total lead of four',async()=>{
  const variants=['base','tight','contrast'],calls=[...variants,'-1','1'];
  for(const limits of [{y:0},{y:85},{h:21}])await retryCase({...limits,calls:variants});
  await retryCase({y:1,h:20,gaps:{1:0.5,'-1':0.5},expected:'a',calls});
  await retryCase({y:84,gaps:{1:0.49,'-1':0.5},calls});
  await retryCase({gaps:{1:-2},calls});
});

test('tight and contrast OCR variants preserve source pixels',()=>{
  const image={width:80,height:40,data:new Uint8ClampedArray(80*40*4).fill(180)};
  const box={x:10,y:10,w:60,h:20};
  const base=rec.input(image,box);
  // Less margin leaves a taller caption, so a wider scaled crop.
  const medium=rec.input(image,box,'medium');
  assert.ok(rec.input(image,box,'tight').width>medium.width && medium.width>base.width);
  assert.ok(rec.input(image,box,'contrast').data[0]>base.data[0]);
  assert.ok(image.data.every(v=>v===180));
});

test('slot inference keeps close cross-slot readings open until another row separates them',()=>{
  const row=(type,a,b,gap)=>({type,candidates:[{id:a,score:0},{id:b,score:-gap}]});
  const hp=row('h','40','20',.2);
  assert.equal(rec.rankedSlot([hp]),'');
  assert.equal(rec.rankedSlot([hp,row('a','15','60',.3)]),'');
  assert.equal(rec.rankedSlot([hp,row('a','60','15',9)]),'手繩');
  assert.equal(rec.rankedSlot([hp,row('a','15','60',9)]),'胸針');
  assert.equal(rec.rankedSlot([row('h','40','20',4)]),'胸針');
  assert.equal(rec.rankedSlot([row('h','40','20',3.9)]),'');
  assert.equal(rec.rankedSlot([row('h','20','40',5)]),'');
  // Attack of 15 fits only a pin, which always shows HP: no slot without it.
  assert.equal(rec.rankedSlot([row('a','15','60',9)]),'');
  // A slot that fits only through a runner-up 4 or more behind is not chosen.
  const spAtk=gap=>({type:'s',candidates:[{id:'30',score:0},{id:'50',score:-gap},{id:'10',score:-12}]});
  assert.equal(rec.rankedSlot([spAtk(3.9)]),'領巾');
  assert.equal(rec.rankedSlot([spAtk(4)]),'');
  // When the other rows are known to be empty, a slot whose main stat is
  // missing is not a rival: Attack alone is a bracelet's, HP alone a pin's.
  assert.equal(rec.rankedSlot([row('a','75','15',3.9)]),'');
  assert.equal(rec.rankedSlot([row('a','75','15',3.9)],true),'手繩');
  assert.equal(rec.rankedSlot([row('h','75','15',3.9)],true),'胸針');
  // The slot left must still fit the reading.
  assert.equal(rec.rankedSlot([row('a','15','75',9)],true),'');
});

test('value retries need the same first reading, ahead of every number the slot rolls',async()=>{
  const pair=(id,gap,rival='15')=>[{id,score:0},{id:rival,score:-gap}];
  const run=(medium,contrast,rolls=['10','15','20'],first=pair('10',2))=>rec.retryValue(
    async(_,box,v)=>(lang,kind,ids)=>{
      // Each new crop is ranked among every value, not only the slot's.
      assert.deepEqual([kind,ids],['value',undefined]);
      return v==='medium'?medium:contrast;
    },{}, {},'zh-TW',first,rolls);
  assert.equal(await run(pair('10',2),pair('10',4)),'10');
  assert.equal(await run(pair('10',2),pair('10',3.99)),'');
  assert.equal(await run(pair('10',1.99),pair('10',4)),'');
  assert.equal(await run(pair('10',2),pair('15',6)),'');
  assert.equal(await run(pair('15',8),pair('10',5)),'');
  // A number the slot cannot roll does not count against the first
  // reading, but it must not come first either.
  const ahead=gap=>[{id:'10',score:0},{id:'100',score:-.1},{id:'15',score:-gap}];
  assert.equal(await run(ahead(2),ahead(4)),'10');
  assert.equal(await run(ahead(2),ahead(3.99)),'');
  assert.equal(await run(ahead(1.99),ahead(4)),'');
  assert.equal(await run(pair('100',3,'10'),ahead(4)),'');
  assert.equal(await run(ahead(2),pair('100',5,'10')),'');
  // The first reading must be a value the slot rolls, a little ahead.
  assert.equal(await run(null,null,['15','20']),'');
  assert.equal(await run(pair('10',2),pair('10',4),undefined,pair('10',.5)),'10');
  assert.equal(await run(null,null,undefined,pair('10',.49)),'');
});

test('a clipped feather tier requires a legible matching digit and a stable caption',async()=>{
  const id='30023202',other='30023203';
  // Two tiers of one skill, the first ahead by lead, the caption cut off.
  const pair=(lead,first=id)=>Object.assign([{id:first,score:0},{id:first===id?other:id,score:-lead}],{tiers:true,clipped:true});
  const run=({digit='2',score=-.1,next=-8,medium=pair(6),base=pair(6),h=57}={})=>rec.featherTier(
    async(_,box,v)=>(lang,kind,ids)=>{
      if(kind==='skill'){
        assert.equal(v,'medium');
        assert.deepEqual(ids,[id,other]);
        return medium;
      }
      assert.equal(kind,'digit');
      // The digit is the last glyph before the cut-off sign: the crop is
      // .63 of the bar's height wide, at the bar's right end.
      assert.deepEqual([box.x+box.w,box.w],[500,Math.round(h*.63)]);
      assert.equal(v,'tight');
      return [{id:digit,score},{id:'0',score:next}];
    },{},{x:37,w:463,h},base,names.skills,[id,other]);
  assert.equal(await run(),id);
  // A bar 24 px high is read, a smaller one is left pending.
  assert.equal(await run({h:24}),id);
  assert.equal(await run({h:23}),'');
  // Another digit, a faint one, or one not 4 ahead of the next digit.
  assert.equal(await run({digit:'3'}),'');
  assert.equal(await run({score:-2}),'');
  assert.equal(await run({score:0,next:-4}),id);
  assert.equal(await run({score:0,next:-3.9}),'');
  // Both readings of the caption must put the same skill 4 ahead.
  assert.equal(await run({base:pair(4)}),id);
  assert.equal(await run({base:pair(3.9)}),'');
  assert.equal(await run({medium:pair(4)}),id);
  assert.equal(await run({medium:pair(3.9)}),'');
  assert.equal(await run({medium:pair(6,other)}),'');
  // A whole caption, or one whose close rival is another skill, is not
  // settled by its last digit.
  assert.equal(await run({base:Object.assign(pair(6),{clipped:false})}),'');
  assert.equal(await run({base:Object.assign(pair(6),{tiers:false})}),'');
  assert.equal(rec.settle(setup('en')('3','digit')),'3');
});
