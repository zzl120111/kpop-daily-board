"""Smoke-test the existing UNIVERSE entry point against published data."""
import asyncio
import os
import subprocess
import sys
from pathlib import Path

from playwright.async_api import async_playwright

ROOT = Path(__file__).resolve().parents[1]

async def main(base):
    async with async_playwright() as p:
        executable = os.environ.get("CHROMIUM_BIN")
        browser = await p.chromium.launch(executable_path=executable)
        for width in (390, 1440):
            page = await browser.new_page(viewport={"width": width, "height": 844})
            errors, encrypted = [], []
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.on("request", lambda r: encrypted.append(r.url) if ".enc" in r.url else None)
            await page.goto(base + "/universe/", wait_until="domcontentloaded")
            await page.locator(".pulse-item").first.wait_for(timeout=45000)
            assert await page.locator("#heroStats .hs").first.inner_text() != "—"
            await page.goto(base + "/universe/#/music")
            await page.locator("#rankList li .num").first.wait_for(timeout=45000)
            await page.goto(base + "/universe/#/pedia/nmixx")
            await page.locator(".hero-ent h2").wait_for(timeout=45000)
            assert "nmixx" in (await page.locator(".hero-ent h2").inner_text()).lower()
            await page.locator(".mem-grid .mem").first.wait_for()
            await page.goto(base + "/universe/#/music/career")
            await page.locator(".career-row").first.wait_for()
            assert await page.evaluate("document.documentElement.scrollWidth <= innerWidth"), width
            assert not errors, errors
            assert not encrypted, encrypted
            print(f"{width}px: public archive, chart, artist, members and career passed")
            await page.close()
        await browser.close()

if __name__ == "__main__":
    if len(sys.argv) > 1:
        asyncio.run(main(sys.argv[1].rstrip("/")))
    else:
        with subprocess.Popen([sys.executable, "-u", "-m", "http.server", "8876", "--directory", str(ROOT)],
                              stdout=subprocess.PIPE, stderr=subprocess.STDOUT) as server:
            try:
                assert server.stdout.readline().startswith(b"Serving HTTP")
                asyncio.run(main("http://localhost:8876"))
            finally:
                server.terminate()
