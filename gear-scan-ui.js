'use strict';
const $=id=>document.getElementById(id);
const languages={'zh-TW':'繁中',en:'English',ja:'日本語'};
const stats={h:'HP',a:'攻擊',d:'防禦',s:'特攻',r:'特防',v:'速度'};
let names,bank,busy=false;
const entries=[];
function el(tag,parent,text=''){
  const node=document.createElement(tag);
  node.textContent=text;
  parent.append(node);
  return node;
}
const duplicates=new WeakMap();
function markDuplicates(){
  const seen=new Map();
  let count=0;
  for(const {file,cards} of entries)for(const [i,card] of cards.entries()){
    const ui=duplicates.get(card),key=GearScan.fingerprint(card);
    const first=key && seen.get(key);
    ui.label.hidden=!first;
    if(!first || key!==ui.key)ui.check.checked=false;
    ui.key=key;
    if(first){
      count++;
      ui.text.textContent='與 '+first+' 相同 · 匯出時略過此件';
    }else if(key)seen.set(key,file+' 第 '+(i+1)+' 件');
  }
  return count;
}
function refresh(){
  const count=entries.reduce((n,row)=>n+row.cards.length,0);
  const repeated=markDuplicates();
  const pending=$('results').querySelectorAll('.unknown').length;
  $('status').textContent=busy?'正在辨識…':count+' 件裝備 · '+pending+' 欄待確認'+(repeated?' · '+repeated+' 件疑似重複':'');
  $('next').disabled=$('pendingOnly').disabled=busy||!pending;
  if(!pending)$('pendingOnly').checked=false;
  $('results').classList.toggle('pending',$('pendingOnly').checked);
  $('save').disabled=$('send').disabled=busy||!count||!!pending;
  $('clear').disabled=busy||!$('results').children.length;
  $('choose').disabled=busy; $('ocr').disabled=busy;
}
function select(parent,label,choices,value,change){
  const node=el('select',parent);
  node.setAttribute('aria-label',label);
  for(const [id,text] of Object.entries(choices))node.add(new Option(text,id));
  node.value=value;
  node.classList.toggle('unknown',value==='');
  node.onchange=()=>{
    node.classList.toggle('unknown',node.value==='');
    change(node.value);
    refresh();
  };
  return node;
}
const normalize=s=>s.normalize('NFKC').toLowerCase().replace(/[\s%↑↓:／/.-]/g,'');
const memory=new Map(), storageKey='gear-learning-v1';
function learningData(){
  return JSON.stringify({format:storageKey,rows:[...memory]});
}
function learningStatus(message=''){
  $('learnCount').textContent=memory.size+' 個圖樣';
  $('learnOut').disabled=$('learnClear').disabled=!memory.size;
  $('learnNotice').textContent=message;
}
function persist(message){
  try{
    if(memory.size)localStorage.setItem(storageKey,learningData());
    else localStorage.removeItem(storageKey);
    learningStatus(message);
  }catch{
    learningStatus('無法寫入瀏覽器，變更只在本頁有效。請匯出學習檔備份。');
  }
}
function remember(key,id){
  if(!key)return;
  if(id)memory.set(key,id);
  else if(!memory.delete(key))return;
  persist(id?'已記住修正，下次掃描時套用。':'已取消此圖樣的記錄。');
}
$('learnOut').onclick=()=>download(learningData(),'gear-learning.json');
$('learnIn').onclick=()=>$('learnFile').click();
$('learnFile').onchange=async e=>{
  const file=e.target.files[0];
  e.target.value='';
  if(!file)return;
  try{
    const rows=GearScan.corrections(JSON.parse(await file.text()),names);
    for(const [key,id] of rows)memory.set(key,id);
    persist('已合併 '+rows.size+' 個圖樣，下次掃描時套用。');
  }catch{learningStatus('無法匯入，請選擇有效的學習檔。原有紀錄已保留。');}
};
$('learnClear').onclick=()=>{
  if(!confirm('清除所有本機學習紀錄？已掃描的裝備會保留。'))return;
  memory.clear();persist('已清除學習紀錄。');
};
function draw(card,parent,lang,canvas,keys){
  const row=el('div',parent);row.className='card';
  const label=el('label',row);label.hidden=true;label.className='warn';label.style.gridColumn='1 / -1';
  const check=el('input',label);check.type='checkbox';check.style.width='auto';
  duplicates.set(card,{label,check,text:el('span',label)});
  const left=el('div',row),right=el('div',row);right.className='fields';
  select(left,'部位',{'':'確認部位',手繩:'手繩',領巾:'領巾',胸針:'胸針'},card.slot,x=>{card.slot=x;remember(keys?.slot,x);});
  const crop=el('canvas',left),width=card.width||canvas.width,scale=width/923;
  const y=card.clipped?card.top:Math.max(0,card.top-Math.round(55*scale));
  crop.width=width;crop.height=card.clipped?card.height:card.full?canvas.height:Math.min(canvas.height-y,card.top-y+Math.round(211*scale));
  crop.getContext('2d').drawImage(canvas,-(card.left||0),-y);
  if(keys && memory.size){
    const hints=[];
    function hint(key,title,display){
      const id=GearScan.similar(key,memory);
      if(id)hints.push(title+' · '+display(id));
      return id;
    }
    if(!card.slot)hint(keys.slot,'部位',id=>id);
    keys.tags.forEach((key,i)=>{
      if(card.tags[i]==='')hint(key,'標籤 '+(i+1),id=>names.tags[id]['zh-TW']);
    });
    keys.stats.forEach((key,i)=>{
      const stat=card.stats[i];
      if(stat && !stat.type)hint(key.type,'能力 '+(i+1),id=>stats[id]);
      if(stat && !stat.value)hint(key.value,'數值 '+(i+1),id=>id);
    });
    keys.skills.forEach((key,i)=>{
      const skill=card.skills[i];
      if(!skill || skill.id)return;
      const id=GearScan.similar(key,memory);
      if(id && names.skills[id].isBest===skill.orange){
        skill.suggestions=[...new Set([id,...(skill.suggestions||[])])];
        hints.push('技能 '+(i+1)+' · '+names.skills[id]['zh-TW']);
      }
    });
    if(hints.length){
      el('h3',left,'相似圖樣建議（請核對）');
      for(const text of hints)el('div',left,text);
    }
  }
  el('h3',left,'標籤');
  const tags=el('div',left);tags.className='trio';
  const options=Object.fromEntries(Object.entries(names.tags).map(([id,x])=>[id,x['zh-TW']]));
  card.tags.forEach((id,i)=>select(tags,'標籤 '+(i+1),{'':'待確認',none:'無',...options},id??'none',v=>{card.tags[i]=v==='none'?null:v;remember(keys?.tags[i],card.tags[i]);}));
  el('h3',right,'能力值');
  const values=el('div',right);values.className='trio';
  card.stats.forEach((stat,i)=>{
    const box=el('div',values);
    const type=select(box,'能力 '+(i+1),{'':'待確認',none:'無',...stats},stat?.type??(stat?'':'none'),v=>{
      card.stats[i]=v==='none'?null:{type:v,value:input.value};
      input.disabled=v==='none';input.oninput();
      remember(keys?.stats[i].type,card.stats[i]?.type);
      if(!card.stats[i])remember(keys?.stats[i].value,null);
    });
    const input=el('input',box);input.type='number';input.min=1;input.max=999;input.required=true;
    input.setAttribute('aria-label','數值 '+(i+1));input.value=stat?.value||'';input.disabled=type.value==='none';
    input.oninput=()=>{
      input.classList.toggle('unknown',!input.disabled&&!input.validity.valid);
      if(card.stats[i])card.stats[i].value=input.value;
      if(!busy)refresh();
    };
    input.onchange=()=>remember(keys?.stats[i].value,input.validity.valid&&card.stats[i]?String(Number(input.value)):null);
    input.oninput();
  });
  el('h3',right,'技能');
  const fields=el('div',right);fields.className='skills';
  card.skills.forEach((skill,i)=>{
    const box=el('div',fields);
    const search=el('input',box);search.type='search';search.placeholder='搜尋技能 '+(i+1)+' · 中 / EN / 日';
    search.setAttribute('aria-label',search.placeholder);
    const choices={'':'待確認',none:'無技能'};
    const node=select(box,'技能 '+(i+1),choices,skill?.id??'none',id=>{
      card.skills[i]=id==='none'?null:{id};
      remember(keys?.skills[i],card.skills[i]?.id);
      search.value='';update();
    });
    function update(){
      const id=card.skills[i]?.id??'none',query=normalize(search.value);
      node.length=2;
      const priority=new Set(skill?.suggestions||[]);
      const ids=[...priority,...Object.keys(names.skills).filter(k=>!priority.has(k))];
      for(const key of ids){
        const x=names.skills[key];
        if(key!==id&&query&&!Object.keys(languages).some(l=>normalize(x[l]).includes(query)))continue;
        if(!query && key!==id && !priority.has(key) && document.activeElement!==node)continue;
        node.add(new Option((priority.has(key)&&key!==id?'候選 · ':'')+x['zh-TW'],key));
      }
      node.value=id;
      node.title=names.skills[id]?.[lang]||'';
    }
    search.oninput=update;node.onfocus=update;update();
    if(skill?.source==='caption')el('small',box,'技能圖樣相符');
    if(skill?.source==='orange')el('small',box,'橙色詞條 · 百分比按該技能最高級填入');
    const picks=!skill?.id && skill?.suggestions || [];
    if(picks.length){
      // One family left: only the percentage is open, so offer it directly.
      const same=new Set(picks.map(key=>key.slice(0,6))).size===1;
      const label=key=>names.skills[key]['zh-TW'];
      el('small',box,same?'條件相符：'+label(picks[0]).replace(/[0-9][%％]$/,'')+'　請選擇百分比。':'部分文字相符，請確認條件及百分比。').className='warn';
      const row=el('div',box);row.className='picks';
      for(const key of picks.slice(0,4)){
        const pick=el('button',row,same?names.skills[key].percent+'%':label(key));
        pick.type='button';pick.title=label(key);
        pick.onclick=()=>{node.value=key;node.onchange();};
      }
    }
  });
}
// One multilingual model gives the character probabilities of a crop. The
// returned function ranks the captions of a language against them.
let session,reader;
async function read(image,box,variant){
  if(!session){
    const bytes=text=>Uint8Array.from(atob(text),c=>c.charCodeAt(0));
    ort.env.wasm.numThreads=1;
    ort.env.wasm.wasmBinary=bytes(gearRecRuntime.wasm).buffer;
    ort.env.wasm.wasmPaths={mjs:URL.createObjectURL(new Blob([gearRecRuntime.glue],{type:'text/javascript'}))};
    reader=GearRec.reader(gearRecModel.vocab,names);
    session=await ort.InferenceSession.create(bytes(gearRecModel.model),{executionProviders:['wasm']});
  }
  const input=GearRec.input(image,box,variant);
  const output=(await session.run({[session.inputNames[0]]:new ort.Tensor('float32',input.data,[1,3,48,input.width])}))[session.outputNames[0]];
  return (lang,kind,ids)=>reader.rank(output.data,output.dims[1],lang,kind,ids);
}
async function supplement(image,result){
  const mode=$('ocr').value;
  const templatesOnly=mode==='off';
  const comparison=GearOCR.comparisonRows(image);
  const lines=GearOCR.lines(image);
  // A cropped single card can lose its mint header and still have readable effects.
  const strip=!result && image.height<image.width*.45 && lines.length<=3;
  const detail=comparison.length?comparison:(strip || lines.some(b=>b.violet))?lines:lines.filter(b=>b.x<image.width*.23);
  // The right language's best caption scores far above any caption of another.
  async function language(boxes){
    const scores={'zh-TW':0,ja:0,en:0};
    for(const box of boxes){
      const rank=await read(image,box);
      for(const lang in scores)scores[lang]+=rank(lang,'skill')[0].score;
    }
    return Object.keys(scores).reduce((a,b)=>scores[b]>scores[a]?b:a);
  }
  // Detail and feather screens have no team card. Keep all unobserved
  // fields pending, including the slot, rather than exporting empty gear.
  if(detail.length>0 && detail.length<=3 && (comparison.length || !result || result.cards.length===1)){
    let lang=mode==='auto'?await language(detail.slice(0,2)):mode;
    if(templatesOnly){
      const hashes=detail.map(box=>GearOCR.caption(image,box)).filter(Boolean);
      const matches=Object.entries(bank.captions||{}).filter(([,ref])=>
        Object.values(ref).some(list=>list.some(hash=>hashes.includes(hash))));
      if(matches.length!==1)return result;
      lang=matches[0][0];
    }
    result={lang,cards:[{top:0,full:true,slot:'',tags:['','',''],
      stats:Array.from({length:3},()=>({type:'',value:''})),
      skills:Array.from({length:3},()=>({id:''}))}]};
  }
  if(!result)return null;
  let lang=mode==='auto'||templatesOnly?result.lang:mode;
  if(!result.cards[0].full){
    if(mode==='auto'){
      const rows=result.cards.flatMap(c=>c.skills.map((x,i)=>x && GearOCR.rowBox(image,c.top,i))).filter(Boolean);
      if(rows.length)lang=await language(rows.slice(0,3));
    }
    if(lang!==result.lang)result=GearScan.read(image,bank,names,lang);
  }
  result.lang=lang;
  const dialog=result.cards[0].full && !templatesOnly && !comparison.length && !strip &&
    !lines.some(b=>b.violet) && GearOCR.dialog(image,detail);
  if(dialog){
    const card=result.cards[0],rows=[];
    for(const [i,row] of dialog.stats.entries()){
      if(row.filled===false)card.stats[i]=null;
      if(!row.filled)continue;
      const rank=await read(image,row.value);
      rows.push({i,rank,type:GearRec.settle((await read(image,row.name))(lang,'stat')),value:rank(lang,'value')[0].id});
    }
    // The title is a name the player can change, so the stats tell the slot.
    card.slot=GearRec.slot(rows);
    for(const {i,rank,type} of rows){
      card.stats[i]={type,value:GearRec.settle(rank(lang,'value',GearRec.values(card.slot,type)||undefined))};
    }
    for(const [i,box] of dialog.tags.entries()){
      if(box.filled===false)card.tags[i]=null;
      else if(box.filled)card.tags[i]=(await GearRec.resolve(read,image,box,lang,'tag')).id;
    }
  }
  for(const card of result.cards){
    if(card.full||templatesOnly)continue;
    for(const [i,stat] of card.stats.entries()){
      if(!stat)continue;
      // Duplicate icons can result from a near match between the two blue tiles.
      if(!stat.type || card.stats.slice(0,i).some(prev=>prev?.type===stat.type)){
        const type=GearOCR.statIcon(image,card.top,i);
        stat.type=type && !card.stats.some(other=>other!==stat && other?.type===type)?type:'';
      }
      // Special Defense follows Defense on pins. A pale shield can look
      // like the Sp. Atk spiral in a compressed image.
      if(stat.type==='s' && card.slot==='胸針' && card.stats.some(t=>t?.type==='d') &&
         GearOCR.statIcon(image,card.top,i)==='r')stat.type='r';
    }
    const shown=card.stats.filter(Boolean);
    GearRec.types(card.slot,shown.map(stat=>stat.type)).forEach((type,i)=>shown[i].type=type);
    for(const [i,stat] of card.stats.entries()){
      if(!stat)continue;
      // Image decoders differ enough to turn a template value into another
      // valid number, so a value the reader settles on wins. One it only
      // contradicts stays pending.
      const rank=await read(image,GearOCR.valueBox(image,card.top,i));
      let ranked=rank(lang,'value');
      // A slot rolls only some values for each stat, which rules out
      // look-alikes such as 100 for 10. A best guess outside them means the
      // slot or the stat was misread, so the limit does not apply.
      const rolls=GearRec.values(card.slot,stat.type);
      if(rolls?.includes(ranked[0].id)){
        ranked=rank(lang,'value',rolls);
        if(!rolls.includes(stat.value))stat.value='';
      }
      const settled=GearRec.settle(ranked);
      if(settled || !stat.value)stat.value=settled;
      else if(ranked[0].id!==stat.value && ranked[0].score-ranked[1].score>=1)stat.value='';
    }
    if(!card.slot)card.slot=GearRec.slot(shown);
  }
  for(const card of result.cards){
    const scale=image.width/923;
    for(let i=0;i<3;i++){
      const item=card.skills[i];
      if(!item||item.id)continue;
      const box=card.full?detail[i]:lines.find(b=>Math.abs(b.y+b.h/2-card.top-(84+i*48)*scale)<20*scale);
      const region=box || (!card.full && GearOCR.rowBox(image,card.top,i));
      if(!region)continue;
      // Similar layouts often differ by only a condition or a single digit.
      // Only an exact caption is authoritative. Rank other matches for review.
      const pattern=GearOCR.lookupCaption(GearOCR.caption(image,region),bank.captions?.[lang]);
      if(pattern?.same){
        item.id=pattern.id;
        item.source='caption';
        continue;
      }
      let ranked=[];
      const orange=card.full?GearOCR.orange(image,region):item.orange;
      const allowed=id=>region.violet || names.skills[id].isBest===orange;
      if(!templatesOnly){
        // A detected cyan region can include a padlock, so cards use the fixed row.
        const area=(!card.full && GearOCR.rowBox(image,card.top,i)) || region;
        const resolved=await GearRec.resolve(read,image,area,lang,'skill',Object.keys(names.skills).filter(allowed),pattern);
        ranked=resolved.ranked;
        item.id=resolved.id;
        // An orange effect is always the highest tier of its skill, so the
        // condition settles a percentage that is not visible. A blue effect
        // can be any lower tier: its tiers tie and it stays pending.
        if(item.id && ranked.clipped && orange && !region.violet)item.source='orange';
      }
      if(!item.id)item.suggestions=[...new Set([...(ranked.length?GearRec.near(ranked):[]),
        ...(pattern?[pattern.id]:[]),...(item.suggestions||[])])].filter(allowed);
    }
    if(card.full||templatesOnly)continue;
    for(let i=0;i<3;i++){
      if(card.tags[i]==='')card.tags[i]=(await GearRec.resolve(read,image,GearOCR.tagBox(image,card.top,i),lang,'tag')).id;
    }
  }
  return result;
}

