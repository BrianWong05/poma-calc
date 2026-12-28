'use strict';
function gearImport(h,labels,apply){
  const slots=['手繩','領巾','胸針'];
  const stats={HP:'hp',攻擊:'atk',防禦:'def',特攻:'spa',特防:'spd',速度:'spe'};
  const file=h('input',{type:'file',accept:'.json,application/json',hidden:true});
  const error=h('span',{role:'alert'});
  file.onchange=async()=>{
    const source=file.files[0];
    file.value='';
    if(!source)return;
    error.textContent='';
    try{
      const rows=JSON.parse(await source.text());
      const cards=rows.flatMap(row=>row.cards);
      if(!cards.length)throw Error();
      for(const c of cards){
        if(!slots.includes(c.slot)||![c.tags,c.stats,c.skills].every(a=>Array.isArray(a)&&a.length<=3)||
          !c.tags.every(id=>typeof id==='string'&&/^2/.test(id)&&Object.hasOwn(labels,id))||
          !c.skills.every(id=>typeof id==='string'&&/^300[123]/.test(id)&&Object.hasOwn(labels,id))||
          !c.stats.every(x=>Object.hasOwn(stats,x.type)&&Number.isInteger(x.value)&&x.value>0&&x.value<=999))throw Error();
      }
      preview(cards);
    }catch{error.textContent='請選擇辨識器匯出的裝備 JSON，並確認資料完整。';}
  };
  function preview(cards){
    const summary=h('p',{'aria-live':'polite'});
    const confirm=h('button',{type:'button',class:'btn',disabled:true},'套用到此拍組');
    const picks=new Map();
    let result;
    function update(){
      const extra=Object.fromEntries(Object.values(stats).map(key=>[key,0]));
      result={extra,gearPct:0,gearSyncPct:0};
      for(const {card,active} of picks.values()){
        for(const x of card.stats)extra[stats[x.type]]+=x.value;
        for(const i of active){
          const id=card.skills[i];
          result[id.startsWith('3001')?'gearPct':'gearSyncPct']+=Number(id.slice(-2));
        }
      }
      confirm.disabled=!picks.size;
      summary.textContent=Object.entries(stats).map(([name,key])=>name+' +'+extra[key]).join('、')
        +'，招式 +'+result.gearPct+'%，拍組招式 +'+result.gearSyncPct+'%';
    }
    const dialog=h('dialog',{style:'max-width:min(92vw,560px);max-height:85vh;overflow:auto;color:inherit;background:var(--color-paper,white);border-radius:12px', 'aria-label':'匯入裝備'},
      h('h2',null,'匯入裝備'),
      h('p',null,'請選擇標籤符合此拍組的裝備，並勾選本場會發動的技能。減傷技能不計入輸出。'),
      slots.map(slot=>{
        const options=cards.map((c,i)=>c.slot===slot?h('option',{value:i},'#'+(i+1)+' '+c.tags.map(id=>labels[id]).join('／')+' · '+c.stats.map(x=>x.type+'+'+x.value).join(' ')):null);
        const list=h('div');
        const select=h('select',{'aria-label':slot,style:'max-width:100%;background:var(--color-paper,white)'},h('option',{value:''},'不使用'),options);
        select.onchange=()=>{
          list.replaceChildren();picks.delete(slot);
          if(select.value!==''){
            const card=cards[select.value],active=new Set();
            picks.set(slot,{card,active});
            card.skills.forEach((id,i)=>{
              const check=h('input',{type:'checkbox',disabled:id.startsWith('3003'),onchange:()=>{
                if(check.checked)active.add(i);else active.delete(i);
                update();
              }});
              list.append(h('div',null,h('label',null,check,' '+labels[id])));
            });
          }
          update();
        };
        return h('section',null,h('label',null,slot+' ',select),list);
      }),summary,h('p',null,'套用會取代此拍組的六項額外能力值及兩項裝備加成，未選項目歸零。'),
      h('button',{type:'button',class:'btn',onclick:()=>dialog.close()},'取消'),' ',confirm);
    confirm.onclick=()=>{dialog.close();apply(result);};
    dialog.onclose=()=>dialog.remove();
    document.body.append(dialog);update();dialog.showModal();
  }
  return h('div',null,file,h('button',{type:'button',class:'btn',onclick:()=>file.click()},'匯入裝備 JSON'),error);
}
