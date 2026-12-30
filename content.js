/* MADHYA · frame content, UI text, sources, quiz.
   Every visible string is an {en, hi} pair. Edit here; app.js only renders.
   Source ids used in "s: [...]" must exist in VBT_SOURCES (app.js warns in the console if not). */

var VBT_SITE = {
  name: { en: "Madhya", hi: "मध्य" },
  tagline: { en: "112 doors into the middle", hi: "मध्य में उतरने के 112 द्वार" },
  title: { en: "Madhya · the 112 methods of the Vijñāna Bhairava Tantra", hi: "मध्य · विज्ञान भैरव तंत्र की 112 विधियाँ" }
};

var VBT_UI = {
  skip: { en: "Skip to content", hi: "सीधे सामग्री पर जाएँ" },
  langBtn: { en: "हिंदी", hi: "English" },
  langAria: { en: "Switch to Hindi", hi: "अंग्रेज़ी में बदलें" },
  menu: { en: "Chapters", hi: "अध्याय" },
  heroKicker: { en: "Vijñāna Bhairava Tantra · विज्ञान भैरव तंत्र", hi: "विज्ञान भैरव तंत्र · Vijñāna Bhairava Tantra" },
  heroLede: {
    en: "A goddess asks a question. The answer is not a belief. It is 112 short experiments with breath, sound, sight, space, joy and ordinary life, each one a way to stop for a moment in the middle. Try them. Keep what is true for you.",
    hi: "एक देवी प्रश्न पूछती हैं। उत्तर कोई मान्यता नहीं है। उत्तर है साँस, ध्वनि, दृष्टि, आकाश, आनंद और रोज़ की ज़िंदगी के साथ 112 छोटे प्रयोग, हर एक पल भर के लिए मध्य में ठहरने का एक रास्ता। आज़माइए। जो आपके लिए सच निकले, उसे रखिए।"
  },
  heroMeta: { en: "112 methods · every claim graded · risks included · free", hi: "112 विधियाँ · हर दावा परखा हुआ · जोखिम भी शामिल · निःशुल्क" },
  enter: { en: "Open the 112", hi: "112 विधियाँ खोलिए" },
  begin: { en: "Start with the question", hi: "प्रश्न से शुरू कीजिए" },
  today: { en: "Method of the day", hi: "आज की विधि" },
  todayNote: { en: "Changes at midnight, the same for everyone on the same date.", hi: "आधी रात को बदलती है; एक ही तारीख़ को सबके लिए एक जैसी।" },
  open: { en: "Open", hi: "खोलिए" },
  method: { en: "Method", hi: "विधि" },
  verse: { en: "Verse", hi: "श्लोक" },
  search: { en: "Search the 112", hi: "112 में खोजिए" },
  searchPh: { en: "breath, sky, 24, joy…", hi: "साँस, आकाश, 24, आनंद…" },
  all: { en: "All", hi: "सभी" },
  random: { en: "Random method", hi: "कोई भी एक विधि" },
  showing: { en: "Showing {n} of 112", hi: "112 में से {n} दिख रही हैं" },
  none: { en: "Nothing matches. Clear the search or pick another filter.", hi: "कुछ नहीं मिला। खोज हटाइए या दूसरा फ़िल्टर चुनिए।" },
  fAll: { en: "Everything", hi: "सब" },
  fEasy: { en: "Gentle first steps", hi: "आसान शुरुआत" },
  fTried: { en: "Tried", hi: "आज़माई हुई" },
  fMine: { en: "Mine", hi: "मेरी" },
  fUntried: { en: "Not yet tried", hi: "अभी नहीं आज़माई" },
  status: { en: "Show", hi: "दिखाइए" },
  category: { en: "Doorway", hi: "द्वार" },
  mapTitle: { en: "Your map of the 112", hi: "आपका 112 का नक्शा" },
  mapLegend0: { en: "untouched", hi: "अछूती" },
  mapLegend1: { en: "tried", hi: "आज़माई" },
  mapLegend2: { en: "mine", hi: "मेरी" },
  mapCount: { en: "{t} tried · {m} kept as mine · {r} still waiting", hi: "{t} आज़माई · {m} अपनी मानी · {r} अभी बाकी" },
  mapNote: { en: "Stored only in this browser. Nothing is sent anywhere.", hi: "सिर्फ़ इसी ब्राउज़र में रखा जाता है। कहीं कुछ भेजा नहीं जाता।" },
  rendering: { en: "In plain words", hi: "सीधे शब्दों में" },
  tryIt: { en: "Try it", hi: "आज़माइए" },
  sanskrit: { en: "The verse", hi: "मूल श्लोक" },
  sanskritNote: { en: "Sanskrit from the GRETIL e-text; Devanagari machine-converted from it. Not proofread against a printed edition.", hi: "संस्कृत GRETIL ई-पाठ से; देवनागरी उसी से मशीन द्वारा बदली गई। छपे संस्करण से मिलान नहीं हुआ है।" },
  caution: { en: "Go gently", hi: "सँभलकर" },
  check: { en: "Needs scholar check", hi: "विद्वान से जाँच ज़रूरी" },
  easy: { en: "gentle start", hi: "आसान शुरुआत" },
  timer: { en: "Practice timer", hi: "अभ्यास की घड़ी" },
  minutes: { en: "min", hi: "मिनट" },
  start: { en: "Begin", hi: "शुरू" },
  pause: { en: "Pause", hi: "रोकिए" },
  resume: { en: "Continue", hi: "जारी" },
  reset: { en: "Reset", hi: "फिर से" },
  bell: { en: "Bell", hi: "घंटी" },
  bellOn: { en: "Bell on", hi: "घंटी चालू" },
  bellOff: { en: "Bell off", hi: "घंटी बंद" },
  timerDone: { en: "Time. Sit one more breath before you move.", hi: "समय पूरा। उठने से पहले एक साँस और बैठिए।" },
  pacer: { en: "Breath pacer", hi: "साँस की लय" },
  pacerNote: { en: "A soft guide, never a command. If your breath wants another rhythm, follow your breath.", hi: "यह सिर्फ़ हल्का सहारा है, आदेश नहीं। आपकी साँस कोई और लय चाहे, तो साँस की सुनिए।" },
  pIn: { en: "in", hi: "भीतर" },
  pTurn: { en: "turn", hi: "मोड़" },
  pOut: { en: "out", hi: "बाहर" },
  pacerStart: { en: "Start pacer", hi: "लय शुरू" },
  pacerStop: { en: "Stop pacer", hi: "लय बंद" },
  mark: { en: "Your mark", hi: "आपका निशान" },
  mNone: { en: "Not tried", hi: "नहीं आज़माई" },
  mTried: { en: "Tried it", hi: "आज़मा ली" },
  mMine: { en: "It’s mine", hi: "यह मेरी है" },
  journal: { en: "Private note", hi: "निजी टिप्पणी" },
  journalPh: { en: "What happened when you tried it? Only you can read this.", hi: "आज़माने पर क्या हुआ? इसे सिर्फ़ आप पढ़ सकते हैं।" },
  saved: { en: "Saved in this browser", hi: "इसी ब्राउज़र में सुरक्षित" },
  prev: { en: "Previous", hi: "पिछली" },
  next: { en: "Next", hi: "अगली" },
  close: { en: "Close", hi: "बंद कीजिए" },
  quizStart: { en: "Find a method", hi: "विधि खोजिए" },
  quizAgain: { en: "Ask me again", hi: "फिर से पूछिए" },
  quizResult: { en: "Three to try first", hi: "पहले ये तीन आज़माइए" },
  quizWhy: { en: "A starting guess from your answers, not a diagnosis. The real test is one week with one of them.", hi: "यह आपके जवाबों से लगाया गया शुरुआती अंदाज़ा है, कोई निदान नहीं। असली परीक्षा है इनमें से एक के साथ एक हफ़्ता।" },
  qOf: { en: "Question {a} of {b}", hi: "प्रश्न {a} / {b}" },
  grade_solid: { en: "Solid", hi: "पक्का" },
  grade_early: { en: "Early", hi: "शुरुआती" },
  grade_debated: { en: "Debated", hi: "विवादित" },
  grade_myth: { en: "Myth", hi: "मिथक" },
  gradeKey: { en: "How we grade claims", hi: "हम दावों को कैसे परखते हैं" },
  gradeKeyText: {
    en: "<b>Solid</b>: well supported by the text itself or by strong research. <b>Early</b>: some evidence, not settled. <b>Debated</b>: serious people disagree. <b>Myth</b>: widely repeated, not supported.",
    hi: "<b>पक्का</b>: खुद ग्रंथ या मज़बूत शोध से अच्छी तरह समर्थित। <b>शुरुआती</b>: कुछ प्रमाण हैं, बात तय नहीं। <b>विवादित</b>: जानकार लोग असहमत हैं। <b>मिथक</b>: बहुत दोहराया जाता है, पर प्रमाण नहीं।"
  },
  theySay: { en: "The claim", hi: "दावा" },
  weFind: { en: "What we find", hi: "हमने क्या पाया" },
  srcWord: { en: "source", hi: "स्रोत" },
  footer1: {
    en: "Education, not therapy and not initiation. The renderings are our own plain-language readings, not translations, and may be wrong. Check them against the scholars named in Sources.",
    hi: "यह शिक्षा है; न चिकित्सा, न दीक्षा। विधियों की व्याख्या हमारी अपनी सरल भाषा में है, अनुवाद नहीं, और गलत हो सकती है। ‘स्रोत’ में दिए विद्वानों से मिलाकर देखिए।"
  },
  footer2: { en: "Marks and notes stay in your browser. No accounts, no tracking.", hi: "निशान और टिप्पणियाँ आपके ब्राउज़र में ही रहती हैं। न खाता, न निगरानी।" },
  top: { en: "Back to top", hi: "ऊपर लौटिए" },
  noscript: { en: "This site needs JavaScript to show its text in English and Hindi.", hi: "इस साइट को पाठ दिखाने के लिए JavaScript चाहिए।" }
};

var VBT_CATS = [
  { id: "breath", en: "Breath", hi: "साँस" },
  { id: "gap", en: "Gap & middle", hi: "अंतराल और मध्य" },
  { id: "energy", en: "Inner energy", hi: "भीतरी ऊर्जा" },
  { id: "sound", en: "Sound & mantra", hi: "ध्वनि और मंत्र" },
  { id: "gaze", en: "Sight & gaze", hi: "दृष्टि" },
  { id: "body", en: "Body & touch", hi: "शरीर और स्पर्श" },
  { id: "void", en: "Space & void", hi: "आकाश और शून्य" },
  { id: "joy", en: "Joy & desire", hi: "आनंद और इच्छा" },
  { id: "sleep", en: "Sleep & dream", hi: "नींद और स्वप्न" },
  { id: "mind", en: "Mind & thought", hi: "मन और विचार" },
  { id: "life", en: "Everyday life", hi: "रोज़ की ज़िंदगी" },
  { id: "devotion", en: "Devotion", hi: "भक्ति" },
  { id: "view", en: "Seeing as one", hi: "एक देखना" }
];

