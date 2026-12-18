#!/usr/bin/env python3
"""Read-only nightly health audit for K-PULSE."""
from __future__ import annotations

import json
import os
import sys
import urllib.request
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

ROOT = Path(__file__).resolve().parents[1]
TZ = ZoneInfo("Asia/Singapore")
TODAY = datetime.now(TZ).date().isoformat()
DATA_INDEX_URL = "https://raw.githubusercontent.com/zzl120111/kpop-daily-data/main/index.json"
REPORT_INDEX_URL = "https://raw.githubusercontent.com/zzl120111/kpop-daily-data/main/reports/index.json"
SUMMARY_PATH = os.environ.get("GITHUB_STEP_SUMMARY")
ARTIFACT_PATH = os.environ.get("AUDIT_REPORT_PATH")
checks: list[tuple[str, str, str]] = []


def add(level: str, title: str, detail: str) -> None:
    checks.append((level, title, detail))


def fetch_json(url: str, label: str) -> dict:
    req = urllib.request.Request(url, headers={"User-Agent": "K-PULSE-Nightly-Audit"})
    with urllib.request.urlopen(req, timeout=20) as response:
        if response.status != 200:
            raise RuntimeError(f"HTTP {response.status}")
        payload = response.read(2_000_000)
    obj = json.loads(payload.decode("utf-8"))
    if not isinstance(obj, dict):
        raise ValueError(f"{label} 根节点必须是对象")
    return obj


def fetch_data_index() -> dict:
    obj = fetch_json(DATA_INDEX_URL, "index.json")
    if not isinstance(obj.get("days"), list):
        raise ValueError("index.json 缺少 days 数组")
    if obj.get("alg") != "AES-256-GCM":
        raise ValueError(f"不支持的数据包算法：{obj.get('alg')!r}")
    if obj.get("kdf") != "PBKDF2-SHA256" or obj.get("iter") != 200000:
        raise ValueError("KDF 元数据与当前 KPD1 兼容配置不符")
    if obj.get("magic") != "KPD1":
        raise ValueError(f"不支持的数据包 magic：{obj.get('magic')!r}")
    salt = obj.get("salt", "")
    if not isinstance(salt, str) or len(salt) != 32 or any(ch not in "0123456789abcdefABCDEF" for ch in salt):
        raise ValueError("index.json 的 salt 格式无效")
    seen = set()
    for item in obj["days"]:
        if not isinstance(item, dict):
            raise ValueError("days 中存在非对象条目")
        date, size = item.get("date"), item.get("bytes")
        if not isinstance(date, str) or len(date) != 10 or date[4:5] != "-" or date[7:8] != "-":
            raise ValueError(f"无效日期条目：{date!r}")
        if date in seen:
            raise ValueError(f"重复日期条目：{date}")
        seen.add(date)
        if not isinstance(size, int) or size < 28:
            raise ValueError(f"{date} 的密文大小无效：{size!r}")
    return obj


def verify_latest_encrypted_object(manifest: dict) -> None:
    days = manifest["days"]
    if not days:
        add("FAIL", "加密数据对象", "index.json 的 days 列表为空。")
        return
    latest = max(days, key=lambda item: item["date"])
    date, expected_bytes = latest["date"], latest["bytes"]
    raw_base = str(manifest.get("raw_base", "")).rstrip("/")
    if not raw_base.startswith("https://raw.githubusercontent.com/"):
        add("FAIL", "加密数据对象", "raw_base 不是可信的 GitHub raw HTTPS 地址。")
        return
    url = f"{raw_base}/{date}.enc"
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "K-PULSE-Nightly-Audit"})
        with urllib.request.urlopen(req, timeout=20) as response:
            magic = response.read(4)
            size_header = response.headers.get("Content-Length")
            if magic != b"KPD1":
                raise ValueError(f"magic 不匹配：{magic!r}")
            if size_header and int(size_header) != expected_bytes:
                raise ValueError(f"密文大小不匹配：manifest={expected_bytes}, object={size_header}")
        add("OK", "加密数据对象", f"{date}.enc 可访问，KPD1 头正确，清单登记 {expected_bytes:,} bytes。")
    except Exception as exc:
        add("FAIL", "加密数据对象", f"{date}.enc 无法通过对象校验：{exc}")


def fetch_report_index() -> dict:
    obj = fetch_json(REPORT_INDEX_URL, "reports/index.json")
    if not isinstance(obj.get("rows"), list) or not isinstance(obj.get("counts"), dict):
        raise ValueError("reports/index.json 缺少 rows 或 counts")
    if not isinstance(obj.get("total"), int) or obj["total"] != len(obj["rows"]):
        raise ValueError("上报总数与 rows 条数不一致")
    allowed = {"pending", "accepted", "resolved", "closed", "rejected", "exempt"}
    tally = {key: 0 for key in allowed}
    seen = set()
    for row in obj["rows"]:
        if not isinstance(row, dict) or row.get("status") not in allowed:
            raise ValueError("上报记录结构或状态无效")
        key = row.get("dedup_key")
        if not isinstance(key, str) or not key or key in seen:
            raise ValueError("上报 dedup_key 缺失或重复")
        seen.add(key)
        tally[row["status"]] += 1
    for key in allowed:
        if obj["counts"].get(key, 0) != tally[key]:
            raise ValueError(f"{key} 计数与 rows 不一致")
    return obj


