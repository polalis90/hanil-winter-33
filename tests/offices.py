"""6차: 행정실·교장실·산학협력실 입장과 교무실의 일하는 선생님.
복도 옆문으로 걸어 들어가고 나가기로 같은 문 앞에 돌아오는지, 지도·방문 목록, 앉은 인물과 손 동작, 별빛 없음, 동기화 방 번호를 검사한다."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import os
root=Path(__file__).resolve().parents[1]
GAME=(root/os.environ.get('GAME','dist/index.html')).resolve().as_uri()
with sync_playwright() as q:
 b=q.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
 t=b.new_page(viewport={'width':390,'height':780},has_touch=True);errors=[];t.on('pageerror',lambda e:errors.append(str(e)));t.set_default_timeout(55000)
 t.goto(GAME);t.tap('#play');t.tap('#enter')
 seq=t.evaluate("""()=>{
  window.requestAnimationFrame=()=>{};r.render=()=>{};const seq=[]
  function walk(key){let old=idx;keys={[key]:true};for(let i=0;i<150&&idx===old;i++)frame(last+40);keys={}}
  // 복도에서 옆문 쪽으로 걸어 들어가기 → 나가기 → 같은 문 앞
  for(const [hall,z,room,key] of [[41,2,75,'ArrowLeft'],[41,-3,76,'ArrowLeft'],[2,-4,77,'ArrowRight']]){
   build(hall);p.set(0,0,z);yaw=0;walk(key)
   if(idx!==room)throw Error('enter '+hall+'->'+room+' got '+idx)
   if(star.visible&&!missions.has(room))throw Error('star in '+room)
   leave();if(idx!==hall||Math.abs(p.z-z)>.01)throw Error('leave '+room+' -> '+idx+' z '+p.z)
   seq.push(room)
   // 뒤쪽 노란 발판으로도 나갈 수 있다
   build(room);p.set(0,0,6.5);walk('ArrowDown');if(idx!==hall)throw Error('back pad '+room+' -> '+idx)
  }
  // 옆문 안내 문구
  build(41);p.set(-1,0,2);frame(last+40);if(!$('hint').textContent.includes('행정실'))throw Error('hint '+$('hint').textContent)
  p.set(-1,0,5.6);frame(last+40);if($('hint').textContent.includes('들어가기'))throw Error('stale hint')
  return seq}""")
 assert seq==[75,76,77],seq
 # 지도 목록과 방문 기록
 info=t.evaluate("""()=>({inMap:[75,76,77].every(i=>locations.includes(i)&&floorOf(i)===1)&&floorOf(78)===2,names:[75,76,77,78].map(i=>names[i]),seen:[75,76,77].every(i=>visited.has(i))})""")
 assert info['inMap'] and info['names']==['행정실','교장실','산학협력실','보건의료행정실'] and info['seen'],info
 # 2층 복도: 위클래스와 요양지원실 사이 보건의료행정실 문, 걸어 들어가고 나오기, 침상 없음
 r78=t.evaluate("""()=>{const d=doors[10].map(v=>v[1]),x=doors[10].find(v=>v[1]===78)[0];build(10);p.set(x,0,1.2);keys={KeyW:true};for(let i=0;i<150&&idx===10;i++)frame(last+40);keys={}
  const inside=idx,kinds=crowd.children.map(m=>m.userData.kind),lying=kinds.filter(k=>k==='lying').length;leave()
  return {order:d,inside,back:idx,x:p.x,want:x,lying,staff:kinds.filter(k=>k==='staff').length,reader:kinds.filter(k=>k==='reader').length,teacher:kinds.filter(k=>k==='teacher').length}}""")
 assert r78['order'][-3:]==[46,78,11] and r78['inside']==78 and r78['back']==10 and abs(r78['x']-r78['want'])<.01,r78
 assert r78['lying']==0 and r78['staff']==1 and r78['reader']==1 and r78['teacher']==1,r78
 gaps=t.evaluate("doors[10].map(v=>v[0]).sort((a,b)=>a-b).map((x,i,a)=>i?x-a[i-1]:9).slice(1)")
 assert min(gaps)>3.9,gaps  # 문 앞 판정(±1.94)이 겹치지 않는다
 # 교무실: 앉아서 일하는 선생님(PC 타자·서류), 서 있는 선생님, 손 동작
 staff=t.evaluate("""()=>{build(42);const sit=crowd.children.filter(m=>m.userData.kind==='staff'),stand=crowd.children.filter(m=>m.userData.kind==='teacher')
  const m=sit[0],k=m.userData.hands[0][0],a=new T.Matrix4(),b=new T.Matrix4();m.getMatrixAt(k,a);crowdTick(1000,.03);m.getMatrixAt(k,b);const y1=b.elements[13];crowdTick(1100,.03);m.getMatrixAt(k,b)
  return {sit:sit.length,stand:stand.length,acts:[...new Set(sit.map(m=>m.userData.act))],moved:Math.abs(b.elements[13]-y1)>0||sit.some(m=>m.userData.act!=='type')}}""")
 assert staff['sit']>=8 and staff['stand']>=1 and 'type' in staff['acts'] and staff['moved'],staff
 rooms=t.evaluate("""()=>[75,76,77].map(i=>{build(i);return crowd.children.map(m=>m.userData.kind).sort().join()})""")
 assert 'staff' in rooms[0] and 'teacher' in rooms[0], rooms
 assert rooms[1]=='staff', rooms  # 교장실: 앉아서 서류를 보는 교장 선생님만
 assert rooms[2].count('reader')==3 and 'teacher' in rooms[2], rooms
 # 함께하기 방 번호 75~77도 서버가 받는다(상태 검증은 party.mjs), 저장 후 새 방에서 이어하기
 t.evaluate("build(76);save()");t.reload();t.tap('#resume');assert t.evaluate("idx===76")
 assert not errors,errors
 b.close()
print('offices ok: 행정실·교장실·산학협력실·보건의료행정실 enter/leave, map, 교무실',staff['sit'],'seated +',staff['stand'],'standing')
