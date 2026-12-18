import asyncio
import subprocess
import sys
import time
from pathlib import Path
from playwright.async_api import async_playwright

ROOT=Path(__file__).resolve().parents[1]
server=subprocess.Popen([sys.executable,"-m","http.server","8765","--directory",str(ROOT)],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
try:
    time.sleep(1)
    async def main():
        async with async_playwright() as p:
            browser=await p.chromium.launch()
            page=await browser.new_page()
            errors=[]
            page.on("pageerror",lambda exc:errors.append(str(exc)))
            for width,height in [(320,640),(360,800),(390,844),(768,1024),(1024,768),(1440,900)]:
                await page.set_viewport_size({"width":width,"height":height})
                response=await page.goto("http://127.0.0.1:8765/v2/",wait_until="domcontentloaded",timeout=45000)
                assert response and response.status==200, f"HTTP failure at {width}"
                await page.wait_for_function("document.querySelector('#connection-label').textContent.includes('数据中心已连接')",timeout=30000)
                await page.wait_for_timeout(250)
                metrics=await page.evaluate("""() => ({
                  viewport: innerWidth,
                  documentWidth: document.documentElement.scrollWidth,
                  bodyWidth: document.body.scrollWidth,
                  mainWidth: document.querySelector('.main').getBoundingClientRect().width,
                  viewWidth: document.querySelector('#view').scrollWidth,
                  title: document.querySelector('#page-title').textContent
                })""")
                assert metrics["documentWidth"] <= width+1, f"Horizontal page overflow at {width}: {metrics}"
                assert metrics["bodyWidth"] <= width+1, f"Body overflow at {width}: {metrics}"
                for view in ["charts","groups","songs","social","news","quality","overview"]:
                    if width <= 700:
                        await page.locator("#mobile-menu").click()
                        assert await page.locator("#sidebar").evaluate("(el) => el.classList.contains('open')"), "Mobile navigation did not open"
                    await page.locator(f'.nav-item[data-view="{view}"]').evaluate("(el) => el.click()")
                    await page.wait_for_timeout(30)
                    assert await page.locator("#page-title").inner_text()
                    view_widths=await page.evaluate("() => ({doc:document.documentElement.scrollWidth,body:document.body.scrollWidth})")
                    assert view_widths["doc"] <= width+1 and view_widths["body"] <= width+1, f"Overflow in {view} at {width}: {view_widths}"
                print("VIEWPORT_OK",metrics)
            assert not errors, "Browser JS errors: "+repr(errors)
            await browser.close()
    asyncio.run(main())
finally:
    server.terminate()
    server.wait(timeout=5)
