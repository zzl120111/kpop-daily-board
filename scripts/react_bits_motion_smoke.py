#!/usr/bin/env python3
"""Interaction and motion preferences on the formal homepage and dated route."""
import argparse, json
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *_): pass

p = argparse.ArgumentParser()
p.add_argument("--chromium")
args = p.parse_args()
with ThreadingHTTPServer(("127.0.0.1", 0), partial(Quiet, directory=ROOT)) as server, sync_playwright() as pw:
    Thread(target=server.serve_forever, daemon=True).start()
    base = f"http://127.0.0.1:{server.server_port}/"
    browser = pw.chromium.launch(executable_path=args.chromium)
    def start(path="", **kw):
        page = browser.new_page(**kw)
        page.route("**/*", lambda route: route.continue_() if route.request.url.startswith(base) else route.abort())
        page.goto(base + path, wait_until="domcontentloaded")
        page.locator("#clog .cok").evaluate("el=>el.click()")
        return page
    animation = "()=>getComputedStyle(document.getElementById('bg'),'::before').animationName"
    for path in ["", json.loads((ROOT/"latest-daily.json").read_text())["path"]]:
        q = start(path, viewport={"width":1280,"height":830})
        q.evaluate("document.documentElement.dataset.bg='aurora'")
        assert q.evaluate(animation) == "kp-aurora-flow"
        assert q.locator("#bg i").first.evaluate("el=>getComputedStyle(el).display") == "none"
        hero = q.locator("main .hero")
        hero.hover(position={"x":45,"y":50})
        expect(hero).to_have_attribute("data-kp-spotlit","")
        q.wait_for_function("getComputedStyle(document.querySelector('main .hero'),'::after').opacity > .85")
        q.mouse.move(2,2)
        expect(hero).not_to_have_attribute("data-kp-spotlit","")
        q.evaluate("document.documentElement.classList.add('kp-motion-paused')")
        assert q.evaluate("getComputedStyle(document.querySelector('#bg'),'::before').animationPlayState") == "paused"
        for mode in ["plain", "grain", "photo"]:
            q.evaluate("(m)=>document.documentElement.dataset.bg=m",mode)
            assert "kp-aurora-flow" not in q.evaluate(animation)
        q.close()
    q = start(viewport={"width":390,"height":840},is_mobile=True,has_touch=True)
    q.evaluate("document.documentElement.dataset.bg='aurora'")
    assert q.evaluate(animation) == "kp-aurora-flow"
    if "fold" in (q.locator("#gfloat").get_attribute("class") or ""):
        q.locator("#gtog").evaluate("el=>el.click()")
    expect(q.locator("#kpPowerSaver")).to_be_visible()
    q.locator("#kpPowerSaver").click()
    assert q.evaluate("document.documentElement.classList.contains('kp-mobile-saver')")
    assert q.evaluate(animation) == "none"
    assert q.evaluate("document.documentElement.scrollWidth<=innerWidth+2")
    q.close()
    q = start(reduced_motion="reduce")
    q.evaluate("document.documentElement.dataset.bg='aurora'")
    assert q.evaluate(animation) == "none"
    q.locator(".hero").hover()
    expect(q.locator(".hero")).not_to_have_attribute("data-kp-spotlit","")
    browser.close()
    print("PASS: default motion, panel feedback, background modes, mobile saver, reduced motion and dated route")
