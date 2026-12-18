"""Smoke-test the existing UNIVERSE entry point against published data."""
import asyncio
import os
import subprocess
import sys
from pathlib import Path

from playwright.async_api import async_playwright

ROOT = Path(__file__).resolve().parents[1]

async def main(entry, offline=False):
    async with async_playwright() as p:
        executable = os.environ.get("CHROMIUM_BIN")
        browser = await p.chromium.launch(executable_path=executable)
        for width in (390, 1440):
            page = await browser.new_page(viewport={"width": width, "height": 844}, offline=offline)
            errors, encrypted = [], []
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.on("request", lambda r: encrypted.append(r.url) if ".enc" in r.url else None)
            async def no_overflow(section):
                assert await page.evaluate("document.documentElement.scrollWidth <= innerWidth"), (width, section)
            await page.goto(entry, wait_until="domcontentloaded")
            await page.locator(".pulse-item").first.wait_for(timeout=45000)
            assert await page.locator("#heroStats .hs").first.inner_text() != "—"
            await no_overflow("portal")
            await page.goto(entry + "#/music")
            await page.locator("#rankList li .num").first.wait_for(timeout=45000)
            assert await page.locator("#platChips .chip.active").count() == 1
            available = await page.evaluate("async () => KPU.dayPlatforms(await KPU.loadDay(await KPU.latestDay()))")
            actual = await page.locator("#platChips .chip").evaluate_all("nodes => nodes.map(n => n.dataset.p)")
            assert set(available) == set(actual), (available, actual)
            await no_overflow("chart")
            await page.goto(entry + "#/pedia/nmixx")
            await page.locator(".hero-ent h2").wait_for(timeout=45000)
            assert "nmixx" in (await page.locator(".hero-ent h2").inner_text()).lower()
            await page.locator(".mem-grid .mem").first.wait_for()
            await no_overflow("artist")
            await page.goto(entry + "#/music/career")
            await page.locator(".career-row").first.wait_for()
            await no_overflow("career")
            assert not errors, errors
            assert not encrypted, encrypted
            print(f"{width}px: public archive, chart, artist, members and career passed")
            await page.close()
        await browser.close()

if __name__ == "__main__":
    if len(sys.argv) > 1:
        arg = sys.argv[1]
        if arg.startswith(("https://", "http://")):
            asyncio.run(main(arg.rstrip("/") + "/universe/"))
        else:
            asyncio.run(main(Path(arg).resolve().as_uri(), offline=True))
    else:
        with subprocess.Popen([sys.executable, "-u", "-m", "http.server", "8876", "--bind", "127.0.0.1", "--directory", str(ROOT)],
                              stdout=subprocess.PIPE, stderr=subprocess.STDOUT) as server:
            try:
                assert server.stdout.readline().startswith(b"Serving HTTP")
                asyncio.run(main("http://127.0.0.1:8876/universe/"))
            finally:
                server.terminate()
