// سكندر العالم — البوتات المجمعة فقط + روابط التطبيقات
const VERSION = "world-apps-2";

const BOTS = [
  ["🎮 الألعاب", [
    ["🃏 أونو", "https://t.me/El3abSawabot", "لعبة أونو جماعية"],
    ["🌟 شهد", "https://t.me/UT10_BOT", "بوت شهد"],
  ]],
  ["⬇️ التحميل", [
    ["🎬 تحميل فيديو", "https://t.me/IMI_3Bot", "تحميل الفيديوهات برابطها"],
    ["📱 تحميل تطبيق برابط", "app", "الصق رابط تطبيق مباشر أو رابط متجر رسمي"],
  ]],
  ["🩺 الطب", [
    ["🩺 Super Doctor", "https://t.me/xSuperDrbot", "مساعد طبي"],
  ]],
  ["💬 أدوات", [
    ["🤖 ميرا", "https://t.me/mira", "مساعد ميرا"],
    ["💬 التعليقات", "https://t.me/com_t_bot", "تعليقات القنوات"],
  ]],
];

const STORE_HOSTS = new Set([
  "play.google.com", "apps.apple.com", "itunes.apple.com",
  "appgallery.huawei.com", "galaxystore.samsung.com", "apps.microsoft.com",
]);
const APP_EXT = [".apk", ".apks", ".xapk", ".aab", ".ipa"];
const DANGER_EXT = [".exe", ".msi", ".bat", ".cmd", ".sh", ".ps1", ".jar", ".scr", ".com", ".dll", ".vbs", ".js"];

