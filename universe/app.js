/* K-PULSE UNIVERSE application core
 * 数据层：加密日报 + 加密知识库（kb）同源，全部本地解密，零登录、零付费。
 */
(function () {
  "use strict";

  var DATA_BASE = "https://cdn.jsdelivr.net/gh/zzl120111/kpop-daily-data@main";
  var RAW_BASE = "https://raw.githubusercontent.com/zzl120111/kpop-daily-data/main";
  var PASS = "KPL-data-26x";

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
    apple_kr: "Apple KR", spotify_kr: "Spotify KR", spotify_global: "Spotify Global",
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
  function norm(s) { return String(s || "").toLowerCase().replace(/[^a-z0-9가-힣]/g, ""); }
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

  /* ---------- crypto ---------- */
  var cache = {};
  function deriveKey(saltBuf) {
    var enc = new TextEncoder();
    return crypto.subtle.importKey("raw", enc.encode(PASS), "PBKDF2", false, ["deriveKey"])
      .then(function (base) {
        return crypto.subtle.deriveKey(
          { name: "PBKDF2", salt: saltBuf, iterations: 200000, hash: "SHA-256" },
          base, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
      });
  }
  function gunzip(buf) {
    if (typeof DecompressionStream === "undefined") return Promise.resolve(buf);
    var stream = new Blob([buf]).stream().pipeThrough(new DecompressionStream("gzip"));
    return new Response(stream).arrayBuffer();
  }
  function fetchJSON(url) {
    return fetch(url).then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); });
  }
  function fetchBuf(url) {
    return fetch(url).then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.arrayBuffer(); });
  }
  function tryBoth(path, asJson) {
    var fx = asJson ? fetchJSON : fetchBuf;
    return fx(DATA_BASE + path).catch(function () { return fx(RAW_BASE + path); });
  }
  function decryptPack(ab, aad) {
    var raw = new Uint8Array(ab);
    var salt = raw.slice(4, 20), nonce = raw.slice(20, 32), blob = raw.slice(32);
    return deriveKey(salt).then(function (key) {
      return crypto.subtle.decrypt(
        { name: "AES-GCM", iv: nonce, additionalData: new TextEncoder().encode(aad) }, key, blob);
    }).then(function (pt) {
      var u8 = new Uint8Array(pt);
      var gz = u8[0] === 0x1f && u8[1] === 0x8b;
      return gz ? gunzip(pt) : pt;
    }).then(function (final) { return JSON.parse(new TextDecoder().decode(final)); });
  }

  /* ---------- daily data ---------- */
  function getManifest() {
    if (cache.manifest) return Promise.resolve(cache.manifest);
    return tryBoth("/index.json", true).then(function (m) { cache.manifest = m; return m; });
  }
  function loadDay(date) {
    if (cache["d" + date]) return Promise.resolve(cache["d" + date]);
    return tryBoth("/data/" + date + ".enc", false)
      .then(function (ab) { return decryptPack(ab, date); })
      .then(function (obj) { cache["d" + date] = obj; return obj; });
  }
  function latestDay() {
    return getManifest().then(function (m) {
      var valid = (m.days || []).filter(function (d) { return d.bytes > 500; }).map(function (d) { return d.date; });
      return valid.sort().pop();
    });
  }
  function prevDays(date, n) {
    return getManifest().then(function (m) {
      var all = (m.days || []).filter(function (d) { return d.bytes > 500; })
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
  var KB = { ready: false, byKey: {}, alias: {}, list: [] };

  function buildKB(pack) {
    KB.byKey = {};
    KB.alias = pack.alias || {};
    KB.list = pack.entities || [];
    KB.list.forEach(function (e) { KB.byKey[e.k] = e; });
    KB.stats = pack.stats || {};
    KB.plats = pack.plats || [];
    KB.platsZh = pack.platsZh || [];
    KB.dates = pack.dates || [];
    KB.ready = true;
  }
  function getKbName() {
    return getManifest().then(function (m) {
      if (m.kb) return String(m.kb);
      return fetchJSON(DATA_BASE + "/db/index.json").catch(function () { return null; })
        .then(function (cdm) {
          if (cdm && cdm.kb) return String(cdm.kb);
          return fetchJSON(RAW_BASE + "/db/index.json").then(function (rdm) {
            if (!rdm.kb) throw new Error("kb 未发布");
            return String(rdm.kb);
          });
        });
    });
  }
  function ensureKB() {
    if (KB.ready) return Promise.resolve(KB);
    if (cache.kbPromise) return cache.kbPromise;
    cache.kbPromise = getKbName().then(function (name) {
      cache.kbName = name.replace(/\.enc$/, "");
      return tryBoth("/db/" + name, false);
    }).then(function (ab) {
      return decryptPack(ab, cache.kbName);
    }).then(function (pack) { buildKB(pack); return KB; })
      .catch(function (e) { cache.kbPromise = null; throw e; });
    return cache.kbPromise;
  }

  function canon(name) {
    var n = norm(name);
    if (!n || !KB.ready) return null;
    if (KB.alias[n]) return KB.alias[n];
    return KB.byKey[n] ? n : null;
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
