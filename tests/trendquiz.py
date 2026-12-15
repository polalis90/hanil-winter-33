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
 for room in [3,33,74]:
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
 assert t.evaluate('got.has(3)&&seals.has(33)&&seals.has(74)')
 t.evaluate('openBook()')
 st=t.evaluate("[$('stats').textContent,$('regularList').children.length]")
 assert '일반 퀴즈1 / 8' in st[0] and st[1]==8,st
 t.evaluate("$('journal').close()")
 pick=t.evaluate('picks[33]')
 t.evaluate('save()');t.reload();t.tap('#resume')
 assert t.evaluate(f'picks[33]==={pick}&&seals.has(33)')
 # old save with an original pick still restores that pick
 t.evaluate("build(34);picks[34]=quiz.findIndex(q=>q.room===34);save()");t.reload();t.tap('#resume')
 assert t.evaluate('picks[34]===quiz.findIndex(q=>q.room===34)&&!quiz[picks[34]].trend')
 t.evaluate('build(34);ask()');t.wait_for_selector('#task[open]')
 t.screenshot(path=os.environ.get('SHOT','/tmp/trend.png'))
 assert not errors,errors
 print('Trend quiz pass')
 b.close()
