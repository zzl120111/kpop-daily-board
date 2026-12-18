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

            social_page = browser.new_page(viewport={"width": 390, "height": 844}, device_scale_factor=1)
            social_errors: list[str] = []
            social_page.on("pageerror", lambda error: social_errors.append(str(error)))
            social_page.route(
                "**/*",
                lambda route: route.continue_()
                if route.request.url.startswith(BASE)
                or route.request.url.startswith(("data:", "blob:", "about:"))
                else route.abort(),
            )
            social_page.goto(BASE + "/social/", wait_until="domcontentloaded", timeout=30000)
            social_page.wait_for_function(
                "() => document.querySelector('#entityCount') && document.querySelector('#entityCount').textContent !== '—'",
                timeout=15000,
            )
            social_counts = social_page.evaluate("""() => ({
              entities: document.querySelector('#entityCount').textContent,
              accounts: document.querySelector('#accountCount').textContent,
              metrics: document.querySelector('#metricCount').textContent,
              comments: document.querySelector('#commentCount').textContent
            })""")
            expected = {"entities": "61", "accounts": "12", "metrics": "25", "comments": "0"}
            if social_counts != expected:
                failures.append(f"social data counts mismatch: {social_counts}")
            social_viewports = []
            for width in [320, 375, 768, 1440]:
                social_page.set_viewport_size({"width": width, "height": 900})
                social_page.wait_for_timeout(120)
                dims = social_page.evaluate("""() => ({
                  viewport: innerWidth,
                  root: document.documentElement.scrollWidth,
                  body: document.body.scrollWidth,
                  main: document.querySelector('main.wrap')?.scrollWidth ?? 0
                })""")
                overflow = max(dims["root"], dims["body"], dims["main"]) - width
                social_viewports.append({"width": width, "overflow_px": max(0, overflow)})
                if overflow > 2:
                    failures.append(f"social page {width}px viewport overflow: {overflow}px")
                if width == 375:
                    social_page.screenshot(path=str(OUT / "social-viewport-375.png"), full_page=True, animations="disabled")
            social_page.locator('[data-tab="platform"]').click()
            social_page.locator('#platformSelect [data-platform="tiktok"]').click()
            social_page.wait_for_function("document.querySelector('#pMetrics').textContent === '8'", timeout=10000)
            social_page.locator("#metricEntity").select_option(index=1)
            social_page.locator("#metricKind").select_option(index=1)
            if social_page.locator("#metricChart svg").count() != 1:
                failures.append("social platform metric chart did not render")
            social_page.locator('[data-tab="comments"]').click()
            social_page.locator('#commentPlatform [data-platform="youtube"]').click()
            social_page.wait_for_function("document.querySelector('#commentPanel').textContent.includes('没有可展示的评论样本')", timeout=10000)
            if social_errors:
                failures.extend("social page JavaScript error: " + e for e in social_errors[:10])
            results.append({"social_data_counts": social_counts, "social_viewports": social_viewports, "social_page_errors": social_errors})
            print(json.dumps({"social_data_counts": social_counts, "social_viewports": social_viewports, "social_page_errors": social_errors}, ensure_ascii=False))
            social_page.close()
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
