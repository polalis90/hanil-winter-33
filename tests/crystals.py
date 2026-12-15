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

 t.set_default_timeout(14000)
 t.tap('#play');t.tap('#enter')
 for id in [33,34,35,36,37,72,73,74]:
  t.evaluate(f'build({id});cam.updateMatrixWorld()')
  t.wait_for_timeout(300)
  x,y=t.evaluate("""()=>{const v=star.getWorldPosition(new T.Vector3()).project(cam);return [(1+v.x)*innerWidth/2,(1-v.y)*innerHeight/2]}""")
  print(id,x,y)
  assert 24<x<366
  t.touchscreen.tap(x,y)
  t.wait_for_selector('#task[open]')
  if id==33:
   t.tap('#back')
   t.wait_for_timeout(200)
   t.touchscreen.tap(x,y);t.wait_for_selector('#task[open]')
  t.tap('#tip')
  t.evaluate("""()=>{const q=quiz[picks[idx]],b=[...$('answers').children];if(!$('response').textContent.includes(q.hint))throw Error('hint')
  for(const wrong of q.wrong)b.find(v=>v.textContent===wrong).click()
  if(seals.has(idx))throw Error('wrong award')
  b.find(v=>v.textContent===q.answer).click();if(!seals.has(idx))throw Error('missing award')}""")
  t.tap('#back')
 t.tap('#score');t.tap('#drillBtn')
 for i in range(t.evaluate('crystalTotal')):
  t.locator('#drills button').nth(i).tap()
  t.evaluate("""()=>{const q=quiz.find(a=>a.question===$('question').textContent);[...$('answers').children].find(x=>x.textContent===q.answer).click()}""")
  t.tap('#back');t.wait_for_selector('#study[open]')
 assert t.evaluate('answered.size===crystalTotal&&seals.size===8&&got.size===0')
 t.reload();t.tap('#resume')
 assert t.evaluate('answered.size===crystalTotal&&seals.size===8')
 assert not errors,errors
 print('Touch and practice pass')
 b.close()
