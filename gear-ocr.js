// Find caption regions and compare them with the stored caption patterns.
const GearOCR=(()=>{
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
  // Orange lettering marks the highest tier of an effect.
  function orange(image,{x,y,w,h}){
    let count=0;
    for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++){
      const k=4*(j*image.width+i);
      if(image.data[k]>200&&image.data[k+1]<163&&image.data[k+2]<138)count++;
    }
    return count>w*h*.015;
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
  // On small JPEGs the cyan strip can split into pieces around the text.
  function rowBox(image,top,i){
    const k=image.width/923;
    const y=Math.round(top+(66+48*i)*k),h=Math.round(40*k);
    if(y+h>image.height)return null;
    return {x:Math.round(431*k),y,w:Math.round(442*k),h,violet:false};
  }
  // The tag plaque and the stat value, right of its icon, of a located card.
  function tagBox(image,top,i){
    const k=image.width/923;
    return {x:Math.round((283+213*i)*k),y:Math.round(top+11*k),w:Math.round(164*k),h:Math.round(36*k)};
  }
  function valueBox(image,top,i){
    const k=image.width/923;
    return {x:Math.round(281*k),y:Math.round(top+(66+48*i)*k),w:Math.round(120*k),h:Math.round(36*k)};
  }
  // The gear detail dialog has one layout: its fields sit at fixed offsets
  // from the first effect bar, in units of the bar's width. A filled stat row
  // is yellow and a filled tag is a white plaque; filled is null when a row
  // is neither clearly filled nor clearly empty. The header above the first
  // stat is not yellow, which tells the first bar from a later one.
  function dialog(image,bars){
    const w=Math.max(...bars.map(b=>b.w)),left=Math.min(...bars.map(b=>b.x)),middle=bars[0].y+bars[0].h/2;
    const box=(from,to,offset,height)=>({x:Math.round(left+from*w),y:Math.round(middle+(offset-height/2)*w),
      w:Math.round((to-from)*w),h:Math.round(height*w)});
    const filled=({x,y,w,h},test)=>{
      let count=0;
      for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++){
        const k=4*(j*image.width+i);
        if(test(image.data[k],image.data[k+1],image.data[k+2]))count++;
      }
      return count>w*h*.3?true:count<w*h*.05?false:null;
    };
    const yellow=(r,g,b)=>r>215&&g>195&&b<175&&r-b>55,white=(r,g,b)=>r>235&&g>235&&b>235;
    const tag=i=>box(.56,.98,-1.017+.129*i,.075),name=i=>box(.085,.5,-.4755+.1015*i,.07);
    if(tag(0).y<0 || left+1.04*w>image.width)return null;
    if(!filled(name(0),yellow) || filled(name(-1),yellow)!==false)return null;
    return {tags:[0,1,2].map(i=>({...tag(i),filled:filled(tag(i),white)})),
      stats:[0,1,2].map(i=>({name:name(i),value:box(.86,1.04,-.4755+.1015*i,.07),filled:filled(name(i),yellow)}))};
  }
  const glyphs=typeof module!=='undefined'?require('./data/gear-glyphs'):gearGlyphs;
  // Compare the first glyph of a centred Traditional Chinese type caption.
  // Colour separation removes the white outline around orange lettering.
  function glyphScores(image,box,orange){
    const {x,y,w,h}=box;
    const size=Math.round(w*20/442);
    if(size<7 || size>14 || x<0 || y<0 || x+w>image.width || y+h>image.height)return [];
    const ink=(i,j)=>{
      const k=4*((y+j)*image.width+x+i);
      return Math.max(0,orange?image.data[k]-image.data[k+1]-12:image.data[k]-95);
    };
    let left=Math.ceil(w*.06);
    for(;left<w*.32;left++){
      let count=0;
      for(let j=1;j<h-2;j++)if(ink(left,j)>35)count++;
      if(count>=2)break;
    }
    if(left>=w*.32)return [];
    const scores=[];
    for(const [letter,refs] of Object.entries(glyphs)){
      const ref=Array.from(refs[size],c=>parseInt(c,16)),n=ref.length;
      const mean=ref.reduce((a,b)=>a+b)/n;
      const norm=Math.sqrt(ref.reduce((a,b)=>a+(b-mean)**2,0));
      let best=0;
      for(let dx=-1;dx<=1;dx+=.5)for(let dy=1;dy+size<h;dy+=.5){
        let sum=0,sq=0,dot=0;
        for(let i=0;i<n;i++){
          // Half-pixel alignment compensates for resampling in small screenshots.
          const u=left+dx+i%size,t=dy+Math.floor(i/size);
          const a=Math.floor(u),b=Math.floor(t),c=Math.ceil(u),d=Math.ceil(t);
          const v=(ink(a,b)+ink(a,d)+ink(c,b)+ink(c,d))/4;
          sum+=v;sq+=v*v;dot+=v*(ref[i]-mean);
        }
        const variance=sq-sum*sum/n;
        if(variance>n*225)best=Math.max(best,dot/(norm*Math.sqrt(variance)));
      }
      scores.push({letter,score:best});
    }
    return scores.sort((a,b)=>b.score-a.score);
  }
  // Large blue skill bars and white tag plaques have opposite contrast.
  // Isolate the first character and compare its ink against the same 14px
  // reference set. Only use this fallback for the easily confused 蟲/電.
  function bugGlyph(image,box,tag){
    const {x,y,w,h}=box;
    if(h<32 || x<0 || y<0 || x+w>image.width || y+h>image.height)return false;
    const ink=(i,j)=>{
      const red=image.data[4*((y+j)*image.width+x+i)];
      return Math.max(0,tag?210-red:red-120);
    };
    let left=w,right=0,top=h,bottom=0;
    const inset=Math.round(w*(tag ? .25 : .09));
    for(let j=Math.floor(h*.1);j<h*.91;j++)for(let i=inset;i<w-inset;i++){
      if(ink(i,j)<=45)continue;
      left=Math.min(left,i);right=Math.max(right,i+1);
      top=Math.min(top,j);bottom=Math.max(bottom,j+1);
    }
    const height=bottom-top,width=tag?right-left:height;
    if(height<h*.42 || height>h*.75 || width<height*.8 || width>height*1.2 ||
       (!tag && (left>w*.32 || right-left<height*6)))return false;
    const values=new Float32Array(196);
    for(let j=0;j<14;j++)for(let i=0;i<14;i++){
      let count=0,sum=0;
      for(let v=Math.round(j*height/14);v<Math.round((j+1)*height/14);v++)
        for(let u=Math.round(i*width/14);u<Math.round((i+1)*width/14);u++){
          sum+=ink(left+u,top+v);count++;
        }
      values[j*14+i]=sum/count;
    }
    const mean=values.reduce((a,b)=>a+b)/196;
    const norm=Math.sqrt(values.reduce((a,b)=>a+(b-mean)**2,0));
    if(norm<14*15)return false;
    let bug=0,other=0;
    for(const [letter,refs] of Object.entries(glyphs)){
      const ref=Array.from(refs[14],c=>parseInt(c,16));
      const avg=ref.reduce((a,b)=>a+b)/196;
      let dot=0,sq=0;
      for(let i=0;i<196;i++){
        dot+=(values[i]-mean)*(ref[i]-avg);
        sq+=(ref[i]-avg)**2;
      }
      const score=dot/(norm*Math.sqrt(sq));
      if(letter==='蟲')bug=score;
      else other=Math.max(other,score);
    }
    return bug>=.72 && bug-other>=.16;
  }
  function verifyBugTag(image,box,ranked,tags){
    if(ranked.length<2 || ranked.clipped || ranked[0].score-ranked[1].score<.25)return '';
    const id=ranked[0].id;
    return tags[id]['zh-TW']==='蟲' && bugGlyph(image,box,true)?id:'';
  }
  function verifyType(image,box,orange,ranked,skills){
    if(ranked.length<2 || ranked.clipped || ranked.tiers ||
       ranked[0].score-ranked[1].score<.25)return '';
    const text=skills[ranked[0].id]['zh-TW'];
    if(!glyphs[text[0]] || !text.startsWith('屬性',1))return '';
    // A leading glyph cannot establish the rest of the caption or its tier.
    for(const candidate of ranked.slice(1)){
      if(ranked[0].score-candidate.score>=4)break;
      const alt=skills[candidate.id]['zh-TW'];
      if(!glyphs[alt[0]] || alt[0]===text[0] || alt.slice(1)!==text.slice(1))return '';
    }
    if(!orange && text[0]==='蟲' && bugGlyph(image,box,false))return ranked[0].id;
    const [best,next]=glyphScores(image,box,orange);
    return best?.letter===text[0] && best.score>=.78 && best.score-next.score>=.15
      ? ranked[0].id : '';
  }
  return {verifyBugTag,verifyType,orange,statIcon,comparisonRows,caption,lookupCaption,rowBox,tagBox,valueBox,dialog,lines};
})();
if(typeof module!=='undefined')module.exports=GearOCR;
