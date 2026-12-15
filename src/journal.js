const starsQuiz=[...new Set(quiz.filter(q=>q.room<33).map(q=>q.room))]
// 수정 도장 8곳: 1층 행정실·산학협력실, 2층 교무실, 3층 1-4·3-1, 4층 2-8·학생 쉼터, 5층 아트홀 입구(층 순서)
const stampOrder=[75,77,42,49,55,71,72,35],stampSet=new Set(quiz.filter(q=>q.room>=33).map(q=>q.room))
const stamps=stampOrder.filter(r=>stampSet.has(r))
// 예전 저장(4·5층 도장)의 장소 번호를 새 장소로 옮긴다
const stampMove={33:49,34:71,36:55,37:75,73:77,74:42}
// 13차: 별빛 두 개를 별관으로 옮겼다(가온 창가 복도 16 → CU 편의점 80, 음악실 입구 31 → 2층 대강당 81). 저장에는 원래 번호(16·31)로 남는다
const starMove={16:80,31:81},starRoom=k=>starMove[k]??k
const starAt=i=>{for(const k in starMove)if(starMove[k]===i)return +k;return i<33&&!(i in starMove)?i:-1}
// 루미·수첩·지도의 바로 이동(지름길)은 5번까지, 그 뒤에는 길 힌트만
const WARP_MAX=5;let warps=0
const missions=new Set(stamps)
const visited=new Set(),seals=new Set(),picks={}
let original=star.geometry,gem=new T.OctahedronGeometry(.62),skippedRoom=-1
let stampDate='',doneAt='',legacyDone=false,canWrite=true,saveTime='',pendingEnd=false,saveEnabled=false
const key='hanil33-main-v1',book=$('journal'),task=$('task')
const floors=[
 [0],[1,41,75,76,2,77,3,4,5,6,7,8,9],[10,42,59,...lower,44,45,46,78,11],
 [12,...juniors,54,...seniors,14,15,16,17],[18,...year2,72,73,74,19,20,21,22,23,24,25,26,27,28],
 [29,30,31,32,33,34,35,36,37],[79,80,81]]
