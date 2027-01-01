/**
 * CTG PORTAL — Engagement Features (js/engage.js)
 * - Passport challenge links (state encoded in URL, no server needed) + friend comparison
 * - Next-destination suggestions, seasonal challenge
 * - Instagram/Facebook story-size poster (1080x1920)
 * - "আপনি কতটা চাটগাঁইয়া?" dialect quiz
 * - Annual event countdown
 * Depends on window.ctgPassportAPI exposed by js/app.js.
 */
function initCtgEngage() {
  'use strict';

  const SITE_URL = 'https://ctgportal.gtouchbd.com/';
  const api = window.ctgPassportAPI;
  const B = (n) => (api ? api.toBangla(n) : String(n));
  const toast = (msg) => (typeof window.showToast === 'function' ? window.showToast(msg) : null);
  const esc = (str) => String(str).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // ===================================================================
  // 1. CHALLENGE LINK — encode checked items as a bitmask in the URL
  // ===================================================================
  // v1 links encoded the old 52-item order (before Fatikchhari Uttar was
  // added as a zone); keep that order for decoding so old links still work.
  const LEGACY_ORDER = ['z_city','z_mirsarai','z_fatikchhari','z_sitakunda','z_sandwip','z_hathazari','z_raozan','z_rangunia','z_boalkhali','z_karnaphuli','z_anwara','z_patiya','z_chandanaish','z_satkania','z_banshkhali','z_lohagara','n_patenga','n_parki','n_guliakhali','n_banshkhali_beach','n_karnaphuli_naval','n_chandranath','n_batali','n_dchill','n_crb_hill','n_tigerpass','n_khoiyachora','n_napittachora','n_sahasradhara','n_suptadhara','n_jhorjhori','n_foyslake','n_mohamaya','n_bhatiari','n_sitakunda_eco','n_banshkhali_eco','n_hazarikhil','n_dc_park','n_ctg_zoo','n_butterfly','h_sampan','h_kalurghat','h_bolikhela','h_bijoymela','h_tunnel','h_shuttle','h_crb','h_warcemetery','f_mezban','f_kalabhuna','f_crab','f_shutki'];

  function encodePassport(idSet) {
    const items = api.allItems;
    const bytes = new Uint8Array(Math.ceil(items.length / 8));
    items.forEach((it, i) => { if (idSet.has(it.id)) bytes[i >> 3] |= (1 << (i & 7)); });
    let bin = '';
    bytes.forEach(b => { bin += String.fromCharCode(b); });
    return '2.' + btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function decodePassport(code) {
    try {
      const [ver, data] = String(code).split('.');
      if (!data || (ver !== '1' && ver !== '2')) return null;
      const order = ver === '1' ? LEGACY_ORDER : api.allItems.map(i => i.id);
      const bin = atob(data.replace(/-/g, '+').replace(/_/g, '/'));
      const set = new Set();
      order.forEach((id, i) => {
        const byte = bin.charCodeAt(i >> 3) || 0;
        if (byte & (1 << (i & 7))) set.add(id);
      });
      return set;
    } catch (e) {
      return null;
    }
  }

  function buildChallengeUrl() {
    const params = new URLSearchParams();
    params.set('view', 'passport');
    params.set('p', encodePassport(api.getDistrictChecked()));
    const name = api.getName();
    if (name) params.set('n', name.slice(0, 32));
    return `${SITE_URL}?${params.toString()}#ctg-passport`;
  }

  function scoreOf(set) {
    const total = api.allItems.length;
    const done = api.allItems.filter(i => set.has(i.id)).length;
    return { total, done, percent: Math.round((done / total) * 100) };
  }

  // Override the basic share function from app.js with a link-based challenge
  window.sharePassportScoreText = function () {
    const name = api.getName() || 'একজন চট্টগ্রাম অভিযাত্রী';
    let url, text;
    if (api.getMode() === 'city') {
      const wards = api.cityWards || [];
      const done = wards.filter(w => api.getCityChecked().has(w.id)).length;
      const percent = Math.round((done / wards.length) * 100);
      const rank = api.getRank(percent);
      url = `${SITE_URL}?view=passport#ctg-passport`;
      text = `🏙️ আমার চাটগাঁইয়া মহানগর পাসপোর্ট স্কোর: ${B(percent)}% (${B(done)}/৪১ ওয়ার্ড)!\n👤 অভিযাত্রী: ${name}\n🎖️ খেতাব: ${rank.title}\n\nআপনি চট্টগ্রাম শহরের ৪১টি ওয়ার্ডের কতটিতে পা রেখেছেন? নিজের সিটি পাসপোর্ট কার্ড বানিয়ে চ্যালেঞ্জ নিন:\n👉 ${url}`;
    } else {
      const mine = api.getDistrictChecked();
      const { done, total, percent } = scoreOf(mine);
      const rank = api.getRank(percent);
      url = buildChallengeUrl();
      text = `🏆 আমার চাটগাঁইয়া পাসপোর্ট স্কোর: ${B(percent)}% (${B(done)}/${B(total)})!\n👤 অভিযাত্রী: ${name}\n🎖️ খেতাব: ${rank.title}\n\nআপনি কি আমাকে হারাতে পারবেন? এই লিংকে আমার স্কোর দেখুন আর নিজের পাসপোর্ট কার্ড বানিয়ে চ্যালেঞ্জ নিন:\n👉 ${url}`;
    }

    if (navigator.share) {
      navigator.share({ title: 'আমার চট্টগ্রাম পাসপোর্ট চ্যালেঞ্জ', text, url }).catch(() => {});
      return;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text)
        .then(() => toast('📋 পাসপোর্ট চ্যালেঞ্জ লিংক কপি হয়েছে! ফেসবুক বা মেসেঞ্জারে পেস্ট করুন।'))
        .catch(() => window.prompt('লিংকটি কপি করুন:', url));
    } else {
      window.prompt('লিংকটি কপি করুন:', url);
    }
  };

  // ===================================================================
  // 2. FRIEND COMPARISON (when the page is opened from a challenge link)
  // ===================================================================
  const urlParams = new URLSearchParams(location.search);
  const friendSet = api && urlParams.get('p') ? decodePassport(urlParams.get('p')) : null;
  const friendName = (urlParams.get('n') || 'আপনার বন্ধু').slice(0, 32);

  function miniMapSvg(set) {
    const zones = api.groups[0].items;
    return `<svg viewBox="0 0 380 490" class="mini-ctg-map" aria-hidden="true">${zones.map(z =>
      `<path d="${api.zonePaths[z.id] || ''}" class="${set.has(z.id) ? 'v' : ''}"/>`).join('')}</svg>`;
  }

  function renderFriendCompare() {
    if (!friendSet) return;
    let box = document.getElementById('passportFriendCompare');
    if (!box) {
      box = document.createElement('div');
      box.id = 'passportFriendCompare';
      box.className = 'passport-friend-card';
      const shell = document.querySelector('#ctg-passport .passport-shell');
      if (!shell) return;
      shell.parentNode.insertBefore(box, shell);
    }
    const mine = api.getDistrictChecked();
    const f = scoreOf(friendSet);
    const m = scoreOf(mine);
    const both = api.allItems.filter(i => friendSet.has(i.id) && mine.has(i.id)).length;
    const onlyFriend = api.allItems.filter(i => friendSet.has(i.id) && !mine.has(i.id));
    const verdict = m.percent > f.percent
      ? `আপনি ${esc(friendName)}-কে ${B(m.percent - f.percent)}% এ হারিয়ে দিয়েছেন!`
      : m.percent === f.percent
        ? 'দুজনের স্কোর সমান! আরেকটা জায়গা ঘুরে এগিয়ে যান।'
        : `${esc(friendName)} আপনার চেয়ে ${B(f.percent - m.percent)}% এগিয়ে। নিচের তালিকায় টিক দিয়ে চ্যালেঞ্জ নিন!`;

    box.innerHTML = `
      <div class="pf-head">
        <div class="pf-eyebrow">চ্যালেঞ্জ এসেছে</div>
        <div class="pf-title"><b>${esc(friendName)}</b> আপনাকে চট্টগ্রাম পাসপোর্ট চ্যালেঞ্জ দিয়েছেন</div>
      </div>
      <div class="pf-versus">
        <div class="pf-side">
          ${miniMapSvg(friendSet)}
          <div class="pf-score">${B(f.percent)}%</div>
          <div class="pf-name">${esc(friendName)}</div>
          <div class="pf-rank">${esc(api.getRank(f.percent).title)}</div>
        </div>
        <div class="pf-vs">VS</div>
        <div class="pf-side me">
          ${miniMapSvg(mine)}
          <div class="pf-score">${B(m.percent)}%</div>
          <div class="pf-name">আপনি</div>
          <div class="pf-rank">${esc(api.getRank(m.percent).title)}</div>
        </div>
      </div>
      <div class="pf-verdict">${verdict}</div>
      <div class="pf-stats">দুজনেই ঘুরেছেন: <b>${B(both)}টি</b> · শুধু ${esc(friendName)} ঘুরেছেন: <b>${B(onlyFriend.length)}টি</b></div>
      ${onlyFriend.length ? `<div class="pf-only">${onlyFriend.slice(0, 12).map(i =>
        `<button type="button" class="pf-chip" data-action="toggleDistrictItem" data-item-id="${esc(i.id)}">${esc(i.short)} +</button>`).join('')}</div>` : ''}
      <div class="pf-actions">
        <button type="button" class="passport-share-btn" data-action="sharePassportScoreText">আমার স্কোর দিয়ে পাল্টা চ্যালেঞ্জ</button>
      </div>`;
  }

  // ===================================================================
  // 3. NEXT DESTINATIONS / SEASONAL CHALLENGE
  // ===================================================================
  function getSeasonalChallenge(date = new Date()) {
    const m = date.getMonth() + 1;
    if (m >= 6 && m <= 9) {
      return { title: 'বর্ষার ঝর্ণা চ্যালেঞ্জ', desc: 'বর্ষায় ঝর্ণাগুলো পূর্ণ যৌবনে থাকে। পিচ্ছিল পথে সাবধানে ট্রেক করুন।', items: ['n_khoiyachora', 'n_napittachora', 'n_sahasradhara', 'n_suptadhara', 'n_jhorjhori', 'n_mohamaya'] };
    }
    if (m === 10 || m === 11) {
      return { title: 'হেমন্তের পাহাড় ও লেক চ্যালেঞ্জ', desc: 'আকাশ পরিষ্কার, আবহাওয়া আরামদায়ক — পাহাড়ে ওঠা ও লেকে নৌকা ভ্রমণের সেরা সময়।', items: ['n_chandranath', 'n_batali', 'n_bhatiari', 'n_mohamaya', 'n_foyslake', 'n_crb_hill'] };
    }
    if (m === 12 || m <= 2) {
      return { title: 'শীতের মেলা ও সৈকত চ্যালেঞ্জ', desc: 'বিজয় মেলা, টিউলিপ বাগান আর শীতের সৈকতে সূর্যাস্ত — শীতেই চট্টগ্রাম সবচেয়ে রঙিন।', items: ['h_bijoymela', 'n_dc_park', 'n_patenga', 'n_parki', 'n_guliakhali', 'f_crab'] };
    }
    return { title: 'বৈশাখী ঐতিহ্য চ্যালেঞ্জ', desc: 'জব্বারের বলি খেলা, সিআরবির বৈশাখ আর কর্ণফুলীর সাম্পান — খাঁটি চাটগাঁইয়া বৈশাখ।', items: ['h_bolikhela', 'h_crb', 'h_sampan', 'h_kalurghat', 'f_mezban'] };
  }

  function suggestNextDestinations(set, count = 3) {
    const picks = [];
    const add = (id, reason) => {
      if (picks.length >= count || set.has(id) || picks.some(p => p.id === id)) return;
      const it = api.allItems.find(i => i.id === id);
      if (it) picks.push({ ...it, reason });
    };
    // 1st: popular unvisited spots
    api.allItems.filter(i => i.popular).forEach(i => add(i.id, 'জনপ্রিয় দর্শনীয় স্থান'));
    // 2nd: remaining unvisited spots
    api.allItems.forEach(i => add(i.id, 'নতুন অভিজ্ঞতা'));
    return picks;
  }

  function renderPassportExtras() {
    const box = document.getElementById('passportExtras');
    if (!box) return;
    const set = api.getDistrictChecked();
    const season = getSeasonalChallenge();
    const seasonDone = season.items.filter(id => set.has(id)).length;
    const seasonPct = Math.round((seasonDone / season.items.length) * 100);
    const next = suggestNextDestinations(set);
    const itemById = (id) => api.allItems.find(i => i.id === id);

    box.innerHTML = `
      <div class="px-panel">
        <div class="px-title">${esc(season.title)} <span>${B(seasonDone)}/${B(season.items.length)}</span></div>
        <p class="px-desc">${esc(season.desc)}</p>
        <div class="px-progress"><i style="width:${seasonPct}%"></i></div>
        <div class="px-chip-row">
          ${season.items.map(id => {
            const it = itemById(id);
            if (!it) return '';
            return `<button type="button" class="px-chip ${set.has(id) ? 'done' : ''}" data-action="toggleDistrictItem" data-item-id="${esc(id)}" aria-pressed="${set.has(id)}">${set.has(id) ? '✓ ' : ''}${esc(it.short)}</button>`;
          }).join('')}
        </div>
      </div>

      <div class="px-panel">
        <div class="px-title">আপনার পরবর্তী গন্তব্য</div>
        ${next.length ? next.map(it => `
          <div class="px-next">
            <div>
              <div class="px-next-name">${esc(it.label)}</div>
              <div class="px-next-reason">${esc(it.reason)}</div>
            </div>
            <div class="px-next-actions">
              <button type="button" class="px-mini-btn" data-action="askCtgBot" data-bot-query="${esc(it.short)} কীভাবে যাব">কীভাবে যাব</button>
              <button type="button" class="px-mini-btn done" data-action="toggleDistrictItem" data-item-id="${esc(it.id)}">ঘুরেছি</button>
            </div>
          </div>`).join('') : '<p class="px-desc">অভিনন্দন! আপনি চট্টগ্রামের সব জায়গা ঘুরে ফেলেছেন।</p>'}
      </div>`;
    if (window.ctgI18n) window.ctgI18n.refresh();
  }

  // ===================================================================
  // 4. STORY-SIZE POSTER (1080 x 1920) for Facebook / Instagram stories
  // ===================================================================
  window.downloadPassportStory = async function () {
    try { if (document.fonts && document.fonts.ready) await document.fonts.ready; } catch (e) {}
    const W = 1080, H = 1920;
    const canvas = document.createElement('canvas');
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext('2d');
    const isCity = (api && api.getMode && api.getMode() === 'city');
    const set = api.getChecked();
    const total = isCity ? (api.cityWards ? api.cityWards.length : 41) : api.allItems.length;
    const done = isCity ? (api.cityWards ? api.cityWards.filter(w => set.has(w.id)).length : set.size) : api.allItems.filter(i => set.has(i.id)).length;
    const percent = Math.round((done / total) * 100);
    const rank = api.getRank(percent);
    const name = api.getName() || 'চট্টগ্রাম অভিযাত্রী';
    const wrap = window.wrapCanvasText;

    // 1. Crisp Clean White Background (Story Size: 1080x1920)
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, W, H);

    // 2. Double Vintage Elegant Border Frame (Teal & Warm Amber Gold)
    ctx.strokeStyle = '#1F5C58'; ctx.lineWidth = 4; ctx.strokeRect(36, 36, W - 72, H - 72);
    ctx.strokeStyle = 'rgba(181,87,46,0.45)'; ctx.lineWidth = 1.5; ctx.strokeRect(50, 50, W - 100, H - 100);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#B5572E'; ctx.font = '600 24px "IBM Plex Mono", monospace';
    ctx.fillText(isCity ? 'CHATTOGRAM CITY CORPORATION · 41 WARDS EXPLORER' : 'PORTO GRANDE DE BENGALA · EXPLORER PASSPORT', W / 2, 130);
    ctx.fillStyle = '#0F2438'; ctx.font = '700 58px "Hind Siliguri", sans-serif';
    ctx.fillText(isCity ? 'আমার চাটগাঁইয়া মহানগর পাসপোর্ট' : 'আমার চাটগাঁইয়া জেলা পাসপোর্ট', W / 2, 210);
    ctx.fillStyle = '#475569'; ctx.font = '600 32px "Hind Siliguri", sans-serif';
    if (window.fitCanvasText) window.fitCanvasText(ctx, `অভিযাত্রী: ${name}`, W / 2, 266, 880); else ctx.fillText(`অভিযাত্রী: ${name}`, W / 2, 266);

    // Score ring with progress arc
    const cx = W / 2, cy = 430, r = 118;
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = '#F0FDF4'; ctx.fill();
    ctx.lineWidth = 14; ctx.strokeStyle = '#E2E8F0'; ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * percent / 100));
    ctx.strokeStyle = '#1F5C58'; ctx.lineCap = 'round'; ctx.stroke(); ctx.lineCap = 'butt';
    ctx.fillStyle = '#1F5C58'; ctx.font = '700 76px "IBM Plex Mono", monospace';
    ctx.fillText(`${B(percent)}%`, cx, cy + 18);
    ctx.fillStyle = '#475569'; ctx.font = '600 26px "Hind Siliguri", sans-serif';
    ctx.fillText(isCity ? `${B(done)}/৪১ ওয়ার্ড সম্পন্ন` : `${B(done)}/${B(total)} সম্পন্ন`, cx, cy + 62);

    // Rank banner
    ctx.fillStyle = '#B5572E'; ctx.fillRect(140, 590, W - 280, 76);
    ctx.fillStyle = '#FFFFFF'; ctx.font = '700 40px "Hind Siliguri", sans-serif';
    if (window.fitCanvasText) window.fitCanvasText(ctx, rank.title, W / 2, 642, 760); else ctx.fillText(rank.title, W / 2, 642);
    ctx.fillStyle = '#1E293B'; ctx.font = '500 27px "Hind Siliguri", sans-serif';
    if (wrap) wrap(ctx, rank.desc, W / 2, 715, 820, 38, 2);

    // Map Box on White Card
    if (isCity && api.cityWards) {
      const mapScale = 1.05;
      ctx.save();
      ctx.translate(289, 746);
      ctx.scale(mapScale, mapScale);
      ctx.lineJoin = 'round';
      api.cityWards.forEach(w => {
        const isVis = set.has(w.id);
        const p = new Path2D(w.d);
        ctx.fillStyle = isVis ? '#10B981' : '#F87171';
        ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 1.2;
        ctx.fill(p); ctx.stroke(p);

        if (w.lx && w.ly) {
          ctx.save();
          ctx.font = '700 11px "Hind Siliguri", sans-serif';
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 3; ctx.lineJoin = 'round';
          ctx.strokeText(B(w.no), w.lx, w.ly);
          ctx.fillStyle = isVis ? '#064E3B' : '#0F172A';
          ctx.fillText(B(w.no), w.lx, w.ly);
          ctx.restore();
        }
      });
      ctx.restore();
    } else {
      const mapScale = 1.75;
      const mapW = 380 * mapScale;
      ctx.save();
      ctx.translate((W - mapW) / 2, 800);
      ctx.scale(mapScale, mapScale);
      ctx.lineJoin = 'round';
      api.groups[0].items.forEach(z => {
        const d = api.zonePaths[z.id];
        if (!d) return;
        const p = new Path2D(d);
        ctx.fillStyle = set.has(z.id) ? '#10B981' : '#F87171';
        ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 1.1;
        ctx.fill(p); ctx.stroke(p);
      });
      ctx.restore();
    }

    // Earned highlights row
    const badgeY = 1660;
    if (isCity && api.cityWards) {
      const visitedWards = api.cityWards.filter(w => set.has(w.id)).slice(0, 6);
      if (visitedWards.length) {
        ctx.fillStyle = '#0F2438'; ctx.font = '700 26px "Hind Siliguri", sans-serif';
        ctx.fillText('ঘোরা জনপ্রিয় ওয়ার্ডসমূহ', W / 2, badgeY - 24);
        ctx.font = '600 22px "Hind Siliguri", sans-serif';
        const titles = visitedWards.map(w => w.short);
        const widths = titles.map(t => ctx.measureText(t).width + 36);
        const rows = [[]]; let rowW = 0;
        titles.forEach((t, i) => {
          if (rowW + widths[i] > 900 && rows[rows.length - 1].length) { rows.push([]); rowW = 0; }
          rows[rows.length - 1].push(i); rowW += widths[i] + 12;
        });
        rows.slice(0, 2).forEach((row, ri) => {
          const totalW = row.reduce((s, i) => s + widths[i] + 12, -12);
          let x = (W - totalW) / 2;
          row.forEach(i => {
            const y = badgeY + ri * 54;
            ctx.fillStyle = '#ECFDF5'; ctx.fillRect(x, y, widths[i], 42);
            ctx.strokeStyle = '#10B981'; ctx.lineWidth = 1.5; ctx.strokeRect(x, y, widths[i], 42);
            ctx.fillStyle = '#065F46'; ctx.fillText(titles[i], x + widths[i] / 2, y + 29);
            x += widths[i] + 12;
          });
        });
      } else {
        ctx.fillStyle = '#64748B'; ctx.font = '500 26px "Hind Siliguri", sans-serif';
        ctx.fillText('শহরের প্রথম ওয়ার্ডে পা রাখতে ম্যাপে টিক দিন!', W / 2, badgeY + 10);
      }
    } else {
      const visitedSpots = api.allItems.filter(i => set.has(i.id)).slice(0, 6);
      if (visitedSpots.length) {
        ctx.fillStyle = '#0F2438'; ctx.font = '700 26px "Hind Siliguri", sans-serif';
        ctx.fillText('ঘোরা জনপ্রিয় স্থান ও উপজেলা', W / 2, badgeY - 24);
        ctx.font = '600 22px "Hind Siliguri", sans-serif';
        const titles = visitedSpots.map(s => s.short);
        const widths = titles.map(t => ctx.measureText(t).width + 36);
        const rows = [[]]; let rowW = 0;
        titles.forEach((t, i) => {
          if (rowW + widths[i] > 900 && rows[rows.length - 1].length) { rows.push([]); rowW = 0; }
          rows[rows.length - 1].push(i); rowW += widths[i] + 12;
        });
        rows.slice(0, 2).forEach((row, ri) => {
          const totalW = row.reduce((s, i) => s + widths[i] + 12, -12);
          let x = (W - totalW) / 2;
          row.forEach(i => {
            const y = badgeY + ri * 54;
            ctx.fillStyle = '#ECFDF5'; ctx.fillRect(x, y, widths[i], 42);
            ctx.strokeStyle = '#10B981'; ctx.lineWidth = 1.5; ctx.strokeRect(x, y, widths[i], 42);
            ctx.fillStyle = '#065F46'; ctx.fillText(titles[i], x + widths[i] / 2, y + 29);
            x += widths[i] + 12;
          });
        });
      } else {
        ctx.fillStyle = '#64748B'; ctx.font = '500 26px "Hind Siliguri", sans-serif';
        ctx.fillText('পাসপোর্টে পছন্দের জায়গায় টিক দিয়ে যাত্রা শুরু করুন!', W / 2, badgeY + 10);
      }
    }

    // Footer (with new lighthouse logo)
    ctx.fillStyle = '#0F2438'; ctx.fillRect(90, 1780, W - 180, 80);
    if (window.loadPosterLogo && window.drawPosterLogo) {
      window.drawPosterLogo(ctx, await window.loadPosterLogo(), 150, 1820, 32);
    }
    ctx.strokeStyle = '#1F5C58'; ctx.lineWidth = 2; ctx.strokeRect(90, 1780, W - 180, 80);
    ctx.fillStyle = '#FFFFFF'; ctx.font = '700 25px "Hind Siliguri", sans-serif';
    ctx.fillText(isCity ? 'নিজের ৪১ ওয়ার্ড সিটি পাসপোর্ট বানান:' : 'নিজের পাসপোর্ট কার্ড বানান:', W / 2 + 30, 1813);
    ctx.fillStyle = '#E3A857'; ctx.font = '700 26px "IBM Plex Mono", monospace';
    ctx.fillText('ctgportal.gtouchbd.com', W / 2 + 30, 1846);

    const link = document.createElement('a');
    link.download = isCity ? `chattogram-city-passport-story-${percent}pct.png` : `chattogram-passport-story-${percent}pct.png`;
    link.href = canvas.toDataURL('image/png');
    document.body.appendChild(link); link.click(); document.body.removeChild(link);
    toast(isCity ? 'মহানগর ৪১ ওয়ার্ড স্টোরি পোস্টার ডাউনলোড হয়েছে! স্টোরিতে দিন।' : 'স্টোরি সাইজ পোস্টার ডাউনলোড হয়েছে! ফেসবুক/ইনস্টাগ্রাম স্টোরিতে দিন।');
  };

  // ===================================================================
  // 5. "আপনি কতটা চাটগাঁইয়া?" DIALECT QUIZ
  // ===================================================================
  const QUIZ = [
    { q: '"গম আছন্নি?" মানে কী?', a: 'ভালো আছেন?', o: ['খাবার খেয়েছেন?', 'কোথায় যাচ্ছেন?', 'গরম লাগছে?'] },
    { q: '"ফোয়া" বলতে কাকে বোঝায়?', a: 'ছেলে', o: ['মেয়ে', 'ফুফু', 'বন্ধু'] },
    { q: '"বদ্দা" কাকে ডাকা হয়?', a: 'বড় ভাই', o: ['বাবা', 'মামা', 'ছোট ভাই'] },
    { q: '"কিল্লাই" মানে কী?', a: 'কেন', o: ['কীভাবে', 'কখন', 'কোথায়'] },
    { q: '"কডে যর?" মানে কী?', a: 'কোথায় যাচ্ছ?', o: ['কী করছ?', 'কখন আসবে?', 'কী খাচ্ছ?'] },
    { q: '"ফানি" মানে কী?', a: 'পানি', o: ['মজা', 'ফেনা', 'খাবার'] },
    { q: '"ন জানি" মানে কী?', a: 'জানি না', o: ['জানি', 'জানতে চাই', 'জেনে নাও'] },
    { q: '"মেজ্জান" কী?', a: 'মেজবান (বড় ভোজ)', o: ['মেহমান', 'মেজাজ', 'বাজার'] },
    { q: '"এডে আয়" মানে কী?', a: 'এখানে আসো', o: ['ওখানে যাও', 'এখন খাও', 'বসে থাকো'] },
    { q: '"বেয়াগ্গুন" মানে কী?', a: 'সবাই', o: ['কেউ না', 'বেগুন', 'অনেক দূরে'] }
  ];

  function quizRank(score) {
    if (score <= 3) return { title: 'নতুন মেহমান', desc: 'চাটগাঁইয়া ভাষা শেখা কেবল শুরু! আশেপাশের বদ্দাদের সাথে বেশি আড্ডা দিন।' };
    if (score <= 6) return { title: 'আধা চাটগাঁইয়া', desc: 'বেশ ভালো! চায়ের দোকানের আলাপ মোটামুটি ধরতে পারেন।' };
    if (score <= 8) return { title: 'খাঁটি চাটগাঁইয়া', desc: 'আপনি মেজ্জানে গিয়ে নিশ্চিন্তে আলাপ জমাতে পারবেন!' };
    return { title: 'চাটগাঁইয়া বদ্দা', desc: 'বাপরে! আপনি চাটগাঁইয়া ভাষার জীবন্ত অভিধান!' };
  }

  const quizState = { order: [], idx: 0, score: 0, answered: false };

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  function startQuiz() {
    quizState.order = shuffle(QUIZ.map((_, i) => i));
    quizState.idx = 0; quizState.score = 0; quizState.answered = false;
    renderQuiz();
  }

  function renderQuiz() {
    const shell = document.getElementById('ctgQuizShell');
    if (!shell) return;
    if (quizState.idx >= QUIZ.length) return renderQuizResult(shell);
    const item = QUIZ[quizState.order[quizState.idx]];
    const options = shuffle([item.a, ...item.o]);
    shell.innerHTML = `
      <div class="quiz-top">
        <span>প্রশ্ন ${B(quizState.idx + 1)}/${B(QUIZ.length)}</span>
        <span id="quizScoreNow">স্কোর: ${B(quizState.score)}</span>
      </div>
      <div class="px-progress" role="progressbar" aria-valuemin="0" aria-valuemax="${QUIZ.length}" aria-valuenow="${quizState.idx}" aria-label="কুইজ অগ্রগতি"><i style="width:${(quizState.idx / QUIZ.length) * 100}%"></i></div>
      <div class="quiz-q">${esc(item.q)}</div>
      <div class="quiz-opts">
        ${options.map(op => `<button type="button" class="quiz-opt" data-ans="${esc(op)}">${esc(op)}</button>`).join('')}
      </div>
      <div class="quiz-feedback" id="quizFeedback" aria-live="polite"></div>`;
    quizState.answered = false;
    shell.querySelectorAll('.quiz-opt').forEach(btn => {
      btn.addEventListener('click', () => {
        if (quizState.answered) return;
        quizState.answered = true;
        const correct = btn.dataset.ans === item.a;
        if (correct) quizState.score++;
        const scoreNow = document.getElementById('quizScoreNow');
        if (scoreNow) scoreNow.textContent = 'স্কোর: ' + B(quizState.score);
        shell.querySelectorAll('.quiz-opt').forEach(b => {
          b.disabled = true;
          if (b.dataset.ans === item.a) b.classList.add('right');
        });
        if (!correct) btn.classList.add('wrong');
        const fb = document.getElementById('quizFeedback');
        if (fb) {
          fb.innerHTML = `${correct ? '<b>ঠিক উত্তর!</b>' : `<b>হয়নি!</b> সঠিক উত্তর: ${esc(item.a)}`}
            <button type="button" class="px-mini-btn" id="quizNextBtn">${quizState.idx + 1 >= QUIZ.length ? 'ফলাফল দেখুন' : 'পরের প্রশ্ন'}</button>`;
          const nextBtn = document.getElementById('quizNextBtn');
          nextBtn.addEventListener('click', () => { quizState.idx++; renderQuiz(); });
          nextBtn.focus();
        }
      });
    });
  }

  function shareQuizLink(scoreText = '') {
    const quizUrl = `${SITE_URL}?view=quiz#ctg-quiz`;
    const text = scoreText
      ? `${scoreText}\n\nআপনি কতটা চাটগাঁইয়া? পরীক্ষা দিয়ে দেখুন:\n👉 ${quizUrl}`
      : `🗣️ "আপনি কতটা চাটগাঁইয়া?"—১০টি খাঁটি চাটগাঁইয়া শব্দের অর্থ জানেন কি? এখনই পরীক্ষা দিয়ে আপনার স্কোর ও খেতাব জানুন:\n👉 ${quizUrl}`;

    if (navigator.share) {
      navigator.share({ title: 'আপনি কতটা চাটগাঁইয়া? কুইজ', text: text, url: quizUrl }).catch(() => {});
      return;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => toast('📋 কুইজের লিংক কপি হয়েছে! ফেসবুক বা মেসেঞ্জারে পেস্ট করুন।'));
    } else {
      window.prompt('কুইজের লিংকটি কপি করুন:', quizUrl);
    }
  }

  function renderQuizResult(shell) {
    const rank = quizRank(quizState.score);
    try { const prevBest = Math.min(QUIZ.length, Math.max(0, Number(localStorage.getItem('ctg_quiz_best') || 0) || 0)); localStorage.setItem('ctg_quiz_best', String(Math.max(quizState.score, prevBest))); } catch (e) {}
    shell.innerHTML = `
      <div class="quiz-result">
        <div class="quiz-result-score">${B(quizState.score)}/${B(QUIZ.length)}</div>
        <div class="p-rank-tag">${esc(rank.title)}</div>
        <p class="px-desc">${esc(rank.desc)}</p>
        <div class="pf-actions">
          <button type="button" class="passport-share-btn" id="quizShareBtn">ফলাফল শেয়ার করুন</button>
          <button type="button" class="passport-ctrl-btn" id="quizRetryBtn">আবার খেলুন</button>
        </div>
      </div>`;
    if (window.ctgI18n) window.ctgI18n.refresh();
    document.getElementById('quizRetryBtn').addEventListener('click', startQuiz);
    document.getElementById('quizShareBtn').addEventListener('click', () => {
      const summary = `🏆 "আপনি কতটা চাটগাঁইয়া?" কুইজে আমি পেয়েছি ${B(quizState.score)}/${B(QUIZ.length)} — খেতাব: ${rank.title}!`;
      shareQuizLink(summary);
    });
  }

  function renderQuizIntro() {
    const shell = document.getElementById('ctgQuizShell');
    if (!shell) return;
    let best = 0;
    try { best = Math.min(QUIZ.length, Math.max(0, Number(localStorage.getItem('ctg_quiz_best') || 0) || 0)); } catch (e) {}
    shell.innerHTML = `
      <div class="quiz-result">
        <div class="quiz-q">১০টি প্রশ্ন · প্রতিটিতে ৪টি অপশন</div>
        ${(window.ctgI18n && window.ctgI18n.getLang() === 'en') ? '<p class="px-desc">Note: the questions and options are in the Chatgaiya dialect by design — that is the challenge!</p>' : ''}
        <p class="px-desc">${best ? `আপনার আগের সেরা স্কোর: <b>${B(best)}/${B(QUIZ.length)}</b>` : 'চাটগাঁইয়া শব্দগুলোর মানে কতটা জানেন, যাচাই করুন!'}</p>
        <div style="display:flex; justify-content:center; gap:12px; flex-wrap:wrap; margin-top:16px;">
          <button type="button" class="passport-dl-btn" id="quizStartBtn">কুইজ শুরু করুন</button>
          <button type="button" class="passport-share-btn" id="quizIntroShareBtn">কুইজ লিংক বন্ধুদের পাঠান</button>
        </div>
      </div>`;
    if (window.ctgI18n) window.ctgI18n.refresh();
    document.getElementById('quizStartBtn').addEventListener('click', startQuiz);
    document.getElementById('quizIntroShareBtn')?.addEventListener('click', () => shareQuizLink());
  }

  // ===================================================================
  // 6. ANNUAL EVENT COUNTDOWN
  // ===================================================================
  // Verified 2026 editions (organiser/press reports, checked 25 Dec 2026):
  // - Boli Khela: 117th edition 25 Apr 2026 (12 Boishakh), Laldighi Maidan.
  // - Pahela Boishakh: 14 Apr, DC Hill (district admin) + CRB Shirish Tala.
  // - Book fair: CCC fair at gymnasium ground beside M A Aziz Stadium; in 2026
  //   it ran 31 Mar-18 Apr (delayed by election/Ramadan), so no fixed date.
  // - Bijoy Mela 2026: district admin at CRB 14-16 Dec; BSCIC fair at Laldighi
  //   15-24 Dec. Venue/date change yearly -> organiser announcement only.
  // - Trade fair (CITF) 2026: 20 Nov-29 Dec, Polo Ground, Chittagong Chamber.
  // - Maizbhandar Orosh: 10 Magh = 24 Jan (121st, 24 Jan 2027 announced).
  const EVENTS = [
    { name: 'মাইজভান্ডার ওরশ শরিফ', enName: "Maizbhandar Orosh Sharif", enPlace: "Maizbhandar Darbar Sharif, Fatikchhari (10 Magh)", enNote: "Organiser: Gausia Ahmadiya Manzil", place: 'মাইজভান্ডার দরবার শরিফ, ফটিকছড়ি (১০ মাঘ)', month: 1, day: 24, approx: false, note: 'আয়োজক: গাউছিয়া আহমদিয়া মঞ্জিল' },
    { name: 'অমর একুশে (শহীদ দিবস)', enName: "Ekushey February (Martyrs' Day)", enPlace: "Central Shaheed Minar, Chattogram", enNote: "Book fair dates per organiser (CCC) \u2014 venue: gymnasium ground beside M A Aziz Stadium", place: 'কেন্দ্রীয় শহীদ মিনার, চট্টগ্রাম', month: 2, day: 21, approx: false, note: 'বইমেলার তারিখ আয়োজক (চসিক) ঘোষণা অনুযায়ী — ভেন্যু: এম এ আজিজ স্টেডিয়াম সংলগ্ন জিমনেসিয়াম মাঠ' },
    { name: 'পহেলা বৈশাখ', enName: "Pahela Boishakh", enPlace: "DC Hill & CRB Shirish Tala", enNote: "Organisers: District Administration (DC Hill) & Sammilita Nababarsha Committee (CRB)", place: 'ডিসি হিল ও সিআরবি শিরীষতলা', month: 4, day: 14, approx: false, note: 'আয়োজক: জেলা প্রশাসন (ডিসি হিল) ও সম্মিলিত নববর্ষ উদ্‌যাপন পরিষদ (সিআরবি)' },
    { name: 'জব্বারের বলি খেলা', enName: "Jabbarer Boli Khela", enPlace: "Laldighi Maidan (every year on 12 Boishakh)", enNote: "Organiser: Abdul Jabbar Smriti Bolikhela & Boishakhi Mela Committee", place: 'লালদীঘি ময়দান (প্রতি বছর ১২ বৈশাখ)', month: 4, day: 25, approx: false, note: 'আয়োজক: আবদুল জব্বার স্মৃতি বলীখেলা ও বৈশাখী মেলা কমিটি' },
    { name: 'চট্টগ্রাম আন্তর্জাতিক বাণিজ্য মেলা', enName: "Chattogram International Trade Fair", enPlace: "Railway Polo Ground", enNote: "Organiser: Chittagong Chamber (CCCI). 2026 edition: 20 Nov\u201329 Dec; next dates per organiser", place: 'রেলওয়ে পলোগ্রাউন্ড মাঠ', month: 11, day: 20, approx: true, note: 'আয়োজক: চিটাগাং চেম্বার (সিসিসিআই)। ২০২৬ আসর: ২০ নভেম্বর–২৯ ডিসেম্বর; পরের আসরের তারিখ আয়োজকের ঘোষণা অনুযায়ী' },
    { name: 'বিজয় মেলা', enName: "Bijoy Mela", enPlace: "Venue changes yearly (2026: CRB Shirish Tala & Laldighi Maidan)", enNote: "Organisers: District Administration / BSCIC. Dates & venue per organiser", place: 'ভেন্যু প্রতি বছর বদলায় (২০২৬: সিআরবি শিরীষতলা ও লালদীঘি ময়দান)', month: 12, day: 14, approx: true, note: 'আয়োজক: জেলা প্রশাসন / বিসিক। তারিখ ও ভেন্যু আয়োজকের ঘোষণা অনুযায়ী' },
    { name: 'মহান বিজয় দিবস', enName: "Victory Day", enPlace: "Chattogram Shaheed Minar & across the city", enNote: "", place: 'চট্টগ্রাম শহীদ মিনার ও সারা শহর', month: 12, day: 16, approx: false, note: '' }
  ];

  function renderEventCountdown() {
    const grid = document.getElementById('eventCountdownGrid');
    if (!grid) return;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const list = EVENTS.map(ev => {
      let d = new Date(today.getFullYear(), ev.month - 1, ev.day);
      if (d < today) d = new Date(today.getFullYear() + 1, ev.month - 1, ev.day);
      const days = Math.round((d - today) / 86400000);
      return { ...ev, date: d, days, year: d.getFullYear() };
    }).sort((a, b) => a.days - b.days);
    const monthBn = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'];
    const monthEn = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const isEn = window.ctgI18n && window.ctgI18n.getLang() === 'en';
    const num = isEn ? (n => String(n)) : B;
    grid.innerHTML = list.map((ev, i) => `
      <div class="ev-card ${i === 0 ? 'next' : ''}">
        <div class="ev-days">${ev.approx ? `<small>${isEn ? 'Date per organiser announcement' : 'তারিখ আয়োজকের ঘোষণা অনুযায়ী'}</small>` : (ev.days === 0 ? (isEn ? 'Today!' : 'আজ!') : `${num(ev.days)} <small>${isEn ? 'days left' : 'দিন বাকি'}</small>`)}</div>
        <div class="ev-name">${esc(isEn && ev.enName ? ev.enName : ev.name)}</div>
        <div class="ev-date">${ev.approx ? (isEn ? 'Usually ' : 'সাধারণত ') : ''}${num(ev.day)} ${isEn ? monthEn[ev.month - 1] : monthBn[ev.month - 1]} ${num(ev.year)}</div>
        <div class="ev-place">${esc(isEn && ev.enPlace ? ev.enPlace : ev.place)}</div>
        ${(isEn ? ev.enNote : ev.note) ? `<div class="ev-note">${esc(isEn ? ev.enNote : ev.note)}</div>` : ''}
      </div>`).join('');
  }

  // ===================================================================
  // 7. ROBUST DIRECT NAVIGATION (for Facebook/Messenger/WhatsApp shares)
  // ===================================================================
  function smoothScrollToElement(el) {
    if (!el) return;
    const header = document.querySelector('header.topbar');
    const headerHeight = header ? header.offsetHeight : 65;
    const rect = el.getBoundingClientRect();
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const targetY = Math.max(0, rect.top + scrollTop - headerHeight - 16);

    window.scrollTo({
      top: targetY,
      behavior: 'smooth'
    });

    el.classList.remove('section-target-highlight');
    void el.offsetWidth;
    el.classList.add('section-target-highlight');
  }

  function handleDirectNavigation() {
    const params = new URLSearchParams(window.location.search);
    const hash = (window.location.hash || '').toLowerCase();
    const view = (params.get('view') || params.get('tab') || params.get('sec') || '').toLowerCase();

    // Hash wins over ?view= so shared links land on the named section.
    const hashTarget = hash === '#ctg-quiz' || hash === '#quiz' ? 'ctg-quiz'
      : hash === '#ctg-passport' || hash === '#passport' ? 'ctg-passport' : null;
    if (hashTarget) {
      const target = document.getElementById(hashTarget);
      if (target) { smoothScrollToElement(target); return; }
    }
    // 1. Passport navigation (via ?view=passport or ?p=...)
    if (view === 'passport' || params.has('p')) {
      const target = document.getElementById('passportFriendCompare') || document.getElementById('ctg-passport');
      if (target) {
        smoothScrollToElement(target);
        return;
      }
    }

    // 2. Quiz navigation (via ?view=quiz, ?quiz=..., or #ctg-quiz)
    if (view === 'quiz' || params.has('quiz')) {
      const target = document.getElementById('ctg-quiz');
      if (target) {
        smoothScrollToElement(target);
        return;
      }
    }
  }

  // ===================================================================
  // INIT
  // ===================================================================
  if (api) {
    api.onChange(() => { renderPassportExtras(); renderFriendCompare(); });
    renderPassportExtras();
    renderFriendCompare();
  }
  renderQuizIntro();
  renderEventCountdown();
  document.addEventListener('ctg:langchange', () => {
    renderPassportExtras();
    renderEventCountdown();
    if (document.getElementById('quizStartBtn')) renderQuizIntro();
    if (window.ctgI18n) window.ctgI18n.refresh();
  });

  // Multi-stage auto-navigation triggers to overcome mobile in-app browser delays
  handleDirectNavigation();
  setTimeout(handleDirectNavigation, 300);
  setTimeout(handleDirectNavigation, 750);
  window.addEventListener('load', () => setTimeout(handleDirectNavigation, 120));
  window.addEventListener('hashchange', handleDirectNavigation);

  // ===================================================================
  // 8. PWA INSTALL PROMPT & APP SUPPORT
  // ===================================================================
  let deferredInstallPrompt = null;
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    const btn = document.getElementById('pwaInstallBtn');
    if (btn) btn.style.display = 'inline-flex';
  });

  window.triggerPWAInstall = function() {
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      deferredInstallPrompt.userChoice.then((choiceResult) => {
        if (choiceResult.outcome === 'accepted') {
          toast('ধন্যবাদ! চট্টগ্রাম পোর্টাল অ্যাপ হিসেবে ইনস্টল হচ্ছে...');
        }
        deferredInstallPrompt = null;
        const btn = document.getElementById('pwaInstallBtn');
        if (btn) btn.style.display = 'none';
      });
    } else {
      toast('আপনার ব্রাউজার মেনু থেকে "Add to Home Screen" বা "Install" চাপুন।');
    }
  };

  window.addEventListener('appinstalled', () => {
    toast('অভিনন্দন! চট্টগ্রাম পোর্টাল সফলভাবে ইনস্টল হয়েছে!');
    const btn = document.getElementById('pwaInstallBtn');
    if (btn) btn.style.display = 'none';
  });
}
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initCtgEngage);
} else {
  initCtgEngage();
}
