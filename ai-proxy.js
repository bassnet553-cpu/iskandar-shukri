// سكندر رفيقك التعليمي — وسيط ذكاء متعدد النماذج المجانية
// المفاتيح أسرار في Cloudflare ولا تظهر للمستخدمين أبداً.
const ALLOWED_ORIGINS = [
  "https://bassnet553-cpu.github.io",
  "https://iskandar-edu.pages.dev",
  "https://iskandar-edu.netlify.app",
];
const MAX_CHARS = 20000;

async function tryGroq(env, prompt) {
  if (!env.GROQ_API_KEY) return "";
  for (const model of ["openai/gpt-oss-120b", "openai/gpt-oss-20b"]) {
    try {
      const r = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${env.GROQ_API_KEY}` },
        body: JSON.stringify({
          model,
          messages: [{ role: "user", content: prompt }],
          temperature: 0.4,
          max_completion_tokens: 6000,
        }),
      });
      const d = await r.json().catch(() => ({}));
      const text = d.choices?.[0]?.message?.content?.trim() || "";
      if (r.ok && text) return text;
    } catch {}
  }
  return "";
}

async function tryGemini(env, prompt) {
  if (!env.GEMINI_API_KEY) return "";
  const models = [
    "gemini-3.8-flash",
    "gemini-flash-latest",
    "gemini-3.5-flash-lite",
    "gemma-4-31b-it",
    "gemma-4-26b-a4b-it",
  ];
  for (const model of models) {
    try {
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.4, maxOutputTokens: 8192 },
        }),
      });
      const d = await r.json().catch(() => ({}));
      const text = (d.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("") || "").trim();
      if (r.ok && text) return text;
    } catch {}
  }
  return "";
}

async function tryOpenRouter(env, prompt) {
  if (!env.OPENROUTER_API_KEY) return "";
  for (const model of ["openrouter/free", "google/gemma-4-31b-it:free", "nvidia/nemotron-3-ultra-550b-a55b:free", "deepseek/deepseek-r1:free", "qwen/qwen3-235b-a22b:free", "meta-llama/llama-3.3-70b-instruct:free"]) {
    try {
      const r = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${env.OPENROUTER_API_KEY}`,
          "HTTP-Referer": "https://iskandar-edu.netlify.app",
          "X-Title": "Iskandar Study",
        },
        body: JSON.stringify({
          model,
          messages: [{ role: "user", content: prompt }],
          temperature: 0.4,
          max_tokens: 6000,
        }),
      });
      const d = await r.json().catch(() => ({}));
      const text = d.choices?.[0]?.message?.content?.trim() || "";
      if (r.ok && text) return text;
    } catch {}
  }
  return "";
}

async function tryCloudflareAI(env, prompt) {
  if (!env.AI) return "";
  for (const model of ["@cf/openai/gpt-oss-120b", "@cf/meta/llama-3.3-70b-instruct-fp8-fast", "@cf/meta/llama-3.1-8b-instruct-fp8-fast"]) {
    try {
      const d = await env.AI.run(model, {
        messages: [{ role: "user", content: prompt }],
        max_tokens: 4096,
        temperature: 0.4,
      });
      const text = (d.response || d.choices?.[0]?.message?.content || "").trim();
      if (text) return text;
    } catch {}
  }
  return "";
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const cors = {
      "Access-Control-Allow-Origin": ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[2],
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    };
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });
    if (request.method !== "POST") return json({ ok: true, service: "iskandar-ai", providers: ["gemini", "openrouter", "cloudflare-ai", "groq"], mode: "parallel-race" }, 200, cors);
    let body;
    try { body = await request.json(); } catch { return json({ error: "طلب غير صالح" }, 400, cors); }
    const prompt = String(body.prompt || "").slice(0, MAX_CHARS);
    if (!prompt.trim()) return json({ error: "النص فارغ" }, 400, cors);

    const fullPrompt = "أنت سكندر، رفيق تعليمي عربي دقيق. التزم بالمصادر والنص المرفق إن وجد، لا تخترع حقائق، وإن لم تعرف قل ذلك صراحة. رتّب الإجابة بأقسام ونقاط واضحة.\n\n" + prompt;
    const providers = [
      ["gemini", tryGemini],
      ["openrouter", tryOpenRouter],
      ["cloudflare-ai", tryCloudflareAI],
      ["groq", tryGroq],
    ];
    const timed = (name, fn, ms) => Promise.race([
      fn(env, fullPrompt).then((text) => (text && text.length > 20 ? { text, provider: name } : Promise.reject(new Error("empty")))),
      new Promise((_, reject) => setTimeout(() => reject(new Error("timeout")), ms)),
    ]);
    // سباق متوازٍ: أول نموذج يرد رداً صالحاً يكفي، فلا توقف المنصة على نموذج بطيء
    try {
      const winner = await Promise.any(providers.map(([name, fn]) => timed(name, fn, 35000)));
      return json(winner, 200, cors);
    } catch {}
    // محاولة أخيرة متسلسلة بمهلة أطول
    for (const [name, fn] of providers) {
      try {
        const winner = await timed(name, fn, 60000);
        return json(winner, 200, cors);
      } catch {}
    }
    return json({ error: "تعذر الرد من النماذج الآن، حاول بعد قليل" }, 502, cors);
  },
};

function json(obj, status, cors) {
  return new Response(JSON.stringify(obj), { status, headers: { "Content-Type": "application/json", ...cors } });
}
