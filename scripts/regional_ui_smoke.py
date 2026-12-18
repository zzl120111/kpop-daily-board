#!/usr/bin/env python3
"""Regression for 18 Dec issue: fixed edition date, real totals, regional copy."""
import argparse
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
 url=f'http://127.0.0.1:{server.server_port}/'
 browser=pw.chromium.launch(executable_path=a.chromium)
 for width in [375,1280]:
  pg=browser.new_page(viewport={'width':width,'height':850},timezone_id="Asia/Taipei")
  error=[];pg.on('pageerror',lambda e:error.append(str(e)))
  pg.route('**/*',lambda r:r.continue_() if r.request.url.startswith(url) else r.abort())
  pg.clock.install(time=__import__('datetime').datetime(2026,12,18,18,1,tzinfo=__import__('datetime').timezone.utc))
  pg.goto(url+'daily/2026-12-18.html?lang=zh-TW',wait_until='domcontentloaded')
  for loc,chart,archive in [('zh-TW','榜單紀錄','留存快照'),('zh-HK','排行榜紀錄','排行榜存檔'),('zh-MO','排行榜紀錄','具體採集時間'),('en','Chart entries','Archived snapshot'),('ko','차트 기록','보관 스냅샷')]:
   pg.locator('#kp-settings-language').evaluate("(e,l)=>{e.value=l;e.dispatchEvent(new Event('change',{bubbles:true}));}",loc)
   expect(pg.locator('html')).to_have_attribute('data-kp-interface-language',loc)
   expect(pg.locator('#pTile a[data-go="#kpi"]')).to_contain_text(chart)
   expect(pg.locator('#pTile a[data-go="#kpi"] .pt-v')).to_have_text('950')
   expect(pg.locator('#pTile a[data-go="#chg"] .pt-v')).to_have_text('↑197 ↓150')
   expect(pg.locator('#stBox')).to_contain_text(archive)
   expect(pg.locator('#specialHome')).to_have_attribute('data-issue-date','2026-12-18')
   expect(pg.locator('#specialHome')).not_to_contain_text('2026-12-19')
   expect(pg.locator('#mcTz')).to_contain_text('2026-12-19')
   if loc.startswith('zh-'):
    expect(pg.locator('#kpRegionalNote a')).to_have_attribute('href','docs/zh-regional-editorial.html')
  assert not error,error
  print('PASS',width,'five locales, same 18 Dec archive, 950 rows, 197 up and 150 down; current calendar is separate',flush=True)
  pg.close()
