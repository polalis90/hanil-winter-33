from playwright.sync_api import sync_playwright
from pathlib import Path
import os
root=Path(__file__).resolve().parents[1]
with sync_playwright() as q:
 b=q.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
 players=[]
 for n in range(2):
  t=b.new_page(viewport={'width':360,'height':740},has_touch=True)
  t.on('pageerror',lambda e:print('ERROR',e))
  t.goto('http://127.0.0.1:5163')
  if n==0:t.tap('button[aria-label="표정 놀람"]')
  t.tap('#play');t.fill('#partyCode','3322');t.tap('#enter')
  players.append(t)
 players[0].evaluate("loot=4;wear(3)")
 for t in players:t.wait_for_function('pals.size===1')
 t.wait_for_function('[...pals.values()][0].dress===3')
 t.wait_for_function("[...pals.values()][0].look.endsWith('/3')")  # 첫 번째 탐험가의 놀람 표정이 동료 화면에 보인다
 assert t.evaluate('choice[5]===0')
 t.tap('#leafBtn');t.tap('text=친구 포토존');t.tap('text=사진 찍기')
 assert t.evaluate("fx_cast.children.length===2")
 t.screenshot(path='/tmp/two.png')
 t.tap('#leaveGlade')
 players[0].evaluate("build(3)")
 t.wait_for_function('pals.size===0')
 print('Two browsers: outfit and expression sync, photo and room isolation OK')
 b.close()
