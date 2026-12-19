"""Exercise group, solo and member copy, source preservation, and switching in an open drawer."""
import argparse
import os
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parents[1]
SCRIPT = ROOT / "siteassets/kp/artist-drawer-locale-v3.js"
args=argparse.ArgumentParser()
args.add_argument('--chromium')
options=args.parse_args()
with sync_playwright() as pw:
    chromium = options.chromium or os.getenv("CHROMIUM", "/usr/bin/chromium")
    browser = pw.chromium.launch(executable_path=chromium, args=["--no-sandbox"])
    page = browser.new_page()
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.set_content('<html lang="en"><main><div id="dpBody"></div></main></html>')
    page.add_script_tag(path=str(SCRIPT))
    for name, cover in [
        ("A2O LITE", "原始编者记述不作译文。"),
        ("Jung Kook", "此为来源附带的原文。"),
        ("LILY", "此段公开资料尚无英文原译。"),
    ]:
        page.eval_on_selector("#dpBody", """(e, [name,source])=>{
          e.innerHTML='<h1 class="wtitle"></h1><div class="wlead"></div>'+
          '<div class="ir"><b>队内担当</b><span class="original-fact">领唱</span></div>'+
          '<nav class="wtoc"><a>关联入口</a></nav><div class="wrel"><button>今日新闻 →</button>'+
          '<a href="https://example.com" data-artist="独立艺人名">独立艺人名</a></div>';
          e.querySelector('.wtitle').textContent=name;
          e.querySelector('.wlead').textContent=source;
        }""", [name, cover])
        labels = [('en','Role in group'), ('ko','팀 내 역할'), ('zh-TW','團內定位'),
                  ('zh-HK','隊內角色'), ('zh-MO','隊內角色'), ('zh-CN','队内担当')]
        for lang, expected in labels:
            page.evaluate("(lang)=>{document.documentElement.lang=lang}", lang)
            page.wait_for_function("expected=>document.querySelector('.ir>b').textContent===expected", arg=expected, timeout=2500)
            page.wait_for_function("lang=>!!document.querySelector('.wlead [data-marked]')===(lang!=='zh-CN')", arg=lang, timeout=2500)
            assert page.locator('.wlead [data-kp-drawer-copy]>span').text_content() == cover
            assert page.locator('.wtitle').text_content() == name
            role={'zh-CN':'领唱','en':'Lead vocalist','ko':'리드 보컬','zh-TW':'領唱','zh-HK':'領唱','zh-MO':'領唱'}[lang]
            assert page.locator('.original-fact').text_content() == role
            assert page.locator('a[data-artist]').get_attribute('data-artist') == '独立艺人名'
            if lang!='zh-CN':
                assert page.locator('.wlead [data-marked]>span').get_attribute('lang')=='zh'
                toggle=page.locator('.wlead .kp-original-toggle')
                value=page.locator('.wlead [data-marked]>span')
                assert toggle.is_visible() and value.is_hidden()
                toggle.click()
                assert value.is_visible() and toggle.get_attribute('aria-expanded')=='true'
                toggle.click()
                assert value.is_hidden()

    page.eval_on_selector("#dpBody", """e=>e.innerHTML='<h1 class="wtitle">LE SSERAFIM</h1><p id="award" class="wnote">按公开资料归集，仅列可核实的颁奖机构与奖项名；条目按原始资料顺序排列，不等同于完整获奖史。</p><p id="count" class="wnote">另有 7 条相关新闻，可在新闻区检索。</p>'""")
    chunks = {
       "en": ("complete awards history", "7 more related news items"),
       "ko": ("전체 수상 이력", "관련 뉴스 7건"),
       "zh-TW": ("可查證的頒獎機構", "7 則相關新聞"),
       "zh-HK": ("可核實的頒獎機構及獎項", "7 則相關新聞"),
       "zh-MO": ("可核實的頒獎機構與獎項", "7 則相關消息"),
    }
    for lang, (first, second) in chunks.items():
       page.evaluate("(lang)=>document.documentElement.lang=lang", lang)
       page.wait_for_function("([a,b])=>document.querySelector('#award').textContent.includes(a)&&document.querySelector('#count').textContent.includes(b)", arg=[first,second],timeout=2500)
       bio=page.locator("[data-kp-drawer-official-bio]")
       assert bio.count()==1
       assert "SAKURA" in bio.text_content() and "HONG EUNCHAE" in bio.text_content()
       assert bio.locator("a").get_attribute("href")=="https://sourcemusic.com/en/lesserafim/profile/"
       assert page.locator("#award [data-marked],#count [data-marked]").count()==0
    page.eval_on_selector("#dpBody", """e=>e.innerHTML='<h1 class="wtitle" data-member-id="other">LE SSERAFIM</h1>'""")
    assert page.locator("[data-kp-drawer-official-bio]").count()==0
    page.eval_on_selector("#dpBody", "e=>e.innerHTML='<h1 class=wtitle>DAY6</h1><section id=w-career><ul class=tl><li><span>《You Were Beautiful》靠口碑长期回流</span></li></ul></section><div class=wlead>截至 2026-12-18 当日快照，共 3 首曲目进入七榜、覆盖 2 个平台，最好位列第 1 位。</div>'")
    for lang, a, b in [('en','word of mouth','3 tracks'),('ko','입소문','3곡'),('zh-HK','憑口碑','3 首歌曲')]:
        page.evaluate("(lang)=>{document.documentElement.lang=lang}",lang)
        page.wait_for_function("([a,b])=>document.querySelector('#w-career').textContent.includes(a)&&document.querySelector('.wlead').textContent.includes(b)",arg=[a,b],timeout=2500)
        assert page.locator('#w-career [data-marked],.wlead [data-marked]').count()==0
        assert 'You Were Beautiful' in page.locator('#w-career').text_content()
    page.evaluate("""()=>{
      window.KPDisplayNames={aliases:id=>id==='ive-jangwonyoung'?{'zh-TW':{name:'張員瑛',source:'https://tv.apple.com/tw/'}}:{}};
      document.getElementById('dpBody').innerHTML='<h1 class="wtitle">IVE</h1><table><tr><th data-kp-chinese-name>中文名</th></tr><tr><td data-kp-chinese-name data-kp-member-locale="ive-jangwonyoung">张员瑛</td></tr></table><section id="w-age"><h3><i>8</i>成员年龄结构</h3><span data-kp-age-label="mean">平均年龄</span><b data-kp-age-value="20.6">20.6 岁</b><b data-kp-age-name="WONYOUNG" data-kp-age-hangul="장원영">张员瑛</b></section>';
      document.documentElement.lang='zh-TW';
    }""")
    page.wait_for_function("()=>document.querySelector('[data-kp-age-value]').textContent==='20.6 歲'")
    assert page.locator('td[data-kp-chinese-name]').text_content()=='張員瑛'
    page.evaluate("()=>document.documentElement.lang='en'")
    page.wait_for_function("()=>document.querySelector('td[data-kp-chinese-name]').hidden")
    assert not page.locator('th[data-kp-chinese-name]').is_visible()
    assert page.locator('[data-kp-age-name]').text_content()=='WONYOUNG'
    page.evaluate("()=>document.documentElement.lang='ko'")
    page.wait_for_function("()=>document.querySelector('[data-kp-age-name]').textContent==='장원영'")
    assert not page.locator('td[data-kp-chinese-name]').is_visible()
    for artist, title, id in [
        ('chuu', 'CHUU', '1865375801'),
        ('yves', 'Yves', '1748507366'),
        ('hyolyn', 'HYOLYN', '766141955'),
    ]:
        page.evaluate("""([artist,title])=>{const h=document.createElement('h1');h.className='wtitle';h.dataset.kpArtistKey=artist;h.textContent=title;document.getElementById('dpBody').replaceChildren(h)}""", [artist,title])
        row=page.locator('[data-kp-reviewed-release]')
        seen=set()
        for lang in ['zh-CN','zh-TW','zh-HK','zh-MO','en','ko']:
            page.evaluate("(lang)=>document.documentElement.lang=lang",lang)
            page.wait_for_function("lang=>document.querySelector('[data-kp-reviewed-release]')?.lang===lang",arg=lang)
            assert row.get_attribute('data-kp-release-id')=='apple_music:'+id
            assert row.locator('a').get_attribute('href').startswith('https://')
            val=row.locator('p').text_content()
            assert len(val)>30 and val not in seen
            seen.add(val)
            if lang=='en':
                import re
                assert not re.search(r'[\u3400-\u9fff]',val)
        page.evaluate("""()=>{const h=document.createElement('h1');h.className='wtitle';h.textContent='LOOP';document.getElementById('dpBody').replaceChildren(h)}""")
        assert row.count()==0
    page.evaluate("""()=>{const e=document.querySelector('#dpBody');e.innerHTML='<h1 class=wtitle>Existing artist</h1><p class=wmeta>个人歌手 · PAIX PER MIL · 早期发行 2024-05-29（发行）</p><div class=ir><b>类型</b><span>单曲</span></div><div class=evbar data-kp-evidence-state=source-only><span data-kp-evidence-label>pending</span><a data-kp-evidence-link href=https://example.org>查看来源</a><span data-kp-completeness-label></span></div>';document.documentElement.lang='en'}""")
    page.wait_for_function("()=>document.querySelector('[data-kp-evidence-label]').textContent==='Source listed · not yet rated'")
    assert "Early release 2024-05-29" in page.locator(".wmeta").inner_text()
    assert "Single" in page.locator(".ir").inner_text()
    assert page.locator("[data-kp-evidence-link]").get_attribute("href")=="https://example.org"
    assert page.locator("[data-kp-confidence-label]").count()==0
    page.evaluate("""()=>{const e=document.querySelector('.evbar');e.dataset.kpEvidenceState='source-and-rating';e.dataset.kpConfidence='高';const b=document.createElement('b');b.dataset.kpConfidenceLabel='';e.append(b);document.documentElement.lang='ko'}""")
    page.wait_for_function("()=>document.querySelector('[data-kp-confidence-label]').textContent==='신뢰도: 높음'")
    assert not errors, errors
    browser.close()
print("PASS drawer group/solo/member: six locales; preserved names, source prose, localized role and preserved artist link")
