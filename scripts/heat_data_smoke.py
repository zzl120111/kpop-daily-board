#!/usr/bin/env python3
"""Check the formal heat chart, its actual source values, and its mobile table."""
import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import urlparse
from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass


def test(base, args):
    with sync_playwright() as pw:
        chromium = pw.chromium.launch(executable_path=args.chromium)
        for path, width in (("", 1280), ("", 375), ("daily/2026-12-17.html", 390)):
            page = chromium.new_page(viewport={"width": width, "height": 820})
            page.route("**/*", lambda r: r.continue_() if urlparse(r.request.url).netloc == urlparse(base).netloc else r.abort())
            page.goto(base + (path or "?view=dashboard"), wait_until="domcontentloaded")
            page.locator("#index").evaluate("e=>e.classList.add('in')")
            chart = page.locator("#ixChart svg")
            expect(chart).to_be_visible()
            rows = page.locator("#ixData tbody tr")
            expect(rows).to_have_count(6)
            raw = page.evaluate("INDEX.trend.series.map(r=>[KPHomeArtists.display(r.n),...r.v.map(String)])")
            for i, expected in enumerate(raw):
                cells = rows.nth(i).locator("th,td").all_text_contents()
                assert cells[:-1] == expected, (i, cells, expected)
            expect(rows.filter(has_text="Lim Young Woong").locator("td").last).to_have_text("-36")
            expect(page.locator("#ixTop .ix-score").first).to_have_text("100")
            expect(page.locator("#ixTop .ix-score").nth(1)).to_have_text("42")
            assert page.locator("#ixData .ix-data-scroll").evaluate("el=>el.getBoundingClientRect().right<=innerWidth")
            # Dismiss a first-visit update notice, then test both artist and day selections.
            page.wait_for_timeout(1100)
            confirm = page.get_by_role("button", name="知道了")
            if confirm.first.is_visible():
                confirm.first.evaluate("e=>e.click()")
            page.locator("#ixChips").get_by_role("button", name="Lim Young Woong").evaluate("e=>e.click()")
            day = page.locator("#ixData").get_by_role("button", name="查看 2026-12-15")
            day.evaluate("e=>e.click()")
            expect(page.locator("#ixReadout")).to_contain_text("2026-12-15")
            expect(page.locator("#ixReadout b")).to_have_text("82")
            expect(day).to_have_attribute("aria-pressed", "true")
            expect(rows.nth(3)).to_have_class("ix-picked")
            if args.screens:
                page.locator("#ixData").screenshot(path=args.screens / f"heat-data-{width}.png", timeout=10000)
            print(f"PASS {path or 'homepage'} {width}px: 30 exact inputs, aliases, date selection, rankings and width")
            page.close()

        # Simulate one missing value and one actual zero; they must look different.
        page = chromium.new_page()
        def mutate(r):
            result = r.fetch()
            s = result.text()
            row = '"v": [41, 43, 41, 42, 42]'
            assert row in s
            r.fulfill(response=result, body=s.replace(row, '"v": [41, null, 0, 42, 42]', 1))
        page.route("**/siteassets/kp/artist-details-v*.js", mutate)
        page.goto(base+"?view=dashboard", wait_until="domcontentloaded")
        row = page.locator("#ixData tbody tr").filter(has_text="ILLIT")
        assert row.locator("td").all_text_contents()[:3] == ["41", "—", "0"]
        assert page.locator("#ixChart svg path").nth(1).get_attribute("d").count("M") == 2
        print("PASS missing score is not converted into zero; line stops across that date")
        chromium.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--chromium")
    parser.add_argument("--screens", type=Path)
    args = parser.parse_args()
    with ThreadingHTTPServer(("127.0.0.1", 0), partial(Quiet, directory=ROOT)) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        test(f"http://127.0.0.1:{server.server_port}/", args)
