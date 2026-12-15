// 7차: 처음 온 탐험가를 위한 따라하기 안내, 창밖 하늘의 시간 변화, 효과음, 진행 축하 알림.
// 저장 키(hanil33-main-v1)는 건드리지 않고, 안내를 마쳤는지만 따로 기억한다.

// ── 효과음: 배경음악 음량을 함께 따른다(음량 0이면 조용) ──
let noiseBuf,stepK=0
function sfx(kind){
 try{
  if(!audioCtx||audioCtx.state!=='running'||!volume)return
  const ctx=audioCtx,t0=ctx.currentTime,level=Math.min(1.6,volume/32)
  const out=ctx.createGain();out.gain.value=level;out.connect(ctx.destination)
  const tone=(f,at,len,peak,type='sine',to)=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.setValueAtTime(f,t0+at);if(to)o.frequency.exponentialRampToValueAtTime(to,t0+at+len);g.gain.setValueAtTime(.0001,t0+at);g.gain.exponentialRampToValueAtTime(peak,t0+at+.012);g.gain.exponentialRampToValueAtTime(.0001,t0+at+len);o.connect(g);g.connect(out);o.start(t0+at);o.stop(t0+at+len+.02)}
  const hiss=(at,len,peak,f,to,q=1.2)=>{if(!noiseBuf){noiseBuf=ctx.createBuffer(1,ctx.sampleRate*.4|0,ctx.sampleRate);const a=noiseBuf.getChannelData(0);for(let k=0;k<a.length;k++)a[k]=Math.random()*2-1}
   const s=ctx.createBufferSource(),fl=ctx.createBiquadFilter(),g=ctx.createGain();s.buffer=noiseBuf;fl.type='bandpass';fl.Q.value=q;fl.frequency.setValueAtTime(f,t0+at);if(to)fl.frequency.exponentialRampToValueAtTime(to,t0+at+len)
   g.gain.setValueAtTime(.0001,t0+at);g.gain.exponentialRampToValueAtTime(peak,t0+at+.01);g.gain.exponentialRampToValueAtTime(.0001,t0+at+len);s.connect(fl);fl.connect(g);g.connect(out);s.start(t0+at);s.stop(t0+at+len+.02)}
  if(kind==='step')hiss(0,.07,idx?.05:.035,idx?1500+Math.random()*500:650+Math.random()*200,0,idx?2.5:1)
  else if(kind==='stamp'){tone(150,0,.22,.11,'sine',55);hiss(0,.14,.09,420,160,.7);tone(988,.2,.3,.03,'triangle');tone(1318,.3,.42,.025,'triangle')}
  else if(kind==='jump')tone(330,0,.18,.05,'sine',720)
  else if(kind==='door'){hiss(0,.38,.05,350,1600,.8);tone(784,.16,.32,.025,'triangle');tone(1046,.26,.4,.02,'triangle')}
  else if(kind==='star')[1046,1318,1568,2093].forEach((f,k)=>tone(f,k*.07,.45,.05,'triangle'))
  else if(kind==='wrong'){tone(330,0,.16,.045,'square');tone(247,.15,.26,.04,'square')}
  else if(kind==='talk')for(let k=0;k<3;k++)tone(560+Math.random()*380,k*.065,.06,.018,'sine')
  else if(kind==='cheer'){[523,659,784,1046].forEach((f,k)=>tone(f,k*.11,.5,.05,'triangle'));tone(1568,.48,.8,.03,'sine')}
  else if(kind==='coach')tone(880,0,.12,.03,'sine',1320)
 }catch{}
}

// ── 창밖 하늘: 6분마다 낮 → 노을 → 저녁 → 새벽 → 낮. 모두 낮에서 시작한다 ──
const skyKeys=[[0,0xb4d5e6],[.46,0xb4d5e6],[.55,0xf7d9a0],[.62,0xf2a27c],[.7,0x7f78b3],[.78,0x22325c],[.88,0x22325c],[.95,0xf1c3a8],[1,0xb4d5e6]]
const skyStart=performance.now(),skyA=new T.Color(),skyB=new T.Color(),skyPeriod=360000
function skyPhase(now=performance.now()){return((now-skyStart)%skyPeriod)/skyPeriod}
function skyNow(now){const f=skyPhase(now);let k=1;while(skyKeys[k][0]<f)k++
 const [f0,c0]=skyKeys[k-1],[f1,c1]=skyKeys[k];return skyA.setHex(c0).lerp(skyB.setHex(c1),(f-f0)/Math.max(.001,f1-f0)).getHex()}
