// 7차: 1·2학년 반별 축제 부스 꾸미기. 부스 이름과 내용은 축제 안내 페이지의 '부스 탐험' 목록을 따른다.
// 3학년 부스 정보가 오면 같은 형식으로 더한다. open 부스는 책상을 치우고 부스 시설을 놓는다.
const booths={
 13:{name:'말랑말랑 슬랑슬랑',sub:'말랑이 & 슬라임 만들기',c:['#ff8fc8','#7fd9c8'],kind:'slime',open:true,cafe:true},
 47:{name:'칵테일 노래방',sub:'노래방 & 음료',c:['#7b4dff','#ff5fa8'],kind:'karaoke',open:true},
 48:{name:'재혁T의 버블T',sub:'보드게임 & 디저트',c:['#8a5a3c','#e6b980'],kind:'boardgame',open:true,cafe:true},
 49:{name:'팡팡 다트랜드',sub:'풍선다트',c:['#ff5a5a','#ffc93c'],kind:'darts',open:true},
 50:{name:'5늘의 행운 한 스쿱',sub:'행운거북이 & 아이스크림',c:['#46b37a','#ffb3c9'],kind:'icecream',open:true,cafe:true},
 51:{name:'숙이네 미쳤숙',sub:'불닭쌈 & 요아정',c:['#e0322b','#ff9a3c'],kind:'spicy',open:true,cafe:true},
 52:{name:'알bar노',sub:'음료',c:['#1f6fb2','#3fd0c9'],kind:'bar',open:true,cafe:true},
 53:{name:'퇴원 불가',sub:'귀신의 집',c:['#3a0d12','#8e1b22'],kind:'ghost',open:true},
 64:{name:'전애인 파르페',sub:'파르페',c:['#ff7aa8','#ffd6e5'],kind:'parfait',open:true,cafe:true},
 65:{name:'김경쌤드위치',sub:'샌드위치 & 에이드',c:['#f0a63a','#ffe27a'],kind:'sandwich',open:true,cafe:true},
 66:{name:'꾸꾸의 영화관',sub:'영화관',c:['#2a1e4a','#b8282f'],kind:'cinema',open:true},
 67:{name:'입벌려 모찌 들어간다',sub:'과일모찌 & 카페 음료',c:['#f78fb3','#a6dc8c'],kind:'mochi',open:true,cafe:true},
 68:{name:'여리스톤',sub:'워리스톤 만들기',c:['#6c8fb0','#c9b8e8'],kind:'stone',open:true,cafe:true},
 69:{name:'206호의 비밀',sub:'방탈출',c:['#2b2b33','#c8963a'],kind:'escape',open:true},
 70:{name:'엄마 나 오늘 못 들어가',sub:'에어바이킹',c:['#1e88e5','#ffca28'],kind:'viking',open:true},
 71:{name:'꼬치의 달인 뻥!',sub:'퐁듀 & 뻥튀기 아이스크림',c:['#6b3a1e','#ffcf6b'],kind:'skewer',open:true,cafe:true}
}
// 부스 간판: 두 가지 색의 띠 위에 부스 이름과 내용을 쓴다
function boothSign(txt,sub,x,y,z,width,c,angle=0){
 const cv=document.createElement('canvas');cv.width=1024;cv.height=sub?240:180;const g=cv.getContext('2d'),H=cv.height
 const grad=g.createLinearGradient(0,0,1024,0);grad.addColorStop(0,c[0]);grad.addColorStop(1,c[1]);g.fillStyle=grad
 g.beginPath();if(g.roundRect)g.roundRect(6,6,1012,H-12,40);else g.rect(6,6,1012,H-12);g.fill();g.lineWidth=10;g.strokeStyle='#fff6dc';g.stroke()
 g.fillStyle='#fffaf0';g.textAlign='center';g.textBaseline='middle';g.shadowColor='#0007';g.shadowBlur=10
 g.font='900 '+(sub?96:104)+'px system-ui,sans-serif';g.fillText(txt,512,sub?92:H/2+4,940)
 if(sub){g.font='700 54px system-ui,sans-serif';g.fillStyle='#fff1c4';g.fillText(sub,512,182,900)}
 const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace
 const m=new T.Mesh(new T.PlaneGeometry(width,width*H/1024),new T.MeshBasicMaterial({map:t,transparent:true}))
 m.position.set(x,y,z);m.rotation.y=angle;world.add(m);return m
}
const boothHex=s=>parseInt(s.slice(1),16)
// 카페 테이블 자리(가운데 통로 |x|<1.6, 뒤쪽 출구는 비운다). 테이블 윗면 높이는 교실 책상과 같은 .9다
const deskSpots=[];for(const z of [-3.4,-.4,2.6])for(const x of [-5.3,-3.1,3.1,5.3])deskSpots.push([x,z])
const boothChairs={}
const boothTalk={
 13:['슬라임 색깔은 뭘로 할까? 나는 민트!','말랑이를 꾹꾹 누르면 스트레스가 날아가'],
 47:['마이크 잡으면 딱 한 곡만… 아니 두 곡!','여기 칵테일은 과일 맛 무알코올 음료야'],
 48:['보드게임 한 판 하고 버블티 마시자','디저트 먹으면서 하는 보드게임이 최고야'],
 49:['풍선 여러 개 터뜨리면 선물이 있대!','다트는 손목 힘을 빼고 슝!'],
 50:['행운 거북이를 보면 오늘 운이 좋아진대','아이스크림 한 스쿱에 행운도 한 스쿱!'],
 51:['불닭쌈 진짜 매워… 요아정으로 달래야 해','매운맛은 자신 있는 만큼만 골라 봐'],
 52:['알록달록 음료 한 잔 어때?','음료 색이 너무 예뻐서 사진부터 찍었어'],
 53:['퇴원 불가… 한번 들어가면 못 나온대!','무서우면 친구 손 꼭 잡고 들어가'],
 64:['파르페를 층층이 쌓은 게 너무 예뻐','딸기 파르페 먹으러 왔어!'],
 65:['샌드위치랑 에이드 세트 맛있어','에이드는 상큼한 맛으로 골라 봐'],
 66:['팝콘 들고 영화 보러 가자!','상영이 시작되면 휴대폰은 무음!'],
 67:['과일 모찌 한입에 쏙!','모찌랑 카페 음료는 찰떡궁합이야'],
 68:['워리스톤을 문지르면 걱정이 사라진대','돌에 나만의 그림을 그려 봐'],
 69:['206호의 비밀을 풀 수 있을까?','힌트는 벽에 붙은 쪽지에 있대','자물쇠 비밀번호가 뭘까…'],
 70:['에어바이킹 타면 하늘로 날아갈 것 같아!','엄마 나 오늘 못 들어가~ 너무 재밌어!'],
 71:['꼬치에 과일 꽂고 초콜릿 퐁듀!','뻥튀기 아이스크림 바삭바삭!']
}
for(const [id,lines] of Object.entries(boothTalk))roomTalk.unshift([[+id],lines])

