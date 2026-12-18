#!/usr/bin/env python3
"""Keep non-midnight reference data out of the current edition's daily figures."""
import argparse
import re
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

with ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=root)) as server,sync_playwright() as pw:
    Thread(target=server.serve_forever,daemon=True).start()
    base=f'http://127.0.0.1:{server.server_port}/'
    b=pw.chromium.launch(executable_path=a.chromium)
    for width in [375,1280]:
        q=b.new_page(viewport={'width':width,'height':840},has_touch=width==375)
        q.route('**/*',lambda t:t.continue_() if t.request.url.startswith(base) else t.abort())
        for page in ('?view=dashboard&lang=en','daily/2026-12-18.html?lang=en'):
            q.goto(base+page,wait_until='domcontentloaded')
            q.locator('#clog .cok').evaluate('e=>e.click()')
            current=q.locator('[data-mv-date="2026-12-18"]')
            expect(current).to_contain_text('2026-12-18 00:00 → 2026-12-19 00:00 KST')
            expect(current).to_contain_text('No measurement')
            assert not re.search(r'1,097,008|531,752',current.inner_text())
            ref=q.locator('#kp-mv-reference')
            assert ref.get_attribute('open') is None
            assert ref.locator('button.kpmv-row').count()==0
            current.locator('a[href="#kp-mv-reference"]').evaluate('e=>e.click()')
            expect(ref).to_have_attribute('open','')
            expect(ref).to_contain_text('2026-12-17 06:00 → 2026-12-18 06:00 KST')
            expect(ref.locator('.kpmv-row')).to_have_count(8)
            ranks=ref.locator('.kpmv-row')
            ranks.nth(0).focus()
            q.keyboard.press('ArrowDown')
            expect(ranks.nth(1)).to_be_focused()
            ranks.nth(2).evaluate('e=>e.click()')
            expect(ref.locator('.kpmv-readout')).to_contain_text('531,752')
            expect(ref.locator('.kpmv-readout a')).to_have_attribute('href',re.compile(r'^https://www.youtube.com/watch\?v='))
            ref.locator('select').select_option('50')
            expect(ref.locator('.kpmv-row')).to_have_count(50)
            q.locator('#kp-settings-language').evaluate("(e)=>{e.value='ko';e.dispatchEvent(new Event('change',{bubbles:true}))}")
            expect(current).to_contain_text('집계 자료 없음')
            expect(ref.locator('select')).to_have_attribute('aria-label','표시 개수')
            expect(ref.locator('.kpmv-readout')).to_contain_text('531,752')
            assert ref.evaluate('e=>e.scrollWidth<=e.clientWidth+2')
        q.close()
        print('PASS',width,'KST day and rolling reference separate, filter and keyboard work, translated after interaction',flush=True)
