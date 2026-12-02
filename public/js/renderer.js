/* VIET SU KY 5.0 - deterministic terrain rendering, isolated from gameplay. */
(function(){
 'use strict';
 const palettes=[['#537c55','#638a5c','#78965f'],['#315b48','#426e51','#52775a'],['#687450','#81885a','#96946c']];
 function noise(x,y,seed){let n=Math.imul(x,374761393)+Math.imul(y,668265263)+Math.imul(seed+1,1442695041);n=Math.imul(n^(n>>>13),1274126177);return ((n^(n>>>16))>>>0)/4294967295}
 function terrain(ctx,zone,cam,w,h){
 const colors=[['#527e42','#83a75a','#396638'],['#305b40','#5e8b4b','#244b35'],['#647d45','#91a35b','#48643c']][zone]||['#527d43','#71984f','#456e3b'];
 ctx.save();ctx.fillStyle=colors[0];ctx.fillRect(cam.x-40,cam.y-40,w+80,h+80);
 const tile=64;for(let y=Math.floor(cam.y/tile)-1;y<=Math.ceil((cam.y+h)/tile);y++)for(let x=Math.floor(cam.x/tile)-1;x<=Math.ceil((cam.x+w)/tile);x++){
 const n=noise(x,y,zone),px=x*tile,py=y*tile;const g=ctx.createRadialGradient(px+32,py+32,2,px+32,py+32,44);g.addColorStop(0,n>.5?colors[1]+'70':colors[2]+'65');g.addColorStop(1,colors[0]+'00');ctx.fillStyle=g;ctx.fillRect(px-12,py-12,88,88);
 for(let i=0;i<7;i++){const a=noise(x*17+i,y*13,zone),b=noise(x*11,y*19+i,zone),u=px+a*64,v=py+b*64;ctx.fillStyle=i%2?'#c1d17b55':'#244e3355';ctx.fillRect(u,v,2,3);if(i===0&&n>.45){ctx.strokeStyle='#b5cf776e';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(u-4,v-6);ctx.lineTo(u,v);ctx.lineTo(u+4,v-9);ctx.stroke();if(n>.82){ctx.fillStyle='#ffe4a5';ctx.fillRect(u+3,v-10,3,3);ctx.fillStyle='#e8b7a0';ctx.fillRect(u-5,v-7,3,3)}}}
 }ctx.restore();}
 function atmosphere(ctx,zone,w,h,t){ctx.save();const g=ctx.createLinearGradient(0,0,w,h);g.addColorStop(0,zone===1?'rgba(173,218,165,.09)':'rgba(255,220,145,.14)');g.addColorStop(.6,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(12,26,42,.04)');ctx.fillStyle=g;ctx.fillRect(0,0,w,h);ctx.restore();}
 function minimap(ctx,state,zone,enemies,npcs,w,h,cam,viewW=w,viewH=h){
  const mx=8,my=26,mw=w-16,mh=h-34;
  ctx.clearRect(0,0,w,h);
  ctx.save();ctx.globalAlpha=.91;ctx.fillStyle='#102b28';ctx.fillRect(mx-5,my-22,mw+10,mh+29);
  ctx.strokeStyle='#c5a96c';ctx.lineWidth=1;ctx.strokeRect(mx,my,mw,mh);
  ctx.fillStyle='#ead6a6';ctx.font='bold 11px sans-serif';ctx.textAlign='left';ctx.fillText('BẢN ĐỒ NHỎ',mx,my-8);
  const px=x=>mx+Math.max(0,Math.min(mw,x/zone.size[0]*mw)),py=y=>my+Math.max(0,Math.min(mh,y/zone.size[1]*mh));
  ctx.fillStyle='#f3d68d';for(const n of npcs){ctx.beginPath();ctx.arc(px(n.x),py(n.y),2.8,0,Math.PI*2);ctx.fill()}
  ctx.fillStyle='#e88378';for(const e of enemies)if(!e.dead){ctx.beginPath();ctx.arc(px(e.x),py(e.y),e.type==='boss'?4:1.7,0,Math.PI*2);ctx.fill()}
  if(cam){ctx.strokeStyle='#d9e5cb';ctx.strokeRect(px(cam.x),py(cam.y),Math.min(mw,viewW/zone.size[0]*mw),Math.min(mh,viewH/zone.size[1]*mh));}ctx.fillStyle='#f4ffdc';ctx.beginPath();ctx.arc(px(state.x),py(state.y),4,0,Math.PI*2);ctx.fill();ctx.restore();
 }
 function rice(ctx,x,y,t){ctx.save();ctx.translate(x,y);ctx.fillStyle='#756c42';ctx.fillRect(-12,-12,420,115);for(let row=0;row<5;row++){ctx.fillStyle=row%2?'#698d40':'#789c49';ctx.fillRect(0,row*20,396,17);for(let col=0;col<33;col++){let u=col*12+5,v=row*20+13;ctx.strokeStyle='#d4ce79';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(u-3,v-8);ctx.lineTo(u,v);ctx.lineTo(u+3+Math.sin(t*1.5+col)*2,v-10);ctx.stroke()}}ctx.restore()}
 function water(ctx,t){ctx.save();ctx.beginPath();ctx.moveTo(0,1200);ctx.bezierCurveTo(550,1110,1150,1330,2100,1160);ctx.lineTo(2100,1500);ctx.lineTo(0,1500);ctx.closePath();ctx.clip();const g=ctx.createLinearGradient(0,1150,0,1500);g.addColorStop(0,'#71a99a');g.addColorStop(1,'#285b70');ctx.fillStyle=g;ctx.fillRect(0,1100,2100,400);for(let i=0;i<110;i++){const x=(i*173+t*9)%2100,y=1170+(i*47)%330;ctx.strokeStyle='rgba(220,249,222,.23)';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+15,y+Math.sin(t+i)*3,x+35,y);ctx.stroke()}ctx.restore()}
 window.VSKRenderer={terrain,minimap,noise,atmosphere,rice,water};
})();
