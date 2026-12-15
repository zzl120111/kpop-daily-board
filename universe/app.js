/* K-PULSE UNIVERSE application */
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
    melon: "Melon", genie: "Genie", bugs: "Bugs!", flo: "FLO", vibe: "Vibe",
    apple_kr: "Apple Music KR", spotify_kr: "Spotify KR", spotify_global: "Spotify Global",
    circle_kr: "Circle KR", circle_global: "Circle Global", youtube_rank: "YouTube 实时榜",
    youtube: "YouTube", youtube_top: "YouTube Top"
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

  /* ---------- local storage ---------- */
  var store = {
    get: function (k, d) {
      try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; }
      catch (e) { return d; }
    },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  /* ---------- crypto data layer ---------- */
  var cache = {};
  function buf2hex(buf) {
    return Array.prototype.map.call(new Uint8Array(buf), function (b) {
      return ("0" + b.toString(16)).slice(-2);
    }).join("");
  }
  function hex2buf(hex) {
    var a = new Uint8Array(hex.length / 2);
    for (var i = 0; i < a.length; i++) a[i] = parseInt(hex.substr(i * 2, 2), 16);
    return a;
  }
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
  function getManifest() {
    if (cache.manifest) return Promise.resolve(cache.manifest);
    return fetchJSON(DATA_BASE + "/index.json").then(function (m) { cache.manifest = m; return m; })
      .catch(function () { return fetchJSON(RAW_BASE + "/index.json").then(function (m) { cache.manifest = m; return m; }); });
  }
  function loadDay(date) {
    if (cache[date]) return Promise.resolve(cache[date]);
    var url = DATA_BASE + "/data/" + date + ".enc";
    return fetch(url).then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.arrayBuffer();
    }).then(function (ab) {
      var raw = new Uint8Array(ab);
      var magic = String.fromCharCode.apply(null, raw.slice(0, 4));
      var salt = raw.slice(4, 20), nonce = raw.slice(20, 32), blob = raw.slice(32);
      return deriveKey(salt).then(function (key) {
        return crypto.subtle.decrypt({ name: "AES-GCM", iv: nonce, additionalData: new TextEncoder().encode(date) }, key, blob);
      }).then(function (pt) {
        var u8 = new Uint8Array(pt);
        var gz = u8[0] === 0x1f && u8[1] === 0x8b;
        return gz ? gunzip(pt) : pt;
      }).then(function (final) {
        var obj = JSON.parse(new TextDecoder().decode(final));
        cache[date] = obj;
        return obj;
      });
    }).catch(function (e) {
      if (url === DATA_BASE + "/data/" + date + ".enc") {
        url = RAW_BASE + "/data/" + date + ".enc";
        return loadDayRaw(date);
      }
      throw e;
    });
  }
  function loadDayRaw(date) {
    return fetch(RAW_BASE + "/data/" + date + ".enc").then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.arrayBuffer();
    }).then(function (ab) {
      var raw = new Uint8Array(ab);
      var salt = raw.slice(4, 20), nonce = raw.slice(20, 32), blob = raw.slice(32);
      return deriveKey(salt).then(function (key) {
        return crypto.subtle.decrypt({ name: "AES-GCM", iv: nonce, additionalData: new TextEncoder().encode(date) }, key, blob);
      }).then(function (pt) {
        var u8 = new Uint8Array(pt);
        var gz = u8[0] === 0x1f && u8[1] === 0x8b;
        return gz ? gunzip(pt) : pt;
      }).then(function (final) {
        var obj = JSON.parse(new TextDecoder().decode(final));
        cache[date] = obj; return obj;
      });
    });
  }

  function latestDay() {
    return getManifest().then(function (m) {
      var valid = m.days.filter(function (d) { return d.bytes > 500; }).map(function (d) { return d.date; });
      return valid.sort().pop();
    });
  }
  function payloadRows(dayObj, platform) {
    var p = dayObj.files[platform + ".json"];
    if (!p || typeof p !== "object") return null;
    return p.rows || null;
  }

  /* ---------- entity resolution (built-in roster) ---------- */
  var ENTITY = {
    groups: {
      blackpink: ["BLACKPINK", "블랙핑크"], aespa: ["aespa", "에스파"],
      "le sserafim": ["LE SSERAFIM", "르세라핌"], nmixx: ["NMIXX", "엔믹스"],
      bts: ["BTS", "방탄소년단"], exo: ["EXO", "엑소"], gidle: ["(G)I-DLE", "(여자)아이들"],
      txt: ["TXT", "TOMORROW X TOGETHER"], enhypen: ["ENHYPEN", "엔하이픈"],
      ateez: ["ATEEZ", "에이티즈"], got7: ["GOT7", "갓세븐"], snsd: ["Girls' Generation", "소녀시대"],
      day6: ["DAY6", "데이식스"], ive: ["IVE", "아이브"], illit: ["ILLIT", "아일릿"],
      mamamoo: ["MAMAMOO", "마마무"], bigbang: ["BIGBANG", "빅뱅"], akmu: ["AKMU", "악뮤"],
      newjeans: ["NewJeans", "뉴진스"], tws: ["TWS", "투어스"], cortis: ["CORTIS", "코르티스"],
      "hearts2hearts": ["Hearts2Hearts", "하츠투하츠"], rescene: ["RESCENE", "리센느"],
      kiiikiii: ["KiiiKiii", "키키"], plave: ["PLAVE", "플레이브"], bestie: ["BESTIE", "베스티"],
      epikhigh: ["Epik High", "에픽하이"], dynamicduo: ["Dynamic Duo", "다이나믹듀오"],
      allday: ["AllDay Project"], davichi: ["Davichi", "다비치"]
    },
    canon: {}
  };
  Object.keys(ENTITY.groups).forEach(function (c) {
    ENTITY.canon[norm(c)] = c;
    ENTITY.groups[c].forEach(function (a) { ENTITY.canon[norm(a)] = c; });
  });
  function resolveEntity(name) { return ENTITY.canon[norm(name)] || null; }

  /* exposed for views */
  window.KPU = {
    store: store, toast: toast, esc: esc, norm: norm,
    getManifest: getManifest, loadDay: loadDay, latestDay: latestDay,
    payloadRows: payloadRows, resolveEntity: resolveEntity,
    PLATFORM_LABEL: PLATFORM_LABEL, WORLDS: WORLDS
  };

  /* ---------- router ---------- */
  var view = $("#view");
  function currentWorld() {
    var h = location.hash.replace(/^#\/?/, "").split("?")[0] || "portal";
    return WORLDS[h] ? h : "portal";
  }
  function setActiveNav(world) {
    $all(".worldnav a").forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("data-world") === world);
    });
    var c = WORLDS[world].color;
    document.documentElement.style.setProperty("--accent", c);
    document.documentElement.style.setProperty("--active", c);
  }
  function render() {
    var world = currentWorld();
    setActiveNav(world);
    view.classList.remove("fade");
    void view.offsetWidth;
    view.classList.add("fade");
    var fn = VIEWS[world] || VIEWS.portal;
    Promise.resolve(fn(view)).catch(function (e) {
      view.innerHTML = '<div class="empty-state"><div class="big">⚠</div><div>视图加载失败：' + esc(e.message) + "</div></div>";
    });
  }
  window.addEventListener("hashchange", render);

  /* VIEWS is populated by view modules */
  var VIEWS = window.KPU_VIEWS = {};

  /* ---------- theme ---------- */
  var rootEl = document.documentElement;
  rootEl.setAttribute("data-theme", store.get("kp_theme", "dark"));
  $("#themeBtn").addEventListener("click", function () {
    var next = rootEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
    rootEl.setAttribute("data-theme", next);
    store.set("kp_theme", next);
  });

  /* ---------- search ---------- */
  var overlay = $("#searchOverlay");
  $("#searchBtn").addEventListener("click", function () {
    overlay.hidden = false; $("#searchInput").focus();
  });
  $("#searchClose").addEventListener("click", function () { overlay.hidden = true; });
  $("#searchInput").addEventListener("input", function () {
    var q = this.value.trim();
    if (q.length < 1) { $("#searchResults").innerHTML = ""; return; }
    runSearch(q);
  });
  function runSearch(q) {
    latestDay().then(function (date) { return loadDay(date); }).then(function (day) {
      var rows = (payloadRows(day, "melon") || []);
      var hits = rows.filter(function (r) {
        return r.title.toLowerCase().indexOf(q.toLowerCase()) >= 0 ||
               r.artist.toLowerCase().indexOf(q.toLowerCase()) >= 0;
      }).slice(0, 20);
      $("#searchResults").innerHTML = hits.length
        ? hits.map(function (r) {
          return '<div class="sr-item"><span class="k">' + esc(r.title) + '</span><span class="s">' + esc(r.artist) + " · #" + r.rank + "</span></div>";
        }).join("")
        : '<div class="empty-state">没有匹配“' + esc(q) + "”的结果</div>";
    });
  }

  /* kick off: wait until view modules (views.js) have registered on KPU_VIEWS */
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", render);
  } else {
    render();
  }
})();
