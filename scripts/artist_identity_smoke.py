#!/usr/bin/env python3
"""Prove name collisions are not identities and preserve official chart credits."""
import argparse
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
    def log_message(self,*_): pass
with ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=root)) as server,sync_playwright() as pw:
    Thread(target=server.serve_forever,daemon=True).start()
    url=f'http://127.0.0.1:{server.server_port}/'
    b=pw.chromium.launch(executable_path=a.chromium)
    for width in (375,1280):
        q=b.new_page(viewport={'width':width,'height':830},has_touch=width<500)
        q.route('**/*',lambda r:r.continue_() if r.request.url.startswith(url) else r.abort())
        errors=[];q.on('pageerror',lambda e:errors.append(str(e)))
        q.goto(url+'?view=dashboard&lang=zh-CN',wait_until='domcontentloaded')
        q.locator('#clog .cok').evaluate('e=>e.click()')
        raw=q.evaluate('S.tabs[0].rows[0].artist')
        for term,ids in [
            ('Youngjae',('tws-youngjae','got7-youngjae')),
            ('유나',('itzy-yuna','aoa-yuna')),
            ('채영',('twice-chaeyoung','fromis9-chaeyoung','blackpink-rose')),
            ('Jiwoo',('nmixx-jiwoo','hearts2hearts-jiwoo')),
            ('박진영',('jy-park','got7-jinyoung')),
            ('Yujin',('ive-anyujin','and2ble-han-yujin','kep1er-choi-yujin'))
        ]:
            q.evaluate('n=>openArtist(n)',term)
            expect(q.locator('#dpBody [data-kp-collision]')).to_be_visible()
            for id in ids:expect(q.locator('#dpBody [data-member-route="'+id+'"]').first).to_be_visible()
            assert not q.locator('#dpBody h1[data-member-id]').count()
        for id,other in [('wjsn-yeonjung','WJSN'),('weki-meki-kim-doyeon','Weki Meki'),('gugudan-kang-mina','gugudan')]:
            q.evaluate("id=>__openMemberRoute(id)",id)
            panel=q.locator('#dpBody [data-kp-identity-panel="'+id+'"]')
            expect(panel.locator('[data-identity-group="'+other+'"]')).to_be_visible()
            ioi=panel.locator('[data-identity-group="I.O.I"]')
            expect(ioi).to_be_visible()
            if id=='gugudan-kang-mina':
                expect(ioi.locator('time')).to_have_count(0)
            else:
                expect(ioi.locator('time')).to_have_text('2026-05-19')
        q.evaluate("()=>__openMemberRoute('ive-jangwonyoung')")
        expect(q.locator('#dpBody [data-kp-identity-panel] [data-identity-group="IZ*ONE"]')).to_have_attribute('data-identity-status','former')
        expect(q.locator('#dpBody [data-kp-identity-panel] [data-identity-group="IVE"]')).to_have_attribute('data-identity-status','listed')
        q.evaluate("()=>__openMemberRoute('and2ble-zhang-hao')")
        expect(q.locator('#dpBody [data-kp-identity-panel] [data-identity-group="ZEROBASEONE"]')).to_have_attribute('data-identity-status','former')
        expect(q.locator('#dpBody [data-kp-identity-panel] [data-identity-group="AND2BLE"]')).to_have_attribute('data-identity-status','listed')
        q.evaluate("()=>__openMemberRoute('got7-jinyoung')")
        expect(q.locator('#dpBody [data-kp-identity-panel]')).to_contain_text('Said & Done')
        q.evaluate("()=>__openMemberRoute('b1a4-jinyoung')")
        assert 'Said & Done' not in q.locator('#dpBody').inner_text()
        assert q.evaluate("""()=>KPArtistIdentity.chartOwner('One-sided love (feat. Choi Yu Ree)','Jinyoung')==='got7-jinyoung'&&
          KPArtistIdentity.chartOwner('One-sided love (Remix)','Jinyoung')===''&&
          KPArtistIdentity.chartOwner('One-sided love','J.Y. Park')===''""")
        q.locator('#dpClose').evaluate('e=>e.click()')
        q.locator('#sfab').evaluate('e=>e.click()')
        entry=q.locator('#sInput')
        for text,canonical in [('炽','LE SSERAFIM'),('吒','aespa'),('芙','IVE'),('娃','i-dle'),('鯨','NewJeans'),('アイヴ','IVE')]:
            entry.fill(text)
            match=q.locator('#sf [data-artist]').filter(has_text=canonical).first
            expect(match).to_be_visible()
        entry.fill('芙')
        q.locator('#sf [data-artist="IVE"]').filter(has_text="粉丝简称").first.click()
        expect(q.locator('#dpBody [data-kp-alias-panel="IVE"]')).to_contain_text('芙',timeout=15000)
        expect(q.locator('#dpBody [data-kp-alias-panel="IVE"]')).to_contain_text('粉丝简称')
        q.locator('#kp-settings-language').evaluate("(e)=>{e.value='en';e.dispatchEvent(new Event('change',{bubbles:true}));}")
        expect(q.locator('#dpBody [data-kp-alias-panel="IVE"]')).to_contain_text('Fan nickname')
        assert q.evaluate('S.tabs[0].rows[0].artist')==raw
        q.goto(url+'artists/?lang=zh-TW',wait_until='domcontentloaded')
        q.locator('#q').fill('鯨')
        expect(q.locator('#aliases')).to_contain_text('NewJeans')
        expect(q.locator('#aliases')).not_to_contain_text('aespa')
        assert not errors,errors
        print('PASS',width,'homonyms, histories, release attribution and aliases',flush=True)
        q.close()
