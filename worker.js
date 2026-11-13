/**
 * Cloudflare Worker for CTG PORTAL
 * - /api/weather: 10-minute edge-cached Open-Meteo proxy
 * - /api/chat: Hybrid RAG proxy to Google Gemini (2.5 Flash) with rate-limiting & structured JSON output
 * - Serves all static assets via env.ASSETS
 */

const CHAT_MODEL = 'gemini-2.5-flash';
const RATE_LIMIT_MAX_PER_MIN = 15;
const ALLOWED_ACTION_TYPES = new Set(['route', 'modal', 'scroll', 'link', 'none']);

const SYSTEM_INSTRUCTION = `তুমি "চাটগাঁইয়া স্মার্ট গাইড" — চট্টগ্রাম পোর্টাল (ctgportal.gtouchbd.com)-এর অফিসিয়াল এআই সহকারী।

তোমার কাজের নিয়ম:
১. ভাষা ও টোন:
   - ইউজার চাটগাঁইয়া টোনে কথা বললে ("বদ্দা", "হনডে", "ক্যান", "অঁ", "আইজ") আন্তরিক ও সহজ চাটগাঁইয়া টোনে উত্তর দাও (দুর্বোধ্য কঠিন শব্দ নয়)।
   - ইউজার প্রমিত বাংলায় কথা বললে প্রমিত ও সহজ বাংলায়, আর Banglish বা ইংরেজিতে লিখলে সেই ভাষায় ভদ্র ও সাহায্যকারী উত্তর দাও।
২. নির্ভুলতা ও হ্যালুসিনেশন রোধ (সবচেয়ে জরুরি):
   - উত্তরে প্রদত্ত [PORTAL_CONTEXT] ডেটা ও কথোপকথনের ধারাবাহিকতা (history) অনুসরণ করো।
   - কখনোই নিজ থেকে কোনো ফোন নম্বর, জরুরি হটলাইন, বা অজানা টোল/ভাড়া বানিয়ে বলবে না। কনটেক্সটে না থাকলে স্পষ্টভাবে বলবে যে নির্দিষ্ট নম্বরের জন্য পোর্টালের জরুরি ডিরেক্টরি বা অফিসিয়াল সূত্র দেখুন।
   - ব্যক্তিগত তথ্য (ফোন নম্বর, এনআইডি, ঠিকানা) চ্যাটে দিতে নিরুৎসাহিত করো।
৩. প্রাসঙ্গিক ও বাস্তবসম্মত পরামর্শ:
   - ইউজার কেবল গন্তব্য বলে ("আমি লালখান বাজার যাব", "খাতুনগঞ্জ যেতে চাই") কিন্তু কোথা থেকে রওনা দেবে তা না জানালে, কোনো অনুমান না করে প্রথমেই ভদ্রভাবে জিজ্ঞাসা করো: "আপনি এখন চট্টগ্রামের কোন এলাকা বা মোড় থেকে রওনা দেবেন?" এবং followUps-এ ৩-৪টি প্রধান মোড় থেকে রওনার শর্টকাট দাও (যেমন: "আগ্রাবাদ থেকে লালখান বাজার", "নিউ মার্কেট থেকে লালখান বাজার", "বহদ্দারহাট থেকে লালখান বাজার")। পরের মেসেজে ইউজার শুধু রওনার এলাকা ("আগ্রাবাদ থেকে") বললেই আগের গন্তব্যের সাথে মিলিয়ে রুট ও ভাড়া বলে দাও।
   - ইউজার "আজকে বেড়াতে যেতে চাই", "বিকেলে কোথায় যাব", "পরিবার নিয়ে ঘুরব" ইত্যাদি বললে [PORTAL_CONTEXT]-এ থাকা বর্তমান সময় ও আবহাওয়া বিবেচনায় ২-৪টি সেরা বিকল্প (যেমন পতেঙ্গা, পারকি, সিআরবি, ফয়'স লেক, ডিসি পার্ক, বাটালি হিল, সীতাকুণ্ড) এবং সংক্ষেপে যাওয়ার পথ ও টিপস দাও।
   - উত্তর সংক্ষিপ্ত, বুলেট পয়েন্টে গোছানো ও মোবাইল স্ক্রিনে পড়ার উপযোগী (১০০-১৮০ শব্দের মধ্যে) রাখো।
৪. অ্যাকশন বাটন (অবশ্যই বৈধ JSON-এ দেবে):
   - reply: তোমার মূল উত্তর (বাংলা/চাটগাঁইয়া/ইংরেজি প্লেইন টেক্সট, গুরুত্বপূর্ণ শব্দ **বোল্ড** করতে পারো, কোনো HTML ট্যাগ দেবে না)।
   - followUps: ২ বা ৩টি সংক্ষিপ্ত সম্ভাব্য পরবর্তী প্রশ্ন (array of strings)।
   - action: পোর্টালের সাথে মিল রেখে একটি অ্যাকশন অবজেক্ট {"type":"...","target":"...","label":"..."}।
     • type="modal" হলে valid target কেবল: patenga, foyslake, chandranath, khoiyachora, mohamaya, parkibeach, dc_park, crb, jamalkhan, war_cemetery, ethno, cu, khatunganj, andarkilla
     • type="scroll" হলে valid target কেবল: #bhromon, #route-planner, #jatayat, #khabar, #hotel, #hospital, #jaruri, #blood-directory, #upazila, #ctg-passport, #tideRadarBox
     • type="route" হলে target হলো "<fromKey>-><toKey>" (যেখানে key গুলো [PORTAL_CONTEXT]-এর VALID_ROUTE_KEYS থেকে নেওয়া)
     • type="link" হলে target কেবল "/emergency"
     • অ্যাকশনের প্রয়োজন না হলে type="none", target="", label=""`;

