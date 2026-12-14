// 5차: 장소마다 배치되는 숲 친구(NPC). 실제 인물이 아닌 이름 없는 탐험가와 숲 동물이다.
// 위치는 장소 번호로 정해지는 의사난수라 같은 장소에선 늘 같은 자리에 서 있다.
// 별빛·수정, 출입문, 계단, 시작 지점과 중앙 통로를 피해서 놓고, 다가가면 말풍선으로 길잡이 대사를 한다.
const crowd=new T.Group();scene.add(crowd)
let crowdSpots=[],crowdTalk=null
const npcInk=0x2a1d24,npcWhite=0xfffaf0
const npcSkin=[0xffe0bc,0xf6bd91,0xdd986d,0xffd2ae],npcHair=[0x301e25,0x69372a,0xae603d,0x49385e,0x1f1a1c,0x5b3424]
const npcCoat=[0x1d5a45,0x7b2a3a,0x23476e,0x8a6a2a,0x3d6b35,0x5a3d73,0x2f5f63],npcSkirt=[0x2a2f45,0x3b2a33,0x24413a,0x4a3b2a]
const npcAccent=[0xffcf57,0xdf3644,0x64dad9,0xe489be,0xfeefe2,0xffb347]
const kinds={
 student:{name:'탐험가 친구',h:2.35},fox:{name:'숲 여우',h:1.05},rabbit:{name:'아기 토끼',h:1},owl:{name:'부엉이',h:1.45},deer:{name:'꽃사슴',h:1.9}
}
function npcModel(kind,rand){
 const parts=[],P=(x,y,z,a,b,c,col)=>parts.push([x,y,z,a,b,c,col]),pick=a=>a[Math.floor(rand()*a.length)]
 if(kind==='student'){
  const skin=pick(npcSkin),hairC=pick(npcHair),coat=pick(npcCoat),skirt=pick(npcSkirt),acc=pick(npcAccent),style=Math.floor(rand()*4),mood=Math.floor(rand()*3)
  for(const s of [-1,1]){
   P(s*.15,.28,0,.25,.55,.29,npcInk);P(s*.16,.089,-.04,.28,.16,.41,npcWhite)
   P(s*.4,.85,0,.19,.57,.32,coat);P(s*.4,.53,0,.16,.12,.2,skin)
   P(s*.36,1.54,0,.13,.66,.76,hairC)
   P(s*.2,1.43,-.344,.1,.052,.02,0xfd957e)
   if(mood===1)P(s*.16,1.51,-.35,.1,.03,.03,npcInk);else{P(s*.16,1.52,-.35,.06,.09,.03,npcInk);P(s*.16,1.55,-.371,.024,.024,.009,npcWhite)}
   if(style===1)P(s*.5,1.25,.12,.2,.55,.3,hairC)
   if(mood!==2)P(s*.072,1.405,-.346,.03,.028,.022,0x8e453d)
  }
  P(0,.59,0,.73,.21,.53,skirt);P(0,.85,0,.6,.67,.39,coat);P(0,1.51,0,.7,.63,.67,skin)
  P(0,1.78,0,.76,.25,.73,hairC);P(0,1.51,.26,.75,.54,.23,hairC)
  P(0,mood===2?1.38:1.39,-.346,mood===2?.08:.12,mood===2?.07:.026,.022,mood===2?0x6e2830:0x8e453d)
  P(0,1.2,-.2,.34,.1,.12,acc);P(0,1.1,-.24,.12,.16,.06,acc)
  if(style===0)P(0,1.05,.32,.72,.62,.18,hairC)
  if(style===2)P(0,1.4,.47,.2,.55,.2,hairC)
  if(style===3)P(0,1.97,.18,.32,.26,.32,hairC)
  P(.3,1.79,-.38,.2,.1,.07,acc)
  if(rand()<.5){P(.47,.62,-.22,.15,.22,.15,0xffd36b);P(.47,.76,-.22,.19,.05,.19,0x7a5a26);P(.47,.47,-.22,.19,.05,.19,0x7a5a26)}
  else P(-.47,.78,-.2,.1,.42,.32,pick([0x7b2a3a,0x23476e,0x1d5a45]))
 }else if(kind==='fox'){
  const fur=0xd9692b
  P(0,.37,0,.42,.32,.72,fur);P(0,.38,-.33,.24,.22,.1,npcWhite);P(0,.6,-.42,.38,.32,.32,fur)
  P(0,.53,-.63,.17,.14,.16,npcWhite);P(0,.56,-.72,.06,.05,.03,npcInk)
  for(const s of [-1,1]){P(s*.12,.82,-.42,.11,.16,.07,fur);P(s*.12,.91,-.42,.06,.06,.075,npcInk);P(s*.09,.64,-.585,.045,.06,.02,npcInk);for(const z of [-.24,.24])P(s*.13,.11,z,.1,.22,.1,0x4a2a1a)}
  P(0,.46,.52,.2,.2,.48,fur);P(0,.48,.8,.19,.19,.12,npcWhite)
 }else if(kind==='rabbit'){
  const fur=rand()<.5?0xf3ece2:0xb9a593
  P(0,.25,0,.36,.32,.44,fur);P(0,.5,-.2,.3,.28,.28,fur);P(0,.28,.25,.13,.13,.08,npcWhite)
  for(const s of [-1,1]){P(s*.075,.78,-.18,.075,.3,.05,fur);P(s*.075,.78,-.21,.04,.22,.01,0xf4a6b0);P(s*.08,.54,-.345,.04,.05,.02,npcInk);P(s*.12,.06,-.12,.1,.08,.16,fur)}
  P(0,.47,-.35,.05,.035,.02,0xe87c8f)
 }else if(kind==='owl'){
  const fea=0x7a5434
  P(0,.3,0,.5,.6,.5,0x5a3a24);P(0,.62,0,.56,.05,.56,0x6f4a2d)
  P(0,.95,0,.4,.5,.36,fea);P(0,.9,-.18,.28,.34,.02,0xf1dfb8)
  for(const s of [-1,1]){P(s*.1,1.06,-.185,.13,.13,.02,npcWhite);P(s*.1,1.06,-.2,.055,.055,.01,npcInk);P(s*.14,1.24,0,.07,.13,.07,fea);P(s*.22,.92,0,.06,.34,.28,0x5e3f26);P(s*.07,.68,-.1,.06,.05,.1,0xe0a640)}
  P(0,1,-.2,.05,.07,.03,0xe0a640)
 }else{
  const fur=0xb3743f
  P(0,.88,0,.42,.42,.92,fur);P(0,1.17,-.4,.2,.42,.2,fur);P(0,1.4,-.52,.26,.24,.34,fur);P(0,1.35,-.72,.13,.12,.1,0x3a2618)
  for(const s of [-1,1]){
   P(s*.14,.36,-.34,.1,.7,.1,0x6b4423);P(s*.14,.36,.34,.1,.7,.1,0x6b4423)
   P(s*.18,1.56,-.48,.14,.07,.05,fur);P(s*.1,1.44,-.69,.04,.05,.02,npcInk)
   P(s*.08,1.7,-.48,.04,.22,.04,0xe8d2a6);P(s*.14,1.78,-.48,.12,.04,.04,0xe8d2a6)
   for(const z of [-.25,.05,.3])P(s*.211,.98,z,.01,.06,.06,npcWhite)
  }
  P(0,1.02,.5,.1,.14,.08,npcWhite)
 }
 const mesh=new T.InstancedMesh(cube,new T.MeshLambertMaterial(),parts.length),o=new T.Object3D()
 parts.forEach(([x,y,z,a,b,c,col],i)=>{o.position.set(x,y,z);o.scale.set(a,b,c);o.updateMatrix();mesh.setMatrixAt(i,o.matrix);mesh.setColorAt(i,new T.Color(col))})
 return mesh
}
function npcLines(kind){
 const roomStar=star.visible,crystal=missions.has(idx)
 const here=roomStar?(crystal?'파란 수정에 다가가면 문제가 나와. 힌트도 있으니 걱정 마!':'이 장소 어딘가에 금빛 별이 떠 있어. 찾아봐!'):idx<33&&got.has(idx)?'여기 별빛은 벌써 찾았구나! 다음 장소로 가 보자':crystal&&seals.has(idx)?'여기 수정 도장은 벌써 받았네! 멋지다':names[idx]+'도 천천히 둘러봐'
 if(kind==='student')return [names[idx]+'에 온 걸 환영해!',here,'별빛 '+got.size+'/33 · 도장 '+seals.size+'/8 모았네!','오른쪽 아래 💾 저장을 누르면 나중에 이어서 할 수 있어','위쪽 지도 버튼을 열면 다른 층으로 바로 갈 수 있어','북극성은 늘 같은 자리에서 길을 알려 준대']
 if(kind==='fox')return ['킁킁… 이 근처에서 별빛 냄새가 나',here,'나는 숲 여우야. 덩굴 사이로 다니는 걸 좋아해']
 if(kind==='owl')return ['부엉… 모르는 문제는 힌트를 눌러 봐',here,'부엉… 북극성처럼 차근차근 가 보자']
 if(kind==='rabbit')return ['깡충! 점프 버튼으로 나처럼 뛰어 봐',here,'깡충깡충, 반딧불이 참 예쁘지?']
 return ['숲의 길은 모두 북극성으로 이어져 있대',here,'반딧불을 따라 걸으면 마음이 편해져']
}
// 말풍선은 HTML로 그려 화면 안에 머물게 하고, 미니맵·루미 버튼 같은 조작 버튼을 가리지 않도록 아래로 비켜 준다.
const npcSay=document.createElement('div');npcSay.id='npcSay';npcSay.hidden=true;npcSay.setAttribute('aria-live','polite');document.body.append(npcSay)
const npcAt=new T.Vector3()
function npcBubble(name,text){
 npcSay.innerHTML='';const b=document.createElement('b'),span=document.createElement('span')
 b.textContent='✦ '+name+' ✦';span.textContent=text;npcSay.append(b,span);npcSay.hidden=false
 return npcSay
}
function dropBubble(){crowdTalk=null;npcSay.hidden=true}
function placeBubble(u){
 npcAt.set(u.x*space,kinds[u.kind].h+.35,u.z*space).project(cam)
 if(npcAt.z>1||Math.abs(npcAt.x)>1.3){npcSay.style.visibility='hidden';return}
 const W=innerWidth,H=innerHeight,bw=npcSay.offsetWidth,bh=npcSay.offsetHeight
 let x=Math.max(8,Math.min(W-bw-8,(npcAt.x+1)/2*W-bw/2)),y=Math.max(64,(1-npcAt.y)/2*H-bh-6)
 for(const id of ['radar','leafBtn','hint','partyStatus']){const e=$(id);if(!e||e.hidden)continue;const r=e.getBoundingClientRect()
  if(r.width&&x<r.right+4&&x+bw>r.left-4&&y<r.bottom+4&&y+bh>r.top-4)y=r.bottom+6}
 y=Math.min(y,H-bh-130)
 npcSay.style.visibility='';npcSay.style.transform='translate('+Math.round(x)+'px,'+Math.round(y)+'px)'
}
function populate(i){
 dropBubble()
 crowd.children.forEach(m=>{m.dispose();m.material.dispose()});crowd.clear();crowdSpots=[]
 let sd=(i*7919+33)%2147483647||1;const rand=()=>(sd=sd*16807%2147483647)/2147483647
 const classroom=[...juniors,...seniors,...year2,...lower].includes(i),hall=!!doors[i]||i===54||i===59,narrow=[2,5,9,16,22,24,31,41].includes(i)
 const count=i===0?6:hall?4:narrow?1:2+(rand()<.5?1:0)
 const gates=hall?[...(doors[i]||[]).map(([x])=>x),...(rear[i]||[]).map(([x])=>x),...(flights[i]||[]).map(([x])=>x),...(i===54||i===59?hallRooms(i).map((_,j,a)=>(j-(a.length-1)/2)*5):[])]:(flights[i]||[]).map(([x])=>x)
 const zLo=i===0?-3:hall?.4:-1.1,zHi=i===0?12.5:hall?5.6:6.7,xMax=i===0?3.9:narrow?w-.72:w-1.05
 const free=(x,z)=>walls.every(([u,v,l,m])=>Math.abs(x-u)>l+.3||Math.abs(z-v)>m+.3)
 for(let n=0,tries=0;n<count&&tries<160;tries++){
  const x=(rand()*2-1)*xMax,z=classroom?(rand()<.6?-6.9+rand()*1.6:6.8+rand()*.8):zLo+rand()*(zHi-zLo)
  if(Math.abs(x)<(narrow?1.9:2.35))continue
  if(i===5&&x>0)continue
  if(Math.hypot(x-star.position.x,z-star.position.z)<2.3||Math.hypot(x-p.x,z-p.z)<2.1)continue
  if(gates.some(g=>Math.abs(g-x)<2.7)&&(!hall||z<3.2||(rear[i]||[]).some(([r])=>Math.abs(r-x)<2.7)))continue
  if(!hall&&z>5.2&&Math.abs(x)<2.6)continue
  if(!free(x,z)||crowdSpots.some(([u,v])=>Math.hypot(x-u,z-v)<2.3))continue
  const kind=i===0?['deer','fox','student','rabbit','owl','rabbit'][n]:rand()<(hall?.18:.25)?['fox','owl','rabbit'][Math.floor(rand()*3)]:'student'
  const mesh=npcModel(kind,rand),turn=Math.atan2(-x,-(z-3))+(rand()-.5)*.8
  mesh.position.set(x*space,0,z*space);mesh.rotation.y=turn
  mesh.userData={kind,x,z,turn,home:turn,phase:rand()*6.3,line:Math.floor(rand()*3)}
  crowd.add(mesh);crowdSpots.push([x,z,kind==='student'||kind==='deer'?.55:.42]);n++
 }
}
function npcFree(a,b){return crowdSpots.every(([u,v,r])=>{const d=Math.hypot(a-u,b-v);return d>r||d>=Math.hypot(p.x-u,p.z-v)})}
function crowdTick(now,dt){
 let near=null,best=1.95
 for(const m of crowd.children){
  const u=m.userData,d=Math.hypot(p.x-u.x,p.z-u.z),k=u.kind
  const want=d<3.2?Math.atan2(-(p.x-u.x),-(p.z-u.z)):u.home+.35*Math.sin(now*.0004+u.phase)
  let diff=Math.atan2(Math.sin(want-u.turn),Math.cos(want-u.turn));u.turn+=diff*Math.min(1,dt*3.5);m.rotation.y=u.turn
  const talk=crowdTalk&&crowdTalk.mesh===m
  m.position.y=k==='rabbit'?Math.max(0,Math.sin(now*.006+u.phase))*.16:k==='owl'?0:(talk?.05*Math.abs(Math.sin(now*.01)):.03*Math.sin(now*.002+u.phase))
  m.rotation.z=k==='student'?.03*Math.sin(now*.0015+u.phase):0
  if(d<best){best=d;near=m}
 }
 if(near!==crowdTalk?.mesh){
  dropBubble()
  if(near){const u=near.userData,lines=npcLines(u.kind),text=lines[u.line%lines.length];u.line++
   crowdTalk={mesh:near,bubble:npcBubble(kinds[u.kind].name,text)}}
 }
 if(crowdTalk)placeBubble(crowdTalk.mesh.userData)
}