const locations=floors.flat()
const floorOf=id=>id>=79?(id===81?2:1):floors.findIndex(v=>v.includes(id))
const floorName=id=>(id>=79?'별관 ':'')+floorOf(id)+'층'
const solved=id=>missions.has(id)?seals.has(id):got.has(id)
const person=()=>'탐험가'+($('nick').value?' '+$('nick').value:'')
function fullTime(){
 return new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',year:'numeric',month:'long',day:'numeric',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).format(new Date())
}
function today(){
 return new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',year:'numeric',month:'long',day:'numeric'}).format(new Date())
}
function save(){
 if(!saveEnabled||!entered)return
 if(!doneAt&&!legacyDone&&complete())doneAt=fullTime()
 try{
  const data={scriptPath,collection,answered:[...answered],loot,costume,endingSeen,stars:[...got],seals:[...seals],visited:[...visited],picks,stampDate,doneAt,warps,room:idx,
   choice,nick:$('nick').value,at:Date.now(),stairFrom,gaonOrigin}
  localStorage.setItem(key,JSON.stringify(data));canWrite=true
  saveTime=new Date(data.at).toLocaleTimeString('ko-KR',{hour:'2-digit',minute:'2-digit'})
 }catch{canWrite=false}
 showSaved()
}
// 어디서든 보이는 저장 버튼: 누르면 즉시 저장하고 결과를 버튼에 표시한다.
let savedFlash
function showSaved(flash=false){
 const btn=$('saveBtn');btn.hidden=!entered
 btn.classList.toggle('fail',!canWrite)
 $('saveStamp').textContent=canWrite?(saveTime?saveTime.replace(/^(오전|오후) /,''):'자동 저장'):'저장 불가'
 if(!flash)return
 clearTimeout(savedFlash);btn.classList.toggle('done',canWrite)
 $('saveLabel').textContent=canWrite?'✓ 완료':'⚠ 불가'
 $('hint').textContent=canWrite?'저장 완료 · 이 브라우저에서 이어서 할 수 있어요':'저장이 막힌 브라우저예요 · 창을 닫으면 기록이 사라져요'
 savedFlash=setTimeout(()=>{btn.classList.remove('done');$('saveLabel').textContent='💾 저장';update()},2200)
}
function saveNow(){
 save();showSaved(true)
 if(book.open)$('saveInfo').textContent=canWrite?'✓ 이 브라우저에 저장됨 · '+saveTime:'저장할 수 없어요. 이 창을 닫으면 기록이 사라져요.'
}
$('saveBtn').onclick=saveNow
$('saveBook').onclick=saveNow
$('saveMap').onclick=()=>{saveNow();$('location').textContent=canWrite?'✓ 저장했어요 · '+saveTime:'저장할 수 없는 브라우저예요'}
function arrived(i){
 if(!saveEnabled)return
 visited.add(i);save()
}
function initSave(){
 let d
 try{
  localStorage.setItem(key+'-test','1');localStorage.removeItem(key+'-test')
  d=JSON.parse(localStorage.getItem(key)||'null')
 }catch{canWrite=false;$('play').textContent='게임 안내 · 자동 저장 불가';return}
 if(!d||!locations.includes(d.room)||!Array.isArray(d.stars)||!Array.isArray(d.seals)||!Array.isArray(d.visited))return
 const restore=()=>{
  restoreScript(d)
  for(let k of d.stars)if(Number.isInteger(k)&&k>=0&&k<33)got.add(k)
  for(let k of d.seals){k=stampMove[k]??k;if(missions.has(k))seals.add(k)}
  for(let k of d.visited)if(locations.includes(k))visited.add(k)
  for(const k of Array.isArray(d.answered)?d.answered:[])if(Number.isInteger(k)&&missions.has(quiz[k]?.room))answered.add(k)
  for(const [r,v] of Object.entries(d.picks&&typeof d.picks==='object'?d.picks:{})){const nr=stampMove[r]??+r;if(Number.isInteger(v)&&quiz[v]?.room===nr)picks[nr]=v}
  stampDate=typeof d.stampDate==='string'?d.stampDate.slice(0,30):''
  warps=Math.max(0,Math.min(WARP_MAX,d.warps|0))
  doneAt=typeof d.doneAt==='string'?d.doneAt.slice(0,40):'';legacyDone=!doneAt&&complete()
  stairFrom=d.stairFrom===5?5:1;gaonOrigin=d.gaonOrigin===12?12:14
  choice.forEach((_,j)=>{const v=d.choice?.[j];if(Number.isInteger(v)&&v>=0&&v<sets[j].length-1)choice[j]=v})
  $('nick').value=/^\d{5}$/.test(d.nick)?d.nick:''
  document.querySelector('header small').textContent=person()
  loot=(d.loot|0)&7;endingSeen=d.endingSeen===true
  paint();wear([1,2,3].includes(d.costume)&&loot&(1<<(d.costume-1))?d.costume:0);$('resumeBox').close();playMusic()
  entered=true;lobby.hidden=true;fit();saveEnabled=true
  preview.dispose();preview.domElement.remove()
  build(d.room);$('radar').hidden=false;showSaved()
 }
 $('lastSave').textContent=names[d.room]+' · 별빛 '+d.stars.length+'/33 · 도장 '+d.seals.length+'/8'
 $('resume').onclick=restore
 $('resumeBox').oncancel=e=>e.preventDefault()
 $('resumeBox').showModal()
}
function resetPrompt(){clear();$('eraseBox').showModal()}
$('newStart').onclick=resetPrompt
$('restart').onclick=resetPrompt
$('cancelErase').onclick=()=>$('eraseBox').close()
$('eraseNow').onclick=()=>{
 saveEnabled=false
 try{localStorage.removeItem(key)}catch{}
 stopParty();location.reload()
}
addEventListener('pagehide',save)
document.addEventListener('visibilitychange',()=>{if(document.hidden)save()})
function button(label,fn){
 let el=document.createElement('button');el.textContent=label;el.onclick=fn;return el
}
function travel(id){
 if(book.open)book.close()
 if($('modal').open)$('modal').close()
 clear();build(id)
}
function openBook(){
 clear()
 $('productionBtn').textContent=storyLabel()
 $('drillBtn').textContent='수정 퀴즈 추가 도전　'+answered.size+' / '+crystalTotal
 $('traveller').textContent=person()+'　/　'+names[idx]
 const stats=[['별빛',got.size,33],['수정 도장',seals.size,8],['일반 퀴즈',starsQuiz.filter(solved).length,8],['방문 장소',visited.size,locations.length]]
 $('stats').innerHTML=stats.map(([label,val,max])=>'<div>'+label+'<b>'+val+' / '+max+'</b><progress value="'+val+'" max="'+max+'"></progress></div>').join('')
 $('saveInfo').textContent=canWrite?'✓ 이 브라우저에 저장됨 · '+saveTime:'저장할 수 없어요. 이 창을 닫으면 기록이 사라져요.'
 for(const [id,list] of [['stamps',stamps],['regularList',starsQuiz]]){
  const dest=$(id);dest.replaceChildren()
  for(const k of list){
   const el=button((solved(k)?'✓ ':id==='stamps'?'◇ ':'☆ ')+(names[k].startsWith(floorOf(k)+'층')?names[k]:floorOf(k)+'층 '+names[k]),()=>warpTo(k,()=>book.close(),el))
   if(solved(k))el.classList.add('earned')
   dest.append(el)
  }
 }
 let next=[...Array(33).keys(),...stamps].find(k=>!solved(k));if(next!==undefined)next=starRoom(next)
 $('nextQuest').textContent=next===undefined?'모든 임무 완료 · 인증서 보기':warps<WARP_MAX?'다음 목표　'+names[next]+' → (지름길 '+(WARP_MAX-warps)+'번 남음)':'다음 목표 힌트 · '+names[next]
 $('nextQuest').onclick=()=>{if(next===undefined){book.close();certificate();return}if(warps<WARP_MAX){book.close();guidedGo(next)}else $('nextQuest').textContent='💡 '+wayHint(next)}
 $('getCert').hidden=seals.size!==8;$('seeStars').hidden=got.size!==33
 $('stampBoardBook').replaceChildren(stampBoard(),giftBox())
 $('forestEnd').hidden=!complete();book.showModal();book.scrollTop=0
}
$('forestEnd').onclick=()=>{book.close();finale()}
$('score').onclick=openBook
$('dismissBook').onclick=()=>book.close()
$('getCert').onclick=()=>{book.close();certificate()}
$('seeStars').onclick=()=>{book.close();finish()}
$('allPlaces').onclick=()=>{book.close();menu()}
$('radar').onclick=()=>menu()
$('bookLink').onclick=()=>{$('modal').close();openBook()}
function menu(){
 clear()
 const list=$('list');list.replaceChildren()
 $('title').textContent='모험 지도'
 $('location').textContent=(idx?floorName(idx)+' · ':'')+names[idx]+'　'+visited.size+'/'+locations.length+'곳 방문　·　'+(warps<WARP_MAX?'바로 이동 '+(WARP_MAX-warps)+'번 남음':'바로 이동을 다 썼어요(누르면 힌트)')
 drawMap($('largeMap'))
 for(const [n,rooms] of floors.entries()){
  const title=document.createElement('h4')
  title.textContent=(n===6?'별관 (급식소 · CU · 대강당)':n?n+'층':'야외')+'　'+rooms.filter(k=>visited.has(k)).length+'/'+rooms.length
  list.append(title)
  for(const k of rooms){
   const el=button((k===idx?'● ':visited.has(k)?'✓ ':'○ ')+names[k]+(starAt(k)>=0?(got.has(starAt(k))?' ★':starsQuiz.includes(k)?' ？':' ☆'):missions.has(k)?(seals.has(k)?' ◆':' ◇'):''),()=>warpTo(k,()=>modal.close(),el))
   if(visited.has(k))el.classList.add('seen')
   if(idx===k)el.classList.add('current')
   list.append(el)
  }
 }
 $('quick').textContent=seals.size===8?'인증서 보기':warps<WARP_MAX?'도장 여행 · 다음 파란 수정 '+seals.size+' / 8 → (지름길 '+(WARP_MAX-warps)+'번)':'다음 파란 수정 힌트 보기 · '+seals.size+' / 8'
 modal.showModal();modal.scrollTop=0
}
$('quick').onclick=()=>{const n=stamps.find(k=>!seals.has(k));if(!n){modal.close();certificate();return}if(warps<WARP_MAX){modal.close();guidedGo(n)}else $('location').textContent='💡 '+wayHint(n)}
$('menu').onclick=()=>menu();$('close').onclick=()=>modal.close()
let lastMap=0
function drawMap(canvas){
 const g=canvas.getContext('2d'),W=canvas.width,H=canvas.height,small=W<300
 const right=w,far=idx?8.7:24
 const X=x=>15+(W-30)*(x+right)/(right*2),Z=z=>15+(H-30)*(z+9)/(far+9)
 g.fillStyle='#08251f';g.fillRect(0,0,W,H)
 g.fillStyle='#225349';g.fillRect(12,12,W-24,H-24)
 g.fillStyle='#17352f';for(let [x,z,l,m] of walls)g.fillRect(X(x-l),Z(z-m),X(x+l)-X(x-l),Z(z+m)-Z(z-m))
 function mark(x,z,text,color,sz=small?(w>25?13:22):24){
  g.font='bold '+sz+'px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillStyle=color;g.fillText(text,X(x),Z(z))
 }
 const front=doors[idx]||([54,59].includes(idx)?hallRooms(idx).map((id,k)=>[(k-1.5)*5,id]):[])
 for(let [x,n] of front)mark(x,-4.5,visited.has(n)?'▪':'□','#a1ebcf')
 for(let [x] of rear[idx]||[])mark(x,7,'□','#ffc66b')
 for(let [z,n] of sideRooms[idx]||[])mark((idx===41?-1:1)*(w-.45),z,visited.has(n)?'▪':'□','#ffcf5a')
 for(let [x,,sign] of flights[idx]||[])mark(x,-7.4,sign>0?'↑':'↓','#ffffff')
 if([1,5].includes(idx))mark(0,-7,'↑','#fff')
 if(idx===0)mark(0,-7.4,'□','#b8efd5');
 if(idx===1)for(let s of [-1,1])mark(s*5.1,2,'□','#b8efd5')
 if(idx===5)for(let z of labDoors)mark(2.1,z,'□','#b8efd5')
 if(idx&&!doors[idx]&&![1,5,3,6,7,8,13,54,59,73,74].includes(idx)&&!year2.includes(idx)&&!seniors.includes(idx)&&!lower.includes(idx)&&!juniors.includes(idx))mark(0,-7.4,'□','#b8efd5')
 if(idx&&!doors[idx])mark(0,7,'□','#ffc66b')
 if(star.visible)mark(star.position.x,star.position.z,missions.has(idx)?'◆':'★',missions.has(idx)?'#66dcff':'#ffe173',small?29:32)
 g.save();g.translate(X(p.x),Z(p.z));g.rotate(-yaw)
 g.fillStyle='#ff8d71';g.strokeStyle='#fff4d6';g.lineWidth=2;g.beginPath();g.moveTo(0,-13);g.lineTo(9,10);g.lineTo(0,6);g.lineTo(-9,10);g.closePath();g.fill();g.stroke();g.restore()
}

