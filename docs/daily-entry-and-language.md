# 日刊统一入口、模板与语言

- 所有新日刊共用 `templates/daily-edition.html`。将对应日期、各平台真实榜期、公开证据、原始署名、四语展示文案与缺项说明写入当日数据后，运行 `python scripts/render_daily_edition.py daily/YYYY-MM-DD.json --previous YYYY-MM-DD --out daily/YYYY-MM-DD.html`。不另建补刊或改动旧刊正文。
- 发布时同一提交包含日刊、`latest-daily.json` 与 `daily/editions.json`。最新指针只能转到实际发布的新日期；补旧数据不回退指针。不足以发布时只留核验资料，不替换前刊、不把晚一天的数据回填。
- `check_health.py` 从已发布日期清单生成入口的同步跳转与无脚本备用入口。普通浏览直接打开最新日刊；`/?view=dashboard` 保留数据看板。点 K-PULSE 标志进原日期目录。旧刊可直接访问，后来确有更新才切到新刊。
- 日刊与日期目录继续用简中、繁中、英文、韩文四语 UI。保持原版布局和官方艺名、歌名，以及平台公布的署名及位次。简繁等别名折叠用于搜索，不能用来决定艺人身份或翻译来源正文。
