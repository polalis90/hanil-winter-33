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
 t.set_default_timeout(15000)
 t.tap('#play');t.tap('#enter');t.tap('#score');t.tap('#productionBtn')
 t.screenshot(path='/tmp/choice3.png')
 t.tap('.decision >> nth=0');t.reload();t.tap('#resume')
 assert t.evaluate('scriptPath.length===1&&idx===26')
 t.tap('#score');t.tap('#productionBtn');t.tap('.decision >> nth=0');t.tap('#gladeChoices .gold');t.tap('.decision >> nth=0');t.tap('#gladeChoices .gold')
 t.screenshot(path='/tmp/result3.png')
 with t.expect_download() as dl:t.tap('#gladeChoices a')
 assert dl.value.path().read_bytes()[:4]==b'\x89PNG'
 assert t.evaluate('collection===8')
 t.tap('text=다른 선택 해보기');t.tap('text=새 기획 시작')
 assert t.evaluate('!scriptPath.length&&collection===8')
 print(t.evaluate("""()=>{
 const totals=[0,0,0,0]
 for(let i=0;i<27;i++){
  scriptPath=[]
  for(let j=0;j<3;j++){
   showScript()
   const k=Math.floor(i/3**j)%3
   document.querySelectorAll('.decision')[(k+3-j)%3].click()
   if(scriptPath[j]!==k)throw Error('choice')
  }
  resultCard()
  const id=roleFor(scriptPath)
  if($('gladeTitle').textContent!==roles[id][0])throw Error('result')
  totals[id]++
 }
 return [totals,collection]
 }"""))
 assert not errors,errors
 b.close()
