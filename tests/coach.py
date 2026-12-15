"""7차: 처음 온 탐험가 따라하기, 창밖 하늘 시간 변화, 효과음, 진행 축하 알림."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import os
root=Path(__file__).resolve().parents[1]
GAME=(root/os.environ.get('GAME','dist/index.html')).resolve().as_uri()
with sync_playwright() as q:
 b=q.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required'])
 c=b.new_context(viewport={'width':390,'height':780},has_touch=True);t=c.new_page();errors=[];t.on('pageerror',lambda e:errors.append(str(e)));t.set_default_timeout(40000)
 t.goto(GAME);t.tap('#play');t.tap('#enter');t.wait_for_timeout(400)
 assert t.is_visible('#coach') and '1 / 4' in t.text_content('#coachStep'),t.text_content('#coach')
 assert t.evaluate("document.querySelector('#arrows button').classList.contains('coachGlow')")
 # 1) 걷기
 t.evaluate("keys={ArrowUp:true}");t.wait_for_timeout(900);t.evaluate("keys={}");t.wait_for_timeout(300)
 assert '2 / 4' in t.text_content('#coachStep'),t.text_content('#coachStep')
 # 2) 화면 끌어 둘러보기
 t.mouse.move(200,400);t.mouse.down();t.mouse.move(60,400,steps=8);t.mouse.up();t.wait_for_timeout(300)
 assert '3 / 4' in t.text_content('#coachStep'),t.text_content('#coachStep')
 # 3) 지도 열고 닫기
 t.tap('#menu');t.wait_for_timeout(300);assert not t.is_visible('#coach');t.tap('#close');t.wait_for_timeout(300)
 assert '4 / 4' in t.text_content('#coachStep') and t.is_visible('#coachOk')
 t.tap('#coachOk');t.wait_for_timeout(200);assert not t.is_visible('#coach')
 assert t.evaluate("localStorage.getItem('hanil33-coach')")=='done'
 # 다시 보기 버튼
 t.tap('#menu');t.tap('#coachAgain');t.wait_for_timeout(200);assert '1 / 4' in t.text_content('#coachStep');t.tap('#coachSkip')
 # 하늘: 낮에서 시작, 저녁에는 어둡고 별이 보인다
 sky=t.evaluate("""()=>{build(10);const day=scene.background.getHex(),start=skyStart
  const night=skyNow(start+360000*.82),dusk=skyNow(start+360000*.62),n=nightness(.82)
  return {day,night,dusk,n,stars:skyStars.geometry.attributes.position.count}}""")
 assert sky['day']==0xb4d5e6 and sky['night']==0x22325c and sky['n']==1 and sky['stars']>100,sky
 assert sky['dusk'] not in (sky['day'],sky['night']),sky
 # 효과음: 모든 종류가 오류 없이 울린다
 t.evaluate("audioCtx??=new AudioContext();audioCtx.resume()");t.wait_for_timeout(200)
 t.evaluate("['step','jump','door','star','wrong','talk','cheer','coach'].forEach(sfx)")
 # 진행 알림: 별빛을 얻으면 짧은 알림
 t.evaluate("build(0);p.set(star.position.x,0,star.position.z);frame(last+40)");t.wait_for_timeout(400)
 assert t.is_visible('#toast') and '별빛 1 / 33' in t.text_content('#toast'),t.text_content('#toast')
 # 다시 열면 안내는 나오지 않는다
 t.reload();t.wait_for_timeout(500)
 if t.is_visible('#resume'):t.tap('#resume')
 else:t.tap('#play');t.tap('#enter')
 t.wait_for_timeout(500);assert not t.is_visible('#coach')
 assert not errors,errors
 print('coach ok',sky)
