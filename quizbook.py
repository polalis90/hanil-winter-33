from pathlib import Path
import ast,json
from openpyxl import Workbook,load_workbook
from openpyxl.styles import Font,Alignment,PatternFill
from openpyxl.utils import get_column_letter
names=ast.literal_eval(Path('src/game.js').read_text().split('const names=')[1].split(',blue=')[0].replace('null','None'))
qs=json.loads(Path('src/quiz.json').read_text())
wb=Workbook();wb.remove(wb.active)
for title,desc,bank in [('파란 수정','장소별 3문제 중 1문제에 정답을 내면 도장 1개를 받습니다. 남은 문제는 수첩에서 풀 수 있습니다.',qs[8:32]),('일반 퀴즈','금빛 별빛 33개 중 아래 8곳에서 일반 퀴즈가 열립니다.',qs[:8]),('트렌드 문제','쉬운 트렌드 문제입니다. 장소마다 2문제씩 추가되며 처음에는 이 문제가 먼저 나옵니다. 문제 창의 다른 문제로 바꾸기 버튼으로 기존 문제와 바꿀 수 있습니다.',qs[32:])]:
 ws=wb.create_sheet(title);ws.sheet_view.showGridLines=False;ws.freeze_panes='C4'
 ws.append(['제33회 한일 늘푸름제    /    '+title+'    ·    교사용 문답표    /    4차 개정(쉬운 문제)'])
 ws.append([desc+'  게임에서는 보기 순서를 섞습니다.'])
 ws.append(['번호','장소','문제','정답','힌트','해설','오답 보기'])
 for n,q in enumerate(bank,1):
  ws.append([n,names[q['room']],q['question'],q['answer'],q['hint'],q['explanation'],'\n'.join(q['wrong'])])
  for x in 'DG':ws[f'{x}{n+3}'].data_type='s'
 for j,w in enumerate([9,24,49,30,35,46,39],1): ws.column_dimensions[get_column_letter(j)].width=w
 for row in ws.rows:
  n=row[0].row;ws.row_dimensions[n].height=32 if n<=3 else 106
  for cell in row:
   c=cell.column
   cell.alignment=Alignment(wrap_text=True,vertical='center',horizontal='center' if c==1 and n>2 else 'left',indent=1)
   cell.font=Font(name='맑은 고딕',size=14 if n==1 else 11,bold=n<=3 or c==4,color='FFF2CE' if n in (1,3) else '154134')
   cell.fill=PatternFill('solid',fgColor=('184964' if title=='파란 수정' else '7A3E6B' if title=='트렌드 문제' else '113F37') if n in (1,3) else 'FFEDBB' if c==4 else 'E3F1EA' if n%2==0 else 'F6FAF8')
 for n in [1,2]:ws.merge_cells(start_row=n,start_column=1,end_row=n,end_column=7)
 ws.auto_filter.ref=f'A3:G{len(bank)+3}';ws.print_title_rows='1:3';ws.page_setup.orientation='landscape';ws.sheet_properties.pageSetUpPr.fitToPage=True;ws.page_setup.fitToWidth=1;ws.page_setup.fitToHeight=3 if len(bank)>8 else 1
f='Hanil33-Phase3-Quiz.xlsx';wb.save(f)
for ws,bank in zip(load_workbook(f,data_only=True),[qs[8:32],qs[:8],qs[32:]]):
 assert [r[2:] for r in ws.iter_rows(min_row=4,values_only=True)]==[(q['question'],q['answer'],q['hint'],q['explanation'],'\n'.join(q['wrong'])) for q in bank]