function nightness(f=skyPhase()){return f<.66||f>.95?0:f<.76?(f-.66)/.1:f<.89?1:(.95-f)/.06}
const skyStars=(()=>{const n=320,a=new Float32Array(n*3);for(let k=0;k<n;k++){const th=Math.random()*Math.PI*2,ph=Math.random()*1.25,r=120;a[k*3]=r*Math.cos(th)*Math.sin(ph);a[k*3+1]=r*Math.cos(ph)-12;a[k*3+2]=r*Math.sin(th)*Math.sin(ph)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(a,3))
 const pts=new T.Points(g,new T.PointsMaterial({color:0xfff6d8,size:1.1,sizeAttenuation:true,transparent:true,opacity:0,depthWrite:false,fog:false}));pts.visible=false;pts.renderOrder=-1;scene.add(pts);return pts})()
function skyTick(now){
 if(!idx){skyStars.visible=false;return}
 scene.background.setHex(skyNow(now));const n=nightness(skyPhase(now))
 sun.intensity=1.75-.3*n;outMat.color.setRGB(1-.84*n,1-.8*n,1-.6*n);skyStars.visible=n>.02;skyStars.material.opacity=n*.95;skyStars.position.copy(cam.position)
}

// ── 진행 축하 알림 ──
const toastBox=document.createElement('div');toastBox.id='toast';toastBox.hidden=true;toastBox.setAttribute('aria-live','polite');document.body.append(toastBox)
let toastTimer,lastStars=-1,lastSeals=-1,toastQueue=[]
const cheers={5:'좋은 출발이에요! 숲에 첫 빛이 돌아와요',10:'별빛 10개! 숲이 조금씩 밝아져요',17:'절반을 넘었어요! 북극성이 깜빡여요',25:'거의 다 왔어요! 조금만 더',30:'마지막 3개만 남았어요!'}
function toast(text,big){
 toastQueue.push([text,big])
 if(!toastBox.hidden)return
 const next=()=>{const item=toastQueue.shift();if(!item){toastBox.hidden=true;return}
  toastBox.textContent=item[0];toastBox.className=item[1]?'big':'';toastBox.hidden=false
  toastBox.style.animation='none';void toastBox.offsetWidth;toastBox.style.animation=''
  clearTimeout(toastTimer);toastTimer=setTimeout(next,item[1]?2600:1500)}
 next()
}
function watchProgress(){
 if(lastStars<0){lastStars=got.size;lastSeals=seals.size;return}
 if(got.size>lastStars){const n=got.size;lastStars=n
  if(n<33){toast('★ 별빛 '+n+' / 33');if(cheers[n]){toast('✦ '+cheers[n],true);sfx('cheer')}}}
 else if(got.size<lastStars)lastStars=got.size
 if(seals.size>lastSeals){lastSeals=seals.size;if(seals.size<8)toast('◆ 수정 도장 '+seals.size+' / 8')}
 else if(seals.size<lastSeals)lastSeals=seals.size
}

// ── 처음 온 탐험가 따라하기(4단계) ──
const coachBox=document.createElement('div');coachBox.id='coach';coachBox.hidden=true
coachBox.innerHTML='<small id=coachStep></small><p id=coachText></p><div><button id=coachOk hidden>알겠어요!</button><button id=coachSkip>건너뛰기</button></div>'
document.body.append(coachBox)
const coachSteps=[
 {text:'⬆ 아래 방향키를 길게 눌러<br>앞으로 걸어 보세요',glow:'#arrows button'},
 {text:'👆 화면을 손가락으로 좌우로 끌어<br>주변을 둘러보세요<br><span>‘정면’을 누르면 앞을 다시 봐요</span>',glow:'#reset'},
 {text:'🗺 위쪽 ‘지도’를 누르면<br>가고 싶은 장소로 바로 이동해요',glow:'#menu'},
 {text:'★ 반짝이는 별빛에 가까이 가면 모아져요<br>🌿 루미를 누르면 보물과 사진!<br><span>별빛 33개를 모아 북극성을 깨워 주세요</span>',glow:'#leafBtn',ok:true}]
