import http from 'node:http'
import {DatabaseSync} from 'node:sqlite'
import fs from 'node:fs'
import worker from '../worker/index.js'
const db=new DatabaseSync(':memory:')
for(const f of fs.readdirSync('drizzle').filter(f=>f.endsWith('.sql')).sort())db.exec(fs.readFileSync('drizzle/'+f,'utf8'))
const DB={prepare(sql){return {bind(...args){return {run(){return db.prepare(sql).run(...args)},all(){return {results:db.prepare(sql).all(...args)}}}}}},batch(list){return list.map(q=>q.all())}}
http.createServer(async(req,res)=>{
 try{
 let body='';for await(const chunk of req)body+=chunk
 let url=(req.headers['x-forwarded-proto']||'http')+'://'+req.headers.host+req.url
 let r=await worker.fetch(new Request(url,{method:req.method,headers:req.headers,body:body||undefined}),{DB})
 res.writeHead(r.status,Object.fromEntries(r.headers));res.end(Buffer.from(await r.arrayBuffer()))
 }catch{res.writeHead(500);res.end()}
}).listen(Number(process.argv.includes('--port')?process.argv[process.argv.indexOf('--port')+1]:process.env.PORT||5173),'127.0.0.1')
