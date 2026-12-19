#!/usr/bin/env python3
"""Check the existing layout, actual date, news and exact source rows."""
import argparse,json,re
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
ROOT=Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*_):pass
p=argparse.ArgumentParser();p.add_argument("--chromium");a=p.parse_args()
with ThreadingHTTPServer(("127.0.0.1",0),partial(Quiet,directory=ROOT)) as server,sync_playwright() as pw:
 Thread(target=server.serve_forever,daemon=True).start()
 base=f"http://127.0.0.1:{server.server_port}/"
 browser=pw.chromium.launch(executable_path=a.chromium)
 for width in (320,1280):
  context=browser.new_context(viewport={"width":width,"height":860})
  page=context.new_page()
  page.route("**/*",lambda r:r.continue_() if urlparse(r.request.url).netloc==urlparse(base).netloc else r.abort())
  errors=[]
  page.on("pageerror",lambda e:errors.append(e.stack))
  page.goto(base,wait_until="domcontentloaded")
  expect(page).to_have_url(base)
  expect(page.locator("html")).to_have_attribute("data-report-date","2026-12-18")
  expect(page.locator(".kp-version-strip").first).to_contain_text("2026-12-18")
  expect(page.locator("#tabbar button")).to_have_count(7)
  expect(page.locator("#chg [data-snapshot-platform]")).to_have_count(5)
  assert page.evaluate("""() => {const changes=S.tabs.flatMap(t=>t.rows.filter(r=>r.snapStatus==='new'));return changes.length===8 && S.tabs.find(t=>t.id==='vibe').rows.every(r=>!r.snapStatus);}""")
  expect(page.locator("#chg [data-snapshot-platform=melon] .kp-move-list").filter(has_text="掉出快照")).to_have_count(1)
  expect(page.locator("#tabbar button").filter(has_text="VIBE")).to_have_count(1)
  expect(page.locator("#news article.news")).to_have_count(15)
  expect(page.locator("[data-news-insight-total]")).to_have_text("15")
  expect(page.locator("[data-insight-bucket=legal] b")).to_have_text("2")
  expect(page.locator("[data-insight-bucket=official] b")).to_have_text("12")
  expect(page.locator("[data-insight-bucket=reported] b")).to_have_text("3")
  expect(page.locator("#news .nttl").filter(has_text="Blinded By Yellow")).to_have_count(1)
  expect(page.locator("#news .nttl").filter(has_text="DAYBREAK")).to_have_count(1)
  expect(page.locator("#news article a[href*=newsen]")).to_have_count(2)
  expect(page.locator("#news article a[href$='41958']")).to_have_count(1)
  expect(page.locator("#news article a[href*=ibtimes]")).to_have_count(1)
  expect(page.locator('#kpiGrid [data-kb="Spotify KR"] .big')).to_have_text("—")
  expect(page.locator('#kpiGrid [data-kb="Apple Music KR"] .tt')).to_have_text("Love Options")
  expect(page.locator("#circle .src").first).to_contain_text("12/06–12/12")
  disclosure=page.locator('#circle details.kp-circle-fold')
  summary=disclosure.locator('summary')
  expect(disclosure).not_to_have_attribute('open','')
  expect(page.locator('#circBars')).to_be_hidden()
  expect(page.locator('#circGl')).to_be_hidden()
  before=page.locator('#circle .cbar .lab').all_text_contents()
  assert len(before)>0
  summary.press('Enter')
  expect(disclosure).to_have_attribute('open','')
  expect(page.locator('#circBars')).to_be_visible()
  expect(page.locator('#circGl')).to_be_visible()
  assert page.locator('#circle .cbar .lab').all_text_contents()==before
  summary.press('Space')
  expect(disclosure).not_to_have_attribute('open','')
  expect(page.locator('#circBars')).to_be_hidden()

  expect(page.locator('#official-evidence a[href="#news"]')).to_have_count(1)
  assert page.evaluate("""() => {
    const b=S.tabs.find(x=>x.id==='melon');return S.date==='2026-12-18'&&b.rows.length===100&&b.rows[0].artist==='머무르'&&b.rows[0].rank===1&&
      S.tabs.find(x=>x.id==='spotify_kr').rows.length===0&&S.yt.length===0&&
      NEWSIDX.every(x=>!x.tm.includes('12-17')) &&
      [...document.querySelectorAll('main section[id]')].some(x=>x.id==='focus');
  }"""),errors
  classic=[x for x in re.findall(r'<section id="([^"]+)"',(ROOT/'daily/2026-12-17.html').read_text()) if x not in ('specialHome','mySchedule')]
  actual=page.locator("main section[id]").evaluate_all("s=>s.map(x=>x.id)")
  subset=[x for x in actual if x in classic]
  assert subset==[x for x in classic if x in actual],(classic,subset)
  assert not page.locator(".newsgrid").text_content().find("Stray Kids")>=0
  expect(page.locator("html")).to_have_attribute("lang","zh-CN")
  page.locator("#kp-edition-language").evaluate("(e)=>{e.value='zh-TW';e.dispatchEvent(new Event('change',{bubbles:true}));}")
  expect(page.locator("#boards .head h2")).to_contain_text("各榜完整排名")
  expect(page.locator("#news .head h2")).to_contain_text("新聞")
  expect(page.locator("#gfloat .grow").first).to_contain_text("玻璃效果")
  expect(page.locator("#official-evidence h2")).to_have_text("官方榜單查核")
  expect(page.locator("#news article p").first).to_contain_text("下午 2 點")
  expect(page.locator("#lib .lhead b")).to_have_text("藝人資料庫")
  expect(page.locator("#libf span")).to_have_text("藝人資料庫")
  expect(page.locator("#sfab span")).to_have_text("搜尋")
  expect(page.locator("#fList .frow").filter(has_text="Spotify")).to_contain_text("資料未查證")
  assert page.evaluate("""() => KPTW.ui('男团／女团')==='男團／女團' &&
    KPSearch.score('防弹少年团',['防彈少年團']) === 100 &&
    S.tabs.find(t=>t.id==='melon').rows[0].artist==='머무르' """)
  assert not errors,errors
  page.goto(base+"daily/2026-12-18.html",wait_until="domcontentloaded")
  expect(page.locator("html")).to_have_attribute("data-report-date","2026-12-18")
  expect(page.locator("#tabbar button")).to_have_count(7)
  expect(page.locator("#news article.news")).to_have_count(15)
  expect(page.locator("#news .nttl").filter(has_text="Blinded By Yellow")).to_have_count(1)
  expect(page.locator("#news .nttl").filter(has_text="DAYBREAK")).to_have_count(1)
  expect(page.locator("#news article a[href*=newsen]")).to_have_count(2)
  expect(page.locator("#news article a[href$='41958']")).to_have_count(1)
  expect(page.locator("#news article a[href*=ibtimes]")).to_have_count(1)
  expect(page.locator('#kpiGrid [data-kb="Spotify KR"] .big')).to_have_text("—")
  expect(page.locator('#kpiGrid [data-kb="Apple Music KR"] .tt')).to_have_text("Love Options")
  expect(page.locator("#circle .src").first).to_contain_text("12/06–12/12")
  disclosure=page.locator('#circle details.kp-circle-fold')
  summary=disclosure.locator('summary')
  expect(disclosure).not_to_have_attribute('open','')
  expect(page.locator('#circBars')).to_be_hidden()
  expect(page.locator('#circGl')).to_be_hidden()
  before=page.locator('#circle .cbar .lab').all_text_contents()
  assert len(before)>0
  summary.press('Enter')
  expect(disclosure).to_have_attribute('open','')
  expect(page.locator('#circBars')).to_be_visible()
  expect(page.locator('#circGl')).to_be_visible()
  assert page.locator('#circle .cbar .lab').all_text_contents()==before
  summary.press('Space')
  expect(disclosure).not_to_have_attribute('open','')
  expect(page.locator('#circBars')).to_be_hidden()

  expect(page.locator('#official-evidence a[href="#news"]')).to_have_count(1)
  expect(page.locator("html")).to_have_attribute("lang","zh-TW")
  page.goto(base+"hub.html",wait_until="domcontentloaded")
  page.locator("#daily-language").select_option("en")
  expect(page.locator("#open")).to_have_attribute("href","daily/2026-12-18.html?lang=en")
  # A different URL's explicitly selected display language must not overwrite saved settings.
  foreign=page.context.new_page()
  foreign.goto(base+"daily/2026-12-17.html?lang=ko",wait_until="domcontentloaded")
  expect(foreign.locator("html")).to_have_attribute("lang","ko")
  assert foreign.evaluate("localStorage.getItem('kpulse.ui-language.v1')")=="en"
  expect(page.locator("#open")).to_have_attribute("href","daily/2026-12-18.html?lang=en")
  if foreign.locator("#gfloat").evaluate("e=>e.classList.contains('fold')"):
   foreign.locator("#gtog").dispatch_event("click")
  expect(foreign.locator("#kp-settings-language")).to_be_visible()
  expect(foreign.locator("#kp-settings-language")).to_have_value("ko")
  foreign.locator("#kp-settings-language").select_option("en")
  expect(foreign.locator("#kp-edition-language")).to_have_value("en")
  expect(foreign).to_have_url(re.compile(r"2026-12-17\.html\?lang=en"))
  foreign.goto(base+"daily/2026-12-16.html?lang=zh-TW",wait_until="domcontentloaded")
  if foreign.locator("#gfloat").evaluate("e=>e.classList.contains('fold')"):
   foreign.locator("#gtog").dispatch_event("click")
  expect(foreign.locator("#kp-settings-language")).to_be_visible()
  expect(foreign.locator("#kp-settings-language")).to_have_value("zh-TW")
  foreign.close()
  with page.expect_popup() as popup:
   page.locator("#open").click()
  new=popup.value
  new.wait_for_load_state("domcontentloaded")
  expect(new.locator("html")).to_have_attribute("lang","en")
  expect(new.locator("#boards .head h2")).to_contain_text("Complete chart rankings")
  expect(new.locator("#official-evidence h2")).to_have_text("Verified chart evidence")
  expect(new.locator("#kp-ni-topics")).to_have_text("Story topics")
  expect(new.locator("#newsenh")).to_contain_text("no verified comment sample")
  expect(new.locator("#newsenh .kp-ni-legal a").first).to_have_attribute("href","#kp-news-13")
  expect(new.locator("#news article p").first).to_contain_text("holiday version")
  expect(new.locator("#quality")).to_contain_text("Genre")
  expect(new.locator("#focus th").first).to_have_text("Platform")
  expect(new.locator("#gfloat .grow").first).to_contain_text("Glass effects")
  expect(new.locator("html")).to_have_attribute("data-report-date","2026-12-18")
  if new.locator("#gfloat").evaluate("e=>e.classList.contains('fold')"):
   new.locator("#gtog").dispatch_event("click")
  expect(new.locator("#kp-settings-language")).to_be_visible()
  new.locator("#kp-settings-language").select_option("ko")
  expect(new.locator("#kp-edition-language")).to_have_value("ko")
  expect(new.locator("#boards .head h2")).to_contain_text("차트별 전체 순위")
  expect(new.locator("html")).to_have_attribute("lang","ko")
  expect(new.locator("#official-evidence h2")).to_have_text("공식 차트 검증")
  expect(new.locator("#kp-ni-topics")).to_have_text("뉴스 주제")
  expect(new.locator("#news article p").first).to_contain_text("홀리데이 버전 발매")
  expect(new.locator("#quality")).to_contain_text("장르")
  expect(new.locator("#focus th").first).to_have_text("플랫폼")
  expect(new.locator("#libf span")).to_have_text("아티스트 자료실")
  expect(new.locator("#sfab span")).to_have_text("검색")
  expect(new.locator("#fList .frow").filter(has_text="Spotify")).to_contain_text("데이터 미확인")
  expect(new.locator("#gfloat .grow").first).to_contain_text("글래스 효과")
  new.reload(wait_until="domcontentloaded")
  expect(new.locator("html")).to_have_attribute("lang","ko")
  assert new.evaluate("S.tabs[0].rows[0].artist")=='머무르'
  new.close()
  print("PASS",width,"original layout, same date in a new window, and language carried through")
  context.close()
 browser.close()
