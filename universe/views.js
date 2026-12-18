/* K-PULSE UNIVERSE views
 * 六世界：门户 / 音乐 / 百科 / 游戏 / 娱乐 / 我的
 * 文案走 i18n（zh/en/ko），行为写入 brain，全部数据来自同源加密包。
 */
(function () {
  "use strict";
  var K = window.KPU;
  var V = window.KPU_VIEWS;
  var T = window.KPU_I18N;
  var B = window.KPU_BRAIN;

  function $(s, r) { return (r || document).querySelector(s); }
  function $all(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function title(t) { return '<div class="section-title"><span class="bar"></span>' + T.t(t) + "</div>"; }
  function go(p) { location.hash = "#/" + p; }
  function empty(msg, sub) {
    return '<div class="empty-state"><div class="big">◌</div><div>' + T.t(msg) + "</div>" +
      (sub ? '<div class="muted tiny" style="margin-top:6px">' + T.t(sub) + "</div>" : "") + "</div>";
  }
  function pct(a, b) { return b ? Math.round((a / b) * 100) : 0; }

  /* =========================================================
   * PORTAL
   * ======================================================= */
  V.portal = function (node) {
    var cards = [
      { id: "music", ico: "♫", c: "var(--c-music)", h: "nav.music", p: "music.tab.chart" },
      { id: "pedia", ico: "⬡", c: "var(--c-pedia)", h: "nav.pedia", p: "pedia.tab.list" },
      { id: "arcade", ico: "🎮", c: "var(--c-arcade)", h: "nav.arcade", p: "arcade.guess" },
      { id: "ent", ico: "✦", c: "var(--c-ent)", h: "nav.ent", p: "ent.title" },
      { id: "space", ico: "★", c: "var(--c-space)", h: "nav.space", p: "space.title" }
    ];
    node.innerHTML =
      '<div class="hero-card">' +
        '<div class="hero-kicker">' + T.t("portal.kicker") + "</div>" +
        '<h1 class="hero-title">' + T.t("portal.title1") + "<br><span>" + T.t("portal.title2") + "</span></h1>" +
        '<p class="hero-sub">' + T.t("portal.sub") + "</p>" +
        '<div class="hero-stats" id="heroStats"></div>' +
      "</div>" +
      '<div class="world-grid">' + cards.map(function (w) {
        return '<a class="world-card" href="#/' + w.id + '" style="--wc:' + w.c + '">' +
          '<span class="wc-ico">' + w.ico + '</span><h3>' + T.t(w.h) + '</h3><p>' + T.t(w.p) + '</p><span class="go">→</span></a>';
      }).join("") + "</div>" +
      '<div id="pulseBox"></div>';

    var heroStats = $("#heroStats", node), pulseBox = $("#pulseBox", node);
    K.loadKB().then(function (kb) {
      var s = kb.stats || {};
      heroStats.innerHTML = [
        ["portal.stat.entities", s.entities || 0], ["portal.stat.bio", s.withBio || 0],
        ["portal.stat.alias", s.aliasCount || 0], ["portal.stat.songs", s.withSongs || 0],
        ["portal.stat.gen", s.withGen || 0]
      ].map(function (x) {
        return '<div class="hs"><b>' + x[1] + '</b><span>' + T.t(x[0]) + "</span></div>";
      }).join("");
    }).catch(function () {
      heroStats.innerHTML = '<div class="hs"><b>—</b><span>' + T.t("common.loading") + "</span></div>";
    });

    K.latestDay().then(function (date) {
      return K.loadDay(date).then(function (day) {
        var available = K.dayPlatforms(day);
        var platform = available.includes("melon") ? "melon" : available[0];
        var rows = K.payloadRows(day, platform) || [];
        pulseBox.innerHTML =
          title("portal.pulse") + " · " + K.esc(date) + " · " + K.esc(K.PLATFORM_LABEL[platform] || platform) +
          '<div class="pulse">' + rows.slice(0, 5).map(function (r) {
            return '<a class="pulse-item" href="#/music"><div class="rk">#' + r.rank + "</div>" +
              '<div class="t">' + K.esc(r.title) + '</div><div class="a">' + K.esc(r.artist) + "</div></a>";
          }).join("") + "</div>" +
          '<a class="link-row" href="../index.html">' + T.t("portal.toBoard") + "</a>";
      });
    }).catch(function () {
      pulseBox.innerHTML = title("portal.pulse") + empty("portal.offline", "portal.offlineSub");
    });
  };

  /* =========================================================
   * MUSIC
   * ======================================================= */
  V.music = function (node, r) {
    var tab = r.sub === "daily" ? "daily" : r.sub === "career" ? "career" : "chart";
    var state = {
      platform: K.store.get("kp_platform", "melon"),
      available: null,
      request: 0,
      grouped: K.store.get("kp_grouped", true),
      entity: K.store.get("kp_career", "")
    };

    node.innerHTML =
      title("nav.music") +
      '<div class="tabs">' +
        '<button class="tab' + (tab === "chart" ? " on" : "") + '" data-tab="chart">' + T.t("music.tab.chart") + "</button>" +
        '<button class="tab' + (tab === "daily" ? " on" : "") + '" data-tab="daily">' + T.t("music.tab.daily") + "</button>" +
        '<button class="tab' + (tab === "career" ? " on" : "") + '" data-tab="career">' + T.t("music.tab.career") + "</button>" +
      "</div>" +
      '<div id="mBody"></div>';

    $all(".tab", node).forEach(function (b) {
      b.addEventListener("click", function () { go("music/" + b.getAttribute("data-tab")); });
    });

    var body = $("#mBody", node);
    if (tab === "chart") chart();
    else if (tab === "daily") daily();
    else career();

    function chart() {
      var request = ++state.request;
      var plats = state.available || K.kb().plats || [];

      body.innerHTML =
        '<div class="row wrap" id="platChips" style="margin-bottom:12px">' + plats.map(function (p) {
          return '<button class="chip' + (p === state.platform ? " active" : "") + '" data-p="' + K.esc(p) + '">' +
            K.esc(K.PLATFORM_LABEL[p] || p) + "</button>";
        }).join("") + "</div>" +
        '<div class="row" style="margin-bottom:12px">' +
          '<button class="chip' + (state.grouped ? " active" : "") + '" id="gToggle">' +
            T.t(state.grouped ? "music.grouped" : "music.ungrouped") + "</button>" +
          '<span class="muted tiny" style="margin-left:auto" id="dataMeta"></span>' +
        "</div>" +
        '<div class="card"><ul class="rank-list" id="rankList"><li class="muted">' + T.t("common.loading") + "</li></ul></div>" +
        '<div id="dataId" style="margin-top:12px"></div>';

      $all("#platChips .chip", body).forEach(function (c) {
        c.addEventListener("click", function () {
          state.platform = c.getAttribute("data-p");
          K.store.set("kp_platform", state.platform);
          B.log("platform", null, state.platform);
          chart();
        });
      });
      $("#gToggle", body).addEventListener("click", function () {
        state.grouped = !state.grouped;
        K.store.set("kp_grouped", state.grouped);
        chart();
      });

      Promise.all([K.latestDay(), K.loadKB().catch(function () {})]).then(function (a) {
        var date = a[0];
        return K.loadDay(date).then(function (day) {
          if (request !== state.request || !body.isConnected) return;
          var available = K.dayPlatforms(day);
          if (!state.available) {
            state.available = available;
            if (!available.includes(state.platform)) state.platform = available[0];
            chart();
            return;
          }
          paint(date, day);
        });
      }).catch(function () {
        if (request === state.request && body.isConnected) $("#rankList", body).innerHTML = empty("music.chartFail");
      });

      function paint(date, day) {
        var rows = K.payloadRows(day, state.platform);
        if ($("#dataMeta", body)) $("#dataMeta", body).textContent = date;
        if (!rows || !rows.length) {
          $("#rankList", body).innerHTML = '<li class="muted" style="padding:18px">' + T.t("music.platformFail") + "</li>";
          $("#dataId", body).innerHTML = "";
          return;
        }
        var favs = K.store.get("kp_favs", []);
        var favMap = {};
        favs.forEach(function (f) { favMap[f.t + "|" + f.a] = true; });

        if (state.grouped) {
          var map = {}, order = [];
          rows.forEach(function (row) {
            var key = K.canon(row.artist);
            var c = key || "raw:" + K.norm(row.artist);
            if (!map[c]) { map[c] = { key: key, name: row.artist, rows: [], gen: "" }; order.push(c); }
            map[c].rows.push(row);
          });
          order.sort(function (a, b) { return map[a].rows[0].rank - map[b].rows[0].rank; });
          $("#rankList", body).innerHTML = order.map(function (c) {
            var g = map[c];
            var best = g.rows[0];
            var extra = g.rows.length > 1 ? ' <span class="pill soft">' + g.rows.length + " " + T.t("common.songs") + "</span>" : "";
            var list = g.rows.slice(0, 4).map(function (x) {
              return '<span class="songline">#' + x.rank + " " + K.esc(x.title) + "</span>";
            }).join("");
            return '<li class="agg-row" data-key="' + K.esc(g.key || "") + '">' +
              '<span class="num' + (best.rank <= 3 ? " top" : "") + '">' + best.rank + "</span>" +
              '<div class="meta"><div class="t">' + K.esc(g.name) + extra + "</div>" +
              '<div class="a songlines">' + list + "</div></div>" +
              '<span class="chev">' + (g.key ? "›" : "") + "</span></li>";
          }).join("");
        } else {
          $("#rankList", body).innerHTML = rows.map(function (row) {
            var key = row.title + "|" + row.artist;
            var on = !!favMap[key];
            return '<li><span class="num' + (row.rank <= 3 ? " top" : "") + '">' + row.rank + "</span>" +
              '<div class="meta"><div class="t">' + K.esc(row.title) + '</div><div class="a">' + K.esc(row.artist) + "</div></div>" +
              '<button class="fav-btn' + (on ? " on" : "") + '" data-t="' + K.esc(row.title) + '" data-a="' + K.esc(row.artist) + '">' + (on ? "★" : "☆") + "</button></li>";
          }).join("");
          $all(".fav-btn", body).forEach(function (b) {
            b.addEventListener("click", function () {
              var t = b.getAttribute("data-t"), a = b.getAttribute("data-a");
              var list = K.store.get("kp_favs", []);
              var idx = -1;
              for (var i = 0; i < list.length; i++) if (list[i].t === t && list[i].a === a) { idx = i; break; }
              if (idx >= 0) { list.splice(idx, 1); B.log("unfav", a); K.toast("✕"); }
              else { list.push({ t: t, a: a }); B.log("fav", a); K.toast("★"); }
              K.store.set("kp_favs", list);
              chart();
            });
          });
        }
        $all(".agg-row", body).forEach(function (li) {
          li.addEventListener("click", function () {
            var key = li.getAttribute("data-key");
            if (key) {
              B.log("view", key, "");
              go("pedia/" + encodeURIComponent(key));
            }
          });
        });

        var p = day.files[state.platform + ".json"] || {};
        $("#dataId", body).innerHTML =
          '<div class="card flat"><div class="muted tiny">' + T.t("music.dataId") + " · " +
          K.esc(K.PLATFORM_LABEL[state.platform] || state.platform) + " · " + T.t("music.chain") + " " +
          K.esc(p.chain || "—") + " · " + T.t("music.snapshot") + " " + K.esc(date) + " · " +
          T.t("music.rows") + " " + rows.length + "<br>" + T.t("music.rule") +
          (p.sources || []).map(function (url) {
            return '<a href="' + K.esc(url) + '" class="inline-link" target="_blank" rel="noopener"> ' + T.t("music.viewRaw") + "</a>";
          }).join(" · ") + "</div></div>";
      }
    }

    function daily() {
      body.innerHTML = '<div class="card"><div class="muted">' + T.t("common.loading") + "</div></div>";
      K.latestDay().then(function (date) {
        return K.loadDay(date).then(function (day) {
          return K.prevDays(date, 1).then(function (prevList) {
            var prev = prevList[prevList.length - 1];
            if (!prev) return paintDate(date, day, null, null);
            return K.loadDay(prev).then(function (pday) { paintDate(date, day, prev, pday); });
          });
        });
      }).catch(function () { body.innerHTML = empty("ent.fail"); });

      function paintDate(date, day, prevDate, pday) {
        var plats = K.dayPlatforms(day);
        var okCount = 0, cards = [];
        plats.forEach(function (p) {
          var rows = K.payloadRows(day, p);
          if (rows && rows.length) okCount++;
          cards.push('<div class="mini"><div class="mi-t">' + K.esc(K.PLATFORM_LABEL[p] || p) + "</div>" +
            '<div class="mi-v">' + (rows ? rows.length : 0) + '</div>' +
            '<div class="mi-s">' + T.t(rows ? "common.online" : "common.noData") + "</div></div>");
        });

        var moves = [];
        if (pday) {
          plats.forEach(function (p) {
            var now = K.payloadRows(day, p) || [];
            var old = K.payloadRows(pday, p) || [];
            var oldSet = {}, nowSet = {};
            old.forEach(function (x) { oldSet[K.norm(x.title) + "@" + K.norm(x.artist)] = x.rank; });
            now.forEach(function (x) { nowSet[K.norm(x.title) + "@" + K.norm(x.artist)] = x.rank; });
            now.forEach(function (x) {
              var kk = K.norm(x.title) + "@" + K.norm(x.artist);
              if (!(kk in oldSet)) moves.push({ kind: "in", plat: p, t: x.title, a: x.artist, rank: x.rank });
              else if (oldSet[kk] - x.rank >= 10) moves.push({ kind: "up", plat: p, t: x.title, a: x.artist, rank: x.rank, d: oldSet[kk] - x.rank });
            });
            old.forEach(function (x) {
              var kk = K.norm(x.title) + "@" + K.norm(x.artist);
              if (!(kk in nowSet)) moves.push({ kind: "out", plat: p, t: x.title, a: x.artist, rank: x.rank });
            });
          });
        }
        var ins = moves.filter(function (m) { return m.kind === "in"; }).slice(0, 8);
        var ups = moves.filter(function (m) { return m.kind === "up"; }).sort(function (a, b) { return b.d - a.d; }).slice(0, 8);
        var outs = moves.filter(function (m) { return m.kind === "out"; }).slice(0, 6);

        function mv(list, kind) {
          if (!list.length) return '<div class="muted tiny">' + T.t("common.none") + "</div>";
          return list.map(function (m) {
            var klabel = kind === "in" ? T.t("music.daily.new") : kind === "up" ? "↑" + m.d : T.t("music.daily.out");
            return '<div class="mv"><span class="mv-k ' + kind + '">' + klabel + "</span>" +
              '<span class="mv-t">' + K.esc(m.t) + '</span><span class="mv-a">' + K.esc(m.a) +
              '</span><span class="mv-p">' + K.esc(K.PLATFORM_LABEL[m.plat] || m.plat) + " #" + m.rank + "</span></div>";
          }).join("");
        }

        body.innerHTML =
          '<div class="card"><div class="row" style="justify-content:space-between;align-items:baseline">' +
            "<h3 style=\"margin:0\">" + date + " " + T.t("music.daily.snapshot") + "</h3>" +
            '<span class="pill soft">' + okCount + "/" + plats.length + " " + T.t("music.daily.platforms") + "</span></div>" +
            '<div class="mini-grid" style="margin-top:12px">' + cards.join("") + "</div></div>" +
          '<div class="card"><h3 style="margin:0 0 10px">' + T.t("music.daily.new") + "</h3>" + mv(ins, "in") + "</div>" +
          '<div class="card"><h3 style="margin:0 0 10px">' + T.t("music.daily.up") + "</h3>" + mv(ups, "up") + "</div>" +
          '<div class="card"><h3 style="margin:0 0 10px">' + T.t("music.daily.out") + "</h3>" + mv(outs, "out") + "</div>" +
          '<div class="card flat"><div class="muted tiny">' + T.t("music.daily.rule") +
            (prevDate ? T.t("music.daily.base") + " " + prevDate : T.t("music.daily.onlyToday")) +
            '。<a href="../daily/' + date + '.html" class="inline-link">' + T.t("music.daily.raw") + "</a></div></div>";
      }
    }

    function career() {
      body.innerHTML = '<div class="card"><div class="muted">' + T.t("common.loadingKb") + "</div></div>";
      K.loadKB().then(function (kb) {
        var list = kb.list.filter(function (e) { return e.songs && e.songs.length; });
        if (!list.length) { body.innerHTML = empty("career.noSongs"); return; }
        if (!state.entity || !kb.byKey[state.entity]) state.entity = list[0].k;
        var cur = kb.byKey[state.entity];

        body.innerHTML =
          '<div class="row" style="margin-bottom:12px">' +
            '<input id="cSearch" type="search" ' +
              'style="flex:1;min-width:0;height:44px;border-radius:12px;border:1px solid var(--border);background:var(--surface);color:var(--text);padding:0 14px">' +
          "</div>" +
          '<div class="row wrap" id="cQuick" style="margin-bottom:14px"></div><div id="cBody"></div>';
        $("#cSearch", body).placeholder = T.t("career.search");

        $("#cQuick", body).innerHTML = list.slice(0, 8).map(function (e) {
          return '<button class="chip' + (e.k === state.entity ? " active" : "") + '" data-k="' + K.esc(e.k) + '">' + K.esc(e.n) + "</button>";
        }).join("");
        $all("#cQuick .chip", body).forEach(function (b) {
          b.addEventListener("click", function () {
            state.entity = b.getAttribute("data-k");
            K.store.set("kp_career", state.entity);
            B.log("career", state.entity);
            career();
          });
        });
        $("#cSearch", body).addEventListener("input", function () {
          var q = this.value.trim().toLowerCase();
          if (!q) return;
          var hit = list.filter(function (e) { return String(e.n).toLowerCase().indexOf(q) >= 0; })[0];
          if (hit) { state.entity = hit.k; K.store.set("kp_career", hit.k); career(); }
        });

        var songs = cur.songs.slice(0, 20);
        var best = cur.songs.reduce(function (m, s) { return s.b && (!m || s.b < m) ? s.b : m; }, 0);
        var totalDays = cur.songs.reduce(function (a, s) { return a + (s.d || 0); }, 0);

        $("#cBody", body).innerHTML =
          '<div class="card"><div class="row" style="justify-content:space-between;align-items:flex-start">' +
            "<div><h3 style=\"margin:0 0 4px\">" + K.esc(cur.n) + "</h3>" +
            '<div class="muted tiny">' + K.esc([cur.t, cur.g, cur.co].filter(Boolean).join(" · ")) + "</div></div>" +
            '<a class="btn sm" href="#/pedia/' + encodeURIComponent(cur.k) + '">' + T.t("career.archive") + "</a></div>" +
            '<div class="kpi-row" style="margin-top:14px">' +
              '<div class="kpi"><div class="l">' + T.t("common.peak") + '</div><div class="v">#' + (best || "—") + "</div></div>" +
              '<div class="kpi"><div class="l">' + T.t("common.songs") + '</div><div class="v">' + cur.songs.length + "</div></div>" +
              '<div class="kpi"><div class="l">' + T.t("career.totalDays") + '</div><div class="v">' + totalDays + "</div></div>" +
            "</div></div>" +
          '<div class="card"><h3 style="margin:0 0 10px">' + T.t("music.songHistory") + "</h3>" +
            songs.map(function (s) {
              return '<div class="career-row"><div class="cr-main"><div class="t">' + K.esc(s.t) + "</div>" +
                '<div class="a tiny muted">' + T.t("career.peakOn") + " #" + s.b + " · " +
                K.esc(K.PLATFORM_LABEL[s.bp] || s.bp) + " · " + s.d + " " + T.t("common.days") + "</div></div>" +
                K.spark(s.h) + "</div>";
            }).join("") + "</div>" +
          '<div class="card flat"><div class="muted tiny">' + T.t("career.rule") +
            K.esc((K.kb().dates || []).join(" ~ ")) + "</div></div>";
      }).catch(function () { body.innerHTML = empty("search.kbFail"); });
    }
  };

  /* =========================================================
   * PEDIA
   * ======================================================= */
  V.pedia = function (node, r) {
    if (r.sub && r.sub !== "graph" && r.sub !== "gen") return detail(node, r.sub);

    var mode = r.sub === "graph" ? "graph" : r.sub === "gen" ? "gen" : "list";
    node.innerHTML =
      title("nav.pedia") +
      '<div class="row" style="margin-bottom:12px">' +
        '<input id="pSearch" type="search" data-i18n-ph="pedia.search" ' +
          'style="flex:1;min-width:0;height:46px;border-radius:14px;border:1px solid var(--border);background:var(--surface);color:var(--text);padding:0 16px">' +
      "</div>" +
      '<div class="tabs sm">' +
        '<button class="tab' + (mode === "list" ? " on" : "") + '" data-m="list">' + T.t("pedia.tab.list") + "</button>" +
        '<button class="tab' + (mode === "graph" ? " on" : "") + '" data-m="graph">' + T.t("pedia.tab.graph") + "</button>" +
        '<button class="tab' + (mode === "gen" ? " on" : "") + '" data-m="gen">' + T.t("pedia.tab.gen") + "</button>" +
      "</div>" +
      '<div id="pBody"><div class="card muted">' + T.t("common.loadingKb") + "</div></div>";
    $("#pSearch", node).placeholder = T.t("pedia.search");

    $all(".tab", node).forEach(function (b) {
      b.addEventListener("click", function () {
        var m = b.getAttribute("data-m");
        go(m === "list" ? "pedia" : "pedia/" + m);
      });
    });

    var pBody = $("#pBody", node);
    var filter = "all";

    K.loadKB().then(function (kb) {
      if (mode === "list") listMode(kb);
      else if (mode === "graph") graphMode(kb);
      else genMode(kb);
    }).catch(function () { pBody.innerHTML = empty("pedia.loadFail", "pedia.loadFailSub"); });

    function listMode(kb) {
      pBody.innerHTML =
        '<div class="row wrap" id="pFilters" style="margin-bottom:12px">' +
          '<button class="chip active" data-f="all">' + T.t("common.all") + "</button>" +
          '<button class="chip" data-f="group">' + T.t("common.group") + "</button>" +
          '<button class="chip" data-f="solo">' + T.t("common.solo") + "</button>" +
          '<button class="chip" data-f="songs">' + T.t("pedia.f.songs") + "</button>" +
          '<button class="chip" data-f="bio">' + T.t("pedia.f.bio") + "</button>" +
        "</div>" +
        '<div class="muted tiny" id="pCount" style="margin-bottom:8px"></div>' +
        '<div class="card"><ul class="rank-list" id="pList"></ul></div>';

      var q = "";
      $("#pSearch", node).addEventListener("input", function () { q = this.value.trim().toLowerCase(); paint(); });
      $all("#pFilters .chip", pBody).forEach(function (c) {
        c.addEventListener("click", function () {
          $all("#pFilters .chip", pBody).forEach(function (x) { x.classList.remove("active"); });
          c.classList.add("active");
          filter = c.getAttribute("data-f");
          paint();
        });
      });

      function match(e) {
        if (filter === "group" && !/团|组合|unit|乐队|group/i.test(e.t || "")) return false;
        if (filter === "solo" && !/个人|solo|歌手/i.test(e.t || "")) return false;
        if (filter === "songs" && !(e.songs && e.songs.length)) return false;
        if (filter === "bio" && !(e.bio && e.bio.length > 60)) return false;
        if (!q) return true;
        if (String(e.n).toLowerCase().indexOf(q) >= 0) return true;
        for (var i = 0; i < e.a.length && i < 12; i++) {
          if (String(e.a[i]).toLowerCase().indexOf(q) >= 0) return true;
        }
        return false;
      }

      function paint() {
        var rows = kb.list.filter(match).slice(0, 200);
        $("#pCount", pBody).textContent = T.t("pedia.count", { n: kb.list.length, m: rows.length });
        $("#pList", pBody).innerHTML = rows.length ? rows.map(function (e) {
          var badge = e.g ? '<span class="pill soft">' + K.esc(e.g) + "</span>" : "";
          var s = e.songs && e.songs.length ? '<span class="pill soft">' + e.songs.length + " " + T.t("common.songs") + "</span>" : "";
          return '<li class="ent-row" data-k="' + K.esc(e.k) + '">' +
            '<span class="avatar">' + K.esc(String(e.n).slice(0, 1).toUpperCase()) + "</span>" +
            '<div class="meta"><div class="t">' + K.esc(e.n) + " " + badge + s + "</div>" +
            '<div class="a">' + K.esc([e.t, e.co, e.deb].filter(Boolean).join(" · ") || T.t("pedia.pending")) + "</div></div>" +
            '<span class="chev">›</span></li>';
        }).join("") : '<li class="muted" style="padding:16px">' + T.t("pedia.noMatch") + "</li>";
        $all(".ent-row", pBody).forEach(function (li) {
          li.addEventListener("click", function () {
            B.log("view", li.getAttribute("data-k"), "");
            go("pedia/" + encodeURIComponent(li.getAttribute("data-k")));
          });
        });
      }
      paint();
    }

    function graphMode(kb) {
      var byCo = {};
      kb.list.forEach(function (e) {
        if (!e.co) return;
        var key = String(e.co).split(/[（(]/)[0].replace(/有限公司|娱乐|Entertainment|entertainment/g, "").trim();
        if (!key || key.length > 24) return;
        (byCo[key] = byCo[key] || []).push(e);
      });
      var tops = Object.keys(byCo).map(function (c) { return { co: c, n: byCo[c].length }; })
        .sort(function (a, b) { return b.n - a.n; }).slice(0, 10);
      var W = 640, H = 380, cx = W / 2, cy = H / 2;
      var svg = '<svg viewBox="0 0 ' + W + " " + H + '" class="graph" role="img" aria-label="' + T.t("pedia.graphTitle") + '">';
      svg += '<circle cx="' + cx + '" cy="' + cy + '" r="42" fill="var(--c-pedia)"/>' +
        '<text x="' + cx + '" y="' + (cy + 5) + '" text-anchor="middle" font-size="14" font-weight="800" fill="#0a0b14">KPOP</text>';
      tops.forEach(function (t, i) {
        var ang = (-90 + i * (360 / tops.length)) * Math.PI / 180;
        var x = cx + Math.cos(ang) * 150, y = cy + Math.sin(ang) * 150;
        svg += '<line x1="' + cx + '" y1="' + cy + '" x2="' + x.toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="var(--border-strong)"/>' +
          '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (16 + Math.min(t.n, 18)) + '" fill="var(--surface-3)" stroke="var(--c-pedia)"/>' +
          '<text x="' + x.toFixed(1) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">' +
          K.esc(t.co.length > 8 ? t.co.slice(0, 8) : t.co) + "</text>" +
          '<text x="' + x.toFixed(1) + '" y="' + (y + 17).toFixed(1) + '" text-anchor="middle" font-size="9" fill="var(--text-dim)">' + t.n + "</text>";
      });
      svg += "</svg>";
      pBody.innerHTML =
        '<div class="card">' + svg + "</div>" +
        '<div class="card"><h3 style="margin:0 0 10px">' + T.t("pedia.graphTop") + "</h3><ul class=\"rank-list\">" +
        tops.map(function (t, i) {
          return '<li><span class="num">' + (i + 1) + '</span><div class="meta"><div class="t">' + K.esc(t.co) +
            '</div><div class="a">' + byCo[t.co].slice(0, 4).map(function (e) { return K.esc(e.n); }).join(" · ") + "</div></div>" +
            '<span class="pill soft">' + t.n + "</span></li>";
        }).join("") + "</ul></div>" +
        '<div class="card flat"><div class="muted tiny">' + T.t("pedia.graphRule") + "</div></div>";
    }

    function genMode(kb) {
      var order = kb.generations || [];
      var buckets = Object.create(null);
      kb.list.forEach(function (e) {
        if (!e.g) return;
        if (!order.includes(e.g)) return;
        (buckets[e.g] = buckets[e.g] || []).push(e);
      });
      var max = Math.max.apply(null, order.map(function (o) { return (buckets[o] || []).length; }).concat([1]));
      var total = order.reduce(function (a, o) { return a + (buckets[o] || []).length; }, 0);
      pBody.innerHTML =
        '<div class="card"><h3 style="margin:0 0 12px">' + T.t("pedia.genTitle") + "</h3>" +
        order.map(function (o) {
          var n = (buckets[o] || []).length;
          return '<div class="genrow"><div class="gl">' + K.esc(o) + '</div><div class="gbar"><i style="width:' + pct(n, max) + '%"></i></div>' +
            '<div class="gn">' + n + "</div></div>";
        }).join("") +
        '<div class="muted tiny" style="margin-top:10px">' + T.t("pedia.genRule1", { n: total }) + "</div></div>" +
        order.filter(function (o) { return buckets[o] && buckets[o].length; }).map(function (o) {
          return '<div class="card"><h3 style="margin:0 0 10px">' + K.esc(o) + ' <span class="pill soft">' + buckets[o].length + "</span></h3>" +
            '<div class="tagwrap">' + buckets[o].slice(0, 40).map(function (e) {
              return '<a class="tag plain" href="#/pedia/' + encodeURIComponent(e.k) + '">' + K.esc(e.n) + "</a>";
            }).join("") + "</div></div>";
        }).join("") +
        '<div class="card flat"><div class="muted tiny">' + T.t("pedia.genRule2") + "</div></div>";
    }
  };

  function detail(node, key) {
    node.innerHTML = '<div class="card muted">' + T.t("common.loadingArchive") + "</div>";
    K.loadKB().then(function (kb) {
      var e = kb.byKey[key];
      if (!e) { node.innerHTML = empty("pedia.notFound", "pedia.notFoundSub"); return; }
      B.log("view", key, e.g || "");

      var mem = e.mem || [];
      var songs = (e.songs || []).slice(0, 20);
      var aliases = (e.a || []).filter(function (x) { return K.norm(x) !== K.norm(e.k); }).slice(0, 8);
      var lastDate = (kb.dates || []).slice(-1)[0] || "";

      node.innerHTML =
        '<div class="back-row"><a href="#/pedia">' + T.t("pedia.back") + "</a></div>" +
        '<div class="card hero-ent"><div class="he-top"><span class="avatar lg">' + K.esc(String(e.n).slice(0, 1).toUpperCase()) + "</span>" +
          "<div><h2 style=\"margin:0 0 4px\">" + K.esc(e.n) + "</h2>" +
          '<div class="muted tiny">' + K.esc([e.t, e.g, e.co, e.deb].filter(Boolean).join(" · ")) + "</div></div></div>" +
          (aliases.length ? '<div class="tagwrap" style="margin-top:10px">' + aliases.map(function (a) {
            return '<span class="tag plain">' + K.esc(a) + "</span>";
          }).join("") + "</div>" : "") +
          '<div class="kpi-row" style="margin-top:14px">' +
            '<div class="kpi"><div class="l">' + T.t("common.songs") + '</div><div class="v">' + (e.nSongs || 0) + "</div></div>" +
            '<div class="kpi"><div class="l">' + T.t("common.peak") + '</div><div class="v">' + (e.best ? "#" + e.best : "—") + "</div></div>" +
            '<div class="kpi"><div class="l">' + T.t("common.members") + '</div><div class="v">' + mem.length + "</div></div>" +
          "</div>" +
          '<div class="row" style="margin-top:12px;gap:8px">' +
            '<a class="btn sm" href="#/music/career">' + T.t("common.career") + "</a>" +
            (lastDate ? '<a class="btn sm" href="../daily/' + lastDate + '.html">' + T.t("common.agent") + "</a>" : "") +
            (e.site ? '<a class="btn sm" href="' + K.esc(e.site) + '" target="_blank" rel="noopener">' + T.t("common.official") + "</a>" : "") +
          "</div></div>" +
        (e.bio ? '<div class="card"><h3 style="margin:0 0 8px">' + T.t("pedia.bio") + "</h3><p class=\"prose\">" + K.esc(e.bio) + "</p>" +
          (e.meta ? '<div class="muted tiny" style="margin-top:8px">' + K.esc(e.meta) + "</div>" : "") + "</div>" : "") +
        (e.tl && e.tl.length ? '<div class="card"><h3 style="margin:0 0 10px">' + T.t("pedia.timeline") + "</h3><div class=\"timeline\">" +
          e.tl.map(function (x) {
            return '<div class="tl-item"><div class="d">' + K.esc(x[0]) + '</div><div class="x">' + K.esc(x[1]) + "</div></div>";
          }).join("") + "</div></div>" : "") +
        (mem.length ? '<div class="card"><h3 style="margin:0 0 10px">' + T.t("common.members") + ' <span class="pill soft">' + mem.length + "</span></h3>" +
          '<div class="mem-grid">' + mem.map(function (m) {
            var sub = [m.pos, m.nat, m.b].filter(Boolean).join(" · ");
            return '<div class="mem"><div class="m-n">' + K.esc(m.name) + "</div>" +
              (m.title && m.title !== m.name ? '<div class="m-t">' + K.esc(m.title) + "</div>" : "") +
              (sub ? '<div class="m-s">' + K.esc(sub) + "</div>" : "") +
              (m.bio ? '<details><summary>' + T.t("pedia.memberHistory") + "</summary><p class=\"prose tiny\">" + K.esc(m.bio) + "</p></details>" : "") +
              "</div>";
          }).join("") + "</div></div>" : "") +
        (e.al && e.al.length ? '<div class="card"><h3 style="margin:0 0 10px">' + T.t("pedia.albums") + ' <span class="pill soft">' + e.al.length + "</span></h3>" +
          '<div class="album-list">' + e.al.slice(0, 24).map(function (a) {
            return '<div class="al"><span class="al-d">' + K.esc(a[0] || "") + '</span><span class="al-k">' + K.esc(a[1] || "") +
              '</span><span class="al-t">' + K.esc(a[2] || "") + "</span></div>";
          }).join("") + "</div></div>" : "") +
        (songs.length ? '<div class="card"><h3 style="margin:0 0 10px">' + T.t("pedia.chart") + ' <span class="pill soft">' + (e.nSongs || 0) + "</span></h3>" +
          songs.map(function (s) {
            return '<div class="career-row"><div class="cr-main"><div class="t">' + K.esc(s.t) + "</div>" +
              '<div class="a tiny muted">' + T.t("career.peakOn") + " #" + s.b + " · " + K.esc(K.PLATFORM_LABEL[s.bp] || s.bp) + " · " + s.d + " " + T.t("common.days") + "</div></div>" +
              K.spark(s.h) + "</div>";
          }).join("") + "</div>" : "") +
        '<div class="card flat"><div class="muted tiny">' + T.t("pedia.source") + "：" + K.esc((e.src || []).join(" / ") || "—") +
          "。" + T.t("pedia.rule") + "</div></div>";
    }).catch(function () { node.innerHTML = empty("search.kbFail"); });
  }

  /* =========================================================
   * ARCADE
   * ======================================================= */
  V.arcade = function (node) {
    var ST = K.store.get("kp_arcade", { score: 0, plays: 0, cards: [], ach: [], streak: 0, lastPlay: "" });
    function save() { K.store.set("kp_arcade", ST); }
    function today() { return new Date().toISOString().slice(0, 10); }
    function touchStreak() {
      var t = today();
      if (ST.lastPlay === t) return;
      var y = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      ST.streak = ST.lastPlay === y ? (ST.streak || 0) + 1 : 1;
      ST.lastPlay = t;
    }
    function award(id, label) {
      ST.ach = ST.ach || [];
      if (ST.ach.indexOf(id) >= 0) return;
      ST.ach.push(id);
      K.toast("✓ " + T.t(label));
    }
    function addScore(n) {
      ST.score = (ST.score || 0) + n;
      ST.plays = (ST.plays || 0) + 1;
      touchStreak();
      award("ach.first", "ach.first");
      if ((ST.plays || 0) >= 20) award("ach.p20", "ach.p20");
      if ((ST.score || 0) >= 200) award("ach.s200", "ach.s200");
      save();
    }

    var GAMES = [
      { id: "guess", ico: "🎯", h: "arcade.guess", p: "arcade.guessP" },
      { id: "rank", ico: "📊", h: "arcade.rank", p: "arcade.rankP" },
      { id: "gen", ico: "🗓", h: "arcade.gen", p: "arcade.genP" },
      { id: "cards", ico: "🃏", h: "arcade.cards", p: "arcade.cardsP" }
    ];

    function menu() {
      node.innerHTML =
        title("nav.arcade") +
        '<div class="kpi-row" style="margin-bottom:14px">' +
          '<div class="kpi"><div class="l">' + T.t("arcade.score") + '</div><div class="v">' + (ST.score || 0) + "</div></div>" +
          '<div class="kpi"><div class="l">' + T.t("arcade.plays") + '</div><div class="v">' + (ST.plays || 0) + "</div></div>" +
          '<div class="kpi"><div class="l">' + T.t("arcade.cardsN") + '</div><div class="v">' + ST.cards.length + "</div></div>" +
          '<div class="kpi"><div class="l">' + T.t("arcade.streak") + '</div><div class="v">' + (ST.streak || 0) + "</div></div>" +
        "</div>" +
        '<div class="world-grid two">' + GAMES.map(function (g) {
          return '<button class="world-card" data-g="' + g.id + '" style="--wc:var(--c-arcade)">' +
            '<span class="wc-ico">' + g.ico + "</span><h3>" + T.t(g.h) + "</h3><p>" + T.t(g.p) + "</p></button>";
        }).join("") + "</div>" +
        '<div class="card"><h3 style="margin:0 0 10px">' + T.t("ach.title") + "</h3><div class=\"tagwrap\">" +
          [["ach.first", "ach.first"], ["ach.p20", "ach.p20"], ["ach.s200", "ach.s200"],
           ["ach.cards5", "ach.cards5"], ["ach.gen6", "ach.gen6"], ["ach.top10", "ach.top10"]].map(function (a) {
            var on = (ST.ach || []).indexOf(a[0]) >= 0;
            return '<span class="tag ' + (on ? "on" : "plain") + '">' + (on ? "✓ " : "") + T.t(a[1]) + "</span>";
          }).join("") + "</div></div>";

      $all(".world-card", node).forEach(function (b) {
        b.addEventListener("click", function () { start(b.getAttribute("data-g")); });
      });
    }

    function start(id) {
      node.innerHTML = title("nav.arcade") + '<div class="card muted">' + T.t("arcade.loading") + "</div>";
      K.loadKB().then(function (kb) {
        if (id === "guess") guess(kb);
        else if (id === "rank") rank(kb);
        else if (id === "gen") gen(kb);
        else cards(kb);
      }).catch(function () { node.innerHTML = empty("search.kbFail"); });
    }
    function backBtn() { return '<button class="btn" id="back">' + T.t("common.back") + "</button>"; }
    function bindBack() { var b = $("#back", node); if (b) b.addEventListener("click", menu); }

    function guess(kb) {
      var pool = kb.list.filter(function (e) { return e.songs && e.songs.length >= 3; });
      if (!pool.length) { node.innerHTML = empty("arcade.pool"); return; }
      var target = pool[Math.floor(Math.random() * pool.length)];
      var right = target.songs[0].t;
      var others = [], all = kb.list.filter(function (e) { return e.songs && e.songs.length; }), guard = 0;
      while (others.length < 3 && guard++ < 200) {
        var s = all[Math.floor(Math.random() * all.length)].songs[0];
        if (s && s.t !== right && others.indexOf(s.t) < 0) others.push(s.t);
      }
      var opts = K.shuffle([right].concat(others));
      node.innerHTML =
        title("arcade.guess") +
        '<div class="card game"><div class="g-head"><span class="g-ico">🎯</span><div><div class="muted tiny">' + T.t("arcade.artist") + '</div>' +
          '<div class="g-title">' + K.esc(target.n) + "</div></div></div>" +
          '<p class="muted tiny">' + T.t("arcade.whichSong") + "</p>" +
          '<div class="opt-grid">' + opts.map(function (o) {
            return '<button class="btn opt" data-t="' + K.esc(o) + '">' + K.esc(o) + "</button>";
          }).join("") + '</div><div id="res"></div>' +
          '<div class="row" style="margin-top:14px;gap:8px">' + backBtn() + '<button class="btn primary" id="again">' + T.t("arcade.next") + "</button></div></div>";
      $all(".opt", node).forEach(function (b) {
        b.addEventListener("click", function () {
          var ok = b.getAttribute("data-t") === right;
          addScore(ok ? 10 : 0);
          B.log("game", target.k);
          if (ok && target.best && target.best <= 10) award("ach.top10", "ach.top10");
          $("#res", node).innerHTML = ok
            ? '<div class="verdict ok">' + T.t("arcade.correct", { n: 10 }) + "</div>"
            : '<div class="verdict no">' + T.t("arcade.wrong", { t: K.esc(right) }) + "</div>";
          $all(".opt", node).forEach(function (x) { x.disabled = true; });
        });
      });
      $("#again", node).addEventListener("click", function () { guess(kb); });
      bindBack();
    }

    function rank(kb) {
      var pool = [];
      kb.list.forEach(function (e) { (e.songs || []).forEach(function (s) { if (s.b) pool.push({ e: e, s: s }); }); });
      if (!pool.length) { node.innerHTML = empty("arcade.pool"); return; }
      var pick = pool[Math.floor(Math.random() * pool.length)];
      var bands = [[1, 10, "Top 10"], [11, 30, "11–30"], [31, 60, "31–60"], [61, 100, "61–100"], [101, 9999, "100+"]];
      node.innerHTML =
        title("arcade.rank") +
        '<div class="card game"><div class="muted tiny">' + T.t("arcade.artist") + "</div>" +
          '<div class="g-title" style="margin:4px 0 2px">' + K.esc(pick.s.t) + "</div>" +
          '<div class="muted tiny" style="margin-bottom:14px">' + K.esc(pick.e.n) + "</div>" +
          '<p class="muted tiny">' + T.t("arcade.bestOn", { p: K.esc(K.PLATFORM_LABEL[pick.s.bp] || pick.s.bp) }) + "</p>" +
          '<div class="opt-grid">' + bands.map(function (b) {
            return '<button class="btn opt" data-b="' + b[0] + "-" + b[1] + '">' + b[2] + "</button>";
          }).join("") + '</div><div id="res"></div>' +
          '<div class="row" style="margin-top:14px;gap:8px">' + backBtn() + '<button class="btn primary" id="again">' + T.t("arcade.next") + "</button></div></div>";
      $all(".opt", node).forEach(function (b) {
        b.addEventListener("click", function () {
          var p = b.getAttribute("data-b").split("-").map(Number);
          var ok = pick.s.b >= p[0] && pick.s.b <= p[1];
          addScore(ok ? 10 : 0);
          B.log("game", pick.e.k);
          $("#res", node).innerHTML = ok
            ? '<div class="verdict ok">' + T.t("arcade.correctRank", { n: 10, r: pick.s.b }) + "</div>"
            : '<div class="verdict no">' + T.t("arcade.wrongRank", { r: pick.s.b }) + "</div>";
          $all(".opt", node).forEach(function (x) { x.disabled = true; });
        });
      });
      $("#again", node).addEventListener("click", function () { rank(kb); });
      bindBack();
    }

    function gen(kb) {
      var pool = kb.list.filter(function (e) { return e.g && /[一二三四五六]代/.test(e.g); });
      if (!pool.length) { node.innerHTML = empty("arcade.genPool"); return; }
      var target = pool[Math.floor(Math.random() * pool.length)];
      var right = String(target.g).match(/[一二三四五六]代/)[0];
      var alts = ["一代", "二代", "三代", "四代", "五代", "六代"].filter(function (x) { return x !== right; });
      var opts = K.shuffle([right].concat(K.shuffle(alts).slice(0, 3)));
      node.innerHTML =
        title("arcade.gen") +
        '<div class="card game"><div class="muted tiny">' + T.t("arcade.artist") + "</div>" +
          '<div class="g-title" style="margin:4px 0 10px">' + K.esc(target.n) + "</div>" +
          '<div class="muted tiny" style="margin-bottom:10px">' + K.esc([target.t, target.co, target.deb].filter(Boolean).join(" · ")) + "</div>" +
          '<div class="opt-grid">' + opts.map(function (o) {
            return '<button class="btn opt" data-g="' + K.esc(o) + '">' + K.esc(o) + "</button>";
          }).join("") + '</div><div id="res"></div>' +
          '<div class="row" style="margin-top:14px;gap:8px">' + backBtn() + '<button class="btn primary" id="again">' + T.t("arcade.next") + "</button></div></div>";
      $all(".opt", node).forEach(function (b) {
        b.addEventListener("click", function () {
          var ok = b.getAttribute("data-g") === right;
          addScore(ok ? 12 : 0);
          B.log("game", target.k);
          if (ok) award("ach.gen6", "ach.gen6");
          $("#res", node).innerHTML = ok
            ? '<div class="verdict ok">' + T.t("arcade.correct", { n: 12 }) + "</div>"
            : '<div class="verdict no">' + T.t("arcade.wrongGen", { g: right }) + "</div>";
          $all(".opt", node).forEach(function (x) { x.disabled = true; });
        });
      });
      $("#again", node).addEventListener("click", function () { gen(kb); });
      bindBack();
    }

    function rarityOf(e) {
      if (!e.best) return { n: "arcade.rar.common", c: "common" };
      if (e.best <= 3) return { n: "arcade.rar.legend", c: "legend" };
      if (e.best <= 10) return { n: "arcade.rar.epic", c: "epic" };
      if (e.best <= 30) return { n: "arcade.rar.rare", c: "rare" };
      return { n: "arcade.rar.common", c: "common" };
    }
    function cards(kb) {
      var pool = kb.list.filter(function (e) { return e.bio || e.t; });
      var target = pool[Math.floor(Math.random() * pool.length)];
      var rar = rarityOf(target);
      var owned = ST.cards.filter(function (c) { return c.k === target.k; })[0];
      if (!owned) { ST.cards.push({ k: target.k, n: target.n, r: rar.c }); addScore(2); }
      else { addScore(1); }
      B.log("card", target.k);
      if (ST.cards.length >= 5) award("ach.cards5", "ach.cards5");
      save();

      var counts = { legend: 0, epic: 0, rare: 0, common: 0 };
      ST.cards.forEach(function (c) { counts[c.r] = (counts[c.r] || 0) + 1; });

      node.innerHTML =
        title("arcade.cards") +
        '<div class="card game"><div class="card-face ' + rar.c + '">' +
          '<div class="cf-top">' + T.t(rar.n).toUpperCase() + "</div>" +
          '<div class="cf-name">' + K.esc(target.n) + "</div>" +
          '<div class="cf-meta">' + K.esc([target.g, target.co].filter(Boolean).join(" · ") || "—") + "</div>" +
          '<div class="cf-stat">' + (target.best ? T.t("common.peak") + " #" + target.best : "—") + "</div></div>" +
          '<div class="center muted tiny" style="margin:10px 0">' + (owned ? T.t("arcade.dupCard") : T.t("arcade.newCard")) + " · " + T.t("arcade.rarRule") + "</div>" +
          '<div class="mini-grid four">' + ["legend", "epic", "rare", "common"].map(function (c) {
            return '<div class="mini ' + c + '"><div class="mi-v">' + (counts[c] || 0) + '</div><div class="mi-s">' + T.t("arcade.rar." + c) + "</div></div>";
          }).join("") + "</div>" +
          '<div class="row" style="margin-top:14px;gap:8px">' + backBtn() + '<button class="btn primary" id="again">' + T.t("arcade.again") + "</button></div></div>";
      $("#again", node).addEventListener("click", function () { cards(kb); });
      bindBack();
    }

    menu();
  };

  /* =========================================================
   * ENTERTAINMENT
   * ======================================================= */
  V.ent = function (node) {
    node.innerHTML = title("ent.title") + '<div class="card"><div class="muted">' + T.t("ent.loading") + "</div></div>";

    Promise.all([K.latestDay(), K.loadKB().catch(function () {})]).then(function (a) {
      var date = a[0];
      return K.loadDay(date).then(function (day) {
        return K.prevDays(date, 1).then(function (prevList) {
          var prev = prevList[prevList.length - 1];
          if (!prev) return paint(date, day, null, null);
          return K.loadDay(prev).then(function (pday) { paint(date, day, prev, pday); });
        });
      });
    }).catch(function () { node.innerHTML = title("ent.title") + empty("ent.fail"); });

    function paint(date, day, prevDate, pday) {
      var plats = K.dayPlatforms(day);
      var debuts = [], movers = [];
      if (pday) {
        plats.forEach(function (p) {
          var now = K.payloadRows(day, p) || [];
          var old = K.payloadRows(pday, p) || [];
          var oldSet = {};
          old.forEach(function (x) { oldSet[K.norm(x.title) + "@" + K.norm(x.artist)] = x.rank; });
          now.forEach(function (x) {
            var kk = K.norm(x.title) + "@" + K.norm(x.artist);
            if (!(kk in oldSet)) debuts.push({ p: p, t: x.title, a: x.artist, r: x.rank });
            else {
              var d = oldSet[kk] - x.rank;
              if (Math.abs(d) >= 15) movers.push({ p: p, t: x.title, a: x.artist, r: x.rank, d: d });
            }
          });
        });
      }
      movers.sort(function (a, b) { return Math.abs(b.d) - Math.abs(a.d); });

      var fresh = [];
      (K.kb().list || []).forEach(function (e) {
        (e.songs || []).forEach(function (s) {
          if (s.f && s.f >= (prevDate || date)) fresh.push({ e: e, s: s });
        });
      });

      node.innerHTML =
        title("ent.title") +
        '<div class="card"><h3 style="margin:0 0 10px">' + date + "</h3>" +
          '<div class="kpi-row"><div class="kpi"><div class="l">' + T.t("ent.stat.new") + '</div><div class="v">' + debuts.length + "</div></div>" +
            '<div class="kpi"><div class="l">' + T.t("ent.stat.move") + '</div><div class="v">' + movers.length + "</div></div>" +
            '<div class="kpi"><div class="l">' + T.t("ent.stat.fresh") + '</div><div class="v">' + fresh.length + "</div></div></div></div>" +
        '<div class="card"><h3 style="margin:0 0 10px">' + T.t("ent.bigMove") + "</h3>" +
          (movers.slice(0, 8).map(function (m) {
            return '<div class="mv"><span class="mv-k ' + (m.d > 0 ? "up" : "down") + '">' + (m.d > 0 ? "↑" + m.d : "↓" + Math.abs(m.d)) + "</span>" +
              '<span class="mv-t">' + K.esc(m.t) + '</span><span class="mv-a">' + K.esc(m.a) +
              '</span><span class="mv-p">' + K.esc(K.PLATFORM_LABEL[m.p] || m.p) + " #" + m.r + "</span></div>";
          }).join("") || '<div class="muted tiny">' + T.t("ent.bigRule") + "</div>") + "</div>" +
        '<div class="card"><h3 style="margin:0 0 10px">' + T.t("ent.new") + "</h3>" +
          (debuts.slice(0, 10).map(function (d) {
            return '<div class="mv"><span class="mv-k in">' + T.t("ent.new") + '</span><span class="mv-t">' + K.esc(d.t) +
              '</span><span class="mv-a">' + K.esc(d.a) + '</span><span class="mv-p">' + K.esc(K.PLATFORM_LABEL[d.p] || d.p) + " #" + d.r + "</span></div>";
          }).join("") || '<div class="muted tiny">' + T.t("ent.noNew") + "</div>") + "</div>" +
        '<div class="card"><h3 style="margin:0 0 10px">' + T.t("ent.freshTitle") + "</h3>" +
          (fresh.slice(0, 8).map(function (f) {
            return '<a class="mv" href="#/pedia/' + encodeURIComponent(f.e.k) + '"><span class="mv-k soft">' + K.esc(f.s.f) + "</span>" +
              '<span class="mv-t">' + K.esc(f.s.t) + '</span><span class="mv-a">' + K.esc(f.e.n) + "</span></a>";
          }).join("") || '<div class="muted tiny">' + T.t("ent.noFresh") + "</div>") + "</div>" +
        '<div class="card flat"><div class="muted tiny">' + T.t("ent.rule") +
          '<a href="../daily/' + date + '.html" class="inline-link"> ' + T.t("ent.raw") + "</a></div></div>";
    }
  };

  /* =========================================================
   * SPACE
   * ======================================================= */
  V.space = function (node) {
    var ST = K.store.get("kp_arcade", { score: 0, plays: 0, cards: [], ach: [], streak: 0 });
    var favs = K.store.get("kp_favs", []);

    function paint() {
      var rar = { legend: 0, epic: 0, rare: 0, common: 0 };
      ST.cards.forEach(function (c) { rar[c.r] = (rar[c.r] || 0) + 1; });
      node.innerHTML =
        title("space.title") +
        '<div class="kpi-row" style="margin-bottom:14px">' +
          '<div class="kpi"><div class="l">' + T.t("space.score") + '</div><div class="v">' + (ST.score || 0) + "</div></div>" +
          '<div class="kpi"><div class="l">' + T.t("space.fav") + '</div><div class="v">' + favs.length + "</div></div>" +
          '<div class="kpi"><div class="l">' + T.t("space.cards") + '</div><div class="v">' + ST.cards.length + "</div></div>" +
          '<div class="kpi"><div class="l">' + T.t("space.streak") + '</div><div class="v">' + (ST.streak || 0) + "</div></div>" +
        "</div>" +
        '<div class="card"><h3 style="margin:0 0 10px">' + T.t("space.cardLib") + "</h3>" +
          (ST.cards.length ? '<div class="mini-grid four" style="margin-bottom:12px">' + ["legend", "epic", "rare", "common"].map(function (c) {
            return '<div class="mini ' + c + '"><div class="mi-v">' + (rar[c] || 0) + '</div><div class="mi-s">' + T.t("arcade.rar." + c) + "</div></div>";
          }).join("") + "</div>" +
          '<div class="tagwrap">' + ST.cards.map(function (c) {
            return '<a class="tag ' + (c.r || "common") + '" href="#/pedia/' + encodeURIComponent(c.k) + '">' + K.esc(c.n) + "</a>";
          }).join("") + "</div>"
          : '<div class="muted tiny">' + T.t("arcade.noCard") + "</div>") + "</div>" +
        '<div class="card"><h3 style="margin:0 0 10px">' + T.t("space.favLib") + "</h3>" +
          (favs.length ? '<ul class="rank-list">' + favs.map(function (f, i) {
            return '<li><span class="num">' + (i + 1) + '</span><div class="meta"><div class="t">' + K.esc(f.t) +
              '</div><div class="a">' + K.esc(f.a) + "</div></div>" +
              '<button class="fav-btn on" data-i="' + i + '">★</button></li>';
          }).join("") + "</ul>" : '<div class="muted tiny">' + T.t("space.favRule") + "</div>") + "</div>" +
        '<div class="card"><h3 style="margin:0 0 10px">' + T.t("space.ach") + "</h3><div class=\"tagwrap\">" +
          [["ach.first", "ach.first"], ["ach.p20", "ach.p20"], ["ach.s200", "ach.s200"],
           ["ach.cards5", "ach.cards5"], ["ach.gen6", "ach.gen6"], ["ach.top10", "ach.top10"]].map(function (a) {
            var on = (ST.ach || []).indexOf(a[0]) >= 0;
            return '<span class="tag ' + (on ? "on" : "plain") + '">' + (on ? "✓ " : "") + T.t(a[1]) + "</span>";
          }).join("") + "</div></div>" +
        '<div class="row" style="gap:8px"><a class="btn" style="flex:1" href="#/portal">' + T.t("space.toPortal") + "</a>" +
          '<button class="btn danger" id="reset">' + T.t("common.clear") + "</button></div>";

      $all(".fav-btn", node).forEach(function (b) {
        b.addEventListener("click", function () {
          favs.splice(Number(b.getAttribute("data-i")), 1);
          K.store.set("kp_favs", favs);
          K.toast("✕");
          paint();
        });
      });
      $("#reset", node).addEventListener("click", function () {
        if (!confirm(T.t("common.confirmClear"))) return;
        localStorage.removeItem("kp_favs");
        localStorage.removeItem("kp_arcade");
        ST = { score: 0, plays: 0, cards: [], ach: [], streak: 0 };
        favs = [];
        K.toast(T.t("common.cleared"));
        paint();
      });
    }
    paint();
  };
})();
