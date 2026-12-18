#!/usr/bin/env python3
"""The same regional language and issue must survive both preview and a new tab."""
import argparse
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright, expect
p=argparse.ArgumentParser()
p.add_argument('--chromium')
a=p.parse_args()
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*_): pass
root=Path(__file__).resolve().parents[1]
words={'zh-CN':'新窗口','zh-TW':'新視窗','zh-HK':'新分頁','zh-MO':'另開視窗','en':'new tab','ko':'새 탭'}
with ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=root)) as server,sync_playwright() as pw:
    Thread(target=server.serve_forever,daemon=True).start()
    url=f'http://127.0.0.1:{server.server_port}/'
    b=pw.chromium.launch(executable_path=a.chromium)
    for w in (375,1280):
        q=b.new_page(viewport={'width':w,'height':840})
        q.route('**/*',lambda r:r.continue_() if r.request.url.startswith(url) else r.abort())
        q.goto(url+'hub.html?d=2026-12-17&lang=en',wait_until='domcontentloaded')
        expect(q.locator('html')).to_have_attribute('lang','en')
        expect(q.locator('#lab')).to_have_text('2026-12-17')
        for key,label in words.items():
            q.locator('#daily-language').select_option(key)
            expect(q.locator('html')).to_have_attribute('lang',key)
            expect(q.locator('#open')).to_have_text(__import__('re').compile(label))
            expect(q.locator('#fr')).to_have_attribute('src','daily/2026-12-17.html?lang='+key)
            expect(q.locator('#open')).to_have_attribute('href','daily/2026-12-17.html?lang='+key)
            expect(q.locator('.chip[data-d="2026-12-18"]')).to_have_attribute('href','daily/2026-12-18.html?lang='+key)
        q.close()
        print('PASS',w,'same archived date and six languages for preview and new tab',flush=True)
