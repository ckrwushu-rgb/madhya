/* MADHYA · Listen and Future.
   Listen: one button that reads the methods aloud one after another in the chosen language (the recorded narration), like a radio.
   Future: one button that re-skins the whole site: tech type, neon cyan and magenta, scan lines, a few sharper words.
   window.LISTEN = { play(n), pause(), toggle() }   window.FUTURE = { on(), set(bool) } */
(function () {
  "use strict";
  var root = document.documentElement, SUT = window.VBT_SUTRAS || [];
  function lang() { var l = root.lang; return /^(hi|de|fr|pt|ru|he)$/.test(l) ? l : "en"; }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function get(k, d) { try { var v = localStorage.getItem("madhya." + k); return v === null ? d : v; } catch (e) { return d; } }
  function set(k, v) { try { localStorage.setItem("madhya." + k, String(v)); } catch (e) { /* private mode */ } }
  function pad3(n) { return ("00" + n).slice(-3); }
  var STR = {
    listen: { en: "Listen", hi: "सुनिए", de: "Hören", fr: "Écouter", pt: "Ouvir", ru: "Слушать", he: "האזנה" },
    method: { en: "Method", hi: "विधि", de: "Methode", fr: "Méthode", pt: "Método", ru: "Метод", he: "שיטה" },
    verse: { en: "Sanskrit verse", hi: "संस्कृत श्लोक", de: "Sanskrit-Vers", fr: "Verset sanskrit", pt: "Verso em sânscrito", ru: "Стих на санскрите", he: "פסוק בסנסקריט" },
    meaning: { en: "Meaning", hi: "अर्थ", de: "Bedeutung", fr: "Sens", pt: "Sentido", ru: "Смысл", he: "משמעות" },
    practice: { en: "Practice", hi: "अभ्यास", de: "Übung", fr: "Pratique", pt: "Prática", ru: "Практика", he: "תרגול" },
    open: { en: "Open this method", hi: "यह विधि खोलिए", de: "Diese Methode öffnen", fr: "Ouvrir cette méthode", pt: "Abrir este método", ru: "Открыть этот метод", he: "לפתוח את השיטה" },
    none: { en: "No recorded voice for this language yet.", hi: "इस भाषा की रिकॉर्ड की हुई आवाज़ अभी नहीं है।", de: "Für diese Sprache gibt es noch keine Aufnahme.", fr: "Pas encore de voix enregistrée pour cette langue.", pt: "Ainda não há voz gravada para este idioma.", ru: "Для этого языка пока нет записанного голоса.", he: "עדיין אין קול מוקלט לשפה הזו." },
    fail: { en: "This recording could not be loaded. Moving on.", hi: "यह रिकॉर्डिंग नहीं खुली। आगे बढ़ रहे हैं।", de: "Diese Aufnahme ließ sich nicht laden. Weiter.", fr: "Cet enregistrement n’a pas pu être chargé. On continue.", pt: "Esta gravação não pôde ser carregada. Seguindo.", ru: "Запись не загрузилась. Идём дальше.", he: "ההקלטה לא נטענה. ממשיכים." },
    prev: { en: "Previous method", hi: "पिछली विधि", de: "Vorherige Methode", fr: "Méthode précédente", pt: "Método anterior", ru: "Предыдущий метод", he: "השיטה הקודמת" },
    next: { en: "Next method", hi: "अगली विधि", de: "Nächste Methode", fr: "Méthode suivante", pt: "Próximo método", ru: "Следующий метод", he: "השיטה הבאה" },
    play: { en: "Play", hi: "चलाइए", de: "Abspielen", fr: "Lire", pt: "Tocar", ru: "Играть", he: "נגן" },
    pause: { en: "Pause", hi: "रोकिए", de: "Pause", fr: "Pause", pt: "Pausar", ru: "Пауза", he: "השהה" },
    close: { en: "Close the player", hi: "प्लेयर बंद कीजिए", de: "Player schließen", fr: "Fermer le lecteur", pt: "Fechar o player", ru: "Закрыть плеер", he: "לסגור את הנגן" },
    future: { en: "Future", hi: "Future", de: "Future", fr: "Future", pt: "Future", ru: "Future", he: "Future" },
    fTag: { en: "112 GATEWAYS · ENTER THE CORE", hi: "112 द्वार · केंद्र में प्रवेश", de: "112 PORTALE · EINTRITT IN DEN KERN", fr: "112 PORTAILS · ENTREZ DANS LE NOYAU", pt: "112 PORTAIS · ENTRE NO NÚCLEO", ru: "112 ПОРТАЛОВ · ВХОД В ЯДРО", he: "112 שערים · כניסה אל הליבה" },
    fEnter: { en: "INITIATE THE 112", hi: "112 आरंभ कीजिए", de: "DIE 112 STARTEN", fr: "LANCER LES 112", pt: "INICIAR OS 112", ru: "ЗАПУСТИТЬ 112", he: "להפעיל את ה־112" }
  };
  function S(k) { return STR[k][lang()] || STR[k].en; }

  /* ================= LISTEN ================= */
  var au = new Audio(), bar = null, cur = Number(get("listen.n", 1)) || 1, part = 0, playing = false, withVerse = get("listen.verse", "1") === "1", fails = 0, pill;
  au.preload = "auto";
  function parts(n) {
    var A = window.VBT_AUDIO || {}, L = lang(), out = [];
    if (withVerse && A.sa) out.push({ k: "verse", src: "audio/sa/" + pad3(n) + ".mp3" });
    if (A[L] === true) { out.push({ k: "meaning", src: "audio/" + L + "/" + pad3(n) + "x.mp3" }); out.push({ k: "practice", src: "audio/" + L + "/" + pad3(n) + "p.mp3" }); }
    return out;
  }
  function sutra(n) { return SUT[n - 1]; }
  function paint(msg) {
    if (pill) { pill.querySelector(".xl").textContent = S("listen"); pill.setAttribute("aria-label", S("listen")); pill.setAttribute("aria-pressed", playing ? "true" : "false"); }
    if (!bar) return;
    var s = sutra(cur), ps = parts(cur), p = ps[part];
    bar.querySelector(".lp-no").textContent = S("method") + " " + cur + " / " + SUT.length;
    bar.querySelector(".lp-ttl").textContent = s ? (s.t[lang()] || s.t.en) : "";
    bar.querySelector(".lp-part").textContent = msg || (p ? S(p.k === "verse" ? "verse" : p.k) : S("none"));
    var pb = bar.querySelector(".lp-play"); pb.textContent = playing ? "❚❚" : "▶"; pb.setAttribute("aria-label", S(playing ? "pause" : "play"));
    bar.querySelector(".lp-prev").setAttribute("aria-label", S("prev")); bar.querySelector(".lp-next").setAttribute("aria-label", S("next"));
    bar.querySelector(".lp-x").setAttribute("aria-label", S("close")); bar.querySelector(".lp-open").textContent = S("open");
    bar.querySelector(".lp-v span").textContent = S("verse");
  }
  function duck(on) { if (window.MUSIC && window.MUSIC.duck) try { window.MUSIC.duck(on); } catch (e) { /* ignore */ } }
  function load() {
    var ps = parts(cur);
    if (!ps.length) { playing = false; duck(false); paint(S("none")); return; }
    if (part >= ps.length) part = 0;
    au.src = ps[part].src;
    var pr = au.play(); if (pr && pr.catch) pr.catch(function () { playing = false; duck(false); paint(); });
    playing = true; duck(true); set("listen.n", cur); paint();
  }
  function go(n, keep) { cur = n < 1 ? SUT.length : n > SUT.length ? 1 : n; part = 0; if (keep === false) { playing = false; au.pause(); duck(false); paint(); } else load(); }
  au.addEventListener("ended", function () {
    fails = 0;
    var ps = parts(cur);
    if (part + 1 < ps.length) { part++; setTimeout(function () { if (playing) load(); }, 700); }
    else setTimeout(function () { if (playing) go(cur + 1); }, 1600);
  });
  au.addEventListener("error", function () {
    if (!playing) return;
    if (++fails > 3) { playing = false; duck(false); paint(S("fail")); return; }       /* never loop for ever on a broken connection */
    paint(S("fail")); var ps = parts(cur);
    setTimeout(function () { if (!playing) return; if (part + 1 < ps.length) { part++; load(); } else go(cur + 1); }, 900);
  });
  au.addEventListener("timeupdate", function () { if (bar && au.duration) bar.querySelector(".lp-fill").style.width = (100 * au.currentTime / au.duration).toFixed(1) + "%"; });
  function buildBar() {
    bar = el("div", "lp"); bar.setAttribute("role", "region"); bar.setAttribute("aria-label", S("listen"));
    bar.innerHTML = '<div class="lp-line"><i class="lp-fill"></i></div><div class="lp-in">' +
      '<button type="button" class="lp-b lp-prev">⏮</button><button type="button" class="lp-b lp-play">▶</button><button type="button" class="lp-b lp-next">⏭</button>' +
      '<div class="lp-txt"><span class="lp-no"></span><strong class="lp-ttl"></strong><span class="lp-part" aria-live="polite"></span></div>' +
      '<label class="lp-v"><input type="checkbox"><span></span></label><button type="button" class="lp-open btn small"></button><button type="button" class="lp-b lp-x">✕</button></div>';
    document.body.appendChild(bar);
    var cb = bar.querySelector(".lp-v input"); cb.checked = withVerse;
    cb.addEventListener("change", function () { withVerse = cb.checked; set("listen.verse", withVerse ? "1" : "0"); part = 0; if (playing) load(); else paint(); });
    bar.querySelector(".lp-prev").addEventListener("click", function () { go(cur - 1, playing ? undefined : false); });
    bar.querySelector(".lp-next").addEventListener("click", function () { go(cur + 1, playing ? undefined : false); });
    bar.querySelector(".lp-play").addEventListener("click", toggle);
    bar.querySelector(".lp-open").addEventListener("click", function () { if (window.MADHYA && MADHYA.open) MADHYA.open(cur); });
    bar.querySelector(".lp-x").addEventListener("click", function () { pause(); bar.hidden = true; root.classList.remove("has-lp"); if (pill) pill.focus(); });
  }
  function pause() { playing = false; au.pause(); duck(false); paint(); }
  function play(n) {
    if (window.AURA && AURA.stop) AURA.stop();              /* the per-method voice and this player never talk over each other */
    if (!bar) buildBar();
    bar.hidden = false; root.classList.add("has-lp");
    if (typeof n === "number") { cur = n; part = 0; load(); return; }
    if (au.src && au.paused && au.currentTime > 0 && !au.ended) { var pr = au.play(); if (pr && pr.catch) pr.catch(function () { /* blocked */ }); playing = true; duck(true); paint(); }
    else load();
  }
  function toggle() { if (playing) pause(); else play(); }
  function openMethod() { var m = /^#m(\d+)$/.exec(location.hash || ""); return m ? Number(m[1]) : 0; }

  /* ================= FUTURE ================= */
  var fut = get("future", "0") === "1", fpill;
  function words() {                       /* a few sharper words on the first screen; everything else keeps its text */
    var tag = document.querySelector("#heroTitle .h1-tag"), ent = document.getElementById("heroEnter");
    if (!tag || !ent) return;
    if (fut) { if (!tag.dataset.o) tag.dataset.o = tag.textContent; if (!ent.dataset.o) ent.dataset.o = ent.textContent; tag.textContent = S("fTag"); ent.textContent = S("fEnter"); }
    else { if (tag.dataset.o) { tag.textContent = tag.dataset.o; delete tag.dataset.o; } if (ent.dataset.o) { ent.textContent = ent.dataset.o; delete ent.dataset.o; } }
  }
  function applyFuture() {
    root.classList.toggle("future", fut);
    if (fpill) { fpill.setAttribute("aria-pressed", fut ? "true" : "false"); fpill.querySelector(".xl").textContent = S("future"); }
    var mt = document.querySelector('meta[name="theme-color"]'); if (mt) mt.setAttribute("content", fut ? "#02030a" : "#090604");
    words();
  }
  function setFuture(v) { fut = !!v; set("future", fut ? "1" : "0"); applyFuture(); if (window.NEON && NEON.kick) NEON.kick(1); }

  /* ================= buttons in the top bar ================= */
  function addPills() {
    var r = document.querySelector(".bar-right"), before = document.getElementById("menuBtn"); if (!r) return;
    pill = el("button", "pill xp lp-pill"); pill.type = "button"; pill.setAttribute("aria-pressed", "false");
    pill.innerHTML = '<span class="xi" aria-hidden="true">▶</span><span class="xl"></span>';
    pill.addEventListener("click", function (e) {
      e.stopPropagation();
      if (playing) { pause(); return; }
      var om = openMethod(); if (om && om !== cur) play(om); else play();
    });
    fpill = el("button", "pill xp fu-pill"); fpill.type = "button";
    fpill.innerHTML = '<span class="xi" aria-hidden="true">⚡</span><span class="xl"></span>';
    fpill.addEventListener("click", function (e) { e.stopPropagation(); setFuture(!fut); });
    r.insertBefore(pill, before); r.insertBefore(fpill, before);
  }
  addPills(); applyFuture(); paint();
  new MutationObserver(function () {            /* the language changed */
    var tag = document.querySelector("#heroTitle .h1-tag"), ent = document.getElementById("heroEnter");
    if (tag) delete tag.dataset.o; if (ent) delete ent.dataset.o;          /* app.js has just written fresh text there */
    applyFuture();
    if (playing) { part = 0; load(); } else paint();
  }).observe(root, { attributes: true, attributeFilter: ["lang"] });

  window.LISTEN = { play: play, pause: pause, toggle: toggle, state: function () { return { n: cur, part: part, playing: playing, src: au.src }; } };
  window.FUTURE = { on: function () { return fut; }, set: setFuture };
})();
