// 넓어진 잔디 운동장(장소 0). 학교 앞 넓은 잔디, 원형 고리 쉼터와 곡선 지붕 길, 가로등, 벤치, 화단.
// 오른쪽 별동은 annex()로 외관을 그리고, 실내는 src/annex.js(장소 79~81)에 있다.
function solid(geo,col,x,y,z,ry=0,rx=0){const m=new T.Mesh(geo,new T.MeshLambertMaterial({color:col}));m.position.set(x,y,z);m.rotation.set(rx,ry,0);world.add(m);return m}
function lawn(){
 const white=0xf3f4f2,steel=0xd9dde0,grass=0x45622c
 // 넓은 잔디: 바닥을 넓히고 잔디 깎은 줄무늬
 B(0,-.12,8,104,.2,64,grass)
 for(let k=-5;k<=5;k++)if(k)B(k*5.2,-.005,8,2.6,.01,30,k%2?0x4d6d31:0x41602a)
 // 운동장 둘레 산책로
 for(const s of [-1,1]){B(s*21.5,-.004,7.5,2,.012,31,0x8c7a5b);B(s*12.2,-.004,22.2,18.6,.012,2,0x8c7a5b)}
 B(0,-.004,-5.6,46,.012,1.4,0x8c7a5b)
 // 가로등(불빛은 숲 그룹에 있다)
 for(const s of [-1,1])for(const [x,z] of [[10,-3],[18,-3],[10,10],[18,10],[10,21],[18,21]]){const lx=s*x
  B(lx,2,z,.14,4,.14,0x2f3a40);B(lx,4.05,z,.5,.16,.5,0x2f3a40);B(lx,3.9,z,.32,.16,.32,0xfff1b8);B(lx,.08,z,.45,.16,.45,0x2f3a40);block(lx,z,.2,.2)}
 // 원형 고리 쉼터(왼쪽 잔디): 가운데 기둥 + 층층 고리 + 지붕 고리
 const cx=-13,cz=11
 solid(new T.CylinderGeometry(.2,.26,4.6,12),steel,cx,2.3,cz);block(cx,cz,.4,.4)
 ;[[1.25,1.7],[1.75,2.15],[2.25,2.6],[3.2,4.4]].forEach(([y,r],k)=>{solid(new T.TorusGeometry(r,k===3?.22:.12,8,48),white,cx,y+.9,cz,0,Math.PI/2).scale.set(1,1,k===3?.5:1)})
 solid(new T.CylinderGeometry(1.2,1.2,.1,32),white,cx,4.15,cz)
 // 곡선 지붕 길: 쉼터에서 오른쪽 앞으로 휘어진 차양
 const R=7,ox=cx+R,oz=cz
 for(let a=Math.PI*.98;a>Math.PI*.44;a-=.085){
  const x=ox+R*Math.cos(a),z=oz+R*Math.sin(a)
  solid(new T.BoxGeometry(.72,.12,1.5),white,x,2.85,z,-a)
  if(Math.round(a/.085)%3===0){solid(new T.CylinderGeometry(.06,.06,2.8,8),steel,x,1.4,z);block(x,z,.12,.12)}
 }
 // 쉼터 아래 둥근 벤치(앉을 수 있다)
 for(let k=0;k<6;k++){const a=k*Math.PI/3,x=cx+1.15*Math.cos(a),z=cz+1.15*Math.sin(a)
  solid(new T.BoxGeometry(.7,.1,.42),0xb17b52,x,.46,z,-a+Math.PI/2);solid(new T.BoxGeometry(.12,.42,.12),0x5b5f66,x,.21,z)
  seatSpot(x,z,.51,Math.atan2(Math.cos(a),Math.sin(a)))}
 // 가로수 길 옆 벤치: 길을 바라본다
 for(const s of [-1,1])for(const z of [1.5,7.5]){const x=s*6.4
  B(x,.45,z,.55,.08,1.9,0xb17b52);B(x+s*.27,.78,z,.08,.55,1.9,0xb17b52);for(const d of [-.75,.75])B(x,.22,z+d,.5,.44,.08,0x5b5f66)
  for(const d of [-.45,.45])seatSpot(x,z+d,.5,s*Math.PI/2);block(x,z,.55,1.9)}
 // 본관 앞 화단 테두리
 for(const s of [-1,1])B(s*15.5,.12,-6.6,24,.24,.18,0xd9d3c4)
 // 오른쪽 잔디 끝: 작은 정원수
 for(const [x,z] of [[13,15],[16,4],[8,18],[-8,19],[-17,2]]){B(x,.6,z,.22,1.2,.22,0x6b4a2f);B(x,1.5,z,1.3,1,1.3,0x3f7b45);B(x,2.15,z,.8,.6,.8,0x5a9a66)}
 label('늘푸른 잔디 운동장',0,3.3,20.5,4.6,'#164a37',Math.PI)
 annex()
}

