const song=__SONG__
const page=__PAGE__,engine=__ENGINE__,picture=__IMAGE__
// 음원·그림은 처음 요청 때 한 번만 디코딩해 둔다(요청마다 수 MB base64를 다시 풀지 않도록)
let songBytes,pictureBytes
const reply=(data,status=200)=>Response.json(data,{status,headers:{'cache-control':'no-store'}})
async function sync(request,db){
 if(request.method!=='POST'||!request.headers.get('content-type')?.startsWith('application/json'))return reply({},405)
 if(request.headers.get('sec-fetch-site')==='cross-site')return reply({},403)
 if(Number(request.headers.get('content-length'))>500)return reply({},413)
 const raw=await request.text()
 if(raw.length>500)return reply({},413)
 const {token,party,room,state,leave}=JSON.parse(raw)
 if(typeof token!=='string'||!/^[0-9a-f]{32}$/.test(token))return reply({},400)
 if(leave===true){await db.prepare('DELETE FROM forest_presence WHERE token=?').bind(token).run();return reply({})}
 if(typeof party!=='string'||!/^\d{4}$/.test(party)||!Number.isInteger(room)||room<0||room>81||
   !Array.isArray(state)||![9,10,11].includes(state.length)||!state.every((n,k)=>Number.isFinite(n)&&
     (k<4?Math.abs(n)<=[37,7,16,3.2][k]:Number.isInteger(n)&&n>=0&&n<=(k===5?2:k===9?3:k===10?4:5))))return reply({},400)
 const now=Date.now()
 const queries=[
 db.prepare('INSERT INTO forest_presence(token,party,room,state,seen) VALUES(?,?,?,?,?) ON CONFLICT(token) DO UPDATE SET party=excluded.party, room=excluded.room,state=excluded.state,seen=excluded.seen WHERE forest_presence.seen<? AND (forest_presence.seen<? OR forest_presence.state<>excluded.state OR forest_presence.room<>excluded.room OR forest_presence.party<>excluded.party)').bind(token,party,room,JSON.stringify(state),now,now-900,now-8000),
 db.prepare('SELECT substr(token,1,12) AS id,state FROM forest_presence WHERE party=? AND room=? AND seen>? AND token<>? ORDER BY seen DESC LIMIT 8').bind(party,room,now-16000,token)]
 if(Math.random()<.08)queries.push(db.prepare('DELETE FROM forest_presence WHERE token IN (SELECT token FROM forest_presence WHERE seen<? LIMIT 100)').bind(now-60000))
 const [,nearby]=await db.batch(queries)
 return reply(nearby.results.map(({id,state})=>({id,state:JSON.parse(state)})))
}
export default {async fetch(request,env){
 const path=new URL(request.url).pathname
 if(path==='/sync'){try{return await sync(request,env.DB)}catch{return reply({},503)}}
 if(path==='/three-r160.js')return new Response(engine,{headers:{'content-type':'text/javascript','cache-control':'private,max-age=604800'}})
 if(path==='/forest-theme.mp3')return new Response(songBytes??=Uint8Array.from(atob(song),c=>c.charCodeAt(0)),{headers:{'content-type':'audio/mpeg','cache-control':'public,max-age=604800'}})
 if(path==='/forest.webp')return new Response(pictureBytes??=Uint8Array.from(atob(picture),c=>c.charCodeAt(0)),{headers:{'content-type':'image/webp','cache-control':'private,max-age=86400'}})
 if(path==='/'||path==='/index.html')return new Response(page,{headers:{'content-type':'text/html;charset=UTF-8','cache-control':'no-cache'}})
 return new Response('',{status:404})
}}