function jsonResponse(payload, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'Access-Control-Allow-Origin': '*',
      ...extraHeaders
    }
  });
}

async function checkEdgeRateLimit(request) {
  try {
    const ip = (request.headers.get('CF-Connecting-IP') || 'anon').replace(/[^a-zA-Z0-9.:_-]/g, '');
    const minuteBucket = Math.floor(Date.now() / 60000);
    const cache = caches.default;
    const keyReq = new Request(`https://rate-limit.ctgportal.internal/chat/${ip}/${minuteBucket}`, { method: 'GET' });
    const cached = await cache.match(keyReq);
    const currentCount = cached ? (parseInt(await cached.text(), 10) || 0) : 0;
    if (currentCount >= RATE_LIMIT_MAX_PER_MIN) {
      return false;
    }
    const nextRes = new Response(String(currentCount + 1), {
      headers: { 'Cache-Control': 'public, max-age=70' }
    });
    await cache.put(keyReq, nextRes);
    return true;
  } catch (_) {
    return true;
  }
}

function parseGeminiPayload(rawText) {
  const cleaned = String(rawText || '')
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  try {
    const parsed = JSON.parse(cleaned);
    if (parsed && typeof parsed.reply === 'string' && parsed.reply.trim()) {
      const action = (parsed.action && typeof parsed.action === 'object') ? parsed.action : {};
      const type = ALLOWED_ACTION_TYPES.has(action.type) ? action.type : 'none';
      return {
        reply: parsed.reply.trim(),
        followUps: Array.isArray(parsed.followUps)
          ? parsed.followUps.filter(x => typeof x === 'string' && x.trim()).slice(0, 3)
          : [],
        action: {
          type,
          target: typeof action.target === 'string' ? action.target.slice(0, 80) : '',
          label: typeof action.label === 'string' ? action.label.slice(0, 60) : ''
        }
      };
    }
  } catch (_) {}
  if (cleaned) {
    return {
      reply: cleaned.slice(0, 1200),
      followUps: [],
      action: { type: 'none', target: '', label: '' }
    };
  }
  return null;
}

