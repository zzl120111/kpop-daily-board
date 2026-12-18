import re
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from threading import Thread
from functools import partial
from playwright.sync_api import sync_playwright,expect
from pathlib import Path
import argparse
p=argparse.ArgumentParser();p.add_argument('--chromium');a=p.parse_args()
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*_):pass
with ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=Path(__file__).resolve().parents[1])) as h,sync_playwright() as pw:
 Thread(target=h.serve_forever,daemon=True).start(); base='http://127.0.0.1:'+str(h.server_port)+'/'
 b=pw.chromium.launch(executable_path=a.chromium)
 for width in [375,1280]:
  p=b.new_page(viewport={'width':width,'height':800})
  p.route('**/*',lambda q:q.continue_() if q.request.url.startswith(base) else q.abort())
  p.goto(base+'artists/organizations.html?lang=zh-CN#sourcemusic',wait_until='domcontentloaded')
  expect(p.locator(".cards details")).to_have_count(12)
  expect(p.locator("#sourcemusic")).to_have_attribute("open","")
  expect(p.locator("#sourcemusic a[href*=sourcemusic]")).to_be_visible()
  p.locator('#org-q').fill('BABYMONSTER');expect(p.locator('#yg')).to_be_visible()
  assert p.locator('#yg a[href*="artist-babymonster"]').count()==1
  p.goto(base+'artists/member.html?id=nmixx-haewon&lang=zh-CN',wait_until='domcontentloaded')
  expect(p).to_have_url(re.compile(r"[?]view=dashboard&member=nmixx-haewon&lang=zh-CN"))
  expect(p.locator('#dpane.on .wtitle[data-member-id="nmixx-haewon"]')).to_have_text('HAEWON',timeout=12000)
  expect(p.locator('#dpBody a[href*=wikipedia]')).to_have_count(1)
  expect(p.locator('#dpBody')).to_contain_text('维基百科记载')
  assert p.locator('#dpBody a[href*="member.html"]').count()==0
  for loc in ('zh-CN','zh-TW','ko','en'):
   p.goto(base+'?view=dashboard&member=enhypen-jungwon&lang='+loc,wait_until='domcontentloaded')
   expect(p.locator('#dpane.on h1[data-member-id="enhypen-jungwon"]')).to_have_text('JUNGWON',timeout=12000)
   expect(p.locator('#dpBody')).to_contain_text('2004-02-09')
   expect(p.locator("#dpBody a[href*='459']")).to_have_count(1)
   expect(p.locator('html')).to_have_attribute('lang',loc)
  p.goto(base+'?view=dashboard&member=nmixx-lily&lang=zh-CN',wait_until='domcontentloaded')
  expect(p.locator('#dpane.on .wtitle')).to_have_text('LILY',timeout=12000)
  expect(p.locator('#dpBody')).to_contain_text('不等于没有分工')
  assert p.locator("nav a[href*='member.html']").count()==0
  p.goto(base+'artists/',wait_until='domcontentloaded')
  expect(p.locator('a[href*="member=nmixx-haewon"]').first).to_have_count(1)
  expect(p.locator('a[href*="member.html"]')).to_have_count(0)
  p.goto(base+'artists/member.html?id=does-not-exist&lang=zh-TW',wait_until='domcontentloaded')
  expect(p).to_have_url(re.compile(r"/artists/[?]lang=zh-TW$"))
  expect(p.locator('h1').first).to_contain_text('藝人')
  p.goto(base+'?lang=en#news',wait_until='domcontentloaded')
  expect(p.locator('#news .nttl').nth(13)).to_have_text('ADOR updates NewJeans-related legal proceedings')
  expect(p.locator('#news .nttl').first).to_have_text('ILLIT releases “Pop (Holiday Ver.)”')
  expect(p.locator('#news .nttl')).to_have_count(15)
  p.locator('#kp-edition-language').evaluate("(e)=>{e.value='ko';e.dispatchEvent(new Event('change',{bubbles:true}));}")
  expect(p.locator('#news .nttl').nth(13)).to_have_text('ADOR, NewJeans 관련 권익 보호 조치 진행 상황 공개')
  p.locator('#kp-edition-language').evaluate("(e)=>{e.value='zh-TW';e.dispatchEvent(new Event('change',{bubbles:true}));}")
  expect(p.locator('#news .nttl').nth(13)).to_have_text('ADOR 說明 NewJeans 相關維權進度')
  assert p.evaluate("KPRoleEvidence.get('nmixx-haewon').kind")== 'encyclopedia'
  expect(p.locator('html')).to_have_attribute('data-report-date','2026-12-18')
  print('PASS',width,'company directory hash and artist links, sourced/unknown member roles, and publishing all selected headline languages',flush=True)
  p.close()