// 운동장 오른쪽 별동: 1층 급식소·CU 편의점, 2층 대강당(체육관). 바깥 모습만 그린다(본관 지도·통로·문제에는 넣지 않는다).
function annex(){
 const x0=32,white=0xeceae4,gray=0xb9bcbf,glassC=0x6f9fb8,lit=0xffd98a
 const front=x0-.1,face=-Math.PI/2
 // 몸체: 1층(0~4.4), 2층 대강당(4.4~12), 둥근 지붕 느낌의 계단식 지붕
 B(x0+7,2.2,-3,14,4.4,24,white);B(x0+7,8.2,-3,14,7.6,24,0xe4e2dc)
 for(let k=0;k<4;k++)B(x0+7,12.2+k*.35,-3,14-k*3,.35,24.4,k%2?0x8a99a6:0x9aa8b4)
 B(front,4.45,-3,.3,.25,24.6,gray)
 // 2층 대강당: 큰 창 띠와 색 패널(본관처럼 분홍·파랑)
 for(let z=-13.5;z<=7.6;z+=3){B(front,8.4,z,.12,4.4,2.2,glassC);B(front-.05,8.4,z,.06,4.4,.08,white);if(Math.round(z)%2)B(front-.06,7.2,z,.04,1.8,2,lit)}
 B(front,11.4,-3,.14,.9,24,0xc23a5a);B(front,5.2,-3,.14,.6,24,0x2c6fb3)
 label('대강당 (체육관)',front-.12,11.4,-3,6,'#2a1f3a',face)
 // 1층 급식소(본관 쪽 북쪽 끝): 유리문 두 쌍과 차양
 for(const z of [-9.4,-6]){B(front,1.6,z,.12,3.1,3,glassC);B(front-.06,1.6,z,.06,3.1,.08,white);B(front-.06,1.6,z,.04,2.6,2.6,lit)}
 B(front-1,3.5,-7.7,2,.18,6.8,gray);for(const z of [-11,-4.4])B(front-1.9,1.75,z,.16,3.5,.16,gray)
 label('급식소',front-2.02,3.85,-7.7,3.4,'#1d5a45',face)
 // 1층 CU 편의점: 통유리와 보라·초록 띠, 간판
 B(front,1.7,4.2,.1,3.2,6.2,glassC);B(front-.05,1.7,4.2,.04,2.8,5.8,0xfff2c8)
 for(let k=0;k<3;k++)B(front-.07,.9+k*.55,4.2,.12,.05,5.4,0xdddddd)
 B(front-.06,3.6,4.2,.1,.36,6.4,0x7a3fa0);B(front-.06,3.25,4.2,.1,.2,6.4,0x8cc63f)
 label('CU 편의점',front-.14,3.62,4.2,3,'#5b2d80',face)
 // 급식소 바로 앞 바깥 계단: 잔디광장에서 올라가 2층 대강당 입구로(14차)
 for(let k=0;k<13;k++){const t=(k+1)*.3;B(23.25+k*.5,t/2,-1.8,.5,t,2.6,0xc9ccce);B(23.25+k*.5,t+.015,-1.8,.52,.03,2.62,0xe6e8e9)}
 B(30.75,1.95,-1.8,2.3,3.9,2.6,0xc9ccce);B(30.75,3.915,-1.8,2.32,.03,2.62,0xe6e8e9)
 for(const s of [-1,1]){for(let k=0;k<=12;k+=3)B(23.25+k*.5,(k+1)*.3+.55,-1.8+s*1.32,.06,1.1,.06,0x6b7377);B(26.25,3,-1.8+s*1.32,7.7,.06,.06,0x6b7377,.54);block(26.5,-1.8+s*1.4,7.4,.12)}
 B(front-.12,5.5,-1.8,.1,2.5,2,glassC);B(front-.18,5.5,-1.8,.04,2.1,1.8,lit)
 label('2층 대강당 입구',front-.26,7.15,-1.8,3.2,'#153c80',face)
 label('↑ 2층 대강당 계단',22.5,1.7,-1.8,2.8,'#153c80',face)
 // 앞 보도와 안내 표지(별동)
 B(front-3,-.003,-3,6,.012,26,0xb3a88f)
 B(23.6,1.1,9.4,.12,2.2,.12,0x2f3a40);block(23.6,9.4,.2,.2);label('별관 · ↑급식소 · 계단(2층 대강당) · CU↓',23.6,2.1,9.4,4.4,'#164a37',face)
}