var VBT_CAUTIONS = {
  hold: {
    en: "Never force a breath-hold and never strain. Do not practise breath pauses in or near water, while driving, or standing somewhere you could fall. Skip breath-holding if you are pregnant or have heart, blood-pressure, lung or seizure conditions, or if it brings on panic.",
    hi: "साँस को कभी ज़बरदस्ती मत रोकिए, ज़ोर मत लगाइए। पानी में या पानी के पास, गाड़ी चलाते समय, या ऐसी जगह खड़े होकर जहाँ गिर सकते हों, साँस रोकने का अभ्यास मत कीजिए। गर्भावस्था में, या दिल, ब्लड प्रेशर, फेफड़ों या दौरे की तकलीफ़ हो, या इससे घबराहट हो, तो साँस रोकना छोड़ दीजिए।"
  },
  energy: {
    en: "Rising-energy visualisations can stir up strong sensations, heat, shaking or emotion in some people. Keep it short and light. Stop if it becomes overwhelming, and learn the deeper forms only with an experienced teacher.",
    hi: "ऊर्जा को ऊपर उठाने की कल्पना से कुछ लोगों में तेज़ संवेदनाएँ, गर्मी, कंपन या भावनाएँ उठ सकती हैं। इसे छोटा और हल्का रखिए। बहुत ज़्यादा लगे तो रुक जाइए, और गहरे रूप केवल अनुभवी गुरु से सीखिए।"
  },
  eyes: {
    en: "Never press on your eyeballs and never force yourself not to blink. Stop if your eyes sting or water. With glaucoma, recent eye surgery or any eye condition, skip this.",
    hi: "आँखों की पुतलियों को कभी मत दबाइए और पलक न झपकाने की ज़बरदस्ती मत कीजिए। आँखें जलें या पानी आए तो रुक जाइए। ग्लूकोमा, हाल की आँख की सर्जरी या आँख की कोई तकलीफ़ हो तो इसे छोड़ दीजिए।"
  },
  sun: {
    en: "Never look at the sun, not even briefly, and never stare into a bright lamp. Use indirect light or open sky away from the sun.",
    hi: "सूरज को कभी मत देखिए, थोड़ी देर के लिए भी नहीं, और तेज़ दीये या बल्ब को भी मत घूरिए। परोक्ष रोशनी या सूरज से हटकर खुला आसमान लीजिए।"
  },
  ears: {
    en: "Close the ears gently; do not push fingers into the ear canal. Ongoing ringing in the ears is a medical matter, not a spiritual sign. If it bothers you, see a doctor and skip this method.",
    hi: "कान हल्के से बंद कीजिए; उँगली कान के भीतर मत घुसाइए। कानों में लगातार बजती आवाज़ चिकित्सा का विषय है, कोई आध्यात्मिक संकेत नहीं। परेशान करे तो डॉक्टर को दिखाइए और यह विधि छोड़ दीजिए।"
  },
  pain: {
    en: "Do not pierce, cut or injure yourself. A light press or a sensation that is already present is enough. If you have any history of self-harm, skip this method completely.",
    hi: "खुद को चुभाइए, काटिए या चोट मत पहुँचाइए। हल्का दबाव या पहले से मौजूद संवेदना काफ़ी है। अगर कभी खुद को नुकसान पहुँचाने का इतिहास रहा हो, तो इस विधि को पूरी तरह छोड़ दीजिए।"
  },
  spin: {
    en: "Turn slowly, on a clear soft floor, for seconds and not minutes. Do not actually throw yourself down. Skip this with vertigo, epilepsy, pregnancy, blood-pressure problems or joint injuries.",
    hi: "धीरे घूमिए, खुले नरम फ़र्श पर, कुछ सेकंड, मिनटों तक नहीं। सचमुच खुद को ज़मीन पर मत पटकिए। चक्कर, मिर्गी, गर्भावस्था, ब्लड प्रेशर की तकलीफ़ या जोड़ों की चोट हो तो इसे छोड़ दीजिए।"
  },
  height: {
    en: "Only from behind a solid barrier. Never lean over an open well, edge or drop. If you are having thoughts of harming yourself, do not do this one, and please talk to someone today.",
    hi: "सिर्फ़ मज़बूत रुकावट के पीछे से। खुले कुएँ, किनारे या ढलान पर कभी मत झुकिए। अगर मन में खुद को नुकसान पहुँचाने के विचार आ रहे हों, तो यह विधि मत कीजिए, और कृपया आज ही किसी से बात कीजिए।"
  },
  void: {
    en: "Emptiness and ‘no solid self’ contemplations can feel freeing, or unsettling. If you have experienced depersonalisation, dissociation, psychosis or recent trauma, choose a body, sound or everyday method instead. If things start to feel unreal in a frightening way, stop, open your eyes, feel your feet, and move.",
    hi: "शून्य और ‘कोई ठोस मैं नहीं’ वाली भावनाएँ मुक्त भी कर सकती हैं और बेचैन भी। अगर आपको कभी खुद से कटे होने का एहसास (डिपर्सनलाइज़ेशन), डिसोसिएशन, साइकोसिस या हाल का कोई आघात रहा हो, तो इसकी जगह शरीर, ध्वनि या रोज़ की ज़िंदगी वाली विधि चुनिए। अगर सब कुछ डरावने ढंग से अवास्तविक लगने लगे, तो रुकिए, आँखें खोलिए, पैरों को महसूस कीजिए और चलिए-फिरिए।"
  },
  dark: {
    en: "Use a room you know well, with a clear floor. If darkness brings fear or old memories, switch the light on. That is a good enough practice for today.",
    hi: "जाना-पहचाना कमरा लीजिए, जिसका फ़र्श खाली हो। अगर अँधेरे से डर या पुरानी यादें उठें, तो बत्ती जला दीजिए। आज के लिए इतना अभ्यास काफ़ी है।"
  },
  image: {
    en: "This is strong imagery. If picturing the body or world burning is distressing, or you have trauma connected with fire or death, skip it.",
    hi: "यह तीखी कल्पना है। अगर शरीर या दुनिया को जलता हुआ सोचना परेशान करे, या आग या मृत्यु से जुड़ा कोई आघात हो, तो इसे छोड़ दीजिए।"
  },
  union: {
    en: "The text mentions the joy of lovers in a few verses to make one point: joy rises from within. We give no sexual techniques here, and this site has nothing to do with ‘tantric sex’ courses.",
    hi: "ग्रंथ कुछ श्लोकों में प्रेमियों के आनंद का ज़िक्र सिर्फ़ एक बात कहने के लिए करता है: आनंद भीतर से उठता है। हम यहाँ कोई यौन तकनीक नहीं देते, और इस साइट का ‘तांत्रिक सेक्स’ के कोर्सों से कोई संबंध नहीं।"
  },
  teacher: {
    en: "This verse belongs to a technical teaching that the tradition passes from teacher to student. What we offer is a simple stand-in, not the method itself.",
    hi: "यह श्लोक उस तकनीकी शिक्षा का हिस्सा है जो परंपरा में गुरु से शिष्य को मिलती है। हम जो दे रहे हैं वह एक सरल विकल्प है, असली विधि नहीं।"
  },
  drive: {
    en: "Only as a passenger. Never while driving or riding.",
    hi: "सिर्फ़ सवारी के रूप में। गाड़ी या बाइक चलाते समय कभी नहीं।"
  },
  inflate: {
    en: "This points to awareness, not to the personality. If it starts to feel like ‘I am special’ or ‘I am above others’, drop it. With any history of mania or psychosis, skip identity contemplations.",
    hi: "यह चेतना की ओर इशारा है, व्यक्तित्व की ओर नहीं। अगर यह ‘मैं खास हूँ’ या ‘मैं दूसरों से ऊपर हूँ’ जैसा लगने लगे, तो छोड़ दीजिए। मेनिया या साइकोसिस का कोई इतिहास हो तो ‘मैं वही हूँ’ वाली भावनाएँ मत कीजिए।"
  }
};

var VBT_SOURCES = {
  gretil: { t: "Vijñānabhairava. GRETIL e-text, encoded by Marino Faliero, 1998 (Göttingen Register of Electronic Texts in Indian Languages). Source of all Sanskrit on this site.", url: "http://gretil.sub.uni-goettingen.de/gretil/1_sanskr/6_sastra/3_phil/saiva/vijnbhau.htm", g: "text" },
  ksts: { t: "Vijñānabhairava with the Sanskrit commentaries of Kṣemarāja and Śivopādhyāya, and with the Kaumudī of Ānandabhaṭṭa. Kashmir Series of Texts and Studies, Srinagar, 1918. Scans via the Muktabodha Digital Library.", url: "https://www.muktabodha.org/", g: "text" },
  singh: { t: "Jaideva Singh, Vijñānabhairava or Divine Consciousness: A Treasury of 112 Types of Yoga. Motilal Banarsidass, Delhi, 1979.", url: "https://en.wikipedia.org/wiki/Jaideva_Singh", g: "scholar" },
  lakshmanjoo: { t: "Swami Lakshmanjoo, Vijñāna Bhairava: The Manual for Self Realization, ed. John Hughes. Lakshmanjoo Academy / Universal Shaiva Fellowship.", url: "https://www.lakshmanjooacademy.org/", g: "scholar" },
  baumer: { t: "Bettina Bäumer (trans.), Vijñāna Bhairava: The Practice of Centring Awareness, with commentary by Swami Lakshman Joo. Indica Books, Varanasi, 2002.", url: "https://en.wikipedia.org/wiki/Bettina_B%C3%A4umer", g: "scholar" },
  silburn: { t: "Lilian Silburn, Le Vijñāna Bhairava: texte traduit et commenté. Institut de Civilisation Indienne, Paris, 1961.", url: "https://en.wikipedia.org/wiki/Lilian_Silburn", g: "scholar" },
  dyczkowski: { t: "Mark S. G. Dyczkowski, teachings and translation of the Vijñānabhairava; and The Doctrine of Vibration, SUNY Press, 1987.", url: "https://www.anuttaratrikakula.org/", g: "scholar" },
  wallis: { t: "Christopher Wallis, “Will the real Vijñāna-bhairava please stand up?”, hareesh.org, 2016; and Tantra Illuminated, 2012.", url: "https://hareesh.org/blog/2016/10/6/will-the-real-vijaana-bhairava-please-stand-up", g: "scholar" },
  sanderson: { t: "Alexis Sanderson, “The Śaiva Age”, in Genesis and Development of Tantrism, ed. Shingo Einoo, University of Tokyo, 2009.", url: "https://en.wikipedia.org/wiki/Alexis_Sanderson", g: "scholar" },
  padoux: { t: "André Padoux, The Hindu Tantric World: An Overview. University of Chicago Press, 2017.", url: "https://en.wikipedia.org/wiki/Tantra", g: "scholar" },
  iep: { t: "David Peter Lawrence, “Kashmiri Shaiva Philosophy”, Internet Encyclopedia of Philosophy.", url: "https://iep.utm.edu/kashmiri/", g: "scholar" },
  wikivbt: { t: "“Vijñāna Bhairava Tantra”, Wikipedia (overview; cites Singh 1979 for the 7th–8th century estimate and lists translations).", url: "https://en.wikipedia.org/wiki/Vij%C3%B1%C4%81na_Bhairava_Tantra", g: "scholar" },
  reps: { t: "Paul Reps and Nyogen Senzaki, Zen Flesh, Zen Bones (1957), section “Centering”.", url: "https://en.wikipedia.org/wiki/Zen_Flesh,_Zen_Bones", g: "popular" },
  osho: { t: "Osho (Rajneesh), The Book of Secrets: talks on the Vigyan Bhairav Tantra, given in the early 1970s.", url: "https://en.wikipedia.org/wiki/Rajneesh", g: "popular" },
  urban: { t: "Hugh B. Urban, Tantra: Sex, Secrecy, Politics, and Power in the Study of Religion. University of California Press, 2003.", url: "https://en.wikipedia.org/wiki/Hugh_Urban", g: "scholar" },
  white: { t: "David Gordon White, Kiss of the Yoginī: “Tantric Sex” in its South Asian Contexts. University of Chicago Press, 2003.", url: "https://en.wikipedia.org/wiki/David_Gordon_White", g: "scholar" },
  neotantra: { t: "“Neotantra”, Wikipedia (overview of the modern Western movement).", url: "https://en.wikipedia.org/wiki/Neotantra", g: "scholar" },
  goyal: { t: "Goyal M. et al., “Meditation programs for psychological stress and well-being: a systematic review and meta-analysis”, JAMA Internal Medicine 174(3):357–368, 2014.", url: "https://doi.org/10.1001/jamainternmed.2013.13018", g: "science" },
  kuyken: { t: "Kuyken W. et al., “Efficacy of mindfulness-based cognitive therapy in prevention of depressive relapse: an individual patient data meta-analysis”, JAMA Psychiatry 73(6):565–574, 2016.", url: "https://doi.org/10.1001/jamapsychiatry.2016.0076", g: "science" },
  zaccaro: { t: "Zaccaro A. et al., “How breath-control can change your life: a systematic review on psycho-physiological correlates of slow breathing”, Frontiers in Human Neuroscience 12:353, 2018.", url: "https://doi.org/10.3389/fnhum.2018.00353", g: "science" },
  fox: { t: "Fox K. C. R. et al., “Is meditation associated with altered brain structure? A systematic review and meta-analysis”, Neuroscience & Biobehavioral Reviews 43:48–73, 2014.", url: "https://doi.org/10.1016/j.neubiorev.2014.03.016", g: "science" },
  kral: { t: "Kral T. R. A. et al., “Absence of structural brain changes from mindfulness-based stress reduction: two combined randomized controlled trials”, Science Advances 8(20):eabk3316, 2022.", url: "https://doi.org/10.1126/sciadv.abk3316", g: "science" },
  vandam: { t: "Van Dam N. T. et al., “Mind the Hype: a critical evaluation and prescriptive agenda for research on mindfulness and meditation”, Perspectives on Psychological Science 13(1):36–61, 2018.", url: "https://doi.org/10.1177/1745691617709589", g: "science" },
  farias: { t: "Farias M., Maraldi E., Wallenkampf K. C., Lucchetti G., “Adverse events in meditation practices and meditation-based therapies: a systematic review”, Acta Psychiatrica Scandinavica 142(5):374–393, 2020.", url: "https://doi.org/10.1111/acps.13225", g: "risk" },
  lindahl: { t: "Lindahl J. R., Fisher N. E., Cooper D. J., Rosen R. K., Britton W. B., “The varieties of contemplative experience: a mixed-methods study of meditation-related challenges in Western Buddhists”, PLOS ONE 12(5):e0176239, 2017.", url: "https://doi.org/10.1371/journal.pone.0176239", g: "risk" },
  goldberg: { t: "Goldberg S. B., Lam S. U., Britton W. B., Davidson R. J., “Prevalence of meditation-related adverse effects in a population-based sample in the United States”, Psychotherapy Research 32(3):291–305, 2022.", url: "https://doi.org/10.1080/10503307.2021.1933646", g: "risk" },
  britton: { t: "Britton W. B., Lindahl J. R., Cooper D. J., Canby N. K., Palitsky R., “Defining and measuring meditation-related adverse effects in mindfulness-based programs”, Clinical Psychological Science 9(6):1185–1204, 2021.", url: "https://doi.org/10.1177/2167702621996340", g: "risk" },
  cheetah: { t: "Cheetah House: information and support for people in distress after meditation (non-profit founded by researchers of meditation difficulties).", url: "https://www.cheetahhouse.org/", g: "risk" },
  telemanas: { t: "Tele MANAS: Government of India free mental-health helpline, dial 14416.", url: "https://telemanas.mohfw.gov.in/", g: "risk" }
};