async function scanPanels(image,warn=()=>{}){
  const cards=[],langs=new Set();
  const parts=GearScan.panels(image);
  if(parts[0].clipped)warn('拼圖缺少部位及技能末端，已分格，請逐件核對所有欄位。');
  for(const [i,part] of parts.entries()){
    if(part.clipped){
      for(const row of GearScan.gridRows(part))cards.push({...row,left:part.left,width:part.width,
        clipped:true,slot:'',tags:['','',''],stats:Array.from({length:3},()=>({type:'',value:''})),
        skills:Array.from({length:3},()=>({id:''}))});
      continue;
    }
    let result;
    try{result=GearScan.read(part,bank,names);}catch{}
    try{result=await supplement(part,result);}catch(e){
      warn('OCR 未完成，請核對範本結果。'+e.message);
    }
    if(!result){warn('第 '+(i+1)+' 欄無法辨識，請單獨匯入。');continue;}
    if(result.cards[0].full && !result.cards[0].slot)warn('詳情／羽毛結果只讀技能，請手動確認部位、標籤、數值和空欄。');
    langs.add(result.lang);
    for(const card of result.cards){
      Object.assign(card,{width:part.width,left:part.left||0,lang:result.lang});
      cards.push(card);
    }
  }
  if(!cards.length)return null;
  return {cards,lang:langs.size===1?[...langs][0]:null};
}

