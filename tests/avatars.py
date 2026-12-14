from playwright.sync_api import sync_playwright
from pathlib import Path
import os
root=Path(__file__).resolve().parents[1]
with sync_playwright() as q:
 b=q.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
 t=b.new_page(viewport={'width':360,'height':740},has_touch=True)
 errors=[]
 t.on('pageerror',lambda e: errors.append(str(e)))
 t.set_default_timeout(35000)
 t.set_content((root/'Hanil33-Play.html').read_text().replace('<html lang=ko>','<html lang=ko data-party="on">'))
 t.evaluate("""const originalFetch=window.fetch;window.fetch=async(url,options)=>url!=="/sync"?originalFetch(url,options):({ok:true,json:async()=>[{id:'abcdefgh1234',state:[0,0,11,0,1,1,1,0,4]}]});void 0""")
 t.tap('#play');assert t.locator('#guide').is_visible()
 t.fill('#partyCode','2244')
 t.screenshot(path='/tmp/guide.png')
 t.tap('#enter')
 t.wait_for_function('pals.size===1')
 assert '2명' in t.inner_text('#partyStatus')
 t.screenshot(path='/tmp/together.png')
 t.evaluate("build(18)")
 assert t.evaluate('space===1.28')
 assert not errors,errors
 print('avatar and guide ok')
 b.close()
