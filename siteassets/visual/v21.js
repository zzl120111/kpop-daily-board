(function () {
  'use strict';
  var root = document.documentElement;
  if (window.__V21__) return;
  window.__V21__ = 1;
  root.classList.add('v21');

  var reduce = false;
  try { reduce = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}

  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function raf(fn) { return requestAnimationFrame(fn); }
  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn, { once: true });
    else fn();
  }

  var HUES = [344, 268, 168, 210, 32, 292, 190, 8, 240, 128, 320, 60];
  function hueOf(str) {
    var h = 0, s = String(str || '');
    for (var i = 0; i < s.length; i++) { h = (h * 31 + s.charCodeAt(i)) >>> 0; }
    return HUES[h % HUES.length];
  }
  function accentFor(str) { return 'hsl(' + hueOf(str) + ' 88% 64%)'; }

  function progressBar() {
    var el = document.createElement('div');
    el.id = 'v21prog';
    el.setAttribute('aria-hidden', 'true');
    document.body.appendChild(el);
    var tick = false;
    function update() {
      var h = document.documentElement.scrollHeight - innerHeight;
      var p = h > 0 ? Math.min(1, Math.max(0, scrollY / h)) : 0;
      el.style.width = (p * 100).toFixed(2) + '%';
      tick = false;
    }
    addEventListener('scroll', function () {
      if (!tick) { tick = true; raf(update); }
    }, { passive: true });
    addEventListener('resize', update, { passive: true });
    update();
  }

  function sectionLabel(sec) {
    var h = $('.head h2', sec);
    if (!h) return '';
    var clone = h.cloneNode(true);
    var i = clone.querySelector('i');
    if (i) i.remove();
    return (clone.textContent || '').trim();
  }

  function rail() {
    var secs = $$('.wrap > section').filter(function (s) { return sectionLabel(s); });
    if (secs.length < 6) return;
    var bar = document.createElement('div');
    bar.id = 'v21rail';
    bar.setAttribute('role', 'navigation');
    bar.setAttribute('aria-label', '分区快速跳转');
    var map = [];
    secs.forEach(function (sec, idx) {
      var b = document.createElement('b');
      b.textContent = sectionLabel(sec);
      b.addEventListener('click', function () {
        var y = sec.getBoundingClientRect().top + scrollY - 104;
        scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
      });
      bar.appendChild(b);
      map.push({ el: sec, btn: b, i: idx });
    });
    var anchor = $('.wrap') || document.body;
    anchor.insertBefore(bar, anchor.firstChild);

    var cur = -1;
    function sync() {
      var probe = scrollY + 160, pick = 0;
      for (var i = 0; i < map.length; i++) {
        var top = map[i].el.getBoundingClientRect().top + scrollY;
        if (top <= probe) pick = i;
      }
      if (pick !== cur) {
        if (cur >= 0) map[cur].btn.classList.remove('on');
        map[pick].btn.classList.add('on');
        map[pick].btn.scrollIntoView({ block: 'nearest', inline: 'center' });
        cur = pick;
      }
    }
    var t = false;
    addEventListener('scroll', function () {
      if (!t) { t = true; raf(function () { sync(); t = false; }); }
    }, { passive: true });
    sync();
  }

  function countUp(el, to, dur) {
    if (reduce) { el.textContent = String(to); return; }
    var from = 0, t0 = 0;
    function step(ts) {
      if (!t0) t0 = ts;
      var k = Math.min(1, (ts - t0) / (dur || 620));
      var e = 1 - Math.pow(1 - k, 3);
      el.textContent = String(Math.round(from + (to - from) * e));
      if (k < 1) raf(step);
    }
    raf(step);
  }

  function numbers() {
    $$('.hstat .n').forEach(function (el) {
      var raw = (el.textContent || '').trim();
      if (!/^\d+$/.test(raw)) return;
      el.classList.add('v21-num');
      countUp(el, parseInt(raw, 10));
    });
  }

  function decorateRows() {
    $$('#chgRows .chgrow, #news .nitem, .plist > *').forEach(function (row) {
      if (row.dataset.v21) return;
      row.dataset.v21 = '1';
      var em = row.querySelector('.tt em, .ar, .art');
      var name = em ? (em.textContent || '') : (row.textContent || '').slice(0, 20);
      row.style.setProperty('--v21-ac', accentFor(name));
      row.classList.add('v21-acc');
    });
  }

  function reveal() {
    if (!('IntersectionObserver' in window)) return;
    var sel = '.plist > *, .insgrid > *, #chgRows .chgrow, #boards .glass, #matrix .glass, #news .nitem';
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target, sibs = Array.prototype.slice.call(el.parentNode.children).indexOf(el);
        el.classList.add('v21-in', 'd' + Math.min(3, sibs % 4));
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    $$(sel).forEach(function (el) { io.observe(el); });
  }

  function lead() {
    var hero = $('.hero.glass') || $('.wrap > header');
    if (!hero || $('.v21-lead')) return;
    var box = document.createElement('div');
    box.className = 'v21-lead';
    box.setAttribute('role', 'note');

    var row = $('#chgRows .chgrow');
    var tag = document.createElement('span');
    tag.className = 'tag';
    tag.textContent = 'TODAY';
    var main = document.createElement('div');
    main.className = 'main';

    if (row) {
      var tt = row.querySelector('.tt');
      var emEl = tt ? tt.querySelector('em') : null;
      var link = tt ? tt.querySelector('a') : null;
      var artist = emEl ? emEl.textContent.trim() : '';
      var title = '';
      if (link) {
        title = link.textContent.trim();
      } else if (tt) {
        var clone = tt.cloneNode(true);
        var e2 = clone.querySelector('em');
        if (e2) e2.remove();
        title = clone.textContent.trim();
      }
      var rk = $$('.rk', row).map(function (n) { return (n.textContent || '').trim(); });
      var dl = $('.dl', row);
      var delta = dl ? (dl.textContent || '').trim() : '';
      var up = dl && dl.classList.contains('up');

      var h = document.createElement('div');
      h.className = 'ttl';
      h.textContent = title || '今日最大变动';
      var meta = document.createElement('div');
      meta.className = 'meta';
      meta.textContent = (artist ? artist + ' · ' : '') +
        'Melon 位次 ' + (rk[0] || '—') + ' → ' + (rk[1] || '—') +
        ' · 为今日单日位次变化最大条目';
      main.appendChild(h);
      main.appendChild(meta);

      var v = document.createElement('div');
      v.className = 'vv';
      v.textContent = delta || '—';
      if (!up && dl) v.style.opacity = '.78';
      tag.textContent = up ? 'BIGGEST RISE' : 'BIGGEST DROP';
      main.appendChild(v);
    } else {
      var n = $('.hstat .n');
      var h2 = document.createElement('div');
      h2.className = 'ttl';
      h2.textContent = '今日榜单已收盘';
      var m2 = document.createElement('div');
      m2.className = 'meta';
      m2.textContent = '八榜原始数据直采，跨日变化与音源趋势同步更新';
      main.appendChild(h2);
      main.appendChild(m2);
    }

    box.appendChild(tag);
    box.appendChild(main);
    hero.parentNode.insertBefore(box, hero.nextSibling);
  }

  function tears() {
    $$('.wrap > section').forEach(function (sec) {
      if (sec.dataset.v21t) return;
      sec.dataset.v21t = '1';
    });
  }

  ready(function () {
    progressBar();
    rail();
    lead();
    tears();
    numbers();
    decorateRows();
    reveal();
    var mo = new MutationObserver(function () {
      decorateRows();
      reveal();
    });
    ['chgRows', 'pSongs', 'pNews', 'boardBox'].forEach(function (id) {
      var n = document.getElementById(id);
      if (n) mo.observe(n, { childList: true, subtree: false });
    });
  });
})();
