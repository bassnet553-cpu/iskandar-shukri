// سكندر رفيقك التعليمي — بوت تلجرام تفاعلي على Cloudflare Worker
// السر TELEGRAM_TOKEN يُضبط في إعدادات Worker ولا يُكتب هنا أبداً.
const PLATFORM = "https://iskandar-edu.netlify.app";
const AI_PROXY = "https://iskandar-ai.bassnet553.workers.dev/";

const TOPICS = [
  ["➗ الرياضيات", ["الكسور", "المعادلات الخطية", "نظرية فيثاغورس", "المشتقة", "الاحتمالات"]],
  ["⚛️ الفيزياء", ["قوانين نيوتن", "قانون أوم", "الطاقة الحركية", "الموجات", "الجاذبية"]],
  ["🧪 الكيمياء", ["الجدول الدوري", "الروابط الكيميائية", "الأحماض والقواعد", "المول", "التفاعلات الكيميائية"]],
  ["🧬 الأحياء", ["الخلية", "التمثيل الضوئي", "الحمض النووي", "الجهاز الهضمي", "الوراثة"]],
  ["📖 العربية", ["الفاعل", "المبتدأ والخبر", "كان وأخواتها", "إن وأخواتها", "الاستعارة"]],
  ["🔤 الإنجليزية", ["Present simple", "Past simple", "Present perfect", "Passive voice", "Conditionals"]],
  ["💻 الحاسوب", ["الخوارزميات", "الذكاء الاصطناعي", "الأمن السيبراني", "قواعد البيانات", "الشبكات"]],
  ["🌍 التاريخ والجغرافيا", ["الحضارة الإسلامية", "الدولة العباسية", "المناخ", "البراكين", "الخرائط"]],
];

const QUIZ = [
  ["ما ناتج 7 × 8؟", ["54", "56", "64", "48"], 1, "7 × 8 = 56."],
  ["ما وحدة قياس القوة؟", ["الجول", "الواط", "النيوتن", "الأمبير"], 2, "وحدة القوة هي النيوتن."],
  ["أين تحدث عملية التمثيل الضوئي غالباً؟", ["الجذور", "الأوراق", "الساق", "الأزهار"], 1, "تحدث غالباً في البلاستيدات الخضراء داخل الأوراق."],
  ["ما رمز عنصر الأكسجين؟", ["Ox", "O", "Og", "Om"], 1, "رمز الأكسجين هو O."],
  ["ما الفاعل في: كتبَ الطالبُ الدرسَ؟", ["كتب", "الدرس", "الطالب", "لا يوجد"], 2, "الطالب هو من قام بالفعل."],
  ["Choose the correct sentence:", ["She go to school", "She goes to school", "She going school", "She gone school"], 1, "With she, the present simple verb takes s: goes."],
  ["ما أكبر كوكب في المجموعة الشمسية؟", ["زحل", "نبتون", "المشتري", "الأرض"], 2, "المشتري هو أكبر الكواكب."],
  ["إذا كان س + 5 = 12، فما قيمة س؟", ["5", "6", "7", "8"], 2, "نطرح 5 من الطرفين: س = 7."],
  ["ما العضو المسؤول عن ضخ الدم؟", ["الكبد", "القلب", "الرئة", "الكلى"], 1, "القلب يضخ الدم إلى الجسم."],
  ["ما عاصمة اليابان؟", ["سيول", "بكين", "طوكيو", "بانكوك"], 2, "عاصمة اليابان طوكيو."],
  ["ما صيغة الماء؟", ["CO2", "H2O", "O2", "NaCl"], 1, "جزيء الماء H2O."],
  ["ما الجهاز الذي يحوّل الطاقة الكهربائية إلى ضوء غالباً؟", ["المصباح", "المحرك", "المولد", "البطارية"], 0, "المصباح يحوّل الكهرباء إلى ضوء وحرارة."],
];

async function tg(env, method, payload) {
  const r = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_TOKEN}/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload || {}),
  });
  return r.json().catch(() => ({}));
}

async function ai(prompt, timeoutMs = 22000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const r = await fetch(AI_PROXY, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt: prompt.slice(0, 11000) }),
      signal: ctrl.signal,
    });
    const d = await r.json().catch(() => ({}));
    return (d.text || "").trim();
  } finally {
    clearTimeout(timer);
  }
}

const btn = (text, callback_data) => ({ text, callback_data });
const urlBtn = (text, url) => ({ text, url });
const appBtn = (text = "🚀 افتح المنصة") => ({ text, web_app: { url: PLATFORM } });

function mainMenu() {
  return {
    inline_keyboard: [
      [btn("🔎 ابحث واشرح", "search"), btn("🤖 اسأل سكندر", "ask")],
      [btn("📚 دروس جاهزة", "lessons"), btn("🧪 المختبر 3D", "lab")],
      [btn("✏️ اختبار سريع", "quiz"), btn("🎮 سباق المعرفة", "game")],
      [btn("📝 لخّص نصاً", "summary"), btn("🌳 مخطط شجري", "tree")],
      [btn("🌐 ترجم", "translate"), btn("📅 جدول مذاكرة", "plan")],
      [btn("❓ المساعدة", "help")],
      [appBtn("🚀 افتح المنصة كاملة")],
    ],
  };
}

function replyKeyboard() {
  return {
    keyboard: [
      [{ text: "🔎 ابحث واشرح" }, { text: "🤖 اسأل سكندر" }],
      [{ text: "📚 دروس جاهزة" }, { text: "🧪 المختبر 3D" }],
      [{ text: "✏️ اختبار سريع" }, { text: "🌳 مخطط شجري" }],
      [{ text: "📅 جدول مذاكرة" }, { text: "🏠 القائمة الرئيسية" }],
    ],
    resize_keyboard: true,
    is_persistent: true,
  };
}

