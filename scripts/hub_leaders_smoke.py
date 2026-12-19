import json
from datetime import date,timedelta
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright
import argparse
parser=argparse.ArgumentParser()
parser.add_argument('--chromium')
args=parser.parse_args()
p=Path(__file__).resolve().parents[1]
base='http://kpop.test/kpop-daily-board/'
current=json.loads((p/'daily/editions.json').read_text())['editions']
future_day=(max(date.fromisoformat(v['date']) for v in current)+timedelta(days=1)).isoformat()
future_json=f'daily/{future_day}.json'
future_html=f'daily/{future_day}.html'
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=args.chromium)
 for mode in ["historical","future","latest-only","offline"]:
  future=mode in ("future","latest-only")
  ctx=b.new_context(viewport={'width':390,'height':844})
  def mock(r):
   rel=urlparse(r.request.url).path.removeprefix('/kpop-daily-board/')
   if mode in ('latest-only','offline') and rel=='daily/editions.json':return r.fulfill(status=503)
   if mode=='offline' and rel=='latest-daily.json':return r.fulfill(status=503)
   if future and rel in ['daily/editions.json','latest-daily.json',future_json]:
    file='daily/2026-12-18.json' if rel==future_json else rel
    d=json.loads((p/file).read_text())
    if 'editions' in d:d['editions'].insert(0,{'date':future_day,'status':'formal'})
    if 'path' in d:d.update(date=future_day,path=future_html)
    if 'report_date' in d:
     d.update(report_date=future_day)
     d['platform_order']=[x['key'] for x in d['platforms']]
     next(x for x in d['platforms'] if x['key']=='melon')['rows'][0]['title']='future contract test'
     d['platforms'].reverse()
     for language,value in [('en','Exact EN period'),('ko','정확한 한국어 집계 기간')]:
      d['localizations'][language]['period_by_platform']={'melon':value}

    return r.fulfill(json=d)
   f=p/rel
   if f.is_file() and rel not in ['daily/2026-12-18.html','daily/2026-12-17.html']:
    return r.fulfill(path=str(f))
   if rel.startswith('daily/') and rel.endswith('.html'):return r.fulfill(body='<p>Daily iframe route stub</p>',content_type='text/html')
   return r.abort()
  ctx.route('**/*',mock)
  g=ctx.new_page()
  errors=[];g.on('pageerror',lambda e:errors.append(str(e)))
  if not future:
   g.goto(base+f'hub.html?d={future_day}&lang=en')
   g.wait_for_selector("#kpi p")
   expected='This edition has not been published yet.' if mode=='historical' else 'We could not confirm whether this edition is available.'
   g.wait_for_function('t=>document.querySelector("#kpi p")?.textContent===t',arg=expected)
   assert f'd={future_day}' in g.url
   assert g.locator('#fr').is_hidden() and g.locator('#open').is_hidden()
   assert not g.locator('.leader-cards .k').count()
   g.locator('#daily-language').select_option('ko')
   assert f'd={future_day}' in g.url and g.locator('#fr').is_hidden()
   g.locator('[data-d="2026-12-18"]').click()
   g.wait_for_function("document.querySelectorAll('.leader-cards .k').length===8")
  g.goto(base+('hub.html?lang=en' if future else 'hub.html?d=2026-12-18&lang=en'))
  g.wait_for_function("document.querySelectorAll('.leader-cards .k').length===8")
  cards=g.locator('.leader-cards .k')
  if future:
   g.wait_for_function("document.querySelector('[data-platform=melon]')?.innerText.includes('future contract test')")
   assert 'Exact EN period' in g.locator('[data-platform=melon]').text_content()
   g.locator('#daily-language').select_option('ko')
   g.wait_for_function("document.querySelector('[data-platform=melon]')?.innerText.includes('정확한 한국어 집계 기간')")
   g.locator('#daily-language').select_option('en')
   g.wait_for_function("document.querySelector('[data-platform=melon]')?.innerText.includes('Exact EN period')")
   assert g.locator('#open').get_attribute('href').endswith(f'/{future_day}.html?lang=en')
   g.goto(base+'hub.html?d=2026-12-18&lang=en')
   g.wait_for_function("document.querySelectorAll('.leader-cards .k').length===8")
  assert g.locator('[data-platform=melon]').text_content().find('꿈꾸던 어른이 되었나요? · 머무르')>=0
  assert '12/17' in g.locator('[data-platform=vibe]').text_content()
  assert 'Week 50 · 12/06–12/12' in g.locator('[data-platform=circle_chart]').text_content()
  assert 'Spotify / YouTube' in g.locator('#leader-scope').text_content()
  assert g.locator('#fr').get_attribute('src')=='daily/2026-12-18.html?lang=en'
  for locale,loc_title in [('zh-CN','榜首速览'),('zh-TW','榜首快覽'),('zh-HK','榜首速覽'),('zh-MO','榜首速覽'),('ko','차트 1위 요약')]:
   g.locator('#daily-language').select_option(locale)
   g.wait_for_function("document.querySelectorAll('.leader-cards .k').length===8")
   assert g.locator('#leader-title').text_content()==loc_title
   assert g.locator('#open').get_attribute('href').endswith('lang='+locale)
   assert g.locator('[data-platform=apple_kr]').text_content().find('Love Options · 베스티')>=0
  g.locator('[data-d="2026-12-17"]').click()
  g.wait_for_selector('.leader-cards .k')
  assert '지난 호 요약' in g.locator('.leader-group h3').text_content()
  assert g.locator('#fr').get_attribute('src')=='daily/2026-12-17.html?lang=ko'
  assert not errors,errors
  print('PASS',mode, 'six locale controls at 390px',flush=True)
  ctx.close()
