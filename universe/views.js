/* K-PULSE UNIVERSE views */
(function () {
  "use strict";
  var K = window.KPU;
  var V = window.KPU_VIEWS;
  function el(html) { var d = document.createElement("div"); d.innerHTML = html; return d; }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function title(t) { return '<div class="section-title"><span class="bar"></span>' + K.esc(t) + "</div>"; }

  /* ============ PORTAL ============ */
  V.portal = function (node) {
    var worldCards = [
      { id: "music", ico: "♫", wc: "var(--c-music)", h: "音乐世界", p: "13 平台实时榜单、艺人聚合、跨平台对比" },
      { id: "pedia", ico: "⬡", wc: "var(--c-pedia)", h: "百科世界", p: "艺人档案、关系图谱、动态代际时间轴" },
      { id: "arcade", ico: "🎮", wc: "var(--c-arcade)", h: "游戏世界", p: "猜名、排名竞猜、卡牌收集与成就" },
      { id: "ent", ico: "✦", wc: "var(--c-ent)", h: "娱乐世界", p: "回归日历、新闻事件、阵容变动" },
      { id: "space", ico: "★", wc: "var(--c-space)", h: "粉丝空间", p: "我的收藏、卡牌库、本地成就" }
    ];
    node.innerHTML =
      title("宇宙入口") +
      '<div class="card" style="margin-bottom:16px"><h2 style="margin:0 0 6px;font-size:18px">不只是日报，是一整个 KPOP 宇宙</h2>' +
      '<p class="muted" style="margin:0;font-size:13px;line-height:1.6">日报与榜单只是其中一个模块。从这里进入音乐、百科、游戏、娱乐与你的专属空间，全部无需登录、数据存于本地。</p></div>' +
      '<div class="world-grid">' +
      worldCards.map(function (w) {
        return '<a class="world-card" href="#/' + w.id + '" style="--wc:' + w.wc + '">' +
          '<span class="wc-ico">' + w.ico + "</span><h3>" + w.h + "</h3><p>" + w.p + '</p><span class="go">→</span></a>';
      }).join("") + "</div>";

    return K.latestDay().then(function (date) {
      return K.loadDay(date).then(function (day) {
        var rows = K.payloadRows(day, "melon") || [];
        var pulse = rows.slice(0, 10);
        node.insertAdjacentHTML("beforeend",
          title("今日脉搏 · Melon Top 10 · " + date) +
          '<div class="pulse">' + pulse.map(function (r) {
            return '<div class="pulse-item"><div class="rk">#' + r.rank + "</div>" +
              '<div class="t">' + K.esc(r.title) + '</div><div class="a">' + K.esc(r.artist) + "</div></div>";
          }).join("") + "</div>");
      });
    });
  };

  /* ============ MUSIC ============ */
  V.music = function (node) {
    var state = { platform: K.store.get("kp_platform", "melon"), grouped: K.store.get("kp_grouped", false) };
    node.innerHTML =
      title("音乐世界") +
      '<div class="row" id="platChips" style="margin-bottom:14px"></div>' +
      '<div class="row" style="margin-bottom:14px"><span class="chip" id="groupToggle">' + (state.grouped ? "✓ 艺人聚合" : "按排名") + "</span></div>" +
      '<div class="card"><ul class="rank-list" id="rankList"><li class="muted">加载中…</li></ul></div>' +
      '<div id="dataId" style="margin-top:12px"></div>';

    var platforms = ["melon", "genie", "bugs", "flo", "vibe", "apple_kr", "spotify_kr", "spotify_global", "circle_kr", "circle_global", "youtube_rank"];
    $("#platChips", node).innerHTML = platforms.map(function (p) {
      return '<span class="chip' + (p === state.platform ? " active" : "") + '" data-p="' + p + '">' + K.PLATFORM_LABEL[p] + "</span>";
    }).join("");

    function bind() {
      Array.prototype.forEach.call($all(".chip", $("#platChips", node)), function (c) {
        c.addEventListener("click", function () {
          state.platform = c.getAttribute("data-p");
          K.store.set("kp_platform", state.platform);
          render();
        });
      });
      $("#groupToggle", node).addEventListener("click", function () {
        state.grouped = !state.grouped;
        K.store.set("kp_grouped", state.grouped);
        render();
      });
    }
    function render() {
      Array.prototype.forEach.call($all(".chip", $("#platChips", node)), function (c) {
        c.classList.toggle("active", c.getAttribute("data-p") === state.platform);
      });
      $("#groupToggle", node).textContent = state.grouped ? "✓ 艺人聚合" : "按排名";
      K.latestDay().then(function (date) {
        return K.loadDay(date).then(function (day) {
          var rows = K.payloadRows(day, state.platform);
          if (!rows || !rows.length) {
            $("#rankList", node).innerHTML = '<li class="muted">该平台今日抓取失败或无数据（已在数据健康中标记）</li>';
            $("#dataId", node).innerHTML = "";
            return;
          }
          var body;
          if (state.grouped) {
            var map = {};
            rows.forEach(function (r) {
              var c = K.resolveEntity(r.artist) || K.norm(r.artist);
              (map[c] = map[c] || { name: r.artist, songs: [] }).songs.push(r);
            });
            body = Object.keys(map).map(function (c) {
              var g = map[c];
              var list = g.songs.map(function (r) { return "#" + r.rank + " " + K.esc(r.title); }).join("<br>");
              return '<li><div class="meta"><div class="t">' + K.esc(g.name) + ' <span class="pill" style="background:var(--surface-3)">' + g.songs.length + " 首在榜</span></div>" +
                '<div class="a" style="white-space:normal">' + list + "</div></div></li>";
            }).join("");
          } else {
            var favs = K.store.get("kp_favs", []);
            var favMap = {}; favs.forEach(function (f) { favMap[f.t + "|" + f.a] = true; });
            body = rows.map(function (r) {
              var key = r.title + "|" + r.artist;
              var faved = !!favMap[key];
              return '<li><span class="num' + (r.rank <= 3 ? " top" : "") + '">' + r.rank + "</span>" +
                '<div class="meta"><div class="t">' + K.esc(r.title) + '</div><div class="a">' + K.esc(r.artist) + "</div></div>" +
                '<button class="fav-btn' + (faved ? " on" : "") + '" data-t="' + K.esc(r.title) + '" data-a="' + K.esc(r.artist) + '" aria-label="收藏">' + (faved ? "★" : "☆") + "</button></li>";
            }).join("");
          }
          $("#rankList", node).innerHTML = body;
          Array.prototype.forEach.call($all(".fav-btn", node), function (b) {
            b.addEventListener("click", function () {
              var list = K.store.get("kp_favs", []);
              var t = b.getAttribute("data-t"), a = b.getAttribute("data-a"), k = t + "|" + a;
              var idx = -1;
              for (var i = 0; i < list.length; i++) { if (list[i].t === t && list[i].a === a) { idx = i; break; } }
              if (idx >= 0) { list.splice(idx, 1); K.toast("已取消收藏"); }
              else { list.push({ t: t, a: a }); K.toast("已加入收藏"); }
              K.store.set("kp_favs", list);
              b.classList.toggle("on", idx < 0);
              b.textContent = idx < 0 ? "★" : "☆";
            });
          });
          var p = day.files[state.platform + ".json"];
          $("#dataId", node).innerHTML = '<div class="card" style="box-shadow:none"><div class="muted" style="font-size:12px;line-height:1.7">' +
            "数据身份证：平台 " + K.esc(K.PLATFORM_LABEL[state.platform]) + " · 抓取链 " + K.esc(p.chain || "—") +
            " · 快照 " + K.esc(date) + " · 行数 " + rows.length +
            "<br>口径：单日快照，仅在同平台同口径内比较，不跨平台混比</div></div>";
        });
      });
    }
    bind();
    render();
  };

  /* ============ PEDIA ============ */
  V.pedia = function (node) {
    node.innerHTML =
      title("百科世界") +
      '<div class="row" style="margin-bottom:14px"><input id="pediaSearch" type="search" placeholder="输入团体/艺人筛选…" style="flex:1;min-width:0;height:46px;border-radius:14px;border:1px solid var(--border);background:var(--surface);color:var(--text);padding:0 16px"></div>' +
      '<div class="row" style="margin-bottom:16px"><span class="chip active" data-mode="list">档案列表</span><span class="chip" data-mode="graph">关系图谱</span><span class="chip" data-mode="gen">代际时间轴</span></div>' +
      '<div id="pediaBody"><div class="card muted">加载中…</div></div>';

    var mode = "list";
    Array.prototype.forEach.call($all(".chip", node), function (c) {
      c.addEventListener("click", function () {
        mode = c.getAttribute("data-mode");
        Array.prototype.forEach.call($all(".chip", node), function (x) { x.classList.toggle("active", x === c); });
        draw();
      });
    });
    $("#pediaSearch", node).addEventListener("input", function () { if (mode === "list") drawList(this.value); });

    function draw() {
      if (mode === "list") drawList($("#pediaSearch", node).value);
      else if (mode === "graph") drawGraph();
      else drawGen();
    }
    function drawList(q) {
      var built = Object.keys(window.KPU_ENTITY_ROSTER);
      var filtered = built.filter(function (c) { return !q || c.toLowerCase().indexOf(q.toLowerCase()) >= 0; }).slice(0, 60);
      $("#pediaBody", node).innerHTML = '<div class="card"><ul class="rank-list">' +
        filtered.map(function (c) {
          return '<li><span class="num">⬡</span><div class="meta"><div class="t">' + K.esc(c.toUpperCase()) + '</div></div></li>';
        }).join("") + "</ul></div>";
    }
    function drawGraph() {
      var svg = '<svg class="graph" viewBox="0 0 600 340" xmlns="http://www.w3.org/2000/svg" style="padding:14px">';
      var center = { x: 300, y: 170 };
      var nodes = [["SM", 120], ["YG", 200], ["JYP", 280], ["HYBE", 360], ["RBW", 440]];
      svg += '<circle cx="300" cy="170" r="34" fill="var(--c-pedia)"/><text x="300" y="176" text-anchor="middle" fill="#0a0b14" font-weight="800">KPOP</text>';
      nodes.forEach(function (n) {
        var rad = (n[1] * Math.PI) / 260;
        var x = 300 + 130 * Math.cos(rad), y = 170 + 120 * Math.sin(rad);
        svg += '<line x1="300" y1="170" x2="' + x + '" y2="' + y + '" stroke="var(--border-strong)"/>' +
          '<circle cx="' + x + '" cy="' + y + '" r="26" fill="var(--surface-3)" stroke="var(--c-pedia)"/>' +
          '<text x="' + x + '" y="' + (y + 4) + '" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="700">' + n[0] + "</text>";
      });
      $("#pediaBody", node).innerHTML = svg + "</svg>" +
        '<p class="muted" style="font-size:12px;margin-top:8px">示意：公司—艺人关系图谱（确定性结构，可扩展为可点击实体）</p>';
    }
    function drawGen() {
      var gens = [
        ["二代", "2007–2011", "少女时代、BIGBANG 等"],
        ["三代", "2012–2017", "MAMAMOO、Davichi 等"],
        ["四代", "2018–2022", "IZ*ONE、aespa 等"],
        ["五代/六代", "2023 起（规则可配置）", "NewJeans、ILLIT、TWS 等"]
      ];
      $("#pediaBody", node).innerHTML = '<div class="card"><div class="timeline">' +
        gens.map(function (g) {
          return '<div class="tl-item"><div class="d">' + g[0] + " · " + g[1] + '</div><div class="x">' + K.esc(g[2]) + "</div></div>";
        }).join("") + "</div></div>" +
        '<p class="muted" style="font-size:12px;margin-top:8px">代际边界由 generation_rules.json 配置，可随粉圈共识迭代，不写死</p>';
    }
    draw();
  };

  /* ============ ARCADE ============ */
  V.arcade = function (node) {
    var game = null;
    var stats = K.store.get("kp_arcade", { score: 0, plays: 0, best: 0, cards: [], achievements: [] });
    function save() { K.store.set("kp_arcade", stats); }

    function menu() {
      var games = [
        { id: "guess", ico: "🎯", h: "猜歌挑战", p: "看艺人与提示，从四个选项找出正确歌曲" },
        { id: "rank", ico: "📊", h: "排名竞猜", p: "判断这首歌在 Melon 的真实排名区间" },
        { id: "cards", ico: "🃏", h: "艺人卡牌", p: "随机抽取艺人卡，建立你的本地收藏" }
      ];
      node.innerHTML =
        title("游戏世界") +
        '<div class="kpi-row" style="margin-bottom:16px"><div class="kpi"><div class="l">累计积分</div><div class="v">' + stats.score + '</div></div>' +
        '<div class="kpi"><div class="l">游玩次数</div><div class="v">' + stats.plays + '</div></div>' +
        '<div class="kpi"><div class="l">卡牌数</div><div class="v">' + stats.cards.length + '</div></div></div>' +
        '<div class="world-grid">' + games.map(function (g) {
          return '<div class="world-card" data-g="' + g.id + '" style="--wc:var(--c-arcade);cursor:pointer"><span class="wc-ico">' + g.ico + "</span><h3>" + g.h + "</h3><p>" + g.p + "</p></div>";
        }).join("") + "</div>";
      Array.prototype.forEach.call($all(".world-card", node), function (c) {
        c.addEventListener("click", function () { start(c.getAttribute("data-g")); });
      });
    }

    function shuffle(a) { return a.map(function (x) { return [Math.random(), x]; }).sort(function (a, b) { return a[0] - b[0]; }).map(function (x) { return x[1]; }); }

    function start(id) {
      game = id;
      K.latestDay().then(K.loadDay).then(function (day) {
        var rows = K.payloadRows(day, "melon") || [];
        if (id === "guess") guessGame(rows);
        else if (id === "rank") rankGame(rows);
        else cardGame(rows);
      });
    }

    function guessGame(rows) {
      var pool = rows.slice(0, 50);
      var target = pool[Math.floor(Math.random() * pool.length)];
      var wrong = shuffle(pool.filter(function (r) { return r.title !== target.title; })).slice(0, 3);
      var options = shuffle([target].concat(wrong));
      node.innerHTML =
        title("猜歌挑战") +
        '<div class="card game-stage"><div class="cardh"><span class="badge-ico">🎯</span><div style="text-align:left"><div class="muted" style="font-size:12px">艺人</div><div style="font-weight:800;font-size:18px">' + K.esc(target.artist) + '</div></div></div>' +
        '<p class="muted" style="font-size:13px">下面哪一首是该艺人的在榜歌曲？</p>' +
        '<div class="opt-grid">' + options.map(function (o) {
          return '<button class="btn" data-t="' + K.esc(o.title) + '">' + K.esc(o.title) + "</button>";
        }).join("") + "</div><div id='gResult' style='margin-top:16px'></div>" +
        '<div class="row" style="margin-top:18px;justify-content:center"><button class="btn" id="back">返回菜单</button><button class="btn primary" id="again">再来一题</button></div></div>';
      Array.prototype.forEach.call($all("button[data-t]", node), function (b) {
        b.addEventListener("click", function () {
          var ok = b.getAttribute("data-t") === target.title;
          stats.plays++;
          if (ok) { stats.score += 10; K.toast("+10 积分"); }
          save();
          $("#gResult", node).innerHTML = ok
            ? '<div class="pill" style="background:color-mix(in srgb,var(--up) 25%,transparent);color:var(--up)">回答正确！</div>'
            : '<div class="pill" style="background:color-mix(in srgb,var(--down) 25%,transparent);color:var(--down)">答错了，正确答案：' + K.esc(target.title) + "</div>";
        });
      });
      $("#back", node).addEventListener("click", menu);
      $("#again", node).addEventListener("click", function () { guessGame(rows); });
    }

    function rankGame(rows) {
      var target = rows[Math.floor(Math.random() * rows.length)];
      var bands = [
        { label: "Top 10", min: 1, max: 10 }, { label: "11–30", min: 11, max: 30 },
        { label: "31–60", min: 31, max: 60 }, { label: "61–100", min: 61, max: 100 }
      ];
      node.innerHTML =
        title("排名竞猜") +
        '<div class="card game-stage"><div class="muted" style="font-size:12px">歌曲</div><div style="font-weight:800;font-size:18px;margin:4px 0 2px">' + K.esc(target.title) + '</div><div class="muted" style="font-size:13px;margin-bottom:14px">' + K.esc(target.artist) + "</div>" +
        '<p class="muted" style="font-size:13px">它在 Melon 排在哪个区间？</p>' +
        '<div class="opt-grid">' + bands.map(function (b) {
          return '<button class="btn" data-b="' + b.min + "-" + b.max + '">' + b.label + "</button>";
        }).join("") + "</div><div id='rResult' style='margin-top:16px'></div>" +
        '<div class="row" style="margin-top:18px;justify-content:center"><button class="btn" id="back">返回菜单</button><button class="btn primary" id="again">再来一题</button></div></div>';
      Array.prototype.forEach.call($all("button[data-b]", node), function (b) {
        b.addEventListener("click", function () {
          var parts = b.getAttribute("data-b").split("-");
          var ok = target.rank >= +parts[0] && target.rank <= +parts[1];
          stats.plays++;
          if (ok) { stats.score += 10; K.toast("+10 积分"); }
          save();
          $("#rResult", node).innerHTML = ok
            ? '<div class="pill" style="background:color-mix(in srgb,var(--up) 25%,transparent);color:var(--up)">正确！实际排名 #' + target.rank + "</div>"
            : '<div class="pill" style="background:color-mix(in srgb,var(--down) 25%,transparent);color:var(--down)">错了，实际排名 #' + target.rank + "</div>";
        });
      });
      $("#back", node).addEventListener("click", menu);
      $("#again", node).addEventListener("click", function () { rankGame(rows); });
    }

    function cardGame(rows) {
      var target = rows[Math.floor(Math.random() * rows.length)];
      var already = stats.cards.indexOf(target.artist) >= 0;
      node.innerHTML =
        title("艺人卡牌") +
        '<div class="card game-stage"><div class="world-card" style="--wc:var(--c-arcade);max-width:280px;margin:0 auto"><span class="wc-ico">🃏</span><h3>' + K.esc(target.artist) + "</h3><p>" + K.esc(target.title) + " · #" + target.rank + "</p></div>" +
        '<div id="cResult" style="margin:16px 0"></div>' +
        '<div class="row" style="justify-content:center"><button class="btn" id="back">返回菜单</button><button class="btn primary" id="draw">再抽一张</button></div></div>';
      if (!already) { stats.cards.push(target.artist); K.toast("解锁新卡牌"); }
      stats.plays++; save();
      $("#cResult", node).innerHTML = already
        ? '<span class="pill" style="background:var(--surface-3)">重复卡牌</span>'
        : '<span class="pill" style="background:color-mix(in srgb,var(--up) 25%,transparent);color:var(--up)">新卡牌已加入空间</span>';
      $("#back", node).addEventListener("click", menu);
      $("#draw", node).addEventListener("click", function () { cardGame(rows); });
    }

    menu();
  };

  /* ============ ENTERTAINMENT ============ */
  V.ent = function (node) {
    node.innerHTML =
      title("娱乐世界") +
      '<div class="card" style="margin-bottom:16px"><h3 style="margin:0 0 8px">回归日历</h3><div id="cal" class="muted" style="font-size:13px">加载中…</div></div>' +
      '<div class="card"><h3 style="margin:0 0 10px">真实娱乐动态（基于榜单变化）</h3><div id="entFeed" class="muted">加载中…</div></div>';

    K.latestDay().then(function (date) {
      return K.loadDay(date).then(function (day) {
        var rows = K.payloadRows(day, "melon") || [];
        $("#cal", node).innerHTML =
          '<div class="timeline"><div class="tl-item"><div class="d">本周</div><div class="x">在榜艺人 ' + rows.length + " 组，回归信息可由 news 数据配置注入</div></div>" +
          '<div class="tl-item"><div class="d">说明</div><div class="x">日历为纯静态框架，不编造未确认行程；接入新闻源后自动填充</div></div></div>';

        var prev = date;
        var d2 = new Date(date); d2.setDate(d2.getDate() - 1);
        var pstr = d2.toISOString().slice(0, 10);
        K.loadDay(pstr).then(function (prevDay) {
          var oldRows = K.payloadRows(prevDay, "melon") || [];
          var oldMap = {}; oldRows.forEach(function (r) { oldMap[r.title + "|" + r.artist] = r; });
          var fresh = rows.filter(function (r) { return !(r.title + "|" + r.artist) in oldMap; }).slice(0, 12);
          $("#entFeed", node).innerHTML = fresh.length
            ? '<div class="timeline">' + fresh.map(function (r) {
              return '<div class="tl-item"><div class="d">新进 Melon #' + r.rank + '</div><div class="x">' + K.esc(r.title) + " — " + K.esc(r.artist) + "</div></div>";
            }).join("") + "</div>"
            : '<div class="muted">今日无新进榜记录</div>';
        }).catch(function () {
          $("#entFeed", node).innerHTML = '<div class="muted">缺少前一日快照，无法对比</div>';
        });
      });
    });
  };

  /* ============ SPACE ============ */
  V.space = function (node) {
    var arcade = K.store.get("kp_arcade", { score: 0, plays: 0, cards: [], achievements: [] });
    var favs = K.store.get("kp_favs", []);
    node.innerHTML =
      title("粉丝空间") +
      '<div class="kpi-row" style="margin-bottom:16px"><div class="kpi"><div class="l">积分</div><div class="v">' + arcade.score + '</div></div>' +
      '<div class="kpi"><div class="l">收藏</div><div class="v">' + favs.length + '</div></div>' +
      '<div class="kpi"><div class="l">卡牌</div><div class="v">' + arcade.cards.length + '</div></div>' +
      '<div class="kpi"><div class="l">游玩</div><div class="v">' + arcade.plays + '</div></div></div>' +
      '<div class="card" style="margin-bottom:16px"><h3 style="margin:0 0 10px">我的卡牌库</h3><div id="cardLib"></div></div>' +
      '<div class="card" style="margin-bottom:16px"><h3 style="margin:0 0 10px">我的收藏</h3><div id="favLib"></div></div>' +
      '<a class="btn" href="#/portal" style="width:100%">返回门户</a>';

    $("#cardLib", node).innerHTML = arcade.cards.length
      ? '<div class="grid">' + arcade.cards.map(function (c) {
        return '<div class="world-card" style="--wc:var(--c-space);min-height:90px"><h3 style="margin:0;font-size:14px">' + K.esc(c) + "</h3></div>";
      }).join("") + "</div>"
      : '<div class="muted" style="font-size:13px">还没有卡牌，去游戏世界抽取</div>';
    $("#favLib", node).innerHTML = favs.length
      ? '<ul class="rank-list">' + favs.map(function (f) {
        return '<li><div class="meta"><div class="t">' + K.esc(f.t) + '</div><div class="a">' + K.esc(f.a) + "</div></div></li>";
      }).join("") + "</ul>"
      : '<div class="muted" style="font-size:13px">在音乐榜单中可加入收藏（本地保存，无需登录）</div>';
  };

  window.KPU_ENTITY_ROSTER = {
    aespa: 1, blackpink: 1, ive: 1, bts: 1, exo: 1, newjeans: 1, nmixx: 1, enhypen: 1,
    ateez: 1, got7: 1, day6: 1, mamamoo: 1, bigbang: 1, akmu: 1, tws: 1, cortis: 1,
    hearts2hearts: 1, rescene: 1, kiiikiii: 1, plave: 1, bestie: 1, epikhigh: 1,
    dynamicduo: 1, allday: 1, davichi: 1, "le sserafim": 1, gidle: 1, txt: 1, illit: 1
  };
})();
