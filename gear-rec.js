// Gear captions come from a fixed list, so they are not transcribed. Each
// list entry is scored against the recogniser's per-frame character
// probabilities and the best one is kept only when it clearly leads.
const GearRec=(()=>{
  // The model prints one glyph in its Simplified, Traditional or Japanese
  // form depending on the font. Count the forms as the same character.
  const FOLD={};
  for(const [from,to] of [
    ['领属颜蓝时组轻减奥实宝对击状态异乱缚气场净头剧虫龙恶钢铁变飞灵机无伤梦电冻缩碍斗军门开',
     '領屬顏藍時組輕減奧實寶對擊狀態異亂縛氣場淨頭劇蟲龍惡鋼鐵變飛靈機無傷夢電凍縮礙鬥軍鬥開'],
    ['軽変気撃悪乱状竜鉄霊関闘','輕變氣擊惡亂狀龍鐵靈關鬥']
  ])[...from].forEach((c,i)=>{FOLD[c]=[...to][i];});
  const fold=text=>[...text.normalize('NFKC').toLowerCase()].filter(c=>c.trim()).map(c=>FOLD[c]||c).join('');
  const add=(a,b)=>a===-Infinity?b:b===-Infinity?a:Math.max(a,b)+Math.log1p(Math.exp(-Math.abs(a-b)));
  // Log-probability that the frames show seq (CTC forward, class 0 is blank).
  // A long caption scrolls or is clipped, so with a finite hidden cost the
  // frames may show any contiguous part and each glyph left out costs that much.
  function ctc(logp,T,C,seq,hidden=Infinity){
    const n=seq.length,L=2*n+1,ext=new Int32Array(L);
    for(let i=0;i<n;i++)ext[2*i+1]=seq[i];
    let a=new Float64Array(L).fill(-Infinity),b=new Float64Array(L);
    for(let i=0;i<L-1;i++){
      const before=i>>1;
      if(!before || hidden!==Infinity)a[i]=logp[ext[i]]-(before?hidden*before:0);
    }
    for(let t=1;t<T;t++){
      for(let i=0;i<L;i++){
        let v=a[i];
        if(i)v=add(v,a[i-1]);
        if(i>1 && ext[i] && ext[i]!==ext[i-2])v=add(v,a[i-2]);
        b[i]=v+logp[t*C+ext[i]];
      }
      [a,b]=[b,a];
    }
    let total=-Infinity;
    for(let i=1;i<L;i++){
      const after=n-((i+1)>>1);
      if(!after || hidden!==Infinity)total=add(total,a[i]-(after?hidden*after:0));
    }
    return total;
  }
  // Stat names as the gear detail dialog writes them.
  const STATS={
    h:{'zh-TW':'HP',ja:'HP',en:'HP'},
    a:{'zh-TW':'攻擊',ja:'こうげき',en:'Attack'},
    d:{'zh-TW':'防禦',ja:'ぼうぎょ',en:'Defense'},
    s:{'zh-TW':'特攻',ja:'とくこう',en:'Sp. Atk'},
    r:{'zh-TW':'特防',ja:'とくぼう',en:'Sp. Def'},
    v:{'zh-TW':'速度',ja:'すばやさ',en:'Speed'},
  };
  // Gear values are multiples of five. English omits the plus sign.
  function captions(names,lang,kind){
    if(kind==='digit')return Object.fromEntries(Array.from('0123456789',c=>[c,c]));
    if(kind==='value')return Object.fromEntries(Array.from({length:19},(_,i)=>[String(10+5*i),(lang==='en'?'':'+')+(10+5*i)]));
    return Object.fromEntries(Object.entries(kind==='stat'?STATS:names[kind+'s']).map(([id,x])=>[id,x[lang]]));
  }
  // What each slot can roll, in steps of five (confirmed by the project owner,
  // 2026-12-13).
  const ROLLS={
    手繩:{h:[10,30],a:[40,80],d:[10,30]},
    領巾:{h:[10,30],s:[40,80],r:[10,30]},
    胸針:{h:[40,100],a:[10,20],d:[10,20],s:[10,20],r:[10,20],v:[10,30]},
  };
  function values(slot,type){
    const [low,high]=ROLLS[slot]?.[type]||[];
    return low && Array.from({length:(high-low)/5+1},(_,i)=>String(low+5*i));
  }
  // A bracelet always has Attack and a bandanna Sp. Atk, both from 40, and
  // only a pin has HP from 40. So complete stats fit one slot at most.
  const MAIN={手繩:'a',領巾:'s',胸針:'h'};
  function slot(stats){
    const fits=Object.keys(ROLLS).filter(slot=>stats.some(x=>x.type===MAIN[slot]) &&
      stats.every(x=>values(slot,x.type)?.includes(x.value)));
    return fits.length===1?fits[0]:'';
  }
  // Compare legal combinations before narrowing any digit list. A slot
  // whose main stat is missing still competes, but cannot win on its own.
  // When no stat row is left unclear, the rows read are every stat the gear
  // has, so such a slot does not compete: a gear showing only Attack is a
  // bracelet, as a pin always has HP.
  function rankedSlot(rows,complete=false){
    if(!rows.length || rows.some(row=>!row.type))return '';
    const fits=[];
    for(const name of Object.keys(ROLLS)){
      if(complete && !rows.some(row=>row.type===MAIN[name]))continue;
      let loss=0;
      for(const {type,candidates} of rows){
        const legal=values(name,type);
        const match=candidates.find(x=>legal?.includes(x.id));
        if(!match){loss=Infinity;break;}
        loss+=candidates[0].score-match.score;
      }
      if(Number.isFinite(loss))fits.push({name,loss});
    }
    fits.sort((a,b)=>a.loss-b.loss);
    if(!fits.length || fits[0].loss>=4 || (fits[1] && fits[1].loss-fits[0].loss<4))return '';
    const name=fits[0].name;
    return rows.some(row=>row.type===MAIN[name])?name:'';
  }
  // A bracelet or bandanna shows its stats in the order above, so the ones
  // already known can leave one choice for the rest. So can the values read:
  // only the main stat rolls 40 or more there.
  function types(slot,known,read=[]){
    const order=slot==='胸針'?'':Object.keys(ROLLS[slot]||{}).join('');
    const fits=[order,order.slice(0,2),order.slice(1),order.slice(1,2)].filter(seq=>
      seq.length===known.length && known.every((type,i)=>(!type||type===seq[i]) &&
        (!read[i]||values(slot,seq[i]).includes(read[i]))));
    // Types in an order the slot never shows hold a misread one.
    if(order && !fits.length)return known.map(()=>'');
    return fits.length===1?[...fits[0]]:known;
  }
  // Crop with a small margin, scale to the model's 48 pixel height and
  // normalise to BGR planes. Plain arithmetic keeps every browser identical.
  function taps(out,size){
    const f=size/out;
    return Array.from({length:out},(_,i)=>{
      if(f<=1){
        const c=Math.min(size-1,Math.max(0,(i+.5)*f-.5)),a=Math.floor(c);
        return [[a,1-(c-a)],[Math.min(size-1,a+1),c-a]];
      }
      const from=Math.floor(i*f),to=Math.max(from+1,Math.min(size,Math.floor((i+1)*f)));
      return Array.from({length:to-from},(_,k)=>[from+k,1/(to-from)]);
    });
  }
  function input(image,box,variant){
    const pad=Math.round(box.h*(variant==='tight' ? .04 : variant==='medium' ? .1 : .15));
    const x0=Math.max(0,box.x-pad),y0=Math.max(0,box.y-pad);
    const w=Math.min(image.width,box.x+box.w+pad)-x0,h=Math.min(image.height,box.y+box.h+pad)-y0;
    const width=Math.max(16,Math.round(w*48/h)),data=new Float32Array(3*48*width);
    const columns=taps(width,w),rows=taps(48,h);
    for(let j=0;j<48;j++)for(let i=0;i<width;i++){
      let r=0,g=0,b=0;
      for(const [y,wy] of rows[j])for(const [x,wx] of columns[i]){
        const p=4*((y0+y)*image.width+x0+x),k=wx*wy;
        r+=k*image.data[p];g+=k*image.data[p+1];b+=k*image.data[p+2];
      }
      if(variant==='contrast'){
        // Dark lettering on white tag plaques, light lettering on coloured bars.
        const grey=Math.max(0,Math.min(255,128+1.65*(.299*r+.587*g+.114*b-128)));
        r=g=b=grey;
      }
      const at=j*width+i;
      data[at]=b/127.5-1;data[48*width+at]=g/127.5-1;data[96*width+at]=r/127.5-1;
    }
    return {data,width};
  }
  // vocab lists the model's output characters, blank first.
  function reader(vocab,names){
    const sets={};
    function set(lang,kind){
      return sets[lang+kind]??=(()=>{
        const text=Object.entries(captions(names,lang,kind)).map(([id,t])=>[id,fold(t)]);
        const glyphs=[...new Set(text.flatMap(([,t])=>[...t]))];
        const index=Object.fromEntries(glyphs.map((c,i)=>[c,i+1])),other=glyphs.length+1;
        // Every character outside the list shares one class no caption uses.
        const map=Int32Array.from(vocab,(v,i)=>i?index[fold(v)]||other:0);
        return {C:other+1,map,seqs:Object.fromEntries(text.map(([id,t])=>[id,[...t].map(c=>index[c])]))};
      })();
    }
    // probs holds T rows of vocab.length probabilities. Returns candidates
    // best first; clipped tells that the best one is only partly visible.
    function rank(probs,T,lang,kind,ids){
      const {C,map,seqs}=set(lang,kind),V=vocab.length,logp=new Float64Array(T*C);
      for(let t=0;t<T;t++){
        for(let v=0;v<V;v++)logp[t*C+map[v]]+=probs[t*V+v];
        for(let c=0;c<C;c++)logp[t*C+c]=Math.log(logp[t*C+c]+1e-12);
      }
      // Values never scroll, and a shorter number is part of a longer one.
      // A long effect scrolls and is cut off where it reaches an end of its
      // bar. One the model sees with blank frames at both ends is whole,
      // which keeps a first glyph such as 惡 from counting as hidden.
      let edge=0;
      while(edge<T && probs[edge*V]>.5 && probs[(T-1-edge)*V]>.5)edge++;
      const hidden=kind==='digit' || kind==='value' || (kind==='skill' && edge>=4)?Infinity:4;
      const ranked=(ids||Object.keys(seqs)).map(id=>({id,score:ctc(logp,T,C,seqs[id],hidden)}))
        .sort((a,b)=>b.score-a.score);
      ranked.clipped=hidden!==Infinity && ranked[0].score-ctc(logp,T,C,seqs[ranked[0].id])>hidden;
      // On a bar a few pixels high some caption always leads, however badly
      // it fits. On the sample screenshots, resized and compressed, wrong
      // captions scored -3.1 or worse per glyph and 7,398 of 7,407 right ones
      // -2.5 or better. Tags are left out: a right one can score far lower.
      ranked.fit=-ranked[0].score/seqs[ranked[0].id].length;
      ranked.poor=kind==='skill' && ranked.fit>2.5;
      ranked.tiers=kind==='skill' && ranked[0].id.slice(0,6)===ranked[1].id.slice(0,6);
      const [long,short]=ranked.slice(0,2).map(r=>seqs[r.id]),at=short.findIndex((c,i)=>c!==long[i]);
      ranked.extra=kind!=='value' && long.length===short.length+1 &&
        (at<0 || short.slice(at).join()===long.slice(at+1).join());
      return ranked;
    }
    return {rank};
  }
  // The edge of a clipped caption can show half a digit. Tiers of one skill
  // differ only there, so they need a wider lead.
  // A narrow glyph fills one frame and the model leaves part of it to the
  // blank. So when the runner-up is the best caption without one glyph (Ｂ技
  // against 技) a small lead settles it: where the glyph is absent, the
  // longer caption trails by 10 or more.
  function settle(ranked){
    return !ranked.poor && ranked[0].score-ranked[1].score>=(ranked.clipped && ranked.tiers?8:ranked.extra?1.5:4)?ranked[0].id:'';
  }
  // On a small bar or plaque a caption that fits less well needs a longer
  // lead. In the sample screenshots at 150 to 520 pixels wide that left 128 of
  // the 131 wrong skills and tags open, and 7% of the 16,222 right ones.
  const WARY={skill:[1,6],tag:[2,4]};
  function wary(ranked,box,kind){
    const [fit,factor]=WARY[kind]||[];
    const lead=box.h<15?factor*ranked.fit:box.h<22?6:0;
    if(ranked.fit>fit && ranked[0].score-ranked[1].score<lead)ranked.poor=true;
    return ranked;
  }
  // Candidates still in contention when the caption is not settled.
  function near(ranked){
    return ranked.filter(r=>ranked[0].score-r.score<8).slice(0,4).map(r=>r.id);
  }
  // Only revisit a value with a legal leading number. The two new crops
  // must read it first even before the slot filters out other numbers, but
  // only a number the slot can roll counts against it: 100 does not contest
  // 10 where the slot rolls 10 to 30.
  async function retryValue(read,image,box,lang,ranked,rolls){
    const best=ranked[0].id;
    if(!rolls?.includes(best) || ranked[0].score-ranked[1].score<.5)return '';
    const lead=r=>r[0].id===best?r[0].score-(r.find(x=>x.id!==best && rolls.includes(x.id))?.score??-Infinity):-Infinity;
    if(lead((await read(image,box,'medium'))(lang,'value'))<2)return '';
    return lead((await read(image,box,'contrast'))(lang,'value'))>=4?best:'';
  }
  // A scrolling feather caption can show a whole digit but lose the %
  // sign. Require a stable family, then read the digit alone against 0–9.
  // Bars under 24 px high have not been checked.
  async function featherTier(read,image,box,ranked,skills,ids){
    if(!ranked.clipped || !ranked.tiers || box.h<24 ||
       ranked[0].score-ranked[1].score<4)return '';
    const id=ranked[0].id,percent=String(skills[id].percent);
    if(percent.length!==1 || !skills[id]['zh-TW'].endsWith(percent+'％'))return '';
    const retry=(await read(image,box,'medium'))('zh-TW','skill',ids);
    if(retry[0].id!==id || retry[0].score-retry[1].score<4)return '';
    const w=Math.round(box.h*.63);
    const digit=(await read(image,{...box,x:box.x+box.w-w,w},'tight'))('en','digit');
    return digit[0].score>=-1 && settle(digit)===percent?id:'';
  }
  // Retry only ambiguous fields. A crop can hide a tier digit or a tag prefix,
  // so never resolve clipped text by voting between crops.
  async function resolve(read,image,box,lang,kind,ids,pattern){
    const run=async (variant,area=box)=>wary((await read(image,area,variant))(lang,kind,ids),area,kind);
    const ranked=await run();
    const id=settle(ranked);
    if(id || ranked.poor || ranked.clipped || ranked.tiers)return {id,ranked};
    const best=ranked[0].id;
    const margin=ranked[0].score-ranked[1].score;
    const agrees=r=>!r.clipped && !r.tiers && r[0].id===best;
    // A skill needs separate caption evidence before retrying.
    if(kind!=='skill' || pattern?.id!==best || margin<.5)return {id:'',ranked};
    const tight=await run('tight');
    if(!agrees(tight))return {id:'',ranked};
    const contrast=await run('contrast');
    if(!agrees(contrast))return {id:'',ranked};
    let confirmed=settle(tight) && settle(contrast);
    if(!confirmed && box.h<=20 && box.y>0 &&
       box.y+box.h<image.height){
      // A one-pixel registration error matters on downsampled team cards.
      const votes=[ranked,tight,contrast];
      for(const dy of [-1,1]){
        const shifted=await run(undefined,{...box,y:box.y+dy});
        if(!agrees(shifted))return {id:'',ranked};
        votes.push(shifted);
      }
      confirmed=votes.reduce((sum,r)=>sum+r[0].score-r[1].score,0)>=4;
    }
    return {id:confirmed?best:'',ranked};
  }
  // Read a Traditional Chinese tag the glyph checks left open with three more
  // crops. Crops share pixels and can repeat a mistake: on small plaques all
  // three can put 電 ahead of a real 蟲, and one alone has settled 電 on a
  // real 龍. So every crop must rank the tag first, two must settle it
  // alone, and the plaque must fit it (fits, from the glyph checks). On 123
  // resized or recompressed copies of the sample sets, one settling crop
  // gave 11 plaques a wrong tag and two settling crops 3; each was a
  // one-glyph tag on a plaque that did not fit it.
  async function retryTag(read,image,box,ranked,fits){
    if(ranked.clipped)return '';
    const best=ranked[0].id;
    let settled=0;
    for(const variant of ['tight','medium','contrast']){
      const r=(await read(image,box,variant))('zh-TW','tag');
      if(r.clipped || r[0].id!==best)return '';
      if(settle(r))settled++;
    }
    return settled>=2 && fits(best)?best:'';
  }
  return {fold,ctc,input,reader,settle,wary,near,values,slot,rankedSlot,types,retryValue,featherTier,resolve,retryTag};
})();
if(typeof module!=='undefined')module.exports=GearRec;
