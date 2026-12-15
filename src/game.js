const T=THREE,$=id=>document.getElementById(id),r=new T.WebGLRenderer({antialias:(navigator.deviceMemory||4)>4}),cam=new T.PerspectiveCamera(64,1,.05,150),scene=new T.Scene(),cube=new T.BoxGeometry(),mat=new T.MeshLambertMaterial(),hero=new T.Group(),world=new T.Group()
document.body.append(r.domElement);scene.background=new T.Color(0xa3dafa);scene.add(world,hero,new T.HemisphereLight(0xfffaff,0xffecdc,2.1))
let sun=new T.DirectionalLight(0xfff4dd,1.75);sun.position.set(-6,10,5);scene.add(sun)
onresize=()=>{cam.aspect=innerWidth/innerHeight;cam.fov=cam.aspect<.8?76:60;cam.updateProjectionMatrix();r.setPixelRatio(Math.min(1.25,devicePixelRatio));r.setSize(innerWidth,innerHeight)};onresize()
const names=['잔디광장','중앙현관','취업지원·산학협력실 복도','글빛누리 도서관','보건간호과 입구','간호실습실 복도','기초간호실습실 Ⅰ','기초간호실습실 Ⅱ','종합간호실습실','1·2층 연결계단','2층 복도','NCS 요양지원실습실','3층 중앙복도 · 1학년','1-1 교실','다온 학생라운지','가온 입구','가온 창가 복도','가온 스터디카페','4층 중앙복도 · 2학년','4층 PBL실','피트니스센터 입구','피트니스센터','라온 입구','라온 학생라운지','영상크리에이터과 복도','영상편집실 Ⅱ · 부스','방송스튜디오','영상크리에이터실','영상편집실 2 · 편집 교실','5층 중앙복도','무한공방','음악실 입구','음악실','꿈뜰리에 입구','꿈뜰리에','아트홀 입구','아트홀 · 미술실','금융실무실',null,null,null,'행정실·교장실 복도','교무실','1학년 교실 복도','평가실','보건실','위클래스','1-2 교실','1-3 교실','1-4 교실','1-5 교실','1-6 교실','1-7 교실','1-8 교실','3층 3학년 1~4반 · 학생 쉼터','3-1 교실','3-2 교실','3-3 교실','3-4 교실','2층 3학년 5~8반 복도','3-5 교실','3-6 교실','3-7 교실','3-8 교실','2-1 교실','2-2 교실','2-3 교실','2-4 교실','2-5 교실','2-6 교실','2-7 교실','2-8 교실','4층 학생 쉼터','진로실','정보실','행정실','교장실','산학협력실','보건의료행정실','별관 급식소','CU 편의점','2층 대강당'],blue=0x164999,white=0xfffdfa,wood=0xb17b52,ink=0x243350,glass=0x98d8ed,pink=0xe6337e,red=0x99283a,teal=0x18c0b0,got=new Set()
let boxes=[],walls=[],idx=0,w,yaw=0,tilt=.29,dy=0,h=0,time=0,keys={},jx=0,jz=0,drag,star,goal,ground=0
function B(x,y,z,a,b,c,color,rot=0){boxes.push([x,y,z,a,b,c,color,rot])}
function block(x,z,a,c){walls.push([x,z,a/2+.29,c/2+.29])}
function label(txt,x,y,z,width,bg='#153c80',angle=0){
let c=document.createElement('canvas');c.width=640;c.height=100;let g=c.getContext('2d');g.scale(.625,.625);g.fillStyle=idx?'#113d33':bg;g.fillRect(0,0,1024,160);g.strokeStyle='#e3b75f';g.lineWidth=5;g.strokeRect(7,7,1010,146);g.fillStyle='#ffe28b';for(let u of [48,976]){g.save();g.translate(u,80);g.rotate(.785);g.fillRect(-15,-15,30,30);g.restore()}g.fillStyle='#fff5d3';g.font='bold 86px sans-serif';g.textAlign='center';g.fillText(txt,512,110,856)
let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;let m=new T.Mesh(new T.PlaneGeometry(width,width/6.4),new T.MeshBasicMaterial({map:t}));m.position.set(x,y,z);m.rotation.y=angle;world.add(m)}
// Gold compass rose woven into the festival runners and wall hangings
function rose(g,x,y,r){
 g.save();g.translate(x,y)
 for(let size of [.82,.91]){g.beginPath();g.arc(0,0,r*size,0,7);g.strokeStyle='#edc572';g.lineWidth=r*.018;g.stroke()}
 for(let n=0;n<8;n++){
  g.rotate(Math.PI/4)
  for(let side of [-1,1]){
   g.beginPath();g.moveTo(0,0);g.lineTo(r*.155*side,-r*.16);g.lineTo(0,-r*(n%2?1:.64));g.fillStyle=side<0?'#ffecaa':'#c28639';g.fill()
  }
 }
 g.beginPath();g.arc(0,0,r*.103,0,7);g.fillStyle='#fff5b5';g.fill();g.restore()
}
function textile(x,y,z,size,flat,col,angle=0){
 const c=document.createElement('canvas');c.width=384;c.height=flat?384:768
 const g=c.getContext('2d')
 if(flat){
  g.fillStyle=col;g.beginPath();g.arc(192,192,189,0,7);g.fill();rose(g,192,192,186)
 }else{
  g.beginPath();g.moveTo(0,0);g.lineTo(384,0);g.lineTo(384,632);g.lineTo(192,758);g.lineTo(0,632);g.closePath();g.clip()
  let grad=g.createLinearGradient(0,0,0,740);grad.addColorStop(0,'#0b2224');grad.addColorStop(.62,col);grad.addColorStop(1,'#071f21');g.fillStyle=grad;g.fillRect(0,0,384,768)
  for(let j=0;j<36;j++){g.fillStyle='#ffde85';g.fillRect(28+(j*131)%320,40+(j*73)%475,4,4)}
  for(let n=0;n<3;n++)for(let j=0;j<12;j++){
   let u=j*39-20,v=330+90*n+80*Math.sin(j*3.67+n)-.003*(u-192)**2
   g.fillStyle=['#558464','#245844','#0e302b'][n]
   for(let k=0;k<6;k++){g.beginPath();g.moveTo(u,v+k*43);g.lineTo(u-12-k*8,v+k*43+74);g.lineTo(u+12+k*8,v+k*43+74);g.fill()}
   g.fillRect(u-24,v+285,48,300)
  }
  rose(g,192,194,130)
  g.strokeStyle='#eac376';g.lineWidth=7;g.beginPath();g.moveTo(16,0);g.lineTo(16,620);g.lineTo(192,734);g.lineTo(368,620);g.lineTo(368,0);g.stroke()
  g.fillStyle='#ffdd8b';g.textAlign='center';g.font='bold 76px serif';g.fillText('✦ 33 ✦',192,605)
 }
 let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace
 let obj=new T.Mesh(new T.PlaneGeometry(size,flat?size:size*2),new T.MeshBasicMaterial({map:t,alphaTest:.35}))
 obj.position.set(x,y,z);if(flat)obj.rotation.x=-Math.PI/2;else obj.rotation.y=angle;world.add(obj)
}
function enchanted(i){
 sparks.visible=!!i;if(!i||i>=79)return
 const hall=!!doors[i]||[43,54,59].includes(i),classroom=juniors.includes(i)||seniors.includes(i)||lower.includes(i)||year2.includes(i)
 const color=i===59||lower.includes(i)||year2.includes(i)?0x233b65:i===54||seniors.includes(i)?0x423053:i===10||i===42?0x123e46:0x134135
 const cloth='#'+color.toString(16),gold=0xdfb256
 function ivy(x,y,z,length){
  for(let j=0;j<length;j++){
   let side=j%2?1:-1
   B(x,y-j*.171,z,.047,.23,.055,0x41522b)
   B(x+side*.126,y-j*.171,z+.06,.29,.159,.1,[0x427333,0x1a5838,0x739138,0x286037][j%4],side*.61)
  }
  B(x,y-length*.171,z,.145,.145,.11,gold,.785)
 }
 function runner(x,z,a,b){
  B(x,.016,z,a,.012,b,color)
  for(let s of [-1,1])for(let d of [.08,.17])B(x+(hall?0:s*(a/2-d)),.024,z+(hall?s*(b/2-d):0),hall?a:.038,.003,hall?.038:b,gold)
 }
 if(hall){
  runner(0,0,w*2-.6,2.86)
  let xs=doors[i]?doors[i].map(v=>v[0]):(hallRooms(i)).map((_,j,l)=>(j-(l.length-1)/2)*5)
  for(let x of xs){
   for(let s of [-1,1])ivy(x+s*(i===10?1.87:1.53),3.44,-4.46,s===1?5:8)
   textile(x,.032,0,1.55,true,cloth)
  }
  for(let x of (doors[i]?[]:[0]))textile(x,2.63,i===10?-7.95:-4.54,1.27,false,cloth)
  for(let z of [7.83,-4.33]){
   B(0,5.12,z,2*w,.22,.32,0x214e32)
   for(let x=-w+1;x<w;x+=2){
    B(x,4.99,z,1.94,.1,.18,0x57843d)
    if(z<0&&(doors[i]||Math.abs(x)<3||x>=10))continue
    ivy(x,4.93,z+.1,2+Math.abs(x)%3)
   }
  }
 }else{
  let end=[1,3,5,12,15].includes(i)?-.8:-6.7
  runner(0,(end+6.8)/2,2.36,6.8-end)
  for(let z of [1.65,5.4,-3.5])if(z>end)textile(0,.032,z,1.93,true,cloth)
  for(let s of [-1,1]){
   let x=s*(w-.52)
   B(x,5.02,0,.65,.36,18,0x1a4930)
   for(let j=0;j<20;j++){
    let z=j*.9-8.3
    B(x-s*.21,4.86+.13*Math.sin(j),z,.75+.42*Math.sin(j*7),.42,.94,[0x285832,0x497532,0x164835][j%3],s*.39)
    if(j%3===0)ivy(x-s*.41,4.72,z,3+(j%5))
   }
   if(i!==12&&i!==15){
    B(0,5.13,-8.14,w*2,.28,.32,0x2b5634)
    ivy(s*(w<4?2.23:2.64),5,-8.13,7)
   }
   if(w>4&&![1,12,15,26,40].includes(i)&&(!classroom||s>0&&!booths[i]))textile(s*4.28,3.11,-7.64,1.46,false,cloth)
   if(w<4)for(let z of [-5.4,2.4])if(i!==5||s<0)textile(s*(w-.52),2.85,z,1.12,false,cloth,-s*Math.PI/2)
  }
  if(classroom&&!booths[i]?.open){
   for(let s of [-1,1])for(let x of [2.65,4.85])for(let z of [-4,.7,5.4])B(s*x,.946,z,.45,.08,.34,color)
  }
 }
}

