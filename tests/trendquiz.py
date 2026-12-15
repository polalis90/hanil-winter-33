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
 # the original 32 keep their order; trend questions are appended
 assert t.evaluate('starsQuiz.length===8&&stamps.length===8')
 assert t.evaluate('quiz.length===64&&quiz.slice(0,32).every(q=>!q.trend)&&quiz.slice(32).every(q=>q.trend)&&crystalTotal===40')
 for room in [3,75,42]:
  t.evaluate(f'build({room})');t.wait_for_timeout(200)
  t.evaluate('ask()');t.wait_for_selector('#task[open]')
  r=t.evaluate("({trend:!!quiz[picks[idx]].trend,label:$('typeLabel').textContent,swap:!$('swapQ').hidden,q:$('question').textContent})")
  assert r['trend'] and '트렌드' in r['label'] and r['swap'],r
  seen={r['q']}
  for _ in range(4):
   t.tap('#swapQ');t.wait_for_timeout(50)
   assert t.evaluate('task.open&&quiz[picks[idx]].room===idx')
   seen.add(t.evaluate("$('question').textContent"))
  pool=t.evaluate('quiz.filter(q=>q.room===idx).length')
  assert len(seen)==min(5,pool),(room,len(seen),pool)
  t.evaluate("[...$('answers').children].find(b=>b.textContent===quiz[picks[idx]].answer).click()")
  assert t.evaluate("$('swapQ').hidden")
  t.tap('#back')
 assert t.evaluate('got.has(3)&&seals.has(75)&&seals.has(42)')
 t.evaluate('openBook()')
 st=t.evaluate("[$('stats').textContent,$('regularList').children.length]")
 assert '일반 퀴즈1 / 8' in st[0] and st[1]==8,st
 t.evaluate("$('journal').close()")
 pick=t.evaluate('picks[75]')
 t.evaluate('save()');t.reload();t.tap('#resume')
 assert t.evaluate(f'picks[75]==={pick}&&seals.has(75)')
 # old save with an original pick still restores that pick
 t.evaluate("build(77);picks[77]=quiz.findIndex(q=>q.room===77);save()");t.reload();t.tap('#resume')
 assert t.evaluate('picks[77]===quiz.findIndex(q=>q.room===77)&&!quiz[picks[77]].trend')
 t.evaluate('build(77);ask()');t.wait_for_selector('#task[open]')
 t.screenshot(path=os.environ.get('SHOT','/tmp/trend.png'))
 # 예전 저장(4·5층 도장 33·74, 고른 문제 33)이 새 장소(1-4 교실 49, 교무실 42)로 옮겨진다
 t.evaluate('''()=>{saveEnabled=false;const d=JSON.parse(localStorage.getItem(key));d.seals=[33,74,72];d.picks={33:9,74:29,72:24};d.answered=[9,29];localStorage.setItem(key,JSON.stringify(d))}''')
 t.reload();t.tap('#resume')
 mig=t.evaluate('[[...seals].sort((a,b)=>a-b),picks[49],picks[42],picks[72],answered.has(9),quiz[9].room,quiz[29].room]')
 assert mig==[[42,49,72],9,29,24,True,49,42],mig
 assert not errors,errors
 print('Trend quiz pass')
 b.close()
