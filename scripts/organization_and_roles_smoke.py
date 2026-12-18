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
  expect(p.locator('.profile h1')).to_have_text('HAEWON')
  expect(p.locator('dd').filter(has_text="维基百科记载")).to_contain_text("队长")
  expect(p.locator('dd a[href*=wikipedia]')).to_have_count(1)
  p.goto(base+'artists/member.html?id=enhypen-jungwon&lang=en',wait_until='domcontentloaded')
  expect(p.locator(".profile h1")).to_have_text('JUNGWON')
  expect(p.locator('dd').filter(has_text='Artist interview')).to_contain_text('Leader')
  def facts():
   return p.locator(".profile").evaluate("""e=>{
    const row=k=>e.querySelector('dd[data-fact='+k+']');
    return [e.dataset.memberId,e.dataset.groupId,...['stage','native','birthday','publisher'].map(k=>row(k)?.textContent),
     row('group')?.querySelector('a')?.hash, row('position')?.querySelector('[data-role-kind]')?.dataset.roleKind,
     row('position')?.querySelector('a')?.getAttribute('href')];
   }""")
  master=facts()
  assert master[0:2]==['enhypen-jungwon','enhypen'] and master[4]=='2004-02-09'
  for locale in ('zh-CN','zh-TW','ko','en'):
   p.goto(base+'artists/member.html?id=enhypen-jungwon&lang='+locale,wait_until='domcontentloaded')
   expect(p.locator('.profile h1')).to_have_text('JUNGWON')
   assert facts()==master,(locale,facts(),master)
  p.goto(base+'artists/member.html?id=nmixx-lily&lang=zh-CN',wait_until='domcontentloaded')
  expect(p.locator('dd').filter(has_text='不等于没有分工')).to_have_count(1)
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
