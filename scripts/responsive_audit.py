#!/usr/bin/env python3
"""Responsive and accessibility source audit for the current K-POP DAILY UI."""
from __future__ import annotations
import re, sys
from html.parser import HTMLParser
from pathlib import Path

class Audit(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.viewport=False
        self.nav=False
        self.ids=set()
        self.duplicates=[]
    def handle_starttag(self, tag, attrs):
        a=dict(attrs)
        if tag=="meta" and a.get("name","").lower()=="viewport": self.viewport=True
        if tag=="nav" and a.get("id")=="nav":
            self.nav=(a.get("tabindex")=="0" and bool(a.get("aria-label")))
        ident=a.get("id")
        if ident:
            if ident in self.ids: self.duplicates.append(ident)
            self.ids.add(ident)

def main():
    html_path=Path("v2/index.html") if Path("v2/index.html").is_file() else Path("index.html")
    css_path=Path("v2/assets/app.css") if html_path.as_posix()=="v2/index.html" else Path("styles.css")
    if not html_path.is_file() or not css_path.is_file():
        print("FAIL: current HTML or CSS entry is missing"); return 1
    html=html_path.read_text(encoding="utf-8")
    css=css_path.read_text(encoding="utf-8")
    p=Audit(); p.feed(html); p.close()
    errors=[]
    if not p.viewport: errors.append("missing responsive viewport meta")
    if p.duplicates: errors.append("duplicate HTML IDs: "+", ".join(p.duplicates[:10]))
    if html_path.as_posix()=="v2/index.html" and not p.nav:
        errors.append("main navigation must be keyboard focusable and have an accessible name")
    if css.count("{")!=css.count("}"): errors.append("CSS brace count is unbalanced")
    compact=re.sub(r"\\s+","",css)
    if not re.search(r"@media\\(max-width:",compact): errors.append("missing responsive mobile breakpoint")
    if "overflow:auto" not in compact and "overflow-x:auto" not in compact:
        errors.append("missing scroll handling for wide data tables")
    if ":focus-visible" not in compact: errors.append("missing visible keyboard focus styles")
    if "prefers-reduced-motion:reduce" not in compact: errors.append("missing reduced-motion handling")
    if "pointer:coarse" not in compact: errors.append("missing touch-target adjustments")
    if errors:
        for e in errors: print("FAIL:",e)
        return 1
    print(f"PASS: responsive/accessibility source audit ({html_path}, {css_path})")
    return 0
if __name__=="__main__": sys.exit(main())
