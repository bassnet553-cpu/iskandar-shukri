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
          max_tokens: 11000,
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

async function tryOpenAICompat(env, prompt, keyName, url, models) {
  const key = env[keyName];
  if (!key) return "";
  for (const model of models) {
    try {
      const r = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
        body: JSON.stringify({ model, messages: [{ role: "user", content: prompt }], temperature: 0.4, max_tokens: 11000 }),
      });
      const d = await r.json().catch(() => ({}));
      const text = d.choices?.[0]?.message?.content?.trim() || "";
      if (r.ok && text) return text;
    } catch {}
  }
  return "";
}
const tryCerebras = (env, prompt) => tryOpenAICompat(env, prompt, "CEREBRAS_API_KEY", "https://api.cerebras.ai/v1/chat/completions", ["gpt-oss-120b", "llama-3.3-70b", "qwen-3-32b"]);
const trySambaNova = (env, prompt) => tryOpenAICompat(env, prompt, "SAMBANOVA_API_KEY", "https://api.sambanova.ai/v1/chat/completions", ["Meta-Llama-3.3-70B-Instruct", "DeepSeek-V3.1", "gpt-oss-120b"]);
const tryNvidia = (env, prompt) => tryOpenAICompat(env, prompt, "NVIDIA_API_KEY", "https://integrate.api.nvidia.com/v1/chat/completions", ["meta/llama-3.3-70b-instruct", "deepseek-ai/deepseek-r1", "qwen/qwen3-235b-a22b"]);
const tryMistral = (env, prompt) => tryOpenAICompat(env, prompt, "MISTRAL_API_KEY", "https://api.mistral.ai/v1/chat/completions", ["mistral-small-latest", "mistral-medium-latest", "codestral-latest"]);
const tryPollinations=async(env,prompt)=>{const r=await fetch("https://text.pollinations.ai/"+encodeURIComponent(prompt.slice(0,4000))+"?model=openai");const t=await r.text();if(!r.ok||t.length<20)throw new Error("pollinations");return t};
const tryCohere = (env, prompt) => tryOpenAICompat(env, prompt, "COHERE_API_KEY", "https://api.cohere.com/compatibility/v1/chat/completions", ["command-a-03-2025", "command-r-plus-08-2024", "c4ai-aya-expanse-32b"]);
const tryHuggingFace = (env, prompt) => tryOpenAICompat(env, prompt, "HUGGINGFACE_API_KEY", "https://router.huggingface.co/v1/chat/completions", ["meta-llama/Llama-3.3-70B-Instruct", "Qwen/Qwen3-32B", "deepseek-ai/DeepSeek-R1"]);

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const cors = {
      "Access-Control-Allow-Origin": ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[2],
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, X-Stats-Key",
    };
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });
    const reqUrl = new URL(request.url);
    // عدّاد زيارات: أعداد فقط في KV، بلا IP ولا أسماء ولا تتبع
    if (reqUrl.pathname === "/visit" && request.method === "POST") {
      try {
        if (env.STATS_KV) {
          let first = false;
          try { first = !!(await request.json()).first; } catch {}
          const day = new Date().toISOString().slice(0, 10);
          const inc = async (k, by) => { const v = parseInt((await env.STATS_KV.get(k)) || "0", 10) || 0; await env.STATS_KV.put(k, String(v + by)); };
          await inc("stats:total", 1);
          await inc("stats:visits:" + day, 1);
          if (first) await inc("stats:unique:" + day, 1);
        }
      } catch {}
      return json({ ok: true }, 200, cors);
    }
    // إحصاء المالك وحده بمفتاح سري في أسرار Cloudflare (STATS_KEY)، لا يظهر للعامة
    if (reqUrl.pathname === "/stats") {
      const key = request.headers.get("X-Stats-Key") || "";
      if (!env.STATS_KEY || key !== env.STATS_KEY) return json({ error: "غير متاح" }, 403, cors);
      if (!env.STATS_KV) return json({ error: "غير مفعّل" }, 503, cors);
      const total = parseInt((await env.STATS_KV.get("stats:total")) || "0", 10) || 0;
      const days = {};
      const list = await env.STATS_KV.list({ prefix: "stats:visits:" });
      for (const k of list.keys) {
        const day = k.name.slice("stats:visits:".length);
        days[day] = {
          visits: parseInt((await env.STATS_KV.get(k.name)) || "0", 10) || 0,
          unique: parseInt((await env.STATS_KV.get("stats:unique:" + day)) || "0", 10) || 0,
        };
      }
      const todayKey = new Date().toISOString().slice(0, 10);
      return json({ total, today: days[todayKey] || { visits: 0, unique: 0 }, days }, 200, cors);
    }
    if (reqUrl.pathname === "/image") {
      const topic = String(reqUrl.searchParams.get("topic") || "").slice(0, 180);
      if (!topic || !env.AI) return json({ error: "لا صورة" }, 400, cors);
      try {
        let visual = topic;
        const isComputing = /برمج|حاسوب|كمبيوتر|خوارزم|شبك|بيانات|ذكاء اصطناعي|programming|computer|algorithm|software|code/i.test(topic);
        const isAnatomy = /قلب|دماغ|مخ|كبد|رئة|كلية|عضو|تشريح|جسم|خلية|عظم|عضل|heart|brain|anatomy|organ|cell/i.test(topic);
        if (isComputing) visual = "a modern laptop computer viewed from the front-side, its screen showing colorful abstract geometric code blocks and flow shapes without any readable characters, beside a simple flowchart of connected rounded rectangles";
        try {
          if (isComputing) throw new Error("fixed computing brief");
          const tr = await env.AI.run("@cf/meta/llama-3.1-8b-instruct-fp8-fast", {
            messages: [{ role: "user", content: "Write a precise English visual brief (max 35 words) for one scientifically accurate educational illustration of this study topic. Name the exact main subject, its key visible structures or parts, and the best view (for anatomy: correct organ shape and internal structures in cross-section; for physics: the exact objects and motion). No text or labels in the image. Reply with the brief only: " + topic }],
            max_tokens: 110,
          });
          const v = String(tr.response || "").trim();
          if (v.length > 3 && v.length < 320) visual = v;
        } catch {}
        const imgPrompt = "One single scientifically accurate educational illustration: " + visual + ". Exactly one main subject, anatomically and physically correct shapes and proportions, clear textbook diagram style, centered, clean plain white background, bright natural colors, sharp details. No extra organs, no extra objects, no people, no hands, no labels, no captions, no text, no letters, no numbers, no watermark, no collage, no arrows, no diagram symbols, no distorted or duplicated parts. For physics topics show one simple real-world scene that demonstrates the concept, not an abstract diagram" + (isAnatomy ? "" : ". Absolutely no brain, no human organs, no anatomy unless the topic itself is anatomy") + (isComputing ? ". This is a computing topic: show a laptop and abstract code blocks only, never a brain or organ" : "");
        let img = null;
        try {
          img = await env.AI.run("@cf/black-forest-labs/flux-2-klein-4b", { prompt: imgPrompt, width: 1024, height: 1024 });
          if (!img || !img.image) throw new Error("klein empty");
        } catch {
          img = await env.AI.run("@cf/black-forest-labs/flux-1-schnell", { prompt: imgPrompt, steps: 8 });
        }
        const b64 = img && img.image;
        if (!b64) throw new Error("no image");
        const bin = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
        return new Response(bin, { headers: { "Content-Type": "image/jpeg", "Cache-Control": "public, max-age=86400", ...cors } });
      } catch { return json({ error: "تعذر توليد الصورة الآن" }, 502, cors); }
    }
    if (request.method !== "POST") return json({ ok: true }, 200, cors);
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
      ["cerebras", tryCerebras],
      ["sambanova", trySambaNova],
      ["nvidia", tryNvidia],
      ["mistral", tryMistral],
      ["cohere", tryCohere],["pollinations",tryPollinations],
      ["huggingface", tryHuggingFace],
    ];
    const timed = (name, fn, ms) => Promise.race([
      fn(env, fullPrompt).then((text) => (text && text.length > 20 ? { text, provider: name } : Promise.reject(new Error("empty")))),
      new Promise((_, reject) => setTimeout(() => reject(new Error("timeout")), ms)),
    ]);
    // سباق متوازٍ: أول نموذج يرد رداً صالحاً يكفي، فلا توقف المنصة على نموذج بطيء
    try {
      const winner = await Promise.any(providers.map(([name, fn]) => timed(name, fn, 35000)));
      return json({ text: winner.text }, 200, cors);
    } catch {}
    // محاولة أخيرة متسلسلة بمهلة أطول
    for (const [name, fn] of providers) {
      try {
        const winner = await timed(name, fn, 60000);
        return json({ text: winner.text }, 200, cors);
      } catch {}
    }
    return json({ error: "تعذر الرد الآن، حاول بعد قليل" }, 502, cors);
  },
};

function json(obj, status, cors) {
  return new Response(JSON.stringify(obj), { status, headers: { "Content-Type": "application/json", ...cors } });
}
