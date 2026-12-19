from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from threading import Thread
from playwright.sync_api import sync_playwright,expect
import argparse
from functools import partial
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
parser=argparse.ArgumentParser()
parser.add_argument("--chromium")
args=parser.parse_args()
class H(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
with ThreadingHTTPServer(('127.0.0.1',0),partial(H,directory=ROOT)) as srv, sync_playwright() as p:
 Thread(target=srv.serve_forever,daemon=True).start()
 b=p.chromium.launch(executable_path=args.chromium);u=f'http://127.0.0.1:{srv.server_port}/'
 for width in (320,375,1280):
  q=b.new_page(viewport={'width':width,'height':850})
  q.route('**/*',lambda r:r.continue_() if r.request.url.startswith(u) else r.abort())
  bad=[];q.on('response',lambda r:bad.append(r.url) if r.status==404 and 'woff' in r.url else None)
  for f in ('?view=dashboard&lang=zh-TW','daily/2026-12-18.html?lang=en','daily/2026-12-16.html?lang=ko','hub.html?lang=ko','artists/?lang=zh-TW','artists/calendar.html?lang=ko','artists/organizations.html?lang=en'):
   q.goto(u+f,wait_until='domcontentloaded')
   q.evaluate("() => document.fonts.ready")
   assert q.evaluate("document.documentElement.scrollWidth<=innerWidth"), (width,f,q.evaluate("document.documentElement.scrollWidth"))
   if f.startswith('?') or f.startswith('daily/'):
    button=q.locator('footer .clink').first
    expect(button).to_be_visible()
    st=button.evaluate("e=>{const s=getComputedStyle(e);return [s.appearance,s.borderTopWidth,s.borderRadius,Math.round(e.getBoundingClientRect().height)]}")
    assert st==['none','1px','11px',44],(width,f,st)
    if f.startswith('?'):
     for sel in ('#mcPrev','#mcNext','#sfab','#kpSectionsButton'):
      x=q.locator(sel).first
      assert x.evaluate("e=>parseFloat(getComputedStyle(e).minHeight)>=44"),(width,sel)
   elif f.startswith('hub'):
    expect(q.locator('#edition-bar .chip').first).to_be_visible()
    assert q.locator('#edition-bar .chip').first.evaluate("e=>e.getBoundingClientRect().height>=44")
   elif f.startswith('artists/organizations'):
    assert q.locator('details summary').first.evaluate("e=>e.getBoundingClientRect().height>=44")
   else:
    expect(q.locator('header a.kp-return').first).to_be_visible()
    assert q.locator('header a.kp-return').first.evaluate("e=>e.getBoundingClientRect().height>=44")
  assert not bad,bad
  print('PASS fonts and controls across seven active/historical surfaces',width,flush=True)
