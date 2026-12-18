#!/usr/bin/env python3
import argparse, json, re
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
  pg.goto(url+'?view=dashboard&member=ive-jangwonyoung&lang=zh-CN',wait_until='domcontentloaded')
  heading=pg.locator('#dpane.on h1[data-member-id=ive-jangwonyoung]')
  expect(heading).to_have_text('张员瑛',timeout=14000)
  expect(pg.locator('#dpBody')).to_contain_text('2004-08-31')
  raw=pg.evaluate("S.tabs[0].rows[0].artist")
  for l,name,label in [('zh-TW','張員瑛','我的追蹤'),('zh-HK','JANGWONYOUNG','我關注的藝人'),('zh-MO','JANGWONYOUNG','我關注的藝人'),('en','JANGWONYOUNG','Following'),('ko','장원영','팔로우한 아티스트'),('zh-CN','张员瑛','我的关注')]:
   pg.locator('#kp-edition-language').evaluate("(e,x)=>{e.value=x;e.dispatchEvent(new Event('change',{bubbles:true}));}",l)
   expect(pg.locator('html')).to_have_attribute('data-kp-interface-language',l)
   expect(heading).to_have_text(name)
   expect(pg.locator('[data-kp-ui-key="mine.title"]')).to_have_text(label)
   expect(pg.locator('#dpBody')).to_contain_text('2004-08-31')
   if l in ('zh-TW','zh-HK','zh-MO'):
    expect(pg.locator('[data-kp-regional-credit]')).to_contain_text('台灣發行頁：張員瑛')
    expect(pg.locator('[data-kp-regional-credit]')).to_contain_text('澳門站場館：JANGWONYOUNG')
   assert pg.evaluate("S.tabs[0].rows[0].artist")==raw
   if l in ('en','ko'):
    for x in pg.locator('[data-kp-ui-key]').all_text_contents():
     assert not re.search('[\u4e00-\u9fff]',x),(l,x)
  print('PASS',w,'four locale packs, regional wording, one member ID and original chart credit',flush=True)
  pg.close()
 browser.close()
