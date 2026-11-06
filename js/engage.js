/**
 * CTG PORTAL — Engagement Features (js/engage.js)
 * - Passport challenge links (state encoded in URL, no server needed) + friend comparison
 * - Achievement badges, next-destination suggestions, seasonal challenge
 * - Instagram/Facebook story-size poster (1080x1920)
 * - "আপনি কতটা চাটগাঁইয়া?" dialect quiz
 * - Annual event countdown
 * Depends on window.ctgPassportAPI exposed by js/app.js.
 */
document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  const SITE_URL = 'https://ctgportal.gtouchbd.com/';
  const api = window.ctgPassportAPI;
  const B = (n) => (api ? api.toBangla(n) : String(n));
  const toast = (msg) => (typeof window.showToast === 'function' ? window.showToast(msg) : null);
  const esc = (str) => String(str).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // ===================================================================
  // 1. CHALLENGE LINK — encode checked items as a bitmask in the URL
  // ===================================================================
  function encodePassport(idSet) {
    const items = api.allItems;
    const bytes = new Uint8Array(Math.ceil(items.length / 8));
    items.forEach((it, i) => { if (idSet.has(it.id)) bytes[i >> 3] |= (1 << (i & 7)); });
    let bin = '';
    bytes.forEach(b => { bin += String.fromCharCode(b); });
    return '1.' + btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function decodePassport(code) {
    try {
      const [ver, data] = String(code).split('.');
      if (ver !== '1' || !data) return null;
      const bin = atob(data.replace(/-/g, '+').replace(/_/g, '/'));
      const set = new Set();
      api.allItems.forEach((it, i) => {
        const byte = bin.charCodeAt(i >> 3) || 0;
        if (byte & (1 << (i & 7))) set.add(it.id);
      });
      return set;
    } catch (e) {
      return null;
    }
  }

  function buildChallengeUrl() {
    const params = new URLSearchParams();
    params.set('view', 'passport');
    params.set('p', encodePassport(api.getChecked()));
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
    const mine = api.getChecked();
    const { done, total, percent } = scoreOf(mine);
    const rank = api.getRank(percent);
    const name = api.getName() || 'একজন চট্টগ্রাম অভিযাত্রী';
    const url = buildChallengeUrl();
    const text = `🏆 আমার চাটগাঁইয়া পাসপোর্ট স্কোর: ${B(percent)}% (${B(done)}/${B(total)})!\n👤 অভিযাত্রী: ${name}\n🎖️ খেতাব: ${rank.title}\n\nতুমি কি আমাকে হারাতে পারবে? এই লিংকে আমার স্কোর দেখো আর নিজের পাসপোর্ট কার্ড বানিয়ে চ্যালেঞ্জ নাও:\n👉 ${url}`;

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
    const mine = api.getChecked();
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
        `<button type="button" class="pf-chip" onclick="togglePassportItem('${i.id}')">${esc(i.short)} +</button>`).join('')}</div>` : ''}
      <div class="pf-actions">
        <button type="button" class="passport-share-btn" onclick="sharePassportScoreText()">আমার স্কোর দিয়ে পাল্টা চ্যালেঞ্জ</button>
      </div>`;
  }

  // ===================================================================
  // 3. BADGES / NEXT DESTINATIONS / SEASONAL CHALLENGE
  // ===================================================================
  const BADGES = [
    { id: 'hills', title: 'পাহাড়ি যোদ্ধা', desc: 'সব পাহাড় ও টিলা', items: ['n_chandranath', 'n_batali', 'n_dchill', 'n_crb_hill', 'n_tigerpass'] },
    { id: 'falls', title: 'ঝর্ণা শিকারি', desc: 'সব ঝর্ণা ট্রেইল', items: ['n_khoiyachora', 'n_napittachora', 'n_sahasradhara', 'n_suptadhara', 'n_jhorjhori'] },
    { id: 'beach', title: 'সৈকত প্রেমী', desc: 'সব সমুদ্র সৈকত', items: ['n_patenga', 'n_parki', 'n_guliakhali', 'n_banshkhali_beach'] },
    { id: 'lake', title: 'লেকের মাঝি', desc: 'সব লেক', items: ['n_foyslake', 'n_mohamaya', 'n_bhatiari'] },
    { id: 'forest', title: 'বনের বন্ধু', desc: 'ইকোপার্ক ও অভয়ারণ্য', items: ['n_sitakunda_eco', 'n_banshkhali_eco', 'n_hazarikhil', 'n_butterfly'] },
    { id: 'river', title: 'কর্ণফুলীর সন্তান', desc: 'নদী, সাম্পান, ব্রিজ ও টানেল', items: ['h_sampan', 'h_kalurghat', 'h_tunnel', 'n_karnaphuli_naval'] },
    { id: 'mela', title: 'মেলার মানুষ', desc: 'বলি খেলা ও বিজয় মেলা', items: ['h_bolikhela', 'h_bijoymela'] },
    { id: 'food', title: 'মেজবান মাস্টার', desc: 'সব চাটগাঁইয়া স্বাদ', items: ['f_mezban', 'f_kalabhuna', 'f_crab', 'f_shutki'] },
    { id: 'north', title: 'উত্তর চট্টগ্রাম বিজয়ী', desc: 'উত্তরের ৬ উপজেলা', items: ['z_mirsarai', 'z_sitakunda', 'z_fatikchhari', 'z_hathazari', 'z_raozan', 'z_rangunia'] },
    { id: 'south', title: 'দক্ষিণ চট্টগ্রাম বিজয়ী', desc: 'দক্ষিণের ৮ উপজেলা', items: ['z_boalkhali', 'z_karnaphuli', 'z_anwara', 'z_patiya', 'z_chandanaish', 'z_satkania', 'z_banshkhali', 'z_lohagara'] },
    { id: 'island', title: 'দ্বীপের অভিযাত্রী', desc: 'সন্দ্বীপ ভ্রমণ', items: ['z_sandwip'] },
    { id: 'campus', title: 'শাটলের যাত্রী', desc: 'চবি শাটল ও সিআরবি আড্ডা', items: ['h_shuttle', 'h_crb'] }
  ];

  function badgeProgress(set) {
    return BADGES.map(b => {
      const done = b.items.filter(id => set.has(id)).length;
      return { ...b, done, total: b.items.length, earned: done === b.items.length };
    });
  }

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
    const progress = badgeProgress(set).filter(b => !b.earned && b.done > 0)
      .sort((a, b) => (b.done / b.total) - (a.done / a.total));
    const picks = [];
    const add = (id, reason) => {
      if (picks.length >= count || set.has(id) || picks.some(p => p.id === id)) return;
      const it = api.allItems.find(i => i.id === id);
      if (it) picks.push({ ...it, reason });
    };
    // 1st: items that complete a nearly-finished badge
    progress.forEach(b => b.items.forEach(id => add(id, `"${b.title}" ব্যাজ পেতে বাকি`)));
    // 2nd: popular unvisited spots
    api.allItems.filter(i => i.popular).forEach(i => add(i.id, 'সবার প্রিয় জায়গা'));
    // 3rd: anything left
    api.allItems.forEach(i => add(i.id, 'নতুন অভিজ্ঞতা'));
    return picks;
  }

  function renderPassportExtras() {
    const box = document.getElementById('passportExtras');
    if (!box) return;
    const set = api.getChecked();
    const badges = badgeProgress(set);
    const earned = badges.filter(b => b.earned).length;
    const season = getSeasonalChallenge();
    const seasonDone = season.items.filter(id => set.has(id)).length;
    const seasonPct = Math.round((seasonDone / season.items.length) * 100);
    const next = suggestNextDestinations(set);
    const itemById = (id) => api.allItems.find(i => i.id === id);

    box.innerHTML = `
      <div class="px-panel">
        <div class="px-title">ব্যাজ ও অর্জন <span>${B(earned)}/${B(BADGES.length)}</span></div>
        <div class="px-badge-grid">
          ${badges.map(b => `
            <div class="px-badge ${b.earned ? 'earned' : ''}" title="${esc(b.desc)}">
              <div class="px-badge-medal">${b.earned ? '✓' : B(b.done) + '/' + B(b.total)}</div>
              <div class="px-badge-name">${esc(b.title)}</div>
              <div class="px-badge-desc">${esc(b.desc)}</div>
            </div>`).join('')}
        </div>
      </div>

      <div class="px-side">
        <div class="px-panel">
          <div class="px-title">${esc(season.title)} <span>${B(seasonDone)}/${B(season.items.length)}</span></div>
          <p class="px-desc">${esc(season.desc)}</p>
          <div class="px-progress"><i style="width:${seasonPct}%"></i></div>
          <div class="px-chip-row">
            ${season.items.map(id => {
              const it = itemById(id);
              if (!it) return '';
              return `<button type="button" class="px-chip ${set.has(id) ? 'done' : ''}" onclick="togglePassportItem('${id}')">${set.has(id) ? '✓ ' : ''}${esc(it.short)}</button>`;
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
                <button type="button" class="px-mini-btn" onclick="askCtgBot('${esc(it.short)} কীভাবে যাব')">কীভাবে যাব</button>
                <button type="button" class="px-mini-btn done" onclick="togglePassportItem('${it.id}')">ঘুরেছি</button>
              </div>
            </div>`).join('') : '<p class="px-desc">অভিনন্দন! আপনি চট্টগ্রামের সব জায়গা ঘুরে ফেলেছেন।</p>'}
        </div>
      </div>`;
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
    ctx.fillText(`অভিযাত্রী: ${name}`, W / 2, 266);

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
    ctx.fillText(rank.title, W / 2, 642);
    ctx.fillStyle = '#1E293B'; ctx.font = '500 27px "Hind Siliguri", sans-serif';
    if (wrap) wrap(ctx, rank.desc, W / 2, 715, 820, 38, 2);

    // Map Box on White Card
    if (isCity && api.cityWards) {
      const mapScale = 1.5;
      const mapW = 460 * mapScale;
      ctx.save();
      ctx.translate((W - mapW) / 2, 785);
      ctx.scale(mapScale, mapScale);
      ctx.lineJoin = 'round';
      api.cityWards.forEach(w => {
        const isVis = set.has(w.id);
        const p = new Path2D(w.d);
        ctx.fillStyle = isVis ? '#10B981' : '#F87171';
        ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 1.2;
        ctx.fill(p); ctx.stroke(p);

        // Badge
        ctx.beginPath(); ctx.arc(w.cx, w.cy, 10, 0, Math.PI * 2);
        ctx.fillStyle = isVis ? '#064E3B' : '#FFFFFF'; ctx.fill();
        ctx.strokeStyle = isVis ? '#10B981' : '#94A3B8'; ctx.lineWidth = 1; ctx.stroke();
        ctx.fillStyle = isVis ? '#FFFFFF' : '#0F172A';
        ctx.font = '700 9px "IBM Plex Mono", monospace';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(B(w.no), w.cx, w.cy);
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
      const earned = badgeProgress(set).filter(b => b.earned).slice(0, 6);
      if (earned.length) {
        ctx.fillStyle = '#0F2438'; ctx.font = '700 26px "Hind Siliguri", sans-serif';
        ctx.fillText('অর্জিত ব্যাজ', W / 2, badgeY - 24);
        ctx.font = '600 22px "Hind Siliguri", sans-serif';
        const widths = earned.map(b => ctx.measureText(b.title).width + 36);
        const rows = [[]]; let rowW = 0;
        earned.forEach((b, i) => {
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
            ctx.fillStyle = '#065F46'; ctx.fillText(earned[i].title, x + widths[i] / 2, y + 29);
            x += widths[i] + 12;
          });
        });
      } else {
        ctx.fillStyle = '#64748B'; ctx.font = '500 26px "Hind Siliguri", sans-serif';
        ctx.fillText('প্রথম ব্যাজ জিততে আরও ঘুরে বেড়ান!', W / 2, badgeY + 10);
      }
    }

    // Footer
    ctx.fillStyle = '#0F2438'; ctx.fillRect(90, 1780, W - 180, 80);
    ctx.strokeStyle = '#1F5C58'; ctx.lineWidth = 2; ctx.strokeRect(90, 1780, W - 180, 80);
    ctx.fillStyle = '#FFFFFF'; ctx.font = '700 25px "Hind Siliguri", sans-serif';
    ctx.fillText(isCity ? 'নিজের ৪১ ওয়ার্ড সিটি পাসপোর্ট বানান:' : 'নিজের পাসপোর্ট কার্ড বানান:', W / 2, 1813);
    ctx.fillStyle = '#E3A857'; ctx.font = '700 26px "IBM Plex Mono", monospace';
    ctx.fillText('ctgportal.gtouchbd.com/passport', W / 2, 1846);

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
        <span>স্কোর: ${B(quizState.score)}</span>
      </div>
      <div class="px-progress"><i style="width:${(quizState.idx / QUIZ.length) * 100}%"></i></div>
      <div class="quiz-q">${esc(item.q)}</div>
      <div class="quiz-opts">
        ${options.map(op => `<button type="button" class="quiz-opt" data-ans="${esc(op)}">${esc(op)}</button>`).join('')}
      </div>
      <div class="quiz-feedback" id="quizFeedback"></div>`;
    quizState.answered = false;
    shell.querySelectorAll('.quiz-opt').forEach(btn => {
      btn.addEventListener('click', () => {
        if (quizState.answered) return;
        quizState.answered = true;
        const correct = btn.dataset.ans === item.a;
        if (correct) quizState.score++;
        shell.querySelectorAll('.quiz-opt').forEach(b => {
          b.disabled = true;
          if (b.dataset.ans === item.a) b.classList.add('right');
        });
        if (!correct) btn.classList.add('wrong');
        const fb = document.getElementById('quizFeedback');
        if (fb) {
          fb.innerHTML = `${correct ? '<b>ঠিক উত্তর!</b>' : `<b>হয়নি!</b> সঠিক উত্তর: ${esc(item.a)}`}
            <button type="button" class="px-mini-btn" id="quizNextBtn">${quizState.idx + 1 >= QUIZ.length ? 'ফলাফল দেখুন' : 'পরের প্রশ্ন'}</button>`;
          document.getElementById('quizNextBtn').addEventListener('click', () => { quizState.idx++; renderQuiz(); });
        }
      });
    });
  }

  function shareQuizLink(scoreText = '') {
    const quizUrl = `${SITE_URL}?view=quiz#ctg-quiz`;
    const text = scoreText
      ? `${scoreText}\n\nতুমি কতটা চাটগাঁইয়া? পরীক্ষা দিয়ে দেখো:\n👉 ${quizUrl}`
      : `🗣️ "আপনি কতটা চাটগাঁইয়া?"—১০টি খাঁটি চাটগাঁইয়া শব্দের অর্থ জানেন কি? এখনই পরীক্ষা দিয়ে তোমার স্কোর ও খেতাব জানো:\n👉 ${quizUrl}`;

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
    try { localStorage.setItem('ctg_quiz_best', String(Math.max(quizState.score, Number(localStorage.getItem('ctg_quiz_best') || 0)))); } catch (e) {}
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
    try { best = Number(localStorage.getItem('ctg_quiz_best') || 0); } catch (e) {}
    shell.innerHTML = `
      <div class="quiz-result">
        <div class="quiz-q">১০টি প্রশ্ন · প্রতিটিতে ৪টি অপশন</div>
        <p class="px-desc">${best ? `আপনার আগের সেরা স্কোর: <b>${B(best)}/${B(QUIZ.length)}</b>` : 'চাটগাঁইয়া শব্দগুলোর মানে কতটা জানেন, যাচাই করুন!'}</p>
        <div style="display:flex; justify-content:center; gap:12px; flex-wrap:wrap; margin-top:16px;">
          <button type="button" class="passport-dl-btn" id="quizStartBtn">কুইজ শুরু করুন</button>
          <button type="button" class="passport-share-btn" id="quizIntroShareBtn">কুইজ লিংক বন্ধুদের পাঠান</button>
        </div>
      </div>`;
    document.getElementById('quizStartBtn').addEventListener('click', startQuiz);
    document.getElementById('quizIntroShareBtn')?.addEventListener('click', () => shareQuizLink());
  }

  // ===================================================================
  // 6. ANNUAL EVENT COUNTDOWN
  // ===================================================================
  const EVENTS = [
    { name: 'অমর একুশে ও বইমেলা', place: 'কেন্দ্রীয় শহীদ মিনার ও এম এ আজিজ আউটার স্টেডিয়াম', month: 2, day: 21, approx: false },
    { name: 'পহেলা বৈশাখ', place: 'সিআরবি শিরীষতলা ও ডিসি হিল', month: 4, day: 14, approx: false },
    { name: 'জব্বারের বলি খেলা', place: 'লালদীঘি ময়দান (প্রতি বছর ১২ বৈশাখ)', month: 4, day: 25, approx: false },
    { name: 'বিজয় মেলা', place: 'আউটার স্টেডিয়াম (আয়োজকদের ঘোষিত তারিখে)', month: 12, day: 1, approx: true },
    { name: 'মহান বিজয় দিবস', place: 'চট্টগ্রাম শহীদ মিনার ও সারা শহর', month: 12, day: 16, approx: false }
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
      return { ...ev, date: d, days };
    }).sort((a, b) => a.days - b.days);
    const monthBn = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'];
    grid.innerHTML = list.map((ev, i) => `
      <div class="ev-card ${i === 0 ? 'next' : ''}">
        <div class="ev-days">${ev.days === 0 ? 'আজ!' : `${B(ev.days)} <small>দিন বাকি</small>`}</div>
        <div class="ev-name">${esc(ev.name)}</div>
        <div class="ev-date">${ev.approx ? 'সাধারণত ' : ''}${B(ev.day)} ${monthBn[ev.month - 1]}</div>
        <div class="ev-place">${esc(ev.place)}</div>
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

    // 1. Passport navigation (via ?view=passport, ?p=..., or #ctg-passport)
    if (view === 'passport' || params.has('p') || hash === '#ctg-passport' || hash === '#passport') {
      const target = document.getElementById('passportFriendCompare') || document.getElementById('ctg-passport');
      if (target) {
        smoothScrollToElement(target);
        return;
      }
    }

    // 2. Quiz navigation (via ?view=quiz, ?quiz=..., or #ctg-quiz)
    if (view === 'quiz' || params.has('quiz') || hash === '#ctg-quiz' || hash === '#quiz') {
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
});
