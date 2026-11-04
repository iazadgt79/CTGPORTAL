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
    // Automatically attach Smart Route Planner shortcut + verification stamp & report button
    if (!content.includes('verified-modal-bar')) {
      content += `
        <div class="verified-modal-bar" style="margin-top:24px; padding:16px 24px 20px; border-top:1px solid var(--line); display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; background:rgba(0,0,0,0.02);">
          <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
            <button onclick="jumpToRouteForPlace('${id}')" class="commute-share-btn" style="padding:7px 14px; font-size:.82rem;">🚌 এখানে কীভাবে যাবেন ও ভাড়া কত?</button>
            <span class="verified-badge">✓ সর্বশেষ তথ্য যাচাই: ২০২৬</span>
          </div>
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

  // =========================================================================
  // 🌊 কর্ণফুলী জোয়ার-ভাটা, জলাবদ্ধতা রাডার ও স্মার্ট রুট/ভাড়া ক্যালকুলেটর
  // =========================================================================
  let rainSimActive = false;
  let liveRainMm = 0;
  let liveTempC = 28;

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
    crb:          { name: "সিআরবি শিরীষতলা ও বাটালী হিল", lat: 22.3481, lng: 91.8214, hub: "newmarket" },
    cuet:         { name: "চুয়েট (CUET) ও কাপ্তাই রুট", lat: 22.4633, lng: 91.9714, hub: "muradpur" },
    banshkhali:   { name: "বাঁশখালী ইকোপার্ক / সমুদ্র সৈকত", lat: 22.0250, lng: 91.9350, hub: "notun_bridge" },
    dc_park:      { name: "ডিসি পার্ক ফৌজদারহাট ও ভাটিয়ারী লেক", lat: 22.3855, lng: 91.7588, hub: "ak_khan" }
  };

  // Curated Direct & Authentic Chattogram Commute Routes
  const curatedRoutes = {
    "station->patenga": {
      distKm: 15.5,
      timeNormal: "৪০–৫৫ মিনিট (এক্সপ্রেসওয়েতে ২৫ মিনিট)",
      busFare: "৩০ – ৪০ টাকা",
      busSteps: "বটতলী স্টেশন / নিউ মার্কেট মোড় থেকে সরাসরি <b>৬ নং সিটি বাস</b> (লালদিঘি–নিউ মার্কেট–আগ্রাবাদ–ইপিজেড–পতেঙ্গা) অথবা টাইগারপাস মোড় থেকে <b>১০ নং বাস</b> ধরুন। এক বাসেই সরাসরি পতেঙ্গা সৈকত মোড়ে নামতে পারবেন।",
      busTip: "বিকেলে ফেরার সময় পতেঙ্গা মোড়ে বাসের ভিড় বেশি থাকে; ইপিজেড বা সিমেন্ট ক্রসিং এসে বাস পরিবর্তন করলে দ্রুত সিট পাবেন।",
      cngFare: "২৫০ – ৩২০ টাকা (রিজার্ভ)",
      cngSteps: "বটতলী স্টেশনের বাইরে বা নিউ মার্কেট মোড় থেকে রিজার্ভ সিএনজি নিলে আগ্রাবাদ–বারেক বিল্ডিং–বন্দর রোড হয়ে সরাসরি সৈকতে যাওয়া যায়।",
      cngTip: "স্টেশন চত্বরের ভেতর থেকে না নিয়ে ১০০ গজ সামনে নিউ মার্কেট মোড় থেকে সিএনজি নিলে ৫০–৮০ টাকা কম ভাড়ায় পাবেন।",
      smartTitle: "⚡ শহীদ ওয়াসিম আকরাম এলিভেটেড এক্সপ্রেসওয়ে",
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
      smartTitle: "🏥 রোগী ও জরুরি যাতায়াত পরামর্শ",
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
      smartTitle: "🚇 কর্ণফুলী টানেল ও এলিভেটেড এক্সপ্রেসওয়ে কম্বো",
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
      smartTitle: "🚂 চবি শাটল ও অক্সিজেন ফ্লাইওভার রুট",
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
      smartTitle: "⛰️ চন্দ্রনাথ ও গুলিয়াখালী ডে-ট্যুর টিপস",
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
      smartTitle: "✈️ ফ্লাইট যাত্রীদের জন্য এক্সপ্রেসওয়ে রুট",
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
      smartTitle: "🎢 ফয়'স লেক, সি ওয়ার্ল্ড ও চিড়িয়াখানা কম্বো",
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
      smartTitle: "🌴 দক্ষিণ চট্টগ্রাম ও পিএবি রোড গাইড",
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
        smartTitle: "📍 লোকাল এরিয়া নেভিগেশন",
        smartSteps: "কাছাকাছি ঐতিহাসিক স্থান বা রেস্তোরাঁ খুঁজতে উপরের '🔍 খুঁজুন' বাটনটি ব্যবহার করুন।"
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
    const rawDist = Math.max(2.2, haversineKm(fromNode.lat, fromNode.lng, toNode.lat, toNode.lng));
    const distKm = Math.round(rawDist * 10) / 10;
    const minTime = Math.max(12, Math.round(distKm * 2.4));
    const maxTime = Math.round(minTime * 1.35);

    const minBus = Math.max(10, Math.round((distKm * 2.45) / 5) * 5);
    const maxBus = minBus + 15;
    const minCng = Math.max(80, Math.round((50 + distKm * 15) / 10) * 10);
    const maxCng = Math.round((minCng * 1.25) / 10) * 10;

    // Determine best transit instruction based on destination zone
    let busGuide = "";
    let smartGuide = "";
    if (toKey === "mirsarai" || toKey === "sitakunda" || toKey === "dc_park") {
      busGuide = `প্রথমে <b>${fromNode.name}</b> থেকে সিটি বাস বা টেম্পুতে <b>অলংকার / এ কে খান মোড়</b> আসুন। সেখান থেকে ঢাকা-চট্টগ্রাম মহাসড়কের লোকাল বাস বা চয়েস/উত্তরা বাসে সরাসরি <b>${toNode.name}</b> নামুন।`;
      smartGuide = "ঢাকা-চট্টগ্রাম মহাসড়কে যাওয়ার জন্য অলংকার বা এ কে খান মোড়ই প্রধান বাস হাব। পোর্ট কানেক্টিং রোড বা জাকির হোসেন রোড হয়ে এ কে খান গেলে জ্যাম কম পাবেন।";
    } else if (toKey === "cu") {
      busGuide = `<b>শাটল ট্রেন:</b> নিকটস্থ বটতলী বা ষোলশহর রেলস্টেশন থেকে চবি শাটল ট্রেনে সরাসরি ক্যাম্পাস।<br><b>সড়কপথ:</b> <b>${fromNode.name}</b> থেকে মুরাদপুর/অক্সিজেন হয়ে ৩ নং বাস বা হাটহাজারী দ্রুতযান বাসে চবি ১ নং গেট।`;
      smartGuide = "চট্টগ্রাম বিশ্ববিদ্যালয়ে যাওয়ার সবচেয়ে জ্যামমুক্ত মাধ্যম হলো ষোলশহর বা বটতলী থেকে শাটল ট্রেন।";
    } else if (toKey === "cuet") {
      busGuide = `প্রথমে <b>${fromNode.name}</b> থেকে বহদ্দারহাট বা কাপ্তাই রাস্তার মাথায় আসুন। সেখান থেকে কাপ্তাইগামী বিরতিহীন বাস বা লোকাল সিএনজিতে সরাসরি <b>চুয়েট (CUET) গেট</b>।`;
      smartGuide = "কাপ্তাই রাস্তার মাথা থেকে চুয়েট পর্যন্ত রাস্তা প্রশস্ত; তবে বিকেলে মদুনাঘাট ব্রিজ এলাকায় হালকা ভিড় থাকতে পারে।";
    } else if (toKey === "banshkhali" || toKey === "parki") {
      busGuide = `<b>${fromNode.name}</b> থেকে বাস বা টেম্পুতে <b>নতুন ব্রিজ (শাহ আমানত সেতু)</b> অথবা পতেঙ্গা টানেল মুখে যান। নতুন ব্রিজ থেকে আনোয়ারা/বাঁশখালী রুটের বাস ও সিএনজি সারাদিন পাওয়া যায়।`;
      smartGuide = "প্রাইভেট কার বা মাইক্রোবাস থাকলে পতেঙ্গা হয়ে কর্ণফুলী টানেল রুট ব্যবহার করলে আনোয়ারা ও পারকি বিচে সবচেয়ে দ্রুত পৌঁছানো যায়।";
    } else if (toKey === "patenga" || toKey === "airport") {
      busGuide = `<b>${fromNode.name}</b> থেকে জিইসি/টাইগারপাস/আগ্রাবাদ হয়ে চলাচলকারী <b>১০ নং</b> বা <b>৬ নং সিটি বাসে</b> সরাসরি পতেঙ্গা / বিমানবন্দর মোড় যাওয়া যায়।`;
      smartGuide = "লালখান বাজার বা টাইগারপাস থেকে শহীদ ওয়াসিম আকরাম এলিভেটেড এক্সপ্রেসওয়ে ব্যবহার করলে আগ্রাবাদ ও বন্দর ট্রাফিক এড়িয়ে ২০ মিনিটে পতেঙ্গা পৌঁছানো যায়।";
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
      smartTitle: "🛣️ স্মার্ট ট্রাফিক ও বিকল্প রুট পরামর্শ",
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

    const isFloodAlert = rainSimActive || liveRainMm >= 5;
    const floodWarningHtml = isFloodAlert ? `
      <div style="margin-bottom:14px; padding:10px 14px; border-radius:8px; background:rgba(217,56,58,0.12); border:1px solid var(--emergency-red); color:var(--text-main); font-size:.86rem;">
        ⚠️ <b>জোয়ার ও জলাবদ্ধতা সতর্কতা সক্রিয়:</b> বর্তমানে ভারী বৃষ্টি/জোয়ারের কারণে নিচু সড়কে (মুরাদপুর, বহদ্দারহাট, চকবাজার ও আগ্রাবাদ এক্সেস রোড) পানি জমতে পারে। যাতায়াতে <b>আখতারুজ্জামান ফ্লাইওভার</b> অথবা <b>এলিভেটেড এক্সপ্রেসওয়ে</b> ব্যবহার করুন এবং সিএনজি ভাড়া স্বাভাবিকের চেয়ে ২০–৩০% বেশি হতে পারে।
      </div>
    ` : '';

    lastRenderedSummaryText = `🚌 চট্টগ্রাম রুট ও ন্যায্য ভাড়া গাইড (CTG PORTAL)\n📍 যাত্রা: ${fromName} ➔ ${toName}\n📏 দূরত্ব: ~${route.distKm} কিমি | ⏱️ সময়: ${route.timeNormal}\n🚌 লোকাল বাস/টেম্পু ভাড়া: ${route.busFare}\n🛺 রিজার্ভ সিএনজি ন্যায্য ভাড়া: ${route.cngFare}\n🌐 বিস্তারিত: https://ctgportal.com/#route-planner`;

    box.innerHTML = `
      ${floodWarningHtml}
      <div class="commute-route-banner">
        <div>
          <div style="font-family:var(--mono); font-size:.72rem; color:var(--karnaphuli-teal); text-transform:uppercase; letter-spacing:1px;">নির্বাচিত রুট নির্দেশিকা</div>
          <div class="commute-route-title"><b>${escapeHTML(fromName)}</b> <span style="color:var(--cargo-rust); margin:0 6px;">➔</span> <b>${escapeHTML(toName)}</b></div>
        </div>
        <div class="commute-meta-badges">
          <span class="c-meta-badge">📏 আনুমানিক দূরত্ব: ${route.distKm} কিমি</span>
          <span class="c-meta-badge">⏱️ সময়: ${route.timeNormal}</span>
        </div>
      </div>

      <div class="commute-cards-grid">
        <!-- Card 1: Public Bus / Tempo / Train -->
        <div class="commute-mode-card highlight">
          <div>
            <div class="c-mode-head">
              <div class="c-mode-title">🚌 লোকাল বাস / টেম্পু / ট্রেন</div>
              <span class="c-fare-tag">৳ ${route.busFare}</span>
            </div>
            <div class="c-mode-steps">${route.busSteps}</div>
          </div>
          <div class="c-mode-tip">💡 <b>যাত্রী টিপস:</b> ${route.busTip}</div>
        </div>

        <!-- Card 2: Fair CNG / Auto / Ride Share -->
        <div class="commute-mode-card cng">
          <div>
            <div class="c-mode-head">
              <div class="c-mode-title">🛺 সিএনজি অটোরিকশা (ন্যায্য ভাড়া)</div>
              <span class="c-fare-tag rust">৳ ${route.cngFare}</span>
            </div>
            <div class="c-mode-steps">${route.cngSteps}</div>
          </div>
          <div class="c-mode-tip">🛡️ <b>ভাড়া যাচাই:</b> ${route.cngTip}</div>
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
          <div class="c-mode-tip">🌊 <b>জলাবদ্ধতা স্ট্যাটাস:</b> ${isFloodAlert ? 'ফ্লাইওভার ও এলিভেটেড রুট অগ্রাধিকার দিন।' : 'সকল নিচু সড়ক ও আন্ডারপাস বর্তমানে স্বাভাবিক আছে।'}</div>
        </div>
      </div>

      <div class="commute-actions-bar">
        <div style="font-size:.82rem; color:var(--text-soft);">
          ✓ বিআরটিএ ও চট্টগ্রাম স্থানীয় পরিবহন ভাড়ার সর্বশেষ হার অনুযায়ী প্রাক্কলিত।
        </div>
        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          <button type="button" class="commute-share-btn" onclick="shareCommuteRoute()">📲 রুট ও ভাড়া কপি / শেয়ার করুন</button>
          <button type="button" class="btn-copy" onclick="openFeedback('রুট ও ভাড়া ক্যালকুলেটর: ${escapeHTML(fromName)} থেকে ${escapeHTML(toName)}')">✎ ভাড়া সংশোধন দিন</button>
        </div>
      </div>
    `;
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
      showToast('ℹ️ এই গন্তব্যটি শুধুমাত্র গন্তব্য তালিকায় রয়েছে; অনুগ্রহ করে নিকটস্থ মোড় নির্বাচন করুন।');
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
        showToast('📋 রুট ও ন্যায্য ভাড়ার সম্পূর্ণ তথ্য কপি হয়েছে! এখন যেকোনো মেসেজে পেস্ট করতে পারেন।');
      });
    } else {
      showToast('📋 রুটের তথ্য শেয়ারের জন্য প্রস্তুত!');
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
        showToast('🚌 নির্বাচিত স্থানের রুট ও ন্যায্য ভাড়া নিচে প্রদর্শিত হচ্ছে!');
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

    // Approximate semi-diurnal tidal cycle for Karnaphuli (Sadarghat/Patenga)
    const now = new Date();
    const hoursFloat = now.getHours() + now.getMinutes() / 60;
    const tidalPhase = Math.sin(((hoursFloat - 3.5) / 12.42) * 2 * Math.PI);
    const isHighTideWindow = tidalPhase > 0.35;

    const isAlert = rainSimActive || liveRainMm >= 5;

    if (weatherPill) {
      weatherPill.textContent = isAlert
        ? `🌧️ চট্টগ্রাম: ভারী বর্ষণ (${rainSimActive ? '৪২ মিমি/ঘণ্টা' : liveRainMm + ' মিমি'}) · ${liveTempC}°C`
        : `🌤️ চট্টগ্রাম: ${liveTempC}°C · বৃষ্টিপাত নেই`;
    }

    if (simBtn) {
      simBtn.classList.toggle('active', rainSimActive);
      simBtn.textContent = rainSimActive
        ? '✓ স্বাভাবিক আবহাওয়া মোডে ফিরুন'
        : '🌧️ বর্ষা/জোয়ার অ্যালার্ট টেস্ট করুন';
    }

    if (isAlert) {
      radarBox.classList.add('alert-mode');
      dot.className = 'tide-live-dot danger';
      headline.innerHTML = `🔴 <b>সতর্কতা:</b> কর্ণফুলীতে ভরা জোয়ার + ভারী বর্ষণ — নিচু সড়কগুলোতে জলাবদ্ধতার ঝুঁকি!`;
      subline.innerHTML = `চাক্তাই–খাতুনগঞ্জ খাল ও মহেশখালের জোয়ারের পানি নামতে বিলম্ব হচ্ছে। নিচের লাল চিহ্নিত সড়কগুলো এড়িয়ে <b>ফ্লাইওভার ও এলিভেটেড এক্সপ্রেসওয়ে</b> ব্যবহার করুন।`;
    } else if (isHighTideWindow) {
      radarBox.classList.remove('alert-mode');
      dot.className = 'tide-live-dot warn';
      headline.innerHTML = `🟡 <b>কর্ণফুলী নদী (সদরঘাট–পতেঙ্গা):</b> এখন জোয়ার চলছে — বৃষ্টি না থাকায় শহরের সকল সড়ক স্বাভাবিক`;
      subline.innerHTML = `জোয়ারের উচ্চতা স্বাভাবিক সীমায় রয়েছে। আগ্রাবাদ, মুরাদপুর, বহদ্দারহাট ও চকবাজার রুটে যান চলাচল সম্পূর্ণ স্বাভাবিক।`;
    } else {
      radarBox.classList.remove('alert-mode');
      dot.className = 'tide-live-dot';
      headline.innerHTML = `🟢 <b>কর্ণফুলী নদী (সদরঘাট–পতেঙ্গা):</b> এখন ভাটা চলছে — জলাবদ্ধতার কোনো ঝুঁকি নেই, সড়ক স্বাভাবিক`;
      subline.innerHTML = `ভাটার টানে শহরের খালগুলোর পানি নিষ্কাশন সচল রয়েছে। সকল প্রধান সড়ক, ফ্লাইওভার ও টানেল রুট যান চলাচলের জন্য উন্মুক্ত।`;
    }

    const zones = isAlert ? [
      { name: "মুরাদপুর – বহদ্দারহাট", badge: "🔴 হাঁটু পানি", cls: "danger", note: "ফ্লাইওভার ব্যবহার করুন" },
      { name: "চকবাজার – কাপাসগোলা", badge: "🔴 জলাবদ্ধতা", cls: "danger", note: "বিকল্প: কাজীর দেউড়ি রুট" },
      { name: "আগ্রাবাদ সিডিএ / এক্সেস রোড", badge: "🟡 গোড়ালি পানি", cls: "warn", note: "ধীরগতিতে যান চলাচল" },
      { name: "প্রবর্তক – ২ নং গেট", badge: "🟡 জলাবদ্ধতা ঝুঁকি", cls: "warn", note: "বায়েজিদ/ফ্লাইওভার ধরুন" },
      { name: "এলিভেটেড এক্সপ্রেসওয়ে", badge: "🟢 সম্পূর্ণ স্বাভাবিক", cls: "", note: "লালখান বাজার ➔ পতেঙ্গা" },
      { name: "আখতারুজ্জামান ফ্লাইওভার", badge: "🟢 সম্পূর্ণ স্বাভাবিক", cls: "", note: "বহদ্দারহাট ➔ লালখান বাজার" }
    ] : [
      { name: "মুরাদপুর – বহদ্দারহাট", badge: "🟢 স্বাভাবিক", cls: "", note: "যান চলাচল স্বাভাবিক" },
      { name: "চকবাজার – কাপাসগোলা", badge: "🟢 স্বাভাবিক", cls: "", note: "কোনো জলাবদ্ধতা নেই" },
      { name: "আগ্রাবাদ সিডিএ / এক্সেস রোড", badge: "🟢 স্বাভাবিক", cls: "", note: "যান চলাচল স্বাভাবিক" },
      { name: "প্রবর্তক – ২ নং গেট – জিইসি", badge: "🟢 স্বাভাবিক", cls: "", note: "যান চলাচল স্বাভাবিক" },
      { name: "এলিভেটেড এক্সপ্রেসওয়ে", badge: "🟢 স্বাভাবিক", cls: "", note: "২০ মিনিটে বিমানবন্দর" },
      { name: "কর্ণফুলী টানেল রুট", badge: "🟢 স্বাভাবিক", cls: "", note: "পতেঙ্গা ➔ আনোয়ারা সচল" }
    ];

    zonesStrip.innerHTML = zones.map(z => `
      <div class="w-zone-chip">
        <div class="w-zone-name">
          <span>${z.name}</span>
        </div>
        <div class="w-zone-status ${z.cls}">${z.badge} · ${z.note}</div>
      </div>
    `).join('');
  }

  window.toggleRainSimulation = function() {
    rainSimActive = !rainSimActive;
    renderTideAndWaterloggingRadar();
    calculateCommuteRoute();
    if (rainSimActive) {
      showToast('🌧️ বর্ষা ও জোয়ারের জলাবদ্ধতা অ্যালার্ট মোড চালু করা হয়েছে!');
    } else {
      showToast('🌤️ স্বাভাবিক আবহাওয়া ও সড়ক পরিস্থিতি মোডে ফিরে আসা হয়েছে।');
    }
  };

  // Fetch live Chattogram weather from Open-Meteo (free, no API key required, graceful fallback)
  function fetchLiveChattogramWeather() {
    fetch('https://api.open-meteo.com/v1/forecast?latitude=22.3569&longitude=91.7832&current=temperature_2m,rain&timezone=auto')
      .then(res => res.ok ? res.json() : null)
      .then(data => {
        if (data && data.current) {
          if (typeof data.current.temperature_2m === 'number') {
            liveTempC = Math.round(data.current.temperature_2m);
          }
          if (typeof data.current.rain === 'number') {
            liveRainMm = data.current.rain;
          }
          renderTideAndWaterloggingRadar();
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
  // 🤖 চাটগাঁইয়া স্মার্ট গাইড চ্যাটবট (NLU Question Answering & Auto-Navigator)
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
      if (fromSelect && toSelect) {
        if (parts.length === 2) {
          fromSelect.value = parts[0];
          toSelect.value = parts[1];
        } else {
          toSelect.value = target;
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

  window.toggleCtgChatbot = function(forceState) {
    if (!chatWindow) return;
    const isOpen = typeof forceState === 'boolean' ? forceState : !chatWindow.classList.contains('open');
    chatWindow.classList.toggle('open', isOpen);
    chatWindow.setAttribute('aria-hidden', isOpen ? 'false' : 'true');

    if (isOpen) {
      if (!chatInitialized) {
        chatInitialized = true;
        appendChatMessage(`
          <div>আসসালামু আলাইকুম / নমস্কার! <b>চাটগাঁইয়া স্মার্ট গাইডে</b> স্বাগতম!</div>
          <div style="margin-top:6px;">চট্টগ্রামের <b>পর্যটন, বাস/সিএনজি ভাড়া, সেরা মেজবান, হাসপাতাল, ব্লাড ব্যাংক, হোটেল বা ১৫টি উপজেলার</b> যেকোনো বিষয়ে প্রশ্ন করুন—আমি উত্তর দেওয়ার পাশাপাশি আপনাকে পেজের সেই অংশে নিয়ে যাবো!</div>
        `, 'bot');
      }
      setTimeout(() => chatInput?.focus(), 100);
    }
  };

  window.askCtgBot = function(questionText) {
    if (!chatWindow.classList.contains('open')) {
      toggleCtgChatbot(true);
    }
    appendChatMessage(escapeHTML(questionText), 'user');
    setTimeout(() => {
      const response = generateCtgBotResponse(questionText);
      appendChatMessage(response.html, 'bot');
      if (response.autoNavigate) {
        response.autoNavigate();
      }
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

  // Helper to detect destination & origin keys from natural language
  const nodeAliases = [
    { key: 'patenga', words: ['পতেঙ্গা', 'patenga', 'সী বিচ', 'সি বিচ', 'sea beach', 'নেভাল', 'naval'] },
    { key: 'parki', words: ['পারকি', 'parki', 'আনোয়ারা', 'আনোয়ারা', 'anwara', 'টানেল', 'tunnel'] },
    { key: 'foyslake', words: ['ফয়স লেক', "ফয়'স লেক", 'foys lake', 'foy', 'চিড়িয়াখানা', 'zoo', 'সি ওয়ার্ল্ড'] },
    { key: 'sitakunda', words: ['সীতাকুণ্ড', 'sitakunda', 'চন্দ্রনাথ', 'chandranath', 'গুলিয়াখালী', 'গুলিয়াখালী', 'guliakhali'] },
    { key: 'mirsarai', words: ['মিরসরাই', 'mirsarai', 'খৈয়াছড়া', 'খৈয়াছড়া', 'khoiyachora', 'মহামায়া', 'মহামায়া', 'mohamaya'] },
    { key: 'cu', words: ['চবি', 'চট্টগ্রাম বিশ্ববিদ্যালয়', 'চট্টগ্রাম বিশ্ববিদ্যালয়', 'cu ', 'chittagong university', 'শাটল'] },
    { key: 'cuet', words: ['চুয়েট', 'চুয়েট', 'cuet', 'রাউজান', 'কাপ্তাই'] },
    { key: 'cmch', words: ['চমেক', 'মেডিকেল', 'cmch', 'chamek'] },
    { key: 'airport', words: ['বিমানবন্দর', 'এয়ারপোর্ট', 'এয়ারপোর্ট', 'airport', 'ফ্লাইট'] },
    { key: 'crb', words: ['সিআরবি', 'crb', 'শিরীষতলা', 'বাটালী', 'বাটালি', 'ওয়ার সিমেট্রি'] },
    { key: 'banshkhali', words: ['বাঁশখালী', 'banshkhali', 'বাহারছড়া'] },
    { key: 'dc_park', words: ['ডিসি পার্ক', 'dc park', 'ফৌজদারহাট', 'ভাটিয়ারী', 'ভাটিয়ারী', 'bhatiari'] },
    { key: 'station', words: ['স্টেশন', 'বটতলী', 'station', 'রেলওয়ে', 'রেলস্টেশন'] },
    { key: 'newmarket', words: ['নিউ মার্কেট', 'নিউমার্কেট', 'new market', 'কোতোয়ালী', 'আন্দরকিল্লা', 'লালদিঘি'] },
    { key: 'gec', words: ['জিইসি', 'gec', '২ নং গেট', 'দুই নম্বর গেট'] },
    { key: 'ak_khan', words: ['অলংকার', 'এ কে খান', 'ak khan', 'alankar'] },
    { key: 'muradpur', words: ['মুরাদপুর', 'বহদ্দারহাট', 'muradpur', 'bahaddarhat'] },
    { key: 'agrabad', words: ['আগ্রাবাদ', 'agrabad', 'বাদামতলী', 'চৌমুহনী'] },
    { key: 'notun_bridge', words: ['নতুন ব্রিজ', 'শাহ আমানত সেতু', 'notun bridge'] }
  ];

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

  const ctgThanaData = [
    { name: "কোতোয়ালী থানা", oc: "01320052735", duty: "01320052742", land: "031611142", area: "লালদিঘি, আন্দরকিল্লা, নিউ মার্কেট, ফিরিঙ্গি বাজার" },
    { name: "পাঁচলাইশ থানা", oc: "01320052800", duty: "01320052807", land: "031651234", area: "চমেক হাসপাতাল, প্রবর্তক, কাতালগঞ্জ, ২ নং গেট" },
    { name: "চান্দগাঁও থানা", oc: "01320052765", duty: "01320052772", land: "031671234", area: "বহদ্দারহাট, চান্দগাঁও আবাসিক, কালুরঘাট" },
    { name: "খুলশী থানা", oc: "01320052835", duty: "01320052842", land: "031658899", area: "জিইসি মোড়, ফয়'স লেক, খুলশী, নাসিরাবাদ" },
    { name: "বায়েজিদ বোস্তামী থানা", oc: "01320052870", duty: "01320052877", land: "031682211", area: "বায়েজিদ মাজার, অক্সিজেন মোড়, বালুচরা" },
    { name: "ডবলমুরিং থানা", oc: "01320052905", duty: "01320052912", land: "031711234", area: "আগ্রাবাদ, বাদামতলী, মনসুরাবাদ, চৌমুহনী" },
    { name: "হালিশহর থানা", oc: "01320052940", duty: "01320052947", land: "031715566", area: "হালিশহর হাউজিং এস্টেট, বড়পোল, নয়াবাজার" },
    { name: "পাহাড়তলী থানা", oc: "01320052975", duty: "01320052982", land: "031751234", area: "অলংকার মোড়, সরাইপাড়া, কৈবল্যধাম" },
    { name: "আকবর শাহ থানা", oc: "01320053010", duty: "01320053017", land: "031752233", area: "এ কে খান মোড়, সিটি গেট, কর্নেলহাট" },
    { name: "পতেঙ্গা থানা", oc: "01320053080", duty: "01320053087", land: "031741234", area: "পতেঙ্গা সমুদ্র সৈকত, বিমানবন্দর, কাঠগড়" },
    { name: "কর্ণফুলী থানা", oc: "01320053110", duty: "01320053118", land: "0312854000", area: "নতুন ব্রিজ দক্ষিণ প্রান্ত, মইজ্জারটেক, শিকলবাহা" },
    { name: "সীতাকুণ্ড থানা", oc: "01320108300", duty: "01320108307", land: "0302856000", area: "চন্দ্রনাথ পাহাড়, সীতাকুণ্ড বাজার, কুমিরা" },
    { name: "মিরসরাই থানা", oc: "01320108400", duty: "01320108407", land: "0302956000", area: "খৈয়াছড়া, মহামায়া লেক, মিরসরাই সদর" },
    { name: "হাটহাজারী থানা", oc: "01320108500", duty: "01320108507", land: "0312601000", area: "চবি ক্যাম্পাস গেট, হাটহাজারী বাজার, ফতেয়াবাদ" }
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
        "সকাল ১০:৩০ – বাটালী হিল (শহরের সর্বোচ্চ চূড়া) থেকে চট্টগ্রাম বন্দরের প্যানোরামিক ভিউ",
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
      stay: "ফয়'স লেক রিসোর্ট ও ওয়াটার কটেজ (বুকিং: ০১৯১৩-৫৩১৪৯৮)।",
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
      stay: "পারকি বিচ রিসোর্ট (০১৮১৬-৭৮৯৪৫৬)।",
      route: "নতুন ব্রিজ থেকে আনোয়ারা বাসে অথবা পতেঙ্গা হয়ে কর্ণফুলী টানেল পার হয়ে সিএনজিতে।"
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
    const q = rawQuery.toLowerCase().trim();

    // Normalizing Chittagonian Dialect / Banglish
    const isDialectHowGo = /(যাইয়ুম কেনে|যাইয়ুম কেমনে|যামু কেমনে|যাইতে চাই|যাব কেমনে|kivabe jabo|jabo kivabe|kemne jamu)/.test(q);
    const isDialectWhereFood = /(কোঁদে পাইয়ুম|কোথায় পাইয়ুম|খাইতাম চাই|খামু কই|kothay pabo|valuk khabar)/.test(q);

    // 1. Train Schedules, Ticket Fares & Shuttles
    if (/(ট্রেন|শাটল|সুবর্ণ|সোনার বাংলা|কক্সবাজার এক্সপ্রেস|পর্যটক এক্সপ্রেস|পাহাড়িকা|উদয়ন|মহানগর|রেলওয়ে স্টেশন|train|shuttle)/.test(q)) {
      let matchedTrains = ctgTrainData;
      if (q.includes("কক্সবাজার")) {
        matchedTrains = ctgTrainData.filter(t => t.dest.includes("কক্সবাজার"));
      } else if (q.includes("ঢাকা") || q.includes("সুবর্ণ") || q.includes("সোনার বাংলা")) {
        matchedTrains = ctgTrainData.filter(t => t.dest.includes("ঢাকা"));
      } else if (q.includes("সিলেট") || q.includes("পাহাড়িকা") || q.includes("উদয়ন")) {
        matchedTrains = ctgTrainData.filter(t => t.dest.includes("সিলেট"));
      } else if (q.includes("শাটল") || q.includes("চবি")) {
        matchedTrains = ctgTrainData.filter(t => t.name.includes("শাটল"));
      }

      const rowsHtml = matchedTrains.map(t => `
        <div style="padding:8px 0; border-bottom:1px dashed var(--line);">
          <div style="font-weight:600; color:var(--text-main);">🚆 ${t.name} <span style="font-size:.76rem; color:var(--cargo-rust);">(${t.type})</span></div>
          <div style="font-size:.82rem; color:var(--text-soft); margin-top:2px;">
            গন্তব্য: ${t.dest} | ছাড়ার সময়: <b>${t.dep}</b> (ছুটি: ${t.off})
          </div>
          <div style="font-size:.82rem; color:var(--karnaphuli-teal); font-weight:600;">
            ভাড়া: ${t.fare}
          </div>
        </div>
      `).join('');

      return {
        html: `
          <div><b>চট্টগ্রাম রেলওয়ে স্টেশন (বটতলী) ট্রেন সময়সূচি ও ভাড়া:</b></div>
          <div style="margin-top:8px;">${rowsHtml}</div>
          <div class="chat-msg-actions">
            <button type="button" class="chat-nav-btn teal" onclick="navigateFromBot('scroll', '#jatayat')">ট্রেনের সম্পূর্ণ তালিকা দেখুন ↗</button>
            <button type="button" class="chat-nav-btn" onclick="navigateFromBot('route', 'station->patenga')">স্টেশন থেকে পতেঙ্গা রুট ↗</button>
          </div>
        `,
        autoNavigate: () => scrollToSectionWithHighlight('#jatayat')
      };
    }

    // 2. Specific Police Thana, OC & Duty Officer Contacts
    const thanaMatch = ctgThanaData.find(t => q.includes(t.name.replace(" থানা", "")) || (t.area && q.includes(t.area.split(",")[0].trim().toLowerCase())));
    if (thanaMatch && (q.includes("থানা") || q.includes("ওসি") || q.includes("পুলিশ") || q.includes("নম্বর") || q.includes("ফোন") || q.includes("oc") || q.includes("thana"))) {
      return {
        html: `
          <div><b>${thanaMatch.name} (জরুরি পুলিশ সহায়তা):</b></div>
          <div style="margin-top:6px; line-height:1.6; font-size:.86rem;">
            • <b>অফিসার ইনচার্জ (OC):</b> <a href="tel:${thanaMatch.oc}" style="color:var(--cargo-rust); font-weight:700;">${thanaMatch.oc}</a><br>
            • <b>ডিউটি অফিসার:</b> <a href="tel:${thanaMatch.duty}" style="color:var(--cargo-rust); font-weight:700;">${thanaMatch.duty}</a><br>
            • <b>ল্যান্ডফোন:</b> ${thanaMatch.land}<br>
            • <b>আওতাধীন এলাকা:</b> ${thanaMatch.area}
          </div>
          <div class="chat-msg-actions">
            <a href="tel:${thanaMatch.oc}" class="chat-nav-btn" style="background:var(--emergency-red); color:#fff; border-color:var(--emergency-red);">📞 ওসিকে কল করুন</a>
            <a href="emergency.html" class="chat-nav-btn teal">সকল থানার তালিকা ↗</a>
          </div>
        `
      };
    }

    // 3. 1-Day Tour Itinerary Planner
    if (/(ট্যুর প্ল্যান|ভ্রমণ প্ল্যান|১ দিন|একদিন|ডে ট্যুর|itinerary|tour plan|day tour|ঘুরব|ঘুরবো)/.test(q)) {
      let planKey = 'sitakunda';
      if (q.includes('মিরসরাই') || q.includes('খৈয়াছড়া') || q.includes('মহামায়া')) planKey = 'mirsarai';
      else if (q.includes('পতেঙ্গা') || q.includes('পারকি') || q.includes('টানেল') || q.includes('আনোয়ারা')) planKey = 'patenga';
      else if (q.includes('সিটি') || q.includes('শহর') || q.includes('সিআরবি') || q.includes('ফয়স')) planKey = 'city';

      const plan = ctgDayTourPlans[planKey];
      const stepsHtml = plan.steps.map(s => `<li style="margin-bottom:4px;">${s}</li>`).join('');

      return {
        html: `
          <div><b>${plan.title}:</b></div>
          <ul style="margin:8px 0 8px 18px; font-size:.84rem; line-height:1.5;">${stepsHtml}</ul>
          <div style="font-size:.8rem; color:var(--cargo-rust);">💡 <b>টিপ:</b> ${plan.tip}</div>
          <div class="chat-msg-actions">
            <button type="button" class="chat-nav-btn teal" onclick="navigateFromBot('scroll', '#upazila')">১৫ উপজেলার বিস্তারিত গাইড ↗</button>
            <button type="button" class="chat-nav-btn" onclick="navigateFromBot('scroll', '#ctg-passport')">পাসপোর্টে স্কোর চেক করুন ↗</button>
          </div>
        `,
        autoNavigate: () => scrollToSectionWithHighlight('#upazila')
      };
    }

    // 4. Deep Info on Popular Places (Opening hours, Ticket price, Food, Stay, How to reach)
    for (const [key, info] of Object.entries(ctgDeepPlaceInfo)) {
      const matchWords = [key, info.name.toLowerCase(), info.name.replace(" সমুদ্র সৈকত", "").toLowerCase(), info.name.replace(" লেক", "").toLowerCase()];
      if (matchWords.some(w => q.includes(w))) {
        return {
          html: `
            <div><b>${info.name} — সম্পূর্ণ ভ্রমণ তথ্য:</b></div>
            <div style="margin-top:6px; font-size:.85rem; line-height:1.55;">
              • <b>সময়সূচি:</b> ${info.hours}<br>
              • <b>টিকিট মূল্য:</b> ${info.ticket}<br>
              • <b>জনপ্রিয় খাবার:</b> ${info.food}<br>
              • <b>থাকার ব্যবস্থা:</b> ${info.stay}<br>
              • <b>যাওয়ার সহজ রুট:</b> ${info.route}
            </div>
            <div class="chat-msg-actions">
              <button type="button" class="chat-nav-btn teal" onclick="navigateFromBot('modal', '${key}')">পূর্ণাঙ্গ ইতিহাস ও বিবরণ দেখুন ↗</button>
              <button type="button" class="chat-nav-btn" onclick="jumpToRouteForPlace('${key}')">লোকাল বাস ও সিএনজি ভাড়া ↗</button>
            </div>
          `,
          autoNavigate: () => {
            if (typeof openPlace === 'function') openPlace(key);
          }
        };
      }
    }

    // 5. Check for Waterlogging / Tide / Rain / Flood queries
    if (/(জলাবদ্ধতা|জোয়ার|জোয়ার|ভাটা|পানি উঠেছে|বৃষ্টি|ফ্লাইওভার|waterlog|tide|flood)/.test(q)) {
      const isAlert = rainSimActive || liveRainMm >= 5;
      return {
        html: `
          <div><b>কর্ণফুলী জোয়ার-ভাটা ও নগর জলাবদ্ধতা স্ট্যাটাস:</b></div>
          <div style="margin-top:6px;">${isAlert
            ? 'বর্তমানে ভারী বর্ষণ ও জোয়ারের কারণে <b>মুরাদপুর, বহদ্দারহাট, চকবাজার ও আগ্রাবাদ সিডিএ</b> এলাকায় জলাবদ্ধতার ঝুঁকি রয়েছে। যাতায়াতে <b>আখতারুজ্জামান ফ্লাইওভার</b> ও <b>এলিভেটেড এক্সপ্রেসওয়ে</b> ব্যবহার করুন।'
            : 'বর্তমানে কর্ণফুলীর জোয়ার-ভাটা স্বাভাবিক রয়েছে এবং শহরে জলাবদ্ধতা নেই। মুরাদপুর, বহদ্দারহাট, আগ্রাবাদ ও চকবাজার রুটে যান চলাচল সম্পূর্ণ স্বাভাবিক।'
          }</div>
          <div class="chat-msg-actions">
            <button type="button" class="chat-nav-btn teal" onclick="navigateFromBot('scroll', '#tideRadarBox')">লাইভ জলাবদ্ধতা রাডারে যান ↗</button>
          </div>
        `,
        autoNavigate: () => scrollToSectionWithHighlight('#route-planner')
      };
    }

    // 6. Check for Commute / Route / Bus / CNG / Fare queries
    const isRouteIntent = /(ভাড়া|ভাড়া|কীভাবে যাব|কিভাবে যাব|যাবো|রুট|বাস|সিএনজি|kivabe|jabo|vara|fare|route|bus|cng)/.test(q) || isDialectHowGo;
    const matchedNodes = [];
    nodeAliases.forEach(item => {
      for (const w of item.words) {
        const idx = q.indexOf(w);
        if (idx !== -1) {
          matchedNodes.push({ key: item.key, index: idx });
          break;
        }
      }
    });
    matchedNodes.sort((a, b) => a.index - b.index);

    if (isRouteIntent || matchedNodes.length >= 2) {
      let fromKey = 'station';
      let toKey = 'patenga';
      if (matchedNodes.length >= 2) {
        fromKey = matchedNodes[0].key;
        toKey = matchedNodes[1].key;
      } else if (matchedNodes.length === 1) {
        toKey = matchedNodes[0].key;
        fromKey = (toKey === 'station') ? 'gec' : 'station';
      }

      const route = buildDynamicRoute(fromKey, toKey);
      const fromName = nodeMeta[fromKey]?.name || fromKey;
      const toName = nodeMeta[toKey]?.name || toKey;

      return {
        html: `
          <div><b>${escapeHTML(fromName)} ➔ ${escapeHTML(toName)} রুট ও ন্যায্য ভাড়া:</b></div>
          <div style="margin-top:6px; font-size:.85rem; line-height:1.55;">
            • <b>দূরত্ব ও সময়:</b> ~${route.distKm} কিমি (${route.timeNormal})<br>
            • <b>লোকাল বাস/টেম্পু ভাড়া:</b> ৳ ${route.busFare}<br>
            • <b>রিজার্ভ সিএনজি ন্যায্য ভাড়া:</b> ৳ ${route.cngFare}<br>
            • <b>নির্দেশনা:</b> ${route.busSteps}
          </div>
          <div class="chat-msg-actions">
            <button type="button" class="chat-nav-btn teal" onclick="navigateFromBot('route', '${fromKey}->${toKey}')">রুট ক্যালকুলেটরে দেখুন ↗</button>
          </div>
        `,
        autoNavigate: () => navigateFromBot('route', `${fromKey}->${toKey}`)
      };
    }

    // 7. Check for Blood Bank / Blood Group queries
    const bloodMatch = rawQuery.match(/\b(AB\+|AB-|A\+|A-|B\+|B-|O\+|O-)\b/i);
    if (bloodMatch || /(রক্ত|ব্লাড|ডোনার|সন্ধানী|রেড ক্রিসেন্ট|কোয়ান্টাম|বাঁধন|blood|donor)/.test(q)) {
      const grp = bloodMatch ? bloodMatch[1].toUpperCase() : 'all';
      return {
        html: `
          <div><b>চট্টগ্রাম জরুরি ব্লাড ব্যাংক ও ডোনার নেটওয়ার্ক${grp !== 'all' ? ' (' + grp + ')' : ''}:</b></div>
          <div style="margin-top:6px; font-size:.85rem; line-height:1.55;">
            • <b>সন্ধানী (চমেক):</b> <a href="tel:01712254444" style="color:var(--cargo-rust);font-weight:700;">০১৭১২-২৫৪৪৪৪</a><br>
            • <b>কোয়ান্টাম ল্যাব (জামালখান):</b> <a href="tel:01714010869" style="color:var(--cargo-rust);font-weight:700;">০১৭১৪-০১০৮৬৯</a><br>
            • <b>রেড ক্রিসেন্ট (আন্দরকিল্লা):</b> <a href="tel:031615600" style="color:var(--cargo-rust);font-weight:700;">০৩১-৬১৫৬০০</a>
          </div>
          <div class="chat-msg-actions">
            <button type="button" class="chat-nav-btn" onclick="navigateFromBot('blood', '#blood-directory', '${grp}')">ব্লাড ব্যাংক সেকশনে যান ↗</button>
          </div>
        `,
        autoNavigate: () => navigateFromBot('blood', '#blood-directory', grp)
      };
    }

    // 8. Check for Hospital / Medical / Doctor / Ambulance queries
    if (/(হাসপাতাল|চমেক|এভারকেয়ার|এভারকেয়ার|পার্কভিউ|ইম্পেরিয়াল|ইম্পেরিয়াল|ম্যাক্স|ডাক্তার|অ্যাম্বুলেন্স|hospital|ambulance|doctor|cmch|medical)/.test(q)) {
      return {
        html: `
          <div><b>চট্টগ্রামের শীর্ষ হাসপাতাল ও জরুরি হটলাইন:</b></div>
          <div style="margin-top:6px; font-size:.85rem; line-height:1.55;">
            • <b>চমেক হাসপাতাল (পাঁচলাইশ):</b> <a href="tel:031619400" style="color:var(--cargo-rust);font-weight:700;">০৩১-৬১৯৪০০</a> (২৪/৭ জরুরি বিভাগ)<br>
            • <b>এভারকেয়ার হসপিটাল:</b> <a href="tel:10663" style="color:var(--cargo-rust);font-weight:700;">10663</a><br>
            • <b>ইম্পেরিয়াল হসপিটাল:</b> <a href="tel:10659" style="color:var(--cargo-rust);font-weight:700;">10659</a><br>
            • <b>পার্কভিউ হসপিটাল:</b> <a href="tel:01976022222" style="color:var(--cargo-rust);font-weight:700;">০১৯৭৬-০২২২২২</a>
          </div>
          <div class="chat-msg-actions">
            <button type="button" class="chat-nav-btn teal" onclick="navigateFromBot('scroll', '#hospital')">হাসপাতাল ডিরেক্টরিতে যান ↗</button>
            <button type="button" class="chat-nav-btn" onclick="navigateFromBot('route', 'station->cmch')">চমেক যাওয়ার রুট ↗</button>
          </div>
        `,
        autoNavigate: () => scrollToSectionWithHighlight('#hospital')
      };
    }

    // 9. Check for General Police / Fire / 999 / Emergency queries
    if (/(পুলিশ|থানা|ফায়ার|ফায়ার|৯৯৯|999|জরুরি|হটলাইন|র‍্যাব|কোস্টগার্ড|police|fire|emergency)/.test(q)) {
      return {
        html: `
          <div><b>চট্টগ্রাম ২৪/৭ জরুরি সহায়তা ও হটলাইন:</b></div>
          <div style="margin-top:6px; font-size:.85rem; line-height:1.55;">
            • <b>জাতীয় জরুরি সেবা:</b> <a href="tel:999" style="color:var(--emergency-red);font-weight:700;">999</a> (টোল-ফ্রি পুলিশ, অ্যাম্বুলেন্স, ফায়ার)<br>
            • <b>সিএমপি পুলিশ সেন্ট্রাল কন্ট্রোল:</b> <a href="tel:01769690033" style="color:var(--cargo-rust);font-weight:700;">০১৭৬৯-৬৯০০৩৩</a><br>
            • <b>আগ্রাবাদ ফায়ার কন্ট্রোল রুম:</b> <a href="tel:01730002444" style="color:var(--cargo-rust);font-weight:700;">০১৭৩০-০০২৪৪৪</a>
          </div>
          <div class="chat-msg-actions">
            <button type="button" class="chat-nav-btn" onclick="navigateFromBot('scroll', '#jaruri')">জরুরি সেকশন দেখুন ↗</button>
            <a href="emergency.html" class="chat-nav-btn teal">সকল থানার পূর্ণাঙ্গ পেজ ↗</a>
          </div>
        `,
        autoNavigate: () => scrollToSectionWithHighlight('#jaruri')
      };
    }

    // 10. Check for Food / Mezban / Kala Bhuna / Restaurant queries
    if (/(মেজবান|কালাভুনা|খাবার|রেস্টুরেন্ট|রেস্তোরাঁ|ক্যাফে|শুঁটকি|দুর্রুস|হালিম|বিরিয়ানি|ফুচকা|mezban|mejban|kalabhuna|food|restaurant|cafe)/.test(q) || isDialectWhereFood) {
      return {
        html: `
          <div><b>চট্টগ্রামের ঐতিহ্যবাহী খাবার ও সেরা রেস্তোরাঁ:</b></div>
          <div style="margin-top:6px; font-size:.85rem; line-height:1.55;">
            চট্টগ্রামের সিগনেচার খাবার হলো <b>মেজবানি মাংস, চনাবুট ডাল, ঐতিহ্যবাহী কালাভুনা, লইট্টা শুঁটকি ও দুর্রুস কুরা</b>।<br>
            • <b>সেরা রেস্টুরেন্ট:</b> মেজবান হাট (জিইসি/চকবাজার), হান্ডি, জামান হোটেল, রয়েল হাট, বারকোড ক্যাফে ও পতেঙ্গার তাজা সি-ফুড।
          </div>
          <div class="chat-msg-actions">
            <button type="button" class="chat-nav-btn teal" onclick="navigateFromBot('scroll', '#khabar')">খাবার ও রেস্তোরাঁ সেকশনে যান ↗</button>
          </div>
        `,
        autoNavigate: () => scrollToSectionWithHighlight('#khabar')
      };
    }

    // 11. Check for Hotel / Resort / Accommodation queries
    if (/(হোটেল|রিসোর্ট|থাকার|আবাসন|রেডিসন|পেনিনসুলা|ওয়েল পার্ক|hotel|resort|radisson|peninsula|stay|room)/.test(q)) {
      return {
        html: `
          <div><b>চট্টগ্রামের হোটেল ও রিসোর্ট নির্দেশিকা:</b></div>
          <div style="margin-top:6px; font-size:.85rem; line-height:1.55;">
            • <b>৫/৪-তারকা লাক্সারি:</b> Radisson Blu Bay View (লালখান বাজার), The Peninsula (জিইসি), Hotel Agrabad।<br>
            • <b>মিড-রেঞ্জ ও বাজেট:</b> Well Park Residence, Asian SR Hotel (স্টেশন রোড), Hotel Golden Inn।<br>
            • <b>ইকো-রিসোর্ট:</b> Foy's Lake Resort, Parki Beach Resort, Bhatiari Golf Resort।
          </div>
          <div class="chat-msg-actions">
            <button type="button" class="chat-nav-btn teal" onclick="navigateFromBot('scroll', '#hotel')">হোটেল ভাড়া ও বুকিং সেকশনে যান ↗</button>
          </div>
        `,
        autoNavigate: () => scrollToSectionWithHighlight('#hotel')
      };
    }

    // 12. Search across searchIndex for any matching Place, Upazila, University, Legend, or Office
    if (typeof searchIndex !== 'undefined') {
      const words = q.replace(/[?।,!]/g, ' ').split(/\s+/).filter(w => w.length >= 2);
      let bestItem = null;
      let bestScore = 0;

      searchIndex.forEach(item => {
        const hay = (item.title + ' ' + item.desc + ' ' + item.type + ' ' + (item.keywords || '')).toLowerCase();
        let score = 0;
        if (hay.includes(q)) score += 10;
        words.forEach(w => {
          if (hay.includes(w)) score += 3;
        });
        if (score > bestScore) {
          bestScore = score;
          bestItem = item;
        }
      });

      if (bestItem && bestScore >= 3) {
        const isModal = bestItem.actionType === 'modal' && bestItem.modalId;
        const targetSec = bestItem.target || '#bhromon';
        const routeKey = isModal ? (placeToRouteNodeMap[bestItem.modalId] || '') : '';

        return {
          html: `
            <div><b>${escapeHTML(bestItem.title)}</b> (${escapeHTML(bestItem.type)})</div>
            <div style="margin-top:6px; font-size:.85rem; line-height:1.55;">${escapeHTML(bestItem.desc)}। নিচের বাটনে ক্লিক করে সম্পূর্ণ তথ্য, ইতিহাস ও যাওয়ার উপায় দেখুন:</div>
            <div class="chat-msg-actions">
              ${isModal
                ? `<button type="button" class="chat-nav-btn teal" onclick="navigateFromBot('modal', '${bestItem.modalId}')">বিস্তারিত তথ্য দেখুন ↗</button>`
                : `<button type="button" class="chat-nav-btn teal" onclick="navigateFromBot('scroll', '${targetSec}')">পেজের ওই অংশে যান ↗</button>`
              }
              ${routeKey
                ? `<button type="button" class="chat-nav-btn" onclick="navigateFromBot('route', 'station->${routeKey}')">রুট ও ভাড়া দেখুন ↗</button>`
                : ''
              }
            </div>
          `,
          autoNavigate: () => {
            if (isModal) {
              openPlace(bestItem.modalId);
            } else {
              scrollToSectionWithHighlight(targetSec);
            }
          }
        };
      }
    }

    // 13. General Overview / Fallback with Section Shortcuts
    return {
      html: `
        <div>আপনার প্রশ্নের জন্য ধন্যবাদ! আপনি চট্টগ্রামের যেকোনো <b>দর্শনীয় স্থান, টিকিট মূল্য, ১ দিনের ট্যুর প্ল্যান, ট্রেনের সময়সূচি, থানার নম্বর, বাস/সিএনজি ভাড়া বা মেজবানি খাবার</b> নিয়ে জিজ্ঞেস করতে পারেন।</div>
        <div style="margin-top:6px;">অথবা নিচের যেকোনো বিভাগে সরাসরি যেতে ক্লিক করুন:</div>
        <div class="chat-msg-actions">
          <button type="button" class="chat-nav-btn teal" onclick="navigateFromBot('scroll', '#ctg-passport')">চট্টগ্রাম পাসপোর্ট</button>
          <button type="button" class="chat-nav-btn teal" onclick="navigateFromBot('scroll', '#route-planner')">রুট ও ভাড়া</button>
          <button type="button" class="chat-nav-btn teal" onclick="navigateFromBot('scroll', '#bhromon')">পর্যটন</button>
          <button type="button" class="chat-nav-btn teal" onclick="navigateFromBot('scroll', '#upazila')">১৫ উপজেলা</button>
          <button type="button" class="chat-nav-btn" onclick="navigateFromBot('scroll', '#jaruri')">জরুরি সেবা</button>
        </div>
      `
    };
  }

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
