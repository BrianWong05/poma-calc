// Coordinates are in a 923-wide reference frame relative to each mint tag strip.
const GearScan = (() => {
  const SLOTS=['手繩','領巾','胸針'];
  // How many pixels of a box have a colour, looking at every step-th of a row.
  function countPixels({width,data},{x,y,w,h},matches,step=1){
    let count=0;
    for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i+=step){
      const k=4*(j*width+i);
      if(matches(data[k],data[k+1],data[k+2]))count++;
    }
    return count;
  }
  // The numbers of a range that pass a test, such as the columns of a bar.
  function where(from,to,test){
    const found=[];
    for(let i=from;i<to;i++)if(test(i))found.push(i);
    return found;
  }
  // Copy a column of the screenshot without resampling the glyphs.
  function cropPanel({data,width,height},left,w){
    const pixels=new Uint8ClampedArray(w*height*4);
    for(let y=0;y<height;y++){
      const start=4*(y*width+left);
      pixels.set(data.subarray(start,start+4*w),4*y*w);
    }
    return {width:w,height,data:pixels,left};
  }
  // Repeated banks of cyan skill bars distinguish adjacent screenshots from
  // one wide card. Measure each bank separately to remove screenshot margins.
  function panels(image){
    const {width,height}=image;
    // The columns that show a bar's colour, below top, over more than a share
    // of the screenshot's height.
    const columns=(from,to,top,share,matches)=>
      where(from,to,x=>countPixels(image,{x,y:top,w:1,h:height-top},matches)>height*share);
    // Tablet screenshots may centre the entire team inside wide gutters.
    // Recover the content width only if all three title bars line up.
    if(height>width*1.2 && height<width*1.65){
      const bar=columns(Math.floor(width*.36),width,Math.floor(height*.4),.035,(r,g,b)=>r<140 && b-r>100 && g>175 && b>200);
      const scale=(bar.at(-1)-bar[0]+1)/442,w=Math.round(923*scale),left=Math.round(bar[0]-431*scale);
      if(w>width*.62 && w<width*.9 && left>0 && left+w<width && Math.abs(left*2+w-width)<width*.05){
        const panel=cropPanel(image,left,w);
        if(locate(panel).length===3)return [panel];
      }
    }
    // Phone screenshots side by side, in one row or two.
    for(const count of [4,3,2]){
      const span=width/count;
      if(height/span<.8 || height/span>5)continue;
      const parts=[];
      for(let col=0;col<count;col++){
        const base=Math.round(col*span);
        // The bars start 47% into a screenshot. Icons further left can turn
        // the same cyan in edited pictures.
        const active=columns(base+Math.floor(span*.4),base+Math.floor(span),0,.025,
          (r,g,b)=>g>150 && b>180 && g-r>90 && b-r>110).map(x=>x-base);
        // A bar is more than one column wide.
        const bar=active.filter((x,i)=>active[i-1]===x-1 || active[i+1]===x+1),first=bar[0]??-1,last=bar.at(-1);
        // A menu or inventory can occupy the other half of a side-by-side capture.
        if(count===2 && active.length<span*.05 && width>=height*.8)continue;
        // Compression can hide the bars behind their lettering. Few active
        // columns then need two located cards.
        const thin=active.length<span*.29;
        if(first<span*.41 || first>span*.52 || last<span*.86 || active.length<span*.15)break;
        const scale=(last-first+1)/442;
        const w=Math.min(Math.round(923*scale),Math.floor(span));
        const left=base+Math.max(0,Math.min(Math.floor(span)-w,Math.round(first-431*scale)));
        const part=cropPanel(image,left,w),tops=locate(part);
        // Bars that reach the right edge belong to cropped cells, unless whole
        // cards follow each other at their usual distance.
        const clipped=part.clipped=last-first>span*.51 && last>span*.96 &&
          !tops.some((y,i)=>Math.abs((y-tops[i-1])*923/w-290)<14);
        if(thin && (clipped || tops.length<2))break;
        parts.push(part);
      }
      if(count===2 && parts.length===1 && !parts[0].clipped &&
         width<height*1.22 && locate(parts[0]).length>=2)return parts;
      if(parts.length===count && parts.every(p=>p.clipped===parts[0].clipped))return parts;
    }
    return [image];
  }

  // Horizontal separators in a cropped grid survive even when both the
  // gear icon and the end of every skill are outside the screenshot.
  function gridRows(image){
    const {width,height}=image,cuts=[0];
    for(let y=0;y<height;y++){
      const dark=countPixels(image,{x:0,y,w:width,h:1},(r,g)=>g<130,3);
      if(dark*3>width*.7 && y-cuts.at(-1)>width*.34)cuts.push(y);
    }
    if(height-cuts.at(-1)>width*.34)cuts.push(height);
    else cuts[cuts.length-1]=height;
    return cuts.slice(1).map((end,i)=>({top:cuts[i],height:end-cuts[i]}));
  }

  function locate(image, pale=false) {
    const {data, width, height} = image, cards = [], scale = width / 923;
    // Share of cyan effect bar, colour changes included, between two offsets.
    const cyan=(top,from,to)=>{
      let count=0,total=0;
      for (let y=Math.round(top+from*scale);y<Math.round(top+to*scale);y++)for (let x=465;x<860;x+=4) {
        const i = (y * width + Math.round(x * scale)) * 4, r=data[i], g=data[i+1], b=data[i+2];
        total++;
        if (r < 165 && g > 140 && b > 170 && b > g && b-r > 65) count++;
      }
      return count/total;
    };
    // A skill gear has a mint edge above its tags and another 50 units lower,
    // where its effect bars begin. Under the upper edge the tag row comes
    // first, which holds no cyan: at most .02 on the sample screenshots,
    // resized, compressed and recoloured, against .14 or more under the
    // lower edge. The bar is measured over its upper half, because single
    // rows of it can disappear behind the lettering.
    const upperEdge=y=>cyan(y,20,44)<.08 && cyan(y,68,86)>.12;
    // Cropped team panels retain the dark title bars but sometimes lose
    // the thin mint line to compression. Follow the bottom of each title.
    let headers;
    if(height>width*.8){
      const titles=[], left=Math.round(width*.3), right=width*.94;
      let run=0, gap=0;
      for(let y=0;y<height;y++){
        let dark=0, mint=0;
        for(let x=left;x<right;x+=3){
          const i=(y*width+x)*4, r=data[i], g=data[i+1], b=data[i+2];
          if(r<135 && g<185 && b-r>42) dark++;
          if(g>190 && g-r>30 && b>165) mint++;
        }
        if(dark*3>width*.33) { run++; gap=0; continue; }
        const edge=mint*3>width*.25;
        if(run>scale*24 && edge && y+198*scale<height) titles.push(y);
        if(edge || ++gap>3) run=0;
      }
      if(titles.length===3){
        if(height<width*1.18)return titles;
        // Old plain gear sits under the same title bar but has no effects.
        const skill=titles.filter(y=>cyan(y,68,150)>.05);
        if(skill.length && skill.length<3)return skill;
        if(titles.slice(1).every((y,i)=>Math.abs(y-titles[i]-287*scale)<18*scale))headers=titles;
      }
    }
    // Mint's red is about 145, and near 100 once a wide-gamut screenshot has
    // been converted to sRGB.
    const strip=Array.from({length:height},(_,y)=>countPixels(image,{x:0,y,w:width,h:1},
      (r,g,b)=>r>75 && r<(pale?200:175) && g>198 && b>170 && b<235,3)*3>width*.4);
    for (let y = 0; y < height; y++) {
      if (!strip[y] || strip[y-1] || y + 198 * scale >= height || (cards.length && y - cards.at(-1) <= 205 * scale)) continue;
      // The rim of a title bar can blend into one mint-like row 6 units above
      // the edge itself, which is thicker.
      const next = Math.ceil(4*scale), edge = strip.indexOf(true,y+1);
      if (edge >= y+next && edge < y+2*next && strip[edge+1]) continue;
      if (upperEdge(y)) cards.push(y);
    }
    // Keep the original mint-strip alignment when the two methods agree.
    if(headers && (cards.length!==3 || headers.some((y,i)=>Math.abs(y-cards[i])>3)))return headers;
    return !cards.length && !pale ? locate(image,true) : cards;
  }

  // Average ink density in small cells. Keep the outline of blue text and
  // the white outline of orange text separate from the cyan background.
  function features({data, width}, top, dx=0, scale=width/923) {
    function patch(x,y,w,h,step,kind) {
      const cells = [];
      let orange = 0, cyan = 0, ink = 0, white = 0, plain = 0;
      for (let j=0;j<h;j+=step) for (let i=0;i<w;i+=step) {
        let sum = 0;
        for (let b=0;b<step;b++) for (let a=0;a<step;a++) {
          const p = 4 * (Math.round(top+(y+j+b)*scale)*width + Math.round((x+i+a)*scale+dx));
          const r=data[p], g=data[p+1], blue=data[p+2];
          if (r>215 && g>225 && blue>220) white++;
          if (Math.min(r,g,blue)>150 && g-r<40) plain++;
          if (r>205 && g<170 && blue<140) orange++;
          if (r<165 && g>155 && blue>180) cyan++;
          if (kind==='skill') sum += Math.min(1,Math.abs(g-210)/95 + Math.max(0,r-90)/210);
          else if (kind==='icon') sum += (r*2+g-blue*2+510)/1275;
          else sum += Math.max(0,Math.min(1,(200-r)/150));
        }
        ink += sum;
        cells.push(Math.round(15*sum/(step*step)).toString(16));
      }
      return {hash:cells.join(''),orange:orange>35,cyan,ink,white,plain};
    }
    const rows = [0,1,2];
    return {
      slot:patch(72,62,132,108,6,"tag"),
      tags:rows.map(i=>patch(286+213*i,15,156,30,3,'tag')),
      stats:rows.map(i=>({
        icon:patch(245,68+i*48,32,32,2,'icon'),
        value:patch(282,70+i*48,68,28,2,'value')
      })),
      skills:rows.map(i=>patch(450,70+i*48,420,30,3,'skill'))
    };
  }

  const digit = Array.from({length:103},(_,i)=>parseInt(String.fromCharCode(i),16));
  function distance(a,b) {
    let sum=0;
    for(let i=0;i<a.length;i++) sum+=Math.abs(digit[a.charCodeAt(i)]-digit[b.charCodeAt(i)]);
    return sum/a.length;
  }
  // Similar captions may differ by just one type or digit. Check short windows too.
  function localMatch(a,b) {
    for(let x=0;x<=132;x+=4) {
      let delta=0;
      for(let j=x;j<1400;j+=140) delta+=distance(a.slice(j,j+8),b.slice(j,j+8));
      if(delta>19) return false;
    }
    return true;
  }
  // The entry with the closest example, its distance and the runner-up's.
  function nearest(entries, distanceTo) {
    let best=Infinity, second=Infinity, id='';
    for(const [key,examples] of entries) {
      const score=Math.min(...examples.map(distanceTo));
      if(score<best) { second=best; best=score; id=key; }
      else second=Math.min(second,score);
    }
    return {id,best,second};
  }
  function match(patch, bank, limit) {
    const {id,best,second}=nearest(Object.entries(bank),hash=>distance(patch.hash,hash));
    return {id:best<=limit && best<second*.82 ? id : '',score:best};
  }

  // A scrolling caption can hide the percentage. Compare overlapping columns
  // only and suggest variants of the same effect, never auto-fill the tier.
  function fragments(p,ref,names) {
    let best=1.05, family='';
    for(const [id,hashes] of Object.entries({...ref.skills,...ref.fragments})) {
      for(const hash of hashes) for(let offset=-48;offset<=48;offset++) {
        const start=Math.max(0,-offset), end=Math.min(140,140-offset);
        let sum=0;
        for(let y=0;y<10;y++) {
          const x=y*140+start;
          sum+=distance(p.hash.slice(x,x+end-start),hash.slice(x+offset,x+offset+end-start));
          if(sum>=best*10) break;
        }
        if(sum<best*10) { best=sum/10; family=id.slice(0,6); }
      }
    }
    return family ? Object.keys(names.skills).filter(id=>id.startsWith(family) && names.skills[id].isBest===p.orange) : [];
  }

  // All three Traditional Chinese team titles use two glyphs. Require
  // agreement so a short custom name or a missing title cannot switch locale.
  function chineseTitles(image,cards){
    const k=image.width/923;
    return cards.length===3 && cards.every(({top})=>{
      if(top<45*k)return false;
      const inked=where(60,266,x=>where(-42,-9,y=>
        image.data[4*(Math.round(top+y*k)*image.width+Math.round(x*k))]>185).length>=3);
      const left=inked[0],right=inked.at(-1);
      return right-left>=40 && right-left<=59 && Math.abs((left+right)/2-166)<14;
    });
  }
  function read(image,bank,names,language) {
    // Register downscaled images against the shared stat icons before reading text.
    const cards=locate(image).map(top=>register(image,top,bank));
    const result=classify(cards,bank,names,language || (chineseTitles(image,cards)?'zh-TW':undefined));
    // Team screens have a fixed order. Inventory rows may repeat the same slot.
    if(image.height>image.width*1.5 && cards.length===3 && cards[0].top>image.height*.32 &&
       cards.slice(1).every((c,i)=>Math.abs(c.top-cards[i].top-287*image.width/923)<image.width*.02) &&
       result.cards.every((c,i)=>!c.slot || c.slot===SLOTS[i]))result.cards.forEach((c,i)=>{c.slot=SLOTS[i];});
    result.cards.forEach((card,i)=>Object.defineProperty(card,'keys',{value:fieldKeys(cards[i],result.lang)}));
    return result;
  }
  function register(image,top,bank){
      // Single-card crops may lose either side margin. Use the cyan skill bar
      // (reference x=431..873) to recover both scale and horizontal offset.
      const frames=[[0,image.width/923]];
      if(image.height<image.width*1.18){
        // Every other unit from 73 to 143 below the edge.
        const bar=where(Math.floor(image.width*.38),image.width,x=>where(0,36,n=>{
          const i=4*(Math.round(top+(73+2*n)*image.width/923)*image.width+x);
          const [r,g,b]=image.data.subarray(i,i+3);
          return r<165 && g>150 && b>180 && b-r>65;
        }).length>=3);
        const scale=(bar.at(-1)-bar[0]+1)/442;
        if(scale>image.width/1050 && scale<image.width/780) frames.push([bar[0]-431*scale,scale]);
      }
      let best=Infinity, result;
      for(const [origin,scale] of frames)
      for(const dy of [0,-.5,.5,-1,1,-1.5,1.5]) for(const dx of [0,.5,-.5,1]) {
        const candidate=features(image,top+dy,origin+dx,scale);
        const score=candidate.stats.reduce((n,row)=>n+(row.value.ink<35?0:match(row.icon,bank.icons,Infinity).score),0);
        if(score<best) { best=score; result=candidate; }
        if(best===0) return {top,...result};
      }
      return {top,...result};
  }
  // A filled tag has a white plaque even when its text is dense or unfamiliar.
  // Reserve null for absent plaques and the empty string for unrecognized text.
  // A darkened plaque is no longer white, but still light and not mint: on the
  // sample screenshots, darkened by 15% too, over 2400 of its 4680 pixels
  // against none of an empty tag's.
  // Align the glyphs independently of the plaque border and icon. Normalizing
  // ink energy limits the effect of blur and differences in screenshot contrast.
  function tagVector(hash){
    const ink=Float32Array.from(hash,c=>Math.max(0,digit[c.charCodeAt(0)]-1));
    let mass=0,xSum=0,ySum=0;
    for(let y=0;y<10;y++)for(let x=3;x<49;x++){
      const v=ink[52*y+x];
      mass+=v; xSum+=x*v; ySum+=y*v;
    }
    if(mass<40)return null;
    const dx=xSum/mass-25.5,dy=ySum/mass-4.5;
    const vector=new Float32Array(460);
    let energy=0;
    for(let y=0;y<10;y++)for(let x=3;x<49;x++){
      const u=x+dx,v=y+dy,i=Math.floor(u),j=Math.floor(v);
      if(i<0 || i>=51 || j<0 || j>=9)continue;
      const fx=u-i,fy=v-j,k=j*52+i;
      const value=(1-fy)*((1-fx)*ink[k]+fx*ink[k+1])+fy*((1-fx)*ink[k+52]+fx*ink[k+53]);
      vector[y*46+x-3]=value;
      energy+=value*value;
    }
    if(!energy)return null;
    const scale=1/Math.sqrt(energy);
    return vector.map(v=>v*scale);
  }
  // Keep the extra examples out of language ranking: a larger bank for one
  // locale would otherwise bias the choice before the tags are read.
  const mergedTags=new WeakMap();
  function tagTemplates(ref){
    if(!ref.verified?.tags)return ref.tags;
    if(!mergedTags.has(ref)){
      const tags=structuredClone(ref.tags);
      for(const [hash,id] of Object.entries(ref.verified.tags))(tags[id]??=[]).push(hash);
      mergedTags.set(ref,tags);
    }
    return mergedTags.get(ref);
  }
  const tagCache=new WeakMap();
  function alignedTag(hash,templates,lang){
    if(!tagCache.has(templates))tagCache.set(templates,Object.entries(templates).map(([id,refs])=>
      [id,refs.map(tagVector).filter(Boolean)]));
    const input=tagVector(hash);
    if(!input)return '';
    // The more alike two glyphs are, the higher their product.
    const {id,best,second}=nearest(tagCache.get(templates),ref=>{
      let dot=0;
      for(let i=0;i<input.length;i++)dot+=input[i]*ref[i];
      return -dot;
    });
    const score=-best,lead=second-best;
    // A near-identical glyph is the same tag from another image decoder.
    // Different tags in the bank never score above .98 against each other.
    if(score>.995 && lead>.015)return id;
    return score>(lang==='zh-TW' ? .96 : .94) && lead>.035?id:'';
  }
  function readTag(p,templates,lang) {
    if(p.white<450) return p.plain>1500 ? '' : null;
    if(lang==='en'||lang==='zh-TW')return alignedTag(p.hash,templates,lang);
    const id=match(p,templates,.85).id;
    // Blank margins dominate single-character tags. Check the glyph itself.
    const center=hash=>Array.from({length:10},(_,i)=>hash.slice(i*52+20,i*52+32)).join('');
    const glyph=center(p.hash);
    const weight=hash=>[...hash].reduce((sum,c)=>sum+digit[c.charCodeAt(0)],0);
    const limit=weight(glyph)>.85*weight(p.hash) ? .7 : 1.25;
    return id && templates[id].some(hash=>distance(center(hash),glyph)<limit) ? id : '';
  }
  // English values omit the plus sign. Compare just the digits across locales.
  function hasPlus(hash){
    return hash.match(/.{34}/g).filter(row=>/[6-9a-f]/.test(row.slice(4,9))).length>=4;
  }
  function numberShape(hash){
    const rows=hash.match(/.{34}/g);
    const startX=hasPlus(hash)?12:0;
    let left=34,right=0,top=14,bottom=0;
    for(let y=0;y<14;y++)for(let x=startX;x<34;x++){
      if(digit[rows[y].charCodeAt(x)]<5)continue;
      left=Math.min(left,x);right=Math.max(right,x);
      top=Math.min(top,y);bottom=Math.max(bottom,y);
    }
    if(right-left<6 || bottom-top<5)return '';
    let out='';
    for(let y=0;y<10;y++)for(let x=0;x<16;x++){
      out+=rows[top+Math.round(y*(bottom-top)/9)][left+Math.round(x*(right-left)/15)];
    }
    return out;
  }
  function classify(cards,bank,names,language){
    if(!cards.length) throw Error('未能定位裝備，請使用完整裝備卡片或列表截圖。');
    const values=cards.flatMap(c=>c.stats.map(r=>r.value).filter(v=>v.ink>=35));
    const english=values.length>=2 && values.every(v=>!hasPlus(v.hash));
    const shapes={};
    for(const r of Object.values(bank.languages))for(const [value,hashes] of Object.entries(r.values)){
      (shapes[value]??=[]).push(...hashes.map(numberShape).filter(Boolean));
    }
    function readValue(p){
      // Reviewed low-resolution crops override only identical cells. Do not
      // add them to the fuzzy bank: adjacent digits can be one stroke apart.
      const exact=ref.verified?.values?.[p.hash] || match(p,ref.values,.55).id;
      const hash=numberShape(p.hash);
      return exact || (hash?match({hash},shapes,2.1).id:'');
    }
    const closest=()=>Object.entries(bank.languages).map(([lang,ref])=>{
      let score=0;
      for(const c of cards) {
        for(const tag of c.tags)if(tag.white>=450)score+=match(tag,ref.tags,Infinity).score;
        for(const p of c.skills) if(p.cyan>600) score+=match(p,ref.skills,Infinity).score;
      }
      return {lang,score};
    }).sort((a,b)=>a.score-b.score)[0].lang;
    const lang=language||(english?'en':closest()), ref=bank.languages[lang];
    return {lang,cards:cards.map(c=>({
      top:c.top,slot:match(c.slot,bank.slots,1.8).id,
      tags:c.tags.map(p=>ref.verified?.tags?.[p.hash] || readTag(p,tagTemplates(ref),lang)),
      stats:c.stats.map(({icon,value})=>value.ink<35 ? null : {
        type:match(icon,bank.icons,.48).id,value:readValue(value)
      }),
      skills:c.skills.map(p=>{
        if(p.cyan<600) return null;
        const fits=id=>id && names.skills[id].isBest===p.orange;
        let id=ref.verified?.skills?.[p.hash];
        if(!fits(id)){
          id=match(p,ref.skills,p.orange ? .25:.72).id;
          if(!fits(id) || !ref.skills[id].some(hash=>localMatch(p.hash,hash)))id='';
        }
        return {id,orange:p.orange,suggestions:id?[]:fragments(p,ref,names)};
      })
    }))};
  }
  // Exact field keys keep corrections independent of the surrounding team.
  function fieldKeys(p,lang){
    const key=(kind,patch)=>lang+':'+kind+':'+patch.hash;
    return {
      slot:key('slot',p.slot),
      tags:p.tags.map(t=>t.white>=450?key('tag',t):null),
      stats:p.stats.map(({icon,value})=>value.ink<35?{}:{
        type:key('type',icon),value:key('value',value)
      }),
      skills:p.skills.map(t=>t.cyan>=600?key('skill',t):null)
    };
  }
  function corrections(data,names){
    if(data?.format!=='gear-learning-v1'||!Array.isArray(data.rows))throw Error('學習檔格式不符');
    const sizes={slot:396,tag:520,type:256,value:476,skill:1400};
    const out=new Map();
    for(const row of data.rows){
      if(!Array.isArray(row)||row.length!==2||row.some(x=>typeof x!=='string'))throw Error('學習紀錄格式不符');
      const [key,id]=row,[lang,kind,hash,extra]=key.split(':');
      if(!['en','ja','zh-TW'].includes(lang)||extra!==undefined||!Object.hasOwn(sizes,kind)||
         hash?.length!==sizes[kind]||!/^[a-f0-9]+$/.test(hash))throw Error('圖樣格式不符');
      const valid=kind==='skill' || kind==='tag'?Object.hasOwn(names[kind+'s'],id):
        kind==='slot'?SLOTS.includes(id):
        kind==='type'?/^[hadsrv]$/.test(id):/^[1-9]\d{0,2}$/.test(id);
      if(!valid)throw Error('欄位內容不符');
      out.set(key,id);
    }
    return out;
  }
  function similar(key,memory){
    if(!key || memory.has(key))return '';
    const [lang,kind,hash]=key.split(':');
    const limits={skill:.65,tag:.75,value:.65,type:.45,slot:1};
    const ref={},prefix=lang+':'+kind+':';
    for(const [k,id] of memory)if(k.startsWith(prefix))(ref[id]??=[]).push(k.slice(prefix.length));
    const id=match({hash},ref,limits[kind]).id;
    if(!id || kind==='skill' && !ref[id].some(other=>localMatch(hash,other)))return '';
    return kind==='tag'?readTag({hash,white:500},ref):id;
  }
  // Keep repeated skills, but ignore display order when comparing gear.
  function fingerprint(card){
    const tags=card.tags.filter(x=>x!==null),skills=card.skills.filter(Boolean),stats=card.stats.filter(Boolean);
    if(!card.slot || !tags.length || !skills.length || !stats.length ||
       tags.includes('') || skills.some(x=>!x.id) ||
       stats.some(x=>!x.type || !/^[1-9]\d{0,2}$/.test(x.value)))return '';
    return JSON.stringify([card.slot,tags.sort(),skills.map(x=>x.id).sort(),
      stats.map(x=>x.type+x.value).sort()]);
  }
  function applyCorrections(card,keys,memory){
    card.slot=memory.get(keys.slot)??card.slot;
    keys.tags.forEach((key,i)=>{if(memory.has(key))card.tags[i]=memory.get(key);});
    keys.stats.forEach((row,i)=>{
      for(const field of ['type','value'])if(card.stats[i] && memory.has(row[field]))
        card.stats[i][field]=memory.get(row[field]);
    });
    keys.skills.forEach((key,i)=>{
      if(memory.has(key))card.skills[i]={id:memory.get(key)};
    });
  }
  // Screenshots embed the display's colour profile, and a browser converts
  // such an image on decode, moving every pixel away from the values the
  // patterns were built on. Remove the profile so the stored values arrive.
  function untagged(bytes){
    const text=(from,length)=>String.fromCharCode(...bytes.subarray(from,from+length));
    const jpeg=bytes[0]===0xff && bytes[1]===0xd8;
    if(!jpeg && text(1,3)!=='PNG')return bytes;
    const view=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
    let at=jpeg?2:8;
    const parts=[bytes.subarray(0,at)];
    while(at+(jpeg?4:12)<=bytes.length){
      if(jpeg && (bytes[at]!==0xff || bytes[at+1]===0xda))break;
      const end=jpeg?at+2+view.getUint16(at+2):at+12+view.getUint32(at);
      const profile=jpeg?bytes[at+1]===0xe2 && text(at+4,11)==='ICC_PROFILE':
        ['iCCP','gAMA','cHRM','cICP'].includes(text(at+4,4));
      if(!profile)parts.push(bytes.subarray(at,end));
      at=end;
    }
    if(jpeg)parts.push(bytes.subarray(at));
    const out=new Uint8Array(parts.reduce((sum,part)=>sum+part.length,0));
    let offset=0;
    for(const part of parts){out.set(part,offset);offset+=part.length;}
    return out;
  }
  return {countPixels,untagged,gridRows,panels,similar,fingerprint,fieldKeys,corrections,applyCorrections,locate,register,features,fragments,readTag,read};
})();
if(typeof module!=='undefined') module.exports=GearScan;
