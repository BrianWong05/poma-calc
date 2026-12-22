// Writes a caption on a picture as the game does: letters of em pixels each,
// centred in box, moved right by shift, and cut off at the box's edges.
const font=require('../data/gear-font');
module.exports=function letter(image,box,lang,text,em,ink,shift=0){
  const cells=[...text].map(c=>font[lang][c]),N=4;
  const left=box.x+box.w/2+shift-cells.length*em/2,top=box.y+box.h/2-em/2;
  for(let y=box.y;y<box.y+box.h;y++)for(let x=box.x;x<box.x+box.w;x++){
    let share=0;
    for(let b=0;b<N;b++)for(let a=0;a<N;a++){
      const u=(x+(a+.5)/N-left)/em,v=Math.floor((y+(b+.5)/N-top)/em*32);
      const cell=cells[Math.floor(u)];
      if(cell && v>=0 && v<32)share+=parseInt(cell[v*32+Math.floor(u%1*32)],16)/15/(N*N);
    }
    const k=4*(y*image.width+x);
    for(let c=0;c<3;c++)image.data[k+c]+=share*(ink[c]-image.data[k+c]);
  }
};
