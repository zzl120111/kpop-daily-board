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
