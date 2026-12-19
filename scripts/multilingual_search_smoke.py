#!/usr/bin/env python3
"""Check local search intent and stable cross-language identities in the formal site."""
import argparse
import re
import json
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright, expect

p=argparse.ArgumentParser()
p.add_argument('--chromium')
a=p.parse_args()
root=Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*_):pass

with ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=root)) as server,sync_playwright() as pw:
    Thread(target=server.serve_forever,daemon=True).start()
    url=f'http://127.0.0.1:{server.server_port}/'
    b=pw.chromium.launch(executable_path=a.chromium)
    for w in (375,1280):
        p=b.new_page(viewport={'width':w,'height':820},has_touch=w<500)
        p.route('**/*',lambda r:r.continue_() if r.request.url.startswith(url) else r.abort())
        errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
        p.goto(url+'?view=dashboard&lang=en',wait_until='domcontentloaded')
        p.locator('#clog .cok').evaluate("e=>e.click()")
        expected_members=json.loads((root/"artists/release.json").read_text())["members"]["count"]
        p.wait_for_function("(n)=>KPMemberFacts?.all?.().length===n && KPDisplayNames?.aliases('ive-jangwonyoung')?.['zh-TW']",arg=expected_members)
        assert p.evaluate("""() => KPSearch.score('防彈少年團',['防弹少年团'])===100 &&
          KPSearch.score('ㅂㅌㅅ',['방탄소년단'])>=40 && KPSearch.score('ㅂㅌ',['방탄소년단'])===0 &&
          KPSearch.score('bloody enhypne',['Bloody Paradise'],['ENHYPEN'])>0 &&
          KPSearch.score('아이블',['아이브'])===24 &&
          KPSearch.intent('防彈少年團的團體資料').text==='防彈少年團' &&
          KPSearch.intent('방탄소년단 프로필').scope==='artist' &&
          KPSearch.intent('label: HYBE').scope==='company' &&
          KPSearch.intent('News').scope===''""")
        p.locator('#sfab').evaluate('e=>e.click()')
        q=p.locator('#sInput')
        rows=p.locator('#sf .srow')
        for lang,name in [('zh-CN','张员瑛'),('zh-TW','張員瑛'),('zh-HK','JANGWONYOUNG'),('zh-MO','JANGWONYOUNG'),('en','JANGWONYOUNG'),('ko','장원영')]:
            p.locator('#kp-settings-language').evaluate("(e,x)=>{e.value=x;e.dispatchEvent(new Event('change',{bubbles:true}))}",lang)
            expect(p.locator('html')).to_have_attribute('lang',lang)
            for text in ('张员瑛','張員瑛','장원영','JANGWONYOUNG'):
                q.fill('member: '+text)
                row=p.locator('#sf [data-member="ive-jangwonyoung"]')
                expect(row).to_have_attribute('data-score','100')
                expect(row.locator('b')).to_have_text(name)
                assert rows.first.get_attribute('data-member')=='ive-jangwonyoung',rows.all_text_contents()
        q.fill('who is BTS')
        expect(rows.first.locator('b')).to_have_text('BTS')
        q.fill('A2O Ltie')
        expect(rows.first.locator('b')).to_contain_text('A2O LITE')
        q.press('Enter')
        expect(p.locator('#sf')).to_have_class(re.compile(r'\bon\b'))
        assert p.locator('#dpane.on').count()==0
        q.fill('小符')
        expect(rows.first.locator('b')).to_have_text('ENHYPEN')
        q.press('Enter')
        expect(p.locator('#sf')).to_have_class(re.compile(r'\bon\b'))
        q.fill('song: NEON A2O LITE')
        expect(rows.first.locator('b')).to_have_text('NEON')
        assert rows.first.get_attribute('data-song2')=='NEON'
        q.fill('company: BIGNIT')
        expect(rows.first).to_have_attribute('href',re.compile(r'organizations\.html\?q=BIGNIT&lang=ko$'))
        rows.first.evaluate('e=>e.click()')
        expect(p.locator('html')).to_have_attribute('lang','ko')
        expect(p.locator('#org-q')).to_have_value('BIGNIT')
        expect(p.locator('#bighit')).to_be_visible()
        assert not errors,errors
        p.close();print('PASS',w,'six locale alias resolution, scoped search, nickname and no automatic fuzzy redirect',flush=True)
