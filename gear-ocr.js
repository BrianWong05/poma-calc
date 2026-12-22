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
  const cyanBar=(data,i)=>data[i+1]>156 && data[i+2]>180 && data[i+1]-data[i]>90 && data[i+2]-data[i]>110;
  // Find long runs of cyan (gear cards) or violet (new feather effects).
  function lines({width:w,height:h,data}){
    const boxes=[];
    for(const violet of [false,true]){
      let run=null;
      for(let y=0;y<=h;y++){
        let n=0,left=w,right=0;
        if(y<h)for(let x=Math.floor(w*(violet?.54:.06));x<w*(violet?.895:.97);x++){
          const i=4*(y*w+x),r=data[i],g=data[i+1],b=data[i+2];
          if(violet?b>185&&b-g>55&&b-r>48&&g>72:cyanBar(data,i)){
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
      // Attack is a purer yellow than Defense: darkened, or with stronger
      // colours, one can come as light as the other but keeps its hue.
      const yellow=rgb[0]<rgb[1]*1.09;
      const incompatible=(id==='s' && gap>24) || (id==='r' && gap<24) ||
        (id==='a' && !yellow) || (id==='d' && yellow && gap<-80);
      return [id,incompatible?Infinity:Math.hypot(...rgb.map((v,i)=>v-ref[i]))];
    }).sort((a,b)=>a[1]-b[1]);
    // Sp. Atk is at most 16 bluer than it is green on clean screenshots, and
    // compression can bring Sp. Def down to 17.
    if(ranked[0][0]==='s' && rgb[2]-rgb[1]>=17)return '';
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
    // The padlock right of a bar turns as cyan as the bar itself in some
    // colour conversions. A bar ends at the first column without cyan.
    const length=b=>{
      for(let x=b.x+Math.round(b.w*.85);x<b.x+b.w;x++){
        let y=b.y;
        while(y<b.y+b.h && !cyanBar(image.data,4*(y*image.width+x)))y++;
        if(y===b.y+b.h)return x-b.x;
      }
      return b.w;
    };
    const w=Math.max(...bars.map(length)),left=Math.min(...bars.map(b=>b.x)),middle=bars[0].y+bars[0].h/2;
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
    // Lettering is far darker than its row. An edited picture can make a
    // plaque look unfilled, but an empty row has no lettering at all.
    const lettered=({x,y,w,h})=>{
      const light=[];
      for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)light.push(image.data[4*(j*image.width+i)+1]);
      const middle=light.slice().sort((a,b)=>a-b)[light.length>>1];
      return light.filter(v=>v<middle-60).length>light.length*.015;
    };
    const plaque=area=>{
      const full=filled(area,white);
      return full===false && lettered(area)?null:full;
    };
    const tag=i=>box(.56,.98,-1.017+.129*i,.075),name=i=>box(.085,.5,-.4755+.1015*i,.07);
    if(tag(0).y<0 || left+1.04*w>image.width)return null;
    if(!filled(name(0),yellow) || filled(name(-1),yellow)!==false)return null;
    return {tags:[0,1,2].map(i=>({...tag(i),filled:plaque(tag(i))})),
      stats:[0,1,2].map(i=>({name:name(i),value:box(.86,1.04,-.4755+.1015*i,.07),filled:filled(name(i),yellow)}))};
  }
  // The feather result screen shows the gear before a roll on the left and
  // after it on the right, under three section headers: tags, stats and
  // effects. The headers are dark bars of one width W. On every screenshot
  // seen, full phone screens and crops alike, the second and the third lie
  // .370W and .400W below the one before, and each field sits at a fixed
  // offset from its header. Returns the right column's boxes, each filled
  // true, false (an empty "--" field) or null when unclear, and how many
  // more such screens the picture holds. A screen cropped too closely to
  // place its fields gives {incomplete:true}; any other picture gives null.
  function feather(image){
    const {width:w,height:h,data}=image;
    const teal=i=>data[i]<120 && data[i+1]>=80 && data[i+1]<=175 && data[i+2]>=95 && data[i+2]<=200 &&
      data[i+2]-data[i]>35 && data[i+1]-data[i]>30;
    const light=i=>data[i]>130 && data[i+1]>175 && data[i+2]>175;
    // A header row is teal from end to end apart from its caption. Each end
    // meets the light panel, or the edge of a picture cropped there.
    const rows=[];
    for(let y=0;y<h;y++){
      const runs=[];
      for(let x=0,end=-9;x<w;x++){
        if(!teal(4*(y*w+x)))continue;
        if(x-end>3)runs.push([x,x]);else runs[runs.length-1][1]=x;
        end=x;
      }
      const long=runs.filter(([a,b])=>b-a>=w*.08);
      if(!long.length)continue;
      const L=long[0][0],R=long.at(-1)[1];
      const covered=runs.reduce((sum,[a,b])=>sum+(a>=L && b<=R?b-a+1:0),0);
      if(R-L<w*.25 || covered<(R-L)*.6)continue;
      const left=L>=3 && light(4*(y*w+L-3)),right=R+3<w && light(4*(y*w+R+3));
      rows[y]={L,R,closed:left && right,open:(left || L<3) && (right || R+3>=w)};
    }
    // The rows of a header share their ends. A row or two can fail where an
    // edited picture blurs the rounded ends. Where a crop cuts through a
    // caption only the other end holds, and two screens side by side make
    // the header twice as wide but no taller.
    const bands=kind=>{
      const loose=kind==='open';
      const found=[];
      let band=null,missed=0;
      const close=()=>{
        if(band && band.bottom-band.top+1>=(loose?w*.01:(band.R-band.L)*.03))found.push({y:(band.top+band.bottom)/2,L:band.L,R:band.R});
        band=null;
        missed=0;
      };
      for(let y=0;y<h;y++){
        const row=rows[y]?.[kind] && rows[y];
        const near=end=>Math.abs(row[end]-band.last[end])<=4;
        if(row && band && (loose?near('L') || near('R'):near('L') && near('R'))){
          Object.assign(band,{last:row,bottom:y,L:Math.min(band.L,row.L),R:Math.max(band.R,row.R)});
          missed=0;
          continue;
        }
        if(!row && band && ++missed<=2)continue;
        close();
        if(row)band={last:row,top:y,bottom:y,L:row.L,R:row.R};
      }
      close();
      return found;
    };
    const same=(a,b)=>Math.abs(b.L-a.L)<=(a.R-a.L)*.01 && Math.abs(b.R-a.R)<=(a.R-a.L)*.01;
    // Fields lie at fixed fractions of the header's width.
    const place=(head,y,height,from,to)=>{
      const W=head.R-head.L;
      return {x:Math.round(head.L+from*W),y:Math.round(y-height*W/2),w:Math.round((to-from)*W),h:Math.round(height*W)};
    };
    const share=(area,test)=>{
      if(!inside(image,area))return NaN;
      let count=0;
      for(let j=area.y;j<area.y+area.h;j++)for(let i=area.x;i<area.x+area.w;i++){
        const k=4*(j*w+i);
        if(test(data[k],data[k+1],data[k+2]))count++;
      }
      return count/(area.w*area.h);
    };
    // Other dark bars may lie between the headers.
    const triples=(list,fits)=>list.flatMap((a,i)=>list.slice(i+1).flatMap((b,j)=>
      list.slice(i+j+2).filter(c=>same(a,b) && same(a,c) && fits(a,b,c)).map(c=>[a,b,c])));
    const screens=triples(bands('closed'),(a,b,c)=>{
      const W=a.R-a.L;
      return Math.abs(b.y-a.y-.370*W)<=.008*W && Math.abs(c.y-b.y-.400*W)<=.008*W;
    });
    if(!screens.length){
      // A crop that cuts the panel's sides leaves the ratio of the gaps.
      const open=bands('open');
      const cut=triples(open,(a,b,c)=>{
        const W=a.R-a.L,gap=c.y-b.y,ratio=(b.y-a.y)/gap;
        return ratio>.89 && ratio<.96 && gap>=.12*W && gap<=1.2*W;
      });
      // One that drops the tags header leaves the stats header .400W above
      // the effects header, as on the detail dialog. Only this screen
      // shows each stat row in two yellow columns with a gap between.
      const yellow=(r,g,b)=>r>150 && g>150 && (r+g)/2-b>50;
      const split=(a,b)=>{
        const W=a.R-a.L;
        return same(a,b) && Math.abs(b.y-a.y-.400*W)<=.008*W && [0,1,2].every(i=>{
          const y=a.y+(.1052+.0825*i)*W,part=(from,to)=>share(place(a,y,.02,from,to),yellow);
          return part(.1,.4)>.5 && part(.47,.52)<.1 && part(.6,.82)>.5;
        });
      };
      return cut.length || open.some((a,i)=>open.slice(i+1).some(b=>split(a,b)))?{incomplete:true}:null;
    }
    // Further screens lie wholly below, above or beside the first.
    const apart=(s,t)=>s[0].y>t[2].y || s[2].y<t[0].y || s[0].L>t[0].R || s[0].R<t[0].L;
    const kept=[];
    for(const s of screens)if(kept.every(t=>apart(s,t)))kept.push(s);
    const [a,b,c]=kept[0],W=a.R-a.L;
    const box=(y,height,from,to)=>place(a,y,height,from,to);
    // The median colour of an area's light pixels leaves out its lettering.
    const background=area=>{
      if(!inside(image,area))return null;
      const channels=[[],[],[]];
      for(let j=area.y;j<area.y+area.h;j++)for(let i=area.x;i<area.x+area.w;i++){
        const k=4*(j*w+i);
        if(data[k]>140 && data[k+1]>140)for(const n of [0,1,2])channels[n].push(data[k+n]);
      }
      return channels[0].length*2>=area.w*area.h?channels.map(list=>list.sort((p,q)=>p-q)[list.length>>1]):null;
    };
    // An empty field is slate grey, a tag icon is coloured and an effect
    // sits on a cyan or violet bar.
    const slate=(r,g,b)=>r>=110 && r<=180 && g-r>=25 && g-r<=70 && b-g>=5 && b-g<=35;
    const vivid=(r,g,b)=>Math.max(r,g,b)-Math.min(r,g,b)>70;
    const cyan=(r,g,b)=>g>156 && b>180 && g-r>90 && b-r>110,violet=(r,g,b)=>b>185 && b-g>55 && b-r>48 && g>72;
    return {
      others:kept.length-1,
      tags:[0,1,2].map(i=>{
        const y=a.y+(.0973+.0746*i)*W,icon=box(y,.03,.56,.59);
        return {...box(y,.046,.598,.97),filled:share(icon,vivid)>.4?true:share(icon,slate)>.6?false:null};
      }),
      stats:[0,1,2].map(i=>{
        const y=b.y+(.1052+.0825*i)*W,value=box(y,.056,.83,.97);
        // A stat row is yellow with its value on a paler cell, and an empty
        // row is one even yellow. Comparing the two cells still holds when
        // an edit makes the whole picture lighter or duller.
        const label=background(box(y,.056,.71,.822)),cell=background(value);
        const contrast=label && cell && (label[0]+label[1])/2-label[2]>40?cell[2]-label[2]:NaN;
        return {name:box(y,.056,.611,.822),value,filled:contrast>30?true:Math.abs(contrast)<10?false:null};
      }),
      skills:[0,1,2].map(i=>{
        const bar=box(c.y+(.107+.101*i)*W,.0528,.545,.974),blue=share(bar,cyan),purple=share(bar,violet);
        return {...bar,violet:purple>blue,filled:blue+purple>.2?true:share(bar,slate)>.6?false:null};
      }),
    };
  }
  const glyphs=typeof module!=='undefined'?require('./data/gear-glyphs'):gearGlyphs;
  const tagGlyphs=typeof module!=='undefined'?require('./data/gear-tag-glyphs'):gearTagGlyphs;
  // Ink that varies less than this (standard deviation, 0-255 scale) is
  // background, not a letter.
  const INK_SPREAD=15;
  const inside=(image,{x,y,w,h})=>x>=0 && y>=0 && x+w<=image.width && y+h<=image.height;
  // Mean-centred reference pixels and their vector length, for correlation.
  const references={};
  function reference(letter,size){
    const key=letter+size;
    if(!references[key]){
      const ref=Array.from(glyphs[letter][size],c=>parseInt(c,16));
      const mean=ref.reduce((a,b)=>a+b)/ref.length;
      const values=ref.map(v=>v-mean);
      references[key]={values,norm:Math.sqrt(values.reduce((a,b)=>a+b*b,0))};
    }
    return references[key];
  }
  // Compare the first glyph of a centred Traditional Chinese type caption.
  // Colour separation removes the white outline around orange lettering.
  function glyphScores(image,box,orange){
    const {x,y,w,h}=box;
    const size=Math.round(w*20/442);
    if(size<7 || size>14 || !inside(image,box))return [];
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
    for(const letter of Object.keys(glyphs)){
      const {values:ref,norm}=reference(letter,size),n=ref.length;
      let best=0;
      for(let dx=-1;dx<=1;dx+=.5)for(let dy=1;dy+size<h;dy+=.5){
        let sum=0,sq=0,dot=0;
        for(let i=0;i<n;i++){
          // Half-pixel alignment compensates for resampling in small screenshots.
          const u=left+dx+i%size,t=dy+Math.floor(i/size);
          const a=Math.floor(u),b=Math.floor(t),c=Math.ceil(u),d=Math.ceil(t);
          const v=(ink(a,b)+ink(a,d)+ink(c,b)+ink(c,d))/4;
          sum+=v;sq+=v*v;dot+=v*ref[i];
        }
        const variance=sq-sum*sum/n;
        if(variance>n*INK_SPREAD**2)best=Math.max(best,dot/(norm*Math.sqrt(variance)));
      }
      scores.push({letter,score:best});
    }
    return scores.sort((a,b)=>b.score-a.score);
  }
  // Mean ink of n x n blocks over a box whose edges may fall between pixels.
  // Each pixel counts by the share of it inside the block, so a glyph
  // smaller than n pixels still fills every block.
  function blocks(ink,left,top,width,height,n){
    const values=new Float32Array(n*n);
    for(let j=0;j<n;j++){
      const y0=top+j*height/n,y1=top+(j+1)*height/n;
      for(let i=0;i<n;i++){
        const x0=left+i*width/n,x1=left+(i+1)*width/n;
        let sum=0;
        for(let v=Math.floor(y0);v<y1;v++){
          const share=Math.min(v+1,y1)-Math.max(v,y0);
          for(let u=Math.floor(x0);u<x1;u++)sum+=share*(Math.min(u+1,x1)-Math.max(u,x0))*ink(u,v);
        }
        values[j*n+i]=sum/((x1-x0)*(y1-y0));
      }
    }
    return values;
  }
  // Large skill bars and white tag plaques have opposite contrast.
  // Isolate the first character, average it into 14x14 blocks and compare it
  // with the same reference set. Use this for skill bars and tags. Returns
  // the correlation with letter and the best one with any other type glyph,
  // or null where no single square glyph is found.
  function glyphMatch(image,box,tag,letter,orange){
    const {x,y,w,h}=box;
    // Plaques from 16 px and bars from 20 px were measured (see below).
    // Smaller plaques stay pending; smaller skill bars are left to the
    // sliding comparison in glyphScores.
    if(h<(tag?16:20) || !inside(image,box))return null;
    // Lettering is dark on white plaques and light on blue bars. Orange
    // lettering has a white outline, which colour separation removes. Above
    // 45 counts as lettering rather than background or blur.
    const ink=(i,j)=>{
      const k=4*((y+j)*image.width+x+i);
      return Math.max(0,tag?210-image.data[k]:orange?image.data[k]-image.data[k+1]-12:image.data[k]-120);
    };
    // Skip the top and bottom edges of the plaque or bar.
    const above=Math.floor(h*.1),below=h*.91;
    const marked=i=>{
      for(let j=above;j<below;j++)if(ink(i,j)>45)return true;
      return false;
    };
    // A one-glyph tag sits in the middle half of its plaque, clear of the
    // plaque's edges. A skill caption can start right after the bar's light
    // left edge, so scanning begins at the first empty column after that
    // edge: starting further in could skip the first glyph and read the
    // second, as in 玉蟲領域時.
    let start=Math.round(w*.25);
    const end=w-Math.round(w*(tag?.25:.09));
    if(!tag){
      start=0;
      while(start<w*.03 && marked(start))start++;
      if(start>=w*.03)return null;
    }
    let left=w,right=0,top=h,bottom=0;
    for(let j=above;j<below;j++)for(let i=start;i<end;i++){
      if(ink(i,j)<=45)continue;
      left=Math.min(left,i);right=Math.max(right,i+1);
      top=Math.min(top,j);bottom=Math.max(bottom,j+1);
    }
    // Glyphs are square and fill about half the height. A tag must be a
    // single glyph; a skill's first glyph is followed by the rest of its
    // caption, at least six glyphs long and starting in the left third.
    const height=bottom-top,width=tag?right-left:height;
    if(height<h*.42 || height>h*.75 || width<height*.8 || width>height*1.2 ||
       (!tag && (left>w*.32 || right-left<height*6)))return null;
    // A resize can spread a stroke over two rows and leave the outer one
    // too faint to count, which shifts every block by a pixel. Move each
    // edge out by the share of the strongest ink found in the last row or
    // column and the one beyond it, so the box keeps the same place on the
    // glyph whatever the size.
    let peak=0;
    for(let j=top;j<bottom;j++)for(let i=left;i<Math.min(right,left+width);i++)peak=Math.max(peak,ink(i,j));
    const column=i=>{
      if(i<start || i>=end)return 0;
      let most=0;
      for(let j=top;j<bottom;j++)most=Math.max(most,ink(i,j));
      return Math.min(1,most/peak);
    };
    const row=j=>{
      if(j<above || j>=below)return 0;
      let most=0;
      for(let i=left;i<right;i++)most=Math.max(most,ink(i,j));
      return Math.min(1,most/peak);
    };
    const x0=left+1-column(left)-column(left-1),y0=top+1-row(top)-row(top-1);
    const size=bottom-1+row(bottom-1)+row(bottom)-y0;
    // A skill's first glyph is taken as square: the next one follows it.
    const across=tag?right-1+column(right-1)+column(right)-x0:size;
    const values=blocks(ink,x0,y0,across,size,14);
    const mean=values.reduce((a,b)=>a+b)/196;
    const norm=Math.sqrt(values.reduce((a,b)=>a+(b-mean)**2,0));
    if(!(norm>=Math.sqrt(196)*INK_SPREAD))return null;
    let target=0,other=0;
    for(const key of Object.keys(glyphs)){
      const ref=reference(key,14);
      let dot=0;
      for(let i=0;i<196;i++)dot+=(values[i]-mean)*ref.values[i];
      const score=dot/(norm*ref.norm);
      if(key===letter)target=score;
      else other=Math.max(other,score);
    }
    return {target,other};
  }
  // For single-character tags check the OCR leader against all type glyphs.
  function matchesGlyph(image,box,tag,letter,lead,orange=false){
    const match=glyphMatch(image,box,tag,letter,orange);
    if(!match)return false;
    const {target,other}=match;
    // Measured on the tuning screenshots (feather screens and team cards),
    // each also resized to several widths (410 to 1170 px and 400 to 540
    // px). 216 蟲 plaques (23 screenshots, 16 to 54 px high) scored .58-.73
    // as 蟲 and .17 or more above the next glyph; 2399 other one-glyph
    // plaques scored at most .63 as 蟲 and never had it as the best match.
    // 30 blue 蟲 bars (20 to 60 px high) scored .58 or more and .16 or more
    // above the next glyph; where 蟲 was the best match on 442 other blue
    // bars it led by .02 at most. Orange 蟲 bars led by only .15-.28 and
    // other orange bars had 蟲 ahead by up to .11, too close to tell apart,
    // so orange captions take the general rule below. Under it no other
    // glyph on 3806 blue and 2586 orange bars scored above .61 or led by
    // more than .08.
    if(letter==='蟲' && !orange && target>=.55 && target-other>=.16)return true;
    // Feather plaques can lose fine strokes. Require a larger separation
    // from every competing shape and a clear OCR lead in this case.
    return lead>=2 && target>=.68 && target-other>=.30;
  }
  function verifyTypeTag(image,box,ranked,tags){
    if(ranked.length<2 || ranked.clipped)return '';
    const lead=ranked[0].score-ranked[1].score;
    const id=ranked[0].id,letter=tags[id]['zh-TW'];
    if(glyphs[letter] && matchesGlyph(image,box,true,letter,lead))return id;
    // On plaques about 20 px high the OCR can rank 電 up to .7 ahead of a
    // real 蟲. The 蟲 check does not rest on the OCR's lead, so it may
    // also settle 蟲 from close behind the first reading.
    const bug=ranked.find(r=>tags[r.id]['zh-TW']==='蟲');
    if(!bug || ranked[0].score-bug.score>=1)return '';
    return matchesGlyph(image,box,true,'蟲',0)?bug.id:'';
  }
  // Whether a plaque shows one square glyph that looks more like letter
  // than like any other type glyph. This is no proof of the letter. It
  // rules out a longer tag the OCR read as one glyph, and a glyph that
  // plainly looks like another.
  function oneGlyph(image,box,letter){
    const match=glyphMatch(image,box,true,letter);
    return !!match && match.target>match.other;
  }
  // On feather screens the OCR ranks 關都 first but leaves it pending,
  // because 城都, which differs only in the first glyph, stays close behind.
  // Averaged into 7x7 blocks, the first glyph of the caption tells the two
  // apart: at that scale the parts of the glyph decide (the two posts of 門
  // against 土 beside 成), not the details where the game's font differs
  // from the reference font. It does not tell 關 or 城 from other glyphs.
  const kantoRefs=['關','城'].map(letter=>{
    const ref=Array.from(tagGlyphs[letter],c=>parseInt(c,16));
    const mean=ref.reduce((a,b)=>a+b)/49,values=ref.map(v=>v-mean);
    return {values,norm:Math.sqrt(values.reduce((a,b)=>a+b*b,0))};
  });
  // Correlation of the first glyph on a white plaque with 關 and with 城.
  function kantoScores(image,box){
    const {x,y,w,h}=box;
    // Plaques under 16 px have not been checked and are left pending.
    if(h<16 || !inside(image,box))return null;
    const ink=(i,j)=>Math.max(0,210-image.data[4*((y+j)*image.width+x+i)]);
    // The caption sits in the middle half, clear of the icon and the
    // plaque's edges.
    const above=Math.floor(h*.1),below=h*.91,start=Math.round(w*.25),end=w-start;
    let left=w,right=0,top=h,bottom=0;
    for(let j=above;j<below;j++)for(let i=start;i<end;i++){
      if(ink(i,j)<=45)continue;
      left=Math.min(left,i);right=Math.max(right,i+1);
      top=Math.min(top,j);bottom=Math.max(bottom,j+1);
    }
    // Two square glyphs side by side, not cut by the scanned area.
    const height=bottom-top,span=right-left;
    if(height<h*.42 || height>h*.75 || span<height*1.8 || span>height*2.5 ||
       left===start || right===end)return null;
    // The glyphs part at the column with the least ink near the middle, and
    // the first one ends at the last marked column before it. A single
    // faint pixel in a one-column gap must not count as the first glyph:
    // at 740 px that widened 關 by two columns and it scored as 城.
    let gap=0,least=Infinity;
    for(let i=Math.round(left+span/2-height/4);i<=Math.round(left+span/2+height/4);i++){
      let sum=0;
      for(let j=top;j<bottom;j++)sum+=ink(i,j);
      if(sum<least){least=sum;gap=i;}
    }
    let width=gap-left;
    const marked=i=>{
      for(let j=top;j<bottom;j++)if(ink(i,j)>45)return true;
      return false;
    };
    while(width>1 && !marked(left+width-1))width--;
    const values=new Float32Array(49);
    for(let j=0;j<7;j++)for(let i=0;i<7;i++){
      let count=0,sum=0;
      for(let v=Math.round(j*height/7);v<Math.round((j+1)*height/7);v++)
        for(let u=Math.round(i*width/7);u<Math.round((i+1)*width/7);u++){
          sum+=ink(left+u,top+v);count++;
        }
      values[j*7+i]=sum/count;
    }
    const mean=values.reduce((a,b)=>a+b)/49;
    const norm=Math.sqrt(values.reduce((a,b)=>a+(b-mean)**2,0));
    if(!(norm>=7*INK_SPREAD))return null;
    return kantoRefs.map(ref=>{
      let dot=0;
      for(let i=0;i<49;i++)dot+=(values[i]-mean)*ref.values[i];
      return dot/(norm*ref.norm);
    });
  }
  // Settle 關都 when the OCR's only close rival is 城都 and the first glyph
  // is 關. Other tags are ruled out by the OCR itself: they trail by its
  // settle margin of 4. A blurred 關 can look like 城 but no 城 has looked
  // like 關, so 城都 is left to the OCR, which settled it on every
  // screenshot seen.
  function verifyKantoTag(image,box,ranked,tags){
    if(ranked.length<3 || ranked.clipped || ranked[0].score-ranked[1].score<.25 ||
       ranked[0].score-ranked[2].score<4)return '';
    if(tags[ranked[0].id]['zh-TW']!=='關都' || tags[ranked[1].id]['zh-TW']!=='城都')return '';
    const scores=kantoScores(image,box);
    // Measured on the tuning screenshots, each also resized to several
    // widths (feather screens 410 to 1170 px, team cards 400 to 540 px),
    // with every edge of the box also moved in by up to 2 px. On plaques
    // at least 32 px high all 關 (70 plaques) passed at .66 or more, and no
    // 城 (103 plaques) scored above .17 as 關. On plaques 16 to 28 px high
    // 196 of 216 關 passed with the box as found; the rest (17 px feather,
    // 16 to 21 px team card) stayed pending. No 城 (276 plaques) scored
    // above .23 as 關 or came within .27 of its score as 城. None of these
    // copies had plaques 29 to 31 px high. A 關 blurred by enlarging a
    // smaller screenshot can score far lower; it is then left pending.
    return scores && scores[0]>=.5 && scores[0]-scores[1]>=.25?ranked[0].id:'';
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
    if(matchesGlyph(image,box,false,text[0],ranked[0].score-ranked[1].score,orange))return ranked[0].id;
    const [best,next]=glyphScores(image,box,orange);
    return best?.letter===text[0] && best.score>=.78 && best.score-next.score>=.15
      ? ranked[0].id : '';
  }
  return {verifyTypeTag,oneGlyph,verifyKantoTag,verifyType,orange,statIcon,comparisonRows,caption,lookupCaption,rowBox,tagBox,valueBox,dialog,feather,lines};
})();
if(typeof module!=='undefined')module.exports=GearOCR;
