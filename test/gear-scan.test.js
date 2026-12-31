const test = require('node:test');
const assert = require('node:assert/strict');
const scan = require('../src/gear/gear-scan');
const bank = require('../data/gear-patterns.json');
const names = require('../data/skill-gear-names.json');

test('the script copy of the data the page loads matches the JSON files', () => {
  // Rebuild with: node scripts/build-gear-scan-data.cjs > data/gear-scan-data.js
  const window = {};
  new Function('window', require('node:fs').readFileSync(require('node:path').join(__dirname, '../data/gear-scan-data.js'), 'utf8'))(window);
  assert.deepEqual(window.gearScanData, [names, bank]);
});
test('all reference patterns map to localized gear entries', () => {
  for (const [lang, ref] of Object.entries(bank.languages)) {
    for (const field of ['skills','tags']) {
      for (const id of Object.keys(ref[field])) assert.ok(names[field][id][lang]);
    }
  }
});
test('a scrolling blue damage-reduction caption leaves the tier unresolved', () => {
  const ref = bank.languages['zh-TW'];
  const hash = ref.fragments['300327'][0];
  assert.deepEqual(scan.fragments({hash,orange:false},ref,names),['30032702','30032703']);
});
test('unrelated image does not create blank gear', () => {
  const image = {width:400,height:800,data:new Uint8ClampedArray(400*800*4)};
  assert.throws(()=>scan.read(image,bank,names),/未能定位/);
});
test('unknown dense Japanese tag is distinct from an absent third tag', () => {
  const ja = bank.languages.ja.tags;
  const hash = ja['20030011'].at(-1);
  const plaque = {white:2726, ink:1100, hash};
  assert.equal(scan.readTag(plaque, {}), '');
  assert.equal(scan.readTag(plaque, ja), '20030011');
  assert.equal(scan.readTag({white:0, plain:0, ink:1100, hash}, ja), null);
  assert.equal(scan.readTag({white:0, plain:2400, ink:1100, hash}, ja), '');
});
test('a single Dragon glyph cannot fall back to Electric when Dragon is missing', () => {
  const tags = bank.languages['zh-TW'].tags;
  const {20010015:dragon, ...others} = tags;
  const plaque = {white:3000,hash:dragon.at(-1)};
  assert.equal(scan.readTag(plaque,others),'');
  assert.equal(scan.readTag(plaque,tags),'20010015');
});
test('inventory list locates four complete rows and ignores a clipped fifth row', () => {
  const width=923,height=1100,data=new Uint8ClampedArray(width*height*4);
  for(const y of [30,272,514,756,998]){
    for(let x=235;x<879;x++)data.set([130,220,205,255],4*(y*width+x));
    for(let row=y+66;row<Math.min(height,y+106);row++)for(let x=431;x<873;x++)data.set([42,208,235,255],4*(row*width+x));
  }
  assert.deepEqual(scan.locate({width,height,data}),[30,272,514,756]);
});
// A skill gear card as the locator sees it: a mint edge above the tags,
// another 50 units below it, and a cyan effect bar 66 to 106 units down.
// Ink hides that part of the bar's rows between inkFrom and inkTo.
function mintCard({width,data},top,{inkFrom=0,inkTo=0,mint=[144,233,214],edges=[0,50]}={}){
  for(const edge of edges)for(let y=top+edge;y<top+edge+6;y++)for(let x=235;x<879;x++)data.set([...mint,255],4*(y*width+x));
  for(let y=top+66;y<top+106;y++)for(let x=431;x<873;x++)
    data.set(y>=top+inkFrom && y<top+inkTo?[40,60,120,255]:[42,208,235,255],4*(y*width+x));
}
test('a caption that covers one row of the effect bar does not move a card down to its second mint edge', () => {
  const width=923,height=700,image={width,height,data:new Uint8ClampedArray(width*height*4)};
  mintCard(image,40,{inkFrom:68,inkTo:80});
  mintCard(image,330);
  assert.deepEqual(scan.locate(image),[40,330]);
});
test('a mint-like row where a title bar begins is not a mint edge', () => {
  const width=923,height=700,image={width,height,data:new Uint8ClampedArray(width*height*4)};
  for(const top of [40,330]){
    for(let x=40;x<880;x++)image.data.set([151,201,208,255],4*((top-6)*width+x));
    mintCard(image,top);
  }
  assert.deepEqual(scan.locate(image),[40,330]);
});
test('a stray mint row below the edge does not hide the edge', () => {
  // On small screenshots the edge is one row thick and a second row can follow.
  const width=923,height=700,image={width,height,data:new Uint8ClampedArray(width*height*4)};
  for(const top of [40,330]){
    mintCard(image,top,{edges:[50]});
    for(const y of [top,top+5])for(let x=235;x<879;x++)image.data.set([144,233,214,255],4*(y*width+x));
  }
  assert.deepEqual(scan.locate(image),[40,330]);
});
test('a mint edge partly hidden by compression still locates its card', () => {
  for(const [share,tops] of [[.43,[40,330]],[.37,[]]]){
    const width=923,height=700,image={width,height,data:new Uint8ClampedArray(width*height*4)};
    for(const top of [40,330]){
      mintCard(image,top,{edges:[]});
      for(let y=top;y<top+6;y++)for(let x=235;x<235+width*share;x++)image.data.set([144,233,214,255],4*(y*width+x));
    }
    assert.deepEqual(scan.locate(image),tops,String(share));
  }
});
test('the lower mint edge alone does not make a card one row too low', () => {
  const width=923,height=700,image={width,height,data:new Uint8ClampedArray(width*height*4)};
  mintCard(image,40,{edges:[50]});
  mintCard(image,330);
  assert.deepEqual(scan.locate(image),[330]);
});
test('mint edges converted from a wide-gamut screenshot still locate their cards', () => {
  const width=923,height=700,image={width,height,data:new Uint8ClampedArray(width*height*4)};
  mintCard(image,40,{mint:[92,236,214]});
  mintCard(image,330,{mint:[92,236,214]});
  assert.deepEqual(scan.locate(image),[40,330]);
});
test('a plain gear among three title bars is not taken for a skill gear', () => {
  // Its mint edge is there, but no effect bar follows.
  const width=923,height=1400,image={width,height,data:new Uint8ClampedArray(width*height*4)};
  for(const top of [300,590,880]){
    for(let y=top-48;y<top-2;y++)for(let x=40;x<880;x++)image.data.set([70,145,160,255],4*(y*width+x));
    if(top>300)mintCard(image,top);
    else for(let x=235;x<879;x++)image.data.set([144,233,214,255],4*(top*width+x));
  }
  assert.deepEqual(scan.locate(image),[590,880]);
});
test('cropped teams use title bars when the mint strip is compressed', () => {
  const width=740,height=720,data=new Uint8ClampedArray(width*height*4);
  for(const top of [55,296,537]){
    for(let y=top-40;y<=top;y++)if(y===top || y<top-2)for(let x=40;x<710;x++)
      data.set(y===top?[120,240,240,255]:[70,145,160,255],4*(y*width+x));
  }
  assert.deepEqual(scan.locate({width,height,data}),[55,296,537]);
});
test('learning files apply only matching fields in the original language',()=>{
  const image={width:923,height:230,data:new Uint8ClampedArray(923*230*4)};
  const p=scan.features(image,0);
  p.skills[0].cyan=700;
  p.tags[0].white=500;
  const keys=scan.fieldKeys(p,'ja');
  const rows=[[keys.slot,'手繩'],[keys.skills[0],'30010303'],[keys.tags[0],'20010001'],
    [keys.stats[0].type,'h'],[keys.stats[0].value,'70']];
  const data={format:'gear-learning-v1',rows};
  const memory=scan.corrections(JSON.parse(JSON.stringify(data)),names);
  const card={slot:'',skills:[{id:''}],tags:[''],stats:[{type:'',value:''}]};
  scan.applyCorrections(card,scan.fieldKeys(p,'en'),memory);
  assert.equal(card.slot,'');
  assert.equal(card.skills[0].id,'');
  scan.applyCorrections(card,keys,memory);
  assert.equal(card.slot,'手繩');
  assert.equal(card.skills[0].id,'30010303');
  assert.equal(card.tags[0],'20010001');
  assert.deepEqual(card.stats[0],{type:'h',value:'70'});
  assert.equal(keys.tags[1],null);
  assert.equal(keys.skills[1],null);
  for(const bad of [[keys.slot,'bad'],[keys.skills[0],'__proto__'],['ja:value:bad','50'],[keys.stats[0].value,'-1']])
    assert.throws(()=>scan.corrections({...data,rows:[...rows,bad]},names));
});
test('duplicate checks ignore order, preserve repeated skills and skip pending fields',()=>{
  const a={slot:'胸針',tags:['a','b',null],stats:[{type:'h',value:'70'},null],
    skills:[{id:'x'},{id:'y'},{id:'y'}]};
  const key=scan.fingerprint(a);
  assert.ok(key);
  assert.equal(scan.fingerprint({...a,tags:['b','a'],skills:a.skills.slice().reverse()}),key);
  assert.notEqual(scan.fingerprint({...a,skills:a.skills.slice(0,2)}),key);
  assert.equal(scan.fingerprint({...a,tags:['a','']}),'');
  assert.equal(scan.fingerprint({...a,skills:[{id:''}]}),'');
});
test('nearby learned patterns suggest but do not overwrite, ties stay pending',()=>{
  const hash=bank.languages.ja.skills['30010303'][0].slice(0,-1)+'7';
  const key='ja:skill:'+hash;
  const memory=new Map([['ja:skill:'+hash.slice(0,-1)+'6','30010303']]);
  assert.equal(scan.similar(key,memory),'30010303');
  assert.equal(scan.similar('en:skill:'+hash,memory),'');
  assert.equal(memory.has(key),false);
  memory.set('ja:skill:'+hash.slice(0,-1)+'8','30015505');
  assert.equal(scan.similar(key,memory),'');
});
test('adjacent teams are separated without splitting a single team',()=>{
  const width=1200,height=680,data=new Uint8ClampedArray(width*height*4).fill(255);
  for(const x of [280,880])for(let y=200;y<250;y++)for(let j=x;j<x+270;j++)
    data.set([42,208,235,255],4*(y*width+j));
  const parts=scan.panels({width,height,data});
  assert.equal(parts.length,2);
  assert.equal(parts[1].left-parts[0].left,600);
  assert.equal(parts[0].clipped,false);
  assert.equal(scan.panels(parts[0]).length,1);
});
// Phone screenshots of 300 units side by side, each with effect bars at the
// given heights.
function collage(columns,height,bars){
  const width=300*columns,data=new Uint8ClampedArray(width*height*4).fill(255);
  const paint=(x,y,w,h)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)data.set([42,208,235,255],4*(j*width+i));};
  for(let col=0;col<columns;col++)for(const y of bars)paint(300*col+140,y,144,14);
  return {width,height,data,paint};
}
test('collages of two to four columns are split, in one row or two',()=>{
  const row=[330,424,518];
  for(const columns of [2,3,4])for(const [height,bars] of [[650,row],[1300,[...row,...row.map(y=>y+650)]]]){
    const parts=scan.panels(collage(columns,height,bars));
    assert.deepEqual(parts.map(p=>p.left),[...Array(columns).keys()].map(col=>300*col),`${columns} x ${height}`);
  }
});
test('a single tall screenshot is not split',()=>{
  const image=collage(1,650,[330,424,518]);
  assert.deepEqual(scan.panels(image),[image]);
});
test('one half of a page is read alone only when the page is not a tall screenshot',()=>{
  for(const [height,left] of [[700,300],[1000,0]]){
    const image=collage(2,height,[]);
    for(const top of [100,194]){
      image.paint(440,top+22,144,14);
      for(let y=top;y<top+2;y++)for(let x=376;x<586;x++)image.data.set([144,233,214,255],4*(y*600+x));
    }
    const parts=scan.panels(image);
    assert.deepEqual([parts.length,parts[0].left??0,parts[0].width],[1,left,left?300:600],String(height));
  }
});
test('bars that reach the right edge are cropped cells only without whole cards',()=>{
  const rows=[330,424,518],image=collage(3,650,rows);
  for(const col of [0,1,2])for(const y of rows)image.paint(300*col+284,y,14,14);
  assert.deepEqual(scan.panels(image).map(p=>p.clipped),[true,true,true]);
  for(const col of [0,1,2])for(const y of rows)for(let x=300*col+76;x<300*col+286;x++)
    for(const edge of [22,21])image.data.set([144,233,214,255],4*((y-edge)*900+x));
  assert.deepEqual(scan.panels(image).map(p=>[p.left,p.clipped]),[[0,false],[300,false],[600,false]]);
});
test('cyan left of the effect bars does not stop a collage from being split',()=>{
  const image=collage(3,650,[330,424,518]);
  for(const col of [0,1,2]){
    image.paint(300*col+60,100,24,60);
    image.paint(300*col+121,100,1,60);
  }
  assert.deepEqual(scan.panels(image).map(p=>p.left),[0,300,600]);
});
test('cropped grids merge adjacent divider pixels and keep the last cell',()=>{
  const width=500,height=750,data=new Uint8ClampedArray(width*height*4).fill(255);
  for(const y of [248,250,498,500,749])data.fill(0,y*width*4,(y+1)*width*4);
  assert.deepEqual(scan.gridRows({width,height,data}).map(r=>r.top),[0,248,498]);
});
test('pale team strips still register below the three title bars',()=>{
  const width=462,height=960,data=new Uint8ClampedArray(width*height*4);
  const tops=[408,552,696];
  for(const top of tops){
    for(let y=top-26;y<top+25;y++)for(let x=20;x<440;x++)
      data.set(y<top?[60,130,150,255]:[185,245,238,255],4*(y*width+x));
  }
  assert.deepEqual(scan.locate({width,height,data}),tops);
});
test('three short Traditional Chinese headings override ambiguous stat digits',()=>{
  const width=462,height=960,data=new Uint8ClampedArray(width*height*4);
  const tops=[408,552,696];
  for(const top of tops){
    for(let y=top-26;y<top+25;y++)for(let x=20;x<440;x++)
      data.set(y<top?[60,130,150,255]:[185,245,238,255],4*(y*width+x));
    for(let y=top-18;y<top-8;y++)for(let x=71;x<96;x++)
      data.set([255,255,255,255],4*(y*width+x));
  }
  const image={width,height,data};
  assert.equal(scan.read(image,bank,names).lang,'zh-TW');
  assert.equal(scan.read(image,bank,names,'ja').lang,'ja');
});
test('reviewed fields use full patch keys and known values',()=>{
  for(const ref of Object.values(bank.languages)){
    const verified=ref.verified;
    if(!verified)continue;
    for(const [field,size] of Object.entries({tags:520,skills:1400,values:476})){
      for(const [hash,id] of Object.entries(verified[field])){
        assert.equal(hash.length,size);
        assert.match(hash,/^[0-9a-f]+$/);
        if(field==='values')assert.match(id,/^(?:[1-9][05]|100)$/);
        else assert.ok(names[field][id]);
      }
    }
  }
});
test('aligned tags tolerate a one-cell offset but reject missing or tied glyphs',()=>{
  for(const lang of ['zh-TW','en']){
    const tags=bank.languages[lang].tags;
    const id='20010001',hash=tags[id][0];
    const shifted=hash.match(/.{52}/g).map(row=>'0'+row.slice(0,-1)).join('');
    const patch={white:1200,hash:shifted};
    assert.equal(scan.readTag(patch,tags,lang),id);
    assert.equal(scan.readTag(patch,{a:[hash],b:[hash]},lang),'');
    assert.equal(scan.readTag({...patch,hash:'0'.repeat(520)},tags,lang),'');
    assert.equal(scan.readTag({...patch,white:0},tags,lang),null);
  }
});
test('a tag from another image decoder still matches its own glyph',()=>{
  const tags=bank.languages['zh-TW'].tags;
  const dragon=Object.keys(tags).find(id=>names.tags[id]['zh-TW']==='龍');
  // Scattered cells one level off, as between two JPEG decoders.
  const noisy=[...tags[dragon][0]].map((c,i)=>i%7?c:
    Math.max(0,Math.min(15,parseInt(c,16)+(i%2?1:-1))).toString(16)).join('');
  assert.equal(scan.readTag({hash:noisy,white:500},tags,'zh-TW'),dragon);
  const {[dragon]:_,...others}=tags;
  assert.equal(scan.readTag({hash:noisy,white:500},others,'zh-TW'),'');
});
test('embedded colour profiles are removed and nothing else changes',()=>{
  const segment=(marker,body)=>[0xff,marker,(body.length+2)>>8,(body.length+2)&255,...body];
  const ascii=text=>[...text].map(c=>c.charCodeAt(0));
  const scanData=[0xff,0xda,0,4,1,2,0xff,0xe2,9,9,0xff,0xd9];
  const jpeg=profile=>Uint8Array.from([0xff,0xd8,...segment(0xe0,ascii('JFIF')),
    ...(profile?segment(0xe2,[...ascii('ICC_PROFILE'),0,1,1,7,7]):[]),
    ...segment(0xe2,ascii('MPF')),...segment(0xdb,[1,2,3]),...scanData]);
  assert.deepEqual(scan.untagged(jpeg(true)),jpeg(false));
  assert.deepEqual(scan.untagged(jpeg(false)),jpeg(false));
  const chunk=(type,body)=>[0,0,0,body.length,...ascii(type),...body,0,0,0,0];
  const png=extra=>Uint8Array.from([0x89,...ascii('PNG'),13,10,26,10,...chunk('IHDR',[1,2]),
    ...extra,...chunk('IDAT',[5,6,7]),...chunk('IEND',[])]);
  assert.deepEqual(scan.untagged(png([...chunk('iCCP',[9,9]),...chunk('gAMA',[1]),...chunk('pHYs',[4])])),png(chunk('pHYs',[4])));
  const other=Uint8Array.from(ascii('RIFF....WEBP'));
  assert.equal(scan.untagged(other),other);
});
