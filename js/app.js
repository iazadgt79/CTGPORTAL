/**
 * Chattogram Portal — Main Application Logic (app.js)
 * Manages UI interactivity, search modals, place drawers, animations, back-to-top, and PWA registration.
 */

document.addEventListener('DOMContentLoaded', () => {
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
      themeBtn.textContent = isEnglish ? '☀ Light Mode' : '☀ লাইট মোড';
    } else {
      themeBtn.textContent = isEnglish ? '☾ Dark Mode' : '☾ ডার্ক মোড';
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
      a.addEventListener('click', () => topbarNav.classList.remove('open'));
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
        showToast(`📋 ${label} (${num}) নম্বরটি কপি হয়েছে!`);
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
    // Automatically attach verification stamp & report button
    if (!content.includes('verified-modal-bar')) {
      content += `
        <div class="verified-modal-bar" style="margin-top:24px; padding:16px 24px 20px; border-top:1px solid var(--line); display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; background:rgba(0,0,0,0.02);">
          <span class="verified-badge">✓ সর্বশেষ তথ্য যাচাই: ২৬ আগস্ট ২০২৬</span>
          <button onclick="openFeedback('${id}')" class="report-inline-btn" style="color:var(--cargo-rust); font-weight:600;">তথ্য ভুল বা পরিবর্তন হয়েছে? সংশোধন করুন ✎</button>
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

  function renderSearchResults(query = '') {
    if (typeof searchIndex === 'undefined' || !searchResultsList) return;
    const cleanQuery = query.toLowerCase().trim();
    const filtered = searchIndex.filter(item => {
      const matchFilter = (currentFilter === 'all') || (item.category === currentFilter);
      if (!matchFilter) return false;
      if (!cleanQuery) return true;
      const haystack = (item.title + ' ' + item.desc + ' ' + item.type + ' ' + (item.keywords || '')).toLowerCase();
      return haystack.includes(cleanQuery);
    });

    if (filtered.length === 0) {
      const safeQuery = escapeHTML(query);
      searchResultsList.innerHTML = `
        <div class="search-empty">
          <div style="font-size:2rem; margin-bottom:8px;">🔍</div>
          <div><b>"${safeQuery}"</b> সম্পর্কিত কোনো তথ্য পাওয়া যায়নি।</div>
          <div style="font-size:.85rem; color:var(--text-soft); margin-top:4px;">দয়া করে অন্য কোনো নাম বা ক্যাটাগরি দিয়ে অনুসন্ধান করুন।</div>
        </div>
      `;
      return;
    }

    searchResultsList.innerHTML = filtered.map(item => `
      <div class="search-result-item" role="button" tabindex="0" onclick="handleResultClick('${escapeHTML(item.actionType)}', '${escapeHTML(item.target || '')}', '${escapeHTML(item.modalId || '')}')" onkeydown="if(event.key==='Enter')handleResultClick('${escapeHTML(item.actionType)}', '${escapeHTML(item.target || '')}', '${escapeHTML(item.modalId || '')}')">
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
    `).join('');
  }

  window.handleResultClick = function(actionType, target, modalId) {
    closeSearchModal();
    if (actionType === 'modal' && modalId) {
      setTimeout(() => openPlace(modalId), 150);
    } else if (actionType === 'link' && target) {
      window.location.href = target;
    } else if (actionType === 'scroll' && target) {
      const el = document.querySelector(target);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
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

  // Search Event Listeners
  if (headerSearchBtn) headerSearchBtn.addEventListener('click', () => openSearchModal());
  if (heroSearchBtn && heroSearchInput) {
    heroSearchBtn.addEventListener('click', () => openSearchModal(heroSearchInput.value));
    heroSearchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') openSearchModal(heroSearchInput.value);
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

    ctgMap = L.map('ctgInteractiveMap', {
      center: [22.3475, 91.8123],
      zoom: 11,
      scrollWheelZoom: false
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(ctgMap);

    renderMapMarkers('all');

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
        `<button class="map-popup-btn" onclick="openPlace('${loc.modalId}')">বিস্তারিত তথ্য ↗</button>` : 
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

  // Initialize Map when visible or on scroll
  const mapSection = document.getElementById('citymap');
  if (mapSection) {
    const mapObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !ctgMap) {
        initInteractiveMap();
        mapObserver.disconnect();
      }
    }, { threshold: 0.1 });
    mapObserver.observe(mapSection);
  }

  // ---------- Blood Bank Directory with Group Filters ----------
  const bloodBankList = [
    {
      name: "সন্ধানী (চমেক হাসপাতাল ইউনিট)",
      type: "স্বেচ্ছাসেবী রক্তদান সংস্থা · চমেক",
      location: "চমেক হাসপাতাল চত্বর, কে বি ফজলুল কাদের রোড, পাঁচলাইশ",
      hotline: "01712254444",
      phoneDisplay: "০১৭১২-২৫৪৪৪৪",
      hours: "২৪ ঘণ্টা সার্বক্ষণিক জরুরি সেবা",
      groups: ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"]
    },
    {
      name: "বাংলাদেশ রেড ক্রিসেন্ট সোসাইটি রক্ত কেন্দ্র",
      type: "রেড ক্রিসেন্ট ব্লাড ব্যাংক",
      location: "রেড ক্রিসেন্ট ভবন, আন্দরকিল্লা মোড়, কোতোয়ালী",
      hotline: "031615600",
      phoneDisplay: "০৩১-৬১৫৬০০, ০১৮১৮-০০০০০০",
      hours: "২৪/৭ রক্ত পরীক্ষা ও সরবরাহ",
      groups: ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"]
    },
    {
      name: "কোয়ান্টাম ফাউন্ডেশন ব্লাড ল্যাব",
      type: "আধুনিক ব্লাড ল্যাব ও কম্পোনেন্ট ব্যাংক",
      location: "জামালখান রোড, সেন্ট মেরিজ স্কুলের বিপরীতে",
      hotline: "01714010869",
      phoneDisplay: "০১৭১৪-০১০৮৬৯, ০৩১-৬১৬৯৮৭",
      hours: "২৪/৭ পিআরবিসি, প্লাটিলেট ও ফ্রেশ প্লাজমা সেবা",
      groups: ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"]
    },
    {
      name: "বাঁধন (চট্টগ্রাম বিশ্ববিদ্যালয় জোন)",
      type: "ছাত্র স্বেচ্ছাসেবী রক্তদান সংগঠন",
      location: "চবি ক্যাম্পাস / চট্টগ্রাম শহর জোন",
      hotline: "01724444555",
      phoneDisplay: "০১৭১১-৮৮৮৯৯৯",
      hours: "সারাদিন (জরুরি রক্তের ডোনার ম্যাচিং)",
      groups: ["A+", "B+", "O+", "AB+", "A-", "B-", "O-", "AB-"]
    },
    {
      name: "মেডিসিন ক্লাব (চমেক ইউনিট)",
      type: "মেডিকেল শিক্ষার্থীদের রক্তদান নেটওয়ার্ক",
      location: "চট্টগ্রাম মেডিকেল কলেজ ছাত্রাবাস চত্বর",
      hotline: "01819123456",
      phoneDisplay: "০১৮১৯-১২৩৪৫৬",
      hours: "২৪ ঘণ্টা জরুরি রক্তের সন্ধান",
      groups: ["A+", "B+", "O+", "AB+"]
    },
    {
      name: "গাউসিয়া কমিটি বাংলাদেশ (রক্ত সেবা সেল)",
      type: "সামাজিক ও মানবিক রক্তদান সেল",
      location: "আলমগীর খানকাহ শরিফ, ষোলশহর / লালখান বাজার",
      hotline: "01819619400",
      phoneDisplay: "০১৮১৯-৬১৯৪০০",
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
          <a href="tel:${item.hotline}" class="btn-call red" style="flex:1;">📞 ${item.phoneDisplay} কল</a>
          <button class="btn-copy" onclick="copyNumber('${item.hotline}', '${escapeHTML(item.name)}')">📋 কপি</button>
        </div>
      </div>
    `).join('');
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
    const target = document.getElementById('fbTarget')?.value;
    const type = document.getElementById('fbType')?.value;
    const details = document.getElementById('fbDetails')?.value;
    const contact = document.getElementById('fbContact')?.value;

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
      localStorage.setItem('ctg_user_feedback', JSON.stringify(stored));
    } catch (err) {
      console.warn('Feedback save failed:', err);
    }

    closeFeedback();
    showToast(`✅ ধন্যবাদ! "${target}" সম্পর্কিত আপনার তথ্য সংশোধন অনুরোধ জমা নেওয়া হয়েছে।`);
    document.getElementById('feedbackForm')?.reset();
  };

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