const backMenu = () => ({ inline_keyboard: [[btn("🏠 القائمة الرئيسية", "menu"), appBtn()]] });

function escapeHtml(s) {
  return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function isHeadingLine(t) {
  return /^(🎓|🔎|📚|💡|🌳|📝|🌐|📅|✏️|🧪|🏆|❓|🤖|📌|🎯|🧠|🔬|⚗️|🌍|💻|📐|🧬|🏛️|📜|🩸|🧫|🩺|💊|📖|✅|❌|🏁|🎮)/u.test(t) && t.length <= 90 && !t.includes("http");
}

function htmlFormat(text) {
  const raw = String(text || "");
  const lines = raw.split("\n");
  const headingCount = lines.filter((l) => isHeadingLine(l.trim())).length;
  const sectioned = headingCount >= 2 || raw.length > 650;
  const out = [];
  let quote = [];
  const flushQuote = () => {
    const body = quote.join("\n").trim();
    if (body) out.push(`<blockquote expandable>${body}</blockquote>`);
    quote = [];
  };
  for (const line of lines) {
    const t = line.trim();
    if (!t) {
      if (sectioned && quote.length) quote.push("");
      else if (out.length && out[out.length - 1] !== "") out.push("");
      continue;
    }
    if (t.startsWith("> ")) {
      flushQuote();
      out.push(`<blockquote expandable>${escapeHtml(t.slice(2))}</blockquote>`);
      continue;
    }
    if (isHeadingLine(t)) {
      flushQuote();
      out.push(`<b>${escapeHtml(line)}</b>`);
      continue;
    }
    if (sectioned) {
      const sub = /^(▪️|▫️|🔹|🔸)/u.test(t);
      quote.push(sub ? `<b>${escapeHtml(line)}</b>` : escapeHtml(line));
    } else {
      out.push(escapeHtml(line));
    }
  }
  flushQuote();
  return out.join("\n").replace(/\n{3,}/g, "\n\n");
}

async function send(env, chat_id, text, reply_markup = mainMenu()) {
  return tg(env, "sendMessage", {
    chat_id,
    text: htmlFormat(String(text || "").slice(0, 3900)),
    parse_mode: "HTML",
    reply_markup,
    disable_web_page_preview: true,
  });
}

async function edit(env, chat_id, message_id, text, reply_markup = mainMenu()) {
  const r = await tg(env, "editMessageText", {
    chat_id,
    message_id,
    text: htmlFormat(String(text || "").slice(0, 3900)),
    parse_mode: "HTML",
    reply_markup,
    disable_web_page_preview: true,
  });
  if (!r.ok) return send(env, chat_id, text, reply_markup);
  return r;
}

async function typing(env, chat_id) {
  await tg(env, "sendChatAction", { chat_id, action: "typing" }).catch(() => {});
}

async function promptUser(env, chat_id, kind) {
  const prompts = {
    search: "🔎 اكتب اسم الدرس أو الموضوع الذي تريد البحث عنه وشرحه:",
    ask: "🤖 اكتب سؤالك، وسأشرحه لك خطوة خطوة:",
    summary: "📝 الصق النص أو الدرس الذي تريد تلخيصه:",
    translate: "🌐 اكتب النص الذي تريد ترجمته، واذكر اللغة إن أردت لغة معينة:",
    plan: "📅 اكتب موادك وعدد ساعات المذاكرة المتاحة يومياً، وسأصنع لك جدولاً:",
    quiztopic: "✏️ اكتب اسم الدرس الذي تريد اختباراً منه:",
    tree: "🌳 اكتب اسم الدرس أو المادة، أو الصق الملخص/النص الذي تريد تحويله إلى مخطط شجري:",
  };
  return tg(env, "sendMessage", {
    chat_id,
    text: prompts[kind] || prompts.ask,
    reply_markup: { force_reply: true, input_field_placeholder: "اكتب هنا…" },
  });
}

function cleanText(s) {
  return String(s || "").replace(/\s+/g, " ").trim();
}

function firstSentences(text, max = 900) {
  const clean = cleanText(text);
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  const end = Math.max(cut.lastIndexOf("."), cut.lastIndexOf("؟"), cut.lastIndexOf("!"));
  return (end > 300 ? cut.slice(0, end + 1) : cut) + "…";
}

async function wikiSearch(lang, query, host = "wikipedia") {
  const params = new URLSearchParams({
    action: "query",
    generator: "search",
    gsrsearch: query,
    gsrlimit: "5",
    prop: "extracts|info",
    exintro: "1",
    explaintext: "1",
    exchars: "2400",
    inprop: "url",
    format: "json",
    origin: "*",
  });
  const r = await fetch(`https://${lang}.${host}.org/w/api.php?${params}`, {
    headers: { "User-Agent": "IskandarStudyBot/2.0" },
  });
  const d = await r.json().catch(() => ({}));
  return Object.values(d.query?.pages || {})
    .filter((p) => p.extract)
    .sort((a, b) => (a.index || 99) - (b.index || 99))
    .map((p) => ({
      lang,
      host,
      pageid: p.pageid,
      title: p.title,
      extract: cleanText(p.extract),
      url: p.fullurl || `https://${lang}.${host}.org/?curid=${p.pageid}`,
    }));
}

async function searchSources(query) {
  const jobs = [
    wikiSearch("ar", query, "wikipedia").catch(() => []),
    wikiSearch("en", query, "wikipedia").catch(() => []),
    wikiSearch("ar", query, "wikibooks").catch(() => []),
    wikiSearch("ar", query, "wikiversity").catch(() => []),
  ];
  const groups = await Promise.all(jobs);
  const seen = new Set();
  const out = [];
  for (const item of groups.flat()) {
    const key = item.host + item.lang + item.pageid;
    if (!seen.has(key)) {
      seen.add(key);
      out.push(item);
    }
  }
  return out.slice(0, 6);
}

async function getPage(lang, host, pageid) {
  const params = new URLSearchParams({
    action: "query",
    pageids: String(pageid),
    prop: "extracts|info",
    explaintext: "1",
    exchars: "9000",
    inprop: "url",
    format: "json",
    origin: "*",
  });
  const r = await fetch(`https://${lang}.${host}.org/w/api.php?${params}`, {
    headers: { "User-Agent": "IskandarStudyBot/2.0" },
  });
  const d = await r.json().catch(() => ({}));
  const p = Object.values(d.query?.pages || {})[0];
  if (!p) return null;
  return {
    lang,
    host,
    pageid: p.pageid,
    title: p.title,
    extract: cleanText(p.extract),
    url: p.fullurl || `https://${lang}.${host}.org/?curid=${p.pageid}`,
  };
}

function sourceButtons(item) {
  return {
    inline_keyboard: [
      [btn("💡 اشرحه ببساطة", `ex:${item.lang}:${item.host}:${item.pageid}`), btn("✏️ اختبار من الدرس", `qz:${item.lang}:${item.host}:${item.pageid}`)],
      [btn("🌳 مخطط شجري للدرس", `tr:${item.lang}:${item.host}:${item.pageid}`)],
      [urlBtn("📖 المصدر", item.url), appBtn("🧪 مختبر ومنصة")],
      [btn("🔎 بحث آخر", "search"), btn("🏠 القائمة", "menu")],
    ],
  };
}

async function doSearch(env, chat_id, query) {
  await typing(env, chat_id);
  const results = await searchSources(query);
  if (!results.length) {
    const answer = await ai(`أنت سكندر، رفيق تعليمي عربي. اشرح الموضوع التالي شرحاً علمياً مبسطاً ومنظماً بنقاط، مع مثال وسؤال تحقق، واذكر أنك لم تجد مصدراً مباشراً في البحث: ${query}`).catch(() => "");
    return send(env, chat_id, answer || `لم أجد نتيجة مباشرة عن «${query}». جرّب كلمات أبسط أو افتح المنصة للبحث الموسع.`, {
      inline_keyboard: [[btn("🔎 بحث آخر", "search"), appBtn()], [btn("🏠 القائمة", "menu")]],
    });
  }
  const top = results[0];
  const sentences = cleanText(top.extract).split(/(?<=[.!؟])\s+/).filter((s) => s.length > 25).slice(0, 5);
  let text = `🔎 ${top.title}\n\n> ${firstSentences(top.extract, 650)}\n\n📌 أهم النقاط من المصدر:\n` +
    sentences.map((s) => `• ${firstSentences(s, 260)}`).join("\n");
  if (results.length > 1) {
    text += "\n\n📚 مصادر أخرى وجدتها:\n" + results.slice(1, 5).map((r, i) => `• ${i + 2}. ${r.title}`).join("\n");
  }
  text += `\n\n> 📖 المصدر الأساسي: ${top.url}`;
  return send(env, chat_id, text, sourceButtons(top));
}

async function explainPage(env, chat_id, lang, host, pageid) {
  await typing(env, chat_id);
  const page = await getPage(lang, host, pageid);
  if (!page) return send(env, chat_id, "تعذر جلب الدرس الآن، جرّب البحث مرة أخرى.", backMenu());
  const answer = await ai(
    `أنت سكندر، رفيق تعليمي عربي. اشرح الدرس التالي للطالب ببساطة ودقة اعتماداً على النص المصدري فقط، لا تضف حقائق من خارج النص. نسّق الرد بشكل جميل لتلجرام: أقسام متتالية مثل: 🩸 مقدمة، 🧬 الآلية، 📌 أهم النقاط، 💡 مثال، ❓ سؤال تحقق؛ تحت كل عنوان قسم نقاط تبدأ بـ • وعناوين فرعية تبدأ بـ ▪️، وسيحوّلها البوت إلى اقتباسات قابلة للطي. لا تستخدم جداول.\nالعنوان: ${page.title}\nالنص: ${page.extract.slice(0, 8000)}`
  ).catch(() => "");
  const text = answer || `💡 ${page.title}\n\n> ${firstSentences(page.extract, 700)}\n\n📌 أهم النقاط:\n` +
    cleanText(page.extract).split(/(?<=[.!؟])\s+/).filter((s) => s.length > 25).slice(0, 6).map((s) => `• ${firstSentences(s, 300)}`).join("\n");
  return send(env, chat_id, `${text}\n\n> 📖 المصدر: ${page.url}`, sourceButtons(page));
}

function normalizeAr(s) {
  return cleanText(s).replace(/[ً-ٰٟ]/g, "").replace(/[إأآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").toLowerCase();
}

function fallbackTopicQuiz(env, chat_id, page) {
  const sentences = cleanText(page.extract).split(/(?<=[.!؟])\s+/).filter((x) => x.length >= 45 && x.length <= 260);
  const sentence = sentences.find((x) => /\d/.test(x)) || sentences[0] || firstSentences(page.extract, 220);
  const words = sentence.match(/[\u0600-\u06FF]{5,}/g) || [];
  const answer = words.sort((a, b) => b.length - a.length)[0] || page.title.split(" ")[0];
  const distractors = [...new Set((cleanText(page.extract).match(/[\u0600-\u06FF]{5,}/g) || []).filter((w) => normalizeAr(w) !== normalizeAr(answer)))].slice(0, 3);
  while (distractors.length < 3) distractors.push(["الماء", "الطاقة", "الخلية"][distractors.length]);
  const options = [answer, ...distractors].sort(() => 0.5 - Math.random());
  const blanked = sentence.replace(answer, "_____");
  return tg(env, "sendPoll", {
    chat_id,
    question: `✏️ من نص «${page.title}» نفسه: أكمل الفراغ\n${blanked}`.slice(0, 290),
    options: options.map((o) => String(o).slice(0, 95)),
    type: "quiz",
    correct_option_id: options.indexOf(answer),
    explanation: `الدليل من الدرس: ${sentence}`.slice(0, 190),
    is_anonymous: false,
  });
}

async function topicQuiz(env, chat_id, lang, host, pageid) {
  await typing(env, chat_id);
  const page = await getPage(lang, host, pageid);
  if (!page || !page.extract) return send(env, chat_id, "تعذر تجهيز الاختبار الآن.", backMenu());
  const raw = await ai(
    `اصنع سؤال اختيار من متعدد واحداً من النص المصدري التالي فقط، لا من معرفتك العامة. أعد JSON فقط: {"q":"السؤال","options":["أ","ب","ج","د"],"correct":0,"evidence":"اقتباس حرفي قصير من النص يثبت الإجابة"}. يجب أن يكون evidence منسوخاً حرفياً من النص، وأن تكون الإجابة الصحيحة مذكورة أو مستنتجة مباشرة منه. إن لم تجد حقيقة واضحة أعد {}.\nالعنوان: ${page.title}\nالنص: ${page.extract.slice(0, 7000)}`,
    25000
  ).catch(() => "");
  try {
    const json = raw.slice(raw.indexOf("{"), raw.lastIndexOf("}") + 1);
    const q = JSON.parse(json);
    const options = Array.isArray(q.options) ? q.options.slice(0, 4).map(String) : [];
    const correct = Number(q.correct);
    const evidence = cleanText(q.evidence || "");
    const evidenceOk = evidence.length >= 20 && normalizeAr(page.extract).includes(normalizeAr(evidence));
    const answerOk = options[correct] && normalizeAr(evidence).includes(normalizeAr(options[correct]).split(" ")[0]);
    if (!q.q || options.length < 3 || !evidenceOk || !answerOk) throw new Error("ungrounded quiz");
    return tg(env, "sendPoll", {
      chat_id,
      question: `✏️ من «${page.title}»: ${q.q}`.slice(0, 290),
      options: options.map((o) => o.slice(0, 95)),
      type: "quiz",
      correct_option_id: correct,
      explanation: `الدليل من الدرس: ${evidence}`.slice(0, 190),
      is_anonymous: false,
    });
  } catch {
    return fallbackTopicQuiz(env, chat_id, page);
  }
}

function quizMessage(index, score = 0, game = false) {
  const q = QUIZ[index % QUIZ.length];
  const prefix = game ? "ga" : "qa";
  return {
    text: `${game ? "🎮 سباق المعرفة" : "✏️ اختبار سريع"} — السؤال ${index + 1}\nنتيجتك: ${score}\n\n${q[0]}`,
    reply_markup: {
      inline_keyboard: [
        ...q[1].map((option, i) => [btn(`${["أ", "ب", "ج", "د"][i]}) ${option}`, `${prefix}:${index}:${i}:${score}`)]),
        [btn("🏠 القائمة", "menu")],
      ],
    },
  };
}

async function answerQuiz(env, chat_id, message_id, index, choice, score, game) {
  const q = QUIZ[index % QUIZ.length];
  const correct = choice === q[2];
  const nextScore = score + (correct ? 1 : 0);
  const next = index + 1;
  const finished = next >= QUIZ.length;
  const text = `${correct ? "✅ أحسنت!" : "❌ ليست الإجابة الصحيحة."}\n${q[3]}\n\nنتيجتك الآن: ${nextScore} من ${index + 1}${finished ? `\n\n🏁 انتهت الأسئلة! نتيجتك النهائية ${nextScore}/${QUIZ.length}` : ""}`;
  return edit(env, chat_id, message_id, text, {
    inline_keyboard: finished
      ? [[btn("🔁 العب من جديد", game ? "game" : "quiz"), btn("🏠 القائمة", "menu")], [appBtn()]]
      : [[btn("➡️ السؤال التالي", `${game ? "gn" : "qn"}:${next}:${nextScore}`)], [btn("🏠 القائمة", "menu")]],
  });
}

function lessonsMenu() {
  return {
    inline_keyboard: [
      ...TOPICS.map((cat, i) => [btn(cat[0], `cat:${i}`)]),
      [btn("🔎 ابحث عن درس آخر", "search"), btn("🏠 القائمة", "menu")],
    ],
  };
}

function categoryMenu(index) {
  const cat = TOPICS[index];
  const rows = [];
  for (let i = 0; i < cat[1].length; i++) rows.push([btn(`📘 ${cat[1][i]}`, `topic:${index}:${i}`)]);
  rows.push([btn("⬅️ كل المواد", "lessons"), btn("🏠 القائمة", "menu")]);
  return { inline_keyboard: rows };
}

async function doAsk(env, chat_id, question) {
  await typing(env, chat_id);
  const answer = await ai(
    `أنت سكندر، رفيق تعليمي عربي ودود. أجب عن سؤال الطالب بدقة وبساطة، ونسّق الرد لتلجرام بشكل جميل: أقسام بعناوين قصيرة وإيموجي، وتحت كل قسم نقاط تبدأ بـ • وعناوين فرعية تبدأ بـ ▪️، مع مثال وسؤال تحقق قصير في النهاية؛ سيحوّلها البوت إلى اقتباسات قابلة للطي. لا جداول. السؤال: ${question}`
  ).catch(() => "");
  if (answer) {
    return send(env, chat_id, answer, {
      inline_keyboard: [
        [btn("🔎 ابحث في المصادر", "search"), btn("✏️ اختبرني", "quiz")],
        [appBtn(), btn("🏠 القائمة", "menu")],
      ],
    });
  }
  return doSearch(env, chat_id, question);
}

async function doSummary(env, chat_id, text) {
  await typing(env, chat_id);
  const answer = await ai(
    `لخّص النص التالي للطالب بالعربية من النص فقط، ونسّق الرد لتلجرام: أقسام 📝 الفكرة العامة، 📌 أهم النقاط، 🧠 المصطلحات المهمة، ✅ الخلاصة؛ تحت كل قسم نقاط • وعناوين فرعية ▪️، وسيحوّلها البوت إلى اقتباسات قابلة للطي. لا تضف معلومات خارج النص ولا جداول.\n\n${text.slice(0, 9000)}`
  ).catch(() => "");
  return send(env, chat_id, answer || `📝 ملخص سريع:\n\n${firstSentences(text, 1800)}`, {
    inline_keyboard: [[btn("✏️ اختبار سريع", "quiz"), appBtn()], [btn("🏠 القائمة", "menu")]],
  });
}

function fallbackTree(title, text) {
  const sentences = cleanText(text).split(/(?<=[.!؟])\s+/).filter((s) => s.length > 18).slice(0, 12);
  const branches = [];
  for (let i = 0; i < sentences.length; i += 3) branches.push(sentences.slice(i, i + 3));
  let out = `🌳 ${title}\n`;
  branches.forEach((branch, i) => {
    out += `${i === branches.length - 1 ? "└─" : "├─"} فرع ${i + 1}\n`;
    branch.forEach((s, j) => {
      out += `${i === branches.length - 1 ? "   " : "│  "}${j === branch.length - 1 ? "└─" : "├─"} ${firstSentences(s, 150)}\n`;
    });
  });
  return out.trim();
}

async function doTree(env, chat_id, input, page = null) {
  await typing(env, chat_id);
  let title = page?.title || input.slice(0, 80);
  let sourceText = page?.extract || "";
  let sourceUrl = page?.url || "";
  if (!sourceText && input.length <= 120) {
    const results = await searchSources(input).catch(() => []);
    if (results.length) {
      title = results[0].title;
      sourceText = results[0].extract;
      sourceUrl = results[0].url;
      page = results[0];
    }
  }
  if (!sourceText) sourceText = input;
  const answer = await ai(
    `حوّل المادة التالية إلى مخطط شجري نصي واضح للطالب باستخدام رموز ├─ و└─ و│. ابدأ بعنوان رئيسي، ثم 4 إلى 7 فروع رئيسية، وتحت كل فرع نقاط قصيرة دقيقة من المحتوى فقط. لا تستخدم جدولاً ولا شرحاً طويلاً خارج المخطط.\nالعنوان: ${title}\nالمحتوى: ${sourceText.slice(0, 9000)}`,
    25000
  ).catch(() => "");
  const tree = answer && answer.includes("├") ? answer : fallbackTree(title, sourceText);
  return send(env, chat_id, `${tree}${sourceUrl ? `\n\n> 📖 المصدر: ${sourceUrl}` : ""}`, {
    inline_keyboard: [
      [btn("🌳 مخطط آخر", "tree"), btn("✏️ اختبار سريع", "quiz")],
      [appBtn("🌳 مخطط بصري في المنصة"), btn("🏠 القائمة", "menu")],
    ],
  });
}

async function doTranslate(env, chat_id, text) {
  await typing(env, chat_id);
  const answer = await ai(
    `ترجم النص التالي ترجمة طبيعية دقيقة. إن كان عربياً ترجمه إلى الإنجليزية، وإن كان إنجليزياً ترجمه إلى العربية، ما لم يطلب المستخدم لغة أخرى. أعد الترجمة فقط مع شرح قصير لأي مصطلح صعب.\n\n${text.slice(0, 5000)}`
  ).catch(() => "");
  return send(env, chat_id, answer || "تعذرت الترجمة الآن، جرّب بعد قليل.", backMenu());
}

async function doPlan(env, chat_id, text) {
  await typing(env, chat_id);
  const answer = await ai(
    `اصنع جدول مذاكرة عملياً للطالب بناء على طلبه التالي، ونسّقه لتلجرام بعناوين أيام بإيموجي ونقاط • للجلسات والفواصل والمراجعة والاختبار الذاتي، بلا جداول.\nطلب الطالب: ${text}`
  ).catch(() => "");
  const fallback = `📅 خطة مذاكرة بسيطة بناء على: ${text}\n\n• جلسة 25 دقيقة تركيز + 5 دقائق راحة.\n• ابدأ بالمادة الأصعب وأنت نشيط.\n• بعد كل درس: لخّصه في 5 نقاط وحل 5 أسئلة.\n• آخر اليوم: مراجعة سريعة 15 دقيقة.\n• كل 3 أيام: اختبار شامل وتصحيح الأخطاء.\n\nافتح المنصة لصنع جدول مفصل من موادك وملفاتك.`;
  return send(env, chat_id, answer || fallback, {
    inline_keyboard: [[appBtn("📅 افتح جدول المنصة")], [btn("🏠 القائمة", "menu")]],
  });
}

function youtubeId(text) {
  const m = String(text).match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
  return m ? m[1] : "";
}

function decodeEntities(s) {
  return String(s || "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)));
}

async function getTranscript(v) {
  const page = await (await fetch("https://www.youtube.com/watch?v=" + encodeURIComponent(v), {
    headers: { "User-Agent": "Mozilla/5.0" },
  })).text();
  const title = decodeEntities(((page.match(/<title>([^<]+)<\/title>/) || [])[1] || "").replace(" - YouTube", ""));
  const tracks = [...page.matchAll(/"captionTracks":(\[.*?\])/g)];
  let text = "";
  if (tracks.length) {
    const list = JSON.parse(tracks[0][1].replace(/\\u0026/g, "&"));
    const track = list.find((t) => (t.languageCode || "").startsWith("ar")) || list[0];
    if (track?.baseUrl) {
      const xml = await (await fetch(track.baseUrl.replace(/\\u0026/g, "&"))).text();
      text = [...xml.matchAll(/<text[^>]*>([\s\S]*?)<\/text>/g)]
        .map((m) => decodeEntities(m[1].replace(/<[^>]+>/g, " ")))
        .join(" ");
    }
  }
  return { title, text: cleanText(text) };
}

async function doYoutube(env, chat_id, videoId) {
  await typing(env, chat_id);
  const { title, text } = await getTranscript(videoId).catch(() => ({ title: "", text: "" }));
  if (!text) {
    return send(env, chat_id, `🎬 ${title || "فيديو يوتيوب"}\n\nلم أستطع جلب تفريغ الفيديو من تلجرام الآن. افتح المنصة والصق الرابط هناك، أو الصق التفريغ هنا وسألخصه وأشرحه.`, {
      inline_keyboard: [[appBtn("🎬 افتح المنصة")], [btn("📝 لخّص تفريغاً", "summary"), btn("🏠 القائمة", "menu")]],
    });
  }
  const answer = await ai(
    `لخّص واشرح محاضرة الفيديو التالية للطالب: العنوان، الفكرة العامة، أهم النقاط مرتبة، وأسئلة مراجعة قصيرة.\nالعنوان: ${title}\nالتفريغ: ${text.slice(0, 9000)}`
  ).catch(() => "");
  return send(env, chat_id, answer || `🎬 ${title}\n\n${firstSentences(text, 2200)}`, {
    inline_keyboard: [[btn("✏️ اختبار سريع", "quiz"), appBtn()], [btn("🏠 القائمة", "menu")]],
  });
}

async function showHome(env, chat_id, name = "") {
  const hello = name ? `أهلاً ${name} 👋` : "أهلاً بك 👋";
  await tg(env, "sendMessage", {
    chat_id,
    text: `${hello}\nأنا سكندر، رفيقك التعليمي 🎓\nاختر من الأزرار، أو اكتب اسم درس وسأبحث عنه وأشرحه، أو اسألني أي سؤال مباشرة.`,
    reply_markup: replyKeyboard(),
  });
  return send(env, chat_id, "ماذا تريد أن نفعل الآن؟ 👇", mainMenu());
}

async function handleCallback(env, cb) {
  const chat_id = cb.message?.chat?.id;
  const message_id = cb.message?.message_id;
  const data = cb.data || "";
  await tg(env, "answerCallbackQuery", { callback_query_id: cb.id }).catch(() => {});
  if (!chat_id) return;

  if (data === "menu") return edit(env, chat_id, message_id, "ماذا تريد أن نفعل الآن؟ 👇", mainMenu());
  if (["search", "ask", "summary", "translate", "plan", "tree"].includes(data)) return promptUser(env, chat_id, data);
  if (data === "lessons") return edit(env, chat_id, message_id, "📚 اختر المادة، ثم الدرس، وسأبحث عنه وأشرحه بالمصادر:", lessonsMenu());
  if (data.startsWith("cat:")) {
    const i = Number(data.split(":")[1]);
    return edit(env, chat_id, message_id, `${TOPICS[i][0]}\nاختر درساً:`, categoryMenu(i));
  }
  if (data.startsWith("topic:")) {
    const [, ci, ti] = data.split(":").map(Number);
    return doSearch(env, chat_id, TOPICS[ci][1][ti]);
  }
  if (data === "lab") {
    return edit(env, chat_id, message_id, "🧪 المختبر ثلاثي الأبعاد\nافتح المنصة وارفع PDF درسك أو الصق نصه، وسيحوّله إلى مشاهد متحركة مخصصة من محتوى الدرس مع منزلقات وأسئلة تحقق.", {
      inline_keyboard: [[appBtn("🧪 افتح المختبر والمنصة")], [btn("📚 دروس جاهزة", "lessons"), btn("🏠 القائمة", "menu")]],
    });
  }
  if (data === "quiz" || data === "game") {
    const q = quizMessage(0, 0, data === "game");
    return edit(env, chat_id, message_id, q.text, q.reply_markup);
  }
  if (data.startsWith("qa:") || data.startsWith("ga:")) {
    const [, index, choice, score] = data.split(":").map(Number);
    return answerQuiz(env, chat_id, message_id, index, choice, score, data.startsWith("ga:"));
  }
  if (data.startsWith("qn:") || data.startsWith("gn:")) {
    const [, index, score] = data.split(":").map(Number);
    const q = quizMessage(index, score, data.startsWith("gn:"));
    return edit(env, chat_id, message_id, q.text, q.reply_markup);
  }
  if (data.startsWith("ex:")) {
    const [, lang, host, pageid] = data.split(":");
    return explainPage(env, chat_id, lang, host, pageid);
  }
  if (data.startsWith("qz:")) {
    const [, lang, host, pageid] = data.split(":");
    return topicQuiz(env, chat_id, lang, host, pageid);
  }
  if (data.startsWith("tr:")) {
    const [, lang, host, pageid] = data.split(":");
    const page = await getPage(lang, host, pageid);
    if (!page) return send(env, chat_id, "تعذر جلب الدرس لصنع المخطط الآن.", backMenu());
    return doTree(env, chat_id, page.title, page);
  }
  if (data === "help") {
    return edit(env, chat_id, message_id, "❓ كيف تستخدم سكندر؟\n\n• اكتب اسم درس: أبحث عنه وأشرحه بالمصادر.\n• اكتب سؤالاً: أشرحه خطوة خطوة.\n• الصق رابط يوتيوب: ألخص المحاضرة إن توفر تفريغها.\n• الصق نصاً طويلاً: ألخصه لك.\n• استخدم الأزرار للدروس والمختبر والاختبارات والجدول والترجمة والمخطط الشجري.\n• لرفع PDF أو صورة واجب أو صوت: افتح المنصة كاملة من الزر.\n\nالأوامر: /menu /search /ask /lessons /lab /quiz /tree /plan /app", backMenu());
  }
  return edit(env, chat_id, message_id, "اختر من القائمة 👇", mainMenu());
}

async function handleMessage(env, msg) {
  const chat_id = msg.chat.id;
  const text = cleanText(msg.text || msg.caption || "");
  const replyText = msg.reply_to_message?.text || "";

  if (msg.document || msg.photo || msg.voice || msg.audio || msg.video) {
    return send(env, chat_id, "📎 وصلني الملف. لقراءة PDF والصور والتسجيلات وشرحها واختبارك منها، افتح المنصة كاملة داخل تلجرام وارفع الملف هناك.", {
      inline_keyboard: [[appBtn("🚀 افتح المنصة وارفع ملفك")], [btn("🏠 القائمة", "menu")]],
    });
  }
  if (!text) return showHome(env, chat_id, msg.from?.first_name || "");

  if (replyText.startsWith("🔎 اكتب اسم الدرس")) return doSearch(env, chat_id, text);
  if (replyText.startsWith("🤖 اكتب سؤالك")) return doAsk(env, chat_id, text);
  if (replyText.startsWith("📝 الصق النص")) return doSummary(env, chat_id, text);
  if (replyText.startsWith("🌐 اكتب النص")) return doTranslate(env, chat_id, text);
  if (replyText.startsWith("📅 اكتب موادك")) return doPlan(env, chat_id, text);
  if (replyText.startsWith("🌳 اكتب اسم الدرس")) return doTree(env, chat_id, text);

  const lower = text.toLowerCase();
  const command = lower.split(/\s+/)[0].split("@")[0];
  const arg = text.slice(command.length).trim();

  if (["/start", "/menu", "🏠 القائمة الرئيسية", "القائمة", "ابدأ"].includes(text) || command === "/start" || command === "/menu") {
    return showHome(env, chat_id, msg.from?.first_name || "");
  }
  if (text === "🔎 ابحث واشرح" || command === "/search") return arg ? doSearch(env, chat_id, arg) : promptUser(env, chat_id, "search");
  if (text === "🤖 اسأل سكندر" || command === "/ask") return arg ? doAsk(env, chat_id, arg) : promptUser(env, chat_id, "ask");
  if (text === "📚 دروس جاهزة" || command === "/lessons") return send(env, chat_id, "📚 اختر المادة، ثم الدرس:", lessonsMenu());
  if (text === "🧪 المختبر 3D" || command === "/lab") {
    return send(env, chat_id, "🧪 افتح المنصة وارفع درسك ليتحول إلى مختبر ثلاثي الأبعاد من محتواه:", {
      inline_keyboard: [[appBtn("🧪 افتح المختبر والمنصة")], [btn("🏠 القائمة", "menu")]],
    });
  }
  if (text === "✏️ اختبار سريع" || command === "/quiz") {
    if (arg) return doSearch(env, chat_id, arg);
    const q = quizMessage(0, 0, false);
    return send(env, chat_id, q.text, q.reply_markup);
  }
  if (command === "/game") {
    const q = quizMessage(0, 0, true);
    return send(env, chat_id, q.text, q.reply_markup);
  }
  if (text === "📅 جدول مذاكرة" || command === "/plan") return arg ? doPlan(env, chat_id, arg) : promptUser(env, chat_id, "plan");
  if (command === "/summary") return arg ? doSummary(env, chat_id, arg) : promptUser(env, chat_id, "summary");
  if (text === "🌳 مخطط شجري" || command === "/tree") return arg ? doTree(env, chat_id, arg) : promptUser(env, chat_id, "tree");
  if (command === "/translate") return arg ? doTranslate(env, chat_id, arg) : promptUser(env, chat_id, "translate");
  if (command === "/app") return send(env, chat_id, "🚀 منصتك الكاملة داخل تلجرام:", { inline_keyboard: [[appBtn()], [btn("🏠 القائمة", "menu")]] });
  if (command === "/help" || text === "❓ المساعدة") {
    return send(env, chat_id, "اكتب اسم درس للبحث والشرح، أو سؤالاً للإجابة، أو رابط يوتيوب للتلخيص، أو استخدم الأزرار. لرفع الملفات افتح المنصة كاملة.", mainMenu());
  }

  const vid = youtubeId(text);
  if (vid) return doYoutube(env, chat_id, vid);

  const searchMatch = text.match(/^(?:ابحث(?: لي)? عن|ابحث|اشرح لي|اشرح|درس)\s*[:：]?\s+(.+)$/);
  if (searchMatch) return doSearch(env, chat_id, searchMatch[1]);
  const summaryMatch = text.match(/^(?:لخص|لخّص)\s*[:：]?\s+([\s\S]+)$/);
  if (summaryMatch) return doSummary(env, chat_id, summaryMatch[1]);
  const translateMatch = text.match(/^(?:ترجم)\s*[:：]?\s+([\s\S]+)$/);
  if (translateMatch) return doTranslate(env, chat_id, translateMatch[1]);
  const treeMatch = text.match(/^(?:مخطط شجري|اعمل مخطط|حوّل إلى مخطط|حول إلى مخطط)\s*[:：]?\s+([\s\S]+)$/);
  if (treeMatch) return doTree(env, chat_id, treeMatch[1]);

  if (text.length > 700) return doSummary(env, chat_id, text);
  if (text.split(/\s+/).length <= 6 && !text.includes("؟") && !text.includes("?")) return doSearch(env, chat_id, text);
  return doAsk(env, chat_id, text);
}

async function handleInline(env, inline) {
  const query = cleanText(inline.query || "");
  if (!query) {
    return tg(env, "answerInlineQuery", { inline_query_id: inline.id, results: [], cache_time: 10 });
  }
  const results = await searchSources(query).catch(() => []);
  return tg(env, "answerInlineQuery", {
    inline_query_id: inline.id,
    cache_time: 60,
    results: results.slice(0, 8).map((r, i) => ({
      type: "article",
      id: String(i) + "-" + r.pageid,
      title: r.title,
      description: firstSentences(r.extract, 120),
      input_message_content: {
        message_text: `🔎 ${r.title}\n\n${firstSentences(r.extract, 1500)}\n\nالمصدر: ${r.url}`,
        disable_web_page_preview: true,
      },
      reply_markup: { inline_keyboard: [[urlBtn("📖 المصدر", r.url), appBtn()]] },
    })),
  });
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);

    if (url.pathname === "/setup") {
      const hook = await tg(env, "setWebhook", {
        url: url.origin + "/webhook",
        allowed_updates: ["message", "callback_query", "inline_query"],
      });
      const menu = await tg(env, "setChatMenuButton", {
        menu_button: { type: "web_app", text: "سكندر 🎓", web_app: { url: PLATFORM } },
      });
      const cmds = await tg(env, "setMyCommands", {
        commands: [
          { command: "start", description: "بدء التعلم مع سكندر" },
          { command: "menu", description: "القائمة والأزرار" },
          { command: "search", description: "ابحث عن درس واشرحه بالمصادر" },
          { command: "ask", description: "اسأل سكندر أي سؤال" },
          { command: "lessons", description: "دروس جاهزة حسب المادة" },
          { command: "lab", description: "المختبر ثلاثي الأبعاد" },
          { command: "quiz", description: "اختبار سريع" },
          { command: "game", description: "سباق المعرفة" },
          { command: "plan", description: "جدول مذاكرة" },
          { command: "summary", description: "تلخيص نص أو درس" },
          { command: "tree", description: "مخطط شجري للملخص أو المادة" },
          { command: "translate", description: "ترجمة نص" },
          { command: "app", description: "فتح المنصة داخل تلجرام" },
          { command: "help", description: "المساعدة" },
        ],
      });
      const desc = await tg(env, "setMyDescription", {
        description: "سكندر رفيقك التعليمي داخل تلجرام: ابحث عن أي درس واشرحه بالمصادر، اسأل، لخّص، اصنع مخططاً شجرياً، ترجم، اختبر نفسك، العب، اصنع جدولك، وافتح المنصة الكاملة للمختبر 3D ورفع ملفاتك. ابدأ بـ /start",
      });
      const short = await tg(env, "setMyShortDescription", {
        short_description: "ابحث واشرح واختبر وتعلّم مع سكندر 🎓",
      });
      const me = await tg(env, "getMe", {});
      return Response.json({
        ok: true,
        bot: me.result?.username,
        hook: hook.ok,
        menu: menu.ok,
        cmds: cmds.ok,
        desc: desc.ok,
        short: short.ok,
        version: "grounded-quiz-sections-5",
      });
    }

    if (url.pathname === "/transcript") {
      const v = url.searchParams.get("v") || "";
      const cors = { "Access-Control-Allow-Origin": "*", "Content-Type": "application/json" };
      try {
        const data = await getTranscript(v);
        return new Response(JSON.stringify(data), { headers: cors });
      } catch {
        return new Response(JSON.stringify({ title: "", text: "" }), { headers: cors });
      }
    }

    if (url.pathname !== "/webhook" || req.method !== "POST") {
      return new Response("سكندر يعمل 🎓");
    }

    const update = await req.json().catch(() => ({}));
    try {
      if (update.callback_query) await handleCallback(env, update.callback_query);
      else if (update.inline_query) await handleInline(env, update.inline_query);
      else if (update.message) await handleMessage(env, update.message);
    } catch (e) {
      const chat_id = update.message?.chat?.id || update.callback_query?.message?.chat?.id;
      if (chat_id) await send(env, chat_id, "حدثت مشكلة مؤقتة، جرّب مرة أخرى أو افتح المنصة.", backMenu()).catch(() => {});
    }
    return new Response("ok");
  },
};