var VBT_SOURCE_GROUPS = [
  { id: "text", en: "The text", hi: "मूल ग्रंथ" },
  { id: "scholar", en: "Teachers, translators and scholars", hi: "आचार्य, अनुवादक और विद्वान" },
  { id: "popular", en: "Popularisers", hi: "लोकप्रिय बनाने वाले" },
  { id: "science", en: "Meditation research", hi: "ध्यान पर शोध" },
  { id: "risk", en: "Risks and help", hi: "जोखिम और सहायता" }
];

var VBT_MYTHS = [
  {
    g: "myth", s: ["wikivbt", "reps", "wallis"],
    claim: { en: "“The Vigyan Bhairav Tantra is 5,000 years old.”", hi: "“विज्ञान भैरव तंत्र 5,000 साल पुराना है।”" },
    truth: {
      en: "No manuscript, quotation or inscription puts this text anywhere near that age. Its Sanskrit and its vocabulary belong to the first millennium CE, and scholars place it roughly in the 7th to 9th century. The very large ages come from modern popular books, not from evidence. A text does not need to be ancient to be worth trying.",
      hi: "कोई पांडुलिपि, उद्धरण या शिलालेख इस ग्रंथ को उतना पुराना नहीं बताता। इसकी संस्कृत और शब्दावली पहली सहस्राब्दी ईस्वी की है, और विद्वान इसे मोटे तौर पर 7वीं से 9वीं सदी में रखते हैं। बहुत बड़ी उम्रें आधुनिक लोकप्रिय किताबों से आई हैं, प्रमाण से नहीं। आज़माने लायक होने के लिए किसी ग्रंथ का प्राचीन होना ज़रूरी नहीं।"
    }
  },
  {
    g: "myth", s: ["padoux", "urban", "white", "neotantra", "gretil"],
    claim: { en: "“Tantra means sacred sex.”", hi: "“तंत्र का मतलब है पवित्र सेक्स।”" },
    truth: {
      en: "The word tantra comes from a root meaning to stretch or weave. It means a loom, a framework, and then a text or system. Most tantric literature is about mantra, ritual, initiation, visualisation and philosophy. ‘Tantric sex’ as sold today is largely a modern Western invention. In this text, only three of the 112 methods (verses 68 to 70 in our numbering) even mention lovers’ joy, and they use it to point at the joy within.",
      hi: "तंत्र शब्द उस धातु से आता है जिसका अर्थ है फैलाना या बुनना। इसका अर्थ है करघा, ढाँचा, और फिर ग्रंथ या पद्धति। ज़्यादातर तांत्रिक साहित्य मंत्र, अनुष्ठान, दीक्षा, ध्यान-कल्पना और दर्शन के बारे में है। आज जो ‘तांत्रिक सेक्स’ बेचा जाता है वह ज़्यादातर आधुनिक पश्चिमी ईजाद है। इस ग्रंथ में 112 में से सिर्फ़ तीन विधियाँ (हमारी गिनती में श्लोक 68 से 70) प्रेमियों के आनंद का ज़िक्र करती हैं, और वे उसे भीतर के आनंद की ओर इशारे के लिए इस्तेमाल करती हैं।"
    }
  },
  {
    g: "debated", s: ["gretil", "wikivbt"],
    claim: { en: "“It is a chapter of the Rudrayāmala Tantra.”", hi: "“यह रुद्रयामल तंत्र का एक अध्याय है।”" },
    truth: {
      en: "The text itself says so: its first verse names the Rudrayāmala as its source, and verse 161 calls it that tantra’s essence. That is how the tradition presents it. We could not confirm that it can be found inside any surviving Rudrayāmala, so we treat this as a traditional attribution and not as an established fact of textual history.",
      hi: "ग्रंथ खुद यही कहता है: इसका पहला श्लोक रुद्रयामल को अपना स्रोत बताता है, और श्लोक 161 इसे उसी तंत्र का सार कहता है। परंपरा इसे इसी रूप में प्रस्तुत करती है। हम यह पुष्टि नहीं कर पाए कि यह किसी उपलब्ध रुद्रयामल के भीतर मिलता है, इसलिए हम इसे पारंपरिक मान्यता मानते हैं, ग्रंथ-इतिहास का स्थापित तथ्य नहीं।"
    }
  },
  {
    g: "myth", s: ["wallis", "reps", "osho"],
    claim: { en: "“The popular English versions are translations of the Sanskrit.”", hi: "“लोकप्रिय अंग्रेज़ी संस्करण संस्कृत के अनुवाद हैं।”" },
    truth: {
      en: "The versions that made the text famous are free, poetic renderings and talks, made by people who were not working as Sanskrit philologists. They carried the text to millions and deserve thanks for that, but they often differ from what the verses say. This site’s renderings are also not translations. For the actual text, go to the scholars in Sources.",
      hi: "जिन संस्करणों ने इस ग्रंथ को मशहूर किया वे मुक्त, काव्यात्मक रूपांतर और प्रवचन हैं, जिन्हें संस्कृत-भाषाशास्त्री के रूप में काम न करने वाले लोगों ने बनाया। उन्होंने ग्रंथ को लाखों तक पहुँचाया, इसके लिए धन्यवाद बनता है, पर वे अक्सर श्लोकों के असली कथन से अलग हैं। इस साइट की व्याख्याएँ भी अनुवाद नहीं हैं। असली पाठ के लिए ‘स्रोत’ में दिए विद्वानों के पास जाइए।"
    }
  },
  {
    g: "myth", s: ["farias", "goldberg", "britton"],
    claim: { en: "“Meditation is completely safe. It can only help.”", hi: "“ध्यान पूरी तरह सुरक्षित है। इससे सिर्फ़ फ़ायदा ही होता है।”" },
    truth: {
      en: "Most people who meditate are fine and many benefit. But reviews and surveys consistently find that a real minority have unwanted effects such as anxiety, low mood or feeling unreal, and a small number are affected for a month or more. See the chapter called The Shadow.",
      hi: "ध्यान करने वाले ज़्यादातर लोग ठीक रहते हैं और बहुतों को लाभ होता है। पर समीक्षाएँ और सर्वे बार-बार बताते हैं कि एक ठीक-ठाक संख्या में लोगों को अनचाहे असर होते हैं, जैसे घबराहट, उदासी या सब कुछ अवास्तविक लगना, और कुछ थोड़े लोग महीने भर या उससे ज़्यादा प्रभावित रहते हैं। ‘छाया’ वाला अध्याय देखिए।"
    }
  },
  {
    g: "myth", s: ["gretil"],
    claim: { en: "“You must master all 112.”", hi: "“सभी 112 में सिद्ध होना ज़रूरी है।”" },
    truth: {
      en: "The text says the opposite. After listing the methods it says that a person joined to even one of them reaches the goal (verse 140), and again that fullness grows day by day in someone settled in any one (verse 148). The list is a menu for different temperaments, not a syllabus.",
      hi: "ग्रंथ इसका उल्टा कहता है। विधियाँ गिनाने के बाद वह कहता है कि इनमें से किसी एक से भी जुड़ा व्यक्ति लक्ष्य पा लेता है (श्लोक 140), और फिर यह कि जो किसी एक में टिक जाए उसमें पूर्णता दिन-ब-दिन बढ़ती है (श्लोक 148)। यह सूची अलग-अलग स्वभावों के लिए एक थाली है, कोई पाठ्यक्रम नहीं।"
    }
  },
  {
    g: "myth", s: ["gretil"],
    claim: { en: "“Practise this and you gain supernatural powers.”", hi: "“इसका अभ्यास कीजिए और अलौकिक शक्तियाँ मिलेंगी।”" },
    truth: {
      en: "The text does promise this: verses 140 and 141 speak of freedom from ageing and death and of the classic powers. Such promises are a standard closing formula in Indian scriptures. There is no evidence for them as physical facts, and we do not repeat them as facts. What can be checked is smaller and more useful: whether two quiet minutes change how you meet the next hour.",
      hi: "ग्रंथ यह वादा करता ज़रूर है: श्लोक 140 और 141 जरा-मरण से मुक्ति और प्रसिद्ध सिद्धियों की बात करते हैं। ऐसे वादे भारतीय शास्त्रों में समापन का आम ढंग हैं। भौतिक तथ्य के रूप में इनका कोई प्रमाण नहीं, और हम इन्हें तथ्य की तरह नहीं दोहराते। जो जाँचा जा सकता है वह छोटा पर ज़्यादा काम का है: दो शांत मिनट अगले घंटे से आपके मिलने का ढंग बदलते हैं या नहीं।"
    }
  },
  {
    g: "debated", s: ["goyal", "vandam"],
    claim: { en: "“Science has proven these 112 methods work.”", hi: "“विज्ञान ने सिद्ध कर दिया है कि ये 112 विधियाँ काम करती हैं।”" },
    truth: {
      en: "It has not. The research that exists is mostly about modern mindfulness courses, which are a different family of practice. We have not found clinical trials of these 112 methods as such. Borrowing the prestige of that research for this text would be dishonest. Here you are the experimenter.",
      hi: "नहीं किया है। जो शोध मौजूद है वह ज़्यादातर आधुनिक माइंडफुलनेस कोर्सों पर है, जो अभ्यास का एक अलग परिवार है। इन 112 विधियों के अपने क्लिनिकल ट्रायल हमें नहीं मिले। उस शोध की प्रतिष्ठा इस ग्रंथ के लिए उधार लेना बेईमानी होगी। यहाँ प्रयोग करने वाले आप खुद हैं।"
    }
  }
];

