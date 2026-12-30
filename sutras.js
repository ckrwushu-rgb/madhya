/* MADHYA · the 112 methods (dhāraṇās) of the Vijñāna Bhairava Tantra
   ------------------------------------------------------------------
   One source of truth for both languages. Every text field is an [English, Hindi]
   pair below and is turned into {en, hi} when the file loads.

   NUMBERING: this site follows the verse numbers of the GRETIL e-text (162 numbered
   verses) and counts one method per verse from verse 24 to verse 135 (method n = verse n + 23).
   Printed editions and teachers count differently (some merge or split verses, and some
   place the 112th method at verse 136 or later). Our count is a reading convenience,
   not a scholarly ruling.

   The renderings (x) and practices (p) are OUR OWN plain-language readings, written fresh
   for this site. They are not translations and not quoted from any published translator.
   chk = "needs scholar check": we are not sure enough of the verse to stand behind the reading.
   w   = caution key (texts live in content.js, VBT_CAUTIONS).
   easy = a gentle first method; pace = show the breath pacer.
*/
var VBT_SUTRAS = [];
(function () {
  function S(n, c, t, x, p, o) {
    o = o || {};
    function L(a) { return a ? { en: a[0], hi: a[1] } : null; }
    VBT_SUTRAS.push({
      n: n, v: n + 23, c: c, t: L(t), x: L(x), p: L(p),
      w: o.w || null, chk: L(o.chk), pace: !!o.pace, easy: !!o.easy
    });
  }

  S(1, "breath",
    ["The two birthplaces of the breath", "साँस के दो जन्म-स्थान"],
    ["The breath rises out and drops back in, and the text says this very movement is the supreme energy sounding itself. Each breath is born somewhere: the out-breath starts inside, near the heart; the in-breath starts outside, where the last one ended. Keep your attention filled at these two starting points and a state of fullness is said to show itself.",
     "साँस बाहर उठती है और फिर भीतर उतरती है। ग्रंथ कहता है कि यही आना-जाना परम शक्ति की अपनी ध्वनि है। हर साँस कहीं से जन्म लेती है: बाहर जाने वाली भीतर, हृदय के पास से; भीतर आने वाली बाहर से, जहाँ पिछली साँस खत्म हुई थी। इन दो जन्म-स्थानों पर ध्यान भरा रहे, तो भरेपन की अवस्था अपने आप प्रकट होती है।"],
    ["Sit comfortably. Breathe as you normally do for two minutes. Change nothing. Only notice the exact spot where each in-breath begins and the exact spot where each out-breath begins.",
     "आराम से बैठिए। दो मिनट सामान्य साँस लीजिए, कुछ बदलिए मत। बस देखिए कि हर आती साँस ठीक कहाँ से शुरू होती है और हर जाती साँस ठीक कहाँ से।"],
    { pace: 1, easy: 1 });

  S(2, "gap",
    ["The turn of the breath", "साँस का मोड़"],
    ["When the breath turns around, from in to out and from out to in, there is a small still place. The verse calls these two turning points two ‘spaces’. If attention does not hurry past them, the nature of Bhairava shows through that opening.",
     "साँस जब मुड़ती है, भीतर से बाहर और बाहर से भीतर, तो वहाँ एक छोटा-सा ठहराव होता है। श्लोक इन दो मोड़ों को दो ‘आकाश’ कहता है। ध्यान अगर इन पर से जल्दी में न निकल जाए, तो इसी दरार से भैरव का स्वरूप झलकता है।"],
    ["For two minutes, watch only the turns. Do not hold the breath. Just notice the instant the in-breath becomes an out-breath, and the instant the out-breath becomes an in-breath.",
     "दो मिनट सिर्फ़ मोड़ देखिए। साँस रोकनी नहीं है। बस वह पल देखिए जब आती साँस जाती बन जाती है, और जब जाती साँस आती बन जाती है।"],
    { pace: 1, easy: 1 });

  S(3, "gap",
    ["When the breath stands still by itself", "जब साँस अपने आप ठहर जाए"],
    ["Sometimes, when the mind is free of thought, the breath neither goes out nor comes in, and the middle opens. The verse is not about holding the breath by force. It points to the pause that happens by itself, and to what is present in it.",
     "कभी-कभी, जब मन में कोई विचार नहीं होता, साँस न बाहर जाती है न भीतर आती है, और बीच का स्थान खुल जाता है। यह श्लोक ज़बरदस्ती साँस रोकने की बात नहीं करता। यह उस ठहराव की ओर इशारा है जो अपने आप आता है, और उसमें जो मौजूद है उसकी ओर।"],
    ["Sit quietly for three minutes and let the breath do what it wants. If it becomes very quiet or pauses by itself, simply be there. If it does not, nothing has gone wrong.",
     "तीन मिनट शांत बैठिए और साँस को अपनी मर्ज़ी से चलने दीजिए। अगर वह बहुत धीमी हो जाए या अपने आप रुक जाए, तो बस वहीं रहिए। न रुके, तो भी कुछ गलत नहीं हुआ।"],
    { w: "hold" });

  S(4, "breath",
    ["The peace after a held breath", "रुकी साँस के बाद की शांति"],
    ["When the breath is held, either full after breathing in or empty after breathing out, a state the verse names ‘the peaceful’ appears at the end of that holding. Through that energy, peace itself becomes visible.",
     "साँस जब रोकी जाती है, भरकर या खाली करके, तो उस रुकने के अंत में एक अवस्था आती है जिसे श्लोक ‘शांत’ कहता है। उसी शक्ति से शांति खुद दिखाई देती है।"],
    ["After a normal out-breath, wait two or three comfortable seconds before breathing in. Do this five times. No strain, no counting contests. Notice the quiet in the wait.",
     "सामान्य साँस छोड़ने के बाद, दो-तीन सेकंड आराम से रुकिए, फिर साँस लीजिए। ऐसा पाँच बार कीजिए। कोई ज़ोर नहीं, कोई मुकाबला नहीं। उस रुकने की शांति को देखिए।"],
    { w: "hold", pace: 1 });

  S(5, "energy",
    ["A ray of light rising from the root", "मूल से उठती प्रकाश की किरण"],
    ["Picture the life-energy as fine rays of light rising from the base of the spine. As it rises it becomes subtler and subtler, until it fades out at the ‘end of twelve’ (dvādaśānta), the point about twelve finger-widths above the crown. Where it fades, Bhairava dawns.",
     "प्राण-शक्ति को रीढ़ के मूल से उठती महीन किरणों की तरह देखिए। ऊपर उठते-उठते वह और सूक्ष्म होती जाती है, और अंत में ‘द्वादशान्त’ में, यानी सिर के ऊपर लगभग बारह अंगुल की दूरी पर, शांत हो जाती है। जहाँ वह शांत होती है, वहीं भैरव का उदय है।"],
    ["Sit upright. For two minutes imagine a thin thread of light rising slowly from the base of the spine to above the head, thinner as it climbs, and let it fade there. Then sit in what is left.",
     "सीधे बैठिए। दो मिनट कल्पना कीजिए कि रीढ़ के मूल से प्रकाश का एक पतला धागा धीरे-धीरे सिर के ऊपर तक उठ रहा है, ऊपर जाते-जाते और पतला, और वहीं विलीन हो जाता है। फिर जो बचे, उसमें बैठे रहिए।"],
    { w: "energy" });

  S(6, "energy",
    ["Lightning, centre by centre", "बिजली, एक चक्र से दूसरे चक्र तक"],
    ["The same energy is now imagined like a flash of lightning, moving upward through the body’s centres one after another, up to three fist-widths above the head. At the end of that rise there is, the verse says, a great dawning.",
     "वही शक्ति अब बिजली की चमक की तरह देखी जाती है, जो शरीर के केंद्रों से होती हुई, एक के बाद एक, सिर से तीन मुट्ठी ऊपर तक जाती है। श्लोक कहता है कि इस चढ़ाई के अंत में महान उदय होता है।"],
    ["Sit upright. Move your attention slowly from the base of the spine to navel, heart, throat, brow, crown and just above it. Pause one breath at each place. Do not push anything.",
     "सीधे बैठिए। ध्यान को धीरे-धीरे रीढ़ के मूल से नाभि, हृदय, कंठ, भौंहों के बीच, सिर के शिखर और उससे थोड़ा ऊपर ले जाइए। हर जगह एक साँस रुकिए। कुछ भी ज़ोर से मत धकेलिए।"],
    { w: "energy" });

  S(7, "energy",
    ["Twelve stages, twelve letters", "बारह चरण, बारह अक्षर"],
    ["The verse speaks of twelve successive stages, each linked to one of twelve letters. Each is to be contemplated in its gross, subtle and supreme form and then left behind, until at the end only Śiva remains.",
     "श्लोक बारह क्रमिक चरणों की बात करता है, हर चरण बारह अक्षरों में से एक से जुड़ा है। हर एक को स्थूल, सूक्ष्म और पर रूप में देखकर छोड़ते जाना है, जब तक अंत में केवल शिव बचें।"],
    ["A simple stand-in, not the full method: move your attention from the base of the body to above the head in twelve slow steps. Rest one breath at each step, then let it go completely before the next.",
     "पूरी विधि नहीं, उसकी एक सरल झलक: ध्यान को शरीर के मूल से सिर के ऊपर तक बारह धीमे चरणों में ले जाइए। हर चरण पर एक साँस ठहरिए, फिर उसे पूरी तरह छोड़कर आगे बढ़िए।"],
    { w: "teacher", chk: ["Which twelve stages and which twelve letters are meant is explained differently by different commentators. Our practice is only a stand-in.", "कौन-से बारह चरण और कौन-से बारह अक्षर, इस पर टीकाकारों में मतभेद है। हमारा अभ्यास सिर्फ़ एक सरल विकल्प है।"] });

  S(8, "energy",
    ["Crossing the bridge of the brows", "भौंहों के सेतु को पार करना"],
    ["Having filled the body with that rising energy up to the crown, one crosses over by the ‘bridge’ at the eyebrows, makes the mind free of thought, and rises above everything into what is everywhere.",
     "उस उठती शक्ति से सिर के शिखर तक भरकर, भौंहों के ‘सेतु’ से पार जाया जाता है, मन को निर्विकल्प किया जाता है, और सबसे ऊपर उठकर सर्वव्यापक में प्रवेश होता है।"],
    ["Rest your attention softly between the eyebrows for one minute, with the forehead relaxed. Then let attention open at the crown and above for one more minute.",
     "एक मिनट ध्यान को भौंहों के बीच हल्के से टिकाइए, माथा ढीला रहे। फिर एक मिनट ध्यान को सिर के शिखर और उसके ऊपर खुलने दीजिए।"],
    { w: "energy", chk: ["The phrase about the eyebrows (bhrūkṣepa) is technical and is explained in more than one way.", "भौंहों वाला पद (भ्रूक्षेप) तकनीकी है और इसकी एक से अधिक व्याख्याएँ हैं।"] });

  S(9, "gaze",
    ["The five voids in a peacock feather", "मोरपंख के पाँच शून्य"],
    ["Looking at the many-coloured circles of a peacock feather, one meditates on five voids. Commentators usually take these as the five senses seen as empty. The attention then sinks into the heart, the void that has nothing beyond it.",
     "मोरपंख के रंग-बिरंगे घेरों को देखते हुए पाँच शून्यों का ध्यान किया जाता है। टीकाकार प्रायः इन्हें पाँच इंद्रियाँ मानते हैं, जिन्हें खाली देखा जाए। फिर ध्यान हृदय में उतर जाता है, उस शून्य में जिसके परे कुछ नहीं।"],
    ["Look softly at any ringed pattern (a peacock feather if you have one) for one minute. Close your eyes, watch the after-image fade into plain space, and rest in that space for a minute.",
     "किसी घेरेदार आकृति को (मोरपंख हो तो वही) एक मिनट नरम नज़र से देखिए। आँखें बंद कीजिए, बची हुई छवि को सादे आकाश में घुलते देखिए, और एक मिनट उसी आकाश में टिके रहिए।"],
    { chk: ["What the ‘five voids’ are is explained differently in the commentaries.", "‘पाँच शून्य’ क्या हैं, इसकी व्याख्या टीकाओं में अलग-अलग है।"] });

  S(10, "void",
    ["Wherever attention is placed", "ध्यान जहाँ भी रखा जाए"],
    ["In the same gradual way, attention can be placed on anything at all: empty space, a bare wall, some fitting object. Left there without interference, the mind sinks in by itself, and that sinking is the gift.",
     "इसी क्रम से ध्यान किसी भी चीज़ पर रखा जा सकता है: खाली आकाश, सादी दीवार, कोई योग्य वस्तु। बिना छेड़े वहाँ छोड़ दिया जाए तो मन अपने आप लीन हो जाता है, और यही लीन होना वरदान है।"],
    ["Sit facing a blank wall for two minutes, eyes open and soft. Do not look for anything on it. Let the looking rest.",
     "दो मिनट सादी दीवार के सामने बैठिए, आँखें खुली और ढीली। उस पर कुछ ढूँढिए मत। देखने को विश्राम करने दीजिए।"],
    { w: "eyes", easy: 1, chk: ["The third support named in the verse (‘pare pātre’) is read in different ways.", "श्लोक में तीसरा आधार (‘परे पात्रे’) अलग-अलग तरह से पढ़ा गया है।"] });

  S(11, "body",
    ["Inside the skull", "खोपड़ी के भीतर"],
    ["Place the mind inside the skull and sit with the eyes closed. As the mind slowly becomes steady, the highest aim becomes something you can begin to make out.",
     "मन को खोपड़ी के भीतर रखिए और आँखें बंद करके बैठिए। जैसे-जैसे मन धीरे-धीरे स्थिर होता है, परम लक्ष्य पहचान में आने लगता है।"],
    ["Close your eyes. For two minutes feel the inside of your head as a quiet, dark, roomy space. When thoughts come, let them pass through that room.",
     "आँखें बंद कीजिए। दो मिनट अपने सिर के भीतर को एक शांत, अँधेरे, खुले कमरे की तरह महसूस कीजिए। विचार आएँ तो उन्हें उस कमरे से गुज़र जाने दीजिए।"]);

  S(12, "energy",
    ["The lotus-thread in the middle", "बीच में कमल-नाल का धागा"],
    ["The central channel stands in the middle of the body, as fine as a fibre of a lotus stalk. Meditate on it as inner space. The verse says that through this goddess, the god is revealed.",
     "मध्य नाड़ी शरीर के बीच में स्थित है, कमल-नाल के रेशे जितनी महीन। उसे भीतरी आकाश के रूप में ध्याइए। श्लोक कहता है कि इसी देवी के द्वारा देव प्रकट होते हैं।"],
    ["Sit tall. Imagine a hair-thin line of empty space from the base of the spine to the crown. Rest your attention along it for two minutes, lightly.",
     "तनकर बैठिए। रीढ़ के मूल से सिर के शिखर तक बाल जितनी पतली खाली रेखा की कल्पना कीजिए। दो मिनट ध्यान को हल्के से उसी पर टिकाए रखिए।"]);

  S(13, "gaze",
    ["Closing the gates", "द्वार बंद करना"],
    ["The openings of the senses are closed with the hands and attention gathers between the eyebrows. A point of light is seen. As that point slowly dissolves, the highest state is found in the middle of it.",
     "हाथों से इंद्रियों के द्वार बंद किए जाते हैं और ध्यान भौंहों के बीच इकट्ठा होता है। प्रकाश का एक बिंदु दिखता है। वह बिंदु जब धीरे-धीरे घुलता है, तो उसी के बीच परम स्थिति मिलती है।"],
    ["Cup your palms over your closed eyes without touching the eyeballs, and rest your thumbs lightly over the ears. For one minute watch the darkness and whatever light appears, without chasing it.",
     "बंद आँखों पर हथेलियों का प्याला बनाइए, आँखों की पुतलियों को छुए बिना, और अँगूठों को हल्के से कानों पर रखिए। एक मिनट अँधेरे को और जो भी रोशनी दिखे उसे देखिए, उसके पीछे भागे बिना।"],
    { w: "eyes" });

  S(14, "gaze",
    ["The spark", "चिनगारी"],
    ["A tiny point like a fine flame appears when the light of the eye is disturbed. One meditates on that point at the top of the head or in the heart. When it dissolves, the mind dissolves with it.",
     "आँख के प्रकाश में हलचल होने पर महीन लौ जैसा एक छोटा बिंदु दिखता है। उस बिंदु का ध्यान सिर के ऊपर या हृदय में किया जाता है। जब वह विलीन होता है, मन भी उसके साथ लीन हो जाता है।"],
    ["Do not press your eyes. Close them and imagine a pin-point of warm light in the centre of the chest. Watch it for a minute, let it shrink and go out, and stay in the dark that follows.",
     "आँखें दबाइए मत। उन्हें बंद कीजिए और छाती के बीच में गरम रोशनी के सुई की नोक जितने बिंदु की कल्पना कीजिए। एक मिनट उसे देखिए, उसे छोटा होकर बुझने दीजिए, और उसके बाद के अँधेरे में रहिए।"],
    { w: "eyes" });

  S(15, "sound",
    ["The unstruck sound", "अनाहत नाद"],
    ["There is a sound that nothing strikes to make. It is heard within the ear, unbroken, rushing like a river. Whoever becomes at home in this sound is said to reach what is beyond sound.",
     "एक ध्वनि है जो किसी चोट से पैदा नहीं होती। वह कान के भीतर सुनाई देती है, बिना टूटे, नदी की तरह बहती हुई। जो इस नाद में रम जाता है, वह नाद के पार पहुँचता है, ऐसा श्लोक कहता है।"],
    ["In a quiet room, close your ears gently with your fingers. Listen for two minutes to the faint inner hum, as if listening to a far-off river.",
     "शांत कमरे में उँगलियों से कान हल्के से बंद कीजिए। दो मिनट भीतर की धीमी गूँज को सुनिए, जैसे दूर बहती नदी को सुन रहे हों।"],
    { w: "ears" });

  S(16, "sound",
    ["After Om", "ॐ के बाद"],
    ["Chant Om, or a sound like it, slowly. At the end of the long, drawn-out sound, attend to the emptiness it fades into. By that emptiness, which the verse calls the supreme energy, one becomes empty and open.",
     "ॐ या वैसी कोई ध्वनि धीरे-धीरे उच्चारिए। लंबी खिंची ध्वनि के अंत में उस शून्य पर ध्यान दीजिए जिसमें वह घुल जाती है। उसी शून्य से, जिसे श्लोक परा शक्ति कहता है, साधक शून्य और खुला हो जाता है।"],
    ["Chant Om five times, long and unhurried. After each one, stay silent and listen to the silence until the next breath wants to come.",
     "पाँच बार ॐ बोलिए, लंबा और बिना जल्दी के। हर बार के बाद चुप रहिए और मौन को सुनिए, जब तक अगली साँस खुद न आना चाहे।"],
    { easy: 1 });

  S(17, "sound",
    ["Before and after a sound", "ध्वनि के पहले और बाद"],
    ["Take any single sound or letter. Feel the instant just before it arises and the instant just after it ends. Both are empty. Attending to them, the verse says, a person takes on the shape of that emptiness.",
     "कोई भी एक ध्वनि या अक्षर लीजिए। उसके उठने से ठीक पहले का पल और खत्म होने के ठीक बाद का पल महसूस कीजिए। दोनों खाली हैं। श्लोक कहता है कि इन पर ध्यान देने से व्यक्ति उसी शून्य का आकार ले लेता है।"],
    ["Tap a glass or ring a small bell ten times, slowly. Each time, catch the silence just before the tap and the silence the sound falls back into.",
     "किसी गिलास को हल्के से बजाइए या छोटी घंटी दस बार धीरे-धीरे बजाइए। हर बार चोट से ठीक पहले का मौन पकड़िए, और वह मौन जिसमें ध्वनि वापस गिरती है।"],
    { easy: 1 });

  S(18, "sound",
    ["Following a string to its end", "तार की ध्वनि का अंत तक पीछा"],
    ["Listen to the long sounds of stringed and other instruments and follow each one, in order, with undivided attention. At the very end of the sound, one becomes as wide as the space it disappeared into.",
     "तार वाले और दूसरे वाद्यों की लंबी ध्वनियों को सुनिए और हर ध्वनि का, क्रम से, एकाग्र होकर पीछा कीजिए। ध्वनि के बिल्कुल अंत में सुनने वाला उतना ही विशाल हो जाता है जितना वह आकाश जिसमें ध्वनि खो गई।"],
    ["Play one sustained note (a tanpura, a singing bowl, one guitar string). Follow it until you truly cannot hear it any more. Repeat for two minutes.",
     "एक लंबी ध्वनि बजाइए (तानपूरा, धातु का कटोरा, गिटार का एक तार)। उसे तब तक सुनते रहिए जब तक वह सचमुच सुनाई देना बंद न हो जाए। दो मिनट दोहराइए।"],
    { easy: 1 });

  S(19, "sound",
    ["The fading tail of a seed-mantra", "बीज-मंत्र की घुलती पूँछ"],
    ["Seed-syllable mantras are sounded first through their plain letters and then through ever finer phases of the fading resonance, which the tradition names the half-moon, the point and the end of sound. Carried on into emptiness, the verse says, one becomes Śiva.",
     "बीज-मंत्र पहले अपने स्थूल अक्षरों से बोले जाते हैं, फिर गूँज के और-और महीन चरणों से गुज़रते हैं, जिन्हें परंपरा अर्धचंद्र, बिंदु और नादान्त कहती है। श्लोक कहता है कि शून्य तक ले जाने पर साधक शिव हो जाता है।"],
    ["A simple stand-in: say Om and let the ‘mmm’ hum on. Follow the hum as it gets thinner and thinner, and keep listening after you can no longer hear it.",
     "एक सरल विकल्प: ॐ बोलिए और ‘म्म्म’ की गूँज चलने दीजिए। गूँज जैसे-जैसे महीन होती जाए, उसका पीछा कीजिए, और सुनाई देना बंद होने के बाद भी सुनते रहिए।"],
    { w: "teacher", chk: ["The stages of mantra-resonance named here are a technical teaching that is traditionally learned from a teacher.", "यहाँ बताए गए नाद के चरण तकनीकी शिक्षा हैं, जो परंपरा में गुरु से सीखी जाती है।"] });

  S(20, "void",
    ["Space in every direction", "हर दिशा में आकाश"],
    ["Within your own body, feel space spreading in all directions at the same moment. When the mind is free of thought, the verse says, everything turns into that space.",
     "अपने ही शरीर में, एक साथ सब दिशाओं में फैलते आकाश को महसूस कीजिए। श्लोक कहता है कि जब मन निर्विकल्प होता है, तो सब कुछ वही आकाश बन जाता है।"],
    ["Sit with eyes closed. Feel the space in front, behind, left, right, above and below, all at once, with the body as a small part of it. Two minutes.",
     "आँखें बंद करके बैठिए। आगे, पीछे, दाएँ, बाएँ, ऊपर, नीचे का आकाश एक साथ महसूस कीजिए, और शरीर को उसका एक छोटा हिस्सा। दो मिनट।"],
    { easy: 1 });

  S(21, "void",
    ["Empty above, empty below", "ऊपर शून्य, नीचे शून्य"],
    ["Contemplate emptiness above and emptiness at the root, both together. Through an energy that does not lean on the body, the mind itself becomes empty.",
     "ऊपर के शून्य और मूल के शून्य, दोनों का एक साथ ध्यान कीजिए। जो शक्ति शरीर पर टिकी नहीं है, उसके द्वारा मन खुद खाली हो जाता है।"],
    ["Sit. Feel open space above your head and open space beneath your seat at the same time, as if the body were hanging between two skies. Two minutes.",
     "बैठिए। सिर के ऊपर का खुला आकाश और आसन के नीचे का खुला आकाश एक साथ महसूस कीजिए, मानो शरीर दो आसमानों के बीच लटका हो। दो मिनट।"],
    { w: "void", chk: ["The first word (pṛṣṭha) literally means ‘back’; many teachers read it as ‘above’. We follow the second reading.", "पहला शब्द (पृष्ठ) का सीधा अर्थ ‘पीठ’ है; कई आचार्य इसे ‘ऊपर’ पढ़ते हैं। हमने दूसरा पाठ लिया है।"] });

  S(22, "void",
    ["Three voids at once", "तीन शून्य एक साथ"],
    ["Now three places are held as empty together and steadily: above, at the root, and in the heart. Because there is nothing in them to think about, a state without thought rises.",
     "अब तीन स्थान एक साथ और स्थिर भाव से खाली देखे जाते हैं: ऊपर, मूल में और हृदय में। क्योंकि उनमें सोचने को कुछ नहीं है, इसलिए निर्विकल्प अवस्था उठती है।"],
    ["Feel space above the head, space below the seat, and space in the middle of the chest. Hold all three lightly for two minutes.",
     "सिर के ऊपर आकाश, आसन के नीचे आकाश, और छाती के बीच आकाश महसूस कीजिए। तीनों को दो मिनट हल्के से एक साथ थामे रखिए।"],
    { w: "void" });

  S(23, "void",
    ["One empty spot", "एक खाली जगह"],
    ["Take any one place in the body and feel it as simply empty, even for a moment, without thinking about it. In that moment you share in what is free of thought.",
     "शरीर की कोई भी एक जगह लीजिए और उसे, पल भर के लिए ही सही, बिना सोचे बस खाली महसूस कीजिए। उस पल में आप उसी के भागी हैं जो विचार से मुक्त है।"],
    ["Choose the palm of one hand. For one minute feel it as hollow, as if only its outline were there.",
     "एक हथेली चुनिए। एक मिनट उसे खोखला महसूस कीजिए, मानो सिर्फ़ उसकी रेखा बची हो।"]);

  S(24, "body",
    ["The body soaked in space", "आकाश में भीगा शरीर"],
    ["Everything the body is made of, bone, flesh and the rest, is to be felt as soaked through with space. Held like this, the contemplation becomes steady.",
     "शरीर जिससे बना है, हड्डी, मांस और बाकी सब, उसे आकाश से पूरी तरह भीगा हुआ महसूस करना है। इस तरह थामने पर भावना स्थिर हो जाती है।"],
    ["Go slowly from feet to head. At each part say inwardly ‘mostly space’ and feel it as porous, like a sponge in air. Three minutes.",
     "धीरे-धीरे पैरों से सिर तक जाइए। हर अंग पर मन में कहिए ‘ज़्यादातर आकाश’ और उसे छिद्रों से भरा महसूस कीजिए, जैसे हवा में स्पंज। तीन मिनट।"]);

  S(25, "body",
    ["Skin as a wall, nothing inside", "त्वचा एक दीवार, भीतर कुछ नहीं"],
    ["Think of the skin as the outer wall of the body, and of the inside as holding nothing at all. Meditating like this, one comes to what cannot be turned into an object of meditation.",
     "त्वचा को शरीर की बाहरी दीवार समझिए, और भीतर को बिल्कुल खाली। ऐसा ध्यान करते हुए साधक उस तक पहुँचता है जिसे ध्यान की वस्तु नहीं बनाया जा सकता।"],
    ["Feel the whole surface of your skin like the wall of an empty clay pot. Rest for two minutes in the hollow inside.",
     "अपनी पूरी त्वचा को खाली मिट्टी के घड़े की दीवार की तरह महसूस कीजिए। दो मिनट भीतर के खोखलेपन में टिके रहिए।"],
    { w: "void" });

  S(26, "void",
    ["The space of the heart", "हृदय का आकाश"],
    ["With the senses folded into the space of the heart, in the middle of the lotus that is like two bowls closed together, and with the mind on nothing else, one gains what the verse calls the highest good fortune.",
     "इंद्रियों को हृदय के आकाश में समेटकर, उस कमल के बीच जो दो जुड़े हुए कटोरों जैसा है, और मन को किसी और चीज़ पर न रखकर, साधक वह पाता है जिसे श्लोक परम सौभाग्य कहता है।"],
    ["Place a hand on the centre of your chest. Close your eyes and feel a quiet space behind the hand. Keep your attention resting there for two minutes.",
     "छाती के बीच पर हाथ रखिए। आँखें बंद कीजिए और हाथ के पीछे एक शांत आकाश महसूस कीजिए। दो मिनट ध्यान को वहीं विश्राम करने दीजिए।"],
    { easy: 1 });

  S(27, "energy",
    ["Mind dissolved at the end of twelve", "द्वादशान्त में मन का लय"],
    ["From every side of the body the mind is gathered and dissolved in the dvādaśānta, the ‘end of twelve’ finger-widths. For someone whose understanding is steady, the mark of reality then appears and stays.",
     "शरीर के हर तरफ़ से मन को समेटकर द्वादशान्त में, यानी ‘बारह अंगुल के अंत’ पर, लीन किया जाता है। जिसकी बुद्धि स्थिर है, उसके लिए तत्त्व का लक्षण तब प्रकट होता है और टिकता है।"],
    ["Sit upright. Rest your attention at a point about one hand-width above the crown for two minutes, as if listening there.",
     "सीधे बैठिए। ध्यान को सिर के शिखर से लगभग एक हाथ-भर ऊपर के बिंदु पर दो मिनट टिकाइए, मानो वहाँ कुछ सुन रहे हों।"],
    { chk: ["Dvādaśānta is used in more than one sense in the tradition (above the crown, and the point where the out-breath ends). We take the first here.", "द्वादशान्त शब्द परंपरा में एक से अधिक अर्थों में आता है (सिर के ऊपर, और वह बिंदु जहाँ बाहर जाती साँस खत्म होती है)। यहाँ हमने पहला अर्थ लिया है।"] });

  S(28, "life",
    ["Again and again, anywhere", "बार-बार, कहीं भी"],
    ["However you can and wherever you are, throw the mind to the dvādaśānta again and again. Moment by moment the restlessness thins out, and within days, the verse says, something out of the ordinary appears.",
     "जैसे भी हो और जहाँ भी हों, मन को बार-बार द्वादशान्त में फेंकिए। पल-पल बेचैनी कम होती जाती है, और श्लोक कहता है कि कुछ ही दिनों में कुछ असाधारण प्रकट होता है।"],
    ["Five times today, in the middle of whatever you are doing, put your attention for three breaths on the point where the out-breath ends outside you.",
     "आज पाँच बार, जो भी कर रहे हों उसके बीच में, तीन साँसों के लिए ध्यान को उस बिंदु पर रखिए जहाँ बाहर जाती साँस आपसे बाहर खत्म होती है।"]);

  S(29, "body",
    ["The fire of time", "कालाग्नि"],
    ["Imagine a fire, the fire of time, rising from the foot and burning your own body, which the verse calls your city, down to nothing. At the end of the burning, peace shines.",
     "कल्पना कीजिए कि एक आग, कालाग्नि, पैर से उठकर आपके शरीर को, जिसे श्लोक आपका ‘पुर’ कहता है, पूरी तरह जला रही है। जलने के अंत में शांति चमकती है।"],
    ["For two minutes imagine warmth rising from the toes and turning everything you call ‘my body’ into light and then ash. Sit in what does not burn.",
     "दो मिनट कल्पना कीजिए कि पैर की उँगलियों से गर्मी उठ रही है और जिसे आप ‘मेरा शरीर’ कहते हैं वह सब प्रकाश और फिर राख बन रहा है। जो नहीं जलता, उसमें बैठिए।"],
    { w: "image" });

  S(30, "view",
    ["The whole world burned", "सारा जगत जला हुआ"],
    ["In the same way, imagine the entire world consumed by that fire. For a person whose attention does not wander from this, the verse says, the highest human state arises.",
     "इसी तरह पूरे जगत को उस आग में भस्म होते हुए सोचिए। श्लोक कहता है कि जिसका ध्यान इससे नहीं भटकता, उसमें मनुष्य की परम अवस्था उठती है।"],
    ["Close your eyes. Let the room, the city and the earth turn to light and fade. Notice that the one who watches is still here. Two minutes.",
     "आँखें बंद कीजिए। कमरे, शहर और धरती को प्रकाश बनकर मिटने दीजिए। देखिए कि देखने वाला अब भी यहीं है। दो मिनट।"],
    { w: "image" });

  S(31, "view",
    ["Subtle into subtler", "सूक्ष्म से और सूक्ष्म में"],
    ["The building blocks of the body, or of the world, are imagined dissolving one into the next, each into something finer than itself. When the last one has dissolved, the Supreme Goddess is revealed.",
     "शरीर के, या जगत के, तत्त्वों को एक-दूसरे में घुलते हुए सोचा जाता है, हर एक अपने से सूक्ष्म में। जब आखिरी भी घुल जाता है, तब परा देवी प्रकट होती हैं।"],
    ["Feel the body as solid; then as flowing; then as warmth; then as moving breath; then as space; then as the knowing of all that. Stay there for a minute.",
     "शरीर को ठोस महसूस कीजिए; फिर बहता हुआ; फिर गर्मी; फिर चलती साँस; फिर आकाश; फिर इन सबको जानने वाला बोध। एक मिनट वहीं रहिए।"]);

  S(32, "breath",
    ["The breath made fine", "साँस को महीन करना"],
    ["The breath-energy, first full and heavy, is let become thin and faint. One meditates on it at the end of twelve and then enters the heart. In the reading of our source text, this frees a person and gives them their own independence.",
     "प्राण-शक्ति, जो पहले भरी और भारी होती है, धीमी और महीन होने दी जाती है। उसका ध्यान द्वादशान्त पर किया जाता है और फिर हृदय में प्रवेश होता है। हमारे स्रोत-पाठ के अनुसार इससे व्यक्ति मुक्त होकर अपनी स्वतंत्रता पाता है।"],
    ["Lying in bed, let the breath grow quieter and finer without forcing it. Keep a little attention in the centre of the chest as you drift toward sleep.",
     "बिस्तर पर लेटे हुए साँस को बिना ज़ोर लगाए शांत और महीन होने दीजिए। नींद की ओर जाते हुए थोड़ा-सा ध्यान छाती के बीच बनाए रखिए।"],
    { pace: 1, chk: ["A well-known variant reading of the last line speaks of mastery over dreams, and Swami Lakshmanjoo taught this verse as a practice at the edge of sleep. The two readings differ.", "आखिरी पंक्ति का एक प्रसिद्ध पाठ-भेद स्वप्नों पर अधिकार की बात करता है, और स्वामी लक्ष्मणजू ने इस श्लोक को नींद की दहलीज़ के अभ्यास के रूप में सिखाया। दोनों पाठ अलग हैं।"] });

  S(33, "view",
    ["The whole map, folded up", "पूरा नक्शा, तह किया हुआ"],
    ["The entire universe is thought through step by step, using the tradition’s map of worlds and ‘paths’ (adhvan). The gross is folded into the subtle and the subtle into the supreme, until at the end the mind itself dissolves.",
     "पूरे विश्व को चरण-दर-चरण सोचा जाता है, परंपरा के भुवनों और ‘अध्वों’ के नक्शे से। स्थूल को सूक्ष्म में और सूक्ष्म को पर में समेटा जाता है, जब तक अंत में मन खुद लीन न हो जाए।"],
    ["A stand-in: widen your attention from the room to the city, the earth, the sky, all of space, and then to the awareness in which all of this is being imagined. Rest there.",
     "एक विकल्प: ध्यान को कमरे से शहर, धरती, आकाश, पूरे अंतरिक्ष तक फैलाइए, और फिर उस बोध तक जिसमें यह सब कल्पना हो रही है। वहीं ठहरिए।"],
    { chk: ["The verse relies on the Śaiva system of ‘paths’ (adhvan). Our practice is a loose stand-in, not that system.", "यह श्लोक शैव ‘अध्व’ प्रणाली पर टिका है। हमारा अभ्यास उसका ढीला विकल्प है, वह प्रणाली नहीं।"] });

  S(34, "view",
    ["Śiva at every edge", "हर किनारे पर शिव"],
    ["One meditates on the reality of Śiva as present out to the furthest ends of this whole universe on every side, again by the method of the paths. From that comes a great awakening.",
     "शिव-तत्त्व का ध्यान इस पूरे विश्व के दूर से दूर छोर तक, हर तरफ़, मौजूद रूप में किया जाता है, फिर उसी अध्व-प्रक्रिया से। इससे महान जागरण होता है।"],
    ["Listen to the farthest sound you can hear. Sense that your awareness already reaches that far, and look for where it ends. Two minutes.",
     "जो सबसे दूर की आवाज़ सुन सकते हैं, उसे सुनिए। महसूस कीजिए कि आपका बोध पहले से वहाँ तक पहुँचा हुआ है, और ढूँढिए कि वह कहाँ खत्म होता है। दो मिनट।"],
    { chk: ["Like the previous verse, this one depends on technical Śaiva cosmology.", "पिछले श्लोक की तरह यह भी तकनीकी शैव सृष्टि-विद्या पर निर्भर है।"] });

  S(35, "void",
    ["The universe as empty", "विश्व शून्य रूप में"],
    ["Think of this whole universe as empty. Let the mind dissolve right there. Then, the verse says, a person becomes a fit vessel for that absorption.",
     "इस पूरे विश्व को शून्य सोचिए। मन को वहीं लीन होने दीजिए। श्लोक कहता है कि तब व्यक्ति उस लय का योग्य पात्र बन जाता है।"],
    ["Eyes open. For two minutes look at the room as shapes appearing in open space, more space than things.",
     "आँखें खुली। दो मिनट कमरे को खुले आकाश में उभरती आकृतियों की तरह देखिए, जिसमें चीज़ों से ज़्यादा आकाश है।"],
    { w: "void" });

  S(36, "gaze",
    ["The empty pot", "खाली घड़ा"],
    ["Look into a pot or any vessel, but leave aside its walls and see only the space inside. Sinking into that space, in that very moment, one becomes of the same nature as it.",
     "किसी घड़े या बर्तन में देखिए, पर उसकी दीवारों को छोड़कर सिर्फ़ भीतर का आकाश देखिए। उस आकाश में डूबते ही, उसी क्षण, देखने वाला उसी जैसा हो जाता है।"],
    ["Hold an empty cup. For two minutes look at the space inside it and not at the cup. Then notice that the same space is outside it too.",
     "एक खाली प्याला हाथ में लीजिए। दो मिनट प्याले को नहीं, उसके भीतर के आकाश को देखिए। फिर देखिए कि वही आकाश बाहर भी है।"],
    { easy: 1 });

  S(37, "gaze",
    ["The open place", "खुली जगह"],
    ["Let the gaze rest on a place with no trees, no hills, no walls, nothing to hold on to. When the mind’s grip dissolves there, its restlessness thins out.",
     "नज़र को ऐसी जगह टिकाइए जहाँ न पेड़ हों, न पहाड़, न दीवारें, पकड़ने को कुछ नहीं। वहाँ जब मन की पकड़ ढीली होती है, तो उसकी चंचलता कम हो जाती है।"],
    ["Find a wide view: an open ground, a terrace under the sky, a far horizon. Look at nothing in particular for three minutes.",
     "कोई खुला दृश्य खोजिए: खुला मैदान, आसमान के नीचे छत, दूर का क्षितिज। तीन मिनट किसी खास चीज़ को नहीं, बस खुलेपन को देखिए।"],
    { easy: 1 });

  S(38, "gap",
    ["Between two things", "दो चीज़ों के बीच"],
    ["When you are aware of two things, take your stand in the middle between them. Then let go of both together. In that middle, the verse says, what is real shines.",
     "जब आपको दो चीज़ों का बोध हो, तो दोनों के बीच के मध्य में खड़े हो जाइए। फिर दोनों को एक साथ छोड़ दीजिए। श्लोक कहता है कि उस मध्य में तत्त्व चमकता है।"],
    ["Hold up one finger of each hand. Look at one, then the other, then rest your attention in the gap between them. Lower the hands and keep the gap. Two minutes.",
     "दोनों हाथों की एक-एक उँगली उठाइए। एक को देखिए, फिर दूसरी को, फिर ध्यान को दोनों के बीच की खाली जगह में टिकाइए। हाथ नीचे कीजिए और वह बीच बनाए रखिए। दो मिनट।"],
    { easy: 1 });

  S(39, "gap",
    ["Between two thoughts", "दो विचारों के बीच"],
    ["When awareness has let go of one thing and is kept from running to the next, it stays in between. Through that in-between state, the verse says, realisation opens like a flower.",
     "जब चेतना एक चीज़ को छोड़ चुकी हो और उसे अगली की ओर भागने न दिया जाए, तो वह बीच में ठहरती है। श्लोक कहता है कि उसी बीच की अवस्था से बोध फूल की तरह खिलता है।"],
    ["Sit for two minutes and watch for the end of each thought. When one ends, do not reach for the next. See how long the gap stays open by itself.",
     "दो मिनट बैठिए और हर विचार के अंत पर नज़र रखिए। एक खत्म हो तो अगले की ओर हाथ मत बढ़ाइए। देखिए कि बीच की जगह अपने आप कितनी देर खुली रहती है।"],
    { easy: 1 });

  S(40, "view",
    ["All of it is awareness", "यह सब चेतना है"],
    ["Feel the whole body, or the whole world, as made of awareness, all at once and without thinking it through. That, the verse says, is the highest dawning.",
     "पूरे शरीर को, या पूरे जगत को, चेतना से बना हुआ महसूस कीजिए, एक साथ और बिना तर्क किए। श्लोक कहता है कि यही परम उदय है।"],
    ["Feel the body from inside as one field of sensation. Notice that every sensation is known. For two minutes take the knowing itself as what the body is made of.",
     "शरीर को भीतर से संवेदनाओं के एक मैदान की तरह महसूस कीजिए। देखिए कि हर संवेदना जानी जा रही है। दो मिनट उस जानने को ही शरीर का पदार्थ मानिए।"]);

  S(41, "breath",
    ["Where the two breaths meet", "जहाँ दो साँसें मिलती हैं"],
    ["At the turning point, inside or outside, the in-breath and the out-breath touch and merge. Resting where they meet, the yogi becomes a vessel for the rising of an even, equal knowing.",
     "मोड़ के बिंदु पर, भीतर या बाहर, आती और जाती साँस छूकर एक हो जाती हैं। जहाँ वे मिलती हैं वहाँ ठहरकर योगी समता के ज्ञान के उदय का पात्र बनता है।"],
    ["Breathe gently for two minutes. At the top of the in-breath and the bottom of the out-breath, feel the two breaths as touching, like two waves meeting.",
     "दो मिनट हल्की साँस लीजिए। आती साँस के शिखर पर और जाती साँस के तल पर दोनों साँसों को छूता हुआ महसूस कीजिए, जैसे दो लहरें मिलती हैं।"],
    { pace: 1 });

  S(42, "joy",
    ["Filled with your own joy", "अपने ही आनंद से भरा"],
    ["Remember the whole world, or your own body, as filled to the brim with your own joy. In that instant, by your own nectar, the verse says, you are made of the highest joy.",
     "पूरे जगत को, या अपने शरीर को, अपने ही आनंद से लबालब भरा हुआ स्मरण कीजिए। श्लोक कहता है कि उसी क्षण, अपने ही अमृत से, आप परम आनंदमय हो जाते हैं।"],
    ["Recall one moment of simple contentment. Find where you feel it in the body, and for two minutes let it spread through you like warm water.",
     "सादे संतोष का कोई एक पल याद कीजिए। देखिए कि शरीर में वह कहाँ महसूस होता है, और दो मिनट उसे गुनगुने पानी की तरह पूरे शरीर में फैलने दीजिए।"],
    { easy: 1 });

  S(43, "joy",
    ["Sudden delight", "अचानक उठी खुशी"],
    ["By a certain trick or play, a great burst of joy rises all at once, and in that joy reality shows itself. The method is not the trick. It is staying inside the delight when it comes.",
     "किसी खास युक्ति या खेल से एकदम बड़ा आनंद उठता है, और उसी आनंद में तत्त्व प्रकट होता है। विधि वह युक्ति नहीं है। विधि है खुशी के आने पर उसके भीतर ठहरना।"],
    ["The next time you burst out laughing or are honestly amazed, stop and stay inside the feeling for three breaths before you speak.",
     "अगली बार जब आप ठहाका लगाएँ या सचमुच चकित हों, तो रुकिए और बोलने से पहले तीन साँसों तक उस एहसास के भीतर रहिए।"],
    { chk: ["The key word (kuhana) is explained by some as a conjuror’s trick that astonishes and by others as tickling. We are not sure which is meant.", "मुख्य शब्द (कुहन) को कुछ लोग चकित करने वाला जादू का खेल बताते हैं, कुछ गुदगुदी। कौन-सा अर्थ है, हम पक्का नहीं कह सकते।"] });

  S(44, "energy",
    ["The crawling of ants", "चींटियों के चलने जैसा स्पर्श"],
    ["With all the streams of the senses closed, the breath-energy rises slowly. At the moment a tingling is felt, like ants crawling, the highest pleasure spreads.",
     "इंद्रियों की सारी धाराएँ बंद करके प्राण-शक्ति धीरे-धीरे ऊपर उठती है। जिस पल चींटियों के चलने जैसी झुनझुनी महसूस होती है, उस पल परम सुख फैलता है।"],
    ["Sit with eyes closed for two minutes. If a tingling appears in the hands, scalp or spine, stay with it gently. Do not try to produce it.",
     "दो मिनट आँखें बंद करके बैठिए। अगर हाथों, सिर की त्वचा या रीढ़ में झुनझुनी आए, तो नरमी से उसके साथ रहिए। उसे पैदा करने की कोशिश मत कीजिए।"],
    { w: "energy" });

  S(45, "joy",
    ["In the middle of a rising energy", "उठती ऊर्जा के बीच में"],
    ["The verse places a joyful mind ‘in the middle between fire and poison’, technical words that commentators explain as the beginning and the end of a wave of aroused energy. We give only the principle: rest in the middle of the wave, neither feeding it nor ending it.",
     "श्लोक प्रसन्न मन को ‘वह्नि और विष के बीच’ रखता है। ये तकनीकी शब्द हैं, जिन्हें टीकाकार उठी हुई ऊर्जा की लहर का आरंभ और अंत बताते हैं। हम सिर्फ़ सिद्धांत देते हैं: लहर के बीच में ठहरिए, न उसे बढ़ाइए, न खत्म कीजिए।"],
    ["When a strong pleasant energy rises today (music, good news, the rush after training), stay in the middle of it for five breaths without acting on it.",
     "आज जब कोई तेज़ सुखद ऊर्जा उठे (संगीत, अच्छी खबर, कसरत के बाद का जोश), तो उस पर कुछ किए बिना पाँच साँसों तक उसके बीच में रहिए।"],
    { w: "union", chk: ["‘Fire’ and ‘poison’ are coded terms. Their exact meaning here is disputed, and we deliberately render only the general principle.", "‘वह्नि’ और ‘विष’ सांकेतिक शब्द हैं। यहाँ इनका ठीक अर्थ विवादित है, और हमने जान-बूझकर सिर्फ़ सामान्य सिद्धांत दिया है।"] });

  S(46, "joy",
    ["The joy of union is your own", "मिलन का आनंद आपका अपना है"],
    ["The verse says that the joy felt when two lovers are completely absorbed in each other is the joy of the absolute, and that it is one’s own. It does not come from the other person. It is uncovered in you.",
     "श्लोक कहता है कि दो प्रेमी जब एक-दूसरे में पूरी तरह लीन होते हैं, तब जो आनंद होता है वह ब्रह्म का आनंद है, और वह अपना ही है। वह दूसरे से नहीं आता। वह आपके भीतर उघड़ता है।"],
    ["A reflection, two minutes: recall a moment of complete closeness with someone you love (holding a child, a long embrace). Ask quietly: where was the joy, in them, or rising in me?",
     "दो मिनट का चिंतन: किसी प्रिय के साथ पूरे अपनेपन का एक पल याद कीजिए (बच्चे को गोद में लेना, एक लंबा आलिंगन)। धीरे से पूछिए: आनंद कहाँ था, उनमें, या मेरे भीतर उठ रहा था?"],
    { w: "union" });

  S(47, "joy",
    ["Joy remembered", "याद किया हुआ आनंद"],
    ["Even when the beloved is absent, a vivid memory of that loving joy can bring a flood of bliss. The verse uses this to show that the source of the joy was never outside.",
     "प्रिय के न होने पर भी, उस प्रेम-आनंद की गहरी याद आनंद की बाढ़ ला सकती है। श्लोक इससे दिखाता है कि आनंद का स्रोत कभी बाहर था ही नहीं।"],
    ["Recall any moment of deep happiness with all its detail. When the feeling comes, drop the memory and stay with the feeling alone for a minute.",
     "गहरी खुशी का कोई भी पल पूरे ब्योरे के साथ याद कीजिए। जब एहसास आ जाए, तो याद को छोड़िए और एक मिनट सिर्फ़ एहसास के साथ रहिए।"],
    { w: "union" });

  S(48, "joy",
    ["Great joy, or a friend after long years", "बड़ी खुशी, या बरसों बाद मिला अपना"],
    ["When a great joy comes, or when you see someone dear after a long time, attend to the joy that has risen, and not to its cause. Sink into it and the mind becomes that joy.",
     "जब कोई बड़ी खुशी आए, या बहुत समय बाद कोई अपना दिखे, तो उठे हुए आनंद पर ध्यान दीजिए, उसके कारण पर नहीं। उसमें डूबिए, और मन वही आनंद बन जाता है।"],
    ["Next time you meet someone you have missed, give the first ten seconds to the joy itself. For now, remember one such meeting and feel it for two minutes.",
     "अगली बार जब किसी ऐसे से मिलें जिसकी याद आती रही हो, तो पहले दस सेकंड सिर्फ़ उस खुशी को दीजिए। अभी के लिए, ऐसी एक मुलाकात याद कीजिए और दो मिनट उसे महसूस कीजिए।"],
    { easy: 1 });

  S(49, "life",
    ["Food and drink", "खाना और पीना"],
    ["From the pleasure of eating and drinking, a delight of taste opens out. Stay with that state of being filled, the verse says, and great joy follows.",
     "खाने-पीने के सुख से स्वाद का एक उल्लास खुलता है। श्लोक कहता है कि भरे होने की उस अवस्था के साथ ठहरिए, तो महान आनंद आता है।"],
    ["Take the first three mouthfuls of your next meal in silence. Taste completely, then rest for a breath in the satisfaction before the next bite.",
     "अगले भोजन के पहले तीन कौर चुपचाप लीजिए। पूरा स्वाद लीजिए, फिर अगले कौर से पहले एक साँस तृप्ति में ठहरिए।"],
    { easy: 1 });

  S(50, "life",
    ["Lost in a song", "गीत में खो जाना"],
    ["When a yogi enjoys song or any other delight of the senses and becomes one with that matchless pleasure, the mind grows into it and takes on its nature.",
     "जब योगी गीत या इंद्रियों के किसी और रस का आनंद लेता है और उस अनुपम सुख से एक हो जाता है, तो मन उसी में बढ़कर उसी का स्वभाव ले लेता है।"],
    ["Play one piece of music you love. Do nothing else. Let there be only listening, and notice the moments when ‘you’ are not there and only the music is.",
     "अपनी पसंद का एक संगीत चलाइए। और कुछ मत कीजिए। सिर्फ़ सुनना रहे, और उन पलों को देखिए जब ‘आप’ नहीं हैं, सिर्फ़ संगीत है।"],
    { easy: 1 });

  S(51, "joy",
    ["Wherever the mind is content", "जहाँ भी मन तृप्त हो"],
    ["Wherever the mind finds satisfaction, hold it right there. In that very place, the verse says, the nature of the highest joy comes forward.",
     "मन को जहाँ भी संतोष मिले, उसे वहीं थामे रखिए। श्लोक कहता है कि ठीक उसी जगह परम आनंद का स्वरूप सामने आता है।"],
    ["Notice one thing that pleases you right now (light on a wall, tea, tired muscles). Keep your attention on the contentment itself for two minutes.",
     "अभी जो एक चीज़ अच्छी लग रही है उसे देखिए (दीवार पर धूप, चाय, थकी मांसपेशियाँ)। दो मिनट ध्यान को उस संतोष पर ही रखिए।"],
    { easy: 1 });

  S(52, "sleep",
    ["The doorway of sleep", "नींद की दहलीज़"],
    ["Sleep has not yet come, but the outer world has already faded. That state can be entered by the mind. There, the verse says, the Supreme Goddess shines.",
     "नींद अभी आई नहीं है, पर बाहर की दुनिया धुँधली हो चुकी है। मन उस अवस्था में प्रवेश कर सकता है। श्लोक कहता है कि वहाँ परा देवी प्रकाशित होती हैं।"],
    ["Tonight, as you fall asleep, stay lightly aware of the moment when the room is gone but sleep has not arrived. No effort. If you fall asleep, good.",
     "आज रात सोते समय उस पल के प्रति हल्के से जागे रहिए जब कमरा जा चुका है पर नींद अभी नहीं आई। कोई ज़ोर नहीं। नींद आ जाए तो अच्छा है।"],
    { easy: 1 });

  S(53, "gaze",
    ["Dappled light", "चितकबरी रोशनी"],
    ["Rest the gaze on a patch of space made many-coloured by the light of the sun, a lamp or the like. Right there, the verse says, your own nature shines.",
     "नज़र को आकाश के उस टुकड़े पर टिकाइए जो सूरज, दीये आदि की रोशनी से रंग-बिरंगा हो गया हो। श्लोक कहता है कि ठीक वहीं अपना स्वरूप चमकता है।"],
    ["Look at light falling through leaves, a curtain or a window onto a wall or floor. Watch the play of light and shadow for two minutes. Never look at the sun itself.",
     "पत्तों, पर्दे या खिड़की से छनकर दीवार या फ़र्श पर गिरती रोशनी को देखिए। दो मिनट धूप-छाँव का खेल देखिए। सूरज को सीधे कभी मत देखिए।"],
    { w: "sun" });

  S(54, "body",
    ["Five seals", "पाँच मुद्राएँ"],
    ["The verse names five mudrās: karaṅkiṇī, krodhanā, bhairavī, lelihānā and khecarī. In this tradition they are attitudes of the whole person, body and awareness together. It says that at the moment of practising them the highest attainment shows itself. It does not describe them.",
     "श्लोक पाँच मुद्राओं के नाम लेता है: करङ्किणी, क्रोधना, भैरवी, लेलिहाना और खेचरी। इस परंपरा में ये पूरे व्यक्ति की, शरीर और चेतना दोनों की, अवस्थाएँ हैं। श्लोक कहता है कि इनके अभ्यास के क्षण में परम प्राप्ति प्रकट होती है। वह इनका वर्णन नहीं करता।"],
    ["One of them, as it is commonly explained: keep the eyes open and soft while the attention rests inward. Look out, attend in. Two minutes.",
     "इनमें से एक, जैसी आम तौर पर समझाई जाती है: आँखें खुली और ढीली रहें, जबकि ध्यान भीतर टिका रहे। बाहर देखिए, भीतर रहिए। दो मिनट।"],
    { w: "teacher", chk: ["The verse only lists the names. What each mudrā involves comes from commentaries and living teachers, and we have not described them.", "श्लोक सिर्फ़ नाम गिनाता है। हर मुद्रा में क्या होता है, यह टीकाओं और जीवित गुरुओं से आता है, और हमने उनका वर्णन नहीं किया है।"] });

  S(55, "body",
    ["The half-supported seat", "आधे सहारे का आसन"],
    ["Sit on a soft seat resting on one buttock only, with the hands and feet left without support. Through this odd, unpropped balance, the verse says, the mind becomes completely full.",
     "नरम आसन पर सिर्फ़ एक नितंब के सहारे बैठिए, हाथ और पैर बिना सहारे के। श्लोक कहता है कि इस अनोखे, बिना टेक के संतुलन से बुद्धि पूरी तरह भर जाती है।"],
    ["On a cushion, shift your weight to one side and let the arms and legs hang loose for one minute. Feel how balancing gathers the mind. Skip this with hip or back trouble.",
     "गद्दी पर वज़न एक तरफ़ कीजिए और एक मिनट हाथ-पैर ढीले लटकने दीजिए। महसूस कीजिए कि संतुलन मन को कैसे समेटता है। कूल्हे या पीठ की तकलीफ़ हो तो इसे छोड़ दीजिए।"]);

  S(56, "body",
    ["The hollow of the armpits", "बगलों का खोखलापन"],
    ["Sit properly, curve the arms into a half-bent arch, and put the mind in the hollow space of the armpits. Sinking into that space, one comes to peace.",
     "ठीक से बैठिए, बाँहों को आधा मोड़कर मेहराब-सा बनाइए, और मन को बगलों के खाली आकाश में रखिए। उस आकाश में लीन होकर साधक शांति को पहुँचता है।"],
    ["Sit upright with the arms rounded as if holding a large ball. For two minutes feel the open space under both arms.",
     "सीधे बैठिए, बाँहें ऐसे गोल कीजिए जैसे बड़ी गेंद थामे हों। दो मिनट दोनों बाँहों के नीचे के खुले आकाश को महसूस कीजिए।"]);

  S(57, "gaze",
    ["The steady gaze", "स्थिर दृष्टि"],
    ["Fix a steady gaze on any solid object. Before long the mind loses its supports, and the verse says one goes to Śiva.",
     "किसी भी ठोस वस्तु पर स्थिर दृष्टि टिकाइए। जल्दी ही मन के सहारे छूट जाते हैं, और श्लोक कहता है कि साधक शिव को प्राप्त होता है।"],
    ["Put a small object (a stone, a cup) at arm’s length. Look at it softly for two minutes without naming or judging it. Blink whenever you need to.",
     "कोई छोटी चीज़ (पत्थर, प्याला) हाथ-भर की दूरी पर रखिए। दो मिनट उसे नरम नज़र से देखिए, न नाम दीजिए, न राय बनाइए। ज़रूरत हो तो पलक झपकाइए।"],
    { w: "eyes", easy: 1 });

  S(58, "sound",
    ["The silent ‘ha’", "मौन ‘ह’"],
    ["With the mouth wide open and the tongue held in the middle, awareness is placed in that middle and the sound ‘ha’ is uttered only in the mind. Then, the verse says, one dissolves into peace.",
     "मुँह पूरा खोलकर और जीभ को बीच में थामकर, चेतना को उसी मध्य में रखा जाता है और ‘ह’ का उच्चार सिर्फ़ मन में किया जाता है। श्लोक कहता है कि तब साधक शांति में लीन हो जाता है।"],
    ["Open the mouth comfortably, let the tongue float without touching anything, and with each out-breath think a soft ‘ha’ without voice. One minute.",
     "मुँह आराम से खोलिए, जीभ को बिना कहीं छुए ढीला रहने दीजिए, और हर जाती साँस के साथ बिना आवाज़ के मन में हल्का ‘ह’ सोचिए। एक मिनट।"]);

  S(59, "body",
    ["The body with nothing under it", "बिना सहारे का शरीर"],
    ["Sitting on a seat or lying on a bed, imagine your body as having no support beneath it. As the mind thins out, the old stored tendencies thin out with it, in a moment.",
     "आसन पर बैठे या बिस्तर पर लेटे, कल्पना कीजिए कि आपके शरीर के नीचे कोई सहारा नहीं है। जैसे मन क्षीण होता है, पुरानी जमा वासनाएँ भी पल भर में क्षीण हो जाती हैं।"],
    ["Lie on your back. For two minutes imagine the bed is gone and the body is floating, held by nothing.",
     "पीठ के बल लेटिए। दो मिनट कल्पना कीजिए कि बिस्तर नहीं है और शरीर तैर रहा है, किसी चीज़ ने उसे नहीं थामा।"]);

  S(60, "life",
    ["The swaying seat", "हिलता आसन"],
    ["On a moving seat, or by slowly rocking the body, the state of the mind grows calm. Then, the verse says, a divine flood is reached.",
     "चलते आसन पर, या शरीर को धीरे-धीरे हिलाने से, मन की अवस्था शांत हो जाती है। श्लोक कहता है कि तब दिव्य प्रवाह प्राप्त होता है।"],
    ["As a passenger on a bus or train, close your eyes and let the body be rocked. Or sit and sway very slowly from side to side for two minutes, making the sway smaller until it stops.",
     "बस या ट्रेन में सवारी के रूप में आँखें बंद कीजिए और शरीर को हिलने दीजिए। या बैठकर दो मिनट बहुत धीरे-धीरे दाएँ-बाएँ झूलिए, झूलना छोटा करते जाइए जब तक वह रुक न जाए।"],
    { w: "drive" });

  S(61, "gaze",
    ["The clear sky", "निर्मल आकाश"],
    ["Look at a clear sky with an unbroken gaze and a still body. In that very moment, the verse says, one takes on the form of Bhairava.",
     "निर्मल आकाश को लगातार नज़र से, शरीर को स्थिर रखकर, देखिए। श्लोक कहता है कि उसी क्षण साधक भैरव का स्वरूप पा लेता है।"],
    ["Lie or sit where you can see open sky, away from the sun. Look into the blue for three minutes without following birds or clouds.",
     "ऐसी जगह लेटिए या बैठिए जहाँ खुला आसमान दिखे, सूरज से हटकर। तीन मिनट नीले में देखते रहिए, पंछियों या बादलों का पीछा किए बिना।"],
    { w: "sun", easy: 1 });

  S(62, "void",
    ["The whole sky inside the head", "पूरा आकाश सिर के भीतर"],
    ["Imagine all of space as drawn into the head and dissolved there, and hold it as Bhairava himself. Then everything, the verse says, enters the radiance that is his form.",
     "पूरे आकाश को सिर में खिंचकर वहीं लीन होता हुआ सोचिए, और उसे स्वयं भैरव मानकर थामिए। श्लोक कहता है कि तब सब कुछ उस तेज में प्रवेश करता है जो उनका रूप है।"],
    ["Close your eyes. Feel the inside of the head as wide as the night sky, with no skull around it. Two minutes.",
     "आँखें बंद कीजिए। सिर के भीतर को रात के आकाश जितना विशाल महसूस कीजिए, जिसके चारों ओर कोई खोपड़ी नहीं। दो मिनट।"]);

  S(63, "sleep",
    ["Three states, one light", "तीन अवस्थाएँ, एक प्रकाश"],
    ["The verse points to the ordinary states, usually read as waking with its partial, dividing knowledge, dreaming with its leftover glow of the outer world, and the darkness of deep sleep. Know all of them as forms of Bhairava, and you are filled with a light that has no end.",
     "श्लोक सामान्य अवस्थाओं की ओर इशारा करता है, जिन्हें प्रायः यों पढ़ा जाता है: जाग्रत, जिसका ज्ञान अधूरा और बाँटने वाला है; स्वप्न, जिसमें बाहर की दुनिया की बची हुई झलक है; और गहरी नींद का अँधेरा। इन सबको भैरव का ही रूप जानिए, और आप अनंत प्रकाश से भर जाते हैं।"],
    ["Before sleep, reflect for two minutes: today I was awake, tonight I will dream and sleep deeply. What is present in all three?",
     "सोने से पहले दो मिनट सोचिए: आज मैं जागा था, आज रात सपने देखूँगा और गहरी नींद सोऊँगा। तीनों में क्या मौजूद रहता है?"],
    { chk: ["The first line is very compressed. Reading it as waking, dream and deep sleep follows the commentarial tradition.", "पहली पंक्ति बहुत संक्षिप्त है। इसे जाग्रत, स्वप्न और सुषुप्ति पढ़ना टीका-परंपरा के अनुसार है।"] });

  S(64, "gaze",
    ["The dark night", "अँधेरी रात"],
    ["In the same way, on a pitch-black night in the dark half of the month, one stays for a long time with the darkness itself. Contemplating that form of darkness, one comes to the form of Bhairava.",
     "इसी तरह कृष्ण पक्ष की घनी अँधेरी रात में देर तक अँधेरे के साथ ही रहा जाता है। अँधेरे के उस रूप का ध्यान करते हुए साधक भैरव के रूप को पहुँचता है।"],
    ["In a safe, familiar room, switch off every light. Sit with eyes open in the dark for three minutes and let the darkness be wide and friendly.",
     "किसी सुरक्षित, जानी-पहचानी जगह में सारी बत्तियाँ बुझा दीजिए। तीन मिनट अँधेरे में आँखें खोलकर बैठिए और अँधेरे को विशाल और अपना होने दीजिए।"],
    { w: "dark" });

  S(65, "gaze",
    ["Darkness behind the lids, darkness in front", "पलकों के पीछे अँधेरा, सामने अँधेरा"],
    ["First close the eyes and see the darkness in front of you. Then open them and spread that same darkness outward as the form of Bhairava. Contemplating like this, one becomes one with it.",
     "पहले आँखें बंद करके सामने का अँधेरा देखिए। फिर आँखें खोलिए और उसी अँधेरे को भैरव के रूप में बाहर फैला दीजिए। ऐसा ध्यान करते हुए साधक उससे एक हो जाता है।"],
    ["In a dim room, close your eyes for a minute and look into the darkness. Open them slowly and keep the feeling of the same depth behind everything you see.",
     "हल्की रोशनी वाले कमरे में एक मिनट आँखें बंद करके अँधेरे में देखिए। धीरे से खोलिए और जो भी दिखे उसके पीछे उसी गहराई का एहसास बनाए रखिए।"],
    { w: "dark" });

  S(66, "body",
    ["When a sense is stopped", "जब कोई इंद्रिय रुक जाए"],
    ["When any one of the senses is blocked, by an obstacle or on purpose, attention falls back into an emptiness in which there are not two things. Right there, the verse says, the Self shines.",
     "जब कोई एक इंद्रिय रुकती है, किसी बाधा से या जान-बूझकर, तो ध्यान उस शून्य में लौट पड़ता है जहाँ दो नहीं हैं। श्लोक कहता है कि ठीक वहीं आत्मा प्रकाशित होती है।"],
    ["Close your ears gently with your fingers for one minute. Notice the awareness that stays fully present when the sound stops.",
     "एक मिनट उँगलियों से कान हल्के से बंद कीजिए। उस बोध को देखिए जो आवाज़ रुकने पर भी पूरा मौजूद रहता है।"]);

  S(67, "sound",
    ["The bare ‘a’", "अकेला ‘अ’"],
    ["Repeat the sound ‘a’ alone, without the nasal dot and without the breathy ending. From this plainest of sounds, the verse says, a great flood of knowing rises all at once.",
     "सिर्फ़ ‘अ’ का जप कीजिए, बिना बिंदु के और बिना विसर्ग के। श्लोक कहता है कि इस सबसे सादी ध्वनि से ज्ञान की बड़ी बाढ़ एकाएक उठती है।"],
    ["Say a short, soft ‘a’ (अ) ten times, slowly. Feel the open mouth and the openness of the sound before it means anything.",
     "छोटा, हल्का ‘अ’ दस बार धीरे-धीरे बोलिए। खुले मुँह को और ध्वनि के उस खुलेपन को महसूस कीजिए जो किसी अर्थ से पहले है।"]);

  S(68, "sound",
    ["The breath at the end of a sound", "ध्वनि के अंत की साँस"],
    ["Take a sound that ends in the soft out-breath the grammarians call visarga (ḥ). Put your awareness at the very end of that breath. With a mind that leans on nothing, the verse says, you touch what is eternal.",
     "ऐसी ध्वनि लीजिए जो उस हल्की बाहर जाती साँस पर खत्म होती है जिसे व्याकरण में विसर्ग (ः) कहते हैं। चेतना को उस साँस के बिल्कुल अंत पर रखिए। श्लोक कहता है कि निराधार चित्त से आप सनातन को छू लेते हैं।"],
    ["Say ‘aḥ’ (अः) softly ten times. Each time follow the breathy tail until it vanishes, and stay one moment longer.",
     "‘अः’ दस बार हल्के से बोलिए। हर बार उसकी साँस-भरी पूँछ का पीछा कीजिए जब तक वह मिट न जाए, और एक पल और ठहरिए।"]);

  S(69, "void",
    ["Myself as sky", "मैं स्वयं आकाश"],
    ["Meditate on your own self as having the form of the sky, unbounded in every direction. Then awareness, resting on nothing, shows its own nature.",
     "अपने आप को आकाश के आकार का ध्याइए, जो किसी दिशा में सीमित नहीं। तब चेतना, किसी पर टिके बिना, अपना स्वरूप दिखाती है।"],
    ["Sit with eyes closed. Ask ‘where exactly do I end?’ and feel outward in each direction, finding no edge. Two minutes.",
     "आँखें बंद करके बैठिए। पूछिए ‘मैं ठीक कहाँ खत्म होता हूँ?’ और हर दिशा में बाहर की ओर महसूस कीजिए, कोई किनारा न पाते हुए। दो मिनट।"],
    { w: "void" });

  S(70, "body",
    ["The point of sharp sensation", "तीखी संवेदना का बिंदु"],
    ["The verse speaks of piercing some part of the body with a needle and joining awareness to exactly that spot, which gives a clear passage to Bhairava. The method is total attention at a point of intense sensation. We do not recommend piercing anything.",
     "श्लोक शरीर के किसी अंग को सुई से चुभाने और चेतना को ठीक उसी बिंदु से जोड़ने की बात करता है, जिससे भैरव तक निर्मल गति मिलती है। विधि है तीव्र संवेदना के एक बिंदु पर पूरा ध्यान। हम कुछ भी चुभाने की सलाह नहीं देते।"],
    ["Press a thumbnail gently into a fingertip for ten seconds, or use a sensation that is already there (an itch, a muscle sore from training). Put all your attention exactly on that point and feel it without the word ‘pain’.",
     "अँगूठे के नाखून को दस सेकंड उँगली के पोर में हल्के से दबाइए, या जो संवेदना पहले से है उसे लीजिए (खुजली, कसरत से दुखती मांसपेशी)। पूरा ध्यान ठीक उसी बिंदु पर रखिए और उसे ‘दर्द’ शब्द के बिना महसूस कीजिए।"],
    { w: "pain" });

  S(71, "mind",
    ["No mind-machine inside me", "मेरे भीतर कोई मन-यंत्र नहीं"],
    ["Contemplate: ‘In me there is no inner apparatus of mind, intellect and the rest.’ When there is nothing left to produce thoughts, one is free of thoughts.",
     "भावना कीजिए: ‘मेरे भीतर चित्त, बुद्धि आदि का कोई अंतःकरण नहीं है।’ जब विचार पैदा करने वाला ही कुछ न बचे, तो साधक विचारों से छूट जाता है।"],
    ["For two minutes look for the place where thoughts are made. Each time you look and find no factory, rest in that not-finding.",
     "दो मिनट वह जगह ढूँढिए जहाँ विचार बनते हैं। हर बार जब देखें और कोई कारखाना न मिले, तो उसी न-मिलने में ठहरिए।"],
    { w: "void" });

  S(72, "view",
    ["Seeing the limiters as limiters", "सीमा बनाने वालों को पहचानना"],
    ["The verse names the principles that narrow experience: māyā, ‘the deluder’, and kalā, whose work is to make one able to do only a little, and so on. By seeing clearly what each of these does, one no longer stands apart, cut off.",
     "श्लोक उन तत्त्वों के नाम लेता है जो अनुभव को सँकरा करते हैं: माया, ‘मोहने वाली’, और कला, जिसका काम है कि व्यक्ति थोड़ा-सा ही कर सके, इत्यादि। हर एक का काम साफ़ देख लेने से साधक अलग-थलग नहीं रहता।"],
    ["Notice one limit you feel today (‘I can only do this much’, ‘I only know this much’). See it as a boundary appearing inside awareness, and not as what you are.",
     "आज महसूस हुई एक सीमा को देखिए (‘मैं बस इतना ही कर सकता हूँ’, ‘मुझे बस इतना ही पता है’)। उसे चेतना के भीतर उभरी एक रेखा की तरह देखिए, अपने स्वरूप की तरह नहीं।"],
    { chk: ["This verse uses technical terms from the Śaiva list of principles (tattvas). Our reading of how it works as a practice is tentative.", "यह श्लोक शैव तत्त्व-सूची के तकनीकी शब्दों का प्रयोग करता है। अभ्यास के रूप में हमारी व्याख्या अनुमान भर है।"] });

  S(73, "joy",
    ["Catch desire at its birth", "इच्छा को जन्म लेते ही पकड़ना"],
    ["The instant a desire springs up, look at it and let it settle. It dissolves back into the very place it came from.",
     "जिस क्षण कोई इच्छा उठे, उसे देखिए और शांत होने दीजिए। वह उसी जगह में वापस लीन हो जाती है जहाँ से आई थी।"],
    ["The next time a small urge appears (to check the phone, to snack), pause and watch it for five breaths. See where it came from and where it goes.",
     "अगली बार जब कोई छोटी तलब उठे (फ़ोन देखने की, कुछ खाने की), रुकिए और पाँच साँसों तक उसे देखिए। देखिए कि वह कहाँ से आई और कहाँ जाती है।"],
    { easy: 1 });

  S(74, "mind",
    ["Before desire, who am I?", "इच्छा से पहले मैं कौन?"],
    ["When no wish and no knowing has yet arisen in me, who am I then? In truth, the verse says, that is what I am. Sink into that and the mind becomes it.",
     "जब मुझमें न कोई इच्छा उठी है न कोई ज्ञान, तब मैं कौन हूँ? श्लोक कहता है कि वास्तव में मैं वही हूँ। उसमें डूबिए और मन वही हो जाता है।"],
    ["Sit quietly. In a moment when you want nothing and are thinking nothing, ask ‘who is here now?’ Do not answer. Stay with the question for two minutes.",
     "शांत बैठिए। जिस पल आप कुछ नहीं चाहते और कुछ नहीं सोच रहे, पूछिए ‘अभी यहाँ कौन है?’ जवाब मत दीजिए। दो मिनट सवाल के साथ रहिए।"]);

  S(75, "mind",
    ["Desire and knowing as the Self", "इच्छा और ज्ञान को आत्मा जानना"],
    ["When a desire or a knowing has arisen, fix the mind on it as the Self, and on nothing else, rather than on the thing desired or known. Then the meaning of reality is seen.",
     "जब कोई इच्छा या ज्ञान उठ चुका हो, तो मन को उसी पर, आत्मा मानकर, टिकाइए, किसी और पर नहीं, और उस चीज़ पर भी नहीं जिसकी इच्छा या ज्ञान है। तब तत्त्व का अर्थ दिखता है।"],
    ["When you want something today, turn from the object to the wanting itself. Feel it as a movement of your own awareness for five breaths.",
     "आज जब आप कुछ चाहें, तो वस्तु से हटकर चाहने की ओर ही मुड़िए। पाँच साँसों तक उसे अपनी ही चेतना की हलचल की तरह महसूस कीजिए।"]);

  S(76, "view",
    ["Knowing without a ground", "बिना आधार का ज्ञान"],
    ["Ordinary knowledge, the verse says, has no real cause and no base, and is deceptive by nature. In truth it belongs to no one. Contemplating in this way, one becomes Śiva.",
     "श्लोक कहता है कि सामान्य ज्ञान का न कोई असली कारण है न आधार, और वह स्वभाव से भ्रामक है। वास्तव में वह किसी का नहीं है। इस तरह भावना करने वाला शिव हो जाता है।"],
    ["Take one firm opinion you hold. Ask: how exactly do I know this, and whose knowing is it? Sit with honest not-knowing for a minute.",
     "अपनी एक पक्की राय लीजिए। पूछिए: मैं यह ठीक-ठीक कैसे जानता हूँ, और यह जानना किसका है? एक मिनट सच्चे ‘नहीं पता’ के साथ बैठिए।"],
    { w: "void" });

  S(77, "view",
    ["The same awareness in every body", "हर शरीर में वही चेतना"],
    ["Awareness is the nature of every body, and nowhere is it of a different kind. Feeling everything as made of that, the verse says, a person overcomes the round of worldly existence.",
     "चेतना हर शरीर का स्वभाव है, और कहीं भी वह अलग किस्म की नहीं है। श्लोक कहता है कि सब कुछ उसी से बना महसूस करते हुए व्यक्ति संसार को जीत लेता है।"],
    ["In a public place, look at three strangers one by one. With each, think: the knowing that looks out from there is the same kind as the knowing here.",
     "किसी सार्वजनिक जगह पर तीन अनजान लोगों को एक-एक करके देखिए। हर एक के साथ सोचिए: वहाँ से जो जानना झाँक रहा है, वह उसी किस्म का है जैसा यहाँ है।"]);

  S(78, "joy",
    ["Still in the storm", "तूफ़ान में स्थिर"],
    ["When you are in the grip of desire, anger, greed, confusion, pride or envy, make the mind completely still. What remains underneath, the verse says, is that reality.",
     "जब आप काम, क्रोध, लोभ, मोह, मद या ईर्ष्या की पकड़ में हों, तो बुद्धि को बिल्कुल निश्चल कर दीजिए। श्लोक कहता है कि नीचे जो बचता है, वही तत्त्व है।"],
    ["The next time anger or envy flares, do nothing for ten breaths. Do not suppress it and do not act on it. Feel its raw energy in the body.",
     "अगली बार जब क्रोध या ईर्ष्या भड़के, तो दस साँसों तक कुछ मत कीजिए। न दबाइए, न उस पर चलिए। शरीर में उसकी कच्ची ऊर्जा को महसूस कीजिए।"],
    { easy: 1 });

  S(79, "view",
    ["Magic show, painting, whirl", "जादू का खेल, चित्र, घूमता चक्कर"],
    ["See the universe as a conjuror’s show, or as a painted picture, or as something whirling by. For one who meditates and looks at everything like this, the verse says, happiness rises.",
     "विश्व को जादूगर के खेल की तरह, या बने हुए चित्र की तरह, या घूमते हुए चक्कर की तरह देखिए। श्लोक कहता है कि जो सब कुछ को ऐसे ध्याता और देखता है, उसमें सुख उठता है।"],
    ["For two minutes look at the scene in front of you as a painting: flat colours and shapes, with nothing you need to do about any of it.",
     "दो मिनट सामने के दृश्य को एक चित्र की तरह देखिए: सपाट रंग और आकृतियाँ, जिनमें से किसी के बारे में आपको कुछ करना नहीं है।"],
    { w: "void" });

  S(80, "gap",
    ["Neither pain nor pleasure", "न दुख में, न सुख में"],
    ["Do not park the mind in pain, and do not throw it into pleasure either. Find out, the verse says, what reality remains in the middle.",
     "मन को न दुख में टिकाइए, न सुख में फेंकिए। श्लोक कहता है: जानिए कि बीच में कौन-सा तत्त्व बचता है।"],
    ["Recall something unpleasant from today, then something pleasant. Then rest for two minutes in the plain awareness that knew both.",
     "आज की कोई अप्रिय बात याद कीजिए, फिर कोई प्रिय बात। फिर दो मिनट उस सादे बोध में ठहरिए जिसने दोनों को जाना।"],
    { easy: 1 });

  S(81, "view",
    ["I am everywhere", "मैं सब जगह हूँ"],
    ["Set aside the sense of being located in your own body. With a firm mind and a gaze that looks to nothing else, feel ‘I am everywhere’. The verse says such a person is happy.",
     "अपने शरीर में स्थित होने के भाव को एक तरफ़ रखिए। दृढ़ मन से, और ऐसी दृष्टि से जो किसी और की ओर नहीं देखती, ‘मैं सब जगह हूँ’ की भावना कीजिए। श्लोक कहता है कि ऐसा व्यक्ति सुखी होता है।"],
    ["Sit with eyes open. Notice that the far wall is known just as directly as your hand. For two minutes let ‘here’ include the whole room.",
     "आँखें खोलकर बैठिए। देखिए कि सामने की दीवार उतनी ही सीधे जानी जा रही है जितना आपका हाथ। दो मिनट ‘यहाँ’ में पूरे कमरे को शामिल होने दीजिए।"],
    { w: "void" });

  S(82, "view",
    ["Not only in me", "सिर्फ़ मुझमें नहीं"],
    ["Knowing, wanting and the like are not found only inside me. They are present in pots and other things too, everywhere. Contemplating this, one becomes all-pervading.",
     "जानना, चाहना आदि सिर्फ़ मेरे भीतर नहीं मिलते। वे घड़े आदि चीज़ों में भी, हर जगह मौजूद हैं। ऐसी भावना से साधक सर्वव्यापक हो जाता है।"],
    ["Look at one ordinary object for two minutes. Drop the idea that awareness is locked inside your head, and let the object appear within awareness.",
     "दो मिनट किसी साधारण चीज़ को देखिए। यह धारणा छोड़िए कि चेतना आपके सिर में बंद है, और वस्तु को चेतना के भीतर प्रकट होने दीजिए।"],
    { chk: ["The wording of the second line differs between editions, and translators take it in different directions.", "दूसरी पंक्ति के शब्द संस्करणों में अलग हैं, और अनुवादक इसे अलग-अलग दिशा में लेते हैं।"] });

  S(83, "mind",
    ["Mindful of the link", "संबंध के प्रति सजग"],
    ["Everyone who has a body has the awareness of ‘something known’ and ‘someone knowing’. What marks the yogi, the verse says, is staying attentive to the connection between the two.",
     "जिसके पास शरीर है, हर उस प्राणी को ‘जानी गई चीज़’ और ‘जानने वाले’ का बोध होता है। श्लोक कहता है कि योगी की विशेषता यह है कि वह दोनों के संबंध के प्रति सावधान रहता है।"],
    ["Look at any object. While you see it, also notice ‘seeing is happening, and I am aware of it’. Keep both for two minutes.",
     "किसी भी चीज़ को देखिए। देखते हुए यह भी देखिए कि ‘देखना हो रहा है, और मुझे इसका पता है’। दो मिनट दोनों को साथ रखिए।"]);

  S(84, "view",
    ["Awareness in another’s body", "दूसरे के शरीर में चेतना"],
    ["Feel awareness in another person’s body just as you feel it in your own. Letting go of your concern for your own body, the verse says, you become all-pervading within days.",
     "दूसरे व्यक्ति के शरीर में चेतना को वैसे ही महसूस कीजिए जैसे अपने शरीर में। श्लोक कहता है कि अपने शरीर की चिंता छोड़ने पर आप कुछ ही दिनों में व्यापक हो जाते हैं।"],
    ["Sit near someone you trust, or watch someone from a distance. For two minutes sense that they feel their body from inside exactly as you feel yours.",
     "किसी भरोसेमंद व्यक्ति के पास बैठिए, या दूर से किसी को देखिए। दो मिनट महसूस कीजिए कि वे अपने शरीर को भीतर से ठीक वैसे ही महसूस करते हैं जैसे आप अपने को।"]);

  S(85, "mind",
    ["A mind that leans on nothing", "जो मन किसी पर नहीं टिकता"],
    ["Give the mind nothing to lean on, and do not go on making thoughts out of thoughts. Then, the verse says, the self is the supreme Self: Bhairava.",
     "मन को टिकने के लिए कुछ मत दीजिए, और विचारों से विचार बनाते मत जाइए। श्लोक कहता है कि तब आत्मा ही परमात्मा है: भैरव।"],
    ["Sit for three minutes with no method at all: no breath to watch, no mantra, no object. When a thought comes, do not continue it.",
     "तीन मिनट बिना किसी विधि के बैठिए: न साँस देखनी है, न मंत्र, न कोई वस्तु। विचार आए तो उसे आगे मत बढ़ाइए।"]);

  S(86, "devotion",
    ["‘I am that’", "‘वही मैं हूँ’"],
    ["‘The supreme Lord knows all, does all and pervades all. That is what I am, with the very nature of Śiva.’ Through firmness in this, the verse says, one becomes Śiva.",
     "‘परमेश्वर सब जानते हैं, सब करते हैं और सबमें व्याप्त हैं। वही मैं हूँ, शिव के ही स्वभाव वाला।’ श्लोक कहता है कि इसमें दृढ़ता से साधक शिव हो जाता है।"],
    ["Sit for two minutes with the phrase ‘Śivo’ham’ (I am Śiva) or simply ‘not separate’. Let it point to the awareness that is already here, and not to your personality.",
     "दो मिनट ‘शिवोऽहम्’ या बस ‘अलग नहीं’ के साथ बैठिए। इसे उस चेतना की ओर इशारा करने दीजिए जो पहले से यहाँ है, अपने व्यक्तित्व की ओर नहीं।"],
    { w: "inflate" });

  S(87, "view",
    ["Waves, flames, rays", "लहरें, लपटें, किरणें"],
    ["As waves come from water, tongues of flame from fire and rays from the sun, so the many waves of the universe have branched out from me, from Bhairava.",
     "जैसे पानी से लहरें, आग से लपटें और सूरज से किरणें निकलती हैं, वैसे ही विश्व की ये तरह-तरह की लहरें मुझसे ही, भैरव से ही, फूटी हैं।"],
    ["For two minutes treat every sight, sound and thought as a wave. Keep asking: what is the water?",
     "दो मिनट हर दृश्य, ध्वनि और विचार को एक लहर मानिए। पूछते रहिए: पानी क्या है?"]);

  S(88, "body",
    ["Whirl and fall", "घूमना और गिरना"],
    ["Whirl the body round and round and then drop quickly to the ground. When the energy of the commotion comes to a stop, the verse says, the highest state appears.",
     "शरीर को गोल-गोल घुमाइए और फिर तेज़ी से ज़मीन पर गिर जाइए। श्लोक कहता है कि जब हलचल की शक्ति थमती है, तो परम दशा प्रकट होती है।"],
    ["On a clear, soft floor, turn slowly on the spot for twenty to thirty seconds, then sit or lie down with care and close your eyes. Watch the spinning settle into stillness.",
     "खुले, नरम फ़र्श पर बीस-तीस सेकंड अपनी जगह धीरे-धीरे घूमिए, फिर सँभलकर बैठ या लेट जाइए और आँखें बंद कीजिए। घूमने के एहसास को स्थिरता में ठहरते देखिए।"],
    { w: "spin" });

  S(89, "mind",
    ["When the mind gives out", "जब मन जवाब दे दे"],
    ["Sometimes the mind simply cannot take hold of anything, from weakness, from not knowing, or because it has dissolved. An absorption in energy follows. When its commotion ends, the verse says, the form of Bhairava is there.",
     "कभी-कभी मन किसी चीज़ को पकड़ ही नहीं पाता, अशक्ति से, न जानने से, या इसलिए कि वह लीन हो गया है। उसके बाद शक्ति में एक समावेश होता है। श्लोक कहता है कि जब उसकी हलचल थमती है, तो भैरव का स्वरूप वहीं है।"],
    ["When you meet something you truly cannot work out, stop trying for one minute. Rest in ‘I don’t know’ as an open, alert state.",
     "जब कोई ऐसी बात सामने आए जो सचमुच समझ से बाहर हो, तो एक मिनट कोशिश बंद कर दीजिए। ‘मुझे नहीं पता’ में एक खुली, जागी हुई अवस्था की तरह ठहरिए।"],
    { chk: ["The grammar of the first line is difficult and translators differ on it. Our reading is uncertain.", "पहली पंक्ति का व्याकरण कठिन है और अनुवादकों में मतभेद है। हमारा पाठ अनिश्चित है।"] });

  S(90, "gaze",
    ["Eyes held still", "थमी हुई आँखें"],
    ["‘Listen, Goddess, I will tell you this teaching exactly as it has been handed down.’ When the eyes are simply held still, the verse says, a state of complete aloneness and freedom arises at once.",
     "‘सुनो देवी, यह परंपरा से आई शिक्षा मैं ठीक वैसी ही कहता हूँ।’ श्लोक कहता है कि जब आँखें बस स्थिर थाम ली जाती हैं, तो कैवल्य तुरंत उदित होता है।"],
    ["Let your eyes rest on one point without moving for one minute. Blink when you need to. Notice how thinking slows when the eyes stop.",
     "एक मिनट आँखों को बिना हिलाए एक बिंदु पर टिकने दीजिए। ज़रूरत हो तो पलक झपकाइए। देखिए कि आँखें रुकने पर सोचना कैसे धीमा होता है।"],
    { w: "eyes" });

  S(91, "sound",
    ["The sound with no letters", "बिना अक्षरों की ध्वनि"],
    ["Closing the ears, and likewise the lower opening, one meditates on the sound that has no vowel and no consonant. In this way, the verse says, one enters what is eternal.",
     "कानों को, और वैसे ही नीचे के द्वार को, बंद करके उस ध्वनि का ध्यान किया जाता है जिसमें न स्वर है न व्यंजन। श्लोक कहता है कि इस तरह साधक सनातन में प्रवेश करता है।"],
    ["Close your ears gently with your fingers. For two minutes listen to the plain hum that cannot be spelled.",
     "उँगलियों से कान हल्के से बंद कीजिए। दो मिनट उस सादी गूँज को सुनिए जिसे लिखा नहीं जा सकता।"],
    { w: "ears" });

  S(92, "gaze",
    ["Looking down a deep well", "गहरे कुएँ में झाँकना"],
    ["Standing above a deep well or pit and looking steadily down into it, the mind, if it is free of thought, dissolves at once and completely.",
     "गहरे कुएँ या गड्ढे के ऊपर खड़े होकर नीचे स्थिर नज़र से देखने पर, मन अगर निर्विकल्प हो तो तुरंत और पूरी तरह लीन हो जाता है।"],
    ["From behind a solid railing or parapet, look down into a deep space (a stairwell, a valley, a well with a wall) for one minute. Let the depth empty the mind.",
     "किसी मज़बूत रेलिंग या मुँडेर के पीछे से, किसी गहरी जगह में (सीढ़ियों का खाँचा, घाटी, दीवार वाला कुआँ) एक मिनट नीचे देखिए। गहराई को मन खाली करने दीजिए।"],
    { w: "height" });

  S(93, "mind",
    ["Wherever the mind goes", "मन जहाँ भी जाए"],
    ["Wherever the mind goes, outward or inward, the state of Śiva is right there. Since that is everywhere, the verse asks, where could the mind go to get away from it?",
     "मन जहाँ भी जाए, बाहर या भीतर, शिव की अवस्था ठीक वहीं है। श्लोक पूछता है: जब वह सब जगह है, तो मन उससे बचकर जाएगा कहाँ?"],
    ["For three minutes let the mind wander freely. Each time you notice where it has gone, say inwardly ‘this too’.",
     "तीन मिनट मन को खुला भटकने दीजिए। हर बार जब देखें कि वह कहाँ गया है, मन में कहिए ‘यह भी’।"],
    { easy: 1 });

  S(94, "life",
    ["Through every sense", "हर इंद्रिय से"],
    ["Whenever awareness shows itself through any of the senses, know that the sense is nothing but that awareness. Dissolving into it, the verse says, one is full.",
     "जब भी किसी इंद्रिय के रास्ते चेतना प्रकट हो, तो जानिए कि वह इंद्रिय उस चेतना के सिवा कुछ नहीं। श्लोक कहता है कि उसमें लीन होकर साधक भरा हुआ हो जाता है।"],
    ["Take two minutes with one sense, such as touch: the feel of cloth on skin. Notice that the feeling and the knowing of it cannot be separated.",
     "एक इंद्रिय के साथ दो मिनट लीजिए, जैसे स्पर्श: त्वचा पर कपड़े का एहसास। देखिए कि एहसास और उसका जानना अलग नहीं किए जा सकते।"],
    { easy: 1 });

  S(95, "life",
    ["Sneeze, fright, hunger", "छींक, डर, भूख"],
    ["At the start and end of a sneeze, in terror, in grief, at the edge of a chasm, while fleeing from a battle, in keen curiosity, at the start and end of hunger: the verse says the state in these moments is filled with the being of the absolute.",
     "छींक के आरंभ और अंत में, भय में, शोक में, खाई के किनारे, युद्ध से भागते समय, गहरी जिज्ञासा में, भूख के आरंभ और अंत में: श्लोक कहता है कि इन क्षणों की अवस्था ब्रह्म की सत्ता से भरी होती है।"],
    ["Today, catch one such moment: just before a sneeze, the first pang of hunger, a sudden startle. For one breath, feel the bare aliveness in it before the reaction.",
     "आज ऐसा एक पल पकड़िए: छींक से ठीक पहले, भूख की पहली टीस, अचानक चौंकना। एक साँस के लिए, प्रतिक्रिया से पहले, उसमें की खालिस जीवंतता महसूस कीजिए।"],
    { easy: 1 });

  S(96, "mind",
    ["What a place reminds you of", "जगह जो याद दिलाती है"],
    ["On seeing a place, remembered things come up. Let the mind go from them, and let the body be without support. Then, the verse says, the Lord spreads out.",
     "किसी जगह को देखकर याद की हुई चीज़ें उभरती हैं। मन को उनसे छूटने दीजिए, और शरीर को निराधार होने दीजिए। श्लोक कहता है कि तब प्रभु फैल जाते हैं।"],
    ["Go to, or picture, a place full of memories. Watch the memories rise. Then drop them all and feel the body simply sitting here, unsupported by any story.",
     "यादों से भरी किसी जगह पर जाइए, या उसकी कल्पना कीजिए। यादों को उठते देखिए। फिर सबको छोड़ दीजिए और शरीर को बस यहाँ बैठा महसूस कीजिए, किसी कहानी के सहारे के बिना।"],
    { chk: ["The syntax of this verse is unclear to us and translators differ on what is to be let go.", "इस श्लोक की वाक्य-रचना हमें स्पष्ट नहीं है, और क्या छोड़ना है इस पर अनुवादकों में मतभेद है।"] });

  S(97, "gaze",
    ["Look, then slowly withdraw", "देखिए, फिर धीरे से लौटाइए"],
    ["Rest your gaze on some object, then slowly draw it back, and with it the knowing and the thought of that object. Then, the verse says, one becomes a home of emptiness.",
     "किसी वस्तु पर दृष्टि टिकाइए, फिर उसे धीरे-धीरे वापस खींचिए, और उसके साथ उस वस्तु का ज्ञान और विचार भी। श्लोक कहता है कि तब साधक शून्य का घर बन जाता है।"],
    ["Look at an object for thirty seconds. Then, without moving your eyes, slowly pull your attention back from it into yourself until the object is only faintly there.",
     "तीस सेकंड किसी वस्तु को देखिए। फिर आँखें हिलाए बिना, ध्यान को उससे धीरे-धीरे अपने भीतर खींचिए, जब तक वस्तु बस धुँधली-सी रह जाए।"]);

  S(98, "devotion",
    ["The mind of devotion", "भक्ति का मन"],
    ["In a person who has become detached through an overflow of devotion, a certain understanding is born. That understanding is the very energy of Śiva. Dwell in it always, the verse says, and you are Śiva.",
     "जो व्यक्ति भक्ति के उमड़ने से विरक्त हो गया है, उसमें एक खास समझ जन्म लेती है। वही समझ शंकर की अपनी शक्ति है। श्लोक कहता है कि उसी में सदा रहिए, तो आप शिव हैं।"],
    ["Bring to mind what you love most deeply, a form of the divine or anything you revere. Let the love swell for two minutes and rest in the feeling itself.",
     "जिससे आपको सबसे गहरा प्रेम है उसे मन में लाइए, ईश्वर का कोई रूप या जो भी आपके लिए पूज्य हो। दो मिनट प्रेम को उमड़ने दीजिए और उस भाव में ही ठहरिए।"],
    { easy: 1 });

  S(99, "void",
    ["One thing seen, the rest empty", "एक चीज़ दिखी, बाकी सब शून्य"],
    ["While one object is being perceived, there is an emptiness with regard to all the others. Meditate on that emptiness itself. Then, even with the object known, one grows calm.",
     "जब एक वस्तु जानी जा रही होती है, तब बाकी सब वस्तुओं के प्रति एक शून्यता होती है। उसी शून्यता का ध्यान कीजिए। तब वस्तु के जाने जाने पर भी साधक शांत हो जाता है।"],
    ["Look at one object. Notice how everything else has dropped out of mind. For two minutes turn your attention to that dropped-out emptiness around the object.",
     "एक वस्तु को देखिए। देखिए कि बाकी सब कुछ मन से कैसे हट गया है। दो मिनट ध्यान को वस्तु के चारों ओर की उस हटी हुई शून्यता की ओर मोड़िए।"],
    { chk: ["This verse is terse and is read in more than one way.", "यह श्लोक बहुत संक्षिप्त है और इसे एक से अधिक तरह से पढ़ा जाता है।"] });

  S(100, "view",
    ["Beyond pure and impure", "शुद्ध और अशुद्ध के पार"],
    ["What people of little understanding call purity does not count as purity in Śiva’s way of seeing. In truth there is neither pure nor impure. Free of that sorting, the verse says, one is at ease.",
     "कम समझ वाले जिसे शुद्धि कहते हैं, वह शिव की दृष्टि में शुद्धि नहीं ठहरती। वास्तव में न कुछ शुद्ध है न अशुद्ध। श्लोक कहता है कि इस छँटाई से मुक्त होकर साधक सुखी होता है।"],
    ["Notice one thing today that you label ‘dirty’ or ‘low’, and one you label ‘pure’. For a minute look at each without the label.",
     "आज एक ऐसी चीज़ देखिए जिसे आप ‘गंदी’ या ‘नीची’ कहते हैं, और एक जिसे ‘पवित्र’। एक-एक मिनट दोनों को बिना ठप्पे के देखिए।"],
    { chk: ["Our e-text and some editions differ here by a single letter that reverses the sense of the second quarter-verse. The overall point (neither pure nor impure) is the same.", "हमारे ई-पाठ और कुछ संस्करणों में यहाँ एक अक्षर का फ़र्क है जो दूसरे चरण का अर्थ उलट देता है। कुल बात (न शुद्ध, न अशुद्ध) वही रहती है।"] });

  S(101, "view",
    ["Bhairava in the ordinary", "साधारण में भैरव"],
    ["The reality called Bhairava is everywhere and is within reach even of ordinary people. Nothing exists apart from it. Knowing this, the verse says, is the state in which there are not two.",
     "भैरव नाम की सत्ता हर जगह है और साधारण लोगों की भी पहुँच में है। उससे अलग कुछ नहीं है। श्लोक कहता है कि यह जानना ही अद्वय स्थिति है।"],
    ["Choose the most ordinary thing near you: a slipper, a switch, a stain on the wall. For two minutes look at it as lacking nothing.",
     "अपने पास की सबसे साधारण चीज़ चुनिए: चप्पल, स्विच, दीवार का दाग़। दो मिनट उसे ऐसे देखिए कि उसमें कोई कमी नहीं।"],
    { easy: 1 });

  S(102, "life",
    ["The same to friend and foe", "शत्रु और मित्र में सम"],
    ["Be the same toward enemy and friend, and the same in honour and in insult. Knowing that the absolute is equally full everywhere, the verse says, one is happy.",
     "शत्रु और मित्र के प्रति एक-से रहिए, और मान-अपमान में भी एक-से। श्लोक कहता है कि ब्रह्म सब जगह बराबर पूर्ण है, यह जानकर साधक सुखी होता है।"],
    ["Bring to mind someone who praised you and someone who put you down. Hold both for a minute and wish each of them well, once, sincerely.",
     "किसी ऐसे को याद कीजिए जिसने आपकी तारीफ़ की और किसी ऐसे को जिसने नीचा दिखाया। एक मिनट दोनों को मन में रखिए और दोनों का एक बार सच्चे मन से भला चाहिए।"],
    { easy: 1 });

  S(103, "gap",
    ["Neither hating nor clinging", "न द्वेष, न राग"],
    ["Do not feed hatred toward anything, and do not feed attachment toward anything. Free of both, the verse says, the absolute glides forward in the middle.",
     "किसी के प्रति द्वेष मत पालिए, और किसी के प्रति राग भी मत पालिए। श्लोक कहता है कि दोनों से मुक्त होने पर बीच में ब्रह्म आगे सरक आता है।"],
    ["Think of something you strongly dislike, then something you crave. Feel the push and the pull in the body. Then rest for two minutes where there is neither.",
     "किसी ऐसी चीज़ को सोचिए जो आपको बहुत नापसंद है, फिर किसी ऐसी को जिसकी तलब है। शरीर में धक्का और खिंचाव महसूस कीजिए। फिर दो मिनट वहाँ ठहरिए जहाँ दोनों नहीं हैं।"]);

  S(104, "void",
    ["What cannot be known", "जो जाना नहीं जा सकता"],
    ["Whatever cannot be known, cannot be grasped, is empty, and reaches even into non-being: contemplate all of that as Bhairava. At the end of it, the verse says, awakening is born.",
     "जो जाना नहीं जा सकता, पकड़ा नहीं जा सकता, शून्य है, और अभाव तक पहुँचता है: उस सबको भैरव मानकर भावना कीजिए। श्लोक कहता है कि उसके अंत में बोध जन्म लेता है।"],
    ["Sit for two minutes facing what you cannot know: what comes before a thought, what lies behind your eyes. Do not fill it in.",
     "दो मिनट उसके सामने बैठिए जो आप जान नहीं सकते: विचार से पहले क्या है, आँखों के पीछे क्या है। उसे भरिए मत।"],
    { w: "void" });

  S(105, "void",
    ["Outer space, then beyond space", "बाहरी आकाश, फिर आकाश के पार"],
    ["Put the mind in outer space, which is lasting, leans on nothing, is empty, spreads everywhere and cannot be measured. From there, the verse says, one enters what is not even space.",
     "मन को बाहरी आकाश में रखिए, जो नित्य है, किसी पर टिका नहीं, शून्य है, सब जगह फैला है और नापा नहीं जा सकता। श्लोक कहता है कि वहाँ से साधक उसमें प्रवेश करता है जो आकाश भी नहीं है।"],
    ["Under an open sky or with eyes closed, let your attention spread into space for two minutes. Then notice the awareness in which even space appears.",
     "खुले आसमान के नीचे या आँखें बंद करके, दो मिनट ध्यान को आकाश में फैलने दीजिए। फिर उस बोध को देखिए जिसमें आकाश भी प्रकट होता है।"]);

  S(106, "mind",
    ["Leave it the moment you land", "जहाँ उतरे, वहीं से छोड़ दो"],
    ["Wherever the mind goes, at that very moment let it leave that thing, using the mind itself, and give it no place to settle. Then, the verse says, one becomes waveless.",
     "मन जहाँ भी जाए, उसी क्षण, उसी मन से, उसे वह चीज़ छोड़ने दीजिए, और टिकने की कोई जगह मत दीजिए। श्लोक कहता है कि तब साधक निस्तरंग हो जाता है।"],
    ["For two minutes, each time you notice the mind has landed on something, release it at once and do not pick anything else.",
     "दो मिनट, हर बार जब दिखे कि मन किसी चीज़ पर उतर गया है, तुरंत छोड़ दीजिए और कुछ और मत उठाइए।"],
    { easy: 1 });

  S(107, "sound",
    ["The name Bhairava", "भैरव नाम"],
    ["The verse unpacks the word Bhairava by its sounds: the one who makes everything resound, who gives everything, who pervades the whole. By sounding the word Bhairava continually, it says, one becomes Śiva.",
     "श्लोक भैरव शब्द को उसकी ध्वनियों से खोलता है: जो सबको गुँजाता है, सब कुछ देता है, सबमें व्याप्त है। श्लोक कहता है कि भैरव शब्द के निरंतर उच्चारण से साधक शिव हो जाता है।"],
    ["Repeat ‘Bhairava’ softly or silently for two minutes, slowly enough to feel each syllable and the pause after it.",
     "दो मिनट ‘भैरव’ को धीमे स्वर में या मन ही मन दोहराइए, इतना धीरे कि हर अक्षर और उसके बाद का ठहराव महसूस हो।"],
    { chk: ["The first quarter-verse is a traditional sound-etymology whose wording varies between editions. We have paraphrased it loosely.", "पहला चरण पारंपरिक निरुक्ति है, जिसके शब्द संस्करणों में अलग हैं। हमने इसे ढीले रूप में कहा है।"] });

  S(108, "mind",
    ["At the moment of ‘I’ and ‘mine’", "‘मैं’ और ‘मेरा’ के क्षण में"],
    ["Whenever one asserts ‘I am’, ‘this is mine’ and the like, the mind can be led, through that very assertion, to what has no support. Urged on by meditating on that, the verse says, one becomes peaceful.",
     "जब भी ‘मैं हूँ’, ‘यह मेरा है’ आदि का दावा होता है, तो उसी दावे के सहारे मन को निराधार की ओर ले जाया जा सकता है। श्लोक कहता है कि उसके ध्यान की प्रेरणा से साधक शांत हो जाता है।"],
    ["Each time you catch yourself saying ‘I’ or ‘mine’ in the next hour, pause for one breath and look for what the word points to.",
     "अगले एक घंटे में जब भी आप खुद को ‘मैं’ या ‘मेरा’ कहते पकड़ें, एक साँस रुकिए और देखिए कि यह शब्द किसकी ओर इशारा करता है।"]);

  S(109, "devotion",
    ["Five words", "पाँच शब्द"],
    ["‘Eternal, all-reaching, resting on nothing, all-pervading, lord of all that is.’ Meditating on these words moment by moment, the verse says, one comes to fulfil their meaning.",
     "‘नित्य, विभु, निराधार, व्यापक, सबका स्वामी।’ श्लोक कहता है कि इन शब्दों का पल-पल ध्यान करने से साधक इनके अर्थ को साकार कर लेता है।"],
    ["Take one of the words, for example ‘nirādhāra’, resting on nothing. Repeat it slowly for two minutes and feel what in you it describes.",
     "इनमें से एक शब्द लीजिए, जैसे ‘निराधार’। दो मिनट उसे धीरे-धीरे दोहराइए और महसूस कीजिए कि आपके भीतर यह किसका वर्णन है।"]);

  S(110, "view",
    ["What is real in a magic show?", "जादू के खेल में असली क्या है?"],
    ["All of this stands here without substance, like a conjuror’s show. And what is real in a conjuror’s show? Through firmness in this question, the verse says, one comes to peace.",
     "यह सब बिना सार के खड़ा है, जादूगर के खेल जैसा। और जादू के खेल में असली क्या होता है? श्लोक कहता है कि इस प्रश्न में दृढ़ता से साधक शांति को पहुँचता है।"],
    ["Pick one worry. For two minutes ask of it: what here is solid, right now, apart from thoughts and sensations?",
     "एक चिंता चुनिए। दो मिनट उससे पूछिए: अभी, विचारों और संवेदनाओं के अलावा, इसमें ठोस क्या है?"],
    { w: "void" });

  S(111, "view",
    ["The Self that does not change", "जो आत्मा बदलती नहीं"],
    ["In a Self that never changes, where is knowing, and where is doing? Outer things depend on being known. So, the verse concludes, this world is empty.",
     "जो आत्मा कभी बदलती नहीं, उसमें जानना कहाँ, और करना कहाँ? बाहर की चीज़ें जाने जाने पर निर्भर हैं। इसलिए, श्लोक का निष्कर्ष है, यह जगत शून्य है।"],
    ["Recall yourself at age ten and now. Body, thoughts and tastes have all changed. For two minutes rest as what has not changed.",
     "खुद को दस साल की उम्र में और अब याद कीजिए। शरीर, विचार, पसंद सब बदल गए हैं। दो मिनट उसमें ठहरिए जो नहीं बदला।"],
    { w: "void" });

  S(112, "view",
    ["Neither bound nor free", "न बंधन, न मोक्ष"],
    ["‘For me there is no bondage and no liberation.’ These, the verse says, are bogeymen for those who are afraid. All this is a reflection in the mind, like the sun in water.",
     "‘मेरे लिए न बंधन है, न मोक्ष।’ श्लोक कहता है कि ये डरे हुए लोगों के लिए हौवे हैं। यह सब बुद्धि में एक प्रतिबिंब है, जैसे पानी में सूरज।"],
    ["Sit for two minutes without trying to get anywhere, not even to peace. Let this be a sitting in which nothing needs fixing.",
     "दो मिनट कहीं पहुँचने की कोशिश किए बिना बैठिए, शांति तक भी नहीं। इसे ऐसी बैठक होने दीजिए जिसमें कुछ ठीक करने की ज़रूरत नहीं।"]);
})();

