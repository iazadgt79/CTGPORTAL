/**
 * Cloudflare Worker for CTG PORTAL
 * Handles /api/weather with 10-minute edge caching, and serves all static assets
 */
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
