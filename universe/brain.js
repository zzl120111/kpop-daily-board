/* K-PULSE UNIVERSE brain
 * 本地自学习引擎（零服务器、零登录）：
 *  - 行为事件流（封顶）
 *  - 兴趣权重模型（按时间衰减）
 *  - 智能搜索：意图识别 + 别名归一 + 模糊匹配 + 个性化排序
 *  - 智能体预测：基于兴趣、上下文与历史动作
 * 所有学习结果只存在本机 localStorage。
 */
(function () {
  "use strict";
  var K = window.KPU;
  var T = window.KPU_I18N;

  var MAX_EVENTS = 400;
  var ACTION_W = {
    view: 1, searchClick: 2, game: 2, card: 2, fav: 4, unfav: -4, platform: 1, career: 2
  };

  var brain = K.store.get("kp_brain", {
    events: [], weights: {}, genW: {}, typeW: {}, platW: {},
    recent: [], lastDecay: "", actionCount: 0
  });

  function save() { K.store.set("kp_brain", brain); }
  function today() { return new Date().toISOString().slice(0, 10); }

  /* ---------- decay: weights lose 5% per elapsed day ---------- */
  function decay() {
    var t = today();
    if (brain.lastDecay === t) return;
    var days = brain.lastDecay ? Math.max(1, Math.round((Date.now() - Date.parse(brain.lastDecay)) / 86400000)) : 0;
    if (days > 0) {
      var f = Math.pow(0.95, days);
      Object.keys(brain.weights).forEach(function (k) { brain.weights[k] *= f; });
      Object.keys(brain.genW).forEach(function (k) { brain.genW[k] *= f; });
      Object.keys(brain.typeW).forEach(function (k) { brain.typeW[k] *= f; });
    }
    brain.lastDecay = t;
  }

  /* ---------- logging ---------- */
  function log(action, target, meta) {
    decay();
    var ts = Date.now();
    brain.events.push({ ts: ts, a: action, t: target || "", m: meta || "" });
    if (brain.events.length > MAX_EVENTS) brain.events = brain.events.slice(-MAX_EVENTS);
    brain.actionCount++;

    var w = ACTION_W[action] == null ? 0.5 : ACTION_W[action];
    if (target && (action === "view" || action === "searchClick" || action === "fav" ||
      action === "unfav" || action === "game" || action === "card" || action === "career")) {
      var key = K.canon(target) || K.norm(target);
      if (key) brain.weights[key] = (brain.weights[key] || 0) + w;
    }
    if (meta && action === "platform") brain.platW[meta] = (brain.platW[meta] || 0) + 1;
    if (action === "view" && meta) {
      var g = /[一二三四五六]代/.test(meta) ? meta.match(/[一二三四五六]代/)[0] : "";
      if (g) brain.genW[g] = (brain.genW[g] || 0) + 1;
    }
    save();
  }

  function addRecent(q) {
    q = String(q || "").trim();
    if (!q) return;
    brain.recent = brain.recent.filter(function (x) { return x !== q; });
    brain.recent.unshift(q);
    brain.recent = brain.recent.slice(0, 10);
    save();
  }

  /* ---------- fuzzy similarity (unicode bigrams) ---------- */
  function bigrams(s) {
    s = " " + s + " ";
    var out = [];
    for (var i = 0; i < s.length - 1; i++) out.push(s.substr(i, 2));
    return out;
  }
  function similarity(a, b) {
    if (!a || !b) return 0;
    if (a === b) return 1;
    if (a.indexOf(b) >= 0 || b.indexOf(a) >= 0) return 0.85;
    var A = bigrams(a), B = bigrams(b);
    var set = {}; B.forEach(function (x) { set[x] = (set[x] || 0) + 1; });
    var hit = 0;
    A.forEach(function (x) { if (set[x]) { hit++; set[x]--; } });
    return hit / Math.max(A.length, B.length);
  }

  /* ---------- multilingual intent keywords ---------- */
  var INTENTS = [
    { id: "arcade", keys: ["猜歌", "游戏", "玩", "quiz", "game", "play", "게임", "퀴즈", "놀", "card", "卡"] },
    { id: "gen", keys: ["代际", "几代", "generation", "gen", "세대", "몇 세대"] },
    { id: "rising", keys: ["涨", "上升", "rising", "trending", "오르", "상승", "핫"] },
    { id: "daily", keys: ["日报", "daily", "report", "일간", "리포트"] },
    { id: "career", keys: ["生涯", "career", "history", "커리어", "기록"] }
  ];
  function detectIntent(q) {
    var l = q.toLowerCase();
    for (var i = 0; i < INTENTS.length; i++) {
      for (var j = 0; j < INTENTS[i].keys.length; j++) {
        if (l.indexOf(INTENTS[i].keys[j]) >= 0) return INTENTS[i].id;
      }
    }
    return "entity";
  }

  function entityInterest(key) { return Math.max(0, brain.weights[key] || 0); }

  /* ---------- smart search ---------- */
  function smartSearch(rawQ) {
    var q = String(rawQ || "").trim();
    if (!q) return { intent: "entity", items: [], q: q };
    addRecent(q);
    var intent = detectIntent(q);
    var items = [];

    /* strip intent words to get the entity part of the query */
    var entityPart = q;
    INTENTS.forEach(function (it) {
      it.keys.forEach(function (k) {
        if (k.length >= 2) entityPart = entityPart.split(k).join(" ");
      });
    });
    entityPart = entityPart.trim();

    /* exact alias hit first */
    var exact = K.canon(entityPart) || K.canon(q);
    var list = K.allEntities();
    var nq = K.norm(entityPart) || K.norm(q);

    list.forEach(function (e) {
      var score = 0;
      if (exact && e.k === exact) score = 100;
      else {
        var nameN = K.norm(e.n);
        var sName = similarity(nq, nameN);
        var sAlias = 0;
        for (var i = 0; i < e.a.length && i < 8; i++) {
          var sa = similarity(nq, K.norm(e.a[i]));
          if (sa > sAlias) sAlias = sa;
        }
        score = Math.max(sName, sAlias) * 60;
      }
      if (score < 18) return;
      /* personalization: learned interest lifts the result */
      var pers = Math.min(25, entityInterest(e.k) * 3);
      if (intent === "gen" && e.g) score += 8;
      score += pers;
      items.push({
        type: "entity", key: e.k, label: e.n,
        sub: [e.t, e.g, e.co].filter(Boolean).join(" · "),
        href: "#/pedia/" + encodeURIComponent(e.k), score: score
      });
    });

    /* action answers for non-entity intents */
    var actions = {
      arcade: { label: T.t("arcade.guess"), href: "#/arcade" },
      gen: { label: T.t("pedia.tab.gen"), href: "#/pedia/gen" },
      rising: { label: T.t("ent.bigMove"), href: "#/ent" },
      daily: { label: T.t("music.tab.daily"), href: "#/music/daily" },
      career: { label: T.t("music.tab.career"), href: "#/music/career" }
    };
    if (intent !== "entity" && actions[intent]) {
      items.unshift({ type: "action", label: actions[intent].label, href: actions[intent].href, score: 90 });
    }

    items.sort(function (a, b) { return b.score - a.score; });
    return { intent: intent, items: items.slice(0, 12), q: q };
  }

  /* ---------- agent predictions ---------- */
  function predict() {
    decay();
    var out = [];

    /* 1. continue where you left off */
    var last = brain.events[brain.events.length - 1];
    if (last && last.a === "game") {
      out.push({ label: T.t("arcade.next"), href: "#/arcade", reason: T.t("agent.predict") });
    }
    var careerKey = K.store.get("kp_career", "");
    if (careerKey) {
      out.push({ label: T.t("common.career"), href: "#/music/career", reason: T.t("agent.predict") });
    }

    /* 2. top learned interests */
    var ranked = Object.keys(brain.weights).map(function (k) {
      return { k: k, w: brain.weights[k] };
    }).filter(function (x) { return x.w > 0.2; })
      .sort(function (a, b) { return b.w - a.w; }).slice(0, 5);

    ranked.forEach(function (r) {
      var e = K.kb().byKey && K.kb().byKey[r.k];
      if (e) out.push({ label: e.n, href: "#/pedia/" + encodeURIComponent(r.k), reason: T.t("agent.predict") });
    });

    /* 3. discovery: something fresh the user has not touched */
    var discovery = K.allEntities().filter(function (e) {
      return e.best && e.best <= 10 && entityInterest(e.k) < 0.1;
    }).slice(0, 3);
    discovery.forEach(function (e) {
      out.push({ label: e.n, href: "#/pedia/" + encodeURIComponent(e.k), reason: T.t("agent.predict") });
    });

    /* de-dup by href */
    var seen = {};
    return out.filter(function (x) {
      if (seen[x.href]) return false;
      seen[x.href] = true;
      return true;
    }).slice(0, 8);
  }

  /* ---------- conversational response ---------- */
  function ask(q) {
    var res = smartSearch(q);
    log("searchClick", q);
    if (!res.items.length) {
      return { ok: false, text: T.t("agent.unknown"), items: predict().slice(0, 4) };
    }
    return { ok: true, text: T.t("agent.basedOn", { n: brain.actionCount }), items: res.items };
  }

  function model() {
    return {
      top: Object.keys(brain.weights).map(function (k) { return { k: k, w: brain.weights[k] }; })
        .sort(function (a, b) { return b.w - a.w; }).slice(0, 8),
      actionCount: brain.actionCount,
      recent: brain.recent
    };
  }

  window.KPU_BRAIN = {
    log: log, addRecent: addRecent, smartSearch: smartSearch,
    predict: predict, ask: ask, model: model,
    recent: function () { return brain.recent; },
    reset: function () {
      brain = { events: [], weights: {}, genW: {}, typeW: {}, platW: {}, recent: [], lastDecay: "", actionCount: 0 };
      save();
    }
  };
})();
