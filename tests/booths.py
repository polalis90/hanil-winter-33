"""7차: 1·2학년 반별 부스 꾸미기.
간판·복도 명패, 열린 부스의 책상 정리, 가운데 통로로 앞뒤 이동과 나가기, 부스 대사를 검사한다."""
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
  for(const i of ids){build(i)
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
 assert not errors,errors
 print('booths ok',{i:(v['signs'],v['desks']) for i,v in out.items()},res['plaques'])
