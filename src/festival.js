// Choices are separate from quiz rewards. A replay only resets this story.
const production=[
 {place:26,where:'4층 방송스튜디오',title:'사라진 오프닝',intro:'개막 30분 전, 숲의 풍경을 담은 첫 장면이 통째로 검게 나왔다. 남은 시간에 한 가지 대체 장면을 만들 수 있다.',
  actions:[
   ['방송부가 찍은 나뭇잎을 리듬에 맞춰 편집한다','잎맥이 박자에 맞춰 빛나는 영상','첫 음이 울리자 잎맥이 번개처럼 갈라졌다. 관객들이 박자를 따라 손뼉을 친다.'],
   ['관객이 보낸 한 줄 소원을 자막으로 엮는다','관객의 소원이 흐르는 자막','두 번째 줄에서 누군가 “내가 쓴 거야!” 하고 외쳤다. 관객들이 다음 문장을 기다린다.'],
   ['리허설 영상을 골라 무대 순서와 함께 보여 준다','무대 순서를 담은 예고편','다음 순서를 확인한 관객들이 보고 싶은 공연 시간을 짚으며 일정을 짜기 시작했다.']]},
 {place:36,where:'5층 아트홀',title:'뜻밖의 긴 줄',intro:'오프닝이 끝나자 관객이 전시 입구에 몰렸다. 입장 정원은 그대로다. 기다리는 친구들을 위해 무엇을 준비할까?',
  actions:[
   ['대기 공간 벽에 작품의 확대 장면을 비춘다','벽을 채운 숨은 그림','작은 그림 속에 숨어 있던 나침반이 벽 하나를 채웠다. 원본에서 찾아보겠다는 관객이 늘었다.'],
   ['다음 관객에게 건넬 짧은 감상 카드를 받는다','손에서 손으로 이어진 감상 카드','“왼쪽 아래를 꼭 봐.” 먼저 나온 친구의 한 줄이 다음 관객의 작은 미션이 됐다.'],
   ['입장 시간을 나눈 예약표를 배부한다','다른 부스도 둘러볼 수 있는 시간표','예약표를 받은 관객들이 빈 시간에 다른 부스를 둘러보고 돌아왔다. 긴 줄이 짧아졌다.']]},
 {place:32,where:'5층 음악실',title:'마지막 60초',intro:'마지막 무대에 쓸 수 있는 시간이 딱 1분 남았다. 축제를 어떤 장면으로 기억하게 할까?',
  actions:[
   ['음악이 고조될 때 북극성 영상을 펼친다','빛과 음악이 겹친 피날레','마지막 음과 함께 별이 터졌다. 조명이 꺼진 뒤에도 객석에는 잠시 별빛의 잔상이 남았다.'],
   ['관객과 출연진이 후렴을 번갈아 부른다','객석과 무대가 주고받은 후렴','무대가 한 소절을 부르자 객석이 다음 소절을 받았다. 반주가 끝나도 노래는 이어졌다.'],
   ['각 부스의 하이라이트를 10초씩 여섯 컷으로 잇는다','여섯 장면의 축제 기록','무대 뒤에서 일하던 스태프까지 화면에 등장했다. 마지막 컷이 정확히 60초에 닫혔다.']]}
]
const roles=[
 ['무대 연출가','빛과 소리로 눈길을 붙잡은 축제','#a697ff'],
 ['관객 기획자','관객이 직접 이야기를 만든 축제','#ffad9c'],
 ['현장 총괄','사람과 시간을 세심하게 이어 준 축제','#7de2d5'],
 ['융합 프로듀서','연출과 참여, 운영이 어우러진 축제','#ffdc86']]