function boxMesh(list,material){let m=new T.InstancedMesh(cube,material,list.length),o=new T.Object3D();list.forEach(([x,y,z,a,b,c,col,rot],i)=>{o.position.set(x,y,z);o.scale.set(a,b,c);o.rotation.z=rot;o.updateMatrix();m.setMatrixAt(i,o.matrix);m.setColorAt(i,new T.Color(col))});world.add(m);return m}
// 창밖 풍경은 따로 그려 저녁 하늘에 맞춰 어둡게 한다
let outBoxes=[];const outMat=new T.MeshLambertMaterial()
function flush(){enchanted(idx);boxMesh(boxes,mat);if(outBoxes.length){boxMesh(outBoxes,outMat).userData.outdoor=true;outBoxes=[]}populate(idx)}
function part(x,y,z,a,b,c,col){let o=new T.Mesh(cube,new T.MeshLambertMaterial({color:col}));o.position.set(x,y,z);o.scale.set(a,b,c);hero.add(o);return o}
let legs=[],arms=[]
for(let s of [-1,1]){legs.push(part(s*.15,.28,0,.25,.55,.29,ink));arms.push(part(s*.4,.85,0,.19,.57,.32,0x157051));part(s*.16,1.52,-.35,.06,.09,.03,ink)}
part(0,.85,0,.6,.67,.39,0x116659);part(0,1.51,0,.7,.63,.67,0xffc598);part(0,1.78,0,.76,.25,.73,0x432a39);part(0,1.51,.26,.75,.54,.23,0x432a39);part(0,1.95,0,.79,.18,.79,0xfff7df);part(0,1.88,-.39,.8,.07,.27,0xb8233a);part(0,.88,.26,.46,.54,.21,0x82451c);part(0,.8,.38,.34,.2,.06,0xb47d38);part(0,1,.38,.15,.08,.04,white)
let shadow=new T.Mesh(new T.CircleGeometry(.53,32),new T.MeshBasicMaterial({color:0x22243a,transparent:true,opacity:.23}));shadow.rotation.x=-Math.PI/2;scene.add(shadow)
let shape=new T.Shape();for(let k=0;k<16;k++){let a=k*Math.PI/8,l=k%2?.15:k%4?.38:.69;shape[k?'lineTo':'moveTo'](Math.sin(a)*l,Math.cos(a)*l)}shape.closePath()
star=new T.Mesh(new T.ExtrudeGeometry(shape,{depth:.12,bevelSize:.045,bevelThickness:.04}),new T.MeshStandardMaterial({color:0xffba00,emissive:0x995500}));const treasures=new T.Group();treasures.add(star);scene.add(treasures)
function desk(x,z,col,seat){block(x,z+.3,2,1.5);for(const s of [-1,1])seatSpot(x+s*.46,z+.67,.53,0);B(x,.85,z,2,.11,.83,col);for(let s of [-1,1]){B(x+s*.86,.4,z,.09,.8,.65,0x737985);let a=x+s*.46;B(a,.47,z+.67,.64,.11,.53,seat);B(a,.77,z+.91,.64,.62,.1,seat);B(a,.23,z+.67,.12,.46,.12,ink);B(a,.05,z+.67,.55,.07,.4,ink)}}
part(0,2.09,0,.64,.24,.64,0x9f1435);part(0,2.28,0,.24,.22,.24,white);part(0,1.22,0,.82,.19,.82,red);part(.26,1,.43,.17,.58,.09,red)
const forest=new T.Group(),foliage=[],poly=new T.DodecahedronGeometry(1),bark=new T.CylinderGeometry(.7,1,1,7)
scene.add(forest)
let seed=33
function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
function scatter(g,items){
let batch=new T.InstancedMesh(g,mat,items.length),o=new T.Object3D()
items.forEach(([x,y,z,a,b,c,col,angle=0],k)=>{o.position.set(x,y,z);o.scale.set(a,b,c);o.rotation.set(0,rnd()*3,0);o.rotation.order='ZXY';o.rotation.z=angle;o.updateMatrix();batch.setMatrixAt(k,o.matrix);batch.setColorAt(k,new T.Color(col))});forest.add(batch)}
const limbs=[]
for(let s of [-1,1]){
for(let j=0;j<26;j++){
const edge=j%3,z=j<6?-6+j*4.15:edge===0?24+rnd()*7:s>0?14+rnd()*14:edge===1?rnd()*34-6:-1+rnd()*24,x=s*(j<6?4.35+rnd()*.7:edge===0?rnd()*28:edge===1?25+rnd()*6:21+rnd()*3),height=6+rnd()*4
limbs.push([x,height/2,z,.55,height,.6,0x583826,s*.085])
for(let q of [-1,1]){
limbs.push([x+q*.97,height*.68,z,.29,4.6,.27,0x69402a,-q*.64])
for(let m=0;m<7;m++)foliage.push([x+q*1.9+rnd()*2-1,height*.89+rnd()*2,z+rnd()*4-2,1.3+rnd(),1+rnd(),1.8,[0x16462e,0x49772c,0x296135,0x789737,0x154c3a][m%5]])}}
for(let j=0;j<480;j++){const bed=j%3,x=s*(bed===0?2.2+rnd()*1.6:bed===1?3+rnd()*25:22+rnd()*8),z=bed===0?rnd()*25-8:bed===1?-7.6+rnd()*1.8:s>0?14+rnd()*12:rnd()*30-4,sz=.17+rnd()*.59
foliage.push([x,.06,z,sz,sz*.86,sz,[0x204722,0x577327,0x355b25,0x788a34][j%4]])
if(j%4===0||bed===1&&j%2)foliage.push([x,sz*.83,z,.11,.14,.11,bed===1?[0xd9344a,0xff8fb0,0xffca43][j%3]:j%8?0xffca43:0xffefbf])}}
scatter(poly,foliage);scatter(bark,limbs)
const disk=document.createElement('canvas');disk.width=disk.height=128
let ctx=disk.getContext('2d'),grad=ctx.createRadialGradient(64,64,0,64,64,64)
for(let [u,col] of [[0,'#fffffa'],[.09,'#fffbc3'],[.18,'#ffdc65aa'],[.42,'#ffae2140'],[1,'#ffa90000']])grad.addColorStop(u,col)
ctx.fillStyle=grad;ctx.fillRect(0,0,128,128)
const glow=new T.CanvasTexture(disk)
const sparks=new T.Points(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(Array.from({length:288},(_,k)=>k%3===0?rnd()*16-8:k%3===1?rnd()*3.8+.55:rnd()*15-7.5),3)),new T.PointsMaterial({size:.26,map:glow,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
scene.add(sparks)
function shine(x,y,z,size){let sprite=new T.Sprite(new T.SpriteMaterial({map:glow,blending:T.AdditiveBlending,depthWrite:false}));sprite.position.set(x,y,z);sprite.scale.setScalar(size);forest.add(sprite)}
for(let s of [-1,1])for(let z of [-6,-1,4,9,14])shine(s*2.54,1.4,z,4.1)
// 넓어진 잔디 운동장의 가로등 불빛
for(let s of [-1,1])for(const [x,z] of [[10,-3],[18,-3],[10,10],[18,10],[10,21],[18,21]])shine(s*x,4.05,z,3.2)
let motes=Array.from({length:1350},(_,k)=>k%3===1?rnd()*8:rnd()*24-12)
const flies=new T.Points(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(motes,3)),new T.PointsMaterial({size:.47,map:glow,blending:T.AdditiveBlending,transparent:true,depthWrite:false}));forest.add(flies)
const aura=new T.Sprite(new T.SpriteMaterial({map:glow,opacity:.75,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));aura.scale.setScalar(3.5);star.add(aura)
function grove(i,top){
if(i)return
for(let k=-8;k<=16;k++){
let x=.26*Math.sin(k*.55)
B(x,.005,k,4.6,.024,1.01,0x826336)
for(let j=-1;j<=1;j++)B(x+j*1.47,.022,k,1.41,.024,.93,[0xb39764,0xc1a273,0xa48656][(k*7+j+90)%3])}
for(let s of [-1,1])for(let z of [-6,-1,4,9,14]){
let x=s*2.54;B(x,.47,z,.15,.94,.15,0x492910);B(x,1.32,z,.42,.68,.42,0xffd363)
for(let y of [.95,1.69])B(x,y,z,.6,.11,.6,0x624320)
for(let q of [-1,1])B(x+q*.21,1.32,z+.21,.043,.66,.043,0x754511)
B(x,1.86,z,.26,.26,.26,0xd19b35,.785)}
label('제33회 한일 늘푸름제',0,6.3,-8.6,9,'#163723')
}
const labDoors=[5,1.5,-2],labAt=z=>labDoors.findIndex(v=>Math.abs(v-z)<1.22)
const juniors=[13,47,48,49,50,51,52,53],seniors=[55,56,57,58]
const lower=[60,61,62,63],hallRooms=id=>id===43?juniors:id===59?lower:seniors
let gaonOrigin=14
// x, destination, direction of climb, sign
const flights={
 59:[[12,54,1,'3층 3학년 1~4반 ↑'],[16,3,-1,'1층 도서관 ↓']],
 54:[[12,59,-1,'2층 3학년 5~8반 ↓']],
 3:[[0,59,1,'2층 3학년 5~8반 ↑']]
}
function flightAt(id,x){return flights[id]?.find(([cx])=>Math.abs(x-cx)<1.68)}
function flightHeight(id,x,z){
 const flight=flightAt(id,x)
 return flight?flight[2]*.21*Math.max(0,Math.min(12,Math.floor((-z-1.5)/.48)+1)):0
}
function drawFlights(id){
 for(const [x,to,sign,title] of flights[id]){
  label(title,x,3.81,-2.26,3.86,'#153e32')
  const landing=sign*2.52
  B(x,landing+1.13,-8.03,3.25,2.26,.16,wood)
  B(x,landing+1.06,-7.91,2.95,2.12,.12,0x58847b)
  B(x,landing+1.06,-7.81,.06,2.12,.08,0xffcb69)
  label(title,x,landing+1.66,-7.69,2.89,'#153e32')
  B(x,.045,-1.22,3.3,.04,.28,0xf3bd53)
  if(sign<0){
   B(x,-1.39,-8.3,4,3,.24,0x729884)
   for(let side of [-1,1])B(x+side*1.79,-1.38,-5,.24,2.84,7,0x988470)
  }
  for(let k=0;k<12;k++){
   const y=sign*(k+1)*.21,z=-1.74-k*.48
   B(x,y-.13,z,3.58,.26,.48,k%2?0xd4bda1:0xe8d5b8)
   B(x,y+.006,z+.2,3.55,.014,.06,0x94683f)
   for(let d of [-1,1]){
    B(x+d*1.7,y+.47,z,.08,.94,.08,0x264336)
    B(x+d*1.7,y+.94,z,.13,.1,.52,wood)
   }
  }
  B(x,sign*2.52-.1,-7.96,3.6,.2,1.42,wood)
 }
}
function takeFlight(f){
 clear();let from=idx
 if(f[1]===3){flights[3][0]=[0,from,1,from===10?'2층 왼쪽 복도 ↑':'2층 3학년 5~8반 ↑',0]}
 if(f[1]===18&&f[4]===0&&from!==29){
  flights[18][1][1]=from
  flights[18][1][3]=from===54?'3층 3-1~4 ↓':'3층 1학년 ↓'
 }
 build(f[1])
 if(doors[idx]){
  const j=f[4]??(from===54?0:1)
  p.set(landings[j]+(idx===29?0:f[2]>0?-2:2),0,1.55)
  yaw=0
 }else if(idx===1||idx===5||idx===3){
  p.set(0,0,idx===3?-.45:idx===5?-3.4:0);yaw=Math.PI
 }else{
  p.set(from===18?-10.45:10.45,0,.18);yaw=from===18?-Math.PI/2:Math.PI/2
 }
 hero.rotation.y=yaw
}

const frameCol=0x76858d
function pane(x,y,z,a,b,ry=0){const m=new T.Mesh(new T.PlaneGeometry(a,b),new T.MeshBasicMaterial({color:0xd6eef8,transparent:true,opacity:.14,depthWrite:false,side:T.DoubleSide}));m.position.set(x,y,z);m.rotation.y=ry;world.add(m)}
function openings(i,keep){
 const list=[]
 for(let x=-w+1;x<w;x+=2){const k=Math.round((x+w-1)/2)
  if(k%5>0&&k%5<3&&Math.abs(x)<w-2&&keep.every(d=>Math.abs(x-d)>2.9)){const l=list.at(-1);if(l&&Math.abs(l[1]-(x-1))<.01)l[1]=x+1;else list.push([x-1,x+1])}}
 return list}
function backWall(zb,list,sill,head,top,col){
 B(0,(sill-.05)/2,zb,2*w,sill+.05,.2,col);B(0,(head+top)/2,zb,2*w,top-head,.2,col)
 let a=-w;for(const [x0,x1] of [...list,[w,w]]){if(x0>a+.01)B((a+x0)/2,(sill+head)/2,zb,x0-a,head-sill,.2,col);a=x1}
 for(const [x0,x1] of list){const c=(x0+x1)/2,m=(sill+head)/2
  B(c,sill,zb-.17,x1-x0+.12,.07,.4,0xf7f3ea);B(c,head,zb-.08,x1-x0,.1,.16,frameCol);B(c,head-.62,zb-.08,x1-x0,.06,.1,frameCol)
  for(let x=x0;x<=x1+.01;x+=2)B(x,m,zb-.08,.1,head-sill,.16,frameCol)
  pane(c,m,zb,x1-x0,head-sill)}}
function curtain(s,top){const x=s*(w-.1),d=17.3
 B(x,.1,0,.3,.24,d,frameCol);B(x,top-.14,0,.3,.28,d,frameCol);B(x,1.05,0,.14,.07,d,frameCol);B(x,top*.66,0,.14,.08,d,frameCol)
 for(let z=-d/2;z<=d/2+.01;z+=d/6)B(x,top/2,z,.22,top,.16,frameCol)
 pane(x,top/2,0,d,top,Math.PI/2)}
function scenery(i){const keep=boxes;boxes=outBoxes;try{sceneryView(i)}finally{outBoxes=boxes;boxes=keep}}
function sceneryView(i){
 const f=Math.max(2,floorOf(i)),g=-(f-1)*4.2-.32;let seed=i*977+31
 const rn=()=>(seed=seed*16807%2147483647)/2147483647
 B(0,g,12,2*w+150,.2,110,0x9cc97b)
 B(0,g+.11,16,2*w+150,.02,3.2,0xd9cba8);for(const s of [-1,1])B(s*(w+9),g+.11,0,3.2,.02,60,0xd9cba8)
 const greens=[0x4f8d4b,0x3f7b45,0x67a35a,0x5a9a66,0x7bb36a]
 const tree=(x,z)=>{const tall=rn()<.35,h=(tall?5:2.2)+rn()*2.5+(f-2)*1.2,c=tall?1.5+rn():2+rn()*1.6,col=greens[rn()*5|0]
  B(x,g+h/2,z,.4,h,.4,0x7b5a3c)
  if(tall){B(x,g+h+.6,z,c,c*1.7,c,col);B(x,g+h+c*1.2+.4,z,c*.6,c*.9,c*.6,col)}
  else{B(x,g+h+c*.35,z,c,c*.85,c,col);B(x,g+h+c*.9,z,c*.62,c*.55,c*.62,greens[(rn()*5|0)])}}
 for(let n=0;n<70;n++){
  if(n%3<2){const x=(rn()*2-1)*(w+28),z=11+rn()*34;if(Math.abs(z-16)>2.2)tree(x,z)}
  else{const s=rn()<.5?-1:1,x=s*(w+3+rn()*26),z=-26+rn()*66;if(Math.abs(Math.abs(x)-w-9)>2.2)tree(x,z)}}
 for(let n=0;n<24;n++){const x=(rn()*2-1)*(w+30),z=10+rn()*30;B(x,g+.45,z,1.3,.9,1.1,greens[n%5])}
 for(let k=-4;k<=4;k++){const H=-g+2+rn()*7;B(k*(w/2+12),g+H/2,78+rn()*8,w+30,H,14,rn()<.5?0x86b68b:0x79a985)}
 for(const s of [-1,1])for(let k=-2;k<=3;k++){const H=-g+2.5+rn()*6;B(s*(w+70+rn()*8),g+H/2,k*22,14,H,26,0x86b28f)}
 for(let k=-5;k<=5;k++){const H=-g+8+rn()*8;B(k*(w/2+18),g+H/2,108,w/2+30,H,10,0xa6c2cc)}
 for(let n=0;n<16;n++){const back=n%2,x=back?(rn()*2-1)*(w+50):(rn()<.5?-1:1)*(w+30+rn()*40),z=back?55+rn()*40:-30+rn()*70,y=9+rn()*7,a=4+rn()*5
  B(x,y,z,a,1.1,a*.55,0xffffff);B(x+a*.2,y+.6,z,a*.5,.9,a*.4,0xfbfdff)}
}

function schoolHall(i){
const first=i===43,rooms=hallRooms(i)
const wins=openings(i,[0])
for(let s of [-1,1]){
 if(s<0)B(0,2.6,s*8.7,w*2,5.3,.2,white);B(0,.73,s*8.53,w*2,1.46,.1,0xb6d8bd)
 curtain(s,5.3)}
backWall(8.7,wins,1.78,4.22,5.3,white);scenery(i)
if(first)B(0,-.1,0,w*2,.2,18,0xf5ecde)
else{
 B(0,-.1,3.75,w*2,.2,10.5,0xe6ba90)
 B((10-w)/2,-.1,-5.25,w+10,.2,7.5,0xe6ba90)
 drawFlights(i)
}
B(0,5.4,0,w*2,.2,18,white)
for(let x=-w+1;x<w;x+=2){
 if(first||x<10)B(x,.01,0,.02,.012,17,0xc4ae97);if(!wins.some(([a,b])=>x>a&&x<b))B(x,3,8.3,1.82,2.44,.12,glass)
 if(x%4===0)B(x,5.26,0,1.2,.09,3,white)}
rooms.forEach((id,j)=>{
 let x=(j-(rooms.length-1)/2)*5
 B(x,2.5,-5,5,5,.22,0xfff1db);B(x,1.8,-4.8,2.74,3.6,.18,wood);B(x,2.3,-4.68,2.3,1.26,.09,glass)
 B(x+.98,1.36,-4.54,.12,.4,.09,ink);B(x,.04,-3.85,3.75,.045,1.85,teal)
 label(names[id],x,3.9,-4.61,3.6,first?'#144c5c':'#84472f')
})
p.z=1.5; if(first){
 for(let s of [-1,1]){B(22*s,2,0,.32,4,5,blue);B(21.77*s,1.65,0,.14,3.3,4,glass);B(21*s,.04,0,2,.05,5,teal)
 label(s<0?'학생 쉼터 · 3학년':'가온 스터디카페',21.6*s,3.8,0,5,'#103954',-s*Math.PI/2)}
 label('← 학생 쉼터　　가온 →',0,4.68,-4.55,5,'#164a37')
}else{
 for(let x of [-8,-4,4,8]){for(const s of [-1,1])seatSpot(x+s*.8,5.9,.8,0);B(x,.4,6,3.35,.8,1.5,0x376973);B(x,1.1,6.66,3.35,.85,.24,0x27485a);B(x,.94,6,.97,.67,.35,0xffbf61);block(x,6,3.35,1.5);B(x,.6,4.6,1.5,.12,1,wood);B(x,.3,4.6,.18,.6,.18,ink);block(x,4.6,1.5,1)}
 label(i===59?'3-5 ~ 3-8　계단 →':'← 4층　쉼터　2층 →',0,4.62,-4.56,4.5,'#764b38')
}
routes(i);flush();$('room').textContent=names[i];update()
}
function schoolMove(){
const first=idx===43,rooms=hallRooms(idx)
let flight=flightAt(idx,p.x)
let n=rooms.find((_,j)=>Math.abs(p.x-(j-(rooms.length-1)/2)*5)<2)
$('hint').textContent=!first&&p.x>9.5&&Math.sin(yaw)>.9?'↑ 교실 방향　　뒤쪽은 계단':flight?'직진　'+flight[3]:n?'↑ '+names[n]+' 입장'+(!first?'　계단 →':''):first?'← 학생 쉼터 · 3학년　　가온 →':idx===59?'↓ 교무실　　3층 · 도서관 계단 →':'↓ 1학년 복도　　2층 계단 →'
if(p.z>7.08&&Math.abs(p.x)<2){leave(Math.cos(yaw)<0);return}
if(n&&p.z< -3.1){clear();build(n);return}
if(first&&Math.abs(p.x)>20.2){let right=p.x>0;clear();if(right)gaonOrigin=43;build(right?15:54)}
}

const year2=[64,65,66,67,68,69,70,71]
const row=ids=>ids.map((id,j)=>[j<4?-21+j*5:6+(j-4)*5,id])
const doors={
 10:[[-22,42],[6,44],[10.2,45],[14.4,46],[18.6,78],[22.8,11]],
 12:[[-26,54],...row(juniors),[26,15]],
 18:[[-26,72],...row(year2),[26,20]],
 29:[[-23,33],[-15,30],[-7,31],[8,35],[18,37]],
 72:[[-6,73],[0,74],[6,27]]
}
const storeys=[1,10,12,18,29]
const wings=['왼쪽','중앙','오른쪽']
const landings=[-32,0,32]
for(let level=1;level<=4;level++){
 let id=storeys[level]
 flights[id]=[]
 landings.forEach((x,j)=>{
  if(level<4)flights[id].push([x-2,storeys[level+1],1,(level+2)+'층 올라가기 ↑',j])
  let below=level===1?[3,1,5][j]:level===3&&j===0?54:storeys[level-1]
  flights[id].push([level===4?x:x+2,below,-1,level===1?['1층 도서관 ↓','1층 중앙현관 ↓','1층 간호동 ↓'][j]:level===3&&j===0?'3층 3-1~4 ↓':level+'층 내려가기 ↓',j])
 })
}
flights[54].push([-12,18,1,'4층 2학년 ↑',0])
const rear={12:[[-4,14],[4,10]],18:[[-4,19],[4,22]],29:[],10:[],72:[[0,18]]}
const floorGuide={10:'← 교무실　·　요양지원실 →',12:'← 학생 쉼터　·　1학년　·　가온 →',18:'← 학생 쉼터　·　2학년　·　피트니스 →',29:'← 무한공방 · 음악실　　아트홀 →',72:'쉼터를 지나 진로실 · 정보실 · 영상실'}
function corridor(i){
 w=i===72?10:36.2
 const floor=i===72?0xd2b087:0xf3e7d5
 B(0,-.11,3.75,2*w,.2,10.5,floor)
 let start=-w
 for(let [x,,dir] of flights[i]||[])if(dir<0){
  B((start+x-1.8)/2,-.11,-5.25,x-1.8-start,.2,7.5,floor)
  start=x+1.8
 }
 B((start+w)/2,-.11,-5.25,w-start,.2,7.5,floor)
 B(0,5.43,0,2*w,.22,18,white)
 for(let s of [-1,1]){
  if(s<0)B(0,2.65,s*8.72,2*w,5.4,.2,white)
  curtain(s,5.4)
  B(0,.7,s*8.53,2*w,1.4,.15,0xa4c5af)
 }
 const wins=openings(i,rear[i].map(d=>d[0]))
 backWall(8.72,wins,1.55,4.05,5.4,white);scenery(i)
 for(let x=-w+1;x<w;x+=2){
  if(!wins.some(([a,b])=>x>a&&x<b))B(x,2.8,8.38,1.92,2.5,.09,glass)
  B(x,.001,3.6,.018,.005,10,0xd2c5b3)
  if(Math.round(x)%4===1||Math.round(x)%4===-1)B(x,5.27,1,1.18,.08,3,white)
 }
 if(flights[i])drawFlights(i)
 for(let [x,n] of doors[i]){
  B(x,2.6,-5.1,5,5.26,.25,0xf5e1c8)
  B(x,1.81,-4.9,3.27,3.62,.21,n===11?red:wood)
  B(x,2.35,-4.75,2.82,1.38,.1,glass)
  B(x+1.23,1.39,-4.61,.12,.4,.09,ink)
  B(x,.04,-3.87,3.75,.04,1.9,teal)
  label(n===54?'학생 쉼터 · 3-1~4':n===72?'학생 쉼터 · 진로실 방면':names[n],x,3.95,-4.68,i===10?4:4.35)
  boothPlaque(n,x)
 }
 for(let [x,n] of rear[i]){
  B(x,1.8,8.12,3.5,3.6,.2,wood);B(x,1.65,7.91,3.13,3.25,.15,glass)
  label(names[n],x,3.9,7.77,4,'#204033',Math.PI)
  B(x,.04,7.36,3.8,.05,1.4,0xffbf54)
 }
 if(i===10)label('교무실을 지나 3학년 5~8반',-22,4.65,-4.58,5)
 if(i===72){
  for(let x of [-7,-3.6,3.6,7]){
   for(const s of [-1,1])seatSpot(x+s*.75,2.85,.96,Math.PI);B(x,.5,2.75,3,.92,1.25,0x275c53);B(x,1.2,2.18,3,.9,.22,0x234a43)
   B(x,1.1,2.76,.84,.44,.52,0xffbe67);block(x,2.75,3,1.25)
   B(x,.57,4.28,1.67,.13,1,wood);B(x,.27,4.28,.24,.56,.24,ink);block(x,4.28,1.67,1)
  }
 }else{
  for(let x of landings)label(x===0?floorGuide[i]:wings[x<0?0:2]+' 계단',x,4.83,-2.8,5.9)
 }
 p.set(0,0,i===72?5.65:1.5)
 $('exitRoom').hidden=false;flush();$('room').textContent=names[i];update()
}
function corridorMove(){
 let front=doors[idx].find(([x])=>Math.abs(x-p.x)<1.94)
 let back=rear[idx].find(([x])=>Math.abs(x-p.x)<1.94)
 let stair=flightAt(idx,p.x)
 let hint=stair?wings[stair[4]]+' 계단 · '+stair[3]:front?'↑ '+names[front[1]]:floorGuide[idx]
 if(idx===72&&star.visible&&p.z>0)hint='왼쪽 수정 터치 · 정면은 정보실';if(back&&p.z>2)hint='뒤쪽 노란 발판 · '+names[back[1]]
 else if(idx===18&&Math.abs(p.x)<1.68)hint='← 2-1~4　　2-5~8 →　·　뒤쪽 PBL·라온'
 $('hint').textContent=hint
 const dest=p.z< -3.05?front:p.z>6.94?back:null
 if(dest){if(dest[1]===15)gaonOrigin=12;clear();build(dest[1])}
}
let sideHint=false
let stairFrom=1
const nextRoom=n=>({11:10,17:12,28:18,5:9,6:5,7:5,1:9,41:2,3:2,8:5,37:29})[n]??n+1
const previous=n=>year2.includes(n)?18:juniors.includes(n)?12:n===54?12:n===59?42:lower.includes(n)?59:seniors.includes(n)?54:n===15?gaonOrigin:({1:0,41:1,2:41,4:1,6:5,7:5,8:5,9:stairFrom,10:stairFrom,12:10,14:12,18:12,20:18,22:18,24:72,27:72,29:18,31:29,33:29,35:29,37:29,72:18,73:72,74:72,42:10,43:12,44:10,45:10,46:10,75:41,76:41,77:2,78:10,79:0,80:0,81:0})[n]??n-1
// 옆문으로 들어가는 사무실: [문 z좌표, 방 번호]. 행정실·교장실(왼쪽), 산학협력실(오른쪽)
const sideRooms={41:[[2,75],[-3,76]],2:[[-4,77]]}
function leave(reverse=true){
 if(!idx)return
 let old=idx;clear();build(previous(old))
 if(doors[idx]){
  const point=doors[idx].find(v=>v[1]===old),back=rear[idx].find(v=>v[1]===old)
  p.set(point?.[0]??back?.[0]??0,0,back?4:1.2);yaw=0
 }
 else if(idx===43||idx===54||idx===59){let list=hallRooms(idx);p.set(old===15?18:old===54?-18:(list.indexOf(old)-(list.length-1)/2)*5,0,0);yaw=0}
 else if(old===59&&idx===42){p.set(0,0,-5.5);yaw=reverse?Math.PI:0}
 else if(old===10){p.set(0,0,-6.5);yaw=reverse?Math.PI:0}
 else if(idx===1){p.set(0,0,2);yaw=0}
 else if(idx===5&&old>=6&&old<=8){p.set(.8,0,labDoors[old-6]);yaw=0}
 else if(sideRooms[idx]&&sideRooms[idx].some(([,id])=>id===old)){const [z]=sideRooms[idx].find(([,id])=>id===old);p.set(idx===41?-.8:.8,0,z);yaw=0}
 else if(!idx&&old>=79){p.set(27.4,0,annexDoorZ[old]);yaw=Math.PI/2}
 else if(idx===5&&old===9){p.set(0,0,-6);yaw=reverse?Math.PI:0}
 else {p.set(0,0,idx?-3:-4);yaw=reverse?Math.PI:0}
 hero.rotation.y=yaw
}
$('exitRoom').onclick=leave
// 사무용 PC 책상(교무실·행정실): 책상 위 모니터는 의자 쪽(+z)을 본다
function deskPc(x,z){desk(x,z,wood,0x272937);B(x,1.2,z,.12,.64,.1,ink);B(x,1.55,z,1.56,.93,.14,0x272937);B(x,1.55,z+.086,1.42,.79,.05,0x9fc8e6);for(let j=0;j<3;j++)B(x-.2+j*.1,1.4+.12*j,z+.12,.8-j*.08,.06,.02,[teal,0xf4efe4,blue][j]);B(x,.94,z+.29,.8,.05,.24,ink)}
// 옆문 눈에 띄게: 문틀 금빛 테두리와 등, 천장에 매단 정면 안내판, 바닥 금빛 화살표 발판
function sideDoor(side,z,name,k){
 const x=side*(w-.62),gold=0xffcf5a
 B(x,3.42,z,.08,.14,2.75,gold);for(let e of [-1,1])B(x,1.72,z+e*1.3,.08,3.44,.14,gold)
 B(x-side*.08,3.7,z,.16,.12,.5,0xfff2b8)
 const sx=side*.75,sy=k?4.25:3.6
 for(let e of [-1,1])B(sx+e*.95,(sy+5.3)/2,z+.9,.03,5.3-sy,.03,ink)
 label((side<0?'← ':'')+name+(side>0?' →':''),sx,sy,z+.9,2.3,'#785537')
 for(let j=0;j<3;j++)B(side*(.75+j*.55),.035,z,.3,.03,.9,gold,0)
 for(let j=0;j<3;j++)for(let e of [-1,1])B(side*(.68+j*.55)+side*.05,.04,z+e*.22,.32,.03,.1,0x8a5a10)
 B(side*(w-1.05),.03,z,1.1,.04,2.4,0xffbf54)
}
function office(side,z,name,color){
let x=side*(w-.53),a=-side*Math.PI/2
B(x,1.69,z,.19,3.38,2.72,color);B(x-side*.13,1.59,z,.13,3.18,2.37,0xe6dbc3)
B(x-side*.22,2.25,z,.08,1.2,2.15,glass);B(x-side*.28,1.21,z+.77,.12,.38,.11,ink)
label(name,x-side*.25,3.72,z,3.8,'#153956',a)
}
function routes(i){
$('exitRoom').hidden=!i
if(i===54||i===59||i===43){B(0,1.64,8.16,4,3.3,.15,wood);B(0,1.52,8,3.62,3,.15,glass);B(0,1.54,7.9,.08,3,.08,white);label('돌아가기 · '+names[previous(i)],0,3.44,7.85,5,'#704727',Math.PI);B(0,.043,7.36,4,.05,1.3,0xffbd50)}
else if(i){B(0,1.64,9,4,3.3,.34,0x875b32);B(0,1.52,8.78,3.62,3,.15,glass);B(0,1.54,8.63,.08,3,.08,white);label('돌아가기 · '+names[previous(i)],0,3.44,8.52,5,'#704727',Math.PI);B(0,.043,7.66,4,.05,1.3,0xffbd50)}
if(i===1){
for(let s of [-1,1]){
office(s,2,s<0?'행정실 · 교장실 · 도서관 가는 길':'보건간호과 실습실',s<0?wood:blue)
B(s*5.48,.025,2,1.12,.04,8,teal)
label(s<0?'← 행정실 · 교장실 · 도서관 가는 길':'보건간호과 →',s*3.24,3.91,-5.3,3.25,s<0?'#724c32':'#143c87')
}
}
if(sideRooms[i])sideRooms[i].forEach(([z,id],k)=>sideDoor(i===41?-1:1,z,names[id],k))
if(i===41){office(-1,2,'행정실',wood);office(-1,-3,'교장실',wood);label('행정실  ←',-1.96,2.99,.3,2.35,'#785537');label('교장실  ←',-1.96,2.99,-4.9,2.35,'#785537')}
if(i===2){office(1,1,'취업지원',wood);office(1,-4,'산학협력실',wood);label('취업지원 · 산학협력실  →',1.94,3.2,-2,2.65,'#275245')}
}

function build(i){if(!names[i])i=0;skippedRoom=-1;if(i===43)i=12;if(i===9){build(1);p.z=-.5;return}
setPals([])
if(party)badge.textContent=party+' · 친구 찾는 중'
space=i?1.28:1.16
world.scale.set(space,1,space);treasures.scale.set(space,1,space);star.scale.set(1/space,1,1/space);forest.scale.set(space,1,space)
world.children.forEach(m=>{if(m.isInstancedMesh)m.dispose();else{m.geometry.dispose();m.material.map?.dispose();m.material.dispose()}});world.clear();forest.visible=!i;scene.background.set(i?skyNow():0x142e39);if(entered)sfx('door');scene.fog=i?null:new T.FogExp2(0x103126,.025);sun.intensity=i?1.75:1.1;boxes=[];walls=[];if(sitAt)standUp();seatSpots=[];idx=i;arrived(i);w=i===10?23:i===0?30:i===79?10:i===81?11:i===80?6:[2,5,9,16,22,24,31,41].includes(i)?3.25:6.5
p.set(0,0,i?4:11);yaw=h=dy=0;tilt=i?.28:.12;hero.rotation.y=0;const crystal=missions.has(i)
star.geometry=crystal?gem:original
star.material.color.set(crystal?0x49eaff:0xffba00)
star.material.emissive.set(crystal?0x0052ad:0x995500)
const sk=starAt(i);star.visible=crystal?!seals.has(i):sk>=0&&!got.has(sk)
star.position.set(i===72?-1.72:[1,4,10,11,12,14,15,19,25].includes(i)?(i===14?-2:i===25?1.5:2):i%2?.72:-.72,1.3,i?0:4)
if(i===80)star.position.set(0,1.3,-6.4);if(i===81)star.position.set(2.2,2.2,-7.2)
if(i===43||i===54||i===59){w=i===43?23:i===59?18:14;schoolHall(i);return}
if(doors[i]){corridor(i);return}
let stair=i===1||i===5,top=stair?2.4:0,frame=i===10?red:blue
B(0,-.11,0,w*2,.2,i?20:34,i===0?0x45622c:i===3?0xe6bc8a:0xede5d7)
if(!i){
for(let k=-12;k<=12;k++){let x=k*2.6;for(let f=0;f<5;f++){let y=f*3;B(x,y+1.5,-12,2.61,3,4,k< -5?0x14a7db:k< -1||k>4&&f===2?pink:white);B(x,y+1.6,-9.94,2.37,1.45,.12,(k+f)%3?0x427196:0xffd279);B(x,y+1.6,-9.84,.08,1.5,.1,white);B(x,y+1.6,-9.83,2.4,.07,.1,white)}}
label('김 해 한 일 여 자 고 등 학 교',1,14.7,-9.68,14)
for(let k=0;k<3;k++){B(-6,1.5+k*3,-8,4,.23,.35,blue);for(let s of [-1,1])B(-6+s*.91,1.5+k*2.8,-8,.29,3.55,.38,blue,s*.56)}block(-6,-8,4,1)
for(let k=0;k<10;k++){B(-29+k*6,4,-22,10,14+k%4,8,0x549876,.4);B(-28+k*6,19+k%3,-35,7,1,5,white)}
lawn()
}else{
for(let k=-9;k<10;k++){B(0,0,k,w*2,.008,.018,0xcbbfad);if(k%3===0)B(0,5.16,k,1.2,.05,1.7,white)}
for(let k=-Math.floor(w);k<=w;k++)B(k,0,0,.018,.008,20,0xcbbfad)
B(0,5.3,0,w*2,.15,20,i===3?0x928781:0xd8d7d1)
for(let s of [-1,1]){B(s*w,2.6,0,.2,5.3,20,i===5?0xc8e4ea:0xfff7ed);B(s*(w-.14),.61,0,.1,1.2,20,stair?wood:0xd7dfdc);B(s*(w-.22),1.22,0,.1,.09,20,stair?wood:white)
for(let k=-7;k<=8;k+=3){B(s*(w-.13),2.58,k,.1,2.55,2.75,i===5?0xafd5db:glass);B(s*(w-.21),2.58,k,.13,2.6,.06,white)}}
for(let s of [-1,1])B(0,2.65,s*9.7,w*2,5.3,.25,0xeee9de)
if(i===1){B(-2,.01,1,2,.02,14,ink);B(-1.9,1.45,-1,.97,2.9,.54,blue);block(-1.9,-1,1,.6);label('환영합니다',-1.9,2,-.71,1.55);label('NURSING TRAINING CENTER',w-.33,3.5,0,6,'#173e89',-Math.PI/2)}
if(i===2){B(-w+.23,2.48,0,.19,2.5,10,white);label('취업 로드맵',-w+.35,3.45,0,5,'#694d40',Math.PI/2);for(let k=-4;k<=4;k++)B(-w+.36,2.2+.4*Math.sin(k*2),k,.08,.68,.68,[pink,blue,teal][(k+6)%3]);label('자격증   •   독서활동   •   동아리',-w+.42,1.57,0,5,'#21787c',Math.PI/2)}
if(i===3){drawFlights(i);for(let s of [-1,1]){let x=s*(w-.56);block(x,0,1.18);B(x,1.8,0,.7,3.6,18,wood);for(let j=0;j<5;j++){B(x,.32+j*.64,0,1,.1,18,wood);for(let k=0;k<82;k++)B(x-s*.4,.62+j*.64,k*.215-8.7,.31,.39+(k%4)*.04,.19,[red,ink,white,teal,0xfcb456,0xbd8159][(k+j)%6])}}}
if([3,6,7,8].includes(i)){for(let s of [-1,1])for(let k=-4;k<=4;k+=2.6){
if(i===7&&k<0){let x=s*3.45;B(x,.68,k,2,.42,2.3,white);B(x,.99,k,1.96,.19,1.65,0xb3dcee);B(x,1,k-.92,1.5,.24,.48,white);B(x,.37,k,1.6,.7,1.92,0x78899c);block(x,k,2,2.3)}
else desk(s*3.15,k,i===3?0xce9962:i===7&&s<0?0xcbee65:white,i===6?0x272d37:i===7?0xe5d99c:0x31537d)}
B(-3.94,2,-9.43,3.7,2,.16,i===3?0x165855:ink)
if(i===6)for(let j=0;j<3;j++){B(5.81,2+j*.7,0,1.14,.1,7,wood);for(let k=-3;k<=3;k++)B(5.8,2.28+j*.7,k,.86,.44,.88,white)}
if(i===8){B(3.9,1.25,-7,.62,1.1,.4,0xffc6a1);B(3.9,2.08,-7,.47,.52,.47,0xffcca2);B(3.9,.42,-7,.12,.83,.12,ink);B(3.9,.06,-7,.9,.1,.75,ink)}}
if(i===4||i===10){for(let s of [-1,1]){B(s*3.8,2,-8.9,3.6,4,.36,frame);B(s*3.8,1.93,-8.66,3.26,3.46,.18,0xb3d5dc)}label(i===4?'NURSING TRAINING CENTER':'NCS  요양지원실습실',0,4.36,-8.45,9,i===4?'#153b79':'#972439')}
if(i===5)labDoors.forEach((k,j)=>{
office(1,k,names[6+j],blue)
B(-w+.46,.38,k,.25,.76,.25,red)
B(2.2,.03,k,1.2,.04,2.4,teal)
label((j+1)+'  →',2.23,2.85,k-.98,1.32,'#18457a')
})
if(stair){
for(let k=1;k<=12;k++){let dz=i===5?.24:.5,zz=-7+(12-k)*dz;B(0,k*.1,zz,3,k*.2,dz,0xcccac7);for(let s of [-1,1])B(s*1.49,k*.2+.46,zz,.08,.96,dz,wood)}
B(0,1.2,-8.5,3,2.4,2.78,0xdbdad4);label(i===1?'2층 중앙복도 ↑':'2층 요양지원실 ↑',0,4.35,-8.7,3.9,'#20594e')}
if(i===42||i>=44&&i<=46){
for(let s of [-1,1])for(let z of [-4,0,4]){
if(i===45&&s<0){B(-3,.53,z,2,.84,2.7,white);B(-3,1,z,2,.16,2,glass);block(-3,z,2,2.7)}
else if(i===42){deskPc(s*3,z);B(s*3+.62,.97,z-.1,.36,.09,.28,white);B(s*3+.62,1.03,z-.1,.34,.03,.26,0xf4efe4);B(s*3-.66,.98,z+.05,.09,.12,.09,[red,teal,0xffc746][(z+4)/4])}
else desk(s*3,z,i===46?wood:white,i===46?teal:ink)}
if(i===42){B(-w+.45,.6,-7.2,.7,1.2,.6,0xd9dcdf);B(-w+.45,1.25,-7.2,.6,.1,.5,ink);block(-w+.45,-7.2,.7,.6);B(w-.5,.75,-7.4,.5,1.5,.5,0xdde9ef);B(w-.5,1.62,-7.4,.32,.32,.32,0x8fd0f0);block(w-.5,-7.4,.5,.5);label('교무실',0,3,-8.27,5,'#204544')}
if(i!==42)label(names[i],0,3,-8.27,5,'#204544')}
}
if(i===75){// 행정실: 민원 창구, 직원 책상(PC), 서류함, 복합기
for(let s of [-1,1]){B(s*3.6,.55,2.4,3.6,1.1,.6,wood);B(s*3.6,1.13,2.25,3.7,.07,.9,0xf2e2c4);block(s*3.6,2.4,3.6,.6);label('민원 창구',s*3.6,1.6,2.72,1.6,'#5b3b23',Math.PI)}
for(let s of [-1,1])for(let z of [-1.2,-4.6])deskPc(s*3.4,z)
for(let x=-5.4;x<=5.4;x+=1.2){B(x,.9,-8.95,1.1,1.8,.6,0xc9ccd1);for(let k=0;k<3;k++)B(x,.4+k*.55,-8.64,.9,.04,.02,ink)}
block(0,-8.95,12,.6);B(-w+.5,.55,5.6,.75,1.1,.7,0xe1e4e8);B(-w+.5,1.12,5.6,.7,.06,.6,ink);block(-w+.5,5.6,.75,.7)
label('행 정 실',0,3.1,-9.5,4,'#5b3b23')}
if(i===76){// 교장실: 큰 책상, 회의용 소파, 책장, 화분, 교훈 액자
B(0,.45,-5.6,3.6,.9,1.3,0x6b3f22);B(0,.92,-5.6,3.8,.08,1.45,0x8a5530);block(0,-5.6,3.8,1.4)
B(0,.55,-6.6,.9,.15,.8,0x3b2a22);B(0,1.2,-7.05,.9,1.2,.15,0x3b2a22);block(0,-6.8,.9,.9);B(0,1.02,-5.9,.7,.04,.45,0xf4efe4);B(-1.2,1.05,-5.5,.12,.2,.12,0x2b6b4a);B(1.3,1.02,-5.3,.6,.06,.12,0xe6c068)
label('교 장',1.3,1.22,-5.22,.6,'#5b3b23')
for(let s of [-1,1]){B(s*3.4,.35,.8,1,.7,3,0x7a2e33);B(s*3.85,.8,.8,.2,.9,3,0x7a2e33);block(s*3.4,.8,1.1,3);B(s*4.8,1.9,-8.7,2.1,3.8,.6,0x6b3f22);for(let k=0;k<4;k++)B(s*4.8,.7+k*.85,-8.45,1.9,.5,.2,[red,teal,0xe6c068,blue][(k+(s>0?1:0))%4]);block(s*4.8,-8.7,2.1,.6);B(s*5.6,.4,5.5,.6,.8,.6,0x8a5530);B(s*5.6,1.2,5.5,.9,.9,.9,0x2f6b35);block(s*5.6,5.5,.6,.6)}
B(0,.35,.8,1.6,.12,1.4,0x8a5530);B(0,.17,.8,.2,.35,.2,ink);block(0,.8,1.6,1.4)
B(0,2.95,-9.5,4.7,1.75,.08,0x6b3f22);B(0,2.95,-9.47,4.5,1.55,.02,0xe6c068);label('We are our choices;',0,3.3,-9.44,4.2,'#2e4a3a');label('미래는, 오늘 내가 만든다.',0,2.62,-9.44,4.2,'#2e4a3a');label('김해한일여자고등학교 교훈',0,4.2,-9.44,2.9,'#2e4a3a')}
if(i===77){// 산학협력실: 오른쪽 회의 탁자, 왼쪽 한켠 독서실(칸막이 책상·스탠드·책장)
B(3.4,.75,-1,2.4,.08,5,0xf2efe8);B(3.4,.37,-1,.2,.74,4,ink);block(3.4,-1,2.6,5.2)
for(let z of [-3,-1,1])for(let s of [-1,1]){B(3.4+s*1.6,.45,z,.5,.1,.5,0x2f5f63);B(3.4+s*1.85,.8,z,.1,.6,.5,0x2f5f63)}
B(w-.3,2.2,-1,.08,1.6,3.6,0xf7f7f2);label('산학협력 · 취업 상담',w-.36,2.2,-1,3.2,'#275245',-Math.PI/2)
for(let z of [-6.3,-4.3,-2.3,-.3,1.7]){B(-5.1,.82,z,1.4,.06,1.5,0xe9dcc4);B(-5.1,.4,z,.08,.8,1.2,ink);for(let k of [-1,1])B(-5.1,1.25,z+k*.73,1.4,.9,.05,0x6f8f7a);B(-5.78,1.25,z,.05,.9,1.5,0x6f8f7a);B(-5.55,1.12,z-.45,.05,.55,.05,ink);B(-5.4,1.4,z-.45,.32,.08,.18,0xffd36b);B(-4.25,.45,z,.5,.1,.5,0x3b4a5a);B(-4,.8,z,.1,.6,.5,0x3b4a5a);block(-4.9,z,2,1.5)}
B(-w+.35,1.6,5.2,.5,3.2,2.6,0x6b3f22);for(let k=0;k<4;k++)B(-w+.55,.55+k*.75,5.2,.2,.5,2.3,[red,teal,0xe6c068,blue][k]);block(-w+.35,5.2,.5,2.6)
label('조용히 · 독서 공간',-5.75,3.2,-2.3,3,'#2e4a3a',Math.PI/2)}
if(i===78){// 보건의료행정실: 피부과 느낌 인테리어(침상 없음) - 파스텔 벽, 장미빛 상담 창구, 소파 대기 공간, 관리 의자, 화장대 거울과 제품 선반, 펜던트 조명
const blush=0xf6dfe2,rose=0xe9c7b5,pearl=0xfdfbf8,pinkSofa=0xf2b8c6
for(let s of [-1,1]){B(s*(w-.24),.62,0,.06,1.24,19,0xf3d3d6);B(s*(w-.27),1.26,0,.07,.05,19,rose)}
B(0,2.4,-9.45,9,3.9,.1,blush);B(0,2.75,-9.38,1.7,1.7,.04,rose);B(0,2.75,-9.35,1.45,1.45,.04,pearl);label('보건의료행정실',0,4.2,-9.36,4)
B(0,.55,-5.5,3.4,1.1,.8,pearl);B(0,1.13,-5.5,3.6,.06,1,rose);B(0,.55,-5.09,3.42,.08,.02,rose);block(0,-5.5,3.6,1)
B(0,1.45,-5.4,.8,.5,.05,0x272937);B(0,1.45,-5.43,.7,.4,.01,0x9fc8e6);B(1.25,1.25,-5.4,.12,.2,.12,pearl);B(1.25,1.42,-5.4,.3,.16,.3,0xf7a8bb)
B(0,.55,-6.4,.8,.12,.7,pinkSofa);B(0,1.05,-6.8,.8,.9,.12,pinkSofa);block(0,-6.5,.9,.9)
B(4.65,.35,1.5,1.1,.5,3.2,pinkSofa);B(5.2,.85,1.5,.3,1.1,3.2,pinkSofa);for(let z of [0,1.5,3])B(4.6,.65,z,.95,.12,1.35,0xf7cbd5);block(4.75,1.5,1.3,3.2)
B(3.4,.42,1.5,.8,.06,.8,pearl);B(3.4,.2,1.5,.12,.4,.12,rose);B(3.4,.5,1.5,.14,.12,.14,0xb7e0c4);block(3.4,1.5,.8,.8)
B(-4.5,.42,-2.2,1.3,.5,.95,pearl);B(-4.35,.74,-2.2,1,.14,.85,0xf6c9cf);B(-5.15,1.08,-2.2,.3,.85,.85,0xf6c9cf,-.45);B(-3.7,.6,-2.2,.3,.22,.8,0xf6c9cf,.3);block(-4.5,-2.2,1.6,1)
B(-3.45,.95,-3.2,.06,1.9,.06,pearl);B(-3.75,1.9,-2.9,.6,.06,.06,pearl);B(-4.05,1.86,-2.6,.5,.06,.5,pearl);B(-4.05,1.82,-2.6,.4,.02,.4,0xfff6c8);block(-3.45,-3.2,.3,.3)
B(-w+.3,1.95,3,.08,1.5,1.3,rose);B(-w+.35,1.95,3,.04,1.32,1.12,0xdfeef5);for(let k=0;k<6;k++)B(-w+.37,1.3+k*.26,k%2?2.32:3.68,.04,.06,.06,0xfff6c8)
B(-w+.42,1,3,.4,.06,2.2,pearl);for(let k=0;k<8;k++)B(-w+.42,1.15+(k%3)*.03,2.05+k*.27,.14,.22+(k%3)*.07,.14,[0xf7c1cc,0xcfe7f2,0xf6e3b5,0xd9f0dc][k%4])
B(-w+.9,.5,4.6,.5,.5,.5,pearl);B(-w+.9,1.05,4.6,.75,.7,.75,0x5c9a68);block(-w+.9,4.6,.5,.5)
B(w-.9,.5,5.6,.5,.5,.5,pearl);B(w-.9,1.15,5.6,.6,.9,.6,0x4e8f5c);block(w-.9,5.6,.5,.5)
for(let x of [-2.2,0,2.2]){B(x,4.75,-3,.02,1.1,.02,ink);B(x,4.12,-3,.4,.34,.4,0xfff3d6)}
label('피부 건강 · 자외선 차단 · 보습',w-.32,3.1,-2.5,3.4,'#7a4a55',-Math.PI/2);label('편안한 상담 공간',-w+.32,3.2,-.5,3,'#7a4a55',Math.PI/2)}
if(i===11){
for(let k=-5;k<=4;k+=3){B(-3.9,.62,k,3,.46,1.67,white);B(-4.92,.94,k,.68,.22,1.22,0xc6e6eb);block(-3.9,k,3,1.7)
for(let s of [-1,1]){B(-3.9+s*1.35,.55,k,.12,1.1,1.65,0x90a5b4);B(-3.9+s*1.35,.13,k,.24,.25,.27,ink)}
B(-3.9,4.45,k-1.3,4,.08,.07,ink);B(-5.42,2.82,k-1.3,.92,3.2,.08,0xafccd7)}
B(4,2.5,-6,4.7,5,.3,red);label('NCS  요양지원실습실',4,3,-5.8,4,'#83273b');B(4,.72,-2,4,1.44,1.65,white);block(4,-2,4,1.65);B(4,1.83,-2,1.1,.77,.11,ink)}
if(i===15){
B(-4,2.35,-3,4.75,4.7,.5,wood);B(-4,1.8,-2.64,3,3.6,.24,ink);block(-4,-3,4.75,.9)
for(let s of [-1,1])B(-4+s*.68,1.72,-2.5,1.2,3.1,.1,0xc6e2e4)
label('가온  •  STUDY CAFE',-4,4.04,-2.6,4,'#443126')
}
if(juniors.includes(i)||seniors.includes(i)||lower.includes(i)||year2.includes(i)){const bo=booths[i];label(names[i],0,bo?3.25:3.6,-8,4);if(!bo?.open)for(let s of [-1,1])for(let x of [2.65,4.85])for(let z=-4;z<6;z+=2.35)desk(s*x,z,white,0x873f29)
B(-4,2.58,-8.84,4,2.2,.16,white);B(-4,2.58,-8.7,4,2.2,.16,ink);label(bo?'✦  '+bo.sub+'  ✦':'✦  숲속 모험 교실  ✦',-4,2.7,-8.58,3.7,'#152a38');boothRoom(i)}
if(i===73||i===74){
 label(names[i],0,3.95,-8.2,4)
 if(i===73){
  for(let x of [-3,3]){B(x,1.35,-8,3.4,2.7,.42,wood)
   for(let j=0;j<3;j++)for(let k=0;k<12;k++)B(x-1.43+k*.26,.65+j*.74,-7.73,.21,.61,.21,[teal,red,ink,white][(j+k)%4])
   desk(x,-1,wood,teal);desk(x,2,wood,teal)}
  label('나의 미래 지도',0,2.39,-8.24,3.4)
 }else{
  for(let x of [-4.5,-2.45,2.45,4.5])for(let z of [-4,-1,2,5]){
   desk(x,z,white,ink);B(x,1.22,z,.1,.61,.13,ink);B(x,1.65,z,1.44,.87,.1,ink);B(x,1.65,z+.07,1.31,.74,.04,0x418695)
  }
 }
}
if(i===14){B(4,2.6,0,1.35,5.2,1.35,0x766761);B(4,.57,0,2,1.14,8,0x847873);B(4,1.18,0,2.6,.12,8.2,wood);block(4,0,2.6,8)
B(-5.45,.39,0,1,.78,12,0x465f82);block(-5.45,0,1,12)
for(let k=-4;k<=4;k+=2){desk(-3.6,k,wood,0x9e8077);B(2.34,.8,k,.67,.12,.67,0xd59372);B(2.34,.4,k,.15,.8,.15,wood);block(2.34,k,.66,.66)}
B(3.8,1.76,1,1.15,.76,.18,ink);B(3.8,1.3,1.45,1,.05,.34,ink);label('다온  •  학생라운지',-4,3,-8.2,4,'#594633')}
if(i===16||i===17){for(let s of [-1,1])B(s*(w-.33),.72,0,.25,1.44,19,0x643e30)
for(let k=-6;k<=6;k+=2){let x=w-1.08;B(x,.94,k,1.36,.12,2,wood);B(x-.89,.55,k,.65,.12,.69,ink);B(x-.89,.28,k,.12,.55,.12,ink);block(x-.45,k,2.32,2)
if(i===17){desk(-3.58,k,0xc8894b,ink);B(-3.58,1.43,k-.42,2,.98,.14,0x603624);B(-3.58,4.38,k,.05,1.68,.05,ink);B(-3.58,3.55,k,.56,.34,.56,0xffe3a5)}
for(let j=0;j<3;j++){B(-w+.49,1.5+j*.83,k,.77,.09,2,wood);B(-w+.5,1.92+j*.83,k-1,.76,.83,.09,wood);for(let l=0;l<5;l++)B(-w+.5,1.82+j*.83,k-.75+l*.21,.45,.54,.19,[blue,white,red,teal,wood][l])}}
label(i===16?'가온  |  스터디카페':'가온  |  숲의 서재',0,4.08,-8.28,5,'#452d22')}
if(i>=18){
const dark=0x272937,peach=0xf2a090,mint=0xc3dec4
function panel(x,y,z,a,b,col){B(x,y,z,a,b,.14,dark);B(x,y,z+.086,a-.14,b-.14,.05,col)}
function pc(x,z){desk(x,z,wood,dark);B(x,1.2,z,.12,.64,.1,ink);panel(x,1.55,z,1.56,.93,0x172841);for(let j=0;j<4;j++)B(x-.22+j*.09,1.32+.12*j,z+.12,.86-j*.07,.07,.02,[pink,teal,blue,peach][j]);B(x,.94,z+.29,.8,.05,.24,ink)}
if(i===24){
B(-w+.32,2.56,-2,.22,5.1,7,0xf6dabb);B(-w+.46,1.87,-2,.14,3.74,2.16,dark);B(-w+.56,1.84,-2,.1,3.44,1.9,0xa8c5c7)
label('영상크리에이터실',-w+.66,3.98,-2,3,'#473120',Math.PI/2)
for(let s of [-1,1]){B(s*2.54,2,-8.7,1.1,4,.16,wood);B(s*2.18,1.46,-8.55,.13,.13,.13,0xf0bf66)}}
if(i===27||i===28){
let light=i===27
B(0,.018,0,13,.026,19,light?0x696c7a:0xe6dfcc)
for(let s of [-1,1]){
for(let z=-5;z<=5;z+=2.4)for(let d of [2.45,4.61]){
let x=d*s;desk(x,z,0xf4ca8d,dark);B(x,.48,z-.38,1.94,.76,.08,light?0xe4a665:0xc2b6aa)
B(x,1.22,z,.13,.68,.15,light?white:dark);B(x,1.52,z,1.7,.98,.14,light?white:dark);B(x,1.52,z+.08,1.54,.82,.04,light?0x385674:0x202636)
B(x,.94,z+.28,.92,.04,.25,dark);B(x+.69,.94,z+.28,.14,.08,.2,dark)
if(light)for(let k=0;k<4;k++)B(x-.22+k*.12,1.26+k*.14,z+.11,.85,.086,.02,[teal,pink,white,glass][k])}
B(s*4,5,-1,.26,.08,14,white)
if(light)B(s*6.14,2.56,0,.26,5,18,0xedd0a3)
else panel(s*4.1,2.6,-8.78,3.98,2.8,white)}
B(0,4.87,-2,.12,.8,.12,dark);B(0,4.53,-2,1,.34,.66,white);B(.26,4.52,-1.64,.25,.18,.09,dark)
label(light?'영상크리에이터실':'영상편집실 2  •  편집 교실',0,4.28,-8,5,'#634530')}
if(i===30){
B(0,5.06,0,13,.16,19,0x392633);B(-3, .86,0,2.3,.16,11,white);block(-3,0,2.3,11)
for(let z of [-4,-1,2,5]){B(-3,.44,z,2,.86,.11,wood);B(-3,.96,z-.38,1.84,.03,1.38,0x82d6e9);B(-3.42,1.16,z-.33,.39,.39,.39,0xffb92d,.78);B(-2.5,1.13,z,.34,.35,.32,teal)
B(-3,4.36,z,.055,1.4,.055,dark);B(-3,3.63,z,.87,.28,.87,0xffe69c);B(-3,3.85,z,.55,.24,.55,wood)}
B(5.2,.61,0,2,1.22,15,0xffdeb2);block(5.2,0,2,15);B(5.2,1.26,0,2.2,.12,15,dark)
for(let k=-6;k<=6;k+=3){panel(5,2,k,1.6,1.17,0x244257);B(5,1.48,k,.16,.32,.1,dark)}
label("That's a good idea!",-3.98,3.18,-8,4.12,'#284577');label('무한공방  ✦  MAKERSPACE',0,4.42,-8,6,'#543928')}
if(i===32){
B(0,.014,0,13,.02,19,0x777781);for(let side of [-1,1])B(side*4,.12,-6.6,4,.22,2.9,wood);block(-4,-6.6,4,2.9);block(4,-6.6,4,2.9)
for(let s of [-1,1]){
for(let z=-4;z<=6;z+=1.58)for(let j=0;j<4;j++){let x=s*(1.93+j*1.09);B(x,.55,z,.98,.24,.98,0xe33549);B(x,.98,z+.43,1,1.04,.21,0xde2238);B(x,.97,z+.55,1,1,.09,dark);B(x,.25,z,.78,.5,.73,dark);B(x+s*.51,.71,z,.11,.24,1,wood);block(x,z,1,1)}
for(let z=-6;z<=6;z+=3)B(s*6.07,2.96,z,.36,3.6,.73,red)
panel(4.1*s,2.57,-8.23,4,2.5,ink);label(s>0?'♫  늘푸름제  ♫':'♪  별의 숲 노래',4.1*s,2.67,-8.07,3.72,'#123c38')}
B(-3,1,-6.65,3,1.5,1,ink);for(let j=0;j<20;j++)B(-4.35+j*.14,1.3,-6.04,.13,.09,.45,white)
label('♪   숲속 별빛 음악회   ♪',0,4.26,-8,6,'#822637')}

if(i===33||i===35){
let dream=i===33,art=i===35,col=dream?0x133b80:0x50484a
for(let s of [-1,1]){
B(s*2.38,2.36,-3,.66,4.72,.6,col);block(s*2.38,-3,.66,.6)
B(s*3.92,1.92,-3,2.45,3.84,.16,0xb6dedc);B(s*3.92,1.02,-2.88,2.42,2,.08,dream||art?0xe3e6de:0x91c4c3)
B(s*4,2,-2.8,.09,4,.13,0x838b95);B(s*2.78,1.47,-2.71,.07,.63,.12,ink)

if(art)B(s*6.12,1,0,.44,2,18,0xc3dfb9)
if(dream)for(let k=0;k<8;k++)B(s*4.3,k*.14,-4-k*.54,3,k*.28,.55,0xd6d4cf)
}
B(0,4.26,-3,10.4,.92,.43,col);label(['꿈 뜰 리 에    |    직업체험실','','ART & MULTI  HALL'][i-33],0,4.22,-2.73,5.6,'#'+col.toString(16))

}
if(i===34){
for(let y=0;y<7;y++)for(let x=0;x<7;x++)B(-5.85+x*.56+y%2*.22,.12+y*.19,-1,.528,.17,1.33,[0xa35139,0xb4654a,0x8b4732][(x+y)%3])
B(-4,1.4,-1,4.5,.14,1.6,0x392827);block(-4,-1,4.5,1.6);B(-4.6,2,-1,1.25,1.06,.86,ink);B(-4.6,2.25,-.53,1,.24,.12,white)
for(let x of [-3.5,-3,-2.5]){B(x,1.69,-.83,.3,.43,.3,white);B(x,1.91,-.83,.25,.02,.25,wood)}
for(let k=0;k<10;k++)B(-5.8+k*.38,3.9,-1,.39,.44,.3,k%2?wood:0x673927)
label('꿈뜰리에  •  FOREST CAFÉ',-4,3.26,-1,4,'#673523')
for(let z of [-5,-2,1,4]){pc(4,z);B(5.08,1.19,z,.1,.67,1,0x9cce42)}
B(5.87,2.6,0,.64,5.2,.85,blue);B(-2,2.6,-1,.5,5.2,1.7,0xeaccab)}
if(i===36||i===37){
for(let s of [-1,1])for(let z of [-5,-2,1,4]){
if(i===37){for(let x of [2.5,4.62]){pc(s*x,z);B(s*x+.65,.42,z,.42,.8,.73,dark);for(let a of [-.46,.46])B(s*x+a,.8,z+1,.63,.62,.12,0x8d2031)}}
else{let col=i===36?0xb12635:s<0?0x92d933:0xff8a26;for(let x of [2.62,4.63]){desk(s*x,z,white,col);B(s*x,.86,z-.5,2,.1,.6,white);for(let d of [-.46,.46]){B(s*x+d,.51,z-.99,.61,.12,.53,col);B(s*x+d,.25,z-.99,.1,.5,.1,ink);B(s*x+d,.8,z-1.22,.6,.63,.11,i===36?ink:col)}}}}
if(i===36){for(let s of [-1,1]){B(s*5.5,4.86,0,1.7,.28,18,wood);for(let k=-7;k<7;k+=2)B(s*5.2,4.6,k,.36,.26,.36,0xffdd87);panel(s*4,2.7,-8.1,3.8,2.7,white);for(let k=0;k<5;k++)B(s*4-1.2+k*.6,2.7,-7.95,.44,.44+k*.32,.08,[pink,blue,teal,peach,wood][k],.33)}label('ART & MULTI  HALL',0,4.4,-8,5,'#524131')}
if(i===37){for(let s of [-1,1])panel(4*s,2.7,-8.3,3.7,2.3,white);B(0,4.64,-1,1,.36,.86,white);label('금융실무실',0,4.29,-8,4)}
}
if(i===20){
B(-3.85,2.5,-3.4,4.9,5,.5,dark);block(-3.85,-3.4,4.9,.7)
for(let s of [-1,1])panel(-3.85+s*.81,1.8,-3.06,1.62,3.6,0xb6cdd2)
label(i===29?'무 한 공 방':i===18?'PBL  ROOM  Ⅱ':'FITNESS  CENTER',-3.85,4.02,-3,4.4,'#292833')
{B(-4,.38,1,3,.76,1,0xa2a29d);B(-4,1, .55,2,.75,.13,0xf3ba28);block(-4,1,3,1)}}
if(i===19){
B(-3,.88,0,1.65,.14,11,white);block(-3,0,3.55,11)
B(5.45,.5,0,1.43,.95,13,dark);B(6,1.24,0,.4,1.15,13,dark);block(5.45,0,1.5,13)
for(let k=-4;k<=4;k++)for(let s of [-1,1]){let x=-3+s*1.2;B(x,.48,k,.66,.12,.72,ink);B(x+s*.32,.8,k,.12,.74,.73,k%3?0x656474:0xf6d180);B(x,.23,k,.1,.46,.1,dark)}
for(let k=-8;k<=8;k+=2)for(let j=0;j<3;j++)B(6.04,2.15+j*1.15,k,.2,1.1,1.94,(k/2+j)%3?0xfff2df:peach)
panel(-3,2.6,-8.6,4,2.7,glass)}
if(i===21||i===25||i===26)B(0,.013,0,w*2,.015,19,i===21?0x777783:0x999ca4)
if(i===21){
for(let x of [-4.6,-2.45]){B(x,.2,-2,1.54,.29,3.7,dark);block(x,-2,1.6,3.7);for(let s of [-1,1]){B(x+s*.74,.97,-3.44,.1,1.68,.15,ink);B(x+s*.74,.39,-2,.1,.1,3.7,white)}panel(x,1.76,-3.4,1.55,.74,0x277687)}
for(let s of [-1,1]){B(3.8+s*1.35,1.65,-3,.13,3.3,.2,dark);for(let j=0;j<2;j++)B(3.8+s*(1.58+j*.2),1.85,-3,.16,.86,.85,ink)}
B(3.8,1.85,-3,4.2,.11,.12,white);B(3.8,.6,-2,.84,.24,2.75,wood);B(3.8,.3,-2,.18,.6,2,ink);block(3.8,-2,4,3)
B(-3.65,.67,2,.25,1.7,.22,0xffc100,.48);B(-3.65,1.53,2,.94,.13,.35,dark);B(-3.65,.13,2,1.3,.17,1,0xffc100)}
if(i===22||i===24||i===31){
for(let s of [-1,1])B(s*(w-.28),.82,0,.16,1.65,19,mint)
if(i===31){B(-w+.39,2,-1,.21,4,2.18,white);B(-w+.52,1.9,-1,.15,3.58,1.8,0xf95032);label('음악실  ♫',-w+.64,4.04,-1,2.6,'#8b2521',Math.PI/2);label('♫   MUSIC   ♪',0,4.26,-8.1,4,'#8b2521')}
else if(i===22){for(let s of [-1,1])B(s*2,2,-1,.27,4,.4,dark);label('STUDENT  LOUNGE',0,3.82,-.78,4.34,'#252429')}
else for(let k=-6;k<=6;k+=4){B(w-.33,1.97,k,.22,3.95,2.33,wood);B(w-.48,1.88,k,.13,3.76,2,0xf6cba0);B(w-.58,2.63,k,.09,.97,1.35,glass);B(w-.6,1.48,k+.67,.16,.12,.36,dark)}
}
if(i===23){B(-5,2.6,0,1,5,14,0x1d344e);B(-4.43,.49,0,1.38,.89,13,0x953a3d);block(-4.7,0,2,14)
for(let k=-4;k<=4;k+=2){B(-3.05,.83,k,1.3,.12,1.3,dark);B(-3.05,.4,k,.14,.8,.14,ink);block(-3.05,k,1.3,1.3);B(2.62,.76,k,.68,.14,.68,peach);B(2.62,.37,k,.15,.74,.15,wood)}
B(4.25,2.6,0,1.6,5.2,1.6,0x827973);B(4.25,1.16,0,2.56,.15,9,wood);B(4.25,.54,0,1.85,1.08,9,0x787377);block(4,0,3.6,9);panel(-3.9,2.8,-8,3.7,2,ink);label('라온  •  FOREST LOUNGE',-3.9,2.8,-7.86,3.5,'#182f48')}
if(i===25){for(let z of [-4,0,4]){B(-4,2.5,z,4.5,5,.24,0xe3ba89);panel(-3.6,1.9,z+.2,2.3,3.8,0xadc8d1);block(-4,z,4.5,.5);pc(3.3,z)}
label('영상편집실 Ⅱ · 부스',-3.7,4.3,.2,3,'#72533c')}
if(i===26){for(let s of [-1,1]){B(s*(w-.35),2.55,0,.4,5.1,19,dark);B(s*4.11,2.56,-8.13,4.25,5.12,.26,dark);panel(s*4.1,2.8,-7.9,3.6,1.59,0xffeac4)
for(let k of [-4,1]){let x=s*(k===1?3.88:2.64);for(let side of [-1,1])B(x+side*.42,1,k,.11,2.23,.13,dark,side*.4);B(x,1,k-.42,.11,2,.11,ink);B(x,2.17,k,.94,.66,.86,dark);panel(x,2.17,k+.46,.68,.49,0x376586);B(x+.31,2.4,k+.57,.09,.09,.09,red);block(x,k,1.65,1)}
B(s*3,4.84,-3,2.9,.21,1.3,white)}
label('●   ON AIR',0,4.38,-8,3,'#ba1439');B(0,5,0,12,.2,19,dark)}
}

if(i>=79)annexRoom(i)
grove(i,top)

if(!stair&&i!==12&&i!==13&&i<=42&&i!==3&&![6,7,8].includes(i)){B(0,1.62+top,-8.95,3.82,3.3,.51,frame);B(0,1.49+top,-8.64,3.43,3,.2,0x5daabb);B(0,1.5+top,-8.51,.07,3,.05,white)
label((i===42?'3학년 5~8반':i===5?'2층 요양지원실 계단':i===9?'2층 · 요양지원실 방면':names[nextRoom(i)])+'  ↑',0,top+3.22,-8.38,4.5,'#006f74')
B(0,top+.024,-7.8,3.7,.04,1.45,teal)
}routes(i);flush();$('room').textContent=names[i];update()}
const quiz=/*@@QUIZ@@*/[]
/*@@JOURNAL@@*/
/*@@REWARDS@@*/
function update(){let bonus=missions.has(idx);$('score').textContent='★ '+got.size+'/33  ◆ '+seals.size+'/8';$('hint').textContent=star.visible&&starsQuiz.includes(idx)?'금빛 별에 다가가 일반 퀴즈를 풀어요':bonus?(star.visible?'파란 수정을 누르거나 가까이 가세요':'도장 획득 · 지도에서 다음 미션 찾기'):doors[idx]?floorGuide[idx]:idx>=79?(star.visible?(idx===81?'무대 위에 금빛 별빛이! 무대 앞 양옆 계단으로 올라가요':'편의점 안쪽 냉장고 앞에 금빛 별빛이 있어요'):idx===81?(ground>.8?'무대 위! 마이크 앞에서 점프로 인사해 보세요':'무대 양옆 계단으로 올라가 보세요 · 나가기는 뒤쪽'):idx===79?'식탁 의자에 앉아 보세요 · 나가기는 뒤쪽':'창가 자리에 앉아 보세요 · 나가기는 뒤쪽'):idx===73||idx===74?'나가기 · 4층 학생 쉼터':(juniors.includes(idx)||seniors.includes(idx)||lower.includes(idx)||year2.includes(idx))?'나가기 · 교실 복도로 돌아가기':idx===3?'계단 · 2층 3학년 5~8반　노란 발판 · 1층 복도':idx===42?'↑ 반대편 문으로 나가면 3학년 5~8반':idx===41?'← 왼쪽 금빛 문 · 행정실 · 교장실':idx===2&&!star.visible?'오른쪽 금빛 문 · 산학협력실 →':idx===75?'민원 창구 뒤에서 직원분들이 일하고 있어요 · 나가기는 뒤쪽':idx===76?'교장실 · 소파 옆으로 걸어 둘러보세요 · 나가기는 뒤쪽':idx===77?'왼쪽은 조용한 독서 공간 · 나가기는 뒤쪽':idx===78?'보건의료행정실 · 상담 창구와 피부 관리 공간':idx>=42?'나가기 · 2층 복도로 돌아가기':idx===1?'← 행정실·교장실·도서관 가는 길　↑ 계단　간호과 →':[3,6,7,8].includes(idx)&&!star.visible?'뒤쪽 노란 발판으로 돌아가세요':!star.visible?('민트색 발판  ·  '+names[nextRoom(idx)]):bonus?'파란 수정을 누르거나 가까이 가세요':star.position.x>1?'오른쪽 별빛을 모으세요':star.position.x< -1?'왼쪽 별빛을 모으세요':'↑ 길게 눌러 별빛을 모으세요'}
const pad=$('pad'),cv=r.domElement,modal=$('modal')
function clear(){keys={};jx=jz=0;drag=null;$('stick').style.transform=''}
$('reset').onclick=()=>{yaw=0;tilt=idx?.28:.12}
pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);move(e)}
function move(e){let a=pad.getBoundingClientRect(),x=e.clientX-a.x-58,z=e.clientY-a.y-58,d=Math.max(40,Math.hypot(x,z));jx=x/d;jz=z/d;$('stick').style.transform='translate('+jx*38+'px,'+jz*38+'px)'}
pad.onpointermove=e=>{if(pad.hasPointerCapture(e.pointerId))move(e)}
pad.onlostpointercapture=()=>{jx=jz=0;$('stick').style.transform=''}
let tapAt=null
cv.onpointerdown=e=>{tapAt=[e.clientX,e.clientY,e.pointerId];cv.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY]}
cv.onpointermove=e=>{if(tapAt&&Math.hypot(e.clientX-tapAt[0],e.clientY-tapAt[1])>10)tapAt=null;if(drag){yaw-=(e.clientX-drag[0])*.007;tilt=Math.max(-.13,Math.min(.83,tilt+(e.clientY-drag[1])*.005));drag=[e.clientX,e.clientY]}}
cv.onpointerup=e=>{
 const origin=tapAt;tapAt=null
 if(!origin||origin[2]!==e.pointerId||!entered||document.querySelector('dialog[open]')||!$('cover').hidden)return
 if(seatTap(e))return
 if(!star.visible||!missions.has(idx))return
 const box=cv.getBoundingClientRect(),v=star.getWorldPosition(new T.Vector3()).project(cam)
 if(v.z< -1||v.z>1)return
 const dx=e.clientX-box.left-(v.x+1)*box.width/2,dy=e.clientY-box.top-(1-v.y)*box.height/2
 const ray=new T.Raycaster()
 ray.setFromCamera({x:(e.clientX-box.left)*2/box.width-1,y:1-(e.clientY-box.top)*2/box.height},cam)
 if(Math.hypot(dx,dy)<27||ray.intersectObject(star,false).length)ask()
}
cv.onlostpointercapture=()=>{drag=null;tapAt=null}
function jump(){if(sitAt){standUp();return}const s=nearSeat();if(s){sitDown(s);return}if(h===0){dy=5;sfx('jump')}}
$('jump').onpointerdown=jump;onkeydown=e=>{if(!$('study').open&&!fx_glade.open&&lobby.hidden&&!book.open&&!$('eraseBox').open&&!guide.open&&!$('task').open&&!modal.open&&$('cover').hidden){keys[e.code]=1;if(e.code==='Space'){e.preventDefault();jump()}}};onkeyup=e=>keys[e.code]=0;onblur=clear
let space=1,p=new T.Vector3(),last=performance.now()
function frame(now){requestAnimationFrame(frame);let dt=Math.min(.05,(now-last)/1000);last=now;if($('study').open||fx_glade.open||document.hidden||book.open||$('eraseBox').open||guide.open||!lobby.hidden||$('task').open||modal.open||!$('cover').hidden)return
if(now-lastMap>100){refreshGrove();orchard.position.y=.08*Math.sin(now*.002);drawMap($('mini'));lastMap=now}
if(idx){sparks.position.y=.21*Math.sin(now*.001);sparks.position.x=.25*Math.sin(now*.0006)+p.x*space;sparks.material.opacity=.74+.22*Math.sin(now*.003)}if(!idx){let att=flies.geometry.attributes.position;for(let j=0;j<motes.length;j+=3){att.array[j]=motes[j]+.48*Math.cos(j+now*.00064);att.array[j+1]=motes[j+1]+.39*Math.sin(j+now*.0009)}att.needsUpdate=true;flies.material.size=.47+.09*Math.sin(now*.002)}
aura.material.opacity=.65+.25*Math.sin(now*.004)
let x=jx+(keys.KeyD||keys.ArrowRight||0)-(keys.KeyA||keys.ArrowLeft||0),z=jz+(keys.KeyS||keys.ArrowDown||0)-(keys.KeyW||keys.ArrowUp||0),d=Math.hypot(x,z),s=Math.sin(yaw),c=Math.cos(yaw),speed=dt*5.6/Math.max(1,d),dx=(x*c+z*s)*speed,dz=(z*c-x*s)*speed
function ok(a,b){
 if(doors[idx]){
  if(Math.abs(a)>w-.58||b>7.56||b< -8.1)return false
  if(b< -1.5){
   const lane=flightAt(idx,a)
   if(lane&&Math.abs(lane[0]-a)>1.42)return false
   if(!lane&&(b< -4.16||flights[idx]?.some(([cx])=>Math.abs(cx-a)<1.89)))return false
   if(p.z< -1.5&&lane!==flightAt(idx,p.x))return false
  }
  return walls.every(([u,v,l,m])=>Math.abs(a-u)>l||Math.abs(b-v)>m)&&npcFree(a,b)
 }
 if(flights[idx]&&b< -1.5){
  const lane=flightAt(idx,a)
  if(lane&&Math.abs(a-lane[0])>1.42)return false
  if(idx!==3&&(a>=10||idx===54&&a<=-10)&&!lane)return false
  if(p.z< -1.5&&lane!==flightAt(idx,p.x))return false
 }
 if((idx===43||idx===54||idx===59)&&b< -4.15&&!flightAt(idx,a))return false;if([1,5].includes(idx)&&b< -1.24&&Math.abs(a)>1.28&&Math.abs(a)<1.79&&!(idx===5&&b> -4.24))return false;return Math.abs(a)<w-.6&&b> -8.13&&b<(idx?8.2:24)&&walls.every(([u,v,l,m])=>Math.abs(a-u)>l||Math.abs(b-v)>m)&&npcFree(a,b)}
if(sitAt&&d>.05)standUp()
if(!sitAt){if(ok(p.x+dx,p.z))p.x+=dx;if(ok(p.x,p.z+dz))p.z+=dz}
if(d>.05){hero.rotation.y=Math.atan2(-dx,-dz);time+=dt*12;if(h===0){const k=Math.floor(time/Math.PI);if(k!==stepK){stepK=k;sfx('step')}}}
skyTick(now)
dy-=dt*13;h=Math.max(0,h+dy*dt);ground=!idx?lawnStair(p.x,p.z):idx===81?stageHeight(p.x,p.z):flights[idx]?flightHeight(idx,p.x,p.z):[1,5].includes(idx)&&Math.abs(p.x)<1.5?Math.max(0,Math.min(12,Math.floor(idx===5?(-p.z-4.24)/.24:(-p.z-1.25)*2)+1))*.2:0;p.y=ground+h;shadow.position.set(p.x*space,ground+.055,p.z*space)
if(idx===81)stageTick()
legs.forEach((v,i)=>{v.rotation.x=(h?.48:d>.05?.6*Math.sin(time):0)*(i?1:-1);arms[i].rotation.x=-v.rotation.x})
sitTick()
star.rotation.y=yaw+.82*Math.sin(now*.003);star.position.y=(idx?2.25:3.55)+.13*Math.sin(now*.004)
const nearStar=Math.hypot(p.x-star.position.x,p.z-star.position.z)<1.18
if(!nearStar)skippedRoom=-1
if(star.visible&&nearStar&&skippedRoom!==idx){if(missions.has(idx)||starsQuiz.includes(idx)){ask();return}star.visible=false;got.add(starAt(idx));save();if(starAt(idx)===32)bell();else sfx('star');update();finish()}

crowdTick(now,dt)
if(p.z< -7.05&&flightAt(idx,p.x)){takeFlight(flightAt(idx,p.x));return}
if(doors[idx]){corridorMove();return renderHall()}
if(idx===43||idx===54||idx===59){schoolMove();return renderHall()}
if(idx&&p.z>7.08&&Math.abs(p.x)<2){leave(Math.cos(yaw)<0);return}
if(idx===1&&Math.abs(p.x)>4.98&&p.z>=-2&&p.z<=6){clear();build(p.x<0?41:4);return}
if(!idx){if(annexMove())return;if(annexHint&&p.x<26.4){annexHint=false;update()}}
if(idx===5){
let j=labAt(p.z)
$('hint').textContent=j<0?'오른쪽 실습실  ·  직진하면 2층 계단':names[6+j]+' →　↑ 2층 계단'
if(j>=0&&p.x>2.02){clear();build(6+j);return}
}
if(idx===42&&p.z< -7.2&&Math.abs(p.x)<1.85){clear();build(59);return}
if(sideRooms[idx]){const side=idx===41?-1:1,d=sideRooms[idx].find(([z])=>Math.abs(p.z-z)<1.22)
 if(d){$('hint').textContent=side<0?'← '+names[d[1]]+' 들어가기':names[d[1]]+' 들어가기 →';sideHint=true;if(side*p.x>2.02){clear();build(d[1]);return}}
 else if(sideHint){sideHint=false;update()}}
if(idx<42&&idx!==12&&idx!==13&&idx!==10&&idx!==3&&![6,7,8].includes(idx)&&p.z< -7.2&&Math.abs(p.x)<1.85){let dest=nextRoom(idx);if(idx===14)gaonOrigin=14;if(dest===9){stairFrom=idx;clear();build(10);p.set(stairFrom===5?30:-2,0,2);if(!got.has(9)){got.add(9);visited.add(9);save();update();finish()}return}clear();build(dest);return}
renderHall();function renderHall(){let dist=idx?4.3:6
if(!idx&&p.x>18&&s>0&&p.z>-17&&p.z<12)dist=Math.max(.7,Math.min(dist,(30.9-p.x)*space/s))
if(idx){dist=Math.min(dist,(w-.55-Math.sign(s)*p.x)/Math.max(.001,Math.abs(s)),((doors[idx]||idx===43||idx===54||idx===59?7.7:8.28)-Math.sign(c)*p.z)/Math.max(.001,Math.abs(c)),(4.94-p.y-1.53)/Math.max(.001,Math.sin(tilt)));dist=Math.max(.1,dist)}
hero.position.set(p.x*space,p.y,p.z*space)
for(const {mesh,goal,gear} of pals.values()){mesh.position.lerp(goal,1-Math.exp(-dt*3));if(gear){gear.position.copy(mesh.position);gear.rotation.copy(mesh.rotation)}}
hero.visible=dist>1.15;cam.position.set(p.x*space+s*dist,p.y+1.53+dist*Math.sin(tilt),p.z*space+c*dist);cam.lookAt(p.x*space-s*2,p.y+(idx?1.73:3.1)-2*Math.sin(tilt),p.z*space-c*2);r.render(scene,cam)}}
let audioCtx
/*@@MUSIC@@*/
function bell(){if(!audioCtx)return;[523,659,784,1046,784,1046].forEach((f,k)=>{let o=audioCtx.createOscillator(),v=audioCtx.createGain(),t=audioCtx.currentTime+.22*k;o.frequency.value=f;o.connect(v);v.connect(audioCtx.destination);v.gain.setValueAtTime(.075,t);v.gain.exponentialRampToValueAtTime(.0001,t+.88);o.start(t);o.stop(t+.9)})}
$('go').onclick=()=>{try{audioCtx??=new AudioContext();audioCtx.resume()}catch{}clear();$('cover').hidden=true;if(complete()&&!endingSeen){finale();return}if(got.size===33){let next=stamps.find(id=>!seals.has(id));if(next!==undefined)build(next);else certificate()}else build(0)}
document.documentElement.style.setProperty('--forest','url(forest.webp)');const lobby=$('lobby'),vv=window.visualViewport
function fit(){
let W=Math.floor(vv?.width||innerWidth),H=Math.floor(vv?.height||innerHeight)
Object.assign(document.body.style,{width:W+'px',height:H+'px',left:(vv?.pageLeft||0)+'px',top:(vv?.pageTop||0)+'px'})
lobby.style.setProperty('--vh',H+'px');lobby.classList.toggle('wide',W>H&&W>540);lobby.classList.toggle('short',H<560&&W<=540)
cam.aspect=W/H;cam.fov=W/H<.8?76:60;cam.updateProjectionMatrix();r.setPixelRatio(Math.min(1.25,devicePixelRatio,Math.sqrt(1100000/(W*H))));r.setSize(W,H)}
onresize=fit;vv?.addEventListener('resize',fit);vv?.addEventListener('scroll',fit);fit()
$('cover').hidden=true
let preview=new T.WebGLRenderer({alpha:true,antialias:true}),studio=new T.Scene(),lens=new T.PerspectiveCamera(32,1,.1,20),doll=new T.Group()
preview.setSize(360,360,false);$('model').append(preview.domElement);lens.position.set(0,1.8,5.35);lens.lookAt(0,1.05,0)
studio.add(doll,sun.clone(),new T.HemisphereLight(0xffffff,0xffdfc6,2.25))
for(let j=0;j<2;j++){let m=new T.Mesh(new T.CylinderGeometry(1.17-j*.06,1.17-j*.06,.09,48),new T.MeshLambertMaterial({color:j?0x476137:0xf8bd4c}));m.position.y=-.14+j*.09;studio.add(m)}
doll.rotation.y=Math.PI-.15
let base=hero.children.slice(),hair=[],styles=[[],[],[]],cheeks=[],glints=[],corners=[],brows=[]
for(let m of base.slice(10,12).concat(base.slice(15,17)))m.visible=false
function add(list,...params){list.push(part(...params))}
for(let s of [-1,1]){
add(hair,s*.36,1.54,0,.13,.66,.76,0)
add(styles[0],s*.44,1.09,.18,.21,.92,.33,0)
add(styles[1],s*.37,1.27,.11,.17,.34,.49,0)
add(styles[2],s*.51,1.24,.15,.24,.73,.35,0)
part(s*.4,.59,0,.197,.13,.34,white)
cheeks.push(part(s*.2,1.43,-.344,.1,.052,.02,0xfd957e))
part(s*.16,.089,-.04,.28,.16,.41,white)
glints.push(part(s*.16,1.55,-.371,.024,.024,.009,white))
corners.push(part(s*.072,1.405,-.346,.03,.028,.022,0x8e453d))
brows.push(part(s*.16,1.62,-.352,.11,.022,.02,0x432a39))}
add(hair,0,1.87,0,.83,.16,.78,0);add(hair,-.23,1.72,-.36,.33,.19,.09,0)
let mouth=part(0,1.39,-.346,.12,.026,.022,0x8e453d)
part(.34,1.81,-.401,.23,.11,.07,0xffc746)
let skirt=part(0,.59,0,.73,.21,.53,ink);part(0,.48,0,.74,.045,.54,white)
let sets=[['피부','ffe0bc','f6bd91','dd986d','ac6c48','81482e','603420'],['머리','긴 머리','단발','양 갈래'],['머리색','301e25','69372a','ae603d','edb45d','49385e','983354'],['모험복','ae2245','18725a','2366ba','9858b5','e45a8f','ed9d20'],['스카프','ffcf57','df3644','64dad9','feefe2','e489be','384485'],['표정','🙂 생글','😄 활짝','😉 윙크','😮 놀람','☺️ 수줍']],choice=[1,0,0,1,0,0]
// 표정: 0 생글 1 활짝 2 윙크 3 놀람 4 수줍 (눈·입·볼·눈썹 블록만 바꿈)
function face(e){
 e=Math.max(0,Math.min(4,e|0))
 const eyes=[base[2],base[5]]
 eyes.forEach((m,k)=>{const shut=e===1||e===2&&k===0;m.scale.set(shut?.1:e===3?.075:.06,shut?.03:e===3?.12:e===4?.07:.09,.03);m.position.y=shut?1.51:e===3?1.53:1.52})
 glints.forEach((m,k)=>{m.visible=!(e===1||e===2&&k===0);m.position.y=e===3?1.565:1.55})
 mouth.scale.set(e===1?.17:e===3?.07:e===4?.07:.12,e===1?.075:e===3?.075:.026,.022);mouth.position.y=e===1?1.375:e===3?1.37:1.39
 mouth.material.color.set(e===1||e===3?0x6e2830:0x8e453d)
 corners.forEach(m=>m.visible=e===0||e===2||e===4)
 corners.forEach(m=>m.position.y=e===4?1.4:1.405)
 cheeks.forEach(m=>{m.scale.set(e===4?.15:.1,e===4?.075:.052,.02);m.material.color.set(e===4?0xff7f86:0xfd957e)})
 brows.forEach((m,k)=>{m.visible=e===3||e===2;m.position.y=e===3?1.66:1.62;m.rotation.z=e===2?(k?-.25:.25):0})
}
function paint(){
let color=j=>parseInt(sets[j][choice[j]+1],16)
face(choice[5]);base[7].material.color.set(color(0));styles.forEach((a,k)=>a.forEach(m=>m.visible=k===choice[1]))
for(let m of [base[8],base[9],...hair,...styles.flat(),...brows])m.material.color.set(color(2))
for(let m of [...arms,base[6],skirt])m.material.color.set(color(3))
for(let m of base.slice(-2))m.material.color.set(color(4))
doll.clear();hero.children.forEach(m=>doll.add(m.clone()));preview.render(studio,lens)}
sets.forEach(([name,...opts],j)=>{let row=document.createElement('div');row.className='row';row.innerHTML='<span>'+name+'</span>';$('styles').append(row);opts.forEach((v,k)=>{let b=document.createElement('button');if(j===1)b.textContent=v;else if(j===5){let[e,t]=v.split(' ');b.className='face';b.innerHTML='<b>'+e+'</b><small>'+t+'</small>'}else b.style.background='#'+v;b.ariaLabel=name+' '+(j===5?v.split(' ')[1]:k+1);row.append(b);b.setAttribute('aria-pressed',choice[j]===k);b.onclick=()=>{choice[j]=k;row.querySelectorAll('button').forEach((el,i)=>el.setAttribute('aria-pressed',i===k));paint()}})})
paint();$('cw').onclick=()=>{doll.rotation.y+=.65;paint()};$('ccw').onclick=()=>{doll.rotation.y-=.65;paint()}
$('nick').oninput=e=>e.target.value=e.target.value.replace(/\D/g,'')
$('play').onclick=()=>{let n=$('nick').value;if(n&&n.length!==5){$('nick').focus();$('nick').setCustomValidity('숫자 5자리를 입력하거나 비워 주세요');$('nick').reportValidity();return}if(n)document.querySelector('header small').textContent='모험가 '+n;playMusic();showGuide()}
document.querySelectorAll('#arrows button').forEach((b,j)=>{let k=['ArrowUp','ArrowLeft','ArrowDown','ArrowRight'][j];b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);keys[k]=1};b.onlostpointercapture=b.onpointerup=b.onpointercancel=()=>keys[k]=0;b.oncontextmenu=e=>e.preventDefault()})

/*@@PARTY@@*/
/*@@GLADE@@*/
/*@@CROWD@@*/
build(0);initSave();requestAnimationFrame(frame)
