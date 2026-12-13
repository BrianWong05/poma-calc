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
  $('save').disabled=busy||!count||!!pending;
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
    if(skill?.ocr)el('small',box,'OCR · '+skill.ocr);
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
let worker,workerLang;
async function recognize(p,lang){
  if(workerLang!==lang){
    if(worker)await worker.terminate();
    worker=null;workerLang=null;
    const url=URL.createObjectURL(new Blob([window.gearWorkerSource],{type:'text/javascript'}));
    try{
      worker=await Tesseract.createWorker(GearOCR.codes[lang],1,{
        workerPath:url,workerBlobURL:false,cacheMethod:'none',langPath:'https://offline.invalid',
        errorHandler:err=>console.warn(err)
      });
      await worker.setParameters({tessedit_pageseg_mode:'7'});
      workerLang=lang;
    }finally{URL.revokeObjectURL(url);}
  }
  const c=document.createElement('canvas');c.width=p.width;c.height=p.height;
  c.getContext('2d').putImageData(new ImageData(p.data,p.width,p.height),0,0);
  return (await worker.recognize(c)).data.text.trim();
}
async function supplement(image,result){
  const mode=$('ocr').value;
  const templatesOnly=mode==='off';
  const comparison=GearOCR.comparisonRows(image);
  const lines=GearOCR.lines(image);
  // A cropped single card can lose its mint header and still have readable effects.
  const strip=!result && image.height<image.width*.45 && lines.length<=3;
  const detail=comparison.length?comparison:(strip || lines.some(b=>b.violet))?lines:lines.filter(b=>b.x<image.width*.23);
  // Detail and feather screens have no team card. Keep all unobserved
  // fields pending, including the slot, rather than exporting empty gear.
  if(detail.length>0 && detail.length<=3 && (comparison.length || !result || result.cards.length===1)){
    let lang=mode==='auto'?'zh-TW':mode;
    if(templatesOnly){
      const hashes=detail.map(box=>GearOCR.caption(image,box)).filter(Boolean);
      const matches=Object.entries(bank.captions||{}).filter(([,ref])=>
        Object.values(ref).some(list=>list.some(hash=>hashes.includes(hash))));
      if(matches.length!==1)return result;
      lang=matches[0][0];
    }
    if(mode==='auto'){
      // Compare dictionary confidence on the same rows, one worker at a time.
      let best=0;
      for(const candidate of ['en','ja','zh-TW']){
        let score=0;
        for(const box of detail.slice(0,2)){
          const basic=GearOCR.pixels(image,box);
          const pixels=box.violet?basic:GearOCR.channelPixels(image,box,32,box.orange?2:0);
          const hit=GearOCR.match(await recognize(pixels,candidate),candidate,names);
          if(hit.score>=.56)score+=hit.score+(hit.id?.length?0.2:0);
        }
        if(score>best){best=score;lang=candidate;}
      }
    }
    result={lang,cards:[{top:0,full:true,slot:'',tags:['','',''],
      stats:Array.from({length:3},()=>({type:'',value:''})),
      skills:Array.from({length:3},()=>({id:''}))}]};
  }
  if(!result)return null;
  let lang=mode==='auto'||templatesOnly?result.lang:mode;
  if(!result.cards[0].full){
    if(mode==='auto' && result.cards.length===3 && result.cards[0].top>image.width*.05 &&
       !result.cards.some(c=>c.skills.some(x=>x?.id))){
      for(const c of result.cards.slice(0,2)){
        const heading=await recognize(GearOCR.headerPixels(image,c.top),'en');
        if(/^(bracelet|bandanna?)$/i.test(heading.trim())){lang='en';break;}
      }
    }
    if(lang!==result.lang)result=GearScan.read(image,bank,names,lang);
  }
  result.lang=lang;
  // Read missing numeric fields separately from the skill text.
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
      stat.value=await GearOCR.readStat(image,card.top,i,recognize,stat.value);
    }
  }
  for(const card of result.cards){
    const scale=image.width/923;
    for(let i=0;i<3;i++){
      const item=card.skills[i];
      if(!item||item.id)continue;
      const box=card.full?detail[i]:lines.find(b=>Math.abs(b.y+b.h/2-card.top-(84+i*48)*scale)<20*scale);
      const region=box || (!card.full && GearOCR.rowBox(image,card.top,i));
      if(!region)continue;
      const pattern=GearOCR.lookupCaption(GearOCR.caption(image,region),bank.captions?.[lang]);
      if(pattern?.same){
        item.id=pattern.id;
        item.source='caption';
        continue;
      }
      if(templatesOnly){
        if(pattern)item.suggestions=[...new Set([pattern.id,...(item.suggestions||[])])];
        continue;
      }
      let text=await recognize(GearOCR.pixels(image,region),lang);
      let m=GearOCR.match(text,lang,names);
      if(!m.id || m.score<1){
        const alt=await recognize(GearOCR.pixels(image,region,true),lang);
        const candidate=GearOCR.match(alt,lang,names);
        const tier=alt.normalize('NFKC').match(/(\d+)\s*%+$/)?.[1];
        if(m.id){
          if((candidate.id && candidate.id!==m.id) ||
             (!candidate.id && tier && tier!==String(names.skills[m.id].percent)))m.id='';
        }else if(candidate.id || candidate.score>m.score){m=candidate;text=alt;}
      }
      if(!card.full)region.orange=item.orange;
      let pool=[];
      // A binarised read can return a valid skill with the wrong tier.
      // Keep it only when a read of the colour channel agrees.
      if(m.id && lang==='en' && !region.violet){
        const line=await recognize(GearOCR.channelPixels(image,region,32,region.orange?2:0,true),lang);
        if(GearOCR.match(line,lang,names,true).id!==m.id){
          m.suggestions.unshift(m.id);
          m.id='';
        }
      }
      if(!m.id && !region.violet && (lang!=='en' || scale<.75 || card.full)){
        const passes=lang==='ja' && !card.full
          ? (item.orange?[[29,2],[27,1]]:[[29,0],[35,0]])
          : (item.orange?[[32,2],[39,1]]:[[32,0],[64,0]]);
        const area=lang==='en' && !card.full?GearOCR.rowBox(image,card.top,i):region;
        const hits=new Map(),readings=[];
        pool=readings;
        if(card.full || lang==='zh-TW')passes.splice(0,passes.length,
          ...(region.orange?[[32,2],[45,2],[60,2]]:[[32,0],[45,0],[60,0]]));
        // Small JPEG strokes become stair-stepped under nearest-neighbour scaling.
        if(area && area.h<32 && lang!=='en')passes.push([48,region.orange?2:0,true],[36,region.orange?1:0,true]);
        if(lang==='ja' || lang==='zh-TW')passes.push([38,region.orange?2:0],[41,region.orange?1:0]);
        if(area)for(const [height,channel,smooth] of passes){
          const line=await recognize(GearOCR.channelPixels(image,area,height,channel,smooth),lang);
          const hit=GearOCR.match(line,lang,names,true);
          readings.push({line,hit});
          if(hit.id && names.skills[hit.id].isBest===region.orange)hits.set(hit.id,{hit,line,count:(hits.get(hit.id)?.count||0)+1});
        }
        if(!hits.size){
          const id=GearOCR.consensus(readings,names,region.orange);
          if(id)m.id=id;
        }
        if(hits.size===1){
          const {hit,line,count}=hits.values().next().value;
          // A single compressed read can confuse adjacent percentage tiers.
          if(lang==='zh-TW' && count<2 && !/[%％]/.test(line))m.suggestions.unshift(hit.id);
          else {m=hit;text=line;}
        }
      }
      // A detected cyan region can include a padlock or clip the percentage.
      // Resample the fixed row and require independent support for the tier.
      if(!m.id && lang==='zh-TW' && !card.full){
        const area=GearOCR.rowBox(image,card.top,i);
        if(area){
          const readings=[];
          for(const height of [30,32,36,44,50]){
            const line=await recognize(GearOCR.channelPixels(image,area,height,item.orange?2:0,true),lang);
            readings.push({line,hit:GearOCR.match(line,lang,names,true)});
          }
          // Small text is read differently at every size. Each set of reads
          // alone can fall one vote short, so count the two sets together too.
          const id=GearOCR.consensus(readings,names,item.orange) ||
            GearOCR.consensus([...pool,...readings],names,item.orange);
          if(id){
            m.id=id;
            text=readings.find(r=>r.hit.id===id)?.line || text;
          }
        }
      }
      if(!m.id && lang==='zh-TW' && region.h<=26){
        const area=card.full?region:GearOCR.rowBox(image,card.top,i);
        if(area){
          const readings=[];
          for(const [size,power] of [[32,1],[40,1],[48,1],[32,2],[40,2],[48,2]]){
            const line=await recognize(GearOCR.sharpPixels(image,area,region.orange,size,power),lang);
            readings.push(GearOCR.sharpReading(line,names));
          }
          const vote=GearOCR.sharpVote(readings,names,region.orange);
          if(vote){m=vote.hit;text=vote.line;}
        }
      }
      // Retry unresolved lettering with interpolated strokes. Both sizes must
      // identify the same skill and percentage before filling the field.
      if(!m.id && !region.violet && (lang==='en' || lang==='ja')){
        const readings=[];
        for(const height of [30,36]){
          const line=await recognize(GearOCR.channelPixels(image,region,height,region.orange?2:0,true),lang);
          const hit=GearOCR.match(line,lang,names,true);
          if(!hit.id || names.skills[hit.id].isBest!==region.orange)break;
          readings.push({line,hit});
        }
        if(readings.length===2 && readings[0].hit.id===readings[1].hit.id){
          m=readings[0].hit;
          text=readings[0].line;
        }
      }
      // The padlock overlaps the left edge of the first English skill.
      // Retry inside the bar only when the original crop was inconclusive.
      if(!m.id && lang==='en' && !card.full && i===0 && item.orange){
        const inner=GearOCR.rowBox(image,card.top,i);
        if(inner){
          const trim=Math.round(image.width*.022);
          inner.x+=trim;
          inner.w-=trim;
          const line=await recognize(GearOCR.channelPixels(image,inner,27,2,true),lang);
          const hit=GearOCR.match(line,lang,names,true);
          if(hit.id && hit.score===1 && names.skills[hit.id].isBest){
            const other=await recognize(GearOCR.channelPixels(image,inner,38,2,true),lang);
            if(GearOCR.match(other,lang,names,true).id===hit.id){m=hit;text=line;}
          }
        }
      }
      // In compressed collages a single OCR pass can confuse adjacent tiers.
      // Require independent percentage evidence before applying a skill.
      if(image.left!==undefined && m.id && region.h<32){
        const tiers=new Set();
        for(const height of [27,38]){
          const second=await recognize(GearOCR.channelPixels(image,region,height,region.orange?2:0),lang);
          const pct=second.normalize('NFKC').replace(/\s/g,'').match(/(?<!\d)([1-5])(?:9?%+|96)$/)?.[1];
          if(pct)tiers.add(pct);
        }
        if(tiers.size!==1 || !tiers.has(String(names.skills[m.id].percent))){
          m.suggestions.unshift(m.id);
          m.id='';
        }
      }
      let fragments;
      if(!m.id && lang==='en' && !card.full){
        const area=GearOCR.rowBox(image,card.top,i);
        if(area){
          const variants=[];
          for(const h of [27,38]){
            variants.push(await recognize(GearOCR.channelPixels(image,area,h,item.orange?2:0,true),lang));
          }
          const matches=variants.map(line=>GearOCR.match(line,lang,names,true));
          if((image.left===undefined || image.centeredTeam || region.h>=32) && matches[0].id && matches[0].id===matches[1].id &&
             matches.some(hit=>hit.score===1) && names.skills[matches[0].id].isBest===item.orange){
            m=matches[0];
            text=variants[0];
          }
          const candidates=GearOCR.fragmentCandidates(variants,lang,names,item.orange);
          if(candidates.length){
            m.suggestions=candidates;
            text=variants[0];
          }
          fragments=candidates;
        }
      }
      // An orange effect is always the highest tier of its skill. Two reads
      // that agree on the condition settle a percentage that is not visible.
      // A blue effect can be any lower tier and stays pending.
      if(!m.id && region.orange && !region.violet){
        if(!fragments){
          const variants=[];
          for(const h of [27,38])variants.push(await recognize(GearOCR.channelPixels(image,region,h,2,true),lang));
          fragments=GearOCR.fragmentCandidates(variants,lang,names,true);
          if(fragments.length===1)text=variants[0];
        }
        if(fragments.length===1){
          m.id=fragments[0];
          item.source='orange';
        }
      }
      // Similar layouts often differ by only a condition or a single digit.
      // Only an exact caption is authoritative. Rank other matches for review.
      if(pattern && !m.id)m.suggestions.unshift(pattern.id);
      item.ocr=lang==='en'?GearOCR.arrow(text):text;
      item.suggestions=[...new Set([...m.suggestions,...(item.suggestions||[])])].filter(id=>region.violet || names.skills[id].isBest===region.orange);
      if(m.id && (region.violet || names.skills[m.id].isBest===region.orange))item.id=m.id;
    }
    if(card.full||templatesOnly)continue;
    for(let i=0;i<3;i++){
      if(card.tags[i]!=='')continue;
      const patch=GearOCR.tagPixels(image,card.top,i);
      const text=await recognize(patch,lang);
      card.tags[i]=GearOCR.tag(text,lang,names);
      if(!card.tags[i] && lang==='en' && scale<.75){
        const area={x:Math.round((283+213*i)*scale),y:Math.round(card.top+11*scale),
          w:Math.round(164*scale),h:Math.round(36*scale)};
        for(const size of [26,36]){
          const line=await recognize(GearOCR.channelPixels(image,area,size,1),lang);
          const id=GearOCR.tag(line,lang,names);
          if(id){card.tags[i]=id;break;}
        }
      }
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
    if(result.cards[0].full)warn('詳情／羽毛結果只讀技能，請手動確認部位、標籤、數值和空欄。');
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
$('save').onclick=()=>{
  const output=entries.map(({file,lang,cards})=>({file,lang,cards:cards.filter(c=>!duplicates.get(c).check.checked).map(c=>({
    slot:c.slot,tags:c.tags.filter(Boolean),skills:c.skills.filter(Boolean).map(x=>x.id),
    stats:c.stats.filter(Boolean).map(x=>({type:stats[x.type],value:Number(x.value)}))
  }))})).filter(row=>row.cards.length);
  download(JSON.stringify(output,null,2),'gear-scan.json');
};
function download(content,filename){
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([content],{type:'application/json'}));
  a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000);
};
async function init(){
  [names,bank]=window.gearScanData||await Promise.all(['skill-gear-names','gear-patterns'].map(async key=>(await fetch('data/'+key+'.json')).json()));
  try{
    const stored=localStorage.getItem(storageKey);
    if(stored)for(const [key,id] of GearScan.corrections(JSON.parse(stored),names))memory.set(key,id);
    learningStatus();
  }catch{learningStatus('無法讀取本機學習紀錄，可使用學習檔匯入及匯出。');}
  refresh();
}
init().catch(()=>{$('status').textContent='詞庫載入失敗，請使用離線單檔版或透過網站開啟。';});