/* ---- Sanskrit text: generated, do not hand-edit ----
   Source: GRETIL e-text 'Vijnanabhairava', encoded by Dott. Marino Faliero, July 1998
   http://gretil.sub.uni-goettingen.de/gretil/1_sanskr/6_sastra/3_phil/saiva/vijnbhau.htm
   IAST is the GRETIL text with three encoding artifacts repaired ('.ṅd'->'ṇḍ', '.ṅth'->'ṇṭh', '=B9'->avagraha).
   Devanagari is machine-transliterated from that IAST. Verse numbers are GRETIL's (1-162). Not proofread against a printed edition. */
var VBT_SANSKRIT = {"1":{"iast":["śrutaṃ deva mayā sarvaṃ rudrayāmalasambhavam |","trikabhedam aśeṣeṇa sārāt sāravibhāgaśaḥ || 1 ||"],"deva":["श्रुतं देव मया सर्वं रुद्रयामलसम्भवम् ।","त्रिकभेदमशेषेण सारात्सारविभागशः ॥ १ ॥"]},"2":{"iast":["adyāpi na nivṛtto me saṃśayaḥ parameśvara |","kiṃ rūpaṃ tattvato deva śabdarāśikalāmayam || 2 ||"],"deva":["अद्यापि न निवृत्तो मे संशयः परमेश्वर ।","किं रूपं तत्त्वतो देव शब्दराशिकलामयम् ॥ २ ॥"]},"3":{"iast":["kiṃ vā navātmabhedena bhairave bhairavākṛtau |","triśirobhedabhinnaṃ vā kiṃ vā śaktitrayātmakam || 3 ||"],"deva":["किं वा नवात्मभेदेन भैरवे भैरवाकृतौ ।","त्रिशिरोभेदभिन्नं वा किं वा शक्तित्रयात्मकम् ॥ ३ ॥"]},"4":{"iast":["nādabindumayaṃ vāpi kiṃ candrārdhanirodhikāḥ |","cakrārūḍham anackaṃ vā kiṃ vā śaktisvarūpakam || 4 ||"],"deva":["नादबिन्दुमयं वापि किं चन्द्रार्धनिरोधिकाः ।","चक्रारूढमनच्कं वा किं वा शक्तिस्वरूपकम् ॥ ४ ॥"]},"5":{"iast":["parāparāyāḥ sakalam aparāyāś ca vā punaḥ |","parāyā yadi tadvat syāt paratvaṃ tad virudhyate || 5 ||"],"deva":["परापरायाः सकलमपरायाश्च वा पुनः ।","पराया यदि तद्वत्स्यात्परत्वं तद्विरुध्यते ॥ ५ ॥"]},"6":{"iast":["na hi varṇavibhedena dehabhedena vā bhavet |","paratvaṃ niṣkalatvena sakalatve na tad bhavet || 6 ||"],"deva":["न हि वर्णविभेदेन देहभेदेन वा भवेत् ।","परत्वं निष्कलत्वेन सकलत्वे न तद्भवेत् ॥ ६ ॥"]},"7":{"iast":["prasādaṃ kuru me nātha niḥśeṣaṃ chinddhi saṃśayam |","sādhu sādhu tvayā pṛṣṭaṃ tantrasāram idam priye || 7 ||"],"deva":["प्रसादं कुरु मे नाथ निःशेषं छिन्द्धि संशयम् ।","साधु साधु त्वया पृष्टं तन्त्रसारमिदम् प्रिये ॥ ७ ॥"]},"8":{"iast":["gūhanīyatamam bhadre tathāpi kathayāmi te |","yatkiṃcit sakalaṃ rūpaṃ bhairavasya prakīrtitam || 8 ||"],"deva":["गूहनीयतमम् भद्रे तथापि कथयामि ते ।","यत्किंचित्सकलं रूपं भैरवस्य प्रकीर्तितम् ॥ ८ ॥"]},"9":{"iast":["tad asāratayā devi vijñeyaṃ śakrajālavat |","māyāsvapnopamaṃ caiva gandharvanagarabhramam || 9 ||"],"deva":["तदसारतया देवि विज्ञेयं शक्रजालवत् ।","मायास्वप्नोपमं चैव गन्धर्वनगरभ्रमम् ॥ ९ ॥"]},"10":{"iast":["dhyānārtham bhrāntabuddhīnāṃ kriyāḍambaravartinām |","kevalaṃ varṇitam puṃsāṃ vikalpanihatātmanām || 10 ||"],"deva":["ध्यानार्थम् भ्रान्तबुद्धीनां क्रियाडम्बरवर्तिनाम् ।","केवलं वर्णितम् पुंसां विकल्पनिहतात्मनाम् ॥ १० ॥"]},"11":{"iast":["tattvato na navātmāsau śabdarāśir na bhairavaḥ |","na cāsau triśirā devo na ca śaktitrayātmakaḥ || 11 ||"],"deva":["तत्त्वतो न नवात्मासौ शब्दराशिर्न भैरवः ।","न चासौ त्रिशिरा देवो न च शक्तित्रयात्मकः ॥ ११ ॥"]},"12":{"iast":["nādabindumayo vāpi na candrārdhanirodhikāḥ |","na cakrakramasambhinno na ca śaktisvarūpakaḥ || 12 ||"],"deva":["नादबिन्दुमयो वापि न चन्द्रार्धनिरोधिकाः ।","न चक्रक्रमसम्भिन्नो न च शक्तिस्वरूपकः ॥ १२ ॥"]},"13":{"iast":["aprabuddhamatīnāṃ hi etā bālavibhīṣikāḥ |","mātṛmodakavat sarvaṃ pravṛttyarthaṃ udāhṛtam || 13 ||"],"deva":["अप्रबुद्धमतीनां हि एता बालविभीषिकाः ।","मातृमोदकवत्सर्वं प्रवृत्त्यर्थं उदाहृतम् ॥ १३ ॥"]},"14":{"iast":["dikkālakalanonmuktā deśoddeśāviśeṣiṇī |","vyapadeṣṭum aśakyāsāv akathyā paramārthataḥ || 14 ||"],"deva":["दिक्कालकलनोन्मुक्ता देशोद्देशाविशेषिणी ।","व्यपदेष्टुमशक्यासावकथ्या परमार्थतः ॥ १४ ॥"]},"15":{"iast":["antaḥsvānubhavānandā vikalponmuktagocarā |","yāvasthā bharitākārā bhairavī bhairavātmanaḥ || 15 ||"],"deva":["अन्तःस्वानुभवानन्दा विकल्पोन्मुक्तगोचरा ।","यावस्था भरिताकारा भैरवी भैरवात्मनः ॥ १५ ॥"]},"16":{"iast":["tad vapus tattvato jñeyaṃ vimalaṃ viśvapūraṇam |","evaṃvidhe pare tattve kaḥ pūjyaḥ kaś ca tṛpyati || 16 ||"],"deva":["तद्वपुस्तत्त्वतो ज्ञेयं विमलं विश्वपूरणम् ।","एवंविधे परे तत्त्वे कः पूज्यः कश्च तृप्यति ॥ १६ ॥"]},"17":{"iast":["evaṃvidhā bhairavasya yāvasthā parigīyate |","sā parā pararūpeṇa parā devī prakīrtitā || 17 ||"],"deva":["एवंविधा भैरवस्य यावस्था परिगीयते ।","सा परा पररूपेण परा देवी प्रकीर्तिता ॥ १७ ॥"]},"18":{"iast":["śaktiśaktimator yadvad abhedaḥ sarvadā sthitaḥ |","atas taddharmadharmitvāt parā śaktiḥ parātmanaḥ || 18 ||"],"deva":["शक्तिशक्तिमतोर्यद्वदभेदः सर्वदा स्थितः ।","अतस्तद्धर्मधर्मित्वात्परा शक्तिः परात्मनः ॥ १८ ॥"]},"19":{"iast":["na vahner dāhikā śaktir vyatiriktā vibhāvyate |","kevalaṃ jñānasattāyām prārambho 'yam praveśane || 19 ||"],"deva":["न वह्नेर्दाहिका शक्तिर्व्यतिरिक्ता विभाव्यते ।","केवलं ज्ञानसत्तायाम् प्रारम्भोऽयम् प्रवेशने ॥ १९ ॥"]},"20":{"iast":["śaktyavasthāpraviṣṭasya nirvibhāgena bhāvanā |","tadāsau śivarūpī syāt śaivī mukham ihocyate || 20 ||"],"deva":["शक्त्यवस्थाप्रविष्टस्य निर्विभागेन भावना ।","तदासौ शिवरूपी स्यात्शैवी मुखमिहोच्यते ॥ २० ॥"]},"21":{"iast":["yathālokena dīpasya kiraṇair bhāskarasya ca |","jñāyate digvibhāgādi tadvac chaktyā śivaḥ priye || 21 ||"],"deva":["यथालोकेन दीपस्य किरणैर्भास्करस्य च ।","ज्ञायते दिग्विभागादि तद्वच्छक्त्या शिवः प्रिये ॥ २१ ॥"]},"22":{"iast":["devadeva triśūlāṅka kapālakṛtabhūṣaṇa |","digdeśakālaśūnyā ca vyapadeśavivarjitā || 22 ||"],"deva":["देवदेव त्रिशूलाङ्क कपालकृतभूषण ।","दिग्देशकालशून्या च व्यपदेशविवर्जिता ॥ २२ ॥"]},"23":{"iast":["yāvasthā bharitākārā bhairavasyopalabhyate |","kair upāyair mukhaṃ tasya parā devi katham bhavet |","yathā samyag ahaṃ vedmi tathā me brūhi bhairava || 23 ||"],"deva":["यावस्था भरिताकारा भैरवस्योपलभ्यते ।","कैरुपायैर्मुखं तस्य परा देवि कथम् भवेत् ।","यथा सम्यगहं वेद्मि तथा मे ब्रूहि भैरव ॥ २३ ॥"]},"24":{"iast":["ūrdhve prāṇo hy adho jīvo visargātmā paroccaret |","utpattidvitayasthāne bharaṇād bharitā sthitiḥ || 24 ||"],"deva":["ऊर्ध्वे प्राणो ह्यधो जीवो विसर्गात्मा परोच्चरेत् ।","उत्पत्तिद्वितयस्थाने भरणाद्भरिता स्थितिः ॥ २४ ॥"]},"25":{"iast":["maruto 'ntar bahir vāpi viyadyugmānivartanāt |","bhairavyā bhairavasyettham bhairavi vyajyate vapuḥ || 25 ||"],"deva":["मरुतोऽन्तर्बहिर्वापि वियद्युग्मानिवर्तनात् ।","भैरव्या भैरवस्येत्थम् भैरवि व्यज्यते वपुः ॥ २५ ॥"]},"26":{"iast":["na vrajen na viśec chaktir marudrūpā vikāsite |","nirvikalpatayā madhye tayā bhairavarūpatā || 26 ||"],"deva":["न व्रजेन्न विशेच्छक्तिर्मरुद्रूपा विकासिते ।","निर्विकल्पतया मध्ये तया भैरवरूपता ॥ २६ ॥"]},"27":{"iast":["kumbhitā recitā vāpi pūritā vā yadā bhavet |","tadante śāntanāmāsau śaktyā śāntaḥ prakāśate || 27 ||"],"deva":["कुम्भिता रेचिता वापि पूरिता वा यदा भवेत् ।","तदन्ते शान्तनामासौ शक्त्या शान्तः प्रकाशते ॥ २७ ॥"]},"28":{"iast":["āmūlāt kiraṇābhāsāṃ sūkṣmāt sūkṣmatarātmikam |","cintayet tāṃ dviṣaṭkānte śāmyantīm bhairavodayaḥ || 28 ||"],"deva":["आमूलात्किरणाभासां सूक्ष्मात्सूक्ष्मतरात्मिकम् ।","चिन्तयेत्तां द्विषट्कान्ते शाम्यन्तीम् भैरवोदयः ॥ २८ ॥"]},"29":{"iast":["udgacchantīṃ taḍitrūpām praticakraṃ kramāt kramam |","ūrdhvaṃ muṣṭitrayaṃ yāvat tāvad ante mahodayaḥ || 29 ||"],"deva":["उद्गच्छन्तीं तडित्रूपाम् प्रतिचक्रं क्रमात्क्रमम् ।","ऊर्ध्वं मुष्टित्रयं यावत्तावदन्ते महोदयः ॥ २९ ॥"]},"30":{"iast":["kramadvādaśakaṃ samyag dvādaśākṣarabheditam |","sthūlasūkṣmaparasthityā muktvā muktvāntataḥ śivaḥ || 30 ||"],"deva":["क्रमद्वादशकं सम्यग्द्वादशाक्षरभेदितम् ।","स्थूलसूक्ष्मपरस्थित्या मुक्त्वा मुक्त्वान्ततः शिवः ॥ ३० ॥"]},"31":{"iast":["tayāpūryāśu mūrdhāntaṃ bhaṅktvā bhrūkṣepasetunā |","nirvikalpaṃ manaḥ kṛtvā sarvordhve sarvagodgamaḥ || 31 ||"],"deva":["तयापूर्याशु मूर्धान्तं भङ्क्त्वा भ्रूक्षेपसेतुना ।","निर्विकल्पं मनः कृत्वा सर्वोर्ध्वे सर्वगोद्गमः ॥ ३१ ॥"]},"32":{"iast":["śikhipakṣaiś citrarūpair maṇḍalaiḥ śūnyapañcakam |","dhyāyato 'nuttare śūnye praveśo hṛdaye bhavet || 32 ||"],"deva":["शिखिपक्षैश्चित्ररूपैर्मण्डलैः शून्यपञ्चकम् ।","ध्यायतोऽनुत्तरे शून्ये प्रवेशो हृदये भवेत् ॥ ३२ ॥"]},"33":{"iast":["īdṛśena krameṇaiva yatra kutrāpi cintanā |","śūnye kuḍye pare pātre svayaṃ līnā varapradā || 33 ||"],"deva":["ईदृशेन क्रमेणैव यत्र कुत्रापि चिन्तना ।","शून्ये कुड्ये परे पात्रे स्वयं लीना वरप्रदा ॥ ३३ ॥"]},"34":{"iast":["kapālāntar mano nyasya tiṣṭhan mīlitalocanaḥ |","krameṇa manaso dārḍhyāl lakṣayel lakṣyam uttamam || 34 ||"],"deva":["कपालान्तर्मनो न्यस्य तिष्ठन्मीलितलोचनः ।","क्रमेण मनसो दार्ढ्याल्लक्षयेल्लक्ष्यमुत्तमम् ॥ ३४ ॥"]},"35":{"iast":["madhyanāḍī madhyasaṃsthā bisasūtrābharūpayā |","dhyātāntarvyomayā devyā tayā devaḥ prakāśate || 35 ||"],"deva":["मध्यनाडी मध्यसंस्था बिससूत्राभरूपया ।","ध्यातान्तर्व्योमया देव्या तया देवः प्रकाशते ॥ ३५ ॥"]},"36":{"iast":["kararuddhadṛgastreṇa bhrūbhedād dvārarodhanāt |","dṛṣṭe bindau kramāl līne tanmadhye paramā sthitiḥ || 36 ||"],"deva":["कररुद्धदृगस्त्रेण भ्रूभेदाद्द्वाररोधनात् ।","दृष्टे बिन्दौ क्रमाल्लीने तन्मध्ये परमा स्थितिः ॥ ३६ ॥"]},"37":{"iast":["dhāmāntaḥkṣobhasambhūtasūkṣmāgnitilakākṛtim |","binduṃ śikhānte hṛdaye layānte dhyāyato layaḥ || 37 ||"],"deva":["धामान्तःक्षोभसम्भूतसूक्ष्माग्नितिलकाकृतिम् ।","बिन्दुं शिखान्ते हृदये लयान्ते ध्यायतो लयः ॥ ३७ ॥"]},"38":{"iast":["anāhate pātrakarṇe 'bhagnaśabde sariddrute |","śabdabrahmaṇi niṣṇātaḥ param brahmādhigacchati || 38 ||"],"deva":["अनाहते पात्रकर्णेऽभग्नशब्दे सरिद्द्रुते ।","शब्दब्रह्मणि निष्णातः परम् ब्रह्माधिगच्छति ॥ ३८ ॥"]},"39":{"iast":["praṇavādisamuccārāt plutānte śūnyabhāvanāt |","śūnyayā parayā śaktyā śūnyatām eti bhairavi || 39 ||"],"deva":["प्रणवादिसमुच्चारात्प्लुतान्ते शून्यभावनात् ।","शून्यया परया शक्त्या शून्यतामेति भैरवि ॥ ३९ ॥"]},"40":{"iast":["yasya kasyāpi varṇasya pūrvāntāv anubhāvayet |","śūnyayā śūnyabhūto 'sau śūnyākāraḥ pumān bhavet || 40 ||"],"deva":["यस्य कस्यापि वर्णस्य पूर्वान्तावनुभावयेत् ।","शून्यया शून्यभूतोऽसौ शून्याकारः पुमान्भवेत् ॥ ४० ॥"]},"41":{"iast":["tantryādivādyaśabdeṣu dīrgheṣu kramasaṃsthiteḥ |","ananyacetāḥ pratyante paravyomavapur bhavet || 41 ||"],"deva":["तन्त्र्यादिवाद्यशब्देषु दीर्घेषु क्रमसंस्थितेः ।","अनन्यचेताः प्रत्यन्ते परव्योमवपुर्भवेत् ॥ ४१ ॥"]},"42":{"iast":["piṇḍamantrasya sarvasya sthūlavarṇakrameṇa tu |","ardhendubindunādāntaḥ śūnyoccārād bhavec chivaḥ || 42 ||"],"deva":["पिण्डमन्त्रस्य सर्वस्य स्थूलवर्णक्रमेण तु ।","अर्धेन्दुबिन्दुनादान्तः शून्योच्चाराद्भवेच्छिवः ॥ ४२ ॥"]},"43":{"iast":["nijadehe sarvadikkaṃ yugapad bhāvayed viyat |","nirvikalpamanās tasya viyat sarvam pravartate || 43 ||"],"deva":["निजदेहे सर्वदिक्कं युगपद्भावयेद्वियत् ।","निर्विकल्पमनास्तस्य वियत्सर्वम् प्रवर्तते ॥ ४३ ॥"]},"44":{"iast":["pṛṣṭhaśūnyaṃ mūlaśūnyaṃ yugapad bhāvayec ca yaḥ |","śarīranirapekṣiṇyā śaktyā śūnyamanā bhavet || 44 ||"],"deva":["पृष्ठशून्यं मूलशून्यं युगपद्भावयेच्च यः ।","शरीरनिरपेक्षिण्या शक्त्या शून्यमना भवेत् ॥ ४४ ॥"]},"45":{"iast":["pṛṣṭhaśūnyaṃ mūlaśūnyaṃ hṛcchūnyam bhāvayet sthiram |","yugapan nirvikalpatvān nirvikalpodayas tataḥ || 45 ||"],"deva":["पृष्ठशून्यं मूलशून्यं हृच्छून्यम् भावयेत्स्थिरम् ।","युगपन्निर्विकल्पत्वान्निर्विकल्पोदयस्ततः ॥ ४५ ॥"]},"46":{"iast":["tanūdeśe śūnyataiva kṣaṇamātraṃ vibhāvayet |","nirvikalpaṃ nirvikalpo nirvikalpasvarūpabhāk || 46 ||"],"deva":["तनूदेशे शून्यतैव क्षणमात्रं विभावयेत् ।","निर्विकल्पं निर्विकल्पो निर्विकल्पस्वरूपभाक् ॥ ४६ ॥"]},"47":{"iast":["sarvaṃ dehagataṃ dravyaṃ viyadvyāptaṃ mṛgekṣaṇe |","vibhāvayet tatas tasya bhāvanā sā sthirā bhavet || 47 ||"],"deva":["सर्वं देहगतं द्रव्यं वियद्व्याप्तं मृगेक्षणे ।","विभावयेत्ततस्तस्य भावना सा स्थिरा भवेत् ॥ ४७ ॥"]},"48":{"iast":["dehāntare tvagvibhāgam bhittibhūtaṃ vicintayet |","na kiṃcid antare tasya dhyāyann adhyeyabhāg bhavet || 48 ||"],"deva":["देहान्तरे त्वग्विभागम् भित्तिभूतं विचिन्तयेत् ।","न किंचिदन्तरे तस्य ध्यायन्नध्येयभाग्भवेत् ॥ ४८ ॥"]},"49":{"iast":["hṛdyākāśe nilīnākṣaḥ padmasampuṭamadhyagaḥ |","ananyacetāḥ subhage paraṃ saubhāgyam āpnuyāt || 49 ||"],"deva":["हृद्याकाशे निलीनाक्षः पद्मसम्पुटमध्यगः ।","अनन्यचेताः सुभगे परं सौभाग्यमाप्नुयात् ॥ ४९ ॥"]},"50":{"iast":["sarvataḥ svaśarīrasya dvādaśānte manolayāt |","dṛḍhabuddher dṛḍhībhūtaṃ tattvalakṣyam pravartate || 50 ||"],"deva":["सर्वतः स्वशरीरस्य द्वादशान्ते मनोलयात् ।","दृढबुद्धेर्दृढीभूतं तत्त्वलक्ष्यम् प्रवर्तते ॥ ५० ॥"]},"51":{"iast":["yathā tathā yatra tatra dvādaśānte manaḥ kṣipet |","pratikṣaṇaṃ kṣīṇavṛtter vailakṣaṇyaṃ dinair bhavet || 51 ||"],"deva":["यथा तथा यत्र तत्र द्वादशान्ते मनः क्षिपेत् ।","प्रतिक्षणं क्षीणवृत्तेर्वैलक्षण्यं दिनैर्भवेत् ॥ ५१ ॥"]},"52":{"iast":["kālāgninā kālapadād utthitena svakam puram |","pluṣṭam vicintayed ante śāntābhāsas tadā bhavet || 52 ||"],"deva":["कालाग्निना कालपदादुत्थितेन स्वकम् पुरम् ।","प्लुष्टम् विचिन्तयेदन्ते शान्ताभासस्तदा भवेत् ॥ ५२ ॥"]},"53":{"iast":["evam eva jagat sarvaṃ dagdhaṃ dhyātvā vikalpataḥ |","ananyacetasaḥ puṃsaḥ pumbhāvaḥ paramo bhavet || 53 ||"],"deva":["एवमेव जगत्सर्वं दग्धं ध्यात्वा विकल्पतः ।","अनन्यचेतसः पुंसः पुम्भावः परमो भवेत् ॥ ५३ ॥"]},"54":{"iast":["svadehe jagato vāpi sūkṣmasūkṣmatarāṇi ca |","tattvāni yāni nilayaṃ dhyātvānte vyajyate parā || 54 ||"],"deva":["स्वदेहे जगतो वापि सूक्ष्मसूक्ष्मतराणि च ।","तत्त्वानि यानि निलयं ध्यात्वान्ते व्यज्यते परा ॥ ५४ ॥"]},"55":{"iast":["pīnāṃ ca durbalāṃ śaktiṃ dhyātvā dvādaśagocare |","praviśya hṛdaye dhyāyan muktaḥ svātantryam āpnuyāt || 55 ||"],"deva":["पीनां च दुर्बलां शक्तिं ध्यात्वा द्वादशगोचरे ।","प्रविश्य हृदये ध्यायन्मुक्तः स्वातन्त्र्यमाप्नुयात् ॥ ५५ ॥"]},"56":{"iast":["bhuvanādhvādirūpeṇa cintayet kramaśo 'khilam |","sthūlasūkṣmaparasthityā yāvad ante manolayaḥ || 56 ||"],"deva":["भुवनाध्वादिरूपेण चिन्तयेत्क्रमशोऽखिलम् ।","स्थूलसूक्ष्मपरस्थित्या यावदन्ते मनोलयः ॥ ५६ ॥"]},"57":{"iast":["asya sarvasya viśvasya paryanteṣu samantataḥ |","adhvaprakriyayā tattvaṃ śaivaṃ dhyātvā mahodayaḥ || 57 ||"],"deva":["अस्य सर्वस्य विश्वस्य पर्यन्तेषु समन्ततः ।","अध्वप्रक्रियया तत्त्वं शैवं ध्यात्वा महोदयः ॥ ५७ ॥"]},"58":{"iast":["viśvam etan mahādevi śūnyabhūtaṃ vicintayet |","tatraiva ca mano līnaṃ tatas tallayabhājanam || 58 ||"],"deva":["विश्वमेतन्महादेवि शून्यभूतं विचिन्तयेत् ।","तत्रैव च मनो लीनं ततस्तल्लयभाजनम् ॥ ५८ ॥"]},"59":{"iast":["ghaṭādibhājane dṛṣṭim bhittīs tyaktvā vinikṣipet |","tallayaṃ tatkṣaṇād gatvā tallayāt tanmayo bhavet || 59 ||"],"deva":["घटादिभाजने दृष्टिम् भित्तीस्त्यक्त्वा विनिक्षिपेत् ।","तल्लयं तत्क्षणाद्गत्वा तल्लयात्तन्मयो भवेत् ॥ ५९ ॥"]},"60":{"iast":["nirvṛkṣagiribhittyādideśe dṛṣṭiṃ vinikṣipet |","vilīne mānase bhāve vṛttikṣīṇaḥ prajāyate || 60 ||"],"deva":["निर्वृक्षगिरिभित्त्यादिदेशे दृष्टिं विनिक्षिपेत् ।","विलीने मानसे भावे वृत्तिक्षीणः प्रजायते ॥ ६० ॥"]},"61":{"iast":["ubhayor bhāvayor jñāne dhyātvā madhyaṃ samāśrayet |","yugapac ca dvayaṃ tyaktvā madhye tattvam prakāśate || 61 ||"],"deva":["उभयोर्भावयोर्ज्ञाने ध्यात्वा मध्यं समाश्रयेत् ।","युगपच्च द्वयं त्यक्त्वा मध्ये तत्त्वम् प्रकाशते ॥ ६१ ॥"]},"62":{"iast":["bhāve tyakte niruddhā cin naiva bhāvāntaraṃ vrajet |","tadā tanmadhyabhāvena vikasatyati bhāvanā || 62 ||"],"deva":["भावे त्यक्ते निरुद्धा चिन्नैव भावान्तरं व्रजेत् ।","तदा तन्मध्यभावेन विकसत्यति भावना ॥ ६२ ॥"]},"63":{"iast":["sarvaṃ dehaṃ cinmayaṃ hi jagad vā paribhāvayet |","yugapan nirvikalpena manasā paramodayaḥ || 63 ||"],"deva":["सर्वं देहं चिन्मयं हि जगद्वा परिभावयेत् ।","युगपन्निर्विकल्पेन मनसा परमोदयः ॥ ६३ ॥"]},"64":{"iast":["vāyudvayasya saṃghaṭṭād antar vā bahir antataḥ |","yogī samatvavijñānasamudgamanabhājanam || 64 ||"],"deva":["वायुद्वयस्य संघट्टादन्तर्वा बहिरन्ततः ।","योगी समत्वविज्ञानसमुद्गमनभाजनम् ॥ ६४ ॥"]},"65":{"iast":["sarvaṃ jagat svadehaṃ vā svānandabharitaṃ smaret |","yugapat svāmṛtenaiva parānandamayo bhavet || 65 ||"],"deva":["सर्वं जगत्स्वदेहं वा स्वानन्दभरितं स्मरेत् ।","युगपत्स्वामृतेनैव परानन्दमयो भवेत् ॥ ६५ ॥"]},"66":{"iast":["kuhanena prayogeṇa sadya eva mṛgekṣaṇe |","samudeti mahānando yena tattvaṃ prakāśate || 66 ||"],"deva":["कुहनेन प्रयोगेण सद्य एव मृगेक्षणे ।","समुदेति महानन्दो येन तत्त्वं प्रकाशते ॥ ६६ ॥"]},"67":{"iast":["sarvasrotonibandhena prāṇaśaktyordhvayā śanaiḥ |","pipīlasparśavelāyām prathate paramaṃ sukham || 67 ||"],"deva":["सर्वस्रोतोनिबन्धेन प्राणशक्त्योर्ध्वया शनैः ।","पिपीलस्पर्शवेलायाम् प्रथते परमं सुखम् ॥ ६७ ॥"]},"68":{"iast":["vahner viṣasya madhye tu cittaṃ sukhamayaṃ kṣipet |","kevalaṃ vāyupūrṇaṃ vā smarānandena yujyate || 68 ||"],"deva":["वह्नेर्विषस्य मध्ये तु चित्तं सुखमयं क्षिपेत् ।","केवलं वायुपूर्णं वा स्मरानन्देन युज्यते ॥ ६८ ॥"]},"69":{"iast":["śaktisaṃgamasaṃkṣubdhaśaktyāveśāvasānikam |","yat sukham brahmatattvasya tat sukhaṃ svākyam ucyate || 69 ||"],"deva":["शक्तिसंगमसंक्षुब्धशक्त्यावेशावसानिकम् ।","यत्सुखम् ब्रह्मतत्त्वस्य तत्सुखं स्वाक्यमुच्यते ॥ ६९ ॥"]},"70":{"iast":["lehanāmanthanākoṭaiḥ strīsukhasya bharāt smṛteḥ |","śaktyabhāve 'pi deveśi bhaved ānandasamplavaḥ || 70 ||"],"deva":["लेहनामन्थनाकोटैः स्त्रीसुखस्य भरात्स्मृतेः ।","शक्त्यभावेऽपि देवेशि भवेदानन्दसम्प्लवः ॥ ७० ॥"]},"71":{"iast":["ānande mahati prāpte dṛṣṭe vā bāndhave cirāt |","ānandam udgataṃ dhyātvā tallayas tanmanā bhavet || 71 ||"],"deva":["आनन्दे महति प्राप्ते दृष्टे वा बान्धवे चिरात् ।","आनन्दमुद्गतं ध्यात्वा तल्लयस्तन्मना भवेत् ॥ ७१ ॥"]},"72":{"iast":["jagdhipānakṛtollāsarasānandavijṛmbhaṇāt |","bhāvayed bharitāvasthāṃ mahānandas tato bhavet || 72 ||"],"deva":["जग्धिपानकृतोल्लासरसानन्दविजृम्भणात् ।","भावयेद्भरितावस्थां महानन्दस्ततो भवेत् ॥ ७२ ॥"]},"73":{"iast":["gītādiviṣayāsvādāsamasaukhyaikatātmanaḥ |","yoginas tanmayatvena manorūḍhes tadātmatā || 73 ||"],"deva":["गीतादिविषयास्वादासमसौख्यैकतात्मनः ।","योगिनस्तन्मयत्वेन मनोरूढेस्तदात्मता ॥ ७३ ॥"]},"74":{"iast":["yatra yatra manas tuṣṭir manas tatraiva dhārayet |","tatra tatra parānandasvarūpaṃ sampravartate || 74 ||"],"deva":["यत्र यत्र मनस्तुष्टिर्मनस्तत्रैव धारयेत् ।","तत्र तत्र परानन्दस्वरूपं सम्प्रवर्तते ॥ ७४ ॥"]},"75":{"iast":["anāgatāyāṃ nidrāyām praṇaṣṭe bāhyagocare |","sāvasthā manasā gamyā parā devī prakāśate || 75 ||"],"deva":["अनागतायां निद्रायाम् प्रणष्टे बाह्यगोचरे ।","सावस्था मनसा गम्या परा देवी प्रकाशते ॥ ७५ ॥"]},"76":{"iast":["tejasā sūryadīpāder ākāśe śabalīkṛte |","dṛṣṭir niveśyā tatraiva svātmarūpam prakāśate || 76 ||"],"deva":["तेजसा सूर्यदीपादेराकाशे शबलीकृते ।","दृष्टिर्निवेश्या तत्रैव स्वात्मरूपम् प्रकाशते ॥ ७६ ॥"]},"77":{"iast":["karaṅkiṇyā krodhanayā bhairavyā lelihānayā |","khecaryā dṛṣṭikāle ca parāvāptiḥ prakāśate || 77 ||"],"deva":["करङ्किण्या क्रोधनया भैरव्या लेलिहानया ।","खेचर्या दृष्टिकाले च परावाप्तिः प्रकाशते ॥ ७७ ॥"]},"78":{"iast":["mṛdvāsane sphijaikena hastapādau nirāśrayam |","nidhāya tatprasaṅgena parā pūrṇā matir bhavet || 78 ||"],"deva":["मृद्वासने स्फिजैकेन हस्तपादौ निराश्रयम् ।","निधाय तत्प्रसङ्गेन परा पूर्णा मतिर्भवेत् ॥ ७८ ॥"]},"79":{"iast":["upaviśyāsane samyag bāhū kṛtvārdhakuñcitau |","kakṣavyomni manaḥ kurvan śamam āyāti tallayāt || 79 ||"],"deva":["उपविश्यासने सम्यग्बाहू कृत्वार्धकुञ्चितौ ।","कक्षव्योम्नि मनः कुर्वन्शममायाति तल्लयात् ॥ ७९ ॥"]},"80":{"iast":["sthūlarūpasya bhāvasya stabdhāṃ dṛṣṭiṃ nipātya ca |","acireṇa nirādhāraṃ manaḥ kṛtvā śivaṃ vrajet || 80 ||"],"deva":["स्थूलरूपस्य भावस्य स्तब्धां दृष्टिं निपात्य च ।","अचिरेण निराधारं मनः कृत्वा शिवं व्रजेत् ॥ ८० ॥"]},"81":{"iast":["madhyajihve sphāritāsye madhye nikṣipya cetanām |","hoccāraṃ manasā kurvaṃs tataḥ śānte pralīyate || 81 ||"],"deva":["मध्यजिह्वे स्फारितास्ये मध्ये निक्षिप्य चेतनाम् ।","होच्चारं मनसा कुर्वंस्ततः शान्ते प्रलीयते ॥ ८१ ॥"]},"82":{"iast":["āsane śayane sthitvā nirādhāraṃ vibhāvayan |","svadehaṃ manasi kṣīṇe kṣaṇāt kṣīṇāśayo bhavet || 82 ||"],"deva":["आसने शयने स्थित्वा निराधारं विभावयन् ।","स्वदेहं मनसि क्षीणे क्षणात्क्षीणाशयो भवेत् ॥ ८२ ॥"]},"83":{"iast":["calāsane sthitasyātha śanair vā dehacālanāt |","praśānte mānase bhāve devi divyaugham āpnuyāt || 83 ||"],"deva":["चलासने स्थितस्याथ शनैर्वा देहचालनात् ।","प्रशान्ते मानसे भावे देवि दिव्यौघमाप्नुयात् ॥ ८३ ॥"]},"84":{"iast":["ākāśaṃ vimalam paśyan kṛtvā dṛṣṭiṃ nirantarām |","stabdhātmā tatkṣaṇād devi bhairavaṃ vapur āpnuyāt || 84 ||"],"deva":["आकाशं विमलम् पश्यन्कृत्वा दृष्टिं निरन्तराम् ।","स्तब्धात्मा तत्क्षणाद्देवि भैरवं वपुराप्नुयात् ॥ ८४ ॥"]},"85":{"iast":["līnaṃ mūrdhni viyat sarvam bhairavatvena bhāvayet |","tat sarvam bhairavākāratejastattvaṃ samāviśet || 85 ||"],"deva":["लीनं मूर्ध्नि वियत्सर्वम् भैरवत्वेन भावयेत् ।","तत्सर्वम् भैरवाकारतेजस्तत्त्वं समाविशेत् ॥ ८५ ॥"]},"86":{"iast":["kiñcij jñātaṃ dvaitadāyi bāhyālokas tamaḥ punaḥ |","viśvādi bhairavaṃ rūpaṃ jñātvānantaprakāśabhṛt || 86 ||"],"deva":["किञ्चिज्ज्ञातं द्वैतदायि बाह्यालोकस्तमः पुनः ।","विश्वादि भैरवं रूपं ज्ञात्वानन्तप्रकाशभृत् ॥ ८६ ॥"]},"87":{"iast":["evam eva durniśāyāṃ kṛṣṇapakṣāgame ciram |","taimiram bhāvayan rūpam bhairavaṃ rūpam eṣyati || 87 ||"],"deva":["एवमेव दुर्निशायां कृष्णपक्षागमे चिरम् ।","तैमिरम् भावयन्रूपम् भैरवं रूपमेष्यति ॥ ८७ ॥"]},"88":{"iast":["evam eva nimīlyādau netre kṛṣṇābham agrataḥ |","prasārya bhairavaṃ rūpam bhāvayaṃs tanmayo bhavet || 88 ||"],"deva":["एवमेव निमील्यादौ नेत्रे कृष्णाभमग्रतः ।","प्रसार्य भैरवं रूपम् भावयंस्तन्मयो भवेत् ॥ ८८ ॥"]},"89":{"iast":["yasya kasyendriyasyāpi vyāghātāc ca nirodhataḥ |","praviṣṭasyādvaye śūnye tatraivātmā prakāśate || 89 ||"],"deva":["यस्य कस्येन्द्रियस्यापि व्याघाताच्च निरोधतः ।","प्रविष्टस्याद्वये शून्ये तत्रैवात्मा प्रकाशते ॥ ८९ ॥"]},"90":{"iast":["abindum avisargaṃ ca akāraṃ japato mahān |","udeti devi sahasā jñānaughaḥ parameśvaraḥ || 90 ||"],"deva":["अबिन्दुमविसर्गं च अकारं जपतो महान् ।","उदेति देवि सहसा ज्ञानौघः परमेश्वरः ॥ ९० ॥"]},"91":{"iast":["varṇasya savisargasya visargāntaṃ citiṃ kuru |","nirādhāreṇa cittena spṛśed brahma sanātanam || 91 ||"],"deva":["वर्णस्य सविसर्गस्य विसर्गान्तं चितिं कुरु ।","निराधारेण चित्तेन स्पृशेद्ब्रह्म सनातनम् ॥ ९१ ॥"]},"92":{"iast":["vyomākāraṃ svam ātmānaṃ dhyāyed digbhir anāvṛtam |","nirāśrayā citiḥ śaktiḥ svarūpaṃ darśayet tadā || 92 ||"],"deva":["व्योमाकारं स्वमात्मानं ध्यायेद्दिग्भिरनावृतम् ।","निराश्रया चितिः शक्तिः स्वरूपं दर्शयेत्तदा ॥ ९२ ॥"]},"93":{"iast":["kiṃcid aṅgaṃ vibhidyādau tīkṣṇasūcyādinā tataḥ |","tatraiva cetanāṃ yuktvā bhairave nirmalā gatiḥ || 93 ||"],"deva":["किंचिदङ्गं विभिद्यादौ तीक्ष्णसूच्यादिना ततः ।","तत्रैव चेतनां युक्त्वा भैरवे निर्मला गतिः ॥ ९३ ॥"]},"94":{"iast":["cittādyantaḥkṛtir nāsti mamāntar bhāvayed iti |","vikalpānām abhāvena vikalpair ujjhito bhavet || 94 ||"],"deva":["चित्ताद्यन्तःकृतिर्नास्ति ममान्तर्भावयेदिति ।","विकल्पानामभावेन विकल्पैरुज्झितो भवेत् ॥ ९४ ॥"]},"95":{"iast":["māyā vimohinī nāma kalāyāḥ kalanaṃ sthitam |","ityādidharmaṃ tattvānāṃ kalayan na pṛthag bhavet || 95 ||"],"deva":["माया विमोहिनी नाम कलायाः कलनं स्थितम् ।","इत्यादिधर्मं तत्त्वानां कलयन्न पृथग्भवेत् ॥ ९५ ॥"]},"96":{"iast":["jhagitīcchāṃ samutpannām avalokya śamaṃ nayet |","yata eva samudbhūtā tatas tatraiva līyate || 96 ||"],"deva":["झगितीच्छां समुत्पन्नामवलोक्य शमं नयेत् ।","यत एव समुद्भूता ततस्तत्रैव लीयते ॥ ९६ ॥"]},"97":{"iast":["yadā mamecchā notpannā jñānaṃ vā kas tadāsmi vai |","tattvato 'haṃ tathābhūtas tallīnas tanmanā bhavet || 97 ||"],"deva":["यदा ममेच्छा नोत्पन्ना ज्ञानं वा कस्तदास्मि वै ।","तत्त्वतोऽहं तथाभूतस्तल्लीनस्तन्मना भवेत् ॥ ९७ ॥"]},"98":{"iast":["icchāyām athavā jñāne jāte cittaṃ niveśayet |","ātmabuddhyānanyacetās tatas tattvārthadarśanam || 98 ||"],"deva":["इच्छायामथवा ज्ञाने जाते चित्तं निवेशयेत् ।","आत्मबुद्ध्यानन्यचेतास्ततस्तत्त्वार्थदर्शनम् ॥ ९८ ॥"]},"99":{"iast":["nirnimittam bhavej jñānaṃ nirādhāram bhramātmakam |","tattvataḥ kasyacin naitad evambhāvī śivaḥ priye || 99 ||"],"deva":["निर्निमित्तम् भवेज्ज्ञानं निराधारम् भ्रमात्मकम् ।","तत्त्वतः कस्यचिन्नैतदेवम्भावी शिवः प्रिये ॥ ९९ ॥"]},"100":{"iast":["ciddharmā sarvadeheṣu viśeṣo nāsti kutracit |","ataś ca tanmayaṃ sarvam bhāvayan bhavajij janaḥ || 100 ||"],"deva":["चिद्धर्मा सर्वदेहेषु विशेषो नास्ति कुत्रचित् ।","अतश्च तन्मयं सर्वम् भावयन्भवजिज्जनः ॥ १०० ॥"]},"101":{"iast":["kāmakrodhalobhamohamadamātsaryagocare |","buddhiṃ nistimitāṃ kṛtvā tat tattvam avaśiṣyate || 101 ||"],"deva":["कामक्रोधलोभमोहमदमात्सर्यगोचरे ।","बुद्धिं निस्तिमितां कृत्वा तत्तत्त्वमवशिष्यते ॥ १०१ ॥"]},"102":{"iast":["indrajālamayaṃ viśvaṃ vyastaṃ vā citrakarmavat |","bhramad vā dhyāyataḥ sarvam paśyataś ca sukhodgamaḥ || 102 ||"],"deva":["इन्द्रजालमयं विश्वं व्यस्तं वा चित्रकर्मवत् ।","भ्रमद्वा ध्यायतः सर्वम् पश्यतश्च सुखोद्गमः ॥ १०२ ॥"]},"103":{"iast":["na cittaṃ nikṣiped duḥkhe na sukhe vā parikṣipet |","bhairavi jñāyatāṃ madhye kiṃ tattvam avaśiṣyate || 103 ||"],"deva":["न चित्तं निक्षिपेद्दुःखे न सुखे वा परिक्षिपेत् ।","भैरवि ज्ञायतां मध्ये किं तत्त्वमवशिष्यते ॥ १०३ ॥"]},"104":{"iast":["vihāya nijadehasthaṃ sarvatrāsmīti bhāvayan |","dṛḍhena manasā dṛṣṭyā nānyekṣiṇyā sukhī bhavet || 104 ||"],"deva":["विहाय निजदेहस्थं सर्वत्रास्मीति भावयन् ।","दृढेन मनसा दृष्ट्या नान्येक्षिण्या सुखी भवेत् ॥ १०४ ॥"]},"105":{"iast":["ghaṭādau yac ca vijñānam icchādyaṃ vā mamāntare |","naiva sarvagataṃ jātam bhāvayan iti sarvagaḥ || 105 ||"],"deva":["घटादौ यच्च विज्ञानमिच्छाद्यं वा ममान्तरे ।","नैव सर्वगतं जातम् भावयनिति सर्वगः ॥ १०५ ॥"]},"106":{"iast":["grāhyagrāhakasaṃvittiḥ sāmānyā sarvadehinām |","yogināṃ tu viśeṣo 'sti sambandhe sāvadhānatā || 106 ||"],"deva":["ग्राह्यग्राहकसंवित्तिः सामान्या सर्वदेहिनाम् ।","योगिनां तु विशेषोऽस्ति सम्बन्धे सावधानता ॥ १०६ ॥"]},"107":{"iast":["svavad anyaśarīre 'pi saṃvittim anubhāvayet |","apekṣāṃ svaśarīrasya tyaktvā vyāpī dinair bhavet || 107 ||"],"deva":["स्ववदन्यशरीरेऽपि संवित्तिमनुभावयेत् ।","अपेक्षां स्वशरीरस्य त्यक्त्वा व्यापी दिनैर्भवेत् ॥ १०७ ॥"]},"108":{"iast":["nirādhāraṃ manaḥ kṛtvā vikalpān na vikalpayet |","tadātmaparamātmatve bhairavo mṛgalocane || 108 ||"],"deva":["निराधारं मनः कृत्वा विकल्पान्न विकल्पयेत् ।","तदात्मपरमात्मत्वे भैरवो मृगलोचने ॥ १०८ ॥"]},"109":{"iast":["sarvajñaḥ sarvakartā ca vyāpakaḥ parameśvaraḥ |","sa evāhaṃ śaivadharmā iti dārḍhyāc chivo bhavet || 109 ||"],"deva":["सर्वज्ञः सर्वकर्ता च व्यापकः परमेश्वरः ।","स एवाहं शैवधर्मा इति दार्ढ्याच्छिवो भवेत् ॥ १०९ ॥"]},"110":{"iast":["jalasyevormayo vahner jvālābhaṅgyaḥ prabhā raveḥ |","mamaiva bhairavasyaitā viśvabhaṅgyo vibheditāḥ || 110 ||"],"deva":["जलस्येवोर्मयो वह्नेर्ज्वालाभङ्ग्यः प्रभा रवेः ।","ममैव भैरवस्यैता विश्वभङ्ग्यो विभेदिताः ॥ ११० ॥"]},"111":{"iast":["bhrāntvā bhrāntvā śarīreṇa tvaritam bhuvi pātanāt |","kṣobhaśaktivirāmeṇa parā saṃjāyate daśā || 111 ||"],"deva":["भ्रान्त्वा भ्रान्त्वा शरीरेण त्वरितम् भुवि पातनात् ।","क्षोभशक्तिविरामेण परा संजायते दशा ॥ १११ ॥"]},"112":{"iast":["ādhāreṣv athavā 'śaktyā 'jñānāc cittalayena vā |","jātaśaktisamāveśakṣobhānte bhairavaṃ vapuḥ || 112 ||"],"deva":["आधारेष्वथवाऽशक्त्याऽज्ञानाच्चित्तलयेन वा ।","जातशक्तिसमावेशक्षोभान्ते भैरवं वपुः ॥ ११२ ॥"]},"113":{"iast":["sampradāyam imam devi śṛṇu samyag vadāmy aham |","kaivalyaṃ jāyate sadyo netrayoḥ stabdhamātrayoḥ || 113 ||"],"deva":["सम्प्रदायमिमम् देवि शृणु सम्यग्वदाम्यहम् ।","कैवल्यं जायते सद्यो नेत्रयोः स्तब्धमात्रयोः ॥ ११३ ॥"]},"114":{"iast":["saṃkocaṃ karṇayoḥ kṛtvā hy adhodvāre tathaiva ca |","anackam ahalaṃ dhyāyan viśed brahma sanātanam || 114 ||"],"deva":["संकोचं कर्णयोः कृत्वा ह्यधोद्वारे तथैव च ।","अनच्कमहलं ध्यायन्विशेद्ब्रह्म सनातनम् ॥ ११४ ॥"]},"115":{"iast":["kūpādike mahāgarte sthitvopari nirīkṣaṇāt |","avikalpamateḥ samyak sadyaś cittalayaḥ sphuṭam || 115 ||"],"deva":["कूपादिके महागर्ते स्थित्वोपरि निरीक्षणात् ।","अविकल्पमतेः सम्यक्सद्यश्चित्तलयः स्फुटम् ॥ ११५ ॥"]},"116":{"iast":["yatra yatra mano yāti bāhye vābhyantare 'pi vā |","tatra tatra śivāvasthā vyāpakatvāt kva yāsyati || 116 ||"],"deva":["यत्र यत्र मनो याति बाह्ये वाभ्यन्तरेऽपि वा ।","तत्र तत्र शिवावस्था व्यापकत्वात्क्व यास्यति ॥ ११६ ॥"]},"117":{"iast":["yatra yatrākṣamārgeṇa caitanyaṃ vyajyate vibhoḥ |","tasya tanmātradharmitvāc cillayād bharitātmatā || 117 ||"],"deva":["यत्र यत्राक्षमार्गेण चैतन्यं व्यज्यते विभोः ।","तस्य तन्मात्रधर्मित्वाच्चिल्लयाद्भरितात्मता ॥ ११७ ॥"]},"118":{"iast":["kṣutādyante bhaye śoke gahvare vā raṇād drute |","kutūhale kṣudhādyante brahmasattāmayī daśā || 118 ||"],"deva":["क्षुताद्यन्ते भये शोके गह्वरे वा रणाद्द्रुते ।","कुतूहले क्षुधाद्यन्ते ब्रह्मसत्तामयी दशा ॥ ११८ ॥"]},"119":{"iast":["vastuṣu smaryamāṇeṣu dṛṣṭe deśe manas tyajet |","svaśarīraṃ nirādhāraṃ kṛtvā prasarati prabhuḥ || 119 ||"],"deva":["वस्तुषु स्मर्यमाणेषु दृष्टे देशे मनस्त्यजेत् ।","स्वशरीरं निराधारं कृत्वा प्रसरति प्रभुः ॥ ११९ ॥"]},"120":{"iast":["kvacid vastuni vinyasya śanair dṛṣṭiṃ nivartayet |","taj jñānaṃ cittasahitaṃ devi śūnyālayo bhavet || 120 ||"],"deva":["क्वचिद्वस्तुनि विन्यस्य शनैर्दृष्टिं निवर्तयेत् ।","तज्ज्ञानं चित्तसहितं देवि शून्यालयो भवेत् ॥ १२० ॥"]},"121":{"iast":["bhaktyudrekād viraktasya yādṛśī jāyate matiḥ |","sā śaktiḥ śāṅkarī nityam bhāvayet tāṃ tataḥ śivaḥ || 121 ||"],"deva":["भक्त्युद्रेकाद्विरक्तस्य यादृशी जायते मतिः ।","सा शक्तिः शाङ्करी नित्यम् भावयेत्तां ततः शिवः ॥ १२१ ॥"]},"122":{"iast":["vastvantare vedyamāne sarvavastuṣu śūnyatā |","tām eva manasā dhyātvā vidito 'pi praśāmyati || 122 ||"],"deva":["वस्त्वन्तरे वेद्यमाने सर्ववस्तुषु शून्यता ।","तामेव मनसा ध्यात्वा विदितोऽपि प्रशाम्यति ॥ १२२ ॥"]},"123":{"iast":["kiṃcijjñair yā smṛtā śuddhiḥ sā ’śuddhiḥ śambhudarśane |","na śucir hy aśucis tasmān nirvikalpaḥ sukhī bhavet || 123 ||"],"deva":["किंचिज्ज्ञैर्या स्मृता शुद्धिः साऽशुद्धिः शम्भुदर्शने ।","न शुचिर्ह्यशुचिस्तस्मान्निर्विकल्पः सुखी भवेत् ॥ १२३ ॥"]},"124":{"iast":["sarvatra bhairavo bhāvaḥ sāmānyeṣv api gocaraḥ |","na ca tadvyatirekeṇa paro 'stīty advayā gatiḥ || 124 ||"],"deva":["सर्वत्र भैरवो भावः सामान्येष्वपि गोचरः ।","न च तद्व्यतिरेकेण परोऽस्तीत्यद्वया गतिः ॥ १२४ ॥"]},"125":{"iast":["samaḥ śatrau ca mitre ca samo mānāvamānayoḥ |","brahmaṇaḥ paripūrṇatvāt iti jñātvā sukhī bhavet || 125 ||"],"deva":["समः शत्रौ च मित्रे च समो मानावमानयोः ।","ब्रह्मणः परिपूर्णत्वातिति ज्ञात्वा सुखी भवेत् ॥ १२५ ॥"]},"126":{"iast":["na dveṣam bhāvayet kvāpi na rāgam bhāvayet kvacit |","rāgadveṣavinirmuktau madhye brahma prasarpati || 126 ||"],"deva":["न द्वेषम् भावयेत्क्वापि न रागम् भावयेत्क्वचित् ।","रागद्वेषविनिर्मुक्तौ मध्ये ब्रह्म प्रसर्पति ॥ १२६ ॥"]},"127":{"iast":["yad avedyaṃ yad agrāhyaṃ yac chūnyaṃ yad abhāvagam |","tat sarvam bhairavam bhāvyaṃ tadante bodhasambhavaḥ || 127 ||"],"deva":["यदवेद्यं यदग्राह्यं यच्छून्यं यदभावगम् ।","तत्सर्वम् भैरवम् भाव्यं तदन्ते बोधसम्भवः ॥ १२७ ॥"]},"128":{"iast":["nitye nirāśraye śūnye vyāpake kalanojjhite |","bāhyākāśe manaḥ kṛtvā nirākāśaṃ samāviśet || 128 ||"],"deva":["नित्ये निराश्रये शून्ये व्यापके कलनोज्झिते ।","बाह्याकाशे मनः कृत्वा निराकाशं समाविशेत् ॥ १२८ ॥"]},"129":{"iast":["yatra yatra mano yāti tat tat tenaiva tatkṣaṇam |","parityajyānavasthityā nistaraṅgas tato bhavet || 129 ||"],"deva":["यत्र यत्र मनो याति तत्तत्तेनैव तत्क्षणम् ।","परित्यज्यानवस्थित्या निस्तरङ्गस्ततो भवेत् ॥ १२९ ॥"]},"130":{"iast":["bhayā sarvaṃ ravayati sarvado vyāpako 'khile |","iti bhairavaśabdasya santatoccāraṇāc chivaḥ || 130 ||"],"deva":["भया सर्वं रवयति सर्वदो व्यापकोऽखिले ।","इति भैरवशब्दस्य सन्ततोच्चारणाच्छिवः ॥ १३० ॥"]},"131":{"iast":["ahaṃ mamedam ityādi pratipattiprasaṅgataḥ |","nirādhāre mano yāti taddhyānapreraṇāc chamī || 131 ||"],"deva":["अहं ममेदमित्यादि प्रतिपत्तिप्रसङ्गतः ।","निराधारे मनो याति तद्ध्यानप्रेरणाच्छमी ॥ १३१ ॥"]},"132":{"iast":["nityo vibhur nirādhāro vyāpakaś cākhilādhipaḥ |","śabdān pratikṣaṇaṃ dhyāyan kṛtārtho 'rthānurūpataḥ || 132 ||"],"deva":["नित्यो विभुर्निराधारो व्यापकश्चाखिलाधिपः ।","शब्दान्प्रतिक्षणं ध्यायन्कृतार्थोऽर्थानुरूपतः ॥ १३२ ॥"]},"133":{"iast":["atattvam indrajālābham idaṃ sarvam avasthitam |","kiṃ tattvam indrajālasya iti dārḍhyāc chamaṃ vrajet || 133 ||"],"deva":["अतत्त्वमिन्द्रजालाभमिदं सर्वमवस्थितम् ।","किं तत्त्वमिन्द्रजालस्य इति दार्ढ्याच्छमं व्रजेत् ॥ १३३ ॥"]},"134":{"iast":["ātmano nirvikārasya kva jñānaṃ kva ca vā kriyā |","jñānāyattā bahirbhāvā ataḥ śūnyam idaṃ jagat || 134 ||"],"deva":["आत्मनो निर्विकारस्य क्व ज्ञानं क्व च वा क्रिया ।","ज्ञानायत्ता बहिर्भावा अतः शून्यमिदं जगत् ॥ १३४ ॥"]},"135":{"iast":["na me bandho na mokṣo me bhītasyaitā vibhīṣikāḥ |","pratibimbam idam buddher jaleṣv iva vivasvataḥ || 135 ||"],"deva":["न मे बन्धो न मोक्षो मे भीतस्यैता विभीषिकाः ।","प्रतिबिम्बमिदम् बुद्धेर्जलेष्विव विवस्वतः ॥ १३५ ॥"]},"136":{"iast":["indriyadvārakaṃ sarvaṃ sukhaduḥkhādisaṃgamam |","itīndriyāṇi saṃtyajya svasthaḥ svātmani vartate || 136 ||"],"deva":["इन्द्रियद्वारकं सर्वं सुखदुःखादिसंगमम् ।","इतीन्द्रियाणि संत्यज्य स्वस्थः स्वात्मनि वर्तते ॥ १३६ ॥"]},"137":{"iast":["jñānaprakāśakaṃ sarvaṃ sarveṇātmā prakāśakaḥ |","ekam ekasvabhāvatvāt jñānaṃ jñeyaṃ vibhāvyate || 137 ||"],"deva":["ज्ञानप्रकाशकं सर्वं सर्वेणात्मा प्रकाशकः ।","एकमेकस्वभावत्वात्ज्ञानं ज्ञेयं विभाव्यते ॥ १३७ ॥"]},"138":{"iast":["mānasaṃ cetanā śaktir ātmā ceti catuṣṭayam |","yadā priye parikṣīṇaṃ tadā tad bhairavaṃ vapuḥ || 138 ||"],"deva":["मानसं चेतना शक्तिरात्मा चेति चतुष्टयम् ।","यदा प्रिये परिक्षीणं तदा तद्भैरवं वपुः ॥ १३८ ॥"]},"139":{"iast":["nistaraṅgopadeśānāṃ śatam uktaṃ samāsataḥ |","dvādaśābhyadhikaṃ devi yaj jñātvā jñānavij janaḥ || 139 ||"],"deva":["निस्तरङ्गोपदेशानां शतमुक्तं समासतः ।","द्वादशाभ्यधिकं देवि यज्ज्ञात्वा ज्ञानविज्जनः ॥ १३९ ॥"]},"140":{"iast":["atra caikatame yukto jāyate bhairavaḥ svayam |","vācā karoti karmāṇi śāpānugrahakārakaḥ || 140 ||"],"deva":["अत्र चैकतमे युक्तो जायते भैरवः स्वयम् ।","वाचा करोति कर्माणि शापानुग्रहकारकः ॥ १४० ॥"]},"141":{"iast":["ajarāmaratām eti so 'ṇimādiguṇānvitaḥ |","yoginīnām priyo devi sarvamelāpakādhipaḥ || 141 ||"],"deva":["अजरामरतामेति सोऽणिमादिगुणान्वितः ।","योगिनीनाम् प्रियो देवि सर्वमेलापकाधिपः ॥ १४१ ॥"]},"142":{"iast":["jīvann api vimukto 'sau kurvann api na lipyate |","idaṃ yadi vapur deva parāyāś ca maheśvara || 142 ||"],"deva":["जीवन्नपि विमुक्तोऽसौ कुर्वन्नपि न लिप्यते ।","इदं यदि वपुर्देव परायाश्च महेश्वर ॥ १४२ ॥"]},"143":{"iast":["evamuktavyavasthāyāṃ japyate ko japaś ca kaḥ |","dhyāyate ko mahānātha pūjyate kaś ca tṛpyati || 143 ||"],"deva":["एवमुक्तव्यवस्थायां जप्यते को जपश्च कः ।","ध्यायते को महानाथ पूज्यते कश्च तृप्यति ॥ १४३ ॥"]},"144":{"iast":["hūyate kasya vā homo yāgaḥ kasya ca kiṃ katham |","eṣātra prakriyā bāhyā sthūleṣv eva mṛgekṣaṇe || 144 ||"],"deva":["हूयते कस्य वा होमो यागः कस्य च किं कथम् ।","एषात्र प्रक्रिया बाह्या स्थूलेष्वेव मृगेक्षणे ॥ १४४ ॥"]},"145":{"iast":["bhūyo bhūyaḥ pare bhāve bhāvanā bhāvyate hi yā |","japaḥ so 'tra svayaṃ nādo mantrātmā japya īdṛśaḥ || 145 ||"],"deva":["भूयो भूयः परे भावे भावना भाव्यते हि या ।","जपः सोऽत्र स्वयं नादो मन्त्रात्मा जप्य ईदृशः ॥ १४५ ॥"]},"146":{"iast":["dhyānaṃ hi niścalā buddhir nirākārā nirāśrayā |","na tu dhyānaṃ śarīrākṣimukhahastādikalpanā || 146 ||"],"deva":["ध्यानं हि निश्चला बुद्धिर्निराकारा निराश्रया ।","न तु ध्यानं शरीराक्षिमुखहस्तादिकल्पना ॥ १४६ ॥"]},"147":{"iast":["pūjā nāma na puṣpādyair yā matiḥ kriyate dṛḍhā |","nirvikalpe mahāvyomni sā pūjā hy ādarāl layaḥ || 147 ||"],"deva":["पूजा नाम न पुष्पाद्यैर्या मतिः क्रियते दृढा ।","निर्विकल्पे महाव्योम्नि सा पूजा ह्यादराल्लयः ॥ १४७ ॥"]},"148":{"iast":["atraikatamayuktisthe yotpadyeta dinād dinam |","bharitākāratā sātra tṛptir atyantapūrṇatā || 148 ||"],"deva":["अत्रैकतमयुक्तिस्थे योत्पद्येत दिनाद्दिनम् ।","भरिताकारता सात्र तृप्तिरत्यन्तपूर्णता ॥ १४८ ॥"]},"149":{"iast":["mahāśūnyālaye vahnau bhūtākṣaviṣayādikam |","hūyate manasā sārdhaṃ sa homaś cetanāsrucā || 149 ||"],"deva":["महाशून्यालये वह्नौ भूताक्षविषयादिकम् ।","हूयते मनसा सार्धं स होमश्चेतनास्रुचा ॥ १४९ ॥"]},"150":{"iast":["yāgo 'tra parameśāni tuṣṭir ānandalakṣaṇā |","kṣapaṇāt sarvapāpānāṃ trāṇāt sarvasya pārvati || 150 ||"],"deva":["यागोऽत्र परमेशानि तुष्टिरानन्दलक्षणा ।","क्षपणात्सर्वपापानां त्राणात्सर्वस्य पार्वति ॥ १५० ॥"]},"151":{"iast":["rudraśaktisamāveśas tat kṣetram bhāvanā parā |","anyathā tasya tattvasya kā pūjā kāś ca tṛpyati || 151 ||"],"deva":["रुद्रशक्तिसमावेशस्तत्क्षेत्रम् भावना परा ।","अन्यथा तस्य तत्त्वस्य का पूजा काश्च तृप्यति ॥ १५१ ॥"]},"152":{"iast":["svatantrānandacinmātrasāraḥ svātmā hi sarvataḥ |","āveśanaṃ tatsvarūpe svātmanaḥ snānam īritam || 152 ||"],"deva":["स्वतन्त्रानन्दचिन्मात्रसारः स्वात्मा हि सर्वतः ।","आवेशनं तत्स्वरूपे स्वात्मनः स्नानमीरितम् ॥ १५२ ॥"]},"153":{"iast":["yair eva pūjyate dravyais tarpyate vā parāparaḥ |","yaś caiva pūjakaḥ sarvaḥ sa evaikaḥ kva pūjanam || 153 ||"],"deva":["यैरेव पूज्यते द्रव्यैस्तर्प्यते वा परापरः ।","यश्चैव पूजकः सर्वः स एवैकः क्व पूजनम् ॥ १५३ ॥"]},"154":{"iast":["vrajet prāṇo viśej jīva icchayā kuṭilākṛtiḥ |","dīrghātmā sā mahādevī parakṣetram parāparā || 154 ||"],"deva":["व्रजेत्प्राणो विशेज्जीव इच्छया कुटिलाकृतिः ।","दीर्घात्मा सा महादेवी परक्षेत्रम् परापरा ॥ १५४ ॥"]},"155":{"iast":["asyām anucaran tiṣṭhan mahānandamaye 'dhvare |","tayā devyā samāviṣṭaḥ param bhairavam āpnuyāt || 155 ||"],"deva":["अस्यामनुचरन्तिष्ठन्महानन्दमयेऽध्वरे ।","तया देव्या समाविष्टः परम् भैरवमाप्नुयात् ॥ १५५ ॥"]},"156":{"iast":["ṣaṭśatāni divā rātrau sahasrāṇyekaviṃśatiḥ |","japo devyāḥ samuddiṣṭaḥ sulabho durlabho jaḍaiḥ || 156 ||"],"deva":["षट्शतानि दिवा रात्रौ सहस्राण्येकविंशतिः ।","जपो देव्याः समुद्दिष्टः सुलभो दुर्लभो जडैः ॥ १५६ ॥"]},"157":{"iast":["ity etat kathitaṃ devi paramāmṛtam uttamam |","etac ca naiva kasyāpi prakāśyaṃ tu kadācana || 157 ||"],"deva":["इत्येतत्कथितं देवि परमामृतमुत्तमम् ।","एतच्च नैव कस्यापि प्रकाश्यं तु कदाचन ॥ १५७ ॥"]},"158":{"iast":["paraśiṣye khale krūre abhakte gurupādayoḥ |","nirvikalpamatīnāṃ tu vīrāṇām unnatātmanām || 158 ||"],"deva":["परशिष्ये खले क्रूरे अभक्ते गुरुपादयोः ।","निर्विकल्पमतीनां तु वीराणामुन्नतात्मनाम् ॥ १५८ ॥"]},"159":{"iast":["bhaktānāṃ guruvargasya dātavyaṃ nirviśaṅkayā |","grāmo rājyam puraṃ deśaḥ putradārakuṭumbakam || 159 ||"],"deva":["भक्तानां गुरुवर्गस्य दातव्यं निर्विशङ्कया ।","ग्रामो राज्यम् पुरं देशः पुत्रदारकुटुम्बकम् ॥ १५९ ॥"]},"160":{"iast":["sarvam etat parityajya grāhyam etan mṛgekṣaṇe |","kim ebhir asthirair devi sthiram param idaṃ dhanam |","prāṇā api pradātavyā na deyaṃ paramāmṛtam || 160 ||"],"deva":["सर्वमेतत्परित्यज्य ग्राह्यमेतन्मृगेक्षणे ।","किमेभिरस्थिरैर्देवि स्थिरम् परमिदं धनम् ।","प्राणा अपि प्रदातव्या न देयं परमामृतम् ॥ १६० ॥"]},"161":{"iast":["devadeva mahādeva paritṛptāsmi śaṅkara |","rudrayāmalatantrasya sāram adyāvadhāritam || 161 ||"],"deva":["देवदेव महादेव परितृप्तास्मि शङ्कर ।","रुद्रयामलतन्त्रस्य सारमद्यावधारितम् ॥ १६१ ॥"]},"162":{"iast":["sarvaśaktiprabhedānāṃ hṛdayaṃ jñātam adya ca |","ity uktvānanditā devī kaṇṭhe lagnā śivasya tu || 162 ||"],"deva":["सर्वशक्तिप्रभेदानां हृदयं ज्ञातमद्य च ।","इत्युक्त्वानन्दिता देवी कण्ठे लग्ना शिवस्य तु ॥ १६२ ॥"]}};
