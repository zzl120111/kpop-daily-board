import argparse, json
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright,expect
p=argparse.ArgumentParser();p.add_argument('--chromium');a=p.parse_args()
ROOT=Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*_):pass
with ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=ROOT)) as server,sync_playwright() as pw:
 Thread(target=server.serve_forever,daemon=True).start()
 url=f'http://127.0.0.1:{server.server_port}/';browser=pw.chromium.launch(executable_path=a.chromium)
 for w in [375,1280]:
  pg=browser.new_page(viewport={'width':w,'height':800})
  pg.route('**/*',lambda r:r.continue_() if r.request.url.startswith(url) else r.abort())
  pg.goto(url+ '?lang=zh-CN#chg',wait_until='domcontentloaded')
  expect(pg.locator('#chg [data-snapshot-platform]')).to_have_count(5)
  expect(pg.locator('#chg [data-snapshot-platform=melon] .kp-move-list').filter(has_text='掉出快照')).to_have_count(1)
  lost=pg.locator('#chg [data-snapshot-platform=melon] details').filter(has_text='掉出快照')
  lost.locator('summary').dispatch_event('click')
  expect(lost).to_have_attribute('open','')
  expect(lost.locator('tr')).to_have_count(5)
  pg.locator('#bsortbar [data-bs=new]').dispatch_event('click')
  expect(pg.locator('#boardBox [data-kp-snap=new]')).to_have_count(4)
  pg.locator('#bsortbar [data-bs=up]').dispatch_event('click')
  first=[int(x.lstrip('▲+')) for x in pg.locator('#boardBox [data-kp-snap=up]').all_text_contents()]
  assert first and first==sorted(first,reverse=True)
  pg.locator('#tabbar button').filter(has_text='VIBE').dispatch_event('click')
  expect(pg.locator('#bsortbar [data-bs=up]')).to_be_hidden()
  expect(pg.locator('#boardBox [data-kp-snap]')).to_have_count(0)
  assert pg.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
  print('PASS',w,'same-page entry/exit, rank sorting, unsupported-source absence and responsive bounds')
  pg.close()
 browser.close()
