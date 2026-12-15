from playwright.sync_api import sync_playwright
from pathlib import Path
import os
root=Path(__file__).resolve().parents[1]
with sync_playwright() as q:
 b=q.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
 t=b.new_page(viewport={'width':390,'height':780},has_touch=True)
 errors=[]
 t.on('pageerror',lambda e:errors.append(str(e)))
 t.goto((root/os.environ.get('GAME','dist/index.html')).resolve().as_uri())
 t.set_default_timeout(55000)
 t.tap('#play');t.tap('#enter')
 t.evaluate("$('coach').hidden=true")
 res={}
 # 잔디광장에서 별관 문으로 걸어 들어간다
 for room,z in [(79,-6.4),(81,-1.8),(80,4.2)]:
  t.evaluate(f'build(0);crowd.clear();crowdSpots.length=0;p.set(22,0,{z});yaw=-Math.PI/2;keys={{ArrowUp:true}}')
  hint='';top=0
  for _ in range(80):
   t.wait_for_timeout(60)
   if t.evaluate('idx')==room:break
   top=max(top,t.evaluate('p.y'))
   if t.evaluate('p.x')>26.7:hint=hint or t.evaluate("$('hint').textContent")
  t.evaluate('keys={}')
  assert t.evaluate('idx')==room,(room,t.evaluate('[idx,p.x,p.z]'))
  assert '→' in hint,(room,hint)
  # 대강당은 급식소 앞 바깥 계단을 올라가야 들어간다
  assert (top>2 if room==81 else top<.1),(room,top)
  info=t.evaluate("({seats:seatSpots.length,npc:crowd.children.length,title:$('room').textContent,exit:!$('exitRoom').hidden})")
  assert info['seats']>0 and info['npc']>=2 and info['exit'],info
  # 빈 의자를 찾아 앉고 일어선다
  sat=t.evaluate("""()=>{for(const s of seatSpots){if(crowd.children.some(m=>m.userData.still&&Math.hypot(m.userData.x-s[0],m.userData.z-s[1])<.45))continue
   p.set(s[0],0,s[1]+(s[3]===0?.7:s[3]===Math.PI?-.7:0)+(Math.abs(s[3])===Math.PI/2?0:0));if(Math.abs(s[3])===Math.PI/2)p.set(s[0]+.8,0,s[1]);if(nearSeat()){jump();return !!sitAt}}return false}""")
  t.wait_for_timeout(150)
  assert sat and t.evaluate("$('jump').textContent")=='일어서기',room
  t.evaluate('jump()');assert t.evaluate('!sitAt')
  # 뒤쪽 문으로 나가면 잔디광장의 같은 문 앞
  t.evaluate('leave()')
  pos=t.evaluate('[idx,p.x,p.z]')
  assert pos[0]==0 and pos[1]>26 and abs(pos[2]-z)<.1,pos
  # 나온 뒤 카메라가 별관 벽 안으로 들어가 화면이 비지 않는다(14차)
  t.wait_for_timeout(250)
  camx=t.evaluate('cam.position.x');assert camx<31.9*t.evaluate('space')-.2,(room,camx)
  t.evaluate('yaw=Math.PI/2+.6');t.wait_for_timeout(150);assert t.evaluate('cam.position.x')<31.9*t.evaluate('space')-.2,room
  res[room]=info
 # 2층 대강당: 무대, 풍선, 교훈 글
 t.evaluate('build(81)')
 bal=t.evaluate('world.children.find(m=>m.isInstancedMesh&&m.geometry.type==="SphereGeometry")?.count||0')
 assert bal>200,bal
 # 무대 앞 계단으로 올라가 무대 위를 걷는다(앞면으로는 못 올라간다)
 t.evaluate('crowd.clear();crowdSpots.length=0;p.set(0,0,-4.5);yaw=0;keys={ArrowUp:true}');t.wait_for_timeout(1500);t.evaluate('keys={}')
 front=t.evaluate('[p.z,ground]');assert front[0]>-6.2 and front[1]==0,front
 ys=[]
 t.evaluate('p.set(7.3,0,-4.6);yaw=0;keys={ArrowUp:true}')
 for _ in range(30):
  t.wait_for_timeout(80);ys.append(t.evaluate('ground'))
  if t.evaluate('p.z')<-7.4:break
 t.evaluate('keys={}')
 assert ys==sorted(ys) and len(set(ys)-{0})>=3 and ys[-1]==0.9,ys
 t.evaluate('keys={ArrowLeft:true}');t.wait_for_timeout(1500);t.evaluate('keys={}')
 on=t.evaluate("[p.x,p.y,ground,$('hint').textContent]");assert on[0]<4 and on[2]==0.9 and '무대 위' in on[3],on
 # 지도 목록과 이동, 저장 후 이어하기
 t.tap('#map') if t.locator('#map').count() else t.evaluate('menu()')
 t.wait_for_selector('#modal[open]')
 assert '별관' in t.evaluate("$('list').textContent")
 assert '별관 2층' in t.evaluate("$('location').textContent")
 t.evaluate("$('modal').close()")
 t.evaluate('save()');t.reload();t.tap('#resume')
 assert t.evaluate('idx')==81
 # 본관 일반 퀴즈·별빛에는 들어가지 않는다
 assert t.evaluate('!quiz.some(q=>q.room>=79)&&!starsQuiz.some(r=>r>=79)&&!stamps.some(r=>r>=79)')
 assert not errors,errors
 print('annex ok',res,bal)
 b.close()
