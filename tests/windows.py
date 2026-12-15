"""복도 끝 통유리창, 뒤쪽 유리창, 바깥 풍경.
유리판 수, 뒷문 앞 비움, 층별 땅 높이, 방을 오가도 오류가 없는지 검사한다."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import os
root=Path(__file__).resolve().parents[1]
GAME=(root/os.environ.get('GAME','dist/index.html')).resolve().as_uri()
with sync_playwright() as q:
 b=q.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
 t=b.new_page(viewport={'width':390,'height':780},has_touch=True);errors=[];t.on('pageerror',lambda e:errors.append(str(e)))
 t.goto(GAME);t.tap('#play');t.tap('#enter')
 res=t.evaluate("""()=>{const out={}
  for(const i of [10,12,18,29,72,54,59]){build(i)
   const panes=world.children.filter(m=>!m.isInstancedMesh&&!m.material.map)
   const ends=panes.filter(m=>Math.abs(m.rotation.y)>1).length,back=panes.filter(m=>m.rotation.y===0)
   const keep=(rear[i]||[]).map(d=>d[0]).concat(i===54||i===59?[0]:[])
   const blocked=back.some(m=>keep.some(d=>Math.abs(m.position.x-d)<m.geometry.parameters.width/2+.5))
   out[i]={ends,back:back.length,blocked,boxes:world.children.find(m=>m.isInstancedMesh).count}}
  build(7);build(10);build(0);build(59)
  return out}""")
 for i,v in res.items():
  assert v['ends']==2 and v['back']>=1 and not v['blocked'],(i,v)
  assert v['boxes']<4000,(i,v)
 assert not errors,errors
 print('windows ok',res)
