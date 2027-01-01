/**
 * Chattogram Portal — Main Application Logic (app.js)
 * Manages UI interactivity, search modals, place drawers, animations, back-to-top, and PWA registration.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Real-photo thumbnails on highlight cards + place chips (lazy, with alt)
  if (typeof placePhotos !== 'undefined') {
    document.querySelectorAll('.clickable-card[data-place-id]').forEach((card) => {
      const p = placePhotos[card.getAttribute('data-place-id')];
      if (!p || card.querySelector('.card-thumb')) return;
      const img = document.createElement('img');
      img.className = 'card-thumb';
      img.src = p.thumb;
      img.alt = p.alt;
      img.loading = 'lazy';
      img.decoding = 'async';
      card.prepend(img);
    });
    document.querySelectorAll('.clickable-chip[data-place-id]').forEach((chip) => {
      const p = placePhotos[chip.getAttribute('data-place-id')];
      if (!p || chip.querySelector('.chip-thumb')) return;
      const img = document.createElement('img');
      img.className = 'chip-thumb';
      img.src = p.thumb;
      img.alt = p.alt;
      img.loading = 'lazy';
      img.decoding = 'async';
      chip.classList.add('has-thumb');
      chip.prepend(img);
    });
  }

  // ---------- Theme Switcher ----------
  const themeBtn = document.getElementById('themeBtn');
  const body = document.body;
  const savedTheme = localStorage.getItem('ctg_theme') || 'light';
  body.setAttribute('data-theme', savedTheme);
  updateThemeButtonText(savedTheme);

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const isDark = body.getAttribute('data-theme') === 'dark';
      const newTheme = isDark ? 'light' : 'dark';
      body.setAttribute('data-theme', newTheme);
      localStorage.setItem('ctg_theme', newTheme);
      updateThemeButtonText(newTheme);
    });
  }

  function updateThemeButtonText(theme) {
    if (!themeBtn) return;
    const isEnglish = (typeof currentLang !== 'undefined' && currentLang === 'en');
    if (theme === 'dark') {
      themeBtn.textContent = isEnglish ? 'Light Mode' : 'লাইট মোড';
    } else {
      themeBtn.textContent = isEnglish ? 'Dark Mode' : 'ডার্ক মোড';
    }
  }

  // ---------- Language Switcher Initialization ----------
  const langBtn = document.getElementById('langBtn');
  if (langBtn) {
    langBtn.addEventListener('click', () => {
      if (typeof toggleLanguage === 'function') {
        toggleLanguage();
        const currentTheme = body.getAttribute('data-theme') || 'light';
        updateThemeButtonText(currentTheme);
      }
    });
  }
  const savedLang = localStorage.getItem('ctg_lang') || 'bn';
  if (savedLang !== 'bn' && typeof setLanguage === 'function') {
    setLanguage(savedLang);
  }

  // ---------- Mobile Navigation Toggle ----------
  const navToggle = document.getElementById('navToggle');
  const topbarNav = document.getElementById('topbarNav');
  if (navToggle && topbarNav) {
    navToggle.addEventListener('click', () => {
      topbarNav.classList.toggle('open');
    });
    topbarNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        topbarNav.classList.remove('open');
        topbarNav.querySelectorAll('details.nav-group[open]').forEach(d => d.removeAttribute('open'));
      });
    });
    // Grouped nav: opening one group closes the others (desktop dropdown + mobile accordion)
    topbarNav.querySelectorAll('details.nav-group').forEach(group => {
      group.addEventListener('toggle', () => {
        if (group.open) {
          topbarNav.querySelectorAll('details.nav-group[open]').forEach(other => {
            if (other !== group) other.removeAttribute('open');
          });
        }
      });
    });
  }

  // ---------- Brand Home Navigation Smooth Scroll ----------
  const brandLinks = document.querySelectorAll('.brand');
  brandLinks.forEach(brand => {
    brand.addEventListener('click', (e) => {
      const href = brand.getAttribute('href');
      if (href === '#' || href === 'index.html' || href === './') {
        if (window.location.pathname.endsWith('index.html') || window.location.pathname.endsWith('/') || window.location.pathname.endsWith('ctgportal.html')) {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }
    });
  });

  // ---------- Floating Back to Top Button ----------
  const backToTopBtn = document.getElementById('backToTop');
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 320) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // ---------- Contour SVG Divider Generator ----------
  function contourSVG() {
    return `<svg viewBox="0 0 1200 56" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M0,28 C100,10 200,46 300,28 C400,10 500,46 600,28 C700,10 800,46 900,28 C1000,10 1100,46 1200,28" fill="none" stroke="var(--karnaphuli-teal)" stroke-width="1.4" opacity="0.55"/>
      <path d="M0,38 C120,22 220,50 340,34 C460,18 560,48 680,34 C800,20 900,46 1020,34 C1120,22 1160,38 1200,34" fill="none" stroke="var(--cargo-rust)" stroke-width="1" opacity="0.35"/>
    </svg>`;
  }
  document.querySelectorAll('[data-c]').forEach(el => el.innerHTML = contourSVG());

  // ---------- Tabs Delegation ----------
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.tab-btn');
    if (!btn) return;
    const group = btn.closest('.tabs-group');
    if (!group) return;
    group.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    group.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    const panel = group.querySelector('[data-panel="' + btn.dataset.tab + '"]');
    if (panel) panel.classList.add('active');
  });

  // ---------- Scroll Reveal Observer ----------
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // ---------- Clipboard Copy Function & Toast ----------
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toastMsg');
  let toastTimer;

  window.copyNumber = function(num, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(num).then(() => {
        showToast(`${label} (${num}) নম্বরটি কপি হয়েছে!`);
      }).catch(() => {
        showToast(`নম্বর: ${num}`);
      });
    } else {
      showToast(`নম্বর: ${num}`);
    }
  };

  window.showToast = function(msg) {
    if (!toast || !toastMsg) return;
    toastMsg.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  };

  // ---------- Security Helper (XSS Prevention) ----------
  function escapeHTML(str) {
    if (!str || typeof str !== 'string') return '';
    return str.replace(/[&<>'"]/g, tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag));
  }

  // ---------- Dynamic Schema.org JSON-LD Helper ----------
  function injectPlaceSchema(id) {
    let schemaScript = document.getElementById('activePlaceSchema');
    if (!schemaScript) {
      schemaScript = document.createElement('script');
      schemaScript.id = 'activePlaceSchema';
      schemaScript.type = 'application/ld+json';
      document.head.appendChild(schemaScript);
    }
    
    // Find place details from searchIndex or place schema
    const item = (typeof searchIndex !== 'undefined') ? searchIndex.find(s => s.modalId === id) : null;
    if (!item) return;

    const schemaObj = {
      "@context": "https://schema.org",
      "@type": item.category === "hospital" ? "Hospital" : "TouristAttraction",
      "name": item.title,
      "description": item.desc,
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Chattogram",
        "addressRegion": "Chattogram Division",
        "addressCountry": "BD"
      }
    };
    schemaScript.textContent = JSON.stringify(schemaObj);
  }

  // ---------- Place Detail Modal & Focus Trap ----------
  const placeModal = document.getElementById('placeModal');
  const modalContent = document.getElementById('modalContent');
  const modalClose = document.getElementById('modalClose');
  let lastFocusedElement = null;

  window.openPlace = function(id) {
    if (typeof placeData === 'undefined' || !placeData[id]) return;
    lastFocusedElement = document.activeElement;

    let content = placeData[id];
    // Real photo (Wikimedia Commons) at top of modal, replacing SVG illustration
    const photo = (typeof placePhotos !== 'undefined') ? placePhotos[id] : null;
    if (photo) {
      const srcset = photo.thumb ? ` srcset="${photo.thumb} 480w, ${photo.src} 1200w" sizes="(max-width: 640px) 100vw, 820px"` : '';
      const figure = `<figure class="modal-photo"><img src="${photo.src}"${srcset} alt="${escapeHTML(photo.alt)}" loading="lazy" decoding="async"><figcaption>ছবি: ${escapeHTML(photo.credit)} · <a href="${photo.licenseUrl}" target="_blank" rel="noopener">${escapeHTML(photo.license)}</a> · <a href="${photo.source}" target="_blank" rel="noopener">Wikimedia Commons</a></figcaption></figure>`;
      content = content.replace(/<div class="modal-image">[\s\S]*?<\/div>/, figure);
      if (!content.includes('modal-photo')) content = figure + content;
    }
    // Automatically attach Smart Route Planner shortcut + verification stamp & report button
    if (!content.includes('verified-modal-bar')) {
      content += `
        <div class="verified-modal-bar" style="margin-top:24px; padding:16px 24px 20px; border-top:1px solid var(--line); display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; background:rgba(0,0,0,0.02);">
          <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
            <button type="button" data-action="jumpToRouteForPlace" data-place-id="${escapeHTML(id)}" class="commute-share-btn" style="padding:7px 14px; font-size:.82rem;">এখানে কীভাবে যাবেন ও ভাড়া কত?</button>
            <span class="verified-badge">✓ সর্বশেষ তথ্য যাচাই: ২০২৬</span>
          </div>
          <button type="button" data-action="openFeedback" data-feedback-target="${escapeHTML(id)}" class="report-inline-btn" style="color:var(--cargo-rust); font-weight:600;">তথ্য ভুল বা পরিবর্তন হয়েছে? সংশোধন করুন </button>
        </div>
      `;
    }

    modalContent.innerHTML = content;
    placeModal.classList.add('open');
    placeModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    placeModal.scrollTop = 0;

    injectPlaceSchema(id);

    // Focus management for accessibility
    setTimeout(() => {
      const focusable = placeModal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
      if (focusable.length > 0) focusable[0].focus();
    }, 50);
  };

  window.closePlace = function() {
    if (!placeModal) return;
    placeModal.classList.remove('open');
    placeModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  };

  if (modalClose) modalClose.addEventListener('click', closePlace);
  if (placeModal) {
    placeModal.addEventListener('click', (e) => {
      if (e.target === placeModal) closePlace();
    });
  }

  // Focus Trapping within Modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (placeModal && placeModal.classList.contains('open')) closePlace();
      if (searchModal && searchModal.classList.contains('open')) closeSearchModal();
      return;
    }

    if (e.key === 'Tab') {
      const activeModal = (placeModal && placeModal.classList.contains('open')) ? placeModal : 
                          ((searchModal && searchModal.classList.contains('open')) ? searchModal : null);
      if (activeModal) {
        const focusable = activeModal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
        if (focusable.length === 0) return;
        const firstElement = focusable[0];
        const lastElement = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            lastElement.focus();
            e.preventDefault();
          }
        } else {
          if (document.activeElement === lastElement) {
            firstElement.focus();
            e.preventDefault();
          }
        }
      }
    }
  });

  // ---------- Instant Live Search Engine (with XSS Sanitization) ----------
  const searchModal = document.getElementById('searchModal');
  const searchModalInput = document.getElementById('searchModalInput');
  const searchModalClose = document.getElementById('searchModalClose');
  const searchResultsList = document.getElementById('searchResultsList');
  const heroSearchInput = document.getElementById('heroSearchInput');
  const heroSearchBtn = document.getElementById('heroSearchBtn');
  const headerSearchBtn = document.getElementById('headerSearchBtn');
  let currentFilter = 'all';
  let lastSearchFocus = null;

  window.openSearchModal = function(initialQuery = '') {
    if (!searchModal) return;
    lastSearchFocus = document.activeElement;
    searchModal.classList.add('open');
    searchModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (searchModalInput) {
      searchModalInput.value = initialQuery;
      searchModalInput.focus();
    }
    renderSearchResults(initialQuery);
  };

  window.closeSearchModal = function() {
    if (!searchModal) return;
    searchModal.classList.remove('open');
    searchModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastSearchFocus && typeof lastSearchFocus.focus === 'function') {
      lastSearchFocus.focus();
    }
  };

  window.quickSearch = function(query) {
    openSearchModal(query);
  };

  // SEARCH-EXPAND-BEGIN
  // Bangla<->English synonym groups: searching any member finds the others
  // (e.g. "mezbani" / "মেজবানি" / "mezban", "advertise" / "বিজ্ঞাপন").
  const SEARCH_SYNONYMS = [
    ['mezbani', 'mezban', 'mejban', 'মেজবানি', 'মেজবান', 'মেজ্জান'],
    ['hospital', 'hospitals', 'clinic', 'হাসপাতাল', 'হসপিটাল', 'ক্লিনিক'],
    ['advertise', 'advertising', 'ads', 'বিজ্ঞাপন', 'ফিচার্ড'],
    ['guide', 'গাইড'],
    ['upazila', 'উপজেলা'],
    ['directory', 'ডিরেক্টরি'],
    ['restaurant', 'cafe', 'রেস্টুরেন্ট', 'রেস্তোরাঁ', 'ক্যাফে'],
    ['hotel', 'resort', 'হোটেল', 'রিসোর্ট', 'আবাসন'],
    ['train', 'railway', 'ট্রেন', 'রেলওয়ে', 'রেলস্টেশন'],
    ['beach', 'সৈকত', 'বিচ'],
    ['waterfall', 'ঝর্ণা', 'ঝরনা'],
    ['emergency', 'hotline', 'জরুরি', 'হটলাইন'],
    ['blood', 'রক্ত', 'ব্লাড'],
    ['doctor', 'ডাক্তার', 'চিকিৎসক'],
    ['pharmacy', 'ফার্মেসি', 'ওষুধ', 'ঔষধ'],
    ['bank', 'atm', 'ব্যাংক', 'এটিএম'],
    ['lawyer', 'আইনজীবী', 'উকিল', 'নোটারি'],
    ['coaching', 'কোচিং'],
    ['tour', 'travel', 'ট্যুর', 'ভ্রমণ', 'ট্রাভেল'],
    ['shipping', 'শিপিং', 'সিঅ্যান্ডএফ'],
    ['supershop', 'সুপারশপ'],
    ['software', 'সফটওয়্যার', 'আইটি'],
    ['university', 'বিশ্ববিদ্যালয়', 'চবি'],
    ['mosque', 'মসজিদ'],
    ['temple', 'মন্দির'],
    ['museum', 'জাদুঘর'],
    ['park', 'পার্ক'],
    ['lake', 'লেক'],
    ['hill', 'পাহাড়'],
    ['island', 'দ্বীপ'],
    ['port', 'বন্দর'],
    ['airport', 'বিমানবন্দর'],
    ['route', 'fare', 'রুট', 'ভাড়া'],
    ['food', 'খাবার'],
    ['chattogram', 'chittagong', 'চট্টগ্রাম', 'চাটগাঁ'],
    ['sandwip', 'sandip', 'সন্দ্বীপ'],
    ['patenga', 'potenga', 'পতেঙ্গা'],
    ['sitakunda', 'সীতাকুণ্ড'],
    ['mirsarai', 'mirsharai', 'মিরসরাই'],
    ['fatikchhari', 'fatikchari', 'ফটিকছড়ি'],
    ['hathazari', 'হাটহাজারী'],
    ['raozan', 'raujan', 'রাউজান'],
    ['rangunia', 'রাঙ্গুনিয়া'],
    ['anwara', 'আনোয়ারা'],
    ['banshkhali', 'বাঁশখালী'],
    ['patiya', 'পটিয়া'],
    ['karnaphuli', 'কর্ণফুলী'],
    ['boalkhali', 'বোয়ালখালী'],
    ['chandanaish', 'চন্দনাইশ'],
    ['satkania', 'সাতকানিয়া'],
    ['lohagara', 'লোহাগাড়া']
  ];
  function normalizeSearchText(text) {
    return String(text || '')
      .toLowerCase()
      .normalize('NFC')
      .replace(/[\u200c\u200d]/g, '')
      .replace(/[০-৯]/g, (d) => '০১২৩৪৫৬৭৮৯'.indexOf(d));
  }
  // Returns one alternative-group per query token; every token must match
  // (AND), but any synonym inside a group counts (OR).
  function expandSearchTerms(query) {
    const tokens = normalizeSearchText(query).split(/\s+/).filter(Boolean);
    return tokens.map((token) => {
      const group = SEARCH_SYNONYMS.find((g) => g.some((w) => normalizeSearchText(w) === token));
      return group ? group.map(normalizeSearchText) : [token];
    });
  }
  // SEARCH-EXPAND-END

  // Directory listings live as cards in index.html; index them from the DOM
  // so search always matches what is actually listed (no duplicated data).
  let directorySearchCache = null;
  function getDirectorySearchItems() {
    if (directorySearchCache) return directorySearchCache;
    const catMeta = {
      'hotel': ['business', 'hotel হোটেল আবাসন রিসোর্ট'],
      'restaurant': ['food', 'restaurant রেস্টুরেন্ট খাবার ক্যাফে'],
      'hospital': ['hospital', 'hospital হাসপাতাল'],
      'clinic': ['hospital', 'clinic doctor ক্লিনিক ডাক্তার বিশেষজ্ঞ'],
      'lawyer': ['business', 'lawyer notary আইনজীবী নোটারি উকিল'],
      'coaching': ['education', 'coaching কোচিং সেন্টার'],
      'car-rental': ['business', 'car rental microbus গাড়ি মাইক্রোবাস ভাড়া'],
      'tour': ['business', 'tour travel guide ট্যুর ট্রাভেল গাইড এজেন্সি'],
      'bank': ['business', 'bank atm ব্যাংক এটিএম বুথ'],
      'pharmacy': ['hospital', 'pharmacy ফার্মেসি ওষুধ ২৪/৭'],
      'supershop': ['business', 'supershop সুপারশপ বাজার'],
      'it': ['business', 'software it company সফটওয়্যার আইটি কোম্পানি'],
      'shipping': ['business', 'shipping c&f agent শিপিং সিঅ্যান্ডএফ এজেন্ট']
    };
    const knownTitles = new Set(
      (typeof searchIndex !== 'undefined' ? searchIndex : []).map((i) => normalizeSearchText(i.title))
    );
    const items = [];
    document.querySelectorAll('.directory-card, #hotel .info-card, #hospital .info-card').forEach((card, idx) => {
      const titleEl = card.querySelector('.info-card-title');
      const typeEl = card.querySelector('.info-card-type');
      const title = titleEl ? titleEl.textContent.trim() : '';
      if (!title || knownTitles.has(normalizeSearchText(title))) return;
      if (!card.id) card.id = 'dir-listing-' + (idx + 1);
      const inferredCat = card.dataset.category || (card.closest('#hotel') ? 'hotel' : card.closest('#hospital') ? 'hospital' : 'business');
      const meta = catMeta[inferredCat] || ['business', ''];
      items.push({
        title,
        category: meta[0],
        type: 'ডিরেক্টরি · ' + (typeEl ? typeEl.textContent.trim() : 'লিস্টিং'),
        desc: card.dataset.area || (card.querySelector('.info-card-body .info-row')?.textContent.replace(/^[^:]+:\s*/, '').trim() || ''),
        actionType: 'scroll',
        target: '#' + card.id,
        keywords: 'directory ডিরেক্টরি লিস্টিং ' + meta[1] + ' ' + (card.dataset.area || '') + ' ' + card.textContent.slice(0, 300)
      });
    });
    directorySearchCache = items;
    return items;
  }

  function renderSearchResults(query = '') {
    if (typeof searchIndex === 'undefined' || !searchResultsList) return;
    const groups = expandSearchTerms(query);
    const exactQuery = normalizeSearchText(query).trim();
    const allItems = searchIndex.concat(getDirectorySearchItems());
    const scored = [];
    allItems.forEach((item, order) => {
      if (currentFilter !== 'all' && item.category !== currentFilter) return;
      if (!groups.length) { scored.push({ item, score: 0, order }); return; }
      const title = normalizeSearchText(item.title);
      const haystack = normalizeSearchText(
        item.title + ' ' + item.desc + ' ' + item.type + ' ' + (item.keywords || '')
      );
      let score = 0;
      for (const group of groups) {
        if (!group.some((alt) => haystack.includes(alt))) return;
        if (group.some((alt) => title.includes(alt))) score += 5;
        else score += 1;
      }
      if (exactQuery && title.includes(exactQuery)) score += 10;
      if (item.actionType === 'link') score += 1; // prefer full guide/upazila pages
      scored.push({ item, score, order });
    });
    scored.sort((a, b) => (b.score - a.score) || (a.order - b.order));
    const filtered = scored.map((s) => s.item);

    if (filtered.length === 0) {
      const safeQuery = escapeHTML(query);
      searchResultsList.innerHTML = `
        <div class="search-empty">
          <div style="font-size:2rem; margin-bottom:8px;"></div>
          <div><b>"${safeQuery}"</b> সম্পর্কিত কোনো তথ্য পাওয়া যায়নি।</div>
          <div style="font-size:.85rem; color:var(--text-soft); margin-top:4px;">দয়া করে অন্য কোনো নাম বা ক্যাটাগরি দিয়ে অনুসন্ধান করুন।</div>
        </div>
      `;
      return;
    }

    const MAX_RESULTS = 50;
    const shown = filtered.slice(0, MAX_RESULTS);
    searchResultsList.innerHTML = shown.map(item => `
      <div class="search-result-item" role="button" tabindex="0" data-action="handleResultClick" data-action-type="${escapeHTML(item.actionType)}" data-target="${escapeHTML(item.target || '')}" data-modal-id="${escapeHTML(item.modalId || '')}">
        <div>
          <div class="res-title">${escapeHTML(item.title)}</div>
          <div class="res-desc">${escapeHTML(item.desc)}</div>
          <div class="res-meta">
            <span class="res-badge">${escapeHTML(item.type)}</span>
          </div>
        </div>
        <div class="res-action">
          ${item.actionType === 'modal' ? 'বিস্তারিত ↗' : (item.actionType === 'link' ? 'পেজে যান ↗' : 'যান →')}
        </div>
      </div>
    `).join('') + (filtered.length > MAX_RESULTS
      ? `<div class="search-empty" style="padding:16px;">আরো ${filtered.length - MAX_RESULTS}টি ফলাফল আছে — আরো নির্দিষ্ট করে খুঁজুন।</div>`
      : '');
  }

  // Expand/collapse button label in the current UI language (the static
  // i18n pass only translates text present at toggle time, so labels set
  // later by clicks must be language-aware themselves).
  function expandDirLabel(btn, isCollapsed) {
    const isEn = window.ctgI18n && window.ctgI18n.getLang() === 'en';
    if (!isCollapsed) return isEn ? 'Show less ▴' : 'সংক্ষিপ্ত করুন ▴';
    const bnLabel = btn.dataset.labelExpand || 'সবগুলো দেখুন ▾';
    if (!isEn) return bnLabel;
    const enLabels = {
      'সবগুলো হাসপাতাল দেখুন ▾': 'Show all hospitals ▾',
      'সবগুলো ডিরেক্টরি লিস্টিং দেখুন (১৪টি বিভাগ) ▾': 'Show all directory listings (14 categories) ▾',
      'সবগুলো দেখুন ▾': 'Show all ▾'
    };
    return enLabels[bnLabel] || 'Show all ▾';
  }

  function expandCollapsibleForElement(el) {
    if (!el) return;
    const collapsedWrap = el.closest('.collapsible-grid-wrap.collapsed, .collapsible-dir-wrap.collapsed');
    if (collapsedWrap) {
      collapsedWrap.classList.remove('collapsed');
      const toggleBtn = document.querySelector(`[data-action="toggleExpandDir"][data-dir-target="${collapsedWrap.id}"]`);
      if (toggleBtn) toggleBtn.textContent = expandDirLabel(toggleBtn, false);
    }
  }

  document.querySelectorAll('a[href^="#dir-"]').forEach(link => {
    link.addEventListener('click', () => {
      const targetEl = document.querySelector(link.getAttribute('href'));
      expandCollapsibleForElement(targetEl || document.getElementById('directoryListings'));
    });
  });

  window.handleResultClick = function(actionType, target, modalId) {
    closeSearchModal();
    if (actionType === 'modal' && modalId) {
      setTimeout(() => openPlace(modalId), 150);
    } else if (actionType === 'link' && target) {
      window.location.href = target;
    } else if (actionType === 'scroll' && target) {
      const el = document.querySelector(target);
      if (el) {
        expandCollapsibleForElement(el);
        el.scrollIntoView({ behavior: 'smooth', block: target.startsWith('#dir-listing-') ? 'center' : 'start' });
        el.classList.remove('section-target-highlight');
        void el.offsetWidth;
        el.classList.add('section-target-highlight');
        setTimeout(() => el.classList.remove('section-target-highlight'), 2200);
      }
    }
  };

  // Filter Pills Handling
  document.querySelectorAll('.s-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.s-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      currentFilter = pill.dataset.filter;
      if (searchModalInput) renderSearchResults(searchModalInput.value);
    });
  });

  // Search Event Listeners + Hero Live Suggestions
  const heroLiveDropdown = document.getElementById('heroLiveDropdown');
  function renderHeroLiveSuggestions(query) {
    if (!heroLiveDropdown || typeof searchIndex === 'undefined') return;
    const clean = String(query || '').toLowerCase().trim();
    if (clean.length < 2) {
      heroLiveDropdown.classList.remove('open');
      heroLiveDropdown.innerHTML = '';
      return;
    }
    const matches = searchIndex.filter(it => {
      const hay = (it.title + ' ' + it.desc + ' ' + it.type + ' ' + (it.keywords || '')).toLowerCase();
      return hay.includes(clean);
    }).slice(0, 6);

    if (matches.length === 0) {
      heroLiveDropdown.classList.remove('open');
      heroLiveDropdown.innerHTML = '';
      return;
    }

    heroLiveDropdown.innerHTML = matches.map(item => `
      <button type="button" class="hero-live-item" data-action="handleResultClick" data-action-type="${escapeHTML(item.actionType)}" data-target="${escapeHTML(item.target || '')}" data-modal-id="${escapeHTML(item.modalId || '')}">
        <span>${escapeHTML(item.title)}</span>
        <span class="hero-live-badge">${escapeHTML(item.type)}</span>
      </button>
    `).join('');
    heroLiveDropdown.classList.add('open');
  }

  if (headerSearchBtn) headerSearchBtn.addEventListener('click', () => openSearchModal());
  if (heroSearchBtn && heroSearchInput) {
    heroSearchBtn.addEventListener('click', () => {
      heroLiveDropdown?.classList.remove('open');
      openSearchModal(heroSearchInput.value);
    });
    heroSearchInput.addEventListener('input', (e) => renderHeroLiveSuggestions(e.target.value));
    heroSearchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        heroLiveDropdown?.classList.remove('open');
        openSearchModal(heroSearchInput.value);
      }
    });
    document.addEventListener('click', (e) => {
      if (heroLiveDropdown && !e.target.closest('.hero-search-wrapper')) {
        heroLiveDropdown.classList.remove('open');
      }
    });
  }
  if (searchModalInput) {
    searchModalInput.addEventListener('input', (e) => renderSearchResults(e.target.value));
  }
  if (searchModalClose) searchModalClose.addEventListener('click', closeSearchModal);
  if (searchModal) {
    searchModal.addEventListener('click', (e) => {
      if (e.target === searchModal) closeSearchModal();
    });
  }

  // Keyboard shortcut: '/' to open search
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
      e.preventDefault();
      openSearchModal();
    }
  });

  // ---------- Interactive Leaflet City Map ----------
  const mapLocations = [
    { name: "পতেঙ্গা সমুদ্র সৈকত", lat: 22.2359, lng: 91.7915, cat: "tourism", modalId: "patenga", desc: "কর্ণফুলী মোহনা, সানসেট ও জাহাজের দৃশ্য" },
    { name: "পারকি সমুদ্র সৈকত", lat: 22.1882, lng: 91.8021, cat: "tourism", modalId: "parkibeach", desc: "আনোয়ারা ঝাউবন ও শান্ত উপকূল" },
    { name: "চন্দ্রনাথ পাহাড় ও মন্দির", lat: 22.6278, lng: 91.6883, cat: "tourism", modalId: "chandranath", desc: "১,১৫২ ফুট শৃঙ্গ ও প্রাচীন তীর্থস্থান" },
    { name: "ফয়'স লেক ও সি ওয়ার্ল্ড", lat: 22.3644, lng: 91.7942, cat: "tourism", modalId: "foyslake", desc: "পাহাড়ঘেরা কৃত্রিম হ্রদ ও অ্যামিউজমেন্ট পার্ক" },
    { name: "সিআরবি ও শিরীষতলা", lat: 22.3481, lng: 91.8214, cat: "heritage", modalId: "crb", desc: "১৮৭২ সালের আসাম-বেঙ্গল রেলওয়ে ভবন ও শতবর্ষী বৃক্ষ" },
    { name: "বাটালি হিল ও জিলানী পার্ক", lat: 22.3456, lng: 91.8152, cat: "tourism", modalId: "batali", desc: "শহরের সর্বোচ্চ প্রাকৃতিক পাহাড় (২৮০ ফুট)" },
    { name: "চট্টগ্রাম কোর্ট বিল্ডিং", lat: 22.3364, lng: 91.8340, cat: "heritage", modalId: "courtbuilding", desc: "পরীর পাহাড়ের চূড়ায় ঐতিহাসিক আদালত ভবন" },
    { name: "আন্দরকিল্লা শাহী জামে মসজিদ", lat: 22.3387, lng: 91.8383, cat: "heritage", modalId: "andarkilla", desc: "১৬৬৭ সালে নির্মিত মুঘল স্থাপত্যের ঐতিহাসিক মসজিদ" },
    { name: "চন্দনপুরা জামে মসজিদ (তাজ মসজিদ)", lat: 22.3551, lng: 91.8415, cat: "heritage", modalId: "chandanpura", desc: "চকবাজারের ১৫টি গম্বুজবিশিষ্ট দৃষ্টিনন্দন মসজিদ" },
    { name: "চট্টগ্রাম মেডিকেল কলেজ হাসপাতাল (CMCH)", lat: 22.3592, lng: 91.8288, cat: "hospital", desc: "পাঁচলাইশ, প্রধান সরকারি হাসপাতাল (২৪/৭ জরুরি বিভাগ)" },
    { name: "এভারকেয়ার হসপিটাল চট্টগ্রাম", lat: 22.3995, lng: 91.8386, cat: "hospital", desc: "অনন্যা আবাসিক এলাকা, টারশিয়ারি কেয়ার (10663)" },
    { name: "পার্কভিউ হসপিটাল লিমিটেড", lat: 22.3614, lng: 91.8322, cat: "hospital", desc: "কাতালগঞ্জ রোড, পাঁচলাইশ" },
    { name: "ইম্পেরিয়াল হসপিটাল লিমিটেড", lat: 22.3621, lng: 91.7853, cat: "hospital", desc: "জাকির হোসেন রোড, পাহাড়তলী" },
    { name: "ম্যাক্স হসপিটাল ও ডায়াগনস্টিক", lat: 22.3508, lng: 91.8274, cat: "hospital", desc: "মেহেদীবাগ রোড, চকবাজার" },
    { name: "শাহ আমানত আন্তর্জাতিক বিমানবন্দর", lat: 22.2496, lng: 91.8133, cat: "transport", desc: "পতেঙ্গা, আন্তর্জাতিক ও অভ্যন্তরীণ ফ্লাইট টার্মিনাল" },
    { name: "চট্টগ্রাম রেলওয়ে স্টেশন (বটতলী)", lat: 22.3331, lng: 91.8298, cat: "transport", desc: "আন্তঃনগর ও কক্সবাজার স্পেশাল ট্রেন টার্মিনাল" },
    { name: "বঙ্গবন্ধু শেখ মুজিবুর রহমান টানেল", lat: 22.2285, lng: 91.8012, cat: "transport", modalId: "tunnel", desc: "কর্ণফুলী নদীর তলদেশের ৩.৩২ কিমি টানেল" },
    { name: "চট্টগ্রাম বিশ্ববিদ্যালয় (চবি)", lat: 22.4716, lng: 91.7877, cat: "heritage", modalId: "cu", desc: "হাটহাজারী পাহাড়ি সবুজ ক্যাম্পাস ও শাটল ট্রেন" },
    { name: "খৈয়াছড়া ঝর্ণা, মিরসরাই", lat: 22.7533, lng: 91.5831, cat: "tourism", modalId: "khoiyachora", desc: "৯টি ক্যাসকেড ধাপবিশিষ্ট পাহাড়ি ঝর্ণা" },
    { name: "মহামায়া লেক ও কায়াকিং", lat: 22.7950, lng: 91.5794, cat: "tourism", modalId: "mohamaya_lake", desc: "মিরসরাই, দেশের ২য় বৃহত্তম কৃত্রিম লেক" },
    { name: "ডিসি পার্ক (ফৌজদারহাট)", lat: 22.3855, lng: 91.7588, cat: "tourism", modalId: "dc_park", desc: "১৯৪ একর উপকূলীয় পার্ক ও আন্তর্জাতিক টিউলিপ মেলা" },
    { name: "চট্টগ্রাম চিড়িয়াখানা", lat: 22.3628, lng: 91.7925, cat: "tourism", modalId: "ctg_zoo", desc: "খুলশী, বিরল সাদা বাঘ ও পাহাড়ি এভিয়ারি" },
    { name: "আগ্রাবাদ বাণিজ্যিক এলাকা (CBD)", lat: 22.3275, lng: 91.8130, cat: "transport", modalId: "agrabad", desc: "বন্দরনগরীর প্রধান আর্থিক ও করপোরেট কেন্দ্র" }
  ];

  let ctgMap = null;
  let mapMarkers = [];

  function initInteractiveMap() {
    const mapEl = document.getElementById('ctgInteractiveMap');
    if (!mapEl || typeof L === 'undefined') return;

    // Explicitly configure Leaflet Default Icon paths to prevent 404s
    if (L.Icon && L.Icon.Default) {
      delete L.Icon.Default.prototype._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'vendor/leaflet/images/marker-icon-2x.png',
        iconUrl: 'vendor/leaflet/images/marker-icon.png',
        shadowUrl: 'vendor/leaflet/images/marker-shadow.png'
      });
    }

    ctgMap = L.map('ctgInteractiveMap', {
      center: [22.3475, 91.8123],
      zoom: 11,
      scrollWheelZoom: false
    });

    // 1. OpenStreetMap Standard Layer (100% Free, zero API key required, official Bengali road and area names)
    const osmLayer = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'
    }).addTo(ctgMap);

    // 2. Esri World Street Map (Alternative high-performance CDN layer, clean styling, zero API key required)
    const esriLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 19,
      attribution: 'Tiles &copy; <a href="https://www.esri.com/" target="_blank" rel="noopener">Esri</a>'
    });

    // Layer control to let visitors choose map view
    L.control.layers({
      "স্ট্যান্ডার্ড ম্যাপ (বাংলা)": osmLayer,
      "স্যাটেলাইট/স্ট্রিট (Esri)": esriLayer
    }, null, { position: 'topright' }).addTo(ctgMap);

    renderMapMarkers('all');

    // Ensure map tiles and container recalculate size once visible
    setTimeout(() => {
      if (ctgMap) ctgMap.invalidateSize();
    }, 250);

    // Map Category Filter Pills
    document.querySelectorAll('.map-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        document.querySelectorAll('.map-pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        const filterCat = pill.dataset.mapfilter;
        renderMapMarkers(filterCat);
      });
    });
  }

  function renderMapMarkers(category = 'all') {
    if (!ctgMap) return;
    mapMarkers.forEach(m => ctgMap.removeLayer(m));
    mapMarkers = [];

    const filtered = mapLocations.filter(loc => (category === 'all' || loc.cat === category));
    filtered.forEach(loc => {
      const marker = L.marker([loc.lat, loc.lng]).addTo(ctgMap);
      const actionHtml = loc.modalId ?
        `<button type="button" class="map-popup-btn" data-action="openPlace" data-place-id="${escapeHTML(loc.modalId)}">বিস্তারিত তথ্য ↗</button>` :
        `<a href="https://maps.google.com/?q=${loc.lat},${loc.lng}" target="_blank" rel="noopener" class="map-popup-btn">গুগল ম্যাপে যান ↗</a>`;

      const popupHtml = `
        <div class="map-popup-title">${escapeHTML(loc.name)}</div>
        <div class="map-popup-cat">${escapeHTML(loc.cat)}</div>
        <div class="map-popup-desc">${escapeHTML(loc.desc)}</div>
        ${actionHtml}
      `;
      marker.bindPopup(popupHtml);
      mapMarkers.push(marker);
    });
  }

  // On-demand lazy-loader for Leaflet CSS & JS (saves ~160KB from initial page load)
  let isLeafletLoading = false;
  function loadLeafletAndInitMap() {
    if (ctgMap) {
      setTimeout(() => ctgMap.invalidateSize(), 100);
      return;
    }
    if (typeof L !== 'undefined') {
      initInteractiveMap();
      return;
    }
    if (isLeafletLoading) return;
    isLeafletLoading = true;

    // 1. Inject Leaflet CSS dynamically
    if (!document.getElementById('leafletCssDynamic')) {
      const link = document.createElement('link');
      link.id = 'leafletCssDynamic';
      link.rel = 'stylesheet';
      link.href = 'vendor/leaflet/leaflet.css';
      document.head.appendChild(link);
    }

    // 2. Inject Leaflet JS dynamically
    if (!document.getElementById('leafletJsDynamic')) {
      const script = document.createElement('script');
      script.id = 'leafletJsDynamic';
      script.src = 'vendor/leaflet/leaflet.js';
      script.onload = () => {
        isLeafletLoading = false;
        initInteractiveMap();
      };
      script.onerror = () => {
        isLeafletLoading = false;
        console.warn('Failed to load Leaflet script dynamically');
      };
      document.body.appendChild(script);
    }
  }

  // Initialize Map when visible or on scroll
  const mapSection = document.getElementById('citymap');
  if (mapSection) {
    const mapObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !ctgMap) {
        loadLeafletAndInitMap();
        mapObserver.disconnect();
      }
    }, { rootMargin: '300px 0px', threshold: 0.05 });
    mapObserver.observe(mapSection);
  }

  document.querySelectorAll('a[href*="#citymap"]').forEach(a => {
    a.addEventListener('click', () => {
      loadLeafletAndInitMap();
    }, { passive: true });
  });

  // ---------- Blood Bank Directory with Group Filters ----------
  const bloodBankList = [
    {
      name: "সন্ধানী (চমেক হাসপাতাল ইউনিট)",
      type: "স্বেচ্ছাসেবী রক্তদান সংস্থা · চমেক",
      location: "চমেক হাসপাতাল চত্বর, কে বি ফজলুল কাদের রোড, পাঁচলাইশ",
      hotline: "",
      phoneDisplay: "নম্বর যাচাই চলছে",
      hours: "২৪ ঘণ্টা সার্বক্ষণিক জরুরি সেবা",
      groups: ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"]
    },
    {
      name: "ফাতেমা বেগম রেড ক্রিসেন্ট রক্ত কেন্দ্র",
      type: "রেড ক্রিসেন্ট ব্লাড ব্যাংক",
      location: "৩৯৫ কাটা পাহাড় লেন, আন্দরকিল্লা, কোতোয়ালী",
      hotline: "031620926",
      phoneDisplay: "০৩১-৬২০৯২৬",
      hours: "২৪/৭ রক্ত পরীক্ষা ও সরবরাহ",
      groups: ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"]
    },
    {
      name: "কোয়ান্টাম ফাউন্ডেশন ব্লাড ল্যাব",
      type: "আধুনিক ব্লাড ল্যাব ও কম্পোনেন্ট ব্যাংক",
      location: "কোয়ান্টাম ব্লাড ল্যাব, শান্তিনগর, ঢাকা (ফোনে যোগাযোগ করুন)",
      hotline: "01714010869",
      phoneDisplay: "০১৭১৪-০১০৮৬৯",
      hours: "২৪/৭ পিআরবিসি, প্লাটিলেট ও ফ্রেশ প্লাজমা সেবা",
      groups: ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"]
    },
    {
      name: "বাঁধন (চট্টগ্রাম বিশ্ববিদ্যালয় জোন)",
      type: "ছাত্র স্বেচ্ছাসেবী রক্তদান সংগঠন",
      location: "চবি ক্যাম্পাস / চট্টগ্রাম শহর জোন",
      hotline: "",
      phoneDisplay: "নম্বর যাচাই চলছে",
      website: "https://badhan.org/",
      hours: "সারাদিন (জরুরি রক্তের ডোনার ম্যাচিং)",
      groups: ["A+", "B+", "O+", "AB+", "A-", "B-", "O-", "AB-"]
    },
    {
      name: "মেডিসিন ক্লাব (চমেক ইউনিট)",
      type: "মেডিকেল শিক্ষার্থীদের রক্তদান নেটওয়ার্ক",
      location: "চট্টগ্রাম মেডিকেল কলেজ ছাত্রাবাস চত্বর",
      hotline: "",
      phoneDisplay: "নম্বর যাচাই চলছে",
      website: "https://medicineclub-bd.org/",
      hours: "২৪ ঘণ্টা জরুরি রক্তের সন্ধান",
      groups: ["A+", "B+", "O+", "AB+"]
    },
    {
      name: "গাউসিয়া কমিটি বাংলাদেশ (রক্ত সেবা সেল)",
      type: "সামাজিক ও মানবিক রক্তদান সেল",
      location: "আলমগীর খানকাহ শরিফ, ষোলশহর / লালখান বাজার",
      hotline: "01833014030",
      phoneDisplay: "০১৮৩৩-০১৪০৩০",
      hours: "২৪/৭ জরুরি ডোনার নেটওয়ার্ক",
      groups: ["A+", "B+", "O+", "AB+", "A-", "O-"]
    }
  ];

  function renderBloodBanks(selectedGroup = 'all') {
    const grid = document.getElementById('bloodBankGrid');
    if (!grid) return;

    const filtered = bloodBankList.filter(b => (selectedGroup === 'all' || b.groups.includes(selectedGroup)));

    if (filtered.length === 0) {
      grid.innerHTML = `<div style="grid-column:1/-1; padding:20px; text-align:center; color:var(--text-soft);">এই গ্রুপের জন্য সরাসরি কোনো তথ্য পাওয়া যায়নি। অনুগ্রহ করে হটলাইনে যোগাযোগ করুন।</div>`;
      return;
    }

    grid.innerHTML = filtered.map(item => `
      <div class="blood-card">
        <div>
          <h4>${escapeHTML(item.name)}</h4>
          <div class="blood-card-meta">${escapeHTML(item.type)}</div>
          <div class="info-row"><b>অবস্থান:</b> ${escapeHTML(item.location)}</div>
          <div class="info-row"><b>সময়:</b> ${escapeHTML(item.hours)}</div>
          <div class="blood-groups-badge">
            ${item.groups.map(g => `<span class="b-grp">${g}</span>`).join('')}
          </div>
        </div>
        <div style="display:flex; gap:8px; margin-top:14px;">
          ${item.hotline ? `<a href="tel:${item.hotline}" class="btn-call red" style="flex:1;">${item.phoneDisplay} কল</a>
          <button type="button" class="btn-copy" data-action="copyNumber" data-copy-num="${escapeHTML(item.hotline)}" data-copy-label="${escapeHTML(item.name)}">কপি</button>`
          : `<span class="btn-call" style="flex:1; text-align:center; opacity:.75; cursor:default;">${item.phoneDisplay}</span>${item.website ? `<a href="${item.website}" target="_blank" rel="noopener" class="btn-copy" style="text-decoration:none;">ওয়েবসাইট ↗</a>` : ''}`}
        </div>
      </div>
    `).join('');
    if (window.ctgI18n) window.ctgI18n.refresh();
  }

  // Blood Pills Event Listeners
  document.querySelectorAll('.blood-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.blood-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      const grp = pill.dataset.bgrp;
      renderBloodBanks(grp);
    });
  });
  renderBloodBanks('all');

  // ---------- Feedback / Error Report Modal ----------
  const feedbackModal = document.getElementById('feedbackModal');
  const feedbackClose = document.getElementById('feedbackClose');
  const fbTargetInput = document.getElementById('fbTarget');

  window.openFeedback = function(targetName = '') {
    if (!feedbackModal) return;
    document.getElementById('feedbackEmailNotice')?.remove();
    feedbackModal.classList.add('open');
    feedbackModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (fbTargetInput) {
      fbTargetInput.value = targetName;
      document.getElementById('fbDetails').focus();
    }
  };

  window.closeFeedback = function() {
    if (!feedbackModal) return;
    feedbackModal.classList.remove('open');
    feedbackModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  if (feedbackClose) feedbackClose.addEventListener('click', closeFeedback);
  if (feedbackModal) {
    feedbackModal.addEventListener('click', (e) => {
      if (e.target === feedbackModal) closeFeedback();
    });
  }

  window.handleFeedbackSubmit = function(e) {
    e.preventDefault();
    const target = (document.getElementById('fbTarget')?.value || '').trim();
    const type = document.getElementById('fbType')?.value || 'other';
    const details = (document.getElementById('fbDetails')?.value || '').trim();
    const contact = (document.getElementById('fbContact')?.value || '').trim();

    const feedbackEntry = {
      target,
      type,
      details,
      contact,
      timestamp: new Date().toISOString()
    };

    try {
      const stored = JSON.parse(localStorage.getItem('ctg_user_feedback') || '[]');
      stored.push(feedbackEntry);
      localStorage.setItem('ctg_user_feedback', JSON.stringify(stored.slice(-30)));
    } catch (err) {
      console.warn('Feedback save failed:', err);
    }

    const subject = encodeURIComponent(`[CTG PORTAL সংশোধন] ${target || 'সাধারণ'}`);
    const body = encodeURIComponent(
      `স্থান/প্রতিষ্ঠান: ${target}\nধরন: ${type}\nবিস্তারিত:\n${details}\n\nযোগাযোগ: ${contact || 'উল্লেখ নেই'}\nসময়: ${feedbackEntry.timestamp}`
    );
    const mailtoHref = `mailto:ctgportal@gtouchbd.com?subject=${subject}&body=${body}`;

    let statusEl = document.getElementById('feedbackEmailNotice');
    if (!statusEl) {
      const formEl = document.getElementById('feedbackForm');
      if (formEl) {
        statusEl = document.createElement('div');
        statusEl.id = 'feedbackEmailNotice';
        statusEl.style.cssText = 'margin-top:12px; padding:10px 12px; border-radius:6px; background:rgba(31,92,88,0.1); border:1px solid var(--karnaphuli-teal); font-size:.84rem; line-height:1.5;';
        formEl.insertAdjacentElement('afterend', statusEl);
      }
    }
    if (statusEl) {
      statusEl.innerHTML = `
        <b>নোটটি আপনার এই ব্রাউজারে সেভ হয়েছে</b> (স্বয়ংক্রিয়ভাবে কোনো সার্ভারে পাঠানো হয়নি)। অ্যাডমিনের কাছে সরাসরি পাঠাতে নিচের বাটনে ক্লিক করে আপনার ইমেইল অ্যাপ থেকে পাঠান:
        <div style="margin-top:8px; display:flex; gap:8px; flex-wrap:wrap;">
          <a href="${mailtoHref}" class="chat-nav-btn teal" style="text-decoration:none;">ইমেইল অ্যাপে পাঠান ↗</a>
          <button type="button" class="chat-nav-btn" data-action="closeFeedback">বন্ধ করুন</button>
        </div>
      `;
    }
    showToast(`"${target}" নোট ব্রাউজারে সেভ হয়েছে — অ্যাডমিনে পাঠাতে ইমেইল বাটন ব্যবহার করুন।`);
    document.getElementById('feedbackForm')?.reset();
  };

  // =========================================================================
  // কর্ণফুলী আনুমানিক জোয়ার-ভাটা, জলাবদ্ধতা মহড়া ও স্মার্ট রুট ক্যালকুলেটর
  // =========================================================================
  let rainSimActive = false;
  let liveRainMm = null;
  let liveTempC = null;
  let weatherLoaded = false;

  const nodeMeta = {
    station:      { name: "চট্টগ্রাম রেলওয়ে স্টেশন (বটতলী)", lat: 22.3331, lng: 91.8298, hub: "newmarket" },
    newmarket:    { name: "নিউ মার্কেট / কোতোয়ালী মোড়", lat: 22.3345, lng: 91.8332, hub: "newmarket" },
    gec:          { name: "জিইসি মোড় / ২ নং গেট", lat: 22.3590, lng: 91.8215, hub: "gec" },
    ak_khan:      { name: "অলংকার / এ কে খান মোড়", lat: 22.3612, lng: 91.7805, hub: "ak_khan" },
    muradpur:     { name: "মুরাদপুর / বহদ্দারহাট মোড়", lat: 22.3695, lng: 91.8415, hub: "muradpur" },
    agrabad:      { name: "আগ্রাবাদ বাদামতলী / চৌমুহনী", lat: 22.3275, lng: 91.8130, hub: "agrabad" },
    chawkbazar:   { name: "চকবাজার / আন্দরকিল্লা", lat: 22.3522, lng: 91.8365, hub: "chawkbazar" },
    lalkhan:      { name: "লালখান বাজার / টাইগারপাস", lat: 22.3465, lng: 91.8190, hub: "gec" },
    oxygen:       { name: "অক্সিজেন মোড় / বায়েজিদ", lat: 22.3910, lng: 91.8210, hub: "oxygen" },
    notun_bridge: { name: "নতুন ব্রিজ (শাহ আমানত সেতু)", lat: 22.3260, lng: 91.8540, hub: "notun_bridge" },
    patenga:      { name: "পতেঙ্গা সমুদ্র সৈকত", lat: 22.2359, lng: 91.7915, hub: "patenga" },
    airport:      { name: "শাহ আমানত আন্তর্জাতিক বিমানবন্দর", lat: 22.2496, lng: 91.8133, hub: "patenga" },
    cmch:         { name: "চমেক হাসপাতাল (পাঁচলাইশ)", lat: 22.3592, lng: 91.8288, hub: "chawkbazar" },
    parki:        { name: "পারকি সমুদ্র সৈকত ও কর্ণফুলী টানেল", lat: 22.1882, lng: 91.8021, hub: "patenga" },
    foyslake:     { name: "ফয়'স লেক, সি ওয়ার্ল্ড ও চিড়িয়াখানা", lat: 22.3644, lng: 91.7942, hub: "ak_khan" },
    cu:           { name: "চট্টগ্রাম বিশ্ববিদ্যালয় (চবি ক্যাম্পাস)", lat: 22.4716, lng: 91.7877, hub: "oxygen" },
    sitakunda:    { name: "চন্দ্রনাথ পাহাড়, সীতাকুণ্ড ও গুলিয়াখালী", lat: 22.6278, lng: 91.6883, hub: "ak_khan" },
    mirsarai:     { name: "খৈয়াছড়া ঝর্ণা ও মহামায়া লেক (মিরসরাই)", lat: 22.7533, lng: 91.5831, hub: "ak_khan" },
    crb:          { name: "সিআরবি শিরীষতলা ও বাটালি হিল", lat: 22.3481, lng: 91.8214, hub: "newmarket" },
    cuet:         { name: "চুয়েট (CUET) ও কাপ্তাই রুট", lat: 22.4633, lng: 91.9714, hub: "muradpur" },
    banshkhali:   { name: "বাঁশখালী ইকোপার্ক / সমুদ্র সৈকত", lat: 22.0250, lng: 91.9350, hub: "notun_bridge" },
    dc_park:      { name: "ডিসি পার্ক ফৌজদারহাট ও ভাটিয়ারী লেক", lat: 22.3855, lng: 91.7588, hub: "ak_khan" },
    patharghata:  { name: "পাথরঘাটা / ফিশারীঘাট / ফিরিঙ্গিবাজার", lat: 22.3283, lng: 91.8398, hub: "newmarket" },
    halishahar:   { name: "হালিশহর / বড়পোল / নয়ানোবাজার", lat: 22.3372, lng: 91.7875, hub: "agrabad" },
    jamalkhan:    { name: "জামালখান / চেরাগী পাহাড় / কাজীর দেউড়ি", lat: 22.3455, lng: 91.8350, hub: "chawkbazar" },
    patiya:       { name: "পটিয়া সদর (দক্ষিণ চট্টগ্রাম)", lat: 22.2950, lng: 91.9790, hub: "notun_bridge" },
    boalkhali:    { name: "বোয়ালখালী (কালুরঘাট সেতু পেরিয়ে)", lat: 22.3765, lng: 91.9225, hub: "muradpur" },
    khatunganj:   { name: "খাতুনগঞ্জ / চাক্তাই / আসাদগঞ্জ", lat: 22.3338, lng: 91.8452, hub: "newmarket" },
    andarkilla:   { name: "আন্দরকিল্লা / লালদিঘি / টেরিবাজার", lat: 22.3395, lng: 91.8365, hub: "newmarket" },
    madarbari:    { name: "মাদারবাড়ি / মাঝিরঘাট / সদরঘাট", lat: 22.3270, lng: 91.8255, hub: "newmarket" },
    dewanhat:     { name: "দেওয়ানহাট / কদমতলী", lat: 22.3385, lng: 91.8155, hub: "agrabad" },
    epz:          { name: "ইপিজেড / বন্দর / সল্টগোলা", lat: 22.2908, lng: 91.7812, hub: "patenga" },
    nasirabad:    { name: "নাসিরাবাদ / ষোলশহর / ২ নং গেট", lat: 22.3652, lng: 91.8240, hub: "gec" },
    probortok:    { name: "প্রবর্তক / পাঁচলাইশ / মেহেদীবাগ", lat: 22.3578, lng: 91.8295, hub: "gec" },
    bakolia:      { name: "বাকলিয়া / কালামিয়া বাজার / রাহাত্তারপুল", lat: 22.3452, lng: 91.8555, hub: "notun_bridge" },
    pahartali:    { name: "পাহাড়তলী / সাগরিকা / সিটি গেট", lat: 22.3698, lng: 91.7735, hub: "ak_khan" },
    bayezid:      { name: "বায়েজিদ বোস্তামী মাজার / রুবি গেট", lat: 22.3878, lng: 91.8128, hub: "oxygen" },
    kalurghat:    { name: "কালুরঘাট / মোহরা / কাপ্তাই রাস্তার মাথা", lat: 22.3935, lng: 91.8830, hub: "muradpur" }
  };

  // Curated Direct & Authentic Chattogram Commute Routes
  const curatedRoutes = {
    "agrabad->khatunganj": {
      distKm: 3.6,
      timeNormal: "১৫–২৫ মিনিট",
      busFare: "১০ – ১৫ টাকা (বাস/টেম্পু) + রিকশা ২০ ৳",
      busSteps: "আগ্রাবাদ বা চৌমুহনী মোড় থেকে <b>৬ নং বা ৪/১০ নং সিটি বাসে</b> (আগ্রাবাদ–দেওয়ানহাট–নিউ মার্কেট–কোতোয়ালী মোড়) কোতোয়ালী/লালদিঘি বা জুবিলী রোড মোড়ে নামুন (ভাড়া ১০–১৫ টাকা)। সেখান থেকে রিকশায় (২০–৩০ টাকা) বা ৭–৮ মিনিট হেঁটে বক্সিরহাট / আসাদগঞ্জ হয়ে খাতুনগঞ্জ। অথবা আগ্রাবাদ–মাঝিরঘাট–সদরঘাট–ফিরিঙ্গিবাজার রুটের টেম্পু/রিকশা সরাসরি পাওয়া যায়।",
      busTip: "সকাল ১১টা থেকে সন্ধ্যা পর্যন্ত খাতুনগঞ্জ ও চাক্তাই এলাকায় পণ্যবাহী ভ্যান-ট্রাকের কারণে রিকশা বা পায়ে হাঁটা সিএনজির চেয়ে দ্রুত হয়।",
      cngFare: "৯০ – ১৩০ টাকা (রিজার্ভ)",
      cngSteps: "আগ্রাবাদ থেকে মাঝিরঘাট–সদরঘাট–ফিরিঙ্গিবাজার–আসাদগঞ্জ হয়ে সরাসরি খাতুনগঞ্জ বা চাক্তাই যাওয়া যায় (নিউ মার্কেটের মূল সিগন্যাল এড়িয়ে)।",
      cngTip: "মাঝিরঘাট রোড ধরলে জুবিলী রোড ও নিউ মার্কেট মোড়ের জ্যাম এড়ানো যায়।",
      smartTitle: "মাঝিরঘাট–আসাদগঞ্জ বাণিজ্যিক করিডোর",
      smartSteps: "ব্যক্তিগত গাড়ি বা সিএনজিতে গেলে দেওয়ানহাট হয়ে জ্যামে না পড়ে আগ্রাবাদ–বারেক বিল্ডিং–মাঝিরঘাট–সদরঘাট রোড ধরে আসাদগঞ্জ হয়ে খাতুনগঞ্জে প্রবেশ করুন।"
    },
    "khatunganj->agrabad": {
      distKm: 3.6,
      timeNormal: "১৫–২৫ মিনিট",
      busFare: "১০ – ১৫ টাকা (বাস) + রিকশা ২০ ৳",
      busSteps: "খাতুনগঞ্জ / চাক্তাই থেকে রিকশায় (২০–৩০ টাকা) বা ৫–৭ মিনিট হেঁটে <b>লালদিঘি / কোতোয়ালী মোড়</b> আসুন। সেখান থেকে সরাসরি <b>৬ নং সিটি বাস</b> বা আগ্রাবাদ রুটের বাসে (কোতোয়ালী–নিউ মার্কেট–কদমতলী–আগ্রাবাদ) ১০–১৫ টাকায় আগ্রাবাদ মোড়ে নামবেন।",
      busTip: "বিকল্পে ফিরিঙ্গিবাজার–সদরঘাট–মাঝিরঘাট হয়ে টেম্পু বা রিকশায় বাদামতলী আসা যায়।",
      cngFare: "৯০ – ১৩০ টাকা (রিজার্ভ)",
      cngSteps: "আসাদগঞ্জ–ফিরিঙ্গিবাজার–সদরঘাট–মাঝিরঘাট হয়ে সরাসরি আগ্রাবাদ বা বাদামতলী।",
      cngTip: "পাইকারি বাজারের ব্যস্ত সময়ে রিকশায় সদরঘাট/লালদিঘি পর্যন্ত বেরিয়ে বাস/সিএনজি ধরলে ভাড়া কম পড়বে।",
      smartTitle: "মাঝিরঘাট সংযোগ রুট",
      smartSteps: "সদরঘাট ও মাঝিরঘাট রোড ব্যবহার করলে নিউ মার্কেট–টাইগারপাসের সিগন্যাল এড়িয়ে দ্রুত আগ্রাবাদ পৌঁছানো যায়।"
    },
    "patenga->parki": {
      distKm: 7.1,
      timeNormal: "১৫–২৫ মিনিট (কর্ণফুলী টানেল হয়ে)",
      busFare: "৫০ – ৮০ টাকা (টানেল পাড়ে মাইক্রো/বাস)",
      busSteps: "<b>পতেঙ্গা প্রান্তের কর্ণফুলী টানেল হয়ে আনোয়ারা (পারকি) যাওয়াই সবচেয়ে কাছের পথ (~৭ কিমি)।</b> প্রাইভেট কার, মাইক্রোবাস বা টানেল রুটের গাড়িতে পতেঙ্গা থেকে সরাসরি টানেল পার হয়ে আনোয়ারা চাতরী চৌমুহনী–পারকি বিচ। (টানেলে মোটরসাইকেল ও সিএনজি নিষিদ্ধ — গণপরিবহন বা সিএনজিতে যেতে হলে <b>নতুন ব্রিজ / কর্ণফুলী</b> হয়ে ঘুরে আনোয়ারা বাস বা সিএনজি নিতে হবে।)",
      busTip: "টানেলের ভেতরে তিন চাকার যান (সিএনজি/অটোরিকশা) ও মোটরসাইকেল চলাচল সম্পূর্ণ নিষিদ্ধ।",
      cngFare: "১৬০ – ২২০ টাকা (টানেলে সিএনজি চলে না — নতুন ব্রিজ ঘুরে যেতে ৩৫০–৪৫০ ৳)",
      cngSteps: "সিএনজি অটোরিকশা টানেলে প্রবেশের অনুমতি পায় না; তাই পতেঙ্গা থেকে সিএনজিতে পারকি যেতে চাইলে নৌকা/ট্রলারে ১৫ নং ঘাট পার হয়ে ওপার (গহিরা/বৈরাগ) থেকে সিএনজিতে পারকি বিচ যাওয়া সবচেয়ে সহজ (নৌকা ১০–২০ ৳ + ওপারের সিএনজি ৩০–৫০ ৳)।",
      cngTip: "<b>১৫ নং ঘাট (পতেঙ্গা নৌবাহিনী ঘাট) হয়ে কর্ণফুলী নদী পার হয়ে ওপার থেকে সিএনজি/অটো নিলে</b> ৫০–৭০ টাকাতেই পারকি বিচে পৌঁছানো যায়!",
      smartTitle: "টানেল ও ১৫ নং ঘাট (সর্টকাট)",
      smartSteps: "গাড়ি থাকলে পতেঙ্গা থেকে কর্ণফুলী টানেল (টোল কার ২০০ ৳), আর হেঁটে/কম খরচে যেতে চাইলে পতেঙ্গা ১৫ নং ঘাট থেকে নৌকায় নদী পার হয়ে ওপারের সিএনজিতে পারকি বিচ!"
    },
    "patenga->patharghata": {
      distKm: 15.8,
      timeNormal: "৪০–৫৫ মিনিট (এক্সপ্রেসওয়েতে ২৫ মিনিট)",
      busFare: "৩০ – ৪০ টাকা (বাস) + রিকশা ২০ ৳",
      busSteps: "পতেঙ্গা সৈকত মোড় থেকে সরাসরি <b>৬ নং সিটি বাস</b> (পতেঙ্গা–ইপিজেড–আগ্রাবাদ–নিউ মার্কেট–লালদিঘি) ধরুন এবং <b>লালদিঘি / কোতোয়ালী মোড়ে</b> নামুন। সেখান থেকে রিকশায় (২০–৩০ টাকা) বা ৫–৭ মিনিট হেঁটেই পাথরঘাটা / অভয়মিত্র ঘাটে পৌঁছাবেন। (অথবা <b>১০ নং বাসে</b> টাইগারপাস/নিউ মার্কেট এসে রিকশা নিন।)",
      busTip: "বিকেলে পতেঙ্গা মোড়ে ভিড় হলে সিমেন্ট ক্রসিং বা ইপিজেড থেকে ৬ নং বাসে সহজেই সিট পাবেন।",
      cngFare: "২৫০ – ৩২০ টাকা (রিজার্ভ)",
      cngSteps: "পতেঙ্গা থেকে বন্দর রোড–আগ্রাবাদ–মাঝিরঘাট বা সদরঘাট হয়ে সরাসরি পাথরঘাটা / ফিরিঙ্গিবাজারে আসা যায়।",
      cngTip: "এক্সপ্রেসওয়ে র‍্যাম্প ব্যবহার করলে মাত্র ২০ মিনিটে লালখান বাজার / নিউ মার্কেট দিকে আসা যায় (টোল প্রযোজ্য)।",
      smartTitle: "সরাসরি ৬ নং সিটি বাস রুট",
      smartSteps: "কোনো বাস পরিবর্তন ছাড়াই পতেঙ্গা থেকে ৬ নং বাসে কোতোয়ালী/লালদিঘি এসে মাত্র ৫ মিনিটে পাথরঘাটা যাওয়া সবচেয়ে সাশ্রয়ী ও সহজ পথ।"
    },
    "patharghata->patenga": {
      distKm: 15.8,
      timeNormal: "৪০–৫৫ মিনিট",
      busFare: "৩০ – ৪০ টাকা (বাস) + রিকশা ২০ ৳",
      busSteps: "পাথরঘাটা থেকে রিকশায় (২০–৩০ টাকা) বা ৫–৭ মিনিট হেঁটে <b>লালদিঘি / কোতোয়ালী / নিউ মার্কেট মোড়ে</b> আসুন। সেখান থেকে সরাসরি <b>৬ নং সিটি বাসে</b> (নিউ মার্কেট–আগ্রাবাদ–ইপিজেড–পতেঙ্গা) উঠে এক বাসেই পতেঙ্গা সমুদ্র সৈকতে নামতে পারবেন।",
      busTip: "সকাল বা দুপুরের দিকে নিউ মার্কেট/কোতোয়ালী থেকেই ৬ নং বাসে সহজে সিট পাবেন।",
      cngFare: "২৫০ – ৩২০ টাকা (রিজার্ভ)",
      cngSteps: "পাথরঘাটা বা ফিরিঙ্গিবাজার থেকে মাঝিরঘাট–আগ্রাবাদ–বন্দর রোড হয়ে সরাসরি পতেঙ্গা যাওয়া যায়।",
      cngTip: "এক্সপ্রেসওয়ে র‍্যাম্প ধরতে চাইলে টাইগারপাস বা লালখান বাজার দিয়ে উঠতে পারেন।",
      smartTitle: "সরাসরি ৬ নং সিটি বাস রুট",
      smartSteps: "লালদিঘি বা নিউ মার্কেট থেকে সরাসরি ৬ নং বাসেই পতেঙ্গা পৌঁছানো সবচেয়ে সাশ্রয়ী ও ঝামেলামুক্ত।"
    },
    "patenga->newmarket": {
      distKm: 15.0,
      timeNormal: "৪০–৫০ মিনিট",
      busFare: "৩০ – ৪০ টাকা",
      busSteps: "পতেঙ্গা মোড় থেকে সরাসরি <b>৬ নং সিটি বাস</b> (পতেঙ্গা–ইপিজেড–আগ্রাবাদ–নিউ মার্কেট–লালদিঘি) ধরুন। এক বাসেই নিউ মার্কেট বা লালদিঘি মোড়ে নামতে পারবেন।",
      busTip: "বিকল্প হিসেবে ১০ নং বাসে আগ্রাবাদ বা টাইগারপাস নেমে রিকশা/টেম্পু নেওয়া যায়।",
      cngFare: "২৪০ – ৩০০ টাকা (রিজার্ভ)",
      cngSteps: "বন্দর রোড–বারেক বিল্ডিং–আগ্রাবাদ–দেওয়ানহাট হয়ে নিউ মার্কেট/কোতোয়ালী।",
      cngTip: "অতিরিক্ত যানজটে এলিভেটেড এক্সপ্রেসওয়ে ব্যবহার করতে পারেন।",
      smartTitle: "সরাসরি ৬ নং সিটি বাস",
      smartSteps: "নিউ মার্কেট–কোতোয়ালী রুটে ৬ নং সিটি বাস সবচেয়ে নিয়মিত ও সরাসরি চলে।"
    },
    "station->patenga": {
      distKm: 15.5,
      timeNormal: "৪০–৫৫ মিনিট (এক্সপ্রেসওয়েতে ২৫ মিনিট)",
      busFare: "৩০ – ৪০ টাকা",
      busSteps: "বটতলী স্টেশন / নিউ মার্কেট মোড় থেকে সরাসরি <b>৬ নং সিটি বাস</b> (লালদিঘি–নিউ মার্কেট–আগ্রাবাদ–ইপিজেড–পতেঙ্গা) অথবা টাইগারপাস মোড় থেকে <b>১০ নং বাস</b> ধরুন। এক বাসেই সরাসরি পতেঙ্গা সৈকত মোড়ে নামতে পারবেন।",
      busTip: "বিকেলে ফেরার সময় পতেঙ্গা মোড়ে বাসের ভিড় বেশি থাকে; ইপিজেড বা সিমেন্ট ক্রসিং এসে বাস পরিবর্তন করলে দ্রুত সিট পাবেন।",
      cngFare: "২৫০ – ৩২০ টাকা (রিজার্ভ)",
      cngSteps: "বটতলী স্টেশনের বাইরে বা নিউ মার্কেট মোড় থেকে রিজার্ভ সিএনজি নিলে আগ্রাবাদ–বারেক বিল্ডিং–বন্দর রোড হয়ে সরাসরি সৈকতে যাওয়া যায়।",
      cngTip: "স্টেশন চত্বরের ভেতর থেকে না নিয়ে ১০০ গজ সামনে নিউ মার্কেট মোড় থেকে সিএনজি নিলে ৫০–৮০ টাকা কম ভাড়ায় পাবেন।",
      smartTitle: "শহীদ ওয়াসিম আকরাম এলিভেটেড এক্সপ্রেসওয়ে",
      smartSteps: "প্রাইভেট কার বা মাইক্রোবাসে গেলে টাইগারপাস/লালখান বাজার র‍্যাম্প দিয়ে <b>এলিভেটেড এক্সপ্রেসওয়েতে</b> উঠুন। আগ্রাবাদ ও ইপিজেডের জ্যাম ছাড়াই মাত্র ১৮–২০ মিনিটে পতেঙ্গা নামতে পারবেন (টোল: কার ৮০ ৳)।"
    },
    "ak_khan->cmch": {
      distKm: 6.2,
      timeNormal: "২০–৩০ মিনিট",
      busFare: "১৫ – ২৫ টাকা",
      busSteps: "এ কে খান / অলংকার মোড় থেকে <b>১০ নং বাস</b> বা <b>৪ নং বাসে</b> উঠে জিইসি (GEC) অথবা ২ নং গেট নামুন (ভাড়া ১৫ টাকা)। সেখান থেকে রিকশা বা টেম্পুতে (১০ টাকা) ৫ মিনিটে চমেক হাসপাতালের মূল গেটে পৌঁছাবেন।",
      busTip: "ফয়'স লেক ও জাকির হোসেন রোড (খুলশী) হয়ে জিইসি মোড় সবচেয়ে সংক্ষিপ্ত রাস্তা।",
      cngFare: "১৩০ – ১৬০ টাকা (রিজার্ভ)",
      cngSteps: "অলংকার মোড় থেকে জাকির হোসেন রোড–জিইসি–ও আর নিজাম রোড (মেডিকেল পূর্ব বা পশ্চিম গেট) হয়ে সরাসরি চমেক জরুরি বিভাগে যেতে পারবেন।",
      cngTip: "জরুরি রোগী থাকলে চালককে 'জাকির হোসেন রোড ও জিইসি ফ্লাইওভারের নিচ দিয়ে পাঁচলাইশ গেট' যেতে বলুন।",
      smartTitle: "রোগী ও জরুরি যাতায়াত পরামর্শ",
      smartSteps: "সকাল ৯টা ও বিকেল ৫টায় জিইসি মোড়ে যানজট থাকলে ২ নং গেট–প্রবর্তক মোড় হয়ে চমেক পূর্ব গেট ব্যবহার করা সবচেয়ে দ্রুত।"
    },
    "gec->parki": {
      distKm: 21.0,
      timeNormal: "৪৫–৬০ মিনিট (টানেল হয়ে)",
      busFare: "৬০ – ৯০ টাকা (ভেঙে গেলে)",
      busSteps: "<b>রুট ১ (টানেল হয়ে):</b> জিইসি থেকে ১০ নং বাসে পতেঙ্গা/টানেল মুখে নামুন (৩০ টাকা), এরপর টানেল পারাপারের বাস/মাইক্রোতে আনোয়ারা প্রান্তে নেমে অটোতে পারকি বিচ।<br><b>রুট ২ (নতুন ব্রিজ হয়ে):</b> জিইসি থেকে বহদ্দারহাট–নতুন ব্রিজ গিয়ে আনোয়ারা/বটতলী রুটের বাস বা সিএনজিতে পারকি বিচ।",
      busTip: "টানেলের ভেতর সাধারণ থ্রি-হুইলার (সিএনজি) বা মোটরসাইকেল চলাচল অনুমোদিত নয়; তাই প্রাইভেট কার/মাইক্রো বা টানেল বাস ব্যবহার করুন।",
      cngFare: "৩৫০ – ৪৫০ টাকা (নতুন ব্রিজ হয়ে)",
      cngSteps: "সিএনজিতে যেতে চাইলে বহদ্দারহাট–নতুন ব্রিজ (শাহ আমানত সেতু)–কর্ণফুলী কেইপিজেড রোড হয়ে সরাসরি পারকি সমুদ্র সৈকতে যাওয়া যায়।",
      cngTip: "পারকি বিচ থেকে সন্ধ্যার পর ফিরতি গাড়ি কম পাওয়া যায়; তাই চালকের মোবাইল নম্বর রেখে দিন বা রাউন্ড-ট্রিপ চুক্তি করে নিন।",
      smartTitle: "কর্ণফুলী টানেল ও এলিভেটেড এক্সপ্রেসওয়ে কম্বো",
      smartSteps: "লালখান বাজার/জিইসি থেকে এলিভেটেড এক্সপ্রেসওয়ে ধরে পতেঙ্গা এবং সরাসরি <b>কর্ণফুলী টানেল</b> পার হয়ে মাত্র ৩৫ মিনিটে পারকি বিচে পৌঁছানো যায়!"
    },
    "newmarket->cu": {
      distKm: 22.0,
      timeNormal: "৫০–৬৫ মিনিট",
      busFare: "ট্রেনে ফ্রি/১৫ ৳ · বাসে ৩৫–৪৫ ৳",
      busSteps: "<b>ট্রেন রুট (সবচেয়ে জনপ্রিয়):</b> বটতলী রেলস্টেশন বা ষোলশহর স্টেশন থেকে সরাসরি <b>চবি শাটল ট্রেনে</b> ক্যাম্পাস।<br><b>বাস রুট:</b> নিউ মার্কেট থেকে <b>৩ নং সিটি বাসে</b> সরাসরি চবি ১ নং গেট (ফতেয়াবাদ), সেখান থেকে সিএনজি/অটোতে (১৫ টাকা) জিরো পয়েন্ট।",
      busTip: "শাটল ট্রেনের নির্দিষ্ট সময়সূচি মেনে বটতলী বা ষোলশহর স্টেশনে পৌঁছালে কোনো জ্যাম ছাড়াই আরামে চবি ক্যাম্পাসে যেতে পারবেন।",
      cngFare: "৩০০ – ৩৮০ টাকা (রিজার্ভ)",
      cngSteps: "নিউ মার্কেট–চকবাজার–মুরাদপুর–অক্সিজেন–হাটহাজারী রোড হয়ে সরাসরি চট্টগ্রাম বিশ্ববিদ্যালয়ের জিরো পয়েন্ট বা শহীদ মিনার চত্বর।",
      cngTip: "ভেঙে যেতে চাইলে মুরাদপুর বা অক্সিজেন মোড় থেকে লোকাল সিএনজি/দ্রুতযান বাসে মাত্র ৩০–৪০ টাকায় চবি ১ নং গেট যাওয়া যায়।",
      smartTitle: "চবি শাটল ও অক্সিজেন ফ্লাইওভার রুট",
      smartSteps: "ষোলশহর স্টেশন থেকে শাটল ট্রেনে মাত্র ৩৫ মিনিটে ক্যাম্পাসে যাওয়া যায়। সড়কপথে গেলে বায়েজিদ–অক্সিজেন রোড ব্যবহার করুন।"
    },
    "ak_khan->sitakunda": {
      distKm: 32.0,
      timeNormal: "৪৫–৬০ মিনিট",
      busFare: "৫০ – ৭০ টাকা",
      busSteps: "এ কে খান বা অলংকার মোড় থেকে ফেনী/সীতাকুণ্ডগামী যেকোনো লোকাল বাস, <b>চয়েস বাস</b> বা মেট্রো প্রভাতীতে উঠে সরাসরি <b>সীতাকুণ্ড বাজার (পৌরসভা সদর)</b> নামুন। সেখান থেকে সিএনজি/অটোতে (জনপ্রতি ২০ টাকা) চন্দ্রনাথ পাহাড়ের পাদদেশে যাওয়া যায়।",
      busTip: "গুলিয়াখালী সি বিচে যেতে চাইলে সীতাকুণ্ড বাস স্ট্যান্ড থেকে পশ্চিমে বেড়িবাঁধ রুটের লোকাল সিএনজি (জনপ্রতি ৩০ টাকা / রিজার্ভ ১৫০ টাকা) নিন।",
      cngFare: "৪৫০ – ৬০০ টাকা (রিজার্ভ)",
      cngSteps: "অলংকার মোড় থেকে ঢাকা-চট্টগ্রাম মহাসড়ক ধরে ফৌজদারহাট–কুমিরা হয়ে সরাসরি সীতাকুণ্ড চন্দ্রনাথ মন্দির বা ইকোপার্ক গেট।",
      cngTip: "মহাসড়কে লোকাল সিএনজির চেয়ে বাস অনেক দ্রুত ও নিরাপদ; সীতাকুণ্ড বাজারে নেমে লোকাল অটো নেওয়াই সবচেয়ে সাশ্রয়ী।",
      smartTitle: "চন্দ্রনাথ ও গুলিয়াখালী ডে-ট্যুর টিপস",
      smartSteps: "ভোর ৬:৩০–৭:০০ টায় এ কে খান থেকে রওনা দিলে রোদ বাড়ার আগেই চন্দ্রনাথ পাহাড় ট্র্যাকিং শেষ করে দুপুরে গুলিয়াখালী বিচ ঘুরে আসতে পারবেন।"
    },
    "lalkhan->airport": {
      distKm: 14.8,
      timeNormal: "২০–২৫ মিনিট (এক্সপ্রেসওয়ে)",
      busFare: "৩০ – ৪০ টাকা (নিচের রোডে)",
      busSteps: "টাইগারপাস বা লালখান বাজার থেকে <b>১০ নং</b> বা <b>৬ নং সিটি বাসে</b> সিমেন্ট ক্রসিং/পতেঙ্গা বিমানবন্দর মোড় পর্যন্ত গিয়ে শাটল অটো বা সিএনজিতে বিমানবন্দর টার্মিনালে যেতে পারেন।",
      busTip: "ভারী লাগেজ থাকলে বাসের পরিবর্তে রিজার্ভ সিএনজি বা উবার/পাঠাও কার নেওয়া সুবিধাজনক।",
      cngFare: "২৮০ – ৩৫০ টাকা (রিজার্ভ)",
      cngSteps: "লালখান বাজার/টাইগারপাস থেকে দেওয়ানহাট–আগ্রাবাদ–বন্দর–পতেঙ্গা রোড হয়ে সরাসরি শাহ আমানত আন্তর্জাতিক বিমানবন্দর টার্মিনাল।",
      cngTip: "ফ্লাইট ধরার তাড়া থাকলে চালককে আগে থেকেই বন্দর-কাস্টমস জ্যাম এড়িয়ে চলার কথা বলে নিন।",
      smartTitle: "ফ্লাইট যাত্রীদের জন্য এক্সপ্রেসওয়ে রুট",
      smartSteps: "লালখান বাজার র‍্যাম্প দিয়ে <b>এলিভেটেড এক্সপ্রেসওয়ে</b> ধরলে দেওয়ানহাট, আগ্রাবাদ ও ইপিজেডের কোনো সিগন্যাল ছাড়াই মাত্র ২০ মিনিটে পতেঙ্গা বিমানবন্দর সংযোগ সড়কে পৌঁছাতে পারবেন!"
    },
    "muradpur->foyslake": {
      distKm: 5.8,
      timeNormal: "১৫–২৫ মিনিট",
      busFare: "১৫ – ২৫ টাকা",
      busSteps: "মুরাদপুর বা ২ নং গেট থেকে <b>১০ নং</b> বা <b>৮ নং বাসে</b> জিইসি মোড় হয়ে জাকির হোসেন রোড (খুলশী) দিয়ে ফয়'স লেক গেট (পাহাড়তলী) নামুন। গেট থেকে রিকশায় (২০ টাকা) ফয়'স লেক প্রবেশদ্বার।",
      busTip: "ফয়'স লেকের পাশেই চট্টগ্রাম চিড়িয়াখানা অবস্থিত—একই যাত্রায় দুটি স্থানই ঘুরে দেখতে পারেন।",
      cngFare: "১২০ – ১৫০ টাকা (রিজার্ভ)",
      cngSteps: "মুরাদপুর–২ নং গেট–জিইসি–খুলশী জাকির হোসেন রোড হয়ে সরাসরি ফয়'স লেক অ্যামিউজমেন্ট ওয়ার্ল্ড ও চিড়িয়াখানা গেট।",
      cngTip: "শুক্রবার ও সরকারি ছুটির দিনে বিকেলে জাকির হোসেন রোডে ভিড় থাকে; সকাল ১০টার দিকে যাওয়া ভালো।",
      smartTitle: "ফয়'স লেক, সি ওয়ার্ল্ড ও চিড়িয়াখানা কম্বো",
      smartSteps: "২ নং গেট থেকে বায়েজিদ লিংক রোড বা খুলশী রোড—উভয় পথেই দ্রুত ফয়'স লেকে পৌঁছানো যায়।"
    },
    "notun_bridge->banshkhali": {
      distKm: 38.0,
      timeNormal: "১ ঘণ্টা ১৫ মিনিট",
      busFare: "৭০ – ১১০ টাকা",
      busSteps: "নতুন ব্রিজ (শাহ আমানত সেতু) বাস স্ট্যান্ড থেকে সরাসরি <b>বাঁশখালী স্পেশাল সার্ভিস / পিএবি (PAB) রোড বাসে</b> উঠে গুনাগরী বা বাঁশখালী ইকোপার্ক / বাহারছড়া মোড়ে নামুন।",
      busTip: "কক্সবাজার বা পেকুয়া-মগনামা ঘাটে যেতে চাইলেও নতুন ব্রিজ থেকে সরাসরি এসি/নন-এসি বাস পাওয়া যায়।",
      cngFare: "৫০০ – ৬৫০ টাকা (রিজার্ভ)",
      cngSteps: "নতুন ব্রিজ পার হয়ে মইজ্জারটেক–আনোয়ারা চাতরী চৌমুহনী–তৈলারদ্বীপ সেতু হয়ে বাঁশখালী।",
      cngTip: "নতুন ব্রিজ থেকে চাতরী চৌমুহনী পর্যন্ত শেয়ারিং সিএনজি (জনপ্রতি ৪০–৫০ টাকা) সারাদিন পাওয়া যায়।",
      smartTitle: "দক্ষিণ চট্টগ্রাম ও পিএবি রোড গাইড",
      smartSteps: "বাঁশখালী সমুদ্র সৈকত (বাহারছড়া) ও বাঁশখালী ইকোপার্ক ঘুরতে গেলে নতুন ব্রিজ থেকে সকাল ৭–৮টার ডাইরেক্ট বাস ধরলে সময় বাঁচবে।"
    }
  };

  function haversineKm(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)) * 1.32; // 1.32 road winding factor in CTG
  }

  function buildDynamicRoute(fromKey, toKey) {
    const fromNode = nodeMeta[fromKey] || nodeMeta.station;
    const toNode = nodeMeta[toKey] || nodeMeta.patenga;

    if (fromKey === toKey) {
      return {
        distKm: 0.5,
        timeNormal: "৫ মিনিট (হাঁটা পথ)",
        busFare: "প্রযোজ্য নয় (একই এলাকা)",
        busSteps: `আপনি ইতিমধ্যে <b>${fromNode.name}</b> এলাকাতেই আছেন। আশেপাশের গন্তব্যে রিকশা (২০–৩০ টাকা) বা হেঁটেই যেতে পারবেন।`,
        busTip: "অন্য কোনো গন্তব্যে যেতে চাইলে উপরের ড্রপডাউন থেকে ভিন্ন গন্তব্য নির্বাচন করুন।",
        cngFare: "৬০ – ৮০ টাকা (ন্যূনতম রিজার্ভ)",
        cngSteps: "স্বল্প দূরত্বে রিকশা ব্যবহার করাই সবচেয়ে সাশ্রয়ী ও সুবিধাজনক।",
        cngTip: "চট্টগ্রাম শহরে স্বল্প দূরত্বে প্যাডেল বা ব্যাটারি রিকশা সহজলভ্য।",
        smartTitle: "লোকাল এরিয়া নেভিগেশন",
        smartSteps: "কাছাকাছি ঐতিহাসিক স্থান বা রেস্তোরাঁ খুঁজতে উপরের 'খুঁজুন' বাটনটি ব্যবহার করুন।"
      };
    }

    const directKey = `${fromKey}->${toKey}`;
    const reverseKey = `${toKey}->${fromKey}`;
    if (curatedRoutes[directKey]) return curatedRoutes[directKey];

    // If reverse curated route exists, adapt it cleanly
    if (curatedRoutes[reverseKey]) {
      const rev = curatedRoutes[reverseKey];
      return {
        distKm: rev.distKm,
        timeNormal: rev.timeNormal,
        busFare: rev.busFare,
        busSteps: `<b>${fromNode.name}</b> থেকে <b>${toNode.name}</b> যাওয়ার জন্য ফিরতি রুটের একই বাস/গণপরিবহন ব্যবহার করুন: ${rev.busSteps}`,
        busTip: rev.busTip,
        cngFare: rev.cngFare,
        cngSteps: `${fromNode.name} থেকে সরাসরি রিজার্ভ সিএনজি নিলে ${toNode.name} পর্যন্ত নির্ধারিত রুটে যাওয়া যাবে।`,
        cngTip: rev.cngTip,
        smartTitle: rev.smartTitle,
        smartSteps: rev.smartSteps
      };
    }

    // Smart algorithmic route synthesis for any pair of Chattogram nodes
    const rawDist = Math.max(0.8, haversineKm(fromNode.lat, fromNode.lng, toNode.lat, toNode.lng));
    const distKm = Math.round(rawDist * 10) / 10;
    const minTime = Math.max(6, Math.round(distKm * 2.4));
    const maxTime = Math.round(minTime * 1.4);

    const minBus = distKm < 2.0 ? 20 : Math.max(10, Math.round((distKm * 2.45) / 5) * 5);
    const maxBus = distKm < 2.0 ? 40 : (minBus + 15);
    const minCng = Math.max(70, Math.round((50 + distKm * 15) / 10) * 10);
    const maxCng = Math.round((minCng * 1.25) / 10) * 10;

    // Determine best transit instruction based on destination zone
    let busGuide = "";
    let smartGuide = "";
    if (distKm < 2.0) {
      busGuide = `<b>${fromNode.name}</b> ও <b>${toNode.name}</b> খুবই কাছাকাছি অবস্থিত (~${distKm} কিমি)। সহজেই <b>রিকশায় (২০–৪০ টাকা)</b> অথবা ১০–১৫ মিনিট হেঁটেই পৌঁছাতে পারবেন।`;
      smartGuide = "স্বল্প দূরত্বে শহরের অভ্যন্তরীণ সড়কে রিকশা বা পায়ে হাঁটা সবচেয়ে দ্রুত ও সাশ্রয়ী।";
    } else if (toKey === "mirsarai" || toKey === "sitakunda" || toKey === "dc_park") {
      busGuide = `প্রথমে <b>${fromNode.name}</b> থেকে সিটি বাস বা টেম্পুতে <b>অলংকার / এ কে খান মোড়</b> আসুন। সেখান থেকে ঢাকা-চট্টগ্রাম মহাসড়কের লোকাল বাস বা চয়েস/উত্তরা বাসে সরাসরি <b>${toNode.name}</b> নামুন।`;
      smartGuide = "ঢাকা-চট্টগ্রাম মহাসড়কে যাওয়ার জন্য অলংকার বা এ কে খান মোড়ই প্রধান বাস হাব। পোর্ট কানেক্টিং রোড বা জাকির হোসেন রোড হয়ে এ কে খান গেলে জ্যাম কম পাবেন।";
    } else if (toKey === "cu") {
      busGuide = `<b>শাটল ট্রেন:</b> নিকটস্থ বটতলী বা ষোলশহর রেলস্টেশন থেকে চবি শাটল ট্রেনে সরাসরি ক্যাম্পাস।<br><b>সড়কপথ:</b> <b>${fromNode.name}</b> থেকে মুরাদপুর/অক্সিজেন হয়ে ৩ নং বাস বা হাটহাজারী দ্রুতযান বাসে চবি ১ নং গেট।`;
      smartGuide = "চট্টগ্রাম বিশ্ববিদ্যালয়ে যাওয়ার সবচেয়ে জ্যামমুক্ত মাধ্যম হলো ষোলশহর বা বটতলী থেকে শাটল ট্রেন।";
    } else if (toKey === "cuet") {
      busGuide = `প্রথমে <b>${fromNode.name}</b> থেকে বহদ্দারহাট বা কাপ্তাই রাস্তার মাথায় আসুন। সেখান থেকে কাপ্তাইগামী বিরতিহীন বাস বা লোকাল সিএনজিতে সরাসরি <b>চুয়েট (CUET) গেট</b>।`;
      smartGuide = "কাপ্তাই রাস্তার মাথা থেকে চুয়েট পর্যন্ত রাস্তা প্রশস্ত; তবে বিকেলে মদুনাঘাট ব্রিজ এলাকায় হালকা ভিড় থাকতে পারে।";
    } else if (toKey === "patiya") {
      busGuide = `<b>${fromNode.name}</b> থেকে প্রথমে <b>নতুন ব্রিজ (শাহ আমানত সেতু)</b> অথবা বহদ্দারহাট বাস টার্মিনালে আসুন। সেখান থেকে পটিয়া–দোহাজারী বা কক্সবাজারগামী মিনিবাসে ৩০–৪০ মিনিটে সরাসরি পটিয়া সদর।`;
      smartGuide = "নতুন ব্রিজ থেকে পটিয়ার উদ্দেশ্যে মিনিবাস ও শেয়ারিং গাড়ি সারাদিন নিয়মিত ছাড়ে।";
    } else if (toKey === "boalkhali") {
      busGuide = `<b>${fromNode.name}</b> থেকে বহদ্দারহাট হয়ে <b>কাপ্তাই রাস্তার মাথা / কালুরঘাট সেতু</b> আসুন। কালুরঘাট সেতু পার হয়ে সিএনজি বা লোকাল গাড়িতে সরাসরি বোয়ালখালী সদর।`;
      smartGuide = "সকাল বা বিকেলে কালুরঘাট সেতুর মুখে গাড়ির সারি থাকতে পারে; বিকল্প হিসেবে নতুন ব্রিজ–পটিয়া ক্রসিং হয়েও যাওয়া যায়।";
    } else if (toKey === "banshkhali" || toKey === "parki") {
      busGuide = `<b>${fromNode.name}</b> থেকে বাস বা টেম্পুতে <b>নতুন ব্রিজ (শাহ আমানত সেতু)</b> অথবা পতেঙ্গা টানেল মুখে যান। নতুন ব্রিজ থেকে আনোয়ারা/বাঁশখালী রুটের বাস ও সিএনজি সারাদিন পাওয়া যায়।`;
      smartGuide = "প্রাইভেট কার বা মাইক্রোবাস থাকলে পতেঙ্গা হয়ে কর্ণফুলী টানেল রুট ব্যবহার করলে আনোয়ারা ও পারকি বিচে সবচেয়ে দ্রুত পৌঁছানো যায়।";
    } else if (toKey === "patenga" || toKey === "airport" || toKey === "epz") {
      busGuide = `<b>${fromNode.name}</b> থেকে নিউ মার্কেট / টাইগারপাস / আগ্রাবাদ হয়ে চলাচলকারী <b>৬ নং</b> বা <b>১০ নং সিটি বাসে</b> সরাসরি <b>${toNode.name}</b> এলাকায় নামুন।`;
      smartGuide = "লালখান বাজার বা টাইগারপাস থেকে শহীদ ওয়াসিম আকরাম এলিভেটেড এক্সপ্রেসওয়ে ব্যবহার করলে আগ্রাবাদ ও বন্দর ট্রাফিক এড়িয়ে ২০ মিনিটে পতেঙ্গা–ইপিজেড পৌঁছানো যায়।";
    } else if (["khatunganj", "andarkilla", "madarbari", "patharghata", "newmarket"].includes(toKey)) {
      busGuide = `<b>${fromNode.name}</b> থেকে ১, ৪, ৬ বা ১০ নং সিটি বাস কিংবা টেম্পুতে <b>নিউ মার্কেট / কোতোয়ালী / লালদিঘি মোড়ে</b> আসুন। সেখান থেকে রিকশায় (২০–৩০ টাকা) বা ৫–৭ মিনিট হেঁটেই <b>${toNode.name}</b> এলাকায় পৌঁছাবেন।`;
      smartGuide = "পুরাতন শহর (আন্দরকিল্লা–টেরিবাজার–খাতুনগঞ্জ–পাথরঘাটা) এলাকায় সরু সড়ক ও পাইকারি বাজারের ভিড় থাকায় লালদিঘি বা নিউ মার্কেট পর্যন্ত বাসে এসে বাকিটা রিকশায় যাওয়াই সবচেয়ে দ্রুত ও সাশ্রয়ী।";
    } else {
      busGuide = `<b>${fromNode.name}</b> থেকে প্রধান সংযোগ মোড় (জিইসি / মুরাদপুর / নিউ মার্কেট / আগ্রাবাদ) হয়ে চলাচলকারী সিটি বাস (১, ৩, ৪, ৬, ৮ বা ১০ নং রুট) অথবা টেম্পু/রাইডার যোগে সরাসরি <b>${toNode.name}</b> এলাকায় নামুন।`;
      smartGuide = "পিক আওয়ারে (সকাল ৯–১০টা ও বিকেল ৫–৭টা) মুরাদপুর–লালখান বাজার রুটে নিচের রাস্তার বদলে আখতারুজ্জামান ফ্লাইওভার ব্যবহার করলে ১৫–২০ মিনিট সময় বাঁচে।";
    }

    return {
      distKm,
      timeNormal: `${minTime}–${maxTime} মিনিট`,
      busFare: `${minBus} – ${maxBus} টাকা`,
      busSteps: busGuide,
      busTip: "লোকাল বাসে ওঠার আগে হেল্পারকে আপনার গন্তব্যের মোড়ের নাম বলে ভাড়া নিশ্চিত করে নিন।",
      cngFare: `${minCng} – ${maxCng} টাকা (রিজার্ভ)`,
      cngSteps: `<b>${fromNode.name}</b> থেকে সরাসরি রিজার্ভ সিএনজি অটোরিকশা বা রাইড শেয়ারিং (Uber / Pathao) নিলে <b>${toNode.name}</b> পর্যন্ত আনুমানিক দূরত্ব ${distKm} কিমি।`,
      cngTip: "রিজার্ভ সিএনজিতে ওঠার আগে এই ন্যায্য ভাড়ার রেঞ্জ অনুযায়ী দরদাম করে নিন অথবা অ্যাপে রাইড রিকোয়েস্ট দিন।",
      smartTitle: "স্মার্ট ট্রাফিক ও বিকল্প রুট পরামর্শ",
      smartSteps: smartGuide
    };
  }

  let lastRenderedSummaryText = "";

  window.calculateCommuteRoute = function() {
    const fromSelect = document.getElementById('routeFromSelect');
    const toSelect = document.getElementById('routeToSelect');
    const box = document.getElementById('commuteResultBox');
    if (!fromSelect || !toSelect || !box) return;

    const fromKey = fromSelect.value;
    const toKey = toSelect.value;
    const fromName = nodeMeta[fromKey]?.name || fromKey;
    const toName = nodeMeta[toKey]?.name || toKey;
    const route = buildDynamicRoute(fromKey, toKey);

    const isFloodAlert = rainSimActive || (liveRainMm !== null && liveRainMm >= 5);
    const floodWarningHtml = isFloodAlert ? `
      <div style="margin-bottom:14px; padding:10px 14px; border-radius:8px; background:rgba(217,56,58,0.12); border:1px solid var(--emergency-red); color:var(--text-main); font-size:.86rem;">
        <b>${rainSimActive ? '[ডেমো মহড়া মোড] ' : ''}ভারী বৃষ্টি / জলাবদ্ধতা সতর্কতা:</b> নিচু সড়কে (মুরাদপুর, বহদ্দারহাট, চকবাজার ও আগ্রাবাদ এক্সেস রোড) পানি জমার ঝুঁকি থাকতে পারে। যাতায়াতে <b>আখতারুজ্জামান ফ্লাইওভার</b> অথবা <b>এলিভেটেড এক্সপ্রেসওয়ে</b> বিবেচনা করুন।
      </div>
    ` : '';

    lastRenderedSummaryText = `চট্টগ্রাম রুট ও ন্যায্য ভাড়া গাইড (CTG PORTAL)\nযাত্রা: ${fromName} ➔ ${toName}\nদূরত্ব: ~${route.distKm} কিমি | সময়: ${route.timeNormal}\nলোকাল বাস/টেম্পু ভাড়া: ${route.busFare}\nরিজার্ভ সিএনজি ন্যায্য ভাড়া: ${route.cngFare}\nবিস্তারিত: https://ctgportal.gtouchbd.com/#route-planner`;

    box.innerHTML = `
      ${floodWarningHtml}
      <div class="commute-route-banner">
        <div>
          <div style="font-family:var(--mono); font-size:.72rem; color:var(--karnaphuli-teal); text-transform:uppercase; letter-spacing:1px;">নির্বাচিত রুট নির্দেশিকা</div>
          <div class="commute-route-title"><b>${escapeHTML(fromName)}</b> <span style="color:var(--cargo-rust); margin:0 6px;">➔</span> <b>${escapeHTML(toName)}</b></div>
        </div>
        <div class="commute-meta-badges">
          <span class="c-meta-badge">আনুমানিক দূরত্ব: ${route.distKm} কিমি</span>
          <span class="c-meta-badge">সময়: ${route.timeNormal}</span>
        </div>
      </div>

      <div class="commute-cards-grid">
        <!-- Card 1: Public Bus / Tempo / Train -->
        <div class="commute-mode-card highlight">
          <div>
            <div class="c-mode-head">
              <div class="c-mode-title">লোকাল বাস / টেম্পু / ট্রেন</div>
              <span class="c-fare-tag">৳ ${route.busFare}</span>
            </div>
            <div class="c-mode-steps">${route.busSteps}</div>
          </div>
          <div class="c-mode-tip"><b>যাত্রী টিপস:</b> ${route.busTip}</div>
        </div>

        <!-- Card 2: Fair CNG / Auto / Ride Share -->
        <div class="commute-mode-card cng">
          <div>
            <div class="c-mode-head">
              <div class="c-mode-title">সিএনজি অটোরিকশা (ন্যায্য ভাড়া)</div>
              <span class="c-fare-tag rust">৳ ${route.cngFare}</span>
            </div>
            <div class="c-mode-steps">${route.cngSteps}</div>
          </div>
          <div class="c-mode-tip"><b>ভাড়া যাচাই:</b> ${route.cngTip}</div>
        </div>

        <!-- Card 3: Smart Shortcut / Expressway / Tide Advice -->
        <div class="commute-mode-card smart">
          <div>
            <div class="c-mode-head">
              <div class="c-mode-title">${route.smartTitle}</div>
              <span class="c-fare-tag">স্মার্ট রুট</span>
            </div>
            <div class="c-mode-steps">${route.smartSteps}</div>
          </div>
          <div class="c-mode-tip"><b>জলাবদ্ধতা স্ট্যাটাস:</b> ${isFloodAlert ? 'ফ্লাইওভার ও এলিভেটেড রুট অগ্রাধিকার দিন।' : 'সকল নিচু সড়ক ও আন্ডারপাস বর্তমানে স্বাভাবিক আছে।'}</div>
        </div>
      </div>

      <div class="commute-actions-bar">
        <div style="font-size:.82rem; color:var(--text-soft);">
          ✓ বিআরটিএ ও চট্টগ্রাম স্থানীয় পরিবহন ভাড়ার সর্বশেষ হার অনুযায়ী প্রাক্কলিত।
        </div>
        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          <button type="button" class="commute-share-btn" data-action="shareCommuteRoute">রুট ও ভাড়া কপি / শেয়ার করুন</button>
          <button type="button" class="btn-copy" data-action="openFeedback" data-feedback-target="রুট ও ভাড়া ক্যালকুলেটর: ${escapeHTML(fromName)} থেকে ${escapeHTML(toName)}">ভাড়া সংশোধন দিন</button>
        </div>
      </div>
    `;
    if (window.ctgI18n) window.ctgI18n.refresh();
  };

  window.setCommuteRoute = function(fromKey, toKey, btnEl) {
    const fromSelect = document.getElementById('routeFromSelect');
    const toSelect = document.getElementById('routeToSelect');
    if (!fromSelect || !toSelect) return;

    fromSelect.value = fromKey;
    toSelect.value = toKey;

    document.querySelectorAll('.commute-preset-pill').forEach(b => b.classList.remove('active'));
    if (btnEl) btnEl.classList.add('active');

    calculateCommuteRoute();
  };

  window.swapCommuteLocations = function() {
    const fromSelect = document.getElementById('routeFromSelect');
    const toSelect = document.getElementById('routeToSelect');
    if (!fromSelect || !toSelect) return;

    const fromVal = fromSelect.value;
    const toVal = toSelect.value;

    // Check if options exist in the opposite select before swapping
    const canSetFrom = Array.from(fromSelect.options).some(o => o.value === toVal);
    const canSetTo = Array.from(toSelect.options).some(o => o.value === fromVal);

    if (canSetFrom && canSetTo) {
      fromSelect.value = toVal;
      toSelect.value = fromVal;
      document.querySelectorAll('.commute-preset-pill').forEach(b => b.classList.remove('active'));
      calculateCommuteRoute();
      showToast('⇄ যাত্রা শুরুর স্থান ও গন্তব্য অদলবদল করা হয়েছে!');
    } else {
      showToast('এই গন্তব্যটি শুধুমাত্র গন্তব্য তালিকায় রয়েছে; অনুগ্রহ করে নিকটস্থ মোড় নির্বাচন করুন।');
    }
  };

  window.shareCommuteRoute = function() {
    if (!lastRenderedSummaryText) return;
    if (navigator.share) {
      navigator.share({
        title: 'চট্টগ্রাম রুট ও ন্যায্য ভাড়া গাইড',
        text: lastRenderedSummaryText,
        url: window.location.href.split('#')[0] + '#route-planner'
      }).catch(() => {});
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(lastRenderedSummaryText).then(() => {
        showToast('রুট ও ন্যায্য ভাড়ার সম্পূর্ণ তথ্য কপি হয়েছে! এখন যেকোনো মেসেজে পেস্ট করতে পারেন।');
      });
    } else {
      showToast('রুটের তথ্য শেয়ারের জন্য প্রস্তুত!');
    }
  };

  // Map modal place IDs to Route Planner destination keys
  const placeToRouteNodeMap = {
    patenga: 'patenga',
    butterfly_park: 'patenga',
    karnaphuli_naval: 'patenga',
    naval_road: 'patenga',
    parkibeach: 'parki',
    tunnel: 'parki',
    foyslake: 'foyslake',
    ctg_zoo: 'foyslake',
    chandranath: 'sitakunda',
    sitakunda_ecopark: 'sitakunda',
    guliakhali: 'sitakunda',
    sahasradhara: 'sitakunda',
    suptadhara: 'sitakunda',
    jhorjhori: 'sitakunda',
    khoiyachora: 'mirsarai',
    napittachora: 'mirsarai',
    mohamaya_lake: 'mirsarai',
    crb: 'crb',
    batali: 'crb',
    war_cemetery: 'crb',
    tigerpass_hill: 'crb',
    cu: 'cu',
    cuet: 'cuet',
    banshkhali_beach: 'banshkhali',
    banshkhali_ecopark: 'banshkhali',
    dc_park: 'dc_park',
    bhatiari: 'dc_park',
    agrabad: 'agrabad',
    ethnological_museum: 'agrabad',
    andarkilla: 'newmarket',
    courtbuilding: 'newmarket',
    old_railway_building: 'station'
  };

  window.jumpToRouteForPlace = function(placeId) {
    closePlace();
    const targetNode = placeToRouteNodeMap[placeId] || 'patenga';
    const toSelect = document.getElementById('routeToSelect');
    if (toSelect) {
      toSelect.value = targetNode;
      document.querySelectorAll('.commute-preset-pill').forEach(b => b.classList.remove('active'));
      calculateCommuteRoute();
    }
    const section = document.getElementById('route-planner');
    if (section) {
      setTimeout(() => {
        section.scrollIntoView({ behavior: 'smooth' });
        showToast('নির্বাচিত স্থানের রুট ও ন্যায্য ভাড়া নিচে প্রদর্শিত হচ্ছে!');
      }, 150);
    }
  };

  // ---------- Karnaphuli Tide & Waterlogging Radar ----------
  function renderTideAndWaterloggingRadar() {
    const radarBox = document.getElementById('tideRadarBox');
    const dot = document.getElementById('tideLiveDot');
    const headline = document.getElementById('tideHeadline');
    const subline = document.getElementById('tideSubline');
    const zonesStrip = document.getElementById('waterlogZonesStrip');
    const simBtn = document.getElementById('tideSimBtn');
    const weatherPill = document.getElementById('ctgWeatherPill');

    if (!radarBox || !headline || !zonesStrip) return;

    // Use Asia/Dhaka clock specifically so visitors in any timezone get Bangladesh local hour
    let hoursFloat = 12;
    try {
      const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Dhaka', hour: 'numeric', minute: 'numeric', hour12: false
      }).formatToParts(new Date());
      const hh = Number(parts.find(p => p.type === 'hour')?.value || 12) % 24;
      const mm = Number(parts.find(p => p.type === 'minute')?.value || 0);
      hoursFloat = hh + mm / 60;
    } catch (_) {
      const now = new Date();
      hoursFloat = now.getUTCHours() + 6 + now.getUTCMinutes() / 60;
    }
    const tidalPhase = Math.sin(((hoursFloat - 3.5) / 12.42) * 2 * Math.PI);
    const isHighTideWindow = tidalPhase > 0.35;

    const realRainAlert = weatherLoaded && liveRainMm !== null && liveRainMm >= 5;
    const isAlert = rainSimActive || realRainAlert;

    if (weatherPill) {
      if (rainSimActive) {
        weatherPill.textContent = `ডেমো মহড়া: ৪২ মিমি/ঘণ্টা বর্ষণ${liveTempC !== null ? ' · ' + liveTempC + '°C' : ''}`;
      } else if (weatherLoaded && liveTempC !== null) {
        const rainText = (liveRainMm && liveRainMm > 0) ? `${liveRainMm} মিমি বৃষ্টি` : 'বৃষ্টিপাত রেকর্ড নেই';
        weatherPill.textContent = `চট্টগ্রাম: ${liveTempC}°C · ${rainText}`;
      } else {
        weatherPill.textContent = 'চট্টগ্রাম: লাইভ আবহাওয়া পাওয়া যায়নি';
      }
    }

    if (simBtn) {
      simBtn.classList.toggle('active', rainSimActive);
      simBtn.textContent = rainSimActive
        ? '✓ ডেমো মহড়া বন্ধ করুন'
        : '🌧️ ডেমো: জলাবদ্ধতা মহড়া';
    }

    if (rainSimActive) {
      radarBox.classList.add('alert-mode');
      dot.className = 'tide-live-dot danger';
      headline.innerHTML = `<span style="background:var(--emergency-red); color:#fff; padding:1px 7px; border-radius:4px; font-size:.75rem; margin-right:6px;">ডেমো / মহড়া মোড</span> ভারী বর্ষণ ও জোয়ারে সম্ভাব্য জলাবদ্ধতা ঝুঁকি (নমুনা দৃশ্য)`;
      subline.innerHTML = `এটি কেবল <b>মহড়া (Demo)</b> — আসল আবহাওয়া সতর্কতা নয়। নিচু এলাকায় জলজট দেখা দিলে ফ্লাইওভার ও এলিভেটেড এক্সপ্রেসওয়ে বিকল্প হিসেবে সহায়ক।`;
    } else if (realRainAlert) {
      radarBox.classList.add('alert-mode');
      dot.className = 'tide-live-dot danger';
      headline.innerHTML = `<b>বৃষ্টিপাত সতর্কতা (Open-Meteo):</b> বর্তমানে ${liveRainMm} মিমি বৃষ্টিপাত রেকর্ড হয়েছে — নিচু সড়কে পানি জমতে পারে`;
      subline.innerHTML = `ভারী বৃষ্টির সাথে গাণিতিক জোয়ার থাকলে চাক্তাই, মুরাদপুর বা আগ্রাবাদ নিচু এলাকায় জলাবদ্ধতা হতে পারে। রওনার আগে স্থানীয় রাস্তার অবস্থা যাচাই করুন।`;
    } else if (isHighTideWindow) {
      radarBox.classList.remove('alert-mode');
      dot.className = 'tide-live-dot warn';
      headline.innerHTML = `<b>গাণিতিক জোয়ার-ভাটার আনুমানিক হিসাব (কর্ণফুলী):</b> সম্ভাব্য জোয়ারের সময় (ঢাকা সময়)`;
      subline.innerHTML = `সতর্কতা: এটি ঘড়ির সময়ভিত্তিক <b>আনুমানিক গাণিতিক হিসাব</b>, অফিশিয়াল বন্দর/BIWTA লাইভ জোয়ার চার্ট বা সড়ক সেন্সর নয়। প্রকৃত রাস্তা পরিস্থিতি যাচাই করে রওনা দিন।`;
    } else {
      radarBox.classList.remove('alert-mode');
      dot.className = 'tide-live-dot';
      headline.innerHTML = `<b>গাণিতিক জোয়ার-ভাটার আনুমানিক হিসাব (কর্ণফুলী):</b> সম্ভাব্য ভাটার সময় (ঢাকা সময়)`;
      subline.innerHTML = `সতর্কতা: এটি অফিশিয়াল বন্দর/BIWTA লাইভ সেন্সর বা ট্র্যাফিক রিপোর্ট নয় — কেবল সাধারণ আনুমানিক ধারণা। ভারী বৃষ্টি হলে স্থানীয়ভাবে জলজট হতে পারে।`;
    }

    const zones = isAlert ? [
      { name: "মুরাদপুর – বহদ্দারহাট", badge: "জলজট প্রবণ এলাকা", cls: "danger", note: "ফ্লাইওভার বিকল্প ধরুন" },
      { name: "চকবাজার – কাপাসগোলা", badge: "জলজট প্রবণ এলাকা", cls: "danger", note: "বিকল্প: কাজীর দেউড়ি রুট" },
      { name: "আগ্রাবাদ সিডিএ / এক্সেস রোড", badge: "নিচু এলাকা", cls: "warn", note: "বৃষ্টির সময় সতর্ক থাকুন" },
      { name: "প্রবর্তক – ২ নং গেট", badge: "নিচু এলাকা", cls: "warn", note: "ফ্লাইওভার নিচ এড়িয়ে চলুন" },
      { name: "এলিভেটেড এক্সপ্রেসওয়ে", badge: "উড়াল সড়ক", cls: "", note: "লালখান বাজার ➔ পতেঙ্গা" },
      { name: "আখতারুজ্জামান ফ্লাইওভার", badge: "উড়াল সড়ক", cls: "", note: "বহদ্দারহাট ➔ লালখান বাজার" }
    ] : [
      { name: "মুরাদপুর – বহদ্দারহাট", badge: "জলজট প্রবণ স্পট", cls: "", note: "ভারী বৃষ্টিতে জমে" },
      { name: "চকবাজার – কাপাসগোলা", badge: "জলজট প্রবণ স্পট", cls: "", note: "বৃষ্টি হলে সতর্ক থাকুন" },
      { name: "আগ্রাবাদ সিডিএ / এক্সেস রোড", badge: "জলজট প্রবণ স্পট", cls: "", note: "ভরা জোয়ারে সতর্কতা" },
      { name: "প্রবর্তক – ২ নং গেট – জিইসি", badge: "প্রধান সংযোগ মোড়", cls: "", note: "অফিস সময়ে যানজট হতে পারে" },
      { name: "এলিভেটেড এক্সপ্রেসওয়ে", badge: "উড়াল করিডোর", cls: "", note: "বিমানবন্দর ও পতেঙ্গা রুট" },
      { name: "কর্ণফুলী টানেল রুট", badge: "টানেল করিডোর", cls: "", note: "গাড়ি ও বাস অনুমোদিত" }
    ];

    zonesStrip.innerHTML = zones.map(z => `
      <div class="w-zone-chip">
        <div class="w-zone-name">
          <span>${z.name}</span>
        </div>
        <div class="w-zone-status ${z.cls}">${z.badge} · ${z.note}</div>
      </div>
    `).join('');
    if (window.ctgI18n) window.ctgI18n.refresh();
  }

  window.toggleRainSimulation = function() {
    rainSimActive = !rainSimActive;
    renderTideAndWaterloggingRadar();
    calculateCommuteRoute();
    if (rainSimActive) {
      showToast('🌧️ [ডেমো মহড়া] জলাবদ্ধতা সিমুলেশন চালু হয়েছে');
    } else {
      showToast('✓ ডেমো মহড়া বন্ধ হয়েছে');
    }
  };

  // Fetch live Chattogram weather from Open-Meteo (free, no API key required, graceful fallback)
  function fetchLiveChattogramWeather() {
    // 1st: edge-cached proxy (Cloudflare Pages Function, functions/api/weather.js) so thousands of
    //      visitors share one upstream call every 10 minutes.
    // 2nd: direct Open-Meteo call as fallback (local file preview / other hosts).
    const directUrl = 'https://api.open-meteo.com/v1/forecast?latitude=22.3569&longitude=91.7832&current=temperature_2m,rain&timezone=auto';
    const viaProxy = location.protocol.startsWith('http')
      ? fetch('/api/weather').then(res => {
          if (!res.ok || !(res.headers.get('content-type') || '').includes('json')) throw new Error('proxy unavailable');
          return res;
        })
      : Promise.reject(new Error('no proxy on file://'));
    viaProxy
      .catch(() => fetch(directUrl))
      .then(res => res.ok ? res.json() : null)
      .then(data => {
        if (data && data.current) {
          if (typeof data.current.temperature_2m === 'number') {
            liveTempC = Math.round(data.current.temperature_2m);
            weatherLoaded = true;
          }
          if (typeof data.current.rain === 'number') {
            liveRainMm = data.current.rain;
            weatherLoaded = true;
          }
          renderTideAndWaterloggingRadar();
          calculateCommuteRoute();
        }
      })
      .catch(() => {
        // Offline / fallback works seamlessly
      });
  }

  renderTideAndWaterloggingRadar();
  calculateCommuteRoute();
  fetchLiveChattogramWeather();

  // =========================================================================
  // চাটগাঁইয়া স্মার্ট গাইড চ্যাটবট (NLU Question Answering & Auto-Navigator)
  // =========================================================================
  const chatWindow = document.getElementById('ctgChatWindow');
  const chatMessages = document.getElementById('ctgChatMessages');
  const chatInput = document.getElementById('ctgChatInput');
  let chatInitialized = false;

  function appendChatMessage(html, sender = 'bot') {
    if (!chatMessages) return;
    const div = document.createElement('div');
    div.className = `chat-msg ${sender}`;
    div.innerHTML = html;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  window.navigateFromBot = function(type, target, extra = '') {
    if (type === 'modal' && target) {
      openPlace(target);
      return;
    }
    if (type === 'route' && target) {
      const parts = target.split('->');
      const fromSelect = document.getElementById('routeFromSelect');
      const toSelect = document.getElementById('routeToSelect');
      const pickSelectVal = (sel, k) => {
        if (!sel) return;
        const hasOpt = Array.from(sel.options).some(o => o.value === k);
        if (hasOpt) { sel.value = k; return; }
        const hub = nodeMeta[k]?.hub;
        if (hub && Array.from(sel.options).some(o => o.value === hub)) sel.value = hub;
      };
      if (fromSelect && toSelect) {
        if (parts.length === 2) {
          pickSelectVal(fromSelect, parts[0]);
          pickSelectVal(toSelect, parts[1]);
        } else {
          pickSelectVal(toSelect, target);
        }
        calculateCommuteRoute();
      }
      scrollToSectionWithHighlight('#route-planner');
      return;
    }
    if (type === 'blood' && extra) {
      const pill = document.querySelector(`.blood-pill[data-bgrp="${extra}"]`);
      if (pill) pill.click();
      scrollToSectionWithHighlight('#blood-directory');
      return;
    }
    if (type === 'link' && target) {
      window.location.href = target;
      return;
    }
    if (type === 'scroll' && target) {
      scrollToSectionWithHighlight(target);
    }
  };

  function scrollToSectionWithHighlight(selector) {
    const el = document.querySelector(selector);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    el.classList.remove('chatbot-section-highlight');
    void el.offsetWidth;
    el.classList.add('chatbot-section-highlight');
    // On mobile, minimize chat window so user can clearly see the navigated section
    if (window.innerWidth <= 640 && chatWindow) {
      chatWindow.classList.remove('open');
      chatWindow.setAttribute('aria-hidden', 'true');
    }
  }

  let kbLoadPromise = null;
  function ensureChatbotKbLoaded() {
    if (window.ctgBotKB) return Promise.resolve(window.ctgBotKB);
    if (kbLoadPromise) return kbLoadPromise;
    kbLoadPromise = new Promise((resolve) => {
      const load = (src) => new Promise((done) => {
        const s = document.createElement('script');
        s.src = src;
        s.onload = () => done(true);
        s.onerror = () => done(false);
        document.head.appendChild(s);
      });
      // Synced site data first (generated), then the KB engine that merges it.
      load('js/chatbot-data.js?v=4.7.0')
        .then(() => load('js/chatbot-kb.js?v=4.7.0'))
        .then(() => resolve(window.ctgBotKB || null));
    });
    return kbLoadPromise;
  }

  let engageLoadPromise = null;
  function ensureEngageLoaded() {
    if (engageLoadPromise) return engageLoadPromise;
    engageLoadPromise = new Promise((resolve) => {
      const s = document.createElement('script');
      s.src = 'js/engage.js?v=4.6.1';
      s.onload = () => resolve(true);
      s.onerror = () => resolve(false);
      document.head.appendChild(s);
    });
    return engageLoadPromise;
  }

  // Idle / Viewport Lazy-Load for Chatbot KB & Engagement Modules (~154KB saved on initial parse)
  (function setupModuleLazyLoading() {
    const u = new URLSearchParams(window.location.search);
    if (u.get('view') || u.get('c') || /passport|quiz|event/i.test(window.location.hash)) {
      ensureEngageLoaded();
    } else if ('IntersectionObserver' in window) {
      const engageTargets = ['#ctg-passport', '#ctg-quiz', '#event']
        .map(id => document.querySelector(id))
        .filter(Boolean);
      if (engageTargets.length) {
        const obs = new IntersectionObserver((entries) => {
          if (entries.some(en => en.isIntersecting)) {
            obs.disconnect();
            ensureEngageLoaded();
          }
        }, { rootMargin: '400px 0px' });
        engageTargets.forEach(t => obs.observe(t));
      }
    }
    const loadOnIdle = () => {
      ensureChatbotKbLoaded();
      ensureEngageLoaded();
    };
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(loadOnIdle, { timeout: 3500 });
    } else {
      setTimeout(loadOnIdle, 2500);
    }
  })();

  window.toggleCtgChatbot = function(forceState) {
    if (!chatWindow) return;
    const isOpen = typeof forceState === 'boolean' ? forceState : !chatWindow.classList.contains('open');
    chatWindow.classList.toggle('open', isOpen);
    chatWindow.setAttribute('aria-hidden', isOpen ? 'false' : 'true');

    if (isOpen) {
      ensureChatbotKbLoaded();
      if (!chatInitialized) {
        chatInitialized = true;
        appendChatMessage(`
          <div>আসসালামু আলাইকুম / নমস্কার! <b>চাটগাঁইয়া স্মার্ট গাইডে</b> স্বাগতম!</div>
          <div style="margin-top:6px;">চট্টগ্রামের <b>পর্যটন, বাস/সিএনজি ভাড়া, সেরা মেজবান, হাসপাতাল, ব্লাড ব্যাংক, হোটেল বা ১৬টি উপজেলার</b> যেকোনো বিষয়ে প্রশ্ন করুন—আমি উত্তর দেওয়ার পাশাপাশি আপনাকে পেজের সেই অংশে নিয়ে যাবো!</div>
        `, 'bot');
      }
      setTimeout(() => chatInput?.focus(), 100);
    }
  };

  const ctgChatHistory = [];
  let pendingRouteDest = null;
  const OUT_OF_CITY_OR_FIXED_HUB = new Set([
    'sitakunda', 'mirsarai', 'cu', 'cuet', 'banshkhali', 'patiya', 'boalkhali', 'parki', 'dc_park', 'foyslake'
  ]);
  function pushChatHistory(role, text) {
    const clean = String(text || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 550);
    if (!clean) return;
    ctgChatHistory.push({ role, text: clean });
    if (ctgChatHistory.length > 6) ctgChatHistory.splice(0, ctgChatHistory.length - 6);
  }

  function renderFollowUps(followUps) {
    if (!Array.isArray(followUps) || followUps.length === 0) return '';
    const chips = followUps.map(f =>
      `<button type="button" class="chat-q-chip" data-action="askCtgBot" data-bot-query="${escapeHTML(f)}">${escapeHTML(f)}</button>`
    ).join('');
    return `<div class="chat-followup-row">${chips}</div>`;
  }

  window.askCtgBot = function(questionText) {
    if (!chatWindow.classList.contains('open')) {
      toggleCtgChatbot(true);
    }
    const qStr = String(questionText || '').trim();
    if (!qStr) return;
    appendChatMessage(escapeHTML(qStr), 'user');
    if (typeof askCtgBotHybrid === 'function') {
      askCtgBotHybrid(qStr);
      return;
    }
    setTimeout(() => {
      const response = generateCtgBotResponse(qStr);
      appendChatMessage(response.html, 'bot');
      pushChatHistory('user', qStr);
      pushChatHistory('model', response.html);
    }, 220);
  };

  window.handleCtgChatSubmit = function(e) {
    e.preventDefault();
    if (!chatInput) return;
    const q = chatInput.value.trim();
    if (!q) return;
    chatInput.value = '';
    askCtgBot(q);
  };

  window.startCtgVoiceInput = function() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    const voiceBtn = document.getElementById('ctgChatVoiceBtn');
    if (!SpeechRec) {
      appendChatMessage('<div>আপনার ব্রাউজারে সরাসরি ভয়েস ইনপুট সমর্থিত নয়। অনুগ্রহ করে বাংলা বা Banglish-এ টাইপ করুন।</div>', 'bot');
      return;
    }
    try {
      const rec = new SpeechRec();
      rec.lang = 'bn-BD';
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      if (voiceBtn) voiceBtn.classList.add('listening');
      rec.onresult = (evt) => {
        const transcript = evt.results?.[0]?.[0]?.transcript?.trim();
        if (transcript && chatInput) {
          chatInput.value = transcript;
          askCtgBot(transcript);
          chatInput.value = '';
        }
      };
      rec.onerror = () => {
        if (voiceBtn) voiceBtn.classList.remove('listening');
      };
      rec.onend = () => {
        if (voiceBtn) voiceBtn.classList.remove('listening');
      };
      rec.start();
    } catch (_) {
      if (voiceBtn) voiceBtn.classList.remove('listening');
    }
  };

  // Helper to detect destination & origin keys from natural language
  const nodeAliases = [
    { key: 'patenga', words: ['পতেঙ্গা', 'patenga', 'সী বিচ', 'সি বিচ', 'sea beach', 'নেভাল', 'naval', 'কাঠগড়', 'বোট ক্লাব', '১৫ নং ঘাট'] },
    { key: 'epz', words: ['ইপিজেড', 'epz', 'বন্দর', 'bandar', 'সল্টগোলা', 'saltgola', 'সিমেন্ট ক্রসিং', 'কাস্টমস', 'ফ্রি পোর্ট', 'ফ্রিপোর্ট', 'নিমতলা', 'মাইলের মাথা', 'কলসি দিঘির'] },
    { key: 'parki', words: ['পারকি', 'parki', 'আনোয়ারা', 'anwara', 'টানেল', 'tunnel'] },
    { key: 'foyslake', words: ['ফয়স লেক', "ফয়'স লেক", 'foys lake', 'foy', 'চিড়িয়াখানা', 'zoo', 'সি ওয়ার্ল্ড'] },
    { key: 'sitakunda', words: ['সীতাকুণ্ড', 'sitakunda', 'চন্দ্রনাথ', 'chandranath', 'গুলিয়াখালী', 'guliakhali', 'কুমিরা'] },
    { key: 'mirsarai', words: ['মিরসরাই', 'মীরসরাই', 'mirsarai', 'খৈয়াছড়া', 'khoiyachora', 'মহামায়া', 'mohamaya'] },
    { key: 'cu', words: ['চবি', 'চট্টগ্রাম বিশ্ববিদ্যালয়', 'cu ', 'chittagong university', 'শাটল', 'ফতেয়াবাদ'] },
    { key: 'cuet', words: ['চুয়েট', 'cuet', 'রাউজান', 'রাঙ্গুনিয়া', 'কাপ্তাই'] },
    { key: 'cmch', words: ['চমেক', 'মেডিকেল', 'cmch', 'chamek'] },
    { key: 'airport', words: ['বিমানবন্দর', 'এয়ারপোর্ট', 'airport', 'ফ্লাইট'] },
    { key: 'crb', words: ['সিআরবি', 'crb', 'শিরীষতলা', 'বাটালী', 'বাটালি', 'ওয়ার সিমেট্রি'] },
    { key: 'banshkhali', words: ['বাঁশখালী', 'banshkhali', 'বাহারছড়া'] },
    { key: 'dc_park', words: ['ডিসি পার্ক', 'dc park', 'ফৌজদারহাট', 'ভাটিয়ারী', 'bhatiari'] },
    { key: 'station', words: ['স্টেশন', 'বটতলী', 'রেলস্টেশন', 'স্টেশন রোড', 'station', 'রেলওয়ে'] },
    { key: 'khatunganj', words: ['খাতুনগঞ্জ', 'খাতুনগনজ', 'চাক্তাই', 'আসাদগঞ্জ', 'বক্সিরহাট', 'বকশিরহাট', 'কোরবানিগঞ্জ', 'চামড়ার গুদাম', 'khatunganj', 'chaktai', 'asadganj'] },
    { key: 'andarkilla', words: ['আন্দরকিল্লা', 'লালদিঘি', 'লালদীঘি', 'টেরিবাজার', 'টেরি বাজার', 'দিদার মার্কেট', 'চন্দনপুরা', 'সিরাজউদ্দৌলা', 'andarkilla', 'laldighi', 'terribazar'] },
    { key: 'madarbari', words: ['মাদারবাড়ি', 'মাদারবাড়ি', 'সদরঘাট', 'মাঝিরঘাট', 'আইস ফ্যাক্টরি', 'madarbari', 'sadarghat', 'majhirghat'] },
    { key: 'dewanhat', words: ['দেওয়ানহাট', 'দেওয়ানহাট', 'কদমতলী', 'শুভপুর', 'ধনিয়ালাপাড়া', 'মোগলটুলি', 'পোস্তারপাড়', 'dewanhat', 'kadamtali'] },
    { key: 'patharghata', words: ['পাথরঘাটা', 'ফিশারীঘাট', 'ফিরিঙ্গিবাজার', 'ফিরিঙ্গি বাজার', 'অভয়মিত্র ঘাট', 'ইকবাল রোড', 'patharghata', 'firingi bazar'] },
    { key: 'newmarket', words: ['নিউ মার্কেট', 'নিউমার্কেট', 'new market', 'কোতোয়ালী', 'রিয়াজউদ্দিন', 'জহুর হকার্স', 'kotwali'] },
    { key: 'jamalkhan', words: ['জামালখান', 'চেরাগী', 'কাজীর দেউড়ি', 'আসকার দিঘি', 'রহমতগঞ্জ', 'এনায়েত বাজার', 'জুবিলী রোড', 'jamalkhan', 'cheragi', 'kazir dewri'] },
    { key: 'chawkbazar', words: ['চকবাজার', 'প্যারেড মাঠ', 'গণি বেকারি', 'গুলজার', 'চট্টগ্রাম কলেজ', 'মহসিন কলেজ', 'chawkbazar'] },
    { key: 'bakolia', words: ['বাকলিয়া', 'বাকলিয়া', 'কালামিয়া বাজার', 'রাহাত্তারপুল', 'মিয়াখান নগর', 'তুলাতলী', 'ডিসি রোড', 'bakolia'] },
    { key: 'lalkhan', words: ['লালখান বাজার', 'লালখান', 'টাইগারপাস', 'ওয়াসা', 'দামপাড়া', 'বাঘঘোনা', 'মতিরঝর্ণা', 'lalkhan', 'tigerpass'] },
    { key: 'bayezid', words: ['বায়েজিদ', 'রুবি গেট', 'নাসিরাবাদ হাউজিং', 'হিলভিউ', 'শান্তিনগর', 'bayezid', 'baizid'] },
    { key: 'oxygen', words: ['অক্সিজেন', 'বালুছড়া', 'হাটহাজারী', 'কুলগাঁও', 'জালালাবাদ', 'oxygen'] },
    { key: 'nasirabad', words: ['নাসিরাবাদ', 'ষোলশহর', '২ নং গেট', 'দুই নং গেট', 'দুই নম্বর গেট', 'বেবি সুপার', 'মিমি সুপার', 'আতুরার ডিপো', 'nasirabad', 'sholoshahar'] },
    { key: 'probortok', words: ['প্রবর্তক', 'মেহেদীবাগ', 'পাঁচলাইশ', 'গোলপাহাড়', 'কাতালগঞ্জ', 'কাপাসগোলা', 'বাদুরতলা', 'ও আর নিজাম', 'probortok', 'mehedibag', 'panchlaish'] },
    { key: 'gec', words: ['জিইসি', 'gec', 'খুলশী', 'khulshi', 'স্যানমার', 'ঝাউতলা', 'গরীবউল্লাহ শাহ'] },
    { key: 'pahartali', words: ['পাহাড়তলী', 'সিটি গেট', 'সাগরিকা', 'কাট্টলী', 'কর্নেলহাট', 'ফিরোজশাহ', 'কৈবল্যধাম', 'pahartali', 'city gate', 'sagarika'] },
    { key: 'ak_khan', words: ['অলংকার', 'অলঙ্কার', 'এ কে খান', 'ak khan', 'alankar'] },
    { key: 'kalurghat', words: ['কালুরঘাট', 'কাপ্তাই রাস্তার মাথা', 'মোহরা', 'চান্দগাঁও', 'হামিদচর', 'kalurghat', 'mohra', 'chandgaon'] },
    { key: 'muradpur', words: ['মুরাদপুর', 'বহদ্দারহাট', 'muradpur', 'bahaddarhat', 'শুলকবহর', 'বহদ্দারবাড়ি'] },
    { key: 'halishahar', words: ['হালিশহর', 'বড়পোল', 'নয়াবাজার', 'আর্টিলারি', 'রামপুর', 'ঈদগাঁও', 'মনসুরাবাদ', 'হালিশহর বি ব্লক', 'হালিশহর কে ব্লক', 'halishahar'] },
    { key: 'agrabad', words: ['আগ্রাবাদ', 'agrabad', 'বাদামতলী', 'চৌমুহনী', 'গোসাইলডাঙ্গা', 'ডবলমুরিং', 'ওয়াপদা'] },
    { key: 'patiya', words: ['পটিয়া', 'patiya'] },
    { key: 'boalkhali', words: ['বোয়ালখালী', 'boalkhali'] },
    { key: 'notun_bridge', words: ['নতুন ব্রিজ', 'শাহ আমানত সেতু', 'notun bridge', 'মইজ্জারটেক', 'চন্দনাইশ', 'কর্ণফুলী'] }
  ];

  // Maps CCC 41 Wards to their closest transport hub node in nodeMeta
  const wardToHubMap = {
    1: 'cu', 2: 'oxygen', 3: 'probortok', 4: 'kalurghat', 5: 'kalurghat',
    6: 'bakolia', 7: 'probortok', 8: 'muradpur', 9: 'pahartali', 10: 'pahartali',
    11: 'pahartali', 12: 'pahartali', 13: 'gec', 14: 'lalkhan', 15: 'jamalkhan',
    16: 'chawkbazar', 17: 'bakolia', 18: 'bakolia', 19: 'bakolia', 20: 'andarkilla',
    21: 'jamalkhan', 22: 'jamalkhan', 23: 'dewanhat', 24: 'dewanhat', 25: 'halishahar',
    26: 'halishahar', 27: 'agrabad', 28: 'agrabad', 29: 'madarbari', 30: 'madarbari',
    31: 'newmarket', 32: 'andarkilla', 33: 'patharghata', 34: 'patharghata', 35: 'khatunganj',
    36: 'agrabad', 37: 'halishahar', 38: 'halishahar', 39: 'epz', 40: 'patenga', 41: 'patenga'
  };

  /** Extract matched Chattogram place nodes (exact aliases -> 41 wards -> fuzzy). */
  function extractPlaceMatches(segText, kbRef = window.ctgBotKB) {
    const sClean = String(segText || '').trim();
    if (!sClean) return [];
    const hits = [];
    nodeAliases.forEach(item => {
      item.words.forEach(w => {
        let searchFrom = 0;
        while (searchFrom < sClean.length) {
          const idx = sClean.indexOf(w, searchFrom);
          if (idx === -1) break;
          hits.push({ key: item.key, start: idx, end: idx + w.length, len: w.length, word: w });
          searchFrom = idx + w.length;
        }
      });
    });
    hits.sort((a, b) => (a.start - b.start) || (b.len - a.len));
    const out = [];
    hits.forEach(m => {
      const overlaps = out.some(prev => m.start < prev.end && m.end > prev.start);
      if (!overlaps && (out.length === 0 || out[out.length - 1].key !== m.key)) {
        out.push(m);
      }
    });
    if (out.length > 0) return out;

    if (kbRef && Array.isArray(kbRef.cccWards)) {
      for (const ward of kbRef.cccWards) {
        const allTerms = [ward.name, ...(ward.aliases || [])];
        for (const rawTerm of allTerms) {
          const term = kbRef.normalizeBanglaUnicode(rawTerm).toLowerCase().trim();
          if (term.length >= 3 && sClean.includes(term)) {
            const mappedHub = wardToHubMap[ward.no] || 'newmarket';
            return [{ key: mappedHub, start: sClean.indexOf(term), end: sClean.indexOf(term) + term.length, len: term.length, word: rawTerm }];
          }
        }
      }
    }

    if (kbRef && typeof kbRef.fuzzyScore === 'function') {
      const tokens = sClean.replace(/[?।,!]/g, ' ').split(/\s+/).filter(w => w.length >= 3);
      let best = null;
      let bestScore = 0;
      nodeAliases.forEach(item => {
        tokens.forEach(tok => {
          const sc = kbRef.fuzzyScore(tok, item.words);
          if (sc > bestScore) {
            bestScore = sc;
            best = { key: item.key, start: sClean.indexOf(tok), end: sClean.indexOf(tok) + tok.length, len: tok.length, word: tok };
          }
        });
      });
      if (best && bestScore >= 6) return [best];
    }
    return [];
  }

  const ALLOWED_SCROLL_TARGETS = new Set([
    '#bhromon', '#route-planner', '#jatayat', '#khabar', '#hotel',
    '#hospital', '#jaruri', '#blood-directory', '#upazila', '#ctg-passport', '#tideRadarBox'
  ]);

  function validateBotAction(action) {
    if (!action || !action.type || action.type === 'none' || !action.target) return null;
    const label = escapeHTML(action.label || 'বিস্তারিত দেখুন ↗');
    const target = String(action.target).trim();
    if (action.type === 'modal' && typeof placeData !== 'undefined' && Object.prototype.hasOwnProperty.call(placeData, target)) {
      return `<button type="button" class="chat-nav-btn teal" data-action="navigateFromBot" data-nav-type="modal" data-nav-target="${escapeHTML(target)}">${label}</button>`;
    }
    if (action.type === 'scroll' && ALLOWED_SCROLL_TARGETS.has(target)) {
      return `<button type="button" class="chat-nav-btn teal" data-action="navigateFromBot" data-nav-type="scroll" data-nav-target="${escapeHTML(target)}">${label}</button>`;
    }
    if (action.type === 'link' && target === '/emergency') {
      return `<a href="/emergency" class="chat-nav-btn teal">${label}</a>`;
    }
    if (action.type === 'route') {
      const parts = target.split('->');
      if (parts.length === 2 && nodeMeta[parts[0]] && nodeMeta[parts[1]]) {
        return `<button type="button" class="chat-nav-btn teal" data-action="navigateFromBot" data-nav-type="route" data-nav-target="${escapeHTML(parts[0])}->${escapeHTML(parts[1])}">${label}</button>`;
      }
    }
    return null;
  }

  function formatAiReplyHtml(data) {
    const safeBody = escapeHTML(String(data.reply || ''))
      .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
      .replace(/\n{2,}/g, '<br><br>')
      .replace(/\n/g, '<br>');
    const actionBtn = validateBotAction(data.action);
    const followUpHtml = renderFollowUps(data.followUps);
    return `
      <div>${safeBody}</div>
      ${followUpHtml}
      ${actionBtn ? `<div class="chat-msg-actions">${actionBtn}</div>` : ''}
    `;
  }

  function shouldUseDeterministicOffline(rawQuery) {
    const kb = window.ctgBotKB;
    const normRaw = kb ? kb.normalizeBanglaUnicode(rawQuery) : String(rawQuery || '').normalize('NFC');
    const qClean = normRaw.toLowerCase().trim();
    // Deictic follow-ups ("ওখানে", "সেখান থেকে") must go to AI so multi-turn context resolves them
    if (/(ওখানে|সেখানে|ওখান থেকে|সেখান থেকে|ওইখানে|তারপর|এরপর|ওটার|এটার)/.test(qClean)) return false;

    if (/(৯৯৯|999|অ্যাম্বুলেন্স|ফায়ার সার্ভিস|জরুরি নম্বর|থানার নম্বর|থানা ফোন)/.test(qClean)) return true;
    if (/\b(AB\+|AB-|A\+|A-|B\+|B-|O\+|O-)\b/i.test(rawQuery) && /(রক্ত|ব্লাড|ডোনার|blood)/i.test(qClean)) return true;
    if (/(কোন ওয়ার্ড|কত নং ওয়ার্ড|নং ওয়ার্ড|ওয়ার্ডে)/.test(qClean) && kb && kb.lookupWard(normRaw)) return true;
    if (/(ট্রেন|সুবর্ণ|সোনার বাংলা|কক্সবাজার এক্সপ্রেস|পর্যটক এক্সপ্রেস|পাহাড়িকা|উদয়ন)/.test(qClean)) return true;
    if (qClean.includes('টোল') && /(টানেল|tunnel|কর্ণফুলী)/.test(qClean)) return true;

    const dirMatch = qClean.match(/(.+?)\s+(?:থেকে|হতে|->|➔|\bto\b)\s+(.+)/);
    if (dirMatch) {
      const oHits = extractPlaceMatches(dirMatch[1], kb);
      const dHits = extractPlaceMatches(dirMatch[2], kb);
      if (oHits.length >= 1 && dHits.length >= 1) return true;
    }

    // Complete pending destination follow-up ("আগ্রাবাদ থেকে", "হালিশহর") or ask origin for city go-queries ("আমি লালখান বাজার যাব")
    const singleHits = extractPlaceMatches(qClean, kb);
    if (pendingRouteDest && singleHits.length === 1 && singleHits[0].key !== pendingRouteDest.key) {
      return true;
    }
    const hasGoWithoutOrigin = singleHits.length === 1 && !dirMatch &&
      /(যাবো|যাব|যাই|যেতে চাই|যাওয়ার উপায়|কেমনে|কিভাবে|কীভাবে)/.test(qClean) &&
      !/(হনডে|হন্ডে|কোথায়|কোথায়|where|ইতিহাস|টোল)/.test(qClean) &&
      !OUT_OF_CITY_OR_FIXED_HUB.has(singleHits[0].key);
    if (hasGoWithoutOrigin) return true;

    return false;
  }

  function buildCtgRagPayload(rawQuery) {
    const kb = window.ctgBotKB;
    const normRaw = kb ? kb.normalizeBanglaUnicode(rawQuery) : String(rawQuery || '').normalize('NFC');
    const qClean = normRaw.toLowerCase().trim();
    const snippets = [];

    if (kb && typeof kb.getTopKnowledgeEntries === 'function') {
      const topKb = kb.getTopKnowledgeEntries(normRaw, 4);
      topKb.forEach(item => {
        snippets.push({ title: item.title, text: item.text.slice(0, 600) });
      });
    }

    if (typeof searchIndex !== 'undefined') {
      const tokens = qClean.replace(/[?।,!]/g, ' ').split(/\s+/).filter(w => w.length >= 2);
      const topPlaces = searchIndex
        .map(it => {
          const hay = `${it.title} ${it.desc} ${it.type} ${it.keywords || ''}`.toLowerCase();
          let score = 0;
          tokens.forEach(t => { if (hay.includes(t)) score += 3; });
          if (it.actionType === 'modal') score += 1;
          return { it, score };
        })
        .filter(x => x.score >= 2)
        .sort((a, b) => b.score - a.score)
        .slice(0, 3);

      topPlaces.forEach(({ it }) => {
        if (snippets.some(sn => sn.title.includes(it.title))) return;
        snippets.push({ title: `${it.title} (${it.type})`, text: it.desc.slice(0, 260) });
      });
    }

    return {
      weather: {
        tempC: weatherLoaded ? liveTempC : null,
        rainMm: weatherLoaded ? liveRainMm : null
      },
      ragSnippets: snippets.slice(0, 6)
    };
  }

  async function askCtgBotHybrid(questionText) {
    await ensureChatbotKbLoaded();
    if (shouldUseDeterministicOffline(questionText) || !location.protocol.startsWith('http')) {
      setTimeout(() => {
        const res = generateCtgBotResponse(questionText);
        appendChatMessage(res.html, 'bot');
        pushChatHistory('user', questionText);
        pushChatHistory('model', res.html);
      }, 220);
      return;
    }

    let typingEl = null;
    if (chatMessages) {
      typingEl = document.createElement('div');
      typingEl.className = 'chat-msg bot typing';
      typingEl.textContent = 'চাটগাঁইয়া স্মার্ট গাইড ভাবছে...';
      chatMessages.appendChild(typingEl);
      chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    const cleanupTyping = () => {
      if (typingEl && typingEl.parentNode) typingEl.parentNode.removeChild(typingEl);
    };

    try {
      const ragPayload = buildCtgRagPayload(questionText);
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: questionText,
          history: ctgChatHistory.slice(-6),
          weather: ragPayload.weather,
          ragSnippets: ragPayload.ragSnippets
        })
      });

      const data = await res.json().catch(() => null);
      cleanupTyping();

      if (res.ok && data && !data.fallback && data.reply) {
        const html = formatAiReplyHtml(data);
        appendChatMessage(html, 'bot');
        pushChatHistory('user', questionText);
        pushChatHistory('model', data.reply);
        return;
      }
    } catch (_) {
      cleanupTyping();
    }

    // Seamless fallback to verified deterministic offline engine
    const fallbackRes = generateCtgBotResponse(questionText);
    appendChatMessage(fallbackRes.html, 'bot');
    pushChatHistory('user', questionText);
    pushChatHistory('model', fallbackRes.html);
  }

  // Comprehensive Knowledge Repositories for Chatbot Intelligence
  const ctgTrainData = [
    { name: "সুবর্ণ এক্সপ্রেস (৭০১)", dest: "ঢাকা (কমলাপুর)", dep: "সকাল ০৭:০০", off: "সোমবার", fare: "শোভন ৪০৫ ৳ · স্নিগ্ধা ৭৭৭ ৳", type: "বিরতিহীন আন্তঃনগর" },
    { name: "সোনার বাংলা এক্সপ্রেস (৭৮৭)", dest: "ঢাকা (কমলাপুর)", dep: "বিকাল ০৫:০০", off: "বুধবার", fare: "শোভন ৪০৫ ৳ · স্নিগ্ধা ৭৭৭ ৳", type: "বিরতিহীন লাক্সারি" },
    { name: "কক্সবাজার এক্সপ্রেস (৮১৩)", dest: "কক্সবাজার আইকনিক", dep: "সকাল ০৭:২০", off: "সোমবার", fare: "শোভন ১৮৫ ৳ · স্নিগ্ধা ৩৫০ ৳", type: "আইকনিক এক্সপ্রেস" },
    { name: "পর্যটক এক্সপ্রেস (৮১৫)", dest: "কক্সবাজার আইকনিক", dep: "রাত ০১:০০", off: "রবিবার", fare: "শোভন ১৮৫ ৳ · স্নিগ্ধা ৩৫০ ৳", type: "নাইট এক্সপ্রেস" },
    { name: "মহানগর প্রভাতী / গোধূলী", dest: "ঢাকা (কমলাপুর)", dep: "দুপুর ১২:৩০ ও বিকাল ০৩:০০", off: "শুক্রবার", fare: "শোভন ৩৪৫ ৳ · এসি ৬৫৬ ৳", type: "আন্তঃনগর" },
    { name: "পাহাড়িকা এক্সপ্রেস (৭১৯)", dest: "সিলেট", dep: "সকাল ০৯:০০", off: "সোমবার", fare: "শোভন ৩৭৫ ৳ · এসি ৭১৯ ৳", type: "আন্তঃনগর" },
    { name: "উদয়ন এক্সপ্রেস (৭২৩)", dest: "সিলেট", dep: "রাত ০৯:৪৫", off: "রবিবার", fare: "শোভন ৩৭৫ ৳ · এসি ৭১৯ ৳", type: "নাইট এক্সপ্রেস" },
    { name: "চবি শাটল ট্রেন", dest: "চট্টগ্রাম বিশ্ববিদ্যালয় ক্যাম্পাস", dep: "বটতলী ও ষোলশহর থেকে সকাল ৭:৩০, ৯:৩০, ১০:৩০ সহ নিয়মিত", off: "শুক্র ও শনিবার সীমিত", fare: "শিক্ষার্থীদের জন্য উন্মুক্ত", type: "ক্যাম্পাস শাটল" }
  ];

  // Thana metadata & verified central police contacts
  const ctgThanaData = [
    { name: "কোতোয়ালী থানা", area: "লালদিঘি, আন্দরকিল্লা, নিউ মার্কেট, ফিরিঙ্গি বাজার" },
    { name: "পাঁচলাইশ থানা", area: "চমেক হাসপাতাল, প্রবর্তক, কাতালগঞ্জ, ২ নং গেট" },
    { name: "চান্দগাঁও থানা", area: "বহদ্দারহাট, চান্দগাঁও আবাসিক, কালুরঘাট" },
    { name: "খুলশী থানা", area: "জিইসি মোড়, ফয়'স লেক, খুলশী, নাসিরাবাদ" },
    { name: "বায়েজিদ বোস্তামী থানা", area: "বায়েজিদ মাজার, অক্সিজেন মোড়, বালুচরা" },
    { name: "ডবলমুরিং থানা", area: "আগ্রাবাদ, বাদামতলী, মনসুরাবাদ, চৌমুহনী" },
    { name: "হালিশহর থানা", area: "হালিশহর হাউজিং এস্টেট, বড়পোল, নয়াবাজার" },
    { name: "পাহাড়তলী থানা", area: "অলংকার মোড়, সরাইপাড়া, কৈবল্যধাম" },
    { name: "আকবর শাহ থানা", area: "এ কে খান মোড়, সিটি গেট, কর্নেলহাট" },
    { name: "পতেঙ্গা থানা", area: "পতেঙ্গা সমুদ্র সৈকত, বিমানবন্দর, কাঠগড়" },
    { name: "কর্ণফুলী থানা", area: "নতুন ব্রিজ দক্ষিণ প্রান্ত, মইজ্জারটেক, শিকলবাহা" },
    { name: "সীতাকুণ্ড থানা", area: "চন্দ্রনাথ পাহাড়, সীতাকুণ্ড বাজার, কুমিরা" },
    { name: "মিরসরাই থানা", area: "খৈয়াছড়া, মহামায়া লেক, মিরসরাই সদর" },
    { name: "হাটহাজারী থানা", area: "চবি ক্যাম্পাস গেট, হাটহাজারী বাজার, ফতেয়াবাদ" }
  ];

  const ctgDayTourPlans = {
    sitakunda: {
      title: "সীতাকুণ্ড ১ দিনের পূর্ণাঙ্গ ডে-ট্যুর প্ল্যান",
      steps: [
        "সকাল ০৭:০০ – এ কে খান মোড় থেকে বাসে সীতাকুণ্ড বাজার (ভাড়া ৫০ ৳)",
        "সকাল ০৮:০০ – লোকাল সিএনজিতে চন্দ্রনাথ পাহাড়ের পাদদেশ (ভাড়া ২০ ৳)",
        "সকাল ০৮:৩০ – ১২:৩০: চন্দ্রনাথ পাহাড় ট্র্যাকিং, বীরূপাক্ষ ও চূড়ার মন্দির দর্শন",
        "দুপুর ০১:৩০ – সীতাকুণ্ড বাজারে দুপুরের খাবার ও বিখ্যাত প্যারা সন্দেশ টেস্ট",
        "বিকাল ০৩:৩০ – সিএনজিতে গুলিয়াখালী সমুদ্র সৈকত ও সবুজ ঘাসের ম্যানগ্রোভ ভ্রমণ",
        "সন্ধ্যা ০৬:০০ – সূর্যাস্ত দেখে চট্টগ্রাম শহরের উদ্দেশ্যে ফিরতি বাসে রওনা।"
      ],
      tip: "পাহাড়ে ওঠার সময় পর্যাপ্ত পানি ও হালকা খাবার সঙ্গে রাখুন।"
    },
    mirsarai: {
      title: "মিরসরাই ঝর্ণা ও লেক ১ দিনের অ্যাডভেঞ্চার প্ল্যান",
      steps: [
        "সকাল ০৭:০০ – অলংকার বা এ কে খান থেকে বাসে বড়তাকিয়া বাজার (ভাড়া ৭০ ৳)",
        "সকাল ০৮:৩০ – ১২:৩০: খৈয়াছড়া ঝর্ণার ধাপগুলোতে পাহাড়ি ট্র্যাকিং ও জলপ্রপাত স্নান",
        "দুপুর ০১:৩০ – বড়তাকিয়া বা মিরসরাই সদরে দুপুরের খাবার",
        "দুপুর ০৩:০০ – সিএনজিতে মহামায়া ইকো পার্ক ও লেক (ভাড়া ৩০ ৳)",
        "বিকাল ০৩:৩০ – ০৫:৩০: মহামায়া লেকে কায়াকিং ও শান্ত পাহাড়ের মাঝে বোট রাইড",
        "সন্ধ্যা ০৬:৩০ – ঢাকা-চট্টগ্রাম মহাসড়কে বাসে চট্টগ্রাম শহরে প্রত্যাবর্তন।"
      ],
      tip: "ঝর্ণা ট্রেইলে ভালো গ্রিপযুক্ত পানির জুতো পরা আবশ্যক।"
    },
    patenga: {
      title: "পতেঙ্গা, টানেল ও পারকি বিচ ১ দিনের উপকূলীয় ট্যুর",
      steps: [
        "সকাল ১০:০০ – টাইগারপাস বা জিইসি থেকে ১০ নং বাসে নেভাল একাডেমি মোড়",
        "সকাল ১১:০০ – কর্ণফুলী নদী মোহনা ও বহির্নোঙরের বিশাল কার্গো জাহাজের দৃশ্য",
        "দুপুর ১২:৩০ – বঙ্গবন্ধু শেখ মুজিবুর রহমান টানেল পার হয়ে আনোয়ারা প্রান্তে গমন",
        "দুপুর ০১:৩০ – আনোয়ারা বা পারকি বিচের রিসোর্টে তাজা সামুদ্রিক মাছের লাঞ্চ",
        "বিকাল ০৩:৩০ – পারকি বিচের বিশাল ঝাউবনে হাঁটা ও শান্ত সৈকত উপভোগ",
        "বিকেল ০৫:৩০ – পতেঙ্গা সৈকতে ফিরে তাজা ভাজা কাঁকড়া ও লাল সূর্যাস্ত উপভোগ।"
      ],
      tip: "প্রাইভেট কার বা মাইক্রোবাসে গেলে টানেল পারাপার সবচেয়ে আনন্দদায়ক হয়।"
    },
    city: {
      title: "চট্টগ্রাম সিটি হেরিটেজ ও নেচার ডে-ট্যুর",
      steps: [
        "সকাল ০৯:০০ – শতবর্ষী রেইনট্রি ঘেরা সিআরবি শিরীষতলায় সকালের হাঁটা ও চা",
        "সকাল ১০:৩০ – বাটালি হিল (শহরের সর্বোচ্চ চূড়া) থেকে চট্টগ্রাম বন্দরের প্যানোরামিক ভিউ",
        "দুপুর ১২:০০ – পরীর পাহাড়ে ঐতিহাসিক চট্টগ্রাম কোর্ট বিল্ডিং ও লালদিঘি দর্শন",
        "দুপুর ০১:৩০ – চকবাজার বা জিইসির মেজবান হাটে খাঁটি চাটগাঁইয়া মেজবানি মাংস দিয়ে লাঞ্চ",
        "বিকাল ০৩:৩০ – ফয়'স লেক অ্যামিউজমেন্ট ওয়ার্ল্ড ও চট্টগ্রাম চিড়িয়াখানায় সাদা বাঘ দর্শন",
        "সন্ধ্যা ০৬:০০ – খুলশী বা জিইসির ক্যাফেতে আড্ডা ও ঐতিহ্যবাহী কালাভুনা ডিনার।"
      ],
      tip: "শহরের ভেতরে স্বল্প দূরত্বের জন্য সিএনজি ও রিকশা সবচেয়ে আরামদায়ক।"
    }
  };

  const ctgDeepPlaceInfo = {
    patenga: {
      name: "পতেঙ্গা সমুদ্র সৈকত",
      hours: "সার্বক্ষণিক উন্মুক্ত (বিকেল ৩:০০–সূর্যাস্ত সেরা সময়)",
      ticket: "সম্পূর্ণ ফ্রি (কোনো প্রবেশ টিকিট নেই)",
      food: "মুচমুচে ভাজা কাঁকড়া ও চিংড়ি, তাজা গ্রিল রূপচাঁদা, স্পেশাল ফুচকা ও ডাবের পানি।",
      stay: "হোটেল আগ্রাবাদ, পেনিনসুলা, রেডিসন ব্লু (শহরে) অথবা সৈকতের আশেপাশের গেস্টহাউস।",
      route: "জিইসি বা নিউ মার্কেট থেকে সরাসরি ১০ নং অথবা ৬ নং বাসে পতেঙ্গা মোড় (ভাড়া ৩০–৪০ ৳)।"
    },
    foyslake: {
      name: "ফয়'স লেক ও সি ওয়ার্ল্ড",
      hours: "প্রতিদিন সকাল ৯:০০ – সন্ধ্যা ৬:০০",
      ticket: "প্রবেশ ও বোট ৩৫০ ৳ · সব রাইডসহ কম্বো ৬০০ ৳ · সি ওয়ার্ল্ড ওয়াটার পার্ক ৮০০ ৳।",
      food: "লেকভিউ রেস্তোরাঁ, আইসক্রিম পার্লার ও ফাস্টফুড শপ।",
      stay: "ফয়'স লেক রিসোর্ট ও ওয়াটার কটেজ (বুকিং: ০১৯৬৯-৯৫৩৫৫১)।",
      route: "জিইসি বা অলংকার মোড় থেকে জাকির হোসেন রোড হয়ে ১০/৮ নং বাসে ফয়'স লেক গেট (ভাড়া ১৫–২০ ৳)।"
    },
    ctg_zoo: {
      name: "চট্টগ্রাম চিড়িয়াখানা (খুলশী)",
      hours: "সকাল ৯:০০ – বিকাল ৫:০০ (সপ্তাহের ৭ দিন খোলা)",
      ticket: "জনপ্রতি ৭০ টাকা (শিশু ও সাধারণ সবার জন্য)।",
      food: "চিড়িয়াখানা চত্বরে স্ন্যাকস কর্নার ও খুলশী এলাকার নামী রেস্টুরেন্ট।",
      stay: "খুলশী ও জিইসি সার্কেলের হোটেলসমূহ।",
      route: "জিইসি থেকে সিএনজিতে ৬০–৮০ ৳ অথবা জাকির হোসেন রোড রুটের বাসে ফয়'স লেক মোড়।"
    },
    chandranath: {
      name: "চন্দ্রনাথ পাহাড় ও মন্দির (সীতাকুণ্ড)",
      hours: "ভোর ৬:০০ – সন্ধ্যা ৬:০০ (ভোরে ওঠা সবচেয়ে সুবিধাজনক)",
      ticket: "পাহাড়ে ওঠা সম্পূর্ণ ফ্রি।",
      food: "সীতাকুণ্ড বাজারের ঐতিহ্যবাহী প্যারা সন্দেশ, গরম সিঙ্গাড়া ও লোকাল ভাত-মাছ।",
      stay: "সীতাকুণ্ড পৌরসভা সদর গেস্টহাউস অথবা চট্টগ্রাম শহরের হোটেল।",
      route: "এ কে খান থেকে বাসে সীতাকুণ্ড বাজার (৫০ ৳), সেখান থেকে সিএনজিতে পাহাড়ি গেট (২০ ৳)।"
    },
    khoiyachora: {
      name: "খৈয়াছড়া ঝর্ণা (মিরসরাই)",
      hours: "সকাল ৮:০০ – বিকাল ৪:৩০ (সন্ধ্যার আগে নেমে আসা বাধ্যতামূলক)",
      ticket: "বন বিভাগ ইকো-ফি ৩০ টাকা।",
      food: "পাহাড়ের মুখে স্থানীয় দোকানে পাহাড়ি লাল চালের ভাত, দেশি মুরগি ও চা-নাশতা।",
      stay: "মিরসরাই ডাকবাংলো অথবা চট্টগ্রাম শহরের হোটেল।",
      route: "অলংকার/এ কে খান থেকে বাসে বড়তাকিয়া বাজার (৭০ ৳), সেখান থেকে সিএনজিতে ঝর্ণার রাস্তা (২০ ৳)।"
    },
    mohamaya: {
      name: "মহামায়া লেক ও কায়াকিং জোন",
      hours: "সকাল ৯:০০ – সন্ধ্যা ৫:৩০",
      ticket: "ইকো পার্ক প্রবেশ টিকিট ৩০ ৳ · কায়াকিং ৩০০–৪০০ ৳/ঘণ্টা · ইঞ্জিন বোট ৮০০–১২০০ ৳/ট্রিপ।",
      food: "লেক প্রাঙ্গণে হালকা নাশতা ও মিরসরাই সদরের রেস্তোরাঁ।",
      stay: "মিরসরাই ও সীতাকুণ্ড এলাকার রিসোর্ট ও গেস্টহাউস।",
      route: "ঢাকা-চট্টগ্রাম মহাসড়কের মিরসরাই ঠাকুরদীঘি মোড় নেমে সিএনজিতে মহামায়া গেট (১৫ ৳)।"
    },
    parkibeach: {
      name: "পারকি সমুদ্র সৈকত (আনোয়ারা)",
      hours: "সারাদিন উন্মুক্ত (বিকেলের পরিবেশ সবচেয়ে মনোরম)",
      ticket: "কোনো প্রবেশ টিকিট নেই।",
      food: "সৈকতের ঝাউবনে তাজা ডাব, মাছ ভাজা ও পার্কি বিচ রিসোর্টের খাবার।",
      stay: "পারকি বিচ রিসোর্ট ও সৈকত সংলগ্ন কটেজ।",
      route: "নতুন ব্রিজ (শাহ আমানত সেতু) থেকে আনোয়ারা বাসে/সিএনজিতে অথবা পতেঙ্গা হয়ে কর্ণফুলী টানেল দিয়ে কার বা মাইক্রোবাসে। (টানেলে সিএনজি ও বাইক সম্পূর্ণ নিষিদ্ধ)।"
    },
    dc_park: {
      name: "ডিসি পার্ক (ফৌজদারহাট)",
      hours: "সকাল ৯:০০ – সন্ধ্যা ৭:০০ (শীতকালে বর্ণিল আন্তর্জাতিক টিউলিপ মেলা)",
      ticket: "সাধারণ প্রবেশ ৩০ টাকা।",
      food: "পার্ক ফুড কোর্টে চা-কফি, ফুচকা ও স্ন্যাকস।",
      stay: "ভাটিয়ারী গলফ রিসোর্ট ও জিইসি এলাকার হোটেল।",
      route: "অলংকার মোড় থেকে পোর্ট কানেক্টিং রোড বা ফৌজদারহাট লিংক রোডে অটো/টেম্পুতে মাত্র ১৫ মিনিট।"
    }
  };

  function generateCtgBotResponse(rawQuery) {
    const kb = window.ctgBotKB;
    const normRaw = kb ? kb.normalizeBanglaUnicode(rawQuery) : String(rawQuery || '').normalize('NFC');
    const dialectExpanded = kb ? kb.translateDialectTokens(normRaw) : normRaw.toLowerCase();
    const q = dialectExpanded.toLowerCase().trim();
    const qClean = normRaw.toLowerCase().trim();
    const isChatgaiya = kb ? kb.isChatgaiyaInput(normRaw) : false;

    const wrapChatgaiyaTone = (html) => {
      if (!isChatgaiya) return html;
      return `<div style="font-size:.76rem; color:var(--karnaphuli-teal); font-weight:600; margin-bottom:4px;">বদ্দা, চাটগাঁইয়া গাইডের উত্তর:</div>${html}`;
    };

    // Normalizing Chittagonian Dialect / Banglish for routes & food
    const isDialectHowGo = /(যাইয়ুম|যাইয়ুম|যামু|যাইতে|জাইয়ুম|জাইতাম|হনডে|হন্ডে|কেমনে|কদ্দুর|কতেক ভাড়া|kivabe jabo|jabo kivabe|kemne jamu)/.test(qClean);
    const isDialectWhereFood = /(কোঁদে পাইয়ুম|কোথায় পাইয়ুম|খাইতাম চাই|খামু কই|হাইয়ুম|খাইয়ুম|গম ভাত|kothay pabo|valuk khabar)/.test(qClean);
    const isRouteIntent = /(ভাড়া|ভাড়া|কীভাবে|কিভাবে|কেমনে|যাবো|যাব|যাওয়া|রুট|বাস|সিএনজি|থেকে.*যাব|হনডে|kivabe|jabo|vara|fare|route|bus|cng)/.test(qClean) || isDialectHowGo;

    // 1. Train Schedules, Ticket Fares & Shuttles
    if (/(ট্রেন|শাটল|সুবর্ণ|সোনার বাংলা|কক্সবাজার এক্সপ্রেস|পর্যটক এক্সপ্রেস|পাহাড়িকা|উদয়ন|মহানগর|রেলওয়ে স্টেশন|train|shuttle)/.test(qClean)) {
      let matchedTrains = ctgTrainData;
      if (qClean.includes("কক্সবাজার")) {
        matchedTrains = ctgTrainData.filter(t => t.dest.includes("কক্সবাজার"));
      } else if (qClean.includes("ঢাকা") || qClean.includes("সুবর্ণ") || qClean.includes("সোনার বাংলা")) {
        matchedTrains = ctgTrainData.filter(t => t.dest.includes("ঢাকা"));
      } else if (qClean.includes("সিলেট") || qClean.includes("পাহাড়িকা") || qClean.includes("উদয়ন")) {
        matchedTrains = ctgTrainData.filter(t => t.dest.includes("সিলেট"));
      } else if (qClean.includes("শাটল") || qClean.includes("চবি")) {
        matchedTrains = ctgTrainData.filter(t => t.name.includes("শাটল"));
      }

      const rowsHtml = matchedTrains.map(t => `
        <div style="padding:8px 0; border-bottom:1px dashed var(--line);">
          <div style="font-weight:600; color:var(--text-main);">${t.name} <span style="font-size:.76rem; color:var(--cargo-rust);">(${t.type})</span></div>
          <div style="font-size:.82rem; color:var(--text-soft); margin-top:2px;">
            গন্তব্য: ${t.dest} | ছাড়ার সময়: <b>${t.dep}</b> (ছুটি: ${t.off})
          </div>
          <div style="font-size:.82rem; color:var(--karnaphuli-teal); font-weight:600;">
            ভাড়া: ${t.fare}
          </div>
        </div>
      `).join('');

      return {
        html: wrapChatgaiyaTone(`
          <div><b>চট্টগ্রাম রেলওয়ে স্টেশন (বটতলী) ট্রেন সময়সূচি ও ভাড়া:</b></div>
          <div style="margin-top:8px;">${rowsHtml}</div>
          <div class="chat-verify-note">সময়সূচি ও ভাড়া পরিবর্তন হতে পারে। টিকিট কাটার আগে eticket.railway.gov.bd তে মিলিয়ে নিন।</div>
          <div class="chat-msg-actions">
            <button type="button" class="chat-nav-btn teal" data-action="navigateFromBot" data-nav-type="scroll" data-nav-target="#jatayat">ট্রেনের সম্পূর্ণ তালিকা দেখুন ↗</button>
            <button type="button" class="chat-nav-btn" data-action="navigateFromBot" data-nav-type="route" data-nav-target="station->patenga">স্টেশন থেকে পতেঙ্গা রুট ↗</button>
          </div>
        `)
      };
    }

    // 2. Specific Police Thana Emergency Guidance
    const normLookup = (s) => (kb && kb.normalizeBanglaUnicode ? kb.normalizeBanglaUnicode(s) : s).toLowerCase();
    const thanaMatch = ctgThanaData.find(t => {
      const tKey = normLookup(t.name.replace(/\s*থানা\s*/g, "").trim());
      const tArea0 = t.area ? normLookup(t.area.split(",")[0].trim()) : "";
      return (tKey && qClean.includes(tKey)) || (tArea0 && qClean.includes(tArea0));
    });
    if (thanaMatch && (qClean.includes("থানা") || qClean.includes("ওসি") || qClean.includes("পুলিশ") || qClean.includes("নম্বর") || qClean.includes("ফোন") || qClean.includes("oc") || qClean.includes("thana"))) {
      return {
        html: wrapChatgaiyaTone(`
          <div><b>${thanaMatch.name} — পুলিশ সহায়তা নির্দেশিকা:</b></div>
          <div style="margin-top:6px; line-height:1.6; font-size:.86rem;">
            • <b>আওতাধীন এলাকা:</b> ${thanaMatch.area}<br>
            • <b>জাতীয় জরুরি সেবা (২৪/৭ টোল-ফ্রি):</b> <a href="tel:999" style="color:var(--emergency-red); font-weight:700;">999</a><br>
            • <b>সিএমপি সেন্ট্রাল পুলিশ কন্ট্রোল রুম:</b> <a href="tel:01320057998" style="color:var(--cargo-rust); font-weight:700;">০১৩২০-০৫৭৯৯৮</a>
          </div>
          <div class="chat-verify-note">তাৎক্ষণিক পুলিশ সাহায্যের জন্য 999 অথবা সিএমপি সেন্ট্রাল কন্ট্রোল রুমে কল করুন।</div>
          <div class="chat-msg-actions">
            <a href="tel:999" class="chat-nav-btn" style="background:var(--emergency-red); color:#fff; border-color:var(--emergency-red);">৯৯৯-এ কল করুন</a>
            <a href="/emergency" class="chat-nav-btn teal">জরুরি হটলাইন ডিরেক্টরি ↗</a>
          </div>
        `)
      };
    }

    // 3. Specific City Ward Lookup (41 CCC Wards — must run BEFORE generic route check)
    if (kb) {
      const wardHit = kb.lookupWard(normRaw);
      if (wardHit) {
        return {
          html: wrapChatgaiyaTone(`
            <div><b>${kb.toBnDigits(wardHit.no)} নং ওয়ার্ড — ${wardHit.name} (চট্টগ্রাম সিটি কর্পোরেশন)</b></div>
            <div style="margin-top:6px; font-size:.85rem; line-height:1.55;">
              • <b>অন্তর্ভুক্ত প্রধান এলাকা:</b> ${wardHit.aliases.join(', ')}<br>
              • <b>ওয়ার্ড সংক্রান্ত নাগরিক সেবা:</b> জন্ম নিবন্ধন, নাগরিক সনদ ও হোল্ডিং ট্যাক্স সেবার জন্য সংশ্লিষ্ট ওয়ার্ড কাউন্সিলর কার্যালয় অথবা চসিক হেল্পলাইন <a href="tel:031-616501" style="color:var(--cargo-rust);font-weight:700;">031-616501</a>-এ যোগাযোগ করুন।
            </div>
          `),
          followUps: ['৪১টি ওয়ার্ডের তালিকা', 'পাসপোর্ট অফিস কোথায়?', `${wardHit.aliases[0]} যাব কেমনে`]
        };
      }
    }

    // 4. Hospital / Medical / Doctor / Illness queries (BEFORE Route so "জ্বর হলে কোন হাসপাতালে যাব" hits here, but skip explicit "A থেকে B" route queries like "বটতলী থেকে চমেক")
    const isExplicitFromToHospital = /(থেকে|হতে|->|\bto\b)/.test(qClean) && !/(কোন\s+হাসপাতাল|নম্বর|ফোন|হটলাইন|অ্যাম্বুলেন্স|ডাক্তার|জ্বর|অসুস্থ|রোগী|চিকিৎসা|জরুরি)/.test(qClean);
    if (!isExplicitFromToHospital && /(হাসপাতাল|চমেক|এভারকেয়ার|পার্কভিউ|ইম্পেরিয়াল|ম্যাক্স|ডাক্তার|অ্যাম্বুলেন্স|জ্বর|অসুস্থ|রোগী|চিকিৎসা|hospital|ambulance|doctor|cmch|medical)/.test(qClean)) {
      return {
        html: wrapChatgaiyaTone(`
          <div><b>চট্টগ্রামের শীর্ষ হাসপাতাল ও জরুরি হটলাইন:</b></div>
          <div style="margin-top:6px; font-size:.85rem; line-height:1.55;">
            • <b>চমেক হাসপাতাল (পাঁচলাইশ):</b> <a href="tel:031619400" style="color:var(--cargo-rust);font-weight:700;">০৩১-৬১৯৪০০</a> (২৪/৭ জরুরি বিভাগ)<br>
            • <b>এভারকেয়ার হসপিটাল:</b> <a href="tel:10663" style="color:var(--cargo-rust);font-weight:700;">10663</a><br>
            • <b>ইম্পেরিয়াল হসপিটাল:</b> <a href="tel:09612-247247" style="color:var(--cargo-rust);font-weight:700;">09612-247247</a><br>
            • <b>পার্কভিউ হসপিটাল:</b> <a href="tel:10619" style="color:var(--cargo-rust);font-weight:700;">১০৬১৯</a>
          </div>
          <div class="chat-msg-actions">
            <button type="button" class="chat-nav-btn teal" data-action="navigateFromBot" data-nav-type="scroll" data-nav-target="#hospital">হাসপাতাল ডিরেক্টরিতে যান ↗</button>
            <button type="button" class="chat-nav-btn" data-action="navigateFromBot" data-nav-type="route" data-nav-target="station->cmch">চমেক যাওয়ার রুট ↗</button>
          </div>
        `)
      };
    }

    // 5. Blood Bank / Blood Group queries (BEFORE Route)
    const bloodMatch = rawQuery.match(/\b(AB\+|AB-|A\+|A-|B\+|B-|O\+|O-)\b/i);
    if (bloodMatch || /(রক্ত|ব্লাড|ডোনার|সন্ধানী|রেড ক্রিসেন্ট|কোয়ান্টাম|বাঁধন|blood|donor)/.test(qClean)) {
      const grp = bloodMatch ? bloodMatch[1].toUpperCase() : 'all';
      return {
        html: wrapChatgaiyaTone(`
          <div><b>চট্টগ্রাম জরুরি ব্লাড ব্যাংক ও ডোনার নেটওয়ার্ক${grp !== 'all' ? ' (' + grp + ')' : ''}:</b></div>
          <div style="margin-top:6px; font-size:.85rem; line-height:1.55;">
            • <b>সন্ধানী (চমেক):</b> নম্বর যাচাই চলছে<br>
            • <b>রেড ক্রিসেন্ট (আন্দরকিল্লা):</b> <a href="tel:031620926" style="color:var(--cargo-rust);font-weight:700;">০৩১-৬২০৯২৬</a><br>
            • <b>কোয়ান্টাম ল্যাব (ঢাকা):</b> <a href="tel:01714010869" style="color:var(--cargo-rust);font-weight:700;">০১৭১৪-০১০৮৬৯</a>
          </div>
          <div class="chat-msg-actions">
            <button type="button" class="chat-nav-btn" data-action="navigateFromBot" data-nav-type="blood" data-nav-target="#blood-directory" data-nav-extra="${escapeHTML(grp)}">ব্লাড ব্যাংক সেকশনে যান ↗</button>
          </div>
        `)
      };
    }

    // 6. General Police / Fire / 999 / Emergency queries (BEFORE Route)
    if (/(পুলিশ|থানা|ফায়ার|৯৯৯|999|জরুরি|হটলাইন|র‍্যাব|কোস্টগার্ড|police|fire|emergency)/.test(qClean)) {
      return {
        html: wrapChatgaiyaTone(`
          <div><b>চট্টগ্রাম ২৪/৭ জরুরি সহায়তা ও হটলাইন:</b></div>
          <div style="margin-top:6px; font-size:.85rem; line-height:1.55;">
            • <b>জাতীয় জরুরি সেবা:</b> <a href="tel:999" style="color:var(--emergency-red);font-weight:700;">999</a> (টোল-ফ্রি পুলিশ, অ্যাম্বুলেন্স, ফায়ার)<br>
            • <b>সিএমপি সেন্ট্রাল পুলিশ কন্ট্রোল:</b> <a href="tel:01320057998" style="color:var(--cargo-rust);font-weight:700;">০১৩২০-০৫৭৯৯৮</a><br>
            • <b>আগ্রাবাদ ফায়ার কন্ট্রোল রুম:</b> <a href="tel:102" style="color:var(--cargo-rust);font-weight:700;">১০২</a>
          </div>
          <div class="chat-msg-actions">
            <button type="button" class="chat-nav-btn" data-action="navigateFromBot" data-nav-type="scroll" data-nav-target="#jaruri">জরুরি সেকশন দেখুন ↗</button>
            <a href="/emergency" class="chat-nav-btn teal">সম্পূর্ণ জরুরি ডিরেক্টরি ↗</a>
          </div>
        `)
      };
    }

    // 7. Civic Offices / Passport / Utilities queries (BEFORE Route so "পাসপোর্ট করতে কোথায় যাব" hits Passport!)
    if (kb && /(পাসপোর্ট|বিআরটিএ|ড্রাইভিং লাইসেন্স|জন্ম নিবন্ধন|ওয়াসা|বিদ্যুৎ|বিপিডিবি|গ্যাস|চসিক|passport|brta|wasa)/.test(qClean)) {
      const civicHit = kb.searchKnowledgeBase(normRaw);
      if (civicHit) {
        const entry = civicHit.entry;
        const actionBtnHtml = entry.action
          ? (entry.action.type === 'link'
              ? `<a href="${entry.action.target}" class="chat-nav-btn teal">${entry.action.label}</a>`
              : `<button type="button" class="chat-nav-btn teal" data-action="navigateFromBot" data-nav-type="${escapeHTML(entry.action.type)}" data-nav-target="${escapeHTML(entry.action.target)}">${entry.action.label}</button>`)
          : '';
        return {
          html: wrapChatgaiyaTone(`
            <div><b>${entry.title}</b> <span style="font-size:.72rem; color:var(--cargo-rust); font-weight:600;">(${entry.badge})</span></div>
            <div style="margin-top:6px; font-size:.85rem; line-height:1.55;">${entry.answerHtml}</div>
            ${actionBtnHtml ? `<div class="chat-msg-actions">${actionBtnHtml}</div>` : ''}
          `)
        };
      }
    }

    // 8. 1-Day Tour Itinerary & Casual Hangout Ideas ("আমি আজকে বেড়াতে যেতে চাই")
    const hasExplicitPlaceCount = extractPlaceMatches(qClean, kb).length;
    if (/(ট্যুর প্ল্যান|ভ্রমণ প্ল্যান|১ দিন|একদিন|ডে ট্যুর|itinerary|tour plan|day tour|ঘুরব|ঘুরবো)/.test(qClean) ||
        (/(বেড়াতে|বেড়াতে|ঘুরতে|ঘুরাইতে|বেড়াইতে|ভ্রমণ|ভ্রমনে|কোথায় যাওয়া যায়|কই যাব|picnic|hangout)/.test(qClean) && hasExplicitPlaceCount === 0)) {
      if (/(মিরসরাই|খৈয়াছড়া|মহামায়া|সীতাকুণ্ড|পতেঙ্গা|পারকি|টানেল|আনোয়ারা|সিটি|শহর|সিআরবি|ফয়স|ট্যুর প্ল্যান|১ দিন|একদিন|ডে ট্যুর)/.test(qClean)) {
        let planKey = 'sitakunda';
        if (qClean.includes('মিরসরাই') || qClean.includes('খৈয়াছড়া') || qClean.includes('মহামায়া')) planKey = 'mirsarai';
        else if (qClean.includes('পতেঙ্গা') || qClean.includes('পারকি') || qClean.includes('টানেল') || qClean.includes('আনোয়ারা')) planKey = 'patenga';
        else if (qClean.includes('সিটি') || qClean.includes('শহর') || qClean.includes('সিআরবি') || qClean.includes('ফয়স')) planKey = 'city';

        const plan = ctgDayTourPlans[planKey];
        const stepsHtml = plan.steps.map(s => `<li style="margin-bottom:4px;">${s}</li>`).join('');

        return {
          html: wrapChatgaiyaTone(`
            <div><b>${plan.title}:</b></div>
            <ul style="margin:8px 0 8px 18px; font-size:.84rem; line-height:1.5;">${stepsHtml}</ul>
            <div style="font-size:.8rem; color:var(--cargo-rust);"><b>টিপ:</b> ${plan.tip}</div>
            <div class="chat-msg-actions">
              <button type="button" class="chat-nav-btn teal" data-action="navigateFromBot" data-nav-type="scroll" data-nav-target="#upazila">১৬ উপজেলার বিস্তারিত গাইড ↗</button>
              <button type="button" class="chat-nav-btn" data-action="navigateFromBot" data-nav-type="scroll" data-nav-target="#ctg-passport">পাসপোর্টে স্কোর চেক করুন ↗</button>
            </div>
          `)
        };
      }

      const bdHour = parseInt(new Date().toLocaleString('en-US', { timeZone: 'Asia/Dhaka', hour: 'numeric', hour12: false }), 10) || 14;
      const isAfternoon = bdHour >= 14 && bdHour < 18;
      const weatherNote = (weatherLoaded && liveRainMm !== null && liveRainMm >= 2)
        ? `বৃষ্টি (${liveRainMm}mm) থাকায় খোলা সৈকতের বদলে <b>জামালখান/চকবাজার ক্যাফে, আগ্রাবাদ বা সিআরবি</b> ঘুরে দেখা আরামদায়ক হবে।`
        : isAfternoon
          ? `এখন বিকেল হওয়ার পথে — <b>পতেঙ্গা সমুদ্র সৈকতের সূর্যাস্ত, সিআরবি শিরীষতলা/বাটালি হিল, বা ডিসি পার্ক (ফৌজদারহাট)</b> এই সময়ের জন্য সেরা!`
          : `সারাদিনের জন্য চাইলে <b>সীতাকুণ্ড (চন্দ্রনাথ ও গুলিয়াখালী)</b> বা <b>কর্ণফুলী টানেল হয়ে পারকি বিচ</b>, আর শহরের ভেতরে <b>ফয়'স লেক ও সিআরবি</b> দারুণ উপভোগ্য।`;

      return {
        html: wrapChatgaiyaTone(`
          <div><b>আজকে চট্টগ্রামে বেড়ানোর সেরা সাজেশন:</b></div>
          <div style="margin-top:6px; font-size:.85rem; line-height:1.55;">
            ${weatherNote}<br><br>
            • <b>সমুদ্র ও সূর্যাস্ত:</b> পতেঙ্গা সমুদ্র সৈকত অথবা কর্ণফুলী টানেল পেরিয়ে পারকি বিচ<br>
            • <b>সবুজ প্রকৃতি ও আড্ডা:</b> সিআরবি শিরীষতলা ও বাটালি হিল (শহরের প্রাণকেন্দ্রে)<br>
            • <b>পরিবার ও শিশুদের জন্য:</b> ফয়'স লেক / চিড়িয়াখানা বা ডিসি পার্ক (ফৌজদারহাট)
          </div>
          ${renderFollowUps(['সিটি ১ দিনের ট্যুর প্ল্যান', 'পতেঙ্গা ও পারকি ডে-ট্যুর', 'জামালখান থেকে সিআরবি যাব কেমনে'])}
          <div class="chat-msg-actions">
            <button type="button" class="chat-nav-btn teal" data-action="navigateFromBot" data-nav-type="scroll" data-nav-target="#bhromon">সব পর্যটন স্পট দেখুন ↗</button>
            <button type="button" class="chat-nav-btn" data-action="navigateFromBot" data-nav-type="scroll" data-nav-target="#upazila">১৬ উপজেলা গাইড ↗</button>
          </div>
        `)
      };
    }

    // 9. Waterlogging / Tide / Rain / Flood queries
    if (/(জলাবদ্ধতা|জোয়ার|ভাটা|পানি উঠেছে|বৃষ্টি|waterlog|tide|flood)/.test(qClean)) {
      const realRain = weatherLoaded && liveRainMm !== null && liveRainMm >= 5;
      const isAlert = rainSimActive || realRain;
      return {
        html: wrapChatgaiyaTone(`
          <div><b>কর্ণফুলী জোয়ার-ভাটা ও নগর জলাবদ্ধতা তথ্য:</b></div>
          <div style="margin-top:6px;">${rainSimActive
            ? '<b>[ডেমো মহড়া চালু আছে]</b> নমুনা দৃশ্যে ভারী বর্ষণের কারণে <b>মুরাদপুর, বহদ্দারহাট, চকবাজার ও আগ্রাবাদ সিডিএ</b> নিচু সড়ক ঝুঁকিপূর্ণ দেখানো হচ্ছে।'
            : realRain
              ? `বর্তমানে ${liveRainMm}mm বৃষ্টিপাত রেকর্ড হয়েছে — নিচু এলাকায় (<b>মুরাদপুর, বহদ্দারহাট, চকবাজার ও আগ্রাবাদ</b>) পানি জমার ঝুঁকি থাকতে পারে। যাতায়াতে ফ্লাইওভার ও এক্সপ্রেসওয়ে বিবেচনা করুন।`
              : 'বর্তমানে ভারী বৃষ্টির সংকেত রেকর্ড হয়নি। তবে পোর্টালের জোয়ার-ভাটা কেবল আনুমানিক গাণিতিক হিসাব — ভারী বৃষ্টি বা জরুরি অবস্থায় স্থানীয় রাস্তার অবস্থা ও আবহাওয়া অফিস থেকে যাচাই করুন।'
          }</div>
          <div class="chat-msg-actions">
            <button type="button" class="chat-nav-btn teal" data-action="navigateFromBot" data-nav-type="scroll" data-nav-target="#tideRadarBox">জোয়ার-জলাবদ্ধতা সেকশন দেখুন ↗</button>
          </div>
        `)
      };
    }

    // 10. Commute / Route / Bus / CNG / Fare queries (uses shared extractPlaceMatches)
    const dirMatch = qClean.match(/(.+?)\s+(?:থেকে|হতে|->|➔|\bto\b)\s+(.+)/);
    const hasExplicitSeparator = Boolean(dirMatch);
    const matchedNodes = hasExplicitSeparator
      ? [...extractPlaceMatches(dirMatch[1], kb), ...extractPlaceMatches(dirMatch[2], kb)]
      : extractPlaceMatches(qClean, kb);

    // IMPORTANT: Never default to station->patenga if ZERO place nodes matched,
    // and NEVER flip an explicit "origin থেকে <unknown>" into "station -> origin"!
    if (!qClean.includes('টোল')) {
      if (hasExplicitSeparator) {
        const originSeg = dirMatch[1].replace(/(?:^|\s)(আমি|আমরা|আমার|এখন|আজ)(?=\s|$)/g, ' ').trim();
        const destSeg = dirMatch[2].replace(/(যাব|যাওয়া|যাবো|যেতে|কেমনে|কিভাবে|কীভাবে|ভাড়া|ভাড়া|কত|রুট|গাড়ি|বাস|সিএনজি|\?|।)/g, ' ').trim();
        const oHits = extractPlaceMatches(dirMatch[1]);
        const dHits = extractPlaceMatches(dirMatch[2]);

        if (oHits.length >= 1 && dHits.length === 0 && destSeg.length >= 2) {
          const originLabel = nodeMeta[oHits[0].key]?.name || oHits[0].word;
          return {
            html: wrapChatgaiyaTone(`
              <div><b>গন্তব্যটি সরাসরি রুট ম্যাপে পাওয়া যায়নি</b></div>
              <div style="margin-top:6px; font-size:.85rem; line-height:1.55;">
                • <b>শনাক্তকৃত রওনার স্থান:</b> ${escapeHTML(originLabel)}<br>
                • <b>অশনাক্তকৃত গন্তব্য:</b> "${escapeHTML(destSeg)}"<br>
                এই এলাকার জন্য সরাসরি অটোমেটেড রুট এখনও যুক্ত হয়নি। নিকটস্থ প্রধান এলাকা (যেমন: <b>খাতুনগঞ্জ, নিউ মার্কেট, চকবাজার, লালখান বাজার, হালিশহর</b>) লিখে পুনরায় চেষ্টা করুন অথবা রুট ক্যালকুলেটর ব্যবহার করুন।
              </div>
              <div class="chat-msg-actions">
                <button type="button" class="chat-nav-btn teal" data-action="navigateFromBot" data-nav-type="scroll" data-nav-target="#jatayat">রুট ক্যালকুলেটরে দেখুন ↗</button>
              </div>
            `)
          };
        }
        if (dHits.length >= 1 && oHits.length === 0 && originSeg.length >= 2) {
          const destLabel = nodeMeta[dHits[0].key]?.name || dHits[0].word;
          return {
            html: wrapChatgaiyaTone(`
              <div><b>রওনার স্থানটি সরাসরি রুট ম্যাপে পাওয়া যায়নি</b></div>
              <div style="margin-top:6px; font-size:.85rem; line-height:1.55;">
                • <b>অশনাক্তকৃত রওনার স্থান:</b> "${escapeHTML(originSeg)}"<br>
                • <b>শনাক্তকৃত গন্তব্য:</b> ${escapeHTML(destLabel)}<br>
                নিকটস্থ প্রধান মোড়ের নাম (যেমন: <b>বটতলী, আগ্রাবাদ, জিইসি, অলংকার, মুরাদপুর</b>) উল্লেখ করে জিজ্ঞাসা করুন।
              </div>
              <div class="chat-msg-actions">
                <button type="button" class="chat-nav-btn teal" data-action="navigateFromBot" data-nav-type="scroll" data-nav-target="#jatayat">রুট ক্যালকুলেটরে দেখুন ↗</button>
              </div>
            `)
          };
        }
      }

      const isOriginFollowUpReply = Boolean(
        pendingRouteDest &&
        !hasExplicitSeparator &&
        matchedNodes.length === 1 &&
        matchedNodes[0].key !== pendingRouteDest.key &&
        (/(থেকে|হতে|আছি|রওনা|এখান)\s*$/.test(qClean) || !/(যাব|যাবো|যেতে|যাই|কেমনে|কিভাবে|কীভাবে)/.test(qClean))
      );

      if (isOriginFollowUpReply || (isRouteIntent && matchedNodes.length >= 1) || matchedNodes.length >= 2) {
        let fromKey = 'station';
        let toKey = 'patenga';
        let fromCustomWord = '';
        let toCustomWord = '';
        if (isOriginFollowUpReply) {
          fromKey = matchedNodes[0].key;
          fromCustomWord = matchedNodes[0].word;
          toKey = pendingRouteDest.key;
          toCustomWord = pendingRouteDest.word;
          pendingRouteDest = null;
        } else if (matchedNodes.length >= 2) {
          fromKey = matchedNodes[0].key;
          toKey = matchedNodes[1].key;
          fromCustomWord = matchedNodes[0].word;
          toCustomWord = matchedNodes[1].word;
          pendingRouteDest = null;
        } else {
          toKey = matchedNodes[0].key;
          toCustomWord = matchedNodes[0].word;
          const needsOriginClarification = !hasExplicitSeparator &&
            !OUT_OF_CITY_OR_FIXED_HUB.has(toKey) &&
            !/(হনডে|হন্ডে|কোথায়|কোথায়|where)/.test(qClean);

          if (needsOriginClarification) {
            pendingRouteDest = { key: toKey, word: toCustomWord };
            const destShort = (nodeMeta[toKey]?.name || toCustomWord).split('/')[0].trim();
            const originCandidates = [
              { key: 'station', label: 'বটতলী স্টেশন' },
              { key: 'agrabad', label: 'আগ্রাবাদ' },
              { key: 'newmarket', label: 'নিউ মার্কেট' },
              { key: 'muradpur', label: 'বহদ্দারহাট / মুরাদপুর' },
              { key: 'gec', label: 'জিইসি' },
              { key: 'patenga', label: 'পতেঙ্গা' }
            ].filter(c => c.key !== toKey).slice(0, 4);
            const chips = originCandidates.map(c => `${c.label} থেকে ${destShort}`);

            return {
              html: wrapChatgaiyaTone(`
                <div><b>আপনি চট্টগ্রামের কোন এলাকা বা মোড় থেকে ${escapeHTML(destShort)} যাবেন?</b></div>
                <div style="margin-top:6px; font-size:.85rem; line-height:1.55;">
                  রওনার জায়গার নাম লিখুন (যেমন: <i>"আগ্রাবাদ থেকে"</i> বা <i>"হালিশহর"</i>), অথবা নিচের যেকোনো একটি মোড় সিলেক্ট করুন — সাথে সাথে সঠিক বাস/রিকশা/সিএনজি রুট ও ভাড়া বলে দিচ্ছি:
                </div>
                ${renderFollowUps(chips)}
                <div class="chat-msg-actions">
                  <button type="button" class="chat-nav-btn teal" data-action="navigateFromBot" data-nav-type="route" data-nav-target="station->${escapeHTML(toKey)}">রুট ক্যালকুলেটরে দেখুন ↗</button>
                </div>
              `)
            };
          }
          pendingRouteDest = null;
          fromKey = (toKey === 'station') ? 'gec' : 'station';
        }

        const route = buildDynamicRoute(fromKey, toKey);
        const fromHubName = nodeMeta[fromKey]?.name || fromKey;
        const toHubName = nodeMeta[toKey]?.name || toKey;
        const formatLabel = (word, hubName) => {
          if (!word || hubName.toLowerCase().includes(word.toLowerCase())) return hubName;
          return `${word} (নিকটস্থ হাব: ${hubName})`;
        };
        const fromName = formatLabel(fromCustomWord, fromHubName);
        const toName = formatLabel(toCustomWord, toHubName);

        return {
          html: wrapChatgaiyaTone(`
            <div><b>${escapeHTML(fromName)} ➔ ${escapeHTML(toName)} রুট ও ন্যায্য ভাড়া:</b></div>
            <div style="margin-top:6px; font-size:.85rem; line-height:1.55;">
              • <b>দূরত্ব ও সময়:</b> ~${route.distKm} কিমি (${route.timeNormal})<br>
              • <b>লোকাল বাস/রিকশা ভাড়া:</b> ৳ ${route.busFare}<br>
              • <b>রিজার্ভ সিএনজি ন্যায্য ভাড়া:</b> ৳ ${route.cngFare}<br>
              • <b>নির্দেশনা:</b> ${route.busSteps}
            </div>
            <div class="chat-msg-actions">
              <button type="button" class="chat-nav-btn teal" data-action="navigateFromBot" data-nav-type="route" data-nav-target="${escapeHTML(fromKey)}->${escapeHTML(toKey)}">রুট ক্যালকুলেটরে দেখুন ↗</button>
            </div>
          `)
        };
      }
    }

    // 11. Deep Info on Popular Places (Only if NOT asking for tunnel toll or history)
    const isTollOrHistory = /(টোল|ইতিহাস|নামকরণ|মুক্তিযুদ্ধ|বন্দর|toll|history)/.test(qClean);
    if (!isRouteIntent && !isTollOrHistory) {
      for (const [key, info] of Object.entries(ctgDeepPlaceInfo)) {
        const matchWords = [key, info.name.toLowerCase(), info.name.replace(" সমুদ্র সৈকত", "").toLowerCase(), info.name.replace(" লেক", "").toLowerCase()];
        const matchedDirect = matchWords.some(w => qClean.includes(w));
        const matchedFuzzy = kb && kb.fuzzyScore(normRaw, matchWords) >= 5;
        if (matchedDirect || matchedFuzzy) {
          return {
            html: wrapChatgaiyaTone(`
              <div><b>${info.name} — সম্পূর্ণ ভ্রমণ তথ্য:</b></div>
              <div style="margin-top:6px; font-size:.85rem; line-height:1.55;">
                • <b>সময়সূচি:</b> ${info.hours}<br>
                • <b>টিকিট মূল্য:</b> ${info.ticket}<br>
                • <b>জনপ্রিয় খাবার:</b> ${info.food}<br>
                • <b>থাকার ব্যবস্থা:</b> ${info.stay}<br>
                • <b>যাওয়ার সহজ রুট:</b> ${info.route}
              </div>
              <div class="chat-msg-actions">
                <button type="button" class="chat-nav-btn teal" data-action="navigateFromBot" data-nav-type="modal" data-nav-target="${escapeHTML(key)}">পূর্ণাঙ্গ ইতিহাস ও বিবরণ দেখুন ↗</button>
                <button type="button" class="chat-nav-btn" data-action="jumpToRouteForPlace" data-place-id="${escapeHTML(key)}">লোকাল বাস ও সিএনজি ভাড়া ↗</button>
              </div>
            `)
          };
        }
      }
    }

    // 12. Food / Mezban / Kala Bhuna / Restaurant queries
    if (/(মেজবান|কালাভুনা|খাবার|রেস্টুরেন্ট|রেস্তোরাঁ|ক্যাফে|শুঁটকি|দুর্রুস|হালিম|বিরিয়ানি|ফুচকা|বেলা বিস্কুট|mezban|mejban|kalabhuna|food|restaurant|cafe)/.test(qClean) || isDialectWhereFood) {
      return {
        html: wrapChatgaiyaTone(`
          <div><b>চট্টগ্রামের ঐতিহ্যবাহী খাবার ও সেরা রেস্তোরাঁ:</b></div>
          <div style="margin-top:6px; font-size:.85rem; line-height:1.55;">
            চট্টগ্রামের সিগনেচার খাবার হলো <b>মেজবানি মাংস, চনাবুট ডাল, ঐতিহ্যবাহী কালাভুনা, লইট্টা শুঁটকি, দুর্রুস কুরা ও বেলা বিস্কুট</b>।<br>
            • <b>সেরা রেস্টুরেন্ট:</b> মেজবান হাট (জিইসি/চকবাজার), হান্ডি, জামান হোটেল, রয়েল হাট, বারকোড ক্যাফে ও পতেঙ্গার তাজা সি-ফুড।
          </div>
          <div class="chat-msg-actions">
            <button type="button" class="chat-nav-btn teal" data-action="navigateFromBot" data-nav-type="scroll" data-nav-target="#khabar">খাবার ও রেস্তোরাঁ সেকশনে যান ↗</button>
          </div>
        `)
      };
    }

    // 13. Hotel / Resort / Accommodation queries
    if (/(হোটেল|রিসোর্ট|থাকার|আবাসন|রেডিসন|পেনিনসুলা|ওয়েল পার্ক|hotel|resort|radisson|peninsula|stay|room)/.test(qClean)) {
      return {
        html: wrapChatgaiyaTone(`
          <div><b>চট্টগ্রামের হোটেল ও রিসোর্ট নির্দেশিকা:</b></div>
          <div style="margin-top:6px; font-size:.85rem; line-height:1.55;">
            • <b>৫/৪-তারকা লাক্সারি:</b> Radisson Blu Bay View (লালখান বাজার), The Peninsula (জিইসি), Hotel Agrabad।<br>
            • <b>মিড-রেঞ্জ ও বাজেট:</b> Well Park Residence, Asian SR Hotel (স্টেশন রোড), Hotel Golden Inn।<br>
            • <b>ইকো-রিসোর্ট:</b> Foy's Lake Resort, Parki Beach Resort, Bhatiari Golf Resort।
          </div>
          <div class="chat-msg-actions">
            <button type="button" class="chat-nav-btn teal" data-action="navigateFromBot" data-nav-type="scroll" data-nav-target="#hotel">হোটেল ভাড়া ও বুকিং সেকশনে যান ↗</button>
          </div>
        `)
      };
    }

    // 14. Comprehensive Offline Knowledge Base (History, Dialect, Wards, 15 Upazilas, Tunnel, Port, Culture, Civic)
    if (kb) {
      const kbHit = kb.searchKnowledgeBase(normRaw);
      if (kbHit) {
        const entry = kbHit.entry;
        let actionBtnHtml = '';
        if (entry.action) {
          if (entry.action.type === 'link') {
            actionBtnHtml = `<a href="${entry.action.target}" class="chat-nav-btn teal">${entry.action.label}</a>`;
          } else {
            actionBtnHtml = `<button type="button" class="chat-nav-btn teal" data-action="navigateFromBot" data-nav-type="${escapeHTML(entry.action.type)}" data-nav-target="${escapeHTML(entry.action.target)}">${entry.action.label}</button>`;
          }
        }
        return {
          html: wrapChatgaiyaTone(`
            <div><b>${entry.title}</b> <span style="font-size:.72rem; color:var(--cargo-rust); font-weight:600;">(${entry.badge})</span></div>
            <div style="margin-top:6px; font-size:.85rem; line-height:1.55;">${entry.answerHtml}</div>
            ${actionBtnHtml ? `<div class="chat-msg-actions">${actionBtnHtml}</div>` : ''}
            ${renderFollowUps(entry.followUps)}
          `)
        };
      }
    }

    // 15. Fuzzy Search across searchIndex (103 indexed places, upazilas, universities, legends, offices)
    if (typeof searchIndex !== 'undefined') {
      const words = q.replace(/[?।,!]/g, ' ').split(/\s+/).filter(w => w.length >= 2);
      let bestItem = null;
      let bestScore = 0;

      searchIndex.forEach(item => {
        const hay = (item.title + ' ' + item.desc + ' ' + item.type + ' ' + (item.keywords || '')).toLowerCase();
        let score = 0;
        if (hay.includes(qClean)) score += 12;
        words.forEach(w => {
          if (hay.includes(w)) score += 3;
        });
        if (kb) {
          score += Math.floor(kb.fuzzyScore(normRaw, [item.title, item.type, item.keywords || '']) / 2);
        }
        if (score > bestScore) {
          bestScore = score;
          bestItem = item;
        }
      });

      if (bestItem && bestScore >= 4) {
        const isModal = bestItem.actionType === 'modal' && bestItem.modalId;
        const targetSec = bestItem.target || '#bhromon';
        const routeKey = isModal ? (placeToRouteNodeMap[bestItem.modalId] || '') : '';

        return {
          html: wrapChatgaiyaTone(`
            <div><b>${escapeHTML(bestItem.title)}</b> (${escapeHTML(bestItem.type)})</div>
            <div style="margin-top:6px; font-size:.85rem; line-height:1.55;">${escapeHTML(bestItem.desc)}। নিচের বাটনে ক্লিক করে সম্পূর্ণ তথ্য, ইতিহাস ও যাওয়ার উপায় দেখুন:</div>
            <div class="chat-msg-actions">
              ${isModal
                ? `<button type="button" class="chat-nav-btn teal" data-action="navigateFromBot" data-nav-type="modal" data-nav-target="${escapeHTML(bestItem.modalId)}">বিস্তারিত তথ্য দেখুন ↗</button>`
                : `<button type="button" class="chat-nav-btn teal" data-action="navigateFromBot" data-nav-type="scroll" data-nav-target="${escapeHTML(targetSec)}">পেজের ওই অংশে যান ↗</button>`
              }
              ${routeKey
                ? `<button type="button" class="chat-nav-btn" data-action="navigateFromBot" data-nav-type="route" data-nav-target="station->${escapeHTML(routeKey)}">রুট ও ভাড়া দেখুন ↗</button>`
                : ''
              }
            </div>
          `)
        };
      }
    }

    // 16. General Overview / Fallback with Rich Topic Suggestions
    return {
      html: wrapChatgaiyaTone(`
        <div>আপনার প্রশ্নের জন্য ধন্যবাদ! আমি চট্টগ্রামের <b>ইতিহাস ও মুক্তিযুদ্ধ, কর্ণফুলী টানেল টোল, ১৬ উপজেলা, শহরের ৪১ ওয়ার্ড, চাটগাঁইয়া ভাষা, পাসপোর্ট/ইউটিলিটি, ট্রেন, রুট ও মেজবানি খাবার</b> নিয়ে সাহায্য করতে পারি।</div>
        <div style="margin-top:6px;">নিচের জনপ্রিয় বিষয়গুলোতে ক্লিক করে দেখুন:</div>
        ${renderFollowUps(['পতেঙ্গা থেকে পাথরঘাটা যাব কেমনে?', 'চট্টগ্রামের ইতিহাস', 'কর্ণফুলী টানেল টোল', 'পাথরঘাটা কোন ওয়ার্ডে?', 'পাসপোর্ট অফিস কোথায়?'])}
        <div class="chat-msg-actions">
          <button type="button" class="chat-nav-btn teal" data-action="navigateFromBot" data-nav-type="scroll" data-nav-target="#ctg-passport">চট্টগ্রাম পাসপোর্ট</button>
          <button type="button" class="chat-nav-btn teal" data-action="navigateFromBot" data-nav-type="scroll" data-nav-target="#route-planner">রুট ও ভাড়া</button>
          <button type="button" class="chat-nav-btn teal" data-action="navigateFromBot" data-nav-type="scroll" data-nav-target="#bhromon">পর্যটন</button>
          <button type="button" class="chat-nav-btn" data-action="navigateFromBot" data-nav-type="scroll" data-nav-target="#jaruri">জরুরি সেবা</button>
        </div>
      `)
    };
  }

  // =========================================================================
  // আমার চট্টগ্রাম পাসপোর্ট ও ভাইরাল এক্সপ্লোরার ম্যাপ (Unseen Chattogram)
  // =========================================================================
  const ctgRealZonePaths = {"z_anwara":"M233.5,354.7L231.5,354.6L230.6,356.1L235.9,359.6L237,363.2L236.2,366.1L233.9,367.7L230.6,367L228.8,363.6L226.5,360.9L224.7,360.1L222.9,360.2L221.9,362.1L221.3,370.6L221.7,372.3L219.2,372L217.6,370L214.8,363.7L214.5,361.5L211.8,354.7L211.6,350.9L210.7,350.3L210.5,348.3L209.5,346.9L209.9,345.9L208,339.1L207.4,333.7L208.2,332.2L207.7,329.9L208.7,329.1L208.8,328L207.9,327.5L207.4,325.6L211.4,322.8L212.4,320.7L213.7,320.9L215.6,318.7L216.3,315L218,315.1L218.5,316.3L221,317.4L223.6,321.1L225.4,318.9L228.1,318.5L228.9,319.6L230.5,319L230.7,317.1L232.1,317L231.2,314.6L231.6,311.5L235.8,311.8L236.8,313.2L238.7,313L238.8,314.1L237.9,315.8L239.4,316.2L240.2,316.9L241.4,316.4L242.4,316.7L244.1,314.7L244.6,316.2L245.9,317L246.6,315L248.4,315.2L249.4,314L251.6,314.8L255.3,314.3L255.9,317.2L263.6,317.5L263.9,320L265.7,321.3L265.9,322.3L263.4,328.2L261.6,330.1L262,333.1L260.2,334.6L260.1,336.9L261.5,340.1L259.8,340.6L257.8,340.4L256.2,346.7L252.8,347.4L247.2,345.4L247,347L246.4,350L244,353.5L241.5,354.8L237.1,354.1L235.5,355.1Z","z_city":"M228,279.2L229,279.3L228.7,280.4L226.3,283.4L220.4,285.1L220.6,282.1L218,276.8L218.2,272.3L222.4,271L225.6,271.4L227,272.3L228.1,268.7L230.5,269.4Z M210,248.1L211,248.5L214.1,248.8L215,249.9L216,249.6L216.7,248.6L218.4,248.5L218.6,250.9L220.2,251.1L220.4,256.5L219.1,262.9L213.7,262.1L212.6,260.9L211.3,257.6L209.8,258.1L210.5,260.2L210.1,263L207.1,263.5L208,265.7L204.7,266.8L202.3,266.7L200.6,265.8L200.5,264.7L201.3,265.4L201.8,264.3L203,263.9L203.7,262.4L204,261L203.1,260L200.9,260.4L199.1,259.4L200.9,257.9L200,256L199.8,253.7L197.2,249.2L196.2,243.8L193.6,239.6L193.4,233.1L191.6,232.3L192.5,231.2L192,230.2L196.2,229.3L197.5,230.1L200.9,229.1L203.6,227.9L209.2,227.1L209.4,232.3L210.7,238.9Z M226.9,272.2L225.7,272L222.6,271L219.1,271.9L219,270.3L220.2,269.3L219.6,268.2L218.1,266.8L218,265.7L220.4,256.9L220.1,253.9L222.6,254.1L225.5,252.9L225.5,254.7L232.2,252.8L231,249L232.3,246.3L232.4,244.6L233.4,242.3L236.3,242.3L237,243.1L235.3,245L234.2,247.4L237.2,250.1L237.4,253.5L236.3,256.5L235.9,257.9L235,257.1L233.6,259L230.5,269.4L228.1,268.7Z M201.2,298.4L201,300.4L202,303.1L197.2,304.6L196.6,300.8L194,293.5L189.9,293.5L187.9,287.2L193.5,286.5L194.6,286L194.1,285.1L195.4,285.8L198.7,284.3L199.9,285.6L201.6,285.6L202.4,286.7L202.2,287.9L203.4,290.1L207.5,287.8L208.8,289.7L203.7,293.5Z M212.6,285.3L214.4,285L214.8,286.6L208.8,289.7L207.3,287.7L203.4,290.1L202.2,287.9L202.4,286.7L201.2,286.2L199.9,285.6L198.7,284.3L201.2,284.3L201.6,282.3L203.1,280.8L203.2,278.7L203.2,277.5L201.1,277.5L201,276.1L202.2,276.3L203.6,275.5L210.4,280.8L211.9,281.3L211.8,285.7Z M203.2,280.2L201.6,282.3L201.2,284.3L199,284.2L195.4,285.8L194.1,285.1L194.6,286L193.5,286.5L187.9,287.2L185.3,276.6L185.4,274.3L193.8,274.3L194.6,275.5L197.3,275.1L198,277.7L202.3,277.3L203.6,277.8Z M206.2,277.6L199.3,272.2L193.2,264.5L194.1,263.4L192.7,262.7L196,261L196.7,260L198.4,259.1L201.1,260.4L203.1,260L204,261L203.7,262.4L203,263.9L201.8,264.3L201.3,265.4L200.5,264.7L200.6,265.8L202.3,266.7L204.7,266.8L208.2,265.4L209.1,266.9L211.4,268.5L210.7,269.7L210.9,271.5L211,272.8L210.9,275.3L208.4,279.2Z M219.9,279.7L221.1,281.5L220.4,285.1L214.8,286.6L214.4,285L211.8,285.7L211.9,281.3L208.4,279.2L211.1,274.8L211,272.8L210.2,271.4L212.9,271.4L214.6,269.6L219,270.1L219.1,271.9L218,272.7L218,276.6Z M203,275.9L201,276.1L201.1,277.5L198,277.7L197.3,275.1L194.6,275.5L193.8,274.3L191.3,274.8L188.1,274.2L185.4,274.3L185.2,276.3L184.3,271.6L184.4,269.3L183.8,268.2L189.9,265.6L193.4,264.9L199.3,272.2L203.6,275.5Z M211,270.9L210.8,269.3L211.4,268.5L209.1,266.9L207.1,263.5L210.1,263L209.8,260.3L209.8,258.1L211.3,257.6L212.6,260.9L213.7,262.1L219.1,262.9L218,266.7L219.6,268.2L220.2,269.3L219.8,270.4L214.6,269.6L212.9,271.4L211,271.4Z M216.3,315.1L215.6,318.7L213.9,320.8L212.4,320.7L210.7,323.4L208.6,324.9L205.8,323.5L202.7,326.5L201.3,325.4L201.4,324.4L199.6,323L195.2,316.8L193.2,311.2L191.4,309.9L189.6,307.3L189,304.5L189.7,302.5L190,299.2L190.7,297.8L189.9,293.5L194,293.5L196.6,300.8L197.2,304.6L202,303.1L204.1,305.3L206.8,307L214.1,308.8L216.2,310.9L216.3,313.4L215.6,314.9Z","z_banshkhali":"M289.3,441.1L290,444L291.1,445L292.5,444.9L291.8,446L293.7,448.6L293.8,451.5L294.9,452.9L294.6,454.1L295.2,455.5L293.4,456.2L293.5,458L292.7,459L291.5,457.9L288.9,459.1L285.2,459L283.9,459.6L282.4,459L281.9,458L279.4,458L278.4,457.4L276.7,459L275.1,458.6L273.8,460L271.3,460.3L268.2,458.9L267.6,461.8L265.9,464L267.5,465L266,467.3L264.3,467.9L263.1,467.4L263.7,464.8L262.7,463.9L261.3,465.1L260.2,467.5L257.7,466.9L257.2,468.4L255.6,469.8L251.7,469.5L250,470L249.1,471.8L250.4,474.7L250.3,476.7L248.9,478L247.1,477.8L245.8,465.1L243.3,456.6L243.2,451.9L244.2,449.6L244,448.2L242.8,448.6L243.6,446.5L242,446.9L241,444.3L239.8,443.6L236.3,441.1L235.8,438.1L236.7,439.2L237.2,441.2L238,440.4L235.9,437.2L235,433L235.3,429L234.3,427.6L234.1,426.1L233.4,427.9L229.5,418.3L230.8,418.3L232.6,410.5L231.6,404.1L232.4,401.9L232.9,400.6L231.9,399.5L231.7,396.7L230.2,395.5L229.5,391.7L227.1,386.5L226.8,383.7L226.6,381L225.7,378.7L226.9,374.7L225.4,369.6L222.6,370L222.9,371.3L221.8,372.3L221.3,370.8L222.5,360.4L224.6,360.1L226.3,360.8L228.8,363.6L230.5,366.9L234.3,367.6L236.6,365.5L236.9,362.2L235.4,358.8L230.8,356.3L231.1,354.9L235.5,355.1L237.1,354.1L241.3,354.8L242.9,354.2L244.4,353.1L246.3,350L246.5,346.9L247.2,345.4L252.8,347.4L256.7,346.7L257.2,348.2L255.9,349.7L256.3,351.2L255.1,350.9L254,352.1L260.9,352.8L258.7,353L259.1,354.2L258.5,355.1L260.3,356.3L260.3,357.8L259.8,359.4L260.8,362.1L262.7,362.5L265.6,361.6L266.5,363.8L268.1,364.6L269.1,367.4L268.5,370.3L270.5,368.8L272.4,368.6L273,369.5L272.7,371.5L275.2,373.6L275.2,374.8L274.2,375.2L276.2,375.4L276.2,376.7L276.1,377.9L276.6,379.9L274.4,380.2L273.3,379.8L271,376.5L271.1,374.5L270,374.9L267.9,375.2L268.7,373.9L268.1,373L266.1,373L267.4,374.5L265.6,376.6L264.1,375.6L263.6,376.5L262,376.2L260.8,377.8L260.7,378.8L261.2,379.8L261.2,385.1L262.3,389.7L261.9,391.1L264.2,390.1L267.5,390.3L268.2,388.9L272.6,388.3L270.8,392.7L269.5,392.5L268.7,394.1L270,393.8L271.1,394.7L272.4,398.5L272.2,399.9L273.3,400.4L272.5,405.2L274.8,405.5L275,407L276.2,407.9L276,410.9L277.7,411.2L277,412.3L277.2,413.4L278.8,415.8L280.8,416.8L281.4,418.1L281.1,419.7L281.9,421.5L282.9,421.9L282.8,423.7L283.8,424.8L285.2,426L284.4,427.2L285.1,428.3L284.1,429.4L285.8,435.6L285.6,436.7L286.7,437.5L287,439.5L289.1,439.6Z","z_boalkhali":"M263.6,274.8L257,278.2L253.1,277.1L250.3,278.6L247.2,278.1L242,278.9L238.5,280.7L236.6,280.3L235.3,278.7L232.4,277.7L230.9,279L229.2,278.6L227.8,279.2L233.6,259L235,257.1L235.9,257.9L236.6,257.1L237.4,253.4L246.9,246.5L252.4,244.8L260.6,244.4L270.2,248.9L277.1,249.5L281.5,248L286.5,243.9L288.2,244.2L287.5,246.3L288.3,248.8L287.3,252.4L289.2,252.7L289.3,254.9L291.7,254.9L291.9,257L292.9,258.4L293.3,263.3L295.6,265.6L296.8,268.6L301.7,268.7L303.1,268.1L303.1,266.3L304.6,267.1L307,271.4L307,273.3L309.2,276.1L309.4,278.5L306.6,279.9L305.9,281.1L301.5,282.2L295.8,281L292.7,278.6L292.6,276.8L291.3,275.4L290.5,271.1L280.7,275.8L268,276.8L266.4,275.7L264.4,275.8Z","z_chandanaish":"M289.4,350L289.5,353L288,355L288.7,357.3L288.2,358.9L284.5,360.7L282.6,361L279.3,359.2L277.5,359.7L276.7,357.1L275,355.5L272.7,355.2L273.1,352.7L271.3,350.2L270.5,347.9L269.4,346.1L267.2,344.5L264.1,345.1L262.3,344.1L256.9,345.2L257.8,340.4L259.8,340.6L261.5,340.1L260.1,336L260.2,334.5L262.1,332.9L261.7,330L263.3,328.5L264.4,326.3L266.5,326.5L270.4,328.3L273.2,327.6L275,328.6L276.2,328.4L276,327.3L278.9,327.4L279,324.3L281.2,323.6L283,321.5L283,318.1L285.4,318.1L282.9,315L286.3,314.1L287.8,314.6L289.8,314.6L291,316L289.4,316.3L289.2,317.6L291,317.5L293.4,318.8L295.2,316.8L297.1,318.7L297.6,320.5L296.7,321.7L299.7,322.3L300.8,321L301.7,321.5L303.3,320.7L304.9,320.9L307.1,316.7L310.2,317.4L314.7,314.4L318.5,314.2L321.1,314.8L321.3,309.8L320.4,309L318.8,309.2L317.8,308.1L317.5,306L316,304.3L313.6,299.1L313.7,297.6L315.8,295.9L316,293L318.2,294.7L320.4,294.2L322.9,295.6L323,293L324.2,292.8L329.6,289.3L333,290.2L334.3,291.9L335.4,290.3L336.4,291.4L335.4,297.2L331.2,301.6L332.2,304.1L331.4,309.7L333.5,312.9L332.7,315.4L333.2,317.6L332.5,319.5L332.7,320.5L331.3,322.8L333.1,324.9L333.8,326.9L335.7,328.2L334.9,329.4L334.2,333.7L334.8,335.2L336.4,336.4L336.6,339L334.8,338.9L333.1,335.2L329.7,335L327.6,336.6L327.1,338.3L327.4,339.8L330.6,343.5L330.6,346.3L331.7,349.1L325.8,346.3L324.8,346.8L323.3,349.8L322.9,352.6L323.5,357.8L326.1,364.5L326,366.2L324.6,366.5L323,365.5L320.4,358L317.7,353.8L313.5,353.7L310.2,352.7L307.2,353.4L302.5,355.8L299.8,360.6L298.8,361.2L296.9,360.3L297.7,355.9L297.4,353.6L296.6,352.8L295.5,352.7L293.4,349.4L292,350.2L289.8,348.9Z","z_fatikchhari":"M231.2,181.1L230.8,187.2L229.5,188.4L226.8,187.6L227.4,181.7L225.6,181.7L223.4,185.7L219.6,187.9L219,186.3L217.9,185.9L216.4,184.2L216.9,182.9L215.4,183.4L214.8,182.5L213.5,182.4L211.7,178.5L208.7,177L209.7,170L207.9,168.8L207.9,167.5L206.9,167.3L206.4,165.9L203.5,164L203.1,161.4L200.6,159.9L198.1,156.7L196.6,157.2L196.1,158.2L194.5,157.9L194.4,160.1L193.7,160.9L194.3,162.2L192.9,162L192.1,163.1L190.5,166L188.9,166.8L188.2,168.3L185.8,170.3L182.8,168.7L182.1,167.3L180.4,167.8L179.8,166.6L178.8,167.2L177.1,165.4L175.1,166.4L172.9,166.3L169.9,161.9L167.6,160.6L167.6,159.2L164.8,158.5L163.9,157.7L162.8,158.3L158.8,158.3L157,155.4L157.7,153.4L156.6,150.9L152.2,143.7L145.3,128.2L143.4,122.3L140.9,119.1L139.3,115L136.5,110.7L135.4,108.1L135.1,105.2L132.1,98.7L132.8,96.6L134,95.2L135.8,96.1L137.4,95.3L132.4,83.6L132.1,77.9L133.8,74.3L132.9,67.4L136.5,60.3L136.3,58.9L137.6,54.3L136.7,51.9L137.3,47.2L134.6,43.6L134,40.1L134.7,38.8L132.6,37.4L132.1,35.2L132.9,33.4L136.2,30.4L135.4,28.2L137.6,25.1L136.9,23.8L138.4,24.2L140,23.4L141.9,19.5L142,17.7L143.8,17.1L143.8,13.5L145.5,14.5L146,16.9L147.6,17L148.6,16.3L147.9,15.3L150,15.9L151.2,14.9L152.9,16.9L156.2,15.3L157.6,16.7L161.1,14.3L161.4,12.8L165.4,12L167.9,14.8L168.8,12.3L170.4,14.1L171.5,20.9L173.5,24.9L175.4,25.6L174.6,26.7L174.4,28.7L175.1,29.9L174.4,31.2L175.9,31.4L174.4,32.8L174.1,34.3L173.1,38.9L173.4,40.4L172.6,42.7L173.4,44.6L173.3,46L171.3,51.1L170.8,54L171.7,55.6L174.7,57.7L175.8,57.8L175.3,59.7L177.4,60.5L178.8,59.7L179.9,60.3L181.8,60.1L183,62.6L185.4,64.2L186.3,67.8L185.7,69L185.7,71.8L187.3,73.6L187.9,75.5L189.4,76.7L188.8,78.2L189.7,83L190.7,83.3L190.8,85.1L192.1,86.8L193.4,92.3L196.2,95.8L199,96.7L198.3,98.9L200.4,100.6L200,102.7L201.9,101.3L201.7,99L203.9,98.2L204.2,95.6L205.2,93.5L207.3,92.6L209.7,92.8L211.2,94.1L215.9,93.8L215.7,94.9L214.3,96.2L214.3,99.1L215.1,99.9L216.3,99.3L217,97.1L217.5,98.4L218.6,98.7L220.2,100.8L222.6,102.2L222.1,100.6L223.6,98.7L224.3,100.9L225.7,102.4L223.5,105.4L224.2,107.5L228.9,105.1L231.2,103.2L232.7,102.9L234,103.8L235.8,103.9L236.7,104.9L236.2,106.5L236.7,107.8L238.5,108.4L239,109.4L238.3,110.5L236,108.8L235,109L231.9,123.7L234.4,132.2L237.4,132.1L239.9,134.2L242.1,133.3L244.2,131.3L245.8,132.5L248.2,130.9L249.9,131.3L251.8,134L251.3,137.8L250.6,139.1L254.8,140.4L254.9,141.6L257.2,143.8L254,148.7L249.8,148.5L249.6,144.9L247.3,144.4L246.6,146.3L246.9,148.2L245.1,148.8L244.2,150.5L244.9,152.1L243.8,153.8L245.9,154.2L245.7,155.8L246.6,157.2L244.5,158.2L245.4,159.1L243.9,159.9L245.5,160.2L245.8,161.9L244.4,162.3L245,163.9L243,163.3L240.3,163.7L241,165.8L239.4,165L240.4,167.6L239.3,168.7L238.6,167.7L238.3,169.8L236.8,170.5L235.9,173.7L234.5,173.2L232.5,174.4Z","z_hathazari":"M219.6,250.9L218.6,250.9L218.4,248.5L216.7,248.6L216,249.6L215,249.9L214.1,248.8L211.2,249.2L209.9,248.1L210.7,238.9L209.4,232.3L209.2,227.1L203.6,227.9L201.6,229.5L197.5,230.1L196.2,229.3L192.7,230.4L191.2,229.6L189.8,226.4L187,223.7L186.6,222.2L186.5,220.9L189,220.2L190.2,219.1L190.8,215.7L186.9,212.9L187,207.9L184.7,204.9L183.2,200.2L180.9,198.1L180.4,195.3L178.8,191.9L177.2,192.1L176.4,193.1L174.6,192.3L174.2,189.9L173,187.9L173,186.1L171.3,182.8L170.2,181.9L169.4,177.2L168,178.6L165.3,169.5L162.5,162L159,158L162.8,158.3L163.9,157.7L164.8,158.5L167.6,159.2L167.6,160.6L169.9,161.9L172.6,166.2L175.1,166.4L177.1,165.4L178.8,167.2L179.8,166.6L180.4,167.8L182.1,167.3L182.8,168.7L185.9,170.3L187.6,168.6L188.6,169.1L188.9,166.8L190.5,166L191.8,162.3L192.9,162L194.3,162.2L193.7,160.9L194.4,160.1L194.5,157.9L196.1,158.2L196.6,157.2L198.1,156.7L200.6,159.9L203.1,161.4L203.5,164L206.4,165.9L206.9,167.3L207.9,167.5L207.9,168.8L209.7,170L208.7,177L211.7,178.5L213.5,182.4L214.8,182.5L215.4,183.4L216.9,182.9L216.4,184.2L217.9,185.9L219,186.3L219.6,187.9L219.6,189.5L217.5,191.7L219.2,190.3L219.2,192.9L220.5,194.2L218.1,195.6L219.6,196L219.5,197.7L220.4,198.4L220.7,199.8L219.3,200L219.1,198.2L217.7,200.6L221.6,204L224.2,204.2L222,204.6L221.2,205.7L218.4,207.4L217.7,209.6L218.4,211.8L220.8,212.6L222.5,211.8L227.2,211.2L228.2,212.4L231,211L232.2,211.1L230.3,214.3L232.2,215L231.8,218L233.2,218.3L233.9,219.1L233,225.1L235.7,225.1L235.3,226.2L233,226.3L231.4,224.5L228.1,224.5L225.2,227.2L227.6,226.6L229.3,227.8L232.3,227.7L232,229.2L232.8,230.5L231.6,232.3L232.2,233.7L231.6,234.7L230.2,234L229.7,231.2L230.3,229.9L228.2,230L226.3,229L225.5,232.6L227.1,233.7L227,236.2L228.7,237L228.9,239.1L230.5,239.5L231.6,241.2L233.4,241.6L233.3,243.4L232.5,244.3L232.2,246.7L231.1,248.5L231.2,250.2L232.6,252.4L225.5,254.7L225.5,252.9L222.6,254.1L220.4,253.9L220.2,251.2Z","z_lohagara":"M334.5,457.1L333.6,458.2L331,458.2L328.3,460L326,458L324.4,457.4L324.1,455.1L322,454.7L321.5,453.8L321.9,451.2L323.3,450.6L322.4,449.1L324.5,447.7L324,446.4L320.4,447.6L319.6,450.4L316.6,451.7L315.3,450.1L314.8,451.6L313.7,451.4L312.5,450L311.1,450.4L309.7,452.1L307.8,451L305.4,453.7L304.1,455.6L303.1,455.8L301.8,457.5L300.7,450.8L298.9,451.6L298.3,453.2L295.6,451.3L293.8,450.9L293.7,448.6L291.8,446L292.5,444.9L291.1,445L290,443.9L289.3,442.4L289.1,439.6L287,439.5L286.7,437.5L285.6,436.7L285.8,435.6L284.1,429.5L284.3,428.5L284.4,427.2L285.2,426L283.8,424.8L282.8,423.7L282.9,421.9L281.9,421.5L281.1,419.7L281.4,418.1L280.8,416.8L278.8,415.8L277.5,413.6L284.5,413.4L286.6,411.4L289,411.6L289.4,410.3L288.7,408.5L289.1,407.4L290.4,407.4L292,406.1L294.2,406.6L297.5,403.9L299.3,406L299.4,408L300.4,408.1L301.5,408.9L302.6,410L305,414.3L308.9,413.9L306.8,411.1L307.6,409.7L306.9,407.2L305.4,405.8L305.6,403.8L306.5,405L307.9,405.3L308.6,404L310,403.4L311,403.5L312.8,401.2L313.6,402L314.6,401.3L315.4,397.6L316.4,397.3L316.8,395.4L315.9,394.8L319.5,393.1L318.3,390.7L320.1,389.1L321.5,388.9L321.3,387.5L322.2,388.1L324,388L324.4,389.2L326.7,390.1L328.4,390.2L329.9,389.1L331.9,389.1L332.5,390.8L333.8,391.3L334.9,393.4L337.9,394.2L341.5,391.8L346,393L345.5,395.9L343.2,397.7L343.1,399.5L341.5,400.2L340.3,401.7L342.2,401.8L344.1,403.9L343.9,405.3L344.9,404.9L346.5,409.5L348.3,407.6L351.6,409.6L353.4,411.8L356,411.8L355.7,416.1L356.9,415.6L357.7,416.4L359.9,416L361.1,417.1L360.6,419.2L356.1,419.5L356.1,422.8L355.4,423.9L356.6,424L357.9,425.8L358.8,428.1L360.1,429L359.9,430.9L357.9,431.3L354.3,434.9L352.9,435.3L351.9,438.7L353.1,438.6L350,439.9L349,441L348,442.3L346.2,442.4L345.3,443.4L345.1,441.6L342.3,440.9L339.8,442L339.6,443.1L340.9,444L341.2,446.2L340.7,447.3L342.3,447.4L341.8,450.2L344.1,454.2L345.3,454L345.5,456.5L343.9,456.5L342.9,457.3L341.4,456L339.1,456.4L336.3,457.8Z","z_mirsarai":"M119.8,136.7L118.3,137L116,136.7L114.6,138L105.8,141.8L99.9,137.9L97.7,135.5L86.6,131.3L79.3,126.8L75.3,122.8L71.7,115.6L71.8,111.6L73.7,110.3L75,107.1L75.9,106.2L74.8,106.2L73.6,108.9L71.4,110.6L70.2,100.5L66.6,90.8L67.7,86L73.6,78.3L74.1,74.9L75.3,71.6L75.1,65.9L78.5,60L78.6,58.3L77.8,57.4L74.1,57.9L73.6,52.3L75.2,50.3L73.2,49L72.7,47.8L75.6,48.1L86,47.1L87.6,47.2L88.9,48.2L93,47.9L93.7,45.7L100.4,42.9L101,41.3L100.1,38.2L103.2,36.3L103,34.7L102.1,33.6L97.9,31.9L97.8,30.8L98.9,29.1L100,28.8L102.2,31.2L103.2,31.3L105.6,27.1L103.6,26.4L104.7,25.2L108.5,27.4L111,26.5L113.5,29.2L113.9,26.2L117.8,23.6L117.7,21.6L122.9,16.8L123.9,18.6L125.6,17.4L125.5,19.5L128.8,19L128.5,21.3L129.5,22.1L127.9,23.4L126.5,25.9L127.4,26.6L129.9,25.3L129.2,27.9L131.8,26.9L132.7,27.7L131.5,28.1L131.5,29.6L132.9,30.4L132.9,32.2L132.1,35.1L132.3,36.6L133.3,38.3L134.6,38.7L134,40.1L134.4,43.1L135.6,45.5L137.3,47.2L136.7,51.9L137.6,54L137.5,55.4L136.3,58.9L136.5,60.3L132.9,67.4L133.8,74.3L132.1,77.9L132.4,83.6L137.4,95.3L135.8,96.1L134,95.2L132.8,96.6L132.1,98.7L135.1,105.2L135.4,108L136.4,110.4L139.3,115L140.9,119.1L143.4,122.3L146.6,131.2L142.7,132.2L141.2,134.3L139.5,134.3L139.1,135.4L138,137.9L137.1,137L135.6,138.1L131.8,138.3L131.4,137L128.5,136.5L127.3,138.5L128.4,139L129.4,141.8L131.4,141.2L132.7,143.3L129.2,143.5L126.8,144.4L126,145.4L124.9,144L123.2,139.9L121.8,139.5L120.2,138.6Z","z_karnaphuli":"M230.1,319.1L228.9,319.6L228.1,318.5L225.4,318.9L223.6,321.1L222.2,318.7L221,317.4L218.5,316.3L218,315.1L215.6,314.9L216.4,312L215.6,309.9L214.1,308.8L206.8,307L202.5,303.9L201,300.4L201.7,296.6L203.7,293.5L211,288.1L226.3,283.4L227.7,282.2L229.2,278.6Z","z_patiya":"M265.3,324.3L265.9,321.9L263.9,320L263.6,317.5L256.6,317.9L255.3,314.3L251.6,314.8L249.4,314L248.4,315.2L246.6,315L245.9,317L244.6,316.2L244.1,314.7L242.4,316.7L241.4,316.4L240.2,316.9L239.4,316.2L238.4,316.5L238.2,314.6L239.4,314.6L238.7,313L236.7,313.2L235.1,311.6L231.5,311.6L231.2,314.6L232.1,317L230.7,317.1L230.6,318.9L230.1,278.8L232.2,277.7L235.3,278.7L236.6,280.3L238.5,280.7L242,278.9L247.2,278.1L250.3,278.6L253.1,277.1L257,278.2L263.8,274.7L264.3,275.8L266.4,275.7L268,276.8L280.7,275.8L290.5,271.1L291.3,275.4L292.6,276.8L292.7,278.6L295.8,281L301.5,282.2L305.9,281.1L306.8,279.9L309.2,279.2L309.2,280.6L311,283.7L312.4,284.3L312.7,289.4L314.4,289.8L315.4,291.6L315.1,292.6L315.8,295.9L313.7,297.6L313.6,299.1L316,304.3L317.5,306L317.8,308.1L318.8,309.2L320.4,309L321.3,309.8L321.2,314.7L314.7,314.4L310.2,317.4L307.8,317.4L304.9,320.9L303.3,320.7L301.7,321.5L300.8,321L299.7,322.3L296.7,321.7L297.6,320.5L296.7,319.3L295.2,316.8L293.5,318.1L291,317.5L289.3,317.7L289.3,316.3L290.9,315.8L289.9,314.6L287.8,314.6L286.9,313.4L282.8,314.4L285.4,318.1L283,318L283,321.6L281.2,323.6L279,324.3L278.9,327.4L276,327.3L276.2,328.4L275.4,329.5L273.2,327.6L270.4,328.3L266.5,326.5L264.4,326.3Z","z_rangunia":"M336.8,288.6L336.8,289.9L335.4,290.3L334.4,291.8L333,290.2L329.6,289.3L324.2,292.8L323,293L322.9,295.6L320.4,294.2L318.2,294.7L315.1,292.6L315.4,291.6L314.3,289.8L312.7,289.4L312.4,284.3L311,283.7L309.2,280.8L309.3,276.2L307,273.3L307,271.4L304.5,268L303.1,266.3L303.1,268.1L301.7,268.7L296.8,268.7L295.6,265.6L293.3,263.3L292.9,258.4L291.9,257L291.7,254.9L289.3,254.9L289.2,252.7L287.2,252.2L288.3,248.8L287.5,246.3L288.2,244.1L286.4,243.9L281.5,248L277.1,249.5L270.6,249L265.7,246.7L265.1,244.2L266.2,240.5L266,238.6L268.7,238L269.5,238.9L271,237L270,237.5L270.8,236.3L272.1,237.3L273.9,236.6L274.1,235.1L272.7,235L273.2,232.8L272.4,231.8L271.2,231.9L271.6,230L270.3,229.3L270.9,228.2L273.2,227.2L271.8,227.6L270.6,221.5L271.9,220.2L274.2,220.2L275.6,219.2L277.6,219.7L280.6,218.2L281.2,214.7L282.5,213.9L285,213.8L285,210.8L287.1,209.6L285.5,206L286.6,204.4L288.5,204L288.8,202.6L288.3,200.8L288.4,199.4L287,198.7L286.6,196.4L287.2,195.5L284.5,193.4L285.5,185L284.1,184.6L284.4,183.4L281.4,180.1L281.1,177.7L282.5,175.1L283.8,170.2L287.9,167.9L289.6,168.3L290.8,167.7L290.6,165.3L292.9,164.5L292.5,162.8L294.4,164L294.3,167.5L296.4,167.6L296.1,169.3L298.4,167L299.7,166.9L301.8,166.1L305.4,166.1L306,168.4L309.5,168.3L309.3,171.6L307.7,173.9L307.8,174.9L309.7,174.5L311.3,177.8L314.8,179.3L316.4,181.7L318.6,184.8L318.6,187.6L316.6,189.5L319,189.4L320.1,194.1L319.2,195.5L320.2,198.8L319.9,201.1L322.8,200.6L325.3,206.8L325.6,208.5L325,209.8L325.7,213.2L327.9,216.5L328.1,220.6L329.7,222.1L328.4,224.2L329.9,226.1L329.9,228.2L327.7,230.4L332.3,234L331.8,238.1L333.3,239.5L331.4,239.9L330.8,241.9L327.4,242L326,245.1L323.2,245L323.2,247.2L324,248L316.7,254.5L318.6,258.4L320.1,258L322.1,263.3L323.1,264.2L323.2,265.3L324.4,265.9L324.7,268.4L329,267L332.2,268.1L331.3,269.7L332,273.2L330,273.3L329.1,274.1L329.6,275.5L330.8,275.2L334.5,276.2L334.4,281.7L333.6,282.4L336.4,282.7L337.8,286.4Z","z_raozan":"M235.2,245.2L236.7,244.3L237,243.1L236.3,242.3L233.4,242.3L231.3,240.9L230.5,239.5L228.9,239.1L228.7,237L227,236.2L227,233.6L225.5,232.8L226.3,229L228.2,230L229.9,229.3L229.7,231.2L230.2,234.2L231.4,234.7L232.2,233.7L231.6,232.6L232.7,231.2L232,229.2L232.2,227.4L229.3,227.8L227.6,226.6L225.8,227.6L227.9,224.6L231.4,224.5L233,226.3L235.6,225.8L235.4,224.8L233,225.1L233.9,219.1L233.2,218.3L231.9,218.1L232.2,215.2L230.3,214.2L232.3,211.2L231,211L228.2,212.4L227.2,211.2L222.5,211.8L221.3,212.6L218.6,212.1L217.7,209.6L218.4,207.4L221.2,205.7L222,204.6L224,204.8L221.6,204L219.2,201.4L217.8,200.7L219.1,198.2L219.2,200L220.6,200L220.4,198.4L219.5,197.7L219.6,196L218.1,195.6L220.5,194L219.2,192.9L219.9,190.3L218.2,191.8L219.6,189.5L219.6,187.9L223.4,185.7L224.7,183L226.8,181L226.8,187.7L229.5,188.4L230.8,187.2L231.4,178.5L232.2,177.3L232.5,174.4L234.5,173.2L235.3,173.9L236.3,173.4L236.8,170.5L238.3,169.8L237.9,168.1L239.3,168.7L240.4,167.5L239.4,165L241,165.8L240.3,163.7L243.1,163.3L244.9,163.9L244.4,162.2L245.8,161.8L245.5,160.2L243.8,160L245.4,159.1L244.5,158.2L246.6,157.7L245.7,155.8L246,154.5L243.8,153.8L244.9,152.1L244.3,149.9L245.5,148.5L246.9,148.2L246.7,146.2L247.5,144.2L249.6,144.9L249.8,148.5L254,148.7L254.1,150.2L253.1,150.6L254.2,151.4L255.6,155.2L255.1,156.8L255.8,158L254.9,158.6L256,160.8L255.6,162.3L257.9,167.4L256.6,168.4L259,170.8L259.2,172.6L260.6,173.5L260.4,176L262,176.3L261.7,178.4L262.8,179.6L262.4,181.5L264.3,182.8L263.6,184.4L264.6,185.6L263.3,186.5L265,186.9L265.5,188L265.1,189.3L266.5,190.9L266,192.6L267.2,193.8L266.1,195.2L267.6,196.6L267.3,197.9L268.4,199.2L268.3,202.1L269,204.1L268,205.5L269.6,205.5L269.5,207.5L270.6,210.2L269,210.6L268.7,211.7L267.6,215.4L269.7,217.4L271.2,216.4L272.9,217.3L273.8,216.6L274.8,217.5L271.7,218.1L271.6,220.3L270.6,221.6L271.2,226L271.8,227.6L273.2,227.2L270.9,228.2L270.2,229.2L271.6,230L271.2,231.9L272.4,231.8L273.2,232.8L272.8,235.1L274.1,235.4L273.6,237L272,237.3L271,236.3L269.8,237L271,237L270,238.7L268.7,238L266,238.6L265.7,239.8L265.1,244.2L265.7,246.7L260.6,244.4L252.1,244.8L246.9,246.5L237.4,253.4L237.2,250.1L234.2,247.4Z","z_sandwip":"M80.1,253.6L78.8,253.7L78.2,252.8L77.6,249L74.4,245.2L70.1,237.3L66.2,232L65.2,228.1L59.3,213.7L56.6,204L57.5,202.9L55.2,189.5L57.3,187.2L55.5,188.4L52.6,182.3L53.5,180.5L55.7,181.2L53.2,179.4L53.7,176.9L55.7,173.1L58,171.8L59.6,174.3L60.7,173.7L58.8,171.5L66.6,166.2L68.8,165.5L73,167.8L75.7,170.2L76.4,172L80.8,176.6L89.8,188.3L104.5,212.7L106.5,214.5L109.2,221L113.3,228L113.7,231.9L115.3,234L114.3,235.4L115.4,236.4L115,238.2L115.3,241.2L114,244.1L114.5,250.8L111.6,253.8L109.8,254.9L104,255.9L100.9,257.3L99.1,259.2L95.9,258.6L94.5,259.6L92.3,259.9L84,255.5L80.9,254.7Z M51.9,149.6L52.2,151.3L48.7,165.3L47.2,168.3L45.4,169.7L44.1,169L43.6,167.5L42.3,167.9L38,164.6L37.2,163.7L37.4,162.2L35.8,163.2L35.1,162.3L28.6,160.2L27.9,159.4L26.9,160L25.5,159.5L23.6,157.3L22.8,156.3L18.9,151.9L22,149.1L27,141.4L28.7,136.9L30.5,125.6L34.5,128L35.7,129.5L37.7,132L38.3,133.8L39.9,134.7L40,136.7L38.9,139.8L34.6,145.1L35.5,146.9L37.8,148.1L35.8,145.1L37.6,143.4L38.9,140.9L41.2,139L43.5,140L43.2,141.3L44.8,140.3L44.7,142.3L45.8,142L47.8,144L48.8,143.6L51.4,147.4Z","z_satkania":"M277.3,413.5L277,412.3L277.7,411.2L276,410.9L276.2,407.9L275,407L274.8,405.5L273.2,405.8L273.3,400.4L272.2,399.9L272.4,398.5L271.1,394.7L270,393.8L268.7,394.1L269.5,392.5L270.8,392.7L272.6,388.3L268.2,388.9L267.5,390.3L264.2,390.1L261.9,391.1L262.3,389.7L261.2,385.1L261.2,379.8L260.8,377.8L262.6,376.9L263.6,376.5L264.1,375.6L265.6,376.6L267.4,374.4L266.1,373L267.2,373.4L268.1,374.4L269.4,375.1L271.1,374.5L271,376.5L273.3,379.8L274.4,380.2L276.2,380.5L276.1,377.9L277,377.1L276.2,375.4L274.2,375.2L275.2,374.8L275.2,373.6L272.7,371.5L273,369.5L272.4,368.6L270.5,368.8L268.5,370.3L269.1,367.4L268.1,364.6L266.5,363.8L265.6,361.6L263.2,361.7L260.8,362.1L259.8,359.4L261.2,358.1L260.3,356.3L258.5,355.1L259.1,354.2L258.7,353L260.4,353.3L254,352.1L255.1,350.9L256.3,351.2L255.9,349.7L257.2,348.2L256.4,346.6L256.9,345.2L262.3,344.1L263.9,344.2L267.2,344.5L269.4,346.1L269.9,348.1L271.3,350.2L273.1,352.7L272.7,355.2L275,355.5L276.7,357.1L277.5,359.7L279.3,359.2L282.6,361L284.5,360.7L288.4,358.7L288.7,357L288,355L289.5,353L289.2,351.2L289.8,348.9L292,350.2L292.5,349.3L293.5,349.5L295.5,352.7L296.6,352.8L297.4,353.8L297.7,355.9L296.9,360.3L298.4,361.1L299.8,360.7L302.7,355.6L307.2,353.4L310.2,352.7L313.5,353.7L317.4,353.7L318.6,354.5L320,357.1L323,365.4L325.3,366.5L326.3,365.3L323.5,357.8L322.9,352.6L323.3,349.8L324.8,346.8L325.8,346.3L330.8,349.6L330.6,346.3L330.6,343.5L327.7,340.3L327.1,338.3L327.8,336.4L328.8,335.4L331.6,334.6L333,334.9L334.6,338.7L338.4,340L341.5,344.4L340.5,346.1L341.1,347.4L339.4,349.7L338.5,350.2L338.2,351.4L340.3,353.6L340.7,358.8L343.2,359L343.9,359.9L343.5,360.9L343.4,362.9L341.8,364.2L341.6,365.3L340.1,365.8L340.6,368.8L342.6,369.1L342.4,370.4L344,370.9L344.9,373L343.6,376.4L341.2,376.9L340.2,378.2L338.9,378.1L338.2,380.2L336.1,380.9L335.2,379.5L334.2,381.2L333.2,381L333.7,382.1L334,383.2L335.9,383.1L337.6,384.3L338.9,383.7L341.4,384.7L340.7,386.8L338.4,388.7L338,390.5L341.4,390.3L341.5,391.8L337.9,394.2L334.9,393.4L333.8,391.3L332.5,390.8L331.9,389.1L329.9,389.1L328.4,390.2L326.7,390.1L324.4,389.2L324,388L322.2,388.1L321.3,387.5L321.5,388.9L320.1,389.1L319.2,390.6L319.6,392.2L315.9,394.8L316.8,395.4L316.7,396.4L315.4,397.6L314.6,401.3L313.6,402L312.8,401.2L311,403.5L310,403.4L309.3,404.6L307.9,405.3L306.5,405L306.5,403.4L305.4,405.8L306.9,407.2L307.6,409.7L306.8,411.1L308.9,413.9L305,414.3L302.6,410L301.5,408.9L300.4,408.1L299.4,408L299.3,406L297.5,403.9L294.2,406.6L292,406.1L290.5,406.5L289.1,407.4L288.7,408.5L289.4,410.3L289,411.6L286.6,411.4L284.5,413.4Z","z_sitakunda":"M197.2,248.9L199.8,253.7L199.8,255.3L200.9,257.9L199.1,259.4L196.5,259.3L196,261L192.8,262.6L194.1,263.4L193.2,265L190.4,265.5L183.8,268.2L183.9,265.6L183.1,264.4L183.5,263.3L181.3,260.1L182,259L181.2,255.5L181,254.2L179.9,252L179.9,249.8L175.7,244.6L175.5,243.4L177.2,241.6L175.4,240.8L173.7,238.4L172.9,234.7L171.5,233.5L171.8,231.9L171,229.7L169.8,228.6L170.7,227.3L168.9,224.2L169.2,222.3L167.8,219.6L167.9,218.6L166.5,217.8L164.6,215L162.4,210.9L162.5,209.5L160.1,207.1L159.6,205.8L157.9,204.9L157.1,202L154.4,199.3L152.5,195.5L148.1,191.3L148,190.1L146.2,188.8L145.1,187.1L143.9,186.3L141.2,184.3L140.2,182.1L138.8,181.5L135.9,177.8L131,173.8L126.7,169.1L123.9,165.6L124.9,164.3L123.8,161.9L122.7,161.9L119.6,157.6L119.6,156.4L118,155.3L116.7,152.9L111.3,146.7L106,141.8L114.6,138L116,136.7L117.7,136.3L119.2,136.3L120.2,138.6L121.7,138.9L123.5,139.4L124.9,144L126,145.4L126.8,144.4L129.2,143.5L132.7,143.3L131.4,141.2L129.4,141.8L128.4,139L127.3,138.5L128.5,136.5L131.4,137L131.8,138.3L135.6,138.1L137.1,137L138,137.9L138.2,135.6L139.5,134.3L141.2,134.3L142.7,132.2L146.6,131.2L152.2,143.7L156.9,151.6L157.7,153.5L157,155.4L159,158.5L162.5,162L165.3,169.5L167.3,178.3L169.4,177.2L170.2,181.9L171.3,182.8L173,186.1L173,187.9L174.2,189.9L174.6,192.3L176.4,193.1L177.2,192.1L178.8,191.9L180.4,195.3L180.9,198.1L183.2,200.2L184.7,204.9L187,207.9L186.9,212.9L190.8,215.7L190.2,219.1L189,220.2L186.7,220.6L186.6,222.9L189.8,226.4L191.2,229.6L192.4,230.7L191.7,232.3L193.2,232.6L193.6,239.6L196.2,243.8Z"};

  const passportGroups = [
    {
      id: 'zone',
      title: '১৭টি অঞ্চল (চট্টগ্রাম মহানগর + ১৬টি উপজেলা)',
      subtitle: 'যে অঞ্চলগুলো আপনি ঘুরেছেন তাতে ক্লিক করুন',
      items: [
        { id: 'z_city', label: 'চট্টগ্রাম সিটি', short: 'চট্টগ্রাম সিটি', popular: true },
        { id: 'z_mirsarai', label: 'মিরসরাই', short: 'মিরসরাই', popular: true },
        { id: 'z_fatikchhari', label: 'ফটিকছড়ি', short: 'ফটিকছড়ি', popular: false },
        { id: 'z_fatikchhari_uttar', label: 'ফটিকছড়ি উত্তর (নতুন উপজেলা)', short: 'ফটিকছড়ি উত্তর', popular: false },
        { id: 'z_sitakunda', label: 'সীতাকুণ্ড', short: 'সীতাকুণ্ড', popular: true },
        { id: 'z_sandwip', label: 'সন্দ্বীপ', short: 'সন্দ্বীপ', popular: false },
        { id: 'z_hathazari', label: 'হাটহাজারী', short: 'হাটহাজারী', popular: true },
        { id: 'z_raozan', label: 'রাউজান', short: 'রাউজান', popular: false },
        { id: 'z_rangunia', label: 'রাঙ্গুনিয়া', short: 'রাঙ্গুনিয়া', popular: false },
        { id: 'z_boalkhali', label: 'বোয়ালখালী', short: 'বোয়ালখালী', popular: false },
        { id: 'z_karnaphuli', label: 'কর্ণফুলী', short: 'কর্ণফুলী', popular: true },
        { id: 'z_anwara', label: 'আনোয়ারা', short: 'আনোয়ারা', popular: true },
        { id: 'z_patiya', label: 'পটিয়া', short: 'পটিয়া', popular: true },
        { id: 'z_chandanaish', label: 'চন্দনাইশ', short: 'চন্দনাইশ', popular: false },
        { id: 'z_satkania', label: 'সাতকানিয়া', short: 'সাতকানিয়া', popular: false },
        { id: 'z_banshkhali', label: 'বাঁশখালী', short: 'বাঁশখালী', popular: true },
        { id: 'z_lohagara', label: 'লোহাগাড়া', short: 'লোহাগাড়া', popular: false }
      ]
    },
    {
      id: 'nature',
      title: 'শীর্ষ পাহাড়, ঝর্ণা, সৈকত ও পর্যটন স্পট (২৪টি)',
      subtitle: 'চট্টগ্রামের পর্যটন সেকশনের সকল আকর্ষণ',
      items: [
        { id: 'n_patenga', label: 'পতেঙ্গা সমুদ্র সৈকত', short: 'পতেঙ্গা বিচ', popular: true },
        { id: 'n_parki', label: 'পারকি সমুদ্র সৈকত', short: 'পারকি বিচ', popular: true },
        { id: 'n_guliakhali', label: 'গুলিয়াখালী সি বিচ', short: 'গুলিয়াখালী', popular: true },
        { id: 'n_banshkhali_beach', label: 'বাঁশখালী সমুদ্র সৈকত', short: 'বাঁশখালী সৈকত', popular: false },
        { id: 'n_karnaphuli_naval', label: 'কর্ণফুলী নদী তীর ও নেভাল', short: 'নেভাল একাডেমি', popular: true },
        { id: 'n_chandranath', label: 'চন্দ্রনাথ পাহাড় ও মন্দির', short: 'চন্দ্রনাথ চূড়া', popular: true },
        { id: 'n_batali', label: 'বাটালি হিল ও জিলানী পার্ক', short: 'বাটালি হিল', popular: true },
        { id: 'n_dchill', label: 'ডিসি হিল ও নজরুল চত্বর', short: 'ডিসি হিল', popular: false },
        { id: 'n_crb_hill', label: 'সিআরবি পাহাড়ি এলাকা ও শিরীষতলা', short: 'সিআরবি পাহাড়', popular: true },
        { id: 'n_tigerpass', label: 'টাইগার পাস টিলা ও ড্রাইভওয়ে', short: 'টাইগার পাস', popular: false },
        { id: 'n_khoiyachora', label: 'খৈয়াছড়া ঝর্ণা (মিরসরাই)', short: 'খৈয়াছড়া ঝর্ণা', popular: true },
        { id: 'n_napittachora', label: 'নাপিত্তাছড়া ঝর্ণা ট্রেইল', short: 'নাপিত্তাছড়া', popular: false },
        { id: 'n_sahasradhara', label: 'সহস্রধারা ঝর্ণা (সীতাকুণ্ড)', short: 'সহস্রধারা ঝর্ণা', popular: false },
        { id: 'n_suptadhara', label: 'সুপ্তধারা ঝর্ণা (ইকোপার্ক)', short: 'সুপ্তধারা ঝর্ণা', popular: false },
        { id: 'n_jhorjhori', label: 'ঝরঝরি ঝর্ণা ট্রেইল (পন্থিছিলা)', short: 'ঝরঝরি ট্রেইল', popular: false },
        { id: 'n_foyslake', label: "ফয়'স লেক ও সি ওয়ার্ল্ড", short: "ফয়'স লেক", popular: true },
        { id: 'n_mohamaya', label: 'মহামায়া লেক ও কায়াকিং', short: 'মহামায়া লেক', popular: true },
        { id: 'n_bhatiari', label: 'ভাটিয়ারী লেক ও সানসেট পয়েন্ট', short: 'ভাটিয়ারী লেক', popular: true },
        { id: 'n_sitakunda_eco', label: 'সীতাকুণ্ড ইকোপার্ক ও বোটানিক্যাল গার্ডেন', short: 'সীতাকুণ্ড ইকোপার্ক', popular: false },
        { id: 'n_banshkhali_eco', label: 'বাঁশখালী ইকোপার্ক ও ঝুলন্ত সেতু', short: 'বাঁশখালী ইকোপার্ক', popular: false },
        { id: 'n_hazarikhil', label: 'হাজারীখীল বন্যপ্রাণ অভয়ারণ্য', short: 'হাজারীখীল', popular: false },
        { id: 'n_dc_park', label: 'ডিসি পার্ক ফৌজদারহাট (টিউলিপ মেলা)', short: 'ডিসি পার্ক', popular: true },
        { id: 'n_ctg_zoo', label: 'চট্টগ্রাম চিড়িয়াখানা (খুলশী)', short: 'চট্টগ্রাম চিড়িয়াখানা', popular: true },
        { id: 'n_butterfly', label: 'বাটারফ্লাই পার্ক (পতেঙ্গা)', short: 'বাটারফ্লাই পার্ক', popular: false }
      ]
    },
    {
      id: 'heritage',
      title: 'ঐতিহ্য, মেলা ও আইকনিক অভিজ্ঞতা (৮টি)',
      subtitle: 'চাটগাঁর ঐতিহাসিক মেলা, নদী ও সংস্কৃতি',
      items: [
        { id: 'h_sampan', label: 'অভয়মিত্র ঘাটের সাম্পান ভ্রমণ', short: 'অভয়মিত্র সাম্পান', popular: true },
        { id: 'h_kalurghat', label: 'কালুরঘাট ব্রিজ পারাপার', short: 'কালুরঘাট ব্রিজ', popular: true },
        { id: 'h_bolikhela', label: 'লালদিঘীর জব্বারের বলি খেলা', short: 'জব্বারের বলি খেলা', popular: true },
        { id: 'h_bijoymela', label: 'আউটার স্টেডিয়ামের বিজয় মেলা', short: 'আউটার বিজয় মেলা', popular: true },
        { id: 'h_tunnel', label: 'কর্ণফুলী টানেল পারাপার', short: 'কর্ণফুলী টানেল', popular: true },
        { id: 'h_shuttle', label: 'চবি শাটল ট্রেনে চড়া', short: 'চবি শাটল ট্রেন', popular: true },
        { id: 'h_crb', label: 'সিআরবি শিরীষতলায় আড্ডা', short: 'সিআরবি শিরীষতলা', popular: true },
        { id: 'h_warcemetery', label: 'কমনওয়েলথ ওয়ার সিমেট্রি / কোর্ট হিল', short: 'ওয়ার সিমেট্রি', popular: false }
      ]
    },
    {
      id: 'food',
      title: 'চাটগাঁইয়া রসনাবিলাস ও স্বাদ (৪টি)',
      subtitle: 'খাঁটি চট্টগ্রামের রসনাবিলাস',
      items: [
        { id: 'f_mezban', label: 'খাঁটি মেজবানি মাংস', short: 'মেজবানি মাংস', popular: true },
        { id: 'f_kalabhuna', label: 'ঐতিহ্যবাহী কালাভুনা', short: 'কালাভুনা', popular: true },
        { id: 'f_crab', label: 'পতেঙ্গার কাঁকড়া ভাজা', short: 'পতেঙ্গার কাঁকড়া', popular: false },
        { id: 'f_shutki', label: 'লইট্টা ও ঐতিহ্যবাহী শুঁটকি', short: 'চাটগাঁইয়া শুঁটকি', popular: true }
      ]
    }
  ];

  // =========================================================================
  // চট্টগ্রাম সিটি কর্পোরেশন (চসিক) — ৪১টি ওয়ার্ডের সরকারি ভৌগোলিক GIS বাউন্ডারি
  // Official Surveyed Cartographic Boundaries from CCC / BBS GeoData
  // =========================================================================
  const ctgRealWardPaths = {"w1":"M162.4,232.2L162.6,230.8L163.6,230.8L164.2,229.8L166.1,232.4L167.6,232.6L168.4,231.7L169.4,229.2L170.9,228.7L175,232.2L174.5,234.3L175.8,235.1L176.9,235.1L177.9,236.1L178.4,236.1L178.7,234.8L181.9,234.4L185.8,234.6L187.6,235.9L189.5,235.8L191.3,236.8L192.8,235.9L195,235.8L195,234.3L197.2,233L197.3,232.2L197.3,222.1L199.5,217L199.8,207.1L200.3,206.5L203.6,204.5L206.2,204.3L207.9,202.7L214.5,201.5L220.2,197.5L238.1,196.3L237.8,191.5L239.3,187.2L240,175.9L240,172L238.7,167.6L237.7,157.6L238.5,154.9L238.5,148L239.4,146.1L238.8,134.2L239.7,126.1L239.4,120.2L237.8,117.8L237.5,110L233.8,103.6L233.4,94.7L229.6,81.4L227.2,62.7L226.9,50.7L225.3,40.4L223.7,38L222.4,37.6L218.3,39.7L215.3,37.7L211.8,38.9L208.4,37.9L206,40.3L203.9,40.3L201.6,42.1L198.1,42.2L192.9,43.7L191.1,45.7L180.7,46.5L181.9,49L181.8,49.9L178,50.2L177.7,51.1L178.7,54.1L178.4,54.7L176.4,54.1L175.4,56.1L173.8,57.8L168.9,57.6L167.4,56.4L166.9,54.3L164.9,54L161.9,57.5L161.6,59.3L160.8,60.4L156.2,60L155.3,60.7L153.8,59.1L150.7,59L146.6,61.7L144.4,62.2L144,64.7L141.8,63.5L139.4,63.5L136.6,64.3L135.1,64.1L133.5,62.5L133,60.2L128.5,58.3L125.5,61.7L121,62.3L116.8,65L113.7,65.8L113.7,67.6L115.2,68.8L120.3,71.4L121.1,72.5L122.2,78.7L122.2,86.2L120.7,90.5L127.3,99.7L128.4,103.2L131.2,105.5L131.8,107.5L129.5,114L131.6,118.3L131.6,123.5L135.1,127.9L134.8,139.8L135.9,141.7L137.2,148L139.3,151.1L141.5,151.4L143.4,153.7L148.7,155.4L150,157.3L150.1,161.8L151,163.7L151.1,168.1L154.4,181.3L158.7,185.2L158.3,186.2L156.6,186.5L156,187.2L155.9,197.8L151.7,201.7L149,205.8L148,211.1L148.9,213.4L153.1,214L156.1,217.1L159.6,217.5L160.2,225.8L159.9,233.3L160.3,233.6L162.4,232.2Z","w2":"M146,279.5L146.3,281.7L151.7,283.7L153.1,284.9L158.4,282.1L167.9,282.1L174.2,286.5L175,291.3L177.1,296L179.7,296.2L181.2,297.3L183.2,296.6L186,298.3L189.2,296.9L190.5,296.9L192.9,298.3L193.9,299.8L195.5,304.3L195.1,306.7L193.6,308.9L191.2,307.6L190.2,310.8L187.2,312.9L185.5,315.7L183.8,320.6L181,323.8L180.7,326.3L182.4,329.4L182.2,330.6L180.4,331.3L179.5,331.1L178.3,329.8L177.3,329.8L176.3,330.6L176.2,332.7L182.4,336.8L185,337.9L192.8,335.2L195.8,337.1L197.8,337.4L205.2,334.9L208.9,335.6L215.4,333.5L215.7,332.4L220.1,330.8L222,329.4L226.5,328.9L229.9,326.3L230.2,324.8L223.3,312.2L223.1,310.8L223.6,310.4L228.5,309L232.5,312.9L233.6,313.3L236.2,311.2L239,310.9L240.1,311.3L243.9,315.6L250.3,315.7L248,307.6L248,302.9L247,300.3L245.3,281L244.1,276.2L242.3,273.6L242.2,272.5L242.9,271.1L244.6,270.3L245.7,267.9L251.5,266.2L248.7,264.9L248.2,263.8L251.5,260.2L252.2,256.7L254.1,254.8L256.6,253.5L256.7,250.4L258,249.2L258.1,245.7L259.8,244.9L260.2,242.3L261.2,240.7L267.9,237.6L269.3,235.6L269.4,233.8L272.6,233.2L274.3,230.7L274.4,227.8L277.5,227.4L277.8,226.4L278.6,226L283.2,225.6L284.4,224.4L287.7,224.2L288.3,223.6L288.4,221.4L290.9,221.2L291.6,219.1L293.4,217.6L293.6,216.4L293,215.3L293.4,213.9L302.3,212.8L303.2,210.5L303.4,207L303,202.3L302.1,200.2L301.1,199.7L297.6,199.6L295.6,197.8L292.1,196.5L289,196.6L287,198.2L286.5,201.1L285.7,201.8L282.7,202.5L282.4,205.5L279.3,204.6L279.3,206.8L278.4,206.8L275.1,205.9L273.3,204.5L272.5,203.8L272.1,201L269.6,199.7L266,200.8L256.6,200.7L254.7,200L252.5,200.8L249.1,200.9L247.7,200L245.5,196.5L244,196L230.4,196.4L220.2,197.5L214.5,201.5L207.9,202.7L206.2,204.3L202.4,205.1L199.8,207.1L199.5,217L197.3,222.1L197.3,232.2L197.2,233L195,234.3L195,235.8L192.8,235.9L191.3,236.8L189.5,235.8L187.6,235.9L185.8,234.6L181.9,234.4L178.7,234.8L178.4,236.1L177.9,236.1L176.9,235.1L175.8,235.1L174.5,234.3L175,232.2L172,229.4L169.9,228.7L167.6,232.6L166.1,232.4L164.2,229.8L163.6,230.8L162.6,230.8L162.4,232.2L160.3,233.6L160.4,234.4L158.4,234.9L157.3,236.7L155.9,237.4L153.4,237.8L153.7,241.2L151.6,242.6L151.5,243.2L152.4,244.4L150.9,245.9L151.9,247.7L150.4,248.9L150.5,251.5L151.4,254.2L151.3,257.3L149.9,258.4L145.7,259L142.5,261.7L141.7,263.9L141.4,266.1L142.2,268.9L142.3,275.3L143.9,277.6L145.3,278.2L146,279.5Z","w3":"M316.7,248L316.6,243.9L315.9,241.6L314.2,239.8L313.5,237.4L313.6,237L314.8,237L314.7,234.3L313.6,222.7L312.8,220.3L312.2,213.7L310,212.1L306.2,212.1L293.7,213.8L293,214.6L293.4,217.6L291.6,219.1L290.9,221.2L288.4,221.4L288.3,223.6L287.7,224.2L284.4,224.4L283.2,225.6L278.6,226L277.8,226.4L277.5,227.4L274.4,227.8L274.3,230.7L272.6,233.2L269.4,233.8L269.3,235.6L267.9,237.6L261.2,240.7L260.2,242.3L259.8,244.9L258.1,245.7L258,249.2L256.7,250.4L256.6,253.5L254.1,254.8L252.2,256.7L251.5,260.2L249.3,263.1L248.4,263.4L248.2,264.4L251.7,266.3L252.3,268.5L254.5,271.7L256.8,280.1L258.9,285.1L261.9,290.8L265.7,294.5L268.9,295.1L270.8,293.8L272.8,293.3L274.1,291.8L277.8,290.7L282,290.5L286.4,291.1L287.3,293.5L291,294.8L293.2,294.1L301.2,289.5L311.4,289.2L311.9,283.3L313,279.8L313.3,275.3L316.1,263.1L316.8,256L316.7,248Z","w4":"M389.2,277.8L386.8,266.2L383.9,265.5L378.9,259.2L380.5,249.2L380.4,241.7L376.1,232.7L372.9,232.8L366.6,230.5L362.6,230.4L362.4,232.3L359.1,233L357.6,234.7L356.4,234.7L355.9,237.5L355.3,238.2L353.2,238.8L350.9,238.8L348.8,234.8L347.2,235.7L343.1,235.7L340.9,234.2L339.7,234L336.3,235.8L333.1,236.5L313.6,237L314.2,239.8L315.9,241.6L316.6,243.9L316.8,256L316.1,263.1L313.3,275.3L313,279.8L311.9,283.3L310.2,297.6L308.9,300.2L309.5,302.6L309.3,305.2L301.3,325.2L301.9,328.3L303.2,330.4L303.5,333.4L305,334.3L306.5,336.1L309.8,341.3L317.1,339.2L323,338.6L326.6,337.3L335.2,336.2L338.9,337.4L341.9,337.6L348.6,336.9L350.1,337.3L351,337.8L353.2,341.4L357.4,341.7L359.9,342.6L359.9,339.5L360.6,338.8L361.2,335.8L367.4,335.8L368.5,332.8L370.2,331.6L371,329.9L372.4,329.3L373.9,326.6L378.2,326.1L378.5,325.5L377.9,321.4L375.9,320.7L374.2,318.8L371.5,318.2L369.2,315.1L366.3,313L379.7,306.9L383.7,306.4L384.5,303.8L383.7,299L383,297.8L379,294.6L389.3,279.9L389.2,277.8Z","w5":"M438.7,215.9L438,212.9L434.1,207.4L433,204.2L422.3,193.8L417.5,190.3L414.8,187.1L414.9,179L416.7,176.2L417.4,173.9L424.7,163.7L428.1,160L429.7,156.4L429.7,154.3L428.1,150.1L425.9,148.2L423.9,147.5L412.4,148.2L408.8,148.9L407.9,156.3L402,159.4L401.2,160.6L400.5,165.3L399.6,167.1L399.9,177.1L397,182.6L396.9,186.5L396.3,187.2L393.9,187.3L392.3,188.5L391.6,192.9L392.9,201.9L394.5,207.3L399.1,215L403.5,220L404,222.8L403.5,224.8L402.6,225.9L400.1,225.4L398.9,227.3L397.7,228L387.6,230.4L379.7,230.8L376.1,232.7L380.4,241.7L380.5,249.2L378.9,259.2L383.9,265.5L386.8,266.2L389.3,279L389.3,279.9L379,294.6L383,297.8L383.7,299L384.5,302.8L383.7,306.4L379.7,306.9L366.3,313L369.2,315.1L371.5,318.2L374.2,318.8L375.9,320.7L377.6,321.4L381.6,319L384.5,318.1L400.4,318.9L402.9,319.4L402.9,315.6L404.1,310L410.9,285.7L410.7,274.8L413.1,273.7L413.2,271.8L415.3,269.1L415.4,268.1L417.5,267L417.3,266L416.4,265.1L420.4,261.8L429.8,247.2L435.3,232.1L438.9,225.3L439.1,218.4L438.7,215.9Z","w6":"M377.9,330.3L377.1,326.2L373.9,326.6L372.4,329.3L371,329.9L370.2,331.6L368.5,332.8L367.4,335.8L361.2,335.8L360.6,338.8L359.9,339.5L359.5,342.8L357.4,341.7L353.2,341.4L351,337.8L350.1,337.3L348.6,336.9L341.9,337.6L338.9,337.4L335.2,336.2L326.6,337.3L323,338.6L317.1,339.2L310,341.2L310.3,342.6L313.5,343.4L314.5,344.5L314.1,351.2L314.6,352L315.5,352.3L317.6,351.5L319.2,352.1L316.9,356.5L316.8,360.6L311.4,361.1L311.3,365.5L312.3,372.9L314,372.9L317.8,371.5L329.4,368.7L335.1,368.2L336.1,367.3L336.4,365.2L337.4,365L359.5,367.5L360,371.3L363.9,371.5L368.1,373.3L372.6,374L373.5,364.9L373,360.3L373.7,359.5L375.7,359.4L375.9,357.4L377.3,354.6L377.4,352.3L376.8,347.2L374.9,346.9L373.2,345.3L372,345.1L372.6,342.1L372.4,338.8L373.4,337.6L377.3,337L376.6,332.8L377.8,331.9L377.9,330.3Z","w7":"M253.5,315.3L254.2,317L255.1,327.6L254.9,333.4L256.1,334.3L258,334.4L259.9,341.4L260.7,342.5L262.5,343.3L262.6,348.4L266.9,348.2L275.1,345.6L281.4,345.4L284.5,347.5L286.9,345.2L288.8,346.2L289.8,346.1L290.3,343.2L293.6,343.3L296.4,339.4L297.2,338.8L299.4,338.8L299.5,337L298.3,335L298.6,333.4L300,333.5L301,334.7L302.6,334.5L301.9,332.6L303.4,331.9L303.4,331.2L301.9,328.3L301.3,325.2L309.3,305.2L309.5,302.6L308.9,300.2L310.2,297.6L311.4,289.2L301.2,289.5L293.2,294.1L291,294.8L287.3,293.5L286.4,291.1L282,290.5L277.8,290.7L274.1,291.8L272.8,293.3L270.8,293.8L268.9,295.1L266.9,295.1L263.5,292.7L260.8,289L256.8,280.1L254.5,271.7L252.3,268.5L251.7,266.3L245.7,267.9L244.6,270.3L242.9,271.1L242.2,272.5L242.3,273.6L244.1,276.2L245.3,281L246.7,297.9L248,302.9L248.4,309.2L250.3,315.7L253.5,315.3Z","w8":"M184.4,339.4L185.3,342.2L182.3,344.4L182.2,346.2L184.9,348.7L186.4,351.1L190.5,353L191.2,355L194,358.1L193.7,359.5L191.2,361.8L191.1,363.2L218.1,362.2L222,362.3L225.3,363.4L229.6,363.4L236.2,362.4L237.2,362.6L239.8,366.2L242.3,368L250.3,371.6L251.5,371.2L251.6,367.1L249.3,357.8L249.7,354.3L251.9,349.9L254.1,348.6L255.4,348.6L264.7,357.9L268.6,364.3L270.6,364.3L272.6,359.9L275.3,357.1L277,356.2L287.1,357.5L297.3,357.6L301.6,359.1L307.4,359.6L310.3,361.3L312.8,360.6L316.1,360.9L316.8,360.6L317.1,359.5L316.9,356.5L319.2,352.9L318.6,351.6L315.5,352.3L314.6,352L314.1,351.2L314.5,344.5L313.5,343.4L310.3,342.6L310,341.2L308.9,340.2L306.5,336.1L305,334.3L303.5,333.4L303.4,331.9L301.9,332.6L302.6,334.5L301,334.7L300,333.5L298.6,333.4L298.3,335L299.5,337L299.4,338.8L297.2,338.8L296.4,339.4L293.6,343.3L290.3,343.2L289.8,346.1L288.8,346.2L286.9,345.2L284.5,347.5L281.4,345.4L275.1,345.6L266.9,348.2L262.6,348.4L262.5,343.3L260.7,342.5L259.9,341.4L258,334.4L256.1,334.3L254.9,333.4L255.1,327.6L254.2,317L253.5,315.3L249,316L244.7,315.9L239,310.9L236.2,311.2L233.6,313.3L232.5,312.9L228.5,309L223.1,310.8L223.3,312.2L230.2,324.8L229.9,326.3L228.3,327.7L225.7,329.2L222,329.4L220.1,330.8L215.7,332.4L215.4,333.5L212.5,334L210,335.3L205.2,334.9L197.8,337.4L195.8,337.1L192.8,335.2L184.5,337.8L184.4,339.4Z","w9":"M153.8,379.4L157.8,383.6L159.8,383.8L160.6,383.3L160,380.8L160.4,380L165.7,377.8L171.7,376.5L172.7,375.5L171.6,369.8L171.8,368.3L176.3,367.9L179.9,365L182.6,363.8L191.1,363.2L191.2,361.8L194,359L194,358.1L191.2,355L190.5,353L186.4,351.1L184.9,348.7L182.2,346.2L182.3,344.4L185.3,342.2L184.5,340.2L184.5,337.8L176.2,332.7L176.1,332L176.3,330.6L177.3,329.8L178.3,329.8L179.5,331.1L180.4,331.3L182.2,330.6L182.4,329.4L180.7,326.3L181,323.8L183.8,320.6L185.5,315.7L187.2,312.9L190.2,310.8L191.2,307.6L191.7,307.5L192.9,308.8L193.9,308.8L195.1,306.7L195.5,304.3L193.9,299.8L191.5,297.4L189.2,296.9L186,298.3L183.2,296.6L181.2,297.3L179.7,296.2L177.1,296L175,291.3L174.2,286.5L167.9,282.1L158.4,282.1L153.1,284.9L151.7,283.7L146.3,281.7L145.3,278.2L143.9,277.6L140.8,279.4L139.3,287.7L137,289.6L134.2,290.4L131.6,292.9L131.3,295.3L130.4,296.3L127.5,297.1L126.2,298.4L127.5,301.4L127.5,302.2L126.1,303.6L125.5,309.9L126.5,312.5L126.4,316.5L125,318.7L121.2,320.2L119.4,322.8L136.5,345.4L140.3,349.6L140.2,350.8L138.3,352.7L137.2,355.3L137.5,357.1L139.5,361.1L139.7,371.2L140.4,373L141,374L144.1,375.6L150.7,376.2L153.8,379.4Z","w10":"M52.6,378.4L54.6,377.6L63.5,377.5L72,374.9L74.8,375.2L77.9,377.9L79.1,377L80.4,377.2L80.5,379.7L79.7,382L80,382.5L80.7,382.7L82.3,380.4L83,380.2L83.9,383.6L85.7,382.2L87.3,382.4L88,386.9L89.1,387.4L89.8,386.6L90,383.4L90.6,383L92.7,383.3L95.2,381.1L101.6,379.6L104.5,379.7L105.3,384.5L106.2,386.2L146.3,379.9L149.9,379.8L151.7,378.4L152.1,377.1L150.7,376.2L144.1,375.6L141,374L140.4,373L139.7,371.2L139.5,361.1L137.5,357.1L137.2,355.3L138.3,352.7L140.2,350.8L140.3,349.6L136.5,345.4L119.4,322.8L115.3,324.5L113.3,326.5L112.7,326.5L108.4,322.7L107.6,322.7L105.5,324.3L99.1,325.4L97.8,324.8L96.7,325.9L93.8,327.1L90.5,327.1L78.3,329.4L76.9,328.9L74.1,330.8L72,331.3L39.2,337.5L42.7,350L46.8,368.7L50.1,379.5L52.6,378.4Z","w11":"M124.5,418L136.8,416L141.9,418.6L144.9,419.4L155.1,420.1L157.5,419.8L156.7,411.1L151.1,398.9L147.9,388.3L145.4,383.1L143.3,380.4L106.2,386.2L105.3,384.5L104.5,379.7L101.6,379.6L95.2,381.1L92.7,383.3L90.6,383L90,383.4L89.8,386.6L88.4,387.4L87.3,382.4L85.7,382.2L83.9,383.6L83,380.2L82.3,380.4L80.7,382.7L80,382.5L79.7,382L80.5,379.7L80.4,377.2L79.1,377L77.9,377.9L74.8,375.2L72,374.9L63.5,377.5L54.6,377.6L50.1,379.5L50.2,382.1L51,383.6L52.2,390.2L59.9,410.1L60.5,414.1L76.2,412.4L98.6,407.9L98.8,409.5L99.5,410.4L103.1,409.9L105.3,411.3L108,411.5L108.6,412.3L112.1,411.7L116.8,417.4L121.1,419.6L122.5,418.5L124.5,418Z","w12":"M219.5,418.5L168.6,380.2L166.2,377.7L160.1,380.3L160.6,383.3L159.4,384L157.8,383.6L152.1,377.6L150.7,379.5L149.9,379.8L143.3,380.4L145.4,383.1L147.9,388.3L151.1,398.9L156.7,411.1L157.5,419.8L160.3,419.4L166.8,416.8L192.5,416.4L195.7,417L199.2,419.4L199.7,421.1L214.7,428.6L222.4,433.6L222.9,434.6L224.1,434.8L225.3,422.8L219.5,418.5Z","w13":"M234.1,429.4L237.4,423.9L235.8,423.5L233.6,422.2L230.7,419.1L222.4,412.5L218.6,408.7L218.4,407.9L226.4,396.1L226.6,392.2L230.4,388.5L231.7,382.3L230.6,380.1L230.8,378.3L231.9,376.4L232.4,370.2L234.6,370.2L235,369.5L235.4,362.4L229.6,363.4L225.3,363.4L222,362.3L218.1,362.2L184.6,363.3L180.7,364.5L176.3,367.9L171.8,368.3L171.6,369.8L172.7,375.5L171.7,376.5L166.2,377.7L168.6,380.2L234.1,429.4Z","w14":"M235.1,368.9L234.6,370.2L232.4,370.2L232.3,370.7L231.9,376.4L230.6,379.3L231.7,382.3L230.4,388.5L226.6,392.2L226.4,396.1L218.4,408.3L222.4,412.5L230.7,419.1L233.6,422.2L235.8,423.5L237.4,423.9L240.3,418.5L242.5,412.8L245,408.7L250.9,402.2L251.9,400.2L253.3,396.2L252.9,384.6L250.7,371.6L243.8,368.8L240.4,366.7L237.2,362.6L235.4,362.4L235.1,368.9Z","w15":"M239,433.1L248.8,440.9L252.6,442.5L255.2,439.3L255.7,431.2L255.5,428.7L254.5,426.9L256.2,424.5L257,421.1L256.5,408.2L260.5,407.8L265.1,405.2L276,402.5L274.8,400L274.9,391.8L275,389.5L276.7,387.7L276.6,386.1L275.9,385.6L272.4,386.3L269.6,386L268.9,385.3L267.9,381.5L268.2,378L266.5,371.1L266.5,369.1L270,366.4L270.2,364.3L268,363.9L264.7,357.9L255.4,348.6L253,348.9L250.7,351.6L249.7,354.3L249.3,357.8L251.5,365.4L251.5,371.2L250.7,371.6L252.9,384.6L253.3,396.2L251.5,401.4L245,408.7L242.5,412.8L240.3,418.5L234.1,429.4L239,433.1Z","w16":"M270.2,365.8L269.5,367.1L266.5,369.1L266.5,371.1L268.2,378L267.9,381.5L268.9,385.3L269.6,386L272.4,386.3L275.9,385.6L276.6,386.1L276.7,387.7L275,389.5L274.8,400L275.4,402L282,404.9L285.8,405L287.6,404.2L290.1,397.7L293.4,395.9L293.9,396.4L294.6,399.5L298.8,400.3L299.9,402.8L304.4,402.7L306,403.4L307,402.9L307.4,399.5L306.4,396.4L304.2,392.5L304.3,379.3L306.1,375.2L307.7,373.7L309.6,372.9L312.3,372.9L311.3,365.5L311.4,361.1L310.3,361.3L307.4,359.6L301.6,359.1L297.3,357.6L287.1,357.5L277,356.2L275.3,357.1L272.6,359.9L270.2,364.3L270.2,365.8Z","w17":"M366.6,372.7L363.9,371.5L360,371.3L359.5,367.5L337.4,365L336.4,365.2L336.1,367.3L335.1,368.2L329.4,368.7L317.8,371.5L314,372.9L309.6,372.9L307.7,373.7L306.1,375.2L304.3,379.3L304.2,392.5L306.4,396.4L307.4,399.5L307,402.9L306,403.4L306.2,405.8L305.5,408.7L306,410.2L309,412.1L310,413.5L311.6,413.6L317.9,413L318.9,412.1L320.3,409L321.4,408.2L324.6,410.2L325.6,409L326.4,406L328,404.1L329.1,400.3L329.1,395.9L330.3,393.5L330.4,392.1L328.6,389.7L338.9,387.3L339.2,385.9L340.7,384.6L340.5,382.6L343.9,382L350.3,379.4L356.4,378L368.1,377.6L369.1,376.9L369.3,373.7L366.6,372.7Z","w18":"M402.1,319L384.5,318.1L381.6,319L377.9,321.4L378.5,325.5L378.2,326.1L377.1,326.2L378,331.2L376.6,332.8L377.3,337L373.4,337.6L372.4,338.8L372.6,342.1L372,345.1L373.2,345.3L374.9,346.9L376.8,347.2L377.4,352.3L377.3,354.6L375.9,357.4L375.7,359.4L373.7,359.5L373,360.3L373.5,364.9L372.6,374L369.3,373.7L369.1,376.9L368.1,377.6L354.8,378.2L346.9,380.5L343.9,382L340.5,382.6L340.7,384.6L339.2,385.9L338.9,387.3L328.6,389.7L330.2,391.5L330.3,393.5L329.1,395.9L329.1,400.3L328.3,403.4L326.1,406.6L325.6,409L326.5,409.2L327.6,411.2L330,413.3L334.6,413.6L335.1,414.2L335.8,416.3L335.6,422L338,424.5L340.1,428.8L341.9,435.8L344,434.4L350.9,431.9L359.6,427.1L364.3,425.2L366.6,424.5L370.6,425.1L374.2,422.8L377.4,422.7L382.8,394L385.1,384.4L392.5,365.5L394.2,359.8L394.2,356.1L393.4,353.3L393.6,348.6L400,331L402.9,319.4L402.1,319Z","w19":"M340.7,432.2L340.1,428.8L338,424.5L335.6,422L335.8,416.3L334.6,413.6L330,413.3L327.6,411.2L326.5,409.2L325.4,409L324.6,410.2L321.8,408.2L320.3,409L318.9,412.1L317.9,413L310,413.5L308.9,418.4L309.6,420.4L310.7,421L312,420.5L314.2,420.8L316.8,422.2L318.5,424.1L319.8,426.4L320,431.2L324,435.4L326.4,441.1L329,443.5L331.3,442.8L341.2,436.9L341.9,435.8L340.7,432.2Z","w20":"M319.8,426.4L316.8,422.2L314.2,420.8L312,420.5L310.7,421L309.6,420.4L308.9,418.4L310,413.5L309,412.1L306,410.2L305.5,408.7L306.2,405.8L305.9,403.2L304.4,402.7L299.6,402.8L298.7,416.9L296.1,423.5L298.5,427L299.1,429L303,429.2L305.8,430.4L311.1,430.3L313.4,429.5L319.8,429.2L319.8,426.4Z","w21":"M270.4,403.8L263.7,405.9L265.4,409.3L269.1,421L271.9,422.5L278.8,422.6L279.8,420.6L282,418.1L283.9,417.6L289.2,418.9L294.9,421.9L296.1,423.5L298.6,417.6L298.7,412.1L299.9,402.8L298.8,400.3L294.6,399.5L293.9,396.4L293.4,395.9L290.1,397.7L287.6,404.2L285.8,405L282,404.9L276,402.5L270.4,403.8Z","w22":"M275.1,422.6L271.9,422.5L268.8,420.5L265.4,409.3L263.7,405.9L260.5,407.8L256.5,408.2L257,421.1L256.2,424.5L254.5,426.9L255.5,428.7L255.7,431.2L255.2,439.3L257.8,440.5L260.1,440.3L274,437.7L283.2,437.9L286.1,436.4L287.5,432.6L286.2,429.9L284.4,428.1L282.4,427.8L278.9,423.5L278.8,422.6L275.1,422.6Z","w23":"M248.8,440.9L225.3,422.8L224.1,434.8L230.3,435.1L228.3,438.1L228.2,439.3L228.3,453.2L235.2,453.6L247.3,448.1L250.8,445.1L252.6,442.5L248.8,440.9Z","w24":"M228.3,442.1L228.3,438.1L230.3,435.1L222.9,434.6L222.4,433.6L218.8,431.1L205.8,424L199,420.7L196.5,420.9L195.3,422L195.3,431.4L194.7,431.8L188.2,431.6L183.1,432.6L182.6,435.6L181.7,435.8L179.8,439.9L178.3,440.6L178.1,451.8L179.7,454.9L179.2,457.4L176.8,460L178.7,462.8L178.3,463.8L159.9,465.7L160.3,466.8L162.4,470.2L165.4,468.2L189.5,469.2L200.4,469L204.5,467.9L208.5,469.3L228.5,469.5L228.3,442.1Z","w25":"M199.2,419.4L195.7,417L188.3,416.4L166.8,416.8L159.4,419.6L150.2,420L141.9,418.6L136.8,416L124.5,418L122.5,418.5L121.1,419.6L123.7,421.7L130,428.7L139.9,437.5L152.6,451.4L158.2,458.4L158.4,464.1L159.9,465.7L178.3,463.8L178.7,462.8L176.8,460L179.2,457.4L179.7,454.9L178.1,451.8L178.3,440.6L179.8,439.9L181.7,435.8L182.6,435.6L183.1,432.6L188.2,431.6L194.7,431.8L195.3,431.4L195.3,422L196.5,420.9L199.7,421.1L199.2,419.4Z","w26":"M104,491.9L116.9,488.3L125.9,487.1L134.8,483.1L129.8,477.6L130.3,476.6L135.5,477.3L140.5,481.1L162.4,470.2L159.9,465.5L158.4,464.1L158.2,458.4L152.6,451.4L139.9,437.5L130,428.7L123.7,421.7L120.1,418.9L116.8,417.4L112.1,411.7L108.6,412.3L108,411.5L105.3,411.3L103.1,409.9L99.5,410.4L98.8,409.5L98.6,407.9L97.5,407.8L76.2,412.4L60.5,414.1L63,420.7L68.6,431.7L73.8,440.5L75.7,445.4L81.7,455.5L85,464.6L84.8,476.3L86.8,482.1L88.9,492.3L104,491.9Z","w27":"M211.2,469.3L208.5,469.3L204.5,467.9L200.4,469L189.5,469.2L165.4,468.2L162.4,470.2L167.2,474.9L169.2,475.1L170.8,474.4L173,474.3L173.1,475.3L172.3,476.6L173.1,478.3L173.7,478.4L175.1,477.1L176.1,477.1L177.9,479L179,478L182.5,478.5L184.9,477.3L186.5,479.1L186.5,480.1L183.6,481.2L183.9,483.2L184.5,483.9L186.7,484.1L186.9,486.5L187.5,486.9L189.2,486.9L190.6,485.7L191.7,485.6L192.7,487.1L194,492.3L195.1,494.1L202.2,494.8L207.6,493.9L209,495.3L210,495.2L211.2,494.3L214.5,494.3L216.8,493.1L219.9,492.6L222.8,490.9L228.3,490.8L228.5,469.5L211.2,469.3Z","w28":"M250.7,485.3L250.2,481.3L248.4,477.5L248.1,474.6L248.2,450.5L247.8,448.6L247.3,448.1L235.2,453.6L228.3,453.2L228.3,493.3L234.6,499.6L245.4,490.5L251.9,487L250.9,487.2L250.7,485.3Z","w29":"M252.2,443.3L250.8,445.1L247.3,448.1L248.2,450.5L248.1,474.6L248.4,477.5L250.2,481.3L250.9,487.2L255.2,485L261.3,483.2L260.5,459.7L259,456.1L259,448.1L259.6,444.8L252.6,442.5L252.2,443.3Z","w30":"M280.5,474.9L279.7,468.5L283.1,453.5L282.9,452L271.4,447.7L259.6,444.8L259,448.1L259,456.1L260.5,459.7L261.3,483.2L268.8,482.4L281.3,476.9L280.5,474.9Z","w31":"M252.6,442.5L271.4,447.7L282.9,452L283.1,453.5L279.7,468.5L279.6,470.8L281,476.4L281.3,476.9L289.5,473.3L286.7,467.7L286.6,465L285.9,463.9L286.3,461.8L285,458.6L285.8,456.7L285.4,454L288,451.1L290.3,450.2L285.1,447.6L284,437.6L281.1,438L274,437.7L260.1,440.3L257.8,440.5L255.2,439.3L252.6,442.5Z","w32":"M301.4,429.2L299.1,429L298.5,427L294.9,421.9L290.8,419.7L283.9,417.6L282,418.1L281,419.1L278.8,422.5L278.9,423.5L282.4,427.8L285.2,428.6L287.5,432.6L286.1,436.4L284,437.6L285.1,447.6L290.3,450.2L302.1,449.8L306,446.5L306.3,444.7L309.1,443.5L310.4,438.2L309.3,436.6L309.1,433.3L307.5,431.3L303,429.2L301.4,429.2Z","w33":"M309,464L307,461.1L304.5,461.1L302.4,459.9L301.5,460.9L300.7,460.9L300.2,460.3L300.2,459.1L301.8,457L303,452.8L302.6,450.2L301.6,449.5L290.3,450.2L288,451.1L285.4,454L285.8,456.7L285,458.6L286.3,461.8L285.9,463.9L286.6,465L286.7,467.7L289.5,473.3L309.5,468.6L309,464Z","w34":"M310.2,439.3L309.1,443.5L306.3,444.7L306,446.5L302.1,449.8L302.6,450.2L303,452.8L301.8,457L300.2,459.1L300.2,460.3L300.7,460.9L301.5,460.9L302.4,459.9L304.5,461.1L307,461.1L309,464L309.5,468.6L323.8,468L323.3,462.5L324.1,458.5L322.6,454.7L322.1,450.6L321.1,448L316.4,440.4L310.4,438.2L310.2,439.3Z","w35":"M374.2,422.8L370.6,425.1L366.6,424.5L359.6,427.1L350.9,431.9L342.1,435.4L341.2,436.9L330,443.5L329,443.5L326.4,441.1L324,435.4L320,431.2L319.8,429.2L313.4,429.5L311.1,430.3L305.8,430.4L307.5,431.3L309.1,433.3L309.7,437.8L316.4,440.4L321.1,448L322.1,450.6L322.6,454.7L324.1,458.5L323.3,463.4L323.8,468L324.6,467.9L335.4,463.7L339.7,462.9L341,460.9L354.3,453.6L366,443.8L375.8,430L376.6,428.2L377.2,426.2L377.4,422.7L374.2,422.8Z","w36":"M221.7,491.3L219.9,492.6L216.8,493.1L214.5,494.3L211.2,494.3L210,495.2L209,495.3L207.6,493.9L202.2,494.8L195.1,494.1L182.1,500.4L179.5,503.1L176.7,507.5L186.5,515.9L190.3,516.2L197.8,522.4L203,521.4L203.8,521.6L206.3,525L216,516.4L225.6,509.4L234.6,499.6L228.3,493.3L228.3,490.8L221.7,491.3Z","w37":"M194,492.3L192.7,487.1L191.7,485.6L190.6,485.7L189.2,486.9L187.5,486.9L186.9,486.5L186.7,484.1L184.5,483.9L183.9,483.2L183.6,481.2L186.5,480.1L186.5,479.1L184.9,477.3L182.5,478.5L179,478L177.9,479L176.1,477.1L175.1,477.1L173.7,478.4L173.1,478.3L172.3,476.6L173.1,475.3L173,474.3L170.8,474.4L169.2,475.1L167.2,474.9L162.4,470.2L140.5,481.1L135.5,477.3L130.3,476.6L129.8,477.6L134.8,483.1L125.9,487.1L116.9,488.3L102.7,492.2L88.9,492.3L88.7,498.5L86.6,504.5L86.2,508.8L89.2,516.1L92.4,519.4L96.9,522.5L98,525L134.4,515.6L143.1,515.4L146.6,514.6L148.6,515.4L158.6,515.4L164.9,512.5L170.5,515.5L179.5,503.1L182.1,500.4L194.5,494.6L195.1,494.1L194,492.3Z","w38":"M203,521.4L197.8,522.4L190.3,516.2L186.5,515.9L176.7,507.5L170.5,515.5L164.9,512.5L158.6,515.4L148.6,515.4L146.6,514.6L143.1,515.4L134.4,515.6L98,525L101.8,536.1L107.4,549.9L130.4,539.7L131.6,540.3L137.5,560.4L141.2,569.3L144.6,574.9L146.6,577.3L154,561.9L158.3,556.2L168.4,550.9L173.2,546.6L175.2,542.8L176.8,542.7L186.5,549.4L186.6,547.3L190.2,544.4L190.6,543L197.3,533.3L206.3,525L203.8,521.6L203,521.4Z","w39":"M180.3,545.2L176.8,542.7L175.7,542.5L173.2,546.6L168.4,550.9L158.3,556.2L154,561.9L146.6,577.3L144.6,574.9L139.6,565.7L137.5,560.4L131.6,540.3L131,539.7L107.4,549.9L110.1,555L111,560L111.4,566.5L111.4,570.4L109.2,582.8L107.1,585.2L113.4,636.8L113.4,638.8L112.1,641.9L121.9,641.4L125.4,642L126,641.2L128.1,640.3L142.3,640.7L150,639.9L151.5,634.6L156.7,625.3L157,620.3L155.8,615.5L182.8,607.7L178.9,585.4L178.6,572.6L181.2,564L187.9,550.4L180.3,545.2Z","w40":"M165.5,612.7L155.8,615.5L157,620.3L156.7,625.3L151.5,634.6L150,639.9L142.3,640.7L128.1,640.3L126,641.2L125.4,642L121.9,641.4L112.1,641.9L111.8,643.3L113.3,653.3L114.5,654.2L123.8,667.5L128.5,671.8L131.5,685.9L138.8,695.2L150.6,718L151,718.5L153.1,716L156,712.3L156.9,709.6L161.1,705.1L168.1,705.1L171.3,707.8L191.7,699L202.5,699.6L209.8,696.6L210.8,696.9L212.2,700.9L215.1,704.5L219.3,704.9L222.4,704.2L233.5,682.9L233.6,680L230.5,667.6L231.1,652.1L232.8,648L232.8,646.8L229.4,646L221,641.9L215,639.8L201.1,629.8L188.7,618.3L187.1,614.6L182.8,607.7L165.5,612.7Z","w41":"M232.6,648.5L231.1,652.1L230.5,667.6L233.6,680L233.5,682.9L222.4,704.2L219.3,704.9L215.1,704.5L212.2,700.9L210.8,696.9L209.8,696.6L202.5,699.6L190.8,699.3L186.6,701.5L185.6,701.5L171.3,707.8L168.1,705.1L161.1,705.1L156.9,709.6L156,712.3L151,718.5L160.9,732.4L168.8,740.5L181,758.1L185.9,763.7L194.2,771L194.2,777.5L203.5,785.6L204.1,785.6L209.3,779.4L215,774.4L215.8,772.5L224.7,763.5L231.9,758.1L240.7,750.2L257.2,737.8L277.2,718.4L284.8,707.2L286.7,700.5L293.6,682.5L293.2,673.8L288.1,665.7L284,661L281.8,659.7L275.3,656.6L266.6,654L256.2,652.5L236.2,647.1L232.8,646.8L232.6,648.5Z"};

  const ctgCityWards = [
    { id: 'w1', no: 1, name: '১ নং দক্ষিণ পাহাড়তলী', label: '১ নং দক্ষিণ পাহাড়তলী', short: '১ নং দ. পাহাড়তলী', en: 'South Pahartali', spot: "ফয়'স লেক ও সি-ওয়ার্ল্ড অ্যামিউজমেন্ট পার্ক", group: 'north', lx: 187.2, ly: 132.7, d: ctgRealWardPaths['w1'] },
    { id: 'w2', no: 2, name: '২ নং জালালাবাদ', label: '২ নং জালালাবাদ', short: '২ নং জালালাবাদ', en: 'Jalalabad', spot: "বায়েজিদ বোস্তামী মাজার, লিংক রোড ও সেনানিবাস", group: 'north', lx: 211, ly: 269.3, d: ctgRealWardPaths['w2'] },
    { id: 'w5', no: 5, name: '৫ নং মোহরা', label: '৫ নং মোহরা', short: '৫ নং মোহরা', en: 'Mohra', spot: "কাপ্তাই সংযোগ, কর্ণফুলী মোহনা ও ওয়াসা ট্রিটমেন্ট প্ল্যান্ট", group: 'north', lx: 411.6, ly: 244.5, d: ctgRealWardPaths['w5'] },
    { id: 'w3', no: 3, name: '৩ নং পাঁচলাইশ', label: '৩ নং পাঁচলাইশ', short: '৩ নং পাঁচলাইশ', en: 'Panchlaish', spot: "কমনওয়েলথ ওয়ার সিমেট্রি, প্রবর্তক মোড় ও চমেক", group: 'north', lx: 285.1, ly: 269.1, d: ctgRealWardPaths['w3'] },
    { id: 'w4', no: 4, name: '৪ নং চান্দগাঁও', label: '৪ নং চান্দগাঁও', short: '৪ নং চান্দগাঁও', en: 'Chandgaon', spot: "কালুরঘাট বেতার কেন্দ্র ও স্বাধীনতা কমপ্লেক্স", group: 'north', lx: 346.4, ly: 295, d: ctgRealWardPaths['w4'] },
    { id: 'w7', no: 7, name: '৭ নং পশ্চিম ষোলশহর', label: '৭ নং পশ্চিম ষোলশহর', short: '৭ নং পশ্চিম ষোলশহর', en: 'West Sholashahar', spot: "ঐতিহাসিক বিপ্লব উদ্যান, ২ নম্বর গেট ও শপিং এলাকা", group: 'north', lx: 280.6, ly: 317.4, d: ctgRealWardPaths['w7'] },
    { id: 'w8', no: 8, name: '৮ নং শুলকবহর', label: '৮ নং শুলকবহর', short: '৮ নং শুলকবহর', en: 'Shulakbahar', spot: "মির্জাপুল, মুরাদপুর চত্বর ও বহদ্দার পুকুর পাড়", group: 'north', lx: 237.4, ly: 349.1, d: ctgRealWardPaths['w8'] },
    { id: 'w6', no: 6, name: '৬ নং পূর্ব ষোলশহর', label: '৬ নং পূর্ব ষোলশহর', short: '৬ নং পূর্ব ষোলশহর', en: 'East Sholashahar', spot: "বহদ্দারহাট চত্বর ও বহদ্দারহাট বাস টার্মিনাল", group: 'north', lx: 345.7, ly: 354.3, d: ctgRealWardPaths['w6'] },
    { id: 'w10', no: 10, name: '১০ নং উত্তর কাট্টলী', label: '১০ নং উত্তর কাট্টলী', short: '১০ নং উ. কাট্টলী', en: 'North Kattali', spot: "কাট্টলী সমুদ্র সৈকত ও ঢাকা-চট্টগ্রাম ট্রাঙ্ক রোড", group: 'west', lx: 92.9, ly: 357.7, d: ctgRealWardPaths['w10'] },
    { id: 'w11', no: 11, name: '১১ নং দক্ষিণ কাট্টলী', label: '১১ নং দক্ষিণ কাট্টলী', short: '১১ নং দ. কাট্টলী', en: 'South Kattali', spot: "সাগরিকা বিচ লিঙ্ক, টোল রোড ও স্টেডিয়াম সংযোগ", group: 'west', lx: 122.7, ly: 400, d: ctgRealWardPaths['w11'] },
    { id: 'w9', no: 9, name: '৯ নং উত্তর পাহাড়তলী', label: '৯ নং উত্তর পাহাড়তলী', short: '৯ নং উ. পাহাড়তলী', en: 'North Pahartali', spot: "জাকির হোসেন রোড ও পাহাড়তলী রেলওয়ে ওয়ার্কশপ", group: 'west', lx: 151.7, ly: 335.1, d: ctgRealWardPaths['w9'] },
    { id: 'w12', no: 12, name: '১২ নং সরাইপাড়া', label: '১২ নং সরাইপাড়া', short: '১২ নং সরাইপাড়া', en: 'Saraipara', spot: "জহুর আহমেদ চৌধুরী আন্তর্জাতিক ক্রিকেট স্টেডিয়াম", group: 'west', lx: 169.8, ly: 405.8, d: ctgRealWardPaths['w12'] },
    { id: 'w13', no: 13, name: '১৩ নং পাহাড়তলী', label: '১৩ নং পাহাড়তলী', short: '১৩ নং পাহাড়তলী', en: 'Pahartali', spot: "ঐতিহাসিক ইউরোপিয়ান ক্লাব ও প্রীতিলতা স্মৃতিফলক", group: 'west', lx: 201.7, ly: 387.5, d: ctgRealWardPaths['w13'] },
    { id: 'w14', no: 14, name: '১৪ নং লালখান বাজার', label: '১৪ নং লালখান বাজার', short: '১৪ নং লালখান বাজার', en: 'Lalkhan Bazar', spot: "বাটালি হিল (শহরের সর্বোচ্চ চূড়া) ও ইস্পাহানি মোড়", group: 'central', lx: 238.4, ly: 400.1, d: ctgRealWardPaths['w14'] },
    { id: 'w16', no: 16, name: '১৬ নং চকবাজার', label: '১৬ নং চকবাজার', short: '১৬ নং চকবাজার', en: 'Chawkbazar', spot: "ঐতিহাসিক চন্দনপুরা জামে মসজিদ ও চকবাজারের খাবার গলি", group: 'central', lx: 287.7, ly: 380, d: ctgRealWardPaths['w16'] },
    { id: 'w15', no: 15, name: '১৫ নং বাগমনিরাম', label: '১৫ নং বাগমনিরাম', short: '১৫ নং বাগমনিরাম', en: 'Bagmoniram', spot: "সিআরবি শিরীষতলা (CRB) ও এম এ আজিজ স্টেডিয়াম", group: 'central', lx: 263.1, ly: 394.4, d: ctgRealWardPaths['w15'] },
    { id: 'w21', no: 21, name: '২১ নং জামালখান', label: '২১ নং জামালখান', short: '২১ নং জামালখান', en: 'Jamalkhan', spot: "সাংস্কৃতিক ওয়াকওয়ে, প্রেস ক্লাব, দেয়ালচিত্র ও ডা. খাস্তগীর স্কুল", group: 'central', lx: 283.8, ly: 417.1, d: ctgRealWardPaths['w21'] },
    { id: 'w20', no: 20, name: '২০ নং দেওয়ান বাজার', label: '২০ নং দেওয়ান বাজার', short: '২০ নং দেওয়ান বাজার', en: 'Dewan Bazar', spot: "ঐতিহাসিক দেওয়ানজি পুকুর ও সিরাজউদ্দৌলা রোড", group: 'central', lx: 306.3, ly: 431.3, d: ctgRealWardPaths['w20'] },
    { id: 'w22', no: 22, name: '২২ নং এনায়েত বাজার', label: '২২ নং এনায়েত বাজার', short: '২২ নং এনায়েত বাজার', en: 'Enayet Bazar', spot: "জে এম সেন হল ও ঐতিহাসিক বৌদ্ধ মন্দির সড়ক", group: 'central', lx: 265.3, ly: 438.5, d: ctgRealWardPaths['w22'] },
    { id: 'w31', no: 31, name: '৩১ নং আলকরণ', label: '৩১ নং আলকরণ', short: '৩১ নং আলকরণ', en: 'Alkaran', spot: "রিয়াজউদ্দিন বাজার, নিউ মার্কেট চত্বর ও প্রাচীন রেলস্টেশন", group: 'central', lx: 276.5, ly: 448.6, d: ctgRealWardPaths['w31'] },
    { id: 'w32', no: 32, name: '৩২ নং আন্দরকিল্লা', label: '৩২ নং আন্দরকিল্লা', short: '৩২ নং আন্দরকিল্লা', en: 'Anderkilla', spot: "ঐতিহাসিক আন্দরকিল্লা শাহী জামে মসজিদ (১৬৬৬) ও লালদীঘি", group: 'central', lx: 292.2, ly: 447.8, d: ctgRealWardPaths['w32'] },
    { id: 'w17', no: 17, name: '১৭ নং পশ্চিম বাকলিয়া', label: '১৭ নং পশ্চিম বাকলিয়া', short: '১৭ নং প. বাকলিয়া', en: 'West Bakalia', spot: "চাক্তাই খাল মোহনা ও আসাদগঞ্জ পাইকারি আড়ত", group: 'trade', lx: 318.6, ly: 389.7, d: ctgRealWardPaths['w17'] },
    { id: 'w18', no: 18, name: '১৮ নং পূর্ব বকশীর হাট', label: '১৮ নং পূর্ব বকশীর হাট', short: '১৮ নং পূ. বকশীর হাট', en: 'East Bakshirhat', spot: "রাজাখালী ও বক্সিরহাট ঐতিহ্যবাহী কাঁচাবাজার", group: 'trade', lx: 355, ly: 405.2, d: ctgRealWardPaths['w18'] },
    { id: 'w19', no: 19, name: '১৯ নং দক্ষিণ বাকলিয়া', label: '১৯ নং দক্ষিণ বাকলিয়া', short: '১৯ নং দ. বাকলিয়া', en: 'South Bakalia', spot: "শাহ আমানত ৩য় কর্ণফুলী সেতু চত্বর ও মেরিন ড্রাইভ সংযোগ", group: 'trade', lx: 326.2, ly: 430.3, d: ctgRealWardPaths['w19'] },
    { id: 'w35', no: 35, name: '৩৫ নং বকশীর হাট', label: '৩৫ নং বকশীর হাট', short: '৩৫ নং বকশীর হাট', en: 'Bakshirhat', spot: "টেরিবাজার বস্ত্র মার্কেট ও খাতুনগঞ্জ প্রাচীন মসলা আড়ত", group: 'trade', lx: 335.9, ly: 456.3, d: ctgRealWardPaths['w35'] },
    { id: 'w34', no: 34, name: '৩৪ নং পাথরঘাটা', label: '৩৪ নং পাথরঘাটা', short: '৩৪ নং পাথরঘাটা', en: 'Patharghata', spot: "ঐতিহাসিক পর্তুগিজ পাড়া ও ক্যাথলিক চার্চ (১৮৬৪)", group: 'trade', lx: 313.2, ly: 463.9, d: ctgRealWardPaths['w34'] },
    { id: 'w33', no: 33, name: '৩৩ নং ফিরিঙ্গি বাজার', label: '৩৩ নং ফিরিঙ্গি বাজার', short: '৩৩ নং ফিরিঙ্গি বাজার', en: 'Firingi Bazar', spot: "ফিরিঙ্গি বাজার কর্ণফুলী নদী তীর ও ব্রিটিশ বধ্যভূমি", group: 'trade', lx: 291.4, ly: 469.1, d: ctgRealWardPaths['w33'] },
    { id: 'w29', no: 29, name: '২৯ নং পশ্চিম মাদারবাড়ী', label: '২৯ নং পশ্চিম মাদারবাড়ী', short: '২৯ নং প. মাদারবাড়ী', en: 'West Madarbari', spot: "মাঝিরঘাট কর্ণফুলী ঘাট ও লবণ বাণিজ্য আড়ত", group: 'trade', lx: 252.4, ly: 477.8, d: ctgRealWardPaths['w29'] },
    { id: 'w30', no: 30, name: '৩০ নং পূর্ব মাদারবাড়ী', label: '৩০ নং পূর্ব মাদারবাড়ী', short: '৩০ নং পূ. মাদারবাড়ী', en: 'East Madarbari', spot: "রেলওয়ে স্টেশন এপ্রোচ ও সদরঘাট সংযোগ", group: 'trade', lx: 270.2, ly: 469.7, d: ctgRealWardPaths['w30'] },
    { id: 'w23', no: 23, name: '২৩ নং উত্তর পাঠানটুলী', label: '২৩ নং উত্তর পাঠানটুলী', short: '২৩ নং উ. পাঠানটুলী', en: 'North Pathantooly', spot: "দেওয়ানহাট মোড়, ফ্লাইওভার ও মনসুরাবাদ", group: 'agrabad', lx: 235.5, ly: 451, d: ctgRealWardPaths['w23'] },
    { id: 'w25', no: 25, name: '২৫ নং রামপুর', label: '২৫ নং রামপুর', short: '২৫ নং রামপুর', en: 'Rampur', spot: "পোর্ট কানেক্টিং রোড, সবুজবাগ ও শান্তিবাগ আবাসিক", group: 'agrabad', lx: 162.8, ly: 441.7, d: ctgRealWardPaths['w25'] },
    { id: 'w28', no: 28, name: '২৮ নং পাঠানটুলী', label: '২৮ নং পাঠানটুলী', short: '২৮ নং পাঠানটুলী', en: 'Pathantooly', spot: "ডবলমুরিং থানা মোড় ও কদমতলী বাস টার্মিনাল", group: 'agrabad', lx: 235.6, ly: 481.4, d: ctgRealWardPaths['w28'] },
    { id: 'w24', no: 24, name: '২৪ নং উত্তর আগ্রাবাদ', label: '২৪ নং উত্তর আগ্রাবাদ', short: '২৪ নং উ. আগ্রাবাদ', en: 'North Agrabad', spot: "আগ্রাবাদ বাণিজ্যিক ব্যাংক পাড়া ও বাদামতলী মোড়", group: 'agrabad', lx: 206.3, ly: 458.8, d: ctgRealWardPaths['w24'] },
    { id: 'w26', no: 26, name: '২৬ নং উত্তর হালিশহর', label: '২৬ নং উত্তর হালিশহর', short: '২৬ নং উ. হালিশহর', en: 'North Halishahar', spot: "হালিশহর আর্টিলারি সেন্টার ও আবাহনী খেলার মাঠ", group: 'agrabad', lx: 108.2, ly: 453.9, d: ctgRealWardPaths['w26'] },
    { id: 'w27', no: 27, name: '২৭ নং দক্ষিণ আগ্রাবাদ', label: '২৭ নং দক্ষিণ আগ্রাবাদ', short: '২৭ নং দ. আগ্রাবাদ', en: 'South Agrabad', spot: "মনোরম জাম্বুরি পার্ক ও লেক, নৃবিজ্ঞান জাদুঘর", group: 'agrabad', lx: 208.9, ly: 486.7, d: ctgRealWardPaths['w27'] },
    { id: 'w36', no: 36, name: '৩৬ নং গোসাইলডাঙ্গা', label: '৩৬ নং গোসাইলডাঙ্গা', short: '৩৬ নং গোসাইলডাঙ্গা', en: 'Gosaildanga', spot: "চট্টগ্রাম কাস্টমস হাউস, বন্দর ভবন এলাকা ও বারিক বিল্ডিং মোড়", group: 'port', lx: 207.5, ly: 512, d: ctgRealWardPaths['w36'] },
    { id: 'w37', no: 37, name: '৩৭ নং উত্তর মধ্যম হালিশহর', label: '৩৭ নং উত্তর মধ্যম হালিশহর', short: '৩৭ নং উ.ম. হালিশহর', en: 'North Mid Halishahar', spot: "আনন্দবাজার সমুদ্র সৈকত ও হালিশহর হাউজিং কে-ব্লক", group: 'port', lx: 149.4, ly: 499.2, d: ctgRealWardPaths['w37'] },
    { id: 'w38', no: 38, name: '৩৮ নং দক্ষিণ মধ্যম হালিশহর', label: '৩৮ নং দক্ষিণ মধ্যম হালিশহর', short: '৩৮ নং দ.ম. হালিশহর', en: 'South Mid Halishahar', spot: "পোর্ট কন্টেইনার টার্মিনাল ইয়ার্ড ও বন্দর সংযোগ", group: 'port', lx: 153.4, ly: 542.8, d: ctgRealWardPaths['w38'] },
    { id: 'w39', no: 39, name: '৩৯ নং দক্ষিণ হালিশহর', label: '৩৯ নং দক্ষিণ হালিশহর', short: '৩৯ নং দ. হালিশহর', en: 'South Halishahar', spot: "চট্টগ্রাম ইপিজেড (CEPZ), মাইজপাড়া ও কাঠগড় মোড়", group: 'port', lx: 150.1, ly: 603.1, d: ctgRealWardPaths['w39'] },
    { id: 'w40', no: 40, name: '৪০ নং উত্তর পতেঙ্গা', label: '৪০ নং উত্তর পতেঙ্গা', short: '৪০ নং উ. পতেঙ্গা', en: 'North Patenga', spot: "শাহ আমানত আন্তর্জাতিক বিমানবন্দর, ড্রাই ডক ও বোট ক্লাব", group: 'port', lx: 178.7, ly: 670.4, d: ctgRealWardPaths['w40'] },
    { id: 'w41', no: 41, name: '৪১ নং দক্ষিণ পতেঙ্গা', label: '৪১ নং দক্ষিণ পতেঙ্গা', short: '৪১ নং দ. পতেঙ্গা', en: 'South Patenga', spot: "পতেঙ্গা সমুদ্র সৈকত (Patenga Sea Beach), নেভাল রোড ও টানেল মোহনা", group: 'port', lx: 218.5, ly: 733, d: ctgRealWardPaths['w41'] }
  ];

  const cityWardGroups = [
    { id: 'north', title: 'উত্তর ও পাহাড়তলী অঞ্চল (৮টি ওয়ার্ড)', items: ctgCityWards.filter(w => w.group === 'north') },
    { id: 'central', title: 'কেন্দ্রীয় ঐতিহ্য ও সংস্কৃতি অঞ্চল (৮টি ওয়ার্ড)', items: ctgCityWards.filter(w => w.group === 'central') },
    { id: 'trade', title: 'বাণিজ্য, কর্ণফুলী তীর ও ঘাট অঞ্চল (৮টি ওয়ার্ড)', items: ctgCityWards.filter(w => w.group === 'trade') },
    { id: 'west', title: 'পশ্চিম উপকূল ও পাহাড়তলী স্টেডিয়াম (৫টি ওয়ার্ড)', items: ctgCityWards.filter(w => w.group === 'west') },
    { id: 'agrabad', title: 'আগ্রাবাদ ও পশ্চিম হালিশহর (৬টি ওয়ার্ড)', items: ctgCityWards.filter(w => w.group === 'agrabad') },
    { id: 'port', title: 'বন্দর, উপকূল ও পতেঙ্গা সমুদ্র সৈকত (৬টি ওয়ার্ড)', items: ctgCityWards.filter(w => w.group === 'port') }
  ];

  // State
  let currentPassportMode = 'city'; // 'city' (41 Wards) | 'district' (17 Zones & Highlights)
  try {
    const savedMode = localStorage.getItem('ctg_passport_mode');
    if (savedMode === 'district' || savedMode === 'city') currentPassportMode = savedMode;
  } catch (e) {}

  const allPassportItems = passportGroups.flatMap(g => g.items.map(it => ({ ...it, groupId: g.id })));
  let checkedPassportIds = new Set();
  let checkedCityWardIds = new Set();
  const passportChangeListeners = [];

  // Load saved passport state from localStorage (clean 0% start for new visitors)
  try {
    const validDistrictIds = new Set(allPassportItems.map(i => i.id));
    const savedDistrictIds = JSON.parse(localStorage.getItem('ctg_passport_checked') || 'null');
    if (Array.isArray(savedDistrictIds)) {
      savedDistrictIds.forEach(id => { if (validDistrictIds.has(id)) checkedPassportIds.add(id); });
    }

    const validWardIds = new Set(ctgCityWards.map(w => w.id));
    const savedCityIds = JSON.parse(localStorage.getItem('ctg_city_checked') || 'null');
    if (Array.isArray(savedCityIds)) {
      savedCityIds.forEach(id => { if (validWardIds.has(id)) checkedCityWardIds.add(id); });
    }

    let savedName = localStorage.getItem('ctg_passport_name') || '';
    // Clear legacy sample state (sample name + exact old starter set) so
    // first-time visitors start clean at 0%; real saved progress is kept.
    const SAMPLE_NAME = 'রাহিম উদ্দিন';
    const SAMPLE_IDS = ['z_city', 'z_mirsarai', 'z_fatikchhari_uttar', 'z_sitakunda', 'n_patenga', 'h_crb', 'f_mezban'];
    if (savedName === SAMPLE_NAME && checkedPassportIds.size === SAMPLE_IDS.length &&
        SAMPLE_IDS.every(id => checkedPassportIds.has(id))) {
      checkedPassportIds.clear();
      savedName = '';
      try {
        localStorage.setItem('ctg_passport_checked', '[]');
        localStorage.removeItem('ctg_passport_name');
      } catch (e) {}
    }
    const nameInput = document.getElementById('passportUserName');
    if (nameInput && savedName) nameInput.value = savedName;
  } catch (e) {}

  function toBanglaDigits(num) {
    const map = ['০','১','২','৩','৪','৫','৬','৭','৮','৯'];
    return String(num).replace(/\d/g, d => map[d]);
  }

  function getPassportRank(percent) {
    if (percent <= 25) {
      return { 
        title: 'আমি চট্টগ্রাম থাকি', 
        desc: 'চট্টগ্রামের রূপ দেখা কেবল শুরু! আরও পাহাড়, ঝর্ণা ও সৈকত আপনার অপেক্ষায়।' 
      };
    }
    if (percent <= 55) {
      return { 
        title: 'আই চিটাইংগে', 
        desc: 'চট্টগ্রামের প্রধান প্রধান স্থানগুলো চষে ফেলেছেন! এবার বাকি উপজেলাগুলোর পালা।' 
      };
    }
    if (percent <= 84) {
      return { 
        title: 'আই হাস চিটাইংগে', 
        desc: 'পাহাড় থেকে সমুদ্র, চাটগাঁর আনাচে-কানাচে আপনার পদচিহ্ন! আপনি পুরোদস্তুর এক্সপ্লোরার!' 
      };
    }
    return { 
      title: 'আর চৌইদ্দ গুস্টি চিটাইংগে', 
      desc: 'বাপরে বাপ! বন্দরনগরী চট্টগ্রামের প্রতিটি কোণ, পাহাড়, ঝর্ণা, বলি খেলা ও মেজবানের খাঁটি লিজেন্ড আপনি!' 
    };
  }

  function getCityPassportRank(percent) {
    if (percent >= 85) {
      return {
        title: 'হেরিটেজ সিটি কিংবদন্তি (Chittagong Master)',
        desc: 'অবিশ্বাস্য! আপনি চট্টগ্রাম মহানগরের প্রায় প্রতিটি অলিগলি চষে ফেলেছেন—আপনি সত্যিকারের জীবন্ত চাটগাঁইয়া এনসাইক্লোপিডিয়া!'
      };
    }
    if (percent >= 60) {
      return {
        title: 'আগ্রাবাদ-টু-পতেঙ্গা পরিব্রাজক (City Voyager)',
        desc: 'চমৎকার! বন্দর, পাহাড় ও উপকূল মিলিয়ে শহরের বেশিরভাগ ওয়ার্ডে আপনার স্পষ্ট পদচিহ্ন রয়েছে।'
      };
    }
    if (percent >= 35) {
      return {
        title: 'পাকা চাটগাঁইয়া নগরবাসী (Port City Explorer)',
        desc: 'দারুণ! শহরের প্রধান সব পাড়া ও ঐতিহাসিক স্পট আপনার চেনা। বাকি ওয়ার্ডগুলোও দ্রুত কভার করুন!'
      };
    }
    if (percent >= 15) {
      return {
        title: 'চাটগাঁইয়া পথচারী (Town Walker)',
        desc: 'ভালো শুরু! মহানগরের বেশ কয়েকটি গুরুত্বপূর্ণ এলাকায় আপনার নিয়মিত বিচরণ রয়েছে।'
      };
    }
    return {
      title: 'নবাগত নগরবাসী (City Novice)',
      desc: 'মাত্র শহর চেনা শুরু করেছেন! নিচের ৪১টি ওয়ার্ড ম্যাপ দেখে আপনার ঘোরা ওয়ার্ডগুলোতে টিক দিন।'
    };
  }

  window.switchPassportMode = function(mode) {
    if (mode !== 'city' && mode !== 'district') return;
    currentPassportMode = mode;
    try { localStorage.setItem('ctg_passport_mode', mode); } catch (e) {}

    const btnCity = document.getElementById('btnModeCity');
    const btnDistrict = document.getElementById('btnModeDistrict');
    if (btnCity && btnDistrict) {
      if (mode === 'city') {
        btnCity.classList.add('active');
        btnCity.setAttribute('aria-selected', 'true');
        btnDistrict.classList.remove('active');
        btnDistrict.setAttribute('aria-selected', 'false');
      } else {
        btnDistrict.classList.add('active');
        btnDistrict.setAttribute('aria-selected', 'true');
        btnCity.classList.remove('active');
        btnCity.setAttribute('aria-selected', 'false');
      }
    }
    renderPassportChecklistAndMap();
  };

  window.showCtgWardHover = function(wardId) {
    const bar = document.getElementById('ctgMapHoverBar');
    const textEl = document.getElementById('ctgMapHoverText');
    if (!bar || !textEl) return;
    const w = ctgCityWards.find(item => item.id === wardId);
    if (!w) return;
    const isVis = checkedCityWardIds.has(w.id);
    bar.classList.add('active');
    textEl.innerHTML = `<strong>${w.name}</strong> · <span>${w.spot}</span> <span class="${isVis ? 'hover-vis' : 'hover-unvis'}">${isVis ? '(✓ ঘোরা হয়েছে)' : '(ক্লিক করে যুক্ত করুন)'}</span>`;
  };

  window.showCtgZoneHover = function(zoneId) {
    const bar = document.getElementById('ctgMapHoverBar');
    const textEl = document.getElementById('ctgMapHoverText');
    if (!bar || !textEl) return;
    const z = passportGroups[0].items.find(item => item.id === zoneId);
    if (!z) return;
    const isVis = checkedPassportIds.has(z.id);
    bar.classList.add('active');
    textEl.innerHTML = `<strong>${z.label}</strong> <span class="${isVis ? 'hover-vis' : 'hover-unvis'}">${isVis ? '(✓ ঘোরা হয়েছে)' : '(ক্লিক করে যুক্ত করুন)'}</span>`;
  };

  window.resetCtgMapHover = function() {
    const bar = document.getElementById('ctgMapHoverBar');
    const textEl = document.getElementById('ctgMapHoverText');
    if (!bar || !textEl) return;
    bar.classList.remove('active');
    textEl.textContent = currentPassportMode === 'city'
      ? 'মানচিত্রের যেকোনো ওয়ার্ডে মাউস রাখুন... (ক্লিক করে ঘোরা চিহ্নিত করুন)'
      : 'মানচিত্রের যেকোনো অঞ্চলে মাউস রাখুন... (ক্লিক করে ঘোরা চিহ্নিত করুন)';
  };

  function renderPassportChecklistAndMap() {
    const container = document.getElementById('passportChecklistContainer');
    const svgMap = document.getElementById('ctgPassportSvgMap');
    if (!container || !svgMap) return;

    if (currentPassportMode === 'city') {
      // 1. Render Chittagong City Corporation 41 Wards Interactive Map (Authentic GIS Boundaries)
      svgMap.setAttribute('viewBox', '25 25 430 775');
      svgMap.innerHTML = ctgCityWards.map(w => {
        const isVis = checkedCityWardIds.has(w.id);
        return `
          <g class="svg-zone-node ${isVis ? 'visited' : ''}" data-action="togglePassportItem" data-item-id="${escapeHTML(w.id)}" data-ward-hover="${escapeHTML(w.id)}" role="button" tabindex="0" aria-pressed="${isVis}" aria-label="${escapeHTML(w.name)}${isVis ? ' (ঘোরা হয়েছে)' : ' (ঘোরা চিহ্নিত করতে ক্লিক করুন)'}">
            <title>${w.name}: ${w.spot} - ${isVis ? 'ঘোরা হয়েছে ✓' : 'ক্লিক করে সবুজ করুন'}</title>
            <path d="${w.d}"/>
            <text x="${w.lx}" y="${w.ly}" class="w-map-label">${toBanglaDigits(w.no)}</text>
          </g>
        `;
      }).join('');

      // 2. Render Checklist Groups for 41 Wards
      container.innerHTML = cityWardGroups.map(grp => {
        const doneInGrp = grp.items.filter(i => checkedCityWardIds.has(i.id)).length;
        return `
          <div class="p-check-group">
            <div class="p-check-group-title">
              <span>${grp.title}</span>
              <span style="font-family:var(--mono); font-size:.76rem; color:var(--cargo-rust);">${toBanglaDigits(doneInGrp)}/${toBanglaDigits(grp.items.length)}</span>
            </div>
            <div class="p-check-grid">
              ${grp.items.map(it => {
                const checked = checkedCityWardIds.has(it.id);
                return `
                  <div class="p-check-item ${checked ? 'checked' : ''}" data-action="togglePassportItem" data-item-id="${escapeHTML(it.id)}" role="checkbox" aria-checked="${checked}" tabindex="0">
                    <span class="p-check-box">${checked ? '✓' : ''}</span>
                    <span class="p-check-text">
                      <strong class="p-check-main">${(window.ctgI18n && window.ctgI18n.getLang() === 'en' && it.en) ? escapeHTML(it.en) : it.label}</strong>
                      <small class="p-check-sub">${it.spot}</small>
                    </span>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `;
      }).join('');

    } else {
      // 1. Render Real Geographic SVG Map of Chattogram District (17 zones;
      // Fatikchhari Uttar has no boundary path yet — checklist-only, no invented border)
      svgMap.setAttribute('viewBox', '0 0 380 490');
      const zoneItems = passportGroups[0].items;
      svgMap.innerHTML = zoneItems.filter(z => ctgRealZonePaths[z.id]).map(z => {
        const isVis = checkedPassportIds.has(z.id);
        const dPath = ctgRealZonePaths[z.id] || '';
        return `
          <g class="svg-zone-node ${isVis ? 'visited' : ''}" data-action="togglePassportItem" data-item-id="${escapeHTML(z.id)}" data-zone-hover="${escapeHTML(z.id)}" role="button" tabindex="0" aria-pressed="${isVis}" aria-label="${escapeHTML(z.label)}${isVis ? ' (ঘোরা হয়েছে)' : ' (ঘোরা চিহ্নিত করতে ক্লিক করুন)'}">
            <title>${z.short} (${isVis ? 'ঘোরা হয়েছে ✓' : 'ক্লিক করে সবুজ করুন'})</title>
            <path d="${dPath}"/>
          </g>
        `;
      }).join('');

      // 2. Render District Checklist Groups
      container.innerHTML = passportGroups.map(grp => {
        const doneInGrp = grp.items.filter(i => checkedPassportIds.has(i.id)).length;
        return `
          <div class="p-check-group">
            <div class="p-check-group-title">
              <span>${grp.title}</span>
              <span style="font-family:var(--mono); font-size:.76rem; color:var(--cargo-rust);">${toBanglaDigits(doneInGrp)}/${toBanglaDigits(grp.items.length)}</span>
            </div>
            <div class="p-check-grid">
              ${grp.items.map(it => {
                const checked = checkedPassportIds.has(it.id);
                return `
                  <div class="p-check-item ${checked ? 'checked' : ''}" data-action="togglePassportItem" data-item-id="${escapeHTML(it.id)}" role="checkbox" aria-checked="${checked}" tabindex="0">
                    <span class="p-check-box">${checked ? '✓' : ''}</span>
                    <span>${it.label}</span>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `;
      }).join('');
    }

    updatePassportSummaryUI();
    if (window.ctgI18n) window.ctgI18n.refresh();
  }

  function updatePassportSummaryUI() {
    const isCity = (currentPassportMode === 'city');
    const total = isCity ? ctgCityWards.length : allPassportItems.length;
    const done = isCity ? checkedCityWardIds.size : checkedPassportIds.size;
    const percent = Math.round((done / total) * 100);
    const rank = isCity ? getCityPassportRank(percent) : getPassportRank(percent);

    const nameInput = document.getElementById('passportUserName');
    const rawName = nameInput?.value.trim() || '';
    try {
      localStorage.setItem('ctg_passport_name', rawName);
      if (isCity) {
        localStorage.setItem('ctg_city_checked', JSON.stringify(Array.from(checkedCityWardIds)));
      } else {
        localStorage.setItem('ctg_passport_checked', JSON.stringify(Array.from(checkedPassportIds)));
      }
    } catch (e) {}

    const holderEl = document.getElementById('pCardHolderName');
    if (holderEl) {
      holderEl.textContent = rawName ? `অভিযাত্রী: ${rawName}` : 'অভিযাত্রী: আপনার নাম লিখুন';
    }

    const eyebrowEl = document.querySelector('.p-card-eyebrow');
    if (eyebrowEl) {
      eyebrowEl.textContent = isCity
        ? 'CHATTOGRAM CITY CORPORATION · 41 WARDS EXPLORER PASSPORT'
        : 'PORTO GRANDE DE BENGALA · OFFICIAL EXPLORER PASSPORT';
    }

    const stampEl = document.querySelector('.p-card-stamp');
    if (stampEl) {
      stampEl.innerHTML = isCity ? 'CCC 41<br>VERIFIED' : 'CTG<br>VERIFIED';
    }

    const mapCapEl = document.querySelector('.p-map-caption');
    if (mapCapEl) {
      mapCapEl.innerHTML = isCity
        ? '<b>চট্টগ্রাম মহানগরের ৪১টি ওয়ার্ডের মানচিত্র:</b> যেকোনো ওয়ার্ডে ক্লিক করলেই সবুজ হবে!'
        : '<b>চট্টগ্রাম জেলার মানচিত্র:</b> যেকোনো অঞ্চলে ক্লিক করলেই সবুজ হয়ে যাবে! <small>(ফটিকছড়ি উত্তর নতুন উপজেলা — মানচিত্রে সীমানা হালনাগাদ বাকি, তালিকা থেকে টিক দিন)</small>';
    }

    const pctEl = document.getElementById('pScorePercent');
    if (pctEl) pctEl.textContent = `${toBanglaDigits(percent)}%`;

    const scoreLbl = document.querySelector('.p-score-lbl');
    if (scoreLbl) scoreLbl.textContent = isCity ? 'ওয়ার্ড এক্সপ্লোরড' : 'এক্সপ্লোরড';

    const rankTag = document.getElementById('pRankTag');
    if (rankTag) rankTag.textContent = rank.title;

    const rankDesc = document.getElementById('pRankDesc');
    if (rankDesc) rankDesc.textContent = rank.desc;

    const miniStats = document.getElementById('pMiniStats');
    if (miniStats) {
      if (isCity) {
        const nDone = cityWardGroups[0].items.filter(w => checkedCityWardIds.has(w.id)).length;
        const cDone = cityWardGroups[1].items.filter(w => checkedCityWardIds.has(w.id)).length;
        const tDone = cityWardGroups[2].items.filter(w => checkedCityWardIds.has(w.id)).length;
        const wDone = cityWardGroups[3].items.filter(w => checkedCityWardIds.has(w.id)).length;
        const aDone = cityWardGroups[4].items.filter(w => checkedCityWardIds.has(w.id)).length;
        const pDone = cityWardGroups[5].items.filter(w => checkedCityWardIds.has(w.id)).length;
        miniStats.innerHTML = `
          <span>উত্তর: ${toBanglaDigits(nDone)}/৮</span>
          <span>ঐতিহ্য: ${toBanglaDigits(cDone)}/৮</span>
          <span>বাণিজ্য: ${toBanglaDigits(tDone)}/৮</span>
          <span>আগ্রাবাদ: ${toBanglaDigits(wDone + aDone)}/১১</span>
          <span>পতেঙ্গা: ${toBanglaDigits(pDone)}/৬</span>
        `;
      } else {
        const zoneCount = passportGroups[0].items.filter(i => checkedPassportIds.has(i.id)).length;
        const natureCount = passportGroups[1].items.filter(i => checkedPassportIds.has(i.id)).length;
        const heritageFoodCount = (
          passportGroups[2].items.filter(i => checkedPassportIds.has(i.id)).length +
          passportGroups[3].items.filter(i => checkedPassportIds.has(i.id)).length
        );
        miniStats.innerHTML = `
          <span>অঞ্চল: ${toBanglaDigits(zoneCount)}/${toBanglaDigits(passportGroups[0].items.length)}</span>
          <span>পর্যটন ও স্পট: ${toBanglaDigits(natureCount)}/${toBanglaDigits(passportGroups[1].items.length)}</span>
          <span>ঐতিহ্য ও স্বাদ: ${toBanglaDigits(heritageFoodCount)}/${toBanglaDigits(passportGroups[2].items.length + passportGroups[3].items.length)}</span>
        `;
      }
    }

    const totalBadge = document.getElementById('pCheckedTotalBadge');
    if (totalBadge) {
      totalBadge.textContent = isCity
        ? `${toBanglaDigits(done)} / ৪১ ওয়ার্ড সম্পন্ন`
        : `${toBanglaDigits(done)} / ${toBanglaDigits(total)} সম্পন্ন`;
    }
    passportChangeListeners.forEach(fn => { try { fn(); } catch (e) {} });
  }

  window.togglePassportItem = function(itemId) {
    if (currentPassportMode === 'city') {
      if (!ctgCityWards.some(w => w.id === itemId)) return;
      if (checkedCityWardIds.has(itemId)) {
        checkedCityWardIds.delete(itemId);
      } else {
        checkedCityWardIds.add(itemId);
      }
      renderPassportChecklistAndMap();
      showCtgWardHover(itemId);
    } else {
      if (!allPassportItems.some(i => i.id === itemId)) return;
      if (checkedPassportIds.has(itemId)) {
        checkedPassportIds.delete(itemId);
      } else {
        checkedPassportIds.add(itemId);
      }
      renderPassportChecklistAndMap();
      showCtgZoneHover(itemId);
    }
  };

  // District items from extras/friend panels must toggle the district set
  // even while the city (41-ward) mode is on screen.
  window.toggleDistrictPassportItem = function(itemId) {
    if (!allPassportItems.some(i => i.id === itemId)) return;
    if (checkedPassportIds.has(itemId)) checkedPassportIds.delete(itemId);
    else checkedPassportIds.add(itemId);
    try { localStorage.setItem('ctg_passport_checked', JSON.stringify(Array.from(checkedPassportIds))); } catch (e) {}
    if (currentPassportMode === 'district') renderPassportChecklistAndMap();
    else passportChangeListeners.forEach(fn => { try { fn(); } catch (e) {} });
  };

  window.updateCtgPassportState = function() {
    updatePassportSummaryUI();
  };

  window.presetCtgPassport = function(mode) {
    const currentCount = currentPassportMode === 'city' ? checkedCityWardIds.size : checkedPassportIds.size;
    if (currentCount > 0 && !window.confirm('আপনার বর্তমান সিলেকশন বদলে যাবে। নিশ্চিত তো?')) return;
    if (currentPassportMode === 'city') {
      checkedCityWardIds.clear();
      if (mode === 'all') {
        ctgCityWards.forEach(w => checkedCityWardIds.add(w.id));
        showToast('অভিনন্দন! চট্টগ্রাম মহানগরের ৪১টি ওয়ার্ডের সবগুলো সিলেক্ট করা হয়েছে!');
      } else if (mode === 'popular') {
        ['w1', 'w3', 'w4', 'w7', 'w14', 'w15', 'w16', 'w21', 'w24', 'w27', 'w31', 'w32', 'w35', 'w41'].forEach(id => checkedCityWardIds.add(id));
        showToast('মহানগরের প্রধান প্রধান জনপ্রিয় ওয়ার্ডগুলো সিলেক্ট করা হয়েছে!');
      } else {
        showToast('ওয়ার্ড পাসপোর্ট চেকলিস্ট রিসেট করা হয়েছে।');
      }
    } else {
      checkedPassportIds.clear();
      if (mode === 'all') {
        allPassportItems.forEach(i => checkedPassportIds.add(i.id));
        showToast('অভিনন্দন! ১০০% চট্টগ্রাম জেলা এক্সপ্লোরার লিজেন্ড সিলেক্ট করা হয়েছে!');
      } else if (mode === 'popular') {
        allPassportItems.filter(i => i.popular).forEach(i => checkedPassportIds.add(i.id));
        showToast('চট্টগ্রাম জেলার জনপ্রিয় স্পট ও উপজেলাগুলো সিলেক্ট করা হয়েছে!');
      } else {
        showToast('জেলা পাসপোর্ট চেকলিস্ট রিসেট করা হয়েছে।');
      }
    }
    renderPassportChecklistAndMap();
  };

  window.sharePassportScoreText = function() {
    const isCity = (currentPassportMode === 'city');
    const total = isCity ? ctgCityWards.length : allPassportItems.length;
    const done = isCity ? checkedCityWardIds.size : checkedPassportIds.size;
    const percent = Math.round((done / total) * 100);
    const rank = isCity ? getCityPassportRank(percent) : getPassportRank(percent);
    const nameInput = document.getElementById('passportUserName');
    const userName = nameInput?.value.trim() || 'একজন চট্টগ্রাম অভিযাত্রী';

    let text = '';
    if (isCity) {
      text = `🏙️ আমার চাটগাঁইয়া মহানগর পাসপোর্ট স্কোর: ${toBanglaDigits(percent)}% (${toBanglaDigits(done)}/৪১ ওয়ার্ড)!\n👤 অভিযাত্রী: ${userName}\n🎖️ খেতাব: ${rank.title}\n\nআপনি চট্টগ্রাম শহরের ৪১টি ওয়ার্ডের কতটিতে পা রেখেছেন? আপনার সিটি পাসপোর্ট কার্ড বানিয়ে চ্যালেঞ্জ নিন:\n👉 https://ctgportal.gtouchbd.com/?view=passport#ctg-passport`;
    } else {
      const zoneCount = passportGroups[0].items.filter(i => checkedPassportIds.has(i.id)).length;
      text = `🏆 আমার চাটগাঁইয়া জেলা পাসপোর্ট স্কোর: ${toBanglaDigits(percent)}% (${toBanglaDigits(done)}/${toBanglaDigits(total)})!\n👤 অভিযাত্রী: ${userName}\n🎖️ খেতাব: ${rank.title}\nঘোরা অঞ্চল: ${toBanglaDigits(zoneCount)}/${toBanglaDigits(passportGroups[0].items.length)}টি (মহানগর + উপজেলা)\n\nআপনি কত % চট্টগ্রাম চষে বেড়িয়েছেন? আপনার পাসপোর্ট কার্ড তৈরি করুন:\n👉 https://ctgportal.gtouchbd.com/?view=passport#ctg-passport`;
    }

    if (navigator.share) {
      navigator.share({
        title: isCity ? 'আমার চট্টগ্রাম মহানগর ৪১ ওয়ার্ড পাসপোর্ট' : 'আমার চট্টগ্রাম জেলা পাসপোর্ট স্কোর',
        text: text,
        url: 'https://ctgportal.gtouchbd.com/?view=passport#ctg-passport'
      }).catch(() => {});
    } else if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        showToast('আপনার স্কোর ও চ্যালেঞ্জ মেসেজ কপি হয়েছে! ফেসবুকে পোস্ট করুন!');
      });
    }
  };

  // Word-wraps canvas text inside maxWidth; truncates with … after maxLines
  function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight, maxLines = 3) {
    const words = String(text).split(/\s+/);
    let line = '';
    let lines = 0;
    for (let i = 0; i < words.length; i++) {
      const test = line ? line + ' ' + words[i] : words[i];
      if (ctx.measureText(test).width > maxWidth && line) {
        if (lines === maxLines - 1) {
          ctx.fillText(line + '…', x, y + lines * lineHeight);
          return lines + 1;
        }
        ctx.fillText(line, x, y + lines * lineHeight);
        lines++;
        line = words[i];
      } else {
        line = test;
      }
    }
    if (line) { ctx.fillText(line, x, y + lines * lineHeight); lines++; }
    return lines;
  }
  window.wrapCanvasText = wrapCanvasText;

  // Draws text shrunk to fit maxWidth (min 60% size), ellipsis if still long.
  function fitCanvasText(ctx, text, x, y, maxWidth) {
    const m = ctx.font.match(/^(\d+)\s*(\d+(?:\.\d+)?)px\s+(.*)$/);
    let str = String(text);
    if (ctx.measureText(str).width > maxWidth && m) {
      const size = Math.max(parseFloat(m[2]) * 0.6, parseFloat(m[2]) * maxWidth / ctx.measureText(str).width);
      ctx.font = `${m[1]} ${size}px ${m[3]}`;
    }
    while (str.length > 1 && ctx.measureText(str).width > maxWidth) str = str.slice(0, -1);
    if (str !== String(text)) str = str.trimEnd() + '…';
    ctx.fillText(str, x, y);
  }
  window.fitCanvasText = fitCanvasText;

  // New lighthouse logo for posters (cached; resolves null on failure)
  let posterLogoPromise = null;
  function loadPosterLogo() {
    if (!posterLogoPromise) {
      posterLogoPromise = new Promise(resolve => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => resolve(null);
        img.src = 'icons/icon-512.png';
      });
    }
    return posterLogoPromise;
  }
  window.loadPosterLogo = loadPosterLogo;
  function drawPosterLogo(ctx, img, cx, cy, r) {
    if (!img) return;
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.clip();
    ctx.drawImage(img, cx - r, cy - r, r * 2, r * 2);
    ctx.restore();
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = '#E3A857'; ctx.lineWidth = 3; ctx.stroke();
  }
  window.drawPosterLogo = drawPosterLogo;

  // ---------- High-Resolution HTML5 Canvas Poster Generator (PNG Download) ----------
  window.downloadPassportPoster = async function() {
    try { if (document.fonts && document.fonts.ready) await document.fonts.ready; } catch (e) {}
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext('2d');

    const isCity = (currentPassportMode === 'city');
    const total = isCity ? ctgCityWards.length : allPassportItems.length;
    const done = isCity ? checkedCityWardIds.size : checkedPassportIds.size;
    const percent = Math.round((done / total) * 100);
    const rank = isCity ? getCityPassportRank(percent) : getPassportRank(percent);
    const userName = document.getElementById('passportUserName')?.value.trim() || 'চট্টগ্রাম অভিযাত্রী';

    // 1. Crisp Clean White Background with subtle warm parchment frame
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, 1080, 1350);

    // 2. Double Vintage Elegant Border Frame (Teal & Warm Amber Gold)
    ctx.strokeStyle = '#1F5C58';
    ctx.lineWidth = 4;
    ctx.strokeRect(34, 34, 1012, 1282);
    ctx.strokeStyle = 'rgba(181, 87, 46, 0.4)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(46, 46, 988, 1258);

    // 3. Top Header Banner
    ctx.fillStyle = '#B5572E';
    ctx.font = '700 20px "IBM Plex Mono", monospace';
    ctx.fillText(isCity ? 'CHATTOGRAM CITY CORPORATION · 41 WARDS OFFICIAL PASSPORT' : 'PORTO GRANDE DE BENGALA · OFFICIAL EXPLORER PASSPORT', 76, 96);

    ctx.fillStyle = '#0F2438';
    ctx.font = '700 44px "Hind Siliguri", sans-serif';
    ctx.fillText(isCity ? 'আমার চাটগাঁইয়া মহানগর পাসপোর্ট ও ওয়ার্ড স্কোর' : 'আমার চাটগাঁইয়া জেলা পাসপোর্ট ও ভ্রমণ স্কোর', 76, 152);

    ctx.fillStyle = '#475569';
    ctx.font = '600 25px "Hind Siliguri", sans-serif';
    fitCanvasText(ctx, `অভিযাত্রী: ${userName}`, 76, 196, 720);

    // Stamp on Top Right
    ctx.save();
    ctx.translate(920, 125);
    ctx.rotate(-0.08);
    ctx.strokeStyle = '#B5572E';
    ctx.lineWidth = 3;
    ctx.strokeRect(-90, -40, 180, 80);
    ctx.fillStyle = '#B5572E';
    ctx.font = '700 20px "IBM Plex Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(isCity ? 'CCC 41 WARDS' : 'CTG PORTAL', 0, -6);
    ctx.fillText('VERIFIED ' + new Date().getFullYear(), 0, 22);
    ctx.restore();

    // Divider line
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(76, 224);
    ctx.lineTo(1004, 224);
    ctx.stroke();

    // 4. Score Ring & Rank Box (Left)
    ctx.beginPath();
    ctx.arc(190, 355, 92, 0, Math.PI * 2);
    ctx.fillStyle = '#F0FDF4';
    ctx.fill();
    ctx.lineWidth = 8;
    ctx.strokeStyle = '#1F5C58';
    ctx.stroke();

    ctx.fillStyle = '#1F5C58';
    ctx.font = '700 54px "IBM Plex Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`${toBanglaDigits(percent)}%`, 190, 362);
    ctx.fillStyle = '#475569';
    ctx.font = '600 20px "Hind Siliguri", sans-serif';
    ctx.fillText(isCity ? `${toBanglaDigits(done)}/৪১ ওয়ার্ড সম্পন্ন` : `${toBanglaDigits(done)}/${toBanglaDigits(total)} সম্পন্ন`, 190, 396);

    // Rank Info (Right of Score Circle)
    ctx.textAlign = 'left';
    ctx.fillStyle = '#B5572E';
    ctx.fillRect(320, 278, 660, 52);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 28px "Hind Siliguri", sans-serif';
    fitCanvasText(ctx, rank.title, 340, 314, 620);

    ctx.fillStyle = '#1E293B';
    ctx.font = '500 22px "Hind Siliguri", sans-serif';
    wrapCanvasText(ctx, rank.desc, 320, 366, 660, 28, 2);

    ctx.fillStyle = '#1F5C58';
    ctx.font = '600 21px "Hind Siliguri", sans-serif';
    if (isCity) {
      const nDone = cityWardGroups[0].items.filter(w => checkedCityWardIds.has(w.id)).length;
      const cDone = cityWardGroups[1].items.filter(w => checkedCityWardIds.has(w.id)).length;
      const tDone = cityWardGroups[2].items.filter(w => checkedCityWardIds.has(w.id)).length;
      const aDone = (cityWardGroups[3].items.filter(w => checkedCityWardIds.has(w.id)).length + cityWardGroups[4].items.filter(w => checkedCityWardIds.has(w.id)).length);
      const pDone = cityWardGroups[5].items.filter(w => checkedCityWardIds.has(w.id)).length;
      ctx.fillText(`উত্তর: ${toBanglaDigits(nDone)}/৮  |  ঐতিহ্য: ${toBanglaDigits(cDone)}/৮  |  বাণিজ্য: ${toBanglaDigits(tDone)}/৮  |  আগ্রাবাদ: ${toBanglaDigits(aDone)}/১১  |  পতেঙ্গা: ${toBanglaDigits(pDone)}/৬`, 320, 436);
    } else {
      const zoneCount = passportGroups[0].items.filter(i => checkedPassportIds.has(i.id)).length;
      const natureCount = passportGroups[1].items.filter(i => checkedPassportIds.has(i.id)).length;
      const heritageFoodCount = (
        passportGroups[2].items.filter(i => checkedPassportIds.has(i.id)).length +
        passportGroups[3].items.filter(i => checkedPassportIds.has(i.id)).length
      );
      ctx.fillText(`অঞ্চল: ${toBanglaDigits(zoneCount)}/${toBanglaDigits(passportGroups[0].items.length)}   |   পর্যটন ও স্পট: ${toBanglaDigits(natureCount)}/${toBanglaDigits(passportGroups[1].items.length)}   |   ঐতিহ্য ও স্বাদ: ${toBanglaDigits(heritageFoodCount)}/১২`, 320, 436);
    }

    // 5. Draw Stylized Map (Left Half of Poster Body) & Checked Badges (Right Half)
    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(76, 475, 450, 690);
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 2;
    ctx.strokeRect(76, 475, 450, 690);

    ctx.fillStyle = '#0F2438';
    ctx.font = '700 22px "Hind Siliguri", sans-serif';
    ctx.fillText(isCity ? 'আমার ঘোরা চট্টগ্রাম মহানগরের ৪১ ওয়ার্ড' : 'আমার ঘোরা চট্টগ্রামের অঞ্চল ম্যাপ', 102, 514);

    if (isCity) {
      // Draw 41 City Wards on Canvas (Authentic Surveyed GIS Map)
      ctx.save();
      ctx.translate(110, 510);
      ctx.scale(0.80, 0.80);
      ctx.lineJoin = 'round';

      ctgCityWards.forEach(w => {
        const isVis = checkedCityWardIds.has(w.id);
        const p2d = new Path2D(w.d);
        ctx.fillStyle = isVis ? '#10B981' : '#F87171';
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 1.35;
        ctx.fill(p2d);
        ctx.stroke(p2d);

        // Crisp ward numbers with halo outline
        if (w.lx && w.ly) {
          ctx.save();
          ctx.font = '700 11px "Hind Siliguri", sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.strokeStyle = '#FFFFFF';
          ctx.lineWidth = 3;
          ctx.lineJoin = 'round';
          ctx.strokeText(toBanglaDigits(w.no), w.lx, w.ly);
          ctx.fillStyle = isVis ? '#064E3B' : '#0F172A';
          ctx.fillText(toBanglaDigits(w.no), w.lx, w.ly);
          ctx.restore();
        }
      });
      ctx.restore();
    } else {
      // Render Real Geographic District Map
      ctx.save();
      ctx.translate(106, 535);
      ctx.scale(1.04, 1.04);
      ctx.lineJoin = 'round';
      passportGroups[0].items.forEach(z => {
        const dPath = ctgRealZonePaths[z.id];
        if (!dPath) return;
        const isVis = checkedPassportIds.has(z.id);
        const p2d = new Path2D(dPath);
        ctx.fillStyle = isVis ? '#10B981' : '#F87171';
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 1.35;
        ctx.fill(p2d);
        ctx.stroke(p2d);
      });
      ctx.restore();
    }

    // Map Legend inside Canvas Box
    ctx.fillStyle = '#10B981';
    ctx.fillRect(145, 1126, 18, 18);
    ctx.fillStyle = '#1E293B';
    ctx.font = '600 17px "Hind Siliguri", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('ঘোরা হয়েছে (সবুজ)', 172, 1141);

    ctx.fillStyle = '#F87171';
    ctx.fillRect(335, 1126, 18, 18);
    ctx.fillStyle = '#1E293B';
    ctx.fillText('এখনো বাকি (লাল)', 362, 1141);

    // Right Column on Poster: Highlights Checklist
    ctx.textAlign = 'left';
    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(550, 475, 454, 690);
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 2;
    ctx.strokeRect(550, 475, 454, 690);

    ctx.fillStyle = '#0F2438';
    ctx.font = '700 22px "Hind Siliguri", sans-serif';
    ctx.fillText(isCity ? '৪১টি ওয়ার্ড চেকলিস্ট ও বিখ্যাত স্পট' : 'অভিজ্ঞতা ও বাকেট লিস্ট স্ট্যাম্প', 574, 514);

    const itemsToRender = isCity ? ctgCityWards : [...passportGroups[1].items, ...passportGroups[2].items, ...passportGroups[3].items];
    const checkedSet = isCity ? checkedCityWardIds : checkedPassportIds;

    const sortedItems = [...itemsToRender].sort((a, b) => {
      const vA = checkedSet.has(a.id) ? 1 : 0;
      const vB = checkedSet.has(b.id) ? 1 : 0;
      return vB - vA;
    }).slice(0, 28);

    sortedItems.forEach((item, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const bx = 568 + col * 212;
      const by = 532 + row * 43;
      const bw = 202;
      const bh = 36;
      const isVis = checkedSet.has(item.id);

      ctx.fillStyle = isVis ? '#ECFDF5' : '#FFFFFF';
      ctx.strokeStyle = isVis ? '#10B981' : '#CBD5E1';
      ctx.lineWidth = 1.4;
      ctx.fillRect(bx, by, bw, bh);
      ctx.strokeRect(bx, by, bw, bh);

      ctx.fillStyle = isVis ? '#059669' : '#94A3B8';
      ctx.font = '700 14px "Hind Siliguri", sans-serif';
      ctx.fillText(isVis ? '✓ ' : '○ ', bx + 8, by + 23);

      ctx.fillStyle = isVis ? '#0F172A' : '#64748B';
      ctx.font = '600 13px "Hind Siliguri", sans-serif';
      ctx.fillText(item.short, bx + 26, by + 23);
    });

    if (itemsToRender.length > 28) {
      ctx.fillStyle = '#B5572E';
      ctx.font = '600 13px "Hind Siliguri", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(isCity ? `+ আরও ${toBanglaDigits(itemsToRender.length - 28)}টি ওয়ার্ড সাইটে তালিকাভুক্ত` : `+ আরও ${toBanglaDigits(itemsToRender.length - 28)}টি পর্যটন ও ঐতিহ্য স্পট সাইটে অন্তর্ভুক্ত`, 777, 1152);
    }

    // 6. Footer Challenge Banner
    ctx.textAlign = 'left';
    ctx.fillStyle = '#0F2438';
    ctx.fillRect(76, 1195, 928, 84);
    ctx.strokeStyle = '#1F5C58';
    ctx.lineWidth = 2;
    ctx.strokeRect(76, 1195, 928, 84);

    drawPosterLogo(ctx, await loadPosterLogo(), 122, 1237, 34);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 23px "Hind Siliguri", sans-serif';
    fitCanvasText(ctx, isCity ? 'নিজের ৪১ ওয়ার্ড সিটি পাসপোর্ট কার্ড বানান:' : 'নিজের পাসপোর্ট কার্ড বানান:', 172, 1246, 450);

    ctx.fillStyle = '#E3A857';
    ctx.font = '700 23px "IBM Plex Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText('ctgportal.gtouchbd.com', 978, 1246);

    // Trigger PNG Download
    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = isCity ? `chattogram-city-passport-41wards-${percent}pct.png` : `chattogram-passport-${percent}pct.png`;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast(isCity ? 'আপনার চট্টগ্রাম মহানগর ৪১ ওয়ার্ড পাসপোর্ট পোস্টার ডাউনলোড হয়েছে!' : 'আপনার চট্টগ্রাম জেলা পাসপোর্ট পোস্টার ডাউনলোড হয়েছে!');
  };

  switchPassportMode(currentPassportMode);

  // Public API consumed by js/engage.js (share links, badges, story poster, challenges)
  window.ctgPassportAPI = {
    getMode: () => currentPassportMode,
    setMode: (m) => switchPassportMode(m),
    cityWards: ctgCityWards,
    cityGroups: cityWardGroups,
    groups: passportGroups,
    allItems: allPassportItems,
    zonePaths: ctgRealZonePaths,
    getChecked: () => (currentPassportMode === 'city' ? new Set(checkedCityWardIds) : new Set(checkedPassportIds)),
    getDistrictChecked: () => new Set(checkedPassportIds),
    getCityChecked: () => new Set(checkedCityWardIds),
    setChecked: (ids) => {
      if (currentPassportMode === 'city') {
        checkedCityWardIds.clear();
        ids.forEach(id => checkedCityWardIds.add(id));
      } else {
        checkedPassportIds.clear();
        ids.forEach(id => checkedPassportIds.add(id));
      }
      renderPassportChecklistAndMap();
    },
    getName: () => document.getElementById('passportUserName')?.value.trim() || '',
    getRank: (pct) => (currentPassportMode === 'city' ? getCityPassportRank(pct) : getPassportRank(pct)),
    toBangla: toBanglaDigits,
    onChange: (fn) => passportChangeListeners.push(fn)
  };
  passportChangeListeners.forEach(fn => { try { fn(); } catch (e) {} });

// =========================================================================
  // NEW FEATURE: Floating Quick Emergency SOS Modal
  // =========================================================================
  const sosBackdrop = document.getElementById('sosModalBackdrop');
  window.toggleSosModal = function() {
    if (!sosBackdrop) return;
    sosBackdrop.classList.toggle('open');
    if (sosBackdrop.classList.contains('open')) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  };

  window.closeSosModal = function(e) {
    if (e.target === sosBackdrop) {
      window.toggleSosModal();
    }
  };

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && sosBackdrop && sosBackdrop.classList.contains('open')) {
      window.toggleSosModal();
    }
  });

  // =========================================================================
  // NEW FEATURE: Authentic Food Spots Tracker
  // =========================================================================
  const foodSpotsData = [
    {
      name: "মেজবান হাইলা (দেওয়ানহাট)",
      cat: "mezban",
      type: "ঐতিহ্যবাহী মেজবান",
      loc: "দেওয়ানহাট ফায়ার সার্ভিস মোড়, আগ্রাবাদ সংযোগ",
      specialty: "খাঁটি চাটগাঁইয়া মেজবানি মাংস, ঝাল চনার ডাল ও নলির নলা",
      price: "২৫০–৪০০ ৳",
      map: "https://maps.google.com/?q=Mezban+Haila+Chittagong"
    },
    {
      name: "মেজবান বাড়ি (জিইসি মোড়)",
      cat: "mezban",
      type: "ঐতিহ্যবাহী মেজবান",
      loc: "জিইসি মোড়, ও আর নিজাম রোড, নাসিরাবাদ",
      specialty: "পরিচ্ছন্ন পারিবারিক পরিবেশে খাঁটি মেজবানি ভোজ ও কালাভুনা",
      price: "৩০০–৫০০ ৳",
      map: "https://maps.google.com/?q=Mezban+Bari+GEC+Chittagong"
    },
    {
      name: "জামান হোটেল মেজবানি (চকবাজার)",
      cat: "mezban",
      type: "ঐতিহ্যবাহী মেজবান",
      loc: "চকবাজার মোড় ও জিইসি শাখা",
      specialty: "দশকের পুরোনো ঐতিহ্য, খাঁটি মেজবানি গরুর মাংস ও সাদা ভাত",
      price: "২২০–৩৫০ ৳",
      map: "https://maps.google.com/?q=Zaman+Hotel+Mezbani+Chowkbazar"
    },
    {
      name: "হোটেল তাসফিয়া (কালাভুনা কিংবদন্তি)",
      cat: "kalabhuna",
      type: "কালাভুনা স্পেশাল",
      loc: "স্টেশন রোড ও চকবাজার ব্রাঞ্চ",
      specialty: "কালো মশলায় ভাজা সুস্বাদু চাটগাঁইয়া কালাভুনা ও পরোটা",
      price: "২৬০–৪৫০ ৳",
      map: "https://maps.google.com/?q=Hotel+Tasfia+Chittagong"
    },
    {
      name: "মেজ্জান খাইয়ম (আগ্রাবাদ)",
      cat: "kalabhuna",
      type: "কালাভুনা ও মেজবান",
      loc: "আগ্রাবাদ এক্সেস রোড, ছোটপুল",
      specialty: "স্পেশাল কালো ভুনা, খাসির আখনি বিরিয়ানি ও মেজবানি সুপ",
      price: "২৮০–৪৫০ ৳",
      map: "https://maps.google.com/?q=Mejjan+Khaiyum+Agrabad"
    },
    {
      name: "ঐতিহাসিক গনি বেকারি (১৯১০)",
      cat: "bakery",
      type: "শতবর্ষী বেকারি",
      loc: "গনি বেকারি মোড়, চন্দনপুরা / আন্দরকিল্লা",
      specialty: "চাটগাঁইয়া ঐতিহ্যবাহী আদি 'বেলা বিস্কুট' ও খাস্তা বিস্কুট",
      price: "৫০–১৫০ ৳",
      map: "https://maps.google.com/?q=Gani+Bakery+Chittagong"
    },
    {
      name: "আল-মাহবুব রেস্তোরাঁ (আন্দরকিল্লা)",
      cat: "bakery",
      type: "ঐতিহ্যবাহী নাশতা",
      loc: "আন্দরকিল্লা শাহী জামে মসজিদ সংলগ্ন",
      specialty: "খাসির চর্বি দিয়ে ভুনা মুগ ডাল, নেহারি ও তাওয়া গরম রুটি",
      price: "৮০–১৮০ ৳",
      map: "https://maps.google.com/?q=Al+Mahbub+Restaurant+Andarkilla"
    },
    {
      name: "পতেঙ্গা সি-বিচ ক্র্যাব ও ফ্রাই কর্নার",
      cat: "street",
      type: "স্ট্রিটফুড ও সি-ফুড",
      loc: "পতেঙ্গা সমুদ্র সৈকত নেভাল ওয়াকওয়ে",
      specialty: "তাজা ভাজা কাঁকড়া (Crab Fry), রূপচাঁদা ফ্রাই ও পেঁয়াজু-কাঁকড়া",
      price: "১০০–৩৫০ ৳",
      map: "https://maps.google.com/?q=Patenga+Sea+Beach+Chittagong"
    },
    {
      name: "হালিম ও কাবাব জোন (কাজীর দেউড়ি)",
      cat: "street",
      type: "সন্ধ্যার স্ট্রিটফুড",
      loc: "কাজীর দেউড়ি স্টেডিয়াম মার্কেট রোড",
      specialty: "স্পেশাল শাহি হালিম, শিক কাবাব, লুচি ও মাটন চাপ",
      price: "১০০–২২০ ৳",
      map: "https://maps.google.com/?q=Kazir+Dewri+Stadium+Chittagong"
    },
    {
      name: "প্যারাগন ও বোম্বে মিষ্টিমুখ",
      cat: "bakery",
      type: "মিষ্টান্ন ও ডেজার্ট",
      loc: "চকবাজার ও আন্দরকিল্লা মোড়",
      specialty: "চাটগাঁইয়া খাঁটি ছানার মিষ্টি, ক্ষীরকদম ও মালাই চমচম",
      price: "১২০–৩০০ ৳",
      map: "https://maps.google.com/?q=Paragon+Sweets+Chittagong"
    }
  ];

  function renderFoodSpots(cat = 'all') {
    const grid = document.getElementById('foodSpotsGrid');
    if (!grid) return;
    const filtered = foodSpotsData.filter(s => cat === 'all' || s.cat === cat);
    grid.innerHTML = filtered.map(s => `
      <div class="food-spot-card">
        <div>
          <span class="spot-type-tag">${escapeHTML(s.type)}</span>
          <div class="spot-name">${escapeHTML(s.name)}</div>
          <div class="spot-loc">📍 ${escapeHTML(s.loc)}</div>
          <div class="spot-specialty">🍲 <b>স্পেশাল:</b> ${escapeHTML(s.specialty)}</div>
        </div>
        <div class="spot-card-footer">
          <span class="spot-price">খরচ: ${escapeHTML(s.price)}</span>
          <a href="${s.map}" target="_blank" rel="noopener" class="spot-map-btn">গুগল ম্যাপে যান ↗</a>
        </div>
      </div>
    `).join('');
    if (window.ctgI18n) window.ctgI18n.refresh();
  }
  renderFoodSpots('all');

  document.querySelectorAll('.food-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.food-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderFoodSpots(btn.dataset.foodcat);
    });
  });

  // =========================================================================
  // NEW FEATURE: Searchable Chatgaiya Dialect Lexicon (৫০+ সমৃদ্ধ শব্দভাণ্ডার)
  // =========================================================================
  const dialectWords = [
    { word: "হনডে (Honde)", meaning: "কোথায়", ex: "অনা এতিয়া হনডে যারগই? (আপনি এখন কোথায় যাচ্ছেন?)", cat: "daily" },
    { word: "গম আছনি (Gom Asni)", meaning: "ভালো আছেন / কেমন আছেন?", ex: "অনারা বেগ্গুন গম আছনি? (আপনারা সবাই ভালো আছেন?)", cat: "greeting" },
    { word: "অনা / অনারা (Ona / Onara)", meaning: "আপনি / আপনারা (সম্মানসূচক)", ex: "অনারা আঁরার বাড়িত বেড়াইতে আইয়্যেন।", cat: "greeting" },
    { word: "জবর গম (Zobor Gom)", meaning: "খুবই ভালো / চমৎকার", ex: "মেজবানের গোশতখান জবর গম অইয়ে!", cat: "emotion" },
    { word: "এক্কানা (Ekkana)", meaning: "একটু / সামান্য পরিমাণ", ex: "এক্কানা থামেন, আঁই আইয়ের।", cat: "daily" },
    { word: "কাইজ্জা (Kaijja)", meaning: "ঝগড়া / তর্ক-বিতর্ক", ex: "অযথা কাইজ্জা করি লাভ নাই।", cat: "emotion" },
    { word: "বাইন (Bain)", meaning: "ছোট ভাই", ex: "আঁই আর আঁর বাইন বেড়াইতে যাইয়ুম।", cat: "daily" },
    { word: "বইনি (Boini)", meaning: "বোন", ex: "বইনি ঘরের কামকাজত সাহায্য গরে।", cat: "daily" },
    { word: "পুত (Poot)", meaning: "ছেলে / পুত্র সন্তান", ex: "বাপের পুত হাছার পুত।", cat: "daily" },
    { word: "ঝিই (Zhii)", meaning: "মেয়ে / কন্যা", ex: "তার একটা সুন্দর ঝিই আছে।", cat: "daily" },
    { word: "হালা ভুনা (Hala Bhuna)", meaning: "কালা ভুনা (কালো করে ভাজা মশলাদার মাংস)", ex: "চাটগাঁইয়া হালা ভুনা খাইলে মুখে স্বাদ লাইগ্যা থাহে।", cat: "food" },
    { word: "মেজ্জান (Mejjan)", meaning: "মেজবান (সামাজিক মিলনমেলা ও প্রীতিভোজ)", ex: "আইজকা পাড়ায় বড় মেজ্জান অইব।", cat: "food" },
    { word: "বেলা বিস্কুট (Bela Biscuit)", meaning: "চাটগাঁর বিখ্যাত শতবর্ষী ক্রিস্পি বিস্কুট", ex: "চা এর লগে বেলা বিস্কুট ছাড়া নাস্তা অয় না।", cat: "food" },
    { word: "মদুমহি (Modumohi)", meaning: "মিষ্টি কুমড়া", ex: "মদুমহি দি ইলিশ মাছের ঝোল রাঁধো।", cat: "food" },
    { word: "হোদু (Hodu)", meaning: "লাউ", ex: "হোদু দি চনার ডাল রান্ধিলে জবর স্বাদ।", cat: "food" },
    { word: "আঁই (Aai)", meaning: "আমি", ex: "আঁই চাটগাঁর পোলা।", cat: "daily" },
    { word: "আঁরা (Aara)", meaning: "আমরা", ex: "আঁরা বেগ্গুন একসাথে পতেঙ্গা যাইয়ুম।", cat: "daily" },
    { word: "তুঁই (Tui)", meaning: "তুমি", ex: "তুঁই ভাত খাইসনি রে?", cat: "daily" },
    { word: "এতিয়া (Etiya)", meaning: "এখন / এই সময়ে", ex: "এতিয়া বৃষ্টি পড়ের, ছাতা লও।", cat: "daily" },
    { word: "এডে (Ede)", meaning: "এখানে", ex: "এডে বইয়ো, ঠাণ্ডা বাতাস লাগের।", cat: "daily" },
    { word: "ওডে (Ode)", meaning: "সেখানে / ওখানে", ex: "ওডে বহুত ভিড়, যাইয়ো না।", cat: "daily" },
    { word: "হাইসিল (Haisil)", meaning: "খেয়েছিলাম", ex: "কালকা রাইতে কালাভুনা হাইসিল।", cat: "daily" },
    { word: "খাইয়ুম (Khaiyum)", meaning: "খাবো", ex: "দুপুরে মেজবানি ভাত খাইয়ুম।", cat: "daily" },
    { word: "যাইয়ুম (Zaiyum)", meaning: "যাবো", ex: "কালি আঁই ফটিকছড়ি যাইয়ুম।", cat: "daily" },
    { word: "আইয়্যেন (Aiyen)", meaning: "আসবেন (সম্মানসূচক আমন্ত্রণ)", ex: "সময় অইলে আঁরার বাড়িত আইয়্যেন।", cat: "greeting" },
    { word: "বইরজা (Boirza)", meaning: "দুপুরে খাওয়ার পর হালকা ভাতঘুম / বিশ্রাম", ex: "ভাত খাই এক্কানা বইরজা মারি লই।", cat: "daily" },
    { word: "অঁলা (Onla)", meaning: "সহজ-সরল / একটু বোকাটে", ex: "পোলাডা জবর অঁলা, কারেও কিছু কয় না।", cat: "emotion" },
    { word: "বেঁয়াড়া (Beyara)", meaning: "একগুঁয়ে / অবাধ্য", ex: "বেঁয়াড়া পোলা কারোর হথা শুনে না।", cat: "emotion" },
    { word: "ফরানা (Forana)", meaning: "পড়াশোনা / বিদ্যাভ্যাস", ex: "মন দি ফরানা গর, পরীক্ষা সামনত।", cat: "daily" },
    { word: "হাছা হথা (Hasa Hotha)", meaning: "সত্য কথা", ex: "হাছা হথা কইলে মানষে বিশ্বাস গরে।", cat: "emotion" },
    { word: "মিছা হথা (Misa Hotha)", meaning: "মিথ্যা কথা", ex: "মিছা হথা কওয়া মহা পাপ।", cat: "emotion" },
    { word: "আঁধার ঘোর (Aadhar Ghor)", meaning: "ঘুটঘুটে অন্ধকার", ex: "রাইতের বেলা আঁধার ঘোরত পথ চেনা দায়।", cat: "daily" },
    { word: "ধইর (Dhoir)", meaning: "ধৈর্য ধরো / থামো", ex: "এক্কানা ধইর, আঁই সব ঠিক গরি দিতাসি।", cat: "emotion" },
    { word: "কাইনো (Kaino)", meaning: "কোথাও / কখনও", ex: "এন দৃশ্য কাইনো দেখসনি জীবনে?", cat: "daily" },
    { word: "আজর (Ajor)", meaning: "অবসর / কাজের ফুরসত", ex: "আজর সময়ত বই পড়িলে মন গম থাহে।", cat: "daily" },
    { word: "সাম্পান (Sampan)", meaning: "কর্ণফুলীর ঐতিহ্যবাহী কাঠের নৌকা", ex: "ওরে সাম্পানওয়ালা, তোরে কি দিয়া ডাকিয়াম রে?", cat: "daily" },
    { word: "ফাইল্লা (Failla)", meaning: "রান্নার হাঁড়ি / পাতিল", ex: "ফাইল্লা ভর্তি গোশত চড়াও চুলাত।", cat: "food" },
    { word: "দোর (Dor)", meaning: "দরজা", ex: "দোরখান লাগায় দেও, বাতাস আইয়ের।", cat: "daily" },
    { word: "উডান (Udan)", meaning: "বাড়ির উঠোন", ex: "উডানত রোদে বৈসা ধান শুকায়।", cat: "daily" },
    { word: "বাত্তি (Batti)", meaning: "বাতি / প্রদীপ / আলো", ex: "সন্ধ্যা অইলে বাত্তি জ্বালাও।", cat: "daily" },
    { word: "তশরীফ আনন (Toshreef Anon)", meaning: "পদার্পণ করা / শুভাগমন", ex: "হুজুর আঁরার বাড়িত তশরীফ আইন্নে।", cat: "greeting" },
    { word: "কদু পাতা (Kodu Pata)", meaning: "লাউ শাক", ex: "কদু পাতা ভাজি চাটগাঁর প্রিয় খাবার।", cat: "food" },
    { word: "মাইজ্যা (Maijja)", meaning: "মেজ / মেজো ভাই বা বোন", ex: "আঁর মাইজ্যা ভাই চিটাগাং ভার্সিটিত পড়ে।", cat: "daily" },
    { word: "বদ্দা (Bodda)", meaning: "বড় ভাই (শ্রদ্ধাপূর্ণ সম্বোধন)", ex: "বদ্দা, কেমন আছেন? গম আছনি?", cat: "greeting" },
    { word: "জেডা (Jeda)", meaning: "চাচা / জ্যাঠা", ex: "জেডা হাইল্লা বাজারে গেসিল।", cat: "daily" },
    // Proverbs
    { word: "যার নুন হাই, তার গুণ গাই", meaning: "যার নুন বা অন্ন খাই, তার উপকার ও গুণের প্রশংসা করি (কৃতজ্ঞতা প্রকাশের খাঁটি চাটগাঁইয়া প্রবাদ)।", ex: "কৃতজ্ঞতাবোধ ও বিশ্বস্ততার চিরন্তন চাটগাঁইয়া প্রবচন।", cat: "proverb" },
    { word: "আগের আল জিক্কে, ফিছর আল ইক্কে", meaning: "সামনের লাঙলের রেখা বা আইল যেদিকে যায়, পেছনেরটিও সেদিকে যায় (পূর্বসূরীদের পদাঙ্ক অনুসরণ করা)।", ex: "বড়দের দেখে ছোটরা শেখে—পূর্বপুরুষদের আদর্শ ও ঐতিহ্য তুলে ধরার প্রবাদ।", cat: "proverb" },
    { word: "বেড়া যদি ক্ষেত খায়, ক্ষেত রক্ষা করে কায়?", meaning: "রক্ষকই যদি ভক্ষক হয়ে দাঁড়ায়, তবে আর রক্ষার উপায় থাকে না।", ex: "অবিচার ও সামাজিক দায়িত্বহীনতার বিরুদ্ধে প্রবাদ।", cat: "proverb" },
    { word: "এক্কানা গম হথা সোনার ত্তুন দামী", meaning: "একটু ভালো বা মিষ্টি কথা বিপদের সময় সোনার চেয়েও বেশি মূল্যবান।", ex: "মানুষের সাথে সুন্দর ও সদয় আচরণের গুরুত্ব বোঝাতে ব্যবহৃত প্রবাদ।", cat: "proverb" },
    { word: "সমুদ্দুরত নামিলে গা ভিজে", meaning: "কোনো বড় কাজে হাত দিলে তার চ্যালেঞ্জ ও কষ্ট মেনে নিতেই হয়।", ex: "কর্মে উদ্যমী করার অনুপ্রেরণামূলক প্রবাদ।", cat: "proverb" }
  ];

  function renderLexicon(filterText = '', cat = 'all') {
    const grid = document.getElementById('lexiconGrid');
    const countEl = document.getElementById('lexiconCount');
    if (!grid) return;

    const normBn = (t) => String(t).normalize('NFC').toLowerCase()
      .replace(/[\u200c\u200d]/g, '')
      .replace(/য়/g, 'য').replace(/ড়/g, 'ড').replace(/ঢ়/g, 'ঢ')
      .replace(/ং/g, 'ঙ').trim();
    const q = normBn(filterText);
    const filtered = dialectWords.filter(item => {
      const matchCat = (cat === 'all' || item.cat === cat);
      const matchText = !q || normBn(item.word).includes(q) || normBn(item.meaning).includes(q) || normBn(item.ex).includes(q);
      return matchCat && matchText;
    });

    if (countEl) countEl.textContent = toBanglaDigits(filtered.length) + 'টি শব্দ';

    if (filtered.length === 0) {
      grid.innerHTML = '<div style="grid-column:1/-1; text-align:center; padding:30px; color:var(--text-muted);">কোনো শব্দ খুঁজে পাওয়া যায়নি। অন্য বানান চেষ্টা করুন।</div>';
      return;
    }

    grid.innerHTML = filtered.map(w => `
      <div class="lexicon-card">
        <div class="lex-word">${escapeHTML(w.word)}</div>
        <div class="lex-meaning"><b>অর্থ:</b> ${escapeHTML(w.meaning)}</div>
        <div class="lex-ex">"${escapeHTML(w.ex)}"</div>
      </div>
    `).join('');
  }
  renderLexicon('', 'all');
  if (window.ctgI18n) window.ctgI18n.refresh();

  const lexSearchInput = document.getElementById('lexiconSearchInput');
  let activeLexCat = 'all';

  if (lexSearchInput) {
    lexSearchInput.addEventListener('input', (e) => {
      renderLexicon(e.target.value, activeLexCat);
    });
  }

  document.querySelectorAll('.lex-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.lex-pill').forEach(b => { b.classList.remove('active'); b.setAttribute('aria-pressed', 'false'); });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
      activeLexCat = btn.dataset.lexcat;
      renderLexicon(lexSearchInput ? lexSearchInput.value : '', activeLexCat);
    });
  });

  // ---------- Global Delegated Event Listeners (strict CSP: zero inline on* handlers) ----------
  function bindGlobalDelegatedActions() {
    document.addEventListener('click', (e) => {
      const target = e.target.closest('[data-action]');
      if (!target) return;
      const act = target.dataset.action;
      if (act === 'openPlace') {
        openPlace(target.dataset.placeId || '');
      } else if (act === 'copyNumber') {
        copyNumber(target.dataset.copyNum || '', target.dataset.copyLabel || '');
      } else if (act === 'openSearchModal') {
        openSearchModal();
      } else if (act === 'quickSearch') {
        quickSearch(target.dataset.query || '');
      } else if (act === 'handleResultClick') {
        handleResultClick(target.dataset.actionType || '', target.dataset.target || '', target.dataset.modalId || '');
      } else if (act === 'jumpToRouteForPlace') {
        jumpToRouteForPlace(target.dataset.placeId || '');
      } else if (act === 'openFeedback') {
        openFeedback(target.dataset.feedbackTarget || '');
      } else if (act === 'closeFeedback') {
        closeFeedback();
      } else if (act === 'triggerPWAInstall') {
        triggerPWAInstall();
      } else if (act === 'toggleRainSimulation') {
        toggleRainSimulation();
      } else if (act === 'setCommuteRoute') {
        setCommuteRoute(target.dataset.from || 'station', target.dataset.to || 'patenga', target);
      } else if (act === 'swapCommuteLocations') {
        swapCommuteLocations();
      } else if (act === 'shareCommuteRoute') {
        shareCommuteRoute();
      } else if (act === 'switchPassportMode') {
        switchPassportMode(target.dataset.mode || 'district');
      } else if (act === 'presetCtgPassport') {
        presetCtgPassport(target.dataset.preset || '');
      } else if (act === 'togglePassportItem') {
        togglePassportItem(target.dataset.itemId || '');
      } else if (act === 'toggleDistrictItem') {
        toggleDistrictPassportItem(target.dataset.itemId || '');
      } else if (act === 'downloadPassportPoster') {
        downloadPassportPoster();
      } else if (act === 'downloadPassportStory') {
        downloadPassportStory();
      } else if (act === 'sharePassportScoreText') {
        sharePassportScoreText();
      } else if (act === 'toggleCtgChatbot') {
        const st = target.dataset.state;
        toggleCtgChatbot(st === 'true' ? true : st === 'false' ? false : undefined);
      } else if (act === 'askCtgBot') {
        askCtgBot(target.dataset.botQuery || '');
      } else if (act === 'navigateFromBot') {
        navigateFromBot(target.dataset.navType || '', target.dataset.navTarget || '', target.dataset.navExtra || '');
      } else if (act === 'startCtgVoiceInput') {
        startCtgVoiceInput();
      } else if (act === 'toggleSosModal') {
        toggleSosModal();
      } else if (act === 'closeSosModal') {
        closeSosModal(e);
      } else if (act === 'openMobileMenu') {
        if (topbarNav) topbarNav.classList.toggle('open');
      } else if (act === 'toggleExpandDir') {
        const wrapId = target.dataset.dirTarget;
        const wrapEl = wrapId ? document.getElementById(wrapId) : null;
        if (wrapEl) {
          const isCollapsed = wrapEl.classList.toggle('collapsed');
          target.textContent = expandDirLabel(target, isCollapsed);
        }
      }
      if (target.closest('.hero-live-dropdown') && heroLiveDropdown) {
        heroLiveDropdown.classList.remove('open');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const item = e.target.closest('[data-action="togglePassportItem"], [data-action="handleResultClick"], .clickable-card[data-action="openPlace"]');
      if (!item || item.tagName === 'BUTTON' || item.tagName === 'A') return;
      e.preventDefault();
      item.click();
    });

    const svgMapEl = document.getElementById('ctgPassportSvgMap');
    if (svgMapEl) {
      const handleHover = (e) => {
        const wardEl = e.target.closest('[data-ward-hover]');
        if (wardEl && typeof showCtgWardHover === 'function') {
          showCtgWardHover(wardEl.dataset.wardHover);
          return;
        }
        const zoneEl = e.target.closest('[data-zone-hover]');
        if (zoneEl && typeof showCtgZoneHover === 'function') {
          showCtgZoneHover(zoneEl.dataset.zoneHover);
        }
      };
      svgMapEl.addEventListener('mouseover', handleHover);
      svgMapEl.addEventListener('focusin', handleHover);
      svgMapEl.addEventListener('touchstart', handleHover, { passive: true });
      svgMapEl.addEventListener('mouseleave', () => {
        if (typeof resetCtgMapHover === 'function') resetCtgMapHover();
      });
    }

    document.getElementById('routeFromSelect')?.addEventListener('change', calculateCommuteRoute);
    document.getElementById('routeToSelect')?.addEventListener('change', calculateCommuteRoute);
    document.getElementById('passportUserName')?.addEventListener('input', updateCtgPassportState);
    document.getElementById('feedbackForm')?.addEventListener('submit', handleFeedbackSubmit);
    document.getElementById('ctgChatForm')?.addEventListener('submit', handleCtgChatSubmit);
  }
  bindGlobalDelegatedActions();

  // ---------- Progressive Web App (PWA) Service Worker ----------
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js')
        .then(reg => {
          console.log('[PWA] Service Worker registered successfully (v2.0) with scope:', reg.scope);
        })
        .catch(err => {
          console.warn('[PWA] Service Worker registration failed:', err);
        });
    });
  }
});
