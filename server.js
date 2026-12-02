const http=require('http'),fs=require('fs'),path=require('path');
const root=path.join(__dirname,'public'),port=Number(process.env.PORT)||3000;
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.json':'application/json'};
const rooms=new Map();
const battle=require('./battle-server')(rooms);
const scoresFile=path.join(__dirname,'data','scores.json');fs.mkdirSync(path.dirname(scoresFile),{recursive:true});
const send=(res,status,data,type='application/json')=>{res.writeHead(status,{'Content-Type':type,'Cache-Control':'no-store'});res.end(Buffer.isBuffer(data)||typeof data==='string'?data:JSON.stringify(data))};
http.createServer((req,res)=>{
 const url=new URL(req.url,'http://localhost');
 if(url.pathname==='/api/health')return send(res,200,{ok:true,name:'VIỆT SỬ KÝ',version:'16.1.0'});
 if(url.pathname==='/api/battle'&&req.method==='POST'){let body='';req.on('data',c=>{body+=c;if(body.length>4096)req.destroy()});req.on('end',()=>{try{send(res,200,battle(JSON.parse(body)))}catch(e){send(res,400,{error:e.message})}});return;}
 if(url.pathname==='/api/room'&&req.method==='POST'){
 let body='';req.on('data',c=>{body+=c;if(body.length>2048)req.destroy()});req.on('end',()=>{try{const v=JSON.parse(body),now=Date.now();for(const [k,r] of rooms){for(const [id,p] of r)if(now-p.at>10000)r.delete(id);if(!r.size)rooms.delete(k)}if(!/^[A-Z0-9]{4,12}$/.test(v.room)||! /^[a-f0-9-]{36}$/.test(v.id)||!Number.isFinite(v.x)||!Number.isFinite(v.y)||!Number.isInteger(v.zone)||v.zone<0||v.zone>2)return send(res,400,{error:'Invalid player'});if(!rooms.has(v.room)){if(rooms.size>=200)return send(res,429,{});rooms.set(v.room,new Map())}const r=rooms.get(v.room);if(r.size>=8&&!r.has(v.id))return send(res,429,{});r.set(v.id,{id:v.id,x:Math.max(0,Math.min(2100,v.x)),y:Math.max(0,Math.min(1500,v.y)),zone:v.zone,level:Math.max(1,Math.min(999,Number(v.level)||1)),skin16:Number.isInteger(v.skin16)&&v.skin16>=0&&v.skin16<8?v.skin16:0,dungeon:!!v.dungeon,ready:!!v.ready,at:now});send(res,200,[...r.values()])}catch{send(res,400,{error:'Invalid payload'})}});return;
 }
 if(url.pathname==='/api/leaderboard'){
  if(req.method==='GET'){let scores=[];try{scores=JSON.parse(fs.readFileSync(scoresFile,'utf8'))}catch{}return send(res,200,scores.slice(0,20))}
  if(req.method==='POST'){let body='';req.on('data',x=>{body+=x;if(body.length>4096)req.destroy()});req.on('end',()=>{try{const v=JSON.parse(body);const name=String(v.name||'Lạc').trim().slice(0,22);const score=Math.max(0,Math.min(999999,Math.floor(Number(v.score)||0)));if(!name)return send(res,400,{error:'Invalid name'});let scores=[];try{scores=JSON.parse(fs.readFileSync(scoresFile,'utf8'))}catch{}scores.push({name,score,date:new Date().toISOString().slice(0,10)});scores.sort((a,b)=>b.score-a.score);fs.writeFileSync(scoresFile,JSON.stringify(scores.slice(0,50),null,2));send(res,200,{ok:true,rank:scores.findIndex(s=>s.name===name&&s.score===score)+1})}catch{send(res,400,{error:'Invalid payload'})}});return}
  return send(res,405,{error:'Method not allowed'});
 }
 if(req.method!=='GET')return send(res,405,'Method not allowed','text/plain');
 let file=path.resolve(root,'.'+decodeURIComponent(url.pathname==='/'?'/index.html':url.pathname));if(!file.startsWith(root+path.sep)&&file!==path.join(root,'index.html'))return send(res,403,'Forbidden','text/plain');
 fs.readFile(file,(err,data)=>{if(err)return send(res,404,'Not found','text/plain');send(res,200,data,mime[path.extname(file)]||'application/octet-stream')});
}).listen(port,'0.0.0.0',()=>console.log(`VIỆT SỬ KÝ running at http://localhost:${port}`));
