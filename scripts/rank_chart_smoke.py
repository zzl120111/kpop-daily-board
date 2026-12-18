#!/usr/bin/env python3
"""Exercise the formal drawer using actual archive ranks; --fixtures points at the pinned public data."""
import argparse
import json
import re
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import urlparse
from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]
PINS = {"1626f45ae2ec1e8ca3df9d18b5dd4406ec288104", "c94763357dc1778bd4112f026d62a458adc1acd6"}
PINS.add(json.loads((ROOT / "artists/release.json").read_text())["data_commit"])
SAFE_FILES = re.compile(r"^(public/artist-library\.json|public/artist-library/[a-z-]+\.json|baike/member_fix\.json)$")


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass


def run(url, args):
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=args.chromium)
        for path, width, light in [("", 1280, False), ("", 375, True), ("daily/2026-12-17.html", 390, False)]:
            page = browser.new_page(viewport={"width": width, "height": 860})
            def route(r):
                req = urlparse(r.request.url)
                if req.netloc == urlparse(url).netloc:
                    return r.continue_()
                if req.netloc in {"raw.githubusercontent.com", "cdn.jsdelivr.net"} and any(pin+"/" in req.path for pin in PINS):
                    data_path = next(req.path.split(pin+"/",1)[1] for pin in PINS if pin+"/" in req.path)
                    if args.fixtures and SAFE_FILES.fullmatch(data_path):
                        file = args.fixtures / data_path
                        if file.exists():
                            return r.fulfill(path=file, content_type="application/json", headers={"access-control-allow-origin": "*"})
                    return r.continue_()
                return r.abort()
            page.route("**/*", route)
            page.goto(url + (path or "?view=dashboard"), wait_until="domcontentloaded")
            ok = page.get_by_role("button", name="知道了")
            try:
                ok.click(timeout=2000)
            except Exception:
                pass
            if light:
                page.evaluate("document.documentElement.dataset.theme='light'")
            else:
                page.evaluate("document.documentElement.dataset.theme='dark'")
            page.evaluate("window.__openHomeArtist('황가람')")
            hist = page.locator("#w-hist")
            title = page.locator("#dpane h1")
            expect(title).to_contain_text("Hwang Ga Ram")
            expect(hist).to_be_visible()
            chart = hist.locator("kp-rank-chart")
            expect(hist.get_by_role("button", name="Melon", exact=True)).to_have_attribute("aria-pressed", "true")
            expect(chart.locator(".kr-readout strong")).to_have_text("#58")
            pts = chart.evaluate("node=>JSON.parse(node.dataset.points)")
            assert [rank for _, rank in pts] == [82, 88, 87, 78, 58], pts
            dates = chart.evaluate("node=>JSON.parse(node.dataset.dates)")
            assert len(dates) == 6 and "2026-10-10" in dates
            assert chart.locator(".kr-break").count() >= 1
            # Actual point alignment, SVG geometry, and anchored rank orientation.
            chart.scroll_into_view_if_needed()
            page.wait_for_timeout(450)
            observed = chart.evaluate("""node=>{
                const svg=node.querySelector('svg'), q=selector=>node.querySelectorAll(selector);
                return [svg.getBoundingClientRect().width,svg.viewBox.baseVal.width,
                    +q('.kr-dot')[4].getAttribute('cy'),+q('.kr-dot')[1].getAttribute('cy'),
                    node.scrollWidth-node.clientWidth];
            }""")
            real, model, best_y, low_y, overflow = observed
            assert real>230 and abs(real-model)<5 and best_y<low_y and overflow<=2, observed
            hist.locator(".kr-control").press("ArrowLeft")
            expect(chart.locator(".kr-readout strong")).to_have_text("#78")
            for _ in range(4):
                hist.locator(".kr-control").press("ArrowLeft")
            expect(chart.locator(".kr-readout strong")).to_have_text("暂无名次")
            hist.get_by_role("button", name="VIBE", exact=True).click()
            expect(chart.locator(".kr-caption b")).to_have_text("VIBE")
            assert min(n for _,n in chart.evaluate("node=>JSON.parse(node.dataset.points)")) == 39
            if args.screens:
                hist.get_by_role("button", name="Melon", exact=True).click()
                hist.locator(".kp-rank-panel").screenshot(path=args.screens/f"rank-{width}.png")
            page.close()
            print(f"PASS {path or 'homepage'} {width}px: original ranks, rank axis, archive gap, keyboard, and platform switching")
        browser.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--chromium")
    parser.add_argument("--fixtures", type=Path)
    parser.add_argument("--screens", type=Path)
    args = parser.parse_args()
    with ThreadingHTTPServer(("127.0.0.1", 0), partial(Quiet, directory=ROOT)) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        run(f"http://127.0.0.1:{server.server_port}/", args)
