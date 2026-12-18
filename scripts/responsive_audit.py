#!/usr/bin/env python3
"""Static responsive-quality checks for the K-POP Daily production page.

This is a source-level audit, not a substitute for browser/device screenshot tests.
Uses only Python's standard library.
"""
from __future__ import annotations

import argparse
import re
import sys
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path

VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input",
        "link", "meta", "param", "source", "track", "wbr"}


class PageAudit(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.stack: list[tuple[str, set[str]]] = []
        self.ids: Counter[str] = Counter()
        self.viewport = False
        self.nav_focusable = False
        self.matrix_focusable = False
        self.matrix_wrapped = False
        self.tables = 0

    def handle_starttag(self, tag: str, attrs) -> None:
        a = dict(attrs)
        if tag == "meta" and a.get("name", "").lower() == "viewport":
            self.viewport = True
        if a.get("id"):
            self.ids[a["id"]] += 1
        classes = set((a.get("class") or "").split())
        if tag == "div" and "navin" in classes:
            self.nav_focusable = a.get("tabindex") == "0" and bool(a.get("aria-label"))
        if tag == "div" and "scroll" in classes and a.get("role") == "region":
            self.matrix_focusable = a.get("tabindex") == "0" and bool(a.get("aria-label"))
        if tag == "table":
            self.tables += 1
            if a.get("id") == "matrixTable":
                parents = [c for _, c in self.stack]
                self.matrix_wrapped = any("scroll" in c for c in parents)
        if tag not in VOID:
            self.stack.append((tag, classes))

    def handle_startendtag(self, tag: str, attrs) -> None:
        self.handle_starttag(tag, attrs)
        self.handle_endtag(tag)

    def handle_endtag(self, tag: str) -> None:
        for i in range(len(self.stack) - 1, -1, -1):
            if self.stack[i][0] == tag:
                del self.stack[i:]
                break


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--html", default="index.html")
    ap.add_argument("--css", default="styles.css")
    args = ap.parse_args()
    html_path, css_path = Path(args.html), Path(args.css)
    errors: list[str] = []
    warnings: list[str] = []
    if not html_path.is_file() or not css_path.is_file():
        print("FAIL: required index.html or styles.css is missing")
        return 1

    html = html_path.read_text(encoding="utf-8")
    css = css_path.read_text(encoding="utf-8")
    page = PageAudit()
    page.feed(html)
    page.close()

    duplicates = sorted(k for k, n in page.ids.items() if n > 1)
    if duplicates:
        errors.append("duplicate HTML IDs: " + ", ".join(duplicates[:20]))
    if not page.viewport:
        errors.append("missing responsive viewport meta")
    if not page.matrix_wrapped:
        errors.append("#matrixTable must stay inside a .scroll container")
    if not page.nav_focusable:
        errors.append("main navigation scroller needs tabindex=0 and aria-label")
    if not page.matrix_focusable:
        errors.append("matrix scroller needs keyboard focus and an accessible name")

    # Preserve literal braces in CSS content strings and data-URI payloads.
    if css.count("{") != css.count("}"):
        errors.append("CSS brace count is unbalanced")
    if not re.search(r"@media\s*\(\s*max-width\s*:\s*(?:640|760)px", css):
        errors.append("missing mobile breakpoint at 640px or 760px")
    if "overflow-x:auto" not in re.sub(r"\s+", "", css):
        errors.append("missing horizontal overflow handling in stylesheet")
    if ":focus-visible" not in css:
        errors.append("missing visible keyboard focus styles")
    if not re.search(r"@media\\s*\\(\\s*max-width\\s*:\\s*760px\\)[\\s\\S]{0,500}\\.cgrid,\\.metagrid\\{grid-template-columns:minmax\\(0,1fr\\)\\}", css):
        errors.append("Circle and metadata grids need a narrow-screen single-column rule")
    if not re.search(r"@media\\s*\\(\\s*prefers-reduced-motion\\s*:\\s*reduce\\s*\\)", css):
        errors.append("missing reduced-motion accessibility handling")
    if not re.search(r"@media\\s*\\(\\s*pointer\\s*:\\s*coarse\\s*\\)", css):
        errors.append("missing coarse-pointer touch target adjustments")

    nowrap = len(re.findall(r"white-space\s*:\s*nowrap", css, re.I))
    fixed_min = len(re.findall(r"min-width\s*:\s*\d+(?:px|rem)", css, re.I))
    hidden = len(re.findall(r"overflow\s*:\s*hidden", css, re.I))
    fixed = len(re.findall(r"position\s*:\s*fixed", css, re.I))
    warnings.append(f"legacy declarations to review contextually: nowrap={nowrap}, fixed-min-width={fixed_min}, overflow-hidden={hidden}, fixed-position={fixed}")
    if errors:
        for item in errors:
            print("FAIL:", item)
        for item in warnings:
            print("WARN:", item)
        return 1
    print("PASS: responsive source audit")
    print(f"HTML IDs={len(page.ids)}; tables={page.tables}; viewport=present; matrix-scroll=keyboard-accessible")
    print(f"CSS bytes={len(css.encode('utf-8'))}; mobile breakpoints and focus styles=present")
    for item in warnings:
        print("INFO:", item)
    print("NOTE: static audit only; real viewport rendering and touch-device acceptance remain manual.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
