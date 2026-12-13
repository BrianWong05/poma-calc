// Text recognition is independent of the screenshot template bank.
const GearOCR=(()=>{
  const codes={'zh-TW':'chi_tra',ja:'jpn',en:'eng'};
  const norm=t=>t.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
  function distance(a,b){
    let row=Array.from({length:b.length+1},(_,i)=>i);
    for(let i=1;i<=a.length;i++){
      const next=[i];
      for(let j=1;j<=b.length;j++)next.push(Math.min(next[j-1]+1,row[j]+1,row[j-1]+Number(a[i-1]!==b[j-1])));
      row=next;
    }
    return row[b.length];
  }
  // The English OCR model has no arrow glyph and reads "↑" as "1", "t",
  // "T", "+" or "©". Tiers are single digits, so a token between "Moves"
  // and the percentage, or a lone one after a clipped "Moves", is the arrow.
  const arrow=text=>text
    .replace(/(Moves?)\s*[1tT+©]{1,2}\s*(?=[1-5]\s*%+\s*$)/i,'$1 ↑ ')
    .replace(/(Moves?)\s+[1tT+©]{1,2}\s*$/i,'$1 ↑');
  function match(text,lang,names,channel=false){
    if(lang==='ja')text=text.normalize('NFKC').replace(/\s/g,'')
      .replace(/ソーン時/g,'ゾーン時').replace(/ヨ39?%$/,'3%').replace(/技1([1-5]9?%)$/,'技$1');
    // Restrict substitutions to fixed game terminology. Keep the condition,
    // move category and percentage separate when merging partial reads.
    if(channel && lang==='ja')text=text
      .replace(/(?:[日昌巳晶星]|BB)技/g,'B技')
      .replace(/([技時])[戚臓成左大服朋基蔵][力カ]/g,'$1威力')
      .replace(/ソゾーン|ゾソーン/g,'ゾーン')
      .replace(/B技[怠悪]所時/g,'B技急所時')
      .replace(/P技B技軽[洗江]/g,'P技B技軽減');
    // "Moves" and "S-Moves" are different skills. A "$" is a misread "S";
    // any other symbol before the hyphen leaves the pair undecided.
    let stray=false;
    if(lang==='en'){
      text=text.replace(/\$(?=\s*[-–—]?\s*Moves?)/g,'S');
      stray=/[^\w\s]\s*[-–—]\s*Moves?/.test(text);
    }
    if(channel && lang==='en')text=text.replace(/^W[I1]{1,2}Z(?=\s*Change)/i,'WTZ');
    if(channel && lang==='zh-TW')text=text.normalize('NFKC').replace(/\s/g,'')
      .replace(/([1-5])\.?96$/,'$1%').replace(/([1-5])%[wW]$/,'$1%')
      .replace(/紹式/g,'招式').replace(/招式.力[繼提旨糧弱錄所]升/g,'招式威力提升')
      .replace(/雇性/g,'屬性').replace(/柏組招式/g,'拍組招式');
    const raw=text.normalize('NFKC').replace(/\s/g,'').replace(/%+$/,'%')
      .replace(/([1-5])9%$/,'$1%').replace(/(moves)1([1-5])%$/i,'$1$2%');
    // A trailing digit without the percent sign can be a clipped glyph.
    const pct=raw.match(/(?<![0-9])([1-5])%$/)?.[1];
    let body=norm(raw.replace(/[0-9]\s*%?\s*$/,''));
    if(lang==='en')body=body.replace(/5move/g,'smove').replace(/movest$/,'moves').replace(/moves1$/,'moves');
    if(body.length<3)return {id:'',suggestions:[],score:0};
    const groups=new Map();
    for(const [id,x] of Object.entries(names.skills)){
      const label=norm(x[lang].replace(/[0-9][%％]$/,''));
      if(!groups.has(label))groups.set(label,{score:1-distance(body,label)/Math.max(body.length,label.length),ids:[]});
      groups.get(label).ids.push(id);
    }
    const [first,second]=[...groups.values()].sort((a,b)=>b.score-a.score);
    // Long scrolling lines may expose only the middle of the condition.
    // Rank literal fragments without using them as proof of a tier.
    if(body.length>=5 && first.score<1){
      const partial=[...groups].filter(([label])=>label.includes(body));
      if(partial.length)return {id:'',score:0.85,suggestions:partial.flatMap(([,g])=>g.ids)};
    }
    const id=first.ids.find(k=>String(names.skills[k].percent)===pct);
    const clear=first.score===1 || first.score>=.8 && first.score-second.score>=.055;
    return {id:clear&&id&&!stray?id:'',score:first.score,suggestions:first.score<.48?[]:[...first.ids,...(clear?[]:second.ids)]};
  }
  // Combine independent observations only when the same skill family and
  // the same visible tier recur. Never infer a tier from colour alone.
  function consensus(readings,names,orange){
    const votes=new Map(),tiers=new Map();
    for(const {line,hit} of readings){
      const digits=line.normalize('NFKC').replace(/\s/g,'').match(/(?<!\d)([1-5])(?:9?%+|96)$/);
      if(digits)tiers.set(digits[1],(tiers.get(digits[1])||0)+1);
      const families=new Set(hit.suggestions.map(id=>id.slice(0,6)));
      if(hit.score<.8 || families.size!==1)continue;
      const family=[...families][0];
      const vote=votes.get(family)||{count:0,best:0};
      vote.count++;
      vote.best=Math.max(vote.best,hit.score);
      votes.set(family,vote);
    }
    if(votes.size!==1 || tiers.size!==1)return '';
    const [[family,vote]] = votes, [[tier,count]] = tiers;
    const id=family+'0'+tier;
    return vote.count>=2 && vote.best>=.9 && count>=2 && names.skills[id]?.isBest===orange?id:'';
  }
  // Cropped feather comparisons can show cyan effects in the right column.
  // Require three equally spaced bars below the stats, with no team header.
  function comparisonRows({width:w,height:h,data}){
    if(h<w || h>w*1.5)return [];
    const rows=[];
    let top;
    for(let y=Math.floor(h*.6);y<=h;y++){
      let count=0;
      for(let x=Math.floor(w*.54);x<w*.895;x++){
        const i=4*(y*w+x);
        if(data[i]<90 && data[i+1]>180 && data[i+2]>200)count++;
      }
      if(count>w*.045)top??=y;
      else if(top!==undefined){
        if(y-top>w*.03 && y-top<w*.05)rows.push({x:Math.round(w*.54),y:top,w:Math.round(w*.355),h:y-top,violet:false});
        top=undefined;
      }
    }
    return rows.length===3 && rows.slice(1).every((r,i)=>Math.abs(r.y-rows[i].y-w*.084)<w*.008)?rows:[];
  }
  // Find long runs of cyan (gear cards) or violet (new feather effects).
  function lines({width:w,height:h,data}){
    const boxes=[];
    for(const violet of [false,true]){
      let run=null;
      for(let y=0;y<=h;y++){
        let n=0,left=w,right=0;
        if(y<h)for(let x=Math.floor(w*(violet?.54:.06));x<w*(violet?.895:.97);x++){
          const i=4*(y*w+x),r=data[i],g=data[i+1],b=data[i+2];
          if(violet?b>185&&b-g>55&&b-r>48&&g>72:g>156&&b>180&&g-r>90&&b-r>110){
            left=Math.min(left,x);right=x;n++;
          }
        }
        if(n>w*.055){
          if(!run)run={y,rows:[]};
          run.rows.push([left,right]);
        }else if(run){
          const height=y-run.y;
          if(height>w*.014&&height<w*.095){
            const median=a=>a.sort((a,b)=>a-b)[Math.floor(a.length/2)];
            let x=median(run.rows.map(a=>a[0])),end=median(run.rows.map(a=>a[1]));
            if(!violet&&x>w*.24 && end>w*.89)x=Math.max(x,Math.round(w*.465));
            if((end-x)/height>(violet?6:9) && (end-x)/height<15 && end-x>w*.25&&end-x<.88*w&&(!violet||x>w*.42))boxes.push({x,y:run.y,w:end-x+1,h:height,violet});
          }
          run=null;
        }
      }
    }
    const sorted=boxes.sort((a,b)=>a.y-b.y);
    // The purple tag rows are closer together than the effect rows.
    const effects=sorted.filter(b=>b.violet && b.y>h*.55 && b.w>w*.30);
    if(effects.length){
      // Locked effects remain cyan on the purple result side. Recover only
      // aligned neighbours, never the previous effects in the left column.
      if(effects.length===2){
        const [first,last]=effects,step=last.y-first.y;
        const spacing=Math.round(w*.062);
        // Both columns can be cyan on the same row, so inspect only the
        // upper and lower edges inside the right-hand plaque.
        const cyanEdge=y=>{
          let count=0;
          for(let x=first.x;x<first.x+first.w;x++){
            const p=4*(y*w+x);
            if(data[p+1]>156 && data[p+2]>180 && data[p+1]-data[p]>90)count++;
          }
          return count>first.w*.55;
        };
        const gap=Math.abs(step-2*spacing)<spacing*.12;
        if(gap || Math.abs(step-spacing)<spacing*.12){
          const candidates=gap?[Math.round((first.y+last.y)/2)]:[first.y-step,last.y+step];
          const locked=candidates.filter(y=>y>h*.55 && y+first.h<h &&
            cyanEdge(y+2) && cyanEdge(y+first.h-3));
          if(locked.length===1)return [...effects,{...first,y:locked[0]-1,violet:false}].sort((a,b)=>a.y-b.y);
        }
      }
      return effects.slice(-3);
    }
    return sorted.filter(b=>!b.violet);
  }
  function pixels(image,box,alternate=false){
    const {x,y,w,h,violet}=box;
    const height=74,width=Math.round(w*54/h)+24,data=new Uint8ClampedArray(width*height*4).fill(255);
    let count=0;
    for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++){
      const k=4*(j*image.width+i);
      if(image.data[k]>200&&image.data[k+1]<163&&image.data[k+2]<138)count++;
    }
    box.orange=count>w*h*.015;
    for(let j=1;j<53;j++)for(let i=2;i<width-26;i++){
      const p=4*((y+Math.floor(j*h/54))*image.width+x+Math.floor(i*h/54));
      const [r,g,b]=image.data.subarray(p,p+3);
      const ink=violet?g>184&&r>178:box.orange?(r>175&&r-g>65&&b<170):(r>169&&g>179&&b>186);
      const k=4*((j+10)*width+i+12);
      if(alternate){
        const contrast=violet?g-152:box.orange?r-g-65:Math.min(r-120,g-140);
        data[k]=data[k+1]=data[k+2]=255-contrast*3.4;
      }else if(ink)data[k]=data[k+1]=data[k+2]=0;
    }
    return {width,height,data};
  }
  // Orange strokes suppress blue, while white English text has more red
  // than the cyan bar. Preserve antialiasing on small JPEGs.
  function channelPixels(image,{x,y,w,h},size,channel,smooth=false){
    const height=size+20,width=Math.round(w*size/h)+20;
    const data=new Uint8ClampedArray(width*height*4).fill(255);
    for(let j=1;j<size-1;j++)for(let i=2;i<width-22;i++){
      const k=4*((y+Math.floor(j*h/size))*image.width+x+Math.floor(i*h/size));
      const a=4*((j+10)*width+i+10);
      let v=image.data[k+channel];
      if(smooth){
        const u=i*h/size, t=j*h/size;
        const fx=u-Math.floor(u),fy=t-Math.floor(t);
        const base=k+channel,below=base+4*image.width;
        const mix=n=>image.data[n]*(1-fx)+image.data[n+4]*fx;
        v=mix(base)*(1-fy)+mix(below)*fy;
      }
      data[a]=data[a+1]=data[a+2]=channel===0?510-2*v:2*v-(channel===2?180:200);
    }
    return {data,width,height};
  }
  // Sharpen at native resolution, before interpolation. White glyphs on
  // violet have more contrast in green, orange ones suppress blue.
  function sharpPixels(image,box,orange,size,power){
    const {x,y,w,h}=box;
    const data=new Uint8ClampedArray(w*h*4);
    const channel=orange?2:0;
    for(let j=0;j<h;j++)for(let i=0;i<w;i++){
      const pos=4*((y+j)*image.width+x+i)+(box.violet?1:channel);
      const value=image.data[pos];
      let sum=0;
      for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)
        sum+=image.data[pos+4*(dy*image.width+dx)]??value;
      data[4*(j*w+i)+channel]=value+power*(value-sum/9);
    }
    return channelPixels({width:w,height:h,data},{x:0,y:0,w,h},size,channel,true);
  }
  function sharpReading(text,names){
    // Sharpening can separate a dot or a loop from the percent glyph.
    // Never infer a percentage from a bare trailing digit.
    const line=text.normalize('NFKC').replace(/\s/g,'')
      .replace(/([1-5])\.?(9?%)6?@?$/,'$1$2');
    return {line,hit:match(line,'zh-TW',names,true)};
  }
  function sharpVote(readings,names,orange){
    const hits=readings.filter(r=>r.hit.id);
    if(hits.length<2 || new Set(hits.map(r=>r.hit.id)).size!==1)return null;
    const skill=names.skills[hits[0].hit.id];
    if(skill.isBest!==orange)return null;
    for(const {line} of readings){
      const tier=line.normalize('NFKC').replace(/\s/g,'').match(/(?<!\d)([1-5])(?:9?%+|96)$/)?.[1];
      if(tier && Number(tier)!==skill.percent)return null;
    }
    return hits.reduce((a,b)=>a.hit.score>=b.hit.score?a:b);
  }
  // Normalize each visible caption independently of its card and screen size.
  // Sample the glyph interiors, excluding the frame and the lock at the left.
  function caption(image,box){
    const {x,y,w,h,violet}=box;
    if(h<10 || w<100 || x<0 || y<0 || x+w>image.width || y+h>image.height)return null;
    const cells=new Float32Array(1600);
    let red=0;
    for(let j=0;j<h;j++)for(let i=Math.ceil(w*.05);i<w;i++){
      const k=4*((y+j)*image.width+x+i);
      if(image.data[k]-image.data[k+1]>55)red++;
    }
    const mode=violet?'v':red>w*h*.012?'o':'b';
    let total=0;
    for(let j=0;j<30;j++)for(let i=0;i<480;i++){
      const px=x+Math.floor(w*(.042+.947*(i+.5)/480));
      const py=y+Math.floor(h*(.1+.8*(j+.5)/30));
      const k=4*(py*image.width+px);
      const v=Math.max(0,mode==='o'?image.data[k]-image.data[k+1]-12:
        mode==='v'?image.data[k+1]-135:image.data[k]-100);
      cells[Math.floor(j/3)*160+Math.floor(i/3)]+=v;
      total+=v;
    }
    if(total<48000)return null;
    const rms=Math.sqrt(cells.reduce((sum,v)=>sum+v*v,0)/cells.length);
    return mode+Array.from(cells,v=>Math.min(15,Math.round(6*v/rms)).toString(16)).join('');
  }
  // Resizing and rounding the crop can move letters by one grid cell.
  // Score both the full line and its worst short segment so a changed
  // condition or percentage cannot hide inside a long shared suffix.
  const captionCache=new WeakMap();
  const decode=hash=>Uint8Array.from(hash.slice(1),c=>parseInt(c,16));
  function captionDistance(a,b,limit){
    let best=limit;
    for(const dy of [0,-1,1,-.5,.5])for(const dx of [0,-1,1,-.5,.5]){
      let total=0,peak=0;
      const shift=Math.floor(dy)*160+Math.floor(dx);
      const sy=Number.isInteger(dy)?0:160,sx=Number.isInteger(dx)?0:1;
      for(let x=1;x<159;x+=8){
        let block=0;
        for(let y=1;y<9;y++)for(let i=y*160+x;i<y*160+Math.min(159,x+8);i++){
          const j=i+shift;
          const d=a[i]-(b[j]+b[j+sx]+b[j+sy]+b[j+sx+sy])*.25;
          block+=d*d;
        }
        total+=block;
        peak=Math.max(peak,block);
        if(total+peak*2>=best*1264)break;
      }
      best=Math.min(best,(total+peak*2)/1264);
    }
    return best;
  }
  function lookupCaption(hash,templates){
    if(!hash || !templates)return null;
    if(!captionCache.has(templates)){
      captionCache.set(templates,Object.entries(templates).map(([id,list])=>
        [id,list.map(ref=>({ref,cells:decode(ref)}))]));
    }
    const input=decode(hash);
    let best=Infinity,next=Infinity,id='';
    const scores=[];
    for(const [key,examples] of captionCache.get(templates)){
      let score=Infinity;
      for(const {ref,cells} of examples){
        if(hash[0]!==ref[0])continue;
        if(hash===ref){score=0;break;}
        score=Math.min(score,Math.max(.001,captionDistance(input,cells,score)));
      }
      scores.push([key,score]);
      if(score<best){next=best;best=score;id=key;}
      else next=Math.min(next,score);
    }
    if(!id || best>=next*.85 || best>4)return null;
    if(scores.some(([key,score])=>key!==id && key.slice(0,6)===id.slice(0,6) && best>=score*.70))return null;
    // Decoders differ by a fraction of a grey level per cell. Different
    // skills in the bank are never closer than 3.8, so .5 is still the same
    // caption.
    return {id,same:best<=.5,score:best};
  }
  // Average the most saturated quarter to isolate the coloured tile from
  // the white glyph and the light green background on compressed captures.
  const iconColours={h:[153,212,164],a:[239,228,122],d:[224,197,128],
    s:[149,201,213],r:[143,171,210],v:[168,141,209]};
  function statIcon(image,top,index){
    const scale=image.width/923, y=84+48*index, pixels=[];
    for(let j=Math.round(top+(y-16)*scale);j<Math.round(top+(y+16)*scale);j++){
      for(let x=Math.round(243*scale);x<Math.round(279*scale);x++){
        const i=4*(j*image.width+x);
        const [r,g,b]=image.data.subarray(i,i+3);
        pixels.push([r,g,b,Math.max(r,g,b)-Math.min(r,g,b)]);
      }
    }
    pixels.sort((a,b)=>b[3]-a[3]);
    const n=Math.floor(pixels.length/4);
    if(!n || pixels[n-1][3]<35)return '';
    const rgb=[0,1,2].map(i=>pixels.slice(0,n).reduce((sum,p)=>sum+p[i],0)/n);
    // Special Defense remains bluer than Sp. Atk even in washed-out captures.
    const ranked=Object.entries(iconColours).map(([id,ref])=>{
      const gap=rgb[2]-rgb[1];
      const incompatible=(id==='s' && gap>24) || (id==='r' && gap<24);
      return [id,incompatible?Infinity:Math.hypot(...rgb.map((v,i)=>v-ref[i]))];
    }).sort((a,b)=>a[1]-b[1]);
    return ranked[0][1]<32 && ranked[0][1]<ranked[1][1]*.75?ranked[0][0]:'';
  }
  // One read can return a valid but wrong number, and so can the template.
  // Fill a value only when two reads agree, or one read agrees with the
  // template. Any disagreement leaves the field pending.
  async function readStat(image,top,index,recognize,template=''){
    let seen='';
    for(const threshold of [85,55,105,125]){
      const text=await recognize(statPixels(image,top,index,threshold),'en');
      const value=text.trim().replace(/^\+\s*/,'');
      if(!/^(?:[1-9][05]|100)$/.test(value))continue;
      if(seen && value!==seen)return '';
      if(seen || value===template)return value;
      seen=value;
    }
    return seen?'':template;
  }
  // A second crop may expose the condition, but cannot establish a hidden tier.
  function fragmentCandidates(lines,lang,names,orange){
    const hits=lines.map(line=>match(line,lang,names,true));
    if(hits.length<2 || hits.some(hit=>hit.score<.75 || new Set(hit.suggestions.map(id=>id.slice(0,6))).size!==1))return [];
    const ids=hits[0].suggestions.filter(id=>names.skills[id].isBest===orange &&
      hits.every(hit=>hit.suggestions.includes(id)));
    return new Set(ids.map(id=>id.slice(0,6))).size===1?ids:[];
  }
  function statPixels(image,top,index,threshold=85){
    const scale=image.width/923;
    const width=180,height=84,data=new Uint8ClampedArray(width*height*4).fill(255);
    for(let y=0;y<60;y++)for(let x=0;x<144;x++){
      const pos=Math.round(top+(69+48*index+y/2)*scale)*image.width+Math.round((282+x/2)*scale);
      const k=4*((y+12)*width+x+18);
      data[k]=data[k+1]=data[k+2]=(image.data[4*pos]-threshold)*2;
    }
    return {width,height,data};
  }
  function tagPixels(image,top,index){
    const width=350,height=80,data=new Uint8ClampedArray(width*height*4).fill(255);
    const scale=image.width/923;
    for(let y=0;y<60;y++)for(let x=0;x<316;x++){
      const pos=Math.round(top+(14+y/2)*scale)*image.width+Math.round((285+213*index+x/2)*scale);
      if(image.data[4*pos]<140){
        const k=((y+10)*width+x+17)*4;
        data[k]=data[k+1]=data[k+2]=0;
      }
    }
    return {width,height,data};
  }
  function tag(text,lang,names){
    const query=norm(text);
    if(!query)return '';
    if((lang==='en' && query.length>=8) || (lang==='ja' && query.length>=5)){
      const matches=Object.keys(names.tags).filter(id=>{
        const label=norm(names.tags[id][lang]);
        return label.startsWith(query) || label.endsWith(query);
      });
      if(matches.length===1)return matches[0];
    }
    const ranked=Object.entries(names.tags).map(([id,t])=>[id,distance(query,norm(t[lang]))]).sort((a,b)=>a[1]-b[1]);
    return ranked[0][1]<ranked[1][1] && ranked[0][1]<=Math.floor(query.length/5)?ranked[0][0]:'';
  }
  function headerPixels(image,top){
    const scale=image.width/923;
    const width=550,height=108,data=new Uint8ClampedArray(width*height*4).fill(255);
    for(let y=0;y<88;y++)for(let x=0;x<530;x++){
      const pos=Math.round(top+(-49+y/2)*scale)*image.width+Math.round((38+x/2)*scale);
      const k=4*((y+10)*width+x+10);
      data[k]=data[k+1]=data[k+2]=255-(image.data[pos*4]-115)*2;
    }
    return {width,height,data};
  }
  // On small JPEGs the cyan strip can split into pieces around the text.
  function rowBox(image,top,i){
    const k=image.width/923;
    const y=Math.round(top+(66+48*i)*k),h=Math.round(40*k);
    if(y+h>image.height)return null;
    return {x:Math.round(431*k),y,w:Math.round(442*k),h,violet:false};
  }
  return {arrow,sharpPixels,sharpReading,sharpVote,statIcon,readStat,fragmentCandidates,comparisonRows,caption,lookupCaption,consensus,channelPixels,statPixels,rowBox,headerPixels,codes,lines,pixels,match,tagPixels,tag};
})();
if(typeof module!=='undefined')module.exports=GearOCR;
