#!/usr/bin/env python3
"""Static checks for the formal GitHub Pages entry and its actual assets."""
from __future__ import annotations
import json
import subprocess
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
PAGES = [
    "index.html", "daily/2026-12-17.html", "daily/verified/2026-12-17.html",
    "artists/index.html", "artists/calendar.html", "artists/member.html",
]


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__(convert_charrefs=True)
        self.path = path
        self.viewport = False
        self.ids = set()
        self.duplicates = set()
        self.links = []
        self.menu = False
        self.feed(path.read_text(encoding="utf-8"))
        self.close()

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        self.viewport |= tag == "meta" and a.get("name", "").lower() == "viewport"
        ident = a.get("id")
        if ident:
            if ident in self.ids:
                self.duplicates.add(ident)
            self.ids.add(ident)
        if ident == "kpSectionsButton" and tag == "button" and a.get("aria-controls") == "kpSections":
            self.menu = True
        self.links.extend((tag, a[k]) for k in ("href", "src") if a.get(k))


def local_target(page, raw):
    u = urlsplit(raw)
    if u.scheme not in ("", "https") or u.netloc not in ("", "zzl120111.github.io"):
        return None, ""
    if u.path.startswith("/kpop-daily-board/"):
        file = ROOT / unquote(u.path.removeprefix("/kpop-daily-board/"))
    elif u.path:
        file = (page.path.parent / unquote(u.path)).resolve()
    else:
        file = page.path
    if file.is_dir():
        file /= "index.html"
    return file if file.is_relative_to(ROOT) else None, u.fragment


def main():
    cache, errors, checked = {}, [], 0
    for name in PAGES:
        path = ROOT / name
        if not path.is_file():
            # Dated files age out; the formal snapshot need not be kept forever.
            if name.startswith("daily/"):
                continue
            errors.append(f"{name}: page missing")
            continue
        page = cache.setdefault(path, Page(path))
        if not page.viewport:
            errors.append(f"{name}: missing viewport")
        if page.duplicates:
            errors.append(f"{name}: duplicate ids {sorted(page.duplicates)}")
        if name == "index.html" and not page.menu:
            errors.append("index.html: accessible section menu is missing")
        for tag, value in page.links:
            f, anchor = local_target(page, value)
            if not f:
                continue
            checked += 1
            if not f.is_file():
                errors.append(f"{name}: broken {tag} {value}")
            elif anchor and f.suffix == ".html":
                if f not in cache:
                    cache[f] = Page(f)
                if anchor not in cache[f].ids:
                    errors.append(f"{name}: missing target {value}")
    if errors:
        print("\n".join("FAIL: " + e for e in errors))
        return 1
    release=ROOT / "ver.json"
    if release.is_file() and json.loads(release.read_text()).get("provisional") is False:
        subprocess.run([sys.executable, "check_health.py", "--verify"], cwd=ROOT, check=True)
    print(f"PASS: formal Pages entry and {checked} local links/assets and anchor targets")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
