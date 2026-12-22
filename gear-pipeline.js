// Shared by browser imports and Node evaluations. The caller supplies the OCR backend.
function createGearPipeline({GearScan,GearOCR,GearRec,GearDraw,names,bank,read,getMode=()=>'auto'}){
  // The size of the lettering as a share of its box's width. The bars of a
  // strip can be cut from a team card or from a dialog.
  const EM={team:{tag:[.1418],skill:[.0526]},feather:{tag:[.0791],skill:[.0696],stat:.1565},
    dialog:{tag:[.096],skill:[.041],stat:.0935},strip:{skill:[.0526,.041]}};
  // Compare a tag or an effect with its captions drawn in the game's
  // lettering. settled is the caption the reader is sure of, known one a
  // stored pattern gave.
  function check(image,box,screen,lang,style,ranked,settled,known){
    const kind=style==='tag'?'tag':'skill',sizes=EM[screen][kind].map(share=>box.w*share).filter(em=>em>=6);
    // Where a picture was read in the wrong language, the drawing would fill
    // effects whose best reading scored -5.86 per glyph or worse. This limit
    // stops them and left 60 of 4,351 right ones open on the sample screenshots.
    if(lang==='en' || !sizes.length || kind==='skill' && ranked.fit>5.7)return settled||known;
    const captions=ranked.map(({id})=>({id,text:names[kind+'s'][id][lang]}));
    const [drawn]=sizes.map(em=>GearDraw.rank(image,{...box,em},lang,style,captions)).sort((a,b)=>b[0].fit-a[0].fit);
    return GearDraw.settle(ranked,drawn,settled,known);
  }
  // The name of a stat row. Its lettering starts at the left of the box and
  // every name but HP has the same length.
  async function readStat(image,box,screen,lang){
    const ranked=(await read(image,box))(lang,'stat');
    // The best name of right readings scored -3.0 or better per glyph. In the
    // wrong language HP came out first, at -9.3 or worse: no name is read then.
    if(ranked.fit>6)return ranked.map(r=>({...r,score:0}));
    const {a}=GearRec.STATS,em=box.w*EM[screen].stat,w=em*a[lang].length;
    if(lang==='en' || em<6 || ranked[0].id==='h' || GearRec.settle(ranked))return ranked;
    const drawn=GearDraw.rank(image,{...box,x:box.x+.13*em,w,em},lang,'tag',ranked.filter(r=>r.id!=='h').map(({id})=>({id,text:GearRec.STATS[id][lang]})));
    const id=GearDraw.settle(ranked,drawn,'');
    // The drawing puts the name as far ahead as a reader that is sure of it.
    return id?[{id,score:ranked[0].score+4},...ranked.filter(r=>r.id!==id)]:ranked;
  }
  async function readTag(image,box,screen,lang,known=''){
    const {id,ranked}=await GearRec.resolve(read,image,box,lang,'tag');
    return check(image,box,screen,lang,'tag',ranked,id,known);
  }
  // The title bars of a shrunken team screenshot can lie as far apart as the
  // headers of a feather screen cut at its sides. Team cards rule that out:
  // they lie 286 to 302 units apart, or twice that around a plain gear. Cut
  // feather screens also give false cards, but the nearest distances seen
  // were 324 and 562.
  function featherScreen(image){
    const feather=GearOCR.feather(image);
    if(!feather?.incomplete)return feather;
    const tops=GearScan.locate(image),scale=image.width/923;
    // In a collage a column can hold two screenshots, with a longer gap between.
    const gaps=tops.slice(1).map((y,i)=>(y-tops[i])/scale);
    const team=gaps.filter(gap=>Math.abs(gap-290)<14 || Math.abs(gap-580)<14).length>gaps.length/2;
    return team?null:feather;
  }
  // The patterns were taken from a few screenshots, so another size or
  // compression can turn one caption into another. The reader and the drawing
  // check it, and either can overrule it.
  async function crossCheck(image,box,lang,item,ids){
    if(!box)return item.id;
    const ranked=GearRec.wary((await read(image,box))(lang,'skill',ids),box,'skill');
    return check(image,box,'team',lang,item.orange?'orange':'blue',ranked,GearRec.settle(ranked),item.id);
  }
  async function supplement(image,result){
    const mode=getMode();
    const templatesOnly=mode==='off';
    // A feather result screen replaces whatever result the caller passes.
    // One cropped too closely has no reliable field positions.
    const feather=featherScreen(image);
    if(feather?.incomplete)return null;
    const comparison=feather?[]:GearOCR.comparisonRows(image);
    const lines=GearOCR.lines(image);
    // A cropped single card can lose its mint header and still have readable effects.
    const strip=!result && image.height<image.width*.45 && lines.length<=3;
    const detail=comparison.length?comparison:
      (strip || lines.some(b=>b.violet))?lines:lines.filter(b=>b.x<image.width*.23);
    // The right language's best caption scores far above any caption of another.
    async function language(boxes,kind='skill'){
      const scores={'zh-TW':0,ja:0,en:0};
      for(const box of boxes){
        const rank=await read(image,box);
        for(const lang in scores)scores[lang]+=rank(lang,kind)[0].score;
      }
      return Object.keys(scores).reduce((a,b)=>scores[b]>scores[a]?b:a);
    }
    if(feather){
      // Only the new roll is read. A field shown as -- is empty.
      const shown=list=>list.filter(box=>box.filled);
      const effects=shown(feather.skills),tags=shown(feather.tags),stats=shown(feather.stats).map(row=>row.name);
      const lang=mode!=='auto'?mode:effects.length?await language(effects.slice(0,2)):
        tags.length?await language(tags.slice(0,2),'tag'):await language(stats.slice(0,2),'stat');
      result={lang:templatesOnly?null:lang,feather:true,unread:feather.others,cards:[{top:0,full:true,slot:'',
        tags:feather.tags.map(box=>box.filled===false?null:''),
        stats:feather.stats.map(row=>row.filled===false?null:{type:'',value:''}),
        skills:feather.skills.map(box=>box.filled===false?null:{id:''})}]};
    }
    // The title and the button of a small detail dialog can pass for two team
    // cards, but no team card has the dialog's rows.
    else if(detail.length>0 && detail.length<=3 && (comparison.length || !result || result.cards.length===1 ||
      GearOCR.dialog(image,detail))){
      let lang=mode==='auto'?await language(detail.slice(0,2)):mode;
      if(templatesOnly){
        const hashes=detail.map(box=>GearOCR.caption(image,box)).filter(Boolean);
        const matches=Object.entries(bank.captions||{}).filter(([,ref])=>
          Object.values(ref).some(list=>list.some(hash=>hashes.includes(hash))));
        if(matches.length!==1)return result;
        lang=matches[0][0];
      }
      // A detail screen has no team card. Keep all unobserved fields
      // pending, including the slot, rather than exporting empty gear.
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
    const dialog=templatesOnly?null:feather || (result.cards[0].full && !comparison.length && !strip &&
      !lines.some(b=>b.violet) && GearOCR.dialog(image,detail));
    if(dialog){
      const card=result.cards[0],rows=[];
      // The feather screen prints values without a plus sign, as English does.
      const digits=feather?'en':lang;
      for(const [i,row] of dialog.stats.entries()){
        if(row.filled===false)card.stats[i]=null;
        if(!row.filled)continue;
        const rank=await read(image,row.value);
        rows.push({i,rank,names:await readStat(image,row.name,feather?'feather':'dialog',lang),candidates:rank(digits,'value')});
      }
      // The title is a name the player can change, so the stats tell the slot.
      // Rows left unclear may hold the main stat.
      const {slot,types}=GearRec.statRows(rows,dialog.stats.every(row=>row.filled!==null));
      card.slot=slot;
      for(const [n,{i,rank}] of rows.entries()){
        const type=types[n],value=GearRec.settle(rank(digits,'value',GearRec.values(slot,type)||undefined));
        // A feather stat read only in part may come from a row that is
        // really empty, so it stays pending as a whole.
        card.stats[i]=feather && !(type && value)?{type:'',value:''}:{type,value};
      }
      for(const [i,box] of dialog.tags.entries()){
        if(box.filled===false)card.tags[i]=null;
        if(!box.filled)continue;
        card.tags[i]=await readTag(image,box,feather?'feather':'dialog',lang);
      }
      for(const [i,box] of dialog.skills.entries())if(box.filled===false)card.skills[i]=null;
    }
    // An unclear effect is not read at all.
    const rows=feather||dialog;
    const bars=rows?rows.skills.map(box=>box.filled && box):detail;
    for(const card of result.cards){
      if(card.full||templatesOnly)continue;
      for(const [i,stat] of card.stats.entries()){
        if(!stat)continue;
        // Compression can turn the Sp. Def pattern into Sp. Atk, while the
        // tile's colour still tells them apart. Any other clear disagreement
        // between pattern and colour leaves the stat open.
        const colour=stat.type && GearOCR.statIcon(image,card.top,i);
        if(colour && colour!==stat.type){
          const misread=stat.type==='s' && colour==='r';
          stat.type=misread?'r':'';
          if(!misread)continue;
        }
        // Without a clear colour, 76 of 237 Sp. Atk patterns on small or
        // compressed screenshots were another stat.
        if(!colour && stat.type==='s')stat.type='';
        // Duplicate icons can result from a near match between the two blue tiles.
        const twin=stat.type && card.stats.slice(0,i).find(prev=>prev?.type===stat.type);
        if(!stat.type || twin){
          const type=GearOCR.statIcon(image,card.top,i);
          stat.type=type && !card.stats.some(other=>other!==stat && other?.type===type)?type:'';
          // Either of the two can be the misread one.
          if(twin && !stat.type)twin.type='';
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
        // contradicts stays pending unless a re-read settles it.
        const box=GearOCR.valueBox(image,card.top,i);
        const rank=await read(image,box);
        let ranked=rank(lang,'value');
        // A slot rolls only some values for each stat, which rules out
        // look-alikes such as 100 for 10. A best guess outside them means the
        // slot or the stat was misread, so the limit does not apply.
        const rolls=GearRec.values(card.slot,stat.type);
        if(rolls?.includes(ranked[0].id)){
          ranked=rank(lang,'value',rolls);
          if(!rolls.includes(stat.value))stat.value='';
        }
        let settled=GearRec.settle(ranked);
        const contradicted=stat.value && ranked[0].id!==stat.value && ranked[0].score-ranked[1].score>=1;
        if(!settled && (!stat.value || contradicted) && lang==='zh-TW'){
          settled=await GearRec.retryValue(read,image,box,lang,ranked,rolls);
        }
        if(settled || !stat.value)stat.value=settled;
        else if(contradicted)stat.value='';
        // The slot never rolls this value for this stat: the stat was misread.
        if(rolls && stat.value && !rolls.includes(stat.value))stat.type='';
      }
      const types=GearRec.types(card.slot,shown.map(stat=>stat.type),shown.map(stat=>stat.value));
      if(types.every(Boolean))types.forEach((type,i)=>shown[i].type=type);
      if(!card.slot)card.slot=GearRec.slot(shown);
    }
    for(const card of result.cards){
      const scale=image.width/923;
      for(let i=0;i<3;i++){
        const item=card.skills[i];
        if(!item)continue;
        if(item.id && !card.full && !templatesOnly){
          item.id=await crossCheck(image,GearOCR.rowBox(image,card.top,i),lang,item,
            Object.keys(names.skills).filter(id=>names.skills[id].isBest===item.orange));
        }
        if(item.id)continue;
        const box=card.full?bars[i]:lines.find(b=>Math.abs(b.y+b.h/2-card.top-(84+i*48)*scale)<20*scale);
        const row=!card.full && GearOCR.rowBox(image,card.top,i);
        const region=box || row;
        if(!region)continue;
        // Similar layouts often differ by only a condition or a single digit.
        // Only an exact caption is authoritative. Rank other matches for review.
        let pattern=GearOCR.lookupCaption(GearOCR.caption(image,region),bank.captions?.[lang]);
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
          const area=row || region;
          // The detected bar can omit pixels that are present in the OCR crop.
          // Conflicting templates must not authorise a retry.
          if(area!==region && (area.x!==region.x || area.y!==region.y || area.w!==region.w || area.h!==region.h || !!area.violet!==!!region.violet)){
            const fixed=GearOCR.lookupCaption(GearOCR.caption(image,area),bank.captions?.[lang]);
            if(fixed)pattern=pattern && pattern.id!==fixed.id?null:fixed;
          }
          const ids=Object.keys(names.skills).filter(allowed);
          const resolved=await GearRec.resolve(read,image,area,lang,'skill',ids,pattern);
          ranked=resolved.ranked;
          // A feather result without its headers still has the feather's bars.
          const screen=!card.full?'team':feather || comparison.length || lines.some(b=>b.violet)?'feather':strip?'strip':'dialog';
          item.id=check(image,area,screen,lang,region.violet?'violet':orange?'orange':'blue',ranked,resolved.id,'');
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
        const box=GearOCR.tagBox(image,card.top,i);
        if(card.tags[i]!==null)card.tags[i]=await readTag(image,box,'team',lang,card.tags[i]);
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
      // The template matcher takes a feather screen for a team card, so its
      // reading is never used there, even if OCR fails.
      const feather=featherScreen(part);
      if(feather?.incomplete){
        warn('第 '+(i+1)+' 欄像是羽毛結果，但截得不完整或與其他圖拼在一起。請單獨匯入完整截圖，需包含標籤、基礎能力、追加效果三個標題。');
        continue;
      }
      if(!feather)try{result=GearScan.read(part,bank,names);}catch{}
      let failed=false;
      try{result=await supplement(part,result);}catch(e){
        failed=true;
        warn((feather?'OCR 未完成，無法讀取羽毛結果。':'OCR 未完成，請核對範本結果。')+e.message);
      }
      if(!result){
        if(!feather)warn('第 '+(i+1)+' 欄無法辨識，請單獨匯入。');
        continue;
      }
      // Other screens of the game have parts that pass for cards or effect
      // bars, but nothing on them reads as gear.
      if(!result.feather && getMode()!=='off' && !failed && !result.cards.some(card=>card.slot ||
        card.stats.some(stat=>stat?.type && stat.value) || card.skills.some(skill=>skill?.id))){
        warn('第 '+(i+1)+' 欄讀不到裝備內容，可能不是裝備畫面，或圖片太小。');
        continue;
      }
      if(result.feather){
        warn(result.lang?'羽毛結果只讀右欄的新結果'+(result.cards[0].slot?'。':'，請手動確認部位。'):
          '只用圖像範本時不讀羽毛結果，只標出顯示「--」的空欄，其餘請手動填寫或改用 OCR。');
        if(result.unread)warn('圖中有 '+(result.unread+1)+' 個羽毛結果，只讀了第一個，其餘請分開匯入。');
      }
      else if(result.cards[0].full && !result.cards[0].slot)warn('詳情／羽毛結果只讀技能，請手動確認部位、標籤、數值和空欄。');
      langs.add(result.lang);
      for(const card of result.cards){
        Object.assign(card,{width:part.width,left:part.left||0,lang:result.lang});
        cards.push(card);
      }
    }
    if(!cards.length)return null;
    return {cards,lang:langs.size===1?[...langs][0]:null};
  }

  return {supplement,scanPanels};
}
if(typeof module!=='undefined')module.exports=createGearPipeline;
