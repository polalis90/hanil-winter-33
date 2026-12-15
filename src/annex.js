// 별관 실내(장소 79~81): 1층 급식소·CU 편의점, 2층 대강당(체육관). 잔디광장 오른쪽 별관 건물에서 들어간다.
// 본관 층 지도·통로·문제에는 넣지 않는다(지도 목록에는 '별관' 묶음으로만 보인다).
const annexIds=[79,80,81]
// 잔디광장에서 들어가는 자리: [z 최소, z 최대, 장소, 안내]
// 14차: 사용자 설명대로 북쪽부터 급식소 → 급식소 바로 앞 바깥 계단(2층 대강당) → CU 편의점
const annexGates=[[-8.2,-3.9,79,'급식소 들어가기 →'],[-3,-.6,81,'계단으로 2층 대강당 올라가기 →'],[1.6,6.8,80,'CU 편의점 들어가기 →']]
const annexDoorZ={79:-6.4,80:4.2,81:-1.8}
// 잔디광장 쪽 바깥 계단 높이(x 23부터 올라가 x 29.4에서 2층 문 앞)
function lawnStair(x,z){if(Math.abs(z+1.8)>1.3||x<23)return 0;return Math.min(3.9,(Math.floor((x-23)/.5)+1)*.3)}
let balloonGeo,balloonMat,annexHint=false
function balloons(list){
 balloonGeo??=new T.SphereGeometry(1,14,10);balloonMat??=new T.MeshLambertMaterial({color:0xffffff})
 const m=new T.InstancedMesh(balloonGeo,balloonMat,list.length),o=new T.Object3D(),c=new T.Color()
 list.forEach(([x,y,z,r,col,sy=1],k)=>{o.position.set(x,y,z);o.scale.set(r,r*sy*1.08,r);o.updateMatrix();m.setMatrixAt(k,o.matrix);m.setColorAt(k,c.set(col))})
 m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;world.add(m);return m
}
// 글씨판(흰 벽 글씨 등): 여러 줄, 지정한 색
function wallText(lines,x,y,z,width,fg,bg,font='600 64px serif',angle=0){
 const cv=document.createElement('canvas');cv.width=1024;cv.height=Math.max(120,lines.length*110+20);const g=cv.getContext('2d')
 if(bg){g.fillStyle=bg;g.fillRect(0,0,1024,cv.height)}
 g.fillStyle=fg;g.font=font;g.textAlign='center';g.textBaseline='middle'
 lines.forEach((t,k)=>g.fillText(t,512,cv.height/2+(k-(lines.length-1)/2)*104,990))
 const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace
 const m=new T.Mesh(new T.PlaneGeometry(width,width*cv.height/1024),new T.MeshBasicMaterial({map:t,transparent:!bg}))
 m.position.set(x,y,z);m.rotation.y=angle;world.add(m);return m
}
const pastel=[0xf6b89a,0xa9d8c8,0xf3e2b3,0x9bb59a,0xf4a7b9,0xa9cbe8,0xd9c2a0,0xfbd36b]
function daisy(out,x,y,z,r,petal=0xffffff,core=0xf6c33b,face='z'){
 for(let k=0;k<6;k++){const a=k*Math.PI/3,u=Math.cos(a)*r*1.15,v=Math.sin(a)*r*1.15
  out.push(face==='z'?[x+u,y+v,z,r*.62,petal,1]:[x,y+v,z+u,r*.62,petal,1])}
 out.push(face==='z'?[x,y,z+r*.25,r*.55,core]:[x-r*.25,y,z,r*.55,core])
}
function annexRoom(i){
 const steel=0xc9cfd4,white=0xf6f5f0,ink=0x2b2f35
 if(i===79){
  // 급식소: 안쪽 배식대, 왼쪽 초록 의자·오른쪽 주황 의자 긴 식탁, 손 씻는 곳
  B(0,2.6,-9.45,2*w,5.2,.3,0xe8e6df)
  for(let k=-3;k<=3;k++){B(k*2.6,2.9,-9.25,2.2,1.4,.1,0x9fb4bf);B(k*2.6,2.9,-9.2,2.1,1.3,.04,0xdfe8ec)}
  B(0,.5,-7.3,15,1,1,steel);B(0,1.02,-7.3,15.2,.06,1.15,0xe4e8eb);B(0,1.45,-7.55,15,.04,.5,0xcfe6f0);for(let k=-7;k<=7;k+=2.5)B(k,1.24,-7.55,.05,.44,.05,steel)
  block(0,-7.3,15,1)
  const food=[0xfaf6ea,0xe39a3b,0xc8402f,0x6aa84f,0xf1d36a]
  for(let k=0;k<10;k++)B(-6.3+k*1.4,1.1,-7.3,.9,.12,.55,food[k%5])
  B(-8.2,.6,-5.6,1.2,1.2,.9,steel);for(let j=0;j<4;j++)B(-8.2,1.25+j*.06,-5.6,1,.05,.7,j%2?0xff9a3c:0x5bb97a)
  boothSign('오늘의 급식','잡곡밥 · 미역국 · 불고기 · 김치 · 과일',0,3.9,-9.25,7,['#2f8a5b','#e7892f'])
  label('배식대',-5.5,2.55,-7.82,2.2)
  for(const s of [-1,1])for(const z of [-4.4,-.8,2.8,6.2]){
   const x=s*5.6,seat=s<0?0x8fd14f:0xff8a2b
   B(x,.74,z,6.4,.06,1.05,white);for(const e of [-1,1])B(x+e*2.9,.37,z,.08,.74,.8,steel);B(x,.3,z,6,.04,.06,steel)
   for(const d of [-1,1])for(let k=0;k<4;k++){const sx=x-2.25+k*1.5,sz=z+d*.95
    B(sx,.45,sz,.44,.08,.44,seat);B(sx,.22,sz,.07,.44,.07,ink);B(sx,.22,(sz+z)/2,.05,.05,.9,steel)
    seatSpot(sx,sz,.5,d>0?0:Math.PI)}
   block(x,z,6.4,1.1)
  }
  // 입구 쪽 손 씻는 곳과 수저함
  B(w-.5,.5,5.6,.8,1,2.6,steel);B(w-.55,1.05,5.6,.7,.06,2.4,0xe7ecef);for(const z of [4.8,5.6,6.4])B(w-.65,1.3,z,.08,.3,.08,0xb7c0c6);block(w-.5,5.6,.8,2.6)
  label('손 씻기',w-.4,2.3,5.6,2,'#1d5a45',-Math.PI/2)
  B(-w+.5,.6,5.4,.8,1.2,1.6,0xdfe3e6);B(-w+.55,1.25,5.4,.6,.1,1.3,0xf5c35b);block(-w+.5,5.4,.8,1.6)
  label('수저·식판',-w+.4,2.3,5.4,2,'#1d5a45',Math.PI/2)
 }
 if(i===80){
  // CU 편의점: 진열대, 냉장고 벽, 아이스크림 냉동고, 계산대, 라면 먹는 창가 자리
  B(0,.006,0,2*w,.01,19.2,0xf4f2ee)
  for(const s of [-1,1])B(s*(w-.08),4.6,0,.06,.36,19,0x7a3fa0),B(s*(w-.08),4.3,0,.06,.2,19,0x8cc63f)
  boothSign('CU','교내 편의점',0,4,-9.4,3.4,['#7a3fa0','#8cc63f'])
  for(let k=-2;k<=2;k++){const x=k*2.4;B(x,1.3,-9.1,2.3,2.6,.9,0xe9eef2);for(const e of [-1,1])B(x+e*1.1,1.3,-8.5,.08,2.5,.08,0xb9c2c9);B(x,2.55,-8.5,2.3,.1,.08,0xb9c2c9);B(x+.95,1.4,-8.42,.05,.6,.05,0x8a949b)
   for(let j=0;j<4;j++)for(let q=0;q<5;q++)B(x-.8+q*.4,.55+j*.6,-8.62,.22,.4,.22,[0x2f7fd8,0xe8473c,0xf6c94b,0x48b16b,0xf27fb0][(q+j+k+9)%5])}
  block(0,-9,12,1)
  label('음료',-2.4,2.95,-8.6,1.6);label('우유 · 간식',2.4,2.95,-8.6,2.2)
  const snack=[0xf2a33a,0xd9453b,0x3d7fd6,0xf6d24a,0x55b36c,0xb06ad4]
  for(const s of [-1,1]){const x=s*2.9
   B(x,.75,-1.6,1.1,1.5,6.4,0xf3f3f1);for(let j=0;j<3;j++)for(let q=0;q<10;q++)for(const e of [-1,1])B(x+e*.48,.45+j*.45,-4.4+q*.62,.14,.32,.42,snack[(q*3+j+(s>0?2:0)+(e>0?1:0))%6])
   block(x,-1.6,1.1,6.4)
   label(s<0?'과자':'라면 · 컵밥',x,1.95,-1.6,1.8,'#5b2d80',Math.PI/2*-s)}
  B(-w+.5,1.1,-2,.8,2.2,7,0xf3f3f1);for(let j=0;j<4;j++)for(let q=0;q<11;q++)B(-w+.85,.4+j*.48,-5.2+q*.62,.1,.3,.42,snack[(q+j)%6]);block(-w+.5,-2,.8,7)
  label('문구 · 생활용품',-w+.95,2.6,-2,2.6,'#5b2d80',Math.PI/2)
  B(w-.7,.45,-3,1.1,.9,3,0xe2e8ec);B(w-.7,.92,-3,1,.04,2.8,0xbfe2f2);for(let q=0;q<6;q++)B(w-.7,.8,-4.1+q*.45,.5,.12,.3,[0xf7c6d9,0xfff1b8,0xbfe7d4][q%3]);block(w-.7,-3,1.1,3)
  label('아이스크림',w-.8,1.5,-3,2,'#5b2d80',-Math.PI/2)
  // 계산대(입구 오른쪽)
  B(4,.55,4.6,1,1.1,2.6,0x6c3a8c);B(4,1.13,4.6,1.1,.06,2.7,0xe9e4ef);B(4.1,1.4,4,.4,.3,.3,ink);B(4,1.25,5.2,.5,.2,.35,0x2b2b2b);block(4,4.6,1,2.6)
  label('계산대',4,2.3,3.2,1.6,'#5b2d80')
  // 창가 라면 먹는 자리
  B(-w+.55,.95,4.6,.7,.06,3.2,0xd9c2a0);for(const z of [3.6,4.6,5.6]){B(-w+1.3,.62,z,.42,.06,.42,0x8cc63f);B(-w+1.3,.3,z,.06,.6,.06,ink);seatSpot(-w+1.3,z,.65,Math.PI/2)}
  block(-w+.55,4.6,.7,3.2)
 }
 if(i===81){
  // 대강당(체육관): 나무 바닥과 코트 선, 나무살 천장, 무대와 교훈 글, 풍선 아트로 꾸민 축제 무대
  const wood=0xc98d4e
  B(0,.006,0,2*w,.012,19.2,wood)
  for(let k=-10;k<=10;k++)B(k,.014,0,.02,.002,19,0xb67d42)
  B(0,.018,0,.08,.004,19,0xffffff);for(const s of [-1,1]){B(s*4.4,.018,0,.08,.004,19,0xf2d23a);B(s*7.8,.018,0,.08,.004,19,0xf2d23a);B(0,.018,s*6,2*w-1,.004,.08,0xf2d23a)}
  for(let k=0;k<40;k++){const a=k/40*Math.PI*2;B(Math.cos(a)*2.3,.019,2+Math.sin(a)*2.3,.38,.004,.08,0xffffff,0)}
  for(let k=-w+.6;k<w;k+=.75)B(k,5.15,0,.32,.06,19.4,0xd9a066)
  for(const s of [-1,1]){B(s*(w-.1),3.9,0,.08,.5,19.4,0x22356e);B(s*(w-.1),4.7,0,.06,.9,19.4,0xdde3e6)}
  // 무대
  B(0,.45,-7.95,17,.9,3.5,0xb98149);B(0,.91,-7.95,17.1,.04,3.6,0xd5a066);for(let k=-8;k<=8;k+=.5)B(k,.45,-6.19,.04,.86,.02,0x9a6a3a)
  // 무대 앞 양쪽 계단(관객석 쪽에서 오른다). 무대 앞면은 막고 계단으로만 오른다
  for(const s of [-1,1]){for(let j=0;j<3;j++){const h=.675-j*.225;B(s*7.3,h/2,-5.99+j*.4,1.4,h,.4,0xb98149);B(s*7.3,h+.01,-5.99+j*.4,1.42,.02,.42,0xd5a066)}
   for(const e of [-1,1])B(s*7.3+e*.72,.95,-5.6,.05,1,1.3,0xd9b45a,0)}
  block(0,-6.05,13,.3);for(const s of [-1,1])block(s*9.5,-7.4,2,3.6)
  B(0,1.5,-7.3,.05,1.2,.05,0x2b2f35);B(0,2.12,-7.3,.12,.16,.12,0x2b2f35);B(0,.93,-7.3,.4,.04,.4,0x2b2f35);block(0,-7.3,.3,.3)
  B(0,2.6,-9.55,17,5.2,.2,0xf7f5ef)
  for(const s of [-1,1]){B(s*6.5,1.9,-9.4,.9,2,.08,0xb07d48);B(s*3.6,1.6,-9.42,.6,.5,.04,0xbfd6c9)}
  B(-5,1.35,-9,1.4,.9,.6,0x2a1a14);B(-5,1.82,-9,1.42,.05,.62,0x3b2a20)
  B(0,4.75,-9.38,17,.8,.12,0x6b1530);B(0,4.32,-9.36,17,.06,.12,0xd9b45a)
  wallText(['학 교 법 인   한 효 학 원'],-5.2,4.76,-9.3,5,'#f3d27a',null,'700 70px sans-serif')
  wallText(['김 해 한 일 여 자 고 등 학 교'],5.2,4.76,-9.3,5.6,'#f3d27a',null,'700 70px sans-serif')
  for(let k=-5.6;k<=5.6;k+=.4)B(k,4.02,-9.33,.36,.56,.08,k%0.8===0?0x8e1b33:0x7c1529)
  wallText(['어떠한 試鍊과 困窮도 이를 克服할 수 있는','少女以外에는 이 校門을 들어설 수 없다'],0,3.05,-9.43,6.2,'#2b2b2b',null,'500 58px serif')
  boothSign('제33회 한일 늘푸름제','풍선처럼 피어나는 우리의 축제',0,1.58,-9.0,5,['#f3a8a0','#9fd3c0'])
  // 관람석: 무대를 보는 접이식 의자 줄(가운데 통로는 비운다)
  for(const z of [-3.6,-2,-.4,1.2,2.8])for(const s of [-1,1]){
   for(let k=0;k<8;k++){const x=s*(2+k*.9);B(x,.46,z,.5,.06,.48,0x2c5f8a);B(x,.78,z+.24,.5,.55,.05,0x2c5f8a);for(const e of [-1,1])B(x+e*.22,.23,z,.04,.46,.42,0x4b4f55);seatSpot(x,z,.53,0)}
   block(s*5.15,z,6.8,.5)
  }
  // 풍선 아트: 무대 앞 가랜드, 왼쪽 큰 기둥 아치, 오른쪽 작은 기둥, 매단 꽃, 입구 아치
  const out=[];let sd=81;const rnd=()=>(sd=sd*16807%2147483647)/2147483647
  for(let x=-8.4;x<=8.4;x+=.32){if(Math.abs(x)>6.4&&Math.abs(x)<8.2)continue;const y=1+.18*Math.sin(x*1.7)+rnd()*.25;out.push([x+rnd()*.1,y,-6.05+rnd()*.25,.2+rnd()*.17,pastel[Math.floor(rnd()*8)]])
   if(rnd()<.45)out.push([x,y+.28,-6.2,.13+rnd()*.08,pastel[Math.floor(rnd()*8)]])}
  for(let x=-7.8;x<=7.8;x+=1.3)if(Math.abs(x)<6.2)daisy(out,x+rnd()*.3,1.25+rnd()*.25,-5.82,.16+rnd()*.06,0xffffff,rnd()<.5?0xf6c33b:0xf08a5d)
  const column=(cx,top,lean,n)=>{for(let k=0;k<n;k++){const t=k/n,y=.25+t*top,x=cx+lean*Math.sin(t*2.6);for(let j=0;j<3;j++){const a=rnd()*6.3;out.push([x+Math.cos(a)*.3,y+rnd()*.2,-5.9+Math.sin(a)*.3,.2+rnd()*.17,pastel[Math.floor(rnd()*8)]])}
   if(k%3===1)daisy(out,x+.15,y+.1,-5.5,.2+rnd()*.06,k%2?0xffffff:0xf4a7b9,k%2?0xf6c33b:0xffffff)}}
  column(-9,4.4,.9,30);column(9.2,2.8,-.5,18)
  for(let k=0;k<7;k++){const x=-6+k*2,y=3.4+.4*Math.sin(k*1.3);B(x,(y+5.1)/2,-7.6,.015,5.1-y,.015,0xffffff);daisy(out,x,y,-7.6,.17,k%2?0xffffff:0xf6b89a,k%2?0xf6c33b:0xffffff)
   out.push([x,y-.5,-7.6,.14,pastel[k%8]])}
  for(let k=0;k<=24;k++){const a=k/24*Math.PI,x=Math.cos(a)*2.6,y=Math.sin(a)*3.4;out.push([x,y+.1,8.6,.28+rnd()*.1,pastel[k%8]]);if(k%4===2)daisy(out,x,y+.1,8.3,.18,0xffffff,0xf6c33b)}
  for(const [cx,cz] of [[-w+1,-5],[w-1,-5],[-w+1,6.5],[w-1,6.5]])for(let k=0;k<9;k++)out.push([cx+(rnd()-.5)*.8,.3+k*.22,cz+(rnd()-.5)*.8,.22+rnd()*.1,pastel[Math.floor(rnd()*8)]])
  balloons(out)
  label('2층 대강당 (체육관)',0,4.4,8.55,4.2,'#153c80',Math.PI)
 }
}
// 잔디광장에서 별관으로 다가가면 안내하고, 문 앞에서 들어간다
function annexMove(){
 if(idx||p.x<26.6)return false
 const g=annexGates.find(([a,b])=>p.z>=a&&p.z<=b)
 if(!g){if(annexHint){annexHint=false;update()}return false}
 $('hint').textContent=g[3];annexHint=true
 if(p.x>28.4){clear();build(g[2]);return true}
 return false
}
// 대강당 무대 높이: 무대 위 .9, 앞 계단 세 칸
function stageHeight(x,z){
 if(idx!==81)return 0
 if(Math.abs(x)<8.5&&z< -6.19)return .9
 const ax=Math.abs(x);if(ax>6.6&&ax<8&&z< -4.99&&z>=-6.19)return z< -5.79?.675:z< -5.39?.45:.225
 return 0
}
let onStage=false
function stageTick(){const on=ground>.8;if(on!==onStage){onStage=on;if(on)sfx('cheer');update()}}
