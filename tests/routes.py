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

 t.tap('text=양 갈래');t.tap('#play');assert t.locator('#guide').is_visible();t.tap('#enter')
 print(t.evaluate("""()=>{
 window.requestAnimationFrame=()=>{};r.render=()=>{};starsQuiz.forEach(k=>got.add(k));stamps.forEach(k=>seals.add(k));let seq=[];
 function check(k){seq.push(idx);if(idx!==k)throw Error(seq+' expected '+k)}
 function walk(key,k){let old=idx;keys={[key]:true};for(let i=0;i<135&&idx===old;i++)frame(last+40);keys={};check(k)}
 function go(id,x,k){build(id);p.set(x,0,1.2);walk('KeyW',k)}
 for(let id of [10,12,18,29,59,54,3])for(let [x,k] of flights[id])go(id,x,k)
 for(let id of [10,12,18,29,72])for(let [x,k] of doors[id]){go(id,x,k);leave();check(id)}
 go(1,0,10);go(5,0,10);go(42,0,59);go(20,0,21)
 build(1);walk("KeyW",10);walk("KeyW",12);walk("KeyW",18);walk("KeyW",29);walk("KeyW",18);walk("KeyW",12);walk("KeyW",10);walk("KeyW",1);
 go(59,16,3);walk("KeyS",59);go(54,-12,18);go(18,-30,54);go(10,-30,3);walk("KeyS",10);
 return seq
 }"""))

 assert not errors, errors
 b.close()
