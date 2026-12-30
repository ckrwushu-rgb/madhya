/* MADHYA · aura layer: the glowing body, per-method colour, the threshold, the door, and sound.
   Loaded after app.js. app.js calls AURA.door / AURA.onOpen / AURA.onClose if this file is present;
   the site still works without it. No dependencies, no audio files (see ROADMAP: recorded voice). */
(function () {
  "use strict";
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var root = document.documentElement;
  function lang() { var l = root.lang; return /^(hi|de|fr|pt|ru|he)$/.test(l) ? l : "en"; }
  function get(k, d) { try { var v = localStorage.getItem("madhya." + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }
  function set(k, v) { try { localStorage.setItem("madhya." + k, JSON.stringify(v)); } catch (e) { /* private mode */ } }
  function h(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; }

  var STR = {
    kick: { en: "Vijñāna Bhairava Tantra", hi: "विज्ञान भैरव तंत्र" },
    q: { en: "The Goddess asks: what are you, really? The answer is not a belief. It is 112 doors.", hi: "देवी पूछती हैं: तुम असल में क्या हो? उत्तर कोई मान्यता नहीं है। उत्तर है 112 द्वार।" },
    hold: { en: "Press and hold the bindu for one breath", hi: "बिंदु को एक साँस तक दबाए रखिए" },
    holdKey: { en: "Enter", hi: "भीतर आइए" },
    skip: { en: "Enter without the ritual", hi: "बिना रस्म के भीतर जाएँ" },
    gate: { en: "Threshold", hi: "देहली" },
    sound: { en: "Drone", hi: "नाद" },
    soundOn: { en: "Drone on", hi: "नाद चालू" },
    soundOff: { en: "Drone off", hi: "नाद बंद" },
    listen: { en: "Listen", hi: "सुनिए" },
    all: { en: "Listen to all", hi: "पूरा सुनिए" },
    verse: { en: "Verse", hi: "श्लोक" },
    meaning: { en: "Meaning", hi: "अर्थ" },
    practice: { en: "Practice", hi: "अभ्यास" },
    stop: { en: "Stop", hi: "रोकिए" },
    noVoice: { en: "This device has no voice for this language. Add one in the system's speech settings.", hi: "इस डिवाइस में इस भाषा की आवाज़ नहीं है। सिस्टम की स्पीच सेटिंग में जोड़ी जा सकती है।" },
    noSpeech: { en: "This browser cannot read aloud.", hi: "यह ब्राउज़र बोलकर नहीं सुना सकता।" },
    recorded: { en: "Recorded narration. The verse is recited in Sanskrit.", hi: "रिकॉर्ड की हुई आवाज़ में। श्लोक संस्कृत में पढ़ा जाता है।" },
    machine: { en: "Read by your device's voice, with a soft drone underneath.", hi: "आपके डिवाइस की आवाज़ में, नीचे हल्के नाद के साथ।" },
    focus: { en: "Where attention rests", hi: "ध्यान कहाँ टिके" },
    method: { en: "Method", hi: "विधि" }
  };
  var STR_X = {
    de: { q: "Die Göttin fragt: Was bist du wirklich? Die Antwort ist kein Glaube. Sie besteht aus 112 Türen.", hold: "Halten Sie den Bindu einen Atemzug lang gedrückt", holdKey: "Eintreten", skip: "Ohne Ritual eintreten", gate: "Schwelle",
    sound: "Klang", soundOn: "Klang an", soundOff: "Klang aus", listen: "Anhören", all: "Alles anhören", verse: "Vers", meaning: "Bedeutung", practice: "Übung", stop: "Stopp",
    noVoice: "Dieses Gerät hat keine Stimme für diese Sprache.", noSpeech: "Dieser Browser kann nicht vorlesen.", recorded: "Aufgenommene Erzählstimme. Der Vers wird auf Sanskrit rezitiert.", machine: "Gelesen von der Stimme Ihres Geräts.", focus: "Wo die Aufmerksamkeit ruht", method: "Methode" },
    fr: { q: "La Déesse demande : qu’es-tu, vraiment ? La réponse n’est pas une croyance. Ce sont 112 portes.", hold: "Maintenez le bindu appuyé le temps d’un souffle", holdKey: "Entrer", skip: "Entrer sans le rituel", gate: "Seuil",
      sound: "Son", soundOn: "Son activé", soundOff: "Son coupé", listen: "Écouter", all: "Tout écouter", verse: "Verset", meaning: "Sens", practice: "Pratique", stop: "Arrêter",
      noVoice: "Cet appareil n’a pas de voix pour cette langue.", noSpeech: "Ce navigateur ne peut pas lire à voix haute.", recorded: "Narration enregistrée. Le verset est récité en sanskrit.", machine: "Lu par la voix de votre appareil.", focus: "Où repose l’attention", method: "Méthode" },
    ru: { q: "Богиня спрашивает: кто ты на самом деле? Ответ не вера. Это 112 дверей.", hold: "Удерживайте бинду один вдох", holdKey: "Войти", skip: "Войти без ритуала", gate: "Порог",
      sound: "Звук", soundOn: "Звук включён", soundOff: "Звук выключен", listen: "Слушать", all: "Слушать всё", verse: "Стих", meaning: "Смысл", practice: "Практика", stop: "Стоп",
      noVoice: "На этом устройстве нет голоса для этого языка.", noSpeech: "Этот браузер не умеет читать вслух.", recorded: "Записанное чтение. Стих звучит на санскрите.", machine: "Читает голос вашего устройства.", focus: "Где покоится внимание", method: "Метод" },
    he: { q: "האלה שואלת: מה אתה באמת? התשובה איננה אמונה. היא 112 דלתות.", hold: "החזיקו את הבינדו למשך נשימה אחת", holdKey: "להיכנס", skip: "להיכנס בלי הטקס", gate: "סף",
      sound: "צליל", soundOn: "הצליל פועל", soundOff: "הצליל כבוי", listen: "להאזין", all: "להאזין להכול", verse: "פסוק", meaning: "משמעות", practice: "תרגול", stop: "עצור",
      noVoice: "במכשיר הזה אין קול לשפה הזו.", noSpeech: "הדפדפן הזה אינו יכול להקריא.", recorded: "קריינות מוקלטת. הפסוק נקרא בסנסקריט.", machine: "מוקרא בקול של המכשיר שלכם.", focus: "היכן נחה תשומת הלב", method: "שיטה" },
    pt: { q: "A Deusa pergunta: o que você é, de verdade? A resposta não é uma crença. São 112 portas.", hold: "Mantenha o bindu pressionado por uma respiração", holdKey: "Entrar", skip: "Entrar sem o ritual", gate: "Limiar",
      sound: "Som", soundOn: "Som ligado", soundOff: "Som desligado", listen: "Ouvir", all: "Ouvir tudo", verse: "Verso", meaning: "Sentido", practice: "Prática", stop: "Parar",
      noVoice: "Este aparelho não tem voz para este idioma.", noSpeech: "Este navegador não consegue ler em voz alta.", recorded: "Narração gravada. O verso é recitado em sânscrito.", machine: "Lido pela voz do seu aparelho.", focus: "Onde a atenção repousa", method: "Método" }
  };
  function S(k) { var L = lang(); return STR_X[L] ? (STR_X[L][k] || STR[k].en) : (STR[k][L] || STR[k].en); }

  /* ---------- colour: thirteen mineral pigments, one shade per method ---------- */
  var HUE = { breath: 190, gap: 40, energy: 14, sound: 270, gaze: 50, body: 24, void: 220, joy: 338, sleep: 246, mind: 168, life: 96, devotion: 4, view: 146 };
  function rgbOf(s) {
    var hue = ((HUE[s.c] === undefined ? 14 : HUE[s.c]) + ((s.n * 11) % 21) - 10 + 360) % 360, sat = 0.76, li = 0.62;
    var c = (1 - Math.abs(2 * li - 1)) * sat, x = c * (1 - Math.abs((hue / 60) % 2 - 1)), m = li - c / 2, r, g, b;
    if (hue < 60) { r = c; g = x; b = 0; } else if (hue < 120) { r = x; g = c; b = 0; } else if (hue < 180) { r = 0; g = c; b = x; }
    else if (hue < 240) { r = 0; g = x; b = c; } else if (hue < 300) { r = x; g = 0; b = c; } else { r = c; g = 0; b = x; }
    return [Math.round((r + m) * 255), Math.round((g + m) * 255), Math.round((b + m) * 255)];
  }
  var BASE = [232, 98, 52];
  var tint = BASE.slice();
  function setTint(rgb) { tint = rgb.slice(); root.style.setProperty("--er", rgb.join(", ")); }

  /* ---------- the body ---------- */
  var PT = {
    above: [200, 18], crown: [200, 66], skull: [200, 100], brow: [200, 104], eyes: [[187, 108], [213, 108]],
    ears: [[166, 113], [234, 113]], nose: [200, 124], mouth: [200, 136], throat: [200, 172], heart: [200, 258],
    navel: [200, 310], root: [200, 378], armpits: [[147, 206], [253, 206]], hands: [[84, 328], [316, 328]], seat: [200, 392]
  };
  var NAME = {
    above: { en: "the end of twelve, above the head", hi: "द्वादशांत, सिर के ऊपर" }, crown: { en: "the crown", hi: "शिखा" },
    skull: { en: "inside the skull", hi: "कपाल के भीतर" }, brow: { en: "between the brows", hi: "भ्रूमध्य" },
    eyes: { en: "the eyes", hi: "आँखें" }, ears: { en: "the ears", hi: "कान" }, nose: { en: "the breath", hi: "साँस" },
    mouth: { en: "the mouth and tongue", hi: "मुख और जीभ" }, throat: { en: "the throat", hi: "कंठ" }, heart: { en: "the heart", hi: "हृदय" },
    navel: { en: "one spot in the body", hi: "शरीर की एक जगह" }, root: { en: "the root", hi: "मूल" }, armpits: { en: "the hollow of the arms", hi: "बगल का आकाश" },
    hands: { en: "one point of sensation", hi: "संवेदना का एक बिंदु" }, seat: { en: "the seat", hi: "आसन" },
    spine: { en: "the middle channel, root to crown", hi: "मध्य नाड़ी, मूल से शिखा तक" }, whole: { en: "the whole body", hi: "पूरा शरीर" },
    skin: { en: "the skin, the body's wall", hi: "त्वचा, शरीर की दीवार" }, hollow: { en: "the body as empty", hi: "शरीर, भीतर से खाली" },
    space: { en: "the space around", hi: "चारों ओर का आकाश" }, flow: { en: "the breath, heart to the end of twelve", hi: "साँस, हृदय से द्वादशांत तक" }
  };
  var CATF = {
    breath: ["flow", "heart", "above"], gap: ["heart", "above"], energy: ["spine", "root", "crown"], sound: ["ears", "throat"],
    gaze: ["eyes", "brow"], body: ["skin"], void: ["hollow", "space"], joy: ["heart"], sleep: ["heart", "brow"], mind: ["skull"],
    life: ["whole"], devotion: ["heart"], view: ["space", "whole"]
  };
  var OVR = {
    5: ["spine", "root", "above"], 6: ["spine", "root", "above"], 7: ["spine"], 8: ["brow", "crown"], 11: ["skull"], 12: ["spine"],
    13: ["eyes", "brow"], 14: ["crown", "heart"], 15: ["ears"], 20: ["space", "whole"], 21: ["above", "root"], 22: ["above", "root", "heart"],
    23: ["navel"], 24: ["whole"], 25: ["skin", "hollow"], 26: ["heart"], 27: ["above"], 28: ["above"], 29: ["spine", "whole"],
    44: ["spine"], 55: ["seat"], 56: ["armpits"], 57: ["eyes"], 58: ["mouth"], 62: ["skull", "space"], 67: ["mouth"], 68: ["mouth"],
    69: ["space", "hollow"], 70: ["hands"], 90: ["eyes"], 91: ["ears", "root"], 107: ["throat"]
  };
  function focusOf(s) { return OVR[s.n] || CATF[s.c] || ["whole"]; }

  var HALF = "M200,150 L188,150 C187,163 176,169 158,173 C134,178 118,190 113,212 C108,236 103,262 95,288 C90,304 72,316 54,328 C30,343 22,366 38,382 C56,398 104,402 142,399 C166,397 186,393 200,393";
  var GAP = "M140,214 C137,242 138,272 146,300 C134,312 121,318 111,318 C119,296 125,262 129,232 C131,223 135,216 140,214 Z";
  var LEG = "M62,348 C108,374 160,381 200,373";
  var CH = [378, 345, 310, 258, 172, 104, 66];
  var uid = 0;
  function nadi(sign) {
    var d = "", y, x;
    for (y = 378; y >= 104; y -= 6) { x = 200 + sign * 17 * Math.sin(Math.PI * (378 - y) / 54.8); d += (d ? " L" : "M") + x.toFixed(1) + "," + y; }
    return d;
  }
  function bodySVG(focus, opt) {
    opt = opt || {};
    var id = "b" + (++uid), f = {}, i, j, o = [], pts = [];
    (focus || []).forEach(function (k) { f[k] = 1; });
    var cls = "body-svg" + (f.whole ? " m-whole" : "") + (f.skin ? " m-skin" : "") + (f.hollow ? " m-hollow" : "") + (f.space ? " m-space" : "") + (f.spine ? " m-spine" : "");
    o.push('<svg class="' + cls + '" viewBox="0 -24 400 444" aria-hidden="true" focusable="false">');
    o.push('<defs><radialGradient id="' + id + 'g" cx="50%" cy="46%" r="62%"><stop offset="0" stop-color="rgb(var(--er))" stop-opacity=".34"/><stop offset=".6" stop-color="rgb(var(--er))" stop-opacity=".12"/><stop offset="1" stop-color="rgb(var(--er))" stop-opacity=".03"/></radialGradient>');
    o.push('<filter id="' + id + 'f" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="5"/></filter>');
    o.push('<pattern id="' + id + 'p" width="6" height="5" patternUnits="userSpaceOnUse"><path d="M0 .5H6" stroke="rgb(var(--er))" stroke-width=".5" opacity=".5"/></pattern>');
    o.push('<g id="' + id + 's"><path d="' + HALF + '"/><path d="' + HALF + '" transform="translate(400 0) scale(-1 1)"/><ellipse cx="200" cy="108" rx="33" ry="40"/><circle cx="200" cy="60" r="13"/></g>');
    o.push('<clipPath id="' + id + 'c"><use href="#' + id + 's"/></clipPath></defs>');
    /* yantra and aura */
    o.push('<g class="yantra"><circle cx="200" cy="222" r="196"/><circle cx="200" cy="222" r="182"/>');
    for (i = 0; i < 16; i++) o.push('<path d="M200,26 C210,40 210,52 200,62 C190,52 190,40 200,26" transform="rotate(' + (i * 22.5) + ' 200 222)"/>');
    o.push('<path d="M200,52 L347,307 L53,307 Z"/><path d="M200,392 L53,137 L347,137 Z"/></g>');
    o.push('<g class="rings"><ellipse cx="200" cy="232" rx="150" ry="178"/><ellipse cx="200" cy="232" rx="170" ry="200"/><ellipse cx="200" cy="232" rx="190" ry="222"/></g>');
    /* body */
    o.push('<use class="glow" href="#' + id + 's" filter="url(#' + id + 'f)"/>');
    o.push('<use class="flesh" href="#' + id + 's" fill="url(#' + id + 'g)"/>');
    o.push('<g clip-path="url(#' + id + 'c)"><rect class="lines" x="0" y="-24" width="400" height="444" fill="url(#' + id + 'p)"/><rect class="scan" x="0" y="-60" width="400" height="46"/></g>');
    o.push('<g class="edge"><path d="' + HALF + '"/><path d="' + HALF + '" transform="translate(400 0) scale(-1 1)"/><ellipse cx="200" cy="108" rx="33" ry="40"/><circle cx="200" cy="60" r="13"/>');
    o.push('<path class="thin" d="' + LEG + '"/><path class="thin" d="' + LEG + '" transform="translate(400 0) scale(-1 1)"/>');
    o.push('<ellipse class="thin" cx="166" cy="113" rx="4" ry="9"/><ellipse class="thin" cx="234" cy="113" rx="4" ry="9"/></g>');
    o.push('<path class="gapp" d="' + GAP + '"/><path class="gapp" d="' + GAP + '" transform="translate(400 0) scale(-1 1)"/>');
    /* channels */
    o.push('<g class="nadi"><path d="' + nadi(1) + '"/><path d="' + nadi(-1) + '"/><path class="mid" d="M200,378 L200,66"/><path class="up" d="M200,66 L200,18"/></g>');
    for (i = 0; i < CH.length; i++) o.push('<circle class="chakra" data-i="' + i + '" cx="200" cy="' + CH[i] + '" r="3.2"/>');
    o.push('<circle class="chakra top" data-i="7" cx="200" cy="18" r="3.2"/>');
    /* focus */
    Object.keys(f).forEach(function (k) { var p = PT[k]; if (!p) return; if (typeof p[0] === "number") pts.push([p, k]); else for (j = 0; j < p.length; j++) pts.push([p[j], k]); });
    pts.forEach(function (pp, n) {
      var p = pp[0], big = pp[1] === "skull" ? 24 : pp[1] === "heart" ? 15 : 11;
      o.push('<g class="fx" style="animation-delay:' + (-n * 0.9) + 's"><circle class="halo" cx="' + p[0] + '" cy="' + p[1] + '" r="' + (big + 10) + '" filter="url(#' + id + 'f)"/><circle class="ring" cx="' + p[0] + '" cy="' + p[1] + '" r="' + big + '"/><circle class="core" cx="' + p[0] + '" cy="' + p[1] + '" r="3.4"/></g>');
    });
    if (!reduce && (f.spine || opt.rise)) o.push('<circle class="mover" cx="200" r="5" filter="url(#' + id + 'f)"><animate attributeName="cy" values="378;18" dur="6.5s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.12;.85;1" dur="6.5s" repeatCount="indefinite"/></circle>');
    if (!reduce && f.flow) o.push('<circle class="mover" cx="200" r="5" filter="url(#' + id + 'f)"><animate attributeName="cy" values="258;18;258" dur="10s" calcMode="spline" keySplines=".4 0 .6 1;.4 0 .6 1" repeatCount="indefinite"/></circle>');
    o.push("</svg>");
    return o.join("");
  }

  /* ---------- sound: drone, tick, voice ---------- */
  var actx = null, drone = null, soundOn = get("sound", true) !== false, unlocked = false;
  function ctx() {
    try {
      var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
      if (!actx) actx = new AC();
      if (actx.state === "suspended") actx.resume();
      return actx;
    } catch (e) { return null; }
  }
  function startDrone() {
    if (window.MUSIC) { window.MUSIC.start(); return; }
    if (drone || !soundOn || !unlocked) return;
    var a = ctx(); if (!a) return;
    var out = a.createGain(), lp = a.createBiquadFilter(), lfo = a.createOscillator(), lg = a.createGain(), os = [];
    out.gain.value = 0.0001; out.connect(a.destination);
    lp.type = "lowpass"; lp.frequency.value = 620; lp.Q.value = 0.7; lp.connect(out);
    lfo.frequency.value = 0.07; lg.gain.value = 240; lfo.connect(lg); lg.connect(lp.frequency); lfo.start();
    [[98, "sawtooth", 0.5], [98.35, "sawtooth", 0.4], [146.83, "triangle", 0.42], [196, "sawtooth", 0.22], [196.5, "sine", 0.3], [49, "sine", 0.5]].forEach(function (p) {
      var o = a.createOscillator(), g = a.createGain(); o.type = p[1]; o.frequency.value = p[0]; g.gain.value = p[2] * 0.16; o.connect(g); g.connect(lp); o.start(); os.push(o);
    });
    out.gain.exponentialRampToValueAtTime(0.22, a.currentTime + 4);
    drone = { out: out, os: os.concat([lfo]) };
  }
  function stopDrone() {
    if (window.MUSIC) { window.MUSIC.stop(); return; }
    if (!drone || !actx) return;
    var d = drone; drone = null;
    try { d.out.gain.cancelScheduledValues(actx.currentTime); d.out.gain.setTargetAtTime(0.0001, actx.currentTime, 0.4); } catch (e) { /* ignore */ }
    setTimeout(function () { d.os.forEach(function (o) { try { o.stop(); } catch (e) { /* ignore */ } }); }, 2200);
  }
  function duck(on) { if (window.MUSIC) { window.MUSIC.duck(on); return; } if (drone && actx) try { drone.out.gain.setTargetAtTime(on ? 0.07 : 0.22, actx.currentTime, 0.5); } catch (e) { /* ignore */ } }
  function chime(n, long) {
    if (!(window.MUSIC ? window.MUSIC.on() : soundOn) || !unlocked) return;
    var a = ctx(); if (!a) return;
    var steps = [0, 2, 4, 7, 9, 12, 14], f = 196 * Math.pow(2, steps[n % 7] / 12), now = a.currentTime, len = long ? 4.5 : 1.6;
    [[1, 0.16], [2.01, 0.06], [3, 0.03]].forEach(function (p) {
      var o = a.createOscillator(), g = a.createGain(); o.type = "sine"; o.frequency.value = f * p[0];
      g.gain.setValueAtTime(0.0001, now); g.gain.exponentialRampToValueAtTime(p[1], now + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, now + len);
      o.connect(g); g.connect(a.destination); o.start(now); o.stop(now + len + 0.1);
    });
  }

  var synth = window.speechSynthesis || null, voices = [], speakTok = 0, activeAudio = null;
  function loadVoices() { try { voices = synth ? synth.getVoices() : []; } catch (e) { voices = []; } }
  if (synth) { loadVoices(); try { synth.addEventListener("voiceschanged", loadVoices); } catch (e) { /* old Safari */ } }
  function voiceFor(l) {
    var want = l === "hi" ? ["hi-IN", "hi"] : l === "de" ? ["de-DE", "de"] : l === "fr" ? ["fr-FR", "fr"] : l === "pt" ? ["pt-BR", "pt"] : l === "ru" ? ["ru-RU", "ru"] : l === "he" ? ["he-IL", "he", "iw"] : ["en-IN", "en-GB", "en"], i, j, v;
    for (i = 0; i < want.length; i++) for (j = 0; j < voices.length; j++) { v = voices[j]; if (v.lang && v.lang.replace("_", "-").toLowerCase().indexOf(want[i].toLowerCase()) === 0) return v; }
    return null;
  }
  function stopVoice() {
    speakTok++;
    try { if (synth) synth.cancel(); } catch (e) { /* ignore */ }
    if (activeAudio) { try { activeAudio.pause(); } catch (e) { /* ignore */ } activeAudio = null; }
    duck(false);
    var els = document.querySelectorAll(".speaking"), i; for (i = 0; i < els.length; i++) els[i].classList.remove("speaking");
    var bs = document.querySelectorAll(".listen [aria-pressed=true]"); for (i = 0; i < bs.length; i++) bs[i].setAttribute("aria-pressed", "false");
  }
  function chunks(t) { return (t.match(/[^।.?!]+[।.?!]*["”’)]*\s*/g) || [t]).map(function (x) { return x.trim(); }).filter(Boolean); }
  function pad3(n) { return ("00" + n).slice(-3); }
  function recFile(p, n) {       /* the recorded file for one part, if that language has been recorded */
    var A = window.VBT_AUDIO || {};
    if (p.kind === "verse") return A.sa ? "audio/sa/" + pad3(n) + ".mp3" : null;
    return A[p.lang] === true ? "audio/" + p.lang + "/" + pad3(n) + (p.kind === "meaning" ? "x" : "p") + ".mp3" : null;
  }
  /* parts: [{text, lang, el, rate, kind}] */
  function speak(parts, btn, status, n) {
    if (window.LISTEN) window.LISTEN.pause();          /* the top-bar player and this voice never talk over each other */
    stopVoice();
    var tok = speakTok;
    btn.setAttribute("aria-pressed", "true"); status.textContent = "";
    function done() { if (tok !== speakTok) return; stopVoice(); }
    var files = parts.map(function (p) { return recFile(p, n); });
    if (files.every(Boolean)) {                 /* recorded narration: play the parts one after another */
      duck(true);
      (function nextRec(i) {
        if (tok !== speakTok) return;
        if (i >= parts.length) { done(); return; }
        var els = document.querySelectorAll(".speaking"), j; for (j = 0; j < els.length; j++) els[j].classList.remove("speaking");
        if (parts[i].el) parts[i].el.classList.add("speaking");
        var au = new Audio(files[i]); activeAudio = au;
        au.addEventListener("ended", function () { setTimeout(function () { nextRec(i + 1); }, 700); }); au.addEventListener("error", done);
        au.play().catch(done);
      })(0);
      return;
    }
    if (!synth || !window.SpeechSynthesisUtterance) { status.textContent = S("noSpeech"); btn.setAttribute("aria-pressed", "false"); return; }
    if (!voices.length) loadVoices();
    var queue = [];
    parts.forEach(function (p) { chunks(p.text).forEach(function (c) { queue.push({ t: c, p: p }); }); });
    var missing = parts.some(function (p) { return !voiceFor(p.lang); });
    if (missing && voices.length) status.textContent = S("noVoice");
    duck(true);
    (function next() {
      if (tok !== speakTok) return;
      var q = queue.shift(); if (!q) { done(); return; }
      var u = new SpeechSynthesisUtterance(q.t), v = voiceFor(q.p.lang);
      if (v) u.voice = v;
      u.lang = { hi: "hi-IN", de: "de-DE", fr: "fr-FR", pt: "pt-BR", ru: "ru-RU", he: "he-IL" }[q.p.lang] || "en-IN"; u.rate = q.p.rate || 0.9; u.pitch = 0.92;
      var els = document.querySelectorAll(".speaking"), i; for (i = 0; i < els.length; i++) els[i].classList.remove("speaking");
      if (q.p.el) q.p.el.classList.add("speaking");
      u.onend = next; u.onerror = function () { if (tok === speakTok) next(); };
      try { synth.speak(u); } catch (e) { done(); }
    })();
  }

  /* ---------- threshold ---------- */
  var gate = null;
  function chrome(inert) {
    ["header.topbar", "main", "footer.foot"].forEach(function (s) { var e = document.querySelector(s); if (!e) return; if (inert) e.setAttribute("inert", ""); else e.removeAttribute("inert"); });
  }
  function buildGate() {
    var seen = false; try { seen = sessionStorage.getItem("madhya.gate") === "1"; } catch (e) { /* ignore */ }
    if (seen || /^#m\d+$/.test(location.hash)) return;
    gate = h("div", "gate"); gate.setAttribute("role", "dialog"); gate.setAttribute("aria-modal", "true");
    var fig = h("div", "gate-fig"); fig.innerHTML = bodySVG([], {});
    var box = h("div", "gate-in"), kick = h("p", "g-kick"), ttl = h("p", "g-title"), q = h("p", "g-q"), langs = h("div", "g-langs");
    var GL = [["en", "English"], ["hi", "हिंदी"], ["de", "Deutsch"], ["fr", "Français"], ["pt", "Português"], ["ru", "Русский"], ["he", "עברית"]], gb = GL.map(function (g) {
      var b = h("button", "pill", g[1]); b.type = "button"; b.lang = g[0];
      b.addEventListener("click", function () { if (window.MADHYA && MADHYA.setLang) MADHYA.setLang(g[0]); });
      langs.appendChild(b); return b;
    });
    var btn = h("button", "g-bindu"); btn.type = "button";
    btn.innerHTML = '<svg viewBox="0 0 120 120" aria-hidden="true"><circle class="trk" cx="60" cy="60" r="54"/><circle class="prg" cx="60" cy="60" r="54" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"/><circle class="dot" cx="60" cy="60" r="13"/></svg>';
    var hint = h("p", "g-hint"), skip = h("button", "g-skip"); skip.type = "button";
    box.appendChild(kick); box.appendChild(ttl); box.appendChild(q); box.appendChild(langs); box.appendChild(btn); box.appendChild(hint); box.appendChild(skip);
    gate.appendChild(fig); gate.appendChild(box);
    document.body.appendChild(gate); root.classList.add("gated"); chrome(true);
    function label() {
      gate.setAttribute("aria-label", S("gate"));
      kick.textContent = S("kick"); ttl.textContent = lang() === "hi" ? "मध्य" : "Madhya"; q.textContent = S("q");
      hint.textContent = reduce ? S("holdKey") : S("hold"); btn.setAttribute("aria-label", reduce ? S("holdKey") : S("hold")); skip.textContent = S("skip");
      gb.forEach(function (b) { b.setAttribute("aria-pressed", lang() === b.lang ? "true" : "false"); });
    }
    gate._label = label; label();
    var prg = btn.querySelector(".prg"), chak = fig.querySelectorAll(".chakra"), p = 0, dir = 0, raf = null, last = 0, opened = false;
    function paint() {
      prg.setAttribute("stroke-dashoffset", String(100 - p * 100));
      gate.style.setProperty("--p", p.toFixed(3));
      for (var i = 0; i < chak.length; i++) chak[i].classList.toggle("lit", p > (i + 0.5) / chak.length);
    }
    function open(ritual) {
      if (opened) return; opened = true;
      unlocked = true; try { sessionStorage.setItem("madhya.gate", "1"); } catch (e) { /* ignore */ }
      if (ritual) { chime(0, true); startDrone(); }
      gate.classList.add("open"); root.classList.remove("gated"); chrome(false);
      var g = gate; gate = null;
      setTimeout(function () { if (g.parentNode) g.parentNode.removeChild(g); var m = document.getElementById("heroEnter"); if (m) m.focus({ preventScroll: true }); }, reduce ? 0 : 1300);
    }
    function step() {
      var now = Date.now(), dt = now - last; last = now;
      p = Math.max(0, Math.min(1, p + dir * dt / (dir > 0 ? 2600 : 900))); paint();
      if (p >= 1) { clearInterval(raf); raf = null; open(true); return; }
      if (p <= 0 && dir < 0) { clearInterval(raf); raf = null; }
    }
    function press() { if (opened) return; unlocked = true; ctx(); if (reduce) { open(true); return; } dir = 1; if (!raf) { last = Date.now(); raf = setInterval(step, 16); } }
    function release() { if (opened || reduce) return; dir = -1; if (!raf) { last = Date.now(); raf = setInterval(step, 16); } }
    btn.addEventListener("pointerdown", function (e) { e.preventDefault(); try { btn.setPointerCapture(e.pointerId); } catch (x) { /* ignore */ } press(); });
    btn.addEventListener("pointerup", release); btn.addEventListener("pointercancel", release);
    btn.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    btn.addEventListener("keydown", function (e) { if ((e.key === " " || e.key === "Enter") && !e.repeat) { e.preventDefault(); press(); } });
    btn.addEventListener("keyup", function (e) { if (e.key === " " || e.key === "Enter") release(); });
    skip.addEventListener("click", function () { open(false); });
    gate.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { open(false); return; }
      if (e.key !== "Tab") return;
      var fs = gb.concat([btn, skip]), i = fs.indexOf(document.activeElement);
      e.preventDefault(); fs[(i + (e.shiftKey ? -1 : 1) + fs.length) % fs.length].focus();
    });
    btn.focus({ preventScroll: true });
  }

  /* ---------- door: the moment between the card and the method ---------- */
  var HN = "०१२३४५६७८९";
  function num(n) { var s = String(n); return lang() === "hi" ? s.replace(/\d/g, function (d) { return HN[d]; }) : s; }
  function door(s, cb) {
    unlocked = true;
    if (reduce) { cb(); return; }
    var rgb = rgbOf(s), d = h("div", "door");
    d.style.setProperty("--er", rgb.join(", "));
    d.innerHTML = '<span class="d-ring"></span><span class="d-ring r2"></span><span class="d-no"></span><span class="d-cap"></span>';
    d.querySelector(".d-no").textContent = num(s.n);
    d.querySelector(".d-cap").textContent = S("method") + " " + num(s.n) + " / " + num(112);
    document.body.appendChild(d);
    chime(s.n, false);
    if (window.NEON) { window.NEON.petals(6 + (s.n % 4) * 2); window.NEON.kick(1); }      /* the yantra folds open, and each method has its own petal count */
    setTimeout(function () { cb(); d.classList.add("out"); }, 780);
    setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, 1400);
  }

  /* ---------- inside the method sheet ---------- */
  function onOpen(s, sheet, body) {
    stopVoice();
    var rgb = rgbOf(s), f = focusOf(s);
    setTint(rgb); sheet.style.setProperty("--er", rgb.join(", "));
    var fig = h("div", "aura-fig"); fig.innerHTML = bodySVG(f, {});
    var cap = h("p", "aura-cap"), lab = h("span", "lab", S("focus"));
    cap.appendChild(lab);
    var skip = f.indexOf("flow") >= 0 ? { heart: 1, above: 1 } : f.indexOf("spine") >= 0 ? { root: 1, crown: 1 } : {};
    cap.appendChild(document.createTextNode(f.filter(function (k) { return NAME[k] && !skip[k]; }).map(function (k) { return (NAME[k][lang()] || NAME[k].en); }).join(" · ")));
    fig.appendChild(cap);
    body.insertBefore(fig, body.firstChild);

    var deva = body.querySelector(".verse .deva"), ps = body.querySelectorAll(":scope > p"), x = null, p = body.querySelector(":scope > p.try"), i;
    for (i = 0; i < ps.length; i++) if (!ps[i].className) { x = ps[i]; break; }
    var bar = h("div", "listen"), status = h("p", "l-status"); status.setAttribute("aria-live", "polite");
    bar.setAttribute("role", "group"); bar.setAttribute("aria-label", S("listen"));
    var L = lang(), parts = {
      verse: deva ? { text: deva.textContent.replace(/[॥।]\s*[०-९\d]*\s*[॥]?/g, "। ").replace(/ऽ/g, ""), lang: "hi", el: deva, rate: 0.72, kind: "verse" } : null,
      meaning: x ? { text: x.textContent, lang: L, el: x, rate: L === "hi" ? 0.88 : 0.92, kind: "meaning" } : null,
      practice: p ? { text: p.textContent, lang: L, el: p, rate: L === "hi" ? 0.85 : 0.9, kind: "practice" } : null
    };
    function add(key, list, primary) {
      list = list.filter(Boolean); if (!list.length) return;
      var b = h("button", "btn small" + (primary ? " primary" : ""), (primary ? "▶ " : "") + S(key));
      b.type = "button"; b.setAttribute("aria-pressed", "false");
      b.addEventListener("click", function () { unlocked = true; if (b.getAttribute("aria-pressed") === "true") { stopVoice(); return; } speak(list, b, status, s.n); });
      bar.appendChild(b);
    }
    add("all", [parts.verse, parts.meaning, parts.practice], true);
    add("verse", [parts.verse]); add("meaning", [parts.meaning]); add("practice", [parts.practice]);
    var hasRec = window.VBT_AUDIO && window.VBT_AUDIO[L] === true;
    var note = h("p", "l-note", S(hasRec ? "recorded" : "machine"));
    var tags = body.querySelector(":scope > .tags"), after = tags || body.querySelector("#sheetTitle");
    var wrap = h("div", "listen-wrap"); wrap.appendChild(bar); wrap.appendChild(note); wrap.appendChild(status);
    after.parentNode.insertBefore(wrap, after.nextSibling);
    if (!reduce) { body.classList.remove("arrive"); void body.offsetWidth; body.classList.add("arrive"); }
  }
  function onClose() { stopVoice(); setTint(BASE); }

  /* ---------- hero figure, card colours, topbar, reveal ---------- */
  function hero() {
    var he = document.querySelector(".hero"); if (!he || he.querySelector(".hero-fig")) return;
    var fig = h("div", "hero-fig"); fig.innerHTML = bodySVG(["heart"], { rise: true });
    he.insertBefore(fig, he.firstChild);
  }
  var byN = {}; (window.VBT_SUTRAS || []).forEach(function (s) { byN[s.n] = s; });
  var rev = !reduce;
  function reveal() {
    var ws = document.querySelectorAll(".chapter > .wrap.rv:not(.in)"), i, vh = window.innerHeight;
    for (i = 0; i < ws.length; i++) if (ws[i].getBoundingClientRect().top < vh * 0.9) ws[i].classList.add("in");
  }
  function decorate() {
    var cs = document.querySelectorAll(".card[data-n]:not([data-aura])"), i, s;
    for (i = 0; i < cs.length; i++) { s = byN[cs[i].getAttribute("data-n")]; cs[i].setAttribute("data-aura", "1"); if (s) cs[i].style.setProperty("--c", rgbOf(s).join(", ")); }
    if (rev) { var ws = document.querySelectorAll(".chapter > .wrap:not(.rv)"); for (i = 0; i < ws.length; i++) ws[i].classList.add("rv"); reveal(); }
  }
  var sBtn = null;
  function soundLabel() {
    if (!sBtn) return;
    sBtn.textContent = "◉ " + S("sound"); sBtn.setAttribute("aria-pressed", soundOn ? "true" : "false");
    sBtn.setAttribute("aria-label", soundOn ? S("soundOn") : S("soundOff"));
  }
  function topbar() {
    var r = document.querySelector(".bar-right"); if (!r) return;
    sBtn = h("button", "pill snd"); sBtn.type = "button";
    sBtn.addEventListener("click", function () { soundOn = !soundOn; set("sound", soundOn); unlocked = true; if (soundOn) startDrone(); else stopDrone(); soundLabel(); });
    r.insertBefore(sBtn, r.firstChild); soundLabel();
  }

  if (rev) { window.addEventListener("scroll", reveal, { passive: true }); window.addEventListener("resize", reveal); setInterval(reveal, 1500); }
  window.AURA = { stop: stopVoice, door: door, onOpen: onOpen, onClose: onClose, tint: function () { return tint; }, rgbOf: rgbOf, focusOf: focusOf };
  root.classList.add("has-aura");
  setTint(BASE); topbar(); hero(); decorate(); buildGate();
  var mt = null;
  new MutationObserver(function () { clearTimeout(mt); mt = setTimeout(function () { hero(); decorate(); }, 60); }).observe(document.getElementById("main"), { childList: true, subtree: true });
  new MutationObserver(function () { soundLabel(); if (gate && gate._label) gate._label(); }).observe(root, { attributes: true, attributeFilter: ["lang"] });
  document.addEventListener("visibilitychange", function () { if (document.hidden) { stopVoice(); stopDrone(); } else if (soundOn && unlocked) startDrone(); });
  window.addEventListener("pagehide", stopVoice);
})();