let scriptPath=[],collection=0
function roleFor(a){
 const i=[0,1,2].find(n=>a.filter(v=>v===n).length>=2)
 return i===undefined?3:i
}
function restoreScript(d){
 const path=d.scriptPath
 if(Array.isArray(path)&&path.length<=3&&path.every(n=>[0,1,2].includes(n)))scriptPath=path.slice()
 collection=(d.collection|0)&15
}
function storyLabel(){
 return scriptPath.length===3?'나의 축제 기획 카드 보기':'축제 기획단　'+scriptPath.length+' / 3'
}
function showScript(){
 if(book.open)book.close()
 const chapter=scriptPath.length
 if(chapter===3){resultCard();return}
 const sceneData=production[chapter],previous=chapter?production[chapter-1].actions[scriptPath[chapter-1]][1]:''
 if(idx!==sceneData.place){shut();travel(sceneData.place)}
 fx_panel('friend',sceneData.title,(previous?'지난 선택 · '+previous+'\n':'')+sceneData.intro)
 $('gladeLine').textContent='기획단 '+(chapter+1)+' / 3　·　'+sceneData.where
 fx_glade.classList.add('planning')
 for(let j=0;j<3;j++){
  const k=(j+chapter)%3
  fx_action(sceneData.actions[k][0],()=>{
   if(scriptPath.length!==chapter)return
   scriptPath.push(k)
   if(scriptPath.length===3)collection|=1<<roleFor(scriptPath)
   save();bell()
   fx_panel('friend',sceneData.actions[k][1],sceneData.actions[k][2])
   $('gladeLine').textContent=sceneData.where+'　·　선택 저장됨'
   fx_action(chapter===2?'내 기획 카드 받기':'다음 현장　·　'+production[chapter+1].where,showScript,'gold')
   fx_action('학교 탐험으로 돌아가기',shut,'wide')
  },'wide decision')
 }
}
function resultCard(){
 const id=roleFor(scriptPath),[name,desc,color]=roles[id]
 fx_panel('friend',name,desc+'\n발견한 역할 '+roles.filter((_,i)=>collection&(1<<i)).length+' / 4')
 cancelAnimationFrame(fx_animId);fx_freeze=true
 const art=document.createElement('canvas');art.width=900;art.height=1120
 const g=art.getContext('2d')
 const bg=g.createLinearGradient(0,0,0,1120);bg.addColorStop(0,'#10172e');bg.addColorStop(.55,'#114136');bg.addColorStop(1,'#041f1d')
 g.fillStyle=bg;g.fillRect(0,0,900,1120)
 for(let i=0;i<115;i++){
  g.fillStyle=i%2?color:'#ffe5ab';g.globalAlpha=.2+(i%7)*.1
  g.beginPath();g.arc((i*321)%890,(i*131)%1110,1+i%3,0,7);g.fill()
 }
 g.globalAlpha=1;g.strokeStyle=color;g.lineWidth=3
 for(let d of [26,37])g.strokeRect(d,d,900-2*d,1120-2*d)
 function write(t,y,size,c='#ffedc3'){g.fillStyle=c;g.font='bold '+size+'px system-ui';g.textAlign='center';g.fillText(t,450,y,790)}
 write('제33회 한일 늘푸름제   /   축제 기획단',112,32)
 rose(g,450,249,93);write(name,433,74,color);write(desc,503,32)
 scriptPath.forEach((k,j)=>{
  const m=production[j]
  write('0'+(j+1)+'　'+m.where,610+j*123,25,color)
  write(m.actions[k][1],660+j*123,34)
 })
 write(person()+'   ✦   김해한일여자고등학교',1032,31)
 const img=$('snapshot');img.src=art.toDataURL();img.alt='축제 기획단 · '+name;img.hidden=false;fx_stage.hidden=true
 const file=document.createElement('a');file.href=img.src;file.className='gold';file.download='Hanil33-Role-'+id+'.png';file.textContent='기획 카드 저장 ↓';fx_options.append(file)
 fx_action('다른 선택 해보기',()=>{
  fx_panel('friend','새로운 기획을 시작할까요?','지금 카드는 새 결과로 바뀌어요. 발견한 역할, 별빛, 도장과 보물은 유지돼요.')
  fx_action('새 기획 시작',()=>{scriptPath=[];save();showScript()},'gold')
  fx_action('기존 카드로 돌아가기',resultCard,'wide')
 },'wide')
 fx_action('발견한 역할 확인',()=>{$('gladeCopy').textContent=roles.map(([r],i)=>collection&(1<<i)?'✓ '+r:'◇ 미발견').join('\n')},'wide')
 $('gladeLine').textContent='기획단　·　세 장면 완성'
}
$('productionBtn').onclick=showScript
