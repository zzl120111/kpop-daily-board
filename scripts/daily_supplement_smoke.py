#!/usr/bin/env python3
"""Exercise the dated supplement and its main site link."""
import argparse,json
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
d=json.loads((ROOT/"daily/2026-12-18.json").read_text())
assert d["release_status"]=="supplement_only" and d["report_date"]=="2026-12-18"
assert sum(len(x["rows"]) for x in d["platforms"])==d["row_count"]==950
assert all([r["rank"] for r in x["rows"]]==list(range(1,len(x["rows"])+1)) for x in d["platforms"])
with ThreadingHTTPServer(("127.0.0.1",0),partial(Quiet,directory=ROOT)) as s,sync_playwright() as p:
    Thread(target=s.serve_forever,daemon=True).start()
    base=f"http://127.0.0.1:{s.server_port}"
    browser=p.chromium.launch(executable_path=a.chromium)
    for width in (320,1280):
        page=browser.new_page(viewport={"width":width,"height":840})
        page.route("**/*",lambda r:r.continue_() if urlparse(r.request.url).netloc==urlparse(base).netloc else r.abort())
        page.goto(base+"/?view=dashboard",wait_until="domcontentloaded")
        expect(page.get_by_role("link",name="查看补刊")).to_have_attribute("href","./daily/2026-12-18.html")
        page.goto(base+"/daily/2026-12-18.html",wait_until="domcontentloaded")
        expect(page.get_by_role("heading",name="12 月 18 日 · 日报补刊")).to_be_visible()
        expect(page.locator("#matches")).to_contain_text("950")
        expect(page.locator("#vibe")).to_contain_text("统计 12/17")
        expect(page.locator("#circle_chart")).to_contain_text("12/06–12/12")
        page.locator("#track-search").fill("Love Options")
        expect(page.locator("#matches")).to_have_text(__import__("re").compile(r"命中 [1-9]\d* 条"))
        expect(page.locator("#melon tbody tr:visible").first).to_contain_text("Love Options")
        assert page.evaluate("document.documentElement.scrollWidth===innerWidth")
        page.locator("#track-search").fill("zznotfound999")
        expect(page.locator("#matches")).to_contain_text("命中 0")
        page.close()
        print("PASS",width,"supplement links, provenance, search and viewport")
    browser.close()
