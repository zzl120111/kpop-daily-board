#!/usr/bin/env python3
"""Verify the formal homepage modal locally, or on a deployed URL."""
import argparse
import json
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import urlparse

from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass


def smoke(url, executable):
    origin = urlparse(url).netloc
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=executable)
        for width, height in ((1280, 900), (375, 650)):
            ctx = browser.new_context(viewport={"width": width, "height": height})
            ctx.route("**/*", lambda r: r.continue_() if urlparse(r.request.url).netloc == origin else r.abort())
            page = ctx.new_page()
            page.goto(url+"?view=dashboard", wait_until="domcontentloaded")
            modal = page.get_by_role("dialog", name="更新日志")
            expect(modal).to_be_visible()
            notes = page.locator("#clogReleaseNotes").text_content()
            title = json.loads(notes)["title"]
            expect(modal.get_by_text(title, exact=True)).to_be_visible()
            expect(modal.get_by_role("button", name="关闭")).to_be_focused()
            assert page.evaluate("document.querySelector('.cok').getBoundingClientRect().bottom <= innerHeight")
            modal.get_by_role("button", name="知道了").click()
            expect(modal).to_be_hidden()
            release = page.locator("#clog").get_attribute("data-release")
            assert page.evaluate("localStorage.getItem('kpulse.homeChangelogSeen')") == release
            page.reload(wait_until="domcontentloaded")
            page.wait_for_timeout(850)
            expect(modal).to_be_hidden()
            trigger = page.get_by_role("button", name="更新日志", exact=True)
            trigger.click()
            expect(modal).to_be_visible()
            page.keyboard.press("Escape")
            expect(modal).to_be_hidden()
            expect(trigger).to_be_focused()
            page.evaluate("""() => {
                localStorage.setItem('kpulse.clog',new Date().toLocaleDateString('sv-SE'));
                localStorage.setItem('kpulse.seenVer','22.4.0');
            }""")
            def simulate_next_release(route):
                res = route.fetch()
                route.fulfill(response=res, body=res.text().replace(
                    f'data-release="{release}"', f'data-release="{release}-next"').replace(title, '下一次正式版更新'))
            page.route(url+"?view=dashboard", simulate_next_release)
            page.goto(url+"?view=dashboard", wait_until="domcontentloaded")
            expect(modal).to_be_visible()
            expect(modal.get_by_text("下一次正式版更新", exact=True)).to_be_visible()
            ctx.close()
            print(f"PASS {width}×{height}: first view, dismiss, refresh, manual reopen, same-day new release")
        browser.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--url")
    parser.add_argument("--chromium")
    args = parser.parse_args()
    if args.url:
        smoke(args.url, args.chromium)
    else:
        with ThreadingHTTPServer(("127.0.0.1", 0), partial(QuietHandler, directory=ROOT)) as server:
            Thread(target=server.serve_forever, daemon=True).start()
            smoke(f"http://127.0.0.1:{server.server_port}/", args.chromium)
