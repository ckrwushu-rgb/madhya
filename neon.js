/* MADHYA · neon layer: a living yantra drawn on the graphics chip, and a small music room.
   No libraries, no downloads: the picture is one fragment shader, the music is built in the browser.
   Loaded last. Everything here is optional; the site works without it. */
(function () {
  "use strict";
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var root = document.documentElement;
  function lang() { var l = root.lang; return /^(hi|de|fr|pt|ru|he)$/.test(l) ? l : "en"; }
  function get(k, d) { try { var v = localStorage.getItem("madhya." + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }
  function set(k, v) { try { localStorage.setItem("madhya." + k, JSON.stringify(v)); } catch (e) { /* private mode */ } }
  function h(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; }

  /* =====================================================================
     1. THE YANTRA · one full-screen shader, tinted by the open method
     ===================================================================== */
  var FRAG = [
    "precision mediump float;",
    "uniform vec2 r; uniform float t, k, d, n; uniform vec3 c; uniform vec2 m;",
    "vec3 pal(float x){ return 0.5 + 0.5*cos(6.2832*(x + vec3(0.0, 0.33, 0.67))); }",
    "void main(){",
    "  vec2 p = (gl_FragCoord.xy - 0.5*r)/min(r.x, r.y);",
    "  p += 0.04*m;",
    "  float rad = length(p), a = atan(p.y, p.x) + 0.03*t + 0.35*k;",
    "  float seg = 6.2832/n; a = abs(mod(a, seg) - 0.5*seg);",         /* fold into petals */
    "  vec2 q = rad*vec2(cos(a), sin(a));",
    "  float tt = t*0.06;",
    "  vec2 z = q*(2.1 - 0.9*k); float acc = 0.0, tr = 9.0;",
    "  for (int i = 0; i < 6; i++){",                                 /* a folding fractal: the petals inside the petals */
    "    z = abs(z)/dot(z, z) - vec2(0.92 + 0.10*sin(tt*1.7), 0.74 + 0.09*cos(tt*1.1));",
    "    float l = length(z);",
    "    acc += exp(-5.0*abs(l - 0.55 - 0.25*sin(tt*3.0 + float(i)*1.3)));",
    "    tr = min(tr, abs(z.x*z.y));",
    "  }",
    "  float line = exp(-26.0*tr);",                                  /* thin bright threads */
    "  float ring = pow(0.5 + 0.5*sin(22.0*log(rad + 0.06) - t*0.5), 6.0);",   /* rings breathing outward */
    "  vec3 neon = pal(0.10*acc + 0.35*rad - tt*0.8);",
    "  vec3 col = mix(c, neon*neon*1.4, 0.55)*pow(acc, 2.4)*0.022;",
    "  col += mix(c, vec3(1.0), 0.25)*line*0.6;",
    "  col += mix(c, neon, 0.3)*ring*0.2*smoothstep(1.3, 0.1, rad);",
    "  col += mix(c, vec3(1.0), 0.4)*0.5*exp(-11.0*rad);",                                 /* the bindu */
    "  col *= smoothstep(1.55, 0.25, rad);",                          /* fade to the edges */
    "  col = col*d*(1.0 + 1.6*k);",
    "  col = 1.0 - exp(-1.15*col);",                                       /* soft clip, never harsh white */
    "  gl_FragColor = vec4(vec3(0.035, 0.022, 0.016) + col, 1.0);",
    "}"
  ].join("\n");

  var cv = null, gl = null, U = {}, raf = null, T0 = Date.now(), kick = 0, dim = 1, mx = 0, my = 0, petals = 8, last = 0;
  function tint() { var a = window.AURA && window.AURA.tint ? window.AURA.tint() : [232, 98, 52]; return [a[0] / 255, a[1] / 255, a[2] / 255]; }
  function size() {
    if (!cv) return;
    var s = Math.min(window.devicePixelRatio || 1, 1.5) * (window.innerWidth < 700 ? 0.6 : 0.5);   /* half-size buffer: cheap on phones */
    cv.width = Math.max(2, Math.round(window.innerWidth * s)); cv.height = Math.max(2, Math.round(window.innerHeight * s));
    gl.viewport(0, 0, cv.width, cv.height); frame();
  }
  function frame() {
    if (!gl) return;
    var t = reduce ? 40 : (Date.now() - T0) / 1000, c = tint();
    kick *= 0.94;
    var want = window.scrollY > window.innerHeight * 0.55 ? 0.42 : 1; dim += (want - dim) * 0.06;
    gl.uniform2f(U.r, cv.width, cv.height); gl.uniform1f(U.t, t); gl.uniform1f(U.k, kick); gl.uniform1f(U.d, dim);
    gl.uniform1f(U.n, petals); gl.uniform3f(U.c, c[0], c[1], c[2]); gl.uniform2f(U.m, mx, my);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function loop(now) { if (now - last > 32) { last = now; frame(); } raf = requestAnimationFrame(loop); }
  function start() { if (gl && !reduce && !raf && !document.hidden) raf = requestAnimationFrame(loop); }
  function stop() { if (raf) cancelAnimationFrame(raf); raf = null; }
  function initGL() {
    cv = document.createElement("canvas"); cv.id = "neon"; cv.setAttribute("aria-hidden", "true");
    try { gl = cv.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" }) || cv.getContext("experimental-webgl"); } catch (e) { gl = null; }
    if (!gl) return false;
    function sh(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null; }
    var vs = sh(gl.VERTEX_SHADER, "attribute vec2 a; void main(){ gl_Position = vec4(a, 0.0, 1.0); }"), fs = sh(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) { gl = null; return false; }
    var pr = gl.createProgram(); gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { gl = null; return false; }
    gl.useProgram(pr);
    var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);   /* one big triangle */
    var loc = gl.getAttribLocation(pr, "a"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    ["r", "t", "k", "d", "n", "c", "m"].forEach(function (u) { U[u] = gl.getUniformLocation(pr, u); });
    var sky = document.getElementById("sky");
    if (sky && sky.parentNode) sky.parentNode.insertBefore(cv, sky.nextSibling); else document.body.insertBefore(cv, document.body.firstChild);
    root.classList.add("has-neon");
    var rt = null;
    window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(size, 150); });
    window.addEventListener("pointermove", function (e) { mx = e.clientX / window.innerWidth - 0.5; my = 0.5 - e.clientY / window.innerHeight; }, { passive: true });
    document.addEventListener("visibilitychange", function () { if (document.hidden) stop(); else start(); });
    cv.addEventListener("webglcontextlost", function (e) { e.preventDefault(); stop(); });
    size(); start();
    return true;
  }

  /* =====================================================================
     2. THE MUSIC ROOM · five instruments, all tuned to one Sa (136.1 Hz)
     ===================================================================== */
  var SA = 136.1;
  var TRACKS = [
    { id: "tanpura", en: "Tanpura", hi: "तानपूरा", de: "Tanpura", n: { en: "Four strings, Pa Sa Sa Sa", hi: "चार तार: प सा सा सा", de: "Vier Saiten: Pa Sa Sa Sa" } },
    { id: "bowls", en: "Singing bowls", hi: "गायन कटोरे", de: "Klangschalen", n: { en: "Slow strikes, long tails", hi: "धीमी चोट, लंबी गूँज", de: "Langsame Anschläge, langer Nachklang" } },
    { id: "bansuri", en: "Bansuri", hi: "बाँसुरी", de: "Bansuri", n: { en: "Bamboo flute over the drone, raga Bhupali", hi: "नाद पर बाँसुरी, राग भूपाली", de: "Bambusflöte über dem Bordun, Raga Bhupali" } },
    { id: "om", en: "Om · 136.1 Hz", hi: "ॐ · 136.1 Hz", de: "Om · 136,1 Hz", n: { en: "A sung A-U-M, slowly turning", hi: "गाया हुआ अ-उ-म, धीरे-धीरे घूमता", de: "Ein gesungenes A-U-M, langsam kreisend" } },
    { id: "theta", en: "Deep field · 6 Hz", hi: "गहरा क्षेत्र · 6 Hz", de: "Tiefes Feld · 6 Hz", n: { en: "Two tones 6 Hz apart. Needs headphones.", hi: "6 Hz के अंतर वाले दो स्वर। हेडफ़ोन ज़रूरी।", de: "Zwei Töne mit 6 Hz Abstand. Nur mit Kopfhörern." } }
  ];
  var MSTR = {
    title: { en: "Sound", hi: "नाद", de: "Klang", fr: "Son", pt: "Som", ru: "Звук", he: "צליל" },
    off: { en: "Silence", hi: "मौन", de: "Stille", fr: "Silence", pt: "Silêncio", ru: "Тишина", he: "שקט" },
    vol: { en: "Volume", hi: "आवाज़", de: "Lautstärke", fr: "Volume", pt: "Volume", ru: "Громкость", he: "עוצמה" },
    note: { en: "Made live in your browser, nothing is downloaded. The numbers are tunings, not medical claims.", hi: "आपके ब्राउज़र में ही बनता है, कुछ डाउनलोड नहीं होता। ये अंक सुर हैं, इलाज के दावे नहीं।", de: "Entsteht live in Ihrem Browser, nichts wird geladen. Die Zahlen sind Stimmungen, keine medizinischen Aussagen." }
  };
  function M(o) { return o[lang()] !== undefined ? o[lang()] : o.en; }

  var ac = null, master = null, bus = null, wet = null, cur = null, timers = [], nodes = [], unlocked = false;
  var track = get("track", "tanpura"), vol = get("vol", 0.6), ducked = false;
  if (get("sound", true) === false) track = "off";
  function audio() {
    if (ac) { if (ac.state === "suspended") ac.resume(); return ac; }
    var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
    try { ac = new AC(); } catch (e) { return null; }
    master = ac.createGain(); master.gain.value = vol * 1.1; master.connect(ac.destination);
    var cmp = ac.createDynamicsCompressor(); cmp.threshold.value = -16; cmp.ratio.value = 3; cmp.connect(master);
    bus = ac.createGain(); bus.gain.value = 0.0001; bus.connect(cmp);
    var len = Math.floor(ac.sampleRate * 5), buf = ac.createBuffer(2, len, ac.sampleRate), ch, i, dt;
    for (ch = 0; ch < 2; ch++) { dt = buf.getChannelData(ch); for (i = 0; i < len; i++) dt[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.8); }   /* a large quiet hall */
    var rv = ac.createConvolver(); rv.buffer = buf; wet = ac.createGain(); wet.gain.value = 0.5; bus.connect(rv); rv.connect(wet); wet.connect(cmp);
    return ac;
  }
  function keep(n) { nodes.push(n); return n; }
  function osc(type, f, g, dest, t0) {
    var o = ac.createOscillator(), gn = ac.createGain(); o.type = type; o.frequency.value = f; gn.gain.value = g; o.connect(gn); gn.connect(dest); o.start(t0 || 0); keep(o); return { o: o, g: gn };
  }
  function every(fn, ms, first) { fn(first === undefined ? 0.05 : first); timers.push(setInterval(function () { if (ac && ac.state === "running") fn(0.05); }, ms)); }
  function pad(f, g) {     /* the soft bed under every instrument */
    var lp = ac.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 420; lp.connect(bus); keep(lp);
    osc("sine", f / 2, g, lp); osc("sine", f / 2 + 0.31, g * 0.8, lp); osc("triangle", f, g * 0.35, lp); osc("sine", f * 1.5, g * 0.22, lp);
  }
  /* one tanpura string: the upper harmonics bloom a moment after the pluck, which is the buzzing "jivari" of the bridge */
  function pluck(f, when, g) {
    var out = ac.createGain(); out.gain.value = g; out.connect(bus); var i, o, gn, pk, at;
    for (i = 1; i <= 12; i++) {
      o = ac.createOscillator(); gn = ac.createGain(); o.frequency.value = f * i * (1 + 0.0004 * i * i);
      pk = (i === 1 ? 0.55 : 1.1 / Math.pow(i, 0.85)) * (i % 4 === 0 ? 0.6 : 1); at = 0.02 + 0.045 * i;
      gn.gain.setValueAtTime(0.0001, when); gn.gain.exponentialRampToValueAtTime(pk * 0.12, when + at);
      gn.gain.exponentialRampToValueAtTime(0.0001, when + at + 5.2 / Math.pow(i, 0.42));
      o.connect(gn); gn.connect(out); o.start(when); o.stop(when + 7);
    }
  }
  /* a struck bowl: partials that are not whole multiples, each doubled a hair apart so it slowly beats */
  function bowl(f, when, g, len) {
    [[1, 1], [2.71, 0.42], [5.18, 0.17], [8.2, 0.06]].forEach(function (p, i) {
      [0, 0.6 + i * 0.5].forEach(function (det) {
        var o = ac.createOscillator(), gn = ac.createGain(), L = len / (1 + i * 0.7);
        o.frequency.value = f * p[0] + det; gn.gain.setValueAtTime(0.0001, when); gn.gain.exponentialRampToValueAtTime(g * p[1] * 0.5, when + 0.012);
        gn.gain.exponentialRampToValueAtTime(0.0001, when + L); o.connect(gn); gn.connect(bus); o.start(when); o.stop(when + L + 0.1);
      });
    });
  }
  /* one flute note: a pure tone with a little breath noise, a late vibrato and a glide in from the note before */
  var noiseBuf = null;
  function flute(f, from, when, len, g) {
    var o = ac.createOscillator(), o2 = ac.createOscillator(), gn = ac.createGain(), g2 = ac.createGain(), vib = ac.createOscillator(), vg = ac.createGain();
    o.type = "sine"; o2.type = "triangle"; o.frequency.setValueAtTime(from || f, when); o.frequency.exponentialRampToValueAtTime(f, when + 0.16);
    o2.frequency.setValueAtTime((from || f) * 2, when); o2.frequency.exponentialRampToValueAtTime(f * 2, when + 0.16); g2.gain.value = 0.16;
    vib.frequency.value = 4.6; vg.gain.setValueAtTime(0, when); vg.gain.linearRampToValueAtTime(f * 0.007, when + Math.min(1.2, len * 0.6)); vib.connect(vg); vg.connect(o.frequency); vg.connect(o2.frequency);
    gn.gain.setValueAtTime(0.0001, when); gn.gain.exponentialRampToValueAtTime(g, when + 0.22); gn.gain.setValueAtTime(g, when + len * 0.7); gn.gain.exponentialRampToValueAtTime(0.0001, when + len);
    o.connect(gn); o2.connect(g2); g2.connect(gn); gn.connect(bus);
    if (!noiseBuf) { noiseBuf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); var dt = noiseBuf.getChannelData(0), i; for (i = 0; i < dt.length; i++) dt[i] = Math.random() * 2 - 1; }
    var ns = ac.createBufferSource(), bp = ac.createBiquadFilter(), ng = ac.createGain(); ns.buffer = noiseBuf; ns.loop = true; bp.type = "bandpass"; bp.frequency.value = f * 2; bp.Q.value = 1.2; ng.gain.value = 0.05;
    ns.connect(bp); bp.connect(ng); ng.connect(gn);
    [o, o2, vib, ns].forEach(function (x) { x.start(when); x.stop(when + len + 0.1); });
  }
  var BUILD = {
    tanpura: function () {
      pad(SA, 0.05);
      var seq = [SA * 1.5, SA * 2, SA * 2.003, SA], i = 0;
      every(function (dl) { pluck(seq[i % 4], ac.currentTime + dl, i % 4 === 3 ? 0.9 : 0.62); i++; }, 1450);
    },
    bowls: function () {
      pad(SA, 0.07);
      var sc = [1, 1.125, 1.25, 1.5, 1.6875, 2, 2.25, 3], k = 3;
      every(function (dl) {
        k = Math.max(0, Math.min(sc.length - 1, k + Math.round(Math.random() * 4 - 2)));
        bowl(SA * sc[k], ac.currentTime + dl, 0.34, 9);
        if (Math.random() < 0.35) bowl(SA * sc[(k + 3) % sc.length] * 2, ac.currentTime + dl + 1.6, 0.14, 7);
      }, 5200);
    },
    bansuri: function () {
      pad(SA, 0.08);
      every(function (dl) { pluck(SA * 2, ac.currentTime + dl, 0.22); pluck(SA * 1.5, ac.currentTime + dl + 2.9, 0.18); }, 5800);
      var sc = [1, 1.125, 1.25, 1.5, 1.6875, 2, 2.25, 2.5, 3], k = 5, prev = 0;     /* Bhupali: Sa Re Ga Pa Dha */
      every(function (dl) {
        var t = ac.currentTime + dl + 0.4, n = 2 + Math.floor(Math.random() * 4), i, len, f;
        for (i = 0; i < n; i++) {
          k = Math.max(0, Math.min(sc.length - 1, k + [-2, -1, -1, 1, 1, 2][Math.floor(Math.random() * 6)]));
          f = SA * 2 * sc[k]; len = i === n - 1 ? 3.4 : 0.7 + Math.random() * 0.9;
          flute(f, i ? prev : 0, t, len, 0.11); prev = f; t += len * 0.86;
        }
      }, 9500, 1.5);
    },
    om: function () {
      /* a voice-like tone: a buzzing source through three moving mouth resonances, A to U to M and back */
      var src = ac.createGain(); src.gain.value = 1; keep(src);
      [SA / 2, SA / 2 * 1.004, SA, SA * 0.997].forEach(function (f, i) { osc("sawtooth", f, i < 2 ? 0.2 : 0.11, src); });
      var F = [[730, 1090, 2440], [300, 870, 2240], [250, 1000, 2100]], fl = [0, 1, 2].map(function (j) {
        var b = ac.createBiquadFilter(), g = ac.createGain(); b.type = "bandpass"; b.Q.value = 9; b.frequency.value = F[0][j]; g.gain.value = [0.9, 0.5, 0.2][j]; src.connect(b); b.connect(g); g.connect(bus); keep(b); return b;
      });
      var s = 0;
      every(function () { s = (s + 1) % 3; fl.forEach(function (b, j) { b.frequency.setTargetAtTime(F[s][j], ac.currentTime, 2.2); }); }, 7000);
      pad(SA, 0.06);
    },
    theta: function () {
      /* left and right ears get tones 6 Hz apart; the slow beat only exists when heard on headphones */
      var mg = ac.createChannelMerger(2); mg.connect(bus); keep(mg);
      var a = osc("sine", SA, 0.2, ac.createGain()), b = osc("sine", SA + 6, 0.2, ac.createGain());
      a.g.disconnect(); b.g.disconnect(); a.g.connect(mg, 0, 0); b.g.connect(mg, 0, 1);
      pad(SA, 0.05);
      every(function (dl) { bowl(SA * [1.5, 2, 3][Math.floor(Math.random() * 3)], ac.currentTime + dl, 0.12, 11); }, 14000, 4);
    }
  };
  var TRIM = { tanpura: 2.4, bowls: 2, bansuri: 1.1, om: 2, theta: 0.9 };      /* measured so the five sit at about the same loudness */
  function level() { return (ducked ? 0.16 : 0.9) * (TRIM[cur] || 1); }
  function halt() {
    timers.forEach(clearInterval); timers = [];
    var old = nodes; nodes = [];
    if (ac && bus) { try { bus.gain.cancelScheduledValues(ac.currentTime); bus.gain.setTargetAtTime(0.0001, ac.currentTime, 0.35); } catch (e) { /* ignore */ } }
    setTimeout(function () { old.forEach(function (n) { try { if (n.stop) n.stop(); n.disconnect(); } catch (e) { /* ignore */ } }); }, 1800);
    cur = null;
  }
  function play() {
    if (!unlocked || track === "off" || !BUILD[track] || document.hidden) return;
    if (cur === track) return;
    if (!audio()) return;
    var was = cur; halt();
    setTimeout(function () {
      if (track === "off" || cur) return;
      cur = track; BUILD[track]();
      bus.gain.cancelScheduledValues(ac.currentTime); bus.gain.setTargetAtTime(level(), ac.currentTime, 1.4);
    }, was ? 1900 : 0);
  }
  function choose(id) { track = id; set("track", id); set("sound", id !== "off"); unlocked = true; if (id === "off") halt(); else play(); paint(); }
  var MUSIC = {
    start: function () { unlocked = true; play(); },
    stop: function () { halt(); },
    duck: function (on) { ducked = !!on; if (ac && bus && cur) try { bus.gain.setTargetAtTime(level(), ac.currentTime, 0.5); } catch (e) { /* ignore */ } },
    on: function () { return track !== "off"; },
    choose: choose
  };
  window.MUSIC = MUSIC;

  /* the little room: opens from the sound pill in the top bar */
  var pill = null, room = null;
  function paint() {
    if (pill) { pill.textContent = "♫ " + M(MSTR.title); pill.setAttribute("aria-pressed", track !== "off" ? "true" : "false"); }
    if (!room) return;
    room.innerHTML = "";
    room.appendChild(h("p", "mr-h", M(MSTR.title)));
    TRACKS.concat([Object.assign({ id: "off" }, MSTR.off)]).forEach(function (t) {
      var b = h("button", "mr-t"); b.type = "button"; b.setAttribute("aria-pressed", track === t.id ? "true" : "false");
      b.appendChild(h("span", "mr-n", M(t))); if (t.n) b.appendChild(h("span", "mr-d", M(t.n)));
      b.addEventListener("click", function () { choose(t.id); });
      room.appendChild(b);
    });
    var lab = h("label", "mr-v"), rg = document.createElement("input");
    lab.appendChild(h("span", null, M(MSTR.vol))); rg.type = "range"; rg.min = "0"; rg.max = "1"; rg.step = "0.05"; rg.value = String(vol);
    rg.addEventListener("input", function () { vol = Number(rg.value); set("vol", vol); if (master) master.gain.setTargetAtTime(vol * 1.1, ac.currentTime, 0.1); });
    lab.appendChild(rg); room.appendChild(lab);
    room.appendChild(h("p", "mr-note", M(MSTR.note)));
  }
  function buildRoom() {
    var r = document.querySelector(".bar-right"); if (!r) return;
    var old = r.querySelector(".pill.snd"); if (old) old.remove();
    pill = h("button", "pill snd"); pill.type = "button"; pill.setAttribute("aria-haspopup", "true"); pill.setAttribute("aria-expanded", "false");
    room = h("div", "music-room"); room.hidden = true;
    pill.addEventListener("click", function (e) { e.stopPropagation(); room.hidden = !room.hidden; pill.setAttribute("aria-expanded", room.hidden ? "false" : "true"); if (!room.hidden) { unlocked = true; play(); } });
    room.addEventListener("click", function (e) { e.stopPropagation(); });
    document.addEventListener("click", function () { if (room && !room.hidden) { room.hidden = true; pill.setAttribute("aria-expanded", "false"); } });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && room && !room.hidden) { room.hidden = true; pill.setAttribute("aria-expanded", "false"); pill.focus(); } });
    r.insertBefore(pill, r.firstChild); r.parentNode.appendChild(room);
    paint();
  }
  document.addEventListener("visibilitychange", function () { if (document.hidden) halt(); else play(); });
  new MutationObserver(paint).observe(root, { attributes: true, attributeFilter: ["lang"] });

  window.NEON = { ok: false, kick: function (v) { kick = Math.min(1.2, kick + (v || 1)); if (reduce) { kick = 0; } }, petals: function (n) { petals = n; }, frame: frame };
  window.NEON.ok = initGL();
  buildRoom();
})();
