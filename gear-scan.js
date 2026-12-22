// Coordinates are in a 923-wide reference frame relative to each mint tag strip.
const GearScan = (() => {
  // Repeated banks of cyan skill bars distinguish adjacent screenshots from
  // one wide card. Measure each bank separately to remove screenshot margins.
  function panels(image){
    const {width,height,data}=image;
    // Tablet screenshots may centre the entire team inside wide gutters.
    // Recover the content width only if all three title bars line up.
    if(height>width*1.2 && height<width*1.65){
      let first=width,last=0;
      for(let x=Math.floor(width*.36);x<width;x++){
        let count=0;
        for(let y=Math.floor(height*.4);y<height;y++){
          const i=4*(y*width+x);
          if(data[i]<140 && data[i+2]-data[i]>100 && data[i+1]>175 && data[i+2]>200)count++;
        }
        if(count>height*.035){first=Math.min(first,x);last=x;}
      }
      const scale=(last-first+1)/442,w=Math.round(923*scale),left=Math.round(first-431*scale);
      if(w>width*.62 && w<width*.9 && left>0 && left+w<width && Math.abs(left*2+w-width)<width*.05){
        const pixels=new Uint8ClampedArray(w*height*4);
        for(let y=0;y<height;y++){
          const i=4*(y*width+left);
          pixels.set(data.subarray(i,i+4*w),y*w*4);
        }
        const panel={width:w,height,data:pixels,left,centeredTeam:true};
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
        // A bar is more than one column wide.
        let first=-1,last=0,active=0,wide=false;
        for(let x=Math.floor(span*.4);x<Math.floor(span);x++){
          let hits=0;
          for(let i=4*(base+x);i<data.length;i+=4*width){
            const r=data[i],g=data[i+1],b=data[i+2];
            if(g>150 && b>180 && g-r>90 && b-r>110)hits++;
          }
          const bar=hits>height*.025;
          if(bar){
            if(wide){if(first<0)first=x-1;last=x;}
            active++;
          }
          wide=bar;
        }
        // A menu or inventory can occupy the other half of a side-by-side capture.
        if(count===2 && active<span*.05 && width>=height*.8)continue;
        // Compression can hide the bars behind their lettering. Few active
        // columns then need two located cards.
        const thin=active<span*.29;
        if(first<span*.41 || first>span*.52 || last<span*.86 || active<span*.15)break;
        const scale=(last-first+1)/442;
        const w=Math.min(Math.round(923*scale),Math.floor(span));
        const left=base+Math.max(0,Math.min(Math.floor(span)-w,Math.round(first-431*scale)));
        const pixels=new Uint8ClampedArray(w*height*4);
        for(let y=0;y<height;y++){
          const i=4*(y*width+left);
          pixels.set(data.subarray(i,i+4*w),y*w*4);
        }
        const part={width:w,height,data:pixels,left},tops=locate(part);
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
  function gridRows({width,height,data}){
    const cuts=[0];
    for(let y=0;y<height;y++){
      let dark=0;
      for(let x=0;x<width;x+=3)if(data[4*(y*width+x)+1]<130)dark++;
      if(dark*3>width*.7 && y-cuts.at(-1)>width*.34)cuts.push(y);
    }
    if(height-cuts.at(-1)>width*.34)cuts.push(height);
    else cuts[cuts.length-1]=height;
    return cuts.slice(1).map((end,i)=>({top:cuts[i],height:end-cuts[i]}));
  }

  function locate({data, width, height}, pale=false) {
    const cards = [], scale = width / 923;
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
      let run=0, gap=0;
      for(let y=0;y<height;y++){
        let dark=0, mint=0;
        for(let x=Math.round(width*.3);x<width*.94;x+=3){
          const i=(y*width+x)*4;
          if(data[i]<135 && data[i+1]<185 && data[i+2]-data[i]>42) dark++;
          if(data[i+1]>190 && data[i+1]-data[i]>30 && data[i+2]>165) mint++;
        }
        if(dark*3>width*.33) { run++; gap=0; }
        else {
          if(run>scale*24 && mint*3>width*.25 && y+198*scale<height) cards.push(y);
          if(mint*3>width*.25 || ++gap>3) run=0;
        }
      }
      if(cards.length===3){
        if(height<width*1.18)return cards;
        // Old plain gear sits under the same title bar but has no effects.
        const skill=cards.filter(y=>cyan(y,68,150)>.05);
        if(skill.length && skill.length<3)return skill;
        if(cards.slice(1).every((y,i)=>Math.abs(y-cards[i]-287*scale)<18*scale))headers=cards.slice();
      }
      cards.length=0;
    }
    // Mint's red is about 145, and near 100 once a wide-gamut screenshot has
    // been converted to sRGB.
    const strip=Array.from({length:height},(_,y)=>{
      let count = 0;
      for (let x = 0; x < width; x += 3) {
        const i = (y * width + x) * 4;
        if (data[i] > 75 && data[i] < (pale?200:175) && data[i+1] > 198 && data[i+2] > 170 && data[i+2] < 235) count++;
      }
      return count * 3 > width * .4;
    });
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
    return !cards.length && !pale ? locate({data,width,height},true) : cards;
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
  function match(patch, bank, limit) {
    let best=Infinity, second=Infinity, key='';
    for(const [id,examples] of Object.entries(bank)) {
      const score=Math.min(...examples.map(hash=>distance(patch.hash,hash)));
      if(score<best) { second=best; best=score; key=id; }
      else second=Math.min(second,score);
    }
    return {id:best<=limit && best<second*.82 ? key : '',score:best};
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
      let left=266,right=0;
      for(let x=60;x<266;x++){
        let ink=0;
        for(let y=-42;y<-9;y++){
          const pos=Math.round(top+y*k)*image.width+Math.round(x*k);
          if(image.data[4*pos]>185)ink++;
        }
        if(ink>=3){left=Math.min(left,x);right=x;}
      }
      return right-left>=40 && right-left<=59 && Math.abs((left+right)/2-166)<14;
    });
  }
  function read(image,bank,names,language) {
    // Register downscaled images against the shared stat icons before reading text.
    const cards=locate(image).map(top=>register(image,top,bank));
    const result=classify(cards,bank,names,language || (chineseTitles(image,cards)?'zh-TW':undefined));
    // Team screens have a fixed order. Inventory rows may repeat the same slot.
    const slots=['手繩','領巾','胸針'];
    if(image.height>image.width*1.5 && cards.length===3 && cards[0].top>image.height*.32 &&
       cards.slice(1).every((c,i)=>Math.abs(c.top-cards[i].top-287*image.width/923)<image.width*.02) &&
       result.cards.every((c,i)=>!c.slot || c.slot===slots[i])){
      result.cards.forEach((c,i)=>{c.slot=slots[i];});
    }
    result.cards.forEach((card,i)=>Object.defineProperty(card,'keys',{value:fieldKeys(cards[i],result.lang)}));
    return result;
  }
  function register(image,top,bank){
      // Single-card crops may lose either side margin. Use the cyan skill bar
      // (reference x=431..873) to recover both scale and horizontal offset.
      const frames=[[0,image.width/923]];
      if(image.height<image.width*1.18){
        let left=image.width,right=0;
        for(let x=Math.floor(image.width*.38);x<image.width;x++){
          let hits=0;
          for(let y=73;y<145;y+=2){
            const i=4*(Math.round(top+y*image.width/923)*image.width+x);
            const [r,g,b]=image.data.subarray(i,i+3);
            if(r<165 && g>150 && b>180 && b-r>65) hits++;
          }
          if(hits>=3){left=Math.min(left,x);right=x;}
        }
        const scale=(right-left+1)/442;
        if(scale>image.width/1050 && scale<image.width/780) frames.push([left-431*scale,scale]);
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
      const tags=Object.fromEntries(Object.entries(ref.tags).map(([id,list])=>[id,list.slice()]));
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
    let best=0,next=0,id='';
    for(const [key,refs] of tagCache.get(templates)){
      let score=0;
      for(const ref of refs){
        let dot=0;
        for(let i=0;i<input.length;i++)dot+=input[i]*ref[i];
        score=Math.max(score,dot);
      }
      if(score>best){next=best;best=score;id=key;}
      else next=Math.max(next,score);
    }
    // A near-identical glyph is the same tag from another image decoder.
    // Different tags in the bank never score above .98 against each other.
    if(best>.995 && best-next>.015)return id;
    return best>(lang==='zh-TW' ? .96 : .94) && best-next>.035?id:'';
  }
  function readTag(p,templates,lang) {
    if(p.white<450) return p.plain>1500 ? '' : null;
    if(lang==='en'||lang==='zh-TW'){
      const exact=Object.keys(templates).filter(id=>templates[id].includes(p.hash));
      if(exact.length)return exact.length===1?exact[0]:'';
      return alignedTag(p.hash,templates,lang);
    }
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
    const languages=Object.keys(bank.languages);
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
    const ranks=languages.map(lang=>{
      const ref=bank.languages[lang];
      let score=0;
      for(const c of cards) {
        for(const tag of c.tags)if(tag.white>=450)score+=match(tag,ref.tags,Infinity).score;
        for(const p of c.skills) if(p.cyan>600) score+=match(p,ref.skills,Infinity).score;
      }
      return {lang,score};
    }).sort((a,b)=>a.score-b.score);
    const lang=language||(english?'en':ranks[0].lang), ref=bank.languages[lang];
    return {lang,cards:cards.map(c=>({
      top:c.top,slot:match(c.slot,bank.slots,1.8).id,
      tags:c.tags.map(p=>ref.verified?.tags?.[p.hash] || readTag(p,tagTemplates(ref),lang)),
      stats:c.stats.map(({icon,value})=>value.ink<35 ? null : {
        type:match(icon,bank.icons,.48).id,value:readValue(value)
      }),
      skills:c.skills.map(p=>{
        if(p.cyan<600) return null;
        const reviewed=ref.verified?.skills?.[p.hash];
        if(reviewed && names.skills[reviewed].isBest===p.orange)
          return {id:reviewed,orange:p.orange,suggestions:[]};
        const id=match(p,ref.skills,p.orange ? .25:.72).id;
        const valid=id && names.skills[id].isBest===p.orange && ref.skills[id].some(hash=>localMatch(p.hash,hash));
        return {id:valid?id:'',orange:p.orange, suggestions:valid?[]:fragments(p,ref,names)};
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
      const valid=kind==='skill'?Object.hasOwn(names.skills,id):
        kind==='tag'?Object.hasOwn(names.tags,id):
        kind==='slot'?['手繩','領巾','胸針'].includes(id):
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
    const ref={};
    for(const [k,id] of memory){
      if(k.startsWith(lang+':'+kind+':'))(ref[id]??=[]).push(k.slice(k.lastIndexOf(':')+1));
    }
    const id=match({hash},ref,limits[kind]).id;
    if(!id)return '';
    if(kind==='skill'&&!ref[id].some(other=>localMatch(hash,other)))return '';
    if(kind==='tag')return readTag({hash,white:500},ref);
    return id;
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
    const parts=[];
    if(bytes[0]===0xff && bytes[1]===0xd8){
      let at=2;
      parts.push(bytes.subarray(0,2));
      while(at+4<=bytes.length && bytes[at]===0xff && bytes[at+1]!==0xda){
        const end=at+2+(bytes[at+2]<<8|bytes[at+3]);
        if(bytes[at+1]!==0xe2 || text(at+4,11)!=='ICC_PROFILE')parts.push(bytes.subarray(at,end));
        at=end;
      }
      parts.push(bytes.subarray(at));
    }else if(text(1,3)==='PNG'){
      let at=8;
      parts.push(bytes.subarray(0,8));
      while(at+12<=bytes.length){
        const end=at+12+((bytes[at]<<24|bytes[at+1]<<16|bytes[at+2]<<8|bytes[at+3])>>>0);
        if(!['iCCP','gAMA','cHRM','cICP'].includes(text(at+4,4)))parts.push(bytes.subarray(at,end));
        at=end;
      }
    }else return bytes;
    const out=new Uint8Array(parts.reduce((sum,part)=>sum+part.length,0));
    let offset=0;
    for(const part of parts){out.set(part,offset);offset+=part.length;}
    return out;
  }
  return {untagged,gridRows,panels,similar,fingerprint,fieldKeys,corrections,applyCorrections,locate,register,features,fragments,readTag,read};
})();
if(typeof module!=='undefined') module.exports=GearScan;
