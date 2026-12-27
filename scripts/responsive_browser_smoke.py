#!/usr/bin/env python3
"""Verify the actual formal homepage, not the separate /v2/ preview."""
import argparse
import json
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]
PINS = {"1626f45ae2ec1e8ca3df9d18b5dd4406ec288104", "c94763357dc1778bd4112f026d62a458adc1acd6"}
PINS.add(json.loads((ROOT / "artists/release.json").read_text())["data_commit"])
WIDTHS = (320, 360, 375, 390, 430, 768, 1024, 1280, 1440)
NAV = ("#boards", "#matrix", "#index", "#generations", "#news")


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass


def test(base, args):
    output = ROOT / "artifacts" / "responsive"
    output.mkdir(parents=True, exist_ok=True)
    metrics, errors = [], []
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=args.chromium)
        page = browser.new_page(viewport={"width": 390, "height": 844})
        def route(r):
            u = urlparse(r.request.url)
            if u.netloc == urlparse(base).netloc:
                return r.continue_()
            prefix = next((f"/zzl120111/kpop-daily-data/{pin}/" for pin in PINS if u.path.startswith(f"/zzl120111/kpop-daily-data/{pin}/")), "")
            if u.netloc == "raw.githubusercontent.com" and prefix:
                if args.fixtures:
                    f = (args.fixtures / u.path[len(prefix):]).resolve()
                    if f.is_relative_to(args.fixtures.resolve()) and f.is_file():
                        return r.fulfill(path=f, content_type="application/json",
                                         headers={"access-control-allow-origin": "*"})
                return r.continue_()
            return r.abort()
        page.route("**/*", route)
        phase = "load formal homepage"
        def record_error(e):
            errors.append({"action": phase, "url": page.url, "message": e.message, "stack": e.stack})
        page.on("pageerror", record_error)
        try:
            response = page.goto(base + "/?view=dashboard", wait_until="domcontentloaded")
            assert response.status == 200 and urlparse(page.url).path == "/"
            expect(page.locator("main h1").first).to_contain_text("每日音源")
            log = page.get_by_role("dialog", name="更新日志")
            expect(log).to_be_visible()
            log.get_by_role("button", name="知道了").click()
            assert page.evaluate("document.querySelector('#portal').nextElementSibling.id")=="artist-calendar"
            assert page.locator("nav .navin > a").nth(1).inner_text()=="艺人月历"
            embedded=page.locator("#artist-calendar")
            expect(embedded.locator("#mcal [data-iso]").first).to_be_attached()
            initial=embedded.locator("#mcTitle").inner_text()
            embedded.locator("#mcNext").evaluate("e=>e.click()")
            expect(embedded.locator("#mcTitle")).not_to_have_text(initial)
            embedded.locator("#mcToday").evaluate("e=>e.click()")
            expect(embedded.locator("#mcTitle")).to_have_text(initial)
            for width in WIDTHS:
                page.set_viewport_size({"width": width, "height": 844})
                button = page.get_by_role("button", name="全部栏目")
                expect(button).to_be_visible()
                sizes = page.evaluate("""() => ({
                    viewport:innerWidth,root:document.documentElement.scrollWidth,
                    button:document.getElementById('kpSectionsButton').getBoundingClientRect().toJSON(),
                })""")
                assert sizes["root"] <= width+2 and sizes["button"]["right"] <= width, sizes
                metrics.append(sizes)
                if args.screens and width in (320, 390, 768, 1280):
                    button.click()
                    page.locator("#kpSections").screenshot(path=output / f"menu-{width}.png")
                    page.keyboard.press("Escape")
            page.set_viewport_size({"width": 390, "height": 844})
            menu = page.get_by_role("dialog", name="全部栏目")
            trigger = page.get_by_role("button", name="全部栏目")
            for href in NAV:
                trigger.click()
                expect(menu).to_be_visible()
                menu.locator(f'a[href="{href}"]').click()
                expect(menu).to_be_hidden()
                assert urlparse(page.url).fragment == href[1:]
            page.locator("#sfab").click()
            search = page.locator("#sInput")
            search.fill("SULLYOON")
            result = page.locator('#sRes [data-member="nmixx-sullyoon"]').filter(has_text="SULLYOON")
            expect(result).to_be_visible(timeout=18000)
            result.click()
            expect(page.locator("#dpane.on h1")).to_contain_text("SULLYOON", ignore_case=True)
            expect(page.locator("#dpane.on")).to_contain_text("NMIXX")
            page.locator("#dpClose").click()
            page.locator("#sfab").click()
            search.fill("JIWOO")
            h = page.locator('#sRes [data-member="hearts2hearts-jiwoo"]').filter(has_text="Jiwoo").first
            expect(h).to_be_visible()
            expect(page.locator('#sRes [data-member="nmixx-jiwoo"]').filter(has_text="JIWOO").first).to_be_visible()
            h.click()
            expect(page.locator("#dpane.on h1")).to_contain_text("Jiwoo", ignore_case=True)
            expect(page.locator("#dpane.on")).to_contain_text("Hearts2Hearts", ignore_case=True)
            page.locator("#dpClose").click()
            page.locator("#matrix").evaluate("e=>e.classList.add('in')")
            page.locator("#q").fill("SULLYOON")
            inline = page.locator('#mxNote [data-member-id="nmixx-sullyoon"]').filter(has_text="SULLYOON")
            expect(inline).to_be_visible()
            inline.click()
            expect(page.locator("#dpane.on h1")).to_contain_text("SULLYOON", ignore_case=True)
            page.locator("#dpClose").click()
            page.locator("#q").fill("JIWOO")
            for mid, group in (("nmixx-jiwoo", "NMIXX"), ("hearts2hearts-jiwoo", "Hearts2Hearts")):
                match = page.locator(f'#mxNote [data-member-id="{mid}"]').filter(has_text="Jiwoo")
                expect(match).to_be_visible()
                match.click()
                expect(page.locator("#dpane.on h1")).to_contain_text("Jiwoo", ignore_case=True)
                expect(page.locator("#dpane.on")).to_contain_text(group, ignore_case=True)
                page.locator("#dpClose").click()
            phase = "open artist calendar from the formal menu"
            trigger.click()
            menu.get_by_role("link", name="艺人月历").click()
            expect(page.locator("#month")).not_to_be_empty()
            assert urlparse(page.url).path == "/artists/calendar.html"
            page.locator("#next").click()
            expect(page.locator("#grid").locator("button").first).to_be_visible()
            phase = "browser back to the homepage"
            page.go_back(wait_until="domcontentloaded")
            expect(trigger).to_be_visible()
            phase = "open member browser with reduced motion enabled"
            page.emulate_media(reduced_motion="reduce")
            page.goto(base + "/artists/member.html?id=nmixx-sullyoon", wait_until="domcontentloaded")
            expect(page.locator("#dpane.on .wtitle")).to_have_text("SULLYOON")
            assert not errors, errors
        finally:
            (output / "results.json").write_text(json.dumps({"viewports": metrics, "page_errors": errors}, ensure_ascii=False, indent=2), encoding="utf-8")
            browser.close()
    print("PASS: 9 widths, no preview redirect, real menu, DB-only and homonymous member search, calendar and stable member URLs")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--chromium")
    parser.add_argument("--fixtures", type=Path)
    parser.add_argument("--screens", action=argparse.BooleanOptionalAction, default=True)
    args = parser.parse_args()
    with ThreadingHTTPServer(("127.0.0.1", 0), partial(Quiet, directory=ROOT)) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        test(f"http://127.0.0.1:{server.server_port}", args)