function esc(s) {
  return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function humanSize(n) {
  if (!n || !isFinite(n)) return "غير معروف";
  const u = ["بايت", "KB", "MB", "GB"];
  let i = 0;
  while (n >= 1024 && i < 3) { n /= 1024; i++; }
  return `${n.toFixed(i ? 1 : 0)} ${u[i]}`;
}
function isPrivateHost(host) {
  host = host.toLowerCase();
  if (host === "localhost" || host.endsWith(".local") || host.endsWith(".internal")) return true;
  if (/^\d+\.\d+\.\d+\.\d+$/.test(host)) {
    const p = host.split(".").map(Number);
    return p[0] === 10 || p[0] === 127 || p[0] === 0 ||
      (p[0] === 172 && p[1] >= 16 && p[1] <= 31) ||
      (p[0] === 192 && p[1] === 168) || (p[0] === 169 && p[1] === 254);
  }
  return host.includes(":"); // IPv6 literal
}

export async function analyzeAppUrl(raw, fetchImpl = fetch) {
  let url;
  try { url = new URL(String(raw).trim()); } catch { return { ok: false, reason: "الرابط غير صالح." }; }
  if (url.protocol !== "https:") return { ok: false, reason: "أقبل روابط https فقط، حماية لك." };
  if (isPrivateHost(url.hostname)) return { ok: false, reason: "هذا رابط شبكة داخلية، مرفوض." };
  if (url.username || url.password) return { ok: false, reason: "روابط فيها اسم مستخدم أو كلمة سر مرفوضة." };
  const path = decodeURIComponent(url.pathname).toLowerCase();
  if (DANGER_EXT.some((e) => path.endsWith(e)))
    return { ok: false, reason: "هذا ملف تنفيذي خطر، ما أحمّله. أقبل ملفات تطبيقات فقط (APK/IPA)." };

  if (STORE_HOSTS.has(url.hostname)) {
    const pkg = url.searchParams.get("id") || "";
    return { ok: true, kind: "store", url: url.href, host: url.hostname, pkg,
      name: pkg || "صفحة التطبيق في المتجر الرسمي" };
  }
  if (APP_EXT.some((e) => path.endsWith(e))) {
    let size = null, type = "";
    try {
      const r = await fetchImpl(url.href, { method: "HEAD", redirect: "follow",
        signal: AbortSignal.timeout(8000) });
      if (r.ok) {
        size = Number(r.headers.get("content-length")) || null;
        type = r.headers.get("content-type") || "";
        const final = new URL(r.url || url.href);
        if (final.protocol !== "https:" || isPrivateHost(final.hostname))
          return { ok: false, reason: "الرابط يحوّل لمكان غير آمن، مرفوض." };
      }
    } catch { /* الحجم اختياري */ }
    const name = decodeURIComponent(url.pathname.split("/").pop() || "تطبيق");
    return { ok: true, kind: "direct", url: url.href, name, size, type };
  }
  return { ok: true, kind: "page", url: url.href, host: url.hostname,
    name: "صفحة تطبيق من مصدرها" };
}

async function tg(env, method, body) {
  const r = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_TOKEN}/${method}`, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return r.json().catch(() => ({ ok: false }));
}
async function send(env, chat_id, text, keyboard) {
  const r = await tg(env, "sendMessage", { chat_id, text, parse_mode: "HTML",
    disable_web_page_preview: true,
    ...(keyboard ? { reply_markup: { inline_keyboard: keyboard } } : {}) });
  if (r && r.ok) return r;
  // بديل نصي بسيط حتى لا يختفي الرد إن رفض تلجرام تنسيقاً أو زراً
  const plain = text.replace(/<[^>]+>/g, "");
  return tg(env, "sendMessage", { chat_id, text: plain, disable_web_page_preview: true });
}
function mainMenu() {
  return [
    [{ text: "🤖 البوتات المجمعة", callback_data: "bots" }],
    [{ text: "📱 تحميل تطبيق برابط", callback_data: "app" }],
  ];
}
function botsMenu() {
  const rows = [];
  for (const [cat, bots] of BOTS) {
    rows.push([{ text: cat, callback_data: "noop" }]);
    for (const [name, link] of bots) {
      rows.push([link === "app"
        ? { text: name, callback_data: "app" }
        : { text: name, url: link }]);
    }
  }
  rows.push([{ text: "🏠 الرئيسية", callback_data: "home" }]);
  return rows;
}
const HOME_TEXT =
  "🌍 <b>سكندر العالم</b>\n\nبوتات مجمعة في مكان واحد، وميزة تحميل التطبيقات بروابطها.\nاختر من الأزرار، أو الصق رابط تطبيق مباشرة.";
const APP_TEXT =
  "📱 <b>تحميل تطبيق برابط</b>\n\nالصق رابط التطبيق هنا:\n" +
  "• رابط مباشر لملف APK/IPA مسموح: أعطيك اسمه وحجمه وزر التحميل.\n" +
  "• رابط متجر رسمي: أعطيك الرابط الرسمي.\n\n" +
  "⚠️ ما أقدر أحمّل أي تطبيق من أي رابط: لا تطبيقات مدفوعة مقرصنة، ولا سحب من Google Play، ولا تجاوز دفع أو تسجيل دخول.";

async function handleMessage(env, msg) {
  const chat = msg.chat.id;
  const text = (msg.text || "").trim();
  if (/^\/(start|menu)(@\w+)?$/.test(text)) return send(env, chat, HOME_TEXT, mainMenu());
  if (text === "/bots") return send(env, chat, "🤖 <b>البوتات المجمعة</b>", botsMenu());
  if (text === "/app") return send(env, chat, APP_TEXT, [[{ text: "🏠 الرئيسية", callback_data: "home" }]]);
  const m = text.match(/https?:\/\/\S+/);
  if (m) {
    const a = await analyzeAppUrl(m[0]);
    if (!a.ok) return send(env, chat, `⛔ ${esc(a.reason)}`, mainMenu());
    if (a.kind === "direct") {
      return send(env, chat,
        `📱 <b>${esc(a.name)}</b>\nالحجم: ${humanSize(a.size)}\n\n⚠️ تأكد أن المصدر موثوق قبل التثبيت، وفعّل فحص الحماية في هاتفك.`,
        [[{ text: "⬇️ تحميل التطبيق", url: a.url }],
         [{ text: "🏠 الرئيسية", callback_data: "home" }]]);
    }
    if (a.kind === "store") {
      return send(env, chat,
        `🏪 <b>${esc(a.name)}</b>\nهذا رابط متجر رسمي (${esc(a.host)})، والتحميل يكون من المتجر نفسه.`,
        [[{ text: "🏪 فتح في المتجر الرسمي", url: a.url }],
         [{ text: "🏠 الرئيسية", callback_data: "home" }]]);
    }
    return send(env, chat,
      `🔗 <b>${esc(a.name)}</b> (${esc(a.host)})\nهذا رابط صفحة، لا ملف تطبيق مباشر. افتحه من مصدره وتأكد أنه رسمي قبل أي تحميل.`,
      [[{ text: "🔗 فتح الرابط", url: a.url }],
       [{ text: "🏠 الرئيسية", callback_data: "home" }]]);
  }
  return send(env, chat, HOME_TEXT, mainMenu());
}

async function handleCallback(env, q) {
  const chat = q.message.chat.id;
  await tg(env, "answerCallbackQuery", { callback_query_id: q.id });
  if (q.data === "bots") return send(env, chat, "🤖 <b>البوتات المجمعة</b>", botsMenu());
  if (q.data === "app") return send(env, chat, APP_TEXT, [[{ text: "🏠 الرئيسية", callback_data: "home" }]]);
  if (q.data === "home") return send(env, chat, HOME_TEXT, mainMenu());
}

const seenUpdates = new Set();
export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    if (url.pathname === "/setup") {
      const hook = await tg(env, "setWebhook", { url: `${url.origin}/webhook`, drop_pending_updates: true });
      const cmds = await tg(env, "setMyCommands", { commands: [
        { command: "start", description: "الرئيسية" },
        { command: "bots", description: "البوتات المجمعة" },
        { command: "app", description: "تحميل تطبيق برابط" },
      ]});
      const desc = await tg(env, "setMyDescription", {
        description: "سكندر العالم 🌍 بوتات مجمعة في مكان واحد: ألعاب وتحميل وطب وأدوات، وتحميل تطبيقات بروابطها المباشرة أو الرسمية. ابدأ بـ /start" });
      const short = await tg(env, "setMyShortDescription", {
        short_description: "بوتات مجمعة وتحميل تطبيقات برابط 🌍" });
      const me = await tg(env, "getMe", {});
      return Response.json({ ok: true, bot: me.result?.username, hook: hook.ok,
        cmds: cmds.ok, desc: desc.ok, short: short.ok, version: VERSION });
    }
    if (url.pathname !== "/webhook" || req.method !== "POST")
      return new Response("سكندر العالم يعمل 🌍");
    const update = await req.json().catch(() => ({}));
    if (update.update_id != null) {
      if (seenUpdates.has(update.update_id)) return new Response("ok");
      seenUpdates.add(update.update_id);
      if (seenUpdates.size > 500) seenUpdates.delete(seenUpdates.values().next().value);
    }
    const work = (async () => {
      try {
        if (update.callback_query) await handleCallback(env, update.callback_query);
        else if (update.message) await handleMessage(env, update.message);
      } catch {
        const chat = update.message?.chat?.id || update.callback_query?.message?.chat?.id;
        if (chat) await send(env, chat, "حدثت مشكلة مؤقتة، جرّب مرة أخرى.", mainMenu()).catch(() => {});
      }
    })();
    if (ctx && ctx.waitUntil) ctx.waitUntil(work); else await work;
    return new Response("ok");
  },
};
