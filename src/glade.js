// Secondary scene uses the existing WebGL context. Only the photo is exported.
const fx_glade=$('glade'),fx_stage=$('stage'),ink2=fx_stage.getContext('2d'),fx_options=$('gladeChoices')
const portals=[3,17,30],gifts=['새싹 왕관','달빛 망토','나비 날개'],thresholds=[0,5,12,22,33]
const greens=['잠든 씨앗','새싹 길','꽃이 핀 숲','반딧불 정원','북극성의 숲']
let loot=0,costume=0,endingSeen=false,fx_mode='',startedAt=0,fx_animId=0,fx_pose=0,fx_freeze=false,fx_award=0
const rank=()=>thresholds.filter(x=>got.size>=x).length-1
const complete=()=>got.size===33&&seals.size===8
const ready=i=>i>=0&&got.has(portals[i])&&!(loot&(1<<i))
function outfit(n){
 const group=new T.Group()
 function piece(x,y,z,a,b,c,color,angle=0){
  let m=new T.Mesh(cube,new T.MeshLambertMaterial({color}));m.position.set(x,y,z);m.scale.set(a,b,c);m.rotation.z=angle;group.add(m)
 }
 if(n===1){
  piece(0,1.98,0,.88,.09,.84,0xffba38)
  for(let s of [-1,1]){
   piece(.24*s,2.12,0,.37,.19,.23,0x76e287,s*.55)
   piece(.36*s,2.08,-.34,.11,.22,.1,0xffca51)
  }
  piece(0,2.09,-.43,.21,.21,.11,0xffef83,.785)
 }else if(n===2){
  for(let i=0;i<5;i++)piece(0,1.15-.18*i,.44+.045*i,.83+.08*i,.2,.1,i===4?0xffcc6b:0x6036b2)
  piece(0,.81,.59,.32,.32,.07,0xffdf70,.785)
  piece(0,1.17,-.25,.94,.16,.17,0x995fe0)
 }else if(n===3)for(let s of [-1,1]){
  piece(s*.72,1.3,.47,.98,.53,.15,0x5ad6ed,s*.65)
  piece(s*.68,.76,.47,.75,.41,.14,0xab8aff,-s*.48)
  piece(s*.91,1.44,.57,.34,.25,.07,0xfff6ba,s*.65)
  piece(s*.91,1.44,.37,.34,.25,.07,0xfff6ba,s*.65)
 }
 return group
}
const closets=[0,1,2,3].map(outfit)
function wear(n){
 costume=n;for(const x of closets)hero.remove(x)
 if(n)hero.add(closets[n])
}
const orchard=new T.Group();scene.add(orchard)
let oldRank=-1,oldRoom=-1
function fx_batch(parent,geo,data,lit=false){
 const m=new T.InstancedMesh(geo,lit?new T.MeshBasicMaterial():new T.MeshLambertMaterial(),data.length)
 const o=new T.Object3D()
 data.forEach(([x,y,z,a,b,c,col,rot=0],i)=>{
  o.position.set(x,y,z);o.scale.set(a,b,c);o.rotation.z=rot;o.updateMatrix()
  m.setMatrixAt(i,o.matrix);m.setColorAt(i,new T.Color(col))
 })
 parent.add(m);return m
}
const leafGeo=new T.IcosahedronGeometry(1,0)
function refreshGrove(){
 $('leafBtn').hidden=!entered
 const level=rank(),here=portals.indexOf(idx)
 $('leafTag').textContent=ready(here)?'보물 발견':complete()&&!endingSeen?'엔딩 보기':'루미'
 $('leafBtn').classList.toggle('glint',ready(here)||complete()&&!endingSeen)
 if(oldRank===level&&oldRoom===idx)return
 oldRank=level;oldRoom=idx
 for(const m of orchard.children){m.dispose();m.material.dispose()}
 orchard.clear();orchard.scale.set(space,1,space)
 if(!level)return
 let buds=[],light=[]
 const hall=!!doors[idx]||idx===59||idx===54
 const span=hall?w:7
 for(let t=-span+.65;t<span;t+=1.55)for(let s of [-1,1]){
  let x=hall?t:s*(idx?w-.38:4.3),z=hall?s*5.55:t
  let y=idx?4.42:3.83+.48*Math.sin(t)
  for(let j=0;j<level+1;j++)buds.push([x+.21*Math.cos(2*j),y-.2*j,z+.2*Math.sin(j),.37,.22,.32,[0x296941,0x73b644,0x399965,0x87ba4d,0x418f61][j],s*.6])
  if(level>=2)for(let k=0;k<5;k++)buds.push([x+.14*Math.cos(k*1.257),y-.5+.14*Math.sin(k*1.257),z+.31,.11,.12,.09,s>0?0xff95ab:0xffdb64])
  if(level>=3)light.push([x*.83,y-1.22,z*.82,.064,.105,.064,0xffe279])
  if(level===4)light.push([x*.74,1.6+Math.sin(t),z*.72,.05,.09,.05,0x9affeb])
 }
 fx_batch(orchard,leafGeo,buds)
 if(light.length)fx_batch(orchard,leafGeo,light,true)
}
const fx_grove=new T.Scene(),fx_eye=new T.PerspectiveCamera(40,1.2,.1,65)
fx_grove.background=new T.Color(0x0c2034);fx_grove.fog=new T.FogExp2(0x102d3c,.058)
const fx_rim=new T.DirectionalLight(0xffefbe,2.2);fx_rim.position.set(4,8,6)
fx_grove.add(fx_rim,new T.HemisphereLight(0xfff8ed,0xa6becc,1.7))
function fx_solid(parent,geo,x,y,z,a,b,c,color,bright=false){
 let mesh=new T.Mesh(geo,bright?new T.MeshBasicMaterial({color}):new T.MeshLambertMaterial({color}))
 mesh.position.set(x,y,z);mesh.scale.set(a,b,c);parent.add(mesh);return mesh
}
const fx_disk=new T.CylinderGeometry(1,1,1,36),fx_orb=new T.SphereGeometry(1,20,14)
fx_solid(fx_grove,fx_disk,0,-.55,0,16,1,16,0x164233)
fx_solid(fx_grove,fx_disk,0,-.12,0,5.1,.22,4.1,0xd5ad51)
fx_solid(fx_grove,fx_disk,0,0,0,5,.08,4,0x286553)
const fx_tree=new T.Group(),fx_cast=new T.Group(),pixie=new T.Group(),fx_chest=new T.Group(),fx_lid=new T.Group()
fx_grove.add(fx_tree,fx_cast,pixie,fx_chest);fx_chest.add(fx_lid);fx_tree.position.z=-4.4
const stepTop=fx_solid(fx_grove,fx_disk,0,1.72,-1.36,3.92,.16,1.04,0xd3ad59)
const stepBase=fx_solid(fx_grove,fx_disk,0,.85,-1.36,3.89,1.7,1,0x164238)
let fx_seed=3308
function fx_rnd(){fx_seed=fx_seed*16807%2147483647;return fx_seed/2147483647}
{
 let wood=[],leaves=[],flecks=[]
 for(let i=0;i<34;i++){
  let x=(i%2?1:-1)*(4.6+fx_rnd()*10),z=2-fx_rnd()*18
  wood.push([x,3,z,.5,10,.58,0x493126,fx_rnd()*.3-.15])
  for(let k=0;k<6;k++)leaves.push([x+fx_rnd()*3-1.5,k<2?.25:4+fx_rnd()*4,z,1.8,1.25,1.6,[0x176448,0x194a46,0x488646][k%3]])
 }
 for(let i=0;i<300;i++){let a=.012+fx_rnd()*.044;flecks.push([fx_rnd()*20-10,fx_rnd()*10,-fx_rnd()*12,a,a*1.36,a,i%2?0xffdf72:0x9df4e6])}
 fx_batch(fx_grove,cube,wood);fx_batch(fx_grove,leafGeo,leaves);fx_batch(fx_grove,leafGeo,flecks,true)
 let crown=[],trunk=[[0,1.85,0,1.18,4.1,1.05,0x71422d]]
 for(let j=0;j<9;j++){
  let x=(j-4)*.83,y=5.1-Math.abs(x)*.48
  trunk.push([x/2,2.7,0,.35,Math.hypot(x,y-1.7),.36,0x915239,-Math.atan2(x,y-1.7)])
  for(let k=0;k<7;k++)crown.push([x+fx_rnd()-.5,y+fx_rnd(),fx_rnd()*2-1,1.1,.92,1,[0x306455,0x92bf45,0x479e65,0x80b14b][k%4]])
 }
 fx_batch(fx_tree,cube,trunk);fx_batch(fx_tree,leafGeo,crown)
}
const fx_pole=fx_solid(fx_grove,original,0,5.4,-2.1,1.1,1.1,1.1,0xffdd6b,true)
const fx_moon=fx_solid(fx_grove,fx_orb,0,6.3,-11,2.4,2.4,2.4,0xffebae,true)
const fx_petals=[]
for(let s of [-1,1]){
 const wing=fx_solid(pixie,leafGeo,s*.81,.22,-.12,.72,.25,.12,0x81ffdf,true);wing.rotation.z=s*.6;fx_petals.push(wing)
 fx_solid(pixie,leafGeo,s*.25,.84,0,.48,.19,.18,0x8eee89).rotation.z=s*.65
 fx_solid(pixie,fx_orb,s*.21,.08,.565,.065,.112,.055,0xffedac,true)
 fx_solid(pixie,fx_orb,s*.34,-.065,.51,.079,.04,.05,0xff9569,true)
}
fx_solid(pixie,fx_orb,0,0,0,.72,.68,.54,0xffc74e)
fx_solid(pixie,fx_orb,0,0,.29,.568,.46,.3,0x153f37)
fx_solid(pixie,leafGeo,0,-.72,0,.33,.32,.29,0x79e5ae)
fx_lid.position.set(0,.81,-.52)
fx_solid(fx_chest,cube,0,.43,0,1.84,.79,1.07,0x9b4825)
fx_solid(fx_lid,cube,0,.18,.52,1.87,.39,1.12,0xbc6433)
for(let s of [-1,1]){
 fx_solid(fx_chest,cube,s*.71,.42,0,.14,.8,1.1,0xffc944)
 fx_solid(fx_lid,cube,s*.71,.18,.52,.14,.42,1.15,0xffc944)
}
fx_solid(fx_chest,cube,0,.73,.57,.34,.34,.08,0xffe275).rotation.z=.785
const stars33=fx_batch(fx_grove,leafGeo,Array.from({length:33},()=>[0,0,0,1,1,1,0xffdc73]),true)
stars33.frustumCulled=false
const fx_spin=new T.Object3D()
const fx_prize=fx_solid(fx_grove,original,0,1,0,.6,.6,.6,0xffeb73,true)
function fx_lineUp(){
 for(const child of fx_cast.children)if(child.isInstancedMesh)child.dispose()
 fx_cast.clear()
 let me=hero.clone();me.visible=true
 const group=[me,...Array.from(pals.values(),v=>{const model=v.mesh.clone();if(v.gear){const acc=closets[v.dress].clone();model.add(acc)}return model})]
 group.forEach((m,j)=>{
  fx_cast.add(m)
  const back=j>=5,count=back?group.length-5:Math.min(5,group.length)
  const x=((j%5)-(count-1)/2)*(group.length>3?1.52:1.85)
  m.position.set(x,back?1.8:.07,back?-1.25:.6)
  m.rotation.set(0,Math.PI-x*.055,fx_pose===1?(j%2?.12:-.12):0)
 })
 for(let arm of arms)me.children[hero.children.indexOf(arm)].rotation.set(0,0,fx_pose?Math.sign(arm.position.x)*1.95:0)
 for(let leg of legs)me.children[hero.children.indexOf(leg)].rotation.set(0,0,0)
}
function paintScene(t){
 const photo=fx_mode==='photo',end=fx_mode==='end',box=fx_mode==='fx_chest',f=fx_mode==='friend'
 const calm=matchMedia('(prefers-reduced-motion: reduce)').matches
 if(calm)t=8
 let open=fx_award?Math.min(1,t*1.6):0,growth=end?Math.min(1,.04+t*t*.048):.77
 stepTop.visible=stepBase.visible=photo&&fx_cast.children.length>5
 fx_grove.fog.density=photo?.023:end?.039:.058
 fx_grove.background.set(box?0x231538:0x0c2034);fx_rim.color.set(box?0xffc5ff:0xffefbe)
 fx_tree.scale.setScalar(growth);fx_pole.position.y=5.48*growth;fx_pole.rotation.y=Math.sin(t)*.55
 fx_pole.visible=!box&&!f&&(!end||t>4.2);fx_cast.visible=photo||fx_mode==='closet'
 pixie.visible=f||box;pixie.position.set(box?-1.45:0,(box?2.26:1.61)+.12*Math.sin(t*2.4),0)
 pixie.scale.setScalar(box?.54:1);fx_petals.forEach(v=>v.scale.x=.63+.16*Math.sin(t*7))
 fx_chest.visible=box;fx_lid.rotation.x=-open*1.85;fx_prize.visible=box&&!!fx_award
 fx_prize.position.y=1.1+open*.88;fx_prize.rotation.y=t*2.4
 const speed=end?Math.min(1,t/5):1
 for(let i=0;i<33;i++){
  let angle=i*2.4+t*(end?1.7:.35),radius=end?(.45+3.9*(1-speed)+2.9*speed*(1-i/33)):2.5+i%4
  fx_spin.position.set(Math.cos(angle)*radius,end?.22+(i/33)*5.4*speed:1+i%7*.5+.3*Math.sin(angle),Math.sin(angle)*radius-2.1)
  fx_spin.scale.setScalar(end?.082:.04);fx_spin.updateMatrix();stars33.setMatrixAt(i,fx_spin.matrix)
 }
 stars33.instanceMatrix.needsUpdate=true
 const lensRatio=cv.width/cv.height,crop=Math.min(cv.width,cv.height*1.2)
 fx_eye.aspect=lensRatio;fx_eye.fov=2*Math.atan(Math.tan(Math.PI/9)*cv.height*1.2/crop)*180/Math.PI;fx_eye.updateProjectionMatrix()
 const far=photo?Math.max(5.7,Math.min(5,fx_cast.children.length)*2.14+2.25):end?12.8-1.8*speed:box?5.1:f?4.8:4.45
 fx_eye.position.set(end?2.5*Math.sin(t*.55)*(1-speed):0,photo?2.9:end?2.3:1.9,far)
 fx_eye.lookAt(0,photo?fx_cast.children.length>5?2.05:1.43:end?2.94:f?1.69:1.2,end?-2:0)
 r.render(fx_grove,fx_eye)
 ink2.drawImage(cv,(cv.width-crop)/2,(cv.height-crop/1.2)/2,crop,crop/1.2,0,0,720,600)
 const gradient=ink2.createLinearGradient(0,450,0,600)
 gradient.addColorStop(0,'#00102a00');gradient.addColorStop(1,'#001b19de')
 ink2.fillStyle=gradient;ink2.fillRect(0,450,720,150)
 ink2.strokeStyle='#ffd987';ink2.lineWidth=2;ink2.strokeRect(13,13,694,574)
 for(let x of [17,703])for(let y of [17,583])rose(ink2,x,y,15)
 ink2.fillStyle='#fff1bd';ink2.textAlign='center';ink2.font='bold 26px serif'
 ink2.fillText(photo?'제33회 한일 늘푸름제   ✦   '+names[idx]:end?(t<4?'서른세 개의 별이 모여':'북극성이 다시 빛나는 밤'):box?'달빛 나무의 보물':f?'숲의 정령  ·  루미':'별빛 의상실',360,558,650)
}
let fx_lastDraw=-100
function animateGlade(now){
 if(!fx_glade.open||fx_freeze)return
 const t=(now-startedAt)/1000
 if(now-fx_lastDraw>41){paintScene(t);fx_lastDraw=now}
 if(fx_mode==='end'&&t>4.7)$('gladeTitle').textContent='우리가 다시 밝힌 숲'
 fx_animId=requestAnimationFrame(animateGlade)
}
function fx_panel(which,title,words){
 fx_glade.classList.remove('planning');$('snapshot').alt='한일 늘푸름제 숲속 기념사진'
 clear();cancelAnimationFrame(fx_animId)
 fx_mode=which;startedAt=performance.now();fx_freeze=false;fx_award=0
 $('snapshot').hidden=true;$('snapshot').removeAttribute('src');fx_stage.hidden=false
 $('gladeTitle').textContent=title;$('gladeCopy').textContent=words
 $('gladeLine').textContent=greens[rank()]+'　★ '+got.size+'　◆ '+seals.size
 fx_options.replaceChildren()
 if(!fx_glade.open)fx_glade.showModal()
 fx_glade.scrollTop=0;paintScene(0);fx_animId=requestAnimationFrame(animateGlade)
}
function fx_action(label,fn,cls=''){
 const b=button(label,fn);b.className=cls;fx_options.append(b);return b
}
function shut(){
 cancelAnimationFrame(fx_animId);fx_glade.close();clear();refreshGrove()
}
$('leaveGlade').onclick=shut
fx_glade.oncancel=e=>{e.preventDefault();shut()}
$('leafBtn').onclick=()=>complete()&&!endingSeen?finale():meet()
function meet(){
 const here=portals.indexOf(idx),n=thresholds[rank()+1]
 let target=portals.findIndex((v,i)=>!(loot&(1<<i)))
 let line=ready(here)?'쉿! 방금 모은 빛이 나무껍질 사이로 새어 나와. 문을 열어 볼까?':here>=0&&!got.has(idx)?'이곳의 금빛 별을 먼저 모아 줘. 그러면 숨은 문이 열릴 거야.':target<0?'세 상자를 모두 열었네! 오늘은 어떤 모습으로 사진을 남길까?':['책등마다 숲의 이야기가 잠든 1층으로 가 봐.','3층 가온에서 조용히 공부하는 곳을 찾아봐.','5층에서 직접 무언가를 만드는 공방을 찾아봐.'][target]
 fx_panel('friend','안녕, '+person()+'!',line+'\n'+(n?'별빛 '+(n-got.size)+'개를 더 모으면 ‘'+greens[rank()+1]+'’이 열려.':'모든 별빛이 숲으로 돌아왔어.'))
 if(ready(here))fx_action('숨은 문 열기　→',()=>treasure(here),'gold')
 else if(target>=0&&target!==here)fx_action(warps<WARP_MAX?'보물 단서 따라가기 → (지름길 '+(WARP_MAX-warps)+'번 남음)':'💡 보물 단서 힌트 듣기',()=>{if(warps<WARP_MAX){shut();guidedGo(portals[target])}else{$('gladeCopy').textContent='💡 '+wayHint(portals[target])+'\n지름길은 다 썼어. 이제 직접 걸어가 보자! 그곳의 금빛 별을 모은 뒤 나를 불러 줘.';fx_glade.scrollTop=0}},'gold')
 if(complete())fx_action('북극성 엔딩 보기',finale,'gold')
 fx_action(storyLabel(),showScript,'wide')
 fx_action('숲은 어떻게 변해?',()=>{
  $('gladeTitle').textContent='루미가 들려주는 숲 이야기'
  $('gladeCopy').textContent='별빛 5개면 새싹이 돋고 12개면 꽃이 펴. 22개부터 반딧불이 몰려오고, 33개를 모으면 푸른 빛이 춤춰! 도장 8개도 함께 모아 북극성을 깨워 줘.'
  fx_glade.scrollTop=0
 },'wide')
 fx_action('의상실  '+gifts.filter((_,i)=>loot&(1<<i)).length+'/3',wardrobe)
 fx_action('친구 포토존',photoZone)
 fx_action('다음 별빛과 도장 찾기',()=>{shut();openBook()},'wide')
 fx_action('💡 다음 목표 힌트',()=>{const n=[...Array(33).keys(),...stamps].find(k=>!solved(k));$('gladeCopy').textContent=n===undefined?'모든 빛을 모았어! 북극성 엔딩을 보러 가자.':'💡 '+wayHint(starRoom(n));fx_glade.scrollTop=0},'wide')
}
function treasure(i){
 if(i<0||!ready(i)||idx!==portals[i])return
 fx_panel('fx_chest','달빛 나무 아래','나무 그늘에 금빛 자물쇠가 반짝여요. 이곳의 별빛이 열쇠예요.')
 fx_action('보물상자 열기',()=>{
  if(!ready(i))return
  loot|=1<<i;wear(i+1);save();bell();fx_award=i+1;startedAt=performance.now()
  $('gladeTitle').textContent=gifts[i]+' 획득!'
  $('gladeCopy').textContent='새 보물을 착용했어요. 루미의 의상실에서 언제든 바꿀 수 있어요.'
  fx_options.replaceChildren();fx_action('입어 보기',wardrobe);fx_action('기념사진 찍기',photoZone)
 },'gold')
 fx_action('루미에게 돌아가기',meet,'wide')
}
function wardrobe(){
 fx_pose=0;fx_lineUp()
 fx_panel('closet',costume?gifts[costume-1]:'탐험가의 옷장','보물을 골라 착용하세요. 잠긴 보물은 해당 장소에서 별을 모은 뒤 루미를 불러 보세요.')
 ;['기본 모험복',...gifts].forEach((v,i)=>{
  let locked=i&&!(loot&(1<<(i-1)))
  fx_action(locked?v+'\n'+names[portals[i-1]]:(i===costume?'✓ ':'')+v,()=>{wear(i);save();wardrobe()},i===costume?'worn':'').disabled=!!locked
 })
 fx_action('루미에게',meet);fx_action('친구 포토존',photoZone)
}
function photoZone(){
 fx_pose=0;fx_lineUp()
 fx_panel('photo','별빛 아래, 우리 '+fx_cast.children.length+'명','같은 모임·장소의 아바타가 함께 서요. 친구가 도착하면 다시 모아 주세요. 사진은 기기에만 저장돼요.')
 fx_action('사진 찍기',()=>{
  paintScene(1);fx_freeze=true
  const img=$('snapshot');img.src=fx_stage.toDataURL('image/png');img.hidden=false;fx_stage.hidden=true
  fx_options.replaceChildren()
  const file=document.createElement('a');file.className='gold';file.href=img.src;file.download='Hanil33-Friends.png';file.textContent='기념사진 저장 ↓';fx_options.append(file)
  $('gladeCopy').textContent='저장이 안 되면 사진을 길게 눌러 주세요.'
  fx_action('다시 찍기',photoZone);fx_action('루미에게',meet)
 },'gold')
 fx_action('포즈 바꾸기',()=>{fx_pose=1-fx_pose;fx_lineUp();$('gladeTitle').textContent='별빛 아래, 우리 '+fx_cast.children.length+'명'})
 fx_action('친구 다시 모으기',photoZone)
 fx_action('루미에게',meet,'wide')
}
function finale(){
 if(!complete())return
 endingSeen=true;save();bell()
 fx_panel('end','별빛 33개와 여덟 개의 도장',person()+'님이 걸어온 길을 따라 잠들었던 나무가 눈을 떠요. 이제 다음 탐험가에게 길을 비춰 주세요.'+(doneAt?'\n완료 시각 '+doneAt:'')+'\n\n'+giftNote)
 fx_action('탐험가 인증서 저장하기',()=>{shut();certificate()},'gold')
 fx_action('다시 보기',finale);fx_action('기념사진',photoZone)
}