var VBT_QUIZ = [
  {
    q: { en: "When you are restless, what settles you fastest?", hi: "जब आप बेचैन होते हैं, तो सबसे जल्दी किससे शांत होते हैं?" },
    a: [
      { en: "A few slow breaths", hi: "कुछ धीमी साँसों से", w: { breath: 3, gap: 2 } },
      { en: "Music or a steady sound", hi: "संगीत या किसी लगातार ध्वनि से", w: { sound: 3, life: 1 } },
      { en: "Looking at the sky or far away", hi: "आसमान या दूर तक देखने से", w: { gaze: 3, void: 2 } },
      { en: "Moving, training, using the body", hi: "चलने-फिरने, कसरत, शरीर के इस्तेमाल से", w: { body: 3, life: 1 } },
      { en: "Being with someone I love", hi: "किसी अपने के साथ होने से", w: { joy: 3, devotion: 2 } }
    ]
  },
  {
    q: { en: "Which line sounds most like you?", hi: "कौन-सी बात आप पर सबसे ज़्यादा बैठती है?" },
    a: [
      { en: "I think a lot. Questions stay with me.", hi: "मैं बहुत सोचता हूँ। सवाल मेरे साथ रहते हैं।", w: { mind: 3, view: 2, gap: 1 } },
      { en: "I feel things strongly.", hi: "मैं चीज़ों को गहराई से महसूस करता हूँ।", w: { joy: 3, devotion: 2 } },
      { en: "I learn by doing, with my body.", hi: "मैं करके सीखता हूँ, शरीर से।", w: { body: 3, breath: 2 } },
      { en: "I like silence and empty space.", hi: "मुझे मौन और खाली जगह पसंद है।", w: { void: 3, gap: 2, gaze: 1 } },
      { en: "I notice small things in an ordinary day.", hi: "मुझे आम दिन की छोटी-छोटी चीज़ें दिखती हैं।", w: { life: 3, gaze: 1, joy: 1 } }
    ]
  },
  {
    q: { en: "When could you really practise?", hi: "आप सचमुच कब अभ्यास कर पाएँगे?" },
    a: [
      { en: "In scattered moments through the day", hi: "दिन भर में बिखरे पलों में", w: { life: 3, gap: 2, mind: 2, joy: 1 } },
      { en: "A few quiet minutes in the morning", hi: "सुबह के कुछ शांत मिनटों में", w: { breath: 2, sound: 2, void: 2, gaze: 1 } },
      { en: "Only at bedtime", hi: "सिर्फ़ सोते समय", w: { sleep: 5, body: 1 } }
    ]
  },
  {
    q: { en: "Is there anything you would rather stay away from for now?", hi: "क्या कुछ ऐसा है जिससे आप अभी दूर रहना चाहेंगे?" },
    a: [
      { en: "Emptiness or ‘no self’ practices", hi: "शून्य या ‘कोई मैं नहीं’ वाले अभ्यास", w: {}, avoid: ["void", "view"] },
      { en: "Closing my eyes for long", hi: "देर तक आँखें बंद रखना", w: { gaze: 2, life: 2 }, avoid: ["sleep"] },
      { en: "Nothing in particular", hi: "कुछ खास नहीं", w: {} }
    ]
  }
];

