/**
 * Cloudflare Pages Function: /api/weather
 * Edge-cached weather proxy for Chattogram
 * Caches response for 10 minutes (600s) to protect Open-Meteo rate limits under 3000+ concurrent traffic
 */
export async function onRequest(context) {
  const { request } = context;

  // Open-Meteo coordinates for Chattogram
  const targetUrl = 'https://api.open-meteo.com/v1/forecast?latitude=22.3569&longitude=91.7832&current=temperature_2m,rain&timezone=auto';

  // Use Cloudflare Edge Cache API
  const cache = caches.default;
  const cacheKey = new Request(new URL('/api/weather', request.url).toString(), {
    method: 'GET'
  });

  let response = await cache.match(cacheKey);
  if (response) {
    return response;
  }

  try {
    const upstream = await fetch(targetUrl, {
      headers: {
        'User-Agent': 'CTGPORTAL/2.1 (ctgportal.gtouchbd.com)'
      },
      cf: {
        cacheTtl: 600,
        cacheEverything: true
      }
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
        'X-Proxy-By': 'Cloudflare-Pages-Edge'
      }
    });

    // Store in edge cache
    context.waitUntil(cache.put(cacheKey, response.clone()));
    return response;
  } catch (err) {
    return new Response(JSON.stringify({ error: 'Failed to fetch live weather', details: err.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
