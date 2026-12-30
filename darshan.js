/* MADHYA · Darshan. Ten full-screen visions drawn live on the graphics card: Shiva, Om, the trident, the temple, the yantra.
   The four shapes are drawn once on a hidden canvas and handed to one shader as a texture (R Shiva, G Om, B temple, A trident);
   every vision is a different way of folding space around them. Nothing here blinks faster than about twice a second.
   window.DARSHAN = { open(i), close(), next(), prev() } */
(function () {
  "use strict";
  var root = document.documentElement;
  function lang() { var l = root.lang; return /^(hi|de|fr|pt|ru|he)$/.test(l) ? l : "en"; }
  var NAMES = [
    { en: "Ananta · Shiva without end", hi: "अनंत · शिव जिनका अंत नहीं", de: "Ananta · Shiva ohne Ende", fr: "Ananta · Shiva sans fin", pt: "Ananta · Shiva sem fim", ru: "Ананта · Шива без конца", he: "אננטה · שיווה בלי סוף" },
    { en: "Sahasra · a thousand Shivas", hi: "सहस्र · हज़ारों-लाखों शिव", de: "Sahasra · tausend Shivas", fr: "Sahasra · mille Shivas", pt: "Sahasra · mil Shivas", ru: "Сахасра · тысячи Шив", he: "סהסרה · אלפי שיווה" },
    { en: "Nāda · the tunnel of Om", hi: "नाद · ॐ की सुरंग", de: "Nāda · der Tunnel aus Om", fr: "Nāda · le tunnel de Om", pt: "Nāda · o túnel de Om", ru: "Нада · туннель Ом", he: "נאדה · מנהרת האום" },
    { en: "Praṇava · Om of the future", hi: "प्रणव · भविष्य का ॐ", de: "Praṇava · Om der Zukunft", fr: "Praṇava · le Om du futur", pt: "Praṇava · o Om do futuro", ru: "Пранава · Ом будущего", he: "פרנווה · אום של העתיד" },
    { en: "Trinetra · the third eye", hi: "त्रिनेत्र · तीसरी आँख", de: "Trinetra · das dritte Auge", fr: "Trinetra · le troisième œil", pt: "Trinetra · o terceiro olho", ru: "Тринетра · третий глаз", he: "טרינטרה · העין השלישית" },
    { en: "Jvālā · Shiva in the wheel of fire", hi: "ज्वाला · अग्नि-चक्र में शिव", de: "Jvālā · Shiva im Feuerrad", fr: "Jvālā · Shiva dans la roue de feu", pt: "Jvālā · Shiva na roda de fogo", ru: "Джвала · Шива в огненном колесе", he: "ג׳וואלה · שיווה בגלגל האש" },
    { en: "Mandir · the temple inside the temple", hi: "मंदिर · मंदिर के भीतर मंदिर", de: "Mandir · der Tempel im Tempel", fr: "Mandir · le temple dans le temple", pt: "Mandir · o templo dentro do templo", ru: "Мандир · храм внутри храма", he: "מנדיר · מקדש בתוך מקדש" },
    { en: "Śrī Yantra · the folding mandala", hi: "श्री यंत्र · खुलता मंडल", de: "Śrī Yantra · das sich faltende Mandala", fr: "Śrī Yantra · le mandala qui se déplie", pt: "Śrī Yantra · a mandala que se desdobra", ru: "Шри-янтра · раскрывающаяся мандала", he: "שרי ינטרה · המנדלה הנפרשת" },
    { en: "Triśūla · the storm of tridents", hi: "त्रिशूल · त्रिशूलों का तूफ़ान", de: "Triśūla · Sturm der Dreizacke", fr: "Triśūla · la tempête de tridents", pt: "Triśūla · a tempestade de tridentes", ru: "Тришула · буря трезубцев", he: "טרישולה · סערת הקלשונים" },
    { en: "Śiva-Śakti · the galaxy", hi: "शिव-शक्ति · आकाशगंगा", de: "Śiva-Śakti · die Galaxie", fr: "Śiva-Śakti · la galaxie", pt: "Śiva-Śakti · a galáxia", ru: "Шива-Шакти · галактика", he: "שיווה־שקטי · הגלקסיה" }
  ];
  var STR = {
    pill: { en: "Darshan", hi: "दर्शन", de: "Darshan", fr: "Darshan", pt: "Darshan", ru: "Даршан", he: "דרשן" },
    hint: { en: "Tap for the next vision", hi: "अगले दर्शन के लिए छुएँ", de: "Tippen für die nächste Vision", fr: "Touchez pour la vision suivante", pt: "Toque para a próxima visão", ru: "Коснитесь для следующего видения", he: "געו למראה הבא" },
    close: { en: "Close", hi: "बंद", de: "Schließen", fr: "Fermer", pt: "Fechar", ru: "Закрыть", he: "סגור" },
    nogl: { en: "This device cannot draw the visions.", hi: "यह डिवाइस दर्शन नहीं बना सकता।", de: "Dieses Gerät kann die Visionen nicht zeichnen.", fr: "Cet appareil ne peut pas dessiner les visions.", pt: "Este aparelho não consegue desenhar as visões.", ru: "Это устройство не может показать видения.", he: "המכשיר הזה אינו יכול להציג את המראות." }
  };
  function S(o) { return o[lang()] || o.en; }

  /* ---------- the four shapes ---------- */
  function shapes() {
    var N = 512, out = new Uint8Array(N * N * 4), ch;
    function layer(draw) {
      var c = document.createElement("canvas"); c.width = c.height = N;
      var x = c.getContext("2d"); x.fillStyle = "#000"; x.fillRect(0, 0, N, N); x.fillStyle = "#fff"; x.strokeStyle = "#fff"; x.lineCap = "round"; x.lineJoin = "round";
      draw(x); return x.getImageData(0, 0, N, N).data;
    }
    function put(d, k) { for (var i = 0; i < N * N; i++) out[i * 4 + k] = d[i * 4]; }
    function ell(x, cx, cy, rx, ry, rot) { x.beginPath(); x.ellipse(cx, cy, rx, ry, rot || 0, 0, 6.2832); x.fill(); }
    /* Shiva seated in meditation: matted hair with the crescent, broad shoulders, hands on the knees, crossed legs */
    ch = layer(function (x) {
      ell(x, 256, 150, 44, 52);                                   /* head */
      ell(x, 256, 92, 30, 30); ell(x, 256, 62, 17, 19);           /* jaṭā, the topknot */
      x.beginPath(); x.moveTo(212, 150); x.quadraticCurveTo(170, 230, 196, 300); x.lineTo(228, 250); x.closePath(); x.fill();   /* hair falling left */
      x.beginPath(); x.moveTo(300, 150); x.quadraticCurveTo(342, 230, 316, 300); x.lineTo(284, 250); x.closePath(); x.fill();   /* and right */
      x.fillRect(240, 190, 32, 30);                               /* neck */
      x.beginPath(); x.moveTo(256, 208); x.bezierCurveTo(150, 208, 128, 262, 140, 320); x.lineTo(186, 392); x.lineTo(326, 392); x.lineTo(372, 320);
      x.bezierCurveTo(384, 262, 362, 208, 256, 208); x.closePath(); x.fill();                                                    /* torso */
      x.lineWidth = 34; x.beginPath(); x.moveTo(150, 268); x.quadraticCurveTo(104, 350, 142, 418); x.stroke();                   /* arms to the knees */
      x.beginPath(); x.moveTo(362, 268); x.quadraticCurveTo(408, 350, 370, 418); x.stroke();
      ell(x, 256, 430, 176, 46); ell(x, 150, 420, 70, 40, -0.25); ell(x, 362, 420, 70, 40, 0.25);                                /* crossed legs */
      x.fillStyle = "#000"; ell(x, 256, 132, 5, 10);                                                                              /* the third eye */
      x.fillStyle = "#fff"; x.beginPath(); x.arc(300, 78, 26, -1.9, 1.0); x.arc(290, 74, 22, 0.9, -1.8, true); x.closePath(); x.fill();   /* crescent moon */
    }); put(ch, 0);
    /* Om, from the device's own Devanagari font */
    ch = layer(function (x) {
      x.textAlign = "center"; x.textBaseline = "middle";
      x.font = '400 360px "Tiro Devanagari Sanskrit", "Noto Serif Devanagari", "Kohinoor Devanagari", "Devanagari Sangam MN", "Mukta", serif';
      x.fillText("\u0950", 256, 276);
    }); put(ch, 1);
    /* a north Indian temple: curved tower, ribbed crown stone, pot finial, hall and steps */
    ch = layer(function (x) {
      x.beginPath(); x.moveTo(176, 330); x.bezierCurveTo(182, 220, 214, 130, 244, 96); x.lineTo(268, 96); x.bezierCurveTo(298, 130, 330, 220, 336, 330); x.closePath(); x.fill();
      ell(x, 256, 88, 34, 13); ell(x, 256, 68, 12, 12); x.fillRect(253, 30, 6, 30);
      x.beginPath(); x.moveTo(259, 32); x.lineTo(292, 42); x.lineTo(259, 52); x.closePath(); x.fill();                           /* flag */
      x.fillRect(150, 330, 212, 74); x.fillRect(112, 404, 288, 22); x.fillRect(84, 426, 344, 22); x.fillRect(56, 448, 400, 24);  /* hall and steps */
      x.beginPath(); x.moveTo(96, 404); x.bezierCurveTo(100, 340, 116, 300, 132, 282); x.lineTo(140, 282); x.bezierCurveTo(156, 300, 164, 340, 168, 404); x.closePath(); x.fill();   /* side towers */
      x.beginPath(); x.moveTo(344, 404); x.bezierCurveTo(348, 340, 356, 300, 372, 282); x.lineTo(380, 282); x.bezierCurveTo(396, 300, 412, 340, 416, 404); x.closePath(); x.fill();
      x.fillStyle = "#000"; x.beginPath(); x.moveTo(228, 404); x.lineTo(228, 360); x.quadraticCurveTo(256, 322, 284, 360); x.lineTo(284, 404); x.closePath(); x.fill();   /* the doorway */
      for (var i = 0; i < 5; i++) x.fillRect(196 + i * 2, 300 - i * 42, 120 - i * 4, 3);                                          /* courses of the tower */
    }); put(ch, 2);
    /* the trident with the little drum tied below the prongs */
    ch = layer(function (x) {
      x.fillRect(249, 150, 14, 330);
      x.lineWidth = 16; x.beginPath(); x.moveTo(170, 96); x.quadraticCurveTo(168, 218, 256, 226); x.quadraticCurveTo(344, 218, 342, 96); x.stroke();
      x.beginPath(); x.moveTo(256, 24); x.lineTo(278, 96); x.lineTo(262, 150); x.lineTo(250, 150); x.lineTo(234, 96); x.closePath(); x.fill();
      x.beginPath(); x.moveTo(170, 44); x.lineTo(186, 104); x.lineTo(154, 104); x.closePath(); x.fill();
      x.beginPath(); x.moveTo(342, 44); x.lineTo(358, 104); x.lineTo(326, 104); x.closePath(); x.fill();
      x.beginPath(); x.moveTo(222, 262); x.lineTo(290, 262); x.lineTo(266, 286); x.lineTo(290, 310); x.lineTo(222, 310); x.lineTo(246, 286); x.closePath(); x.fill();   /* ḍamaru */
    }); put(ch, 3);
    return { data: out, size: N };
  }

  /* ---------- the shader ---------- */
  var VERT = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
  var FRAG = [
    "precision highp float;",
    "uniform vec2 r;uniform float t;uniform float sc;uniform sampler2D m;",
    "const float PI=3.14159265,TAU=6.2831853;",
    "float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}",
    "float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1.,0.)),f.x),mix(h1(i+vec2(0.,1.)),h1(i+vec2(1.,1.)),f.x),f.y);}",
    "float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*ns(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return s;}",
    "vec3 pal(float x){return .5+.5*cos(TAU*(x+vec3(0.,.33,.67)));}",
    "vec3 fire(float x){return vec3(1.,.42,.08)*x+vec3(1.,.9,.5)*x*x*x;}",
    "mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}",
    /* the shapes: q in -1..1, sharp value in xyzw and a soft halo from the small mip levels */
    "float msk(vec2 q){return 1.-smoothstep(.93,1.,max(abs(q.x),abs(q.y)));}",
    "vec4 M(vec2 q){return texture2D(m,clamp(q*vec2(.5,-.5)+.5,0.,1.))*msk(q);}",
    "vec4 G(vec2 q){return texture2D(m,clamp(q*vec2(.5,-.5)+.5,0.,1.),4.5)*msk(q);}",
    "float af(float a,float k,float y){return fbm(vec2(cos(a),sin(a))*k+vec2(y,-y*.7));}",
    "vec2 kal(vec2 p,float n){float a=atan(p.y,p.x),s=TAU/n;a=abs(mod(a,s)-s*.5);return length(p)*vec2(cos(a),sin(a));}",

    /* 1 · in the heart of Shiva sits Shiva, and in his heart another, for ever */
    "vec3 s1(vec2 p){p*=rot(sin(t*.13)*.18);float z=fract(t*.14);vec3 c=vec3(.03,.0,.07)+pal(t*.03+.6)*.07*fbm(p*3.+t*.1);",
    " float rr=length(p),a=atan(p.y,p.x);c+=pal(t*.05)*.16*pow(.5+.5*cos(a*18.+sin(rr*6.-t)*2.),4.)*smoothstep(.2,1.4,rr);",
    " for(int i=0;i<8;i++){float k=float(i)-z,s=3.4*pow(.42,k);vec2 q=p/s+vec2(0.,-.16);",
    "  float sh=M(q).r,gl=G(q).r,f=(1.-smoothstep(1.6,3.2,s))*smoothstep(7.,5.8,k);",
    "  vec3 col=pal(.13*(float(i)-floor(t*.14))+.05);float rim=smoothstep(.12,.5,gl)*(1.-sh);",
    "  c=mix(c,vec3(.02,.0,.04)+col*.22*(.5+.5*sin(q.y*26.-t*2.)),sh*f);c+=col*rim*1.3*f;}",
    " c+=vec3(1.,.9,.7)*.012/(rr*rr+.004);return c;}",

    /* 2 · thousands of Shivas, in every size, rising for ever */
    "vec3 s2(vec2 p){float z=fract(t*.1);vec3 c=vec3(.02,.0,.05);",
    " for(int i=0;i<8;i++){float fi=float(i),k=fi+1.-z,s=.046*pow(1.9,k);vec2 u=p/s+vec2(t*.22*(mod(fi,2.)*2.-1.)/(1.+k),fi*3.7);vec2 id=floor(u),f=fract(u)*2.-1.;",
    "  float sh=M(f*1.3).r,gl=G(f*1.3).r,fd=smoothstep(0.,1.,k)*(1.-smoothstep(5.6,7.6,k));",
    "  vec3 col=pal(h1(id+fi*7.)*.6+t*.04+fi*.09);float rim=smoothstep(.12,.5,gl)*(1.-sh);",
    "  c=mix(c,col*.1,sh*fd*.92);c+=col*(rim*1.1+sh*.5*(.5+.5*sin(f.y*9.+t*1.5+h1(id)*6.)))*fd;}",
    " c+=fire(.5)*.1/(length(p)+.25);return c;}",

    /* 3 · flying down a tunnel whose walls are the sound Om */
    "vec3 s3(vec2 p){float rr=length(p),a=atan(p.y,p.x);vec2 u=vec2(a/TAU*10.+t*.05,log(rr+.001)*1.6-t*.55);vec2 id=floor(u),f=fract(u)*2.-1.;",
    " float om=M(f*1.2).g,gl=G(f*1.2).g;vec3 col=pal(id.y*.07+id.x*.1+t*.08);",
    " vec3 c=col*(om*1.4+gl*.8)*smoothstep(0.,.25,rr);c+=pal(t*.1+.5)*.05/(rr*rr+.02);",
    " c+=vec3(.4,.7,1.)*.25*pow(.5+.5*sin(log(rr+.001)*14.-t*4.),8.)*smoothstep(.05,.5,rr);return c;}",

    /* 4 · one Om made of light, rings and circuitry */
    "vec3 s4(vec2 p){vec2 q=p*1.25;float pulse=.5+.5*sin(t*1.6);float om=M(q).g,g1=G(q).g,g2=texture2D(m,clamp(q*vec2(.5,-.5)+.5,0.,1.),6.5).g;",
    " float edge=clamp((g1-om*.55)*2.2,0.,1.);vec3 cy=vec3(.1,.95,1.),mg=vec3(1.,.15,.8);",
    " vec3 c=mix(cy,mg,.5+.5*sin(p.y*3.+t))*edge*1.6+vec3(1.)*om*(.25+.75*pow(.5+.5*sin(p.y*90.-t*6.),6.))+mix(mg,cy,pulse)*g2*.8;",
    " float rr=length(p),a=atan(p.y,p.x);for(int i=0;i<4;i++){float R=.62+float(i)*.13,w=.004+.002*float(i);",
    "  float seg=step(.35,fract(a/TAU*(6.+float(i)*5.)+t*(.1+.07*float(i))*(mod(float(i),2.)*2.-1.)));c+=mix(cy,mg,float(i)/3.)*seg*smoothstep(w*2.5,0.,abs(rr-R))*.9;}",
    " vec2 gq=p*9.+vec2(0.,t*.6);vec2 gf=abs(fract(gq)-.5);c+=cy*.06*smoothstep(.47,.5,max(gf.x,gf.y))*smoothstep(.2,1.2,rr);",
    " float arc=abs(af(a,2.5,t*.9)-.5-(rr-.45)*.9);c+=mix(cy,vec3(1.),.5)*.02/(arc+.02)*smoothstep(.95,.5,rr)*smoothstep(.2,.45,rr)*(1.-om);",
    " c*=.9+.1*sin(gl_FragCoord.y*1.7);return c;}",

    /* 5 · the eye in the forehead opens, and Shiva sits in its pupil */
    "vec3 s5(vec2 p){p=p.yx*vec2(1.,-1.);float open=.5+.5*sin(t*.35);float lid=(.62*open+.1)*(1.-p.x*p.x*1.35);float inside=smoothstep(0.,.03,lid-abs(p.y));",
    " float rr=length(p),a=atan(p.y,p.x);float iris=smoothstep(.5,.46,rr);float fib=af(a,6.,rr*5.-t*.5);",
    " vec3 ic=mix(fire(.4+fib*.9),pal(.55+fib*.3+t*.03),smoothstep(.18,.48,rr))*iris;float pup=smoothstep(.2,.17,rr);",
    " vec3 c=mix(vec3(.02,.0,.04)+fire(.25*fbm(p*4.+t*.2)),ic,iris)*inside;vec2 q=p.yx*vec2(-1.,1.)*5.2;q.y+=.05;float sh=M(q).r;",
    " c=mix(c,vec3(0.),pup*inside);c+=fire(.9)*sh*pup*inside+fire(.7)*G(q).r*pup*inside*.6;",
    " float rim=smoothstep(.06,0.,abs(lid-abs(p.y)));c+=vec3(1.,.75,.4)*rim*.9;",
    " float fl=af(a,3.,rr*3.-t*1.4);c+=fire(fl*1.3)*(1.-inside)*smoothstep(1.5,.2,rr)*.55;return c;}",

    /* 6 · Shiva in the wheel of flame, his arms a blur of many arms */
    "vec3 s6(vec2 p){float rr=length(p),a=atan(p.y,p.x);float beat=pow(.5+.5*sin(t*2.2),3.);vec3 c=vec3(.05,.0,.03);",
    " float ring=abs(rr-.8-.03*sin(a*12.+t*2.));float fl=af(a,5.,rr*7.-t*2.);c+=fire(clamp(.1/(ring+.05),0.,1.3)*(.5+fl));",
    " for(int i=0;i<24;i++){float b=float(i)/24.*TAU+t*.3;vec2 fp=p-vec2(cos(b),sin(b))*.86;c+=fire(.9)*.003/(dot(fp,fp)+.002)*(.6+.4*sin(t*3.+float(i)));}",
    " for(int i=0;i<6;i++){float k=float(i)-2.5;vec2 q=rot(k*.34*(.6+.4*sin(t*.9)))*(p+vec2(0.,.35))*1.5-vec2(0.,.48);float sh=M(q).r,gl=G(q).r;c+=pal(.02+.06*float(i)+t*.04)*(smoothstep(.15,.5,gl)*(1.-sh)*.45+sh*.12);}",
    " vec2 q=p*1.5;q.y+=.05;float sh=M(q).r;c=mix(c,vec3(.03,.0,.02),sh);c+=fire(.9)*smoothstep(.12,.5,G(q).r)*(1.-sh)*.9+vec3(1.,.8,.5)*sh*beat*.1;",
    " c+=vec3(.5,.1,.6)*.14*fbm(p*3.+t*.1)*smoothstep(.75,.2,rr);return c;}",

    /* 7 · walk through the temple door and there is another temple, and another */
    "vec3 s7(vec2 p){float z=fract(t*.13);vec2 st=p*40.;float hs=h1(floor(st));float star=step(.99,hs)*smoothstep(.5,0.,length(fract(st)-.5));",
    " vec3 c=mix(vec3(.01,.0,.06),vec3(.3,.05,.28),smoothstep(-.9,1.1,-p.y+fbm(p*2.+t*.05)*.8))+vec3(.8,.9,1.)*star*(.5+.5*sin(t*2.+hs*40.));",
    " for(int i=0;i<7;i++){float fi=float(i),k=fi-z,s=.07*pow(2.9,k);vec2 q=p/s+vec2(0.,-.5);float tm=M(q).b,gl=G(q).b,f=smoothstep(-.2,.7,k)*(1.-smoothstep(3.,9.,s));",
    "  vec3 col=mix(vec3(1.,.62,.15),vec3(1.,.25,.6),fract((fi+floor(t*.13))*.37));float rim=smoothstep(.1,.45,gl)*(1.-tm);",
    "  c=mix(c,vec3(.03,.01,.04)+col*.1*fbm(q*9.),tm*f);c+=col*rim*1.25*f;}",
    " c+=fire(.8)*.1/(length(p*vec2(1.,1.3)+vec2(0.,.04))+.08)*(.7+.3*sin(t*1.3));return c;}",

    /* 8 · the yantra: interlocked triangles folded sixteen times */
    "vec3 s8(vec2 p){vec2 q=kal(p*rot(t*.05),16.);vec3 c=vec3(0.);float acc=0.;",
    " for(int i=0;i<7;i++){q=abs(q)/dot(q,q)-vec2(.92+.08*sin(t*.21),.62+.1*cos(t*.17));q*=rot(t*.03+float(i)*.4);float d=abs(q.y+q.x*.577);acc+=exp(-9.*d);c+=pal(float(i)*.11+t*.04+length(p)*.4)*.045/(d+.03);}",
    " float rr=length(p);for(int i=0;i<3;i++){float R=.3+float(i)*.3;c+=vec3(1.,.8,.4)*smoothstep(.012,0.,abs(rr-R))*.6;}",
    " float tri=max(abs(p.x)*.866+p.y*.5,-p.y)-.2;float tri2=max(abs(p.x)*.866-p.y*.5,p.y)-.2;c+=vec3(1.,.5,.2)*smoothstep(.012,0.,abs(tri))+vec3(.3,.8,1.)*smoothstep(.012,0.,abs(tri2));",
    " c+=fire(1.)*.02/(rr*rr+.004);c*=smoothstep(1.7,.5,rr);return c*.8;}",

    /* 9 · tridents in every direction, and lightning between them */
    "vec3 s9(vec2 p){vec3 c=vec3(0.);vec2 q=kal(p*rot(-t*.06),8.);vec2 u=q*2.6+vec2(-t*.35,0.);vec2 id=floor(u),f=fract(u)*2.-1.;f=f.yx*vec2(-1.,1.);",
    " float tr=M(f*1.15).a,gl=G(f*1.15).a;c+=mix(vec3(.3,.6,1.),vec3(.9,.95,1.),tr)*(tr+gl*.7);",
    " float a=atan(p.y,p.x),rr=length(p);for(int i=0;i<3;i++){float fl=float(i);float bolt=abs(af(a,1.6,rr*4.-t*(1.2+fl*.5)+fl*7.+floor(t*1.5+fl)*3.)-.5);",
    "  float on=step(.55,h1(vec2(floor(t*1.5+fl),fl)));c+=vec3(.6,.75,1.)*.012/(bolt+.012)*on*smoothstep(.0,.3,rr);}",
    " vec2 b=p*1.3;float big=M(b).a;c=mix(c,vec3(1.,.95,.8)*(.6+.4*sin(t*1.7)),big*.9);c+=vec3(.5,.7,1.)*G(b).a*.7;",
    " c+=vec3(.08,.02,.2)*fbm(p*2.5+t*.08);return c;}",

    /* 10 · a galaxy whose arms are Shivas and Oms, turning around a pillar of light */
    "vec3 s10(vec2 p){float rr=length(p),a=atan(p.y,p.x);float sp=a+log(rr+.02)*2.4-t*.12;vec3 c=vec3(.01,.0,.04);",
    " float arms=pow(.5+.5*cos(sp*2.),2.);c+=mix(vec3(.25,.1,.6),vec3(1.,.5,.2),arms)*arms*.3*smoothstep(1.7,.1,rr);",
    " vec2 u=vec2(a/TAU*16.+t*.18,log(rr+.02)*2.546+t*.2);vec2 id=floor(u),f=fract(u)*2.-1.;f=vec2(-f.x,f.y);float pick=h1(id);vec4 mk=M(f*1.15),gk=G(f*1.15);",
    " float sh=pick<.55?mk.r:mk.g,gl=pick<.55?gk.r:gk.g;float vis=smoothstep(.12,.3,rr)*(.3+.7*arms);",
    " vec3 col=pal(pick+t*.05+rr*.3);c=mix(c,col*.15,sh*vis);c+=col*(smoothstep(.12,.5,gl)*(1.-sh)*1.2+sh*.6)*vis;",
    " vec2 st=p*55.;c+=vec3(1.)*step(.985,h1(floor(st)))*smoothstep(.5,0.,length(fract(st)-.5))*.8;",
    " float pil=exp(-abs(p.x)*26.)*smoothstep(.8,0.,abs(p.y));float egg=smoothstep(.02,0.,length(p*vec2(1.,.6))-.1);",
    " c+=vec3(1.,.9,.7)*pil*1.2+fire(1.)*.04/(rr*rr+.012);c=mix(c,vec3(.02,.0,.03),egg);c+=vec3(1.,.85,.6)*smoothstep(.03,0.,abs(length(p*vec2(1.,.6))-.1))*1.2;return c;}",

    "void main(){vec2 p=(gl_FragCoord.xy*2.-r)/min(r.x,r.y);vec3 c;",
    " if(sc<.5)c=s1(p);else if(sc<1.5)c=s2(p);else if(sc<2.5)c=s3(p);else if(sc<3.5)c=s4(p);else if(sc<4.5)c=s5(p);",
    " else if(sc<5.5)c=s6(p);else if(sc<6.5)c=s7(p);else if(sc<7.5)c=s8(p);else if(sc<8.5)c=s9(p);else c=s10(p);",
    " c=max(c,0.);c=1.-exp(-1.25*c);c*=1.-.25*dot(p*.55,p*.55);gl_FragColor=vec4(c,1.);}"
  ].join("\n");

  /* ---------- the viewer ---------- */
  var box, cv, gl, prog, U, raf = 0, t0 = 0, scene = 0, label, count, lastOpener = null, fadeT = 0;
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function initGL() {
    gl = cv.getContext("webgl", { antialias: false, alpha: false, powerPreference: "high-performance" }) || cv.getContext("experimental-webgl");
    if (!gl) return false;
    function sh(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { if (window.console) console.warn("darshan shader", gl.getShaderInfoLog(s)); return null; } return s; }
    var vs = sh(gl.VERTEX_SHADER, VERT), fs = sh(gl.FRAGMENT_SHADER, FRAG); if (!vs || !fs) return false;
    prog = gl.createProgram(); gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false;
    gl.useProgram(prog);
    var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var a = gl.getAttribLocation(prog, "a"); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    U = { r: gl.getUniformLocation(prog, "r"), t: gl.getUniformLocation(prog, "t"), sc: gl.getUniformLocation(prog, "sc"), m: gl.getUniformLocation(prog, "m") };
    var sp = shapes(), tex = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, sp.size, sp.size, 0, gl.RGBA, gl.UNSIGNED_BYTE, sp.data);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.uniform1i(U.m, 0);
    return true;
  }
  function size() {
    var small = Math.min(window.innerWidth, window.innerHeight) < 700, k = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 1.25) * (small ? 0.75 : 0.7);
    var w = Math.max(2, Math.round(window.innerWidth * k)), h = Math.max(2, Math.round(window.innerHeight * k));
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; gl.viewport(0, 0, w, h); }
  }
  function frame(now) {
    if (!gl || !box || box.hidden) return;
    size();
    gl.uniform2f(U.r, cv.width, cv.height); gl.uniform1f(U.t, ((now || performance.now()) - t0) / 1000 + scene * 37.0); gl.uniform1f(U.sc, scene);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function loop(now) { frame(now); raf = requestAnimationFrame(loop); }
  function paint() {
    if (!box) return;
    label.textContent = S(NAMES[scene]); count.textContent = (scene + 1) + " / " + NAMES.length;
    box.querySelector(".ds-hint").textContent = S(STR.hint); box.querySelector(".ds-x").setAttribute("aria-label", S(STR.close));
  }
  function show(i) {
    scene = ((i % NAMES.length) + NAMES.length) % NAMES.length;
    try { localStorage.setItem("madhya.darshan", String(scene)); } catch (e) { /* private mode */ }
    cv.classList.remove("in"); void cv.offsetWidth; cv.classList.add("in");
    paint();
  }
  function build() {
    box = el("div", "darshan"); box.hidden = true; box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-label", "Darshan");
    cv = el("canvas", "ds-cv"); cv.setAttribute("aria-hidden", "true"); box.appendChild(cv);
    var bar = el("div", "ds-bar"); label = el("p", "ds-name"); count = el("span", "ds-count");
    var prev = el("button", "ds-b", "‹"), next = el("button", "ds-b", "›"), x = el("button", "ds-b ds-x", "✕");
    prev.type = next.type = x.type = "button"; prev.setAttribute("aria-label", "Previous"); next.setAttribute("aria-label", "Next");
    bar.appendChild(prev); bar.appendChild(count); bar.appendChild(next); bar.appendChild(label); bar.appendChild(x);
    box.appendChild(bar); box.appendChild(el("p", "ds-hint"));
    document.body.appendChild(box);
    cv.addEventListener("click", function () { show(scene + 1); });
    prev.addEventListener("click", function (e) { e.stopPropagation(); show(scene - 1); });
    next.addEventListener("click", function (e) { e.stopPropagation(); show(scene + 1); });
    x.addEventListener("click", function (e) { e.stopPropagation(); close(); });
    document.addEventListener("keydown", function (e) {
      if (!box || box.hidden) return;
      if (e.key === "Escape") { e.preventDefault(); close(); }
      else if (e.key === "ArrowRight" || e.key === " ") { e.preventDefault(); show(scene + 1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); show(scene - 1); }
    });
    document.addEventListener("visibilitychange", function () { if (!box || box.hidden) return; cancelAnimationFrame(raf); if (!document.hidden) raf = requestAnimationFrame(loop); });
    window.addEventListener("resize", function () { if (box && !box.hidden) frame(); });
    return initGL();
  }
  var ok = null;
  function open(i) {
    if (ok === null) ok = build();
    if (!ok) { if (box) { box.hidden = false; box.classList.add("nogl"); label.textContent = S(STR.nogl); } return; }
    var saved = 0; try { saved = Number(localStorage.getItem("madhya.darshan")) || 0; } catch (e) { /* private mode */ }
    lastOpener = document.activeElement;
    box.hidden = false; root.classList.add("in-darshan"); t0 = performance.now();
    show(typeof i === "number" ? i : saved);
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
    var xb = box.querySelector(".ds-x"); if (xb) xb.focus();
  }
  function close() {
    if (!box) return; box.hidden = true; root.classList.remove("in-darshan"); cancelAnimationFrame(raf);
    if (lastOpener && lastOpener.focus) try { lastOpener.focus(); } catch (e) { /* gone */ }
  }

  /* the button in the top bar */
  var pill;
  function addPill() {
    var r = document.querySelector(".bar-right"); if (!r) return;
    pill = el("button", "pill xp ds-pill"); pill.type = "button";
    pill.innerHTML = '<span class="xi" aria-hidden="true">ॐ</span><span class="xl"></span>';
    pill.addEventListener("click", function (e) { e.stopPropagation(); open(); });
    r.insertBefore(pill, document.getElementById("menuBtn"));
    lab();
  }
  function lab() { if (pill) { pill.querySelector(".xl").textContent = S(STR.pill); pill.setAttribute("aria-label", S(STR.pill)); } paint(); }
  new MutationObserver(lab).observe(root, { attributes: true, attributeFilter: ["lang"] });
  addPill();
  window.DARSHAN = { open: open, close: close, next: function () { show(scene + 1); }, prev: function () { show(scene - 1); }, frame: frame, count: NAMES.length,
    scene: function () { return scene; } };
})();
