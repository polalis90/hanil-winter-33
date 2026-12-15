// Anonymous, optional nearby avatars. No quiz, nickname or account data is sent.
const onlineMode=document.documentElement.dataset.party==='on'
const guide=$('guide'), partyInput=$('partyCode'), badge=$('partyStatus')
$('partySetup').hidden=!onlineMode
let party='', token='', timer, generation=0, failures=0, lastSync=0, entered=false
const pals=new Map()
const randomId=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),v=>v.toString(16).padStart(2,'0')).join('')
function removePal(id){
 const friend=pals.get(id);scene.remove(friend.mesh);if(friend.gear)scene.remove(friend.gear);friend.mesh.dispose();friend.mesh.material.dispose();pals.delete(id)
}
function setPals(rows){
 for(const id of pals.keys())if(!rows.some(v=>v.id===id))removePal(id)
 rows.forEach(({id,state},k)=>{
  let entry=pals.get(id)
  const look=state.slice(4,9).join()+'/'+(state[10]||0)
  if(entry&&entry.look!==look){removePal(id);entry=null}
  if(!entry){
   face(state[10]||0)
   const parts=hero.children.filter(m=>m.isMesh).filter(m=>!styles.flat().includes(m)||styles[state[5]].includes(m)).filter(m=>m.visible||styles.flat().includes(m))
   const mesh=new T.InstancedMesh(cube,new T.MeshLambertMaterial(),parts.length)
   parts.forEach((m,i)=>{
    m.updateMatrix();mesh.setMatrixAt(i,m.matrix)
    let g=m===base[7]?0:hair.includes(m)||styles.flat().includes(m)||[base[8],base[9],...brows].includes(m)?2:[...arms,base[6],skirt].includes(m)?3:base.slice(-2).includes(m)?4:-1
    mesh.setColorAt(i,g<0?m.material.color:new T.Color(parseInt(sets[g][state[g+4]+1],16)))
   })
   face(choice[5]);scene.add(mesh);entry={mesh,goal:new T.Vector3(),look};pals.set(id,entry)
  }
  if(entry.dress!==(state[9]||0)){
   if(entry.gear)scene.remove(entry.gear)
   entry.dress=state[9]||0;entry.gear=entry.dress?closets[entry.dress].clone():null
   if(entry.gear)scene.add(entry.gear)
  }
  const [x,y,z,angle]=state
  entry.goal.set(x*space,y,z*space)
  if(Math.hypot(x-p.x,z-p.z)<.92){
   entry.goal.x+=(k%2?1:-1)*(1.36+.94*Math.floor(k/2))
   entry.goal.z-=.35
  }
  entry.mesh.rotation.y=angle
  if(!entry.fresh||entry.mesh.position.distanceTo(entry.goal)>8)entry.mesh.position.copy(entry.goal)
  entry.fresh=true
 })
}
function stopParty(){
 clearTimeout(timer);generation++;setPals([]);badge.hidden=true
 if(token)fetch('/sync',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token,leave:true}),keepalive:true}).catch(()=>{})
 party='';token=''
}
async function syncGroup(epoch){
 if(epoch!==generation||!party)return
 let wait=2500
 if(!document.hidden){
  const room=idx, ctl=new AbortController(), timeout=setTimeout(()=>ctl.abort(),5500)
  try{
   const state=[p.x,p.y,p.z,hero.rotation.y,...choice.slice(0,5),costume,choice[5]].map(v=>Math.round(v*100)/100)
   const response=await fetch('/sync',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({party,token,room,state}),signal:ctl.signal})
   if(!response.ok)throw Error()
   const rows=await response.json()
   if(epoch!==generation)return
   failures=0;lastSync=Date.now()
   if(!rows.length)wait=4000  // 같은 장소에 친구가 없으면 천천히 확인해 요청 수를 줄인다
   if(room===idx){setPals(rows);badge.textContent='✦ '+party+' · 이곳에 '+(rows.length+1)+'명'+(rows.length===8?' 이상':'')}
  }catch{
   if(epoch!==generation)return
   failures++;wait=Math.min(30000,2400*2**failures)
   if(Date.now()-lastSync>12000)setPals([])
   badge.textContent=party+' · 재연결 중 · 계속 플레이 가능'
  }finally{clearTimeout(timeout)}
 }
 if(generation===epoch)timer=setTimeout(()=>syncGroup(epoch),wait+Math.random()*750)
}
function showGuide(){
 clear();partyInput.value=party;if($('prologue').show)$('prologue').show(0);else prologue();guide.showModal();guide.scrollTop=0
 $('edit').textContent=entered?'그대로 돌아가기':'캐릭터 다시 꾸미기'
 $('enter').textContent=entered?'설정 적용하기':'숲으로 출발　→'
}
function startGuide(){
 const code=onlineMode?partyInput.value:''
 if(code&&!/^\d{4}$/.test(code)){partyInput.setCustomValidity('숫자 네 자리를 입력하거나 비워 주세요.');partyInput.reportValidity();return}
 guide.close();playMusic()
 if(!entered){
  entered=true;lobby.hidden=true;fit();saveEnabled=true;$('radar').hidden=false;$('go').click();showSaved()
  preview.dispose();preview.domElement.remove();if(preview.getContext().getExtension('WEBGL_lose_context'))preview.forceContextLoss()
 }
 if(party!==code){
  stopParty()
  if(code){party=code;token=randomId();failures=0;badge.hidden=false;badge.textContent=code+' · 친구 찾는 중';syncGroup(generation)}
 }
}
partyInput.oninput=()=>{partyInput.value=partyInput.value.replace(/\D/g,'');partyInput.setCustomValidity('')}
$('enter').onclick=startGuide;$('edit').onclick=()=>guide.close()
$('help').onclick=()=>{modal.close();showGuide()};badge.onclick=showGuide
document.addEventListener('visibilitychange',()=>{clear();if(!document.hidden)last=performance.now()})
addEventListener('pagehide',()=>{if(party){const code=party;stopParty();addEventListener('pageshow',()=>{party=code;badge.hidden=false;token=randomId();syncGroup(generation)},{once:true})}})
