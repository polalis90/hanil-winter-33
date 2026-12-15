import assert from 'node:assert/strict'
import worker from '../worker/index.js'
import {DatabaseSync} from 'node:sqlite'
import fs from 'node:fs'
const db=new DatabaseSync(':memory:')
const dir=new URL('../drizzle/',import.meta.url)
for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('.sql')).sort())db.exec(fs.readFileSync(new URL(f,dir),'utf8'))
const DB={prepare(sql){return {bind(...args){return {run(){return db.prepare(sql).run(...args)},all(){return {results:db.prepare(sql).all(...args)}}}}}},batch(list){return list.map(q=>q.all())}}
async function join(n,party='1111',room=18,leave=false){
 let body={token:n.toString(16).padStart(32,'a').split('').reverse().join(''),party,room,state:[0,0,2,1,1,1,2,3,4],leave}
 let res=await worker.fetch(new Request('https://example.invalid/sync',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)}),{DB})
 assert.equal(res.status,200);let players=await res.json()
 if(!leave){assert(players.length<=8);assert(players.every(v=>v.id!==body.token.slice(0,12)&&v.state.length===9))}
 return players
}
assert.equal((await join(1)).length,0)
assert.equal((await join(2)).length,1)
assert.equal((await join(3,'2222')).length,0)
assert.equal((await join(4,'1111',5)).length,0)
await join(1,'1111',18,true)
assert.equal((await join(2)).length,0)
const results=await Promise.all(Array.from({length:300},(_,i)=>join(1000+i)))
assert.equal(results.at(-1).length,8)
db.exec('UPDATE forest_presence SET seen=0')
assert.equal((await join(8000)).length,0)
// 5차: 표정(11번째 값 0~4)을 함께 보내는 새 버전과 10개 값을 보내는 이전 버전이 섞여도 된다
async function raw(n,state){return worker.fetch(new Request('https://example.invalid/sync',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({token:n.toString(16).padStart(32,'b'),party:'2222',room:12,state})}),{DB})}
assert.equal((await raw(1,[0,0,2,1,1,1,2,3,4,0])).status,200)
assert.equal((await raw(2,[0,0,2,1,1,1,2,3,4,0,3])).status,200)
assert.equal((await raw(3,[0,0,2,1,1,1,2,3,4,0,5])).status,400)
assert.equal((await raw(4,[0,0,2,1,1,1,2,3,4,0,1.5])).status,400)
const mixed=await (await raw(1,[0,0,2,1,1,1,2,3,4,0])).json()
assert(mixed.some(v=>v.state.length===11&&v.state[10]===3))
// 6차: 새 장소(75~78)도 받고, 없는 장소 번호는 거절한다
async function roomReq(n,room){return worker.fetch(new Request('https://example.invalid/sync',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({token:n.toString(16).padStart(32,'c'),party:'3333',room,state:[0,0,2,1,1,1,2,3,4,0,0]})}),{DB})}
for(const room of [75,76,77,78,79,80,81])assert.equal((await roomReq(room,room)).status,200)
assert.equal((await roomReq(82,82)).status,400)
// 제자리에 서 있는 탐험가는 8초 동안 다시 쓰지 않는다(D1 쓰기 절약), 움직이면 바로 쓴다
const changes=()=>db.prepare('SELECT total_changes() AS c').get().c
const still=[1,0,2,0,1,1,2,3,4,0,0]
await roomReq2(500,still);db.exec("UPDATE forest_presence SET seen=seen-2000");let c0=changes();await roomReq2(500,still);assert.equal(changes(),c0)
await roomReq2(500,[2,0,2,0,1,1,2,3,4,0,0]);assert.equal(changes(),c0+1)
db.exec("UPDATE forest_presence SET seen=seen-9000");c0=changes();await roomReq2(500,[2,0,2,0,1,1,2,3,4,0,0]);assert.equal(changes(),c0+1)
async function roomReq2(n,state){return worker.fetch(new Request('https://example.invalid/sync',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({token:n.toString(16).padStart(32,'d'),party:'4444',room:12,state})}),{DB})}
console.log('OK: 300 simulated requests, isolation, cap, exit, expiry, expression, rooms 75-81, idle write skip')
