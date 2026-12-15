#!/usr/bin/env python3
"""V21 视觉层注入器：构建后调用，幂等，可重复执行。

用法:
    python3 tools/inject-visual-layer.py            # 注入 index.html / hub.html / daily/*.html
    python3 tools/inject-visual-layer.py --remove   # 卸载视觉层
"""
import os
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ASSET = "siteassets/visual"
CSS = "v21.css"
JS = "v21.js"
VER = "21.0.1.0"

BEGIN = "<!-- v21-visual:begin -->"
END = "<!-- v21-visual:end -->"
BLOCK_RE = re.compile(re.escape(BEGIN) + r".*?" + re.escape(END) + r"\s*", re.S)


def rel_prefix(html_path: Path) -> str:
    depth = len(html_path.parent.relative_to(ROOT).parts)
    return "../" * depth


def build_block(prefix: str, with_js: bool) -> str:
    parts = [BEGIN]
    parts.append(
        f'<link rel="stylesheet" href="{prefix}{ASSET}/{CSS}?v={VER}">'
    )
    if with_js:
        parts.append(f'<script defer src="{prefix}{ASSET}/{JS}?v={VER}"></script>')
    parts.append(END)
    return "\n".join(parts)


def targets() -> list:
    files = []
    for name in ("index.html", "hub.html"):
        p = ROOT / name
        if p.exists():
            files.append(p)
    daily = ROOT / "daily"
    if daily.is_dir():
        files.extend(sorted(daily.glob("*.html")))
    return files


def inject(path: Path) -> str:
    html = path.read_text(encoding="utf-8", errors="surrogateescape")
    html = BLOCK_RE.sub("", html)

    prefix = rel_prefix(path)
    need_js = True
    block = build_block(prefix, need_js)

    if "</head>" not in html:
        return "skip:no-head"
    if f'id="wrapmain"' not in html and "siteassets" not in html:
        return "skip:not-target"

    styled = html.replace("</head>", block + "\n</head>", 1)

    changed = styled != path.read_text(encoding="utf-8", errors="surrogateescape")
    if changed:
        path.write_text(styled, encoding="utf-8", errors="surrogateescape")
        return "injected"
    return "unchanged"


def remove(path: Path) -> str:
    raw = path.read_text(encoding="utf-8", errors="surrogateescape")
    out = BLOCK_RE.sub("", raw)
    if out != raw:
        path.write_text(out, encoding="utf-8", errors="surrogateescape")
        return "removed"
    return "clean"


def main() -> int:
    dry = "--remove" in sys.argv
    files = targets()
    if not files:
        print("no target html found")
        return 1
    for f in files:
        action = remove(f) if dry else inject(f)
        print(f"{action:10s} {f.relative_to(ROOT)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
