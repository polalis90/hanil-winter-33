"""7차: 1·2학년 반별 부스 꾸미기와 앉기.
간판·복도 명패, 카페·시설 부스의 책상 정리, 가운데 통로로 앞뒤 이동과 나가기, 부스 대사,
의자·소파·극장 좌석에 앉고 일어서기를 검사한다."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import os
root=Path(__file__).resolve().parents[1]
GAME=(root/os.environ.get('GAME','dist/index.html')).resolve().as_uri()
with sync_playwright() as q:
 b=q.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
 t=b.new_page(viewport={'width':390,'height':780},has_touch=True);errors=[];t.on('pageerror',lambda e:errors.append(str(e)));t.set_default_timeout(60000)
 t.goto(GAME);t.tap('#play');t.tap('#enter')
 res=t.evaluate("""()=>{window.requestAnimationFrame=()=>{};r.render=()=>{};const out={}
  const ids=Object.keys(booths).map(Number)
  stamps.forEach(k=>seals.add(k));for(const i of ids){build(i)
   const signs=world.children.filter(m=>!m.isInstancedMesh&&m.material.map&&m.material.transparent).length
   const desks=walls.filter(([u,v,l,m])=>Math.abs(l-(1+.29))<.02&&Math.abs(m-(.75+.29))<.02).length
   // 사람(선생님 등)은 비키고, 가운데 통로로 앞까지 걸어가고, 돌아와 뒤쪽 출구로 나간다
   crowd.clear();crowdSpots.length=0;p.set(0,0,4);yaw=0;keys={ArrowUp:true};for(let k=0;k<200&&p.z>-5.2;k++)frame(last+40);const front=p.z
   keys={ArrowDown:true};for(let k=0;k<300&&idx===i;k++)frame(last+40);keys={}
   const left=idx!==i
   build(i);const talk=npcLines('student',0).some(l=>boothTalk[i].includes(l))
   out[i]={signs,desks,front:+front.toFixed(2),left,talk,open:!!booths[i].open}}
  const plaques={};for(const c of [12,18]){build(c);plaques[c]=world.children.filter(m=>!m.isInstancedMesh&&m.material.map&&m.material.transparent).length}
  return {out,plaques,ids}}""")
 out=res['out']
 assert sorted(res['ids'])==[13,47,48,49,50,51,52,53,64,65,66,67,68,69,70,71],res['ids']
 for i,v in out.items():
  assert v['signs']>=2,(i,v)                       # 큰 간판 + 벽 안내판
  assert v['front']<-5.1 and v['left'],(i,v)       # 통로가 막히지 않는다
  assert v['talk'],(i,v)
  assert (v['desks']==0)==v['open'],(i,v)          # 열린 부스만 책상을 치운다
 assert res['plaques']['12']>=8 and res['plaques']['18']>=8,res['plaques']
 sit=t.evaluate("""()=>{const out={}
  // [장소, 서 있을 곳] : 카페 의자(2-8), 교실 책상 의자(3-1), 학생 쉼터 소파(3학년 복도), 영화관 좌석(2-3), 노래방 소파(1-2)
  for(const [i,x,z] of [[71,1.9,.5],[55,1.6,5.3],[59,-5.3,4.9],[66,1.5,.3],[47,4.6,.8]]){build(i);crowd.clear();crowdSpots.length=0;p.set(x,0,z);frame(last+40)
   const label=$('jump').textContent;jump();const seated=!!sitAt,y=p.y,label2=(frame(last+40),$('jump').textContent)
   keys={ArrowLeft:true};frame(last+40);keys={};const stood=!sitAt&&Math.hypot(p.x-x,p.z-z)<.5
   out[i]={label,seated,label2,stood,y:+y.toFixed(2),seats:seatSpots.length}}
  build(10);p.set(0,0,1.5);frame(last+40);out.corridor=$('jump').textContent
  return out}""")
 for i,v in sit.items():
  if i=='corridor':assert v=='점프',sit;continue
  assert '앉기' in v['label'] and v['seated'] and v['label2']=='일어서기' and v['stood'],(i,v)
 # 간호실습실 복도: 세 실습실 문이 계단(z<-4.24)과 떨어져 있고 모두 걸어 들어간다
 labs=t.evaluate("""()=>{const out=[];for(const z of labDoors){build(5);crowd.clear();crowdSpots.length=0;p.set(0,0,z);yaw=0;keys={ArrowRight:true};for(let k=0;k<120&&idx===5;k++)frame(last+40);keys={};out.push([z,idx])}return out}""")
 assert [r[1] for r in labs]==[6,7,8] and all(z-1.22>-4.24+.8 for z,_ in labs),labs
 assert not errors,errors
 print('sit ok',sit)
 print('booths ok',{i:(v['signs'],v['desks']) for i,v in out.items()},res['plaques'])
