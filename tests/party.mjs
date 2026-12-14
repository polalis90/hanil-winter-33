import assert from 'node:assert/strict'
import worker from '../worker/index.js'
import {DatabaseSync} from 'node:sqlite'
import fs from 'node:fs'
const db=new DatabaseSync(':memory:')
db.exec(fs.readFileSync(new URL('../drizzle/0000_party.sql',import.meta.url),'utf8'))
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
console.log('OK: 300 simulated requests, isolation, cap, exit, expiry')