function boothRoom(i){
 const bo=booths[i];if(!bo)return
 const [c0,c1]=bo.c.map(boothHex),white=0xfffdfa,cream=0xfaf4ea
 // 정면 위 큰 간판, 양옆과 뒤쪽 가랜드
 boothSign(bo.name,bo.sub,0,4.35,-8.5,5,bo.c)
 const flags=[c0,c1,0xfff1b8,0xffffff]
 for(const s of [-1,1]){B(s*6.28,4.78,0,.02,.02,15.6,0xf4e6c6);for(let k=0,z=-7.6;z<7.7;z+=.62,k++)B(s*6.26,4.62-.07*Math.sin(k*.9),z,.03,.3,.3,flags[k%4])}
 for(let k=0,x=-6;x<6.1;x+=.62,k++)if(Math.abs(x)>2.2)B(x,4.5-.06*Math.sin(k),8.05,.3,.3,.03,flags[(k+1)%4])
 const counter=(x,z,len=3.4,col=c0)=>{B(x,.5,z,len,1,.9,col);B(x,1.04,z,len+.12,.08,1,cream);B(x,.55,z+.46,len-.2,.6,.02,c1);block(x,z,len,.9)}
 const cup=(x,y,z,col,h=.26)=>{B(x,y+h/2,z,.16,h,.16,col);B(x,y+h+.012,z,.17,.025,.17,white);B(x+.03,y+h+.12,z,.025,.24,.025,0xff6f91)}
 const onDesks=f=>deskSpots.forEach(([x,z],k)=>f(x,z,k))
 const wallSign=(txt,x,y,w2,col=bo.c)=>boothSign(txt,'',x,y,-8.46,w2,col)
 const darkFloor=col=>B(0,.006,0,12.9,.01,16.2,col)
 const K=bo.kind
 if(bo.cafe){
  // 카페 가구: 테이블 + 의자 4개(앉을 수 있음), 펜던트 조명, 따뜻한 바닥, 화분
  darkFloor(K==='slime'||K==='stone'?0xe8dcc8:0xd4ae84)
  const chairs=boothChairs[i]=[],top=K==='bar'?0x2b3f55:K==='skewer'?0x7a4a2a:0xf6efe2,leg=K==='skewer'?0x3b2414:0x5b5f66
  for(const [x,z] of deskSpots){
   B(x,.87,z,1.7,.06,.9,top);B(x,.88,z,1.74,.02,.94,c1);for(const a of [-1,1])B(x+a*.7,.42,z,.08,.84,.08,leg)
   for(const a of [-1,1])for(const sz of [-1,1]){const cx=x+a*.45,cz=z+sz*.75,col=(a+sz)%4?c0:c1
    B(cx,.5,cz,.48,.06,.44,col);B(cx,.82,cz+sz*.2,.48,.6,.06,col);for(const b of [-1,1])B(cx+b*.19,.24,cz,.05,.48,.05,leg)
    chairs.push([cx,cz,sz>0?0:Math.PI]);seatSpot(cx,cz,.53,sz>0?0:Math.PI)}
   block(x,z,1.7,1.9)
   B(x,4.75,z,.02,1.3,.02,0x333333);B(x,4.05,z,.5,.2,.5,c0);B(x,3.92,z,.26,.07,.26,0xfff2b0)
  }
  for(const s of [-1,1]){B(s*5.85,.3,7.3,.5,.6,.5,0xb9714a);for(let k=0;k<4;k++)B(s*5.85+(k%2-.5)*.25,.85+k*.22,7.3+(k>1?.12:-.12),.4,.35,.4,[0x3f7b45,0x5a9a66][k%2]);block(s*5.85,7.3,.5,.5)}
 }
 if(K==='slime'){
  const goo=[0xff8fc8,0x7fd9c8,0xb79cff,0xffe066,0x8fd3ff]
  onDesks((x,z,k)=>{const a=goo[k%5],b=goo[(k+2)%5];B(x-.55,.95,z,.4,.1,.32,a);B(x-.55,1.01,z,.26,.07,.22,a);B(x+.55,1.02,z,.22,.24,.22,b);B(x+.55,1.15,z,.24,.04,.24,white)})
  counter(4.3,-6.3);for(let k=0;k<6;k++){B(2.9+k*.55,1.2,-6.3,.34,.28,.34,goo[k%5]);B(2.9+k*.55,1.36,-6.3,.36,.05,.36,white)}
  for(let x=-6;x<6.1;x+=.42)if(Math.abs(x)>2.3)B(x,5.05-(.2+.35*Math.abs(Math.sin(x*3.1)))/2,-8.38,.26,.2+.35*Math.abs(Math.sin(x*3.1)),.05,goo[Math.round(x*2.4+20)%5])
  wallSign('🎨 색깔 골라 만들기',4.3,2.7,3.8)
 }
 if(K==='boardgame'){
  onDesks((x,z,k)=>{B(x-.5,.925,z,.62,.03,.62,0xf3e2b8);for(let a=0;a<2;a++)for(let b=0;b<2;b++)B(x-.65+a*.3,.945,z-.15+b*.3,.26,.012,.26,[0xe05a4f,0x3f8fd8,0x5cb85c,0xf2c037][(a*2+b+k)%4])
   B(x-.42,.99,z+.08,.08,.1,.08,0xffffff);B(x+.6,1.05,z,.16,.28,.16,0xd9b38c);B(x+.6,.935,z,.15,.05,.15,0x2b1a12);B(x+.63,1.27,z,.025,.22,.025,0x2b1a12)})
  B(-6.15,1.6,5.4,.3,2.6,2.6,0x8a5a3c);for(let r=0;r<3;r++)for(let k=0;k<5;k++)B(-6.05,.7+r*.8,4.4+k*.48,.22,.55,.4,[0xe05a4f,0x3f8fd8,0x5cb85c,0xf2c037,0x9b59b6][(r+k)%5])
  counter(4.3,-6.3);for(let k=0;k<5;k++)cup(2.9+k*.7,1.08,-6.3,[0xd9b38c,0xb5835a,0xf3c6d5,0xc8e6a0,0xe8d3a9][k],.3)
  wallSign('🎲 보드게임 · 🧋 버블티',4.3,2.7,3.8)
 }
 if(K==='icecream'){
  const flav=[0xffb3c9,0xfff1c4,0x8b5a3c,0xa6e3a1,0xb7a2ff]
  const turtle=(x,y,z,s)=>{B(x,y+.07*s,z,.34*s,.14*s,.28*s,0x3f9b4f);B(x,y+.17*s,z,.22*s,.08*s,.18*s,0x58b866);B(x,y+.08*s,z-.21*s,.12*s,.1*s,.12*s,0x8ccf6a);for(const a of [-1,1])for(const b of [-1,1])B(x+a*.15*s,y+.02*s,z+b*.1*s,.07*s,.04*s,.07*s,0x8ccf6a)}
  onDesks((x,z,k)=>{B(x-.5,1.0,z,.12,.2,.12,0xd9a25b);B(x-.5,1.15,z,.22,.16,.22,flav[k%5]);if(k%2)turtle(x+.55,.91,z,1);else cup(x+.55,.91,z,flav[(k+1)%5],.18)})
  counter(4.3,-6.3,3.4,0xe9f4f7);for(let k=0;k<6;k++)B(2.9+k*.55,1.1,-6.3,.42,.06,.5,flav[k%5]);B(4.3,1.25,-6.3,3.4,.04,.9,0xcfeefc)
  turtle(-5,0,6.1,4.2);block(-5,6.1,1.5,1.2)
  wallSign('🐢 행운 한 스쿱 🍦',4.3,2.7,3.8)
 }
 if(K==='spicy'){
  onDesks((x,z,k)=>{B(x-.5,.925,z,.56,.03,.42,0xffffff);for(let a=0;a<3;a++){B(x-.68+a*.18,.965,z,.15,.07,.3,0x7cc35a);B(x-.68+a*.18,.99,z,.08,.03,.26,0xe0322b)}
   B(x+.55,1.0,z,.2,.18,.2,0xfdf8ef);B(x+.55,1.1,z,.18,.04,.18,[0xff5b7a,0xffd23f,0x7a4bd8][k%3])})
  counter(4.3,-6.3)
  for(let k=0;k<4;k++){const x=2.4+k*1.25;B(x,1.8,-8.4,.7,.9,.05,0xff9a3c);B(x,2.3,-8.39,.45,.6,.05,0xe0322b);B(x,2.65,-8.38,.2,.4,.05,0xffd23f)}
  wallSign('🔥 맵기 1 · 2 · 3단계',4.3,3.4,3.8)
 }
 if(K==='bar'){
  B(4.1,.55,-6.3,4.2,1.1,.8,0x153b5c);B(4.1,1.13,-6.3,4.4,.07,.95,0x3fd0c9);block(4.1,-6.3,4.2,.8)
  for(let k=0;k<4;k++){const x=2.5+k*1.05;seatSpot(x,-5.35,.79,0);B(x,.75,-5.35,.38,.07,.38,0x3fd0c9);B(x,.38,-5.35,.07,.74,.07,0x9aa3ad)}
  for(let r=0;r<2;r++){B(4.1,1.75+r*.85,-8.38,4.2,.06,.3,0xd9c7a3);for(let k=0;k<9;k++){const x=2.3+k*.45;B(x,1.97+r*.85,-8.36,.14,.38,.14,[0xff5fa8,0x3fd0c9,0xffd23f,0x7b4dff,0x8ce06a][(k+r)%5]);B(x,2.2+r*.85,-8.36,.06,.1,.06,0xeeeeee)}}
  onDesks((x,z,k)=>{cup(x-.5,.91,z,[0x3fd0c9,0xff5fa8,0xffd23f,0x8ce06a][k%4]);cup(x+.5,.91,z,[0x7b4dff,0xffb347][k%2])})
  wallSign('★ 오늘의 음료 ★',4.1,3.75,3.6,['#0d2b47','#1f6fb2'])
 }
 if(K==='parfait'){
  const layers=[0xff7aa8,0xfff3e0,0xffd23f,0xb07a50]
  const parfait=(x,y,z,s)=>{for(let k=0;k<4;k++)B(x,y+(.06+.12*k)*s,z,.18*s,.12*s,.18*s,layers[k]);B(x,y+.56*s,z,.2*s,.1*s,.2*s,0xffffff);B(x,y+.66*s,z,.08*s,.08*s,.08*s,0xe0322b);B(x,y-.04*s,z,.08*s,.08*s,.08*s,0xdfe8ef)}
  onDesks((x,z,k)=>{parfait(x-.5,.95,z,1);if(k%2)parfait(x+.5,.95,z,1);else cup(x+.5,.91,z,0xffd6e5)})
  counter(4.3,-6.3);parfait(4.3,1.25,-6.3,3.2)
  wallSign('🍓 층층이 파르페',4.3,3.6,3.8)
 }
 if(K==='sandwich'){
  const sand=(x,y,z)=>{[[0xf3d39b,.05],[0x7cc35a,.03],[0xe0322b,.03],[0xffd23f,.03],[0xf3d39b,.05]].reduce((h,[c,t])=>{B(x,h+t/2,z,.34,t,.3,c);return h+t},y)}
  onDesks((x,z,k)=>{sand(x-.5,.91,z);cup(x+.5,.91,z,[0xffe27a,0x7fd3ff,0xff9fc0][k%3])})
  counter(4.3,-6.3);for(let k=0;k<5;k++){sand(2.9+k*.7,1.08,-6.45);sand(2.9+k*.7,1.27,-6.45)}for(let k=0;k<5;k++)cup(2.9+k*.7,1.08,-6.0,[0xffe27a,0x7fd3ff,0xff9fc0,0xa6e3a1,0xffb347][k])
  wallSign('🥪 샌드위치 + 🍋 에이드',4.3,2.7,3.8)
 }
 if(K==='mochi'){
  const mo=[0xffffff,0xffc4d6,0xc8eeb2]
  onDesks((x,z,k)=>{B(x-.5,.925,z,.6,.03,.42,0xf2e6d0);for(let a=0;a<3;a++){B(x-.68+a*.18,.99,z,.15,.12,.15,mo[(a+k)%3]);B(x-.68+a*.18,1.07,z,.07,.06,.07,[0xe0322b,0x7d3c98,0xffb347][(a+k)%3])}cup(x+.55,.91,z,[0x8b5a3c,0xfff3e0][k%2])})
  counter(4.3,-6.3);for(let k=0;k<8;k++)B(2.8+k*.42,1.14,-6.3,.3,.18,.3,mo[k%3])
  wallSign('🍡 과일모찌 ☕ 카페',4.3,2.7,3.8)
 }
 if(K==='stone'){
  const rock=[0x9aa5ad,0x7f97b2,0xc9b8e8,0xb9c9b0,0xe8c8b8]
  onDesks((x,z,k)=>{for(let a=0;a<3;a++)B(x-.7+a*.22,.95,z-.05+a*.06,.18,.07,.13,rock[(a+k)%5]);B(x+.55,.92,z,.4,.02,.3,0xffffff);for(let a=0;a<4;a++)B(x+.42+a*.09,.94,z-.06,.06,.02,.06,[0xe05a4f,0x3f8fd8,0xf2c037,0x5cb85c][a])})
  counter(4.3,-6.3,3.4,0x6c8fb0);for(let k=0;k<7;k++)B(2.8+k*.5,1.13,-6.3,.3,.1,.22,rock[k%5])
  wallSign('🪨 걱정아, 안녕',4.3,2.7,3.8)
 }
 if(K==='skewer'){
  // 2-8 퐁듀 & 뻥튀기 아이스크림 카페
  const fruit=[0xe0322b,0xffd23f,0x7d3c98,0x7cc35a,0xff8c42]
  const stick=(x,y,z)=>{B(x,y,z,.62,.02,.02,0xd8b98a);for(let a=0;a<4;a++)B(x-.2+a*.13,y,z,.1,.1,.1,fruit[a])}
  const pot=(x,y,z)=>{B(x,y+.03,z,.34,.06,.34,0x3a3a3a);B(x,y+.14,z,.28,.16,.28,0xf3efe6);B(x,y+.225,z,.24,.02,.24,0x5a2e14)}
  const pung=(x,y,z,k)=>{B(x,y+.01,z,.42,.02,.42,0xf1dba0);B(x,y+.08,z,.2,.13,.2,[0xfff1c4,0xffb3c9,0x8b5a3c,0xa6e3a1][k%4]);B(x,y+.16,z,.38,.02,.38,0xf1dba0)}
  onDesks((x,z,k)=>{pot(x-.5,.9,z);stick(x-.5,1.17,z-.16);stick(x-.5,1.17,z+.16);pung(x+.5,.9,z,k);cup(x+.12,.9,z+.25,[0x6b3a1e,0xfff3e0][k%2],.2)})
  // 왼쪽 앞: 초콜릿 분수 수레
  B(-4.3,.45,-6.1,1.8,.9,.95,0x8a5a3c);B(-4.3,.92,-6.1,1.9,.06,1.05,0xfaf4ea);block(-4.3,-6.1,1.8,.95)
  for(const [y,sz] of [[1.05,.95],[1.45,.62],[1.78,.36]]){B(-4.3,y,-6.1,sz,.08,sz,0xc0c4c8);B(-4.3,y+.05,-6.1,sz-.06,.03,sz-.06,0x5a2e14);B(-4.3,y-.16,-6.1,sz-.1,.28,sz-.1,0x6b3a1e)}
  B(-4.3,1.4,-6.1,.08,.9,.08,0xc0c4c8);B(-4.3,2.0,-6.1,.18,.14,.18,0x5a2e14)
  for(let k=0;k<10;k++)B(-5.05+k*.17,1.0,-5.72,.12,.12,.12,fruit[k%5])
  // 오른쪽 앞: 뻥튀기 아이스크림 판매대(냉동고 + 뻥튀기 탑)
  counter(4.3,-6.3,3.4,0x6b3a1e);B(4.9,1.12,-6.3,1.9,.08,.8,0xcfeefc);for(let k=0;k<4;k++)B(4.2+k*.45,1.1,-6.3,.36,.05,.6,[0xfff1c4,0xffb3c9,0x8b5a3c,0xa6e3a1][k])
  for(let t=0;t<2;t++)for(let j=0;j<8;j++)B(2.95+t*.6,1.1+j*.045,-6.35,.48,.035,.48,0xf1dba0)
  boothSign('MENU','과일 퐁듀 · 뻥튀기 아이스크림 · 음료',4.3,2.85,-8.46,3.7,['#4a2512','#c8843a'])
  // 오른쪽 벽 선반: 뻥튀기와 과일 병
  for(let r=0;r<2;r++){B(6.3,2.2+r*.8,-3,.3,.05,3.4,0x8a5a3c);for(let k=0;k<6;k++){const z=-4.4+k*.56;if(k%2)for(let j=0;j<5;j++)B(6.12,2.25+r*.8+j*.04,z,.4,.035,.42,0xf1dba0);else{B(6.25,2.4+r*.8,z,.18,.3,.18,fruit[(k+r)%5]);B(6.25,2.58+r*.8,z,.14,.06,.14,0xfaf4ea)}}}
  boothSign('☕ CAFE 뻥!','',-6.33,3.25,1,3,bo.c,Math.PI/2)
 }
 if(K==='karaoke'){
  darkFloor(0x2a1f45)
  B(3.9,2.5,-8.42,4.2,2.4,.12,0x111018);boothSign('♪ 늘푸름제의 밤 ♬','다 같이 노래해요!',3.9,2.5,-8.34,3.9,['#3a1c7a','#ff5fa8'])
  for(const x of [1.5,6.2]){B(x,.9,-7.9,.6,1.8,.5,0x1c1c24);B(x,1.4,-7.64,.36,.36,.02,0x4a4a5a);B(x,.7,-7.64,.28,.28,.02,0x4a4a5a);block(x,-7.9,.6,.5)}
  for(const x of [2.8,5.0]){B(x,.04,-5.6,.4,.06,.4,0x333);B(x,.8,-5.6,.05,1.5,.05,0x888);B(x,1.58,-5.6,.12,.16,.12,0x222)}
  for(const s of [-1,1]){B(s*5.7,.4,.5,1.1,.8,6.6,s<0?0x7b4dff:0xff5fa8);for(const z of [-2,-.6,.8,2.2,3.4])seatSpot(s*5.6,z,.8,s*Math.PI/2);B(s*6.1,1,.5,.35,1.2,6.6,s<0?0x6a3de0:0xe84f94);block(s*5.7,.5,1.1,6.6)
   for(const z of [-1.6,2.6]){B(s*4.1,.42,z,1.2,.08,1.4,0x26213a);B(s*4.1,.2,z,.2,.4,.2,0x26213a);block(s*4.1,z,1.2,1.4);cup(s*4.1-.25,.46,z,0xff5fa8);cup(s*4.1+.25,.46,z+.3,0x3fd0c9)}}
  B(0,5.05,1,.06,.6,.06,0xcccccc);B(0,4.6,1,.5,.5,.5,0xd8dfe6);for(let k=0;k<14;k++)B(Math.sin(k*2.4)*4.6,.014,Math.cos(k*1.7)*5.5,.5,.006,.5,[0xff5fa8,0x3fd0c9,0xffd23f,0x7b4dff][k%4])
 }
 if(K==='darts'){
  B(3.9,2.45,-8.42,4.6,3.1,.1,0xc9a26b);B(3.9,2.45,-8.47,4.8,3.3,.05,0x8a5a3c)
  const pop=[0xff5a5a,0xffc93c,0x4fc3f7,0x8ce06a,0xff8fc8,0xb79cff]
  for(let r=0;r<4;r++)for(let k=0;k<6;k++){if((r*6+k)%7===3)continue;const x=2.1+k*.72,y=1.3+r*.74;B(x,y,-8.3,.48,.58,.2,pop[(r+k)%6]);B(x,y-.33,-8.3,.08,.08,.08,pop[(r+k)%6])}
  B(3.9,.012,-2,4.4,.012,.16,0xffd23f);boothSign('여기서 던져요!','',3.9,.03,-1.6,1.8,['#ff5a5a','#ffc93c']).rotation.x=-Math.PI/2
  B(5.9,.5,-1,.8,1,.8,0x8a5a3c);block(5.9,-1,.8,.8);for(let k=0;k<3;k++)B(5.75+k*.15,1.06,-1,.03,.12,.25,0xff5a5a)
  B(-5.9,1.3,-3,.6,2.6,3.2,0xf4e6c6);block(-5.9,-3,.6,3.2);for(let r=0;r<3;r++)for(let k=0;k<4;k++){const z=-4.2+k*.8,y=.45+r*.8;B(-5.8,y+.15,z,.36,.32,.36,[0xd9a066,0xffc4d6,0xfff1c4,0x9fd3ff][(r+k)%4]);B(-5.8,y+.4,z,.26,.22,.26,[0xd9a066,0xffc4d6,0xfff1c4,0x9fd3ff][(r+k)%4])}
  wallSign('🎁 경품 코너',-4.6,4.05,2.4)
  for(const s of [-1,1])for(const z of [1.5,4.2]){B(s*4.4,.25,z,2.6,.5,.7,0x8a5a3c);block(s*4.4,z,2.6,.7)}
 }
 if(K==='ghost'){
  darkFloor(0x16131c);for(const s of [-1,1])B(s*6.36,2.6,0,.05,5.2,16.4,0x1d1823)
  B(3.9,2.6,-8.44,4.8,5.2,.05,0x1d1823);boothSign('퇴원 불가','들어오면 못 나가요…',3.9,3.4,-8.38,3.8,['#1a0508','#8e1b22'])
  for(const [x,z] of [[-2.1,-4.6],[2.1,-2.4],[-2.1,-.2],[2.1,2],[-2.1,4.2]]){const s=Math.sign(x);B(x,4.9,z,.06,.06,2.4,0x888888);for(let k=0;k<4;k++)B(x+s*.05*(k%2),2.45,z-.9+k*.6,.04,4.8,.58,[0xa9c4b4,0x9ab8a6][k%2]);block(x,z,.2,2.4)}
  const ghost=(x,z)=>{B(x,1.0,z,.8,2,.7,0xf1f1f1);B(x,2.15,z,.6,.4,.55,0xf1f1f1);for(const a of [-1,1])B(x+a*.13,2.17,z-.28,.09,.14,.02,0x111111);B(x,1.95,z-.36,.16,.1,.02,0x111111);block(x,z,.8,.7)}
  ghost(-4.6,-2.6);ghost(4.6,3.4);ghost(-4.8,5.6)
  for(const [x,z] of [[4.6,-1],[-4.6,1.6]]){B(x,.45,z,1.2,.9,2.4,0x9aa3ad);B(x,.95,z,1.15,.14,2.3,0xf4f4f4);B(x,1.1,z+.4,.5,.18,1.2,0xe8e8e8);B(x,1.05,z-.9,.5,.12,.35,0xffffff);block(x,z,1.2,2.4)}
  for(const [x,z] of [[5.6,-.6],[-5.6,2.2]]){B(x,1.1,z,.05,2.2,.05,0xb0b0b0);B(x,2.1,z,.24,.32,.1,0xd7f0ff)}
  for(const [x,z] of [[-6,-7],[6,-7],[-6,7],[6,7],[0,0]])B(x,5.2,z,.3,.12,.3,0xff2222)
 }
 if(K==='cinema'){
  darkFloor(0x2a1d26)
  B(3.9,2.55,-8.44,4.9,3,.08,0x0c0c10);boothSign('NOW SHOWING','꾸꾸의 영화관',3.9,2.55,-8.38,4.5,['#f5f0e0','#ffe3a6'])
  for(const z of [-3.4,-1.6,.2,2,3.8])for(const s of [-1,1]){for(let k=0;k<6;k++){const x=s*(2.1+k*.72);seatSpot(x,z,.51,0);B(x,.45,z,.62,.12,.58,0x9b1d2a);B(x,.86,z+.3,.62,.78,.1,0x9b1d2a);B(x,.3,z,.62,.6,.5,0x5a0f17)}block(s*3.9,z+.1,4.4,.6)}
  B(-4.9,.55,6.2,1.6,1.1,.9,0xd32f2f);for(let k=0;k<6;k++)B(-5.6+k*.28,.55,5.74,.13,1.1,.02,k%2?0xffffff:0xd32f2f);B(-4.9,1.35,6.2,1.4,.5,.75,0xffe08a);for(let k=0;k<4;k++)B(-5.4+k*.33,1.75,6.2,.22,.3,.22,0xd32f2f);block(-4.9,6.2,1.6,.9)
  B(4.6,.5,6.2,1.2,1,.8,0x333);B(4.6,1.15,6.2,.7,.3,.6,0x555);B(4.6,1.15,5.88,.22,.22,.04,0xbfe6ff);block(4.6,6.2,1.2,.8)
  wallSign('🍿 팝콘',-4.9,3.3,1.8,['#d32f2f','#ffb74d'])
 }
 if(K==='escape'){
  darkFloor(0x3b2a20)
  B(3.9,2.55,-8.42,4.6,2.9,.08,0xb98d5a);for(let k=0;k<10;k++)B(2.1+(k*.97)%3.9,1.5+((k*1.37)%2.2),-8.36,.42,.34,.02,[0xfff3b0,0xffffff,0xbfe6ff,0xffc4d6][k%4]);for(let k=0;k<4;k++)B(3.9,2.4+(k-1.5)*.5,-8.34,3.4,.025,.02,0xd01818,(k%2?.35:-.4))
  const chest=(x,z)=>{B(x,.35,z,1,.7,.7,0x8a5a3c);B(x,.75,z,1.04,.12,.74,0x6b4428);B(x,.55,z-.37,.18,.22,.04,0xe6c068);block(x,z,1,.7)}
  chest(-4.8,-4);chest(-3.2,2.6);chest(4.6,1);chest(5.2,4.6)
  B(5.5,.7,-4.6,1.1,1.4,1,0x6d7378);B(5.5,.9,-5.11,.36,.36,.02,0xbfc5c9);B(5.5,.9,-5.13,.06,.3,.02,0x2b2b2b);block(5.5,-4.6,1.1,1)
  B(-3.2,.8,-1.2,2,.08,1.2,0x5b3a26);for(const a of [-1,1])for(const b of [-1,1])B(-3.2+a*.85,.4,-1.2+b*.5,.08,.8,.08,0x5b3a26);block(-3.2,-1.2,2,1.2);B(-3.6,.87,-1.2,.5,.02,.36,0xfff3e0);B(-2.7,1.05,-1.3,.1,.4,.1,0xe6c068);B(-2.7,1.3,-1.3,.3,.15,.3,0xffe8a0)
  B(-6.2,1.7,-4,.2,3.4,2.4,0x4e3423);for(let r=0;r<4;r++)for(let k=0;k<7;k++)B(-6.08,.55+r*.8,-5+k*.32,.18,.6,.24,[0x7b2a3a,0x23476e,0x1d5a45,0xc8963a][(r+k)%4])
  B(-6.3,3.2,3,.04,.6,.6,0xf5f0e0);B(-6.27,3.2,3,.02,.04,.26,0x111111,.6);B(6.3,1.5,-2,.04,.5,.36,0x222222)
  wallSign('🔑 제한 시간 10분',-4.6,4.05,2.4,['#2b2b33','#c8963a'])
 }
 if(K==='viking'){
  B(3.9,.15,0,4.7,.3,6.2,0x2f8fdc);B(3.9,.32,0,4.9,.06,6.4,0x1e6fb8);block(3.9,0,4.7,6.2)
  const px=3.9,py=3.55,th=.24,rot=(dx,dy)=>[px+dx*Math.cos(th)-dy*Math.sin(th),py+dx*Math.sin(th)+dy*Math.cos(th)]
  for(const z of [-1.6,1.6]){for(const a of [-1,1]){const fx=px+a*1.6,dx=px-fx,dy=py-.3;B((fx+px)/2,(py+.3)/2,z,.22,Math.hypot(dx,dy),.22,0xffca28,-Math.atan2(dx,dy));B(fx,.36,z,.5,.12,.5,0xffa000)}for(const a of [-1,1]){const [x,y]=rot(a*.9,-1);B(x,y,z*.7,.1,1.9,.1,0xbdbdbd,th)}}
  B(px,py,0,.24,.24,3.6,0xffca28)
  {const [x,y]=rot(0,-2.1);B(x,y,0,3.8,.75,1.7,0xe53935,th);const [x2,y2]=rot(0,-1.75);B(x2,y2,0,3.82,.16,1.72,0xffca28,th)
   for(const a of [-1,1]){const [x3,y3]=rot(a*2.05,-1.8);B(x3,y3,0,.5,1.2,1.5,0xe53935,th+a*.3)}
   const [x4,y4]=rot(2.4,-1.25);B(x4,y4,0,.42,.42,.42,0x43a047,th);B(x4+.18,y4+.05,-.12,.06,.06,.02,0xffffff)
   for(let k=0;k<4;k++){const [x5,y5]=rot(-1.2+k*.8,-1.55);B(x5,y5,0,.2,.35,1.3,0xfafafa,th)}}
  for(let z=-5;z<=5.1;z+=2.5){B(-2.3,.5,z,.12,1,.12,0xc8963a);B(-2.3,.03,z,.35,.06,.35,0x666)}B(-2.3,.85,0,.04,.04,10,0xb8282f)
  wallSign('🚢 안전바를 꼭 잡아요!',-4.6,4.05,2.4,['#1e88e5','#ffca28'])
 }
}
function boothPlaque(n,x){const bo=booths[n];if(bo)boothSign(bo.name,'',x,4.72,-4.64,3.3,bo.c)}
