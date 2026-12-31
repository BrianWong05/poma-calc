const test=require('node:test');
const assert=require('node:assert/strict');
const rec=require('../src/gear/gear-rec');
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
test('on a small bar or plaque a caption that fits less well needs a longer lead',async()=>{
  const settle=(kind,fit,lead,h)=>rec.settle(rec.wary(Object.assign([{id:'a',score:0},{id:'b',score:-lead}],{fit}),{h},kind));
  // Under 15 pixels the lead grows with the misfit, up to 21 it is 6.
  for(const [kind,fit,lead,h] of [['tag',2.1,8.5,14],['tag',2.1,6,15],['skill',1.1,6.7,14],['skill',1.1,6,15]]){
    assert.equal(settle(kind,fit,lead,h),'a');
    assert.equal(settle(kind,fit,lead-.2,h),'');
    assert.equal(settle(kind,fit,4,22),'a');
  }
  // A caption that fits well, and other fields, keep the usual lead.
  for(const [kind,fit] of [['tag',2],['skill',1],['value',9]])assert.equal(settle(kind,fit,4,12),'a');
  assert.ok(Math.abs(setup('zh-TW')('合眾','tag').fit)<.01);
  // Re-reads of the same small bar do not settle it either.
  const row=Object.assign([{id:'a',score:0},{id:'b',score:-5}],{fit:2.2});
  const resolve=(kind,h)=>rec.resolve(async()=>()=>Object.assign([...row],{fit:row.fit}),{height:99},{x:0,y:9,w:60,h},'zh-TW',kind,undefined,{id:'a'});
  assert.equal((await resolve('skill',18)).id,'');
  assert.equal((await resolve('tag',18)).id,'');
  assert.equal((await resolve('skill',22)).id,'a');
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
test('the order of a slot\'s stats fills the types left open',()=>{
  assert.deepEqual(rec.types('手繩',['h','','']),['h','a','d']);
  assert.deepEqual(rec.types('領巾',['s','']),['s','r']);
  assert.deepEqual(rec.types('領巾',['','s']),['h','s']);
  assert.deepEqual(rec.types('手繩',['']),['a']);
  // Two stats can start with HP or not, and a pin has five pairs to pick from.
  assert.deepEqual(rec.types('手繩',['','']),['','']);
  assert.deepEqual(rec.types('胸針',['','']),['h','']);
  // A pin always starts with HP, and Speed comes last.
  assert.deepEqual(rec.types('胸針',['','r','']),['h','r','v']);
  assert.deepEqual(rec.types('胸針',['','','d']),['h','a','d']);
  assert.deepEqual(rec.types('胸針',['','','r']),['h','','r']);
  assert.deepEqual(rec.types('胸針',['h','v','a']),['','','']);
  assert.deepEqual(rec.types('胸針',['v']),['']);
  // One stat out of order was misread, and it is not known which.
  assert.deepEqual(rec.types('手繩',['h','s','']),['','','']);
  assert.deepEqual(rec.types('手繩',['d']),['']);
  // Only the main stat of these slots rolls 40 or more.
  assert.deepEqual(rec.types('領巾',['',''],['80','30']),['s','r']);
  assert.deepEqual(rec.types('領巾',['',''],['30','80']),['h','s']);
  assert.deepEqual(rec.types('手繩',['',''],['','20']),['a','d']);
  assert.deepEqual(rec.types('手繩',['h',''],['30','20']),['','']);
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

test('the rows of a gear settle its slot and stats together',()=>{
  // The reader's ranking of a row's name and value: pairs of id and distance
  // from the first.
  const rank=(...pairs)=>pairs.map(([id,gap])=>({id,score:-gap}));
  const row=(name,...value)=>({names:typeof name==='string'?rank([name,0],...[...'hadsrv'].filter(c=>c!==name).map(c=>[c,20])):name,candidates:rank(...value)});
  const read=(rows,complete)=>{const {slot,types}=rec.statRows(rows,complete);return [slot,types.join()];};
  const hp=row('h',['40',0],['20',.2]);
  // 40 fits a pin, 20 the other two slots: another row separates them.
  assert.deepEqual(read([hp]),['','h']);
  assert.deepEqual(read([hp,row('a',['15',0],['60',.3])]),['','h,a']);
  assert.deepEqual(read([hp,row('a',['60',0],['15',9])]),['手繩','h,a']);
  assert.deepEqual(read([hp,row('a',['15',0],['60',9])]),['胸針','h,a']);
  assert.deepEqual(read([row('h',['40',0],['20',4])]),['胸針','h']);
  assert.deepEqual(read([row('h',['40',0],['20',3.9])]),['','h']);
  assert.deepEqual(read([row('h',['20',0],['40',5])]),['','h']);
  // Attack of 15 fits only a pin, which always shows HP: no slot without it.
  assert.deepEqual(read([row('a',['15',0],['60',9])]),['','a']);
  // When the other rows are known to be empty, a slot whose main stat is
  // missing is not a rival: Attack alone is a bracelet's, HP alone a pin's.
  assert.deepEqual(read([row('a',['75',0],['15',3.9])]),['','a']);
  assert.deepEqual(read([row('a',['75',0],['15',3.9])],true),['手繩','a']);
  assert.deepEqual(read([row('h',['75',0],['15',3.9])],true),['胸針','h']);
  // The slot left must still fit the reading; the name alone is kept.
  assert.deepEqual(read([row('a',['15',0],['75',9])],true),['','a']);
  // A close name is settled by the value, the order and the other rows.
  const names=(first,second,gap)=>rank([first,0],[second,gap],...[...'hadsrv'].filter(c=>c!==first && c!==second).map(c=>[c,20]));
  assert.deepEqual(read([row('h',['20',0],['90',9]),row(names('s','a',.5),['75',0],['15',9]),row('d',['25',0],['75',9])]),['手繩','h,a,d']);
  assert.deepEqual(read([row('h',['85',0],['25',9]),row('s',['15',0],['75',9]),row(names('d','r',.5),['20',0],['10',9])]),['胸針','h,s,r']);
  // A pin can follow HP with either of these.
  assert.deepEqual(read([row('h',['85',0],['25',9]),row(names('d','r',.5),['20',0],['10',9])]),['胸針','h,']);
  // A name up to 4 behind can be corrected by the other rows.
  const three=gap=>read([row('h',['20',0],['90',20]),row(names('s','a',gap),['75',0],['15',20]),row('d',['25',0],['75',20])]);
  assert.deepEqual(three(3.9),['手繩','h,a,d']);
  assert.deepEqual(three(4),['','h,s,d']);
  // Two rows in doubt do not settle each other: a bracelet's Attack and
  // Defense against a bandanna's Sp. Atk and Sp. Def.
  const two=gap=>read([row(names('a','s',gap),['60',0],['10',20]),row(names('d','r',gap),['20',0],['80',20])],true);
  assert.deepEqual(two(3.9),['',',']);
  assert.deepEqual(two(4),['手繩','a,d']);
  // Nor do two rows that each contradict the only slot left by 3.
  assert.deepEqual(read([row(names('a','h',3),['20',0]),row(names('h','a',3),['75',0])]),['',',']);
  // A slot that fits one row 5 or 6.5 worse but the other 3 better is still
  // less than 4 behind.
  const pin=gap=>read([row('h',['20',0],['90',gap]),row(names('v','a',3),['15',0],['75',0])]);
  assert.deepEqual([pin(5),pin(6.5),pin(7.1)],[['','h,'],['','h,'],['手繩','h,a']]);
  // The value the slot can roll may come third, and real scores do not start
  // at 0.
  assert.deepEqual(read([row('h',['95',0],['90',1],['20',2]),row('a',['75',0],['15',9])]),['手繩','h,a']);
  const lower=({names,candidates})=>({names:names.map(r=>({...r,score:r.score-7})),candidates:candidates.map(r=>({...r,score:r.score-7}))});
  assert.deepEqual(read([row('h',['20',0],['90',9]),row('a',['75',0],['15',9])].map(lower),true),['手繩','h,a']);
  // No row is read, or two rows show one stat: only sure names are kept.
  assert.deepEqual(read([]),['','']);
  assert.deepEqual(read([row('h',['85',0],['25',9]),row('h',['85',0],['25',9])]),['','h,h']);
  assert.deepEqual(read([row('h',['85',0],['25',9]),row(names('h','d',.5),['85',0],['25',9])]),['','h,']);
});

test('the page fetches the model only when it is needed, the offline file has it built in',()=>{
  const fs=require('node:fs'),path=require('node:path'),{execFileSync}=require('node:child_process');
  const root=path.join(__dirname,'..'),page=fs.readFileSync(path.join(root,'gear-scan.html'),'utf8');
  assert.doesNotMatch(page,/<script src="data\/gear-rec-/);
  const offline=execFileSync(process.execPath,[path.join(root,'scripts/build-gear-scan.cjs')],{encoding:'utf8',maxBuffer:64e6});
  assert.ok(offline.includes('const gearRecRuntime=') && offline.includes('const gearRecModel='));
  assert.ok(!offline.includes('<script src='));
});
