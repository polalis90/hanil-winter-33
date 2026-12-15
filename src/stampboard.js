// 12차: 수정 도장판(도장이 하나씩 찍혀 모이는 모습), 게임 전 프롤로그, 선착순 간식 안내.
const giftNote='🎁 선착순 20명 간식 선물! 별빛 33개와 수정 도장 8개를 모두 모아 인증서를 받은 뒤, 인증서 화면을 들고 교육연구부 신승혜 선생님을 찾아오세요. 소정의 간식 선물을 드려요.'
const stampPlace=id=>(names[id].startsWith(floorOf(id)+'층')?'':floorOf(id)+'층 ')+names[id]+(booths[id]?' · '+booths[id].name:'')
;(()=>{const st=document.createElement('style');st.textContent=`
.stampBoard{background:radial-gradient(circle at 50% 30%,#fff6dc,#f1deb0);border:3px double #b8863c;border-radius:16px;padding:12px 10px 10px;margin:10px 0;color:#4a2f12;text-align:center}
.stampBoard h4{margin:0 0 8px;font:800 15px system-ui;color:#7a3a12;letter-spacing:1px}
.stampBoard .grid{display:grid;grid-template-columns:repeat(4,1fr);gap:7px}
.stampBoard .cell{position:relative;aspect-ratio:1;border:2px dashed #c9a56a;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;font:700 10px/1.15 system-ui;color:#a5865a;padding:3px;word-break:keep-all;overflow:hidden}
.stampBoard .cell b{font-size:12px;color:#8a6a3c}
.stampBoard .cell.on{border:3px solid #c8323a;color:#c8323a;background:#fff1f0b0;transform:rotate(-11deg);box-shadow:inset 0 0 0 3px #fff6dc,inset 0 0 0 5px #c8323a99}
.stampBoard .cell.on b{color:#c8323a;font-size:17px}
.stampBoard .cell.on::after{content:'';position:absolute;inset:0;border-radius:50%;background:repeating-radial-gradient(circle at 30% 40%,#fff0 0 3px,#fff5 3px 4px)}
.stampBoard .count{margin-top:9px;font:800 16px system-ui;color:#7a3a12}
.stampBoard .next{font:600 12px system-ui;color:#6b5434;margin-top:3px}
@media(prefers-reduced-motion:no-preference){.stampBoard .cell.new{animation:stampIn .75s cubic-bezier(.2,1.6,.4,1) both}
@keyframes stampIn{0%{transform:scale(2.6) rotate(-35deg);opacity:0}55%{transform:scale(.88) rotate(-8deg);opacity:1}75%{transform:scale(1.08) rotate(-12deg)}100%{transform:scale(1) rotate(-11deg)}}
.stampBoard.shake{animation:boardShake .45s .35s both}@keyframes boardShake{0%,100%{transform:none}30%{transform:translateY(3px)}60%{transform:translateY(-2px)}}}
#guide .slides{position:relative;min-height:236px}#guide .slide{display:none}#guide .slide.on{display:block}
#guide .slideNav{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:4px 0 8px}
#guide .slideNav button{width:auto;margin:0;padding:8px 14px;background:#1d4a3d;color:#ffe3a2;border:1px solid #c9ad65}
#guide .dots{display:flex;gap:6px}#guide .dots i{width:8px;height:8px;border-radius:50%;background:#ffffff40}#guide .dots i.on{background:#ffd56b}
#guide .gift{background:linear-gradient(135deg,#ffe9ad,#ffc9c9);color:#4a2412;border-radius:14px;padding:10px 12px;font:700 13px/1.5 system-ui;margin:6px 0 10px;word-break:keep-all;box-shadow:0 0 0 2px #fff4 inset}
#guide .places{margin:4px 0 8px;padding-left:0;list-style:none;font:600 13px/1.6 system-ui}#guide .places li::before{content:'◆ ';color:#66dcff}
#journal .gift,#task .gift{background:linear-gradient(135deg,#ffe9ad,#ffc9c9);color:#4a2412;border-radius:12px;padding:9px 11px;font:700 12px/1.5 system-ui;margin:8px 0;word-break:keep-all}
`;document.head.append(st)})()
function stampBoard(newId){
 const box=document.createElement('div');box.className='stampBoard'+(newId?' shake':'')
 const h=document.createElement('h4');h.textContent='◆ 늘푸름 수정 도장판 ◆';box.append(h)
 const grid=document.createElement('div');grid.className='grid'
 for(const id of stamps){
  const c=document.createElement('div'),on=seals.has(id)
  c.className='cell'+(on?' on':'')+(id===newId?' new':'');c.title=stampPlace(id)
  const b=document.createElement('b');b.textContent=on?'◆':floorOf(id)+'층'
  const s=document.createElement('span');s.textContent=on?names[id].replace(/ ·.*$/,''):names[id].replace(/ ·.*$/,'')
  c.append(b,s);grid.append(c)
 }
 box.append(grid)
 const n=document.createElement('div');n.className='count';n.textContent='수정 도장 '+seals.size+' / 8'+(seals.size===8?'  완성!':'')
 const next=stamps.find(k=>!seals.has(k)),x=document.createElement('div');x.className='next'
 x.textContent=next===undefined?(got.size===33?'북극성 엔딩과 인증서를 확인하세요!':'별빛 33개도 모으면 북극성 엔딩!'):'다음 도장 → '+stampPlace(next)
 box.append(n,x);return box
}
function giftBox(){const d=document.createElement('div');d.className='gift';d.textContent=giftNote;return d}
// ── 프롤로그: 게임 안내 창을 넘겨 보는 이야기로 ──
function prologue(){
 const wrap=$('prologue');if(!wrap)return
 const places=stamps.map(stampPlace)
 const slides=[
  ['🌌 프롤로그','늘푸른 숲을 비추던 <b>북극성</b>이 산산이 흩어졌어요. 학교 곳곳에 <b>금빛 별빛 33개</b>와 <b>파란 수정 8개</b>로 숨어 버렸죠.<br>제33회 한일 늘푸름제가 밝게 열리도록, 탐험가가 되어 빛을 다시 모아 주세요!'],
  ['★ 별빛 33개 모으는 법','본관 33곳에 <b>금빛 별</b>이 떠 있어요. 별에 <b>가까이 걸어가면</b> 바로 모여요.<br>그중 8곳은 <b>일반 퀴즈</b>를 맞혀야 해요: 도서관, 기초간호실습실 Ⅰ, 요양지원실습실, 가온 스터디카페, PBL실, 방송스튜디오, 무한공방, 음악실.<br>별관의 <b>CU 편의점</b>과 <b>2층 대강당 무대 위</b>에도 별빛이 숨어 있어요!<br>지도의 ☆는 아직 못 찾은 별빛, ？는 퀴즈 별빛이에요.'],
  ['◆ 수정 도장 8개 받는 법','파란 <b>수정</b>을 누르거나 가까이 가면 문제가 나와요. <b>1문제만 맞히면 도장 쾅!</b> 힌트와 <b>🔄 다른 문제로 바꾸기</b>도 있어요.<ul class="places">'+places.map(t=>'<li>'+t+'</li>').join('')+'</ul>지도의 <b>도장 여행</b>을 누르면 다음 수정으로 바로 가요(지름길).'],
  ['🌟 북극성 엔딩과 인증서','별빛 <b>33개</b> + 수정 도장 <b>8개</b>를 모두 모으면 <b>북극성 엔딩</b>이 열리고 <b>탐험가 인증서</b>를 받아요. 인증서에는 <b>완료 시각</b>이 찍혀요.<br>오른쪽 아래 <b>💾 저장</b>을 누르면 나중에 이어서 할 수 있어요.'],
  ['🎁 선착순 20명 간식 선물','<div class="gift">'+giftNote.replace('🎁 ','')+'</div>인증서 이미지를 저장해 두거나 인증서 화면을 열어 보여 주세요.'],
  ['🧭 탐험 팁','방향키를 길게 눌러 걷고 화면을 끌어 둘러보세요. 지도에서 장소를 고르거나 계단으로 이동해요.<br>🍃 루미·수첩·도장 여행의 <b>지름길(바로 이동)은 5번까지</b>예요. 그다음엔 길 힌트를 알려 줘요.<br>💺 의자 근처에서 <b>앉기</b> 버튼이나 의자를 누르면 앉을 수 있어요.<br>🌿 미니맵 아래 <b>루미</b>를 눌러 보물상자를 찾고 친구와 사진을 남겨요.<br>✦ 수첩의 <b>축제 기획단</b>에서 나만의 기획 카드를 만들어 보세요.']
 ]
 wrap.innerHTML='<div class="slides">'+slides.map(([t,b],k)=>'<div class="slide'+(k?'':' on')+'"><b>'+t+'</b><p>'+b+'</p></div>').join('')+'</div><div class="slideNav"><button type="button" data-prev>◀ 이전</button><span class="dots">'+slides.map((_,k)=>'<i'+(k?'':' class="on"')+'></i>').join('')+'</span><button type="button" data-next>다음 ▶</button></div>'
 let at=0;const show=k=>{at=Math.max(0,Math.min(slides.length-1,k));wrap.querySelectorAll('.slide').forEach((e,j)=>e.classList.toggle('on',j===at));wrap.querySelectorAll('.dots i').forEach((e,j)=>e.classList.toggle('on',j===at))
  wrap.querySelector('[data-prev]').disabled=!at;wrap.querySelector('[data-next]').textContent=at===slides.length-1?'처음부터 ↺':'다음 ▶'}
 wrap.querySelector('[data-prev]').onclick=()=>show(at-1);wrap.querySelector('[data-next]').onclick=()=>show(at===slides.length-1?0:at+1)
 wrap.show=show;show(0)
}
