#!/usr/bin/env python3
"""Run Chromium responsive smoke checks against a local copy of the static site."""
from __future__ import annotations

import json
import os
import subprocess
import sys
import time
from pathlib import Path
from urllib.request import urlopen

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "artifacts" / "responsive"
PORT = 8765
BASE = f"http://127.0.0.1:{PORT}"
VIEWPORTS = [320, 360, 375, 390, 430, 768, 1024, 1280, 1440]


def wait_for_server() -> None:
    for _ in range(40):
        try:
            with urlopen(BASE + "/index.html", timeout=1) as response:
                if response.status == 200:
                    return
        except Exception:
            time.sleep(0.25)
    raise RuntimeError("local static server did not become ready")


def main() -> int:
    OUT.mkdir(parents=True, exist_ok=True)
    server = subprocess.Popen(
        [sys.executable, "-m", "http.server", str(PORT), "--bind", "127.0.0.1"],
        cwd=ROOT,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    failures: list[str] = []
    results: list[dict] = []
    try:
        wait_for_server()
        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True)
            page = browser.new_page(device_scale_factor=1)
            page.route(
                "**/*",
                lambda route: route.continue_()
                if route.request.url.startswith(BASE)
                or route.request.url.startswith(("data:", "blob:", "about:"))
                else route.abort(),
            )
            page_errors: list[str] = []
            page.on("pageerror", lambda error: page_errors.append(str(error)))
            page.goto(BASE + "/index.html", wait_until="domcontentloaded", timeout=30000)
            page.wait_for_timeout(900)

            for width in VIEWPORTS:
                page.set_viewport_size({"width": width, "height": 900})
                page.wait_for_timeout(180)
                metrics = page.evaluate("""() => {
                  const main = document.querySelector('main.wrap');
                  const body = document.body;
                  const root = document.documentElement;
                  return {
                    viewport: window.innerWidth,
                    rootWidth: root.scrollWidth,
                    bodyWidth: body.scrollWidth,
                    mainClientWidth: main ? main.clientWidth : null,
                    mainScrollWidth: main ? main.scrollWidth : null,
                    contentOverflow: (() => {
                      const root = main || body;
                      const selectors = 'h1,h2,h3,h4,h5,p,li,dt,dd,label,small,strong,b,em,a,span,button,input,select,textarea';
                      return [...root.querySelectorAll(selectors)].map(el => {
                        if (el.closest('.scroll,.twrap,.navin,pre')) return null;
                        if (getComputedStyle(el).display === 'none' || el.clientWidth === 0) return null;
                        const delta = el.scrollWidth - el.clientWidth;
                        return delta > 4 ? {tag:el.tagName,id:el.id,cls:String(el.className||'').slice(0,70),delta,text:(el.innerText||el.value||'').slice(0,70)} : null;
                      }).filter(Boolean).slice(0,20);
                    })(),
                    navClientWidth: document.querySelector('.navin')?.clientWidth ?? null,
                    navScrollWidth: document.querySelector('.navin')?.scrollWidth ?? null,
                    tableScroller: (() => {
                      const el = document.querySelector('.scroll');
                      return el ? {client: el.clientWidth, scroll: el.scrollWidth} : null;
                    })()
                  };
                }""")
                screenshot = OUT / f"viewport-{width}.png"
                page.screenshot(path=str(screenshot), full_page=True, animations="disabled")
                overflow = max(
                    metrics["rootWidth"],
                    metrics["bodyWidth"],
                    metrics["mainScrollWidth"] or 0,
                ) - width
                result = {"viewport": width, "overflow_px": max(0, overflow), "metrics": metrics}
                results.append(result)
                print(json.dumps(result, ensure_ascii=False))
                if overflow > 2:
                    failures.append(f"{width}px viewport: main/page horizontal overflow {overflow}px")
                if metrics["contentOverflow"]:
                    failures.append(f"{width}px viewport: clipped/overflowing content: {metrics['contentOverflow'][:5]}")

            modal_viewports = [{"width": 320, "height": 568}, {"width": 390, "height": 844}, {"width": 844, "height": 390}, {"width": 667, "height": 375}]
            for viewport in modal_viewports:
                page.set_viewport_size(viewport)
                modal_metrics = page.evaluate("""() => {
                  const specs = [
                    ["sf", "spanel", "sres"],
                    ["nf", "npanel", "nbody"],
                    ["clog", "cpanel", "cbody"]
                  ];
                  const results = [];
                  for (const [id, panelClass, bodyClass] of specs) {
                    const overlay = document.createElement("div");
                    overlay.id = id;
                    Object.assign(overlay.style, {position:"fixed", inset:"0", display:"block", visibility:"hidden", pointerEvents:"none", zIndex:"99999"});
                    const panel = document.createElement("div");
                    panel.className = panelClass;
                    panel.style.animation = "none";
                    panel.style.transform = "none";
                    const header = document.createElement("div");
                    header.style.height = "64px";
                    header.style.flex = "0 0 64px";
                    const body = document.createElement("div");
                    body.className = bodyClass;
                    const content = document.createElement("div");
                    content.style.height = "1500px";
                    content.style.minHeight = "1500px";
                    body.appendChild(content);
                    if (id === "clog") {
                      const note = document.createElement("div"); note.style.height = "48px"; note.style.flex = "0 0 48px";
                      const checks = document.createElement("div"); checks.style.height = "28px"; checks.style.flex = "0 0 28px";
                      const foot = document.createElement("div"); foot.style.height = "58px"; foot.style.flex = "0 0 58px";
                      panel.append(header, note, checks, body, foot);
                    } else panel.append(header, body);
                    overlay.appendChild(panel);
                    document.body.appendChild(overlay);
                    const p = panel.getBoundingClientRect();
                    const b = body.getBoundingClientRect();
                    results.push({id, panelTop:p.top, panelBottom:p.bottom, panelHeight:p.height, panelMaxHeight:getComputedStyle(panel).maxHeight, bodyClientHeight:body.clientHeight, bodyScrollHeight:body.scrollHeight, bodyOverflow:getComputedStyle(body).overflowY});
                    overlay.remove();
                  }
                  return results;
                }""")
                for item in modal_metrics:
                    bad = item["panelTop"] < -1 or item["panelBottom"] > viewport["height"] + 2
                    if bad:
                        failures.append(f'{viewport["width"]}x{viewport["height"]} {item["id"]}: panel outside viewport ({item["panelTop"]:.1f}..{item["panelBottom"]:.1f})')
                    if item["bodyClientHeight"] <= 0 or item["bodyScrollHeight"] <= item["bodyClientHeight"] or item["bodyOverflow"] not in ("auto", "scroll"):
                        failures.append(f'{viewport["width"]}x{viewport["height"]} {item["id"]}: internal content is not independently scrollable')
                results.append({"viewport": viewport, "modal_panels": modal_metrics})
                print(json.dumps({"modal_viewport": viewport, "panels": modal_metrics}, ensure_ascii=False))

            page.wait_for_function(
                "() => document.querySelector('#hsKpis .hs-kpi-n') && document.querySelector('#hsKpis .hs-kpi-n').textContent === '61'",
                timeout=20000,
            )
            # The new version changelog auto-opens on first visit; close it before interaction tests.
            page.keyboard.press("Escape")
            page.wait_for_timeout(120)
            # The information architecture now places the social directory inside
            # the collapsed "Artists & database" group. Open it before interacting.
            artists_group = page.locator("#kp-group-artists")
            if artists_group.count():
                artists_group.locator("summary").first.click()
                page.wait_for_timeout(180)
            home_social = page.evaluate("""() => ({
              entities: document.querySelectorAll('#hsDirectory .hs-entity').length,
              kpis: [...document.querySelectorAll('#hsKpis .hs-kpi-n')].map(x=>x.textContent),
              section: !!document.querySelector('#homeSocial'),
              directoryText: document.querySelector('#hsDirectory')?.innerText?.slice(0,400) || '',
              trendText: document.querySelector('#hsTrend')?.innerText || '',
              statusText: document.querySelector('#hsStatus')?.innerText || ''
            })""")
            if home_social["kpis"][:3] != ["61", "12", "25"]:
                failures.append(f"homepage social library counts mismatch: {home_social['kpis']}")
            if not home_social["section"] or home_social["entities"] != 61:
                failures.append(f"homepage social directory did not render all entities: {home_social}")
            page.locator("#hsSearch").fill("BTS")
            page.wait_for_timeout(100)
            if page.locator("#hsDirectory .hs-entity").count() < 1:
                failures.append("homepage social directory search did not find BTS")
            page.locator("#hsSearch").fill("")
            page.locator('#hsFilters [data-filter="candidate"]').click()
            if page.locator("#hsDirectory .hs-entity").count() < 1:
                failures.append("homepage candidate account filter did not render")
            page.locator('#hsFilters [data-filter="all"]').click()
            home_social_viewports = []
            for width in [320, 375, 768, 1440]:
                page.set_viewport_size({"width": width, "height": 900})
                page.wait_for_timeout(120)
                dims = page.evaluate("""() => ({
                  viewport: innerWidth,
                  root: document.documentElement.scrollWidth,
                  body: document.body.scrollWidth,
                  section: document.querySelector('#homeSocial')?.scrollWidth ?? 0,
                  sectionClient: document.querySelector('#homeSocial')?.clientWidth ?? 0,
                  offenders: (() => {
                    const root = document.querySelector('#homeSocial');
                    if (!root) return [];
                    const rr = root.getBoundingClientRect();
                    return [...root.querySelectorAll('*')].map(el => {
                      const r = el.getBoundingClientRect();
                      const cs = getComputedStyle(el);
                      const right = Math.round(r.right - rr.right);
                      const left = Math.round(rr.left - r.left);
                      const internal = el.scrollWidth - el.clientWidth;
                      return {tag:el.tagName, id:el.id, cls:String(el.className||'').slice(0,100), rightOverflow:right, leftOverflow:left, internalOverflow:internal, width:Math.round(r.width), scrollWidth:el.scrollWidth, clientWidth:el.clientWidth, display:cs.display};
                    }).filter(x => x.rightOverflow > 2 || x.leftOverflow > 2 || x.internalOverflow > 2)
                      .sort((a,b)=>Math.max(b.rightOverflow,b.leftOverflow,b.internalOverflow)-Math.max(a.rightOverflow,a.leftOverflow,a.internalOverflow)).slice(0,12);
                  })()
                })""")
                overflow = max(dims["root"], dims["body"], dims["section"]) - width
                home_social_viewports.append({"width": width, "overflow_px": max(0, overflow), "section_client": dims["sectionClient"], "offenders": dims["offenders"]})
                print(json.dumps({"responsive_diagnostics": {"width": width, "page_overflow_px": max(0, overflow), "section_client": dims["sectionClient"], "section_scroll": dims["section"], "offenders": dims["offenders"]}}, ensure_ascii=False))
                if overflow > 2:
                    failures.append(f"homepage social section {width}px viewport overflow: {overflow}px")
                if width == 375:
                    page.screenshot(path=str(OUT / "homepage-social-375.png"), full_page=True, animations="disabled")
            results.append({"homepage_social": home_social, "home_social_viewports": home_social_viewports})
            print(json.dumps({"homepage_social": home_social, "home_social_viewports": home_social_viewports}, ensure_ascii=False))

            browser.close()
    finally:
        server.terminate()
        try:
            server.wait(timeout=5)
        except subprocess.TimeoutExpired:
            server.kill()

    (OUT / "results.json").write_text(
        json.dumps({"viewports": results, "page_errors": page_errors}, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )
    if failures:
        for failure in failures:
            print("FAIL:", failure)
        return 1
    print(f"PASS: {len(VIEWPORTS)} Chromium viewports; screenshots saved to {OUT}")
    if page_errors:
        print("WARN: browser JavaScript errors observed (external requests are intentionally blocked):")
        for error in page_errors[:10]:
            print(" -", error)
    print("NOTE: Chromium viewport emulation is not a physical-device acceptance test.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