$('drillBtn').onclick=()=>{book.close();drillList()}
function drillList(){
 const grid=$('drills');grid.replaceChildren()
 $('drillCount').textContent='새 문제 '+answered.size+' / '+crystalTotal+'  ·  추가 도전은 도장에 영향을 주지 않아요.'
 for(const id of stamps){
  const title=document.createElement('h3');title.textContent=names[id];grid.append(title)
  if(!seals.has(id)){
   grid.append(button('수정 도장부터 받기 →',()=>warpTo(id,()=>$('study').close())));continue
  }
  const row=document.createElement('div')
  quiz.map((q,i)=>q.room===id?i:-1).filter(k=>k>=0).forEach((k,i)=>{
   const el=button((answered.has(k)?'✓ ':'')+(quiz[k].trend?'✨ ':'')+'문제 '+(i+1),()=>{$('study').close();ask(k)})
   if(answered.has(k))el.className='done'
   row.append(el)
  })
  grid.append(row)
 }
 $('study').showModal()
}
$('endStudy').onclick=()=>{$('study').close();openBook()}
// 15차: 지도·수첩 목록의 장소 이동도 루미 지름길과 같은 5번을 쓴다. 다 쓰면 힌트만(기획단 장면 이동은 이야기라 제외)
function warpTo(k,close,hintEl){if(k===idx){close();toast('✨ 바로 이곳에 있어요! 주위를 둘러보세요',true);return}
 if(warps<WARP_MAX){close();guidedGo(k);return}
 const t='💡 지름길 5번을 다 썼어요. 걸어서 가 보세요 · '+wayHint(k)
 // 목록을 내려 둔 상태에서도 보이도록 누른 버튼 바로 아래에 힌트를 끼운다
 if(hintEl){const h=document.querySelector('.warpHint')||document.createElement('div');h.className='warpHint';h.textContent=t;hintEl.after(h);h.scrollIntoView({block:'nearest'})}else toast(t,true)}
function guidedGo(k){if(k===idx){toast('✨ 바로 이곳에 있어요! 주위를 둘러보세요',true);return true}if(warps>=WARP_MAX)return false;warps++;travel(k);save();toast('🍃 루미의 지름길　남은 횟수 '+(WARP_MAX-warps)+' / '+WARP_MAX,true);return true}
function wayHint(k){
 if(k>=79)return '별관 '+names[k]+' · 잔디광장 오른쪽 별관'+(k===81?' · 급식소 바로 앞 바깥 계단으로 2층에 올라가요':k===79?' · 본관 쪽 첫 번째 문이에요':' · 계단 지나 오른쪽 통유리 가게예요')+(k===81?' (별빛은 무대 위!)':'')
 const via=previous(k),f=floorOf(k)
 return (f?names[k].startsWith(f+'층')?'':f+'층 ':'야외 ')+names[k]+(booths[k]?' · '+booths[k].name:'')+(via!==k&&names[via]?' · '+names[via]+'에서 들어가요':'')+' · 지도에서 층을 보고 계단으로 가 보세요'
}