var VBT_CHAPTERS = [
  {
    id: "question", nav: { en: "The question", hi: "प्रश्न" },
    kicker: { en: "Chapter 1", hi: "अध्याय 1" },
    title: { en: "A goddess is still not sure", hi: "देवी का संशय अभी बाकी है" },
    lede: {
      en: "The text opens with someone who has heard every teaching and is honest enough to say: I still have a doubt.",
      hi: "ग्रंथ एक ऐसे पात्र से खुलता है जिसने हर शिक्षा सुन रखी है और जिसमें यह कहने की ईमानदारी है: मेरा संशय अभी गया नहीं।"
    },
    blocks: [
      { k: "verse", v: [1, 2] },
      { k: "p", en: "The Vijñāna Bhairava is a conversation. Devī, the Goddess, also called Bhairavī, speaks first. She tells Bhairava that she has heard all the teachings of the tradition in full, and that her doubt has still not left her. Then she asks the real question: <strong>what is your actual nature?</strong> Is it made of the sounds of the alphabet? Of the nine forms, the three heads, the three powers that the scriptures describe? Of sound and point, of the subtle stages of mantra?", hi: "विज्ञान भैरव एक संवाद है। पहले देवी बोलती हैं, जिन्हें भैरवी भी कहा जाता है। वे भैरव से कहती हैं कि उन्होंने परंपरा की सारी शिक्षाएँ पूरी सुन ली हैं, फिर भी उनका संशय गया नहीं। फिर वे असली प्रश्न पूछती हैं: <strong>आपका वास्तविक स्वरूप क्या है?</strong> क्या वह वर्णमाला की ध्वनियों से बना है? उन नौ रूपों, तीन सिरों, तीन शक्तियों से, जिनका शास्त्र वर्णन करते हैं? नाद और बिंदु से, मंत्र के सूक्ष्म चरणों से?" },
      { k: "p", en: "Bhairava’s reply is startling for a scripture. He says that all those described forms are without substance, like a magician’s illusion, like a dream, like a city in the clouds. They were taught, he says, as supports for people whose minds are caught up in thoughts and in showy ritual, in the way a mother uses sweets, or a fright, to get a child moving (verses 8 to 13).", hi: "भैरव का उत्तर किसी शास्त्र के लिए चौंकाने वाला है। वे कहते हैं कि वर्णित किए गए वे सारे रूप सारहीन हैं, जादूगर के इंद्रजाल जैसे, स्वप्न जैसे, बादलों में बने नगर जैसे। वे कहते हैं कि वे रूप उन लोगों के सहारे के लिए सिखाए गए जिनकी बुद्धि विकल्पों और दिखावटी कर्मकांड में उलझी है, जैसे माँ बच्चे को चलाने के लिए लड्डू या डर का सहारा लेती है (श्लोक 8 से 13)।" },
      { k: "verse", v: [14, 15] },
      { k: "p", en: "What is real, he says, cannot be measured by direction, time or place, and cannot be pointed out or put into words. It is known from inside, as the joy of one’s own experience, when the mind is free of its constructions. That state of fullness is Bhairavī, and she is not different from Bhairava, just as the power to burn is not different from fire (verses 14 to 19).", hi: "वे कहते हैं कि जो वास्तविक है उसे दिशा, काल या स्थान से नापा नहीं जा सकता, न दिखाया जा सकता है, न शब्दों में कहा जा सकता है। वह भीतर से जाना जाता है, अपने ही अनुभव के आनंद के रूप में, जब मन अपनी कल्पनाओं से मुक्त होता है। भरेपन की वही अवस्था भैरवी है, और वह भैरव से अलग नहीं, जैसे जलाने की शक्ति आग से अलग नहीं (श्लोक 14 से 19)।" },
      { k: "p", en: "So Devī asks the practical question that the rest of the text answers: <strong>by what means can that state be entered?</strong> Bhairava does not answer with a doctrine. He answers with a list of things to try. That list is the 112.", hi: "तब देवी वह व्यावहारिक प्रश्न पूछती हैं जिसका उत्तर बाकी पूरा ग्रंथ है: <strong>किन उपायों से उस अवस्था में प्रवेश हो सकता है?</strong> भैरव किसी सिद्धांत से उत्तर नहीं देते। वे आज़माने की चीज़ों की एक सूची से उत्तर देते हैं। वही सूची ये 112 हैं।" },
      { k: "note", en: "This is why the site is built the way it is. The text itself treats images and doctrines as supports and puts direct experience first. You do not have to believe anything here. You only have to try something for two minutes and look honestly at what happens.", hi: "इसीलिए यह साइट इस ढंग से बनी है। ग्रंथ खुद रूपों और सिद्धांतों को सहारा मानता है और सीधे अनुभव को पहले रखता है। यहाँ आपको कुछ मानना नहीं है। बस दो मिनट कुछ आज़माना है और ईमानदारी से देखना है कि क्या होता है।" }
    ]
  },
  {
    id: "words", nav: { en: "Five words", hi: "पाँच शब्द" },
    kicker: { en: "Chapter 2", hi: "अध्याय 2" },
    title: { en: "Five words to know first", hi: "पहले ये पाँच शब्द" },
    lede: { en: "A little vocabulary removes most of the confusion that surrounds this text.", hi: "थोड़ी-सी शब्दावली इस ग्रंथ के आसपास की ज़्यादातर उलझन हटा देती है।" },
    blocks: [
      { k: "terms", items: [
        { w: "Bhairava", d: "भैरव",
          en: "A fierce form of Śiva in temple worship. In this text the word means something else: the open, still, unlimited awareness that is the ground of everything. The text gives its own sound-etymology in verse 130. When a method says ‘one becomes Bhairava’, it means resting as that awareness, not turning into a deity with a form.",
          hi: "मंदिर-पूजा में शिव का उग्र रूप। इस ग्रंथ में इस शब्द का अर्थ कुछ और है: वह खुली, शांत, असीम चेतना जो सबका आधार है। ग्रंथ श्लोक 130 में इसकी अपनी निरुक्ति देता है। जब कोई विधि कहती है ‘साधक भैरव हो जाता है’, तो आशय उस चेतना के रूप में ठहरना है, किसी साकार देवता में बदल जाना नहीं।" },
        { w: "Bhairavī · Devī · Śakti", d: "भैरवी · देवी · शक्ति",
          en: "The Goddess who asks the questions. She is also the answer: the energy of that same awareness, its fullness and movement. The text says the two are as inseparable as fire and its heat, and that energy is ‘the face’, the way in (verse 20). Breath, sound, sensation and feeling are all her forms, which is why they can be doorways.",
          hi: "प्रश्न पूछने वाली देवी। वही उत्तर भी हैं: उसी चेतना की शक्ति, उसका भरापन और गति। ग्रंथ कहता है कि दोनों आग और उसकी गर्मी की तरह अभिन्न हैं, और शक्ति ही ‘मुख’ है, यानी प्रवेश का रास्ता (श्लोक 20)। साँस, ध्वनि, संवेदना और भाव सब उन्हीं के रूप हैं, इसीलिए ये द्वार बन सकते हैं।" },
        { w: "Vijñāna", d: "विज्ञान",
          en: "Here it does not mean ‘science’ in the modern Hindi sense. It means direct knowing, awareness that knows by being. ‘Vijñāna-bhairava’ is roughly ‘Bhairava who is awareness’, or the direct knowing of that reality. That is why some call this text a handbook of consciousness.",
          hi: "यहाँ इसका अर्थ आधुनिक हिंदी वाला ‘साइंस’ नहीं है। इसका अर्थ है सीधा जानना, वह चेतना जो होकर जानती है। ‘विज्ञान-भैरव’ का मोटा अर्थ है ‘चेतना-स्वरूप भैरव’, या उस सत्य का सीधा बोध। इसीलिए कुछ लोग इस ग्रंथ को चेतना की पुस्तिका कहते हैं।" },
        { w: "Tantra", d: "तन्त्र",
          en: "From a root meaning to stretch or weave: a loom, a framework, and so a text or system of practice. The tantras are a large body of scriptures from the first millennium CE onward that teach mantra, ritual, initiation and meditation. The word does not mean sex and does not mean black magic.",
          hi: "उस धातु से जिसका अर्थ है फैलाना या बुनना: करघा, ढाँचा, और इसलिए ग्रंथ या साधना-पद्धति। तंत्र पहली सहस्राब्दी ईस्वी से आगे के शास्त्रों का बड़ा समूह हैं, जो मंत्र, अनुष्ठान, दीक्षा और ध्यान सिखाते हैं। इस शब्द का अर्थ न सेक्स है, न काला जादू।" },
        { w: "Dhāraṇā", d: "धारणा",
          en: "Literally ‘holding’: placing attention somewhere and keeping it there. The 112 are dhāraṇās. The text also calls them ‘teachings for becoming waveless’ (verse 139) and uses the word yukti, a skilful means. Each one is a small, exact place to put your attention so that the mind’s waves settle.",
          hi: "शब्दार्थ ‘धारण करना’: ध्यान को कहीं रखना और वहीं थामे रखना। ये 112 धारणाएँ हैं। ग्रंथ इन्हें ‘निस्तरंग होने के उपदेश’ भी कहता है (श्लोक 139) और युक्ति शब्द का भी प्रयोग करता है, यानी कुशल उपाय। हर धारणा ध्यान रखने की एक छोटी, ठीक-ठीक जगह है, जिससे मन की तरंगें शांत हों।" }
      ] },
      { k: "p", en: "One more word runs through the whole text and gives this site its name: <strong>madhya</strong>, the middle. Between two breaths, between two thoughts, between pleasure and pain, between liking and disliking, the text keeps pointing to the same gap. Most of the 112 are different ways of noticing it.", hi: "एक और शब्द पूरे ग्रंथ में चलता है और इसी से इस साइट का नाम है: <strong>मध्य</strong>, यानी बीच। दो साँसों के बीच, दो विचारों के बीच, सुख और दुख के बीच, राग और द्वेष के बीच, ग्रंथ बार-बार उसी अंतराल की ओर इशारा करता है। 112 में से ज़्यादातर उसी को देखने के अलग-अलग ढंग हैं।" }
    ]
  },
  {
    id: "history", nav: { en: "History", hi: "इतिहास" },
    kicker: { en: "Chapter 3", hi: "अध्याय 3" },
    title: { en: "Where the text comes from", hi: "यह ग्रंथ कहाँ से आता है" },
    lede: { en: "What is known, what is guessed, and what is simply repeated. Every claim carries a grade.", hi: "क्या ज्ञात है, क्या अनुमान है, और क्या बस दोहराया जाता है। हर दावे पर उसकी श्रेणी लिखी है।" },
    blocks: [
      { k: "gradekey" },
      { k: "claim", g: "solid", s: ["gretil", "wikivbt"],
        en: "The Vijñāna Bhairava is a short Sanskrit text of about 160 verses in the common anuṣṭubh metre, framed as a dialogue between Bhairava and the Goddess. It is usually described as having 163 verses; the e-text we use numbers 162, because editions divide a few half-verses differently.",
        hi: "विज्ञान भैरव लगभग 160 श्लोकों का छोटा संस्कृत ग्रंथ है, आम अनुष्टुप् छंद में, भैरव और देवी के संवाद के रूप में। इसे प्रायः 163 श्लोकों का बताया जाता है; हमारे ई-पाठ में गिनती 162 है, क्योंकि संस्करण कुछ आधे श्लोकों को अलग ढंग से बाँटते हैं।" },
      { k: "claim", g: "solid", s: ["iep", "sanderson", "wikivbt"],
        en: "It belongs to the non-dual Śaiva tradition of Kashmir, in the stream called Trika. That tradition’s great thinkers include Abhinavagupta (around 1000 CE) and his student Kṣemarāja, and both treated this text as an authority. It teaches that one awareness is the reality of everything, and that it can be recognised directly.",
        hi: "यह कश्मीर की अद्वैत शैव परंपरा का ग्रंथ है, उस धारा का जिसे त्रिक कहते हैं। इस परंपरा के महान चिंतकों में अभिनवगुप्त (लगभग 1000 ईस्वी) और उनके शिष्य क्षेमराज हैं, और दोनों ने इस ग्रंथ को प्रमाण माना। यह सिखाता है कि एक ही चेतना सबकी वास्तविकता है, और उसे सीधे पहचाना जा सकता है।" },
      { k: "claim", g: "debated", s: ["wikivbt", "singh", "sanderson"],
        en: "Nobody knows exactly when it was composed. Jaideva Singh thought the 7th or 8th century possible, and scholarly estimates in general fall roughly between the 7th and 9th centuries CE. The firm limit is that it was already an honoured scripture for the Kashmiri authors of about 1000 CE.",
        hi: "कोई ठीक-ठीक नहीं जानता कि यह कब रचा गया। जयदेव सिंह ने 7वीं या 8वीं सदी को संभव माना, और विद्वानों के अनुमान मोटे तौर पर 7वीं से 9वीं सदी ईस्वी के बीच पड़ते हैं। पक्की सीमा यह है कि लगभग 1000 ईस्वी के कश्मीरी लेखकों के लिए यह पहले से सम्मानित शास्त्र था।" },
      { k: "claim", g: "debated", s: ["gretil"],
        en: "The text presents itself as the essence of a larger scripture, the Rudrayāmala (verse 1 and verse 161). This is the traditional framing. Whether it was ever really part of such a work is not something we could verify.",
        hi: "ग्रंथ खुद को एक बड़े शास्त्र, रुद्रयामल, का सार बताता है (श्लोक 1 और श्लोक 161)। यह पारंपरिक प्रस्तुति है। यह कभी सचमुच ऐसे किसी ग्रंथ का हिस्सा था या नहीं, इसकी पुष्टि हम नहीं कर पाए।" },
      { k: "claim", g: "solid", s: ["ksts", "wikivbt"],
        en: "The traditional Sanskrit commentary was begun by Kṣemarāja and survives only for the opening verses; it was completed centuries later by Śivopādhyāya. A second commentary, the Kaumudī, is by Ānandabhaṭṭa. The text was first printed with these commentaries in the Kashmir Series of Texts and Studies in 1918.",
        hi: "पारंपरिक संस्कृत टीका क्षेमराज ने शुरू की थी और वह केवल आरंभिक श्लोकों पर बची है; सदियों बाद शिवोपाध्याय ने उसे पूरा किया। दूसरी टीका, कौमुदी, आनन्दभट्ट की है। यह ग्रंथ इन टीकाओं के साथ पहली बार 1918 में ‘कश्मीर सीरीज़ ऑफ़ टेक्स्ट्स एंड स्टडीज़’ में छपा।" },
      { k: "claim", g: "solid", s: ["reps", "osho", "wallis"],
        en: "It reached the wider world in the 20th century. Paul Reps published a free English version, “Centering”, in Zen Flesh, Zen Bones (1957), made after time spent with Swami Lakshmanjoo in Kashmir. In the early 1970s Osho gave a long series of talks on it, published as The Book of Secrets, which made the Hindi spelling ‘Vigyan Bhairav Tantra’ famous.",
        hi: "बीसवीं सदी में यह व्यापक दुनिया तक पहुँचा। पॉल रेप्स ने कश्मीर में स्वामी लक्ष्मणजू के साथ समय बिताने के बाद इसका एक मुक्त अंग्रेज़ी रूप, “Centering”, अपनी किताब Zen Flesh, Zen Bones (1957) में छापा। 1970 के दशक की शुरुआत में ओशो ने इस पर प्रवचनों की लंबी शृंखला दी, जो The Book of Secrets नाम से छपी, और जिससे ‘विज्ञान भैरव तंत्र’ नाम घर-घर पहुँचा।" },
      { k: "claim", g: "myth", s: ["wikivbt", "wallis"],
        en: "“It is 5,000 years old.” Nothing supports this. The practices may well draw on older yogic experiment that nobody can date, but the text as we have it is an early-medieval work.",
        hi: "“यह 5,000 साल पुराना है।” इसका कोई आधार नहीं। हो सकता है कि इन अभ्यासों में पुराने योगिक प्रयोगों की छाप हो, जिनकी तारीख़ कोई नहीं बता सकता, पर जो ग्रंथ हमारे पास है वह आरंभिक मध्यकाल की रचना है।" },
      { k: "h", en: "A note on numbering", hi: "गिनती के बारे में" },
      { k: "p", en: "The text itself says that 112 teachings have been given (verse 139). It does not number them, and the method verses run to slightly more than 112, so every editor has to decide where to merge or split. <strong>This site counts one method per verse from verse 24 to verse 135 of the GRETIL e-text.</strong> Other editions will number some methods differently, and some count verses 136 to 138 among the 112. If you compare with a printed translation, compare by the Sanskrit, not by our numbers.", hi: "ग्रंथ खुद कहता है कि 112 उपदेश दिए गए हैं (श्लोक 139)। वह उन्हें गिनता नहीं, और विधि वाले श्लोक 112 से थोड़े ज़्यादा हैं, इसलिए हर संपादक को तय करना पड़ता है कि कहाँ जोड़ें या बाँटें। <strong>यह साइट GRETIL ई-पाठ के श्लोक 24 से श्लोक 135 तक, हर श्लोक को एक विधि गिनती है।</strong> दूसरे संस्करणों में कुछ विधियों की संख्या अलग होगी, और कुछ श्लोक 136 से 138 को भी 112 में गिनते हैं। छपे अनुवाद से मिलान करें तो संस्कृत से मिलाइए, हमारी संख्या से नहीं।" },
      { k: "verse", v: [139] }
    ]
  },
  {
    id: "practise", nav: { en: "How to practise", hi: "अभ्यास कैसे करें" },
    kicker: { en: "Chapter 4", hi: "अध्याय 4" },
    title: { en: "Pick one. Stay with it.", hi: "एक चुनिए। उसी के साथ रहिए।" },
    lede: { en: "The list is long so that everyone can find one door. It is not long so that you can collect them.", hi: "सूची इसलिए लंबी है कि हर किसी को अपना एक द्वार मिल जाए। इसलिए नहीं कि आप उन्हें बटोरते फिरें।" },
    blocks: [
      { k: "verse", v: [148] },
      { k: "p", en: "After the last method the text says it plainly: a person who is settled in <em>any one</em> of these finds that fullness grows from day to day. This is the whole instruction on how to use the 112.", hi: "आखिरी विधि के बाद ग्रंथ साफ़ कहता है: जो इनमें से <em>किसी एक</em> में टिक जाता है, उसमें पूर्णता दिन-ब-दिन बढ़ती है। 112 का उपयोग कैसे करना है, इस पर पूरा निर्देश यही है।" },
      { k: "steps", items: [
        { en: "<strong>Browse like a menu.</strong> Read through the library quickly. Do not study. Notice which two or three make something in you say ‘that one’. Or use the short questionnaire.", hi: "<strong>थाली की तरह देखिए।</strong> लाइब्रेरी को जल्दी से पढ़ जाइए। अध्ययन मत कीजिए। देखिए कि कौन-सी दो-तीन विधियों पर भीतर से आवाज़ आती है ‘यह वाली’। या छोटी प्रश्नावली का सहारा लीजिए।" },
        { en: "<strong>Try each of those once.</strong> One to three minutes, with the timer. Mark it ‘tried’ and write one honest line about what happened, including ‘nothing’.", hi: "<strong>उनमें से हर एक को एक बार आज़माइए।</strong> एक से तीन मिनट, घड़ी के साथ। उस पर ‘आज़मा ली’ का निशान लगाइए और जो हुआ उस पर एक सच्ची पंक्ति लिखिए, ‘कुछ नहीं हुआ’ भी।" },
        { en: "<strong>Choose one and keep it.</strong> Mark it ‘mine’. Do it every day for at least a week, at the same time if you can, and also in small moments in the middle of the day.", hi: "<strong>एक चुनिए और उसे थामिए।</strong> उस पर ‘मेरी’ का निशान लगाइए। कम से कम एक हफ़्ता रोज़ कीजिए, हो सके तो एक ही समय पर, और दिन के बीच के छोटे पलों में भी।" },
        { en: "<strong>Keep it short and light.</strong> These are glimpses, not endurance tests. Many short visits teach more than one heroic sitting. Never force the breath, the eyes or the body.", hi: "<strong>छोटा और हल्का रखिए।</strong> ये झलकियाँ हैं, सहनशक्ति की परीक्षा नहीं। कई छोटी बैठकें एक बहादुरी वाली लंबी बैठक से ज़्यादा सिखाती हैं। साँस, आँखों या शरीर पर कभी ज़ोर मत डालिए।" },
        { en: "<strong>Judge by your life, not by experiences.</strong> Lights, bliss and visions come and go and prove little. The better questions: am I a little less reactive, a little more present, a little kinder?", hi: "<strong>अनुभवों से नहीं, अपनी ज़िंदगी से परखिए।</strong> रोशनियाँ, आनंद और दर्शन आते-जाते हैं और कम ही कुछ साबित करते हैं। बेहतर सवाल ये हैं: क्या मैं थोड़ा कम भड़कता हूँ, थोड़ा ज़्यादा हाज़िर हूँ, थोड़ा ज़्यादा नरम हूँ?" },
        { en: "<strong>Stop when it harms.</strong> If a method brings panic, numbness, a frightening sense of unreality or old trauma, stop it. Read The Shadow before going deep.", hi: "<strong>नुकसान हो तो रुक जाइए।</strong> अगर किसी विधि से घबराहट, सुन्नपन, डरावनी अवास्तविकता या पुराना आघात उठे, तो उसे बंद कीजिए। गहरे उतरने से पहले ‘छाया’ वाला अध्याय पढ़िए।" }
      ] },
      { k: "note", en: "An honest limit. In its own tradition this text is taught by a teacher to an initiated student, inside a whole way of life. What this site offers is short, gentle, do-it-yourself versions for honest self-experiment. That is a modern choice, and it does not replace a qualified teacher for the deeper practices.", hi: "एक ईमानदार सीमा। अपनी परंपरा में यह ग्रंथ गुरु द्वारा दीक्षित शिष्य को, जीवन के पूरे ढंग के भीतर, सिखाया जाता है। यह साइट ईमानदार आत्म-प्रयोग के लिए छोटे, नरम, खुद करने लायक रूप देती है। यह एक आधुनिक चुनाव है, और गहरे अभ्यासों के लिए योग्य गुरु की जगह नहीं लेता।" }
    ]
  },
  {
    id: "library", nav: { en: "The 112", hi: "112 विधियाँ" },
    kicker: { en: "Chapter 5", hi: "अध्याय 5" },
    title: { en: "The 112", hi: "112 विधियाँ" },
    lede: { en: "Filter by doorway, search, or let chance choose. Open any card for the verse, a plain reading, a short practice, a timer and your own private note.", hi: "द्वार के अनुसार छाँटिए, खोजिए, या संयोग को चुनने दीजिए। कोई भी कार्ड खोलिए: श्लोक, सरल व्याख्या, छोटा अभ्यास, घड़ी और आपकी निजी टिप्पणी।" },
    blocks: [{ k: "widget", id: "library" }]
  },
  {
    id: "find", nav: { en: "Find yours", hi: "अपनी विधि" },
    kicker: { en: "Chapter 6", hi: "अध्याय 6" },
    title: { en: "Find your method", hi: "अपनी विधि खोजिए" },
    lede: { en: "Four quick questions about your temperament. You get three gentle methods to try first.", hi: "आपके स्वभाव के बारे में चार छोटे सवाल। आपको पहले आज़माने के लिए तीन नरम विधियाँ मिलेंगी।" },
    blocks: [{ k: "widget", id: "quiz" }]
  },
  {
    id: "closing", nav: { en: "The closing verses", hi: "अंतिम श्लोक" },
    kicker: { en: "Chapter 7", hi: "अध्याय 7" },
    title: { en: "What real worship is", hi: "असली पूजा क्या है" },
    lede: { en: "When the list is over, Devī asks one more question, and the answer turns religion inside out.", hi: "सूची पूरी होने पर देवी एक और प्रश्न पूछती हैं, और उत्तर धर्म को भीतर की ओर पलट देता है।" },
    blocks: [
      { k: "p", en: "If reality is as you say, the Goddess asks, then who is the mantra recited to, and what is the recitation? Who is meditated on, who is worshipped, who is pleased by it? To whom is the fire-offering made (verses 142 to 144)? Bhairava’s answer keeps every one of the old words and gives each a new meaning. What follows are our plain readings of those verses.", hi: "देवी पूछती हैं: अगर सत्य वैसा ही है जैसा आप कहते हैं, तो जप किसका होता है, और जप क्या है? ध्यान किसका, पूजा किसकी, तृप्त कौन होता है? आहुति किसे दी जाती है (श्लोक 142 से 144)? भैरव का उत्तर हर पुराने शब्द को बनाए रखता है और हर एक को नया अर्थ देता है। आगे उन श्लोकों की हमारी सरल व्याख्या है।" },
      { k: "verse", v: [145] },
      { k: "p", en: "<strong>Japa</strong>, recitation, is not counting beads. It is turning attention again and again toward the highest state. The mantra being recited is the sound that sounds by itself.", hi: "<strong>जप</strong> माला गिनना नहीं है। जप है ध्यान को बार-बार परम अवस्था की ओर मोड़ना। जिस मंत्र का जप होता है, वह वही नाद है जो अपने आप गूँजता है।" },
      { k: "verse", v: [146] },
      { k: "p", en: "<strong>Dhyāna</strong>, meditation, is an understanding that does not waver, with no form and no support. It is not picturing a deity with a body, eyes, face and hands.", hi: "<strong>ध्यान</strong> वह बुद्धि है जो डगमगाती नहीं, जिसका न कोई आकार है न सहारा। ध्यान शरीर, आँख, मुख और हाथों वाले किसी देवता की कल्पना करना नहीं है।" },
      { k: "verse", v: [147] },
      { k: "p", en: "<strong>Pūjā</strong>, worship, is not done with flowers and the like. It is a mind held steady in the great sky that is free of thought, and dissolving there with reverence.", hi: "<strong>पूजा</strong> फूल आदि से नहीं होती। पूजा है मन को उस महा-आकाश में स्थिर रखना जो विकल्प से मुक्त है, और आदर के साथ वहीं लीन हो जाना।" },
      { k: "verse", v: [149, 153] },
      { k: "p", en: "<strong>Homa</strong>, the fire-offering, is pouring the elements, the senses, their objects and the mind itself into the fire of the great emptiness, with awareness as the ladle. And in the end, the worshipper, the worshipped and the things offered are all one. So where, he asks, is there any worship?", hi: "<strong>होम</strong> है तत्त्वों, इंद्रियों, उनके विषयों और खुद मन को महाशून्य की अग्नि में उँड़ेल देना, जहाँ चेतना ही करछुल है। और अंत में पूजने वाला, पूज्य और चढ़ाई जाने वाली चीज़ें सब एक हैं। तो फिर, वे पूछते हैं, पूजन कहाँ है?" },
      { k: "verse", v: [154, 155, 156] },
      { k: "p", en: "Then the text returns to where it started: the breath. The breath goes out and comes in by itself, 21,600 times in a day and a night. This, says Bhairava, is the recitation of the Goddess that everyone is already doing. It is easy to have, and hard only for the dull to notice.", hi: "फिर ग्रंथ वहीं लौटता है जहाँ से चला था: साँस पर। साँस अपने आप बाहर जाती और भीतर आती है, एक दिन-रात में 21,600 बार। भैरव कहते हैं कि यही देवी का वह जप है जो हर कोई पहले से कर रहा है। यह सहज सुलभ है, बस जड़ बुद्धि के लिए इसे देख पाना कठिन है।" },
      { k: "claim", g: "solid", s: ["gretil"],
        en: "The arithmetic is simple and checkable: 21,600 breaths in 24 hours is 15 breaths a minute, which is an ordinary resting rate for an adult. The number is traditional, and it is also realistic.",
        hi: "हिसाब सीधा है और जाँचा जा सकता है: 24 घंटों में 21,600 साँसें यानी एक मिनट में 15 साँसें, जो किसी वयस्क की सामान्य विश्राम-गति है। संख्या पारंपरिक है, और यथार्थ भी।" },
      { k: "h", en: "Three honest footnotes", hi: "तीन ईमानदार टिप्पणियाँ" },
      { k: "list", items: [
        { en: "<strong>The summary verses.</strong> Verses 136 to 138, just before the closing, sum up the view: all pleasure and pain come through the senses; knower and known are one; and when mind, awareness, energy and the limited self all fall quiet, that is Bhairava. Some editions count these among the 112.", hi: "<strong>सार के श्लोक।</strong> समापन से ठीक पहले के श्लोक 136 से 138 दृष्टि का सार देते हैं: सारा सुख-दुख इंद्रियों के रास्ते आता है; जानने वाला और जाना गया एक हैं; और जब मन, चेतना, शक्ति और सीमित ‘मैं’ सब शांत हो जाते हैं, वही भैरव है। कुछ संस्करण इन्हें भी 112 में गिनते हैं।" },
        { en: "<strong>The promises.</strong> Verses 140 and 141 promise powers and freedom from ageing. We read these as the customary praise at the end of a scripture, not as claims to test with your body.", hi: "<strong>वादे।</strong> श्लोक 140 और 141 सिद्धियों और जरा से मुक्ति का वादा करते हैं। हम इन्हें शास्त्र के अंत की पारंपरिक स्तुति की तरह पढ़ते हैं, अपने शरीर पर परखने लायक दावों की तरह नहीं।" },
        { en: "<strong>The secrecy.</strong> Verses 157 to 160 say this teaching must not be given to the cruel or the undevoted, only to the steady and sincere. It has been in print since 1918 and in every bookshop since the 1950s, so the secret is long out. We take the verses as a reminder of the spirit in which to approach it.", hi: "<strong>गोपनीयता।</strong> श्लोक 157 से 160 कहते हैं कि यह शिक्षा क्रूर या अश्रद्धालु को नहीं, केवल स्थिर और सच्चे को दी जाए। यह 1918 से छपी हुई है और 1950 के दशक से हर किताब की दुकान में है, तो रहस्य कब का खुल चुका। हम इन श्लोकों को यह याद दिलाने वाला मानते हैं कि इसके पास किस भाव से जाना चाहिए।" }
      ] },
      { k: "verse", v: [161, 162] },
      { k: "p", en: "The text ends as it began, with the Goddess. She says she is completely satisfied, that today she has understood the heart of all the teachings, and she embraces Śiva. Question and answer, energy and awareness, were never two.", hi: "ग्रंथ वैसे ही समाप्त होता है जैसे शुरू हुआ था, देवी के साथ। वे कहती हैं कि वे पूरी तरह तृप्त हैं, कि आज उन्होंने सारी शिक्षाओं का हृदय समझ लिया, और वे शिव के गले लग जाती हैं। प्रश्न और उत्तर, शक्ति और चेतना, कभी दो थे ही नहीं।" }
    ]
  },
  {
    id: "science", nav: { en: "The science", hi: "विज्ञान" },
    kicker: { en: "Chapter 8", hi: "अध्याय 8" },
    title: { en: "What research does and does not show", hi: "शोध क्या दिखाता है और क्या नहीं" },
    lede: { en: "We grade our own side as hard as anyone else’s. Meditation research is real, useful, and much more modest than the headlines.", hi: "हम अपने पक्ष को भी उतनी ही सख़्ती से परखते हैं जितना किसी और के। ध्यान पर शोध असली है, काम का है, और सुर्खियों से कहीं ज़्यादा विनम्र है।" },
    blocks: [
      { k: "gradekey" },
      { k: "claim", g: "solid", s: ["goyal"],
        en: "Structured mindfulness programmes give small to moderate improvements in anxiety, depression and pain. A 2014 review in JAMA Internal Medicine pooled 47 trials with 3,515 participants and found moderate evidence for these effects. It found no evidence that meditation programmes were better than active treatments such as medication, exercise or other behavioural therapies.",
        hi: "व्यवस्थित माइंडफुलनेस कार्यक्रम घबराहट, अवसाद और दर्द में हल्के से मध्यम सुधार देते हैं। JAMA Internal Medicine की 2014 की एक समीक्षा ने 3,515 प्रतिभागियों वाले 47 ट्रायल मिलाकर इन प्रभावों का मध्यम स्तर का प्रमाण पाया। उसे यह प्रमाण नहीं मिला कि ध्यान के कार्यक्रम दवा, व्यायाम या दूसरी व्यवहार-चिकित्साओं जैसे सक्रिय उपचारों से बेहतर हैं।" },
      { k: "claim", g: "solid", s: ["kuyken"],
        en: "For people with recurrent depression, mindfulness-based cognitive therapy lowers the risk of relapse. An analysis of 1,258 patients found about a 31% lower risk over 60 weeks compared with not receiving it (hazard ratio 0.69). This is a clinical course led by trained staff, not self-practice from a website.",
        hi: "बार-बार लौटने वाले अवसाद में माइंडफुलनेस-आधारित कॉग्निटिव थेरेपी दोबारा बीमार पड़ने का जोखिम घटाती है। 1,258 मरीज़ों के विश्लेषण में, इसे न पाने वालों की तुलना में 60 हफ़्तों में जोखिम लगभग 31% कम मिला (हैज़र्ड रेशियो 0.69)। यह प्रशिक्षित लोगों द्वारा चलाया जाने वाला क्लिनिकल कोर्स है, किसी वेबसाइट से खुद किया गया अभ्यास नहीं।" },
      { k: "claim", g: "early", s: ["zaccaro"],
        en: "Slow breathing, under ten breaths a minute, shifts the body toward calm: a 2018 systematic review found increased heart-rate variability along with changes in brain activity and mood. Only 15 studies met its standards, all in healthy people, so this is promising and not settled.",
        hi: "धीमी साँस, एक मिनट में दस से कम, शरीर को शांति की ओर ले जाती है: 2018 की एक व्यवस्थित समीक्षा ने हृदय-गति की परिवर्तनशीलता में बढ़त के साथ मस्तिष्क-गतिविधि और मनोदशा में बदलाव पाए। उसके मानकों पर सिर्फ़ 15 अध्ययन खरे उतरे, सब स्वस्थ लोगों पर, इसलिए यह उम्मीद जगाने वाला है, तय नहीं।" },
      { k: "claim", g: "debated", s: ["fox", "kral"],
        en: "“Meditation changes the structure of your brain.” A 2014 meta-analysis of 21 studies found differences in several brain regions in meditators, and also warned about publication bias and weak methods. In 2022 the largest controlled trial so far, with 218 people, found no structural brain changes after an eight-week mindfulness course.",
        hi: "“ध्यान आपके मस्तिष्क की बनावट बदल देता है।” 2014 के 21 अध्ययनों के मेटा-विश्लेषण ने ध्यान करने वालों के मस्तिष्क के कई हिस्सों में अंतर पाया, और साथ ही प्रकाशन-पक्षपात और कमज़ोर विधियों की चेतावनी भी दी। 2022 में अब तक के सबसे बड़े नियंत्रित ट्रायल ने, 218 लोगों पर, आठ हफ़्ते के माइंडफुलनेस कोर्स के बाद मस्तिष्क की बनावट में कोई बदलाव नहीं पाया।" },
      { k: "claim", g: "debated", s: ["vandam"],
        en: "Much of what is said about meditation runs ahead of the evidence. In 2018 fifteen researchers published “Mind the Hype”, pointing out that ‘mindfulness’ is defined in many inconsistent ways, that many studies are small and poorly controlled, and that harms are rarely measured.",
        hi: "ध्यान के बारे में जो कहा जाता है उसका बड़ा हिस्सा प्रमाण से आगे दौड़ता है। 2018 में पंद्रह शोधकर्ताओं ने “Mind the Hype” छापा, जिसमें बताया गया कि ‘माइंडफुलनेस’ की परिभाषाएँ कई और बेमेल हैं, कई अध्ययन छोटे और ढीले नियंत्रण वाले हैं, और नुकसान कम ही नापे जाते हैं।" },
      { k: "claim", g: "early", s: ["goyal", "vandam"],
        en: "The 112 methods themselves are untested. We have not found clinical trials of Vijñāna Bhairava practices as a set. Nearly all the research above concerns modern, secular mindfulness courses, which come from a different, Buddhist-derived family of practice. Some of the 112 look similar to what has been studied, such as watching the breath; many do not.",
        hi: "खुद ये 112 विधियाँ परखी नहीं गई हैं। विज्ञान भैरव के अभ्यासों के समूह पर क्लिनिकल ट्रायल हमें नहीं मिले। ऊपर का लगभग सारा शोध आधुनिक, धर्मनिरपेक्ष माइंडफुलनेस कोर्सों पर है, जो बौद्ध-मूल के एक अलग अभ्यास-परिवार से आते हैं। 112 में से कुछ उनसे मिलती-जुलती हैं जिन पर शोध हुआ है, जैसे साँस को देखना; बहुत-सी नहीं मिलतीं।" },
      { k: "note", en: "So what can this site honestly claim? That these are old, carefully observed experiments in attention, that many people over a thousand years have found them worth doing, and that you can test them on yourself in two minutes. Nothing here treats any illness. If you are unwell, see a clinician, and bring your practice along as a companion, not a cure.", hi: "तो यह साइट ईमानदारी से क्या दावा कर सकती है? यह कि ये ध्यान के पुराने, बारीकी से देखे गए प्रयोग हैं, कि हज़ार साल में बहुत-से लोगों ने इन्हें करने लायक पाया, और कि आप इन्हें दो मिनट में खुद पर परख सकते हैं। यहाँ की कोई चीज़ किसी बीमारी का इलाज नहीं है। आप अस्वस्थ हों तो चिकित्सक को दिखाइए, और अपने अभ्यास को साथी की तरह साथ रखिए, इलाज की तरह नहीं।" }
    ]
  },
  {
    id: "myths", nav: { en: "Myths", hi: "मिथक" },
    kicker: { en: "Chapter 9", hi: "अध्याय 9" },
    title: { en: "Eight things people say", hi: "आठ बातें जो लोग कहते हैं" },
    lede: { en: "Tap a card to turn it over.", hi: "कार्ड पलटने के लिए उसे दबाइए।" },
    blocks: [{ k: "widget", id: "myths" }]
  },
  {
    id: "shadow", nav: { en: "The shadow", hi: "छाया" },
    kicker: { en: "Chapter 10", hi: "अध्याय 10" },
    title: { en: "The shadow: when practice hurts", hi: "छाया: जब अभ्यास चोट करे" },
    lede: { en: "Risks get a real chapter here, not a footnote. Meditation is strong enough to help, so it is strong enough to harm.", hi: "यहाँ जोखिमों को पूरा अध्याय मिलता है, फ़ुटनोट नहीं। ध्यान इतना असरदार है कि मदद करे, इसलिए इतना असरदार भी है कि नुकसान कर सके।" },
    blocks: [
      { k: "claim", g: "solid", s: ["farias"],
        en: "Unwanted effects are not rare. A 2020 systematic review covered 83 studies with 6,703 participants. Overall, 8.3% of participants had an adverse event; the figure was 3.7% in experiments and 33.2% in observational studies. Anxiety, depression and cognitive disturbances were the most common, and they also occurred in people with no history of mental-health problems.",
        hi: "अनचाहे असर दुर्लभ नहीं हैं। 2020 की एक व्यवस्थित समीक्षा में 6,703 प्रतिभागियों वाले 83 अध्ययन शामिल थे। कुल मिलाकर 8.3% प्रतिभागियों को कोई प्रतिकूल असर हुआ; प्रयोगों में यह आँकड़ा 3.7% और अवलोकन-अध्ययनों में 33.2% था। घबराहट, अवसाद और सोच-समझ की गड़बड़ियाँ सबसे आम थीं, और ये उन लोगों में भी हुईं जिन्हें पहले कोई मानसिक तकलीफ़ नहीं थी।" },
      { k: "claim", g: "solid", s: ["goldberg"],
        en: "In a population-based US survey of 434 people who had meditated, about a third (32.3%) reported at least one meditation-related adverse effect, 10.4% had effects lasting a month or more, and 10.6% reported some impairment in daily functioning. Anxiety, re-experiencing of trauma and emotional sensitivity were most common. People with difficult childhoods were at higher risk. Those affected were, on average, still as glad to have meditated as everyone else.",
        hi: "अमेरिका के एक जनसंख्या-आधारित सर्वे में, ध्यान कर चुके 434 लोगों में से लगभग एक-तिहाई (32.3%) ने ध्यान से जुड़ा कम से कम एक प्रतिकूल असर बताया, 10.4% में असर एक महीने या उससे ज़्यादा रहा, और 10.6% ने रोज़ के कामकाज में कुछ बाधा बताई। घबराहट, पुराने आघात का दोबारा उभरना और भावनात्मक संवेदनशीलता सबसे आम थे। कठिन बचपन वालों में जोखिम ज़्यादा था। जो प्रभावित हुए, वे औसतन फिर भी ध्यान करने से उतने ही खुश थे जितने बाकी।" },
      { k: "claim", g: "solid", s: ["britton"],
        en: "Even in a well-run clinical mindfulness course (96 people), careful interviews found that 58% had at least one meditation-related effect that felt negative, 37% had one that affected their functioning, and 6 to 14% had lasting bad effects, linked to signs of over-arousal and dissociation. The authors note these rates are similar to other psychological treatments.",
        hi: "अच्छे ढंग से चलाए गए एक क्लिनिकल माइंडफुलनेस कोर्स (96 लोग) में भी, ध्यान से किए गए साक्षात्कारों में पाया गया कि 58% को ध्यान से जुड़ा कम से कम एक ऐसा असर हुआ जो नकारात्मक लगा, 37% के कामकाज पर असर पड़ा, और 6 से 14% को टिकने वाले बुरे असर हुए, जो अति-उत्तेजना और डिसोसिएशन के लक्षणों से जुड़े थे। लेखक कहते हैं कि ये दरें दूसरे मनोवैज्ञानिक उपचारों जैसी ही हैं।" },
      { k: "claim", g: "solid", s: ["lindahl"],
        en: "The “Varieties of Contemplative Experience” study at Brown University interviewed Western Buddhist meditators and teachers and catalogued 59 kinds of challenging experience in seven areas: thinking, perception, emotion, the body, motivation, the sense of self, and social life. Some were brief and mild. Some were severe and long-lasting. The same experience could be welcomed by one person and feared by another.",
        hi: "ब्राउन यूनिवर्सिटी के “Varieties of Contemplative Experience” अध्ययन ने पश्चिमी बौद्ध साधकों और शिक्षकों से बात की और सात क्षेत्रों में 59 तरह के कठिन अनुभव दर्ज किए: सोच, बोध, भावना, शरीर, प्रेरणा, ‘मैं’ का एहसास और सामाजिक जीवन। कुछ थोड़ी देर के और हल्के थे। कुछ गंभीर और लंबे समय तक रहने वाले। एक ही अनुभव किसी के लिए स्वागत-योग्य और किसी के लिए डरावना हो सकता था।" },
      { k: "h", en: "Who should go gently, or with a teacher or clinician", hi: "किसे सँभलकर, या गुरु अथवा चिकित्सक के साथ, चलना चाहिए" },
      { k: "list", items: [
        { en: "Anyone with a history of psychosis, mania or bipolar disorder, or with a close family history of these.", hi: "जिन्हें कभी साइकोसिस, मेनिया या बाइपोलर रहा हो, या जिनके करीबी परिवार में ऐसा रहा हो।" },
        { en: "Anyone with unhealed trauma, PTSD, or a tendency to dissociate or feel unreal.", hi: "जिनका कोई आघात अभी भरा नहीं, जिन्हें PTSD हो, या जिन्हें खुद से कट जाने या अवास्तविक लगने की प्रवृत्ति हो।" },
        { en: "Anyone in a severe depression or having thoughts of self-harm. Get help first; practice can wait.", hi: "जो गहरे अवसाद में हों या जिन्हें खुद को नुकसान पहुँचाने के विचार आते हों। पहले मदद लीजिए; अभ्यास इंतज़ार कर सकता है।" },
        { en: "Anyone with epilepsy, heart or blood-pressure conditions, or who is pregnant: avoid breath-holding, spinning and strong energy practices.", hi: "जिन्हें मिर्गी, दिल या ब्लड प्रेशर की तकलीफ़ हो, या जो गर्भवती हों: साँस रोकने, घूमने और तेज़ ऊर्जा वाले अभ्यासों से बचिए।" },
        { en: "Anyone planning long or intensive practice, such as hours a day or a retreat. Most serious difficulties in the research came with intensity. Do that only with experienced guidance.", hi: "जो लंबा या तीव्र अभ्यास करने की सोच रहे हों, जैसे दिन में कई घंटे या शिविर। शोध में ज़्यादातर गंभीर कठिनाइयाँ तीव्रता के साथ आईं। वह केवल अनुभवी मार्गदर्शन में कीजिए।" }
      ] },
      { k: "h", en: "Breath: the specific cautions", hi: "साँस: खास सावधानियाँ" },
      { k: "p", en: "Several methods involve the pause between breaths. On this site that always means noticing a pause that is already there, or waiting two or three comfortable seconds. It never means forcing a long hold. Never practise breath-holding in or near water, while driving, or standing where a faint could injure you. Fast or forced breathing can cause dizziness, tingling and panic; none of the practices here ask for it. If you feel light-headed, stop and breathe normally.", hi: "कई विधियों में साँसों के बीच का ठहराव आता है। इस साइट पर इसका अर्थ हमेशा उस ठहराव को देखना है जो पहले से है, या दो-तीन सेकंड आराम से रुकना। इसका अर्थ कभी ज़बरदस्ती लंबा रोकना नहीं है। पानी में या पानी के पास, गाड़ी चलाते समय, या ऐसी जगह खड़े होकर जहाँ बेहोश होने पर चोट लग सकती हो, साँस रोकने का अभ्यास कभी मत कीजिए। तेज़ या ज़बरदस्ती की साँस से चक्कर, झुनझुनी और घबराहट हो सकती है; यहाँ का कोई अभ्यास वैसा नहीं माँगता। सिर हल्का लगे तो रुकिए और सामान्य साँस लीजिए।" },
      { k: "h", en: "Signs to stop", hi: "रुकने के संकेत" },
      { k: "list", items: [
        { en: "Panic, or dread that does not settle when you stop.", hi: "घबराहट या भय, जो रुकने पर भी शांत न हो।" },
        { en: "Feeling unreal, far away or cut off from your body in a way that frightens you or lasts after the session.", hi: "खुद का अवास्तविक, दूर या शरीर से कटा हुआ लगना, ऐसा कि डर लगे या अभ्यास के बाद भी बना रहे।" },
        { en: "Old traumatic memories flooding back.", hi: "पुराने आघात की यादों का उमड़ आना।" },
        { en: "Days of poor sleep, agitation, or unusual beliefs about yourself or your powers.", hi: "कई दिनों तक खराब नींद, बेचैनी, या अपने बारे में या अपनी शक्तियों के बारे में असामान्य धारणाएँ।" }
      ] },
      { k: "p", en: "If any of these happen: stop the practice. Open your eyes. Feel your feet on the floor. Walk, eat something, do ordinary physical work, talk to someone you trust. Do not try to ‘push through’. If it does not ease within a day or two, or it is severe, see a mental-health professional and tell them plainly that it began with meditation.", hi: "इनमें से कुछ भी हो तो: अभ्यास रोक दीजिए। आँखें खोलिए। फ़र्श पर अपने पैर महसूस कीजिए। चलिए, कुछ खाइए, कोई साधारण शारीरिक काम कीजिए, किसी भरोसेमंद से बात कीजिए। ‘झेलकर पार निकलने’ की कोशिश मत कीजिए। अगर एक-दो दिन में आराम न आए, या हालत गंभीर हो, तो मानसिक स्वास्थ्य के जानकार को दिखाइए और साफ़ बताइए कि यह ध्यान से शुरू हुआ।" },
      { k: "help" },
      { k: "h", en: "The teacher question", hi: "गुरु का सवाल" },
      { k: "p", en: "This tradition honours the teacher, and the text itself says the teaching is for those devoted to their teachers (verses 158 and 159). A good teacher is a real protection: someone who has walked the ground and can tell a passing storm from a real problem. But devotion can also be exploited. In many spiritual communities, across traditions, trust in a teacher has been used for money, sex and control.", hi: "यह परंपरा गुरु का सम्मान करती है, और ग्रंथ खुद कहता है कि यह शिक्षा गुरु-भक्तों के लिए है (श्लोक 158 और 159)। अच्छा गुरु असली सुरक्षा है: ऐसा व्यक्ति जो इस ज़मीन पर चल चुका है और गुज़रते तूफ़ान और असली समस्या में फ़र्क बता सकता है। पर भक्ति का शोषण भी हो सकता है। कई आध्यात्मिक समुदायों में, हर परंपरा में, गुरु पर भरोसे का इस्तेमाल पैसे, सेक्स और नियंत्रण के लिए हुआ है।" },
      { k: "list", items: [
        { en: "A sound teacher makes you more independent over time, not less.", hi: "सही गुरु समय के साथ आपको ज़्यादा स्वतंत्र बनाता है, कम नहीं।" },
        { en: "Be wary of anyone who asks for secrecy from your family, for sexual access, for large sums, or for obedience beyond the practice.", hi: "उससे सावधान रहिए जो परिवार से बातें छिपाने को कहे, यौन संबंध माँगे, बड़ी रकम माँगे, या अभ्यास से आगे की आज्ञाकारिता माँगे।" },
        { en: "Be wary of anyone who cannot be questioned, or who explains every harm as your ego or your karma.", hi: "उससे सावधान रहिए जिससे सवाल नहीं पूछे जा सकते, या जो हर नुकसान को आपका अहंकार या आपका कर्म बता देता है।" },
        { en: "The text’s own test is a good one: does the practice leave you fuller and freer, day by day?", hi: "ग्रंथ की अपनी कसौटी अच्छी है: क्या अभ्यास आपको दिन-ब-दिन ज़्यादा भरा और ज़्यादा मुक्त छोड़ता है?" }
      ] },
      { k: "note", en: "This site is education. It is not medical or psychological advice, not therapy, and not a substitute for a teacher or a clinician.", hi: "यह साइट शिक्षा है। यह चिकित्सा या मनोवैज्ञानिक सलाह नहीं, थेरेपी नहीं, और गुरु या चिकित्सक का विकल्प नहीं।" }
    ]
  },
  {
    id: "sources", nav: { en: "Sources", hi: "स्रोत" },
    kicker: { en: "Chapter 11", hi: "अध्याय 11" },
    title: { en: "Sources, and thanks to the tradition", hi: "स्रोत, और परंपरा का आभार" },
    lede: { en: "This knowledge has owners: the tradition that kept it alive, and the people who gave their lives to reading it properly.", hi: "इस ज्ञान के वारिस हैं: वह परंपरा जिसने इसे जीवित रखा, और वे लोग जिन्होंने इसे ठीक से पढ़ने में जीवन लगाया।" },
    blocks: [
      { k: "p", en: "The Vijñāna Bhairava was kept, copied and taught for a thousand years by the Śaiva masters of Kashmir. <strong>Abhinavagupta</strong> and <strong>Kṣemarāja</strong> placed it among their authorities. In the 20th century <strong>Swami Lakshmanjoo</strong> (1907–1991) of Srinagar, the last great master of the living oral tradition, taught it to Indian and Western students, and most modern translations trace back to his teaching in some way.", hi: "विज्ञान भैरव को कश्मीर के शैव आचार्यों ने हज़ार साल तक सँभाला, लिखा और सिखाया। <strong>अभिनवगुप्त</strong> और <strong>क्षेमराज</strong> ने इसे अपने प्रमाण-ग्रंथों में रखा। बीसवीं सदी में श्रीनगर के <strong>स्वामी लक्ष्मणजू</strong> (1907–1991) ने, जो जीवित मौखिक परंपरा के अंतिम महान आचार्य थे, इसे भारतीय और पश्चिमी शिष्यों को सिखाया, और ज़्यादातर आधुनिक अनुवाद किसी न किसी रूप में उन्हीं की शिक्षा से जुड़ते हैं।", s: ["lakshmanjoo", "iep"] },
      { k: "p", en: "For what the verses actually say, read the scholars: <strong>Jaideva Singh</strong>, <strong>Lilian Silburn</strong>, <strong>Bettina Bäumer</strong>, <strong>Mark Dyczkowski</strong> and <strong>Christopher Wallis</strong>. For how the text reached millions, thank <strong>Paul Reps</strong> and <strong>Osho</strong>, while knowing that theirs are free renderings. We have quoted none of their translations. Every rendering on this site was written fresh, and every mistake in them is ours.", hi: "श्लोक वास्तव में क्या कहते हैं, इसके लिए विद्वानों को पढ़िए: <strong>जयदेव सिंह</strong>, <strong>लिलियन सिल्बर्न</strong>, <strong>बेटिना बॉयमर</strong>, <strong>मार्क डिच्कोव्स्की</strong> और <strong>क्रिस्टोफ़र वालिस</strong>। ग्रंथ लाखों तक कैसे पहुँचा, इसके लिए <strong>पॉल रेप्स</strong> और <strong>ओशो</strong> का धन्यवाद, यह जानते हुए कि उनके रूप मुक्त रूपांतर हैं। हमने इनमें से किसी का अनुवाद उद्धृत नहीं किया। इस साइट की हर व्याख्या नए सिरे से लिखी गई है, और उनमें हर गलती हमारी है।", s: ["singh", "silburn", "baumer", "dyczkowski", "wallis", "reps", "osho"] },
      { k: "note", en: "How the 112 were written: from the Sanskrit of the GRETIL e-text, read with general knowledge of how the tradition explains it, and put into simple words. This was not done by a trained Sanskritist. Entries marked “needs scholar check” are ones we are unsure of. Corrections are welcome.", hi: "ये 112 कैसे लिखी गईं: GRETIL ई-पाठ की संस्कृत से, परंपरा की व्याख्या की सामान्य जानकारी के साथ पढ़कर, सरल शब्दों में। यह काम किसी प्रशिक्षित संस्कृतज्ञ ने नहीं किया। जिन पर “विद्वान से जाँच ज़रूरी” लिखा है, उन पर हम खुद पक्के नहीं हैं। सुधार का स्वागत है।" },
      { k: "widget", id: "sources" }
    ]
  }
];

var VBT_HELP = {
  title: { en: "If you need help now", hi: "अगर अभी मदद चाहिए" },
  items: [
    { en: "<strong>India:</strong> Tele MANAS, the Government of India’s free mental-health line. Dial <strong>14416</strong>, any time.", hi: "<strong>भारत:</strong> टेली मानस, भारत सरकार की निःशुल्क मानसिक स्वास्थ्य हेल्पलाइन। किसी भी समय <strong>14416</strong> डायल कीजिए।", s: "telemanas" },
    { en: "<strong>After meditation difficulties:</strong> Cheetah House offers information and support from people who study exactly this.", hi: "<strong>ध्यान के बाद की कठिनाइयों में:</strong> Cheetah House उन लोगों की ओर से जानकारी और सहारा देता है जो ठीक इसी का अध्ययन करते हैं।", s: "cheetah" },
    { en: "<strong>In an emergency</strong> or if you might harm yourself, contact local emergency services or go to the nearest hospital.", hi: "<strong>आपात स्थिति में</strong>, या अगर आप खुद को नुकसान पहुँचा सकते हों, तो स्थानीय आपात सेवा से संपर्क कीजिए या नज़दीकी अस्पताल जाइए।" }
  ]
};
