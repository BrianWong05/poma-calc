// Compare a field with each caption drawn in the game's own lettering. The
// reader (gear-rec.js) and this comparison make different mistakes, so a
// caption both name is rarely wrong.
const GearDraw=(()=>{
  const font=typeof module!=='undefined'?require('./data/gear-font'):gearFont;
  // Pixels per em in the stored glyphs, and in the resampled field.
  const SIZE=32,EM=16,STEP=SIZE/EM,PAD=SIZE/2;
  function once(cache,key,make){
    if(!cache.has(key))cache.set(key,make());
    return cache.get(key);
  }
  const glyphs=new Map();
  function blur(cells,w,h,sigma){
    const r=Math.ceil(2.5*sigma),kernel=Array.from({length:2*r+1},(_,i)=>Math.exp(-((i-r)**2)/(2*sigma*sigma)));
    const total=kernel.reduce((a,b)=>a+b),across=new Float32Array(w*h),out=new Float32Array(w*h);
    for(let i=-r;i<=r;i++){
      const k=kernel[i+r]/total;
      for(let y=0;y<h;y++)for(let x=Math.max(0,-i);x<Math.min(w,w-i);x++)across[y*w+x]+=k*cells[y*w+x+i];
    }
    for(let i=-r;i<=r;i++){
      const k=kernel[i+r]/total;
      for(let y=Math.max(0,-i);y<Math.min(h,h-i);y++)for(let x=0;x<w;x++)out[y*w+x]+=k*across[(y+i)*w+x];
    }
    return out;
  }
  // The outline around effect lettering, about a tenth of an em wide.
  function outline(cells,w,h){
    const out=new Float32Array(cells);
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const v=cells[y*w+x];
      if(v<.02)continue;
      for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++){
        const share=v*Math.min(1,3.5-Math.hypot(i,j)),p=(y+j)*w+x+i;
        if(share>0 && x+i>=0 && y+j>=0 && x+i<w && y+j<h && share>out[p])out[p]=share;
      }
    }
    return out.map((v,i)=>Math.max(0,v-cells[i]));
  }
  // Lettering and outline of one caption, half an em clear on every side.
  function caption(lang,text,sigma,ring){
    const letters=[...text],w=letters.length*SIZE+2*PAD,h=SIZE+2*PAD,span=2*SIZE;
    const ink=new Float32Array(w*h),edge=ring && new Float32Array(w*h);
    letters.forEach((letter,n)=>{
      const glyph=once(glyphs,[lang,letter,sigma,ring].join(),()=>{
        const cells=new Float32Array(span*span),rows=font[lang][letter];
        for(let i=0;i<SIZE*SIZE;i++)cells[(PAD+Math.floor(i/SIZE))*span+PAD+i%SIZE]=parseInt(rows[i],16)/15;
        return {ink:blur(cells,span,span,sigma*STEP),edge:ring && blur(outline(cells,span,span),span,span,sigma*STEP)};
      });
      for(let y=0;y<h;y++)for(let x=0;x<span;x++){
        const p=y*w+n*SIZE+x,q=y*span+x;
        ink[p]=Math.min(1,ink[p]+glyph.ink[q]);
        if(ring)edge[p]=Math.min(1-ink[p],edge[p]+glyph.edge[q]);
      }
    });
    return {ink,edge,w,h};
  }
  // White plaques and blue effects show in red alone. Orange lettering and
  // its white outline differ most in brightness, which compression keeps best.
  // A drawing names a caption by itself from the fit least. The few letters of
  // a tag are the easiest to mistake: with the wrong language chosen, wrong
  // tags fitted up to .935 on the sample screenshots.
  const STYLES={
    tag:{level:(r,g,b)=>r,least:.95},
    blue:{level:(r,g,b)=>r,least:.8},
    violet:{level:(r,g,b)=>g,least:.8},
    orange:{level:(r,g,b)=>.299*r+.587*g+.114*b,ring:true,least:.8},
  };
  // The field around the centre of its box, resampled to EM pixels per em.
  function observe(image,box,em,wide,high,level){
    const cells=new Float32Array(wide*high),k=em/EM,n=Math.max(1,Math.ceil(k)),{data,width,height}=image;
    const cx=box.x+box.w/2,cy=box.y+box.h/2;
    for(let j=0;j<high;j++)for(let i=0;i<wide;i++){
      const rgb=[0,0,0];
      for(let b=0;b<n;b++)for(let a=0;a<n;a++){
        const x=cx+(i+(a+.5)/n-wide/2)*k-.5,y=cy+(j+(b+.5)/n-high/2)*k-.5;
        const x0=Math.floor(x),y0=Math.floor(y),fx=x-x0,fy=y-y0;
        for(let v=0;v<2;v++)for(let u=0;u<2;u++){
          const p=4*(Math.max(0,Math.min(height-1,y0+v))*width+Math.max(0,Math.min(width-1,x0+u)));
          const share=(u?fx:1-fx)*(v?fy:1-fy);
          for(let c=0;c<3;c++)rgb[c]+=share*data[p+c];
        }
      }
      cells[j*wide+i]=level(rgb[0]/(n*n),rgb[1]/(n*n),rgb[2]/(n*n));
    }
    let sum=0,squares=0;
    for(const v of cells){sum+=v;squares+=v*v;}
    return {cells,wide,high,sum,spread:squares-sum*sum/cells.length};
  }
  // Share of the field's variation that the caption explains when its centre
  // lies dx, dy (stored pixels) from the field's.
  function explained(field,drawn,dx,dy){
    const {cells,wide,high,sum,spread}=field,{ink,edge,w,h}=drawn,n=wide*high;
    const left=Math.round(w/2-wide*STEP/2-dx),top=Math.round(h/2-high*STEP/2-dy);
    const from=Math.max(0,Math.ceil(-left/STEP)),to=Math.min(wide,Math.floor((w-1-left)/STEP)+1);
    let a=0,b=0,aa=0,bb=0,ab=0,av=0,bv=0;
    for(let j=0;j<high;j++){
      const y=top+j*STEP;
      if(y<0 || y>=h)continue;
      for(let i=from,p=y*w+left+from*STEP,q=j*wide+from;i<to;i++,p+=STEP,q++){
        const s=ink[p],t=edge?edge[p]:0;
        if(s===0 && t===0)continue;
        const v=cells[q];
        a+=s;aa+=s*s;av+=s*v;
        if(edge){b+=t;bb+=t*t;ab+=s*t;bv+=t*v;}
      }
    }
    aa-=a*a/n;bb-=b*b/n;ab-=a*b/n;av-=sum*a/n;bv-=sum*b/n;
    const part=edge?(av*av*bb-2*av*bv*ab+bv*bv*aa)/(aa*bb-ab*ab):av*av/aa;
    return part>0 && spread>0?part/spread:0;
  }
  const steps=(from,to,by)=>Array.from({length:Math.floor((to-from)/by+1e-6)+1},(_,i)=>Math.round(from+i*by));
  // The twelve captions that fit best, each with the correlation (0 to 1)
  // between the field and the drawing. The list also carries least, the fit its
  // style needs, and the width of the first caption in sight, in pixels of the
  // picture but at most EM per letter. box.em is the size the lettering should
  // have.
  function rank(image,box,lang,style,captions){
    const {level,least,ring=false}=STYLES[style],wide=.985*box.w,high=Math.round(1.3*EM);
    const fields=new Map(),drawings=new Map();
    const at=(text,scale,dx,dy,sigma)=>explained(
      once(fields,scale,()=>observe(image,box,box.em*scale,Math.round(wide/(box.em*scale)*EM),high,level)),
      once(drawings,text+sigma,()=>caption(lang,text,sigma,ring)),dx,dy);
    // A caption is centred. One longer than its bar scrolls, so any part of
    // it can show, with a gap after its end.
    const offsets=text=>{
      const over=([...text].length-wide/box.em)*SIZE/2;
      return over>-.05*SIZE?steps(-over-3*SIZE,over+.8*SIZE,4):steps(-.9*SIZE,.9*SIZE,4);
    };
    // Size, height and sharpness are those of the best early candidate.
    let base={fit:-1};
    const texts=captions.map(c=>c.text);
    for(const text of texts.slice(0,3))for(const scale of [.97,1,1.03])for(const dy of [-10,-5,0,5,10])for(const dx of offsets(text)){
      const fit=at(text,scale,dx,dy,.8);
      if(fit>base.fit)base={fit,text,scale,dx,dy};
    }
    let best={fit:-1};
    for(const scale of [base.scale-.015,base.scale,base.scale+.015])for(const dy of [-3,0,3])for(const dx of [-3,-1,1,3])for(const sigma of [.4,.8,1.3]){
      const fit=at(base.text,scale,base.dx+dx,base.dy+dy,sigma);
      if(fit>best.fit)best={fit,scale,dy:base.dy+dy,sigma};
    }
    const rough=captions.map(({id,text})=>{
      let near={id,text,fit:-1};
      for(const dx of offsets(text)){
        const fit=at(text,best.scale,dx,best.dy,best.sigma);
        if(fit>near.fit)near={id,text,fit,dx};
      }
      const middle=near.dx;
      for(const dx of [middle-2,middle+2]){
        const fit=at(text,best.scale,dx,best.dy,best.sigma);
        if(fit>near.fit)near={id,text,fit,dx};
      }
      return near;
    }).sort((a,b)=>b.fit-a.fit);
    const ranked=rough.slice(0,12).map(({id,text,dx})=>{
      let fit=0;
      for(const y of [-1,0,1])for(const x of [-3,-2,-1,0,1,2,3])fit=Math.max(fit,at(text,best.scale,dx+x,best.dy+y,best.sigma));
      return {id,text,fit:Math.sqrt(fit)};
    }).sort((a,b)=>b.fit-a.fit);
    const letters=Math.min([...ranked[0].text].length,wide/box.em);
    return Object.assign(ranked,{least,width:letters*Math.min(box.em,EM)});
  }
  // How far fit a leads fit b: what b leaves unexplained against a.
  const lead=(a,b)=>Math.log((1-b*b)/(1-a*a));
  // Settle a field from the reader's ranking and the drawings. settled is
  // the caption the reader is sure of and known one from elsewhere, or ''.
  // Captions often differ in one letter, whose share of the lead falls with
  // their length, and small letters tell less, so the lead counts times the
  // width of the caption. On the sample screenshots, shrunk, enlarged and
  // compressed, a wrong caption the reader left open led by 3.1 at most where
  // the reader ranked it near its first, and by 1.9 divided by the reader's
  // lead where that named it too. In the wrong language a first the reader
  // itself lost much on (ranked.fit from 4.3) fitted up to .83.
  function settle(ranked,drawn,settled,known=''){
    const [best,next]=drawn,gap=ranked[0].score-ranked.find(r=>r.id===best.id).score;
    const clear=lead(best.fit,next.fit)*drawn.width;
    if(!settled && (best.fit>=drawn.least && clear>=5 && gap<4 ||
      best.fit>=(ranked.fit>4?.85:.6) && best.id===ranked[0].id && clear*(ranked[0].score-ranked[1].score)>=3))return best.id;
    const id=settled||known,own=drawn.find(d=>d.id===id)?.fit||0;
    return best.fit>=.7 && lead(best.fit,own)>=.04?'':id;
  }
  return {rank,settle};
})();
if(typeof module!=='undefined')module.exports=GearDraw;
