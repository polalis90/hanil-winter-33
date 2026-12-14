"""어디서든 보이는 저장 버튼: 방·화면 방향별 표시와 겹침, 즉시 저장, 이어하기, 저장 차단, 지도·수첩 저장 버튼."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import os,json
root=Path(__file__).resolve().parents[1]
GAME=(root/os.environ.get('GAME','dist/index.html')).resolve().as_uri()
ARGS=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']
OVERLAP="""(label)=>{
 const sels=['header>*','#hint','#radar','#leafBtn','#saveBtn','#arrows button','footer button','#partyStatus']
 const items=[];for(const s of sels)for(const e of document.querySelectorAll(s)){const r=e.getBoundingClientRect();if(r.width&&r.height&&getComputedStyle(e).display!=='none')items.push([s+':'+(e.id||e.textContent.slice(0,4)),r,e])}
 const bad=[]
 for(const [n,r] of items)if(r.left<-1||r.top<-1||r.right>innerWidth+1||r.bottom>innerHeight+1)bad.push(label+' outside '+n)
 for(let i=0;i<items.length;i++)for(let j=i+1;j<items.length;j++){const [a,r,e]=items[i],[b,s,f]=items[j];if(e.contains(f)||f.contains(e))continue
  if(r.left<s.right-1&&s.left<r.right-1&&r.top<s.bottom-1&&s.top<r.bottom-1)bad.push(label+': '+a+' x '+b)}
 return bad}"""
def page(b,size,blocked=False):
 c=b.new_context(viewport=size,has_touch=True)
 if blocked:c.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw new DOMException('blocked','SecurityError')}})")
 t=c.new_page();errors=[];t.on('pageerror',lambda e:errors.append(str(e)));t.set_default_timeout(30000);t.goto(GAME);return c,t,errors
with sync_playwright() as q:
 b=q.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=ARGS)
 c,t,errors=page(b,{'width':360,'height':740})
 assert t.locator('#saveBtn').is_hidden()
 t.tap('#play');t.tap('#enter');t.wait_for_timeout(300)
 assert t.locator('#saveBtn').is_visible()
 # 별빛 하나를 얻은 직후 저장 버튼으로 즉시 저장
 t.evaluate("build(0);p.set(star.position.x,0,star.position.z);frame(last+40)")
 assert t.evaluate('got.has(0)')
 t.evaluate("localStorage.removeItem(key)")
 t.tap('#saveBtn')
 assert '완료' in t.inner_text('#saveBtn') and ':' in t.inner_text('#saveStamp')
 d=json.loads(t.evaluate("localStorage.getItem(key)"));assert 0 in d['stars'] and d['room']==0
 t.wait_for_timeout(2400);assert '💾 저장' in t.inner_text('#saveLabel')
 # 지도와 수첩 안의 저장 버튼
 t.evaluate("build(72);localStorage.removeItem(key)");t.tap('#menu');t.tap('#saveMap')
 assert json.loads(t.evaluate("localStorage.getItem(key)"))['room']==72 and '저장했어요' in t.inner_text('#location')
 t.tap('#close');t.evaluate("localStorage.removeItem(key)");t.tap('#score');t.tap('#saveBook')
 assert t.evaluate("!!localStorage.getItem(key)") and '저장됨' in t.inner_text('#saveInfo');t.tap('#dismissBook')
 # 이어하기
 t.reload();t.tap('#resume');assert t.evaluate('idx===72&&got.has(0)');assert t.locator('#saveBtn').is_visible()
 assert not errors,errors;c.close()
 # 여러 방과 화면 방향에서 항상 보이고 겹치지 않음
 bad=[]
 for size in ({'width':360,'height':740},{'width':390,'height':780},{'width':740,'height':360}):
  c,t,errors=page(b,size);t.tap('#play');t.tap('#enter');t.wait_for_timeout(300)
  t.evaluate("window.requestAnimationFrame=()=>{}")
  for room in [0,1,5,10,12,18,29,33,54,72,74,3,26]:
   t.evaluate(f"build({room});frame(last+40);refreshGrove?.();showSaved()")
   assert t.evaluate("!$('saveBtn').hidden&&$('saveBtn').getBoundingClientRect().width>0"),(size,room)
   bad+=t.evaluate(OVERLAP,f"{size['width']}x{size['height']} room {room}")
   # 저장 버튼이 별빛·수정 터치를 가리지 않음
   bad+=t.evaluate("""(label)=>{if(!star.visible)return [];hero.position.set(p.x*space,p.y,p.z*space);cam.updateMatrixWorld();const v=star.getWorldPosition(new T.Vector3()).project(cam),x=(1+v.x)*innerWidth/2,y=(1-v.y)*innerHeight/2
    if(x<0||y<0||x>innerWidth||y>innerHeight)return [];const e=document.elementFromPoint(x,y);return e&&e.closest('#saveBtn')?[label+' save button covers reward']:[]}""",f"{size['width']}x{size['height']} room {room}")
  assert not errors,errors;c.close()
 assert not bad,bad
 # 저장이 막힌 브라우저
 c,t,errors=page(b,{'width':360,'height':740},blocked=True);t.tap('#play');t.tap('#enter');t.wait_for_timeout(300)
 t.tap('#saveBtn');assert '저장 불가' in t.inner_text('#saveBtn')
 assert not errors,errors;c.close()
 print('save button ok: visible in 13 rooms x 3 sizes, instant save, map/book save, resume, blocked storage')
 b.close()
