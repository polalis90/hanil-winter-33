from playwright.sync_api import sync_playwright
from pathlib import Path
import os
root=Path(__file__).resolve().parents[1]
with sync_playwright() as q:
 b=q.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
 t=b.new_page(viewport={'width':390,'height':780},has_touch=True)
 errors=[];t.on('pageerror',lambda e:errors.append(str(e)))
 t.goto((root/os.environ.get('GAME','dist/index.html')).resolve().as_uri());t.set_default_timeout(55000)
 t.tap('#play');t.tap('#enter');t.evaluate("$('coach').hidden=true")
 # 1) 지름길(바로 이동)은 5번, 그 뒤에는 힌트만
 t.evaluate('build(0)');t.tap('#score');t.wait_for_selector('#journal[open]');t.tap('#nextQuest');assert t.evaluate('warps===0&&idx===0')
 rooms=[]
 for k in range(5):
  t.evaluate('build(1)');t.tap('#score');t.wait_for_selector('#journal[open]')
  assert '지름길' in t.inner_text('#nextQuest')
  t.tap('#nextQuest');t.wait_for_timeout(150);rooms.append(t.evaluate('[idx,warps]'))
 assert [w for _,w in rooms]==[1,2,3,4,5],rooms
 t.evaluate('build(1)');t.tap('#score');t.wait_for_selector('#journal[open]')
 assert '힌트' in t.inner_text('#nextQuest')
 t.tap('#nextQuest');t.wait_for_timeout(150)
 assert t.evaluate('idx===1&&book.open&&warps===5') and '💡' in t.inner_text('#nextQuest')
 t.evaluate('book.close();menu()');assert '힌트' in t.inner_text('#quick')
 t.tap('#quick');assert t.evaluate('idx===1&&modal.open') and '💡' in t.inner_text('#location')
 # 지도 목록 장소 이동도 다 쓰면 힌트만(15차)
 t.evaluate('modal.close();menu()');assert '다 썼어요' in t.inner_text('#location')
 t.locator('#list button',has_text='교무실').first.tap();t.wait_for_timeout(150)
 assert t.evaluate('idx===1&&modal.open&&warps===5') and '걸어서' in t.inner_text('#list .warpHint')
 t.evaluate("modal.close();book.close()");t.tap('#score');t.wait_for_selector('#journal[open]')
 t.locator('#stamps button').first.tap();t.wait_for_timeout(150);assert t.evaluate('idx===1&&warps===5')
 t.evaluate("book.close()")
 t.evaluate('meet()');lumi=t.evaluate("[...document.querySelectorAll('#gladeChoices button')].map(b=>b.textContent).join('|')")
 assert '힌트' in lumi and '따라가기' not in lumi,lumi
 t.evaluate("[...document.querySelectorAll('#gladeChoices button')].find(b=>b.textContent.includes('보물 단서 힌트')).click()")
 assert t.evaluate("idx===1") and '💡' in t.evaluate("$('gladeCopy').textContent")
 t.evaluate('shut()')
 t.evaluate('save()');t.reload();t.tap('#resume');assert t.evaluate('warps===5')
 # 2) 별빛 두 개는 CU 편의점(16)과 대강당 무대 위(31)에
 assert t.evaluate("build(16),!star.visible") and t.evaluate("build(31),!star.visible")
 t.evaluate("build(80);crowd.clear();crowdSpots.length=0;p.set(star.position.x,0,star.position.z+.5);frame(last+40)")
 assert t.evaluate('star.visible===false&&got.has(16)')
 t.evaluate("build(81);crowd.clear();crowdSpots.length=0;p.set(2.2,0,-5.3);frame(last+40)")
 assert t.evaluate('star.visible&&!got.has(31)'),'reachable from floor'
 t.evaluate("p.set(2.2,0,-7.2);frame(last+40)")
 assert t.evaluate('got.has(31)&&ground>.8')
 t.evaluate('menu()');lst=t.evaluate("$('list').textContent");t.evaluate('modal.close()')
 assert 'CU 편의점 ★' in lst and '2층 대강당 ★' in lst and '가온 창가 복도 ☆' not in lst,lst
 # 3) 의자를 화면에서 눌러 앉는다
 t.evaluate("build(81);crowd.clear();crowdSpots.length=0;p.set(1.6,0,-1.2);yaw=0;tilt=.3;keys={}");t.wait_for_timeout(400)
 xy=t.evaluate("""()=>{const s=seatSpots.find(s=>s[0]===2&&s[1]===-2),v=new T.Vector3(s[0]*space,s[2],s[1]*space).project(cam),bx=cv.getBoundingClientRect();return [bx.left+(v.x+1)*bx.width/2,bx.top+(1-v.y)*bx.height/2]}""")
 t.touchscreen.tap(*xy);t.wait_for_timeout(250)
 print(xy,t.evaluate('sitAt'),t.evaluate("$('jump').textContent"));assert t.evaluate("!!sitAt&&$('jump').textContent==='일어서기'")
 t.tap('#jump');t.wait_for_timeout(150);assert t.evaluate('!sitAt')
 t.evaluate("p.set(1,0,-1.2);frame(last+40)");t.wait_for_timeout(150)
 assert '앉기' in t.inner_text('#jump') and '💺' in t.inner_text('#hint')
 assert not errors,errors
 print('limits ok',rooms)
 # 지도 목록 이동은 지름길을 하나 쓴다(15차)
 t2=b.new_page(viewport={'width':390,'height':780},has_touch=True)
 t2.goto((root/os.environ.get('GAME','dist/index.html')).resolve().as_uri());t2.set_default_timeout(55000)
 t2.tap('#play');t2.tap('#enter');t2.evaluate("$('coach').hidden=true;menu()")
 assert '5번 남음' in t2.inner_text('#location')
 t2.locator('#list button',has_text='교무실').first.tap();t2.wait_for_timeout(150)
 assert t2.evaluate('idx===42&&warps===1&&!modal.open'),t2.evaluate('[idx,warps]')
 print('map warp ok')
 b.close()
