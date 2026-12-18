"""Build a portable, offline K-PULSE UNIVERSE HTML from public data only."""
from argparse import ArgumentParser
from pathlib import Path
import json
import re
import subprocess
from tempfile import NamedTemporaryFile

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "universe"


def build(data: Path, output: Path, days: int, board_base: str) -> None:
    payload = subprocess.run(
        ["node", str(ROOT / "scripts/build_universe_snapshot.cjs"), str(data), str(days)],
        check=True, capture_output=True, text=True
    ).stdout
    snapshot = json.loads(payload)
    if not snapshot["kb"]["entities"] or len(snapshot["manifest"]["days"]) != len(snapshot["archive"]):
        raise ValueError("Embedded public data is incomplete")
    payload = payload.replace("<", "\\u003c").replace("\u2028", "\\u2028").replace("\u2029", "\\u2029")
    html = (ASSETS / "index.html").read_text("utf-8")
    css = (ASSETS / "app.css").read_text("utf-8")
    if "</style" in css.lower():
        raise ValueError("CSS cannot be safely inlined")
    html = html.replace('<link rel="stylesheet" href="./app.css">', "<style>\n" + css + "\n</style>", 1)
    html = html.replace('<script src="./public-data.js"></script>',
        '<script type="application/json" id="universe-snapshot">' + payload + '</script>\n'
        '<script>window.KPU_EMBEDDED = JSON.parse(document.getElementById("universe-snapshot").textContent);</script>\n'
        '<script src="./public-data.js"></script>', 1)
    def inline(match):
        name = match.group(1)
        script = (ASSETS / name).read_text("utf-8")
        if "</script" in script.lower():
            raise ValueError(f"{name} cannot be safely inlined")
        if name == "views.js":
            script = re.sub(r'(?<=href=")\.\./(?=daily/|index\.html)', lambda _: board_base + "/", script)
        return "<script>\n" + script + "\n</script>"
    html, count = re.subn(r'<script src="\./([a-z0-9-]+\.js)"></script>', inline, html)
    if count != 5 or 'id="universe-snapshot"' not in html or "src=\"./" in html:
        raise ValueError("Unexpected UNIVERSE asset layout")
    output.parent.mkdir(parents=True, exist_ok=True)
    with NamedTemporaryFile("w", dir=output.parent, encoding="utf-8", delete=False) as out:
        temporary = Path(out.name)
        out.write(html)
    temporary.replace(output)
    print(f"{output.name}: {len(snapshot['kb']['entities'])} profiles, {len(snapshot['archive'])} daily archives")


if __name__ == "__main__":
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--data", type=Path, required=True, help="Checkout of the public data repository")
    parser.add_argument("--out", type=Path, required=True)
    parser.add_argument("--days", type=int, default=15)
    args = parser.parse_args()
    if not 1 <= args.days <= 90:
        parser.error("--days must be between 1 and 90")
    build(args.data, args.out, args.days, "https://zzl120111.github.io/kpop-daily-board")