let coach=-1,coachFrom=null,coachYaw=0,coachTurn=0,coachMap=false
function coachDone(){try{return localStorage.getItem('hanil33-coach')==='done'}catch{return true}}
function coachGlowOn(sel){for(const e of document.querySelectorAll('.coachGlow'))e.classList.remove('coachGlow');if(sel)for(const e of document.querySelectorAll(sel))e.classList.add('coachGlow')}
function coachShow(k){
 coach=k;const s=coachSteps[k];sfx('coach')
 $('coachStep').textContent='처음 왔다면 · '+(k+1)+' / '+coachSteps.length;$('coachText').innerHTML=s.text
 $('coachOk').hidden=!s.ok;$('coachSkip').textContent=s.ok?'닫기':'건너뛰기'
 coachFrom=[p.x,p.z,idx];coachYaw=yaw;coachTurn=0;coachMap=false;coachGlowOn(s.glow);coachBox.hidden=false
}
function coachEnd(){coach=-1;coachBox.hidden=true;coachGlowOn();try{localStorage.setItem('hanil33-coach','done')}catch{}}
function startCoach(){coachShow(0)}
$('coachSkip').onclick=coachEnd;$('coachOk').onclick=coachEnd
function coachTick(){
 if(coach<0)return
 const blocked=modal.open||$('task').open||guide.open||book.open||fx_glade.open||!$('cover').hidden
 coachBox.style.visibility=blocked?'hidden':''
 if(coach===0){if(coachFrom[2]!==idx)coachFrom=[p.x,p.z,idx];if(Math.hypot(p.x-coachFrom[0],p.z-coachFrom[1])>2.4)coachShow(1)}
 else if(coach===1){coachTurn+=Math.abs(yaw-coachYaw);coachYaw=yaw;if(coachTurn>.9)coachShow(2)}
 else if(coach===2){if(modal.open)coachMap=true;else if(coachMap)coachShow(3)}
}
document.getElementById('coachAgain')?.addEventListener('click',()=>{modal.close();startCoach()})

let coachChecked=false
setInterval(()=>{
 if(!entered||!lobby.hidden)return
 if(!coachChecked&&$('cover').hidden&&!guide.open&&!$('resumeBox')?.open){coachChecked=true;if(!coachDone()&&got.size===0&&seals.size===0)startCoach()}
 coachTick();watchProgress()
},150)

// ── 의자·소파·극장 좌석에 앉기: 가까이 가면 '점프' 버튼이 '앉기'로 바뀐다 ──
let seatSpots=[],sitAt=null,jumpLabel=''
function seatSpot(x,z,y,rot){seatSpots.push([x,z,y,rot])}
function nearSeat(){
 if(sitAt||h)return null;let best=null,bd=1.55
 for(const s of seatSpots){const d=Math.hypot(s[0]-p.x,s[1]-p.z);if(d>=bd)continue
  if(crowd.children.some(m=>m.userData.still&&Math.hypot(m.userData.x-s[0],m.userData.z-s[1])<.45))continue
  bd=d;best=s}
 return best}
// 의자를 화면에서 직접 눌러도 앉는다(가까운 의자만)
function seatTap(e){
 if(!seatSpots.length||h)return false
 const box=cv.getBoundingClientRect(),v=new T.Vector3();let best=null,bd=40
 for(const s of seatSpots){if(Math.hypot(s[0]-p.x,s[1]-p.z)>4.2)continue
  if(crowd.children.some(m=>m.userData.still&&Math.hypot(m.userData.x-s[0],m.userData.z-s[1])<.45))continue
  v.set(s[0]*space,s[2],s[1]*space).project(cam);if(v.z<-1||v.z>1)continue
  const d=Math.hypot(e.clientX-box.left-(v.x+1)*box.width/2,e.clientY-box.top-(1-v.y)*box.height/2);if(d<bd){bd=d;best=s}}
 if(!best)return false
 if(sitAt)standUp();sitDown(best);return true
}
function sitDown(s){sitAt=[...s,p.x,p.z];sfx('coach');keys={};jx=jz=0}
function standUp(){if(!sitAt)return;p.x=sitAt[4];p.z=sitAt[5];sitAt=null;legs.forEach(v=>{v.position.y=.28;v.position.z=0})}
function sitTick(){
 if(sitAt){p.x=sitAt[0];p.z=sitAt[1];p.y=sitAt[2]-.5;hero.rotation.y=sitAt[3];shadow.position.set(p.x*space,.055,p.z*space)
  legs.forEach((v,i)=>{v.rotation.x=Math.PI/2;v.position.y=.5;v.position.z=-.25;arms[i].rotation.x=-.45})}
 const want=sitAt?'일어서기':nearSeat()?'앉기':'점프'
 if(want!==jumpLabel){jumpLabel=want;const b=$('jump');b.textContent=want==='앉기'?'💺 앉기':want;b.classList.toggle('seat',want!=='점프');b.classList.toggle('near',want==='앉기')
  if(want==='앉기'&&!$('hint').dataset.seat){$('hint').dataset.seat=$('hint').textContent;$('hint').textContent='💺 의자 근처예요! 앉기 버튼이나 의자를 눌러 앉아요'}
  else if(want!=='앉기'&&$('hint').dataset.seat!==undefined){delete $('hint').dataset.seat;update()}}
}
