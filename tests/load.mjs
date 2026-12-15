// 함께하기 동시 접속 부하 시험.
//   로컬(Worker 코드 + SQLite):  node tests/load.mjs --players 600 --seconds 60
//   배포 주소:                   node tests/load.mjs --url https://hanil-33.ssh0811.workers.dev --players 150 --seconds 90
// 가상 탐험가마다 실제 게임처럼 2.5초(친구 없으면 4초) + 0~0.75초 간격으로 /sync를 보낸다.
// 70%는 움직이고 30%는 퀴즈를 읽듯 멈춰 있다. 모임은 4~8명, 장소는 몇 곳에 몰리도록 고른다.
// 결과: 요청 수, 초당 요청, 성공률, 지연 p50/p95/p99, 상태 코드, 친구가 보인 비율, (로컬) D1 쓰기 행 추정.
import fs from 'node:fs'
const arg=(k,d)=>{const i=process.argv.indexOf('--'+k);return i<0?d:process.argv[i+1]}
const URL_=arg('url',''),PLAYERS=+arg('players',300),SECONDS=+arg('seconds',60),PARTY=+arg('party-size',6)
let send,writes=()=>0
if(URL_){
 send=async body=>{const t=performance.now();try{const r=await fetch(URL_.replace(/\/$/,'')+'/sync',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(8000)});const j=r.ok?await r.json():null;return {status:r.status,ms:performance.now()-t,rows:j}}catch(e){return {status:'ERR',ms:performance.now()-t,rows:null}}}
}else{
 const {DatabaseSync}=await import('node:sqlite'),worker=(await import('../worker/index.js')).default
 const db=new DatabaseSync(':memory:'),dir=new URL('../drizzle/',import.meta.url)
 for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('.sql')).sort())db.exec(fs.readFileSync(new URL(f,dir),'utf8'))
 const DB={prepare(sql){return {bind(...a){return {run(){return db.prepare(sql).run(...a)},all(){return {results:db.prepare(sql).all(...a)}}}}}},batch(l){return l.map(q=>q.all())}}
 writes=()=>db.prepare('SELECT total_changes() AS c').get().c
 send=async body=>{const t=performance.now();const r=await worker.fetch(new Request('https://local.invalid/sync',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)}),{DB});const j=r.ok?await r.json():null;return {status:r.status,ms:performance.now()-t,rows:j}}
}
const hex=n=>Array.from({length:32},(_,k)=>'0123456789abcdef'[(n*7919+k*131+(n>>3)*17)%16]).join('')
const rooms=[0,1,10,12,18,29,3,26,32,34,37,72]
const players=Array.from({length:PLAYERS},(_,n)=>({token:(n.toString(16).padStart(6,'0')+hex(n)).slice(0,32),party:String(1000+Math.floor(n/PARTY)).padStart(4,'0'),room:rooms[Math.floor(n/PARTY)%rooms.length],x:0,z:2,moving:Math.random()<.7}))
const stats={n:0,ok:0,codes:{},ms:[],saw:0,alone:0}
const end=Date.now()+SECONDS*1000,w0=writes()
async function life(p){
 await new Promise(r=>setTimeout(r,Math.random()*3000))
 while(Date.now()<end){
  if(p.moving){p.x=Math.max(-30,Math.min(30,p.x+(Math.random()-.5)*2));p.z=Math.max(-7,Math.min(7,p.z+(Math.random()-.5)*2))}
  if(Math.random()<.01)p.room=rooms[Math.floor(Math.random()*rooms.length)]
  const state=[p.x,0,p.z,0,1,1,2,3,4,0,Math.floor(Math.random()*5)].map(v=>Math.round(v*100)/100)
  if(!p.moving)state[10]=0
  const r=await send({party:p.party,token:p.token,room:p.room,state})
  stats.n++;stats.codes[r.status]=(stats.codes[r.status]||0)+1;stats.ms.push(r.ms)
  if(r.status===200){stats.ok++;if(r.rows.length)stats.saw++;else stats.alone++}
  await new Promise(res=>setTimeout(res,(r.rows?.length?2500:4000)+Math.random()*750))
 }
 await send({token:p.token,leave:true})
}
const t0=Date.now()
await Promise.all(players.map(life))
const q=f=>{const a=[...stats.ms].sort((a,b)=>a-b);return a.length?a[Math.min(a.length-1,Math.floor(a.length*f))].toFixed(1):'-'}
const secs=(Date.now()-t0)/1000,report={target:URL_||'local worker + sqlite',players:PLAYERS,seconds:Math.round(secs),requests:stats.n,perSecond:+(stats.n/secs).toFixed(1),success:+(100*stats.ok/Math.max(1,stats.n)).toFixed(2),codes:stats.codes,latencyMs:{p50:q(.5),p95:q(.95),p99:q(.99)},sawFriends:+(100*stats.saw/Math.max(1,stats.ok)).toFixed(1)}
if(!URL_){const rowsWritten=writes()-w0;report.sqliteRowChanges=rowsWritten;report.rowChangesPerRequest=+(rowsWritten/Math.max(1,stats.n)).toFixed(2)}
console.log(JSON.stringify(report,null,1))
if(report.success<99)process.exitCode=1
