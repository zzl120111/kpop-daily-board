#!/usr/bin/env python3
import argparse,json,re
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
ROOT=Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*_): pass
p=argparse.ArgumentParser()
p.add_argument("--chromium")
a=p.parse_args()
with ThreadingHTTPServer(("127.0.0.1",0),partial(Quiet,directory=ROOT)) as s,sync_playwright() as w:
 Thread(target=s.serve_forever,daemon=True).start()
 origin=f"http://127.0.0.1:{s.server_port}"
 browser=w.chromium.launch(executable_path=a.chromium)
 for width in (320,1280):
  page=browser.new_page(viewport={"width":width,"height":840})
  page.route("**/*",lambda r:r.continue_() if urlparse(r.request.url).netloc==urlparse(origin).netloc else r.abort())
  errors=[]
  page.on("pageerror",lambda e:errors.append(str(e)))
  page.goto(origin+"/",wait_until="domcontentloaded")
  active=json.loads((ROOT/"latest-daily.json").read_text())
  expect(page).to_have_url(origin+"/"+active["path"])
  if active["date"]!="2026-12-18":page.goto(origin+"/daily/2026-12-18.html")
  page.goto(origin+"/#portal",wait_until="domcontentloaded")
  expect(page).to_have_url(origin+"/"+active["path"])
  expect(page.get_by_role("dialog",name="更新日志")).to_be_visible()
  page.get_by_role("button",name="知道了").click()
  for lang,heading,search,result in [("zh-TW","12 月 18 日 · 日報","查歌名／藝人","找到"),("en","December 18 · Daily report","Search songs or artists","Found"),("ko","12월 18일 · 일보","곡명 또는 아티스트 검색","검색 결과"),("zh-CN","12 月 18 日 · 日报","查歌名／艺人","命中")]:
   page.locator("#daily-language").select_option(lang)
   expect(page.get_by_role("heading",name=heading,exact=True)).to_be_visible()
   expect(page.get_by_label(search)).to_be_visible()
   page.locator("#track-search").fill("방탄소년단")
   expect(page.locator("#matches")).to_have_text(re.compile(re.escape(result)+r" [1-9]\d*"))
   page.locator("#track-search").fill("防彈少年團")
   expect(page.locator("#matches")).to_have_text(re.compile(re.escape(result)+r" [1-9]\d*"))
   page.locator("#track-search").fill("BTS")
   expect(page.locator("#matches")).to_have_text(re.compile(re.escape(result)+r" [1-9]\d*"))
   assert page.evaluate("document.documentElement.scrollWidth===innerWidth")
  page.locator("#daily-logo").count()
  page.locator(".daily-logo").click()
  expect(page).to_have_url(re.compile("/hub.html"))
  page.locator('[data-d="2026-12-17"]').click()
  expect(page.locator("#fr")).to_have_attribute("src","daily/2026-12-17.html")
  page.goto(origin+"/?view=dashboard")
  assert page.evaluate("""() => {
   const A=KPArtistLabels;
   const text='開場原文。 演藝經歷: 首作《寶兒》。\\n主要作品：名稱照舊。 獲獎紀錄：年度獎。';
   const rows=A.sections(text);
   const fields=A.fields({'藝名':'源原文','藝人名稱':'保留','所屬團體':'團名不改','经纪公司':'ABC','經紀公司':'DEF'});
   return rows.length===4 && rows[1].label==='演艺经历' && rows[1].body.includes('《寶兒》') &&
     rows[3].label==='获奖记录' && fields['艺名']==='源原文' && fields['所属组合']==='團名不改' &&
     fields['经纪公司']==='ABC'&&KPSearch.score('防彈少年團',['防弹少年团'])===100&&A.type('限定女團')==='限定女团';
  }"""),errors
  # Simulate a new publication while deliberately reading a previous date.
  flag={"new":False}
  def pointer(r):
   date="2026-12-19" if flag["new"] else "2026-12-18"
   return r.fulfill(json={"schema":"kpulse-latest-daily.v1","date":date,"path":"daily/"+date+".html","status":"formal"})
  page.route("**/latest-daily.json",pointer)
  page.route("**/daily/2026-12-19.html",lambda r:r.fulfill(status=200,content_type="text/html",body="<title>Next edition fixture</title>"))
  with page.expect_response("**/latest-daily.json"):
   page.goto(origin+"/daily/2026-12-17.html",wait_until="domcontentloaded")
  expect(page).to_have_url(origin+"/daily/2026-12-17.html")
  page.wait_for_timeout(120)
  flag["new"]=True
  page.evaluate("window.dispatchEvent(new Event('focus'))")
  expect(page).to_have_url(origin+"/daily/2026-12-19.html")
  assert not errors,errors
  print("PASS",width,"latest entry, stable old editions, new publication jump, languages and normalized labels")
  page.close()
 # Fallback must work on slow or script-blocked clients as well.
 plain=browser.new_page(java_script_enabled=False)
 plain.goto(origin+"/",wait_until="domcontentloaded")
 dest=json.loads((ROOT/"latest-daily.json").read_text())["path"]
 expect(plain).to_have_url(origin+"/"+dest)
 print("PASS: plain HTML entry redirect without JavaScript")
 plain.close()
 browser.close()
