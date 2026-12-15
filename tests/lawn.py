"""넓어진 잔디 운동장: 걸어갈 수 있는 범위, 원형 고리 쉼터 벤치·가로수 길 벤치 앉기, 중앙현관 입구 유지."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import os
root=Path(__file__).resolve().parents[1]
GAME=(root/os.environ.get('GAME','dist/index.html')).resolve().as_uri()
with sync_playwright() as q:
 b=q.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
 t=b.new_page(viewport={'width':390,'height':780},has_touch=True);errors=[];t.on('pageerror',lambda e:errors.append(str(e)));t.set_default_timeout(60000)
 t.goto(GAME);t.tap('#play');t.tap('#enter')
 r=t.evaluate("""()=>{window.requestAnimationFrame=()=>{};r.render=()=>{};build(0);crowd.clear();crowdSpots.length=0
  const walk=(key,n)=>{keys={[key]:true};for(let k=0;k<n&&idx===0;k++)frame(last+40);keys={}}
  p.set(8,0,0);yaw=0;walk('ArrowRight',140);const east=p.x
  p.set(-8,0,6);yaw=0;walk('ArrowLeft',140);const west=p.x
  p.set(8,0,10);yaw=0;walk('ArrowDown',140);const south=p.z
  // 원형 쉼터 벤치와 가로수 길 벤치에 앉기
  const sit=[];for(const [x,z] of [[-11.4,11],[-5.2,1.5]]){p.set(x,0,z);frame(last+40);const label=$('jump').textContent;jump();sit.push([label,!!sitAt]);standUp()}
  // 중앙현관으로 들어가기
  p.set(0,0,-5);yaw=0;walk('ArrowUp',120);const door=idx
  return {east,west,south,sit,door,w}}""")
 assert r['east']>25 and r['west']<-25 and r['south']>22,r
 assert all('앉기' in l and s for l,s in r['sit']),r
 assert r['door']==1,r
 assert not errors,errors
 print('lawn ok',r)
