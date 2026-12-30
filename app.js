/* MADHYA · engine. Plain JS, no dependencies.
   Data comes from sutras.js (VBT_SUTRAS, VBT_SANSKRIT) and content.js (everything else). */
(function () {
  "use strict";

  /* ---------- storage ---------- */
  var store = {
    get: function (k, d) {
      try { var v = localStorage.getItem("madhya." + k); return v === null ? d : JSON.parse(v); }
      catch (e) { return d; }
    },
    set: function (k, v) {
      try { localStorage.setItem("madhya." + k, JSON.stringify(v)); } catch (e) { /* private mode */ }
    }
  };

  var lang0 = store.get("lang", "en"), lang = lang0 === "hi" ? "hi" : "en";   /* German loads its own file first, see needDe */
  var marks = store.get("marks", {}) || {};
  var notes = store.get("notes", {}) || {};
  var bellOn = store.get("bell", true) !== false;
  var filter = { q: "", cat: "all", status: "all" };
  var openN = null;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- helpers ---------- */
  function T(o) { if (!o) return ""; return o[lang] !== undefined ? o[lang] : (o.en || ""); }
  function U(k) { return T(VBT_UI[k]); }
  function $(s, r) { return (r || document).querySelector(s); }
  function el(tag, attrs, kids) {
    var e = document.createElement(tag), k;
    if (attrs) for (k in attrs) {
      if (!Object.prototype.hasOwnProperty.call(attrs, k) || attrs[k] === null || attrs[k] === undefined || attrs[k] === false) continue;
      if (k === "class") e.className = attrs[k];
      else if (k === "text") e.textContent = attrs[k];
      else if (k === "html") e.innerHTML = attrs[k];
      else if (k.slice(0, 2) === "on") e.addEventListener(k.slice(2), attrs[k]);
      else e.setAttribute(k, attrs[k] === true ? "" : attrs[k]);
    }
    if (kids) (Array.isArray(kids) ? kids : [kids]).forEach(function (c) {
      if (c === null || c === undefined || c === false) return;
      e.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return e;
  }
  function fill(s, map) { return s.replace(/\{(\w+)\}/g, function (m, k) { return map[k] !== undefined ? map[k] : m; }); }
  var catById = {};
  VBT_CATS.forEach(function (c) { catById[c.id] = c; });
  var byN = {};
  VBT_SUTRAS.forEach(function (s) { byN[s.n] = s; });

  /* source numbering: by group, then by order in content.js */
  var srcOrder = [];
  VBT_SOURCE_GROUPS.forEach(function (g) {
    Object.keys(VBT_SOURCES).forEach(function (id) { if (VBT_SOURCES[id].g === g.id) srcOrder.push(id); });
  });
  var srcNum = {};
  srcOrder.forEach(function (id, i) { srcNum[id] = i + 1; });

  function refs(ids) {
    if (!ids || !ids.length) return null;
    var span = el("span", { class: "refs" });
    ids.forEach(function (id) {
      if (!srcNum[id]) { if (window.console) console.warn("Madhya: unknown source id", id); return; }
      span.appendChild(el("a", {
        class: "ref", href: "#src-" + id, text: String(srcNum[id]),
        "aria-label": U("srcWord") + " " + srcNum[id], title: VBT_SOURCES[id].t
      }));
    });
    return span;
  }
  function gradeBadge(g) { return el("span", { class: "grade " + g, text: U("grade_" + g) }); }

  function verseBlock(list, withNote) {
    var box = el("div", { class: "verse" });
    list.forEach(function (v) {
      var d = VBT_SANSKRIT[v];
      if (!d) return;
      var one = el("div", { class: "one" });
      one.appendChild(el("p", { class: "vn", text: U("verse") + " " + v }));
      var dv = el("p", { class: "deva", lang: "sa" });
      d.deva.forEach(function (l, i) { if (i) dv.appendChild(el("br")); dv.appendChild(document.createTextNode(l)); });
      var ia = el("p", { class: "iast", lang: "sa-Latn" });
      d.iast.forEach(function (l, i) { if (i) ia.appendChild(el("br")); ia.appendChild(document.createTextNode(l)); });
      one.appendChild(dv); one.appendChild(ia);
      box.appendChild(one);
    });
    if (withNote) box.appendChild(el("p", { class: "src", text: U("sanskritNote") }));
    return box;
  }

  /* ---------- sutra of the day ---------- */
  function todayN() {
    var d = new Date();
    var days = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
    return ((days * 37 + 11) % 112 + 112) % 112 + 1;   /* 37 is coprime with 112: every method comes round */
  }

  /* ---------- static chrome ---------- */
  function renderChrome() {
    document.documentElement.lang = lang;
    document.documentElement.classList.toggle("rtl", lang === "he");      /* Hebrew reads right to left; extra.css turns the text blocks */
    document.title = T(VBT_SITE.title);
    $(".skip").textContent = U("skip");
    $("#brandName").textContent = T(VBT_SITE.name);
    var mb = $("#menuBtn"); mb.textContent = U("menu");
    var lb = $("#langBtn"); lb.textContent = LNAME[lang] + " ▾"; lb.setAttribute("aria-label", "Language: " + LNAME[lang]);
    lb.setAttribute("lang", lang);
    $("#heroKicker").textContent = U("heroKicker");
    $("#heroTitle .h1-name").textContent = T(VBT_SITE.name);
    $("#heroTitle .h1-tag").textContent = T(VBT_SITE.tagline);
    $("#heroLede").textContent = U("heroLede");
    $("#heroMeta").textContent = U("heroMeta");
    $("#heroEnter").textContent = U("enter");
    $("#heroBegin").textContent = U("begin");
    $("#foot1").textContent = U("footer1");
    $("#foot2").textContent = U("footer2");
    $("#footTop").textContent = U("top");

    var menu = $("#menu"); menu.innerHTML = "";
    VBT_CHAPTERS.forEach(function (c, i) {
      menu.appendChild(el("a", { href: "#" + c.id, "data-id": c.id }, [
        el("span", { class: "num", text: String(i + 1) }), el("span", { text: T(c.nav) })
      ]));
    });

    var s = byN[todayN()], td = $("#today"); td.innerHTML = "";
    td.appendChild(el("p", { class: "lab", text: U("today") }));
    td.appendChild(el("h2", { text: T(s.t) }));
    td.appendChild(el("p", { text: T(s.p) }));
    td.appendChild(el("div", { class: "row" }, [
      el("button", { class: "btn small primary", type: "button", text: U("open") + " · " + U("method") + " " + s.n, onclick: function () { go(s.n); } }),
      el("small", { text: U("todayNote") })
    ]));
  }

  /* ---------- chapters ---------- */
  function renderChapters() {
    var host = $("#chapters"); host.innerHTML = "";
    VBT_CHAPTERS.forEach(function (c) {
      var wide = c.id === "library" || c.id === "myths";
      var sec = el("section", { class: "chapter" + (wide ? " wide" : ""), id: c.id, "aria-labelledby": "h-" + c.id });
      var wrap = el("div", { class: "wrap" });
      var head = el("div", { class: "head" }, [
        el("p", { class: "kicker", text: T(c.kicker) }),
        el("h2", { id: "h-" + c.id, text: T(c.title) }),
        el("p", { class: "lede", text: T(c.lede) })
      ]);
      var body = el("div", { class: "body" });
      c.blocks.forEach(function (b) { var n = renderBlock(b); if (n) body.appendChild(n); });
      wrap.appendChild(head); wrap.appendChild(body); sec.appendChild(wrap); host.appendChild(sec);
    });
  }

  function renderBlock(b) {
    var p, box;
    switch (b.k) {
      case "p": p = el("p", { html: T(b) }); if (b.s) p.appendChild(refs(b.s)); return p;
      case "h": return el("h3", { text: T(b) });
      case "note": return el("div", { class: "note" }, el("p", { html: T(b) }));
      case "verse": return verseBlock(b.v, true);
      case "gradekey":
        return el("p", { class: "gradekey" }, [el("span", { class: "gk-t", text: U("gradeKey") + ":" }), el("span", { html: U("gradeKeyText") })]);
      case "claim":
        p = el("p", { html: T(b) }); if (b.s) p.appendChild(refs(b.s));
        return el("div", { class: "claim" }, [gradeBadge(b.g), p]);
      case "list":
        return el("ul", { class: "plain-list" }, b.items.map(function (i) { return el("li", { html: T(i) }); }));
      case "steps":
        return el("ol", { class: "steps" }, b.items.map(function (i) { return el("li", { html: T(i) }); }));
      case "terms":
        return el("div", { class: "terms" }, b.items.map(function (i) {
          return el("div", { class: "term" }, [
            el("h3", null, [lang === "hi" ? i.d : i.w, el("span", { text: lang === "hi" ? i.w : i.d, lang: lang === "hi" ? "sa-Latn" : "sa" })]),
            el("p", { html: T(i) })
          ]);
        }));
      case "help":
        box = el("div", { class: "help" }, el("h3", { text: T(VBT_HELP.title) }));
        box.appendChild(el("ul", null, VBT_HELP.items.map(function (i) {
          var li = el("li", { html: T(i) });
          if (i.s && VBT_SOURCES[i.s]) {
            li.appendChild(document.createTextNode(" "));
            li.appendChild(el("a", { href: VBT_SOURCES[i.s].url, target: "_blank", rel: "noopener noreferrer", text: VBT_SOURCES[i.s].url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "") }));
          }
          return li;
        })));
        return box;
      case "widget":
        if (b.id === "library") return renderLibrary();
        if (b.id === "quiz") return renderQuiz();
        if (b.id === "myths") return renderMyths();
        if (b.id === "sources") return renderSources();
        return null;
    }
    return null;
  }

  /* ---------- library ---------- */
  var libRefs = {};
  function markOf(n) { return marks[n] || ""; }

  function matches(s) {
    if (filter.cat !== "all" && s.c !== filter.cat) return false;
    var m = markOf(s.n);
    if (filter.status === "easy" && !s.easy) return false;
    if (filter.status === "tried" && m !== "tried" && m !== "mine") return false;
    if (filter.status === "mine" && m !== "mine") return false;
    if (filter.status === "untried" && m) return false;
    var q = filter.q.trim().toLowerCase();
    if (!q) return true;
    if (/^\d+$/.test(q)) return String(s.n) === q || String(s.v) === q;
    var c = catById[s.c];
    var hay = [s.n, s.v, s.t.en, s.t.hi, s.x.en, s.x.hi, s.p.en, s.p.hi, c.en, c.hi].join(" ").toLowerCase();
    return q.split(/\s+/).every(function (w) { return hay.indexOf(w) !== -1; });
  }

  function renderLibrary() {
    var root = el("div", { class: "lib" });
    var tools = el("div", { class: "lib-tools" });

    var search = el("input", { type: "search", id: "libQ", placeholder: U("searchPh"), value: filter.q, autocomplete: "off",
      oninput: function () { filter.q = this.value; drawLibrary(); } });
    var sel = el("select", { id: "libS", onchange: function () { filter.status = this.value; drawLibrary(); } },
      [["all", "fAll"], ["easy", "fEasy"], ["untried", "fUntried"], ["tried", "fTried"], ["mine", "fMine"]].map(function (o) {
        var op = el("option", { value: o[0], text: U(o[1]) }); if (filter.status === o[0]) op.selected = true; return op;
      }));
    tools.appendChild(el("div", { class: "lib-row" }, [
      el("div", { class: "field" }, [el("label", { for: "libQ", text: U("search") }), search]),
      el("div", { class: "field narrow" }, [el("label", { for: "libS", text: U("status") }), sel]),
      el("button", { class: "btn", type: "button", text: U("random"), onclick: function () {
        var pool = VBT_SUTRAS.filter(matches); if (!pool.length) pool = VBT_SUTRAS;
        go(pool[Math.floor(Math.random() * pool.length)].n);
      } })
    ]));

    var chips = el("div", { class: "chips", role: "group", "aria-labelledby": "chipsLab" });
    function chip(id, label, count) {
      return el("button", { class: "chip", type: "button", "data-cat": id, "aria-pressed": filter.cat === id ? "true" : "false",
        onclick: function () { filter.cat = id; drawLibrary(); } }, [label, el("span", { class: "ct", text: String(count) })]);
    }
    chips.appendChild(chip("all", U("all"), VBT_SUTRAS.length));
    VBT_CATS.forEach(function (c) {
      var n = VBT_SUTRAS.filter(function (s) { return s.c === c.id; }).length;
      if (n) chips.appendChild(chip(c.id, T(c), n));
    });
    tools.appendChild(el("div", null, [el("span", { class: "chips-lab", id: "chipsLab", text: U("category") }), chips]));
    root.appendChild(tools);

    var mapBox = el("div", { class: "map-box" }, [
      el("h3", { text: U("mapTitle") }),
      el("div", { class: "map", id: "map" }),
      el("p", { class: "map-count", id: "mapCount" }),
      el("p", { class: "map-meta" }, [
        el("span", { class: "lg" }, [el("i", { class: "sw" }), U("mapLegend0")]),
        el("span", { class: "lg" }, [el("i", { class: "sw tried" }), U("mapLegend1")]),
        el("span", { class: "lg" }, [el("i", { class: "sw mine" }), U("mapLegend2")]),
        el("span", { text: U("mapNote") })
      ])
    ]);
    root.appendChild(mapBox);
    root.appendChild(el("p", { class: "lib-count", id: "libCount", "aria-live": "polite" }));
    root.appendChild(el("div", { class: "grid", id: "grid" }));
    libRefs = { root: root, chips: chips };
    setTimeout(drawLibrary, 0);
    return root;
  }

  function statusLabel(n) { var m = markOf(n); return m === "mine" ? U("mMine") : m === "tried" ? U("mTried") : U("mNone"); }

  function drawLibrary() {
    var grid = $("#grid"), map = $("#map"); if (!grid || !map) return;
    Array.prototype.forEach.call(libRefs.chips.children, function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-cat") === filter.cat ? "true" : "false");
    });
    var list = VBT_SUTRAS.filter(matches), shown = {};
    list.forEach(function (s) { shown[s.n] = 1; });
    grid.innerHTML = "";
    list.forEach(function (s) { grid.appendChild(card(s)); });
    if (!list.length) grid.appendChild(el("p", { class: "empty", text: U("none") }));
    $("#libCount").textContent = fill(U("showing"), { n: list.length });

    map.innerHTML = "";
    var t = 0, m = 0;
    VBT_SUTRAS.forEach(function (s) {
      var mk = markOf(s.n); if (mk === "mine") m++; else if (mk === "tried") t++;
      map.appendChild(el("button", {
        class: "dot" + (mk ? " " + mk : "") + (shown[s.n] ? "" : " dim"), type: "button", text: String(s.n),
        "aria-label": U("method") + " " + s.n + ": " + T(s.t) + " (" + statusLabel(s.n) + ")", title: s.n + " · " + T(s.t),
        onclick: function () { go(s.n); }
      }));
    });
    $("#mapCount").textContent = fill(U("mapCount"), { t: t + m, m: m, r: 112 - t - m });
  }

  function tagsFor(s, withStatus) {
    var tags = el("div", { class: "tags" }), mk = markOf(s.n);
    if (withStatus && mk) tags.appendChild(el("span", { class: "tag st-" + mk, text: mk === "mine" ? U("mMine") : U("mTried") }));
    if (s.easy) tags.appendChild(el("span", { class: "tag", text: U("easy") }));
    if (s.w) tags.appendChild(el("span", { class: "tag warn", text: U("caution") }));
    if (s.chk) tags.appendChild(el("span", { class: "tag chk", text: U("check") }));
    return tags;
  }

  function card(s) {
    return el("button", { class: "card", type: "button", "data-n": s.n, onclick: function () { go(s.n); } }, [
      el("div", { class: "top" }, [el("span", { class: "no", text: String(s.n) }), el("span", { class: "cat", text: T(catById[s.c]) })]),
      el("span", { class: "ttl", text: T(s.t) }),
      el("span", { class: "snip", text: T(s.x) }),
      tagsFor(s, true)
    ]);
  }

  /* ---------- bell (WebAudio, no files) ---------- */
  var actx = null;
  function ring() {
    if (!bellOn) return;
    try {
      var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      if (!actx) actx = new AC();
      if (actx.state === "suspended") actx.resume();
      var now = actx.currentTime, out = actx.createGain();
      out.gain.value = 0.5; out.connect(actx.destination);
      [[1, 0.5, 5.5], [2.01, 0.22, 4.2], [2.76, 0.16, 3.2], [5.4, 0.07, 1.8]].forEach(function (p) {
        var o = actx.createOscillator(), g = actx.createGain();
        o.type = "sine"; o.frequency.value = 396 * p[0];
        g.gain.setValueAtTime(0.0001, now);
        g.gain.exponentialRampToValueAtTime(p[1], now + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, now + p[2]);
        o.connect(g); g.connect(out); o.start(now); o.stop(now + p[2] + 0.1);
      });
    } catch (e) { /* audio not available */ }
  }

  /* ---------- timer ---------- */
  var timer = { total: 120, left: 120, endAt: 0, id: null, running: false };
  function stopTimer() { if (timer.id) clearInterval(timer.id); timer.id = null; timer.running = false; }
  function fmt(sec) { var s = Math.max(0, Math.ceil(sec)); return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2); }

  function timerTool() {
    var R = 46, C = 2 * Math.PI * R;
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg"); svg.setAttribute("viewBox", "0 0 100 100"); svg.setAttribute("aria-hidden", "true");
    var trk = document.createElementNS(ns, "circle"), prg = document.createElementNS(ns, "circle");
    [trk, prg].forEach(function (c) { c.setAttribute("cx", 50); c.setAttribute("cy", 50); c.setAttribute("r", R); });
    trk.setAttribute("class", "trk"); prg.setAttribute("class", "prg");
    prg.setAttribute("stroke-dasharray", C); prg.setAttribute("stroke-dashoffset", 0);
    svg.appendChild(trk); svg.appendChild(prg);
    var time = el("div", { class: "time", role: "timer", "aria-live": "off", text: fmt(timer.total) });
    var msg = el("p", { class: "msg", "aria-live": "polite" });
    var go = el("button", { class: "btn small primary", type: "button", text: U("start") });
    var rs = el("button", { class: "btn small", type: "button", text: U("reset") });
    var bl = el("button", { class: "btn small", type: "button", "aria-pressed": bellOn ? "true" : "false", text: bellOn ? U("bellOn") : U("bellOff") });
    var durs = el("div", { class: "row", role: "group", "aria-label": U("timer") });

    function paint() {
      time.textContent = fmt(timer.left);
      prg.setAttribute("stroke-dashoffset", C * (1 - timer.left / timer.total));
      go.textContent = timer.running ? U("pause") : (timer.left < timer.total && timer.left > 0 ? U("resume") : U("start"));
      Array.prototype.forEach.call(durs.children, function (b) {
        b.setAttribute("aria-pressed", Number(b.getAttribute("data-m")) * 60 === timer.total ? "true" : "false");
      });
    }
    function tick() {
      timer.left = (timer.endAt - Date.now()) / 1000;
      if (timer.left <= 0) { timer.left = 0; stopTimer(); ring(); msg.textContent = U("timerDone"); }
      paint();
    }
    function setDur(m) { stopTimer(); timer.total = m * 60; timer.left = timer.total; msg.textContent = ""; paint(); }
    [1, 2, 3, 5].forEach(function (m) {
      durs.appendChild(el("button", { class: "btn small", type: "button", "data-m": m, text: m + " " + U("minutes"), onclick: function () { setDur(m); } }));
    });
    go.addEventListener("click", function () {
      if (timer.running) { stopTimer(); timer.left = Math.max(0, (timer.endAt - Date.now()) / 1000); paint(); return; }
      if (timer.left <= 0) timer.left = timer.total;
      if (timer.left === timer.total) ring();
      msg.textContent = "";
      timer.endAt = Date.now() + timer.left * 1000; timer.running = true;
      timer.id = setInterval(tick, 250); paint();
    });
    rs.addEventListener("click", function () { setDur(timer.total / 60); });
    bl.addEventListener("click", function () {
      bellOn = !bellOn; store.set("bell", bellOn);
      bl.setAttribute("aria-pressed", bellOn ? "true" : "false"); bl.textContent = bellOn ? U("bellOn") : U("bellOff");
      if (bellOn) ring();
    });
    stopTimer(); timer.left = timer.total;
    var tool = el("div", { class: "tool" }, [
      el("h3", { text: U("timer") }), durs,
      el("div", { class: "timer-face" }, [svg, time]),
      el("div", { class: "row" }, [go, rs, bl]), msg
    ]);
    paint();
    return tool;
  }

  /* ---------- breath pacer ---------- */
  var pacer = { raf: null, tid: null, on: false };
  function stopPacer() {
    if (pacer.raf) cancelAnimationFrame(pacer.raf);
    if (pacer.tid) clearInterval(pacer.tid);
    pacer.raf = null; pacer.tid = null; pacer.on = false;
  }
  function pacerTool() {
    /* in 4s · turn 1.5s · out 6s · turn 1.5s  (about 4.6 breaths a minute, no forced holds) */
    var phases = [["pIn", 4], ["pTurn", 1.5], ["pOut", 6], ["pTurn", 1.5]], cycle = 13;
    var orb = el("div", { class: "pacer-orb" }), word = el("div", { class: "pacer-word", "aria-live": "off" });
    var btn = el("button", { class: "btn small", type: "button", text: U("pacerStart"), "aria-pressed": "false" });
    var t0 = 0;
    function at(t) {
      var x = t % cycle, acc = 0, i;
      for (i = 0; i < phases.length; i++) { if (x < acc + phases[i][1]) return { i: i, f: (x - acc) / phases[i][1] }; acc += phases[i][1]; }
      return { i: 0, f: 0 };
    }
    function ease(f) { return 0.5 - 0.5 * Math.cos(Math.PI * f); }
    function frame() {
      var p = at((Date.now() - t0) / 1000), s;
      if (p.i === 0) s = 0.42 + 0.58 * ease(p.f); else if (p.i === 1) s = 1; else if (p.i === 2) s = 1 - 0.58 * ease(p.f); else s = 0.42;
      if (!reduce) orb.style.transform = "scale(" + s.toFixed(3) + ")";
      var w = U(phases[p.i][0]); if (word.textContent !== w) word.textContent = w;
    }
    function loop() { frame(); pacer.raf = requestAnimationFrame(loop); }
    btn.addEventListener("click", function () {
      if (pacer.on) { stopPacer(); btn.textContent = U("pacerStart"); btn.setAttribute("aria-pressed", "false"); word.textContent = ""; orb.style.transform = ""; return; }
      stopPacer(); pacer.on = true; t0 = Date.now();
      btn.textContent = U("pacerStop"); btn.setAttribute("aria-pressed", "true");
      if (reduce) { frame(); pacer.tid = setInterval(frame, 250); } else loop();
    });
    return el("div", { class: "tool" }, [
      el("h3", { text: U("pacer") }),
      el("div", { class: "pacer-face" }, [el("div", { class: "pacer-ring" }), orb, word]),
      el("div", { class: "row" }, btn),
      el("p", { class: "small", text: U("pacerNote") })
    ]);
  }

  /* ---------- detail sheet ---------- */
  var sheet = $("#sheet"), lastFocus = null, saveT = null, backHash = "";

  function go(n) { if (window.AURA && byN[n]) window.AURA.door(byN[n], function () { openSheet(n); }); else openSheet(n); }
  /* Osho's talks on this text: we point to the chapter, we do not copy his words (they are under copyright) */
  var OSHO_T = {
    h: { en: "Osho on this method", hi: "इस विधि पर ओशो", de: "Osho zu dieser Methode", fr: "Osho sur cette méthode", pt: "Osho sobre este método" },
    a: { en: "The Book of Secrets, chapter {c}: “{t}” (his techniques {a} to {b}).", hi: "The Book of Secrets (हिंदी में ‘तंत्र-सूत्र’), अध्याय {c}: “{t}” (उनकी विधियाँ {a} से {b})।", de: "The Book of Secrets (deutsch: „Das Buch der Geheimnisse“), Kapitel {c}: „{t}“ (seine Techniken {a} bis {b}).", fr: "The Book of Secrets (en français : « Le Livre des secrets »), chapitre {c} : « {t} » (ses techniques {a} à {b}).", pt: "The Book of Secrets (em português: “O Livro dos Segredos”), capítulo {c}: “{t}” (as técnicas {a} a {b} dele)." },
    n: { en: "Osho follows Paul Reps' list of 112. Our count goes verse by verse, so his number for the same verse can run up to three ahead of ours. Where that crosses into the next talk, both chapters are shown. His words are under copyright, so we point to the chapter and do not copy it.", hi: "ओशो पॉल रेप्स की 112 की सूची से चलते हैं। हमारी गिनती श्लोक-दर-श्लोक है, इसलिए उसी श्लोक का उनका क्रमांक हमसे तीन तक आगे हो सकता है। जहाँ इससे अगला प्रवचन लग जाता है, वहाँ दोनों अध्याय दिखाए गए हैं। उनके शब्द कॉपीराइट में हैं, इसलिए हम सिर्फ़ अध्याय बताते हैं, पाठ की नकल नहीं करते।", de: "Osho folgt der Liste von Paul Reps. Wir zählen Vers für Vers, daher kann seine Nummer für denselben Vers bis zu drei höher liegen als unsere. Wo das in den nächsten Vortrag reicht, zeigen wir beide Kapitel. Seine Worte sind urheberrechtlich geschützt, deshalb verweisen wir nur auf das Kapitel.", fr: "Osho suit la liste de 112 de Paul Reps. Nous comptons verset par verset : son numéro pour le même verset peut donc dépasser le nôtre de trois au plus. Quand cela déborde sur l’entretien suivant, les deux chapitres sont indiqués. Ses paroles sont protégées par le droit d’auteur : nous renvoyons au chapitre sans le recopier.", pt: "Osho segue a lista de 112 de Paul Reps. Nós contamos verso por verso, então o número dele para o mesmo verso pode ficar até três à frente do nosso. Quando isso alcança a palestra seguinte, mostramos os dois capítulos. As palavras dele têm direitos autorais, por isso indicamos o capítulo e não copiamos o texto." },
    l: { en: "Open it in the OSHO Online Library", hi: "OSHO ऑनलाइन लाइब्रेरी में खोलिए", de: "In der OSHO Online Library öffnen", fr: "Ouvrir dans l’OSHO Online Library", pt: "Abrir na OSHO Online Library" }
  };
  function oshoBox(n) {
    var O = window.VBT_OSHO, cs = [], i, hi = Math.min(112, n + 3); if (!O) return null;
    for (i = 0; i < O.ch.length; i++) if (O.ch[i][2] <= hi && O.ch[i][3] >= n) cs.push(O.ch[i]);
    if (!cs.length) return null;
    var kids = [el("span", { class: "bt", text: T(OSHO_T.h) })];
    cs.forEach(function (c) { kids.push(el("p", { text: T(OSHO_T.a).replace("{c}", c[0]).replace("{t}", c[1]).replace("{a}", c[2]).replace("{b}", c[3]) })); });
    kids.push(el("p", { class: "osho-n", text: T(OSHO_T.n) }));
    kids.push(el("a", { class: "btn small", href: O.link, target: "_blank", rel: "noopener noreferrer", text: T(OSHO_T.l) + " ↗" }));
    return el("div", { class: "box osho" }, kids);
  }
  function openSheet(n, keepFocus) {
    var s = byN[n]; if (!s) return;
    if (!sheet.open && !keepFocus) lastFocus = document.activeElement;
    if (!sheet.open) backHash = /^#m\d+$/.test(location.hash) ? "#library" : location.hash;
    stopTimer(); stopPacer();
    openN = n;
    sheet.innerHTML = "";
    var cat = catById[s.c];
    var closeBtn = el("button", { class: "icon-btn", type: "button", "aria-label": U("close"), text: "✕", onclick: closeSheet });
    var bar = el("div", { class: "sheet-bar" }, [
      el("span", { class: "where", text: U("method") + " " + s.n + " / 112 · " + U("verse") + " " + s.v }),
      el("div", { class: "navs" }, [
        el("button", { class: "icon-btn", type: "button", disabled: n <= 1, "aria-label": U("prev"), text: "← " + U("prev"), onclick: function () { openSheet(n - 1, true); } }),
        el("button", { class: "icon-btn", type: "button", disabled: n >= 112, "aria-label": U("next"), text: U("next") + " →", onclick: function () { openSheet(n + 1, true); } }),
        closeBtn
      ])
    ]);
    var body = el("div", { class: "sheet-in" });
    body.appendChild(el("p", { class: "no-big", text: U("method") + " " + s.n + " · " + T(cat) }));
    body.appendChild(el("h2", { id: "sheetTitle", tabindex: "-1", text: T(s.t) }));
    body.appendChild(tagsFor(s, false));
    if (VBT_SANSKRIT[s.v]) {
      body.appendChild(el("h3", { text: U("sanskrit") }));
      body.appendChild(verseBlock([s.v], true));
    }
    body.appendChild(el("h3", { text: U("rendering") }));
    body.appendChild(el("p", { text: T(s.x) }));
    if (s.chk) body.appendChild(el("div", { class: "box chk" }, [el("span", { class: "bt", text: U("check") }), T(s.chk)]));
    body.appendChild(el("h3", { text: U("tryIt") }));
    body.appendChild(el("p", { class: "try", text: T(s.p) }));
    if (s.w && VBT_CAUTIONS[s.w]) body.appendChild(el("div", { class: "box warn" }, [el("span", { class: "bt", text: U("caution") }), T(VBT_CAUTIONS[s.w])]));

    var tools = el("div", { class: "tools" }, [timerTool(), s.pace ? pacerTool() : null]);
    body.appendChild(tools);

    body.appendChild(el("h3", { id: "markLab", text: U("mark") }));
    var mk = el("div", { class: "marks", role: "group", "aria-labelledby": "markLab" });
    [["", "mNone"], ["tried", "mTried"], ["mine", "mMine"]].forEach(function (o) {
      mk.appendChild(el("button", { class: "btn small", type: "button", "data-v": o[0], "aria-pressed": markOf(n) === o[0] ? "true" : "false", text: U(o[1]),
        onclick: function () {
          if (o[0]) marks[n] = o[0]; else delete marks[n];
          store.set("marks", marks);
          Array.prototype.forEach.call(mk.children, function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-v") === o[0] ? "true" : "false"); });
          drawLibrary();
        } }));
    });
    body.appendChild(mk);

    var sv = el("p", { class: "sv", "aria-live": "polite" });
    var ta = el("textarea", { id: "noteBox", placeholder: U("journalPh"), rows: "4" });
    ta.value = notes[n] || "";
    ta.addEventListener("input", function () {
      var v = ta.value;
      if (v.trim()) notes[n] = v; else delete notes[n];
      sv.textContent = "";
      clearTimeout(saveT);
      saveT = setTimeout(function () { store.set("notes", notes); sv.textContent = U("saved"); }, 400);
    });
    ta.addEventListener("blur", function () { store.set("notes", notes); });
    body.appendChild(el("div", { class: "journal" }, [el("h3", null, el("label", { for: "noteBox", text: U("journal") })), ta, sv]));

    sheet.appendChild(bar); sheet.appendChild(body);
    if (window.AURA) window.AURA.onOpen(s, sheet, body);
    if (!sheet.open) { if (sheet.showModal) sheet.showModal(); else sheet.setAttribute("open", ""); }
    sheet.scrollTop = 0;
    if (keepFocus) { var h = $("#sheetTitle", sheet); if (h) h.focus(); } else closeBtn.focus();
    try { history.replaceState(null, "", "#m" + n); } catch (e) { /* file:// quirks */ }
  }

  function closeSheet() {
    if (sheet.open) { if (sheet.close) sheet.close(); else sheet.removeAttribute("open"); }
  }
  sheet.addEventListener("close", function () {
    if (window.AURA) window.AURA.onClose();
    stopTimer(); stopPacer(); store.set("notes", notes);
    openN = null;
    try { history.replaceState(null, "", location.pathname + location.search + backHash); } catch (e) { /* ignore */ }
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
    else { var c = $('.card[data-n]'); if (c) c.focus(); }
  });
  sheet.addEventListener("click", function (e) { if (e.target === sheet) closeSheet(); });

  /* ---------- quiz ---------- */
  var HEAVY = { hold: 1, energy: 1, pain: 1, spin: 1, height: 1, teacher: 1, union: 1, inflate: 1, image: 1, dark: 1 };
  function renderQuiz() {
    var box = el("div", { class: "quiz" }), step = 0, score = {}, avoid = {};
    function draw() {
      box.innerHTML = "";
      if (step >= VBT_QUIZ.length) return result();
      var q = VBT_QUIZ[step];
      box.appendChild(el("p", { class: "step", text: fill(U("qOf"), { a: step + 1, b: VBT_QUIZ.length }) }));
      var h = el("h3", { tabindex: "-1", text: T(q.q) }); box.appendChild(h);
      box.appendChild(el("div", { class: "opts" }, q.a.map(function (a) {
        return el("button", { class: "opt", type: "button", text: T(a), onclick: function () {
          Object.keys(a.w || {}).forEach(function (k) { score[k] = (score[k] || 0) + a.w[k]; });
          (a.avoid || []).forEach(function (k) { avoid[k] = 1; });
          step++; draw(); var f = $("h3", box); if (f) f.focus();
        } });
      })));
    }
    function result() {
      var pool = VBT_SUTRAS.filter(function (s) { return !avoid[s.c] && !(s.w && (HEAVY[s.w] || (avoid.void && s.w === "void"))) && !s.chk; });
      var seed = todayN();
      pool.sort(function (a, b) {
        var sa = (score[a.c] || 0) * 2 + (a.easy ? 3 : 0) + (a.w ? -1 : 0), sb = (score[b.c] || 0) * 2 + (b.easy ? 3 : 0) + (b.w ? -1 : 0);
        return sb - sa || ((a.n * 7 + seed) % 13) - ((b.n * 7 + seed) % 13);
      });
      var picks = [], seen = {};
      pool.forEach(function (s) { if (picks.length < 3 && (seen[s.c] || 0) < 2) { picks.push(s); seen[s.c] = (seen[s.c] || 0) + 1; } });
      box.appendChild(el("h3", { tabindex: "-1", text: U("quizResult") }));
      box.appendChild(el("p", { class: "why", text: U("quizWhy") }));
      box.appendChild(el("div", { class: "res" }, picks.map(card)));
      box.appendChild(el("p", null, el("button", { class: "btn small", type: "button", text: U("quizAgain"), onclick: function () { step = 0; score = {}; avoid = {}; draw(); var f = $("h3", box); if (f) f.focus(); } })));
    }
    draw();
    return box;
  }

  /* ---------- myths ---------- */
  function renderMyths() {
    return el("div", { class: "myths" }, VBT_MYTHS.map(function (m, i) {
      var back = el("div", { class: "back", id: "myth-" + i, hidden: true }, [
        gradeBadge(m.g),
        (function () { var p = el("p", null, [el("strong", { text: U("weFind") + ": " }), T(m.truth)]); var r = refs(m.s); if (r) p.appendChild(r); return p; })()
      ]);
      var turn = el("span", { class: "turn", text: U("weFind") + " ↓" });
      var btn = el("button", { type: "button", "aria-expanded": "false", "aria-controls": "myth-" + i }, [
        el("span", { class: "lab", text: U("theySay") }), el("span", { class: "say", text: T(m.claim) }), turn
      ]);
      btn.addEventListener("click", function () {
        var open = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", open ? "false" : "true"); back.hidden = open;
        turn.textContent = U("weFind") + (open ? " ↓" : " ↑");
      });
      return el("div", { class: "myth" }, [btn, back]);
    }));
  }

  /* ---------- sources ---------- */
  function renderSources() {
    var box = el("div", { class: "srcs" });
    VBT_SOURCE_GROUPS.forEach(function (g) {
      var ids = srcOrder.filter(function (id) { return VBT_SOURCES[id].g === g.id; });
      if (!ids.length) return;
      box.appendChild(el("h3", { text: T(g) }));
      box.appendChild(el("ol", null, ids.map(function (id) {
        var s = VBT_SOURCES[id];
        return el("li", { id: "src-" + id }, [
          el("span", { class: "n", text: String(srcNum[id]) }), s.t + " ",
          el("a", { href: s.url, target: "_blank", rel: "noopener noreferrer", text: s.url.replace(/^https?:\/\/(www\.)?/, "").split("/")[0] + " ↗" })
        ]);
      })));
    });
    return box;
  }

  /* ---------- render everything / language ---------- */
  function renderAll() {
    renderChrome();
    renderChapters();
    spy();
  }

  var LNAME = { en: "English", hi: "हिंदी", de: "Deutsch", fr: "Français", pt: "Português", ru: "Русский", he: "עברית" }, LFILE = { de: "de.js", fr: "fr.js", pt: "pt.js", ru: "ru.js", he: "he.js" };
  var LSUB = { hi: "Hindi", de: "German", fr: "French", pt: "Portuguese", ru: "Russian", he: "Hebrew" };   /* so someone who cannot read the name still finds the language */
  function langReady(l) { return !LFILE[l] || (window.VBT_LANG_READY && window.VBT_LANG_READY[l]); }
  function needLang(l, cb) {     /* German, French and Portuguese live in their own files and are fetched only when asked for */
    if (langReady(l)) { cb(); return; }
    var sc = document.createElement("script"); sc.src = LFILE[l]; sc.onload = cb; sc.onerror = function () { /* stay in the current language */ };
    document.head.appendChild(sc);
  }
  function setLang(l) {
    if (!LNAME[l]) return;
    if (!langReady(l)) { needLang(l, function () { if (langReady(l)) setLang(l); }); return; }
    var anchor = null, off = 0, secs = document.querySelectorAll("main section[id]"), i, r;
    for (i = 0; i < secs.length; i++) { r = secs[i].getBoundingClientRect(); if (r.bottom > 80) { anchor = secs[i].id; off = r.top; break; } }
    lang = l; store.set("lang", lang);
    var wasOpen = sheet.open ? openN : null;
    renderAll();
    if (anchor) { var a = document.getElementById(anchor); if (a) window.scrollBy(0, a.getBoundingClientRect().top - off); }
    if (wasOpen) openSheet(wasOpen, true);
  }

  (function () {          /* language menu: five languages are too many for a button that just cycles */
    var lb = $("#langBtn"), box = el("div", { class: "lang-menu" }); box.hidden = true;
    Object.keys(LNAME).forEach(function (k) {
      box.appendChild(el("button", { type: "button", lang: k, "data-l": k, text: LNAME[k] + (LSUB[k] ? "  ·  " + LSUB[k] : ""), onclick: function () { box.hidden = true; lb.setAttribute("aria-expanded", "false"); setLang(k); } }));
    });
    lb.parentNode.parentNode.appendChild(box); lb.setAttribute("aria-haspopup", "true"); lb.setAttribute("aria-expanded", "false");
    lb.addEventListener("click", function (e) {
      e.stopPropagation(); box.hidden = !box.hidden; lb.setAttribute("aria-expanded", box.hidden ? "false" : "true");
      Array.prototype.forEach.call(box.children, function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-l") === lang ? "true" : "false"); });
    });
    document.addEventListener("click", function () { box.hidden = true; lb.setAttribute("aria-expanded", "false"); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !box.hidden) { box.hidden = true; lb.setAttribute("aria-expanded", "false"); lb.focus(); } });
  })();

  /* ---------- chapter menu ---------- */
  var menuBtn = $("#menuBtn"), menu = $("#menu");
  function setMenu(open) { menu.hidden = !open; menuBtn.setAttribute("aria-expanded", open ? "true" : "false"); }
  menuBtn.addEventListener("click", function () { setMenu(menu.hidden); if (!menu.hidden) { var a = $("a", menu); if (a) a.focus(); } });
  menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !menu.hidden) { setMenu(false); menuBtn.focus(); } });
  document.addEventListener("click", function (e) { if (!menu.hidden && !e.target.closest("#menu") && e.target !== menuBtn) setMenu(false); });

  var io = null;
  function spy() {
    if (!("IntersectionObserver" in window)) return;
    if (io) io.disconnect();
    io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        Array.prototype.forEach.call(menu.children, function (a) {
          var on = a.getAttribute("data-id") === e.target.id;
          a.classList.toggle("on", on);
          if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Array.prototype.forEach.call(document.querySelectorAll(".chapter"), function (s) { io.observe(s); });
  }

  /* ---------- quiet sky ---------- */
  function sky() {
    var cv = $("#sky"); if (!cv || !cv.getContext) return;
    var cx = cv.getContext("2d"), W = 0, H = 0, dpr = 1, stars = [], raf = null, t0 = Date.now();
    function seedStars() {
      var n = Math.round(Math.min(170, (W * H) / 9000)), i, r = 7;
      function rnd() { r = (r * 16807) % 2147483647; return r / 2147483647; }
      stars = [];
      for (i = 0; i < n; i++) stars.push({ x: rnd(), y: rnd() * 0.92, s: 0.4 + rnd() * 1.1, p: rnd() * 6.28, w: 0.15 + rnd() * 0.5, d: 0.6 + rnd() * 0.8 });
    }
    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth; H = window.innerHeight;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedStars(); draw();
    }
    function draw() {
      var t = (Date.now() - t0) / 1000, i, s, a, g;
      cx.clearRect(0, 0, W, H);
      g = cx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, "#090604"); g.addColorStop(0.6, "#120b06"); g.addColorStop(1, "#1a0f08");
      var tn = window.AURA ? window.AURA.tint() : [232, 98, 52], tc = tn.join(",");
      cx.fillStyle = g; cx.fillRect(0, 0, W, H);
      /* ember: one slow pulse, about the pace of a resting breath cycle */
      var pulse = reduce ? 0.5 : 0.5 + 0.5 * Math.sin(t * 2 * Math.PI / 13);
      var ex = W * 0.5, ey = H * 1.04, er = Math.max(W, H) * (0.42 + 0.05 * pulse);
      g = cx.createRadialGradient(ex, ey, 0, ex, ey, er);
      g.addColorStop(0, "rgba(" + tc + "," + (0.13 + 0.07 * pulse).toFixed(3) + ")");
      g.addColorStop(0.45, "rgba(" + tc + ",0.05)"); g.addColorStop(1, "rgba(" + tc + ",0)");
      cx.fillStyle = g; cx.fillRect(0, 0, W, H);
      /* moon haze, upper right */
      g = cx.createRadialGradient(W * 0.84, H * 0.14, 0, W * 0.84, H * 0.14, Math.min(W, H) * 0.5);
      g.addColorStop(0, "rgba(226,201,143,0.09)"); g.addColorStop(1, "rgba(226,201,143,0)");
      cx.fillStyle = g; cx.fillRect(0, 0, W, H);
      for (i = 0; i < stars.length; i++) {
        s = stars[i];
        a = reduce ? 0.55 * s.d : (0.3 + 0.35 * (0.5 + 0.5 * Math.sin(t * s.w + s.p))) * s.d;
        cx.fillStyle = "rgba(240,222,176," + Math.min(0.9, a).toFixed(3) + ")";
        cx.beginPath(); cx.arc(((s.x * W + (reduce ? 0 : t * 0.6 * s.d)) % (W + 4)), s.y * H, s.s, 0, 6.283); cx.fill();
      }
    }
    var last = 0;
    function loop(now) { if (now - last > 66) { last = now; draw(); } raf = requestAnimationFrame(loop); }   /* ~15 fps is plenty */
    function start() { if (!reduce && !raf && !document.hidden) raf = requestAnimationFrame(loop); }
    function stop() { if (raf) cancelAnimationFrame(raf); raf = null; }
    var rt = null;
    window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(size, 150); });
    document.addEventListener("visibilitychange", function () { if (document.hidden) stop(); else start(); });
    size(); start();
  }

  /* ---------- boot ---------- */
  renderAll();
  if (LFILE[lang0]) setLang(lang0);
  sky();
  var m = /^#m(\d{1,3})$/.exec(location.hash);
  if (m && byN[Number(m[1])]) setTimeout(function () { var s = document.getElementById("library"); if (s) s.scrollIntoView(); openSheet(Number(m[1])); }, 60);
  window.addEventListener("hashchange", function () {
    var h = /^#m(\d{1,3})$/.exec(location.hash);
    if (h && byN[Number(h[1])] && openN !== Number(h[1])) openSheet(Number(h[1]));
  });
  window.MADHYA = { count: VBT_SUTRAS.length, open: openSheet, setLang: setLang };
})();