async function scan(files){
  if(!bank||busy)return;
  busy=true;refresh();
  for(const [index,file] of files.entries()){
    $('status').textContent='正在辨識 '+(index+1)+' / '+files.length;
    const panel=el('article',$('results'));
    const bar=el('div',panel);bar.className='bar';
    el('h2',bar,file.name);
    let bitmap;
    try{
      bitmap=await createImageBitmap(new Blob([GearScan.untagged(new Uint8Array(await file.arrayBuffer()))],{type:file.type}));
      const canvas=document.createElement('canvas');
      canvas.width=bitmap.width;canvas.height=bitmap.height;
      const ctx=canvas.getContext('2d');ctx.drawImage(bitmap,0,0);
      const image=ctx.getImageData(0,0,canvas.width,canvas.height);
      const result=await scanPanels(image,message=>el('p',panel,message).className='warn');
      if(!result)throw Error('未能定位裝備，請使用完整裝備卡片或列表截圖。');
      el('small',bar,(languages[result.lang]||'手動確認')+' · '+result.cards.length+' 件');
      result.cards.forEach(card=>{
        const keys=card.keys;
        if(keys)GearScan.applyCorrections(card,keys,memory);
        draw(card,panel,card.lang||result.lang,canvas,keys);
      });
      entries.push({file:file.name,...result});
    }catch(e){
      panel.replaceChildren();el('p',panel,file.name+' · '+e.message).className='warn';
    }finally{bitmap?.close();}
    await new Promise(resolve=>setTimeout(resolve,0));
  }
  busy=false;refresh();
}
$('pendingOnly').onchange=refresh;
$('next').onclick=()=>{
  const field=$('results').querySelector('.unknown');
  if(field){field.scrollIntoView({block:'center'});field.focus();}
};
$('choose').onclick=()=>$('files').click();
$('files').onchange=e=>{scan([...e.target.files]);e.target.value='';};
document.ondragover=e=>{e.preventDefault();$('drop').classList.add('over');};
document.ondragleave=()=>$('drop').classList.remove('over');
document.ondrop=e=>{e.preventDefault();document.ondragleave();scan([...e.dataTransfer.files]);};
document.onpaste=e=>{if(e.clipboardData.files.length){e.preventDefault();scan([...e.clipboardData.files]);}};
$('clear').onclick=()=>{entries.length=0;$('results').replaceChildren();refresh();};
const exported=()=>entries.map(({file,lang,cards})=>({file,lang,cards:cards.filter(c=>!duplicates.get(c).check.checked).map(c=>({
  slot:c.slot,tags:c.tags.filter(Boolean),skills:c.skills.filter(Boolean).map(x=>x.id),
  stats:c.stats.filter(Boolean).map(x=>({type:stats[x.type],value:Number(x.value)}))
}))})).filter(row=>row.cards.length);
$('save').onclick=()=>download(JSON.stringify(exported(),null,2),'gear-scan.json');
// The comparison page takes this key when it opens and adds the gear to its lists.
$('send').onclick=()=>{
  try{localStorage.setItem('gym5-gear-scan-v1',JSON.stringify(exported()));}catch{
    $('status').textContent='無法寫入瀏覽器，未能送到裝備比較。請改用匯出 JSON。';
    return;
  }
  $('clear').onclick();
  location.href='gear.html';
};
function download(content,filename){
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([content],{type:'application/json'}));
  a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000);
};
async function init(){
  [names,bank]=window.gearScanData;
  try{
    const stored=localStorage.getItem(storageKey);
    if(stored)for(const [key,id] of GearScan.corrections(JSON.parse(stored),names))memory.set(key,id);
    learningStatus();
  }catch{learningStatus('無法讀取本機學習紀錄，可使用學習檔匯入及匯出。');}
  refresh();
}
init().catch(()=>{$('status').textContent='詞庫載入失敗，請重新整理頁面。';});
