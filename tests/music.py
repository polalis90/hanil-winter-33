from playwright.sync_api import sync_playwright
from pathlib import Path
import os
root=Path(__file__).resolve().parents[1]
with sync_playwright() as q:
 b=q.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
 t=b.new_page(viewport={'width':390,'height':780},has_touch=True)
 errors=[]
 t.on('pageerror',lambda e:errors.append(str(e)))
 t.goto((root/os.environ.get('GAME','Hanil33-Play.html')).resolve().as_uri())
 t.set_default_timeout(55000)

 t.on("console",lambda msg:print(msg.text[:165]) if msg.type=="error" else None)
 t.tap('#play')
 t.wait_for_function("!loadingTrack")
 print(t.evaluate("[volume,!!musicSource,audioCtx.state,document.createElement('audio').canPlayType('audio/mpeg')]"))
 assert t.evaluate('musicSource.loop && musicSource.buffer.duration>52')
 t.tap('#guide [data-toggle]');assert t.evaluate('volume===0')
 t.tap('#guide [data-toggle]');assert t.evaluate('volume===32')
 t.tap('#enter');t.tap('#music');assert t.evaluate('volume===0')
 t.tap('#music');t.evaluate("build(stamps[0]);ask()")
 t.wait_for_timeout(450)
 assert t.evaluate('musicGain.gain.value<.1')
 t.tap('#back')
 t.wait_for_timeout(450)
 assert t.evaluate('musicGain.gain.value>.2')
 assert not errors,errors
 print('Music playback and controls passed')
 b.close()
