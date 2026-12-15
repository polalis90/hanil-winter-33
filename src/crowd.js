// 5차: 장소마다 배치되는 숲 친구(NPC). 실제 인물이 아닌 이름 없는 탐험가와 숲 동물이다.
// 위치는 장소 번호로 정해지는 의사난수라 같은 장소에선 늘 같은 자리에 서 있다.
// 별빛·수정, 출입문, 계단, 시작 지점과 중앙 통로를 피해서 놓고, 다가가면 말풍선으로 길잡이 대사를 한다.
const crowd=new T.Group();scene.add(crowd)
let crowdSpots=[],crowdTalk=null
const npcInk=0x2a1d24,npcWhite=0xfffaf0
const npcSkin=[0xffe0bc,0xf6bd91,0xdd986d,0xffd2ae],npcHair=[0x301e25,0x69372a,0xae603d,0x49385e,0x1f1a1c,0x5b3424]
const npcCoat=[0x1d5a45,0x7b2a3a,0x23476e,0x8a6a2a,0x3d6b35,0x5a3d73,0x2f5f63],npcSkirt=[0x2a2f45,0x3b2a33,0x24413a,0x4a3b2a]
const npcAccent=[0xffcf57,0xdf3644,0x64dad9,0xe489be,0xfeefe2,0xffb347]
const kinds={
 student:{name:'탐험가 친구',h:2.35},teacher:{name:'선생님',h:2.6},fox:{name:'숲 여우',h:1.05},rabbit:{name:'아기 토끼',h:1},owl:{name:'부엉이',h:1.45},deer:{name:'꽃사슴',h:1.9}
}
function npcModel(kind,rand){
 const parts=[],P=(x,y,z,a,b,c,col)=>parts.push([x,y,z,a,b,c,col]),pick=a=>a[Math.floor(rand()*a.length)]
 if(kind==='student'){
  const skin=pick(npcSkin),hairC=pick(npcHair),coat=pick(npcCoat),skirt=pick(npcSkirt),acc=pick(npcAccent),style=Math.floor(rand()*4),mood=Math.floor(rand()*3)
  for(const s of [-1,1]){
   P(s*.15,.28,0,.25,.55,.29,npcInk);P(s*.16,.089,-.04,.28,.16,.41,npcWhite)
   P(s*.4,.85,0,.19,.57,.32,coat);P(s*.4,.53,0,.16,.12,.2,skin)
   P(s*.36,1.54,0,.13,.66,.76,hairC)
   P(s*.2,1.43,-.344,.1,.052,.02,0xfd957e)
   if(mood===1)P(s*.16,1.51,-.35,.1,.03,.03,npcInk);else{P(s*.16,1.52,-.35,.06,.09,.03,npcInk);P(s*.16,1.55,-.371,.024,.024,.009,npcWhite)}
   if(style===1)P(s*.5,1.25,.12,.2,.55,.3,hairC)
   if(mood!==2)P(s*.072,1.405,-.346,.03,.028,.022,0x8e453d)
  }
  P(0,.59,0,.73,.21,.53,skirt);P(0,.85,0,.6,.67,.39,coat);P(0,1.51,0,.7,.63,.67,skin)
  P(0,1.78,0,.76,.25,.73,hairC);P(0,1.51,.26,.75,.54,.23,hairC)
  P(0,mood===2?1.38:1.39,-.346,mood===2?.08:.12,mood===2?.07:.026,.022,mood===2?0x6e2830:0x8e453d)
  P(0,1.2,-.2,.34,.1,.12,acc);P(0,1.1,-.24,.12,.16,.06,acc)
  if(style===0)P(0,1.05,.32,.72,.62,.18,hairC)
  if(style===2)P(0,1.4,.47,.2,.55,.2,hairC)
  if(style===3)P(0,1.97,.18,.32,.26,.32,hairC)
  P(.3,1.79,-.38,.2,.1,.07,acc)
  if(rand()<.5){P(.47,.62,-.22,.15,.22,.15,0xffd36b);P(.47,.76,-.22,.19,.05,.19,0x7a5a26);P(.47,.47,-.22,.19,.05,.19,0x7a5a26)}
  else P(-.47,.78,-.2,.1,.42,.32,pick([0x7b2a3a,0x23476e,0x1d5a45]))
 }else if(kind==='fox'){
  const fur=0xd9692b
  P(0,.37,0,.42,.32,.72,fur);P(0,.38,-.33,.24,.22,.1,npcWhite);P(0,.6,-.42,.38,.32,.32,fur)
  P(0,.53,-.63,.17,.14,.16,npcWhite);P(0,.56,-.72,.06,.05,.03,npcInk)
  for(const s of [-1,1]){P(s*.12,.82,-.42,.11,.16,.07,fur);P(s*.12,.91,-.42,.06,.06,.075,npcInk);P(s*.09,.64,-.585,.045,.06,.02,npcInk);for(const z of [-.24,.24])P(s*.13,.11,z,.1,.22,.1,0x4a2a1a)}
  P(0,.46,.52,.2,.2,.48,fur);P(0,.48,.8,.19,.19,.12,npcWhite)
 }else if(kind==='rabbit'){
  const fur=rand()<.5?0xf3ece2:0xb9a593
  P(0,.25,0,.36,.32,.44,fur);P(0,.5,-.2,.3,.28,.28,fur);P(0,.28,.25,.13,.13,.08,npcWhite)
  for(const s of [-1,1]){P(s*.075,.78,-.18,.075,.3,.05,fur);P(s*.075,.78,-.21,.04,.22,.01,0xf4a6b0);P(s*.08,.54,-.345,.04,.05,.02,npcInk);P(s*.12,.06,-.12,.1,.08,.16,fur)}
  P(0,.47,-.35,.05,.035,.02,0xe87c8f)
 }else if(kind==='owl'){
  const fea=0x7a5434
  P(0,.3,0,.5,.6,.5,0x5a3a24);P(0,.62,0,.56,.05,.56,0x6f4a2d)
  P(0,.95,0,.4,.5,.36,fea);P(0,.9,-.18,.28,.34,.02,0xf1dfb8)
  for(const s of [-1,1]){P(s*.1,1.06,-.185,.13,.13,.02,npcWhite);P(s*.1,1.06,-.2,.055,.055,.01,npcInk);P(s*.14,1.24,0,.07,.13,.07,fea);P(s*.22,.92,0,.06,.34,.28,0x5e3f26);P(s*.07,.68,-.1,.06,.05,.1,0xe0a640)}
  P(0,1,-.2,.05,.07,.03,0xe0a640)
 }else{
  const fur=0xb3743f
  P(0,.88,0,.42,.42,.92,fur);P(0,1.17,-.4,.2,.42,.2,fur);P(0,1.4,-.52,.26,.24,.34,fur);P(0,1.35,-.72,.13,.12,.1,0x3a2618)
  for(const s of [-1,1]){
   P(s*.14,.36,-.34,.1,.7,.1,0x6b4423);P(s*.14,.36,.34,.1,.7,.1,0x6b4423)
   P(s*.18,1.56,-.48,.14,.07,.05,fur);P(s*.1,1.44,-.69,.04,.05,.02,npcInk)
   P(s*.08,1.7,-.48,.04,.22,.04,0xe8d2a6);P(s*.14,1.78,-.48,.12,.04,.04,0xe8d2a6)
   for(const z of [-.25,.05,.3])P(s*.211,.98,z,.01,.06,.06,npcWhite)
  }
  P(0,1.02,.5,.1,.14,.08,npcWhite)
 }
 const mesh=new T.InstancedMesh(cube,new T.MeshLambertMaterial(),parts.length),o=new T.Object3D()
 parts.forEach(([x,y,z,a,b,c,col],i)=>{o.position.set(x,y,z);o.scale.set(a,b,c);o.updateMatrix();mesh.setMatrixAt(i,o.matrix);mesh.setColorAt(i,new T.Color(col))})
 return mesh
}
// 대사: 성격(탐험가 5가지) + 장소 분위기 + 진행 상황 + 이 장소의 보상 상태를 섞은 묶음에서 고른다.
// 같은 친구에게 다시 가면 아직 안 들은 대사가 나오고, 바로 앞에 본 말은 다른 친구도 반복하지 않는다.
const npcTraits=['응원','길잡이','몽상','퀴즈','축제']
const npcTalk={
 응원:['오늘 너 눈빛이 반짝반짝해!','천천히 해도 괜찮아. 한 걸음씩 가 보자','틀려도 괜찮아, 다시 고르면 돼!','너라면 별빛 33개 다 모을 수 있어','같이 모험하는 친구가 있어서 든든해','지쳤으면 잠깐 쉬었다 가도 돼','방금 지나가는 모습 멋졌어!'],
 길잡이:['층마다 계단이 왼쪽·중앙·오른쪽에 있어','위쪽 지도 버튼을 열면 다른 층으로 바로 갈 수 있어','길을 잃으면 정면 버튼으로 시점을 되돌려 봐','화면을 드래그하면 주변을 둘러볼 수 있어','방향키를 길게 누르면 계속 걸어가','나가기 버튼으로 이전 장소에 돌아갈 수 있어','미니맵에서 지금 있는 곳을 확인해 봐'],
 몽상:['북극성은 늘 같은 자리에서 길을 알려 준대','이 학교 어딘가에 숲으로 통하는 문이 있대…','반딧불이 모이는 곳엔 소원이 숨어 있대','덩굴이 자라는 소리, 들려?','별빛을 모을수록 숲이 조금씩 자란대','밤하늘 별자리 중에 뭘 제일 좋아해?','루미가 숲의 비밀을 알고 있을지도 몰라'],
 퀴즈:['모르는 문제는 힌트를 먼저 눌러 봐','파란 수정 문제는 차근차근 읽으면 풀 수 있어!','틀리면 해설을 읽어 보면 금방 이해돼','도장을 받은 수정은 수첩에서 다시 풀어 볼 수 있어','문제를 끝까지 읽는 게 제일 중요해','보기 네 개 중에 하나씩 지워 보는 것도 방법이야'],
 축제:['늘푸름제 준비하느라 다들 바빠 보여','수첩에서 축제 기획단에 참여할 수 있어','친구 포토존에서 기념사진 찍어 봤어?','모험복을 갈아입으면 기분이 새로워져','축제 날엔 학교 곳곳이 더 반짝일 거야','함께하기로 친구랑 같은 모임에 들어와 봐']
}
const animalTalk={
 fox:['킁킁… 이 근처에서 별빛 냄새가 나','나는 숲 여우야. 덩굴 사이로 다니는 걸 좋아해','꼬리 예쁘지? 매일 빗질해','쉿, 조용히 걸으면 반딧불이 다가와','여우는 길을 잘 기억해. 너도 지도를 봐 둬','반짝이는 건 뭐든 궁금해!','사람 학교는 처음인데 생각보다 재밌네','킁… 수정 쪽에서 시원한 바람이 불어'],
 owl:['부엉… 모르는 문제는 힌트를 눌러 봐','부엉… 북극성처럼 차근차근 가 보자','부엉, 나는 밤새 책을 읽었어','지혜는 서두르지 않는 데서 온단다, 부엉','부엉… 해설까지 읽으면 두 배로 똑똑해져','높은 곳에서 보면 길이 다 보여','부엉… 오늘 밤 별이 참 밝겠구나','눈을 크게 뜨면 숨은 별빛도 보이지'],
 rabbit:['깡충! 점프 버튼으로 나처럼 뛰어 봐','깡충깡충, 반딧불이 참 예쁘지?','당근은 없어도 별빛은 좋아','귀를 쫑긋 세우면 숲의 노래가 들려','깡충! 나 따라올 수 있어?','폭신한 풀밭이 그리워…','토끼는 겁이 많지만 너랑 있으면 괜찮아','깡충, 오늘은 어디까지 가 볼 거야?'],
 deer:['숲의 길은 모두 북극성으로 이어져 있대','반딧불을 따라 걸으면 마음이 편해져','천천히 둘러봐. 덩굴 사이에도 볼거리가 많아','이 광장에서 모험이 시작되는 거야','바람에서 꽃 냄새가 나','뿔에 반딧불이 앉았다 갔어','별빛을 모으면 숲이 너에게 고마워할 거야','조용히 귀 기울이면 나무가 속삭여']
}
const roomTalk=[
 [[79],['오늘 급식 메뉴 뭔지 봤어?','줄 서서 배식 받고 자리에 앉자','초록 의자랑 주황 의자 중에 어디 앉을래?']],
 [[80],['쉬는 시간엔 CU가 제일 붐벼','1+1 행사 있나 보자!','창가 자리에서 컵라면 먹으면 꿀맛']],
 [[81],['무대 풍선 아트 진짜 예쁘다!','공연 시작 전에 앞자리 맡자','데이지 꽃 풍선 사진 찍어 줄래?']],
 [[0],['잔디광장 바람이 상쾌하다!','중앙현관으로 들어가면 학교 안 모험이 시작돼','여기 등불은 밤에 더 예뻐']],
 [[1,2,4,41],['여기서 여러 길로 갈라져. 표지판을 잘 봐','처음 온 곳이면 미니맵부터 확인!']],
 [[3],['도서관에서는 발소리도 살금살금','읽고 싶은 책 한 권쯤 찾아봐','책장 사이에도 별빛이 숨어 있을지 몰라']],
 [[5,6,7,8,11,45],['실습실은 깨끗하게 쓰는 게 기본이야','손 씻기는 언제나 중요해!','누군가를 돌보는 일은 정말 멋진 것 같아']],
 [[24,25,26,27,28],['카메라 앞에선 조금 떨리지?','영상 편집하는 거 은근 재밌어','방송 중엔 조용히! 쉿']],
 [[30],['무한공방엔 만들고 싶은 게 가득해','손으로 만드는 건 마음까지 담기는 것 같아']],
 [[31,32],['배경음악 들려? 숲의 노래야','♫ 위쪽 음악 버튼으로 소리를 조절할 수 있어','노래 한 소절 같이 흥얼거려 볼래?']],
 [[33,34,35,36],['여긴 상상이 가득한 곳이야','그림 그리다 보면 시간이 금방 가','색깔 하나로 기분이 달라지지?']],
 [[37],['금융실무실에선 계산도 척척!','용돈 기입장 써 본 적 있어?']],
 [[20,21],['운동하고 나면 기분이 상쾌해','점프 버튼으로 몸 풀기 한 번!']],
 [[14,15,16,17,22,23,54,59],['여기서 잠깐 쉬어 가도 돼','친구랑 수다 떨기 딱 좋은 곳이야','공부하다 지치면 창밖을 봐']],
 [[19],['함께 생각하면 더 좋은 답이 나와','발표 준비는 늘 두근두근해']],
 [[42,44,46],['여기선 목소리를 조금 낮추자','선생님께 인사하는 것 잊지 마']],
 [[10,12,18,29,72,73,74],['복도에선 뛰지 말고 걸어가자','문 위 이름표를 보면 어디로 가는지 알 수 있어']],
 [[...juniors,...seniors,...year2,...lower],['쉬는 시간엔 교실이 왁자지껄해','칠판에 북극성을 그려 볼까?','창가 자리는 햇살이 좋아']]
]
// 선생님: 어른 체형(조금 더 큼), 정장·카디건, 목걸이 명찰, 안경 선택. 간호 실습실은 흰 가운. 말풍선 없이 돌아보기만 한다.
function teacherModel(rand,gown){
 const parts=[],P=(x,y,z,a,b,c,col)=>parts.push([x,y,z,a,b,c,col]),pick=a=>a[Math.floor(rand()*a.length)]
 const skin=pick(npcSkin),hairC=pick([0x2a1d1f,0x3b2a22,0x5a4a44,0x1c1a1b,0x6b5a50]),coat=gown?0xf3f5f7:pick([0x3a3f52,0x5c4b3b,0x2f4a3e,0x6b3a44,0x44506a]),inner=gown?pick([0x9fc8dd,0xb6d8bd]):pick([0xf4efe4,0xdfe8f1,0xf1e2d0])
 const pants=pick([0x2a2d38,0x3d3430,0x30363b]),skirt=rand()<.45,glasses=rand()<.5,hairStyle=Math.floor(rand()*3)
 for(const s of [-1,1]){
  P(s*.15,.36,0,.25,.72,.29,skirt?skin:pants);P(s*.16,.09,-.04,.27,.15,.4,pick([0x2b2321,0x4a3428]))
  P(s*.4,1.02,0,.19,.66,.32,coat);P(s*.4,.66,0,.16,.12,.2,skin)
  P(s*.16,1.74,-.35,.06,.08,.03,npcInk);P(s*.072,1.625,-.346,.03,.028,.022,0x8e453d)
  if(glasses){P(s*.16,1.74,-.37,.15,.13,.015,0x2a2a2a);P(s*.16,1.74,-.375,.11,.09,.01,0xdfeef5)}
  P(s*.36,1.8,.05,.12,hairStyle===2?.7:.42,.66,hairC)
 }
 if(skirt)P(0,.78,0,.66,.42,.46,pants)
 P(0,1.06,0,.62,.78,.4,coat);P(0,1.12,-.205,.24,.6,.02,inner)
 P(0,1.73,0,.7,.62,.66,skin);P(0,2,0,.76,.2,.72,hairC);P(0,1.76,.27,.74,hairStyle===2?.9:.5,.2,hairC)
 if(hairStyle===1)P(0,2.12,.2,.28,.22,.28,hairC)
 P(0,1.63,-.346,.12,.026,.022,0x8e453d)
 P(0,1.34,-.22,.04,.3,.02,pick([0x1d5a45,0xb8233a,0x23476e]));P(0,1.13,-.23,.16,.2,.02,npcWhite)
 if(rand()<.6){P(-.46,.98,-.26,.36,.46,.05,0x8a6a2a);P(-.46,.98,-.29,.3,.38,.02,npcWhite)}
 return parts
}
// 침상 위에 누운 마네킹(실습용) 또는 이불을 덮은 환자 역할 친구. 머리는 지역 좌표 -z, 위는 +y.
function lyingModel(rand,mannequin){
 const parts=[],P=(x,y,z,a,b,c,col)=>parts.push([x,y,z,a,b,c,col])
 const skin=mannequin?0xe6cba8:npcSkin[Math.floor(rand()*npcSkin.length)],joint=0xcfb08b,hairC=npcHair[Math.floor(rand()*npcHair.length)]
 P(0,.06,-.82,.62,.12,.42,npcWhite)
 P(0,.27,-.82,.36,.3,.34,skin)
 if(mannequin){P(0,.27,-.6,.16,.14,.1,joint);for(const s of [-1,1])P(s*.3,.17,-.36,.14,.14,.6,skin)}
 else{
  P(0,.27,-.99,.42,.34,.12,hairC);P(0,.43,-.86,.4,.04,.3,hairC)
  for(const s of [-1,1]){P(s*.08,.425,-.76,.08,.015,.03,npcInk);P(s*.13,.425,-.7,.06,.012,.04,0xfd957e)}
  P(0,.425,-.66,.06,.012,.02,0x8e453d)
 }
 P(0,.19,-.33,.46,.26,.62,mannequin?skin:0x9fc8dd)
 for(const s of [-1,1]){P(s*.11,.14,.3,.18,.18,.72,mannequin?skin:0x9fc8dd);P(s*.11,.24,.7,.14,.22,.1,mannequin?joint:skin)}
 if(mannequin){for(const s of [-1,1])P(s*.11,.15,-.02,.19,.19,.08,joint);P(0,.33,-.33,.2,.02,.2,0x9fc8dd)}
 else P(0,.3,.12,.68,.14,1.15,[0xf2d0dc,0xd7e8f6,0xe8e2c4][Math.floor(rand()*3)])
 return parts
}
function npcMesh(parts){
 const mesh=new T.InstancedMesh(cube,new T.MeshLambertMaterial(),parts.length),o=new T.Object3D()
 parts.forEach(([x,y,z,a,b,c,col],i)=>{o.position.set(x,y,z);o.scale.set(a,b,c);o.updateMatrix();mesh.setMatrixAt(i,o.matrix);mesh.setColorAt(i,new T.Color(col))})
 return mesh
}
// 앉아서 일하는 사람: 교무실·행정실 선생님(PC 타자), 교장 선생님(서류 쓰기), 독서 공간 학생(책 읽기).
// 원점은 의자 아래 바닥, 얼굴은 지역 -z(책상 쪽). 손 블록 번호를 돌려주어 타자·필기 동작을 만든다.
function seatedModel(rand,adult,act,sy=.53,dy=.92){
 const parts=[],P=(x,y,z,a,b,c,col)=>parts.push([x,y,z,a,b,c,col]),pick=a=>a[Math.floor(rand()*a.length)]
 const skin=pick(npcSkin),hairC=adult?pick([0x2a1d1f,0x3b2a22,0x5a4a44,0x1c1a1b,0x6b5a50]):pick(npcHair)
 const coat=adult?pick([0x3a3f52,0x5c4b3b,0x2f4a3e,0x6b3a44,0x44506a,0x7a6a5a]):pick(npcCoat),low=adult?pick([0x2a2d38,0x3d3430,0x30363b]):pick(npcSkirt)
 const hands=[]
 for(const s of [-1,1]){
  P(s*.15,sy+.1,-.22,.25,.2,.5,low);P(s*.15,sy/2,-.45,.22,sy,.22,adult?low:npcInk);P(s*.15,.06,-.5,.26,.12,.32,adult?0x2b2321:npcWhite)
  P(s*.38,sy+.55,-.05,.18,.4,.3,coat)
  P(s*.28,dy+.03,-.3,.16,.13,.42,coat)
  hands.push(parts.length);P(s*.2,dy+.05,-.56,.13,.08,.15,skin)
  P(s*.16,sy+1.08,-.36,.07,.035,.03,npcInk)
  P(s*.36,sy+1.15,-.02,.12,adult?.42:.6,.64,hairC)
  if(!adult)P(s*.2,sy+1.0,-.35,.09,.045,.02,0xfd957e)
 }
 P(0,sy+.5,.02,.6,.72,.39,coat);if(adult){P(0,sy+.58,-.18,.22,.5,.02,pick([0xf4efe4,0xdfe8f1]));P(0,sy+.62,-.2,.04,.28,.02,pick([0x1d5a45,0xb8233a,0x23476e]))}
 P(0,sy+1.12,-.04,.7,.62,.66,skin);P(0,sy+1.42,-.02,.76,.22,.72,hairC);P(0,sy+1.14,.25,.74,adult?.5:.7,.2,hairC)
 P(0,sy+.96,-.37,.1,.022,.02,0x8e453d)
 if(adult&&rand()<.45){for(const s of [-1,1])P(s*.16,sy+1.1,-.385,.15,.12,.015,0x2a2a2a)}
 if(act==='read'){P(0,dy+.03,-.62,.56,.03,.4,npcWhite);P(0,dy+.02,-.62,.6,.03,.44,pick([0x7b2a3a,0x23476e,0x1d5a45]))}
 if(act==='write'){P(.05,dy+.01,-.62,.45,.02,.55,0xf4efe4);P(.25,dy+.06,-.55,.03,.03,.22,ink)}
 return {parts,hands}
}
function seats(i){
 const out=[]
 if(i===42)for(const s of [-1,1])for(const z of [-4,0,4])for(const d of [-1,1]){if((s*3+d+z)%5===0)continue;out.push([s*3+d*.46,z+.67,0,true,(z+d+s)%4===0?'read':'type'])}
 if(i===75)for(const s of [-1,1])for(const z of [-1.2,-4.6])out.push([s*3.4+(s*z>0?.46:-.46),z+.67,0,true,'type'])
 if(i===76)out.push([0,-6.55,Math.PI,true,'write',.63,.96])
 if(i===78){out.push([0,-6.45,Math.PI,true,'type',.62,1.16]);out.push([4.5,3,Math.PI/2,false,'read',.62,.8])}
 if(i===77)for(const z of [-6.3,-2.3,1.7])out.push([-4.25,z,Math.PI/2,false,'read',.5,.85])
 // 카페 부스: 몇 자리에 손님이 앉아 있다
 if(booths[i]?.cafe&&boothChairs[i])boothChairs[i].forEach(([x,z,a],k)=>{if(k%7===3)out.push([x,z,a,false,'',.53,.9])})
 // 별관: 급식소 식탁에 앉은 학생, 편의점 계산대 직원, 대강당 관람석 관객
 if(i===79)for(const s of [-1,1])for(const z of [-4.4,-.8,2.8,6.2])for(const d of [-1,1])for(let k=0;k<4;k++)if((k*3+z*2+d+s*5+40)%7<2)out.push([s*5.6-2.25+k*1.5,z+d*.95,d>0?0:Math.PI,false,'',.5,.74])
 if(i===80)out.push([4.9,4.6,-Math.PI/2,true,'type',.62,1.1])
 if(i===81)for(const z of [-3.6,-2,-.4,1.2,2.8])for(const s of [-1,1])for(let k=0;k<8;k++)if((k*5+z*3+s*2+60)%6<1)out.push([s*(2+k*.9),z,0,false,'',.53,.2])
 return out
}
// 침상 목록 [x, z, 매트리스 윗면 높이, 머리 방향(라디안)]. game.js의 실습실·보건실 침상 좌표와 같다.
const beds={
 7:[[-3.45,-4,1.09,0],[3.45,-4,1.09,0],[-3.45,-1.4,1.09,0],[3.45,-1.4,1.09,0]],
 11:[[-4,-5,.86,Math.PI/2],[-4,-2,.86,Math.PI/2],[-4,1,.86,Math.PI/2],[-4,4,.86,Math.PI/2]],
 45:[[-3,-4,1.09,0],[-3,0,1.09,0],[-3,4,1.09,0]]
}
const teacherRooms=new Set([79,75,77,78,3,6,7,8,11,13,19,21,25,26,27,28,30,32,34,36,37,42,44,45,46,...juniors,...seniors,...year2,...lower])
const gownRooms=new Set([6,7,8,11,45,78])
function npcLines(kind,trait=0){
 const roomStar=star.visible,crystal=missions.has(idx),left=33-got.size
 const here=roomStar?(crystal?'파란 수정에 다가가면 문제가 나와. 힌트도 있으니 걱정 마!':'이 장소 어딘가에 금빛 별이 떠 있어. 찾아봐!'):starAt(idx)>=0&&got.has(starAt(idx))?'여기 별빛은 벌써 찾았구나! 다음 장소로 가 보자':crystal&&seals.has(idx)?'여기 수정 도장은 벌써 받았네! 멋지다':names[idx]+'도 천천히 둘러봐'
 const progress=['별빛 '+got.size+'/33 · 도장 '+seals.size+'/8 모았네!',got.size===0?'첫 별빛을 찾으러 가 볼까?':left?'별빛이 '+left+'개 남았어. 힘내!':'별빛 33개 완성! 북극성이 환하게 빛나',seals.size===8?'수정 도장 8개를 다 모았구나! 대단해':'파란 수정 도장은 '+(8-seals.size)+'개 남았어']
 const place=(roomTalk.find(([ids])=>ids.includes(idx))||[0,[]])[1]
 if(kind==='student')return [names[idx]+'에 온 걸 환영해!',here,...progress,'오른쪽 아래 💾 저장을 누르면 나중에 이어서 할 수 있어',...npcTalk[npcTraits[trait%5]].filter(l=>onlineMode||!l.includes('함께하기')),...place]
 return [here,...animalTalk[kind],...place.slice(0,1),progress[1]]
}
let npcLast=''
function npcPick(u){
 const lines=npcLines(u.kind,u.trait)
 let pool=lines.filter(l=>!u.heard.has(l)&&l!==npcLast)
 if(!pool.length){u.heard.clear();pool=lines.filter(l=>l!==npcLast)}
 const text=u.first?lines[1]:pool[Math.floor(Math.random()*pool.length)]
 u.first=false;u.heard.add(text);npcLast=text;return text
}
// 말풍선은 HTML로 그려 화면 안에 머물게 하고, 미니맵·루미 버튼 같은 조작 버튼을 가리지 않도록 아래로 비켜 준다.
const npcSay=document.createElement('div');npcSay.id='npcSay';npcSay.hidden=true;npcSay.setAttribute('aria-live','polite');document.body.append(npcSay)
const npcAt=new T.Vector3(),npcO=new T.Object3D()
function npcBubble(name,text){
 npcSay.innerHTML='';const b=document.createElement('b'),span=document.createElement('span')
 b.textContent='✦ '+name+' ✦';span.textContent=text;npcSay.append(b,span);npcSay.hidden=false;sfx('talk')
 return npcSay
}
function dropBubble(){crowdTalk=null;npcSay.hidden=true}
function placeBubble(u){
 npcAt.set(u.x*space,kinds[u.kind].h+.35,u.z*space).project(cam)
 if(npcAt.z>1||Math.abs(npcAt.x)>1.3){npcSay.style.visibility='hidden';return}
 const W=innerWidth,H=innerHeight,bw=npcSay.offsetWidth,bh=npcSay.offsetHeight
 let x=Math.max(8,Math.min(W-bw-8,(npcAt.x+1)/2*W-bw/2)),y=Math.max(64,(1-npcAt.y)/2*H-bh-6)
 for(const id of ['radar','leafBtn','hint','partyStatus','coach','toast']){const e=$(id);if(!e||e.hidden)continue;const r=e.getBoundingClientRect()
  if(r.width&&x<r.right+4&&x+bw>r.left-4&&y<r.bottom+4&&y+bh>r.top-4)y=r.bottom+6}
 y=Math.min(y,H-bh-130)
 npcSay.style.visibility='';npcSay.style.transform='translate('+Math.round(x)+'px,'+Math.round(y)+'px)'
}
function populate(i){
 dropBubble()
 crowd.children.forEach(m=>{m.dispose();m.material.dispose()});crowd.clear();crowdSpots=[]
 let sd=(i*7919+33)%2147483647||1;const rand=()=>(sd=sd*16807%2147483647)/2147483647
 const classroom=[...juniors,...seniors,...year2,...lower].includes(i),hall=!!doors[i]||i===54||i===59,narrow=[2,5,9,16,22,24,31,41].includes(i)
 const count=i===81?4:i===0?9:hall?4:narrow?1:i===76?0:i===42||i===75?1:2+(rand()<.5?1:0)
 const gates=hall?[...(doors[i]||[]).map(([x])=>x),...(rear[i]||[]).map(([x])=>x),...(flights[i]||[]).map(([x])=>x),...(i===54||i===59?hallRooms(i).map((_,j,a)=>(j-(a.length-1)/2)*5):[])]:(flights[i]||[]).map(([x])=>x)
 const zLo=i===0?-3:hall?.4:-1.1,zHi=i===0?20:hall?5.6:6.7,xMax=i===0?16:narrow?w-.72:w-1.05
 const free=(x,z)=>walls.every(([u,v,l,m])=>Math.abs(x-u)>l+.3||Math.abs(z-v)>m+.3)
 let tr=((i+11)*48271)%2147483647||1;const trand=()=>(tr=tr*16807%2147483647)/2147483647
 ;(beds[i]||[]).forEach(([x,z,y,a],k)=>{
  if(i===45&&k===1||i===7&&k===3)return
  const mannequin=i===7||i===11&&k%2===0,mesh=npcMesh(lyingModel(trand,mannequin))
  mesh.position.set(x*space,y,z*space);mesh.rotation.y=a;mesh.userData={kind:'lying',still:true,x,z}
  crowd.add(mesh)
 })
 seats(i).forEach(([x,z,a,adult,act,sy,dy])=>{
  const {parts,hands}=seatedModel(trand,adult,act,sy,dy),mesh=npcMesh(parts)
  mesh.position.set(x*space,0,z*space);mesh.rotation.y=a
  mesh.userData={kind:adult?'staff':'reader',still:true,x,z,act,phase:trand()*6.3,hands:hands.map(k=>[k,...parts[k].slice(0,6)])}
  crowd.add(mesh)
 })
 if(teacherRooms.has(i)){
  const want=i===42?2:1
  for(let n=0,tries=0;n<want&&tries<122;tries++){
   const last=tries>=120,front=tries<60,x=last?0:front?(classroom&&n===0&&tries<20?(trand()*2-1)*1.4:(trand()*2-1)*(w-1.1)):(trand()*2-1)*(w-1.1),z=last?(tries===120?-5.6:6.3):front?-6.9+trand()*2.4:-1.5+trand()*7.5
   if(!last&&!classroom&&i!==13&&Math.abs(x)<2.35)continue
   if(Math.hypot(x-star.position.x,z-star.position.z)<2.3||Math.hypot(x-p.x,z-p.z)<2.1)continue
   if(!last&&z>5.2&&Math.abs(x)<2.6)continue
   if((flights[i]||[]).some(([g])=>Math.abs(g-x)<2.7))continue
   if(!free(x,z)||crowdSpots.some(([u,v])=>Math.hypot(x-u,z-v)<2.3))continue
   const mesh=npcMesh(teacherModel(trand,gownRooms.has(i))),turn=Math.atan2(x,z-3)
   mesh.position.set(x*space,0,z*space);mesh.rotation.y=turn
   mesh.userData={kind:'teacher',silent:true,x,z,turn,home:turn,phase:trand()*6.3}
   crowd.add(mesh);crowdSpots.push([x,z,.55]);n++
  }
 }
 for(let n=0,tries=0;n<count&&tries<160;tries++){
  const x=(rand()*2-1)*xMax,z=classroom?(rand()<.6?-6.9+rand()*1.6:6.8+rand()*.8):zLo+rand()*(zHi-zLo)
  if(Math.abs(x)<(narrow?1.9:2.35))continue
  if(i===5&&x>0)continue
  if(Math.hypot(x-star.position.x,z-star.position.z)<2.3||Math.hypot(x-p.x,z-p.z)<2.1)continue
  if(gates.some(g=>Math.abs(g-x)<2.7)&&(!hall||z<3.2||(rear[i]||[]).some(([r])=>Math.abs(r-x)<2.7)))continue
  if(!hall&&z>5.2&&Math.abs(x)<2.6)continue
  if(!free(x,z)||crowdSpots.some(([u,v])=>Math.hypot(x-u,z-v)<2.3))continue
  const kind=i===0?['deer','fox','student','rabbit','owl','rabbit','student','deer','student'][n]:rand()<(hall?.18:.25)?['fox','owl','rabbit'][Math.floor(rand()*3)]:'student'
  const mesh=npcModel(kind,rand),turn=Math.atan2(x,z-3)+(rand()-.5)*.8
  mesh.position.set(x*space,0,z*space);mesh.rotation.y=turn
  mesh.userData={kind,x,z,turn,home:turn,phase:rand()*6.3,trait:Math.floor(rand()*5),heard:new Set(),first:rand()<.5}
  crowd.add(mesh);crowdSpots.push([x,z,kind==='student'||kind==='deer'?.55:.42]);n++
 }
}
function npcFree(a,b){return crowdSpots.every(([u,v,r])=>{const d=Math.hypot(a-u,b-v);return d>r||d>=Math.hypot(p.x-u,p.z-v)})}
function crowdTick(now,dt){
 let near=null,best=1.95
 for(const m of crowd.children){
  const u=m.userData
  if(u.hands){
   u.hands.forEach(([k,x,y,z,a,b,c],j)=>{
    const t=now*.001+u.phase+j*1.7
    npcO.position.set(x+(u.act==='write'?.04*Math.sin(t*3):0),y+(u.act==='type'?.03*Math.max(0,Math.sin(t*14)):0),z);npcO.scale.set(a,b,c);npcO.updateMatrix();m.setMatrixAt(k,npcO.matrix)})
   m.instanceMatrix.needsUpdate=true
  }
  if(u.still)continue
  const d=Math.hypot(p.x-u.x,p.z-u.z),k=u.kind
  const want=d<3.2?Math.atan2(-(p.x-u.x),-(p.z-u.z)):u.home+.35*Math.sin(now*.0004+u.phase)
  let diff=Math.atan2(Math.sin(want-u.turn),Math.cos(want-u.turn));u.turn+=diff*Math.min(1,dt*3.5);m.rotation.y=u.turn
  const talk=crowdTalk&&crowdTalk.mesh===m
  m.position.y=k==='rabbit'?Math.max(0,Math.sin(now*.006+u.phase))*.16:k==='owl'?0:(talk?.05*Math.abs(Math.sin(now*.01)):.03*Math.sin(now*.002+u.phase))
  m.rotation.z=k==='student'||k==='teacher'?.03*Math.sin(now*.0015+u.phase):0
  if(!u.silent&&d<best){best=d;near=m}
 }
 if(near!==crowdTalk?.mesh){
  dropBubble()
  if(near){const u=near.userData,text=npcPick(u)
   crowdTalk={mesh:near,bubble:npcBubble(kinds[u.kind].name,text)}}
 }
 if(crowdTalk)placeBubble(crowdTalk.mesh.userData)
}
