/* K-PULSE UNIVERSE application core: public data, local preferences. */
(function () {
  "use strict";

  var publicData = window.KPU_PUBLIC;

  var WORLDS = {
    portal: { color: "#8b9cf7", name: "门户" },
    music: { color: "#5fd0c5", name: "音乐" },
    pedia: { color: "#c9a7e8", name: "百科" },
    arcade: { color: "#f4b942", name: "游戏" },
    ent: { color: "#f08fb0", name: "娱乐" },
    space: { color: "#7dd3a0", name: "我的" }
  };

  var PLATFORM_LABEL = {
    melon: "Melon", genie: "Genie", bugs: "Bugs!", flo: "FLO", vibe: "VIBE",
    apple_kr: "Apple Music KR", apple_music: "Apple Music", spotify_kr: "Spotify KR", spotify_global: "Spotify Global",
    circle_kr: "Circle KR", circle_global: "Circle Global", youtube_rank: "YouTube"
  };

  /* ---------- utilities ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function norm(s) { return publicData.norm(s); }
  function toast(msg) {
    var t = document.createElement("div");
    t.className = "toast"; t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 2200);
  }
  function shuffle(a) {
    var r = a.slice();
    for (var i = r.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = r[i]; r[i] = r[j]; r[j] = t;
    }
    return r;
  }

  var store = {
    get: function (k, d) {
      try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; }
      catch (e) { return d; }
    },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  /* ---------- public data ---------- */
  var getManifest = publicData.getManifest;
  var loadDay = publicData.loadDay;
  function latestDay() {
    return getManifest().then(function (m) {
      var valid = (m.days || []).map(function (d) { return d.date; });
      return valid.sort().pop();
    });
  }
  function prevDays(date, n) {
    return getManifest().then(function (m) {
      var all = (m.days || [])
        .map(function (d) { return d.date; }).sort();
      var i = all.indexOf(date);
      return all.slice(Math.max(0, i - n), i);
    });
  }
  function payloadRows(dayObj, platform) {
    var p = dayObj && dayObj.files && dayObj.files[platform + ".json"];
    if (!p || typeof p !== "object") return null;
    return p.rows || null;
  }
  function dayPlatforms(dayObj) {
    if (!dayObj || !dayObj.files) return [];
    return Object.keys(dayObj.files).filter(function (f) {
      return /\.json$/.test(f) && f !== "status.json" && f !== "rev.json";
    }).map(function (f) { return f.replace(/\.json$/, ""); });
  }

  /* ---------- knowledge base ---------- */
  var KB = { ready: false, byKey: Object.create(null), alias: Object.create(null), list: [] };

  function buildKB(pack) {
    KB.byKey = Object.create(null);
    KB.alias = pack.alias || {};
    KB.list = pack.entities || [];
    KB.list.forEach(function (e) { KB.byKey[e.k] = e; });
    KB.stats = pack.stats || {};
    KB.generations = pack.generations || [];
    KB.plats = pack.plats || [];
    KB.platsZh = pack.platsZh || [];
    KB.dates = pack.dates || [];
    KB.ready = true;
  }
  function ensureKB() {
    if (KB.ready) return Promise.resolve(KB);
    return publicData.loadKB().then(function (pack) { buildKB(pack); return KB; });
  }

  function canon(name) {
    var n = norm(name);
    if (!n || !KB.ready) return null;
    return KB.alias[n] || null;
  }
  function entity(name) {
    var k = canon(name);
    return k ? KB.byKey[k] || null : null;
  }
  function allEntities() { return KB.list || []; }
  function songsOf(key) {
    var e = KB.byKey[key];
    return (e && e.songs) || [];
  }
  function entityDayRows(day, key) {
    var out = [];
    dayPlatforms(day).forEach(function (plat) {
      var rows = payloadRows(day, plat);
      if (!rows) return;
      rows.forEach(function (r) {
        if (canon(r.artist) === key) out.push({ plat: plat, rank: r.rank, title: r.title, artist: r.artist });
      });
    });
    return out.sort(function (a, b) { return a.rank - b.rank; });
  }
  function spark(hist, color) {
    if (!hist || !hist.length) return "";
    var byDay = {};
    hist.forEach(function (h) {
      var d = h[0], r = h[2];
      if (!byDay[d] || r < byDay[d]) byDay[d] = r;
    });
    var days = Object.keys(byDay).map(Number).sort(function (a, b) { return a - b; });
    if (days.length < 2) return "";
    var vals = days.map(function (d) { return byDay[d]; });
    var max = Math.max.apply(null, vals), min = Math.min.apply(null, vals);
    var W = 240, H = 48, pad = 5;
    var pts = vals.map(function (v, i) {
      var x = pad + (i / (vals.length - 1)) * (W - pad * 2);
      var y = max === min ? H / 2 : pad + ((v - min) / (max - min)) * (H - pad * 2);
      return [x, y];
    });
    var d = pts.map(function (p, i) { return (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(" ");
    return '<svg class="spark" viewBox="0 0 ' + W + " " + H + '" preserveAspectRatio="none" aria-hidden="true">' +
      '<path d="' + d + '" fill="none" stroke="' + (color || "var(--accent)") + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg>';
  }

  window.KPU = {
    store: store, toast: toast, esc: esc, norm: norm, shuffle: shuffle,
    getManifest: getManifest, loadDay: loadDay, latestDay: latestDay, prevDays: prevDays,
    payloadRows: payloadRows, dayPlatforms: dayPlatforms,
    PLATFORM_LABEL: PLATFORM_LABEL, WORLDS: WORLDS,
    loadKB: ensureKB, kb: function () { return KB; },
    canon: canon, entity: entity, allEntities: allEntities, songsOf: songsOf,
    entityDayRows: entityDayRows, spark: spark,
    resolveEntity: function (n) { return canon(n); }
  };

  /* ---------- router ---------- */
  var view = $("#view");
  function route() {
    var h = location.hash.replace(/^#\/?/, "");
    var parts = h.split("?")[0].split("/").filter(Boolean);
    var w = parts[0] || "portal";
    if (!WORLDS[w]) w = "portal";
    return { world: w, sub: parts[1] ? decodeURIComponent(parts[1]) : "", parts: parts };
  }
  window.KPU.go = function (path) { location.hash = "#/" + path; };

  function setActiveNav(world) {
    $all(".worldnav a").forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("data-world") === world);
    });
    var c = WORLDS[world].color;
    document.documentElement.style.setProperty("--accent", c);
    document.documentElement.style.setProperty("--active", c);
  }

  function render() {
    var r = route();
    setActiveNav(r.world);
    view.classList.remove("fade");
    void view.offsetWidth;
    view.classList.add("fade");
    var fn = VIEWS[r.world] || VIEWS.portal;
    Promise.resolve()
      .then(function () { return fn(view, r); })
      .catch(function (e) {
        view.innerHTML = '<div class="empty-state"><div class="big">⚠</div><div>视图加载失败：' + esc(e.message) + "</div></div>";
      });
  }
  window.addEventListener("hashchange", render);

  var VIEWS = window.KPU_VIEWS = {};

  /* ---------- theme ---------- */
  var rootEl = document.documentElement;
  rootEl.setAttribute("data-theme", store.get("kp_theme", "dark"));
  $("#themeBtn").addEventListener("click", function () {
    var next = rootEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
    rootEl.setAttribute("data-theme", next);
    store.set("kp_theme", next);
  });

  /* ---------- i18n application ---------- */
  function applyI18n() {
    var I = window.KPU_I18N;
    $all("[data-i18n]").forEach(function (el) { el.textContent = I.t(el.getAttribute("data-i18n")); });
    $all("[data-i18n-ph]").forEach(function (el) { el.placeholder = I.t(el.getAttribute("data-i18n-ph")); });
    var lb = $("#langBtn");
    if (lb) lb.textContent = I.label(I.lang());
    document.documentElement.setAttribute("lang", I.lang());
  }

  $("#langBtn").addEventListener("click", function () {
    var I = window.KPU_I18N;
    var order = I.langs;
    var next = order[(order.indexOf(I.lang()) + 1) % order.length];
    I.set(next);
    applyI18n();
    render();
  });

  /* ---------- smart search + agent overlay ---------- */
  var overlay = $("#searchOverlay");
  var searchInput = $("#searchInput");
  var resultsBox = $("#searchResults");
  var predictBox = $("#predictBox");

  function openOverlay(focusAgent) {
    overlay.hidden = false;
    paintPredictions();
    resultsBox.innerHTML = "";
    searchInput.value = "";
    setTimeout(function () { searchInput.focus(); }, 60);
  }
  $("#searchBtn").addEventListener("click", function () { openOverlay(false); });
  $("#agentBtn").addEventListener("click", function () { openOverlay(true); });
  $("#searchClose").addEventListener("click", function () { overlay.hidden = true; });

  function paintPredictions() {
    var B = window.KPU_BRAIN;
    ensureKB().then(function () {
      var list = B.predict();
      predictBox.innerHTML = list.length ? list.map(function (p) {
        return '<a class="predict-chip" href="' + p.href + '">' + esc(p.label) + "</a>";
      }).join("") : "";
    }).catch(function () { predictBox.innerHTML = ""; });
  }

  var debounce = null;
  searchInput.addEventListener("input", function () {
    var q = this.value.trim();
    clearTimeout(debounce);
    if (!q) { resultsBox.innerHTML = ""; return; }
    debounce = setTimeout(function () { runSmart(q); }, 180);
  });
  searchInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      var q = this.value.trim();
      if (q) {
        var ans = window.KPU_BRAIN.ask(q);
        if (ans.items[0]) location.hash = ans.items[0].href;
      }
    }
  });

  function runSmart(q) {
    ensureKB().then(function () {
      var res = window.KPU_BRAIN.smartSearch(q);
      if (!res.items.length) {
        resultsBox.innerHTML = '<div class="empty-state">' + esc(window.KPU_I18N.t("search.noResult", { q: q })) + "</div>";
        return;
      }
      resultsBox.innerHTML = res.items.map(function (it) {
        if (it.type === "action") {
          return '<a class="sr-item action-item" href="' + it.href + '">' +
            '<span class="k">' + esc(it.label) + '</span></a>';
        }
        return '<a class="sr-item" href="' + it.href + '">' +
          '<span class="k">' + esc(it.label) + '</span><span class="s">' + esc(it.sub || "") + "</span></a>";
      }).join("");
    }).catch(function () {
      resultsBox.innerHTML = '<div class="empty-state">' + esc(window.KPU_I18N.t("search.kbFail")) + "</div>";
    });
  }

  /* ---------- boot ---------- */
  function boot() {
    applyI18n();
    render();
    ensureKB().catch(function () {});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
