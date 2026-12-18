#!/usr/bin/env python3
import argparse
from pathlib import Path
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from threading import Thread
from playwright.sync_api import sync_playwright,expect
p=argparse.ArgumentParser();p.add_argument('--chromium');a=p.parse_args()
ROOT=Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*_):pass
with ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=ROOT)) as server,sync_playwright() as pw:
 Thread(target=server.serve_forever,daemon=True).start()
 base=f'http://127.0.0.1:{server.server_port}/';b=pw.chromium.launch(executable_path=a.chromium)
 for width in [375,1280]:
  page=b.new_page(viewport={'width':width,'height':800})
  page.route('**/*',lambda r:r.continue_() if r.request.url.startswith(base) else r.abort())
  page.goto(base+'?view=dashboard&lang=zh-CN#wikienh',wait_until='domcontentloaded')
  expect(page.locator('#wxLine [data-verified-event=jung-kook-seven]')).to_contain_text('个人单曲发行')
  expect(page.locator('#wxLine a[href$="/14227"]')).to_have_count(1)
  assert page.locator('#wxDis button').count()==0
  for id,name,event,date in [('day6','DAY6','day6-the-day','2015-09-07'),('nmixx','NMIXX','nmixx-ad-mare','2022-02-22'),('a2o-lite','A2O LITE','a2o-lite-neon','2026-10-13')]:
   page.locator(f'#wxChips button[data-chronology-id="{id}"]').dispatch_event('click')
   loc=page.locator('#wxLine [data-verified-event="'+event+'"]')
   expect(loc).to_contain_text(date)
   source=loc.locator('a').get_attribute('href')
   same=page.evaluate('([n,k])=>{const d=new DOMParser().parseFromString(window.__wiki.artistView(n),"text/html");return d.querySelector("[data-verified-event="+k+"] a")?.href}',[name,event])
   assert same==source,(id,same,source)
  assert page.evaluate("KPVerifiedChronology.get('A2O')===null")
  print("PASS",width,"matching public source URLs for timeline and artist drawer; typed solo release and collaboration",flush=True)
  page.close()
 b.close()
