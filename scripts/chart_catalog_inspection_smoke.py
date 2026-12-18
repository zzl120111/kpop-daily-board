#!/usr/bin/env python3
"""Check keyboard/tap numeric readouts and audited company/label information."""
import argparse
import json
from datetime import datetime, timezone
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
            pg.emulate_media(reduced_motion="reduce")
            errors=[]
            pg.on("pageerror",lambda e:errors.append(str(e)))
            pg.route("**/*",lambda r:r.continue_() if urlparse(r.request.url).netloc==urlparse(url).netloc else r.abort())
            pg.goto(url+"?view=dashboard",wait_until="domcontentloaded")
            pg.add_style_tag(content="*,*::before,*::after{transition:none!important;animation:none!important}")
            for selector in ["#sound","#newsenh","#quality","#yt"]:
                pg.locator(selector).evaluate("(el)=>el.classList.add('in')")
            quality=json.loads((ROOT/"siteassets/kp/catalog-quality-data.json").read_text())
            expect(pg.locator("#kpCatalogAudit")).to_contain_text(f'{quality["core_fields"]}/{quality["groups"]}')
            source=pg.locator("#kpCatalogAudit").get_by_role("button",name="本轮有来源的团体复核",exact=False)
            source.evaluate("e=>e.click()")
            expect(pg.locator("#kpCatalogAudit .kp-radar-reading")).to_contain_text(f'{quality["curated_groups"]}/{quality["groups"]}')
            expect(pg.locator("#kpCatalogAudit .kp-radar-reading")).to_contain_text(f'{quality["groups"]-quality["curated_groups"]} 份尚未纳入本轮来源复核')
            for theme in ("dark","light"):
                pg.locator("html").evaluate("(e,t)=>e.dataset.theme=t",theme)
                pg.locator('#gvBar [data-code="gen3"]').evaluate("e=>e.click()")
                artist=pg.locator("#gvList button[data-artist]").first
                assert artist.evaluate("e=>getComputedStyle(e).backgroundColor")=="rgba(0, 0, 0, 0)"
                assert artist.evaluate("e=>getComputedStyle(e).textDecorationStyle")=="dotted"
                for region in ("#sdChips","#cmChips","#ixChips"):
                    active=pg.locator(region+' :is(.sdc2,.cmchip,.ixc)[aria-pressed=true]').first
                    passive=pg.locator(region+' :is(.sdc2,.cmchip,.ixc)[aria-pressed=false]').first
                    assert active.evaluate("e=>getComputedStyle(e).backgroundColor")!=passive.evaluate("e=>getComputedStyle(e).backgroundColor"),(region,theme,active.evaluate("e=>[e.outerHTML,getComputedStyle(e).backgroundColor]"),passive.evaluate("e=>[e.outerHTML,getComputedStyle(e).backgroundColor]"))
            metric=pg.locator("#sdRadar").get_by_role("button",name="在榜曲数",exact=False)
            metric.evaluate("e=>e.click()")
            expect(pg.locator("#sdRadar .kp-radar-reading")).to_contain_text("11 首")
            for id in ["kp-media-ytTotalChart","kp-media-ytLinesChart","kp-media-ytMaster","kp-media-ytDonut","kp-media-spBox","kp-index-values","kp-quality-values"]:
                expect(pg.locator("#"+id)).to_be_attached()
            expect(pg.locator("#kp-media-spBox")).to_contain_text("播放")
            expect(pg.locator("#newsenh")).to_contain_text("未采集")
            assert pg.evaluate("""() => KPSearch.score('ＢＴＳ',['BTS'])===100 &&
                KPSearch.score('BIGNIT','BIGHIT MUSIC') > 0 &&
                KPSearch.score('LITE A2O',['A2O LITE']) > KPSearch.score('LITE A2O',['A2O']) &&
                KPSearch.score('rose',['ROSÉ'])===100""")
            pg.locator("#bq2").fill("Ａ２Ｏ NEON")
            expect(pg.locator("#boardBox")).to_contain_text("NEON")
            pg.locator("#q").fill("리센느")
            expect(pg.locator("#mbody")).to_contain_text("RESCENE")
            pg.goto(url+"artists/organizations.html",wait_until="domcontentloaded")
            pg.locator("#org-q").fill("BIGNIT")
            expect(pg.locator("#bighit")).to_be_visible()
            expect(pg.locator("#belift")).to_be_hidden()
            pg.locator("#org-q").fill("")
            pg.locator("#org-role").select_option("label")
            expect(pg.locator("#org-status")).to_have_text("显示 2 条已核实关系")
            expect(pg.locator("#a2o-entertainment")).to_be_hidden()
            pg.locator("#org-role").select_option("distribution")
            expect(pg.locator("#org-status")).to_have_text("显示 1 条已核实关系")
            pg.locator("#neon-distribution summary").click()
            expect(pg.locator("#neon-distribution")).to_contain_text("Genie Music")
            pg.goto(url+"artists/",wait_until="domcontentloaded")
            pg.locator("#q").fill("Brave Girls")
            expect(pg.locator("#artist-bbgirls")).to_be_visible()
            expect(pg.locator("#artist-bbgirls summary")).to_contain_text("BBGIRLS")
            assert pg.locator('#artist-bbgirls').count()==1
            pg.locator("#q").fill("피에스타")
            expect(pg.locator("#artist-fiestar")).to_be_visible()
            pg.locator("#q").fill("나인뮤지스")
            expect(pg.locator("#artist-9muses")).to_be_visible()
            expect(pg.locator("#artist-9muses summary")).to_contain_text("9MUSES")
            pg.locator("#artist-9muses summary").click()
            assert "55tJwpPIz9BMrSLM45iEXX" in pg.locator("#artist-9muses").get_by_role("link",name="Spotify 艺人主页").get_attribute("href")
            pg.goto(url+"?view=dashboard",wait_until="domcontentloaded")
            pg.evaluate("openNotice()")
            expect(pg.locator("#nfBody")).to_contain_text("最新已发布快照：2026-12-17")
            expect(pg.locator("#nfBody")).not_to_contain_text("今日快照已生成")
            expect(pg.locator("#nfBody")).not_to_contain_text("开启桌面通知")
            pg.clock.set_fixed_time(datetime(2026,12,18,14,0,tzinfo=timezone.utc))
            pg.goto(url+"artists/calendar.html",wait_until="domcontentloaded")
            pg.locator('[data-day="2026-12-19"]').click()
            with pg.expect_download() as timed:
                pg.get_by_role("button",name="添加到系统日历").click()
            tc=timed.value.path().read_text()
            assert "DTSTART:20261219T090000Z" in tc and "TRIGGER:-PT1H" in tc and "BEGIN:VCALENDAR" in tc,tc
            pg.locator('[data-day="2026-12-24"]').click()
            with pg.expect_download() as plain:
                pg.locator("article").filter(has_text="SBS 歌谣大战").get_by_role("button",name="添加到系统日历").click()
            pc=plain.value.path().read_text()
            assert "DTSTART;VALUE=DATE:20261224" in pc and "DTEND;VALUE=DATE:20261225" in pc and "VALARM" not in pc,pc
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
