#!/usr/bin/env python3
"""Formal homepage artist identity, group-only lists, and intact chart rows."""
import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import urlparse
from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass


def test(url, executable):
    domain = urlparse(url).netloc
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=executable)
        page = browser.new_page(viewport={"width": 1280, "height": 840})
        page.route("**/*", lambda r: r.continue_() if urlparse(r.request.url).netloc == domain else r.abort())
        errors = []
        page.on("pageerror", lambda err: errors.append(str(err)))
        page.goto(url+"?view=dashboard", wait_until="domcontentloaded")
        expect(page.get_by_role("dialog", name="更新日志")).to_be_visible()
        page.get_by_role("button", name="知道了").click()
        # Test actual choices, not just the registry. Each selector represents one artist-level list.
        cases = {"#trSel option": ["BESTie", "ILLIT"], "#cmChips button": ["NewJeans", "The Black Skirts"],
                 "#wxChips b": ["AKMU", "The Black Skirts"], "#pSongs .prow .tt": [], "#focusBar .chip": [], "#sdChips button": [],
                 "#ixTop .ixrow span": [], "#ixHub .ixrow span": [], "#insArt .lb": []}
        for selector, expected_names in cases.items():
            lc = page.locator(selector)
            labels = [s.strip() for s in lc.all_text_contents()]
            assert labels, selector
            for name in expected_names:
                assert labels.count(name) == 1, (selector, name, labels)
            dup_or_old = page.evaluate("""lab=> {
              const a=window.KPHomeArtists,known=lab.filter(x=>a.known(x));
              return known.some(n=>a.display(n)!==n)||new Set(known).size!==known.length;
            }""", labels)
            assert not dup_or_old, (selector, labels)
        all_groups = []
        for code in ("gen1", "gen2", "gen3", "gen4", "gen5"):
            page.locator(f'#gvBar [data-code="{code}"]').evaluate("e=>e.click()")
            groups = page.locator("#gvList .gv-row button").all_text_contents()
            assert len(groups) == len(set(groups)), (code, groups)
            assert not {"HWASA", "TAEYEON"} & set(groups), (code, groups)
            assert len(groups) == int(page.locator("#gvCnt").inner_text().split()[0])
            all_groups.extend(groups)
        for name in ["ATEEZ", "ENHYPEN", "TOMORROW X TOGETHER", "TUIDE", "BTS"]:
            assert all_groups.count(name) == 1, (name, all_groups)
        assert page.evaluate("""() => {
            const a=window.KPHomeArtists;
            return a.display('에이티즈 (ＡＴＥＥＺ)')==='ATEEZ' &&
              a.display('ATEEZ (cover band)')==='ATEEZ (cover band)' &&
              a.display('A2O & A2O LITE')==='A2O & A2O LITE' &&
              a.display('Jiwoo@NMIXX')==='Jiwoo@NMIXX' && a.display('Jiwoo@KiiiKiii')==='Jiwoo@KiiiKiii' &&
              a.display('NCT DREAM')!==a.display('NCT 127');
        }""")
        assert page.evaluate("""() => {
            const find = id => S.tabs.find(t=>t.id===id).rows.find(r=>r.title==='NEON');
            return find('melon').artist==='A2O' && find('melon').rank===5 &&
              find('bugs').artist==='A2O, A2O LITE' && find('bugs').rank===5 &&
              find('flo').artist==='A2O LITE' && find('flo').rank===4 &&
              !homeRankSameIdentity('A2O','A2O LITE') && !homeRankSameIdentity('A2O','A2O.') &&
              creditsOf('A2O & A2O LITE').length===2 &&
              S.yt.find(v=>v.vid==='D968qfUZMUE').group==='A2O LITE';
        }""")
        assert page.evaluate("""() => {
            const resolve=window.KPTrackCredits.find;
            return resolve('NEON','A2O')?.id === resolve('NEON','A2O LITE')?.id &&
                resolve('NEON','A2O, A2O LITE')?.names.length===2 &&
                resolve('NEON','A2O.')===null && resolve('NEON (English)','A2O')===null &&
                resolve('NEON','Unrelated Group')===null;
        }""")
        page.locator("#boards").evaluate("e=>e.classList.add('in')")
        page.locator("#tabbar button").first.evaluate("e=>e.click()")
        chart_song=page.locator("#boardBox .brow").filter(has_text="NEON").filter(has=page.locator(".kp-recording-credit")).first
        expect(chart_song.locator(".kp-recording-credit")).to_contain_text("A2O（音乐企划）× A2O LITE（团体）")
        chart_song.locator(".t").evaluate("e=>e.click()")
        credit=page.locator("#dpane .kp-work-credit")
        expect(credit.get_by_role("link",name="A2O",exact=True)).to_be_visible()
        expect(credit.get_by_role("link",name="A2O LITE",exact=True)).to_be_visible()
        platform_credits=page.locator("#dpane .kp-platform-credit").all_text_contents()
        assert {"A2O","A2O, A2O LITE","A2O LITE"}.issubset(platform_credits), platform_credits
        page.locator("#dpClose").evaluate("e=>e.click()")
        for i in range(page.locator("#tabbar button").count()):
            page.locator("#tabbar button").nth(i).evaluate("e=>e.click()")
            # Board is songs, not an artist ranking. Do not delete any of those song slots.
            assert page.locator("#boardBox .brow").count() > 0
            assert page.evaluate("""() => {
                const lookup=window.KPHomeArtists;
                return [...document.querySelectorAll('#boardBox .brow .ar[data-artist]')]
                    .every(el=>el.textContent.trim()===lookup.display(el.dataset.artist));
            }""")
        page.locator('#gvBar [data-code="gen4"]').evaluate("e=>e.click()")
        page.locator('#gvList [data-artist="ATEEZ"]').evaluate("e=>e.click()")
        expect(page.locator("#dpane h1")).to_contain_text("ATEEZ", ignore_case=True)
        assert not errors, errors
        print("PASS: formal page, artist blocks, all generations, all chart tabs, ATEEZ route, and identity guardrails")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--url")
    parser.add_argument("--chromium")
    args = parser.parse_args()
    if args.url:
        test(args.url, args.chromium)
    else:
        with ThreadingHTTPServer(("127.0.0.1", 0), partial(Quiet, directory=ROOT)) as server:
            Thread(target=server.serve_forever, daemon=True).start()
            test(f"http://127.0.0.1:{server.server_port}/", args.chromium)
