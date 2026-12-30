// Find caption regions and compare them with the stored caption patterns.
const GearOCR=(()=>{
  const {countPixels}=typeof module!=='undefined'?require('./gear-scan'):GearScan;
  // The effect bars of gear cards and the new effects of a feather screen.
  const isCyan=(r,g,b)=>g>156 && b>180 && g-r>90 && b-r>110;
  const isViolet=(r,g,b)=>b>185 && b-g>55 && b-r>48 && g>72;
  // Runs of consecutive pixel rows that pass a test: [first row, height].
  function rowRuns(from,to,test){
    const found=[];
    for(let y=from,height=0;y<=to;y++){
      if(y<to && test(y))height++;
      else if(height){found.push([y-height,height]);height=0;}
    }
    return found;
  }
  // Cropped feather comparisons can show cyan effects in the right column.
  // Require three equally spaced bars below the stats, with no team header.
  function comparisonRows(image){
    const {width:w,height:h}=image,left=Math.floor(w*.54);
    if(h<w || h>w*1.5)return [];
    const rows=rowRuns(Math.floor(h*.6),h,y=>
      countPixels(image,{x:left,y,w:Math.ceil(w*.895)-left,h:1},(r,g,b)=>r<90 && g>180 && b>200)>w*.045)
      .filter(([,height])=>height>w*.03 && height<w*.05)
      .map(([y,height])=>({x:Math.round(w*.54),y,w:Math.round(w*.355),h:height,violet:false}));
    return rows.length===3 && rows.slice(1).every((r,i)=>Math.abs(r.y-rows[i].y-w*.084)<w*.008)?rows:[];
  }
  // The middle value of a list, which is left sorted.
  const median=list=>list.sort((a,b)=>a-b)[list.length>>1];
  // Find long runs of cyan (gear cards) or violet (new feather effects).
  function lines(image){
    const {width:w,height:h,data}=image,boxes=[];
    for(const violet of [false,true]){
      const starts=[],ends=[];
      const bars=rowRuns(0,h,y=>{
        let n=0;
        for(let x=Math.floor(w*(violet?.54:.06));x<w*(violet?.895:.97);x++){
          const i=4*(y*w+x),r=data[i],g=data[i+1],b=data[i+2];
          if(violet?isViolet(r,g,b):isCyan(r,g,b)){
            if(!n++)starts[y]=x;
            ends[y]=x;
          }
        }
        return n>w*.055;
      });
      for(const [y,height] of bars){
        if(height<=w*.014 || height>=w*.095)continue;
        let x=median(starts.slice(y,y+height)),end=median(ends.slice(y,y+height));
        if(!violet&&x>w*.24 && end>w*.89)x=Math.max(x,Math.round(w*.465));
        if((end-x)/height>(violet?6:9) && (end-x)/height<15 && end-x>w*.25&&end-x<.88*w&&(!violet||x>w*.42))boxes.push({x,y,w:end-x+1,h:height,violet});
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
        const cyanEdge=y=>countPixels(image,{...first,y,h:1},(r,g,b)=>g>156 && b>180 && g-r>90)>first.w*.55;
        const apart=n=>Math.abs(step-n*spacing)<spacing*.12;
        const candidates=apart(2)?[Math.round((first.y+last.y)/2)]:apart(1)?[first.y-step,last.y+step]:[];
        const locked=candidates.filter(y=>y>h*.55 && y+first.h<h &&
          cyanEdge(y+2) && cyanEdge(y+first.h-3));
        if(locked.length===1)return [...effects,{...first,y:locked[0]-1,violet:false}].sort((a,b)=>a.y-b.y);
      }
      return effects.slice(-3);
    }
    return sorted.filter(b=>!b.violet);
  }
  // Orange lettering marks the highest tier of an effect.
  const orange=(image,box)=>countPixels(image,box,(r,g,b)=>r>200&&g<163&&b<138)>box.w*box.h*.015;
  // Normalize each visible caption independently of its card and screen size.
  // Sample the glyph interiors, excluding the frame and the lock at the left.
  function caption(image,box){
    const {x,y,w,h,violet}=box;
    if(h<10 || w<100 || x<0 || y<0 || x+w>image.width || y+h>image.height)return null;
    const cells=new Float32Array(1600),lock=Math.ceil(w*.05);
    const red=countPixels(image,{x:x+lock,y,w:w-lock,h},(r,g)=>r-g>55);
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
    const [best,...others]=captionCache.get(templates).map(([id,examples])=>{
      let score=Infinity;
      for(const {ref,cells} of examples){
        if(hash[0]!==ref[0])continue;
        if(hash===ref){score=0;break;}
        score=Math.min(score,Math.max(.001,captionDistance(input,cells,score)));
      }
      return {id,score};
    }).sort((a,b)=>a.score-b.score);
    // Tiers of one skill need a wider lead.
    if(!best || best.score>4 ||
       others.some(({id,score})=>best.score>=score*(id.slice(0,6)===best.id.slice(0,6)?.70:.85)))return null;
    // Decoders differ by a fraction of a grey level per cell. Different
    // skills in the bank are never closer than 3.8, so .5 is still the same
    // caption.
    return {...best,same:best.score<=.5};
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
    const [r,g,b]=rgb,gap=b-g,yellow=r<g*1.09,pure=r<g*1.02;
    // Special Defense remains bluer than Sp. Atk even in washed-out captures.
    // Attack is a purer yellow than Defense: darkened, or with stronger
    // colours, one can come as light as the other but keeps its hue. With
    // paler colours Attack comes closer to Defense's, but not as red.
    const incompatible={s:gap>24,r:gap<24,a:!yellow,d:yellow && gap<-80 || pure && gap<-66};
    const [[id,best],[,next]]=Object.entries(iconColours).filter(([id])=>!incompatible[id])
      .map(([id,ref])=>[id,Math.hypot(...rgb.map((v,i)=>v-ref[i]))]).sort((a,b)=>a[1]-b[1]);
    // Sp. Atk is at most 16 bluer than it is green on clean screenshots, and
    // compression can bring Sp. Def down to 17.
    if(id==='s' && gap>=17)return '';
    return best<32 && best<next*.75?id:'';
  }
  // A field of a located card, in the reference frame of gear-scan.js.
  function cardBox(image,top,x,y,w,h){
    const k=image.width/923;
    return {x:Math.round(x*k),y:Math.round(top+y*k),w:Math.round(w*k),h:Math.round(h*k)};
  }
  // On small JPEGs the cyan strip can split into pieces around the text.
  function rowBox(image,top,i){
    const box=cardBox(image,top,431,66+48*i,442,40);
    return box.y+box.h>image.height?null:{...box,violet:false};
  }
  // The tag plaque and the stat value, right of its icon.
  const tagBox=(image,top,i)=>cardBox(image,top,283+213*i,11,164,36);
  const valueBox=(image,top,i)=>cardBox(image,top,281,66+48*i,120,36);
  // One colour channel of a box's pixels, or only of those with the right
  // red and green.
  function levels({width,data},{x,y,w,h},channel,matches=()=>true){
    const found=[];
    for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++){
      const k=4*(j*width+i);
      if(matches(data[k],data[k+1]))found.push(data[k+channel]);
    }
    return found;
  }
  // The gear detail dialog has one layout: its fields sit at fixed offsets
  // from the first effect bar, in units of the bar's width. A filled stat row
  // is yellow and a filled tag is a white plaque; filled is null when a row
  // is neither clearly filled nor clearly empty.
  function dialog(image,bars){
    // The padlock right of a bar turns as cyan as the bar itself in some
    // colour conversions. A bar ends at the first column without cyan.
    const length=b=>{
      let w=Math.round(b.w*.85);
      while(w<b.w && countPixels(image,{x:b.x+w,y:b.y,w:1,h:b.h},isCyan))w++;
      return w;
    };
    bars=bars.map(b=>({...b,w:length(b)}));
    const w=Math.max(...bars.map(b=>b.w)),left=Math.min(...bars.map(b=>b.x));
    let middle=bars[0].y+bars[0].h/2;
    const box=(from,to,offset,height)=>({x:Math.round(left+from*w),y:Math.round(middle+(offset-height/2)*w),
      w:Math.round((to-from)*w),h:Math.round(height*w)});
    const filled=(area,test)=>{
      const count=countPixels(image,area,test),size=area.w*area.h;
      return count>size*.3?true:count<size*.05?false:null;
    };
    const yellow=(r,g,b)=>r>215&&g>195&&b<175&&r-b>55,white=(r,g,b)=>r>235&&g>235&&b>235;
    // Lettering is far darker than its row. An edited picture can make a
    // plaque look unfilled, but an empty row has no lettering at all.
    const lettered=area=>{
      const light=levels(image,area,1),middle=median(light);
      return light.filter(v=>v<middle-60).length>light.length*.015;
    };
    const plaque=area=>{
      const full=filled(area,white);
      return full===false && lettered(area)?null:full;
    };
    // Where an effect row is empty, the panel seen between the bars shows.
    const bare=area=>area.y+area.h<=image.height && [0,1,2].every(channel=>{
      const panel=median(levels(image,box(0,1,-.065,.02),channel));
      return levels(image,area,channel).filter(v=>Math.abs(v-panel)>12).length<area.w*area.h*.01;
    });
    const tag=i=>box(.56,.98,-1.017+.129*i,.075),name=i=>box(.085,.5,-.4755+.1015*i,.07);
    // The header above the first stat is not yellow, which tells the first
    // effect row from a later one. Its bar can be missed in an edited picture.
    const first=()=>filled(name(0),yellow) && filled(name(-1),yellow)===false;
    for(let i=bars.length;i<3 && !first();i++)middle-=.13*w;
    if(!first() || tag(0).y<0 || left+1.04*w>image.width)return null;
    return {tags:[0,1,2].map(i=>({...tag(i),filled:plaque(tag(i))})),
      stats:[0,1,2].map(i=>({name:name(i),value:box(.86,1.04,-.4755+.1015*i,.07),filled:filled(name(i),yellow)})),
      skills:[0,1,2].map(i=>{
        const row=box(0,1,.13*i,.07),bar=bars.find(b=>Math.abs(b.y+b.h/2-middle-.13*i*w)<.04*w);
        return bar?{...bar,filled:true}:{...row,filled:bare(row)?false:null};
      })};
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
      const loose=kind==='open',found=[];
      rows.forEach((row,y)=>{
        if(!row[kind])return;
        const band=found.at(-1),near=end=>Math.abs(row[end]-band.last[end])<=4;
        if(band && y-band.bottom<=3 && (loose?near('L') || near('R'):near('L') && near('R')))
          Object.assign(band,{last:row,bottom:y,L:Math.min(band.L,row.L),R:Math.max(band.R,row.R)});
        else found.push({last:row,top:y,bottom:y,L:row.L,R:row.R});
      });
      return found.map(({top,bottom,L,R})=>({y:(top+bottom)/2,L,R,W:R-L,height:bottom-top+1}))
        .filter(band=>band.height>=(loose?w*.01:band.W*.03));
    };
    const same=(a,b)=>Math.abs(b.L-a.L)<=a.W*.01 && Math.abs(b.R-a.R)<=a.W*.01;
    const below=(a,b,gap)=>Math.abs(b.y-a.y-gap*a.W)<=.008*a.W;
    // Fields lie at fixed fractions of the header's width.
    const place=({L,W},y,height,from,to)=>({x:Math.round(L+from*W),y:Math.round(y-height*W/2),
      w:Math.round((to-from)*W),h:Math.round(height*W)});
    const share=(area,test)=>inside(image,area)?countPixels(image,area,test)/(area.w*area.h):NaN;
    // Other dark bars may lie between the headers.
    const triples=(list,fits)=>list.flatMap((a,i)=>list.slice(i+1).flatMap((b,j)=>
      list.slice(i+j+2).filter(c=>same(a,b) && same(a,c) && fits(a,b,c)).map(c=>[a,b,c])));
    const screens=triples(bands('closed'),(a,b,c)=>below(a,b,.370) && Math.abs(c.y-b.y-.400*a.W)<=.008*a.W);
    if(!screens.length){
      // A crop that cuts the panel's sides leaves the ratio of the gaps.
      const open=bands('open');
      const cut=triples(open,(a,b,c)=>{
        const gap=c.y-b.y,ratio=(b.y-a.y)/gap;
        return ratio>.89 && ratio<.96 && gap>=.12*a.W && gap<=1.2*a.W;
      });
      // One that drops the tags header leaves the stats header .400W above
      // the effects header, as on the detail dialog. Only this screen
      // shows each stat row in two yellow columns with a gap between.
      const yellow=(r,g,b)=>r>150 && g>150 && (r+g)/2-b>50;
      const split=(a,b)=>same(a,b) && below(a,b,.400) && [0,1,2].every(i=>{
        const part=(from,to)=>share(place(a,a.y+(.1052+.0825*i)*a.W,.02,from,to),yellow);
        return part(.1,.4)>.5 && part(.47,.52)<.1 && part(.6,.82)>.5;
      });
      return cut.length || open.some((a,i)=>open.slice(i+1).some(b=>split(a,b)))?{incomplete:true}:null;
    }
    // Further screens lie wholly below, above or beside the first.
    const apart=([first,,last],[top,,bottom])=>first.y>bottom.y || last.y<top.y || first.L>top.R || first.R<top.L;
    const kept=[];
    for(const s of screens)if(kept.every(t=>apart(s,t)))kept.push(s);
    const [a,b,c]=kept[0],{W}=a;
    const box=(y,height,from,to)=>place(a,y,height,from,to);
    // The median colour of an area's light pixels leaves out its lettering.
    const background=area=>{
      const channels=[0,1,2].map(n=>levels(image,area,n,(r,g)=>r>140 && g>140));
      return channels[0].length*2>=area.w*area.h?channels.map(median):null;
    };
    // An empty field is slate grey, a tag icon is coloured and an effect
    // sits on a cyan or violet bar.
    const slate=(r,g,b)=>r>=110 && r<=180 && g-r>=25 && g-r<=70 && b-g>=5 && b-g<=35;
    const vivid=(r,g,b)=>Math.max(r,g,b)-Math.min(r,g,b)>70;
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
        const bar=box(c.y+(.107+.101*i)*W,.0528,.545,.974),blue=share(bar,isCyan),purple=share(bar,isViolet);
        return {...bar,violet:purple>blue,filled:blue+purple>.2?true:share(bar,slate)>.6?false:null};
      }),
    };
  }
  const inside=(image,{x,y,w,h})=>x>=0 && y>=0 && x+w<=image.width && y+h<=image.height;
  return {orange,statIcon,comparisonRows,caption,lookupCaption,rowBox,tagBox,valueBox,dialog,feather,lines};
})();
if(typeof module!=='undefined')module.exports=GearOCR;
