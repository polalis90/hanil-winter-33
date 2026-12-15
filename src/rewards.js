const answered=new Set()
const crystalTotal=quiz.filter(q=>missions.has(q.room)).length
let practice=false
function ask(review=-1,again=false){
 if(task.open&&!again)return
 practice=review>=0
 if(!practice&&!star.visible)return
 task.classList.remove("complete");task.querySelectorAll('.stampSlot').forEach(e=>e.remove())
 clear()
 const special=practice||missions.has(idx)
 const pool=quiz.map((q,i)=>q.room===idx?i:-1).filter(i=>i>=0)
 const easy=pool.filter(i=>quiz[i].trend)
 if(!practice)picks[idx]??=(easy.length?easy:pool)[Math.floor(Math.random()*(easy.length||pool.length))]
 save()
 const slot=practice?review:picks[idx],q=quiz[slot],choices=[q.answer,...q.wrong]
 for(let i=3;i>0;i--){let j=Math.floor(Math.random()*(i+1));[choices[i],choices[j]]=[choices[j],choices[i]]}
 $('typeLabel').textContent=(q.trend?'✨ 트렌드　':'')+(practice?'◆ 추가 도전':special?'◆ 수정 도장':'★ 일반 퀴즈')+'　·　'+names[q.room]
 $('question').textContent=q.question
 $('response').textContent=''
 $('tip').hidden=false
 $('tip').onclick=()=>{$('response').textContent='힌트 · '+q.hint}
 $('answers').replaceChildren()
 const swap=$('swapQ');swap.hidden=practice||pool.length<2
 swap.onclick=()=>{if(!task.open||practice)return;picks[idx]=pool[(pool.indexOf(picks[idx])+1)%pool.length];save();sfx('talk');ask(-1,true)}
 for(const text of choices){
  const el=button(text,()=>{
   if(el.disabled||!task.open||!el.isConnected)return
   if(text!==q.answer){el.disabled=true;sfx('wrong');$('response').textContent='다시 도전해 보세요! '+q.hint;task.scrollTop=0;return}
   if(special)answered.add(slot)
   if(practice){
    save();bell();$('tip').hidden=true;$('swapQ').hidden=true;$('answers').replaceChildren()
    $('question').textContent='정답!　'+answered.size+' / '+crystalTotal
    $('response').textContent=q.answer+'\n'+q.explanation
    $('back').textContent='문제 목록으로';task.scrollTop=0;return
   }
   if(special){seals.add(idx);if(seals.size===8)stampDate=today()}
   else{got.add(idx);pendingEnd=got.size===33}
   star.visible=false;save();update();bell()
   $('answers').replaceChildren();$('tip').hidden=true;$('swapQ').hidden=true
   $('question').textContent=special?'수정 도장 획득　'+seals.size+' / 8':'별빛 획득　'+got.size+' / 33'
   $('response').textContent='정답 · '+q.answer+'\n'+q.explanation
   $('back').textContent='계속하기'
   if(special){const slot=document.createElement('div');slot.className='stampSlot';slot.append(stampBoard(idx));if(complete())slot.append(giftBox());$('answers').before(slot);sfx('stamp')}
   if(special&&seals.size===8){$('answers').append(button(complete()?'북극성 엔딩 보기':'도장 완성 · 인증서 보기',()=>{if(complete()){task.close();finale()}else certificate()}));$('back').textContent='나중에 수첩에서 보기'}
   task.scrollTop=0
  })
  $('answers').append(el)
 }
 $('back').textContent=practice?'문제 목록으로':'나중에 풀기';if(!task.open)task.showModal();task.scrollTop=0
}
$('back').onclick=()=>task.close()
task.onclose=()=>{
 if(task.open)return
 if(practice){practice=false;drillList();return}
 if(star.visible&&(missions.has(idx)||starsQuiz.includes(idx)))skippedRoom=idx
 if(pendingEnd){pendingEnd=false;finish();return}
 if(complete()&&!endingSeen&&$('cover').hidden)finale()
}
function certificate(){
 if(seals.size!==8)return
 clear();task.querySelectorAll('.stampSlot').forEach(e=>e.remove())
 const c=document.createElement('canvas');c.width=900;c.height=1200
 const g=c.getContext('2d'),grad=g.createRadialGradient(450,380,20,450,440,830)
 grad.addColorStop(0,'#275948');grad.addColorStop(.7,'#0d3029');grad.addColorStop(1,'#031817')
 g.fillStyle=grad;g.fillRect(0,0,900,1200)
 for(let i=0;i<180;i++){g.fillStyle='rgba(255,224,141,'+(.18+.6*(i%5)/5)+')';g.beginPath();g.arc(i*317%900,i*137%1200,i%4+.3,0,7);g.fill()}
 for(let j=0;j<3;j++)for(let x=0;x<980;x+=38){
  g.fillStyle=['#18483d','#10382e','#06251f'][j]
  const h=100+Math.abs(x-450)*.58+50*Math.sin(x*4)-j*44
  for(let k=0;k<4;k++){let y=1200-h+k*h*.17,s=20+k*13
   g.beginPath();g.moveTo(x,y);g.lineTo(x-s,y+h*.5);g.lineTo(x+s,y+h*.5);g.fill()}
 }
 for(let v of [30,43]){g.strokeStyle='#dab36d';g.lineWidth=v===30?5:2;g.strokeRect(v,v,900-2*v,1200-2*v)}
 for(let x of [50,850])for(let y of [50,1150])rose(g,x,y,28)
 rose(g,450,195,92)
 function line(t,y,size,color='#f9dea4',x=450){g.textAlign='center';g.fillStyle=color;g.font='bold '+size+'px serif';g.fillText(t,x,y,780)}
 line('제33회 한일 늘푸름제',347,34);line('축제 탐험가 인증서',458,76)
 line(person(),585,54,'#fff8db');line('여덟 개의 마법 수정을 찾아',684,32);line('늘푸른 숲에 지혜의 빛을 되돌렸습니다.',736,32)
 for(let i=0;i<8;i++)rose(g,170+i*80,825,29)
 line(got.size===33?'별빛  33 / 33　·　수정 도장  8 / 8':'수정 도장  8 / 8',915,30);line(got.size===33&&doneAt?'완료 시각　'+doneAt:stampDate||today(),1010,got.size===33&&doneAt?30:28);line('김해한일여자고등학교',1090,34)
 const img=new Image();img.id='certImg';img.alt=person()+' 축제 탐험가 인증서';img.src=c.toDataURL()
 const link=document.createElement('a');link.href=img.src;link.download='Hanil33-'+($('nick').value||'forest')+'.png';link.textContent='인증서 이미지 저장 ↓'
 task.classList.toggle('complete',got.size===33)
 $('typeLabel').textContent=got.size===33?'✦ 북극성이 숲을 밝혔어요 ✦':'✦　여덟 개의 수정 도장 완성　✦';$('question').textContent='';$('tip').hidden=true
 $('response').textContent='저장 버튼이 작동하지 않으면 이미지를 길게 눌러 보세요.'+(got.size===33?'\n\n'+giftNote:'')
 $('answers').replaceChildren(img,link);$('back').textContent='탐험 계속하기'
 if(!task.open)task.showModal()
 task.scrollTop=0
}
function finish(){if(got.size===33){clear();$('card').hidden=false;bell();$('story').className='win';$('headline').textContent='숲이 깨어났어요!';$('plot').innerHTML='✦ 별빛 33 / 33 ✦<br>모험가가 밝혀 준 길을 따라<br>서른세 번째 늘푸름제가 시작됩니다.';$('go').textContent=complete()&&!endingSeen?'북극성 엔딩 보기':seals.size===8?'인증서 보기':'축제 도장 모으기';$('cover').hidden=false;return}}
