"""5차: 표정 고르기와 숲 친구(NPC).
표정 5종 선택·저장·이어하기, 이전 저장값 호환, 동료 표정 표시, 모든 장소의 NPC 배치 규칙, 말풍선, 막힘 없는 충돌을 검사한다."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import os,json
root=Path(__file__).resolve().parents[1]
GAME=(root/os.environ.get('GAME','dist/index.html')).resolve().as_uri()
ARGS=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']
with sync_playwright() as q:
 b=q.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=ARGS)
 c=b.new_context(viewport={'width':360,'height':740},has_touch=True);t=c.new_page();errors=[];t.on('pageerror',lambda e:errors.append(str(e)));t.set_default_timeout(30000);t.goto(GAME)
 # 표정 버튼 5개, 고르면 미리보기 캐릭터 얼굴이 바뀐다
 faces=['생글','활짝','윙크','놀람','수줍']
 assert t.locator('#styles button.face').count()==5
 seen=set()
 for k,n in enumerate(faces):
  t.tap(f'button[aria-label="표정 {n}"]')
  assert t.get_attribute(f'button[aria-label="표정 {n}"]','aria-pressed')=='true'
  seen.add(t.evaluate("JSON.stringify([base[2].scale.y,base[5].scale.y,mouth.scale.x,mouth.scale.y,corners[0].visible,brows[0].visible,cheeks[0].scale.x])"))
 assert len(seen)==5,seen
 t.tap('button[aria-label="표정 윙크"]')
 t.tap('#play');t.tap('#enter');t.wait_for_timeout(300)
 t.evaluate("save()")
 assert json.loads(t.evaluate("localStorage.getItem(key)"))['choice'][5]==2
 # 이어하기 후 표정 유지
 t.reload();t.tap('#resume')
 assert t.evaluate("choice[5]===2&&base[2].scale.y<.05&&base[5].scale.y>.05")
 # 표정이 없는 이전 저장값은 기본 표정
 t.evaluate("saveEnabled=false;let d=JSON.parse(localStorage.getItem(key));d.choice=d.choice.slice(0,5);localStorage.setItem(key,JSON.stringify(d))")
 t.reload();t.tap('#resume');assert t.evaluate("choice[5]===0&&corners[0].visible")
 # 동료 표정: 11번째 값으로 그리고, 내 캐릭터 얼굴은 그대로
 t.evaluate("build(18);setPals([{id:'aaaaaaaaaaaa',state:[1,0,2,0,1,1,2,3,4,0,3]},{id:'bbbbbbbbbbbb',state:[2,0,2,0,1,1,2,3,4,0]}])")
 assert t.evaluate("pals.size===2&&choice[5]===0&&corners[0].visible&&!brows[0].visible")
 assert t.evaluate("String(pals.get('aaaaaaaaaaaa').mesh.instanceMatrix.array)!==String(pals.get('bbbbbbbbbbbb').mesh.instanceMatrix.array)")  # 놀람 얼굴은 눈·입 크기가 다르다
 t.evaluate("setPals([{id:'aaaaaaaaaaaa',state:[1,0,2,0,1,1,2,3,4,0,1]}])")
 assert t.evaluate("pals.get('aaaaaaaaaaaa').look.endsWith('/1')")
 t.evaluate("setPals([])")
 # 동기화로 보내는 값: 위치4 + 꾸미기5 + 의상 + 표정 (11개, 의상은 10번째 자리 유지)
 t.evaluate("choice[5]=4")
 state=t.evaluate("[p.x,p.y,p.z,hero.rotation.y,...choice.slice(0,5),costume,choice[5]]")
 assert len(state)==11 and state[10]==4
 t.evaluate("choice[5]=0;face(0)")
 # 모든 장소에 NPC, 별빛·시작점·다른 NPC와 거리 유지, 벽 안에 없음
 report=t.evaluate("""()=>{const bad=[],counts={};for(let i=0;i<names.length;i++){if(!names[i]||i===9||i===43)continue;build(i)
  counts[i]=crowd.children.length;if(!counts[i])bad.push(i+' empty')
  for(const m of crowd.children){const u=m.userData;if(u.still)continue
   if(Math.hypot(u.x-star.position.x,u.z-star.position.z)<2.2)bad.push(i+' near star')
   if(Math.hypot(u.x-p.x,u.z-p.z)<2)bad.push(i+' near start')
   if(walls.some(([a,b,l,n])=>Math.abs(u.x-a)<l&&Math.abs(u.z-b)<n))bad.push(i+' in wall')
   if(Math.abs(u.x)>w-.6)bad.push(i+' outside')
   if(crowd.children.some(o=>o!==m&&!o.userData.still&&Math.hypot(o.userData.x-u.x,o.userData.z-u.z)<2.2))bad.push(i+' crowded')}}
  return {bad,counts}}""")
 assert not report['bad'],report['bad']
 assert sum(report['counts'].values())>=150,sum(report['counts'].values())
 # 선생님: 각 실과 교실마다 1명(교무실 3명), 말풍선 없음. 침상: 실습실 Ⅱ·요양지원실·보건실에 누운 마네킹·친구
 staff=t.evaluate("""()=>{const miss=[],cnt={};for(const i of teacherRooms){build(i);const n=crowd.children.filter(m=>m.userData.kind==='teacher').length;cnt[i]=n;if(n<(i===42?2:1))miss.push(i)}
  const lying={};for(const i of [7,11,45]){build(i);lying[i]=crowd.children.filter(m=>m.userData.still).map(m=>[m.position.y,m.userData.x,m.userData.z])}
  const hall=[0,12,18,29,54].map(i=>{build(i);return crowd.children.filter(m=>m.userData.kind==='teacher').length})
  return {miss,total:teacherRooms.size,lying,hall}}""")
 assert not staff['miss'],staff['miss']
 assert staff['total']>=44 and sum(staff['hall'])==0,staff
 assert [len(staff['lying'][k]) for k in ('7','11','45')]==[3,4,2],staff['lying']
 for k,rows in staff['lying'].items():
  for y,x,z in rows:assert y>.8 and t.evaluate(f"build({k});walls.some(([a,b,l,n])=>Math.abs({x}-a)<l&&Math.abs({z}-b)<n)"),(k,x,z)  # 침상(충돌 영역) 위에 놓였는지
 t.evaluate("build(37);let u=crowd.children.find(m=>m.userData.kind==='teacher').userData;p.set(u.x+1,0,u.z);crowdTick(performance.now(),.03)")
 assert t.evaluate("crowdTalk===null||crowdTalk.mesh.userData.kind!=='teacher'")
 # 같은 장소는 늘 같은 배치
 a=t.evaluate("build(21);crowd.children.map(m=>m.userData.kind+m.userData.x.toFixed(2)).join()")
 b2=t.evaluate("build(5);build(21);crowd.children.map(m=>m.userData.kind+m.userData.x.toFixed(2)).join()")
 assert a==b2
 # 다가가면 말풍선, 멀어지면 사라짐
 t.evaluate("build(0)")
 kinds=t.evaluate("crowd.children.map(m=>m.userData.kind)")
 assert {'deer','fox','rabbit','owl','student'}<=set(kinds),kinds
 t.evaluate("let u=crowd.children[0].userData;p.set(u.x+(u.x>0?-1.2:1.2),0,u.z);crowdTick(performance.now(),.03)")
 assert t.evaluate("!!crowdTalk&&crowdTalk.mesh===crowd.children[0]&&!$('npcSay').hidden&&$('npcSay').textContent.includes('✦')")
 t.evaluate("p.set(0,0,11);crowdTick(performance.now(),.03)")
 assert t.evaluate("crowdTalk===null&&$('npcSay').hidden")
 # 대사에 진행 상황이 반영되고 실제 이름·학번·접속자 수 문구가 없다
 lines=t.evaluate("[0,1,2,3,4].flatMap(r=>npcLines('student',r)).concat(['fox','owl','rabbit','deer'].flatMap(k=>npcLines(k))).join('|')")
 # 대사 다양성: 탐험가 성격 5가지, 동물마다 8줄 이상, 장소별 대사, 같은 친구에게 연달아 가도 반복 없음
 div=t.evaluate("""()=>{build(3);const all=new Set();for(let r=0;r<5;r++)npcLines('student',r).forEach(l=>all.add(l))
  const per=['fox','owl','rabbit','deer'].map(k=>new Set(npcLines(k)).size)
  const u={kind:'student',trait:2,heard:new Set(),first:true},said=[];for(let n=0;n<12;n++)said.push(npcPick(u))
  let rooms=0;for(const i of [0,3,6,26,32,34,37,21,17,19,42,18,13]){build(i);if(npcLines('student',0).some(l=>roomTalk.some(([ids,ls])=>ids.includes(i)&&ls.includes(l))))rooms++}
  return {all:all.size,per,repeat:said.some((l,k)=>k&&l===said[k-1]),uniq:new Set(said).size,rooms}}""")
 assert div['all']>=40 and min(div['per'])>=9 and not div['repeat'] and div['uniq']>=12 and div['rooms']==13,div
 assert '별빛 ' in lines and '/33' in lines
 for bad in ['학번','이름','명까지','동시 접속','산타','눈사람','트리']:assert bad not in lines,bad
 # 충돌: NPC를 통과할 수 없지만, 겹친 자리에서 시작해도 빠져나갈 수 있다
 t.evaluate("build(21)")
 assert t.evaluate("(()=>{const u=crowd.children[0].userData;p.set(u.x+.9,0,u.z);return !npcFree(u.x+.3,u.z)&&npcFree(u.x+1.2,u.z)})()")
 assert t.evaluate("(()=>{const u=crowd.children[0].userData;p.set(u.x+.2,0,u.z);return npcFree(u.x+.35,u.z)})()")
 # 방을 옮기면 이전 NPC와 말풍선 정리
 t.evaluate("let u=crowd.children[0].userData;p.set(u.x+1,0,u.z);crowdTick(performance.now(),.03);build(30)")
 assert t.evaluate("crowdTalk===null&&$('npcSay').hidden")
 # 실제 화면에서 몇 프레임 돌려 오류가 없는지
 t.evaluate("build(17)");t.wait_for_timeout(600)
 assert not errors,errors
 b.close()
print('npc ok: 5 expressions saved/resumed/synced, NPCs in',len(report['counts']),'places, bubbles, soft collision')