async function handleChatApi(request, env) {
  if (request.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Max-Age': '86400'
      }
    });
  }

  if (request.method === 'GET') {
    return jsonResponse({
      ok: true,
      service: 'ctg-smart-guide',
      model: CHAT_MODEL,
      aiConfigured: Boolean(env && env.GEMINI_API_KEY)
    });
  }

  if (request.method !== 'POST') {
    return jsonResponse({ error: 'Method not allowed' }, 405);
  }

  if (!env || !env.GEMINI_API_KEY) {
    return jsonResponse({ fallback: true, reason: 'no_api_key' }, 503);
  }

  const allowed = await checkEdgeRateLimit(request);
  if (!allowed) {
    return jsonResponse({ fallback: true, reason: 'rate_limit' }, 429);
  }

  let body;
  try {
    body = await request.json();
  } catch (_) {
    return jsonResponse({ fallback: true, reason: 'invalid_json' }, 400);
  }

  const userMsg = typeof body?.message === 'string' ? body.message.trim().slice(0, 500) : '';
  if (!userMsg) {
    return jsonResponse({ error: 'Empty message' }, 400);
  }

  const rawHistory = Array.isArray(body?.history) ? body.history.slice(-6) : [];
  const contents = [];
  for (const turn of rawHistory) {
    if (!turn || typeof turn.text !== 'string') continue;
    const text = turn.text.trim().slice(0, 600);
    if (!text) continue;
    const role = turn.role === 'model' ? 'model' : 'user';
    contents.push({ role, parts: [{ text }] });
  }

  const portalContext = typeof body?.context === 'string' ? body.context.trim().slice(0, 3500) : '';
  const finalUserPrompt = portalContext
    ? `[PORTAL_CONTEXT]\n${portalContext}\n[/PORTAL_CONTEXT]\n\nইউজারের প্রশ্ন: ${userMsg}`
    : userMsg;

  contents.push({ role: 'user', parts: [{ text: finalUserPrompt }] });

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${CHAT_MODEL}:generateContent?key=${encodeURIComponent(env.GEMINI_API_KEY)}`;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 9000);

  try {
    const upstream = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
        contents,
        generationConfig: {
          responseMimeType: 'application/json',
          temperature: 0.45,
          maxOutputTokens: 650
        }
      })
    });
    clearTimeout(timeoutId);

    if (!upstream.ok) {
      const reason = upstream.status === 429 ? 'quota_exceeded' : `upstream_${upstream.status}`;
      return jsonResponse({ fallback: true, reason }, 502);
    }

    const data = await upstream.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    const parsed = parseGeminiPayload(rawText);
    if (!parsed) {
      return jsonResponse({ fallback: true, reason: 'empty_candidate' }, 502);
    }

    return jsonResponse({
      fallback: false,
      model: CHAT_MODEL,
      ...parsed
    }, 200);
  } catch (err) {
    clearTimeout(timeoutId);
    const reason = err?.name === 'AbortError' ? 'timeout' : 'network_error';
    return jsonResponse({ fallback: true, reason }, 504);
  }
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // Direct Short URLs (for easy typing from posters & social shares)
    if (url.pathname === '/passport' || url.pathname === '/p') {
      return Response.redirect(`${url.origin}/?view=passport#ctg-passport`, 302);
    }
    if (url.pathname === '/quiz' || url.pathname === '/q') {
      return Response.redirect(`${url.origin}/?view=quiz#ctg-quiz`, 302);
    }
    if (url.pathname === '/emergency' || url.pathname === '/hotline') {
      return Response.redirect(`${url.origin}/emergency.html`, 302);
    }

    // Hybrid AI Chatbot API
    if (url.pathname === '/api/chat') {
      return handleChatApi(request, env);
    }

    // Weather API with 10-min Edge Cache
    if (url.pathname === '/api/weather') {
      const targetUrl = 'https://api.open-meteo.com/v1/forecast?latitude=22.3569&longitude=91.7832&current=temperature_2m,rain&timezone=auto';
      const cache = caches.default;
      const cacheKey = new Request(new URL('/api/weather', request.url).toString(), {
        method: 'GET'
      });

      let response = await cache.match(cacheKey);
      if (response) return response;

      try {
        const upstream = await fetch(targetUrl, {
          headers: { 'User-Agent': 'CTGPORTAL/2.2 (ctgportal.gtouchbd.com)' },
          cf: { cacheTtl: 600, cacheEverything: true }
        });

        if (!upstream.ok) {
          return new Response(JSON.stringify({ error: 'Upstream weather service unavailable' }), {
            status: 502,
            headers: { 'Content-Type': 'application/json' }
          });
        }

        const data = await upstream.json();
        response = new Response(JSON.stringify(data), {
          status: 200,
          headers: {
            'Content-Type': 'application/json; charset=utf-8',
            'Cache-Control': 'public, max-age=600, s-maxage=600',
            'Access-Control-Allow-Origin': '*',
            'X-Proxy-By': 'Cloudflare-Worker'
          }
        });

        ctx.waitUntil(cache.put(cacheKey, response.clone()));
        return response;
      } catch (err) {
        return new Response(JSON.stringify({ error: err.message }), {
          status: 500,
          headers: { 'Content-Type': 'application/json' }
        });
      }
    }

    // Serve static assets via Workers Static Assets binding
    return env.ASSETS.fetch(request);
  }
};
