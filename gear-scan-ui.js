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
function draw(card,parent,lang,canvas){
  const {keys}=card,row=el('div',parent);row.className='card';
  const label=el('label',row);label.hidden=true;label.className='warn';label.style.gridColumn='1 / -1';
  const check=el('input',label);check.type='checkbox';check.style.width='auto';
  duplicates.set(card,{label,check,text:el('span',label)});
  const left=el('div',row),right=el('div',row);right.className='fields';
  select(left,'部位',{'':'確認部位',手繩:'手繩',領巾:'領巾',胸針:'胸針'},card.slot,x=>{card.slot=x;remember(keys?.slot,x);});
  const crop=el('canvas',left),scale=card.width/923;
  const y=card.clipped?card.top:Math.max(0,card.top-Math.round(55*scale));
  crop.width=card.width;crop.height=card.clipped?card.height:card.full?canvas.height:Math.min(canvas.height-y,card.top-y+Math.round(211*scale));
  crop.getContext('2d').drawImage(canvas,-card.left,-y);
  if(keys && memory.size){
    const hints=[];
    function hint(key,title,display,fits=()=>true){
      const id=GearScan.similar(key,memory);
      if(!id || !fits(id))return '';
      hints.push(title+' · '+display(id));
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
      const id=hint(key,'技能 '+(i+1),id=>names.skills[id]['zh-TW'],id=>names.skills[id].isBest===skill.orange);
      if(id)skill.suggestions=[...new Set([id,...(skill.suggestions||[])])];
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
    const type=select(box,'能力 '+(i+1),{'':'待確認',none:'無',...stats},stat?.type??'none',v=>{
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
      for(const key of new Set([...priority,...Object.keys(names.skills)])){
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
let session,reader,model;
// 模型和執行環境共約 21 MB，按「選擇截圖」或第一次要用時才下載。離線版已經內嵌。
function loadModel(){
  const script=src=>new Promise((resolve,reject)=>{
    const node=document.createElement('script');
    node.src=src;
    node.onload=resolve;
    node.onerror=()=>{node.remove();reject(Error('辨識模型下載失敗，請檢查網路後再選一次截圖。'));};
    document.head.append(node);
  });
  return model??=Promise.all([
    typeof gearRecRuntime==='undefined' && script('data/gear-rec-runtime.js'),
    typeof gearRecModel==='undefined' && script('data/gear-rec-model.js')
  ]).catch(error=>{model=null;throw error;});
}
async function read(image,box,variant){
  if(!session){
    const status=$('status').textContent;
    $('status').textContent='正在準備辨識模型，第一次使用要下載約 21 MB…';
    await loadModel();
    $('status').textContent=status;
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
function scanPanels(image,warn){
  return createGearPipeline({GearScan,GearOCR,GearRec,GearDraw,names,bank,read,getMode:()=>$('ocr').value}).scanPanels(image,warn);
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
      for(const card of result.cards){
        if(card.keys)GearScan.applyCorrections(card,card.keys,memory);
        draw(card,panel,card.lang||result.lang,canvas);
      }
      entries.push({file:file.name,...result});
    }catch(e){
      // Keep what the scan already explained, such as a feather screen cut too closely.
      const notes=[...panel.querySelectorAll('p.warn')].map(p=>p.textContent);
      panel.replaceChildren();el('p',panel,file.name+' · '+e.message).className='warn';
      for(const note of notes)el('p',panel,note).className='warn';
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
$('choose').onclick=()=>{
  if($('ocr').value!=='off')loadModel().catch(()=>{});   // 選圖的時候先下載，失敗的話辨識時會再試並說明
  $('files').click();
};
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
// It keeps the key while it cannot save that gear: add to it, or the earlier batch would be lost.
// Every screenshot of a batch carries the id of the batch, so that no tab adds a batch that another tab has saved.
$('send').onclick=()=>{
  let waiting;
  const id=Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  try{waiting=JSON.parse(localStorage.getItem('gym5-gear-scan-v1'));}catch{}
  try{localStorage.setItem('gym5-gear-scan-v1',JSON.stringify([...(Array.isArray(waiting)?waiting:[]),...exported().map(row=>({id,...row}))]));}catch{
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
