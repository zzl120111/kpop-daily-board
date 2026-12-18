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
    return obj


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
        if manifest.get("alg") != "AES-256-GCM":
            add("WARN", "数据包加密元数据", f"预期 AES-256-GCM，实际为 {manifest.get('alg')!r}。")
        else:
            add("OK", "数据包加密元数据", "manifest 声明 AES-256-GCM。")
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
