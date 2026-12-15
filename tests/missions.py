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

 t.fill("#nick","01234")
 t.tap('text=양 갈래');t.tap('#play');assert t.locator('#guide').is_visible();t.tap('#enter')
 t.wait_for_timeout(400)
 t.screenshot(path='/tmp/hud.png')
 t.tap('#score');t.screenshot(path='/tmp/book.png');t.tap('#allPlaces')
 assert not t.evaluate("/null|undefined/.test($('list').textContent)||floors.slice(0,6).flat().some(k=>/식당|급식|강당/.test(names[k]))")
 assert t.evaluate("JSON.stringify(floors[6])==='[79,80,81]'&&$('list').textContent.includes('별관')")
 t.tap('#quick')
 t.evaluate("p.set(star.position.x,0,star.position.z)")
 t.wait_for_selector('#task[open]')
 question=t.inner_text('#question')
 t.screenshot(path='/tmp/question.png')
 t.reload()
 t.tap('#newStart');t.tap('#cancelErase');t.tap('#resume')
 assert t.evaluate("idx===stamps[0]&&idx===75&&$('nick').value==='01234'&&visited.has(0)&&visited.has(75)")
 t.evaluate("p.set(star.position.x,0,star.position.z)")
 t.wait_for_selector('#task[open]')
 assert t.inner_text('#question')==question
 t.tap('#back')
 print(t.evaluate("""()=>{
 window.requestAnimationFrame=()=>{};r.render=()=>{}
 function check(ok,msg){if(!ok)throw Error(msg)}
 for(const id of locations){build(id);drawMap($('mini'))}
 for(let i=0;i<quiz.length;i++){
  const q=quiz[i];build(q.room);picks[idx]=i;ask()
  const btn=s=>[...$('answers').children].find(b=>b.textContent===s)
  check($('answers').children.length===4,'count')
  btn(q.wrong[0]).click();check($('response').textContent.includes(q.hint),'hint')
  btn(q.answer).click();check($('response').textContent.includes(q.explanation),'explanation')
  task.close()
  if(missions.has(idx))seals.delete(idx);else got.delete(idx)
 }
 for(let id=0;id<33;id++){
  if(id===9){build(1);p.set(0,0,-7.4)}
  else{build(starRoom(id));p.set(star.position.x,0,star.position.z)}
  frame(last+40)
  if(starsQuiz.includes(id)){
   check(task.open,'quiz '+id)
   ;[...$('answers').children].find(b=>b.textContent===quiz[picks[idx]].answer).click();task.close()
  }
  check(got.has(id),'star '+id)
 }
 return [got.size,visited.size,locations.length]
 }"""))
 t.wait_for_selector('#cover:not([hidden])')
 t.evaluate("""()=>{$('go').click(); for(const k of stamps){
 build(k);p.set(star.position.x,0,star.position.z);frame(last+40)
 if(!task.open)throw Error('crystal '+k)
 ;[...$('answers').children].find(b=>b.textContent===quiz[picks[k]].answer).click()
 if(seals.size===8)$('answers').firstChild.click();else task.close()
 }}""")
 t.tap('#gladeChoices .gold');t.screenshot(path='/tmp/cert.png')
 with t.expect_download() as download:t.tap('#answers a')
 assert download.value.path().read_bytes()[:4]==b'\x89PNG'
 t.reload();t.tap('#resume')
 assert t.evaluate("got.size===33&&seals.size===8&&idx===stamps[7]&&doneAt.includes(':')&&visited.size===locations.length")
 t.tap('#score');t.tap('#getCert');t.wait_for_selector('#certImg')
 t.tap('#back');t.tap('#menu');t.tap('#restart');t.tap('#eraseNow')
 t.wait_for_selector('#play',state='visible')
 assert t.evaluate("!localStorage.getItem(key)")
 assert not errors,errors
 print('Passed resume, all quizzes, rewards, PNG, reset')
 b.close()