def safe_report_text(value: object, limit: int = 120) -> str:
    text = " ".join(str(value or "").replace("|", " ").replace("[", "(").replace("]", ")").split())
    return text[:limit]


def main() -> int:
    daily = ROOT / "daily" / f"{TODAY}.html"
    if daily.is_file() and daily.stat().st_size >= 10_000:
        html = daily.read_text(encoding="utf-8", errors="replace")
        if "<html" in html.lower() and "</html>" in html.lower():
            add("OK", "当日日报快照", f"{daily.relative_to(ROOT)} 存在，{daily.stat().st_size:,} bytes。")
        else:
            add("FAIL", "当日日报快照", "HTML 文件存在，但缺少完整文档结构。")
    else:
        add("FAIL", "当日日报快照", f"缺少 {daily.relative_to(ROOT)} 或文件小于 10 KB；不会用旧日报冒充今日数据。")

    try:
        manifest = fetch_data_index()
        days = manifest["days"]
        latest = max((item["date"] for item in days), default=None)
        if latest == TODAY:
            add("OK", "原始数据包日期", f"数据仓库已登记 {TODAY}。")
        elif latest:
            add("WARN", "原始数据包日期", f"最新数据日期为 {latest}，目标日期为 {TODAY}。")
        else:
            add("FAIL", "原始数据包日期", "index.json 的 days 列表为空。")
        add("OK", "数据包加密元数据", "AES-256-GCM / PBKDF2-SHA256 / 200000 次迭代 / KPD1 元数据通过。")
        verify_latest_encrypted_object(manifest)
    except Exception as exc:
        add("FAIL", "原始数据仓库", f"无法读取或校验 index.json：{exc}")

    try:
        req = urllib.request.Request(
            "https://zzl120111.github.io/kpop-daily-board/",
            headers={"User-Agent": "K-PULSE-Nightly-Audit"},
        )
        with urllib.request.urlopen(req, timeout=20) as response:
            add("OK" if response.status == 200 else "WARN", "GitHub Pages 首页", f"HTTP {response.status}。")
    except Exception as exc:
        add("WARN", "GitHub Pages 首页", f"访问失败或部署中：{exc}")

    reports: dict = {}
    try:
        reports = fetch_report_index()
        counts = reports["counts"]
        active = sum(counts.get(state, 0) for state in ("pending", "accepted", "resolved"))
        add(
            "OK",
            "网站用户上报",
            f"读取 {reports['total']} 条上报；待核验 {counts.get('pending', 0)}、确认问题 {counts.get('accepted', 0)}、待复核 {counts.get('resolved', 0)}、已结案 {counts.get('closed', 0)}、已驳回 {counts.get('rejected', 0)}、已豁免 {counts.get('exempt', 0)}。",
        )
        if active:
            add("WARN", "待处理用户上报", f"有 {active} 条上报尚未结案，需人工核对。")
    except Exception as exc:
        add("FAIL", "网站用户上报", f"无法读取或校验 reports/index.json：{exc}")

    failures = sum(level == "FAIL" for level, _, _ in checks)
    warnings = sum(level == "WARN" for level, _, _ in checks)
    active_reports = [
        row for row in reports.get("rows", [])
        if row.get("status") in {"pending", "accepted", "resolved"}
    ]
    active_count = sum(reports.get("counts", {}).get(state, 0) for state in ("pending", "accepted", "resolved"))
    lines = [
        f"# K-PULSE 每日巡检 · {TODAY}（Asia/Singapore）",
        "",
        f"- 失败：**{failures}**",
        f"- 警告：**{warnings}**",
        f"- 用户上报总数：**{reports.get('total', 0)}**",
        f"- 待处理上报（pending / accepted / resolved）：**{active_count}**",
        "",
        "> 本任务只做健康检查与反馈汇总，不会编造榜单数据、解密或改写密文，也不会自动关闭或修改用户上报。",
        "",
        "## 巡检结果",
        "",
        "| 状态 | 项目 | 详情 |",
        "|---|---|---|",
    ]
    for level, title, detail in checks:
        label = {"OK": "通过", "WARN": "警告", "FAIL": "失败"}.get(level, level)
        safe = detail.replace("|", "\\|").replace("\n", " ")
        lines.append(f"| {label} | {title} | {safe} |")
    lines.extend(["", "## 网站用户上报（待处理）", ""])
    if active_reports:
        for row in active_reports:
            lines.append(
                f"- **{row.get('status')}** · {safe_report_text(row.get('issue_type'), 40)} · "
                f"{safe_report_text(row.get('title'))} · 最近发现：{safe_report_text(row.get('last_detected_at'), 32)}"
            )
    else:
        lines.append("当前没有待处理的用户上报。")
    lines.extend([
        "",
        "## 自动化边界",
        "",
        "日报数据包仍使用现有 AES-256-GCM / PBKDF2-SHA256 / KPD1 格式；本任务只读取公开清单与密文文件头，不解密、不改写密文。",
        "网站仓库尚未发现可执行的音源采集与 HTML 日报生成脚本，因此不会把已有数据复制成新日期日报。",
    ])
    report = "\n".join(lines) + "\n"
    if SUMMARY_PATH:
        Path(SUMMARY_PATH).write_text(report, encoding="utf-8")
    if ARTIFACT_PATH:
        Path(ARTIFACT_PATH).write_text(report, encoding="utf-8")
    print(report)
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main())
