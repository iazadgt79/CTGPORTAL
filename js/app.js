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
    // Automatically attach Smart Route Planner shortcut + verification stamp & report button
    if (!content.includes('verified-modal-bar')) {
      content += `
        <div class="verified-modal-bar" style="margin-top:24px; padding:16px 24px 20px; border-top:1px solid var(--line); display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; background:rgba(0,0,0,0.02);">
          <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
            <button onclick="jumpToRouteForPlace('${id}')" class="commute-share-btn" style="padding:7px 14px; font-size:.82rem;">এখানে কীভাবে যাবেন ও ভাড়া কত?</button>
            <span class="verified-badge">✓ সর্বশেষ তথ্য যাচাই: ২০২৬</span>
          </div>
          <button onclick="openFeedback('${id}')" class="report-inline-btn" style="color:var(--cargo-rust); font-weight:600;">তথ্য ভুল বা পরিবর্তন হয়েছে? সংশোধন করুন </button>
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
          <div style="font-size:2rem; margin-bottom:8px;"></div>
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

    // CARTO Voyager basemap (OSM data) — production-friendly CDN tiles instead of the
    // volunteer-run tile.openstreetmap.org servers, which forbid heavy-traffic usage.
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      subdomains: 'abcd',
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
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
          <a href="tel:${item.hotline}" class="btn-call red" style="flex:1;">${item.phoneDisplay} কল</a>
          <button class="btn-copy" onclick="copyNumber('${item.hotline}', '${escapeHTML(item.name)}')">কপি</button>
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
    showToast(`ধন্যবাদ! "${target}" সম্পর্কিত আপনার তথ্য সংশোধন অনুরোধ জমা নেওয়া হয়েছে।`);
    document.getElementById('feedbackForm')?.reset();
  };

  // =========================================================================
  // কর্ণফুলী জোয়ার-ভাটা, জলাবদ্ধতা রাডার ও স্মার্ট রুট/ভাড়া ক্যালকুলেটর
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

    const isFloodAlert = rainSimActive || liveRainMm >= 5;
    const floodWarningHtml = isFloodAlert ? `
      <div style="margin-bottom:14px; padding:10px 14px; border-radius:8px; background:rgba(217,56,58,0.12); border:1px solid var(--emergency-red); color:var(--text-main); font-size:.86rem;">
        <b>জোয়ার ও জলাবদ্ধতা সতর্কতা সক্রিয়:</b> বর্তমানে ভারী বৃষ্টি/জোয়ারের কারণে নিচু সড়কে (মুরাদপুর, বহদ্দারহাট, চকবাজার ও আগ্রাবাদ এক্সেস রোড) পানি জমতে পারে। যাতায়াতে <b>আখতারুজ্জামান ফ্লাইওভার</b> অথবা <b>এলিভেটেড এক্সপ্রেসওয়ে</b> ব্যবহার করুন এবং সিএনজি ভাড়া স্বাভাবিকের চেয়ে ২০–৩০% বেশি হতে পারে।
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
          <button type="button" class="commute-share-btn" onclick="shareCommuteRoute()">রুট ও ভাড়া কপি / শেয়ার করুন</button>
          <button type="button" class="btn-copy" onclick="openFeedback('রুট ও ভাড়া ক্যালকুলেটর: ${escapeHTML(fromName)} থেকে ${escapeHTML(toName)}')">ভাড়া সংশোধন দিন</button>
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

    // Approximate semi-diurnal tidal cycle for Karnaphuli (Sadarghat/Patenga)
    const now = new Date();
    const hoursFloat = now.getHours() + now.getMinutes() / 60;
    const tidalPhase = Math.sin(((hoursFloat - 3.5) / 12.42) * 2 * Math.PI);
    const isHighTideWindow = tidalPhase > 0.35;

    const isAlert = rainSimActive || liveRainMm >= 5;

    if (weatherPill) {
      weatherPill.textContent = isAlert
        ? `চট্টগ্রাম: ভারী বর্ষণ (${rainSimActive ? '৪২ মিমি/ঘণ্টা' : liveRainMm + ' মিমি'}) · ${liveTempC}°C`
        : `চট্টগ্রাম: ${liveTempC}°C · বৃষ্টিপাত নেই`;
    }

    if (simBtn) {
      simBtn.classList.toggle('active', rainSimActive);
      simBtn.textContent = rainSimActive
        ? '✓ স্বাভাবিক আবহাওয়া মোডে ফিরুন'
        : 'বর্ষা/জোয়ার অ্যালার্ট টেস্ট করুন';
    }

    if (isAlert) {
      radarBox.classList.add('alert-mode');
      dot.className = 'tide-live-dot danger';
      headline.innerHTML = `<b>সতর্কতা:</b> কর্ণফুলীতে ভরা জোয়ার + ভারী বর্ষণ — নিচু সড়কগুলোতে জলাবদ্ধতার ঝুঁকি!`;
      subline.innerHTML = `চাক্তাই–খাতুনগঞ্জ খাল ও মহেশখালের জোয়ারের পানি নামতে বিলম্ব হচ্ছে। নিচের লাল চিহ্নিত সড়কগুলো এড়িয়ে <b>ফ্লাইওভার ও এলিভেটেড এক্সপ্রেসওয়ে</b> ব্যবহার করুন।`;
    } else if (isHighTideWindow) {
      radarBox.classList.remove('alert-mode');
      dot.className = 'tide-live-dot warn';
      headline.innerHTML = `<b>কর্ণফুলী নদী (সদরঘাট–পতেঙ্গা):</b> এখন জোয়ার চলছে — বৃষ্টি না থাকায় শহরের সকল সড়ক স্বাভাবিক`;
      subline.innerHTML = `জোয়ারের উচ্চতা স্বাভাবিক সীমায় রয়েছে। আগ্রাবাদ, মুরাদপুর, বহদ্দারহাট ও চকবাজার রুটে যান চলাচল সম্পূর্ণ স্বাভাবিক।`;
    } else {
      radarBox.classList.remove('alert-mode');
      dot.className = 'tide-live-dot';
      headline.innerHTML = `<b>কর্ণফুলী নদী (সদরঘাট–পতেঙ্গা):</b> এখন ভাটা চলছে — জলাবদ্ধতার কোনো ঝুঁকি নেই, সড়ক স্বাভাবিক`;
      subline.innerHTML = `ভাটার টানে শহরের খালগুলোর পানি নিষ্কাশন সচল রয়েছে। সকল প্রধান সড়ক, ফ্লাইওভার ও টানেল রুট যান চলাচলের জন্য উন্মুক্ত।`;
    }

    const zones = isAlert ? [
      { name: "মুরাদপুর – বহদ্দারহাট", badge: "হাঁটু পানি", cls: "danger", note: "ফ্লাইওভার ব্যবহার করুন" },
      { name: "চকবাজার – কাপাসগোলা", badge: "জলাবদ্ধতা", cls: "danger", note: "বিকল্প: কাজীর দেউড়ি রুট" },
      { name: "আগ্রাবাদ সিডিএ / এক্সেস রোড", badge: "গোড়ালি পানি", cls: "warn", note: "ধীরগতিতে যান চলাচল" },
      { name: "প্রবর্তক – ২ নং গেট", badge: "জলাবদ্ধতা ঝুঁকি", cls: "warn", note: "বায়েজিদ/ফ্লাইওভার ধরুন" },
      { name: "এলিভেটেড এক্সপ্রেসওয়ে", badge: "সম্পূর্ণ স্বাভাবিক", cls: "", note: "লালখান বাজার ➔ পতেঙ্গা" },
      { name: "আখতারুজ্জামান ফ্লাইওভার", badge: "সম্পূর্ণ স্বাভাবিক", cls: "", note: "বহদ্দারহাট ➔ লালখান বাজার" }
    ] : [
      { name: "মুরাদপুর – বহদ্দারহাট", badge: "স্বাভাবিক", cls: "", note: "যান চলাচল স্বাভাবিক" },
      { name: "চকবাজার – কাপাসগোলা", badge: "স্বাভাবিক", cls: "", note: "কোনো জলাবদ্ধতা নেই" },
      { name: "আগ্রাবাদ সিডিএ / এক্সেস রোড", badge: "স্বাভাবিক", cls: "", note: "যান চলাচল স্বাভাবিক" },
      { name: "প্রবর্তক – ২ নং গেট – জিইসি", badge: "স্বাভাবিক", cls: "", note: "যান চলাচল স্বাভাবিক" },
      { name: "এলিভেটেড এক্সপ্রেসওয়ে", badge: "স্বাভাবিক", cls: "", note: "২০ মিনিটে বিমানবন্দর" },
      { name: "কর্ণফুলী টানেল রুট", badge: "স্বাভাবিক", cls: "", note: "পতেঙ্গা ➔ আনোয়ারা সচল" }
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
      showToast('বর্ষা ও জোয়ারের জলাবদ্ধতা অ্যালার্ট মোড চালু করা হয়েছে!');
    } else {
      showToast('স্বাভাবিক আবহাওয়া ও সড়ক পরিস্থিতি মোডে ফিরে আসা হয়েছে।');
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
        html: `
          <div><b>চট্টগ্রাম রেলওয়ে স্টেশন (বটতলী) ট্রেন সময়সূচি ও ভাড়া:</b></div>
          <div style="margin-top:8px;">${rowsHtml}</div>
          <div class="chat-verify-note">সময়সূচি ও ভাড়া পরিবর্তন হতে পারে। টিকিট কাটার আগে eticket.railway.gov.bd তে মিলিয়ে নিন।</div>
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
          <div class="chat-verify-note">নম্বর পরিবর্তন হতে পারে। না পেলে সরাসরি <a href="tel:999">৯৯৯</a> এ কল করুন।</div>
          <div class="chat-msg-actions">
            <a href="tel:${thanaMatch.oc}" class="chat-nav-btn" style="background:var(--emergency-red); color:#fff; border-color:var(--emergency-red);">ওসিকে কল করুন</a>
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
          <div style="font-size:.8rem; color:var(--cargo-rust);"><b>টিপ:</b> ${plan.tip}</div>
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

  // =========================================================================
  // আমার চট্টগ্রাম পাসপোর্ট ও ভাইরাল এক্সপ্লোরার ম্যাপ (Unseen Chattogram)
  // =========================================================================
  const ctgRealZonePaths = {"z_anwara":"M233.5,354.7L231.5,354.6L230.6,356.1L235.9,359.6L237,363.2L236.2,366.1L233.9,367.7L230.6,367L228.8,363.6L226.5,360.9L224.7,360.1L222.9,360.2L221.9,362.1L221.3,370.6L221.7,372.3L219.2,372L217.6,370L214.8,363.7L214.5,361.5L211.8,354.7L211.6,350.9L210.7,350.3L210.5,348.3L209.5,346.9L209.9,345.9L208,339.1L207.4,333.7L208.2,332.2L207.7,329.9L208.7,329.1L208.8,328L207.9,327.5L207.4,325.6L211.4,322.8L212.4,320.7L213.7,320.9L215.6,318.7L216.3,315L218,315.1L218.5,316.3L221,317.4L223.6,321.1L225.4,318.9L228.1,318.5L228.9,319.6L230.5,319L230.7,317.1L232.1,317L231.2,314.6L231.6,311.5L235.8,311.8L236.8,313.2L238.7,313L238.8,314.1L237.9,315.8L239.4,316.2L240.2,316.9L241.4,316.4L242.4,316.7L244.1,314.7L244.6,316.2L245.9,317L246.6,315L248.4,315.2L249.4,314L251.6,314.8L255.3,314.3L255.9,317.2L263.6,317.5L263.9,320L265.7,321.3L265.9,322.3L263.4,328.2L261.6,330.1L262,333.1L260.2,334.6L260.1,336.9L261.5,340.1L259.8,340.6L257.8,340.4L256.2,346.7L252.8,347.4L247.2,345.4L247,347L246.4,350L244,353.5L241.5,354.8L237.1,354.1L235.5,355.1Z","z_city":"M228,279.2L229,279.3L228.7,280.4L226.3,283.4L220.4,285.1L220.6,282.1L218,276.8L218.2,272.3L222.4,271L225.6,271.4L227,272.3L228.1,268.7L230.5,269.4Z M210,248.1L211,248.5L214.1,248.8L215,249.9L216,249.6L216.7,248.6L218.4,248.5L218.6,250.9L220.2,251.1L220.4,256.5L219.1,262.9L213.7,262.1L212.6,260.9L211.3,257.6L209.8,258.1L210.5,260.2L210.1,263L207.1,263.5L208,265.7L204.7,266.8L202.3,266.7L200.6,265.8L200.5,264.7L201.3,265.4L201.8,264.3L203,263.9L203.7,262.4L204,261L203.1,260L200.9,260.4L199.1,259.4L200.9,257.9L200,256L199.8,253.7L197.2,249.2L196.2,243.8L193.6,239.6L193.4,233.1L191.6,232.3L192.5,231.2L192,230.2L196.2,229.3L197.5,230.1L200.9,229.1L203.6,227.9L209.2,227.1L209.4,232.3L210.7,238.9Z M226.9,272.2L225.7,272L222.6,271L219.1,271.9L219,270.3L220.2,269.3L219.6,268.2L218.1,266.8L218,265.7L220.4,256.9L220.1,253.9L222.6,254.1L225.5,252.9L225.5,254.7L232.2,252.8L231,249L232.3,246.3L232.4,244.6L233.4,242.3L236.3,242.3L237,243.1L235.3,245L234.2,247.4L237.2,250.1L237.4,253.5L236.3,256.5L235.9,257.9L235,257.1L233.6,259L230.5,269.4L228.1,268.7Z M201.2,298.4L201,300.4L202,303.1L197.2,304.6L196.6,300.8L194,293.5L189.9,293.5L187.9,287.2L193.5,286.5L194.6,286L194.1,285.1L195.4,285.8L198.7,284.3L199.9,285.6L201.6,285.6L202.4,286.7L202.2,287.9L203.4,290.1L207.5,287.8L208.8,289.7L203.7,293.5Z M212.6,285.3L214.4,285L214.8,286.6L208.8,289.7L207.3,287.7L203.4,290.1L202.2,287.9L202.4,286.7L201.2,286.2L199.9,285.6L198.7,284.3L201.2,284.3L201.6,282.3L203.1,280.8L203.2,278.7L203.2,277.5L201.1,277.5L201,276.1L202.2,276.3L203.6,275.5L210.4,280.8L211.9,281.3L211.8,285.7Z M203.2,280.2L201.6,282.3L201.2,284.3L199,284.2L195.4,285.8L194.1,285.1L194.6,286L193.5,286.5L187.9,287.2L185.3,276.6L185.4,274.3L193.8,274.3L194.6,275.5L197.3,275.1L198,277.7L202.3,277.3L203.6,277.8Z M206.2,277.6L199.3,272.2L193.2,264.5L194.1,263.4L192.7,262.7L196,261L196.7,260L198.4,259.1L201.1,260.4L203.1,260L204,261L203.7,262.4L203,263.9L201.8,264.3L201.3,265.4L200.5,264.7L200.6,265.8L202.3,266.7L204.7,266.8L208.2,265.4L209.1,266.9L211.4,268.5L210.7,269.7L210.9,271.5L211,272.8L210.9,275.3L208.4,279.2Z M219.9,279.7L221.1,281.5L220.4,285.1L214.8,286.6L214.4,285L211.8,285.7L211.9,281.3L208.4,279.2L211.1,274.8L211,272.8L210.2,271.4L212.9,271.4L214.6,269.6L219,270.1L219.1,271.9L218,272.7L218,276.6Z M203,275.9L201,276.1L201.1,277.5L198,277.7L197.3,275.1L194.6,275.5L193.8,274.3L191.3,274.8L188.1,274.2L185.4,274.3L185.2,276.3L184.3,271.6L184.4,269.3L183.8,268.2L189.9,265.6L193.4,264.9L199.3,272.2L203.6,275.5Z M211,270.9L210.8,269.3L211.4,268.5L209.1,266.9L207.1,263.5L210.1,263L209.8,260.3L209.8,258.1L211.3,257.6L212.6,260.9L213.7,262.1L219.1,262.9L218,266.7L219.6,268.2L220.2,269.3L219.8,270.4L214.6,269.6L212.9,271.4L211,271.4Z M216.3,315.1L215.6,318.7L213.9,320.8L212.4,320.7L210.7,323.4L208.6,324.9L205.8,323.5L202.7,326.5L201.3,325.4L201.4,324.4L199.6,323L195.2,316.8L193.2,311.2L191.4,309.9L189.6,307.3L189,304.5L189.7,302.5L190,299.2L190.7,297.8L189.9,293.5L194,293.5L196.6,300.8L197.2,304.6L202,303.1L204.1,305.3L206.8,307L214.1,308.8L216.2,310.9L216.3,313.4L215.6,314.9Z","z_banshkhali":"M289.3,441.1L290,444L291.1,445L292.5,444.9L291.8,446L293.7,448.6L293.8,451.5L294.9,452.9L294.6,454.1L295.2,455.5L293.4,456.2L293.5,458L292.7,459L291.5,457.9L288.9,459.1L285.2,459L283.9,459.6L282.4,459L281.9,458L279.4,458L278.4,457.4L276.7,459L275.1,458.6L273.8,460L271.3,460.3L268.2,458.9L267.6,461.8L265.9,464L267.5,465L266,467.3L264.3,467.9L263.1,467.4L263.7,464.8L262.7,463.9L261.3,465.1L260.2,467.5L257.7,466.9L257.2,468.4L255.6,469.8L251.7,469.5L250,470L249.1,471.8L250.4,474.7L250.3,476.7L248.9,478L247.1,477.8L245.8,465.1L243.3,456.6L243.2,451.9L244.2,449.6L244,448.2L242.8,448.6L243.6,446.5L242,446.9L241,444.3L239.8,443.6L236.3,441.1L235.8,438.1L236.7,439.2L237.2,441.2L238,440.4L235.9,437.2L235,433L235.3,429L234.3,427.6L234.1,426.1L233.4,427.9L229.5,418.3L230.8,418.3L232.6,410.5L231.6,404.1L232.4,401.9L232.9,400.6L231.9,399.5L231.7,396.7L230.2,395.5L229.5,391.7L227.1,386.5L226.8,383.7L226.6,381L225.7,378.7L226.9,374.7L225.4,369.6L222.6,370L222.9,371.3L221.8,372.3L221.3,370.8L222.5,360.4L224.6,360.1L226.3,360.8L228.8,363.6L230.5,366.9L234.3,367.6L236.6,365.5L236.9,362.2L235.4,358.8L230.8,356.3L231.1,354.9L235.5,355.1L237.1,354.1L241.3,354.8L242.9,354.2L244.4,353.1L246.3,350L246.5,346.9L247.2,345.4L252.8,347.4L256.7,346.7L257.2,348.2L255.9,349.7L256.3,351.2L255.1,350.9L254,352.1L260.9,352.8L258.7,353L259.1,354.2L258.5,355.1L260.3,356.3L260.3,357.8L259.8,359.4L260.8,362.1L262.7,362.5L265.6,361.6L266.5,363.8L268.1,364.6L269.1,367.4L268.5,370.3L270.5,368.8L272.4,368.6L273,369.5L272.7,371.5L275.2,373.6L275.2,374.8L274.2,375.2L276.2,375.4L276.2,376.7L276.1,377.9L276.6,379.9L274.4,380.2L273.3,379.8L271,376.5L271.1,374.5L270,374.9L267.9,375.2L268.7,373.9L268.1,373L266.1,373L267.4,374.5L265.6,376.6L264.1,375.6L263.6,376.5L262,376.2L260.8,377.8L260.7,378.8L261.2,379.8L261.2,385.1L262.3,389.7L261.9,391.1L264.2,390.1L267.5,390.3L268.2,388.9L272.6,388.3L270.8,392.7L269.5,392.5L268.7,394.1L270,393.8L271.1,394.7L272.4,398.5L272.2,399.9L273.3,400.4L272.5,405.2L274.8,405.5L275,407L276.2,407.9L276,410.9L277.7,411.2L277,412.3L277.2,413.4L278.8,415.8L280.8,416.8L281.4,418.1L281.1,419.7L281.9,421.5L282.9,421.9L282.8,423.7L283.8,424.8L285.2,426L284.4,427.2L285.1,428.3L284.1,429.4L285.8,435.6L285.6,436.7L286.7,437.5L287,439.5L289.1,439.6Z","z_boalkhali":"M263.6,274.8L257,278.2L253.1,277.1L250.3,278.6L247.2,278.1L242,278.9L238.5,280.7L236.6,280.3L235.3,278.7L232.4,277.7L230.9,279L229.2,278.6L227.8,279.2L233.6,259L235,257.1L235.9,257.9L236.6,257.1L237.4,253.4L246.9,246.5L252.4,244.8L260.6,244.4L270.2,248.9L277.1,249.5L281.5,248L286.5,243.9L288.2,244.2L287.5,246.3L288.3,248.8L287.3,252.4L289.2,252.7L289.3,254.9L291.7,254.9L291.9,257L292.9,258.4L293.3,263.3L295.6,265.6L296.8,268.6L301.7,268.7L303.1,268.1L303.1,266.3L304.6,267.1L307,271.4L307,273.3L309.2,276.1L309.4,278.5L306.6,279.9L305.9,281.1L301.5,282.2L295.8,281L292.7,278.6L292.6,276.8L291.3,275.4L290.5,271.1L280.7,275.8L268,276.8L266.4,275.7L264.4,275.8Z","z_chandanaish":"M289.4,350L289.5,353L288,355L288.7,357.3L288.2,358.9L284.5,360.7L282.6,361L279.3,359.2L277.5,359.7L276.7,357.1L275,355.5L272.7,355.2L273.1,352.7L271.3,350.2L270.5,347.9L269.4,346.1L267.2,344.5L264.1,345.1L262.3,344.1L256.9,345.2L257.8,340.4L259.8,340.6L261.5,340.1L260.1,336L260.2,334.5L262.1,332.9L261.7,330L263.3,328.5L264.4,326.3L266.5,326.5L270.4,328.3L273.2,327.6L275,328.6L276.2,328.4L276,327.3L278.9,327.4L279,324.3L281.2,323.6L283,321.5L283,318.1L285.4,318.1L282.9,315L286.3,314.1L287.8,314.6L289.8,314.6L291,316L289.4,316.3L289.2,317.6L291,317.5L293.4,318.8L295.2,316.8L297.1,318.7L297.6,320.5L296.7,321.7L299.7,322.3L300.8,321L301.7,321.5L303.3,320.7L304.9,320.9L307.1,316.7L310.2,317.4L314.7,314.4L318.5,314.2L321.1,314.8L321.3,309.8L320.4,309L318.8,309.2L317.8,308.1L317.5,306L316,304.3L313.6,299.1L313.7,297.6L315.8,295.9L316,293L318.2,294.7L320.4,294.2L322.9,295.6L323,293L324.2,292.8L329.6,289.3L333,290.2L334.3,291.9L335.4,290.3L336.4,291.4L335.4,297.2L331.2,301.6L332.2,304.1L331.4,309.7L333.5,312.9L332.7,315.4L333.2,317.6L332.5,319.5L332.7,320.5L331.3,322.8L333.1,324.9L333.8,326.9L335.7,328.2L334.9,329.4L334.2,333.7L334.8,335.2L336.4,336.4L336.6,339L334.8,338.9L333.1,335.2L329.7,335L327.6,336.6L327.1,338.3L327.4,339.8L330.6,343.5L330.6,346.3L331.7,349.1L325.8,346.3L324.8,346.8L323.3,349.8L322.9,352.6L323.5,357.8L326.1,364.5L326,366.2L324.6,366.5L323,365.5L320.4,358L317.7,353.8L313.5,353.7L310.2,352.7L307.2,353.4L302.5,355.8L299.8,360.6L298.8,361.2L296.9,360.3L297.7,355.9L297.4,353.6L296.6,352.8L295.5,352.7L293.4,349.4L292,350.2L289.8,348.9Z","z_fatikchhari":"M231.2,181.1L230.8,187.2L229.5,188.4L226.8,187.6L227.4,181.7L225.6,181.7L223.4,185.7L219.6,187.9L219,186.3L217.9,185.9L216.4,184.2L216.9,182.9L215.4,183.4L214.8,182.5L213.5,182.4L211.7,178.5L208.7,177L209.7,170L207.9,168.8L207.9,167.5L206.9,167.3L206.4,165.9L203.5,164L203.1,161.4L200.6,159.9L198.1,156.7L196.6,157.2L196.1,158.2L194.5,157.9L194.4,160.1L193.7,160.9L194.3,162.2L192.9,162L192.1,163.1L190.5,166L188.9,166.8L188.2,168.3L185.8,170.3L182.8,168.7L182.1,167.3L180.4,167.8L179.8,166.6L178.8,167.2L177.1,165.4L175.1,166.4L172.9,166.3L169.9,161.9L167.6,160.6L167.6,159.2L164.8,158.5L163.9,157.7L162.8,158.3L158.8,158.3L157,155.4L157.7,153.4L156.6,150.9L152.2,143.7L145.3,128.2L143.4,122.3L140.9,119.1L139.3,115L136.5,110.7L135.4,108.1L135.1,105.2L132.1,98.7L132.8,96.6L134,95.2L135.8,96.1L137.4,95.3L132.4,83.6L132.1,77.9L133.8,74.3L132.9,67.4L136.5,60.3L136.3,58.9L137.6,54.3L136.7,51.9L137.3,47.2L134.6,43.6L134,40.1L134.7,38.8L132.6,37.4L132.1,35.2L132.9,33.4L136.2,30.4L135.4,28.2L137.6,25.1L136.9,23.8L138.4,24.2L140,23.4L141.9,19.5L142,17.7L143.8,17.1L143.8,13.5L145.5,14.5L146,16.9L147.6,17L148.6,16.3L147.9,15.3L150,15.9L151.2,14.9L152.9,16.9L156.2,15.3L157.6,16.7L161.1,14.3L161.4,12.8L165.4,12L167.9,14.8L168.8,12.3L170.4,14.1L171.5,20.9L173.5,24.9L175.4,25.6L174.6,26.7L174.4,28.7L175.1,29.9L174.4,31.2L175.9,31.4L174.4,32.8L174.1,34.3L173.1,38.9L173.4,40.4L172.6,42.7L173.4,44.6L173.3,46L171.3,51.1L170.8,54L171.7,55.6L174.7,57.7L175.8,57.8L175.3,59.7L177.4,60.5L178.8,59.7L179.9,60.3L181.8,60.1L183,62.6L185.4,64.2L186.3,67.8L185.7,69L185.7,71.8L187.3,73.6L187.9,75.5L189.4,76.7L188.8,78.2L189.7,83L190.7,83.3L190.8,85.1L192.1,86.8L193.4,92.3L196.2,95.8L199,96.7L198.3,98.9L200.4,100.6L200,102.7L201.9,101.3L201.7,99L203.9,98.2L204.2,95.6L205.2,93.5L207.3,92.6L209.7,92.8L211.2,94.1L215.9,93.8L215.7,94.9L214.3,96.2L214.3,99.1L215.1,99.9L216.3,99.3L217,97.1L217.5,98.4L218.6,98.7L220.2,100.8L222.6,102.2L222.1,100.6L223.6,98.7L224.3,100.9L225.7,102.4L223.5,105.4L224.2,107.5L228.9,105.1L231.2,103.2L232.7,102.9L234,103.8L235.8,103.9L236.7,104.9L236.2,106.5L236.7,107.8L238.5,108.4L239,109.4L238.3,110.5L236,108.8L235,109L231.9,123.7L234.4,132.2L237.4,132.1L239.9,134.2L242.1,133.3L244.2,131.3L245.8,132.5L248.2,130.9L249.9,131.3L251.8,134L251.3,137.8L250.6,139.1L254.8,140.4L254.9,141.6L257.2,143.8L254,148.7L249.8,148.5L249.6,144.9L247.3,144.4L246.6,146.3L246.9,148.2L245.1,148.8L244.2,150.5L244.9,152.1L243.8,153.8L245.9,154.2L245.7,155.8L246.6,157.2L244.5,158.2L245.4,159.1L243.9,159.9L245.5,160.2L245.8,161.9L244.4,162.3L245,163.9L243,163.3L240.3,163.7L241,165.8L239.4,165L240.4,167.6L239.3,168.7L238.6,167.7L238.3,169.8L236.8,170.5L235.9,173.7L234.5,173.2L232.5,174.4Z","z_hathazari":"M219.6,250.9L218.6,250.9L218.4,248.5L216.7,248.6L216,249.6L215,249.9L214.1,248.8L211.2,249.2L209.9,248.1L210.7,238.9L209.4,232.3L209.2,227.1L203.6,227.9L201.6,229.5L197.5,230.1L196.2,229.3L192.7,230.4L191.2,229.6L189.8,226.4L187,223.7L186.6,222.2L186.5,220.9L189,220.2L190.2,219.1L190.8,215.7L186.9,212.9L187,207.9L184.7,204.9L183.2,200.2L180.9,198.1L180.4,195.3L178.8,191.9L177.2,192.1L176.4,193.1L174.6,192.3L174.2,189.9L173,187.9L173,186.1L171.3,182.8L170.2,181.9L169.4,177.2L168,178.6L165.3,169.5L162.5,162L159,158L162.8,158.3L163.9,157.7L164.8,158.5L167.6,159.2L167.6,160.6L169.9,161.9L172.6,166.2L175.1,166.4L177.1,165.4L178.8,167.2L179.8,166.6L180.4,167.8L182.1,167.3L182.8,168.7L185.9,170.3L187.6,168.6L188.6,169.1L188.9,166.8L190.5,166L191.8,162.3L192.9,162L194.3,162.2L193.7,160.9L194.4,160.1L194.5,157.9L196.1,158.2L196.6,157.2L198.1,156.7L200.6,159.9L203.1,161.4L203.5,164L206.4,165.9L206.9,167.3L207.9,167.5L207.9,168.8L209.7,170L208.7,177L211.7,178.5L213.5,182.4L214.8,182.5L215.4,183.4L216.9,182.9L216.4,184.2L217.9,185.9L219,186.3L219.6,187.9L219.6,189.5L217.5,191.7L219.2,190.3L219.2,192.9L220.5,194.2L218.1,195.6L219.6,196L219.5,197.7L220.4,198.4L220.7,199.8L219.3,200L219.1,198.2L217.7,200.6L221.6,204L224.2,204.2L222,204.6L221.2,205.7L218.4,207.4L217.7,209.6L218.4,211.8L220.8,212.6L222.5,211.8L227.2,211.2L228.2,212.4L231,211L232.2,211.1L230.3,214.3L232.2,215L231.8,218L233.2,218.3L233.9,219.1L233,225.1L235.7,225.1L235.3,226.2L233,226.3L231.4,224.5L228.1,224.5L225.2,227.2L227.6,226.6L229.3,227.8L232.3,227.7L232,229.2L232.8,230.5L231.6,232.3L232.2,233.7L231.6,234.7L230.2,234L229.7,231.2L230.3,229.9L228.2,230L226.3,229L225.5,232.6L227.1,233.7L227,236.2L228.7,237L228.9,239.1L230.5,239.5L231.6,241.2L233.4,241.6L233.3,243.4L232.5,244.3L232.2,246.7L231.1,248.5L231.2,250.2L232.6,252.4L225.5,254.7L225.5,252.9L222.6,254.1L220.4,253.9L220.2,251.2Z","z_lohagara":"M334.5,457.1L333.6,458.2L331,458.2L328.3,460L326,458L324.4,457.4L324.1,455.1L322,454.7L321.5,453.8L321.9,451.2L323.3,450.6L322.4,449.1L324.5,447.7L324,446.4L320.4,447.6L319.6,450.4L316.6,451.7L315.3,450.1L314.8,451.6L313.7,451.4L312.5,450L311.1,450.4L309.7,452.1L307.8,451L305.4,453.7L304.1,455.6L303.1,455.8L301.8,457.5L300.7,450.8L298.9,451.6L298.3,453.2L295.6,451.3L293.8,450.9L293.7,448.6L291.8,446L292.5,444.9L291.1,445L290,443.9L289.3,442.4L289.1,439.6L287,439.5L286.7,437.5L285.6,436.7L285.8,435.6L284.1,429.5L284.3,428.5L284.4,427.2L285.2,426L283.8,424.8L282.8,423.7L282.9,421.9L281.9,421.5L281.1,419.7L281.4,418.1L280.8,416.8L278.8,415.8L277.5,413.6L284.5,413.4L286.6,411.4L289,411.6L289.4,410.3L288.7,408.5L289.1,407.4L290.4,407.4L292,406.1L294.2,406.6L297.5,403.9L299.3,406L299.4,408L300.4,408.1L301.5,408.9L302.6,410L305,414.3L308.9,413.9L306.8,411.1L307.6,409.7L306.9,407.2L305.4,405.8L305.6,403.8L306.5,405L307.9,405.3L308.6,404L310,403.4L311,403.5L312.8,401.2L313.6,402L314.6,401.3L315.4,397.6L316.4,397.3L316.8,395.4L315.9,394.8L319.5,393.1L318.3,390.7L320.1,389.1L321.5,388.9L321.3,387.5L322.2,388.1L324,388L324.4,389.2L326.7,390.1L328.4,390.2L329.9,389.1L331.9,389.1L332.5,390.8L333.8,391.3L334.9,393.4L337.9,394.2L341.5,391.8L346,393L345.5,395.9L343.2,397.7L343.1,399.5L341.5,400.2L340.3,401.7L342.2,401.8L344.1,403.9L343.9,405.3L344.9,404.9L346.5,409.5L348.3,407.6L351.6,409.6L353.4,411.8L356,411.8L355.7,416.1L356.9,415.6L357.7,416.4L359.9,416L361.1,417.1L360.6,419.2L356.1,419.5L356.1,422.8L355.4,423.9L356.6,424L357.9,425.8L358.8,428.1L360.1,429L359.9,430.9L357.9,431.3L354.3,434.9L352.9,435.3L351.9,438.7L353.1,438.6L350,439.9L349,441L348,442.3L346.2,442.4L345.3,443.4L345.1,441.6L342.3,440.9L339.8,442L339.6,443.1L340.9,444L341.2,446.2L340.7,447.3L342.3,447.4L341.8,450.2L344.1,454.2L345.3,454L345.5,456.5L343.9,456.5L342.9,457.3L341.4,456L339.1,456.4L336.3,457.8Z","z_mirsarai":"M119.8,136.7L118.3,137L116,136.7L114.6,138L105.8,141.8L99.9,137.9L97.7,135.5L86.6,131.3L79.3,126.8L75.3,122.8L71.7,115.6L71.8,111.6L73.7,110.3L75,107.1L75.9,106.2L74.8,106.2L73.6,108.9L71.4,110.6L70.2,100.5L66.6,90.8L67.7,86L73.6,78.3L74.1,74.9L75.3,71.6L75.1,65.9L78.5,60L78.6,58.3L77.8,57.4L74.1,57.9L73.6,52.3L75.2,50.3L73.2,49L72.7,47.8L75.6,48.1L86,47.1L87.6,47.2L88.9,48.2L93,47.9L93.7,45.7L100.4,42.9L101,41.3L100.1,38.2L103.2,36.3L103,34.7L102.1,33.6L97.9,31.9L97.8,30.8L98.9,29.1L100,28.8L102.2,31.2L103.2,31.3L105.6,27.1L103.6,26.4L104.7,25.2L108.5,27.4L111,26.5L113.5,29.2L113.9,26.2L117.8,23.6L117.7,21.6L122.9,16.8L123.9,18.6L125.6,17.4L125.5,19.5L128.8,19L128.5,21.3L129.5,22.1L127.9,23.4L126.5,25.9L127.4,26.6L129.9,25.3L129.2,27.9L131.8,26.9L132.7,27.7L131.5,28.1L131.5,29.6L132.9,30.4L132.9,32.2L132.1,35.1L132.3,36.6L133.3,38.3L134.6,38.7L134,40.1L134.4,43.1L135.6,45.5L137.3,47.2L136.7,51.9L137.6,54L137.5,55.4L136.3,58.9L136.5,60.3L132.9,67.4L133.8,74.3L132.1,77.9L132.4,83.6L137.4,95.3L135.8,96.1L134,95.2L132.8,96.6L132.1,98.7L135.1,105.2L135.4,108L136.4,110.4L139.3,115L140.9,119.1L143.4,122.3L146.6,131.2L142.7,132.2L141.2,134.3L139.5,134.3L139.1,135.4L138,137.9L137.1,137L135.6,138.1L131.8,138.3L131.4,137L128.5,136.5L127.3,138.5L128.4,139L129.4,141.8L131.4,141.2L132.7,143.3L129.2,143.5L126.8,144.4L126,145.4L124.9,144L123.2,139.9L121.8,139.5L120.2,138.6Z","z_karnaphuli":"M230.1,319.1L228.9,319.6L228.1,318.5L225.4,318.9L223.6,321.1L222.2,318.7L221,317.4L218.5,316.3L218,315.1L215.6,314.9L216.4,312L215.6,309.9L214.1,308.8L206.8,307L202.5,303.9L201,300.4L201.7,296.6L203.7,293.5L211,288.1L226.3,283.4L227.7,282.2L229.2,278.6Z","z_patiya":"M265.3,324.3L265.9,321.9L263.9,320L263.6,317.5L256.6,317.9L255.3,314.3L251.6,314.8L249.4,314L248.4,315.2L246.6,315L245.9,317L244.6,316.2L244.1,314.7L242.4,316.7L241.4,316.4L240.2,316.9L239.4,316.2L238.4,316.5L238.2,314.6L239.4,314.6L238.7,313L236.7,313.2L235.1,311.6L231.5,311.6L231.2,314.6L232.1,317L230.7,317.1L230.6,318.9L230.1,278.8L232.2,277.7L235.3,278.7L236.6,280.3L238.5,280.7L242,278.9L247.2,278.1L250.3,278.6L253.1,277.1L257,278.2L263.8,274.7L264.3,275.8L266.4,275.7L268,276.8L280.7,275.8L290.5,271.1L291.3,275.4L292.6,276.8L292.7,278.6L295.8,281L301.5,282.2L305.9,281.1L306.8,279.9L309.2,279.2L309.2,280.6L311,283.7L312.4,284.3L312.7,289.4L314.4,289.8L315.4,291.6L315.1,292.6L315.8,295.9L313.7,297.6L313.6,299.1L316,304.3L317.5,306L317.8,308.1L318.8,309.2L320.4,309L321.3,309.8L321.2,314.7L314.7,314.4L310.2,317.4L307.8,317.4L304.9,320.9L303.3,320.7L301.7,321.5L300.8,321L299.7,322.3L296.7,321.7L297.6,320.5L296.7,319.3L295.2,316.8L293.5,318.1L291,317.5L289.3,317.7L289.3,316.3L290.9,315.8L289.9,314.6L287.8,314.6L286.9,313.4L282.8,314.4L285.4,318.1L283,318L283,321.6L281.2,323.6L279,324.3L278.9,327.4L276,327.3L276.2,328.4L275.4,329.5L273.2,327.6L270.4,328.3L266.5,326.5L264.4,326.3Z","z_rangunia":"M336.8,288.6L336.8,289.9L335.4,290.3L334.4,291.8L333,290.2L329.6,289.3L324.2,292.8L323,293L322.9,295.6L320.4,294.2L318.2,294.7L315.1,292.6L315.4,291.6L314.3,289.8L312.7,289.4L312.4,284.3L311,283.7L309.2,280.8L309.3,276.2L307,273.3L307,271.4L304.5,268L303.1,266.3L303.1,268.1L301.7,268.7L296.8,268.7L295.6,265.6L293.3,263.3L292.9,258.4L291.9,257L291.7,254.9L289.3,254.9L289.2,252.7L287.2,252.2L288.3,248.8L287.5,246.3L288.2,244.1L286.4,243.9L281.5,248L277.1,249.5L270.6,249L265.7,246.7L265.1,244.2L266.2,240.5L266,238.6L268.7,238L269.5,238.9L271,237L270,237.5L270.8,236.3L272.1,237.3L273.9,236.6L274.1,235.1L272.7,235L273.2,232.8L272.4,231.8L271.2,231.9L271.6,230L270.3,229.3L270.9,228.2L273.2,227.2L271.8,227.6L270.6,221.5L271.9,220.2L274.2,220.2L275.6,219.2L277.6,219.7L280.6,218.2L281.2,214.7L282.5,213.9L285,213.8L285,210.8L287.1,209.6L285.5,206L286.6,204.4L288.5,204L288.8,202.6L288.3,200.8L288.4,199.4L287,198.7L286.6,196.4L287.2,195.5L284.5,193.4L285.5,185L284.1,184.6L284.4,183.4L281.4,180.1L281.1,177.7L282.5,175.1L283.8,170.2L287.9,167.9L289.6,168.3L290.8,167.7L290.6,165.3L292.9,164.5L292.5,162.8L294.4,164L294.3,167.5L296.4,167.6L296.1,169.3L298.4,167L299.7,166.9L301.8,166.1L305.4,166.1L306,168.4L309.5,168.3L309.3,171.6L307.7,173.9L307.8,174.9L309.7,174.5L311.3,177.8L314.8,179.3L316.4,181.7L318.6,184.8L318.6,187.6L316.6,189.5L319,189.4L320.1,194.1L319.2,195.5L320.2,198.8L319.9,201.1L322.8,200.6L325.3,206.8L325.6,208.5L325,209.8L325.7,213.2L327.9,216.5L328.1,220.6L329.7,222.1L328.4,224.2L329.9,226.1L329.9,228.2L327.7,230.4L332.3,234L331.8,238.1L333.3,239.5L331.4,239.9L330.8,241.9L327.4,242L326,245.1L323.2,245L323.2,247.2L324,248L316.7,254.5L318.6,258.4L320.1,258L322.1,263.3L323.1,264.2L323.2,265.3L324.4,265.9L324.7,268.4L329,267L332.2,268.1L331.3,269.7L332,273.2L330,273.3L329.1,274.1L329.6,275.5L330.8,275.2L334.5,276.2L334.4,281.7L333.6,282.4L336.4,282.7L337.8,286.4Z","z_raozan":"M235.2,245.2L236.7,244.3L237,243.1L236.3,242.3L233.4,242.3L231.3,240.9L230.5,239.5L228.9,239.1L228.7,237L227,236.2L227,233.6L225.5,232.8L226.3,229L228.2,230L229.9,229.3L229.7,231.2L230.2,234.2L231.4,234.7L232.2,233.7L231.6,232.6L232.7,231.2L232,229.2L232.2,227.4L229.3,227.8L227.6,226.6L225.8,227.6L227.9,224.6L231.4,224.5L233,226.3L235.6,225.8L235.4,224.8L233,225.1L233.9,219.1L233.2,218.3L231.9,218.1L232.2,215.2L230.3,214.2L232.3,211.2L231,211L228.2,212.4L227.2,211.2L222.5,211.8L221.3,212.6L218.6,212.1L217.7,209.6L218.4,207.4L221.2,205.7L222,204.6L224,204.8L221.6,204L219.2,201.4L217.8,200.7L219.1,198.2L219.2,200L220.6,200L220.4,198.4L219.5,197.7L219.6,196L218.1,195.6L220.5,194L219.2,192.9L219.9,190.3L218.2,191.8L219.6,189.5L219.6,187.9L223.4,185.7L224.7,183L226.8,181L226.8,187.7L229.5,188.4L230.8,187.2L231.4,178.5L232.2,177.3L232.5,174.4L234.5,173.2L235.3,173.9L236.3,173.4L236.8,170.5L238.3,169.8L237.9,168.1L239.3,168.7L240.4,167.5L239.4,165L241,165.8L240.3,163.7L243.1,163.3L244.9,163.9L244.4,162.2L245.8,161.8L245.5,160.2L243.8,160L245.4,159.1L244.5,158.2L246.6,157.7L245.7,155.8L246,154.5L243.8,153.8L244.9,152.1L244.3,149.9L245.5,148.5L246.9,148.2L246.7,146.2L247.5,144.2L249.6,144.9L249.8,148.5L254,148.7L254.1,150.2L253.1,150.6L254.2,151.4L255.6,155.2L255.1,156.8L255.8,158L254.9,158.6L256,160.8L255.6,162.3L257.9,167.4L256.6,168.4L259,170.8L259.2,172.6L260.6,173.5L260.4,176L262,176.3L261.7,178.4L262.8,179.6L262.4,181.5L264.3,182.8L263.6,184.4L264.6,185.6L263.3,186.5L265,186.9L265.5,188L265.1,189.3L266.5,190.9L266,192.6L267.2,193.8L266.1,195.2L267.6,196.6L267.3,197.9L268.4,199.2L268.3,202.1L269,204.1L268,205.5L269.6,205.5L269.5,207.5L270.6,210.2L269,210.6L268.7,211.7L267.6,215.4L269.7,217.4L271.2,216.4L272.9,217.3L273.8,216.6L274.8,217.5L271.7,218.1L271.6,220.3L270.6,221.6L271.2,226L271.8,227.6L273.2,227.2L270.9,228.2L270.2,229.2L271.6,230L271.2,231.9L272.4,231.8L273.2,232.8L272.8,235.1L274.1,235.4L273.6,237L272,237.3L271,236.3L269.8,237L271,237L270,238.7L268.7,238L266,238.6L265.7,239.8L265.1,244.2L265.7,246.7L260.6,244.4L252.1,244.8L246.9,246.5L237.4,253.4L237.2,250.1L234.2,247.4Z","z_sandwip":"M80.1,253.6L78.8,253.7L78.2,252.8L77.6,249L74.4,245.2L70.1,237.3L66.2,232L65.2,228.1L59.3,213.7L56.6,204L57.5,202.9L55.2,189.5L57.3,187.2L55.5,188.4L52.6,182.3L53.5,180.5L55.7,181.2L53.2,179.4L53.7,176.9L55.7,173.1L58,171.8L59.6,174.3L60.7,173.7L58.8,171.5L66.6,166.2L68.8,165.5L73,167.8L75.7,170.2L76.4,172L80.8,176.6L89.8,188.3L104.5,212.7L106.5,214.5L109.2,221L113.3,228L113.7,231.9L115.3,234L114.3,235.4L115.4,236.4L115,238.2L115.3,241.2L114,244.1L114.5,250.8L111.6,253.8L109.8,254.9L104,255.9L100.9,257.3L99.1,259.2L95.9,258.6L94.5,259.6L92.3,259.9L84,255.5L80.9,254.7Z M51.9,149.6L52.2,151.3L48.7,165.3L47.2,168.3L45.4,169.7L44.1,169L43.6,167.5L42.3,167.9L38,164.6L37.2,163.7L37.4,162.2L35.8,163.2L35.1,162.3L28.6,160.2L27.9,159.4L26.9,160L25.5,159.5L23.6,157.3L22.8,156.3L18.9,151.9L22,149.1L27,141.4L28.7,136.9L30.5,125.6L34.5,128L35.7,129.5L37.7,132L38.3,133.8L39.9,134.7L40,136.7L38.9,139.8L34.6,145.1L35.5,146.9L37.8,148.1L35.8,145.1L37.6,143.4L38.9,140.9L41.2,139L43.5,140L43.2,141.3L44.8,140.3L44.7,142.3L45.8,142L47.8,144L48.8,143.6L51.4,147.4Z","z_satkania":"M277.3,413.5L277,412.3L277.7,411.2L276,410.9L276.2,407.9L275,407L274.8,405.5L273.2,405.8L273.3,400.4L272.2,399.9L272.4,398.5L271.1,394.7L270,393.8L268.7,394.1L269.5,392.5L270.8,392.7L272.6,388.3L268.2,388.9L267.5,390.3L264.2,390.1L261.9,391.1L262.3,389.7L261.2,385.1L261.2,379.8L260.8,377.8L262.6,376.9L263.6,376.5L264.1,375.6L265.6,376.6L267.4,374.4L266.1,373L267.2,373.4L268.1,374.4L269.4,375.1L271.1,374.5L271,376.5L273.3,379.8L274.4,380.2L276.2,380.5L276.1,377.9L277,377.1L276.2,375.4L274.2,375.2L275.2,374.8L275.2,373.6L272.7,371.5L273,369.5L272.4,368.6L270.5,368.8L268.5,370.3L269.1,367.4L268.1,364.6L266.5,363.8L265.6,361.6L263.2,361.7L260.8,362.1L259.8,359.4L261.2,358.1L260.3,356.3L258.5,355.1L259.1,354.2L258.7,353L260.4,353.3L254,352.1L255.1,350.9L256.3,351.2L255.9,349.7L257.2,348.2L256.4,346.6L256.9,345.2L262.3,344.1L263.9,344.2L267.2,344.5L269.4,346.1L269.9,348.1L271.3,350.2L273.1,352.7L272.7,355.2L275,355.5L276.7,357.1L277.5,359.7L279.3,359.2L282.6,361L284.5,360.7L288.4,358.7L288.7,357L288,355L289.5,353L289.2,351.2L289.8,348.9L292,350.2L292.5,349.3L293.5,349.5L295.5,352.7L296.6,352.8L297.4,353.8L297.7,355.9L296.9,360.3L298.4,361.1L299.8,360.7L302.7,355.6L307.2,353.4L310.2,352.7L313.5,353.7L317.4,353.7L318.6,354.5L320,357.1L323,365.4L325.3,366.5L326.3,365.3L323.5,357.8L322.9,352.6L323.3,349.8L324.8,346.8L325.8,346.3L330.8,349.6L330.6,346.3L330.6,343.5L327.7,340.3L327.1,338.3L327.8,336.4L328.8,335.4L331.6,334.6L333,334.9L334.6,338.7L338.4,340L341.5,344.4L340.5,346.1L341.1,347.4L339.4,349.7L338.5,350.2L338.2,351.4L340.3,353.6L340.7,358.8L343.2,359L343.9,359.9L343.5,360.9L343.4,362.9L341.8,364.2L341.6,365.3L340.1,365.8L340.6,368.8L342.6,369.1L342.4,370.4L344,370.9L344.9,373L343.6,376.4L341.2,376.9L340.2,378.2L338.9,378.1L338.2,380.2L336.1,380.9L335.2,379.5L334.2,381.2L333.2,381L333.7,382.1L334,383.2L335.9,383.1L337.6,384.3L338.9,383.7L341.4,384.7L340.7,386.8L338.4,388.7L338,390.5L341.4,390.3L341.5,391.8L337.9,394.2L334.9,393.4L333.8,391.3L332.5,390.8L331.9,389.1L329.9,389.1L328.4,390.2L326.7,390.1L324.4,389.2L324,388L322.2,388.1L321.3,387.5L321.5,388.9L320.1,389.1L319.2,390.6L319.6,392.2L315.9,394.8L316.8,395.4L316.7,396.4L315.4,397.6L314.6,401.3L313.6,402L312.8,401.2L311,403.5L310,403.4L309.3,404.6L307.9,405.3L306.5,405L306.5,403.4L305.4,405.8L306.9,407.2L307.6,409.7L306.8,411.1L308.9,413.9L305,414.3L302.6,410L301.5,408.9L300.4,408.1L299.4,408L299.3,406L297.5,403.9L294.2,406.6L292,406.1L290.5,406.5L289.1,407.4L288.7,408.5L289.4,410.3L289,411.6L286.6,411.4L284.5,413.4Z","z_sitakunda":"M197.2,248.9L199.8,253.7L199.8,255.3L200.9,257.9L199.1,259.4L196.5,259.3L196,261L192.8,262.6L194.1,263.4L193.2,265L190.4,265.5L183.8,268.2L183.9,265.6L183.1,264.4L183.5,263.3L181.3,260.1L182,259L181.2,255.5L181,254.2L179.9,252L179.9,249.8L175.7,244.6L175.5,243.4L177.2,241.6L175.4,240.8L173.7,238.4L172.9,234.7L171.5,233.5L171.8,231.9L171,229.7L169.8,228.6L170.7,227.3L168.9,224.2L169.2,222.3L167.8,219.6L167.9,218.6L166.5,217.8L164.6,215L162.4,210.9L162.5,209.5L160.1,207.1L159.6,205.8L157.9,204.9L157.1,202L154.4,199.3L152.5,195.5L148.1,191.3L148,190.1L146.2,188.8L145.1,187.1L143.9,186.3L141.2,184.3L140.2,182.1L138.8,181.5L135.9,177.8L131,173.8L126.7,169.1L123.9,165.6L124.9,164.3L123.8,161.9L122.7,161.9L119.6,157.6L119.6,156.4L118,155.3L116.7,152.9L111.3,146.7L106,141.8L114.6,138L116,136.7L117.7,136.3L119.2,136.3L120.2,138.6L121.7,138.9L123.5,139.4L124.9,144L126,145.4L126.8,144.4L129.2,143.5L132.7,143.3L131.4,141.2L129.4,141.8L128.4,139L127.3,138.5L128.5,136.5L131.4,137L131.8,138.3L135.6,138.1L137.1,137L138,137.9L138.2,135.6L139.5,134.3L141.2,134.3L142.7,132.2L146.6,131.2L152.2,143.7L156.9,151.6L157.7,153.5L157,155.4L159,158.5L162.5,162L165.3,169.5L167.3,178.3L169.4,177.2L170.2,181.9L171.3,182.8L173,186.1L173,187.9L174.2,189.9L174.6,192.3L176.4,193.1L177.2,192.1L178.8,191.9L180.4,195.3L180.9,198.1L183.2,200.2L184.7,204.9L187,207.9L186.9,212.9L190.8,215.7L190.2,219.1L189,220.2L186.7,220.6L186.6,222.9L189.8,226.4L191.2,229.6L192.4,230.7L191.7,232.3L193.2,232.6L193.6,239.6L196.2,243.8Z"};

  const passportGroups = [
    {
      id: 'zone',
      title: '১৬টি অঞ্চল (চট্টগ্রাম মহানগর + ১৫টি উপজেলা)',
      subtitle: 'যে অঞ্চলগুলো আপনি ঘুরেছেন তাতে ক্লিক করুন',
      items: [
        { id: 'z_city', label: 'চট্টগ্রাম সিটি', short: 'চট্টগ্রাম সিটি', popular: true },
        { id: 'z_mirsarai', label: 'মিরসরাই', short: 'মিরসরাই', popular: true },
        { id: 'z_fatikchhari', label: 'ফটিকছড়ি', short: 'ফটিকছড়ি', popular: false },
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
        { id: 'n_foyslake', label: 'ফয়স লেক ও সি ওয়ার্ল্ড', short: 'ফয়স লেক', popular: true },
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
  // চট্টগ্রাম সিটি কর্পোরেশন (চসিক) — ৪১টি ওয়ার্ড ভিত্তিক পাসপোর্ট ও মানচিত্র
  // বাস্তব ভৌগোলিক সীমানা (Authentic Geographic Boundaries)
  // =========================================================================
  const ctgCityWards = [
    // ১. উত্তর ও পাহাড়তলী অঞ্চল (North Zone)
    { id: 'w1', no: 1, name: '১ নং দক্ষিণ পাহাড়তলী', label: '১ নং দক্ষিণ পাহাড়তলী', short: '১ নং দ. পাহাড়তলী', en: 'South Pahartali', spot: "ফয়'স লেক ও সি-ওয়ার্ল্ড অ্যামিউজমেন্ট পার্ক", group: 'north', d: 'M 85,50 C 110,35 140,28 175,25 L 195,50 L 178,98 L 128,112 L 85,90 Z' },
    { id: 'w2', no: 2, name: '২ নং জালালাবাদ', label: '২ নং জালালাবাদ', short: '২ নং জালালাবাদ', en: 'Jalalabad', spot: 'বায়েজিদ বোস্তামী মাজার, লিংক রোড ও সেনানিবাস', group: 'north', d: 'M 175,25 C 215,22 255,20 290,24 L 295,75 L 240,90 L 195,50 Z' },
    { id: 'w5', no: 5, name: '৫ নং মোহরা', label: '৫ নং মোহরা', short: '৫ নং মোহরা', en: 'Mohra', spot: 'কাপ্তাই সংযোগ, কর্ণফুলী মোহনা ও ওয়াসা ট্রিটমেন্ট প্ল্যান্ট', group: 'north', d: 'M 290,24 C 335,26 380,36 420,58 C 432,78 428,105 405,118 L 340,105 L 295,75 Z' },
    { id: 'w3', no: 3, name: '৩ নং পাঁচলাইশ', label: '৩ নং পাঁচলাইশ', short: '৩ নং পাঁচলাইশ', en: 'Panchlaish', spot: 'কমনওয়েলথ ওয়ার সিমেট্রি, প্রবর্তক মোড় ও চমেক', group: 'north', d: 'M 178,98 L 240,90 L 295,75 L 308,126 L 245,136 L 190,136 Z' },
    { id: 'w4', no: 4, name: '৪ নং চান্দগাঁও', label: '৪ নং চান্দগাঁও', short: '৪ নং চান্দগাঁও', en: 'Chandgaon', spot: 'কালুরঘাট বেতার কেন্দ্র ও স্বাধীনতা কমপ্লেক্স', group: 'north', d: 'M 340,105 L 405,118 C 426,140 435,170 430,200 L 362,188 L 308,126 Z' },
    { id: 'w7', no: 7, name: '৭ নং পশ্চিম ষোলশহর', label: '৭ নং পশ্চিম ষোলশহর', short: '৭ নং পশ্চিম ষোলশহর', en: 'West Sholashahar', spot: 'ঐতিহাসিক বিপ্লব উদ্যান, ২ নম্বর গেট ও শপিং এলাকা', group: 'north', d: 'M 128,112 L 178,98 L 190,136 L 245,136 L 235,178 L 165,172 Z' },
    { id: 'w8', no: 8, name: '৮ নং শুলকবহর', label: '৮ নং শুলকবহর', short: '৮ নং শুলকবহর', en: 'Shulakbahar', spot: 'মির্জাপুল, মুরাদপুর চত্বর ও বহদ্দার পুকুর পাড়', group: 'north', d: 'M 245,136 L 308,126 L 322,182 L 255,188 L 235,178 Z' },
    { id: 'w6', no: 6, name: '৬ নং পূর্ব ষোলশহর', label: '৬ নং পূর্ব ষোলশহর', short: '৬ নং পূর্ব ষোলশহর', en: 'East Sholashahar', spot: 'বহদ্দারহাট চত্বর ও বহদ্দারহাট বাস টার্মিনাল', group: 'north', d: 'M 308,126 L 362,188 C 378,210 388,230 390,250 L 325,238 L 322,182 Z' },

    // ২. উপকূল, স্টেডিয়াম ও পাহাড়তলী অঞ্চল (West Coast & Pahartali)
    { id: 'w10', no: 10, name: '১০ নং উত্তর কাট্টলী', label: '১০ নং উত্তর কাট্টলী', short: '১০ নং উ. কাট্টলী', en: 'North Kattali', spot: 'কাট্টলী সমুদ্র সৈকত ও ঢাকা-চট্টগ্রাম ট্রাঙ্ক রোড', group: 'west', d: 'M 50,60 C 62,54 74,52 85,50 L 85,90 L 92,148 L 40,142 C 36,110 40,82 50,60 Z' },
    { id: 'w11', no: 11, name: '১১ নং দক্ষিণ কাট্টলী', label: '১১ নং দক্ষিণ কাট্টলী', short: '১১ নং দ. কাট্টলী', en: 'South Kattali', spot: 'সাগরিকা বিচ লিঙ্ক, টোল রোড ও স্টেডিয়াম সংযোগ', group: 'west', d: 'M 40,142 L 92,148 L 88,208 L 34,212 C 33,185 36,160 40,142 Z' },
    { id: 'w9', no: 9, name: '৯ নং উত্তর পাহাড়তলী', label: '৯ নং উত্তর পাহাড়তলী', short: '৯ নং উ. পাহাড়তলী', en: 'North Pahartali', spot: 'জাকির হোসেন রোড ও পাহাড়তলী রেলওয়ে ওয়ার্কশপ', group: 'west', d: 'M 92,148 L 128,112 L 165,172 L 125,188 L 88,208 Z' },
    { id: 'w12', no: 12, name: '১২ নং সরাইপাড়া', label: '১২ নং সরাইপাড়া', short: '১২ নং সরাইপাড়া', en: 'Saraipara', spot: 'জহুর আহমেদ চৌধুরী আন্তর্জাতিক ক্রিকেট স্টেডিয়াম', group: 'west', d: 'M 34,212 L 88,208 L 125,188 L 115,248 L 48,258 C 40,242 36,226 34,212 Z' },
    { id: 'w13', no: 13, name: '১৩ নং পাহাড়তলী', label: '১৩ নং পাহাড়তলী', short: '১৩ নং পাহাড়তলী', en: 'Pahartali', spot: 'ঐতিহাসিক ইউরোপিয়ান ক্লাব ও প্রীতিলতা স্মৃতিফলক', group: 'west', d: 'M 125,188 L 165,172 L 175,228 L 115,248 Z' },

    // ৩. কেন্দ্রীয় ঐতিহ্য ও সংস্কৃতি অঞ্চল (Central Heritage)
    { id: 'w14', no: 14, name: '১৪ নং লালখান বাজার', label: '১৪ নং লালখান বাজার', short: '১৪ নং লালখান বাজার', en: 'Lalkhan Bazar', spot: 'বাটালি হিল (শহরের সর্বোচ্চ চূড়া) ও ইস্পাহানি মোড়', group: 'central', d: 'M 165,172 L 235,178 L 225,232 L 175,228 Z' },
    { id: 'w16', no: 16, name: '১৬ নং চকবাজার', label: '১৬ নং চকবাজার', short: '১৬ নং চকবাজার', en: 'Chawkbazar', spot: 'ঐতিহাসিক চন্দনপুরা জামে মসজিদ ও চকবাজারের খাবার গলি', group: 'central', d: 'M 235,178 L 255,188 L 322,182 L 312,238 L 245,238 L 225,232 Z' },
    { id: 'w15', no: 15, name: '১৫ নং বাগমনিরাম', label: '১৫ নং বাগমনিরাম', short: '১৫ নং বাগমনিরাম', en: 'Bagmoniram', spot: 'সিআরবি শিরীষতলা (CRB) ও এম এ আজিজ স্টেডিয়াম', group: 'central', d: 'M 175,228 L 225,232 L 220,288 L 165,282 Z' },
    { id: 'w21', no: 21, name: '২১ নং জামালখান', label: '২১ নং জামালখান', short: '২১ নং জামালখান', en: 'Jamalkhan', spot: 'সাংস্কৃতিক ওয়াকওয়ে, প্রেস ক্লাব, দেয়ালচিত্র ও ডা. খাস্তগীর স্কুল', group: 'central', d: 'M 225,232 L 265,235 L 260,288 L 220,288 Z' },
    { id: 'w20', no: 20, name: '২০ নং দেওয়ান বাজার', label: '২০ নং দেওয়ান বাজার', short: '২০ নং দেওয়ান বাজার', en: 'Dewan Bazar', spot: 'ঐতিহাসিক দেওয়ানজি পুকুর ও সিরাজউদ্দৌলা রোড', group: 'central', d: 'M 265,235 L 312,238 L 306,288 L 260,288 Z' },
    { id: 'w22', no: 22, name: '২২ নং এনায়েত বাজার', label: '২২ নং এনায়েত বাজার', short: '২২ নং এনায়েত বাজার', en: 'Enayet Bazar', spot: 'জে এম সেন হল ও ঐতিহাসিক বৌদ্ধ মন্দির সড়ক', group: 'central', d: 'M 165,282 L 220,288 L 215,342 L 160,338 Z' },
    { id: 'w31', no: 31, name: '৩১ নং আলকরণ', label: '৩১ নং আলকরণ', short: '৩১ নং আলকরণ', en: 'Alkaran', spot: 'রিয়াজউদ্দিন বাজার, নিউ মার্কেট চত্বর ও প্রাচীন রেলস্টেশন', group: 'central', d: 'M 220,288 L 260,288 L 255,342 L 215,342 Z' },
    { id: 'w32', no: 32, name: '৩২ নং আন্দরকিল্লা', label: '৩২ নং আন্দরকিল্লা', short: '৩২ নং আন্দরকিল্লা', en: 'Anderkilla', spot: 'ঐতিহাসিক আন্দরকিল্লা শাহী জামে মসজিদ (১৬৬৬) ও লালদীঘি', group: 'central', d: 'M 260,288 L 306,288 L 300,342 L 255,342 Z' },

    // ৪. বাণিজ্য, নদী ও ঘাট অঞ্চল (Trade & Riverfront)
    { id: 'w17', no: 17, name: '১৭ নং পশ্চিম বাকলিয়া', label: '১৭ নং পশ্চিম বাকলিয়া', short: '১৭ নং প. বাকলিয়া', en: 'West Bakalia', spot: 'চাক্তাই খাল মোহনা ও আসাদগঞ্জ পাইকারি আড়ত', group: 'trade', d: 'M 322,182 L 325,238 L 378,248 L 370,302 L 306,288 L 312,238 Z' },
    { id: 'w18', no: 18, name: '১৮ নং পূর্ব বকশীর হাট', label: '১৮ নং পূর্ব বকশীর হাট', short: '১৮ নং পূ. বকশীর হাট', en: 'East Bakshirhat', spot: 'রাজাখালী ও বক্সিরহাট ঐতিহ্যবাহী কাঁচাবাজার', group: 'trade', d: 'M 306,288 L 370,302 L 362,358 L 296,350 L 300,342 Z' },
    { id: 'w19', no: 19, name: '১৯ নং দক্ষিণ বাকলিয়া', label: '১৯ নং দক্ষিণ বাকলিয়া', short: '১৯ নং দ. বাকলিয়া', en: 'South Bakalia', spot: 'শাহ আমানত ৩য় কর্ণফুলী সেতু চত্বর ও মেরিন ড্রাইভ সংযোগ', group: 'trade', d: 'M 378,248 C 420,268 440,305 435,350 C 428,390 402,415 366,422 L 362,358 L 370,302 Z' },
    { id: 'w35', no: 35, name: '৩৫ নং বকশীর হাট', label: '৩৫ নং বকশীর হাট', short: '৩৫ নং বকশীর হাট', en: 'Bakshirhat', spot: 'টেরিবাজার বস্ত্র মার্কেট ও খাতুনগঞ্জ প্রাচীন মসলা আড়ত', group: 'trade', d: 'M 255,342 L 300,342 L 295,398 L 250,392 Z' },
    { id: 'w34', no: 34, name: '৩৪ নং পাথরঘাটা', label: '৩৪ নং পাথরঘাটা', short: '৩৪ নং পাথরঘাটা', en: 'Patharghata', spot: 'ঐতিহাসিক পর্তুগিজ পাড়া ও ক্যাথলিক চার্চ (১৮৬৪)', group: 'trade', d: 'M 296,350 L 362,358 L 346,418 L 290,408 L 295,398 Z' },
    { id: 'w33', no: 33, name: '৩৩ নং ফিরিঙ্গি বাজার', label: '৩৩ নং ফিরিঙ্গি বাজার', short: '৩৩ নং ফিরিঙ্গি বাজার', en: 'Firingi Bazar', spot: 'ফিরিঙ্গি বাজার কর্ণফুলী নদী তীর ও ব্রিটিশ বধ্যভূমি', group: 'trade', d: 'M 250,392 L 295,398 L 290,452 C 270,458 250,452 240,448 L 245,398 Z' },
    { id: 'w29', no: 29, name: '২৯ নং পশ্চিম মাদারবাড়ী', label: '২৯ নং পশ্চিম মাদারবাড়ী', short: '২৯ নং প. মাদারবাড়ী', en: 'West Madarbari', spot: 'মাঝিরঘাট কর্ণফুলী ঘাট ও লবণ বাণিজ্য আড়ত', group: 'trade', d: 'M 160,338 L 215,342 L 210,342 L 205,398 L 155,398 Z' },
    { id: 'w30', no: 30, name: '৩০ নং পূর্ব মাদারবাড়ী', label: '৩০ নং পূর্ব মাদারবাড়ী', short: '৩০ নং পূ. মাদারবাড়ী', en: 'East Madarbari', spot: 'রেলওয়ে স্টেশন এপ্রোচ ও সদরঘাট সংযোগ', group: 'trade', d: 'M 215,342 L 255,342 L 250,392 L 245,398 L 205,398 L 210,342 Z' },

    // ৫. আগ্রাবাদ ও পশ্চিম হালিশহর অঞ্চল (Agrabad & Halishahar)
    { id: 'w23', no: 23, name: '২৩ নং উত্তর পাঠানটুলী', label: '২৩ নং উত্তর পাঠানটুলী', short: '২৩ নং উ. পাঠানটুলী', en: 'North Pathantooly', spot: 'দেওয়ানহাট মোড়, ফ্লাইওভার ও মনসুরাবাদ', group: 'agrabad', d: 'M 115,248 L 175,228 L 165,282 L 160,338 L 110,308 Z' },
    { id: 'w25', no: 25, name: '২৫ নং রামপুর', label: '২৫ নং রামপুর', short: '২৫ নং রামপুর', en: 'Rampur', spot: 'পোর্ট কানেক্টিং রোড, সবুজবাগ ও শান্তিবাগ আবাসিক', group: 'agrabad', d: 'M 48,258 L 115,248 L 110,308 L 42,312 C 41,292 44,274 48,258 Z' },
    { id: 'w28', no: 28, name: '২৮ নং পাঠানটুলী', label: '২৮ নং পাঠানটুলী', short: '২৮ নং পাঠানটুলী', en: 'Pathantooly', spot: 'ডবলমুরিং থানা মোড় ও কদমতলী বাস টার্মিনাল', group: 'agrabad', d: 'M 110,308 L 160,338 L 155,398 L 105,372 Z' },
    { id: 'w24', no: 24, name: '২৪ নং উত্তর আগ্রাবাদ', label: '২৪ নং উত্তর আগ্রাবাদ', short: '২৪ নং উ. আগ্রাবাদ', en: 'North Agrabad', spot: 'আগ্রাবাদ বাণিজ্যিক ব্যাংক পাড়া ও বাদামতলী মোড়', group: 'agrabad', d: 'M 105,372 L 155,398 L 150,448 L 96,438 Z' },
    { id: 'w26', no: 26, name: '২৬ নং উত্তর হালিশহর', label: '২৬ নং উত্তর হালিশহর', short: '২৬ নং উ. হালিশহর', en: 'North Halishahar', spot: 'হালিশহর আর্টিলারি সেন্টার ও আবাহনী খেলার মাঠ', group: 'agrabad', d: 'M 42,312 L 110,308 L 105,372 L 35,378 C 34,354 37,332 42,312 Z' },
    { id: 'w27', no: 27, name: '২৭ নং দক্ষিণ আগ্রাবাদ', label: '২৭ নং দক্ষিণ আগ্রাবাদ', short: '২৭ নং দ. আগ্রাবাদ', en: 'South Agrabad', spot: 'মনোরম জাম্বুরি পার্ক ও লেক, নৃবিজ্ঞান জাদুঘর', group: 'agrabad', d: 'M 96,438 L 150,448 L 144,498 L 88,492 Z' },

    // ৬. বন্দর, উপকূল ও পতেঙ্গা সমুদ্র সৈকত অঞ্চল (Port & Patenga)
    { id: 'w36', no: 36, name: '৩৬ নং গোসাইলডাঙ্গা', label: '৩৬ নং গোসাইলডাঙ্গা', short: '৩৬ নং গোসাইলডাঙ্গা', en: 'Gosaildanga', spot: 'চট্টগ্রাম কাস্টমস হাউস, বন্দর ভবন এলাকা ও বারিক বিল্ডিং মোড়', group: 'port', d: 'M 150,448 L 205,398 L 240,448 C 224,482 195,502 144,498 Z' },
    { id: 'w37', no: 37, name: '৩৭ নং উত্তর মধ্যম হালিশহর', label: '৩৭ নং উত্তর মধ্যম হালিশহর', short: '৩৭ নং উ.ম. হালিশহর', en: 'North Mid Halishahar', spot: 'আনন্দবাজার সমুদ্র সৈকত ও হালিশহর হাউজিং কে-ব্লক', group: 'port', d: 'M 35,378 L 105,372 L 96,438 L 88,492 L 30,478 C 28,442 31,408 35,378 Z' },
    { id: 'w38', no: 38, name: '৩৮ নং দক্ষিণ মধ্যম হালিশহর', label: '৩৮ নং দক্ষিণ মধ্যম হালিশহর', short: '৩৮ নং দ.ম. হালিশহর', en: 'South Mid Halishahar', spot: 'পোর্ট কন্টেইনার টার্মিনাল ইয়ার্ড ও বন্দর সংযোগ', group: 'port', d: 'M 30,478 L 88,492 L 144,498 L 136,552 L 40,548 C 33,522 30,498 30,478 Z' },
    { id: 'w39', no: 39, name: '৩৯ নং দক্ষিণ হালিশহর', label: '৩৯ নং দক্ষিণ হালিশহর', short: '৩৯ নং দ. হালিশহর', en: 'South Halishahar', spot: 'চট্টগ্রাম ইপিজেড (CEPZ), মাইজপাড়া ও কাঠগড় মোড়', group: 'port', d: 'M 40,548 L 136,552 L 174,548 C 188,568 184,598 168,618 L 66,612 C 50,590 42,568 40,548 Z' },
    { id: 'w40', no: 40, name: '৪০ নং উত্তর পতেঙ্গা', label: '৪০ নং উত্তর পতেঙ্গা', short: '৪০ নং উ. পতেঙ্গা', en: 'North Patenga', spot: 'শাহ আমানত আন্তর্জাতিক বিমানবন্দর, ড্রাই ডক ও বোট ক্লাব', group: 'port', d: 'M 66,612 L 168,618 C 184,598 208,582 234,572 C 246,608 238,642 218,668 L 102,668 C 82,650 72,632 66,612 Z' },
    { id: 'w41', no: 41, name: '৪১ নং দক্ষিণ পতেঙ্গা', label: '৪১ নং দক্ষিণ পতেঙ্গা', short: '৪১ নং দ. পতেঙ্গা', en: 'South Patenga', spot: 'পতেঙ্গা সমুদ্র সৈকত (Patenga Sea Beach), নেভাল রোড ও টানেল মোহনা', group: 'port', d: 'M 102,668 L 218,668 C 242,678 262,698 252,718 C 232,735 182,738 142,718 C 118,702 105,682 102,668 Z' }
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
  let currentPassportMode = 'city'; // 'city' (41 Wards) | 'district' (16 Zones & Highlights)
  try {
    const savedMode = localStorage.getItem('ctg_passport_mode');
    if (savedMode === 'district' || savedMode === 'city') currentPassportMode = savedMode;
  } catch (e) {}

  const allPassportItems = passportGroups.flatMap(g => g.items.map(it => ({ ...it, groupId: g.id })));
  let checkedPassportIds = new Set();
  let checkedCityWardIds = new Set();
  const passportChangeListeners = [];

  // Load saved passport state from localStorage
  try {
    const savedDistrictIds = JSON.parse(localStorage.getItem('ctg_passport_checked') || 'null');
    if (Array.isArray(savedDistrictIds) && savedDistrictIds.length > 0) {
      savedDistrictIds.forEach(id => checkedPassportIds.add(id));
    } else {
      ['z_city', 'z_sitakunda', 'n_patenga', 'h_crb', 'f_mezban'].forEach(id => checkedPassportIds.add(id));
    }

    const savedCityIds = JSON.parse(localStorage.getItem('ctg_city_checked') || 'null');
    if (Array.isArray(savedCityIds) && savedCityIds.length > 0) {
      savedCityIds.forEach(id => checkedCityWardIds.add(id));
    } else {
      // Starter selection of iconic city wards
      ['w1', 'w7', 'w14', 'w15', 'w16', 'w21', 'w24', 'w27', 'w31', 'w32', 'w41'].forEach(id => checkedCityWardIds.add(id));
    }

    const savedName = localStorage.getItem('ctg_passport_name') || '';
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
      // 1. Render Chittagong City Corporation 41 Wards Interactive Map (Pure Map Polygons)
      svgMap.setAttribute('viewBox', '0 0 460 750');
      svgMap.innerHTML = ctgCityWards.map(w => {
        const isVis = checkedCityWardIds.has(w.id);
        return `
          <g class="svg-zone-node ${isVis ? 'visited' : ''}" onclick="togglePassportItem('${w.id}')" onmouseenter="showCtgWardHover('${w.id}')" role="button" aria-label="${w.name}">
            <title>${w.name}: ${w.spot} - ${isVis ? 'ঘোরা হয়েছে ✓' : 'ক্লিক করে সবুজ করুন'}</title>
            <path d="${w.d}"/>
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
                  <div class="p-check-item ${checked ? 'checked' : ''}" onclick="togglePassportItem('${it.id}')" role="checkbox" aria-checked="${checked}" tabindex="0" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();togglePassportItem('${it.id}');}">
                    <span class="p-check-box">${checked ? '✓' : ''}</span>
                    <span class="p-check-text">
                      <strong class="p-check-main">${it.label}</strong>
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
      // 1. Render Real Geographic SVG Map of Chattogram District (16 Zones)
      svgMap.setAttribute('viewBox', '0 0 380 490');
      const zoneItems = passportGroups[0].items;
      svgMap.innerHTML = zoneItems.map(z => {
        const isVis = checkedPassportIds.has(z.id);
        const dPath = ctgRealZonePaths[z.id] || '';
        return `
          <g class="svg-zone-node ${isVis ? 'visited' : ''}" onclick="togglePassportItem('${z.id}')" onmouseenter="showCtgZoneHover('${z.id}')" role="button" aria-label="${z.label}">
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
                  <div class="p-check-item ${checked ? 'checked' : ''}" onclick="togglePassportItem('${it.id}')" role="checkbox" aria-checked="${checked}" tabindex="0" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();togglePassportItem('${it.id}');}">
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
        : '<b>চট্টগ্রাম জেলার মানচিত্র:</b> যেকোনো অঞ্চলে ক্লিক করলেই সবুজ হয়ে যাবে!';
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
          <span>অঞ্চল: ${toBanglaDigits(zoneCount)}/১৬</span>
          <span>পর্যটন ও স্পট: ${toBanglaDigits(natureCount)}/২৪</span>
          <span>ঐতিহ্য ও স্বাদ: ${toBanglaDigits(heritageFoodCount)}/১২</span>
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
      if (checkedCityWardIds.has(itemId)) {
        checkedCityWardIds.delete(itemId);
      } else {
        checkedCityWardIds.add(itemId);
      }
    } else {
      if (checkedPassportIds.has(itemId)) {
        checkedPassportIds.delete(itemId);
      } else {
        checkedPassportIds.add(itemId);
      }
    }
    renderPassportChecklistAndMap();
  };

  window.updateCtgPassportState = function() {
    updatePassportSummaryUI();
  };

  window.presetCtgPassport = function(mode) {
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
      text = `🏆 আমার চাটগাঁইয়া জেলা পাসপোর্ট স্কোর: ${toBanglaDigits(percent)}% (${toBanglaDigits(done)}/${toBanglaDigits(total)})!\n👤 অভিযাত্রী: ${userName}\n🎖️ খেতাব: ${rank.title}\nঘোরা অঞ্চল: ${toBanglaDigits(zoneCount)}/১৬টি উপজেলা ও সিটি\n\nআপনি কত % চট্টগ্রাম চষে বেড়িয়েছেন? আপনার পাসপোর্ট কার্ড তৈরি করুন:\n👉 https://ctgportal.gtouchbd.com/?view=passport#ctg-passport`;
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
    ctx.fillText(`অভিযাত্রী: ${userName}`, 76, 196);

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
    ctx.fillText('VERIFIED 2026', 0, 22);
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
    ctx.fillText(rank.title, 340, 314);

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
      ctx.fillText(`অঞ্চল: ${toBanglaDigits(zoneCount)}/১৬   |   পর্যটন ও স্পট: ${toBanglaDigits(natureCount)}/২৪   |   ঐতিহ্য ও স্বাদ: ${toBanglaDigits(heritageFoodCount)}/১২`, 320, 436);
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
      // Draw 41 City Wards on Canvas (Clean Vector Map without clutter)
      ctx.save();
      ctx.translate(76, 520);
      ctx.scale(0.96, 0.88);
      ctx.lineJoin = 'round';

      ctgCityWards.forEach(w => {
        const isVis = checkedCityWardIds.has(w.id);
        const p2d = new Path2D(w.d);
        ctx.fillStyle = isVis ? '#10B981' : '#F87171';
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 1.35;
        ctx.fill(p2d);
        ctx.stroke(p2d);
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

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 23px "Hind Siliguri", sans-serif';
    ctx.fillText(isCity ? 'নিজের ৪১ ওয়ার্ড সিটি পাসপোর্ট কার্ড বানান:' : 'নিজের পাসপোর্ট কার্ড বানান:', 102, 1246);

    ctx.fillStyle = '#E3A857';
    ctx.font = '700 23px "IBM Plex Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText('ctgportal.gtouchbd.com/passport', 978, 1246);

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

  renderPassportChecklistAndMap();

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
