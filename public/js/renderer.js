/* VIET SU KY 5.0 - deterministic terrain rendering, isolated from gameplay. */
(function(){
 'use strict';
 const palettes=[['#537c55','#638a5c','#78965f'],['#315b48','#426e51','#52775a'],['#687450','#81885a','#96946c']];
 function noise(x,y,seed){let n=Math.imul(x,374761393)+Math.imul(y,668265263)+Math.imul(seed+1,1442695041);n=Math.imul(n^(n>>>13),1274126177);return ((n^(n>>>16))>>>0)/4294967295}
 function terrain(ctx,zone,cam,w,h){
  const palette=palettes[zone]||palettes[0],tile=48;
  ctx.save();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
  ctx.fillStyle=palette[0];ctx.fillRect(cam.x-32,cam.y-32,w+64,h+64);
  const x0=Math.floor(cam.x/tile)-1,y0=Math.floor(cam.y/tile)-1;
  for(let y=y0;y<Math.ceil((cam.y+h)/tile)+1;y++)for(let x=x0;x<Math.ceil((cam.x+w)/tile)+1;x++){
   const n=noise(x,y,zone);ctx.fillStyle=palette[n>.76?2:n>.39?1:0];ctx.globalAlpha=.35;ctx.fillRect(x*tile,y*tile,tile,tile);
   const n2=noise(x+109,y-37,zone);if(n2>.72){ctx.strokeStyle=zone===2?'#d6c88c':'#a6c47c';ctx.globalAlpha=.25;ctx.lineWidth=1.5;ctx.beginPath();let px=x*tile+8+n2*20,py=y*tile+13+n*18;ctx.moveTo(px,py+8);ctx.lineTo(px-3,py);ctx.moveTo(px,py+8);ctx.lineTo(px+4,py+1);ctx.stroke()}
  }
  ctx.restore();
 }
 function minimap(ctx,state,zone,enemies,npcs,w,h){
  const mx=w-161,my=62,mw=143,mh=105;
  ctx.save();ctx.globalAlpha=.91;ctx.fillStyle='#102b28';ctx.fillRect(mx-5,my-22,mw+10,mh+29);
  ctx.strokeStyle='#c5a96c';ctx.lineWidth=1;ctx.strokeRect(mx,my,mw,mh);
  ctx.fillStyle='#ead6a6';ctx.font='bold 11px sans-serif';ctx.textAlign='left';ctx.fillText('BẢN ĐỒ NHỎ  ·  N',mx,my-8);
  const px=x=>mx+Math.max(0,Math.min(mw,x/zone.size[0]*mw)),py=y=>my+Math.max(0,Math.min(mh,y/zone.size[1]*mh));
  ctx.fillStyle='#f3d68d';for(const n of npcs){ctx.beginPath();ctx.arc(px(n.x),py(n.y),2.8,0,Math.PI*2);ctx.fill()}
  ctx.fillStyle='#e88378';for(const e of enemies)if(!e.dead){ctx.beginPath();ctx.arc(px(e.x),py(e.y),e.type==='boss'?4:1.7,0,Math.PI*2);ctx.fill()}
  ctx.fillStyle='#f4ffdc';ctx.beginPath();ctx.arc(px(state.x),py(state.y),4,0,Math.PI*2);ctx.fill();ctx.restore();
 }
 window.VSKRenderer={terrain,minimap,noise};
})();
