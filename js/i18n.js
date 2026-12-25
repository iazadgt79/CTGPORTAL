/**
 * Chattogram Portal — Multilingual Translation Dictionary (i18n.js)
 * Supports Bangla (bn) and English (en) dynamic UI translations.
 */

const translations = {
  bn: {
    brand_sub: "Chattogram Portal",
    nav_group_travel: "ভ্রমণ",
    nav_group_heritage: "ঐতিহ্য ও সংস্কৃতি",
    nav_group_services: "নাগরিক সেবা",
    nav_group_health: "স্বাস্থ্য",
    nav_group_business: "ব্যবসা",
    nav_group_guides: "গাইড",
    nav_passport: "চট্টগ্রাম পাসপোর্ট",
    nav_route: "রুট ও ভাড়া",
    nav_about: "আমাদের সম্পর্কে",
    nav_itihash: "ইতিহাস",
    nav_oitihasik: "ঐতিহাসিক স্থান",
    nav_dhormio: "ধর্মীয় স্থান",
    nav_bhromon: "পর্যটন",
    nav_map: "🗺️ মানচিত্র",
    nav_shiksha: "শিক্ষা",
    nav_babsha: "ব্যবসায়িক এলাকা",
    nav_shilpo: "শিল্প ও অর্থনীতি",
    nav_khabar: "খাবার",
    nav_shopping: "শপিং",
    nav_hospital: "হাসপাতাল",
    nav_blood: "🩸 ব্লাড ব্যাংক",
    nav_sarkari: "সরকারি অফিস",
    nav_jatayat: "যাতায়াত",
    nav_hotel: "হোটেল ও রিসোর্ট",
    nav_upazila: "দর্শনীয় উপজেলা",
    nav_songskriti: "সংস্কৃতি",
    nav_manisha: "বিখ্যাত ব্যক্তিত্ব",
    nav_directory: "ব্যবসা ডিরেক্টরি",
    nav_event: "ইভেন্ট",
    nav_blog: "ব্লগ",
    nav_roadmap: "আসছে সামনে",
    emergency_btn: "🚨 জরুরি হটলাইন",
    search_btn: "🔍 খুঁজুন",
    lang_btn: "🌐 EN",
    theme_dark: "☾ ডার্ক মোড",
    theme_light: "☀ লাইট মোড",
    hero_eyebrow: "পোর্তো গ্রান্দে দে বেঙ্গালা · প্রাচ্যের প্রাচীনতম বন্দরনগরী",
    hero_title: "চট্টগ্রাম পোর্টাল: বন্দরনগরীর ভ্রমণ গাইড ও জরুরি নাগরিক তথ্যকোষ",
    hero_desc: "কর্ণফুলীর তীরে, সাত পাহাড়ের কোলে গড়ে ওঠা এক বন্দরনগরী। পর্যটন, ইতিহাস, শিক্ষা, ব্যবসা, স্বাস্থ্যসেবা থেকে জরুরি যোগাযোগ — চট্টগ্রামের সবকিছু এক জায়গায়।",
    hero_search_placeholder: "যেকোনো স্থান, হাসপাতাল, জরুরি সেবা বা খাবার খুঁজুন... (যেমন: পতেঙ্গা, চমেক, ৯৯৯, মেজবান, সিআরবি)",
    hero_search_btn: "সার্চ",
    quick_search_label: "দ্রুত খুঁজুন:",
    stat_dept: "তথ্য বিভাগ, একটি পোর্টালে",
    stat_places: "স্থান, সেবা ও প্রতিষ্ঠান তালিকাভুক্ত",
    stat_dial: "জরুরি ওয়ান-ট্যাপ ডায়াল সেবা",
    stat_port: "সমুদ্রবন্দর — দেশের বাণিজ্যের প্রাণ",
    emergency_chip: "🚨 জরুরি হটলাইন",
    emergency_title: "জরুরি সেবা ও হটলাইন",
    emergency_desc: "যেকোনো সংকট বা জরুরি প্রয়োজনে দ্রুত সংযোগের জন্য ওয়ান-ট্যাপ ডায়াল করুন অথবা নম্বর কপি করে নিন।",
    map_stamp: "মানচিত্র · ডিজিটাল নেভিগেশন",
    map_title: "চট্টগ্রাম ডিজিটাল মানচিত্র",
    map_desc: "ওপেন-সোর্স ইন্টারেক্টিভ ম্যাপে বন্দরনগরীর শীর্ষ পর্যটন স্থান, হাসপাতাল, ঐতিহ্য ও জরুরি সেবা লোকেশন অনুসন্ধান করুন।",
    transport_title: "যাতায়াত ও গণপরিবহন গাইড",
    transport_desc: "আকাশ, রেল, দূরপাল্লা ও নগর অভ্যন্তরে সিটি বাস — চট্টগ্রামের সম্পূর্ণ যাতায়াত রুট ও ভাড়া নির্দেশিকা।",
    blood_title: "🩸 ব্লাড ব্যাংক ও রক্তের গ্রুপ ডিরেক্টরি",
    blood_desc: "রক্তের গ্রুপ অনুযায়ী চট্টগ্রামের শীর্ষ স্বেচ্ছাসেবী সংস্থা ও ব্লাড ব্যাংক অনুসন্ধান করুন।",
    sec_route_title: "কীভাবে যাবো ও ভাড়া কত? — রুট ও জলাবদ্ধতা রাডার",
    sec_passport_title: "আপনি কত শতাংশ (%) চট্টগ্রাম চষে বেড়িয়েছেন?",
    sec_quiz_title: "আপনি কতটা চাটগাঁইয়া?",
    sec_history_title: "ইতিহাস ও ঐতিহ্য",
    sec_heritage_title: "ঐতিহাসিক স্থান ও স্থাপত্য",
    sec_spiritual_title: "ধর্মীয় ও আধ্যাত্মিক স্থান",
    sec_tourism_title: "পর্যটন ও দর্শনীয় স্থান",
    sec_education_title: "শিক্ষা প্রতিষ্ঠান",
    sec_commerce_title: "ব্যবসায়িক এলাকা",
    sec_industry_title: "শিল্প ও অর্থনীতি",
    sec_food_title: "চট্টগ্রামের খাবার ও রেস্টুরেন্ট",
    sec_shopping_title: "শপিং মল ও ঐতিহ্যবাহী বাজার",
    sec_hospital_title: "হাসপাতাল ও চিকিৎসাকেন্দ্র",
    sec_govt_title: "সরকারি দপ্তর ও নাগরিক সেবা",
    sec_hotel_title: "হোটেল, রিসোর্ট ও আবাসন নির্দেশিকা",
    sec_upazila_title: "চট্টগ্রামের ১৫টি উপজেলা ও ভ্রমণ গাইড",
    sec_culture_title: "সংস্কৃতি ও লোকজ ঐতিহ্য",
    sec_icons_title: "চট্টগ্রামের বরেণ্য ব্যক্তিত্ব ও মনীষী",
    sec_directory_title: "স্থানীয় ব্যবসা ও সেবা ডিরেক্টরি",
    sec_event_title: "বাৎসরিক ইভেন্ট ও উৎসব",
    sec_blog_title: "ভ্রমণ ও জীবনযাত্রা ব্লগ",
    sec_roadmap_title: "আসছে সামনে (Future Roadmap)",
    feedback_label: "✎ তথ্য সংশোধন বা ফিডব্যাক",
    btn_call: "📞 কল করুন",
    btn_copy: "📋 কপি"
  },
  en: {
    brand_sub: "Commercial Capital of Bangladesh",
    nav_group_travel: "Travel",
    nav_group_heritage: "Heritage & Culture",
    nav_group_services: "Citizen Services",
    nav_group_health: "Health",
    nav_group_business: "Business",
    nav_group_guides: "Guides",
    nav_passport: "CTG Passport",
    nav_route: "Routes & Fares",
    nav_about: "About Us",
    nav_itihash: "History",
    nav_oitihasik: "Heritage",
    nav_dhormio: "Spiritual",
    nav_bhromon: "Tourism",
    nav_map: "🗺️ City Map",
    nav_shiksha: "Education",
    nav_babsha: "Commerce",
    nav_shilpo: "Industry",
    nav_khabar: "Cuisine",
    nav_shopping: "Shopping",
    nav_hospital: "Hospitals",
    nav_blood: "🩸 Blood Banks",
    nav_sarkari: "Govt Offices",
    nav_jatayat: "Transport",
    nav_hotel: "Hotels",
    nav_upazila: "Upazilas",
    nav_songskriti: "Culture",
    nav_manisha: "Icons",
    nav_directory: "Directory",
    nav_event: "Events",
    nav_blog: "Blog",
    nav_roadmap: "Roadmap",
    emergency_btn: "🚨 Emergency",
    search_btn: "🔍 Search",
    lang_btn: "🌐 বাংলা",
    theme_dark: "☾ Dark Mode",
    theme_light: "☀ Light Mode",
    hero_eyebrow: "Porto Grande de Bengala · The Ancient Gateway of the East",
    hero_title: "Chattogram Portal: Premier Travel Guide & Civic Directory",
    hero_desc: "The historic port city nestled along the Karnaphuli river and rolling hills. Your all-in-one guide to tourism, heritage, commerce, education, healthcare, and emergency contacts.",
    hero_search_placeholder: "Search any place, hospital, emergency hotline or food... (e.g. Patenga, CMCH, 999, CRB)",
    hero_search_btn: "Search",
    quick_search_label: "Quick Search:",
    stat_dept: "Information Categories",
    stat_places: "Places & Verified Services",
    stat_dial: "Emergency One-Tap Dial",
    stat_port: "Seaport — Economic Lifeline",
    emergency_chip: "🚨 Emergency Hotlines",
    emergency_title: "Emergency Services & Hotlines",
    emergency_desc: "Instant one-tap direct dial and helpline clipboard copy for rapid emergency assistance.",
    map_stamp: "MAP · DIGITAL NAVIGATION",
    map_title: "Chattogram Interactive Map",
    map_desc: "Explore top tourist spots, hospitals, heritage landmarks, and transport hubs on an interactive map.",
    transport_title: "Public Transport & Travel Guide",
    transport_desc: "City bus routes, intercity trains, airport express, and tunnel connectivity with fare guides.",
    blood_title: "🩸 Blood Banks & Donor Directory",
    blood_desc: "Search blood bank inventories and verified donor organizations by blood group in Chattogram.",
    sec_route_title: "How to Go & What It Costs — Route & Waterlogging Radar",
    sec_passport_title: "How Much of Chattogram Have You Explored?",
    sec_quiz_title: "How Chatgaiya Are You?",
    sec_history_title: "History & Heritage",
    sec_heritage_title: "Historic Places & Architecture",
    sec_spiritual_title: "Religious & Spiritual Places",
    sec_tourism_title: "Tourist Attractions",
    sec_education_title: "Educational Institutions",
    sec_commerce_title: "Business Districts",
    sec_industry_title: "Industry & Economy",
    sec_food_title: "Chattogram Food & Restaurants",
    sec_shopping_title: "Shopping Malls & Traditional Markets",
    sec_hospital_title: "Hospitals & Healthcare",
    sec_govt_title: "Government Offices & Citizen Services",
    sec_hotel_title: "Hotels, Resorts & Accommodation Guide",
    sec_upazila_title: "15 Upazilas of Chattogram — Travel Guide",
    sec_culture_title: "Culture & Folk Heritage",
    sec_icons_title: "Notable People of Chattogram",
    sec_directory_title: "Local Business & Service Directory",
    sec_event_title: "Annual Events & Festivals",
    sec_blog_title: "Travel & Lifestyle Blog",
    sec_roadmap_title: "Coming Soon (Future Roadmap)",
    feedback_label: "✎ Report Error / Feedback",
    btn_call: "📞 Call Now",
    btn_copy: "📋 Copy"
  }
};

let currentLang = 'bn';

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('ctg_lang', lang);
  const dict = translations[lang] || translations.bn;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      if (el.tagName === 'INPUT') {
        el.placeholder = dict[key];
      } else {
        el.textContent = dict[key];
      }
    }
  });

  const langBtn = document.getElementById('langBtn');
  if (langBtn) {
    langBtn.textContent = dict.lang_btn;
  }
}

function toggleLanguage() {
  const nextLang = currentLang === 'bn' ? 'en' : 'bn';
  setLanguage(nextLang);
}
