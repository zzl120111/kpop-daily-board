#!/usr/bin/env python3
"""Check keyboard/tap numeric readouts and audited company/label information."""
import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import urlparse
from playwright.sync_api import expect, sync_playwright
ROOT=Path(__file__).resolve().parents[1]


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*_):
        pass


def run(url,args):
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=args.chromium)
        for width in [390,1280]:
            pg=browser.new_page(viewport={"width":width,"height":860})
            errors=[]
            pg.on("pageerror",lambda e:errors.append(str(e)))
            pg.route("**/*",lambda r:r.continue_() if urlparse(r.request.url).netloc==urlparse(url).netloc else r.abort())
            pg.goto(url,wait_until="domcontentloaded")
            for selector in ["#sound","#newsenh","#quality","#yt"]:
                pg.locator(selector).evaluate("(el)=>el.classList.add('in')")
            expect(pg.locator("#kpCatalogAudit")).to_contain_text("89/125")
            source=pg.locator("#kpCatalogAudit").get_by_role("button",name="团体获本轮带来源校对",exact=False)
            source.evaluate("e=>e.click()")
            expect(pg.locator("#kpCatalogAudit .kp-radar-reading")).to_contain_text("45/125")
            metric=pg.locator("#sdRadar").get_by_role("button",name="在榜曲数",exact=False)
            metric.evaluate("e=>e.click()")
            expect(pg.locator("#sdRadar .kp-radar-reading")).to_contain_text("11 首")
            for id in ["kp-media-ytTotalChart","kp-media-ytLinesChart","kp-media-ytMaster","kp-media-ytDonut","kp-media-spBox","kp-index-values","kp-quality-values"]:
                expect(pg.locator("#"+id)).to_be_attached()
            expect(pg.locator("#kp-media-spBox")).to_contain_text("播放")
            expect(pg.locator("#newsenh")).to_contain_text("未采集")
            pg.goto(url+"artists/organizations.html",wait_until="domcontentloaded")
            pg.locator("#org-role").select_option("label")
            expect(pg.locator("#org-status")).to_have_text("显示 2 条已核实关系")
            expect(pg.locator("#a2o-entertainment")).to_be_hidden()
            pg.locator("#org-role").select_option("distribution")
            expect(pg.locator("#org-status")).to_have_text("显示 1 条已核实关系")
            pg.locator("#neon-distribution summary").click()
            expect(pg.locator("#neon-distribution")).to_contain_text("Genie Music")
            pg.goto(url+"artists/",wait_until="domcontentloaded")
            pg.locator("#artist-9muses summary").click()
            assert "55tJwpPIz9BMrSLM45iEXX" in pg.locator("#artist-9muses").get_by_role("link",name="Spotify 艺人主页").get_attribute("href")
            assert not errors, errors
            pg.close()
            print(f"PASS {width}px: accessible chart readouts, scoped coverage, label/ownership filters, and linked Spotify profiles")
        browser.close()


if __name__=="__main__":
    p=argparse.ArgumentParser()
    p.add_argument("--chromium")
    a=p.parse_args()
    with ThreadingHTTPServer(("127.0.0.1",0),partial(Quiet,directory=ROOT)) as h:
        Thread(target=h.serve_forever,daemon=True).start()
        run(f"http://127.0.0.1:{h.server_port}/",a)
