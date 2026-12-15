"""Build both web and offline versions with Python 3.9+ standard library."""
import base64
import json
import shutil
from pathlib import Path
root = Path(__file__).resolve().parent

def image(name):
    data = (root / 'assets' / name).read_bytes()
    return 'data:image/webp;base64,' + base64.b64encode(data).decode('ascii')

def read(name):
    return (root / name).read_text(encoding='utf-8')

def build():
    questions = json.loads(read('src/quiz.json'))
    from collections import Counter
    if Counter(q['room'] for q in questions[:32])!=Counter([3,6,11,17,19,26,30,32]+[75,77,42,49,55,71,72,35]*3) or any(q.get('trend') for q in questions[:32]) or Counter(q['room'] for q in questions[32:])!=Counter([3,6,11,17,19,26,30,32,75,77,42,49,55,71,72,35]*2) or not all(q.get('trend') for q in questions[32:]):
        raise ValueError('퀴즈 배치 오류')
    for q in questions:
        opts=[q['answer'],*q['wrong']]
        if len(opts)!=4 or len(set(opts))!=4 or not all(x.strip() for x in [*opts,q['question'],q['hint'],q['explanation']]):
            raise ValueError(q)
    data = json.dumps(questions, ensure_ascii=False, indent=2).replace('<',r'\u003c')
    js = read('src/game.js').replace('/*@@GLADE@@*/',read('src/glade.js')+'\n'+read('src/festival.js')).replace('/*@@JOURNAL@@*/',read('src/journal.js')).replace('/*@@REWARDS@@*/',read('src/rewards.js')).replace('/*@@MUSIC@@*/',read('src/music.js')).replace('/*@@PARTY@@*/',read('src/party.js')).replace('/*@@CROWD@@*/',read('src/crowd.js')+'\n'+read('src/extras.js')+'\n'+read('src/booths.js')+'\n'+read('src/lawn.js')+'\n'+read('src/annex.js')+'\n'+read('src/stampboard.js'))
    if js.count('/*@@QUIZ@@*/[]') != 1:
        raise ValueError('Missing quiz marker')
    js = js.replace('/*@@QUIZ@@*/[]', data)
    html = read('src/index.template.html').replace('@@GLADE@@',read('src/glade.html')).replace('@@JOURNAL@@',read('src/journal.html')).replace('@@GUIDE@@',read('src/guide.html')).replace('@@POSTER@@', image('poster.webp'))
    html = html.replace('@@THREE@@', read('vendor/three.min.js')).replace('@@GAME@@', js)
    out = root / 'dist'
    out.mkdir(exist_ok=True)
    (out / 'index.html').write_text(html, encoding='utf-8')
    shutil.copyfile(root / 'assets/forest.webp', out / 'forest.webp')
    song = base64.b64encode((root/'assets/forest-theme.mp3').read_bytes()).decode('ascii')
    shutil.copyfile(root/'assets/forest-theme.mp3',out/'forest-theme.mp3')
    offline = html.replace("fetch('forest-theme.mp3')","fetch('data:audio/mpeg;base64,"+song+"')").replace('url(forest.webp)', 'url(' + image('forest.webp') + ')')
    (root / 'Hanil33-Play.html').write_text(offline, encoding='utf-8')
    web=html.replace('<html lang=ko>', '<html lang=ko data-party="on">').replace(read('vendor/three.min.js'), '</script><script src="/three-r160.js"></script><script>').replace(image('poster.webp'),'forest.webp')
    code=read('server/worker.mjs').replace('__SONG__', json.dumps(song)).replace('__PAGE__',json.dumps(web,ensure_ascii=False)).replace('__ENGINE__',json.dumps(read('vendor/three.min.js'),ensure_ascii=False)).replace('__IMAGE__', json.dumps(image('forest.webp').split(',')[1]))
    (root/'worker').mkdir(exist_ok=True)
    (root/'worker/index.js').write_text(code,encoding='utf-8')
    print('Built dist/index.html and Hanil33-Play.html')

if __name__ == '__main__':
    build()
