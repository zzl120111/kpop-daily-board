#!/usr/bin/env python3
"""Responsive Chromium smoke test for the rebuilt K-POP DAILY production UI."""
from __future__ import annotations
import json, subprocess, sys, time
from pathlib import Path
from urllib.request import urlopen
from playwright.sync_api import sync_playwright

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/"artifacts"/"responsive"
PORT=8765
BASE=f"http://127.0.0.1:{PORT}"
VIEWPORTS=[320,360,375,390,430,768,1024,1280,1440]
VIEWS=["overview","charts","groups","songs","social","news","quality"]

def wait_for_server():
    for _ in range(40):
        try:
            with urlopen(BASE+"/index.html",timeout=1) as r:
                if r.status==200: return
        except Exception: time.sleep(.25)
    raise RuntimeError("local static server did not become ready")

def main():
    OUT.mkdir(parents=True,exist_ok=True)
    server=subprocess.Popen([sys.executable,"-m","http.server",str(PORT),"--bind","127.0.0.1"],cwd=ROOT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    failures=[]; results=[]; page_errors=[]
    try:
        wait_for_server()
        with sync_playwright() as p:
            browser=p.chromium.launch(headless=True)
            page=browser.new_page(device_scale_factor=1)
            page.route("**/*",lambda route: route.continue_() if (
                route.request.url.startswith(BASE)
                or "raw.githubusercontent.com/zzl120111/kpop-daily-data/" in route.request.url
                or route.request.url.startswith(("data:","blob:","about:"))
            ) else route.abort())
            page.on("pageerror",lambda error:page_errors.append(str(error)))
            response=page.goto(BASE+"/index.html",wait_until="domcontentloaded",timeout=30000)
            if not response or response.status!=200: failures.append("production entry did not return HTTP 200")
            page.wait_for_url("**/v2/",timeout=10000)
            page.wait_for_selector("#view",timeout=10000)
            page.wait_for_function("() => { const x=document.querySelector('#connection-label'); return x && (x.textContent.includes('数据中心已连接') || x.textContent.includes('连接失败')); }",timeout=30000)

            for width in VIEWPORTS:
                page.set_viewport_size({"width":width,"height":900})
                page.wait_for_timeout(120)
                metrics=page.evaluate("""() => ({
                  viewport:innerWidth,
                  root:document.documentElement.scrollWidth,
                  body:document.body.scrollWidth,
                  main:document.querySelector('.main')?.scrollWidth ?? 0,
                  view:document.querySelector('#view')?.scrollWidth ?? 0,
                  title:document.querySelector('#page-title')?.textContent ?? '',
                  connection:document.querySelector('#connection-label')?.textContent ?? ''
                })""")
                overflow=max(metrics["root"],metrics["body"],metrics["main"],metrics["view"])-width
                results.append({"width":width,"overflow_px":max(0,overflow),"metrics":metrics})
                print(json.dumps(results[-1],ensure_ascii=False))
                page.screenshot(path=str(OUT/f"viewport-{width}.png"),full_page=True,animations="disabled")
                if overflow>2: failures.append(f"{width}px viewport horizontal overflow: {overflow}px")

            page.set_viewport_size({"width":1024,"height":900})
            for view in VIEWS:
                page.locator(f'.nav-item[data-view="{view}"]').click()
                page.wait_for_function("(v) => document.querySelector('#page-title')?.textContent && document.querySelector('#view')",arg=view,timeout=5000)
                page.wait_for_timeout(80)
                current=page.evaluate("() => document.querySelector('#view')?.innerText?.slice(0,180) || ''")
                results.append({"view":view,"rendered":bool(current or view=="overview")})
                if not page.locator(f'.nav-item[data-view="{view}"]').evaluate("(e)=>e.classList.contains('active')"):
                    failures.append(f"navigation did not activate {view}")
            page.set_viewport_size({"width":390,"height":844})
            page.locator("#mobile-menu").click()
            if not page.locator("#sidebar").evaluate("(e)=>e.classList.contains('open')"):
                failures.append("mobile menu did not open")
            page.locator('.nav-item[data-view="groups"]').click()
            if page.locator("#sidebar").evaluate("(e)=>e.classList.contains('open')"):
                failures.append("mobile navigation did not close after selection")
            if page_errors:
                failures.extend("browser JavaScript error: "+e for e in page_errors[:5])
            browser.close()
    finally:
        server.terminate()
        try: server.wait(timeout=5)
        except subprocess.TimeoutExpired: server.kill()
    (OUT/"results.json").write_text(json.dumps({"results":results,"failures":failures,"page_errors":page_errors},ensure_ascii=False,indent=2),encoding="utf-8")
    if failures:
        for f in failures: print("FAIL:",f)
        return 1
    print(f"PASS: {len(VIEWPORTS)} Chromium viewports and all {len(VIEWS)} navigation modules")
    return 0

if __name__=="__main__": raise SystemExit(main())
