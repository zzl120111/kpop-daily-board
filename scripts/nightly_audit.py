#!/usr/bin/env python3
"""Nightly read-only health audit for K-PULSE.

This deliberately does not invent or scrape chart data. It validates the daily
snapshot and the encrypted-data manifest, then reports user-submitted GitHub
issues so missing upstream collection can be diagnosed explicitly.
"""
from __future__ import annotations

import json
import os
import subprocess
import sys
import urllib.request
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

ROOT = Path(__file__).resolve().parents[1]
TZ = ZoneInfo("Asia/Singapore")
TODAY = datetime.now(TZ).date().isoformat()
DATA_INDEX_URL = "https://raw.githubusercontent.com/zzl120111/kpop-daily-data/main/index.json"
SUMMARY_PATH = os.environ.get("GITHUB_STEP_SUMMARY")
ARTIFACT_PATH = os.environ.get("AUDIT_REPORT_PATH")
checks: list[tuple[str, str, str]] = []
issues: list[dict] = []


def add(level: str, title: str, detail: str) -> None:
    checks.append((level, title, detail))


def fetch_data_index() -> dict:
    req = urllib.request.Request(DATA_INDEX_URL, headers={"User-Agent": "K-PULSE-Nightly-Audit"})
    with urllib.request.urlopen(req, timeout=20) as response:
        if response.status != 200:
            raise RuntimeError(f"HTTP {response.status}")
        payload = response.read(2_000_000)
    obj = json.loads(payload.decode("utf-8"))
    if not isinstance(obj, dict) or not isinstance(obj.get("days"), list):
        raise ValueError("index.json 缺少 days 数组")
    if obj.get("alg") != "AES-256-GCM":
        raise ValueError(f"不支持的数据包算法：{obj.get('alg')!r}")
    if obj.get("kdf") != "PBKDF2-SHA256" or obj.get("iter") != 200000:
        raise ValueError("KDF 元数据与当前 KPD1 兼容配置不符")
    if obj.get("magic") != "KPD1":
        raise ValueError(f"不支持的数据包 magic：{obj.get('magic')!r}")
    salt = obj.get("salt", "")
    if not isinstance(salt, str) or len(salt) != 32 or any(c not in "0123456789abcdefABCDEF" for c in salt):
        raise ValueError("index.json 的 salt 格式无效")
    seen = set()
    for item in obj["days"]:
        if not isinstance(item, dict):
            raise ValueError("days 中存在非对象条目")
        date = item.get("date")
        size = item.get("bytes")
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
    date = latest["date"]
    expected_bytes = latest["bytes"]
    raw_base = str(manifest.get("raw_base", "")).rstrip("/")
    if not raw_base.startswith("https://raw.githubusercontent.com/"):
        add("FAIL", "加密数据对象", "raw_base 不是可信的 GitHub raw HTTPS 地址。")
        return
    url = f"{raw_base}/{date}.enc"
    try:
        req = urllib.request.Request(
            url,
            headers={"User-Agent": "K-PULSE-Nightly-Audit", "Range": "bytes=0-3"},
        )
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


def load_open_issues() -> None:
    try:
        raw = subprocess.check_output(
            ["gh", "issue", "list", "--repo", os.environ["GITHUB_REPOSITORY"],
             "--state", "open", "--limit", "100",
             "--json", "number,title,url,labels,createdAt,updatedAt,author"],
            text=True, timeout=30,
        )
        parsed = json.loads(raw)
        if isinstance(parsed, list):
            issues.extend(parsed)
        add("OK", "用户上报入口", f"读取到 {len(issues)} 条未关闭 Issue。")
    except Exception as exc:
        add("WARN", "用户上报入口", f"无法读取 GitHub Issues：{exc}")


def main() -> int:
    # 1) Today's daily HTML must exist and be non-trivial.
    daily = ROOT / "daily" / f"{TODAY}.html"
    if daily.is_file() and daily.stat().st_size >= 10_000:
        html = daily.read_text(encoding="utf-8", errors="replace")
        if "<html" in html.lower() and "</html>" in html.lower():
            add("OK", "当日日报快照", f"{daily.relative_to(ROOT)} 存在，{daily.stat().st_size:,} bytes。")
        else:
            add("FAIL", "当日日报快照", "HTML 文件存在，但缺少完整文档结构。")
    else:
        add("FAIL", "当日日报快照", f"缺少 {daily.relative_to(ROOT)} 或文件小于 10 KB；当前仓库没有自动采集/生成器，不能用旧日报冒充今日数据。")

    # 2) Validate raw-data manifest and freshness.
    try:
        manifest = fetch_data_index()
        days = [item.get("date") for item in manifest["days"] if isinstance(item, dict) and item.get("date")]
        latest = max(days) if days else None
        if latest == TODAY:
            add("OK", "原始数据包日期", f"数据仓库 index.json 已登记 {TODAY}。")
        elif latest:
            add("WARN", "原始数据包日期", f"最新数据日期为 {latest}，目标日期为 {TODAY}。")
        else:
            add("FAIL", "原始数据包日期", "index.json 的 days 列表为空。")
        add("OK", "数据包加密元数据", "AES-256-GCM / PBKDF2-SHA256 / 200000 次迭代 / KPD1 元数据通过。")
        verify_latest_encrypted_object(manifest)
    except Exception as exc:
        add("FAIL", "原始数据仓库", f"无法读取或解析数据仓库 index.json：{exc}")

    # 3) Check public entrypoint response (non-blocking because Pages may be deploying).
    try:
        req = urllib.request.Request(
            "https://zzl120111.github.io/kpop-daily-board/",
            headers={"User-Agent": "K-PULSE-Nightly-Audit"},
        )
        with urllib.request.urlopen(req, timeout=20) as response:
            if response.status == 200:
                add("OK", "GitHub Pages 首页", f"HTTP {response.status}。")
            else:
                add("WARN", "GitHub Pages 首页", f"HTTP {response.status}。")
    except Exception as exc:
        add("WARN", "GitHub Pages 首页", f"访问失败或部署中：{exc}")

    # 4) Review user-submitted issues without auto-closing or silently editing them.
    load_open_issues()

    failures = sum(level == "FAIL" for level, _, _ in checks)
    warnings = sum(level == "WARN" for level, _, _ in checks)
    lines = [
        f"# K-PULSE 每日巡检 · {TODAY}（Asia/Singapore）",
        "",
        f"- 失败：**{failures}**",
        f"- 警告：**{warnings}**",
        f"- 用户未关闭上报：**{len(issues)}**",
        "",
        "> 本任务只做数据/页面健康检查与反馈汇总。它不会编造榜单数据，也不会自动关闭或修改用户 Issue。",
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
    lines.extend(["", "## 用户上报（未关闭）", ""])
    if issues:
        for item in issues:
            labels = ", ".join(label.get("name", "") for label in item.get("labels", []))
            lines.append(
                f"- [#{item.get('number')} · {item.get('title', '无标题')}]({item.get('url', '')})"
                f" — 标签：{labels or '未分类'}；更新：{item.get('updatedAt', '未知')}"
            )
    else:
        lines.append("当前没有未关闭的用户上报。")
    lines.extend([
        "",
        "## 自动化边界",
        "",
        "当前数据仓库提供的是加密后的日报数据包；网站仓库尚未发现可执行的音源采集与 HTML 日报生成脚本。"
        "因此本巡检不会把已有数据复制成新日期日报。要实现真正的每日内容更新，仍需接入并验证采集器/数据源，"
        "再将其输出接入日报构建流程。",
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
