// 넓어진 잔디 운동장(장소 0). 학교 앞 넓은 잔디, 원형 고리 쉼터와 곡선 지붕 길, 가로등, 벤치, 화단.
// 식당·강당 별동은 넣지 않는다.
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
}
