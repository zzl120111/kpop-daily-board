#!/usr/bin/env python3
"""Check compact touch-screen settings and small homepage labels in six locales."""
import argparse
from functools import partial
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright,expect
p=argparse.ArgumentParser()
p.add_argument('--chromium')
a=p.parse_args()
root=Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*_):pass
samples={
    'zh-CN':('看艺人月历','跨榜艺人对照'),
    'zh-TW':('查看藝人行事曆','跨榜藝人比較'),
    'zh-HK':('查看藝人日曆','跨排行榜藝人比較'),
    'zh-MO':('查閱藝人月曆','跨榜藝人比較'),
    'en':('Open artist calendar','Artists compared across charts'),
    'ko':('아티스트 일정 보기','차트 간 아티스트 비교'),
}
with ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=root)) as server,sync_playwright() as pw:
    Thread(target=server.serve_forever,daemon=True).start()
    base=f'http://127.0.0.1:{server.server_port}/'
    b=pw.chromium.launch(executable_path=a.chromium)
    for w,touch in [(320,True),(375,True),(1280,False)]:
        q=b.new_page(viewport={'width':w,'height':760},has_touch=touch,is_mobile=touch)
        q.route('**/*',lambda t:t.continue_() if t.request.url.startswith(base) else t.abort())
        q.goto(base+'?view=dashboard&lang=zh-CN',wait_until='domcontentloaded')
        q.locator('#clog .cok').evaluate('e=>e.click()')
        panel=q.locator('#gfloat'); saver=q.locator('.kp-power-row')
        for lang,(caption,count) in samples.items():
            q.locator('#kp-settings-language').evaluate("(e,v)=>{e.value=v;e.dispatchEvent(new Event('change',{bubbles:true}))}",lang)
            expect(q.locator('header.hero .kp-version-strip a[href="#artist-calendar"]')).to_have_text(caption)
            expect(q.locator('header.hero .hstat .l').nth(1)).to_have_text(count)
        if 'fold' in (panel.get_attribute('class') or ''):q.locator('#gtog').evaluate('e=>e.click()')
        if touch:expect(saver).to_be_visible()
        else:expect(saver).to_be_hidden()
        q.locator('#gtog').evaluate('e=>e.click()')
        expect(saver).to_be_hidden()
        assert q.evaluate("document.documentElement.scrollWidth<=innerWidth+2")
        print('PASS',w,'six locale small labels and no exposed power row after settings close',flush=True)
        q.close()
