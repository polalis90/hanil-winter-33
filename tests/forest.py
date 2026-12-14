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

 t.on('pageerror',lambda e:print('ERROR',e))
 t.evaluate("""localStorage.setItem(key,JSON.stringify({room:3,nick:'12003',stars:[0,1,2,3,4],visited:[0,3],seals:[]}))""")
 t.reload();t.tap('#resume')
 t.tap('#leafBtn')
 t.screenshot(path='/tmp/fairy.png')
 for i,id in enumerate([3,17,30]):
  if i:
   t.evaluate('got.add('+str(id)+');build('+str(id)+')')
   t.tap('#leafBtn')
  t.tap('text=숨은 문 열기');t.tap('text=보물상자 열기')
  t.tap('text=입어 보기')
  assert t.evaluate('costume')==i+1
  t.tap('#leaveGlade')
 t.reload();t.tap('#resume')
 assert t.evaluate('loot===7&&costume===3&&idx===30')
 t.evaluate("""setPals(Array.from({length:8},(_,i)=>({id:'friend'+i,state:[0,0,1,0,i%6,i%3,2,i%6,3,3]})))""")
 t.tap('#leafBtn');t.tap('text=친구 포토존');t.tap('text=포즈 바꾸기');t.tap('text=사진 찍기')
 t.screenshot(path='/tmp/friends.png')
 with t.expect_download() as d:t.tap('#gladeChoices a')
 assert d.value.path().read_bytes()[:4]==b'\x89PNG'
 t.tap('#leaveGlade')
 t.evaluate('for(let i=0;i<33;i++)got.add(i);for(let i of stamps)seals.add(i);build(18);refreshGrove()')
 t.screenshot(path='/tmp/grown.png')
 t.tap('#leafBtn')
 t.evaluate("startedAt-=6000")
 t.wait_for_function("document.getElementById('gladeTitle').textContent.includes('우리가')")
 t.screenshot(path='/tmp/finale.png')
 t.tap('#gladeChoices .gold');t.wait_for_selector('#certImg')
 assert not errors,errors
 print('Passed legacy save, all chests, costumes, group photo, finale')
 b.close()
