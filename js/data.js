/**
 * Chattogram Portal — Core Data Repository (data.js)
 * Contains structured datasets for places, emergency contacts, hospitals, govt offices, and search index.
 * Every place contains a uniform interactive tabbed "কীভাবে যাবেন" (How to Reach) section.
 */

const placeData = {
  patenga: `
    <div class="modal-image"><svg viewBox="0 0 800 210" xmlns="http://www.w3.org/2000/svg">
      <rect width="800" height="210" fill="var(--ink-navy-deep)"/>
      <rect width="800" height="210" fill="var(--karnaphuli-teal)" opacity="0.35"/>
      <circle cx="660" cy="60" r="34" fill="var(--signal-amber)"/>
      <path d="M0,150 C100,130 200,160 300,145 C400,130 500,160 600,145 C700,130 760,150 800,140 L800,210 L0,210 Z" fill="var(--karnaphuli-teal)" opacity="0.6"/>
      <path d="M0,170 C120,155 220,180 340,165 C460,150 560,180 680,165 C740,158 780,168 800,162 L800,210 L0,210 Z" fill="var(--ink-navy)" opacity="0.85"/>
    </svg></div>
    <div class="modal-hero">
      <div class="m-eyebrow">সমুদ্র সৈকত · পতেঙ্গা, চট্টগ্রাম</div>
      <h3>পতেঙ্গা সমুদ্র সৈকত</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>বিভাগ ও জেলা</td><td>চট্টগ্রাম</td></tr>
          <tr><td>অবস্থান</td><td>পতেঙ্গা, কর্ণফুলী নদী ও সাগরের মোহনা</td></tr>
          <tr><td>উপযুক্ত সময়</td><td>অক্টোবর–ফেব্রুয়ারি (বিকেল ৪টা থেকে সূর্যাস্ত)</td></tr>
          <tr><td>প্রবেশ মূল্য</td><td>বিনামূল্যে</td></tr>
        </table>
        <a href="https://maps.google.com/?q=Patenga+Sea+Beach+Chattogram" target="_blank" rel="noopener" class="m-map-btn">গুগল ম্যাপে অবস্থান ও দিকনির্দেশনা ↗</a>
      </div>
      <div class="m-section">
        <h4>পরিচিতি ও আকর্ষণ</h4>
        <p class="m-desc">পতেঙ্গা সমুদ্র সৈকত বন্দরনগরী চট্টগ্রামের সবচেয়ে জনপ্রিয় ও প্রাণবন্ত পর্যটন কেন্দ্র। কর্ণফুলী নদীর মোহনা এবং বঙ্গোপসাগরের মিলনস্থলে অবস্থিত এই সৈকত থেকে বহির্নোঙরের বিশাল কার্গো জাহাজ চলাচল ও মনোরম সূর্যাস্ত উপভোগ করা যায়। আধুনিক মেরিন ড্রাইভ ও ওয়াকওয়ে একে আরও দৃষ্টিনন্দন করে তুলেছে।</p>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন</h4>
        <div class="tabs-group" data-group="patenga-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="pat-gec">জিইসি মোড় থেকে</button>
            <button class="tab-btn" data-tab="pat-nm">নিউ মার্কেট / কোতোয়ালী</button>
            <button class="tab-btn" data-tab="pat-ag">আগ্রাবাদ থেকে</button>
          </div>
          <div class="tab-panel active" data-panel="pat-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি মোড় ➜ টাইগারপাস ➜ চৌমুহনী ➜ আগ্রাবাদ ➜ কাস্টমস মোড় ➜ পতেঙ্গা সী বিচ রোড / মেরিন ড্রাইভ</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ১৬ কিমি · ৪৫–৬০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> ১০ নং বাস / এয়ারপোর্ট বাসে ৩০–৫০ টাকা, সিএনজি ৩০০–৪৫০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="pat-nm"><div class="m-route-box">
            <div><b>রুট:</b> নিউ মার্কেট ➜ কদমতলী ➜ দেওয়ানহাট ➜ আগ্রাবাদ ➜ ইপিজেড ➜ পতেঙ্গা সৈকত</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ১৩ কিমি · ৪০–৫০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> লোকাল বাস ৩০–৪০ টাকা, সিএনজি ২৫০–৩৫০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="pat-ag"><div class="m-route-box">
            <div><b>রুট:</b> আগ্রাবাদ বাদামতলী ➜ কাস্টমস ➜ সিমেন্ট ক্রসিং ➜ নেভাল একাডেমি ➜ পতেঙ্গা বিচ</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৮ কিমি · ২০–২৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> বাসে ১৫–২৫ টাকা, সিএনজি ১৮০–২৫০ টাকা।</div>
          </div></div>
        </div>
      </div>
      <div class="m-section">
        <h4>জনপ্রিয় খাবার</h4>
        <ul class="m-list">
          <li>মুচমুচে ভাজা কাঁকড়া ও চিংড়ি</li><li>তাজা গ্রিল মাছ (লইট্টা, রূপচাঁদা)</li><li>কাঁচা মরিচ ও ধনেপাতার স্পেশাল ফুচকা</li><li>ঠাণ্ডা ডাবের পানি ও কুলফি</li>
        </ul>
      </div>
    </div>
  `,

  crb: `
    <div class="modal-hero">
      <div class="m-eyebrow">ঐতিহাসিক ও সাংস্কৃতিক মিলনমেলা · কোতোয়ালী</div>
      <h3>সিআরবি ও শতবর্ষী শিরীষতলা</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>প্রতিষ্ঠাকাল</td><td>ঊনবিংশ শতাব্দীর শেষভাগ (আসাম-বেঙ্গল রেলওয়ে সদরদপ্তর; সাল নিয়ে সূত্রভেদ আছে)</td></tr>
          <tr><td>অবস্থান</td><td>সেন্ট্রাল রেলওয়ে বিল্ডিং এলাকা, কোতোয়ালী</td></tr>
          <tr><td>বিশেষত্ব</td><td>শতবর্ষী রেইনট্রি (শিরীষ বৃক্ষ), কাঠের বাংলো, পাহাড়ি আঁকাবাঁকা পথ</td></tr>
          <tr><td>প্রবেশ</td><td>বিনামূল্যে (সবার জন্য উন্মুক্ত)</td></tr>
        </table>
        <a href="https://maps.google.com/?q=CRB+Chittagong" target="_blank" rel="noopener" class="m-map-btn">গুগল ম্যাপে সিআরবি দেখুন ↗</a>
      </div>
      <div class="m-section">
        <h4>পরিচিতি ও ঐতিহ্য</h4>
        <p class="m-desc">সিআরবি (Central Railway Building) চট্টগ্রামের প্রাকৃতিক ফুসফুস এবং সাংস্কৃতিক ঐতিহ্যের কেন্দ্রবিন্দু। ঊনবিংশ শতাব্দীর শেষভাগে ব্রিটিশ আসাম-বেঙ্গল রেলওয়ের সদরদপ্তর হিসেবে এটি নির্মিত হয়। এখানে রয়েছে শতাধিক বছরের প্রাচীন বিশালাকার শিরীষ গাছ, ব্রিটিশ ধাঁচের রেলওয়ে বাংলো এবং আঁকাবাঁকা পাহাড়ি রাস্তা। চট্টগ্রামের প্রধান পহেলা বৈশাখ এবং বলীখেলা পরবর্তী উৎসব এই শিরীষতলাতেই উদযাপিত হয়।</p>
      </div>
      <div class="m-section">
        <h4>কী কী করবেন?</h4>
        <ul class="m-list">
          <li>শতবর্ষী গাছের ছায়ায় নির্মল বাতাসে সান্ধ্যকালীন আড্ডা</li><li>ঐতিহাসিক লাল ইটের রেল ভবন ও কাঠের বাংলো পর্যবেক্ষণ</li><li>পহেলা বৈশাখের ঐতিহ্যবাহী সাংস্কৃতিক অনুষ্ঠান উপভোগ</li><li>পাহাড়ি রাস্তায় প্রাতঃভ্রমণ ও সাইক্লিং</li>
        </ul>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন</h4>
        <div class="tabs-group" data-group="crb-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="crb-nm">নিউ মার্কেট থেকে</button>
            <button class="tab-btn" data-tab="crb-gec">জিইসি মোড় থেকে</button>
            <button class="tab-btn" data-tab="crb-ag">আগ্রাবাদ থেকে</button>
          </div>
          <div class="tab-panel active" data-panel="crb-nm"><div class="m-route-box">
            <div><b>রুট:</b> নিউ মার্কেট ➜ স্টেশন রোড ➜ বাটালি রোড হয়ে সিআরবি পাহাড় চূড়া ও শিরীষতলা</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ১.২ কিমি · ৫–৮ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ২০–৩০ টাকা, হেঁটে ১০ মিনিট।</div>
          </div></div>
          <div class="tab-panel" data-panel="crb-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি ➜ ওয়াসা ➜ লালখান বাজার ➜ টাইগারপাস মোড় ➜ সিআরবি হেরিটেজ রোড</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৩.৫ কিমি · ১০–১৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ৩৫–৫০ টাকা, সিএনজি ৮০–১০০ টাকা, বাসে ১০–১৫ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="crb-ag"><div class="m-route-box">
            <div><b>রুট:</b> আগ্রাবাদ ➜ চৌমুহনী ➜ দেওয়ানহাট ➜ টাইগারপাস ➜ সিআরবি</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৪ কিমি · ১২–১৮ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> সিএনজি ১০০–১২০ টাকা, বাসে ১০–১৫ টাকা (টাইগারপাস স্টপেজ)।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  parkibeach: `
    <div class="modal-hero">
      <div class="m-eyebrow">সমুদ্র সৈকত ও ঝাউবন · আনোয়ারা, চট্টগ্রাম</div>
      <h3>পারকি সমুদ্র সৈকত</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>অবস্থান</td><td>বারশত ইউনিয়ন, আনোয়ারা উপজেলা</td></tr>
          <tr><td>দূরত্ব</td><td>চট্টগ্রাম শহর থেকে প্রায় ২৫ কিমি (টানেল হয়ে ৩০–৪০ মিনিট)</td></tr>
          <tr><td>প্রধান আকর্ষণ</td><td>ঘন ঝাউবন, লাল কাঁকড়ার বিচরণ, শান্ত বালুকাময় সৈকত</td></tr>
        </table>
        <a href="https://maps.google.com/?q=Parki+Beach+Anwara" target="_blank" rel="noopener" class="m-map-btn">গুগল ম্যাপে পারকি বিচ দেখুন ↗</a>
      </div>
      <div class="m-section">
        <h4>পরিচিতি ও ভ্রমণ তথ্য</h4>
        <p class="m-desc">পারকি সৈকত আনোয়ারা উপজেলায় অবস্থিত একটি নয়নাভিরাম সমুদ্র সৈকত। সৈকতজুড়ে বিস্তৃত সবুজ ঝাউবন একে একটি ছায়াঘন পিকনিক স্পটে রূপ দিয়েছে। বঙ্গবন্ধু টানেল চালুর ফলে এখন চট্টগ্রাম শহর থেকে অতি দ্রুত ও নিরাপদে পারকি বিচে পৌঁছানো সম্ভব।</p>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন</h4>
        <div class="tabs-group" data-group="parki-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="parki-city">চট্টগ্রাম শহর (জিইসি / চকবাজার)</button>
            <button class="tab-btn" data-tab="parki-nm">নিউ মার্কেট / কোতোয়ালী</button>
            <button class="tab-btn" data-tab="parki-pat">পতেঙ্গা বিচ থেকে</button>
          </div>
          <div class="tab-panel active" data-panel="parki-city"><div class="m-route-box">
            <div><b>রুট:</b> শহর ➜ পতেঙ্গা ➜ বঙ্গবন্ধু শেখ মুজিবুর রহমান টানেল ➜ আনোয়ারা চাতরী চৌমুহনী ➜ পারকি বিচ</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ২৫ কিমি · ৩৫–৪৫ মিনিট (টানেল হয়ে)</div>
            <div><b>যানবাহন ও ভাড়া:</b> প্রাইভেট কার রিজার্ভ ৮০০–১২০০ টাকা (টানেল টোলসহ) অথবা নতুন ব্রিজ হয়ে সিএনজি ৬০০–৮০০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="parki-nm"><div class="m-route-box">
            <div><b>রুট:</b> নিউ মার্কেট ➜ আগ্রাবাদ ➜ টানেল সংযোগ রোড ➜ কর্ণফুলী টানেল ➜ বারশত ইউনিয়ন ➜ পারকি</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ২২ কিমি · ৩০–৪০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> সিএনজি ৬০০–৮৫০ টাকা (নতুন ব্রিজ হয়ে), আনোয়ারাগামী বাসে ৫০–৭০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="parki-pat"><div class="m-route-box">
            <div><b>রুট:</b> পতেঙ্গা উত্তর প্রান্ত ➜ কর্ণফুলী টানেল (৩.৩ কিমি) ➜ আনোয়ারা প্রান্ত ➜ পারকি সৈকত</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৯ কিমি · ১৫–২০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> টানেল শাটল বাস ৩০–৪০ টাকা, প্রাইভেট কার ৪০০–৫০০ টাকা (টানেলে সিএনজি ও মোটরসাইকেল সম্পূর্ণ নিষিদ্ধ)।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  guliakhali: `
    <div class="modal-hero">
      <div class="m-eyebrow">ম্যানগ্রোভ ও সোয়াম্প বিচ · সীতাকুণ্ড</div>
      <h3>গুলিয়াখালী সি বিচ (মুরাদপুর সৈকত)</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>অবস্থান</td><td>মুরাদপুর ইউনিয়ন, সীতাকুণ্ড, চট্টগ্রাম</td></tr>
          <tr><td>প্রকৃতি</td><td>সবুজ ঘাসের গালিচা ও খাঁড়িযুক্ত প্রাকৃতিক সোয়াম্প বিচ</td></tr>
          <tr><td>সেরা সময়</td><td>বর্ষার শেষভাগ ও শীতকাল (জোয়ারের সময় বিশেষ সতর্কতা প্রয়োজন)</td></tr>
        </table>
        <a href="https://maps.google.com/?q=Guliakhali+Sea+Beach+Sitakunda" target="_blank" rel="noopener" class="m-map-btn">গুগল ম্যাপে গুলিয়াখালী বিচ দেখুন ↗</a>
      </div>
      <div class="m-section">
        <h4>অনন্য বৈশিষ্ট্য</h4>
        <p class="m-desc">গুলিয়াখালী সৈকত অন্যান্য সাধারণ বালুকাময় সৈকত থেকে একদম আলাদা। একদিকে দিগন্তজোড়া সমুদ্র আর অন্যদিকে সবুজ ঘাসের মাঠ, যার মাঝে প্রাকৃতিকভাবে তৈরি হয়েছে ছোট ছোট পানির নালা ও সোয়াম্প ফরেস্টের মতো কেওড়া বন। ফটোগ্রাফির জন্য এটি এক অনন্য স্বর্গরাজ্য।</p>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন</h4>
        <div class="tabs-group" data-group="guli-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="guli-ak">অলংকার / এ কে খান থেকে</button>
            <button class="tab-btn" data-tab="guli-gec">জিইসি মোড় থেকে</button>
            <button class="tab-btn" data-tab="guli-sit">সীতাকুণ্ড স্টেশন থেকে</button>
          </div>
          <div class="tab-panel active" data-panel="guli-ak"><div class="m-route-box">
            <div><b>রুট:</b> অলংকার ➜ ঢাকা-চট্টগ্রাম মহাসড়ক ➜ সীতাকুণ্ড পৌর বাজার ➜ গুলিয়াখালী বেড়িবাঁধ</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৩৭ কিমি · ৫০–৬০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> চয়েস বা উত্তরা বাসে ৫০–৭০ টাকা (সীতাকুণ্ড বাজার), বাজার থেকে সিএনজি ১৫০–২০০ টাকা রিজার্ভ (গুলিয়াখালী ঘাট)।</div>
          </div></div>
          <div class="tab-panel" data-panel="guli-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি ➜ একে খান মোড় ➜ সীতাকুণ্ড বাজার ➜ মুরাদপুর বেড়িবাঁধ</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৪০ কিমি · ১ ঘণ্টা ১০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> একে খান হয়ে বাসে মোট ৮০–১০০ টাকা, সিএনজি রিজার্ভ ৬০০–৮০০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="guli-sit"><div class="m-route-box">
            <div><b>রুট:</b> সীতাকুণ্ড স্টেশন ➜ সীতাকুণ্ড বাজার মোড় ➜ গুলিয়াখালী সি বিচ</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৬ কিমি · ১৫–২০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> লোকাল সিএনজি জনপ্রতি ৩০–৪০ টাকা, রিজার্ভ ১৫০–১৮০ টাকা।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  chandranath: `
    <div class="modal-hero">
      <div class="m-eyebrow">পাহাড় চূড়া ও তীর্থস্থান · সীতাকুণ্ড</div>
      <h3>চন্দ্রনাথ পাহাড় ও মন্দির</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>উচ্চতা</td><td>ঐতিহ্যগত হিসেবে প্রায় ১,১৫২ ফুট; আধুনিক মাপে প্রায় ১,০২০ ফুট (৩১০ মিটার)</td></tr>
          <tr><td>অবস্থান</td><td>সীতাকুণ্ড বাজার সংলগ্ন পাহাড়ি অঞ্চল</td></tr>
          <tr><td>ট্রেকিং সময়</td><td>উঠতে প্রায় ১.৫–২.৫ ঘণ্টা (সিঁড়িপথ ও পাহাড়ি ট্রেইল)</td></tr>
          <tr><td>কঠিনতা স্তর</td><td>মাঝারি থেকে চ্যালেঞ্জিং</td></tr>
        </table>
        <a href="https://maps.google.com/?q=Chandranath+Temple+Sitakunda" target="_blank" rel="noopener" class="m-map-btn">গুগল ম্যাপে চন্দ্রনাথ পাহাড় দেখুন ↗</a>
      </div>
      <div class="m-section">
        <h4>পরিচিতি ও রোমাঞ্চ</h4>
        <p class="m-desc">চন্দ্রনাথ পাহাড় চট্টগ্রামের অন্যতম উচ্চতম শৃঙ্গ এবং সনাতন ধর্মাবলম্বীদের এক পবিত্র তীর্থস্থান। পাহাড়ের চূড়ায় অবস্থিত প্রাচীন শিব মন্দির। চূড়ায় পৌঁছালে চারপাশের সবুজ পাহাড়, মেঘের মিতালি এবং দূর সাগরের নীলাভ জলরাশি এক অপার্থিব দৃশ্যের জন্ম দেয়। প্রতি বছর শিব চতুর্দশী মেলায় এখানে লাখো ভক্তের সমাগম ঘটে।</p>
      </div>
      <div class="m-section">
        <h4>ভ্রমণ টিপস ও সতর্কতা</h4>
        <ul class="m-list">
          <li>পর্যাপ্ত খাবার পানি ও স্যালাইন সাথে রাখুন</li><li>গ্রিপযুক্ত ট্রেকিং জুতো পরুন</li><li>হাঁটার লাঠি বা বাঁশের কঞ্চি ব্যবহারে সুবিধা হবে</li><li>বৃষ্টির দিনে সিঁড়ি পিচ্ছিল থাকে বিধায় অতিরিক্ত সতর্কতা কাম্য</li>
        </ul>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন</h4>
        <div class="tabs-group" data-group="chandra-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="chandra-ak">এ কে খান / অলংকার থেকে</button>
            <button class="tab-btn" data-tab="chandra-gec">জিইসি / আগ্রাবাদ থেকে</button>
            <button class="tab-btn" data-tab="chandra-sit">সীতাকুণ্ড বাজার থেকে</button>
          </div>
          <div class="tab-panel active" data-panel="chandra-ak"><div class="m-route-box">
            <div><b>রুট:</b> এ কে খান ➜ ঢাকা-চট্টগ্রাম হাইওয়ে ➜ সীতাকুণ্ড বাজার ➜ কলেজ রোড হয়ে ইকোপার্ক / চন্দ্রনাথের পাদদেশ</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৩৫ কিমি · ৪৫–৫৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> লোকাল বাসে ৫০–৭০ টাকা, বাজার থেকে রিকশা/সিএনজি ২০–৩০ টাকা (পাহাড়ের গেট পর্যন্ত)।</div>
          </div></div>
          <div class="tab-panel" data-panel="chandra-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি / আগ্রাবাদ ➜ অলংকার মোড় ➜ সীতাকুণ্ড বাজার ➜ চন্দ্রনাথ পাহাড় ট্রেইল</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৩৮ কিমি · ১ ঘণ্টা</div>
            <div><b>যানবাহন ও ভাড়া:</b> অলংকার হয়ে বাসে মোট ৭০–৯০ টাকা, সিএনজি রিজার্ভ ৭০০–৯০০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="chandra-sit"><div class="m-route-box">
            <div><b>রুট:</b> সীতাকুণ্ড বাজার কলেজ রোড ➜ ইকোপার্ক গেট ➜ মোহন্ত আস্তানা ও চন্দ্রনাথ সিঁড়িপথ</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ২.৫ কিমি · ৮–১০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ২০–৩০ টাকা, অটো/সিএনজি জনপ্রতি ১৫–২০ টাকা। সেখান থেকে চূড়ায় ট্রেকিং ১.৫–২.৫ ঘণ্টা।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  batali: `
    <div class="modal-hero">
      <div class="m-eyebrow">শহরের সর্বোচ্চ প্রাকৃতিক পাহাড় · টাইগারপাস</div>
      <h3>বাটালি হিল ও জিলানী পার্ক</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>উচ্চতা</td><td>প্রায় ২৮০ ফুট (চট্টগ্রাম মহানগরীর সর্বোচ্চ চূড়া)</td></tr>
          <tr><td>অবস্থান</td><td>টাইগারপাস মোড় সংলগ্ন, লালখান বাজার / খুলশী</td></tr>
          <tr><td>ভিউ</td><td>৩৬০ ডিগ্রি চট্টগ্রাম শহর, কর্ণফুলী নদী ও বঙ্গোপসাগরের দিগন্ত</td></tr>
        </table>
        <a href="https://maps.google.com/?q=Batali+Hill+Chattogram" target="_blank" rel="noopener" class="m-map-btn">গুগল ম্যাপে বাটালি হিল দেখুন ↗</a>
      </div>
      <div class="m-section">
        <h4>পরিচিতি</h4>
        <p class="m-desc">বাটালি হিল চট্টগ্রাম শহরের সবচেয়ে উঁচু প্রাকৃতিক টিলা। দ্বিতীয় বিশ্বযুদ্ধের সময় ব্রিটিশরা এখানে বিমান বিধ্বংসী কামান স্থাপন করেছিল। পাহাড়ের চূড়া থেকে পুরো চট্টগ্রাম শহরের প্যানোরামিক ভিউ, বন্দর ও বঙ্গোপসাগরের সূর্যাস্ত স্পষ্টভাবে দেখা যায়।</p>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন</h4>
        <div class="tabs-group" data-group="batali-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="batali-tp">টাইগারপাস মোড় থেকে</button>
            <button class="tab-btn" data-tab="batali-gec">জিইসি মোড় থেকে</button>
            <button class="tab-btn" data-tab="batali-nm">নিউ মার্কেট / আগ্রাবাদ</button>
          </div>
          <div class="tab-panel active" data-panel="batali-tp"><div class="m-route-box">
            <div><b>রুট:</b> টাইগারপাস পুলিশ বক্স সংলগ্ন সড়ক ধরে জিলানী পার্কের মূল ফটক ও বাটালি হিল চূড়া</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৫০০ মিটার · ৫ মিনিট (হাঁটা দূরত্ব)</div>
            <div><b>যানবাহন ও ভাড়া:</b> হেঁটে বিনামূল্যে অথবা রিকশায় ১৫–২০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="batali-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি ➜ লালখান বাজার ফ্লাইওভারের পাশ দিয়ে ➜ টাইগারপাস বাটালি হিল গেট</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ২.৫ কিমি · ৮–১২ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ২৫–৩৫ টাকা, সিএনজি ৬০–৮০ টাকা, বাসে ১০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="batali-nm"><div class="m-route-box">
            <div><b>রুট:</b> নিউ মার্কেট বা আগ্রাবাদ ➜ দেওয়ানহাট ➜ টাইগারপাস জিলানী পার্ক</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৩ কিমি · ১০–১৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ৩০–৪০ টাকা, সিএনজি ৭০–৯০ টাকা, বাসে ১০–১৫ টাকা।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  bhatiari: `
    <div class="modal-hero">
      <div class="m-eyebrow">পাহাড়, লেক ও ক্যাফে · সীতাকুণ্ড সংলগ্ন</div>
      <h3>ভাটিয়ারী লেক ও সানসেট point</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>অবস্থান</td><td>ভাটিয়ারী সেনানিবাস এলাকা, চট্টগ্রাম</td></tr>
          <tr><td>প্রধান আকর্ষণ</td><td>ভাটিয়ারী লেক, সানসেট ক্যাফে, গলফ ক্লাব ও পাহাড়ি আঁকাবাঁকা সড়ক</td></tr>
          <tr><td>দূরত্ব</td><td>জিইসি মোড় থেকে প্রায় ১৪ কিমি</td></tr>
        </table>
        <a href="https://maps.google.com/?q=Bhatiari+Sunset+Point" target="_blank" rel="noopener" class="m-map-btn">গুগল ম্যাপে ভাটিয়ারী দেখুন ↗</a>
      </div>
      <div class="m-section">
        <h4>পরিচিতি</h4>
        <p class="m-desc">পাহাড় ও লেকের নৈসর্গিক মেলবন্ধনে ভাটিয়ারী এক জনপ্রিয় সান্ধ্যকালীন ভ্রমণ ঠিকানা। বাংলাদেশ মিলিটারি একাডেমির মনোরম সবুজ পাহাড়ের মধ্য দিয়ে চলে যাওয়া রাস্তা, লেকে নৌভ্রমণ এবং সানসেট পয়েন্টের ক্যাফেগুলো পর্যটকদের মুগ্ধ করে।</p>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন</h4>
        <div class="tabs-group" data-group="bhatiari-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="bhat-gec">জিইসি মোড় থেকে</button>
            <button class="tab-btn" data-tab="bhat-ak">এ কে খান / অলংকার</button>
            <button class="tab-btn" data-tab="bhat-nm">নিউ মার্কেট / কোতোয়ালী</button>
          </div>
          <div class="tab-panel active" data-panel="bhat-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি ➜ ২ নং গেট ➜ বায়েজিদ লিংক রোড (ফৌজদারহাট এক্সপ্রেসওয়ে) ➜ ভাটিয়ারী গোলচত্বর ➜ লেক ও ক্যাফে</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ১২ কিমি · ২০–২৫ মিনিট (লিংক রোড হয়ে দ্রুততম)</div>
            <div><b>যানবাহন ও ভাড়া:</b> সিএনজি ১৫০–২০০ টাকা, প্রাইভেট কারে ২০ মিনিট।</div>
          </div></div>
          <div class="tab-panel" data-panel="bhat-ak"><div class="m-route-box">
            <div><b>রুট:</b> এ কে খান ➜ সিটি গেট ➜ ফৌজদারহাট ➜ ভাটিয়ারী বিএমএ গেট ➜ সানসেট পয়েন্ট</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৭ কিমি · ১৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> লোকাল বাসে ১৫–২০ টাকা, সিএনজি ৮০–১০০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="bhat-nm"><div class="m-route-box">
            <div><b>রুট:</b> নিউ মার্কেট ➜ দেওয়ানহাট ➜ এ কে খান ➜ ভাটিয়ারী</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ১৫ কিমি · ৩০–৪০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> বাসে ২৫–৩৫ টাকা, সিএনজি ২০০–২৫০ টাকা।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  andarkilla: `
    <div class="modal-hero">
      <div class="m-eyebrow">মুঘল স্থাপত্য ও ইতিহাস · আন্দরকিল্লা মোড়</div>
      <h3>আন্দরকিল্লা শাহী জামে মসজিদ</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>নির্মাণ সাল</td><td>১৬৬৭ খ্রিস্টাব্দ (মুঘল সুবেদার শায়েস্তা খাঁ-র আমলে)</td></tr>
          <tr><td>প্রতিষ্ঠাতা</td><td>বুজুর্গ উমেদ খাঁ</td></tr>
          <tr><td>অবস্থান</td><td>আন্দরকিল্লা পাহাড় চূড়া, কোতোয়ালী</td></tr>
        </table>
        <a href="https://maps.google.com/?q=Andarkilla+Shahi+Jame+Mosque" target="_blank" rel="noopener" class="m-map-btn">গুগল ম্যাপে আন্দরকিল্লা মসজিদ দেখুন ↗</a>
      </div>
      <div class="m-section">
        <h4>ঐতিহাসিক তাৎপর্য</h4>
        <p class="m-desc">১৬৬৬ সালে মুঘল বাহিনী মগ ও পর্তুগিজ জলদস্যুদের পরাজিত করে চট্টগ্রামের 'অভ্যন্তরীণ কেল্লা' বা আন্দরকিল্লা দখল করে। এই ঐতিহাসিক বিজয়ের স্মারক হিসেবে ১৬৬৭ সালে পাহাড়ের চূড়ায় লাল পাথরের এই শাহী জামে মসজিদ নির্মিত হয়। এটি চট্টগ্রামের প্রাচীনতম মুসলিম স্থাপত্যের অন্যতম।</p>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন</h4>
        <div class="tabs-group" data-group="andarkilla-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="andar-nm">নিউ মার্কেট থেকে</button>
            <button class="tab-btn" data-tab="andar-gec">জিইসি মোড় থেকে</button>
            <button class="tab-btn" data-tab="andar-ag">আগ্রাবাদ থেকে</button>
          </div>
          <div class="tab-panel active" data-panel="andar-nm"><div class="m-route-box">
            <div><b>রুট:</b> নিউ মার্কেট মোড় ➜ জুবিলি রোড / কোতোয়ালী মোড় ➜ আন্দরকিল্লা শাহী জামে মসজিদ পাহাড়</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ১.৫ কিমি · ৭–১০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ২০–৩০ টাকা, হেঁটে ১২ মিনিট।</div>
          </div></div>
          <div class="tab-panel" data-panel="andar-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি ➜ ওয়াসা ➜ চেরাগী পাহাড় ➜ আন্দরকিল্লা মোড়</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৩.৫ কিমি · ১২–১৮ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ৩৫–৪৫ টাকা, সিএনজি ৮০–১০০ টাকা, বাসে ১০–১৫ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="andar-ag"><div class="m-route-box">
            <div><b>রুট:</b> আগ্রাবাদ ➜ বাদামতলী ➜ দেওয়ানহাট ➜ কোতোয়ালী ➜ আন্দরকিল্লা</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৪.৫ কিমি · ১৫–২০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> সিএনজি ১০০–১৩০ টাকা, বাসে ১৫ টাকা।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  war_cemetery: `
    <div class="modal-hero">
      <div class="m-eyebrow">দ্বিতীয় বিশ্বযুদ্ধ স্মৃতিসৌধ · দামপাড়া / মেহেদীবাগ</div>
      <h3>কমনওয়েলথ ওয়ার সিমেট্রি</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>প্রতিষ্ঠাকাল</td><td>১৯৪৫ (দ্বিতীয় বিশ্বযুদ্ধ পরবর্তী)</td></tr>
          <tr><td>সমাধির সংখ্যা</td><td>৭৫৫ জন বীর সেনানী (যুক্তরাজ্য, কানাডা, অস্ট্রেলিয়া, ভারত ইত্যাদি)</td></tr>
          <tr><td>পরিচালনা</td><td>Commonwealth War Graves Commission (CWGC)</td></tr>
          <tr><td>অবস্থান</td><td>মেহেদীবাগ রোড, দামপাড়া, চট্টগ্রাম</td></tr>
          <tr><td>সময়সূচি</td><td>প্রতিদিন সকাল ৯:০০–১২:০০ এবং দুপুর ২:০০–বিকাল ৫:০০ (প্রবেশ বিনামূল্যে)</td></tr>
        </table>
        <a href="https://maps.google.com/?q=Chittagong+War+Cemetery" target="_blank" rel="noopener" class="m-map-btn">গুগল ম্যাপে ওয়ার সিমেট্রি দেখুন ↗</a>
      </div>
      <div class="m-section">
        <h4>পরিচিতি ও পরিবেশ</h4>
        <p class="m-desc">১৯৩৯-১৯৪৫ সালের দ্বিতীয় বিশ্বযুদ্ধে বার্মা ফ্রন্টে শাহাদাতবরণকারী মিত্রবাহিনীর সৈনিকদের স্মরণে এই সমাধিসৌধ প্রতিষ্ঠিত হয়। ছায়াঘন চিরসবুজ ঘাস, রকমারি ফুলবাগান এবং পাথরের ফলক এই স্মৃতিসৌধটিকে এক পরম নৈসর্গিক ও ভাবগম্ভীর শান্তির স্থান করে তুলেছে।</p>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন</h4>
        <div class="tabs-group" data-group="war-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="war-gec">জিইসি মোড় থেকে</button>
            <button class="tab-btn" data-tab="war-nm">নিউ মার্কেট / কোতোয়ালী</button>
            <button class="tab-btn" data-tab="war-ag">আগ্রাবাদ থেকে</button>
          </div>
          <div class="tab-panel active" data-panel="war-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি মোড় ➜ দামপাড়া ওয়াসা মোড় ➜ মেহেদীবাগ রোড ধরে ওয়ার সিমেট্রি গেট</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ১.৫ কিমি · ৫–৮ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ২০–৩০ টাকা, সিএনজি ৫০–৭০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="war-nm"><div class="m-route-box">
            <div><b>রুট:</b> নিউ মার্কেট ➜ কাজীর দেউড়ী ➜ মেহেদীবাগ সিডিএ এভিনিউ ➜ ওয়ার সিমেট্রি</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ২.৮ কিমি · ১০–১২ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ৩০–৪০ টাকা, সিএনজি ৭০–৯০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="war-ag"><div class="m-route-box">
            <div><b>রুট:</b> আগ্রাবাদ ➜ টাইগারপাস ➜ লালখান বাজার ➜ দামপাড়া ➜ মেহেদীবাগ</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৪ কিমি · ১২–১৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> সিএনজি ৯০–১২০ টাকা, বাসে ১০–১৫ টাকা।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  cuet: `
    <div class="modal-hero">
      <div class="m-eyebrow">প্রকৌশল বিশ্ববিদ্যালয় · পাহাড়তলী, রাউজান</div>
      <h3>চট্টগ্রাম প্রকৌশল ও প্রযুক্তি বিশ্ববিদ্যালয় (CUET)</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>প্রতিষ্ঠা</td><td>১৯৬৮ (তৎকালীন ইঞ্জিনিয়ারিং কলেজ, ২০০৩ সালে পূর্ণাঙ্গ বিশ্ববিদ্যালয়)</td></tr>
          <tr><td>ক্যাম্পাস আয়তন</td><td>১৭১ একর (পাহাড়ঘেরা সবুজ ক্যাম্পাস)</td></tr>
          <tr><td>অবস্থান</td><td>রাউজান, কাপ্তাই রোড, চট্টগ্রাম</td></tr>
          <tr><td>ওয়েবসাইট</td><td>cuet.ac.bd</td></tr>
        </table>
        <a href="https://maps.google.com/?q=CUET+Chittagong" target="_blank" rel="noopener" class="m-map-btn">গুগল ম্যাপে চুয়েট ক্যাম্পাস দেখুন ↗</a>
      </div>
      <div class="m-section">
        <h4>পরিচিতি ও একাডেমিক শক্তি</h4>
        <p class="m-desc">চুয়েট দেশের অন্যতম শ্রেষ্ঠ প্রকৌশল উচ্চশিক্ষা ও প্রযুক্তি গবেষণা প্রতিষ্ঠান। সবুজ পাহাড় ও শান্ত নিসর্গের মাঝে গড়ে ওঠা এই ক্যাম্পাসে সিভিল, মেকানিক্যাল, ইলেকট্রিক্যাল, কম্পিউটার সায়েন্স, আর্কিটেকচারসহ বিভিন্ন আধুনিক ইঞ্জিনিয়ারিং বিভাগ পরিচালিত হয়।</p>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন</h4>
        <div class="tabs-group" data-group="cuet-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="cuet-bh">বহদ্দারহাট বাস টার্মিনাল</button>
            <button class="tab-btn" data-tab="cuet-gec">জিইসি মোড় থেকে</button>
            <button class="tab-btn" data-tab="cuet-nm">নিউ মার্কেট / স্টেশন</button>
          </div>
          <div class="tab-panel active" data-panel="cuet-bh"><div class="m-route-box">
            <div><b>রুট:</b> বহদ্দারহাট ➜ চান্দগাঁও ➜ কাপ্তাই রোড ➜ নোয়াপাড়া ➜ রাউজান পাহাড়তলী চুয়েট গেট</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ২৫ কিমি · ৪৫–৫৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> কাপ্তাইগামী সরাসরি বাসে ৪০–৫০ টাকা, সিএনজি রিজার্ভ ৪০০–৫০০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="cuet-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি ➜ ২ নং গেট ➜ মুরাদপুর ➜ বহদ্দারহাট ➜ কাপ্তাই রোড হয়ে চুয়েট</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ২৮ কিমি · ১ ঘণ্টা</div>
            <div><b>যানবাহন ও ভাড়া:</b> বহদ্দারহাট হয়ে লোকাল বাসে ৬০–৭০ টাকা, সিএনজি ৫০০–৬৫০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="cuet-nm"><div class="m-route-box">
            <div><b>রুট:</b> চট্টগ্রাম স্টেশন ➜ চকবাজার / বহদ্দারহাট ➜ কাপ্তাই রোড ➜ চুয়েট ক্যাম্পাস</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৩০ কিমি · ১ ঘণ্টা ১০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> বাস / টেম্পো মিলিয়ে ৬০–৮০ টাকা, সিএনজি ৬০০–৭৫০ টাকা।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  khatungonj: `
    <div class="modal-hero">
      <div class="m-eyebrow">দেশের বৃহত্তম পাইকারি বাণিজ্য মোকাম · চাক্তাই খাল পাড়</div>
      <h3>খাতুনগঞ্জ ও আসাদগঞ্জ পাইকারি বাজার</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>পরিচিতি</td><td>বাংলাদেশের পাইকারি ভোগ্যপণ্যের প্রধান বাণিজ্যিক হৃৎপিণ্ড</td></tr>
          <tr><td>অবস্থান</td><td>কোতোয়ালী সংলগ্ন কর্ণফুলী ও চাক্তাই খালের তীর</td></tr>
          <tr><td>বাণিজ্য পণ্য</td><td>চাল, ডাল, তেল, চিনি, গম, মসলা, পেঁয়াজ, রসুন ও শুকনো মাছ</td></tr>
        </table>
        <a href="https://maps.google.com/?q=Khatungonj+Chattogram" target="_blank" rel="noopener" class="m-map-btn">গুগল ম্যাপে খাতুনগঞ্জ দেখুন ↗</a>
      </div>
      <div class="m-section">
        <h4>বাণিজ্যিক গুরুত্ব ও ঐতিহ্য</h4>
        <p class="m-desc">শতবর্ষেও বেশি সময় ধরে দেশের সামগ্রিক নিত্যপ্রয়োজনীয় পণ্যের বাজারদর নির্ধারিত হয় চট্টগ্রামের খাতুনগঞ্জ ও চাক্তাই মোকাম থেকে। নৌপথে পণ্য পরিবহনের সুবিধা থাকায় ব্রিটিশ আমল থেকেই এটি আন্তর্জাতিক বাণিজ্যের একটি বিশাল কেন্দ্র হিসেবে সুপ্রতিষ্ঠিত।</p>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন</h4>
        <div class="tabs-group" data-group="khatun-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="khatun-nm">কোতোয়ালী / নিউ মার্কেট</button>
            <button class="tab-btn" data-tab="khatun-gec">জিইসি মোড় থেকে</button>
            <button class="tab-btn" data-tab="khatun-ag">আগ্রাবাদ থেকে</button>
          </div>
          <div class="tab-panel active" data-panel="khatun-nm"><div class="m-route-box">
            <div><b>রুট:</b> নিউ মার্কেট ➜ কোতোয়ালী মোড় ➜ বক্সিরহাট ➜ খাতুনগঞ্জ প্রধান বাণিজ্যিক সড়ক</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ২ কিমি · ৮–১২ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ২৫–৩৫ টাকা, সিএনজি ৬০–৮০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="khatun-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি ➜ চকবাজার ➜ সিরাজুদ্দৌলা রোড ➜ আন্দরকিল্লা ➜ খাতুনগঞ্জ</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৪.৫ কিমি · ১৫–২০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ৫০–৬০ টাকা, সিএনজি ১০০–১৩০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="khatun-ag"><div class="m-route-box">
            <div><b>রুট:</b> আগ্রাবাদ ➜ মাঝিরঘাট ➜ ফিরিঙ্গি বাজার ➜ চাক্তাই / খাতুনগঞ্জ খালপাড়</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৪ কিমি · ১২–১৬ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ৪০–৫০ টাকা, সিএনজি ৮০–১০০ টাকা।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  tunnel: `
    <div class="modal-hero">
      <div class="m-eyebrow">দক্ষিণ এশিয়ার প্রথম রিভার টানেল · কর্ণফুলী নদী</div>
      <h3>বঙ্গবন্ধু শেখ মুজিবুর রহমান টানেল</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>দৈর্ঘ্য</td><td>৩.৩২ কিলোমিটার (নদীর তলদেশে টিউব)</td></tr>
          <tr><td>সংযোগ</td><td>পতেঙ্গা (উত্তর তীর) ⟷ আনোয়ারা (দক্ষিণ তীর)</td></tr>
          <tr><td>নকশা</td><td>Two-Tube, Four-Lane ড্রাইভওয়ে</td></tr>
          <tr><td>টোল ফি</td><td>গাড়ির শ্রেণিভেদে নির্ধারিত</td></tr>
        </table>
        <a href="https://maps.google.com/?q=Bangabandhu+Tunnel+Patenga" target="_blank" rel="noopener" class="m-map-btn">গুগল ম্যাপে টানেল দেখুন ↗</a>
      </div>
      <div class="m-section">
        <h4>মেগাপ্রকল্পের গুরুত্ব</h4>
        <p class="m-desc">কর্ণফুলী টানেল 'ওয়ান সিটি টু টাউন' ধারণায় চট্টগ্রাম শহর ও আনোয়ারা-কক্সবাজার করিডোরকে সরাসরি যুক্ত করেছে। নদীর প্রায় ৩১ মিটার গভীর তলদেশ দিয়ে চলে যাওয়া এই অত্যাধুনিক টানেল পর্যটন ও শিল্পায়নে এক নতুন যুগের সূচনা করেছে।</p>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন</h4>
        <div class="tabs-group" data-group="tunnel-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="tun-gec">জিইসি মোড় থেকে</button>
            <button class="tab-btn" data-tab="tun-nm">নিউ মার্কেট থেকে</button>
            <button class="tab-btn" data-tab="tun-an">আনোয়ারা প্রান্ত থেকে</button>
          </div>
          <div class="tab-panel active" data-panel="tun-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি ➜ লালখান বাজার ➜ আগ্রাবাদ ➜ কাস্টমস ➜ পতেঙ্গা টানেল টোল প্লাজা</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ১৭ কিমি · ৩৫–৪৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> নিজস্ব গাড়ি / সিএনজি ৩৫০–৫০০ টাকা, এয়ারপোর্ট বাসে ৩৫–৫০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="tun-nm"><div class="m-route-box">
            <div><b>রুট:</b> নিউ মার্কেট ➜ আগ্রাবাদ ➜ পোর্ট কানেক্টিং রোড ➜ পতেঙ্গা নেভাল একাডেমি ➜ টানেল মুখ</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ১৪ কিমি · ৩০–৪০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> বাসে ৩০–৪০ টাকা, সিএনজি ৩০০–৪০০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="tun-an"><div class="m-route-box">
            <div><b>রুট:</b> আনোয়ারা চাতরী চৌমুহনী ➜ কালাবিবির দিঘি ➜ আনোয়ারা টানেল টোল প্লাজা</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৫ কিমি · ১০–১৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> সিএনজি / অটোতে ৫০–৮০ টাকা।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  foyslake: `
    <div class="modal-image"><svg viewBox="0 0 800 210" xmlns="http://www.w3.org/2000/svg">
      <rect width="800" height="210" fill="var(--ink-navy-deep)"/>
      <path d="M0,120 L100,70 L200,110 L320,50 L420,100 L540,60 L650,105 L800,75 L800,210 L0,210 Z" fill="var(--karnaphuli-teal)" opacity="0.55"/>
      <ellipse cx="400" cy="185" rx="380" ry="22" fill="var(--karnaphuli-teal)" opacity="0.4"/>
    </svg></div>
    <div class="modal-hero">
      <div class="m-eyebrow">লেক · অ্যামিউজমেন্ট পার্ক · খুলশী, চট্টগ্রাম</div>
      <h3>ফয়'স লেক ও রিসোর্ট</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>ক্যাটাগরি</td><td>লেক / অ্যামিউজমেন্ট পার্ক / রিসোর্ট</td></tr>
          <tr><td>অবস্থান</td><td>খুলশী, চট্টগ্রাম</td></tr>
          <tr><td>নির্মাণ সাল</td><td>১৯২৪ (আসাম-বেঙ্গল রেলওয়ে)</td></tr>
          <tr><td>উপযুক্ত ভ্রমণ</td><td>পরিবার, বন্ধু, দম্পতি, শিশু, কর্পোরেট পিকনিক</td></tr>
        </table>
        <a href="https://maps.google.com/?q=Foys+Lake+Chittagong" target="_blank" rel="noopener" class="m-map-btn">গুগল ম্যাপে ফয়'স লেক দেখুন ↗</a>
      </div>
      <div class="m-section">
        <h4>পরিচিতি</h4>
        <p class="m-desc">ফয়'স লেক মূলত রেলওয়ে এলাকার পানির চাহিদা পূরণের জন্য তৈরি করা হয়েছিল। বর্তমানে এটি লেক, পাহাড়, অ্যামিউজমেন্ট পার্ক, ওয়াটার পার্ক (Sea World) এবং রিসোর্ট মিলিয়ে চট্টগ্রামের অন্যতম প্রধান বিনোদন কেন্দ্র।</p>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন</h4>
        <div class="tabs-group" data-group="foys-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="foys-gec">জিইসি মোড় থেকে</button>
            <button class="tab-btn" data-tab="foys-nm">নিউ মার্কেট / কোতোয়ালী</button>
            <button class="tab-btn" data-tab="foys-ak">একে খান / অলংকার</button>
          </div>
          <div class="tab-panel active" data-panel="foys-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি মোড় ➜ খুলশী জাকির হোসেন রোড ➜ হলি ক্রিসেন্ট মোড় ➜ ফয়'স লেক প্রধান ফটক</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৩ কিমি · ১০–১৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ৩০–৪০ টাকা, সিএনজি ৭০–১০০ টাকা, বাসে ১০–১৫ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="foys-nm"><div class="m-route-box">
            <div><b>রুট:</b> নিউ মার্কেট ➜ টাইগারপাস ➜ আমবাগান ➜ ঝাউতলা ➜ ফয়'স লেক গেট</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৫.৫ কিমি · ১৫–২০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ৫০–৭০ টাকা, সিএনজি ১২০–১৫০ টাকা, বাসে ১৫ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="foys-ak"><div class="m-route-box">
            <div><b>রুট:</b> একে খান ➜ অলংকার ➜ জাকির হোসেন রোড ➜ ওয়ারলেস মোড় ➜ ফয়'স লেক</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৪ কিমি · ১২–১৬ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ৩৫–৪৫ টাকা, সিএনজি ৮০–১০০ টাকা, বাসে ১০–১৫ টাকা।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  khoiyachora: `
    <div class="modal-hero">
      <div class="m-eyebrow">ঝর্ণা · ট্রেকিং · অ্যাডভেঞ্চার · মিরসরাই, চট্টগ্রাম</div>
      <h3>খৈয়াছড়া ঝর্ণা</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>ক্যাটাগরি</td><td>ঝর্ণা / ট্রেকিং</td></tr>
          <tr><td>অবস্থান</td><td>খৈয়াছড়া, মিরসরাই, চট্টগ্রাম</td></tr>
          <tr><td>মোট ধাপ</td><td>৯টি ক্যাসকেড ধাপ</td></tr>
          <tr><td>ট্রেকিং দূরত্ব</td><td>প্রায় ৪–৫ কিমি (১.৫ ঘণ্টা হাঁটা)</td></tr>
        </table>
        <a href="https://maps.google.com/?q=Khoiyachora+Waterfall+Mirsharai" target="_blank" rel="noopener" class="m-map-btn">গুগল ম্যাপে খৈয়াছড়া দেখুন ↗</a>
      </div>
      <div class="m-section">
        <h4>পরিচিতি</h4>
        <p class="m-desc">খৈয়াছড়া ঝর্ণা বাংলাদেশের অন্যতম সুন্দর ও বহুধাপবিশিষ্ট প্রাকৃতিক ক্যাসকেড ঝর্ণা। বর্ষাকালে এর সৌন্দর্য সবচেয়ে বেশি ফুটে ওঠে। পাহাড়, ঝিরিপথ ও পাথুরে ট্রেইল পেরিয়ে এখানে পৌঁছাতে হয়।</p>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন</h4>
        <div class="tabs-group" data-group="khoiya-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="khoiya-ak">একে খান / অলংকার টার্মিনাল</button>
            <button class="tab-btn" data-tab="khoiya-bort">বড়তাকিয়া বাজার (ট্রেইল মুখ)</button>
            <button class="tab-btn" data-tab="khoiya-gec">জিইসি / আগ্রাবাদ থেকে</button>
          </div>
          <div class="tab-panel active" data-panel="khoiya-ak"><div class="m-route-box">
            <div><b>রুট:</b> একে খান মোড় ➜ ঢাকা-চট্টগ্রাম মহাসড়ক ➜ সীতাকুণ্ড ➜ মিরসরাইয়ের বড়তাকিয়া বাজার</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৪৫ কিমি · ১ ঘণ্টা ১৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> ফেনী / কুমিল্লাগামী লোকাল বাসে ৮০–১০০ টাকা (বড়তাকিয়া বাজার স্টপেজ)।</div>
          </div></div>
          <div class="tab-panel" data-panel="khoiya-bort"><div class="m-route-box">
            <div><b>রুট:</b> বড়তাকিয়া রেলগেট ➜ খৈয়াছড়া স্কুল রোড ➜ ঝর্ণার প্রবেশ টিকিট কাউন্টার</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ২ কিমি · ৮–১০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> সিএনজি / অটো জনপ্রতি ২০–৩০ টাকা। কাউন্টার থেকে ঝিরিপথে হাঁটা শুরু (১–১.৫ ঘণ্টা)।</div>
          </div></div>
          <div class="tab-panel" data-panel="khoiya-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি / আগ্রাবাদ ➜ অলংকার কাউন্টার ➜ বড়তাকিয়া ➜ খৈয়াছড়া ঝর্ণা</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৫০ কিমি · ১ ঘণ্টা ৩০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> বাস ও সিএনজি মিলিয়ে জনপ্রতি মোট ১২০–১৫০ টাকা।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  courtbuilding: `
    <div class="modal-hero">
      <div class="m-eyebrow">ঐতিহাসিক স্থাপনা · পরীর পাহাড়, কোতোয়ালী</div>
      <h3>চট্টগ্রাম কোর্ট বিল্ডিং</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>নির্মাণ সাল</td><td>১৮৯২–১৮৯৮</td></tr>
          <tr><td>স্থাপত্যশৈলী</td><td>Indo-Saracenic (ইন্দো-সারাসেনিক)</td></tr>
          <tr><td>অবস্থান</td><td>পরীর পাহাড় (Fairy Hill), কোতোয়ালী</td></tr>
        </table>
        <a href="https://maps.google.com/?q=Court+Building+Chittagong" target="_blank" rel="noopener" class="m-map-btn">গুগল ম্যাপে কোর্ট বিল্ডিং দেখুন ↗</a>
      </div>
      <div class="m-section">
        <h4>পরিচিতি ও ইতিহাস</h4>
        <p class="m-desc">১২০ বছরেরও বেশি প্রাচীন ইন্দো-সারাসেনিক স্থাপত্যের লাল ইটের তৈরি এই বিশাল ভবনটি চট্টগ্রামের ইতিহাস ও বিচারব্যবস্থার প্রতীক। মাস্টারদা সূর্য সেনের ঐতিহাসিক বিচারও এই চত্বরে অনুষ্ঠিত হয়েছিল। পাহাড়ের ওপর থেকে কর্ণফুলী নদী ও শহরের প্যানোরামিক ভিউ দেখা যায়।</p>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন</h4>
        <div class="tabs-group" data-group="court-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="court-nm">নিউ মার্কেট থেকে</button>
            <button class="tab-btn" data-tab="court-gec">জিইসি মোড় থেকে</button>
            <button class="tab-btn" data-tab="court-ag">আগ্রাবাদ থেকে</button>
          </div>
          <div class="tab-panel active" data-panel="court-nm"><div class="m-route-box">
            <div><b>রুট:</b> নিউ মার্কেট গোলচত্বর ➜ আমতল ➜ কোর্ট হিল রোড ধরে পরীর পাহাড় চূড়া</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৮০০ মিটার · ৫–৮ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ১৫–২৫ টাকা, পায়ে হেঁটে ৮ মিনিট।</div>
          </div></div>
          <div class="tab-panel" data-panel="court-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি ➜ লালখান বাজার ➜ টাইগারপাস ➜ আমতল মোড় ➜ কোর্ট বিল্ডিং</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৪ কিমি · ১২–১৬ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> সিএনজি ৯০–১২০ টাকা, বাসে ১০–১৫ টাকা (আমতল স্টপেজ)।</div>
          </div></div>
          <div class="tab-panel" data-panel="court-ag"><div class="m-route-box">
            <div><b>রুট:</b> আগ্রাবাদ ➜ বাদামতলী ➜ দেওয়ানহাট ➜ কদমতলী ➜ কোর্ট হিল</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৩.৫ কিমি · ১০–১৪ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ৪০–৫০ টাকা, সিএনজি ৮০–১০০ টাকা।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  zia_museum: `
    <div class="modal-hero">
      <div class="m-eyebrow">ঐতিহাসিক জাদুঘর ও স্থাপত্য · কাজীর দেউড়ী, কোতোয়ালী</div>
      <h3>জিয়া স্মৃতি জাদুঘর (পুরাতন সার্কিট হাউস)</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>প্রতিষ্ঠা ও স্থাপত্য</td><td>১৯১৩ সাল (ব্রিটিশ ভিক্টোরিয়ান ও গ্রেকো-রোমান লাল ভবন)</td></tr>
          <tr><td>জাদুঘরে রূপান্তর</td><td>১৯৯৩ সাল (১৭টি সংরক্ষিত গ্যালারি)</td></tr>
          <tr><td>অবস্থান</td><td>জিয়া স্মৃতি জাদুঘর রোড, কাজীর দেউড়ী (এম এ আজিজ স্টেডিয়ামের বিপরীতে)</td></tr>
          <tr><td>সময়সূচি</td><td>শনিবার–বুধবার: সকাল ১০:৩০–বিকাল ৫:৩০, শুক্রবার: বিকাল ৩:৩০–সন্ধ্যা ৭:৩০ (বৃহস্পতিবার বন্ধ)</td></tr>
          <tr><td>প্রবেশ ফি</td><td>জনপ্রতি ২০ টাকা (ছাত্রছাত্রী ৫ টাকা, বিদেশি ৫০০ টাকা)</td></tr>
          <tr><td>দ্রষ্টব্য</td><td>ভবন সংস্কারের কারণে সাময়িক বন্ধ থাকার খবর এসেছে — যাওয়ার আগে বর্তমান অবস্থা যাচাই করে নিন</td></tr>
        </table>
        <a href="https://maps.google.com/?q=Zia+Memorial+Museum+Chittagong" target="_blank" rel="noopener" class="m-map-btn">গুগল ম্যাপে জিয়া স্মৃতি জাদুঘর দেখুন ↗</a>
      </div>
      <div class="m-section">
        <h4>ইতিহাস ও প্রধান আকর্ষণ</h4>
        <p class="m-desc">১৯১৩ সালে ব্রিটিশ আমলে নির্মিত মনোরম দ্বি-তল বিশিষ্ট লাল রঙের এই ভবনটি দীর্ঘদিন চট্টগ্রাম সার্কিট হাউস হিসেবে ব্যবহৃত হয়েছে। ১৯৭১ সালের মহান মুক্তিযুদ্ধ এবং পরবর্তীতে ১৯৮১ সালের ৩০ মে রাষ্ট্রপতি জিয়াউর রহমানের শাহাদাতবরণের ঐতিহাসিক স্মৃতিবিজড়িত এই স্থাপনা। বর্তমানে জাতীয় জাদুঘরের অধীনে এটি পরিচালিত হচ্ছে। এখানে ১৭টি গ্যালারিতে ঐতিহাসিক দলিল, তৎকালীন ব্যবহৃত দুর্লভ আসবাবপত্র, আলোকচিত্র ও চিত্রকর্ম অত্যন্ত সুচারুভাবে সংরক্ষিত রয়েছে।</p>
      </div>
      <div class="m-section">
        <h4>কী কী দেখবেন</h4>
        <ul class="m-list">
          <li>ব্রিটিশ ভিক্টোরিয়ান আমলের লাল ইটের ক্ল্যাসিক্যাল স্থাপত্য</li>
          <li>রাষ্ট্রপতি জিয়াউর রহমানের ব্যবহৃত সামগ্রী ও স্মৃতি গ্যালারি</li>
          <li>১৯৭১ এর মুক্তিযুদ্ধের স্মৃতি ও ঐতিহাসিক নথিপত্র</li>
          <li>পরিপাটি সুসজ্জিত ফুলের বাগান ও ফোয়ারা চত্বর</li>
        </ul>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন</h4>
        <div class="tabs-group" data-group="zia-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="zia-gec">জিইসি মোড় থেকে</button>
            <button class="tab-btn" data-tab="zia-nm">নিউ মার্কেট / কোতোয়ালী</button>
            <button class="tab-btn" data-tab="zia-ag">আগ্রাবাদ / টাইগারপাস</button>
          </div>
          <div class="tab-panel active" data-panel="zia-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি মোড় ➜ ওয়াসা মোড় ➜ কাজীর দেউড়ী মোড় (এম এ আজিজ স্টেডিয়াম গেটের ঠিক বিপরীতে)</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ২.৫ কিমি · ১০–১৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ৩০–৪০ টাকা, সিএনজি ৮০–১০০ টাকা, বাসে ১০–১৫ টাকা (কাজীর দেউড়ী স্টপেজ)।</div>
          </div></div>
          <div class="tab-panel" data-panel="zia-nm"><div class="m-route-box">
            <div><b>রুট:</b> নিউমার্কেট ➜ আমতল ➜ লাভ লেন ➜ জিয়া স্মৃতি জাদুঘর / কাজীর দেউড়ী</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ১.৮ কিমি · ৮–১০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ২৫–৩৫ টাকা, সিএনজি ৬০–৮০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="zia-ag"><div class="m-route-box">
            <div><b>রুট:</b> আগ্রাবাদ ➜ চৌমুহনী ➜ টাইগারপাস ➜ লালখান বাজার ➜ কাজীর দেউড়ী</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৫ কিমি · ১৫–২০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> সিএনজি ১২০–১৫০ টাকা, ১০ নং সিটি বাসে ১৫ টাকা।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  ethnological_museum: `
    <div class="modal-hero">
      <div class="m-eyebrow">দেশের একমাত্র নৃতাত্ত্বিক সংগ্রহশালা · আগ্রাবাদ, ডবলমুরিং</div>
      <h3>জাতিতাত্ত্বিক জাদুঘর (Ethnological Museum)</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>প্রতিষ্ঠা ও উদ্বোধন</td><td>১৯৬৫ সালে প্রতিষ্ঠা, ১৯৭৪ সালে জনসাধারণের জন্য উন্মুক্ত</td></tr>
          <tr><td>বিশেষত্ব</td><td>দক্ষিণ এশিয়ার মাত্র দুটি এবং বাংলাদেশের একমাত্র জাতিতাত্ত্বিক জাদুঘর</td></tr>
          <tr><td>অবস্থান</td><td>বাদামতলী মোড় সংলগ্ন, আগ্রাবাদ বাণিজ্যিক এলাকা, চট্টগ্রাম</td></tr>
          <tr><td>সময়সূচি</td><td>শনিবার–বুধবার: সকাল ১০:০০–বিকাল ৫:০০, শুক্রবার: বিকাল ৩:০০–সন্ধ্যা ৭:০০ (রবিবার সাপ্তাহিক বন্ধ)</td></tr>
          <tr><td>প্রবেশ ফি</td><td>জনপ্রতি ২০ টাকা (ছাত্রছাত্রী ৫ টাকা, বিদেশি নাগরিক ৩০০ টাকা)</td></tr>
        </table>
        <a href="https://maps.google.com/?q=Ethnological+Museum+Chittagong" target="_blank" rel="noopener" class="m-map-btn">গুগল ম্যাপে জাতিতাত্ত্বিক জাদুঘর দেখুন ↗</a>
      </div>
      <div class="m-section">
        <h4>পরিচিতি ও অনন্য সংগ্রহ</h4>
        <p class="m-desc">আগ্রাবাদ বাণিজ্যিক এলাকায় অবস্থিত জাতিতাত্ত্বিক জাদুঘর বাংলাদেশের নৃতাত্ত্বিক বৈচিত্র্যের অমূল্য রত্নভাণ্ডার। এই জাদুঘরে একাধিক গ্যালারিতে বাংলাদেশের বিভিন্ন ক্ষুদ্র নৃগোষ্ঠী (যেমন: চাকমা, মারমা, ত্রিপুরা, গারো, সাঁওতাল, খাসিয়া, মুরং, ম্রো, মণিপুরী ইত্যাদি) এবং ভারত, পাকিস্তান, অস্ট্রেলিয়া ও জার্মানির বিভিন্ন উপজাতির আদিম জীবনধারা, ঐতিহ্যবাহী পোশাক, রুপোর গয়না, শিকারের অস্ত্র, বাদ্যযন্ত্র, গৃহস্থালি তৈজসপত্র ও হস্তশিল্প প্রদর্শিত হয়েছে।</p>
      </div>
      <div class="m-section">
        <h4>কী কী প্রদর্শিত রয়েছে</h4>
        <ul class="m-list">
          <li>বাংলাদেশের পাহাড় ও সমতলের ক্ষুদ্র নৃগোষ্ঠীর লোকজ জীবনধারা</li>
          <li>ঐতিহ্যবাহী তাঁত ও হাতে বোনা পাহাড়ি পোশাক (থামি, পিনন ইত্যাদি)</li>
          <li>বাঁশ, কাঠ ও মাটির প্রাচীন শিকারের অস্ত্র ও তৈজসপত্র</li>
          <li>নৃগোষ্ঠীসমূহের ঐতিহ্যবাহী বাদ্যযন্ত্র ও উৎসবের প্রতিরূপ</li>
        </ul>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন</h4>
        <div class="tabs-group" data-group="ethno-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="ethno-gec">জিইসি / ২ নং গেট</button>
            <button class="tab-btn" data-tab="ethno-nm">নিউ মার্কেট / রেল স্টেশন</button>
            <button class="tab-btn" data-tab="ethno-pat">পতেঙ্গা / বিমানবন্দর</button>
          </div>
          <div class="tab-panel active" data-panel="ethno-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি ➜ লালখান বাজার ➜ টাইগারপাস ➜ চৌমুহনী ➜ আগ্রাবাদ বাদামতলী মোড় (বামে জাদুঘর)</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৫.৫ কিমি · ১৫–২৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> বাসে (১০ নং / ১ নং / ৮ নং) ১৫–২০ টাকা, সিএনজি ১২০–১৫০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="ethno-nm"><div class="m-route-box">
            <div><b>রুট:</b> নিউ মার্কেট / বটতলী রেলওয়ে স্টেশন ➜ কদমতলী ➜ দেওয়ানহাট ➜ আগ্রাবাদ বাদামতলী</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৪ কিমি · ১২–১৮ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ৫০–৭০ টাকা, সিএনজি ৮০–১০০ টাকা, লোকাল টেম্পো / বাস ১০–১৫ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="ethno-pat"><div class="m-route-box">
            <div><b>রুট:</b> পতেঙ্গা বিচ / বিমানবন্দর ➜ ইপিজেড ➜ কাস্টমস মোড় ➜ আগ্রাবাদ এক্সেস রোড সংলগ্ন</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ১২ কিমি · ৩০–৪০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> সরাসরি এয়ারপোর্ট বাস / লোকাল বাসে ২৫–৩৫ টাকা, সিএনজি ২০০–২৫০ টাকা।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  old_railway_building: `
    <div class="modal-hero">
      <div class="m-eyebrow">ঔপনিবেশিক রেল হেরিটেজ · বটতলী স্টেশন ও সিআরবি</div>
      <h3>পুরাতন রেলওয়ে ভবন ও বটতলী স্টেশন</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>প্রতিষ্ঠাকাল</td><td>১৮৯৬ সাল (আসাম-বেঙ্গল রেলওয়ের সদরদপ্তর ও টার্মিনাল)</td></tr>
          <tr><td>স্থাপত্যশৈলী</td><td>ভিক্টোরিয়ান ও গথিক সংমিশ্রিত ব্রিটিশ ঔপনিবেশিক লাল ইটের স্থাপত্য</td></tr>
          <tr><td>অবস্থান</td><td>স্টেশন রোড, বটতলী / সিআরবি এলাকা, কোতোয়ালী, চট্টগ্রাম</td></tr>
          <tr><td>উন্মুক্ত সময়</td><td>বহির্ভাগ দিনরাত উন্মুক্ত (অভ্যন্তরীণ রেল অফিস সকাল ৯:০০–বিকাল ৫:০০)</td></tr>
          <tr><td>প্রবেশ ফি</td><td>সম্পূর্ণ বিনামূল্যে (সবার জন্য উন্মুক্ত চত্বর)</td></tr>
        </table>
        <a href="https://maps.google.com/?q=Old+Railway+Station+Chittagong" target="_blank" rel="noopener" class="m-map-btn">গুগল ম্যাপে পুরাতন রেলওয়ে স্টেশন দেখুন ↗</a>
      </div>
      <div class="m-section">
        <h4>ইতিহাস ও ঐতিহ্য</h4>
        <p class="m-desc">১৮৯৬ সালে ব্রিটিশ আসাম-বেঙ্গল রেলওয়ে (Assam Bengal Railway) কোম্পানি কর্তৃক এই নান্দনিক লাল ভবনটি নির্মিত হয়। ভবনটির সামনে বিশাল শতবর্ষী বটগাছ থাকার কারণে এই এলাকার নামকরণ হয় 'বটতলী'। ভবনের প্রবেশদ্বারে একটি ঐতিহাসিক ব্রিটিশ বাষ্পীয় ইঞ্জিন (Vintage Steam Locomotive Engine No. 1953) উন্মুক্ত প্রদর্শনের জন্য রাখা হয়েছে। ১৯ শতকের শেষের দিকে আসামের চা-বাগান এবং কয়লাখনির পণ্য চট্টগ্রাম বন্দরে পৌঁছানোর জন্য এই রেললাইন ও ভবন ছিল সমগ্র অঞ্চলের প্রধান চালিকাশক্তি।</p>
      </div>
      <div class="m-section">
        <h4>প্রধান দর্শনীয় বিষয়</h4>
        <ul class="m-list">
          <li>ব্রিটিশ ঔপনিবেশিক নান্দনিক আর্চ ও লাল ইটের ক্ল্যাসিক্যাল স্থাপত্য</li>
          <li>১৯৫৩ সালের সংরক্ষিত ঐতিহাসিক স্টিম লোকোমোটিভ বাষ্পীয় ইঞ্জিন</li>
          <li>ঐতিহাসিক বটতলী চত্বর ও সিআরবি রেল হেরিটেজ ওয়াকওয়ে</li>
          <li>উপমহাদেশের প্রাচীনতম রেলপথের স্মারক ও দলিল</li>
        </ul>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন</h4>
        <div class="tabs-group" data-group="rail-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="rail-nm">নিউ মার্কেট থেকে</button>
            <button class="tab-btn" data-tab="rail-gec">জিইসি মোড় থেকে</button>
            <button class="tab-btn" data-tab="rail-ag">আগ্রাবাদ থেকে</button>
          </div>
          <div class="tab-panel active" data-panel="rail-nm"><div class="m-route-box">
            <div><b>রুট:</b> নিউ মার্কেট গোলচত্বর থেকে স্টেশন রোড ধরে মাত্র ৫০০ মিটার পূর্বে বটতলী পুরাতন স্টেশন চত্বর।</div>
            <div><b>দূরত্ব ও সময়:</b> ৫–৭ মিনিট (পায়ে হেঁটে যাওয়া যায়)</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ১৫–২০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="rail-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি ➜ লালখান বাজার ➜ টাইগারপাস ➜ কদমতলী ➜ বটতলী স্টেশন রোড</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৪.৫ কিমি · ১৫–২০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> সিএনজি ১০০–১৩০ টাকা, বাসে ১০–১৫ টাকা (বটতলী স্টপেজ)।</div>
          </div></div>
          <div class="tab-panel" data-panel="rail-ag"><div class="m-route-box">
            <div><b>রুট:</b> আগ্রাবাদ ➜ চৌমুহনী ➜ দেওয়ানহাট ➜ কদমতলী ➜ স্টেশন রোড বটতলী</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৩.৫ কিমি · ১০–১৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ৪০–৬০ টাকা, সিএনজি ৮০–১০০ টাকা।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  bayazid: `
    <div class="modal-hero">
      <div class="m-eyebrow">মাজার ও ঐতিহ্য · নাসিরাবাদ, চট্টগ্রাম</div>
      <h3>বায়েজিদ বোস্তামীর মাজার</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>ক্যাটাগরি</td><td>সুফি মাজার / ঐতিহ্যবাহী দিঘি</td></tr>
          <tr><td>অবস্থান</td><td>নাসিরাবাদ, চট্টগ্রাম</td></tr>
          <tr><td>প্রধান আকর্ষণ</td><td>বিরল বোস্তামী কচ্ছপ (Black Softshell Turtle)</td></tr>
        </table>
        <a href="https://maps.google.com/?q=Bayazid+Bostami+Shrine+Chittagong" target="_blank" rel="noopener" class="m-map-btn">গুগল ম্যাপে বায়েজিদ মাজার দেখুন ↗</a>
      </div>
      <div class="m-section">
        <h4>পরিচিতি</h4>
        <p class="m-desc">নাসিরাবাদের পাহাড়চূড়ায় অবস্থিত এই মাজারে রয়েছে মুঘল আমলের তিন গম্বুজ মসজিদ এবং পাদদেশে বিখ্যাত দিঘি, যেখানে বিশ্বের অতি বিরল প্রজাতির বোস্তামী কচ্ছপ সংরক্ষিত রয়েছে।</p>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন</h4>
        <div class="tabs-group" data-group="bayazid-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="bay-gec">জিইসি মোড় থেকে</button>
            <button class="tab-btn" data-tab="bay-2no">২ নং গেট / মুরাদপুর</button>
            <button class="tab-btn" data-tab="bay-nm">নিউ মার্কেট / কোতোয়ালী</button>
          </div>
          <div class="tab-panel active" data-panel="bay-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি ➜ নাসিরাবাদ সিডিএ এভিনিউ ➜ বায়েজিদ বোস্তামী রোড ➜ মাজার গেট</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৩.৫ কিমি · ১২–১৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ৩৫–৪৫ টাকা, সিএনজি ৮০–১০০ টাকা, বাসে ১০–১৫ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="bay-2no"><div class="m-route-box">
            <div><b>রুট:</b> ২ নং গেট ➜ বায়েজিদ রোড ➜ টেকনিক্যাল মোড় ➜ বায়েজিদ মাজার</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ২.২ কিমি · ৮–১০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ২০–৩০ টাকা, সিএনজি ৫০–৭০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="bay-nm"><div class="m-route-box">
            <div><b>রুট:</b> নিউ মার্কেট ➜ ওয়াসা ➜ জিইসি ➜ নাসিরাবাদ বায়েজিদ মাজার</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৬ কিমি · ২০–২৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> ৩ নং বাসে ১৫–২০ টাকা, সিএনজি ১৩০–১৬০ টাকা।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  cu: `
    <div class="modal-hero">
      <div class="m-eyebrow">পাবলিক বিশ্ববিদ্যালয় · হাটহাজারী, চট্টগ্রাম</div>
      <h3>চট্টগ্রাম বিশ্ববিদ্যালয় (CU)</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>প্রতিষ্ঠা</td><td>১৮ নভেম্বর ১৯৬৬</td></tr>
          <tr><td>আয়তন</td><td>প্রায় ২,৩১২ একর (পাহাড়ি ক্যাম্পাস)</td></tr>
          <tr><td>অনুষদ ও বিভাগ</td><td>১০টি অনুষদ, ৪৮টি বিভাগ</td></tr>
          <tr><td>বিশেষত্ব</td><td>বিখ্যাত বিশ্ববিদ্যালয় শাটল ট্রেন</td></tr>
        </table>
        <a href="https://maps.google.com/?q=University+of+Chittagong" target="_blank" rel="noopener" class="m-map-btn">গুগল ম্যাপে চবি ক্যাম্পাস দেখুন ↗</a>
      </div>
      <div class="m-section">
        <h4>পরিচিতি</h4>
        <p class="m-desc">বাংলাদেশের অন্যতম বৃহত্তম ও নয়নাভিরাম ক্যাম্পাস। পাহাড়, লেক এবং বনাঞ্চলের ভেতর দিয়ে চলা শিক্ষার্থীদের শাটল ট্রেন এই বিশ্ববিদ্যালয়ের স্বতন্ত্র পরিচিতি।</p>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন</h4>
        <div class="tabs-group" data-group="cu-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="cu-train">বটতলী স্টেশন (শাটল ট্রেন)</button>
            <button class="tab-btn" data-tab="cu-murad">মুরাদপুর / অক্সিজেন মোড়</button>
            <button class="tab-btn" data-tab="cu-gec">জিইসি মোড় থেকে</button>
          </div>
          <div class="tab-panel active" data-panel="cu-train"><div class="m-route-box">
            <div><b>রুট:</b> বটতলী পুরাতন রেলওয়ে স্টেশন ➜ ঝাউতলা ➜ ষোলশহর ➜ ফতেয়াবাদ ➜ চবি বিশ্ববিদ্যালয় ক্যাম্পাস</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ২২ কিমি · ৪৫–৫০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> চবি শাটল ট্রেনে শিক্ষার্থীদের জন্য নিয়মিত শিডিউলে যাতায়াত।</div>
          </div></div>
          <div class="tab-panel" data-panel="cu-murad"><div class="m-route-box">
            <div><b>রুট:</b> মুরাদপুর ➜ অক্সিজেন মোড় ➜ হাটহাজারী রোড ➜ চবি ১ নং গেট ➜ জিরো পয়েন্ট</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ১৮ কিমি · ৩৫–৪৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> দ্রুতযান / হাটহাজারী বাসে ২৫–৩৫ টাকা, অক্সিজেন থেকে লোকাল সিএনজি ৪০–৫০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="cu-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি ➜ ২ নং গেট ➜ অক্সিজেন ➜ হাটহাজারী হাইওয়ে ➜ চবি ক্যাম্পাস</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ২০ কিমি · ৪০–৫০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> বাসে ৩৫–৪০ টাকা, সিএনজি রিজার্ভ ৩৫০–৪৫০ টাকা।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  ustc: `
    <div class="modal-hero">
      <div class="m-eyebrow">বেসরকারি বিশ্ববিদ্যালয় · খুলশী / ফয়'স লেক</div>
      <h3>University of Science & Technology Chittagong (USTC)</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>প্রতিষ্ঠা</td><td>১৯৮৯ (জাতীয় অধ্যাপক ড. নুরুল ইসলাম)</td></tr>
          <tr><td>অবস্থান</td><td>জাকির হোসেন রোড, ফয়'স লেক সংলগ্ন</td></tr>
          <tr><td>বিশেষায়িত ক্ষেত্র</td><td>মেডিকেল (IAHS/BBMH), ফার্মেসি, সিএসই, বিবিএ</td></tr>
        </table>
        <a href="https://maps.google.com/?q=USTC+Chittagong" target="_blank" rel="noopener" class="m-map-btn">গুগল ম্যাপে ইউএসটিসি দেখুন ↗</a>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন</h4>
        <div class="tabs-group" data-group="ustc-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="ustc-gec">জিইসি মোড় থেকে</button>
            <button class="tab-btn" data-tab="ustc-ak">একে খান মোড় থেকে</button>
            <button class="tab-btn" data-tab="ustc-nm">নিউ মার্কেট থেকে</button>
          </div>
          <div class="tab-panel active" data-panel="ustc-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি মোড় ➜ জাকির হোসেন রোড ➜ খুলশী হলি ক্রিসেন্ট ও ইউএসটিসি গেট</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ২.৫ কিমি · ৮–১২ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ২৫–৩৫ টাকা, সিএনজি ৬০–৮০ টাকা, বাসে ১০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="ustc-ak"><div class="m-route-box">
            <div><b>রুট:</b> একে খান ➜ অলংকার ➜ জাকির হোসেন রোড ➜ ওয়্যারলেস ➜ ইউএসটিসি</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৩.৫ কিমি · ১০–১৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ৩৫–৪৫ টাকা, সিএনজি ৭০–৯০ টাকা, বাসে ১০–১৫ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="ustc-nm"><div class="m-route-box">
            <div><b>রুট:</b> নিউ মার্কেট ➜ টাইগারপাস ➜ আমবাগান ➜ খুলশী ইউএসটিসি</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৫ কিমি · ১৫–২০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> সিএনজি ১০০–১৩০ টাকা, বাসে ১৫ টাকা।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  agrabad: `
    <div class="modal-hero">
      <div class="m-eyebrow">কেন্দ্রীয় বাণিজ্যিক এলাকা (CBD) · ডবলমুরিং</div>
      <h3>আগ্রাবাদ কমার্শিয়াল এরিয়া</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>ধরন</td><td>সেন্ট্রাল বিজনেস ডিস্ট্রিক্ট (CBD)</td></tr>
          <tr><td>গুরুত্বপূর্ণ প্রতিষ্ঠান</td><td>ওয়ার্ল্ড ট্রেড সেন্টার, চেম্বার অব কমার্স, ব্যাংক হেডকোয়ার্টার্স</td></tr>
        </table>
        <a href="https://maps.google.com/?q=Agrabad+Commercial+Area+Chittagong" target="_blank" rel="noopener" class="m-map-btn">গুগল ম্যাপে আগ্রাবাদ দেখুন ↗</a>
      </div>
      <div class="m-section">
        <h4>পরিচিতি</h4>
        <p class="m-desc">চট্টগ্রামের আধুনিক বাণিজ্যের কেন্দ্রবিন্দু। বন্দরসংলগ্ন হওয়ায় এখানে দেশি-বিদেশি ব্যাংক, বীমা, শিপিং লাইন ও কর্পোরেট হেড অফিস অবস্থিত।</p>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন</h4>
        <div class="tabs-group" data-group="agrabad-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="ag-gec">জিইসি মোড় থেকে</button>
            <button class="tab-btn" data-tab="ag-nm">নিউ মার্কেট থেকে</button>
            <button class="tab-btn" data-tab="ag-ak">এ কে খান / অলংকার</button>
          </div>
          <div class="tab-panel active" data-panel="ag-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি ➜ ওয়াসা ➜ লালখান বাজার ➜ টাইগারপাস ➜ চৌমুহনী ➜ আগ্রাবাদ বাদামতলী</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৫.৫ কিমি · ১৫–২৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> বাসে (১০ নং / ৮ নং) ১৫–২০ টাকা, সিএনজি ১২০–১৫০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="ag-nm"><div class="m-route-box">
            <div><b>রুট:</b> নিউ মার্কেট ➜ কদমতলী ➜ দেওয়ানহাট মোড় ➜ আগ্রাবাদ কমার্শিয়াল এরিয়া</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৩.৫ কিমি · ১০–১৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ৪০–৫০ টাকা, সিএনজি ৮০–১০০ টাকা, বাসে ১০–১৫ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="ag-ak"><div class="m-route-box">
            <div><b>রুট:</b> এ কে খান ➜ অলংকার ➜ পোর্ট কানেক্টিং রোড ➜ নয়া বাজার ➜ আগ্রাবাদ এক্সেস রোড</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৫ কিমি · ১৫–২০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> সিএনজি ১০০–১৩০ টাকা, বাসে ১৫ টাকা।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  port: `
    <div class="modal-hero">
      <div class="m-eyebrow">সমুদ্র বন্দর · কর্ণফুলী মোহনা, পতেঙ্গা</div>
      <h3>চট্টগ্রাম সমুদ্র বন্দর</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>কর্তৃপক্ষ</td><td>চট্টগ্রাম বন্দর কর্তৃপক্ষ (CPA)</td></tr>
          <tr><td>অবস্থান</td><td>কর্ণফুলী নদী ও বঙ্গোপসাগর মোহনা</td></tr>
          <tr><td>বাণিজ্যিক অংশ</td><td>দেশের ৯২%+ সামুদ্রিক বাণিজ্যের প্রধান প্রবেশদ্বার</td></tr>
        </table>
        <a href="https://maps.google.com/?q=Chittagong+Port+Authority" target="_blank" rel="noopener" class="m-map-btn">গুগল ম্যাপে চট্টগ্রাম বন্দর দেখুন ↗</a>
      </div>
      <div class="m-section">
        <h4>অর্থনৈতিক গুরুত্ব</h4>
        <p class="m-desc">প্রাচীন 'পোর্তো গ্রান্দে' থেকে শুরু করে আধুনিক বাংলাদেশের অর্থনৈতিক লাইফলাইন হিসেবে চট্টগ্রাম বন্দর দেশের সিংহভাগ বৈদেশিক বাণিজ্য পরিচালনা করে।</p>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন</h4>
        <div class="tabs-group" data-group="port-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="port-ag">আগ্রাবাদ থেকে</button>
            <button class="tab-btn" data-tab="port-gec">জিইসি মোড় থেকে</button>
            <button class="tab-btn" data-tab="port-nm">নিউ মার্কেট থেকে</button>
          </div>
          <div class="tab-panel active" data-panel="port-ag"><div class="m-route-box">
            <div><b>রুট:</b> আগ্রাবাদ বাদামতলী ➜ কাস্টমস মোড় ➜ বন্দর ভবন ও ১ নং গেট</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৩ কিমি · ৮–১২ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ৩০–৪০ টাকা, সিএনজি ৬০–৮০ টাকা, বাসে ১০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="port-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি ➜ টাইগারপাস ➜ আগ্রাবাদ ➜ কাস্টমস ➜ চট্টগ্রাম বন্দর এলাকা</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৮.৫ কিমি · ২৫–৩৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> সিএনজি ১৮০–২২০ টাকা, ১০ নং বাসে ২০–২৫ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="port-nm"><div class="m-route-box">
            <div><b>রুট:</b> নিউ মার্কেট ➜ স্ট্র্যান্ড রোড / মাঝিরঘাট ➜ সদরঘাট ➜ সল্টগোলা ➜ বন্দর</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৬.৫ কিমি · ২০–৩০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> সিএনজি ১৫০–১৮০ টাকা, বাসে ১৫–২০ টাকা।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  dchill: `
    <div class="modal-hero">
      <div class="m-eyebrow">পাহাড় · পার্ক · সাংস্কৃতিক কেন্দ্র · নন্দনকানন, কোতোয়ালী</div>
      <h3>ডিসি হিল (নজরুল চত্বর)</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>ক্যাটাগরি</td><td>পাহাড়, পার্ক, সাংস্কৃতিক কেন্দ্র</td></tr>
          <tr><td>অবস্থান</td><td>নন্দনকানন, কোতোয়ালী, চট্টগ্রাম</td></tr>
          <tr><td>প্রবেশ মূল্য</td><td>বিনামূল্যে</td></tr>
        </table>
        <a href="https://maps.google.com/?q=DC+Hill+Chittagong" target="_blank" rel="noopener" class="m-map-btn">গুগল ম্যাপে ডিসি হিল দেখুন ↗</a>
      </div>
      <div class="m-section">
        <h4>পরিচিতি</h4>
        <p class="m-desc">ডিসি হিল চট্টগ্রাম শহরের অন্যতম ঐতিহাসিক ও সাংস্কৃতিক কেন্দ্র। পাহাড়ের চূড়ায় বিভাগীয় কমিশনার ও জেলা প্রশাসকের বাসভবন অবস্থিত। শতবর্ষী বৃক্ষ এবং শান্ত পরিবেশের জন্য এটি প্রাতঃভ্রমণ ও পহেলা বৈশাখ উদযাপনে অত্যন্ত সুপরিচিত।</p>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন</h4>
        <div class="tabs-group" data-group="dchill-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="dc-nm">নিউ মার্কেট থেকে</button>
            <button class="tab-btn" data-tab="dc-gec">জিইসি মোড় থেকে</button>
            <button class="tab-btn" data-tab="dc-ag">আগ্রাবাদ থেকে</button>
          </div>
          <div class="tab-panel active" data-panel="dc-nm"><div class="m-route-box">
            <div><b>রুট:</b> নিউ মার্কেট ➜ কোতোয়ালী ➜ বৌদ্ধ মন্দির রোড ➜ ডিসি হিল নজরুল চত্বর গেট</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ১ কিমি · ৫–৭ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ১৫–২০ টাকা, হেঁটে ৮ মিনিট।</div>
          </div></div>
          <div class="tab-panel" data-panel="dc-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি ➜ ওয়াসা ➜ চেরাগী পাহাড় মোড় ➜ ডিসি হিল নন্দনকানন</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৩ কিমি · ১০–১৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ৩০–৪০ টাকা, সিএনজি ৭০–৯০ টাকা, বাসে ১০–১৫ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="dc-ag"><div class="m-route-box">
            <div><b>রুট:</b> আগ্রাবাদ ➜ চৌমুহনী ➜ টাইগারপাস ➜ আমতল ➜ নন্দনকানন ডিসি হিল</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৪ কিমি · ১২–১৬ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> সিএনজি ৯০–১২০ টাকা, বাসে ১৫ টাকা।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  chandanpura: `
    <div class="modal-hero">
      <div class="m-eyebrow">ঐতিহাসিক মসজিদ · চন্দনপুরা, চকবাজার</div>
      <h3>চন্দনপুরা জামে মসজিদ (তাজ মসজিদ / হামিদুল্লাহ খাঁ মসজিদ)</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>প্রতিষ্ঠাকাল ও নির্মাতা</td><td>১৮৭০ খ্রিস্টাব্দ (খাঁ বাহাদুর হামিদুল্লাহ খাঁ)</td></tr>
          <tr><td>স্থাপত্যশৈলী</td><td>মুঘল ও পারস্য কারুকার্যের সংমিশ্রণ (১৫টি গম্বুজ ও বহু মিনার)</td></tr>
          <tr><td>অবস্থান</td><td>সিরাজুদ্দৌলা রোড, চন্দনপুরা, চকবাজার, চট্টগ্রাম</td></tr>
          <tr><td>বিশেষ আকর্ষণ</td><td>মিনারের ওপর পিতলের কারুকাজ ও রঙিন কাচের মোজাইক</td></tr>
        </table>
        <a href="https://maps.google.com/?q=Chandanpura+Mosque+Chittagong" target="_blank" rel="noopener" class="m-map-btn">গুগল ম্যাপে চন্দনপুরা মসজিদ দেখুন ↗</a>
      </div>
      <div class="m-section">
        <h4>পরিচিতি ও অনন্য স্থাপত্য</h4>
        <p class="m-desc">চন্দনপুরা মসজিদ (তাজ মসজিদ) চট্টগ্রামের অন্যতম চোখজুড়ানো ও নান্দনিক মুসলিম স্থাপত্যকীর্তি। ১৮৭০ সালে খাঁ বাহাদুর হামিদুল্লাহ খাঁ এটি নির্মাণ করেন এবং পরবর্তীতে ১৯৪৬–৫০ সালে সংস্কার করা হয়। এর প্রধান আকর্ষণ হলো ছাদজুড়ে বিস্তৃত ১৫টি সুদৃশ্য গম্বুজ এবং অসংখ্য কারুকাজখচিত ছোট-বড় মিনার। এর নির্মাণশৈলী ও রঙের কারণে এটি দেশে-বিদেশে আলোকচিত্রীদের অন্যতম পছন্দের স্থাপত্য।</p>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন</h4>
        <div class="tabs-group" data-group="chandanpura-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="chandan-gec">জিইসি মোড় থেকে</button>
            <button class="tab-btn" data-tab="chandan-nm">নিউ মার্কেট / কোতোয়ালী</button>
            <button class="tab-btn" data-tab="chandan-bh">বহদ্দারহাট / মুরাদপুর</button>
          </div>
          <div class="tab-panel active" data-panel="chandan-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি ➜ মেডিকেল কলেজ ➜ চকবাজার গোলচত্বর ➜ সিরাজুদ্দৌলা রোড চন্দনপুরা মসজিদ</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ২.৫ কিমি · ১০–১৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ২৫–৩৫ টাকা, সিএনজি ৬০–৮০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="chandan-nm"><div class="m-route-box">
            <div><b>রুট:</b> নিউ মার্কেট ➜ আন্দরকিল্লা মোড় ➜ দিদার মার্কেট ➜ সিরাজুদ্দৌলা রোড ➜ চন্দনপুরা</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ২ কিমি · ৮–১২ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ২০–৩০ টাকা, সিএনজি ৫০–৭০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="chandan-bh"><div class="m-route-box">
            <div><b>রুট:</b> বহদ্দারহাট ➜ মুরাদপুর ➜ চকবাজার গোলচত্বর ➜ চন্দনপুরা তাজ মসজিদ</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৩ কিমি · ১২–১৬ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ৩০–৪০ টাকা, সিএনজি ৭০–৯০ টাকা।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  shah_amanat: `
    <div class="modal-hero">
      <div class="m-eyebrow">সুফি সাধক ও মাজার শরিফ · লালদিঘি, কোতোয়ালী</div>
      <h3>হযরত শাহ আমানত (রহ.) মাজার শরিফ</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>আধ্যাত্মিক সাধক</td><td>হযরত শাহ সুফি আমানত খান (রহ.)</td></tr>
          <tr><td>কালপর্ব</td><td>অষ্টাদশ শতাব্দী (চট্টগ্রামের প্রধান সুফি দরগাহ)</td></tr>
          <tr><td>অবস্থান</td><td>জেল রোড, লালদিঘির পূর্ব পাড়, কোতোয়ালী, চট্টগ্রাম</td></tr>
          <tr><td>জিয়ারত সময়</td><td>ফজর থেকে রাত ১১:০০ পর্যন্ত ভক্তদের জন্য উন্মুক্ত</td></tr>
        </table>
        <a href="https://maps.google.com/?q=Shrine+of+Hazrat+Shah+Amanat+Chittagong" target="_blank" rel="noopener" class="m-map-btn">গুগল ম্যাপে শাহ আমানত মাজার দেখুন ↗</a>
      </div>
      <div class="m-section">
        <h4>পরিচিতি ও মাহাত্ম্য</h4>
        <p class="m-desc">চট্টগ্রামকে বলা হয় "বার আউলিয়ার দেশ", যার অন্যতম প্রধান আধ্যাত্মিক প্রাণপুরুষ অষ্টাদশ শতকের মহান সুফি সাধক হযরত শাহ আমানত (রহ.)। তিনি তৎকালীন চট্টগ্রাম জজ আদালতে সাধারণ পেয়াদা হিসেবে চাকরি করতেন এবং গভীর গোপনীয়তায় আধ্যাত্মিক সাধনা করতেন। তাঁর সত্যবাদিতা ও সাধনায় মুগ্ধ হয়ে দেশ-বিদেশের লাখো ধর্মপ্রাণ মানুষ প্রতিদিন এখানে পুণ্য জিয়ারতের উদ্দেশ্যে আগমন করেন।</p>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন</h4>
        <div class="tabs-group" data-group="shah-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="shah-nm">নিউ মার্কেট থেকে</button>
            <button class="tab-btn" data-tab="shah-gec">জিইসি মোড় থেকে</button>
            <button class="tab-btn" data-tab="shah-ag">আগ্রাবাদ থেকে</button>
          </div>
          <div class="tab-panel active" data-panel="shah-nm"><div class="m-route-box">
            <div><b>রুট:</b> নিউ মার্কেট ➜ কোতোয়ালী মোড় ➜ লালদিঘি পাড় ➜ শাহ আমানত মাজার গেট</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ১ কিমি · ৫–৮ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ১৫–২০ টাকা, পায়ে হেঁটে ৮ মিনিট।</div>
          </div></div>
          <div class="tab-panel" data-panel="shah-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি ➜ লালখান বাজার ➜ চেরাগী পাহাড় ➜ আন্দরকিল্লা ➜ লালদিঘি জেল রোড</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৩.৫ কিমি · ১২–১৮ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ৩৫–৫০ টাকা, সিএনজি ৮০–১০০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="shah-ag"><div class="m-route-box">
            <div><b>রুট:</b> আগ্রাবাদ ➜ চৌমুহনী ➜ দেওয়ানহাট ➜ কোতোয়ালী মোড় ➜ লালদিঘি</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৪ কিমি · ১২–১৬ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> সিএনজি ৯০–১২০ টাকা, বাসে ১৫ টাকা।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  garibe_newaz: `
    <div class="modal-hero">
      <div class="m-eyebrow">সুফি মাজার · সিডিএ আবাসিক, হালিশহর</div>
      <h3>হযরত গরিবে নেওয়াজ (রহ.) মাজার</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>ক্যাটাগরি</td><td>সুফি মাজার ও মসজিদ কমপ্লেক্স</td></tr>
          <tr><td>অবস্থান</td><td>সিডিএ আবাসিক এলাকা, হালিশহর, চট্টগ্রাম</td></tr>
          <tr><td>উপযুক্ত সময়</td><td>সকাল ৬:০০ থেকে রাত ১০:০০</td></tr>
        </table>
        <a href="https://maps.google.com/?q=Hazrat+Garib+e+Newaz+Mazar+Chittagong" target="_blank" rel="noopener" class="m-map-btn">গুগল ম্যাপে গরিবে নেওয়াজ মাজার দেখুন ↗</a>
      </div>
      <div class="m-section">
        <h4>পরিচিতি</h4>
        <p class="m-desc">চট্টগ্রামের অন্যতম প্রাচীন সুফি সাধক হযরত শাহ সুফি গরিবে নেওয়াজ (রহ.)-এর পুণ্যভূমি। শত শত বছর ধরে বন্দরনগরী ও উপকূলীয় অঞ্চলের মানুষের কাছে এটি এক পবিত্র আধ্যাত্মিক মিলনস্থল হিসেবে সমাদৃত।</p>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন</h4>
        <div class="tabs-group" data-group="garib-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="garib-ag">আগ্রাবাদ থেকে</button>
            <button class="tab-btn" data-tab="garib-gec">জিইসি মোড় থেকে</button>
            <button class="tab-btn" data-tab="garib-nm">নিউ মার্কেট থেকে</button>
          </div>
          <div class="tab-panel active" data-panel="garib-ag"><div class="m-route-box">
            <div><b>রুট:</b> আগ্রাবাদ এক্সেস রোড ➜ বড়পোল মোড় ➜ হালিশহর সিডিএ এভিনিউ ➜ মাজার গেট</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ২.৫ কিমি · ৮–১২ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ২৫–৩৫ টাকা, সিএনজি ৬০–৮০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="garib-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি ➜ টাইগারপাস ➜ চৌমুহনী ➜ বড়পোল ➜ হালিশহর</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৬.৫ কিমি · ২০–২৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> সিএনজি ১৩০–১৬০ টাকা, বাসে ২০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="garib-nm"><div class="m-route-box">
            <div><b>রুট:</b> নিউ মার্কেট ➜ কদমতলী ➜ আগ্রাবাদ এক্সেস রোড ➜ হালিশহর মাজার</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৫ কিমি · ১৫–২০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> সিএনজি ১০০–১৩০ টাকা, বাসে ১৫ টাকা।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  maizbhandar: `
    <div class="modal-hero">
      <div class="m-eyebrow">ত্বরিকায়ে মাইজভাণ্ডারীয়া কেন্দ্র · ফটিকছড়ি, চট্টগ্রাম</div>
      <h3>মাইজভান্ডার দরবার শরিফ</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>ত্বরিকা ও প্রতিষ্ঠাতা</td><td>ত্বরিকায়ে মাইজভাণ্ডারীয়া · হযরত মাওলানা শাহ সুফি সৈয়দ আহমদ উল্লাহ (ক.)</td></tr>
          <tr><td>অবস্থান</td><td>মাইজভান্ডার গ্রাম, ফটিকছড়ি উপজেলা, চট্টগ্রাম</td></tr>
          <tr><td>সাংস্কৃতিক গুরুত্ব</td><td>মরমী মাইজভান্ডারী গান ও বিশ্বজনীন সুফি মানবপ্রেম</td></tr>
          <tr><td>প্রধান উৎসব</td><td>বার্ষিক ওরশ শরিফ (মাঘ ও ফাল্গুন মাস)</td></tr>
        </table>
        <a href="https://maps.google.com/?q=Maizbhandar+Darbar+Sharif+Fatikchhari" target="_blank" rel="noopener" class="m-map-btn">গুগল ম্যাপে মাইজভান্ডার দরবার দেখুন ↗</a>
      </div>
      <div class="m-section">
        <h4>পরিচিতি ও ঐতিহ্য</h4>
        <p class="m-desc">মাইজভান্ডার দরবার শরিফ বাংলাদেশে কাদিরিয়া তরিকতের আলোকে প্রতিষ্ঠিত অন্যতম প্রধান সুফি ত্বরিকা 'ত্বরিকায়ে মাইজভাণ্ডারীয়া'-র জন্ম ও কেন্দ্রস্থল। প্রতিষ্ঠাতা গাউসুল আজম সৈয়দ আহমদ উল্লাহ মাইজভান্ডারী এবং তাঁর উত্তরসূরি সৈয়দ গোলামুর রহমান বাবাভান্ডারীর আধ্যাত্মিক বাণী ও সর্বজনীন প্রেম বিশ্বজুড়ে সমাদৃত। এই দরবারকে ঘিরে রচিত মরমী মাইজভান্ডারী সঙ্গীত বাংলার লোকসংস্কৃতির এক অনন্য সম্পদ।</p>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন</h4>
        <div class="tabs-group" data-group="maiz-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="maiz-ox">অক্সিজেন মোড় থেকে</button>
            <button class="tab-btn" data-tab="maiz-gec">জিইসি মোড় থেকে</button>
            <button class="tab-btn" data-tab="maiz-bh">বহদ্দারহাট থেকে</button>
          </div>
          <div class="tab-panel active" data-panel="maiz-ox"><div class="m-route-box">
            <div><b>রুট:</b> অক্সিজেন মোড় ➜ চট্টগ্রাম-খাগড়াছড়ি মহাসড়ক ➜ নাজিরহাট বাজার ➜ মাইজভান্ডার দরবার গেট</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৩৫ কিমি · ১–১.৫ ঘণ্টা</div>
            <div><b>যানবাহন ও ভাড়া:</b> বাসে ৫০–৭০ টাকা, সিএনজি রিজার্ভ ৫০০–৭০০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="maiz-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি ➜ ২ নং গেট ➜ অক্সিজেন ➜ ফটিকছড়ি নাজিরহাট ➜ মাইজভান্ডার</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৩৮ কিমি · ১ ঘণ্টা ১৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> সিএনজি রিজার্ভ ৭০০–৯০০ টাকা, বাসে ৭০–৮০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="maiz-bh"><div class="m-route-box">
            <div><b>রুট:</b> বহদ্দারহাট ➜ অক্সিজেন হয়ে সরাসরি ফটিকছড়িগামী বাসে নাজিরহাট নামতে হবে</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৪০ কিমি · ১ ঘণ্টা ২০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> বাসে ৬০–৮০ টাকা, নাজিরহাট থেকে অটোতে ২০ টাকা।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  kaibalyadham: `
    <div class="modal-hero">
      <div class="m-eyebrow">পুণ্য আশ্রম ও রামঠাকুর মন্দির · পাহাড়তলী / আকবর শাহ</div>
      <h3>কৈবল্যধাম আশ্রম (শ্রী শ্রী কৈবল্যধাম)</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>স্মৃতিপীঠ</td><td>শ্রী শ্রী সত্যনারায়ণ ভগবান রামঠাকুর (শ্রীশ্রী রামঠাকুর)</td></tr>
          <tr><td>অবস্থান</td><td>কৈবল্যধাম রোড, আকবর শাহ / পাহাড়তলী, চট্টগ্রাম</td></tr>
          <tr><td>প্রতিষ্ঠাকাল</td><td>১৯৩০-এর দশক (পাহাড়ঘেরা আশ্রম ও দিঘি)</td></tr>
          <tr><td>প্রধান উৎসব</td><td>রামঠাকুরের তিরোভাব ও শুভ আবির্ভাব মহোৎসব</td></tr>
        </table>
        <a href="https://maps.google.com/?q=Kaibalyadham+Ashram+Chittagong" target="_blank" rel="noopener" class="m-map-btn">গুগল ম্যাপে কৈবল্যধাম আশ্রম দেখুন ↗</a>
      </div>
      <div class="m-section">
        <h4>পরিচিতি ও মাহাত্ম্য</h4>
        <p class="m-desc">শ্রী শ্রী কৈবল্যধাম আশ্রম যুগাবতার শ্রীশ্রী রামঠাকুরের স্মৃতিবিজড়িত এক পবিত্র মহাতীর্থ। সবুজ পাহাড় ও ছায়াঘন শান্ত নিসর্গের কোলে অবস্থিত এই আশ্রমে রয়েছে রামঠাকুরের মন্দির, সমাধি ভবন, নাটমন্দির এবং একটি বিশাল দিঘি। শান্তি ও ধ্যানের জন্য দূর-দূরান্ত থেকে ভক্তরা প্রতিদিন এই আশ্রমে আসেন।</p>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন</h4>
        <div class="tabs-group" data-group="kaibalya-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="kaib-ak">এ কে খান / অলংকার থেকে</button>
            <button class="tab-btn" data-tab="kaib-gec">জিইসি মোড় থেকে</button>
            <button class="tab-btn" data-tab="kaib-nm">নিউ মার্কেট থেকে</button>
          </div>
          <div class="tab-panel active" data-panel="kaib-ak"><div class="m-route-box">
            <div><b>রুট:</b> এ কে খান মোড় থেকে পাহাড়তলী কৈবল্যধাম রোডে সরাসরি আশ্রম ফটক</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ১.৫ কিমি · ৫–৮ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ১৫–২৫ টাকা, অটোতে ১০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="kaib-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি ➜ খুলশী জাকির হোসেন রোড ➜ ওয়ারলেস মোড় ➜ একে খান ➜ কৈবল্যধাম গেট</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৫ কিমি · ১৫–২০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ৪৫–৬০ টাকা, সিএনজি ১০০–১৩০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="kaib-nm"><div class="m-route-box">
            <div><b>রুট:</b> নিউ মার্কেট ➜ দেওয়ানহাট ➜ পাহাড়তলী ➜ কৈবল্যধাম আশ্রম রোড</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৭ কিমি · ২০–২৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> বাসে ১৫–২০ টাকা, সিএনজি ১২০–১৫০ টাকা।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  chatteswari: `
    <div class="modal-hero">
      <div class="m-eyebrow">প্রাচীন শক্তিপীঠ ও ঐতিহ্য · মেহেদীবাগ / চকবাজার</div>
      <h3>চট্টেশ্বরী কালী মন্দির</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>ঐতিহাসিক গুরুত্ব</td><td>দেবী সতীর শক্তিপীঠের অংশ ও চট্টগ্রাম নামকরণের মূল স্মারক</td></tr>
          <tr><td>অবস্থান</td><td>চট্টেশ্বরী রোড, মেহেদীবাগ / দামপাড়া সংলগ্ন, চকবাজার, চট্টগ্রাম</td></tr>
          <tr><td>প্রধান পূজা</td><td>শারদীয় দুর্গাপূজা, শ্যামাপূজা ও অমাবস্যা কালীপূজা</td></tr>
        </table>
        <a href="https://maps.google.com/?q=Chatteshwari+Temple+Chittagong" target="_blank" rel="noopener" class="m-map-btn">গুগল ম্যাপে চট্টেশ্বরী মন্দির দেখুন ↗</a>
      </div>
      <div class="m-section">
        <h4>পরিচিতি ও ইতিহাস</h4>
        <p class="m-desc">দেবী দুর্গা বা সতীর শক্তিপীঠ হিসেবে খ্যাত সুপ্রাচীন চট্টেশ্বরী কালী মন্দির। বহু ঐতিহাসিকের মতে, এই অধিষ্ঠাত্রী দেবী চট্টেশ্বরীর নাম অনুসারেই সমগ্র অঞ্চলটির নাম কালক্রমে 'চট্টগ্রাম' বা 'চাটগাঁ' হয়েছে। ১৮ শতকে এই মন্দিরটি বর্তমান স্থাপত্যে রূপ লাভ করে এবং এটি সনাতন ধর্মাবলম্বীদের কাছে অত্যন্ত জাগ্রত ও পবিত্র দেবীস্থান।</p>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন</h4>
        <div class="tabs-group" data-group="chatteswari-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="chatt-gec">জিইসি মোড় থেকে</button>
            <button class="tab-btn" data-tab="chatt-nm">নিউ মার্কেট থেকে</button>
            <button class="tab-btn" data-tab="chatt-chok">চকবাজার থেকে</button>
          </div>
          <div class="tab-panel active" data-panel="chatt-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি ➜ মেডিকেল পূর্ব গেট ➜ চট্টেশ্বরী রোড ➜ মন্দির ফটক</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ১.৫ কিমি · ৫–৮ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ২০–৩০ টাকা, পায়ে হেঁটে ১০ মিনিট।</div>
          </div></div>
          <div class="tab-panel" data-panel="chatt-nm"><div class="m-route-box">
            <div><b>রুট:</b> নিউ মার্কেট ➜ আন্দরকিল্লা ➜ সিরাজুদ্দৌলা রোড ➜ চট্টেশ্বরী মোড়</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ২.৫ কিমি · ৮–১২ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ২৫–৩৫ টাকা, সিএনজি ৬০–৮০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="chatt-chok"><div class="m-route-box">
            <div><b>রুট:</b> চকবাজার গোলচত্বর থেকে চট্টেশ্বরী রোডে সরাসরি মন্দির গেট</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৮০০ মিটার · ৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ১৫–২০ টাকা, হেঁটে ৬ মিনিট।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  medhas_muni: `
    <div class="modal-hero">
      <div class="m-eyebrow">আদি চণ্ডীতীর্থ ও পাহাড় চূড়া · শাকপুরা, বোয়ালখালী</div>
      <h3>মেধস মুনির আশ্রম ও চণ্ডীতীর্থ</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>শাস্ত্রীয় তাৎপর্য</td><td>আদি বাসন্তী দুর্গাপূজার উৎপত্তিস্থল ও শ্রীশ্রী চণ্ডী মাহাত্ম্য ভূমি</td></tr>
          <tr><td>অবস্থান</td><td>করলডেঙ্গা পাহাড়ের চূড়া, শাকপুরা, বোয়ালখালী উপজেলা, চট্টগ্রাম</td></tr>
          <tr><td>প্রধান উৎসব</td><td>বাসন্তী দুর্গাপূজা ও বাৎসরিক তীর্থ মহোৎসব</td></tr>
        </table>
        <a href="https://maps.google.com/?q=Medhas+Muni+Ashram+Boalkhali" target="_blank" rel="noopener" class="m-map-btn">গুগল ম্যাপে মেধস মুনির আশ্রম দেখুন ↗</a>
      </div>
      <div class="m-section">
        <h4>পৌরাণিক মাহাত্ম্য ও নিসর্গ</h4>
        <p class="m-desc">সনাতন ধর্মের শাস্ত্রীয় বিশ্বাস অনুযায়ী, সত্যযুগে মহামুনি মেধস করলডেঙ্গা পাহাড়ের এই পুণ্য চূড়ায় অবস্থান করে রাজা সুরথ এবং বৈশ্য সমাধিকে 'শ্রীশ্রী চণ্ডী' পাঠ শুনিয়েছিলেন এবং এখানেই ভারতীয় উপমহাদেশের প্রথম দেবী দুর্গার 'বাসন্তী পূজা' অনুষ্ঠিত হয়েছিল। পাহাড়ের চূড়ায় অবস্থিত এই মন্দির থেকে কর্ণফুলী নদী ও সবুজ উপত্যকার মনোরম দৃশ্য দেখা যায়।</p>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন</h4>
        <div class="tabs-group" data-group="medhas-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="med-bh">বহদ্দারহাট টার্মিনাল থেকে</button>
            <button class="tab-btn" data-tab="med-gec">জিইসি মোড় থেকে</button>
            <button class="tab-btn" data-tab="med-nm">নিউ মার্কেট / নতুন ব্রিজ</button>
          </div>
          <div class="tab-panel active" data-panel="med-bh"><div class="m-route-box">
            <div><b>রুট:</b> বহদ্দারহাট ➜ কালুরঘাট সেতু পার হয়ে ➜ বোয়ালখালী গোমদণ্ডী বাজার ➜ করলডেঙ্গা পাহাড় মেধস আশ্রম</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ১৮ কিমি · ৪০–৫০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> বাসে ৩০–৪০ টাকা, সিএনজি রিজার্ভ ২৫০–৩৫০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="med-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি ➜ বহদ্দারহাট ➜ বোয়ালখালী করলডেঙ্গা পাহাড় চূড়া</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ২২ কিমি · ৫০–৬০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> সিএনজি ৪০০–৫০০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="med-nm"><div class="m-route-box">
            <div><b>রুট:</b> নিউ মার্কেট ➜ বাকলিয়া নতুন ব্রিজ ➜ কর্ণফুলী ক্রস করে বোয়ালখালী সড়ক হয়ে আশ্রম</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ২০ কিমি · ৪৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> সিএনজি ৩৫০–৪৫০ টাকা।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  nandankanan_temple: `
    <div class="modal-hero">
      <div class="m-eyebrow">ঐতিহাসিক বৌদ্ধ মহাবিহার · নন্দনকানন, কোতোয়ালী</div>
      <h3>নন্দনকানন বৌদ্ধ মন্দির ও বিহার</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>প্রতিষ্ঠাকাল</td><td>১৮৮৯ খ্রিস্টাব্দ</td></tr>
          <tr><td>অবস্থান</td><td>বৌদ্ধ মন্দির রোড, নন্দনকানন, কোতোয়ালী, চট্টগ্রাম</td></tr>
          <tr><td>পবিত্র নিদর্শন</td><td>ভগবান বুদ্ধের পবিত্র কেশধাতু ও প্রাচীন শ্বেতপাথরের বুদ্ধমূর্তি</td></tr>
          <tr><td>প্রধান উৎসব</td><td>বৈশাখী পূর্ণিমা, প্রবারণা পূর্ণিমা ও কঠিন চীবর দান</td></tr>
        </table>
        <a href="https://maps.google.com/?q=Nandankanan+Buddhist+Temple+Chittagong" target="_blank" rel="noopener" class="m-map-btn">গুগল ম্যাপে নন্দনকানন বৌদ্ধ মন্দির দেখুন ↗</a>
      </div>
      <div class="m-section">
        <h4>পরিচিতি ও ঐতিহ্য</h4>
        <p class="m-desc">চট্টগ্রাম শহরের কেন্দ্রস্থলে অবস্থিত নন্দনকানন বৌদ্ধ মন্দির দেশের অন্যতম প্রাচীন ও প্রধান বৌদ্ধ ধর্মীয় শিক্ষা ও সংস্কৃতির পীঠস্থান। ১৮৮৯ সালে প্রতিষ্ঠিত এই বিহারে সংরক্ষিত রয়েছে ভগবান বুদ্ধের পবিত্র স্মৃতিচিহ্ন, প্রাচীন পালি ভাষার দুর্লভ পুথি এবং একটি সমৃদ্ধ পাঠাগার। পূর্ণিমা উৎসবসমূহে হাজার হাজার উপাসক-উপাসিকা এখানে পঞ্চশীল ও অষ্টাঙ্গমার্গ প্রার্থনায় অংশ নেন।</p>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন</h4>
        <div class="tabs-group" data-group="nandan-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="nand-nm">নিউ মার্কেট থেকে</button>
            <button class="tab-btn" data-tab="nand-gec">জিইসি মোড় থেকে</button>
            <button class="tab-btn" data-tab="nand-ag">আগ্রাবাদ থেকে</button>
          </div>
          <div class="tab-panel active" data-panel="nand-nm"><div class="m-route-box">
            <div><b>রুট:</b> নিউ মার্কেট ➜ কোতোয়ালী মোড় ➜ বৌদ্ধ মন্দির রোড নন্দনকানন</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৮০০ মিটার · ৫–৭ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ১৫–২০ টাকা, পায়ে হেঁটে ৬ মিনিট।</div>
          </div></div>
          <div class="tab-panel" data-panel="nand-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি ➜ ওয়াসা ➜ চেরাগী পাহাড় ➜ নন্দনকানন বৌদ্ধ মন্দির</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৩ কিমি · ১০–১৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ৩০–৪০ টাকা, সিএনজি ৭০–৯০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="nand-ag"><div class="m-route-box">
            <div><b>রুট:</b> আগ্রাবাদ ➜ দেওয়ানহাট ➜ টাইগারপাস ➜ নন্দনকানন</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৩.৫ কিমি · ১২–১৬ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ৪০–৫০ টাকা, সিএনজি ৮০–১০০ টাকা।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  kattali_bihar: `
    <div class="modal-hero">
      <div class="m-eyebrow">ধ্যানকেন্দ্র ও বিহার · দক্ষিণ কাট্টলী, পাহাড়তলী</div>
      <h3>কাট্টলী শান্তিধাম বিহার</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>ক্যাটাগরি</td><td>বৌদ্ধ বিহার ও আন্তর্জাতিক ধ্যানকেন্দ্র</td></tr>
          <tr><td>অবস্থান</td><td>দক্ষিণ কাট্টলী, পাহাড়তলী সংলগ্ন, চট্টগ্রাম</td></tr>
          <tr><td>পরিবেশ</td><td>ছায়াঘন বৃক্ষরাজি ও শান্ত ধ্যানমগ্ন পরিবেশ</td></tr>
        </table>
        <a href="https://maps.google.com/?q=Kattali+Shantidham+Bihar+Chittagong" target="_blank" rel="noopener" class="m-map-btn">গুগল ম্যাপে কাট্টলী শান্তিধাম বিহার দেখুন ↗</a>
      </div>
      <div class="m-section">
        <h4>পরিচিতি</h4>
        <p class="m-desc">বন্দরনগরীর পাহাড়তলী-কাট্টলী অঞ্চলের বৌদ্ধ সম্প্রদায়ের অন্যতম সুপ্রাচীন ও ঐতিহ্যবাহী বিহার। এখানে ধ্যানকেন্দ্র, ভিক্ষু সংঘের আবাস এবং ধর্মীয় শিক্ষাকেন্দ্র রয়েছে। কোলাহলমুক্ত শান্ত পরিবেশে অবস্থিত এই বিহারে দূর-দূরান্ত থেকে মানুষ ধ্যান ও প্রার্থনায় অংশ নিতে আসেন।</p>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন</h4>
        <div class="tabs-group" data-group="kattali-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="kat-ak">অলংকার / এ কে খান থেকে</button>
            <button class="tab-btn" data-tab="kat-gec">জিইসি মোড় থেকে</button>
            <button class="tab-btn" data-tab="kat-ag">আগ্রাবাদ থেকে</button>
          </div>
          <div class="tab-panel active" data-panel="kat-ak"><div class="m-route-box">
            <div><b>রুট:</b> অলংকার মোড় ➜ ডিটি রোড ➜ কাট্টলী শান্তিধাম বিহার রোড</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ২ কিমি · ৫–৮ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ২০–৩০ টাকা, সিএনজি ৪০–৫০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="kat-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি ➜ জাকির হোসেন রোড ➜ অলংকার ➜ কাট্টলী</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৫.৫ কিমি · ১৫–২০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> সিএনজি ১০০–১৩০ টাকা, বাসে ১৫ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="kat-ag"><div class="m-route-box">
            <div><b>রুট:</b> আগ্রাবাদ ➜ পোর্ট কানেক্টিং রোড ➜ নয়া বাজার ➜ কাট্টলী শান্তিধাম</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৪.৫ কিমি · ১২–১৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> সিএনজি ৮০–১০০ টাকা, রিকশায় ৪০–৫০ টাকা।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  mohamuni_bihar: `
    <div class="modal-hero">
      <div class="m-eyebrow">ঐতিহাসিক বৌদ্ধ মহাতীর্থ ও মেলা · রাউজান, চট্টগ্রাম</div>
      <h3>মহামুনি বৌদ্ধ বিহার ও শতবর্ষী মেলা</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>নির্মাণ সাল ও স্থাপত্য</td><td>১৮১৩ খ্রিস্টাব্দ (মিয়ানমারের আরাকান মহামুনি মূর্তির আদলে)</td></tr>
          <tr><td>অবস্থান</td><td>মহামুনি গ্রাম, পাহাড়তলী ইউনিয়ন, রাউজান উপজেলা, চট্টগ্রাম</td></tr>
          <tr><td>প্রধান আকর্ষণ</td><td>শতবর্ষী ঐতিহ্যবাহী "মহামুনি মেলা" (চৈত্র সংক্রান্তি ও বৈসাবি)</td></tr>
        </table>
        <a href="https://maps.google.com/?q=Mohamuni+Buddhist+Temple+Raozan" target="_blank" rel="noopener" class="m-map-btn">গুগল ম্যাপে মহামুনি বিহার দেখুন ↗</a>
      </div>
      <div class="m-section">
        <h4>পরিচিতি ও শতবর্ষী মেলা</h4>
        <p class="m-desc">১৮১৩ সালে নির্মিত এবং ১৮০৫ সালে বার্মা (মিয়ানমার) থেকে আনা পবিত্র মহামুনি বুদ্ধমূর্তির আদলে প্রতিষ্ঠিত ঐতিহাসিক ও আন্তর্জাতিক খ্যাতিসম্পন্ন বৌদ্ধ বিহার। প্রতি বছর চৈত্র সংক্রান্তি ও বিজু উপলক্ষে এখানে অনুষ্ঠিত হয় শতবর্ষী ঐতিহ্যবাহী "মহামুনি মেলা", যা সমগ্র দেশের বৌদ্ধ ও সর্বজনীন লোকজ সংস্কৃতির এক বিশাল মহামিলনমেলা।</p>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন</h4>
        <div class="tabs-group" data-group="mohamuni-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="moha-bh">বহদ্দারহাট বাস টার্মিনাল</button>
            <button class="tab-btn" data-tab="moha-gec">জিইসি মোড় থেকে</button>
            <button class="tab-btn" data-tab="moha-nm">নিউ মার্কেট / চট্টগ্রাম স্টেশন</button>
          </div>
          <div class="tab-panel active" data-panel="moha-bh"><div class="m-route-box">
            <div><b>রুট:</b> বহদ্দারহাট ➜ কাপ্তাই রোড ➜ চুয়েট গেটের নিকটস্থ রাউজান পাহাড়তলী বাজার ➜ মহামুনি বিহার গেট</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ২৪ কিমি · ৪৫–৫৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> বাসে ৪০–৫০ টাকা, সিএনজি রিজার্ভ ৩৫০–৪৫০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="moha-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি ➜ ২ নং গেট ➜ বহদ্দারহাট ➜ রাউজান মহামুনি</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ২৭ কিমি · ৫০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> সিএনজি ৫০০–৬০০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="moha-nm"><div class="m-route-box">
            <div><b>রুট:</b> স্টেশন ➜ বহদ্দারহাট ➜ কাপ্তাই বাসে মহামুনি স্টপেজ</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ২৯ কিমি · ১ ঘণ্টা</div>
            <div><b>যানবাহন ও ভাড়া:</b> মোট বাস ভাড়া ৬০–৭০ টাকা।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  holy_rosary_cathedral: `
    <div class="modal-hero">
      <div class="m-eyebrow">ঐতিহাসিক পর্তুগিজ ক্যাথলিক ক্যাথেড্রাল · পাথরঘাটা, কোতোয়ালী</div>
      <h3>ক্যাথেড্রাল অব আওয়ার লেডি অব দ্য হোলি রোজারি</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>প্রতিষ্ঠাকাল</td><td>১৮৯৪ খ্রিস্টাব্দ (আর্চডায়োসিস অব চট্টগ্রাম প্রধান গির্জা)</td></tr>
          <tr><td>অবস্থান</td><td>পাথরঘাটা, ব্যান্ডেল রোড, কোতোয়ালী, চট্টগ্রাম</td></tr>
          <tr><td>ঐতিহাসিক পটভূমি</td><td>১৫৩৭ সালে পর্তুগিজ মিশনারি ও বণিকদের আগমনের স্মারক</td></tr>
          <tr><td>প্রধান উৎসব</td><td>পবিত্র বড়দিন (২৫ ডিসেম্বর) ও শুভ ইস্টার সানডে</td></tr>
        </table>
        <a href="https://maps.google.com/?q=Our+Lady+of+the+Holy+Rosary+Cathedral+Chittagong" target="_blank" rel="noopener" class="m-map-btn">গুগল ম্যাপে পাথরঘাটা গির্জা দেখুন ↗</a>
      </div>
      <div class="m-section">
        <h4>ইতিহাস ও স্থাপত্য</h4>
        <p class="m-desc">১৫৩৭ সালে পর্তুগিজ নাবিকদের আগমনের স্মৃতিবিজড়িত পাথরঘাটায় ১৮৯৪ সালে প্রতিষ্ঠিত হয় চট্টগ্রামের এই প্রধান ক্যাথলিক ক্যাথেড্রাল গির্জা। তৎকালীন আর্চবিশপ এবং পর্তুগিজ মিশনারিদের ঐতিহাসিক স্মৃতি বহন করছে এই প্রাচীন স্থাপত্য। প্রতি বছর ২৫ ডিসেম্বর বড়দিন (Christmas) এবং ইস্টারে এখানে আলোকোজ্জ্বল প্রার্থনানুষ্ঠান ও মেলা অনুষ্ঠিত হয়।</p>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন</h4>
        <div class="tabs-group" data-group="rosary-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="ros-nm">নিউ মার্কেট থেকে</button>
            <button class="tab-btn" data-tab="ros-gec">জিইসি মোড় থেকে</button>
            <button class="tab-btn" data-tab="ros-ag">আগ্রাবাদ থেকে</button>
          </div>
          <div class="tab-panel active" data-panel="ros-nm"><div class="m-route-box">
            <div><b>রুট:</b> নিউ মার্কেট ➜ কোতোয়ালী মোড় ➜ ফিরিঙ্গি বাজার ➜ পাথরঘাটা ব্যান্ডেল রোড</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ১.৮ কিমি · ৮–১০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ২০–৩০ টাকা, সিএনজি ৫০–৭০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="ros-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি ➜ ওয়াসা ➜ চেরাগী পাহাড় ➜ আন্দরকিল্লা ➜ পাথরঘাটা গির্জা</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৪ কিমি · ১৫–২০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ৪০–৫০ টাকা, সিএনজি ৯০–১২০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="ros-ag"><div class="m-route-box">
            <div><b>রুট:</b> আগ্রাবাদ ➜ মাঝিরঘাট ➜ ফিরিঙ্গি বাজার ➜ পাথরঘাটা</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৩.৫ কিমি · ১০–১৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ৩৫–৪৫ টাকা, সিএনজি ৭০–৯০ টাকা।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  st_marys_church: `
    <div class="modal-hero">
      <div class="m-eyebrow">ঐতিহাসিক ক্যাথলিক চার্চ · জামালখান, কোতোয়ালী</div>
      <h3>জামালখান সেন্ট মেরিজ ক্যাথলিক চার্চ</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>অবস্থান</td><td>সেন্ট মেরিজ স্কুল সংলগ্ন, জামালখান রোড, কোতোয়ালী, চট্টগ্রাম</td></tr>
          <tr><td>ক্যাটাগরি</td><td>ঐতিহাসিক খ্রিস্টীয় চার্চ ও শিক্ষা প্রতিষ্ঠান চত্বর</td></tr>
          <tr><td>পরিবেশ</td><td>মনোরম শান্ত আঙিনা ও ঐতিহাসিক বেল টাওয়ার</td></tr>
        </table>
        <a href="https://maps.google.com/?q=St+Marys+Church+Jamalkhan+Chittagong" target="_blank" rel="noopener" class="m-map-btn">গুগল ম্যাপে সেন্ট মেরিজ চার্চ দেখুন ↗</a>
      </div>
      <div class="m-section">
        <h4>পরিচিতি</h4>
        <p class="m-desc">চট্টগ্রামের অন্যতম পরিচ্ছন্ন ও সাংস্কৃতিক এলাকা জামালখানে অবস্থিত শতবর্ষী সেন্ট মেরিজ ক্যাথলিক চার্চ। এটি জামালখান রোড ও সেন্ট মেরিজ স্কুলের পাশেই অবস্থিত। চার্চের ঘণ্টাঘর, নান্দনিক স্থাপত্য এবং শান্ত পরিপাটি আঙিনা চট্টগ্রামবাসীর কাছে অত্যন্ত প্রিয়।</p>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন</h4>
        <div class="tabs-group" data-group="mary-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="mary-gec">জিইসি মোড় থেকে</button>
            <button class="tab-btn" data-tab="mary-nm">নিউ মার্কেট থেকে</button>
            <button class="tab-btn" data-tab="mary-chok">চকবাজার থেকে</button>
          </div>
          <div class="tab-panel active" data-panel="mary-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি ➜ ওয়াসা মোড় ➜ কাজীর দেউড়ী ➜ জামালখান সেন্ট মেরিজ চার্চ</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ২ কিমি · ৮–১০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ২০–৩০ টাকা, সিএনজি ৫০–৭০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="mary-nm"><div class="m-route-box">
            <div><b>রুট:</b> নিউ মার্কেট ➜ আমতল ➜ চেরাগী পাহাড় মোড় ➜ জামালখান রোড</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ১.৫ কিমি · ৬–৮ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ১৫–২৫ টাকা, হেঁটে ১০ মিনিট।</div>
          </div></div>
          <div class="tab-panel" data-panel="mary-chok"><div class="m-route-box">
            <div><b>রুট:</b> চকবাজার ➜ প্যারেড কর্নার ➜ জামালখান চত্বর ➜ সেন্ট মেরিজ চার্চ</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ১.২ কিমি · ৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ১৫–২০ টাকা, হেঁটে ৭ মিনিট।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  banshkhali_beach: `
    <div class="modal-hero">
      <div class="m-eyebrow">অবারিত সমুদ্র উপকূল ও ঝাউবন · বাঁশখালী, চট্টগ্রাম</div>
      <h3>বাঁশখালী সমুদ্র সৈকত (বাহারছড়া ও খানখানাবাদ)</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>দৈর্ঘ্য ও অবস্থান</td><td>প্রায় ৩৭ কিমি দীর্ঘ উপকূলরেখা, বাঁশখালী উপজেলা</td></tr>
          <tr><td>প্রধান আকর্ষণ</td><td>ঘন ঝাউবন, লাল কাঁকড়ার অবাধ বিচরণ, নির্জন বালুকাবেলা ও সূর্যাস্ত</td></tr>
          <tr><td>প্রবেশ মূল্য</td><td>বিনামূল্যে (সবার জন্য উন্মুক্ত)</td></tr>
        </table>
        <a href="https://maps.google.com/?q=Banshkhali+Sea+Beach+Chattogram" target="_blank" rel="noopener" class="m-map-btn">গুগল ম্যাপে বাঁশখালী সৈকত দেখুন ↗</a>
      </div>
      <div class="m-section">
        <h4>পরিচিতি ও প্রাকৃতিক সৌন্দর্য</h4>
        <p class="m-desc">বাঁশখালী সমুদ্র সৈকত বাংলাদেশের অন্যতম দীর্ঘ ও কোলাহলমুক্ত প্রাকৃতিক সমুদ্র সৈকত। কক্সবাজার বা পতেঙ্গার মতো অতিরিক্ত ভিড় না থাকায় এখানে নির্জন সমুদ্রের গর্জন, বিস্তীর্ণ ঝাউবনের ছায়া এবং সূর্যাস্তের অসাধারণ রূপ উপভোগ করা যায়। সৈকতজুড়ে লাল কাঁকড়ার দৃষ্টিনন্দন আলপনা পর্যটকদের মুগ্ধ করে।</p>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন</h4>
        <div class="tabs-group" data-group="bansh-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="bansh-nb">নতুন ব্রিজ (কর্ণফুলী) থেকে</button>
            <button class="tab-btn" data-tab="bansh-gec">জিইসি মোড় থেকে</button>
            <button class="tab-btn" data-tab="bansh-ag">আগ্রাবাদ থেকে</button>
          </div>
          <div class="tab-panel active" data-panel="bansh-nb"><div class="m-route-box">
            <div><b>রুট:</b> কর্ণফুলী নতুন ব্রিজ টার্মিনাল ➜ পিএবি রোড ➜ বাঁশখালী গুণাগরী / চাম্বল বাজার ➜ বাহারছড়া বিচ</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৩৫ কিমি · ১–১.৫ ঘণ্টা</div>
            <div><b>যানবাহন ও ভাড়া:</b> বাসে ৫০–৭০ টাকা, গুণাগরী থেকে সিএনজি ৩০–৪০ টাকা (জনপ্রতি)।</div>
          </div></div>
          <div class="tab-panel" data-panel="bansh-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি ➜ লালখান বাজার ➜ নতুন ব্রিজ ➜ বাঁশখালী সমুদ্র সৈকত</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৩৮ কিমি · ১ ঘণ্টা ২০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> সিএনজি রিজার্ভ ৭০০–৯০০ টাকা, বাস ও অটো মিলিয়ে মোট ৮০–১০০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="bansh-ag"><div class="m-route-box">
            <div><b>রুট:</b> আগ্রাবাদ ➜ মাঝিরঘাট ➜ নতুন ব্রিজ হয়ে বাঁশখালীগামী বাসে</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৩৬ কিমি · ১ ঘণ্টা ১৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> বাসে ৬০–৮০ টাকা, সিএনজি রিজার্ভ ৭৫০–৯৫০ টাকা।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  mohamaya_lake: `
    <div class="modal-hero">
      <div class="m-eyebrow">লেক · কায়াকিং · পাহাড়ি ঝর্ণা · মিরসরাই, চট্টগ্রাম</div>
      <h3>মহামায়া লেক ও কায়াকিং পয়েন্ট</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>আয়তন ও মর্যাদা</td><td>দেশের দ্বিতীয় বৃহত্তম কৃত্রিম হ্রদ (প্রায় ১১ বর্গ কিলোমিটার)</td></tr>
          <tr><td>অবস্থান</td><td>দুর্গাপুর ইউনিয়ন, মিরসরাই (ঢাকা-চট্টগ্রাম হাইওয়ে সংলগ্ন)</td></tr>
          <tr><td>অ্যাক্টিভিটি</td><td>কায়াকিং (Kayaking), ইঞ্জিন বোট ভ্রমণ, পাহাড়ি ট্রেইল ও ক্যাম্পিং</td></tr>
          <tr><td>সময়সূচি ও ফি</td><td>সকাল ৯:০০–সন্ধ্যা ৬:০০ · প্রবেশ ফি ২০ টাকা · কায়াকিং ২০০–৩০০ টাকা/ঘণ্টা</td></tr>
        </table>
        <a href="https://maps.google.com/?q=Mohamaya+Lake+Mirsharai" target="_blank" rel="noopener" class="m-map-btn">গুগল ম্যাপে মহামায়া লেক দেখুন ↗</a>
      </div>
      <div class="m-section">
        <h4>পরিচিতি ও রোমাঞ্চ</h4>
        <p class="m-desc">সবুজ পাহাড়ের কোল ঘেঁষে তৈরি মহামায়া লেক তরুণ ও রোমাঞ্চপ্রিয় ভ্রমণকারীদের শীর্ষ পছন্দের স্থান। কাপ্তাই লেকের মতোই শান্ত পাহাড়ি পানির খাঁড়িতে কায়াকিং করার অভিজ্ঞতা অত্যন্ত রোমাঞ্চকর। লেকের শেষ প্রান্তে রয়েছে একটি গোপন পাহাড়ি ঝর্ণা, যেখানে শুধু ইঞ্জিন বোটে করে পৌঁছানো যায়।</p>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন</h4>
        <div class="tabs-group" data-group="moha-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="moha-ak">এ কে খান / অলংকার থেকে</button>
            <button class="tab-btn" data-tab="moha-gec">জিইসি মোড় থেকে</button>
            <button class="tab-btn" data-tab="moha-sit">সীতাকুণ্ড বাজার থেকে</button>
          </div>
          <div class="tab-panel active" data-panel="moha-ak"><div class="m-route-box">
            <div><b>রুট:</b> এ কে খান ➜ ঢাকা-চট্টগ্রাম মহাসড়ক ➜ সীতাকুণ্ড ➜ মিরসরাই ঠাকুরদীঘি বাজার ➜ মহামায়া ফটক</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৪৫ কিমি · ১ ঘণ্টা ১৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> চয়েস / উত্তরা বাসে ৬০–৮০ টাকা (ঠাকুরদীঘি), বাজার থেকে সিএনজি ২০ টাকা (মহামায়া গেট)।</div>
          </div></div>
          <div class="tab-panel" data-panel="moha-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি ➜ অলংকার ➜ মিরসরাই ঠাকুরদীঘি ➜ মহামায়া লেক</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৫০ কিমি · ১ ঘণ্টা ২৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> সিএনজি রিজার্ভ ৭০০–৯০০ টাকা, বাসে ৭০–৯০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="moha-sit"><div class="m-route-box">
            <div><b>রুট:</b> সীতাকুণ্ড বাজার ➜ ছোট দারোগাহাট ➜ মিরসরাই ঠাকুরদীঘি মোড়</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ১৫ কিমি · ২০–২৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> বাসে ২০–৩০ টাকা, লোকাল সিএনজি ৩০–৪০ টাকা।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  karnaphuli_naval: `
    <div class="modal-hero">
      <div class="m-eyebrow">নদী তীর ও জাহাজের ভিউ · পতেঙ্গা, চট্টগ্রাম</div>
      <h3>কর্ণফুলী নদী তীর ও নেভাল একাডেমি</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>অবস্থান</td><td>বাংলাদেশ নেভাল একাডেমি সংলগ্ন, পতেঙ্গা, চট্টগ্রাম</td></tr>
          <tr><td>প্রধান আকর্ষণ</td><td>কর্ণফুলী মোহনা, কার্গো ও যুদ্ধজাহাজ ভিউ, সান্ধ্যকালীন আড্ডা ও ক্র্যাব ফ্রাই</td></tr>
          <tr><td>প্রবেশ মূল্য</td><td>বিনামূল্যে (সবার জন্য উন্মুক্ত)</td></tr>
        </table>
        <a href="https://maps.google.com/?q=Bangladesh+Naval+Academy+Patenga" target="_blank" rel="noopener" class="m-map-btn">গুগল ম্যাপে নেভাল রোড দেখুন ↗</a>
      </div>
      <div class="m-section">
        <h4>পরিচিতি</h4>
        <p class="m-desc">কর্ণফুলী নদী ও বঙ্গোপসাগরের সঙ্গমস্থলে অবস্থিত এই অঞ্চলটি সান্ধ্যকালীন ভ্রমণের জন্য শহরের সবচেয়ে প্রাণবন্ত জায়গা। নদীর তীরে বসে সূর্যাস্ত দেখা, জাহাজ চলাচলের দৃশ্য এবং গরম গরম কাঁকড়া ও রূপচাঁদা মাছ ভাজা উপভোগ করতে প্রতিদিন হাজার হাজার মানুষ এখানে আসেন।</p>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন</h4>
        <div class="tabs-group" data-group="naval-ac-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="n-ac-gec">জিইসি মোড় থেকে</button>
            <button class="tab-btn" data-tab="n-ac-nm">নিউ মার্কেট থেকে</button>
            <button class="tab-btn" data-tab="n-ac-pat">পতেঙ্গা বিচ থেকে</button>
          </div>
          <div class="tab-panel active" data-panel="n-ac-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি ➜ টাইগারপাস ➜ আগ্রাবাদ ➜ কাস্টমস ➜ সিমেন্ট ক্রসিং ➜ নেভাল একাডেমি রোড</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ১৪ কিমি · ৪০–৫০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> ১০ নং সিটি বাসে ৩০–৪০ টাকা, সিএনজি ২৫০–৩৫০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="n-ac-nm"><div class="m-route-box">
            <div><b>রুট:</b> নিউ মার্কেট ➜ আগ্রাবাদ ➜ ইপিজেড ➜ সিমেন্ট ক্রসিং ➜ নেভাল গেট</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ১২ কিমি · ৩৫–৪৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> লোকাল বাসে ২৫–৩৫ টাকা, সিএনজি ২২০–৩০০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="n-ac-pat"><div class="m-route-box">
            <div><b>রুট:</b> মূল পতেঙ্গা সৈকত থেকে নদীমুখী ওয়াকওয়ে ধরে নেভাল রোড</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ২ কিমি · ৫–৮ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ২০–৩০ টাকা, হেঁটে ১৫ মিনিট।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  tigerpass_hill: `
    <div class="modal-hero">
      <div class="m-eyebrow">ঐতিহাসিক পাহাড়ি চত্বর ও গিরিপথ · টাইগারপাস, কোতোয়ালী</div>
      <h3>টাইগার পাস টিলা ও ড্রাইভওয়ে</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>অবস্থান</td><td>টাইগারপাস ইন্টারসেকশন, লালখান বাজার ও কদমতলীর সংযোগস্থল</td></tr>
          <tr><td>বিশেষত্ব</td><td>পাহাড় কেটে তৈরি আঁকাবাঁকা চার লেন সড়ক, ঐতিহাসিক বাঘের ভাস্কর্য ও বাটালি হিল তোরণ</td></tr>
          <tr><td>প্রবেশ মূল্য</td><td>উন্মুক্ত সড়ক ও ড্রাইভওয়ে</td></tr>
        </table>
        <a href="https://maps.google.com/?q=Tigerpass+Intersection+Chattogram" target="_blank" rel="noopener" class="m-map-btn">গুগল ম্যাপে টাইগারপাস দেখুন ↗</a>
      </div>
      <div class="m-section">
        <h4>ইতিহাস ও নান্দনিকতা</h4>
        <p class="m-desc">ব্রিটিশ আমলে গভীর পাহাড়ি বনজঙ্গলে বাঘের অবাধ বিচরণের কারণে এই গিরিপথের নাম হয় 'টাইগার পাস'। বর্তমানে এটি বন্দরনগরীর সবচেয়ে সুন্দর ও ছায়াঘন পাহাড়ি রাস্তা। সবুজ পাহাড় কেটে তৈরি মসৃণ সড়ক, লাল ইটের সিআরবি হেরিটেজ এলাকা এবং বাটালি হিলের পাদদেশ একে ড্রাইভ ও সান্ধ্য ভ্রমণের অন্যতম আকর্ষণীয় স্পটে রূপ দিয়েছে।</p>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন</h4>
        <div class="tabs-group" data-group="tp-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="tp-gec">জিইসি মোড় থেকে</button>
            <button class="tab-btn" data-tab="tp-nm">নিউ মার্কেট থেকে</button>
            <button class="tab-btn" data-tab="tp-ag">আগ্রাবাদ থেকে</button>
          </div>
          <div class="tab-panel active" data-panel="tp-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি ➜ লালখান বাজার ফ্লাইওভারের পাশ দিয়ে ➜ টাইগারপাস মোড়</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ২ কিমি · ৫–৮ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ২০–৩০ টাকা, বাসে ১০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="tp-nm"><div class="m-route-box">
            <div><b>রুট:</b> নিউ মার্কেট ➜ কদমতলী মোড় ➜ টাইগারপাস চত্বর</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ২ কিমি · ৬–৮ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ২০–২৫ টাকা, হেঁটে ১২ মিনিট।</div>
          </div></div>
          <div class="tab-panel" data-panel="tp-ag"><div class="m-route-box">
            <div><b>রুট:</b> আগ্রাবাদ ➜ চৌমুহনী ➜ দেওয়ানহাট ➜ টাইগারপাস</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৩ কিমি · ৮–১০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ২৫–৩৫ টাকা, বাসে ১০ টাকা।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  napittachora: `
    <div class="modal-hero">
      <div class="m-eyebrow">ঝর্ণা · অ্যাডভেঞ্চার ট্রেইল · মিরসরাই, চট্টগ্রাম</div>
      <h3>নাপিত্তাছড়া ঝর্ণা ও ক্যাসকেড ট্রেইল</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>ঝর্ণার সংখ্যা</td><td>৩টি প্রধান ঝর্ণা (কুপিকাটাকুম, মিঠাছড়া ও বাঘবিয়ান)</td></tr>
          <tr><td>অবস্থান</td><td>খৈয়াছড়া ইউনিয়ন, মিরসরাই, চট্টগ্রাম</td></tr>
          <tr><td>ট্রেকিং সময়</td><td>যাওয়া-আসা মিলিয়ে প্রায় ৩–৪ ঘণ্টা</td></tr>
          <tr><td>কঠিনতা স্তর</td><td>মাঝারি অ্যাডভেঞ্চার</td></tr>
        </table>
        <a href="https://maps.google.com/?q=Napittachora+Waterfall+Mirsharai" target="_blank" rel="noopener" class="m-map-btn">গুগল ম্যাপে নাপিত্তাছড়া দেখুন ↗</a>
      </div>
      <div class="m-section">
        <h4>পরিচিতি ও ট্রেইল বৈশিষ্ট্য</h4>
        <p class="m-desc">নাপিত্তাছড়া ট্রেইল মিরসরাইয়ের পাহাড়ি অঞ্চলের অন্যতম উত্তেজনাপূর্ণ ট্রেইল। ঝিরিপথ বেয়ে একটু এগোলেই একে একে দেখা মেলে কুপিকাটাকুম, মিঠাছড়া এবং খাড়া পাহাড় থেকে আছড়ে পড়া বিশাল বাঘবিয়ান ঝর্ণা। পাথুরে গুহা, স্বচ্ছ শীতল পানির প্রবাহ এবং বুনো প্রকৃতির মেলবন্ধন এই ট্রেইলের প্রধান শক্তি।</p>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন</h4>
        <div class="tabs-group" data-group="napi-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="napi-ak">অলংকার / এ কে খান থেকে</button>
            <button class="tab-btn" data-tab="napi-gec">জিইসি মোড় থেকে</button>
            <button class="tab-btn" data-tab="napi-sit">সীতাকুণ্ড বাজার থেকে</button>
          </div>
          <div class="tab-panel active" data-panel="napi-ak"><div class="m-route-box">
            <div><b>রুট:</b> এ কে খান ➜ ঢাকা-চট্টগ্রাম হাইওয়ে ➜ সীতাকুণ্ড ➜ মিরসরাইয়ের নয়নপুর বাজার ➜ নাপিত্তাছড়া ট্রেইল শুরু</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৪৫ কিমি · ১ ঘণ্টা ১৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> বাসে ৭০–৯০ টাকা (নয়নপুর বাজার), বাজার থেকে পূর্বদিকে রেলগেট পার হয়ে হেঁটে ট্রেইল।</div>
          </div></div>
          <div class="tab-panel" data-panel="napi-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি ➜ অলংকার কাউন্টার ➜ মিরসরাই নয়নপুর বাজার</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৫০ কিমি · ১ ঘণ্টা ৩০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> সিএনজি রিজার্ভ ৮০০–১০০০ টাকা, বাসে ৮০–১০০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="napi-sit"><div class="m-route-box">
            <div><b>রুট:</b> সীতাকুণ্ড বাজার ➜ ছোট দারোগাহাট ➜ নয়নপুর বাজার</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ১২ কিমি · ১৫–২০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> বাসে ২০–৩০ টাকা, লোকাল অটোতে ২৫–৩৫ টাকা।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  sahasradhara: `
    <div class="modal-hero">
      <div class="m-eyebrow">ঝর্ণা · ট্রেইল · সীতাকুণ্ড, চট্টগ্রাম</div>
      <h3>সহস্রধারা ঝর্ণা ও ট্রেইল</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>অবস্থান</td><td>সীতাকুণ্ড ইকোপার্কের পাহাড়ি উপত্যকা, সীতাকুণ্ড, চট্টগ্রাম</td></tr>
          <tr><td>প্রকৃতি</td><td>পাথুরে খাড়া পাহাড় বেয়ে নেমে আসা বহুধারার প্রাকৃতিক জলপ্রপাত</td></tr>
          <tr><td>সেরা সময়</td><td>বর্ষাকাল ও শরৎকাল (জুলাই–নভেম্বর)</td></tr>
        </table>
        <a href="https://maps.google.com/?q=Sahasradhara+Waterfall+Sitakunda" target="_blank" rel="noopener" class="m-map-btn">গুগল ম্যাপে সহস্রধারা দেখুন ↗</a>
      </div>
      <div class="m-section">
        <h4>পরিচিতি ও সৌন্দর্য</h4>
        <p class="m-desc">সীতাকুণ্ডের চিরসবুজ গভীর পাহাড়ের ভেতর থেকে নেমে আসা সহস্রধারা ঝর্ণা এক মনোরম প্রাকৃতিক উপহার। বর্ষার দিনে পাহাড়ের বুক চিরে শত শত ধারায় জলরাশি নেমে আসে বলেই এর নামকরণ সহস্রধারা। চারপাশের ঘন বনাঞ্চল ও পাখির কলকাকলি ট্রেইলটিকে অত্যন্ত শান্ত ও উপভোগ্য করে তোলে।</p>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন</h4>
        <div class="tabs-group" data-group="sahasra-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="sah-ak">এ কে খান / অলংকার থেকে</button>
            <button class="tab-btn" data-tab="sah-gec">জিইসি মোড় থেকে</button>
            <button class="tab-btn" data-tab="sah-sit">সীতাকুণ্ড স্টেশন / বাজার</button>
          </div>
          <div class="tab-panel active" data-panel="sah-ak"><div class="m-route-box">
            <div><b>রুট:</b> এ কে খান ➜ ঢাকা-চট্টগ্রাম মহাসড়ক ➜ সীতাকুণ্ড ইকোপার্ক গেট ➜ সহস্রধারা ট্রেইল</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৩৫ কিমি · ৪৫–৫৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> বাসে ৫০–৭০ টাকা, ইকোপার্কের ভেতর সিএনজি/জিপ বা হেঁটে ট্রেইল।</div>
          </div></div>
          <div class="tab-panel" data-panel="sah-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি ➜ একে খান ➜ সীতাকুণ্ড ইকোপার্ক ➜ সহস্রধারা</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৪০ কিমি · ১ ঘণ্টা</div>
            <div><b>যানবাহন ও ভাড়া:</b> সিএনজি রিজার্ভ ৬৫০–৮০০ টাকা, বাসে ৭০–৮০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="sah-sit"><div class="m-route-box">
            <div><b>রুট:</b> সীতাকুণ্ড স্টেশন / বাজার থেকে ইকোপার্ক ফটক ➜ পাহাড়ি সড়ক ধরে সহস্রধারা</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৪ কিমি · ১৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ২০–৩০ টাকা, সিএনজি ৮০–১০০ টাকা।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  suptadhara: `
    <div class="modal-hero">
      <div class="m-eyebrow">ঝর্ণা · সীতাকুণ্ড ইকোপার্ক, চট্টগ্রাম</div>
      <h3>সুপ্তধারা ঝর্ণা</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>অবস্থান</td><td>সীতাকুণ্ড বোটানিক্যাল গার্ডেন ও ইকোপার্কের অভ্যন্তরে</td></tr>
          <tr><td>বিশেষত্ব</td><td>সুউচ্চ পাহাড় থেকে সোজা ক্যাসকেড পুলে পতিত জলপ্রপাত</td></tr>
          <tr><td>সুবিধা</td><td>পাকা সিঁড়িপথ ও পর্যবেক্ষণ শেড রয়েছে</td></tr>
        </table>
        <a href="https://maps.google.com/?q=Suptadhara+Waterfall+Sitakunda" target="_blank" rel="noopener" class="m-map-btn">গুগল ম্যাপে সুপ্তধারা দেখুন ↗</a>
      </div>
      <div class="m-section">
        <h4>পরিচিতি</h4>
        <p class="m-desc">সীতাকুণ্ড ইকোপার্কের অন্যতম প্রধান আকর্ষণ সুপ্তধারা ঝর্ণা। শীতকালে শান্ত ও সুপ্ত থাকলেও বর্ষাকালে এর গর্জন ও তীব্র জলস্রোত পর্যটকদের মুগ্ধ করে। ইকোপার্কের মূল রাস্তা থেকে পাহাড়ি সিঁড়ি বেয়ে নামলেই এই অনিন্দ্যসুন্দর ঝর্ণার দেখা মেলে।</p>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন</h4>
        <div class="tabs-group" data-group="supta-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="sup-ak">এ কে খান / অলংকার থেকে</button>
            <button class="tab-btn" data-tab="sup-gec">জিইসি মোড় থেকে</button>
            <button class="tab-btn" data-tab="sup-sit">সীতাকুণ্ড বাজার থেকে</button>
          </div>
          <div class="tab-panel active" data-panel="sup-ak"><div class="m-route-box">
            <div><b>রুট:</b> এ কে খান ➜ ঢাকা-চট্টগ্রাম হাইওয়ে ➜ সীতাকুণ্ড ইকোপার্ক মূল গেট ➜ সুপ্তধারা ভিউ পয়েন্ট</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৩৩ কিমি · ৪৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> বাসে ৫০–৬০ টাকা, পার্কের প্রবেশ ফি ২০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="sup-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি ➜ অলংকার ➜ সীতাকুণ্ড ইকোপার্ক</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৩৭ কিমি · ৫০–৬০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> সিএনজি রিজার্ভ ৬০০–৮০০ টাকা, বাসে ৬৫–৭৫ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="sup-sit"><div class="m-route-box">
            <div><b>রুট:</b> সীতাকুণ্ড বাজার থেকে রিকশায় ইকোপার্ক গেট ➜ পাকা পাহাড়ি পথে সুপ্তধারা সিঁড়ি</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ২.৫ কিমি · ৮ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ১৫–২০ টাকা।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  jhorjhori: `
    <div class="modal-hero">
      <div class="m-eyebrow">রোমাঞ্চকর বন্য ট্রেইল ও ক্যানিয়ন · পন্থিছিলা, সীতাকুণ্ড</div>
      <h3>ঝরঝরি ঝর্ণা ট্রেইল (মূর্তি ঝর্ণা ও কুপিকাটাকুম)</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>অবস্থান</td><td>পন্থিছিলা বাজার, সীতাকুণ্ড, চট্টগ্রাম</td></tr>
          <tr><td>আকর্ষণ</td><td>ঝরঝরি ঝর্ণা, খাড়া পাথুরে ক্যানিয়ন ও গোপন মূর্তি ঝর্ণা</td></tr>
          <tr><td>ট্রেকিং দূরত্ব</td><td>প্রায় ৬ কিমি (যাওয়া-আসা ৪ ঘণ্টা)</td></tr>
          <tr><td>কঠিনতা</td><td>চ্যালেঞ্জিং ও রোমাঞ্চকর</td></tr>
        </table>
        <a href="https://maps.google.com/?q=Jhorjhori+Trail+Panthichila+Sitakunda" target="_blank" rel="noopener" class="m-map-btn">গুগল ম্যাপে ঝরঝরি ট্রেইল দেখুন ↗</a>
      </div>
      <div class="m-section">
        <h4>পরিচিতি ও ট্রেইল বিবরণ</h4>
        <p class="m-desc">সীতাকুণ্ডের অপেক্ষাকৃত কম পরিচিত অথচ সবচেয়ে খাঁটি ও রোমাঞ্চকর ট্রেইল হলো ঝরঝরি ট্রেইল। পন্থিছিলা রেললাইন পার হয়ে পাহাড়ি ঝিরিপথ ধরে হাঁটতে হয়। ট্রেইলের শুরুতে পাওয়া যায় ঝরঝরি ঝর্ণা, এরপর খাঁড়া পাথুরে পিচ্ছিল পিচ্ছিল ক্যানিয়ন ও গভীর খাঁড়ি পেরিয়ে পৌঁছানো যায় দৃষ্টিনন্দন মূর্তি ঝর্ণায়।</p>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন</h4>
        <div class="tabs-group" data-group="jhor-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="jhor-ak">এ কে খান / অলংকার থেকে</button>
            <button class="tab-btn" data-tab="jhor-gec">জিইসি মোড় থেকে</button>
            <button class="tab-btn" data-tab="jhor-sit">সীতাকুণ্ড বাজার থেকে</button>
          </div>
          <div class="tab-panel active" data-panel="jhor-ak"><div class="m-route-box">
            <div><b>রুট:</b> অলংকার ➜ ঢাকা-চট্টগ্রাম হাইওয়ে ➜ সীতাকুণ্ডের পন্থিছিলা বাজার ➜ রেললাইন পার হয়ে ট্রেইল মুখ</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৩৬ কিমি · ৫০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> লোকাল বাসে ৫০–৭০ টাকা (পন্থিছিলা বাজার স্টপেজ)।</div>
          </div></div>
          <div class="tab-panel" data-panel="jhor-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি ➜ একে খান ➜ সীতাকুণ্ড পন্থিছিলা</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৪০ কিমি · ১ ঘণ্টা</div>
            <div><b>যানবাহন ও ভাড়া:</b> সিএনজি ৬৫০–৮০০ টাকা, বাসে ৭০–৮০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="jhor-sit"><div class="m-route-box">
            <div><b>রুট:</b> সীতাকুণ্ড বাজার থেকে অটো বা লোকাল বাসে পন্থিছিলা বাজার</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৫ কিমি · ৮–১০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> অটো / বাসে ১০–১৫ টাকা।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  sitakunda_ecopark: `
    <div class="modal-hero">
      <div class="m-eyebrow">বোটানিক্যাল গার্ডেন ও ইকো পার্ক · সীতাকুণ্ড, চট্টগ্রাম</div>
      <h3>সীতাকুণ্ড বোটানিক্যাল গার্ডেন ও ইকো পার্ক</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>প্রতিষ্ঠা ও আয়তন</td><td>২০০১ সাল · প্রায় ১,৯৯৮ একর পাহাড়ি বনাঞ্চল (দেশের প্রথম ইকোপার্ক)</td></tr>
          <tr><td>অবস্থান</td><td>ঢাকা-চট্টগ্রাম মহাসড়ক সংলগ্ন, সীতাকুণ্ড, চট্টগ্রাম</td></tr>
          <tr><td>প্রধান আকর্ষণ</td><td>অর্কিড হাউস, সুপ্তধারা ও সহস্রধারা ঝর্ণা, ওয়াচ টাওয়ার, পাহাড়ি ড্রাইভওয়ে ও পিকনিক স্পট</td></tr>
          <tr><td>সময়সূচি ও ফি</td><td>প্রতিদিন সকাল ৮:৩০–বিকাল ৫:৩০ · প্রবেশ ফি ২০ টাকা</td></tr>
        </table>
        <a href="https://maps.google.com/?q=Sitakunda+Botanical+Garden+and+Eco+Park" target="_blank" rel="noopener" class="m-map-btn">গুগল ম্যাপে ইকোপার্ক দেখুন ↗</a>
      </div>
      <div class="m-section">
        <h4>পরিচিতি ও জীববৈচিত্র্য</h4>
        <p class="m-desc">সীতাকুণ্ড বোটানিক্যাল গার্ডেন ও ইকোপার্ক বাংলাদেশের প্রথম প্রতিষ্ঠিত ইকোপার্ক। চন্দ্রনাথ পাহাড়ের কোলে গড়ে ওঠা এই পার্কে রয়েছে শত শত প্রজাতির দেশি-বিদেশি ঔষধি ও ফলদ বৃক্ষ, অর্কিডের দুর্লভ সংগ্রহশালা, দুটি চিরস্রোতা ঝর্ণা এবং কৃত্রিম হ্রদ। পরিবার-পরিজন নিয়ে নিরাপদ ও স্বাচ্ছন্দ্যময় পিকনিকের জন্য এটি দারুণ উপযোগী।</p>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন</h4>
        <div class="tabs-group" data-group="sita-eco-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="se-ak">এ কে খান / অলংকার থেকে</button>
            <button class="tab-btn" data-tab="se-gec">জিইসি মোড় থেকে</button>
            <button class="tab-btn" data-tab="se-sit">সীতাকুণ্ড বাজার / স্টেশন</button>
          </div>
          <div class="tab-panel active" data-panel="se-ak"><div class="m-route-box">
            <div><b>রুট:</b> এ কে খান ➜ ঢাকা-চট্টগ্রাম মহাসড়ক ➜ সীতাকুণ্ড পৌর সভার পূর্বে ইকোপার্ক ফটক</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৩৩ কিমি · ৪৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> উত্তরা / চয়েস বাসে ৫০–৬০ টাকা (ইকোপার্ক গেট)।</div>
          </div></div>
          <div class="tab-panel" data-panel="se-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি ➜ অলংকার ➜ সীতাকুণ্ড ইকোপার্ক</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৩৮ কিমি · ৫০–৬০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> সিএনজি রিজার্ভ ৬০০–৮০০ টাকা, বাসে ৭০–৮০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="se-sit"><div class="m-route-box">
            <div><b>রুট:</b> সীতাকুণ্ড বাজার বা রেল স্টেশন থেকে সোজা ইকোপার্ক মূল গেট</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ২ কিমি · ৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ১৫–২০ টাকা, অটোতে ১০ টাকা।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  banshkhali_ecopark: `
    <div class="modal-hero">
      <div class="m-eyebrow">ইকো পার্ক · ঝুলন্ত সেতু · কৃত্রিম হ্রদ · বাঁশখালী, চট্টগ্রাম</div>
      <h3>বাঁশখালী ইকো পার্ক ও ঝুলন্ত সেতু</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>অবস্থান</td><td>জঙ্গল চাম্বল ও পুঁইছড়ি, বাঁশখালী উপজেলা, চট্টগ্রাম</td></tr>
          <tr><td>প্রধান আকর্ষণ</td><td>বামের ছড়া ও ডানের ছড়া লেক, সুদীর্ঘ ঝুলন্ত সেতু (Hanging Bridge), স্পিডবোটিং ও প্যাডেল বোট</td></tr>
          <tr><td>সময়সূচি ও ফি</td><td>সকাল ৯:০০–বিকাল ৫:৩০ · প্রবেশ ফি ৩০ টাকা</td></tr>
        </table>
        <a href="https://maps.google.com/?q=Banshkhali+Eco+Park+Chattogram" target="_blank" rel="noopener" class="m-map-btn">গুগল ম্যাপে বাঁশখালী ইকোপার্ক দেখুন ↗</a>
      </div>
      <div class="m-section">
        <h4>পরিচিতি ও নিসর্গ</h4>
        <p class="m-desc">পাহাড়ের খাঁজে খাঁজে বিশাল জলরাশি এবং লেকের ওপর নির্মিত দেশের অন্যতম দীর্ঘ মনোমুগ্ধকর ঝুলন্ত সেতুর জন্য বাঁশখালী ইকোপার্ক অত্যন্ত সুপরিচিত। এখানে প্যাডেল বোটে করে লেক ঘোরা, ওয়াচ টাওয়ার থেকে চারপাশের সবুজ অরণ্য ও দূর সমুদ্রের আভাস দেখা যায়।</p>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন</h4>
        <div class="tabs-group" data-group="bansh-eco-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="be-nb">নতুন ব্রিজ (কর্ণফুলী) থেকে</button>
            <button class="tab-btn" data-tab="be-gec">জিইসি মোড় থেকে</button>
            <button class="tab-btn" data-tab="be-ag">আগ্রাবাদ থেকে</button>
          </div>
          <div class="tab-panel active" data-panel="be-nb"><div class="m-route-box">
            <div><b>রুট:</b> নতুন ব্রিজ বাস টার্মিনাল ➜ পিএবি হাইওয়ে ➜ বাঁশখালী চাম্বল বাজার ➜ বামের ছড়া ইকোপার্ক ফটক</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৪২ কিমি · ১ ঘণ্টা ৩০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> বাসে ৬০–৮০ টাকা, চাম্বল বাজার থেকে সিএনজি ৩০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="be-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি ➜ লালখান বাজার ➜ নতুন ব্রিজ ➜ বাঁশখালী ইকোপার্ক</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৪৫ কিমি · ১ ঘণ্টা ৪০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> সিএনজি রিজার্ভ ৮০০–১০০০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="be-ag"><div class="m-route-box">
            <div><b>রুট:</b> আগ্রাবাদ ➜ মাঝিরঘাট ➜ নতুন ব্রিজ হয়ে বাঁশখালীগামী বাসে</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৪৩ কিমি · ১ ঘণ্টা ৩৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> বাসে ৭০–৯০ টাকা।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  hazarikhil: `
    <div class="modal-hero">
      <div class="m-eyebrow">বন্যপ্রাণ অভয়ারণ্য · ট্রি-টপ অ্যাডভেঞ্চার ট্রেইল · ফটিকছড়ি</div>
      <h3>হাজারীখীল বন্যপ্রাণ অভয়ারণ্য</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>আয়তন</td><td>প্রায় ২,৯০০ হেক্টর সংরক্ষিত চিরসবুজ পাহাড়ি বনভূমি</td></tr>
          <tr><td>অবস্থান</td><td>ভুজপুর ইউনিয়ন, ফটিকছড়ি উপজেলা, চট্টগ্রাম</td></tr>
          <tr><td>প্রধান আকর্ষণ</td><td>ট্রি-টপ অ্যাডভেঞ্চার ট্রেইল (Tree Top Trail), জিপলাইন, ঝুলন্ত সেতু, তাঁবু ক্যাম্পিং ও বন্যপ্রাণী দর্শন</td></tr>
          <tr><td>সময়সূচি ও ফি</td><td>সকাল ৮:৩০–বিকাল ৫:০০ · প্রবেশ ফি ২০–৩০ টাকা (অ্যাক্টিভিটি আলাদা)</td></tr>
        </table>
        <a href="https://maps.google.com/?q=Hazarikhil+Wildlife+Sanctuary+Fatikchhari" target="_blank" rel="noopener" class="m-map-btn">গুগল ম্যাপে হাজারীখীল দেখুন ↗</a>
      </div>
      <div class="m-section">
        <h4>পরিচিতি ও অ্যাডভেঞ্চার</h4>
        <p class="m-desc">হাজারীখীল বন্যপ্রাণ অভয়ারণ্য প্রকৃতিপ্রেমী ও রোমাঞ্চপ্রিয় ট্রেকারদের জন্য এক অনন্য স্বর্গরাজ্য। এটি বানর, মায়া হরিণ, উল্লুক, অজগর এবং শতাধিক প্রজাতির পাখির নিরাপদ আশ্রয়স্থল। গাছের চূড়া দিয়ে তৈরি রোমাঞ্চকর 'ট্রি-টপ ট্রেইল' ও জিপলাইন এখানকার প্রধান উন্মাদনা।</p>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন</h4>
        <div class="tabs-group" data-group="haza-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="haz-ox">অক্সিজেন মোড় থেকে</button>
            <button class="tab-btn" data-tab="haz-gec">জিইসি মোড় থেকে</button>
            <button class="tab-btn" data-tab="haz-bh">বহদ্দারহাট থেকে</button>
          </div>
          <div class="tab-panel active" data-panel="haz-ox"><div class="m-route-box">
            <div><b>রুট:</b> অক্সিজেন মোড় ➜ চট্টগ্রাম-খাগড়াছড়ি হাইওয়ে ➜ নাজিরহাট বাজার ➜ কাজীরহাট ➜ হাজারীখীল গেট</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৪৫ কিমি · ১ ঘণ্টা ২০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> বাসে ৬০–৮০ টাকা, নাজিরহাট থেকে সিএনজি ৫০–৭০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="haz-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি ➜ ২ নং গেট ➜ অক্সিজেন ➜ ফটিকছড়ি হাজারীখীল</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৪৮ কিমি · ১ ঘণ্টা ৩০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> সিএনজি রিজার্ভ ৮০০–১১০০ টাকা, বাসে ৭০–৯০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="haz-bh"><div class="m-route-box">
            <div><b>রুট:</b> বহদ্দারহাট ➜ অক্সিজেন হয়ে খাগড়াছড়িগামী বাসে কাজীরহাট মোড় ➜ হাজারীখীল</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৫০ কিমি · ১ ঘণ্টা ৩৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> বাসে ৭০–৯০ টাকা, সিএনজি ৩০ টাকা।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  naval_road: `
    <div class="modal-hero">
      <div class="m-eyebrow">সাগর ও নদী মোহনা রোড · পতেঙ্গা, চট্টগ্রাম</div>
      <h3>নেভাল রোড ও কর্ণফুলী মোহনা ভিউ</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>অবস্থান</td><td>এয়ারপোর্ট রোড, বাংলাদেশ নেভাল একাডেমি সংলগ্ন, পতেঙ্গা, চট্টগ্রাম</td></tr>
          <tr><td>প্রধান আকর্ষণ</td><td>মসৃণ ড্রাইভওয়ে, জাহাজের আলো ঝলমলে দৃশ্য, সামুদ্রিক ঠাণ্ডা বাতাস ও ক্র্যাব ফ্রাই</td></tr>
          <tr><td>প্রবেশ মূল্য</td><td>উন্মুক্ত সড়ক (বিনামূল্যে)</td></tr>
        </table>
        <a href="https://maps.google.com/?q=Naval+Road+Patenga+Chattogram" target="_blank" rel="noopener" class="m-map-btn">গুগল ম্যাপে নেভাল রোড দেখুন ↗</a>
      </div>
      <div class="m-section">
        <h4>পরিচিতি</h4>
        <p class="m-desc">পতেঙ্গার নেভাল রোড চট্টগ্রামবাসীর অন্যতম প্রিয় সান্ধ্য মিলনমেলা। একপাশে কর্ণফুলী নদীর শান্ত মোহনায় নোঙর করা দেশি-বিদেশি কার্গো জাহাজ, অন্যপাশে সুসজ্জিত নেভাল ঘাঁটি। বিকেলে ঠাণ্ডা বাতাসে হাঁটাহাঁটি, বাদাম ও চা খাওয়া কিংবা গরম গরম কাঁকড়া ও রূপচাঁদা ফ্রাইয়ের লোভনীয় স্বাদ নিতে এখানে মানুষের ঢল নামে।</p>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন</h4>
        <div class="tabs-group" data-group="naval-rd-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="nrd-gec">জিইসি মোড় থেকে</button>
            <button class="tab-btn" data-tab="nrd-nm">নিউ মার্কেট থেকে</button>
            <button class="tab-btn" data-tab="nrd-ag">আগ্রাবাদ থেকে</button>
          </div>
          <div class="tab-panel active" data-panel="nrd-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি ➜ টাইগারপাস ➜ আগ্রাবাদ ➜ কাস্টমস ➜ সিমেন্ট ক্রসিং ➜ নেভাল রোড</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ১৪ কিমি · ৪০–৫০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> ১০ নং সিটি বাসে ৩০–৪০ টাকা, সিএনজি ২৫০–৩৫০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="nrd-nm"><div class="m-route-box">
            <div><b>রুট:</b> নিউ মার্কেট ➜ আগ্রাবাদ ➜ ইপিজেড ➜ সিমেন্ট ক্রসিং ➜ নেভাল রোড</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ১২ কিমি · ৩৫–৪৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> লোকাল বাসে ২৫–৩৫ টাকা, সিএনজি ২৫০–৩০০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="nrd-ag"><div class="m-route-box">
            <div><b>রুট:</b> বাদামতলী ➜ কাস্টমস ➜ সিমেন্ট ক্রসিং ➜ নেভাল একাডেমি রোড</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৭.৫ কিমি · ২০–২৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> বাসে ১৫–২০ টাকা, সিএনজি ১৮০–২২০ টাকা।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  ctg_zoo: `
    <div class="modal-hero">
      <div class="m-eyebrow">চিড়িয়াখানা ও এভিয়ারি · ফয়'স লেক, খুলশী</div>
      <h3>চট্টগ্রাম চিড়িয়াখানা (Chittagong Zoo)</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>প্রতিষ্ঠা ও আয়তন</td><td>১৯৮৯ সাল · প্রায় ৬ একর মনোরম পাহাড়ি ভূমি</td></tr>
          <tr><td>অবস্থান</td><td>জাকির হোসেন রোড, ফয়'স লেক প্রধান গেট সংলগ্ন, খুলশী, চট্টগ্রাম</td></tr>
          <tr><td>প্রধান আকর্ষণ</td><td>বিরল সাদা বাঘ (White Tiger), রয়েল বেঙ্গল টাইগার, সিংহ, জেব্রা, ভাল্লুক, চিত্রা হরিণ ও সুবিশাল পক্ষিশালা (Aviary)</td></tr>
          <tr><td>সময়সূচি ও ফি</td><td>প্রতিদিন সকাল ৯:০০–সন্ধ্যা ৬:০০ · প্রবেশ ফি ৭০ টাকা</td></tr>
        </table>
        <a href="https://maps.google.com/?q=Chittagong+Zoo+Khulshi" target="_blank" rel="noopener" class="m-map-btn">গুগল ম্যাপে চিড়িয়াখানা দেখুন ↗</a>
      </div>
      <div class="m-section">
        <h4>পরিচিতি ও গৌরব</h4>
        <p class="m-desc">চট্টগ্রাম চিড়িয়াখানা দেশের অন্যতম সুপরিচালিত ও জনপ্রিয় বন্যপ্রাণী সংরক্ষণ কেন্দ্র। পাহাড়ের প্রাকৃতিক ঢালে অবস্থিত এই চিড়িয়াখানায় দেশের একমাত্র সফল প্রজননকৃত বিরল সাদা বাঘ রয়েছে। এছাড়া বিশাল এভিয়ারি, কুমির পার্ক ও চিত্রা হরিণের অবাধ বিচরণের কারণে এটি শিশু ও পরিবারের অন্যতম প্রধান আনন্দের ঠিকানা।</p>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন</h4>
        <div class="tabs-group" data-group="zoo-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="zoo-gec">জিইসি মোড় থেকে</button>
            <button class="tab-btn" data-tab="zoo-nm">নিউ মার্কেট / কোতোয়ালী</button>
            <button class="tab-btn" data-tab="zoo-ak">একে খান / অলংকার</button>
          </div>
          <div class="tab-panel active" data-panel="zoo-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি মোড় ➜ খুলশী জাকির হোসেন রোড ➜ হলি ক্রিসেন্ট ➜ চিড়িয়াখানা ফটক</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৩ কিমি · ১০–১৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ৩০–৪০ টাকা, সিএনজি ৭০–৯০ টাকা, বাসে ১০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="zoo-nm"><div class="m-route-box">
            <div><b>রুট:</b> নিউ মার্কেট ➜ টাইগারপাস ➜ আমবাগান ➜ ঝাউতলা ➜ খুলশী চিড়িয়াখানা</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৫.৫ কিমি · ১৫–২০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ৫০–৭০ টাকা, সিএনজি ১২০–১৫০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="zoo-ak"><div class="m-route-box">
            <div><b>রুট:</b> অলংকার ➜ জাকির হোসেন রোড ➜ ওয়ারলেস মোড় ➜ ফয়'স লেক চিড়িয়াখানা</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৩.৫ কিমি · ১০–১২ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ৩৫–৪৫ টাকা, সিএনজি ৮০–১০০ টাকা।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  dc_park: `
    <div class="modal-hero">
      <div class="m-eyebrow">ফুলের বাগান · টিউলিপ মেলা · ফৌজদারহাট মেরিন ড্রাইভ</div>
      <h3>ডিসি পার্ক (ফৌজদারহাট টিউলিপ ও ফুল বাগান)</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>উদ্যোগ ও আয়তন</td><td>চট্টগ্রাম জেলা প্রশাসন · প্রায় ১৯৪ একর উপকূলীয় সবুজ ভূমি</td></tr>
          <tr><td>অবস্থান</td><td>ফৌজদারহাট সাগর উপকূল / পোর্ট কানেক্টিং রোড লিংক, সীতাকুণ্ড, চট্টগ্রাম</td></tr>
          <tr><td>বিশেষ আকর্ষণ</td><td>শীতকালীন "আন্তর্জাতিক ফুল উৎসব ও টিউলিপ প্রদর্শনী", ১২০+ জাতের ফুল, কায়াকিং ও সানসেট ভিউ</td></tr>
          <tr><td>সময়সূচি ও ফি</td><td>সকাল ৯:০০–রাত ৮:০০ · প্রবেশ ফি ৩০–৫০ টাকা (উৎসবকালীন পরিবর্তনযোগ্য)</td></tr>
        </table>
        <a href="https://maps.google.com/?q=DC+Park+Faujdarhat+Chattogram" target="_blank" rel="noopener" class="m-map-btn">গুগল ম্যাপে ডিসি পার্ক দেখুন ↗</a>
      </div>
      <div class="m-section">
        <h4>পরিচিতি ও টিউলিপ মহোৎসব</h4>
        <p class="m-desc">চট্টগ্রামের ফৌজদারহাটে সাগর উপকূলবর্তী ১৯৪ একর বিশালাকার জমিতে গড়ে তোলা হয়েছে এই আন্তর্জাতিক মানের নান্দনিক পার্ক। প্রতি বছর শীত মৌসুমে এখানে অনুষ্ঠিত হয় মাসব্যাপী 'আন্তর্জাতিক ফুল উৎসব'। নেদারল্যান্ডসের বিখ্যাত টিউলিপ ফুলসহ দেশি-বিদেশি ১২০টিরও বেশি প্রজাতির লাখ লাখ ফুলের রঙিন সমাহার এই পার্কটিকে দেশের অন্যতম সেরা বিনোদন কেন্দ্রে রূপ দিয়েছে।</p>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন</h4>
        <div class="tabs-group" data-group="dcp-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="dcp-gec">জিইসি মোড় থেকে</button>
            <button class="tab-btn" data-tab="dcp-ak">এ কে খান / অলংকার থেকে</button>
            <button class="tab-btn" data-tab="dcp-ag">আগ্রাবাদ থেকে</button>
          </div>
          <div class="tab-panel active" data-panel="dcp-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি ➜ ২ নং গেট ➜ বায়েজিদ লিংক রোড (এক্সপ্রেসওয়ে) ➜ ফৌজদারহাট ডিসি পার্ক</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ১০ কিমি · ১৫–২০ মিনিট (লিংক রোড হয়ে দ্রুততম)</div>
            <div><b>যানবাহন ও ভাড়া:</b> সিএনজি ১২০–১৬০ টাকা, নিজস্ব কারে ১৫ মিনিট।</div>
          </div></div>
          <div class="tab-panel" data-panel="dcp-ak"><div class="m-route-box">
            <div><b>রুট:</b> একে খান ➜ সিটি গেট ➜ ফৌজদারহাট মেরিন ড্রাইভ ➜ ডিসি পার্ক ফটক</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৪ কিমি · ৮–১২ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ৪০–৫০ টাকা, সিএনজি ৬০–৮০ টাকা, বাসে ১০–১৫ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="dcp-ag"><div class="m-route-box">
            <div><b>রুট:</b> দেওয়ানহাট ➜ পোর্ট কানেক্টিং রোড ➜ একে খান ➜ ফৌজদারহাট ডিসি পার্ক</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৮ কিমি · ২০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> সিএনজি ১৪০–১৮০ টাকা, বাসে ২০ টাকা।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  butterfly_park: `
    <div class="modal-hero">
      <div class="m-eyebrow">প্রজাপতি পার্ক · ইকোপার্ক · পতেঙ্গা, চট্টগ্রাম</div>
      <h3>বাটারফ্লাই পার্ক বাংলাদেশ (Butterfly Park)</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>অনন্যতা</td><td>বাংলাদেশের প্রথম ও একমাত্র ক্রান্তীয় জীবন্ত প্রজাপতি পার্ক</td></tr>
          <tr><td>অবস্থান</td><td>নেভাল রোড সংলগ্ন, এয়ারপোর্ট রোড, পতেঙ্গা, চট্টগ্রাম</td></tr>
          <tr><td>প্রধান আকর্ষণ</td><td>হাজারো রঙিন জ্যান্ত প্রজাপতি, প্রজাপতি গবেষণা ও প্রজনন কেন্দ্র, কৃত্রিম ঝর্ণা ও বাচ্চাদের খেলার জোন</td></tr>
          <tr><td>সময়সূচি ও ফি</td><td>প্রতিদিন সকাল ৯:০০–সন্ধ্যা ৬:০০ · প্রবেশ ফি ১০০ টাকা</td></tr>
        </table>
        <a href="https://maps.google.com/?q=Butterfly+Park+Bangladesh+Patenga" target="_blank" rel="noopener" class="m-map-btn">গুগল ম্যাপে বাটারফ্লাই পার্ক দেখুন ↗</a>
      </div>
      <div class="m-section">
        <h4>পরিচিতি ও বিশেষত্ব</h4>
        <p class="m-desc">কর্ণফুলী নদীর মোহনার কাছে অবস্থিত বাটারফ্লাই পার্ক বাংলাদেশ একটি অনন্য পরিবেশবান্ধব বিনোদন কেন্দ্র। এখানে প্রাকৃতিক ফুলবাগান ও কৃত্রিম পাহাড়-ঝর্ণার মনোরম পরিবেশে হাজার হাজার দুর্লভ জাতের প্রজাপতি উড়ে বেড়ায়। শিশুদের পরিবেশ ও জীববৈচিত্র্য সম্পর্কে শিক্ষার পাশাপাশি পরিবার নিয়ে চমৎকার সময় কাটানোর জন্য এটি এক অপূর্ব স্থান।</p>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন</h4>
        <div class="tabs-group" data-group="butt-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="butt-gec">জিইসি মোড় থেকে</button>
            <button class="tab-btn" data-tab="butt-nm">নিউ মার্কেট থেকে</button>
            <button class="tab-btn" data-tab="butt-pat">পতেঙ্গা সী বিচ থেকে</button>
          </div>
          <div class="tab-panel active" data-panel="butt-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি ➜ টাইগারপাস ➜ আগ্রাবাদ ➜ কাস্টমস ➜ বিমানবন্দর রোড ➜ নেভাল একাডেমি সংলগ্ন বাটারফ্লাই পার্ক</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ১৫ কিমি · ৪৫–৫৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> ১০ নং সিটি বাসে ৩০–৪০ টাকা, সিএনজি ৩০০–৪০০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="butt-nm"><div class="m-route-box">
            <div><b>রুট:</b> নিউ মার্কেট ➜ আগ্রাবাদ ➜ ইপিজেড ➜ সিমেন্ট ক্রসিং ➜ পতেঙ্গা বাটারফ্লাই পার্ক</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ১৩ কিমি · ৪০–৫০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> লোকাল বাসে ৩০–৩৫ টাকা, সিএনজি ২৫০–৩৫০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="butt-pat"><div class="m-route-box">
            <div><b>রুট:</b> পতেঙ্গা সমুদ্র সৈকত থেকে নেভাল রোডের দিকে সোজা ড্রাইভ</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ২.৫ কিমি · ৫–৭ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ২০–২৫ টাকা, অটোতে ১৫ টাকা।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  surya_sen: `
    <div class="modal-hero" style="background:linear-gradient(135deg, #4A1215, #1F0A0C);">
      <div class="m-eyebrow" style="color:var(--signal-amber);">বিপ্লবী ও স্বাধীনতা সংগ্রাম · কৃতী সন্তান</div>
      <h3>মাস্টারদা সূর্য সেন</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>জন্ম ও সমকাল</td><td>২২ মার্চ ১৮৯৪ – ১২ জানুয়ারি ১৯৩৪ (ফাঁসি)</td></tr>
          <tr><td>জন্মস্থান</td><td>নোয়াপাড়া গ্রাম, রাউজান উপজেলা, চট্টগ্রাম</td></tr>
          <tr><td>পরিচিতি ও খেতাব</td><td>মাস্টারদা · চট্টগ্রাম যুব বিদ্রোহের মহানায়ক</td></tr>
          <tr><td>স্মৃতিস্মারক</td><td>চট্টগ্রাম কেন্দ্রীয় কারাগার ফাঁসির মঞ্চ স্মারক ও রাউজান স্মৃতিস্তম্ভ</td></tr>
        </table>
      </div>
      <div class="m-section">
        <h4>ঐতিহাসিক অবদান ও বিপ্লবের গাথা</h4>
        <p class="m-desc">মাস্টারদা সূর্য সেন ব্রিটিশবিরোধী সশস্ত্র মুক্তি সংগ্রামের এক অবিসংবাদিত প্রতীক। পেশায় শিক্ষক সূর্য সেন ১৯৩০ সালের ১৮ এপ্রিল রাতে তাঁর সহযোগী তরুণ বিপ্লবীদের নিয়ে চট্টগ্রামের দুটি প্রধান ব্রিটিশ অস্ত্রাগার দখল করেন এবং টেলিফোন-টেলিগ্রাফ যোগাযোগ বিচ্ছিন্ন করে দেন। এরপর তিনি স্বাধীন বিপ্লবী সরকার ঘোষণা করেন এবং চার দিন চট্টগ্রাম সম্পূর্ণ ব্রিটিশ নিয়ন্ত্রণমুক্ত থাকে।</p>
        <p class="m-desc">১৯৩০ সালের ২২ এপ্রিল জালালাবাদ পাহাড়ের রক্তক্ষয়ী যুদ্ধে মাস্টারদার নেতৃত্বে বিপ্লবীরা সুসজ্জিত ব্রিটিশ সেনাবাহিনীকে পরাস্ত করেন। পরবর্তীতে ১৯৩৪ সালের ১২ জানুয়ারি চট্টগ্রাম কেন্দ্রীয় কারাগারে তাঁকে ফাঁসি দেওয়া হয়।</p>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন (মাস্টারদা সূর্য সেনের বাস্তুভিটা স্মৃতিস্তম্ভ)</h4>
        <div class="tabs-group" data-group="surya-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="surya-gec">জিইসি / বহদ্দারহাট থেকে</button>
            <button class="tab-btn" data-tab="surya-nm">নিউ মার্কেট থেকে</button>
          </div>
          <div class="tab-panel active" data-panel="surya-gec"><div class="m-route-box">
            <div><b>রুট:</b> বহদ্দারহাট বাস টার্মিনাল ➜ কাপ্তাই সড়ক ➜ রাউজান নোয়াপাড়া বাজার ➜ সূর্য সেনের বাস্তুভিটা</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ২৫ কিমি · ৪৫–৫৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রাউজানগামী বাসে ৪০–৫০ টাকা, সিএনজি ৩০০–৪০০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="surya-nm"><div class="m-route-box">
            <div><b>রুট:</b> নিউ মার্কেট ➜ মুরাদপুর ➜ বহদ্দারহাট ➜ রাউজান নোয়াপাড়া</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৩০ কিমি · ৬০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> লোকাল বাস ৫০–৬০ টাকা।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  pritilata: `
    <div class="modal-hero" style="background:linear-gradient(135deg, #4A1215, #1F0A0C);">
      <div class="m-eyebrow" style="color:var(--signal-amber);">প্রথম নারী শহীদ বিপ্লবী · কৃতী সন্তান</div>
      <h3>প্রীতিলতা ওয়াদ্দেদার</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>জন্ম ও সমকাল</td><td>৫ মে ১৯১১ – ২৩ সেপ্টেম্বর ১৯৩২ (আত্মাহুতি)</td></tr>
          <tr><td>জন্মস্থান</td><td>ধলঘাট গ্রাম, পটিয়া উপজেলা, চট্টগ্রাম</td></tr>
          <tr><td>পেশা ও শিক্ষা</td><td>প্রধান শিক্ষিকা, নন্দনকানন অপর্ণাচরণ বালিকা বিদ্যালয় (বেথুন কলেজ স্নাতক)</td></tr>
          <tr><td>স্মৃতিস্মারক</td><td>পাহাড়তলী ইউরোপিয়ান ক্লাব প্রাঙ্গণে প্রীতিলতা ভাস্কর্য ও ধলঘাট স্মৃতিস্তম্ভ</td></tr>
        </table>
      </div>
      <div class="m-section">
        <h4>ঐতিহাসিক বীরত্ব ও ইউরোপিয়ান ক্লাব আক্রমণ</h4>
        <p class="m-desc">প্রীতিলতা ওয়াদ্দেদার ব্রিটিশবিরোধী মুক্তি সংগ্রামের প্রথম নারী আত্মদানকারী বিপ্লবী। ১৯৩২ সালের ২৩ সেপ্টেম্বর রাতে মাস্টারদা সূর্য সেনের নির্দেশে প্রীতিলতা ১৫ জন বিপ্লবীর দল নিয়ে পাহাড়তলী ইউরোপিয়ান ক্লাবে সফল আক্রমণ পরিচালনা করেন। এই ক্লাবের প্রবেশপথে বর্ণবাদী ফলক ঝুলানো থাকত — <i>"Dogs and Indians not allowed"</i>।</p>
        <p class="m-desc">আক্রমণ শেষে পিছু হটার সময় গুলিবিদ্ধ হয়ে ব্রিটিশ পুলিশের হাতে জীবিত ধরা না দেওয়ার প্রত্যয়ে তিনি সঙ্গে থাকা পটাশিয়াম সায়ানাইড খেয়ে মাত্র ২১ বছর বয়সে বীরের বেশে আত্মাহুতি দেন।</p>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন (পাহাড়তলী প্রীতিলতা ভাস্কর্য)</h4>
        <div class="tabs-group" data-group="priti-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="priti-gec">জিইসি মোড় থেকে</button>
            <button class="tab-btn" data-tab="priti-ag">আগ্রাবাদ থেকে</button>
          </div>
          <div class="tab-panel active" data-panel="priti-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি ➜ জাকির হোসেন রোড ➜ ওয়ারলেস মোড় ➜ পাহাড়তলী রেলওয়ে লোকোমোটিভ ওয়ার্কশপ সংলগ্ন ক্লাব</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৪.৫ কিমি · ১৫–২০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশায় ৫০–৬০ টাকা, সিএনজি ৮০–১০০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="priti-ag"><div class="m-route-box">
            <div><b>রুট:</b> আগ্রাবাদ ➜ চৌমুহনী ➜ দেওয়ানহাট ➜ টাইগারপাস ➜ পাহাড়তলী</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৭ কিমি · ২০–২৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> বাসে ১৫–২০ টাকা, সিএনজি ১২০–১৫০ টাকা।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  jamal_nazrul: `
    <div class="modal-hero" style="background:linear-gradient(135deg, #103835, #081B1A);">
      <div class="m-eyebrow" style="color:var(--signal-amber);">বিশ্ববিখ্যাত পদার্থবিদ ও গণিতবিদ · কৃতী সন্তান</div>
      <h3>অধ্যাপক ড. জামাল নজরুল ইসলাম</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>জন্ম ও সমকাল</td><td>২৪ ফেব্রুয়ারি ১৯৩৯ – ১৬ মার্চ ২০১৩</td></tr>
          <tr><td>আন্তর্জাতিক প্রতিষ্ঠান</td><td>কেমব্রিজ বিশ্ববিদ্যালয়, কর্নেল বিশ্ববিদ্যালয় ও ওয়াশিংটন বিশ্ববিদ্যালয়</td></tr>
          <tr><td>প্রধান গ্রন্থ</td><td>The Ultimate Fate of the Universe (কেমব্রিজ ইউনিভার্সিটি প্রেস)</td></tr>
          <tr><td>প্রতিষ্ঠিত প্রতিষ্ঠান</td><td>RCMPS (চট্টগ্রাম বিশ্ববিদ্যালয় গণিত ও ভৌত বিজ্ঞান গবেষণা কেন্দ্র)</td></tr>
        </table>
      </div>
      <div class="m-section">
        <h4>মহাজাগতিক বিজ্ঞান ও দেশপ্রেম</h4>
        <p class="m-desc">ড. জামাল নজরুল ইসলাম বিশ্বখ্যাত তাত্ত্বিক পদার্থবিদ, মহাবিশ্বতত্ত্ববিদ ও গণিতজ্ঞ। তিনি বিশ্ববিখ্যাত পদার্থবিদ স্টিফেন হকিং এবং অমর্ত্য সেনের ঘনিষ্ঠ বন্ধু ও সহকর্মী ছিলেন। ১৯৮৪ সালে কেমব্রিজ বিশ্ববিদ্যালয়ের রাজকীয় সম্মান ও সুযোগ-সুবিধা ত্যাগ করে মাতৃভূমি বাংলাদেশে ফিরে আসেন এবং চট্টগ্রাম বিশ্ববিদ্যালয়ে শিক্ষকতা ও গবেষণা শুরু করেন।</p>
        <p class="m-desc">তাঁর রচিত মহাবিশ্বের ভবিষ্যৎ পরিণতি সম্পর্কিত বই 세계জুড়ে সমাদৃত এবং জাপানি, ফরাসি ও পর্তুগিজসহ বহু ভাষায় অনূদিত হয়েছে।</p>
      </div>
    </div>
  `,

  yunus: `
    <div class="modal-hero" style="background:linear-gradient(135deg, #154541, #081B1A);">
      <div class="m-eyebrow" style="color:var(--signal-amber);">শান্তিতে নোবেল লরিয়েট (২০০৬) · কৃতী সন্তান</div>
      <h3>ড. মুহাম্মদ ইউনূস</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>জন্ম</td><td>২৮ জুন ১৯৪০ (বাথুয়া গ্রাম, হাটহাজারী, চট্টগ্রাম)</td></tr>
          <tr><td>প্রধান খেতাব</td><td>নোবেল শান্তি পুরস্কার (২০০৬) · প্রেসিডেন্সিয়াল মেডেল অব ফ্রিডম</td></tr>
          <tr><td>উদ্ভাবন</td><td>মাইক্রোক্রেডিট (ক্ষুদ্রঋণ) ও সোশ্যাল বিজনেস (সামাজিক ব্যবসা)</td></tr>
          <tr><td>প্রতিষ্ঠিত প্রতিষ্ঠান</td><td>গ্রামীণ ব্যাংক ও ইউনূস সেন্টার</td></tr>
        </table>
      </div>
      <div class="m-section">
        <h4>বিশ্বমঞ্চে অবদান ও ক্ষুদ্রঋণ বিপ্লব</h4>
        <p class="m-desc">ড. মুহাম্মদ ইউনূস গ্রামীণ ব্যাংকের প্রতিষ্ঠাতা এবং ক্ষুদ্রঋণ ধারণার জনক। ১৯৭৬ সালে চট্টগ্রাম বিশ্ববিদ্যালয়ের অর্থনীতি বিভাগের অধ্যাপক থাকাকালীন তিনি বিশ্ববিদ্যালয় সংলগ্ন জোবরা গ্রামে মাত্র ৮৫৬ টাকা নিজের পকেট থেকে ঋণ দিয়ে ক্ষুদ্রঋণ প্রকল্পের সূচনা করেন।</p>
        <p class="m-desc">জামালহীন এই ক্ষুদ্রঋণ মডেল পরবর্তীতে বিশ্বজুড়ে কোটি কোটি হতদরিদ্র নারীর আত্মনির্ভরশীলতা ও দারিদ্র্য বিমোচনে এক বৈপ্লবিক পরিবর্তন এনে দেয়।</p>
      </div>
    </div>
  `,

  abdul_karim: `
    <div class="modal-hero" style="background:linear-gradient(135deg, #3A2312, #180D05);">
      <div class="m-eyebrow" style="color:var(--signal-amber);">প্রাচীন বাংলা পুঁথি গবেষক · কৃতী সন্তান</div>
      <h3>আবদুল করিম সাহিত্যবিশারদ</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>জন্ম ও সমকাল</td><td>১১ অক্টোবর ১৮৭১ – ৩০ সেপ্টেম্বর ১৯৫৩</td></tr>
          <tr><td>জন্মস্থান</td><td>সুচক্রদণ্ডী গ্রাম, পটিয়া উপজেলা, চট্টগ্রাম</td></tr>
          <tr><td>খেতাব</td><td>সাহিত্যবিশারদ ও সাহিত্যসাগর</td></tr>
          <tr><td>মূল অবদান</td><td>২,০০০+ প্রাচীন ও মধ্যযুগীয় বাংলা পুঁথি উদ্ধার ও মুসলিম সাহিত্য পুনরুদ্ধার</td></tr>
        </table>
      </div>
      <div class="m-section">
        <h4>বাংলা সাহিত্যের অমূল্য ভাণ্ডার উদ্ধার</h4>
        <p class="m-desc">আবদুল করিম সাহিত্যবিশারদ ছিলেন মধ্যযুগীয় বাংলা সাহিত্যের সর্বশ্রেষ্ঠ পুঁথি সংগ্রাহক ও গবেষক। তিনি গ্রামের পর গ্রাম ঘুরে উইপোকায় খাওয়া নষ্ট হতে বসা শত শত প্রাচীন পাণ্ডুলিপি উদ্ধার করেন। মহাকবি আলাওলের 'পদ্মাবতী' সহ বহু বিরল সাহিত্যকর্ম তাঁরই প্রচেষ্টায় বিলুপ্তির হাত থেকে রক্ষা পেয়ে বাংলা সাহিত্যের অমূল্য সম্পদে পরিণত হয়েছে।</p>
      </div>
    </div>
  `,

  shefali_ghosh: `
    <div class="modal-hero" style="background:linear-gradient(135deg, #103835, #081B1A);">
      <div class="m-eyebrow" style="color:var(--signal-amber);">চাটগাঁইয়া গানের কিংবদন্তি · কৃতী সন্তান</div>
      <h3>শেফালী ঘোষ ও শ্যামসুন্দর বৈষ্ণব</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>পরিচিতি</td><td>'আঞ্চলিক গানের সম্রাজ্ঞী' শেফালী ঘোষ ও লোকশিল্পী শ্যামসুন্দর বৈষ্ণব</td></tr>
          <tr><td>জন্মস্থান</td><td>বোয়ালখালী (শেফালী ঘোষ) ও রাউজান (শ্যামসুন্দর বৈষ্ণব)</td></tr>
          <tr><td>পুরস্কার</td><td>একুশে পদক (শেফালী ঘোষ - মরণোত্তর ২০০৬)</td></tr>
          <tr><td>কালজয়ী গান</td><td>ওরে সাম্পানওয়ালা, যদি সুন্দর একখান মুখ পাইতাম, না যাইয়ো বাপ্যের বাড়ি</td></tr>
        </table>
      </div>
      <div class="m-section">
        <h4>চাটগাঁইয়া সুরের অমর যুগলবন্দী</h4>
        <p class="m-desc">শেফালী ঘোষ ও শ্যামসুন্দর বৈষ্ণব চাটগাঁইয়া আঞ্চলিক গানকে সারা বিশ্বের বাংলাভাষীদের কাছে এক অনন্য মর্যাদায় প্রতিষ্ঠিত করেছেন। কর্ণফুলী নদী, সাম্পান, সাগর আর সাধারণ মানুষের সুখ-দুঃখের জীবন্ত চিত্র তাঁদের গানে অবিস্মরণীয় হয়ে আছে।</p>
      </div>
    </div>
  `,
kalpana_datta: `
    <div class="modal-hero" style="background:linear-gradient(135deg, #3B1624, #1B070F);">
      <div class="m-eyebrow" style="color:var(--signal-amber);">অগ্নিযুগের বিপ্লবী · বীর নারী</div>
      <h3>কল্পনা দত্ত (যোশী)</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>জন্ম ও সমকাল</td><td>২৭ জুলাই ১৯১৩ – ৮ ফেব্রুয়ারি ১৯৯৫</td></tr>
          <tr><td>জন্মস্থান</td><td>শ্রীপুর গ্রাম, বোয়ালখালী উপজেলা, চট্টগ্রাম</td></tr>
          <tr><td>সংগঠন</td><td>ইন্ডিয়ান রিপাবলিকান আর্মি (চট্টগ্রাম শাখা) · মাস্টারদার সহযোগী</td></tr>
          <tr><td>ঐতিহাসিক কীর্তি</td><td>চট্টগ্রাম যুব বিদ্রোহ, পাহাড়তলী ক্লাব আক্রমণ প্রস্তুতি ও বিস্ফোরক প্রস্তুত</td></tr>
        </table>
      </div>
      <div class="m-section">
        <h4>ব্রিটিশবিরোধী সংগ্রামে দুঃসাহসী ভূমিকা</h4>
        <p class="m-desc">কল্পনা দত্ত ছিলেন মাস্টারদা সূর্য সেনের বিপ্লবী দলের অগ্রণী নারী সদস্য। তিনি গোপনে বিপ্লবীদের জন্য গান-কটন ও উচ্চমাত্রার বিস্ফোরক তৈরি এবং অস্ত্র সরবরাহের দায়িত্ব পালন করেন। পাহাড়তলী ইউরোপিয়ান ক্লাব আক্রমণের পরিকল্পনায় প্রীতিলতা ওয়াদ্দেদারের সাথে তিনিও অংশ নেন, তবে আক্রমণের কিছুদিন পূর্বে ছদ্মবেশে থাকার সময় তিনি ধরা পড়েন।</p>
        <p class="m-desc">১৯৩৩ সালের মে মাসে গৈরালা গ্রামে ব্রিটিশ বাহিনীর সাথে রক্তক্ষয়ী সংঘর্ষের পর তিনি গ্রেফতার হন এবং চট্টগ্রাম অস্ত্রাগার দখল দ্বিতীয় সম্পূরক মামলায় তাঁকে যাবজ্জীবন দ্বীপান্তর দণ্ড দেওয়া হয়। পরবর্তীতে মুক্তি পেয়ে তিনি আজীবন সাম্যবাদী ও মানবিক আন্দোলনে যুক্ত ছিলেন।</p>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন (বোয়ালখালী শ্রীপুর স্মৃতিস্থান)</h4>
        <div class="tabs-group" data-group="kalpana-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="kalpana-gec">বহদ্দারহাট / কালুরঘাট থেকে</button>
            <button class="tab-btn" data-tab="kalpana-nm">নিউ মার্কেট / কোতোয়ালী থেকে</button>
          </div>
          <div class="tab-panel active" data-panel="kalpana-gec"><div class="m-route-box">
            <div><b>রুট:</b> বহদ্দারহাট ➜ কালুরঘাট সেতু ➜ কানুনগোপাড়া রোড ➜ শ্রীপুর গ্রাম</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ১৮ কিমি · ৪০–৫০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> কালুরঘাট থেকে বোয়ালখালীগামী বাসে ২৫–৩৫ টাকা, সিএনজি ১৫০–২০০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="kalpana-nm"><div class="m-route-box">
            <div><b>রুট:</b> নিউ মার্কেট ➜ আন্দরকিল্লা ➜ বহদ্দারহাট ➜ বোয়ালখালী</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ২২ কিমি · ৫০–৬০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> লোকাল বাস ৩৫–৪৫ টাকা।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  ma_aziz: `
    <div class="modal-hero" style="background:linear-gradient(135deg, #12283A, #08121C);">
      <div class="m-eyebrow" style="color:var(--signal-amber);">রাজনীতি ও মুক্তিযুদ্ধ · মহান জননেতা</div>
      <h3>এম এ আজিজ</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>জন্ম ও সমকাল</td><td>১৯২১ – ১১ জানুয়ারি ১৯৭১</td></tr>
          <tr><td>জন্মস্থান</td><td>হালিশহর, চট্টগ্রাম</td></tr>
          <tr><td>ভূমিকা ও পদবী</td><td>বঙ্গবন্ধুর ঘনিষ্ঠ সহচর · চট্টগ্রাম জেলা আওয়ামী লীগের সাধারণ সম্পাদক</td></tr>
          <tr><td>স্মারক স্থাপনা</td><td>এম এ আজিজ স্টেডিয়াম (চট্টগ্রামের প্রধান আন্তর্জাতিক ক্রীড়া ভেন্যু)</td></tr>
        </table>
      </div>
      <div class="m-section">
        <h4>বাঙালির স্বাধিকার আন্দোলনের কাণ্ডারি</h4>
        <p class="m-desc">মোহাম্মদ আবদুল আজিজ (এম এ আজিজ) ছিলেন বাঙালির স্বাধীনতা সংগ্রামের এক আপসহীন নেতা। ১৯৬৬ সালের ঐতিহাসিক ৬ দফা আন্দোলনকে চট্টগ্রাম থেকে সারা বাংলায় ছড়িয়ে দিতে তিনি অগ্রণী ভূমিকা পালন করেন। বঙ্গবন্ধু শেখ মুজিবুর রহমানের অত্যন্ত বিশ্বস্ত এই নেতা চট্টগ্রামের সাধারণ মানুষকে স্বাধিকারের চেতনায় ঐক্যবদ্ধ করেছিলেন।</p>
        <p class="m-desc">১৯৭০ সালের সাধারণ নির্বাচনে তিনি বিপুল ভোটে জাতীয় পরিষদ সদস্য (এমএনএ) নির্বাচিত হন। ১৯৭১ সালের মহান মুক্তিযুদ্ধের সূচনালগ্নে ১১ জানুয়ারি তিনি মৃত্যুবরণ করেন। তাঁর স্মরণে কাজীর দেউড়িস্থ ঐতিহাসিক স্টেডিয়ামের নামকরণ করা হয় 'এম এ আজিজ স্টেডিয়াম'।</p>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন (এম এ আজিজ স্টেডিয়াম এলাকা)</h4>
        <div class="tabs-group" data-group="aziz-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="aziz-gec">জিইসি মোড় থেকে</button>
            <button class="tab-btn" data-tab="aziz-nm">নিউ মার্কেট / রেলওয়ে স্টেশন থেকে</button>
          </div>
          <div class="tab-panel active" data-panel="aziz-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি মোড় ➜ ওয়াসা ➜ লালখান বাজার ➜ কাজীর দেউড়ি (স্টেডিয়াম)</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৩.৫ কিমি · ১০–১৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশা ৪০–৫০ টাকা, টেম্পো/বাস ১০–১৫ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="aziz-nm"><div class="m-route-box">
            <div><b>রুট:</b> নিউ মার্কেট ➜ আমতল ➜ লাভ লেন ➜ কাজীর দেউড়ি</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ২.২ কিমি · ৮–১২ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশা ৩০–৪০ টাকা।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  nabin_sen: `
    <div class="modal-hero" style="background:linear-gradient(135deg, #2D1A3B, #140A1C);">
      <div class="m-eyebrow" style="color:var(--signal-amber);">আধুনিক বাংলা সাহিত্য · মহাকবি</div>
      <h3>নবীনচন্দ্র সেন</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>জন্ম ও সমকাল</td><td>১০ ফেব্রুয়ারি ১৮৪৭ – ২৩ জানুয়ারি ১৯০৯</td></tr>
          <tr><td>জন্মস্থান</td><td>নোয়াপাড়া গ্রাম, রাউজান উপজেলা, চট্টগ্রাম</td></tr>
          <tr><td>পেশা ও পরিচয়</td><td>মহাকবি, গীতিকবি ও উনিশ শতকের বিশিষ্ট সিভিল সার্ভেন্ট (ম্যাজিস্ট্রেট)</td></tr>
          <tr><td>অমর সাহিত্যকীর্তি</td><td>'পলাশীর যুদ্ধ' (১৮৭৫), 'রৈবতক', 'কুরুক্ষেত্র', 'প্রভাস', 'আমার জীবন'</td></tr>
        </table>
      </div>
      <div class="m-section">
        <h4>জাতীয়তাবাদী চেতনার রূপকার</h4>
        <p class="m-desc">নবীনচন্দ্র সেন উনিশ শতকের বাংলা সাহিত্যের অন্যতম প্রধান কবি। তাঁর রচিত ঐতিহাসিক কাব্য 'পলাশীর যুদ্ধ' ব্রিটিশবিরোধী জাতীয়তাবাদী চেতনায় সমগ্র ভারতবাসীকে উদ্বেলিত করেছিল। সিরাজউদ্দৌলার দেশপ্রেম ও মীর জাফরের বিশ্বাসঘাতকতার যে চিত্র তিনি এঁকেছিলেন, তা বাংলা সাহিত্যের অমূল্য সম্পদ।</p>
        <p class="m-desc">সিভিল সার্ভিসের ম্যাজিস্ট্রেট হিসেবে দায়িত্ব পালনের সময়ও তিনি চট্টগ্রামের শিক্ষা ও সামাজিক উন্নয়নে গুরুত্বপূর্ণ ভূমিকা রাখেন। রাউজানের নোয়াপাড়ায় তাঁর পৈতৃক ভিটা ও স্মৃতিচিহ্ন সংরক্ষিত রয়েছে।</p>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন (রাউজান নোয়াপাড়া নবীন সেনের বাস্তুভিটা)</h4>
        <div class="tabs-group" data-group="nabin-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="nabin-gec">বহদ্দারহাট বাস টার্মিনাল থেকে</button>
            <button class="tab-btn" data-tab="nabin-nm">নিউ মার্কেট থেকে</button>
          </div>
          <div class="tab-panel active" data-panel="nabin-gec"><div class="m-route-box">
            <div><b>রুট:</b> বহদ্দারহাট ➜ কাপ্তাই মহাসড়ক ➜ রাউজান নোয়াপাড়া কলেজ গেট ➜ নবীন সেন সড়ক</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ২৪ কিমি · ৪৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> কাপ্তাইগামী বাস ৪০–৫০ টাকা, সিএনজি ৩০০–৩৫০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="nabin-nm"><div class="m-route-box">
            <div><b>রুট:</b> নিউ মার্কেট ➜ বহদ্দারহাট ➜ নোয়াপাড়া</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ২৮ কিমি · ৬০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> বাস ৫০–৬০ টাকা।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  murtaja_baseer: `
    <div class="modal-hero" style="background:linear-gradient(135deg, #1B2B38, #0B141C);">
      <div class="m-eyebrow" style="color:var(--signal-amber);">চিত্রকলা ও শিল্পকলা · আন্তর্জাতিক খ্যাতিসম্পন্ন শিল্পী</div>
      <h3>মুর্তজা বশীর</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>জন্ম ও সমকাল</td><td>১৭ আগস্ট ১৯৩২ – ১৫ আগস্ট ২০২০</td></tr>
          <tr><td>পারিবারিক পরিচয়</td><td>ভাষাবিদ জ্ঞানতাপস ড. মুহম্মদ শহীদুল্লাহর কনিষ্ঠ পুত্র</td></tr>
          <tr><td>চট্টগ্রামের সাথে সংযোগ</td><td>চট্টগ্রাম বিশ্ববিদ্যালয় চারুকলা ইনস্টিটিউটের প্রতিষ্ঠাতা শিক্ষক ও অধ্যাপক</td></tr>
          <tr><td>পুরস্কার ও স্বীকৃতি</td><td>একুশে পদক (১৯৮০), স্বাধীনতা পুরস্কার (২০১৯)</td></tr>
        </table>
      </div>
      <div class="m-section">
        <h4>চিত্রকলার মহীরুহ ও চট্টগ্রামের শিল্পচর্চা</h4>
        <p class="m-desc">মুর্তজা বশীর ছিলেন একাধারে চিত্রশিল্পী, কার্টুনিস্ট, ঔপন্যাসিক ও গবেষক। ১৯৫২ সালের ভাষা আন্দোলনে সক্রিয় অংশগ্রহণের কারণে তিনি কারাবরণ করেন। তাঁর বিখ্যাত চিত্রমালা 'দেওয়াল', 'পাখা', 'রক্তাক্ত ২১শে' এবং এপিটাফ সিরিজ বিশ্ব চিত্রকলার অন্যতম সেরা নিদর্শন।</p>
        <p class="m-desc">১৯৭৩ সাল থেকে তিনি চট্টগ্রাম বিশ্ববিদ্যালয়ের চারুকলা বিভাগে অধ্যাপনা শুরু করেন এবং চট্টগ্রামে একঝাঁক আধুনিক শিল্পী গড়ে তোলায় অগ্রণী ভূমিকা পালন করেন। চট্টগ্রামের আবহাওয়া, প্রকৃতি ও স্থাপত্য তাঁর চিত্রকর্মে নতুন মাত্রা যোগ করেছিল।</p>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন (চবি চারুকলা ইনস্টিটিউট - বাদশাহ মিয়া রোড)</h4>
        <div class="tabs-group" data-group="murtaja-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="murtaja-gec">জিইসি মোড় থেকে</button>
            <button class="tab-btn" data-tab="murtaja-nm">নিউ মার্কেট থেকে</button>
          </div>
          <div class="tab-panel active" data-panel="murtaja-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি ➜ গোলপাহাড় মোড় ➜ মেহেদীবাগ ➜ বাদশাহ মিয়া রোড (চারুকলা ইনস্টিটিউট)</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ২ কিমি · ৮ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশা ৩০–৪০ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="murtaja-nm"><div class="m-route-box">
            <div><b>রুট:</b> নিউ মার্কেট ➜ কোতোয়ালী ➜ আন্দরকిల్లా ➜ জামালখান ➜ বাদশাহ মিয়া রোড</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৩.৫ কিমি · ১৫ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> রিকশা ৪০–৫০ টাকা।</div>
          </div></div>
        </div>
      </div>
    </div>
  `,

  ahmadullah_maizbhandari: `
    <div class="modal-hero" style="background:linear-gradient(135deg, #133827, #061A11);">
      <div class="m-eyebrow" style="color:var(--signal-amber);">সুফি দর্শন ও আধ্যাত্মিক ঐতিহ্য · গাউসুল আজম</div>
      <h3>সৈয়দ আহমদ উল্লাহ মাইজভাণ্ডারী (ক.)</h3>
    </div>
    <div class="modal-body">
      <div class="m-section">
        <table class="m-table">
          <tr><td>জন্ম ও সমকাল</td><td>১৫ জানুয়ারি ১৮২৬ – ২৩ জানুয়ারি ১৯০৬</td></tr>
          <tr><td>দরবার ও মাজার</td><td>মাইজভাণ্ডার শরীফ, ফটিকছড়ি উপজেলা, চট্টগ্রাম</td></tr>
          <tr><td>পরিচিতি ও খেতাব</td><td>গাউসুল আজম হযরত শাহ সুফি সৈয়দ আহমদ উল্লাহ মাইজভাণ্ডারী (ক.)</td></tr>
          <tr><td>দর্শন ও ঐতিহ্য</td><td>ত্বরিকা-ই-মাইজভাণ্ডারিয়ার প্রবর্তক · বিশ্বমানবতার সম্প্রীতি</td></tr>
        </table>
      </div>
      <div class="m-section">
        <h4>মানবপ্রেম ও মাইজভাণ্ডারী সুফি ধারা</h4>
        <p class="m-desc">হযরত গাউসুল আজম মাইজভাণ্ডারী উপমহাদেশের সুফি ধারায় এক অনন্য বিপ্লব সূচনা করেন। তাঁর প্রবর্তিত মাইজভাণ্ডারী ত্বরিকা সব ধর্ম, বর্ণ ও সম্প্রদায়ের মানুষকে এক অভিন্ন মানবিক ভ্রাতৃত্বের বন্ধনে আবদ্ধ করেছে। অহিংসা, আত্মশুদ্ধি এবং আল্লাহর সৃষ্টির প্রতি নিঃশর্ত ভালোবাসা এই তরিকার মূল ভিত্তি।</p>
        <p class="m-desc">প্রতি বছর ১০ মাঘ তাঁর ওরশ মোবারকে দেশ-বিদেশের লাখ লাখ আশেকান মাইজভাণ্ডার দরবার শরীফে সমবেত হন। মাইজভাণ্ডারী গান ও আধ্যাত্মিক সুর চাটগাঁইয়া সংস্কৃতির এক অবিচ্ছেদ্য গৌরবোজ্জ্বল সম্পদ।</p>
      </div>
      <div class="m-section">
        <h4>কীভাবে যাবেন (মাইজভাণ্ডার দরবার শরীফ, ফটিকছড়ি)</h4>
        <div class="tabs-group" data-group="maizbhandari-route">
          <div class="tab-bar">
            <button class="tab-btn active" data-tab="maiz-ox">অক্সিজেন মোড় / বহদ্দারহাট থেকে</button>
            <button class="tab-btn" data-tab="maiz-gec">জিইসি / নিউ মার্কেট থেকে</button>
          </div>
          <div class="tab-panel active" data-panel="maiz-ox"><div class="m-route-box">
            <div><b>রুট:</b> অক্সিজেন মোড় ➜ চট্টগ্রাম-খাগড়াছড়ি মহাসড়ক ➜ নাজিরহাট ঝংকার মোড় ➜ মাইজভাণ্ডার শরীফ</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৩৭ কিমি · ১ ঘণ্টা ১০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> নাজিরহাটগামী লোকাল বাসে ৬০–৭০ টাকা, নাজিরহাট থেকে সিএনজিতে মাইজভাণ্ডার ২০–২৫ টাকা।</div>
          </div></div>
          <div class="tab-panel" data-panel="maiz-gec"><div class="m-route-box">
            <div><b>রুট:</b> জিইসি / নিউ মার্কেট ➜ মুরাদপুর ➜ অক্সিজেন ➜ নাজিরহাট ➜ মাইজভাণ্ডার</div>
            <div><b>দূরত্ব ও সময়:</b> প্রায় ৪৫ কিমি · ১ ঘণ্টা ৩০ মিনিট</div>
            <div><b>যানবাহন ও ভাড়া:</b> সিএনজি রিজার্ভ ৭০০–৮৫০ টাকা।</div>
          </div></div>
        </div>
      </div>
    </div>
  `
};

const searchIndex = [
  { title: "কল্পনা দত্ত (যোশী)", category: "culture", type: "মনীষী", desc: "চট্টগ্রাম যুব বিদ্রোহের বীর নারী বিপ্লবী ও মাস্টারদার সহযোগী", actionType: "modal", target: "kalpana_datta", keywords: "kalpana datta কল্পনা দত্ত বিপ্লবী বোয়ালখালী অস্ত্রাগার" },
  { title: "জননেতা এম এ আজিজ", category: "culture", type: "মনীষী", desc: "ঐতিহাসিক ৬ দফা আন্দোলনের অন্যতম রূপকার ও বঙ্গবন্ধুর ঘনিষ্ঠ সহচর", actionType: "modal", target: "ma_aziz", keywords: "ma aziz এম এ আজিজ স্টেডিয়াম হালিশহর ৬ দফা" },
  { title: "মহাকবি নবীনচন্দ্র সেন", category: "culture", type: "মনীষী", desc: "পলাশীর যুদ্ধ কাব্যের অমর রচয়িতা ও আধুনিক বাংলা সাহিত্যের মহাকবি", actionType: "modal", target: "nabin_sen", keywords: "nabin chandra sen নবীনচন্দ্র সেন পলাশীর যুদ্ধ রাউজান" },
  { title: "শিল্পী মুর্তজা বশীর", category: "culture", type: "মনীষী", desc: "একুশে ও স্বাধীনতা পদকপ্রাপ্ত বিশ্বখ্যাত চিত্রশিল্পী ও চবি অধ্যাপক", actionType: "modal", target: "murtaja_baseer", keywords: "murtaja baseer মুর্তজা বশীর চিত্রশিল্পী চবি চারুকলা" },
  { title: "হযরত শাহ সুফি সৈয়দ আহমদ উল্লাহ মাইজভাণ্ডারী (ক.)", category: "culture", type: "মনীষী", desc: "ত্বরিকা-ই-মাইজভাণ্ডারিয়ার প্রবর্তক ও গাউসুল আজম", actionType: "modal", target: "ahmadullah_maizbhandari", keywords: "ahmadullah maizbhandari আহমদ উল্লাহ মাইজভাণ্ডারী দরবার ফটিকছড়ি" },
  // Emergency (Direct Links to dedicated emergency.html)
  { title: "জাতীয় জরুরি সেবা (৯৯৯)", category: "emergency", type: "হটলাইন", desc: "পুলিশ, অ্যাম্বুলেন্স ও ফায়ার সার্ভিস ২৪/৭ টোল-ফ্রি", actionType: "link", target: "emergency.html", keywords: "999 ৯৯৯ police ambulance fire emergency জাতীয় জরুরি পুলিশ ফায়ার" },
  { title: "নাগরিক সেবা ও তথ্য (৩৩৩)", category: "emergency", type: "হটলাইন", desc: "সরকারি তথ্য ও নাগরিক সহায়তা কেন্দ্র", actionType: "link", target: "emergency.html", keywords: "333 ৩৩৩ info sarkari helpline নাগরিক" },
  { title: "সিএমপি সেন্ট্রাল কন্ট্রোল রুম", category: "emergency", type: "পুলিশ", desc: "চট্টগ্রাম মেট্রোপলিটন পুলিশ হেডকোয়ার্টার্স (০১৩২০-০৫৭৯৯৮)", actionType: "link", target: "emergency.html", keywords: "police cmp control room কোতোয়ালী পাঁচলাইশ লালদিঘি" },
  { title: "আগ্রাবাদ ফায়ার সার্ভিস কন্ট্রোল", category: "emergency", type: "ফায়ার", desc: "বিভাগীয় হেডকোয়ার্টার ফায়ার কন্ট্রোল (১০২)", actionType: "link", target: "emergency.html", keywords: "fire agraband আগুন ফায়ার আগ্রাবাদ" },
  { title: "চট্টগ্রাম ওয়াসা পানি অভিযোগ (০৯৬১২-৫০০৮০০)", category: "emergency", type: "ইউটিলিটি", desc: "CWASA পানি সরবরাহ ও পাইপলাইন অভিযোগ হটলাইন", actionType: "link", target: "emergency.html", keywords: "wasa 09612-500800 পানি ওয়াসা water dampara" },
  { title: "বিদ্যুৎ অভিযোগ BPDB (১৬২০০)", category: "emergency", type: "ইউটিলিটি", desc: "বিদ্যুৎ সরবরাহ ও লাইন সমস্যা অভিযোগ কেন্দ্র", actionType: "link", target: "emergency.html", keywords: "electricity bpdb 16200 বিদ্যুৎ কারেন্ট" },
  { title: "সন্ধানী রক্তদান কেন্দ্র (চমেক)", category: "emergency", type: "রক্তদান", desc: "চমেক হাসপাতাল ইউনিট (নম্বর যাচাই চলছে)", actionType: "link", target: "emergency.html", keywords: "blood sandhani রক্ত ব্লাড সন্ধান চমেক cmch" },
  { title: "সম্পূর্ণ জরুরি হটলাইন ডিরেক্টরি পেজ", category: "emergency", type: "ডিরেক্টরি পেজ", desc: "সকল থানা, ফায়ার স্টেশন, অ্যাম্বুলেন্স ও হাসপাতালের তালিকা", actionType: "link", target: "emergency.html", keywords: "emergency hotline police fire hospital রক্ত থানা" },

  // Tourism & Heritage Places (Modals)
  { title: "পতেঙ্গা সমুদ্র সৈকত (Patenga Sea Beach)", category: "place", type: "সৈকত", desc: "কর্ণফুলী মোহনা, সূর্যাস্ত, জাহাজের ভিউ ও মেরিন ড্রাইভ", actionType: "modal", modalId: "patenga", keywords: "patenga sea beach potenga পতেঙ্গা সমুদ্র সৈকত বিচ জাহাজ" },
  { title: "সিআরবি ও শিরীষতলা (CRB)", category: "place", type: "ঐতিহাসিক ও প্রকৃতি", desc: "ঊনবিংশ শতাব্দীর শেষভাগের আসাম-বেঙ্গল রেলওয়ে ভবন ও শতবর্ষী বৃক্ষরাজি", actionType: "modal", modalId: "crb", keywords: "crb shirish tola railway building সিআরবি শিরীষতলা রেলওয়ে হেরিটেজ প্রকৃতি" },
  { title: "জিয়া স্মৃতি জাদুঘর (সার্কিট হাউস)", category: "place", type: "ঐতিহাসিক জাদুঘর", desc: "কাজীর দেউড়ী, ১৯১৩ সালের লাল সার্কিট হাউস ও ১৭টি গ্যালারি", actionType: "modal", modalId: "zia_museum", keywords: "zia museum zia memorial circuit house ziaur rahman জিয়া স্মৃতি জাদুঘর সার্কিট হাউস কাজীর দেউড়ী কোতোয়ালী" },
  { title: "জাতিতাত্ত্বিক জাদুঘর (Ethnological Museum)", category: "place", type: "নৃতাত্ত্বিক জাদুঘর", desc: "আগ্রাবাদ, বাংলাদেশের একমাত্র উপজাতীয় ও নৃগোষ্ঠী সংস্কৃতি সংগ্রহশালা", actionType: "modal", modalId: "ethnological_museum", keywords: "ethnological museum jatitattik jadughor জাতিতাত্ত্বিক জাদুঘর আগ্রাবাদ নৃগোষ্ঠী চাকমা মারমা" },
  { title: "পুরাতন রেলওয়ে ভবন ও বটতলী স্টেশন", category: "place", type: "ঐতিহাসিক হেরিটেজ", desc: "১৮৯৬ সালের আসাম-বেঙ্গল রেলওয়ে টার্মিনাল ও প্রাচীন স্টিম ইঞ্জিন", actionType: "modal", modalId: "old_railway_building", keywords: "old railway station bottoli crb steam engine পুরাতন রেলওয়ে ভবন বটতলী স্টেশন সিআরবি" },
  { title: "পারকি সমুদ্র সৈকত (Parki Beach)", category: "place", type: "সৈকত", desc: "আনোয়ারা ঝাউবন, শান্ত উপকূল ও কর্ণফুলী টানেল সংলগ্ন", actionType: "modal", modalId: "parkibeach", keywords: "parki beach anwara পারকি বিচ সৈকত আনোয়ারা ঝাউবন টানেল" },
  { title: "গুলিয়াখালী সি বিচ (Guliakhali Beach)", category: "place", type: "সৈকত ও সোয়াম্প", desc: "সীতাকুণ্ডের সবুজ ঘাস, কাদামাখা খাঁড়ি ও ম্যানগ্রোভ সৌন্দর্য", actionType: "modal", modalId: "guliakhali", keywords: "guliakhali beach sitakunda গুলিয়াখালী সীতাকুণ্ড সৈকত সোয়াম্প" },
  { title: "বাঁশখালী সমুদ্র সৈকত (Banshkhali Beach)", category: "place", type: "সৈকত", desc: "৩৭ কিমি দীর্ঘ নির্জন উপকূল, ঝাউবন ও লাল কাঁকড়া", actionType: "modal", modalId: "banshkhali_beach", keywords: "banshkhali beach baharchara khankhanabad বাঁশখালী সমুদ্র সৈকত বাহারছড়া ঝাউবন" },
  { title: "চন্দ্রনাথ পাহাড় ও মন্দির (Chandranath Hill)", category: "place", type: "পাহাড় ও তীর্থ", desc: "সীতাকুণ্ডের প্রাচীন তীর্থ ও রোমাঞ্চকর ট্রেইল", actionType: "modal", modalId: "chandranath", keywords: "chandranath hill temple sitakunda চন্দ্রনাথ পাহাড় সীতাকুণ্ড মন্দির ট্রেকিং" },
  { title: "বাটালি হিল ও জিলানী পার্ক (Batali Hill)", category: "place", type: "পাহাড়", desc: "চট্টগ্রাম শহরের সর্বোচ্চ প্রাকৃতিক পাহাড় ও সূর্যাস্ত ভিউ", actionType: "modal", modalId: "batali", keywords: "batali hill tigerpass jilani park বাটালি হিল টাইগারপাস পাহাড়" },
  { title: "টাইগার পাস টিলা ও ড্রাইভওয়ে", category: "place", type: "পাহাড় ও চত্বর", desc: "কোতোয়ালী/খুলশী, চার লেনের নান্দনিক পাহাড়ি ড্রাইভওয়ে", actionType: "modal", modalId: "tigerpass_hill", keywords: "tigerpass hill tiger pass টাইগার পাস টিলা চত্বর লালখান বাজার" },
  { title: "ভাটিয়ারী লেক ও সানসেট point", category: "place", type: "লেক ও ভিউপয়েন্ট", desc: "ভাটিয়ারী আঁকাবাঁকা পাহাড়ি পথ, লেক ও গলফ ক্লাব ভিউ", actionType: "modal", modalId: "bhatiari", keywords: "bhatiari lake sunset point ভাটিয়ারী লেক গলফ ক্লাব সানসেট" },
  { title: "মহামায়া লেক ও কায়াকিং পয়েন্ট", category: "place", type: "লেক ও কায়াকিং", desc: "মিরসরাই, দেশের ২য় বৃহত্তম কৃত্রিম লেক ও পাহাড়ি ঝর্ণা", actionType: "modal", modalId: "mohamaya_lake", keywords: "mohamaya lake kayaking mirsharai মহামায়া লেক কায়াকিং মিরসরাই বোট" },
  { title: "কর্ণফুলী নদী তীর ও নেভাল একাডেমি", category: "place", type: "নদী তীর", desc: "পতেঙ্গা, মোহনায় নোঙর করা জাহাজ ভিউ ও স্ট্রিট ফুড", actionType: "modal", modalId: "karnaphuli_naval", keywords: "karnaphuli river naval academy patenga কর্ণফুলী নদী নেভাল একাডেমি পতেঙ্গা মোহনা" },
  { title: "নেভাল রোড ও মোহনা ভিউ", category: "place", type: "প্রকৃতি ও আড্ডা", desc: "পতেঙ্গা এয়ারপোর্ট রোড, সন্ধ্যাকালীন স্নিগ্ধ বাতাস ও ক্র্যাব ফ্রাই", actionType: "modal", modalId: "naval_road", keywords: "naval road patenga crab fry নেভাল রোড পতেঙ্গা আড্ডা" },
  { title: "খৈয়াছড়া ঝর্ণা (Khoiyachora Waterfall)", category: "place", type: "ঝর্ণা", desc: "মিরসরাই পাহাড়ি ট্রেইল ও ৯টি ক্যাসকেড ঝর্ণা", actionType: "modal", modalId: "khoiyachora", keywords: "khoiyachora waterfall khoiachora খৈয়াছড়া ঝর্ণা মিরসরাই ট্র্যাকিং" },
  { title: "নাপিত্তাছড়া ঝর্ণা ও ট্রেইল", category: "place", type: "ঝর্ণা ও ট্রেইল", desc: "মিরসরাই, ৩টি রোমাঞ্চকর ক্যাসকেড ও বাঘবিয়ান ঝর্ণা", actionType: "modal", modalId: "napittachora", keywords: "napittachora waterfall mirsharai নাপিত্তাছড়া ঝর্ণা মিরসরাই বাঘবিয়ান কুপিকাটাকুম" },
  { title: "সহস্রধারা ঝর্ণা ও ট্রেইল", category: "place", type: "ঝর্ণা", desc: "সীতাকুণ্ড ইকোপার্ক, পাহাড়ি উপত্যকার বহুধারার ঝর্ণা", actionType: "modal", modalId: "sahasradhara", keywords: "sahasradhara waterfall sitakunda সহস্রধারা ঝর্ণা সীতাকুণ্ড" },
  { title: "সুপ্তধারা ঝর্ণা (সীতাকুণ্ড ইকোপার্ক)", category: "place", type: "ঝর্ণা", desc: "সীতাকুণ্ড বোটানিক্যাল গার্ডেন, সুউচ্চ প্রাকৃতিক জলপ্রপাত", actionType: "modal", modalId: "suptadhara", keywords: "suptadhara waterfall sitakunda ecopark সুপ্তধারা ঝর্ণা সীতাকুণ্ড ইকোপার্ক" },
  { title: "ঝরঝরি ঝর্ণা ট্রেইল (পন্থিছিলা)", category: "place", type: "অ্যাডভেঞ্চার ট্রেইল", desc: "সীতাকুণ্ড, খাড়া ক্যানিয়ন, ঝরঝরি ও মূর্তি ঝর্ণা ট্রেইল", actionType: "modal", modalId: "jhorjhori", keywords: "jhorjhori trail panthichila sitakunda murti waterfall ঝরঝরি ঝর্ণা ট্রেইল পন্থিছিলা সীতাকুণ্ড মূর্তি ঝর্ণা" },
  { title: "সীতাকুণ্ড বোটানিক্যাল গার্ডেন ও ইকো পার্ক", category: "place", type: "ইকো পার্ক", desc: "১,৯৯৮ একর আয়তনের দেশের প্রথম ইকোপার্ক ও অর্কিড হাউস", actionType: "modal", modalId: "sitakunda_ecopark", keywords: "sitakunda botanical garden eco park সীতাকুণ্ড বোটানিক্যাল গার্ডেন ইকো পার্ক" },
  { title: "বাঁশখালী ইকো পার্ক ও ঝুলন্ত সেতু", category: "place", type: "ইকো পার্ক", desc: "বামের ছড়া লেক, সুদীর্ঘ ঝুলন্ত সেতু ও বোটিং", actionType: "modal", modalId: "banshkhali_ecopark", keywords: "banshkhali eco park hanging bridge বাঁশখালী ইকো পার্ক ঝুলন্ত সেতু বামের ছড়া" },
  { title: "হাজারীখীল বন্যপ্রাণ অভয়ারণ্য", category: "place", type: "বন্যপ্রাণ অভয়ারণ্য", desc: "ফটিকছড়ি, ট্রি-টপ অ্যাডভেঞ্চার ট্রেইল, জিপলাইন ও ক্যাম্পিং", actionType: "modal", modalId: "hazarikhil", keywords: "hazarikhil wildlife sanctuary fatikchhari tree top trail হাজারীখীল বন্যপ্রাণ অভয়ারণ্য ফটিকছড়ি ট্রি টপ ট্রেইল" },
  { title: "ফয়'স লেক ও সি ওয়ার্ল্ড (Foy's Lake)", category: "place", type: "লেক ও পার্ক", desc: "পাহাড়ঘেরা কৃত্রিম হ্রদ, ওয়াটার পার্ক ও রিসোর্ট (খুলশী)", actionType: "modal", modalId: "foyslake", keywords: "foys lake foyslake ফয়'স লেক খুলশী বোটিং ওয়াটার পার্ক" },
  { title: "চট্টগ্রাম চিড়িয়াখানা (খুলশী)", category: "place", type: "চিড়িয়াখানা", desc: "ফয়'স লেক সংলগ্ন, দুর্লভ সাদা বাঘ, সিংহ ও বিশালাকার এভিয়ারি", actionType: "modal", modalId: "ctg_zoo", keywords: "chittagong zoo khulshi white tiger চট্টগ্রাম চিড়িয়াখানা খুলশী সাদা বাঘ ফয়স লেক" },
  { title: "ডিসি পার্ক (ফৌজদারহাট টিউলিপ বাগান)", category: "place", type: "ফুলের বাগান ও পার্ক", desc: "১৯৪ একর উপকূলীয় পার্ক, আন্তর্জাতিক টিউলিপ ও ফুল মেলা", actionType: "modal", modalId: "dc_park", keywords: "dc park faujdarhat tulip flower festival ডিসি পার্ক ফৌজদারহাট টিউলিপ ফুল বাগান" },
  { title: "বাটারফ্লাই পার্ক বাংলাদেশ (পতেঙ্গা)", category: "place", type: "প্রজাপতি পার্ক", desc: "দেশের ১ম ক্রান্তীয় প্রজাপতি পার্ক, ব্রিডিং সেন্টার ও কৃত্রিম ঝর্ণা", actionType: "modal", modalId: "butterfly_park", keywords: "butterfly park patenga বাটারফ্লাই পার্ক প্রজাপতি পার্ক পতেঙ্গা নেভাল" },
  { title: "আন্দরকিল্লা শাহী জামে মসজিদ", category: "place", type: "ঐতিহাসিক মসজিদ", desc: "১৬৬৭ সালে মুঘল বিজয়ের স্মৃতিবিজড়িত ঐতিহাসিক লাল মসজিদ", actionType: "modal", modalId: "andarkilla", keywords: "andarkilla shahi mosque আন্দরকিল্লা শাহী জামে মসজিদ মুঘল" },
  { title: "কমনওয়েলথ ওয়ার সিমেট্রি (War Cemetery)", category: "place", type: "যুদ্ধ স্মৃতিসৌধ", desc: "দ্বিতীয় বিশ্বযুদ্ধের ৭০০+ মিত্রবাহিনীর বীর শহীদের শান্ত সমাধিক্ষেত্র", actionType: "modal", modalId: "war_cemetery", keywords: "commonwealth war cemetery কবরস্থান ওয়ার সিমেট্রি মেহেদীবাগ দামপাড়া" },
  { title: "চট্টগ্রাম কোর্ট বিল্ডিং (Court Hill)", category: "place", type: "ঐতিহাসিক", desc: "পরীর পাহাড়ের চূড়ায় ১২০ বছরের প্রাচীন আদালত ভবন", actionType: "modal", modalId: "courtbuilding", keywords: "court building fairy hill কোর্ট বিল্ডিং পরীর পাহাড় কোতোয়ালী" },
  { title: "বায়েজিদ বোস্তামীর মাজার", category: "place", type: "মাজার ও ঐতিহ্য", desc: "সুফি মাজার ও বিরল প্রজাতির বোস্তামী কচ্ছপের দিঘি", actionType: "modal", modalId: "bayazid", keywords: "bayazid bostami mazar বায়েজিদ বোস্তামী কচ্ছপ নাসিরাবাদ" },
  { title: "ডিসি হিল / নজরুল চত্বর", category: "place", type: "পাহাড় ও পার্ক", desc: "নন্দনকানন কোতোয়ালী, সবুজ পার্ক ও সাংস্কৃতিক মুক্তমঞ্চ", actionType: "modal", modalId: "dchill", keywords: "dc hill nazrul chottor ডিসি হিল নজরুল চত্বর নন্দনকানন" },

  // Religious & Spiritual Places (Modals)
  { title: "চন্দনপুরা জামে মসজিদ (তাজ মসজিদ)", category: "place", type: "ঐতিহাসিক মসজিদ", desc: "চকবাজার, ১৫টি সুদৃশ্য গম্বুজ ও অসংখ্য মিনারের চোখজুড়ানো কারুকাজ", actionType: "modal", modalId: "chandanpura", keywords: "chandanpura mosque taj mosjid hamidullah khan চন্দনপুরা তাজ মসজিদ চকবাজার সিরাজুদ্দৌলা" },
  { title: "হযরত শাহ আমানত (রহ.) মাজার শরিফ", category: "place", type: "সুফি দরগাহ", desc: "লালদিঘি জেল রোড, চট্টগ্রামের প্রধান সুফি দরগাহ শরিফ", actionType: "modal", modalId: "shah_amanat", keywords: "shah amanat mazar laldighi kotwali শাহ আমানত মাজার লালদিঘি কোতোয়ালী" },
  { title: "হযরত গরিবে নেওয়াজ (রহ.) মাজার", category: "place", type: "সুফি মাজার", desc: "হালিশহর সিডিএ আবাসিক এলাকা, সুপ্রাচীন সুফি সাধকের পুণ্যভূমি", actionType: "modal", modalId: "garibe_newaz", keywords: "garibe newaz mazar halishahar গরিবে নেওয়াজ হালিশহর মাজার" },
  { title: "মাইজভান্ডার দরবার শরিফ (ফটিকছড়ি)", category: "place", type: "সুফি দরবার", desc: "ত্বরিকায়ে মাইজভাণ্ডারীয়া কেন্দ্র ও মরমী গানের ঐতিহ্য", actionType: "modal", modalId: "maizbhandar", keywords: "maizbhandar darbar fatikchhari ahmad ullah baba bhandari মাইজভান্ডার দরবার ফটিকছড়ি গাউসুল আজম" },
  { title: "কৈবল্যধাম আশ্রম (পাহাড়তলী)", category: "place", type: "পুণ্য আশ্রম", desc: "শ্রীশ্রী রামঠাকুরের স্মৃতিবিজড়িত আশ্রম ও সুবিশাল দিঘি", actionType: "modal", modalId: "kaibalyadham", keywords: "kaibalyadham ashram ram thakur pahartali akbar shah কৈবল্যধাম আশ্রম রামঠাকুর পাহাড়তলী" },
  { title: "চট্টেশ্বরী কালী মন্দির (শক্তিপীঠ)", category: "place", type: "শক্তিপীঠ মন্দির", desc: "মেহেদীবাগ/চকবাজার, চট্টগ্রাম নামকরণের ঐতিহাসিক অধিষ্ঠাত্রী দেবীপীঠ", actionType: "modal", modalId: "chatteswari", keywords: "chatteswari temple kali mandir mehedibag chokbazar চট্টেশ্বরী কালী মন্দির শক্তিপীঠ" },
  { title: "মেধস মুনির আশ্রম (চণ্ডীতীর্থ)", category: "place", type: "আদি চণ্ডীতীর্থ", desc: "বোয়ালখালী করলডেঙ্গা পাহাড়, দেবী দুর্গার প্রথম বাসন্তী পূজাস্থল", actionType: "modal", modalId: "medhas_muni", keywords: "medhas muni ashram boalkhali chandi tirtha মেধস মুনির আশ্রম বোয়ালখালী করলডেঙ্গা চণ্ডীতীর্থ" },
  { title: "নন্দনকানন বৌদ্ধ মন্দির ও বিহার", category: "place", type: "বৌদ্ধ মহাবিহার", desc: "কোতোয়ালী, ১৮৮৯ সালের প্রাচীন বৌদ্ধ ধর্মীয় ও সাংস্কৃতিক কেন্দ্র", actionType: "modal", modalId: "nandankanan_temple", keywords: "nandankanan buddhist temple bihar kotwali নন্দনকানন বৌদ্ধ মন্দির বিহার কোতোয়ালী" },
  { title: "কাট্টলী শান্তিধাম বিহার (পাহাড়তলী)", category: "place", type: "বৌদ্ধ বিহার", desc: "দক্ষিণ কাট্টলী, শান্ত সবুজ পরিবেশে ধ্যানকেন্দ্র ও ভিক্ষু আশ্রম", actionType: "modal", modalId: "kattali_bihar", keywords: "kattali shantidham bihar pahartali কাট্টলী শান্তিধাম বিহার পাহাড়তলী" },
  { title: "মহামুনি বৌদ্ধ বিহার ও মেলা (রাউজান)", category: "place", type: "ঐতিহাসিক বিহার", desc: "পাহাড়তলী রাউজান, ১৮১৩ সালের মহামুনি বুদ্ধমূর্তি ও শতবর্ষী মেলা", actionType: "modal", modalId: "mohamuni_bihar", keywords: "mohamuni buddhist temple raozan mela মহামুনি বৌদ্ধ বিহার রাউজান মেলা" },
  { title: "হোলি রোজারি ক্যাথলিক ক্যাথেড্রাল", category: "place", type: "ঐতিহাসিক গির্জা", desc: "পাথরঘাটা ব্যান্ডেল রোড, ১৮৯৪ সালের পর্তুগিজ ক্যাথলিক চার্চ", actionType: "modal", modalId: "holy_rosary_cathedral", keywords: "holy rosary cathedral church patharghata bandel road হোলি রোজারি পাথরঘাটা গির্জা পর্তুগিজ" },
  { title: "জামালখান সেন্ট মেরিজ ক্যাথলিক চার্চ", category: "place", type: "ক্যাথলিক চার্চ", desc: "জামালখান রোড, শতবর্ষী চার্চ ও শান্ত প্রাঙ্গণ", actionType: "modal", modalId: "st_marys_church", keywords: "st marys church jamalkhan সেন্ট মেরিজ চার্চ জামালখান ক্যাথলিক" },

  // Education
  { title: "চট্টগ্রাম বিশ্ববিদ্যালয় (CU)", category: "education", type: "বিশ্ববিদ্যালয়", desc: "হাটহাজারী পাহাড়ি ক্যাম্পাস ও ঐতিহাসিক শাটল ট্রেন", actionType: "modal", modalId: "cu", keywords: "cu chittagong university cu shuttle চবি চট্টগ্রাম বিশ্ববিদ্যালয় শাটল ট্রেন" },
  { title: "চুয়েট — CUET (প্রকৌশল বিশ্ববিদ্যালয়)", category: "education", type: "প্রকৌশল বিশ্ববিদ্যালয়", desc: "রাউজান, বাংলাদেশের অন্যতম শীর্ষ প্রকৌশল ও প্রযুক্তি বিশ্ববিদ্যালয়", actionType: "modal", modalId: "cuet", keywords: "cuet chittagong university of engineering technology চুয়েট ইঞ্জিনিয়ারিং রাউজান" },
  { title: "বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয় (USTC)", category: "education", type: "বিশ্ববিদ্যালয়", desc: "জাকির হোসেন রোড, ফয়'স লেক সংলগ্ন মেডিকেল ও ইঞ্জিনিয়ারিং", actionType: "modal", modalId: "ustc", keywords: "ustc ইউএসটিসি বিশ্ববিদ্যালয় ফয়স লেক mbbs" },

  // Commerce, Industry & Megaprojects
  { title: "আগ্রাবাদ কমার্শিয়াল এরিয়া (Agrabad CBD)", category: "business", type: "বাণিজ্য কেন্দ্র", desc: "চট্টগ্রামের প্রধান আর্থিক ও কর্পোরেট ব্যবসায়িক জোন", actionType: "modal", modalId: "agrabad", keywords: "agrabad cbd commercial area আগ্রাবাদ ব্যাংক ওয়ার্ল্ড ট্রেড সেন্টার" },
  { title: "খাতুনগঞ্জ পাইকারি মোকাম (Khatungonj)", category: "business", type: "পাইকারি বাজার", desc: "দেশের ভোগ্যপণ্যের বৃহত্তম পাইকারি মোকাম ও ডিও বাণিজ্য", actionType: "modal", modalId: "khatungonj", keywords: "khatungonj asadgonj পাইকারি খাতুনগঞ্জ আসাদগঞ্জ ব্যবসা বাণিজ্য" },
  { title: "বঙ্গবন্ধু শেখ মুজিবুর রহমান টানেল (Karnaphuli Tunnel)", category: "business", type: "মেগাপ্রকল্প", desc: "দক্ষিণ এশিয়ার প্রথম নদীর তলদেশ দিয়ে নির্মিত ৩.৩২ কিমি টানেল", actionType: "modal", modalId: "tunnel", keywords: "tunnel karnaphuli bangabandhu টানেল কর্ণফুলী আনোয়ারা পতেঙ্গা" },
  { title: "চট্টগ্রাম সমুদ্র বন্দর (Chattogram Port)", category: "business", type: "সমুদ্র বন্দর", desc: "দেশের প্রধান সমুদ্রবন্দর ও আন্তর্জাতিক আমদানি-রপ্তানির প্রবেশদ্বার", actionType: "modal", modalId: "port", keywords: "port chittagong port cpa চট্টগ্রাম বন্দর পোর্ট জেটি জাহাজ" },

  // Hospitals
  { title: "চট্টগ্রাম মেডিকেল কলেজ হাসপাতাল (CMCH)", category: "hospital", type: "সরকারি হাসপাতাল", desc: "পাঁচলাইশ, জরুরি বিভাগ (০৩১-৬১৯৪০০)", actionType: "scroll", target: "#hospital", keywords: "cmch medical hospital chamek চমেক চট্টগ্রাম মেডিকেল পাঁচলাইশ" },
  { title: "এভারকেয়ার হসপিটাল চট্টগ্রাম", category: "hospital", type: "মাল্টিডিসিপ্লিনারি", desc: "অনন্যা আবাসিক এলাকা, কুয়াইশ রোড (১০৬৬৩)", actionType: "scroll", target: "#hospital", keywords: "evercare hospital ananya oxygen এভারকেয়ার অনন্যা কুয়াইশ" },
  { title: "পার্কভিউ হসপিটাল লিমিটেড", category: "hospital", type: "প্রাইভেট হাসপাতাল", desc: "কাতালগঞ্জ রোড, পাঁচলাইশ (১০৬১৯)", actionType: "scroll", target: "#hospital", keywords: "parkview hospital panchlaish পার্কভিউ পাঁচলাইশ কাতালগঞ্জ" },
  { title: "ইম্পেরিয়াল হসপিটাল লিমিটেড", category: "hospital", type: "টারশিয়ারি হাসপাতাল", desc: "জাকির হোসেন রোড, পাহাড়তলী (০৯৬১২-২৪৭২৪৭)", actionType: "scroll", target: "#hospital", keywords: "imperial hospital pahartali ইম্পেরিয়াল পাহাড়তলী" },
  { title: "ম্যাক্স হসপিটাল অ্যান্ড ডায়াগনস্টিক", category: "hospital", type: "প্রাইভেট হাসপাতাল", desc: "মেহেদীবাগ রোড, চকবাজার (০১৭১৩-৯৯৮১৯৯)", actionType: "scroll", target: "#hospital", keywords: "max hospital mehedibag ম্যাক্স মেহেদীবাগ" },
  { title: "ন্যাশনাল হসপিটাল চট্টগ্রাম", category: "hospital", type: "প্রাইভেট হাসপাতাল", desc: "মেহেদীবাগ রোড, দামপাড়া (০১৮২৭-৪০২৩২২)", actionType: "scroll", target: "#hospital", keywords: "national hospital mehedibag ন্যাশনাল মেহেদীবাগ" },

  // Food & Culture
  { title: "ঐতিহ্যবাহী চাটগাঁইয়া মেজবান", category: "food", type: "খাবার", desc: "সাদা ভাত, মশলাদার মেজবানি মাংস ও ছোলার ডাল", actionType: "scroll", target: "#khabar", keywords: "mezban mejban beef মেজবান মাংস খাবার রেস্টুরেন্ট" },
  { title: "চট্টগ্রামের ঐতিহ্যবাহী কালাভুনা", category: "food", type: "খাবার", desc: "ধীর আঁচে কষানো সিগনেচার কালো ভুনা মাংস", actionType: "scroll", target: "#khabar", keywords: "kala bhuna kalabhuna কালাভুনা মাংস খাবার" },
  { title: "মেজবান হাট (জিইসি / চকবাজার)", category: "food", type: "রেস্টুরেন্ট", desc: "খাঁটি মেজবানি মাংসের জনপ্রিয় রেস্টুরেন্ট", actionType: "scroll", target: "#khabar", keywords: "mezban haat restaurant gec রেস্টুরেন্ট মেজবান হাট" },
  { title: "বারকোড ক্যাফে (Barcode Cafe)", category: "food", type: "ক্যাফে", desc: "চট্টগ্রামের আধুনিক ও জনপ্রিয় ক্যাফে চেইন", actionType: "scroll", target: "#khabar", keywords: "barcode cafe coffee খাবার রেস্টুরেন্ট বারকোড" },

  // Transport & Admin
  { title: "শাহ আমানত আন্তর্জাতিক বিমানবন্দর", category: "business", type: "যাতায়াত", desc: "পতেঙ্গা, অভ্যন্তরীণ ও আন্তর্জাতিক ফ্লাইট টার্মিনাল", actionType: "scroll", target: "#jatayat", keywords: "airport shah amanat flight বিমানবন্দর ফ্লাইট পতেঙ্গা" },
  { title: "চট্টগ্রাম রেলওয়ে স্টেশন (বটতলী)", category: "business", type: "যাতায়াত", desc: "আন্তঃনগর ও ঢাকা-কক্সবাজার ট্রেন টার্মিনাল", actionType: "scroll", target: "#jatayat", keywords: "railway station train বটতলী রেলওয়ে স্টেশন ট্রেন" },
  { title: "চট্টগ্রাম জেলা প্রশাসক কার্যালয় (DC Office)", category: "business", type: "প্রশাসন", desc: "কোর্ট হিল, জেলা প্রশাসন ও সেবা", actionType: "scroll", target: "#sarkari", keywords: "dc office collectorate জেলা প্রশাসক ডিসি অফিস কোর্ট হিল" },
  { title: "চট্টগ্রাম সিটি কর্পোরেশন (চসিক)", category: "business", type: "পৌর প্রশাসন", desc: "টাইগারপাস চসিক নগর ভবন (০৩১-৬১৬৫০১)", actionType: "scroll", target: "#sarkari", keywords: "ccc ccity corporation চসিক সিটি কর্পোরেশন টাইগারপাস" },
  { title: "বিআরটিএ চট্টগ্রাম (BRTA)", category: "business", type: "যানবাহন সেবা", desc: "হালিশহর ও নতুনপাড়া ড্রাইভিং লাইসেন্স ও ফিটনেস", actionType: "scroll", target: "#sarkari", keywords: "brta driving license বিআরটিএ লাইসেন্স" },

  // Hotels & Resorts
  { title: "Radisson Blu Chattogram Bay View", category: "business", type: "৫-তারকা হোটেল", desc: "লালখান বাজার, ৫-তারকা লাক্সারি হোটেল ও রুফটপ ইনফিনিটি পুল (০৯৬১২-৬০০৮০০)", actionType: "scroll", target: "#hotel", keywords: "radisson blu hotel luxury 5 star রেডিসন ব্লু হোটেল আবাসন লালখান বাজার" },
  { title: "The Peninsula Chittagong", category: "business", type: "৪-তারকা হোটেল", desc: "জিইসি সার্কেল, ৪-তারকা প্রিমিয়াম বিজনেস হোটেল (০৩১-২৮৫০৮৬০)", actionType: "scroll", target: "#hotel", keywords: "peninsula hotel gec পেনিনসুলা হোটেল জিইসি আবাসন" },
  { title: "Hotel Agrabad (হোটেল আগ্রাবাদ)", category: "business", type: "লাক্সারি হোটেল", desc: "আগ্রাবাদ সিবিডি, ঐতিহ্যবাহী প্রিমিয়াম হোটেল ও পুল (০৩১-৭১৩৩১১)", actionType: "scroll", target: "#hotel", keywords: "hotel agrabad hotel আগ্রাবাদ হোটেল আবাসন" },
  { title: "Well Park Residence (ওয়েল পার্ক)", category: "business", type: "বুটিক হোটেল", desc: "ও আর নিজাম রোড, জিইসি (০১৮৪১-৭৩৫৫৫৫)", actionType: "scroll", target: "#hotel", keywords: "well park residence hotel ওয়েল পার্ক হোটেল জিইসি" },
  { title: "Foy's Lake Resort (ফয়'স লেক রিসোর্ট)", category: "place", type: "লেক রিসোর্ট", desc: "খুলশী, লেকভিউ নেচার রিসোর্ট ও ওয়াটার ভিলা (০১৯৬৯-৯৫৩৫৫১)", actionType: "scroll", target: "#hotel", keywords: "foys lake resort bungalow ফয়'স লেক রিসোর্ট বাংলো অবকাশ" },
  { title: "Parki Beach Resort (পারকি বিচ রিসোর্ট)", category: "place", type: "বিচ রিসোর্ট", desc: "পারকি সমুদ্র সৈকত, আনোয়ারা (ঝাউবনঘেরা কোস্টাল কটেজ)", actionType: "scroll", target: "#hotel", keywords: "parki resort beach আনোয়ারা পারকি রিসোর্ট" },

  // Upazilas of Chattogram (16 pages; remaining 6 added below with guide pages)
  { title: "সীতাকুণ্ড উপজেলা ভ্রমণ গাইড", category: "place", type: "উপজেলা", desc: "চন্দ্রনাথ পাহাড়, ইকোপার্ক, গুলিয়াখালী বিচ ও বাঁশবাড়িয়া", actionType: "link", target: "upazila-sitakunda.html", keywords: "sitakunda upazila chandranath guliakhali সীতাকুণ্ড গুলিয়াখালী চন্দ্রনাথ উপজেলা" },
  { title: "মিরসরাই উপজেলা ভ্রমণ গাইড", category: "place", type: "উপজেলা", desc: "খৈয়াছড়া ঝর্ণা, মহামায়া কায়াকিং লেক ও বঙ্গবন্ধু শিল্পনগর", actionType: "link", target: "upazila-mirsarai.html", keywords: "mirsarai upazila khoiyachora mohamaya মিরসরাই খৈয়াছড়া মহামায়া উপজেলা" },
  { title: "ফটিকছড়ি উপজেলা ভ্রমণ গাইড", category: "place", type: "উপজেলা", desc: "হাজারীখীল বন্যপ্রাণী অভয়ারণ্য, মাইজভাণ্ডার ও চা বাগান", actionType: "link", target: "upazila-fatikchhari.html", keywords: "fatikchhari upazila hazarikhil maizbhandar ফটিকছড়ি হাজারীখীল মাইজভাণ্ডার উপজেলা" },
  { title: "হাটহাজারী উপজেলা ভ্রমণ গাইড", category: "place", type: "উপজেলা", desc: "চট্টগ্রাম বিশ্ববিদ্যালয় ক্যাম্পাস (চবি) ও হালদা নদী", actionType: "link", target: "upazila-hathazari.html", keywords: "hathazari upazila cu halda river হাটহাজারী চবি হালদা উপজেলা" },
  { title: "রাউজান উপজেলা ভ্রমণ গাইড", category: "place", type: "উপজেলা", desc: "চুয়েট ক্যাম্পাস (CUET), মহামুনি বিহার ও মাস্টারদা সূর্য সেনের বাস্তুভিটা", actionType: "link", target: "upazila-raozan.html", keywords: "raozan upazila cuet mahamuni surya sen রাউজান চুয়েট মহামুনি উপজেলা" },
  { title: "রাঙ্গুনিয়া উপজেলা ভ্রমণ গাইড", category: "place", type: "উপজেলা", desc: "শেখ রাসেল এভিয়ারি পার্ক ও কেবল কার, কোদালা চা বাগান", actionType: "link", target: "upazila-rangunia.html", keywords: "rangunia upazila aviary park kodala রাঙ্গুনিয়া এভিয়ারি পার্ক কোদালা উপজেলা" },
  { title: "সন্দ্বীপ উপজেলা ভ্রমণ গাইড", category: "place", type: "উপজেলা", desc: "ঐতিহাসিক দ্বীপ, রহমতপুর ও বাউরিয়া সৈকত, সবুজ ঘাট", actionType: "link", target: "upazila-sandwip.html", keywords: "sandwip upazila island সন্দ্বীপ দ্বীপ সী বিচ উপজেলা" },
  { title: "আনোয়ারা উপজেলা ভ্রমণ গাইড", category: "place", type: "উপজেলা", desc: "পারকি সমুদ্র সৈকত, কর্ণফুলী টানেল দক্ষিণ প্রান্ত ও কাফকো", actionType: "link", target: "upazila-anwara.html", keywords: "anwara upazila parki beach tunnel আনোয়ারা পারকি টানেল উপজেলা" },
  { title: "বাঁশখালী উপজেলা ভ্রমণ গাইড", category: "place", type: "উপজেলা", desc: "বাঁশখালী ইকোপার্ক ঝুলন্ত সেতু ও ৩৭ কিমি দীর্ঘ সমুদ্র সৈকত", actionType: "link", target: "upazila-banshkhali.html", keywords: "banshkhali upazila ecopark sea beach বাঁশখালী ইকোপার্ক সৈকত উপজেলা" },
  { title: "লোহাগাড়া উপজেলা ভ্রমণ গাইড", category: "place", type: "উপজেলা", desc: "চুনতি বন্যপ্রাণী অভয়ারণ্য ও বুনো হাতির করিডোর ট্রেইল", actionType: "link", target: "upazila-lohagara.html", keywords: "lohagara upazila chunati wildlife elephant লোহাগাড়া চুনতি অভয়ারণ্য হাতি উপজেলা" },

  // Famous Personalities & Legends
  { title: "মাস্টারদা সূর্য সেন (বিপ্লবী মহানায়ক)", category: "place", type: "মনীষী", desc: "চট্টগ্রাম যুব বিদ্রোহ ১৯৩০ ও ব্রিটিশবিরোধী সশস্ত্র মুক্তি সংগ্রামের মহানায়ক", actionType: "modal", modalId: "surya_sen", keywords: "surya sen masterda সূর্য সেন মাস্টারদা বিপ্লবী রাউজান অস্ত্রাগার" },
  { title: "প্রীতিলতা ওয়াদ্দেদার (প্রথম নারী শহীদ)", category: "place", type: "মনীষী", desc: "পাহাড়তলী ইউরোপিয়ান ক্লাব আক্রমণ ও ভারতের প্রথম নারী শহীদ বিপ্লবী", actionType: "modal", modalId: "pritilata", keywords: "pritilata waddedar প্রীতিলতা ওয়াদ্দেদার পাহাড়তলী পটিয়া বিপ্লবী" },
  { title: "অধ্যাপক ড. জামাল নজরুল ইসলাম", category: "education", type: "মনীষী", desc: "বিশ্বখ্যাত তাত্ত্বিক পদার্থবিদ, জ্যোতির্বিজ্ঞানী ও চবি গবেষণা কেন্দ্র (RCMPS)", actionType: "modal", modalId: "jamal_nazrul", keywords: "jamal nazrul islam physicist জামাল নজরুল ইসলাম বিজ্ঞানী পদার্থবিদ চবি" },
  { title: "ড. মুহাম্মদ ইউনূস (নোবেল লরিয়েট)", category: "education", type: "মনীষী", desc: "শান্তিতে নোবেলজয়ী (২০০৬), গ্রামীণ ব্যাংকের প্রতিষ্ঠাতা ও ক্ষুদ্রঋণের জনক", actionType: "modal", modalId: "yunus", keywords: "muhammad yunus nobel grameen bank ইউনূস নোবেল গ্রামীণ ব্যাংক হাটহাজারী" },
  { title: "আবদুল করিম সাহিত্যবিশারদ", category: "education", type: "মনীষী", desc: "প্রাচীন ও মধ্যযুগীয় বাংলা পুঁথি সাহিত্যের শীর্ষ সংগ্রাহক ও গবেষক", actionType: "modal", modalId: "abdul_karim", keywords: "abdul karim sahitya bisharad সাহিত্যবিশারদ পুঁথি পটিয়া" },
  { title: "শেফালী ঘোষ ও শ্যামসুন্দর বৈষ্ণব", category: "place", type: "সঙ্গীত", desc: "চাটগাঁইয়া আঞ্চলিক ও লোকগানের কালজয়ী সঙ্গীতশিল্পী যুগল", actionType: "modal", modalId: "shefali_ghosh", keywords: "shefali ghosh shyamsundar baishnab শেফালী ঘোষ শ্যামসুন্দর বৈষ্ণব আঞ্চলিক গান" },

  // Remaining upazila pages (patiya, karnaphuli, boalkhali, chandanaish, satkania, fatikchhari-uttar)
  { title: "পটিয়া উপজেলা ভ্রমণ গাইড", category: "place", type: "উপজেলা", desc: "চক্রশালা তীর্থ ও প্রাচীন জনপদ", actionType: "link", target: "upazila-patiya.html", keywords: "patiya upazila chakrashala পটিয়া চক্রশালা উপজেলা" },
  { title: "কর্ণফুলী উপজেলা ভ্রমণ গাইড", category: "place", type: "উপজেলা", desc: "নদীর দক্ষিণ তীরের শিল্প উপজেলা", actionType: "link", target: "upazila-karnaphuli.html", keywords: "karnaphuli upazila কর্ণফুলী উপজেলা শিল্প" },
  { title: "বোয়ালখালী উপজেলা ভ্রমণ গাইড", category: "place", type: "উপজেলা", desc: "মেধস মুনির আশ্রম ও কালুরঘাট", actionType: "link", target: "upazila-boalkhali.html", keywords: "boalkhali upazila medhas muni kalurghat বোয়ালখালী মেধস মুনি কালুরঘাট উপজেলা" },
  { title: "চন্দনাইশ উপজেলা ভ্রমণ গাইড", category: "place", type: "উপজেলা", desc: "দোহাজারী, শঙ্খ নদী ও চা বাগান", actionType: "link", target: "upazila-chandanaish.html", keywords: "chandanaish upazila dohazari shankha tea garden চন্দনাইশ দোহাজারী শঙ্খ চা বাগান উপজেলা" },
  { title: "সাতকানিয়া উপজেলা ভ্রমণ গাইড", category: "place", type: "উপজেলা", desc: "সাঙ্গু নদী, চা বাগান ও প্রাচীন মসজিদ", actionType: "link", target: "upazila-satkania.html", keywords: "satkania upazila sangu tea garden সাতকানিয়া সাঙ্গু চা বাগান উপজেলা" },
  { title: "ফটিকছড়ি উত্তর উপজেলা ভ্রমণ গাইড", category: "place", type: "উপজেলা", desc: "হাজারীখীল অভয়ারণ্য ও চা বাগান", actionType: "link", target: "upazila-fatikchhari-uttar.html", keywords: "fatikchhari uttar north upazila hazarikhil ফটিকছড়ি উত্তর হাজারীখীল উপজেলা" },

  // Standalone guide pages
  { title: "পতেঙ্গা ও মেরিন ড্রাইভ ট্যুর গাইড", category: "place", type: "গাইড পেজ", desc: "কীভাবে যাবেন, কখন যাবেন — পতেঙ্গা সমুদ্র সৈকত", actionType: "link", target: "patenga-guide.html", keywords: "patenga guide marine drive sea beach পতেঙ্গা গাইড মেরিন ড্রাইভ সৈকত" },
  { title: "সিআরবি ও শতবর্ষী শিরীষতলা গাইড", category: "place", type: "গাইড পেজ", desc: "ইতিহাস, কীভাবে যাবেন, কখন যাবেন", actionType: "link", target: "crb-guide.html", keywords: "crb guide shirish tola সিআরবি গাইড শিরীষতলা" },
  { title: "খৈয়াছড়া ঝর্ণা অ্যাডভেঞ্চার গাইড", category: "place", type: "গাইড পেজ", desc: "কীভাবে যাবেন, সেরা সময় ও সতর্কতা", actionType: "link", target: "khoiyachora-guide.html", keywords: "khoiyachora waterfall guide খৈয়াছড়া ঝর্ণা গাইড মিরসরাই" },
  { title: "চট্টগ্রাম বিশ্ববিদ্যালয় ও শাটল ট্রেন গাইড", category: "education", type: "গাইড পেজ", desc: "কীভাবে যাবেন, কী দেখবেন — চবি ক্যাম্পাস", actionType: "link", target: "cu-shuttle-guide.html", keywords: "cu shuttle train guide chittagong university চবি শাটল ট্রেন গাইড বিশ্ববিদ্যালয়" },
  { title: "চন্দ্রনাথ পাহাড় চূড়ায় যাত্রা গাইড", category: "place", type: "গাইড পেজ", desc: "উচ্চতা, কীভাবে যাবেন ও সতর্কতা", actionType: "link", target: "chandranath-guide.html", keywords: "chandranath hill guide sitakunda চন্দ্রনাথ পাহাড় গাইড সীতাকুণ্ড" },
  { title: "কর্ণফুলী টানেল হয়ে পারকি সৈকত গাইড", category: "place", type: "গাইড পেজ", desc: "কীভাবে যাবেন, টোল ও সতর্কতা", actionType: "link", target: "parki-guide.html", keywords: "parki beach guide tunnel anwara পারকি সৈকত গাইড টানেল আনোয়ারা" },
  { title: "ফয়'স লেক ভ্রমণ গাইড", category: "place", type: "গাইড পেজ", desc: "টিকিট, রাইড, সি ওয়ার্ল্ড ও যাওয়ার উপায়", actionType: "link", target: "foys-lake-guide.html", keywords: "foys lake guide sea world ফয়'স লেক গাইড সি ওয়ার্ল্ড" },
  { title: "বাটালী হিল ও ডিসি হিল গাইড", category: "place", type: "গাইড পেজ", desc: "শহরের সর্বোচ্চ পাহাড় ও নজরুল চত্বর", actionType: "link", target: "batali-dc-hill-guide.html", keywords: "batali hill dc hill guide বাটালী হিল ডিসি হিল গাইড" },
  { title: "ওয়ার সিমেট্রি গাইড", category: "place", type: "গাইড পেজ", desc: "চট্টগ্রাম কমনওয়েলথ ওয়ার সিমেট্রি", actionType: "link", target: "war-cemetery-guide.html", keywords: "war cemetery guide commonwealth ওয়ার সিমেট্রি গাইড কবরস্থান" },
  { title: "সীতাকুণ্ড একদিনের ট্যুর গাইড", category: "place", type: "গাইড পেজ", desc: "চন্দ্রনাথ, ইকোপার্ক ও গুলিয়াখালী", actionType: "link", target: "sitakunda-day-tour-guide.html", keywords: "sitakunda day tour guide chandranath guliakhali সীতাকুণ্ড ট্যুর গাইড গুলিয়াখালী" },
  { title: "মিরসরাই–সীতাকুণ্ডের ঝর্ণা গাইড", category: "place", type: "গাইড পেজ", desc: "নাপিত্তাছড়া, ঝরঝরি, সহস্রধারা, সুপ্তধারা", actionType: "link", target: "mirsarai-waterfalls-guide.html", keywords: "waterfalls guide mirsarai sitakunda napittachora jhorjhori ঝর্ণা গাইড নাপিত্তাছড়া ঝরঝরি সহস্রধারা সুপ্তধারা" },
  { title: "সন্দ্বীপ যাওয়ার উপায় গাইড", category: "place", type: "গাইড পেজ", desc: "বাঁশবাড়িয়া ফেরি, কুমিরা স্পিডবোট ও সি-ট্রাক", actionType: "link", target: "sandwip-guide.html", keywords: "sandwip guide ferry speedboat sea truck সন্দ্বীপ গাইড ফেরি স্পিডবোট সি-ট্রাক বাঁশবাড়িয়া কুমিরা" },
  { title: "চট্টগ্রামে সেরা মেজবানি কোথায় — গাইড", category: "food", type: "গাইড পেজ", desc: "মেজ্জান হাইলে আইয়ুন, জামান, মেজবান বাড়ি", actionType: "link", target: "mezbani-guide.html", keywords: "mezbani guide mezban mejban beef restaurant মেজবানি গাইড মেজবান মেজ্জান হাইলে আইয়ুন জামান" },
  { title: "চট্টগ্রাম হাসপাতাল তালিকা গাইড", category: "hospital", type: "গাইড পেজ", desc: "সরকারি ও বেসরকারি হাসপাতালের নম্বর", actionType: "link", target: "hospitals-guide.html", keywords: "hospital list guide hospitals হাসপাতাল তালিকা গাইড নম্বর ক্লিনিক" },
  { title: "চট্টগ্রাম রেলস্টেশন ও ট্রেন গাইড", category: "business", type: "গাইড পেজ", desc: "কোন ট্রেন কোথায় যায়, টিকিট কীভাবে কাটবেন", actionType: "link", target: "train-guide.html", keywords: "train guide railway station ticket ট্রেন গাইড রেলস্টেশন টিকিট বটতলী" },

  // Site pages: advertise / about
  { title: "বিজ্ঞাপন দিন ও ফিচার্ড লিস্টিং", category: "business", type: "বিজ্ঞাপন পেজ", desc: "চট্টগ্রাম পোর্টালে ব্যবসার বিজ্ঞাপন ও ফিচার্ড লিস্টিং", actionType: "link", target: "advertise.html", keywords: "advertise advertising ads featured listing business promotion বিজ্ঞাপন ফিচার্ড লিস্টিং ব্যবসা প্রচার" },
  { title: "আমাদের সম্পর্কে ও যোগাযোগ", category: "business", type: "তথ্য পেজ", desc: "চট্টগ্রাম পোর্টাল সম্পর্কে ও যোগাযোগের উপায়", actionType: "link", target: "about.html", keywords: "about contact আমাদের সম্পর্কে যোগাযোগ" },

  { title: "চট্টগ্রাম স্মার্ট রুট ও ন্যায্য ভাড়া ক্যালকুলেটর (কীভাবে যাবো?)", category: "business", type: "ডেইলি ইউটিলিটি", desc: "যেকোনো স্থান থেকে লোকাল বাস/টেম্পু রুট ও রিজার্ভ সিএনজির প্রকৃত ভাড়া নির্ণয়", actionType: "scroll", target: "#route-planner", keywords: "route planner fare calculator bus cng ভাড়া বাস রুট সিএনজি কীভাবে যাবো যাতায়াত" },
  { title: "কর্ণফুলী জোয়ার-ভাটা ও নগর জলাবদ্ধতা লাইভ রাডার", category: "emergency", type: "লাইভ রাডার", desc: "মুরাদপুর, বহদ্দারহাট, চকবাজার ও আগ্রাবাদের জোয়ার ও জলাবদ্ধতা পূর্বাভাস", actionType: "scroll", target: "#route-planner", keywords: "tide waterlogging flood radar জোয়ার ভাটা জলাবদ্ধতা বৃষ্টি ফ্লাইওভার" }
];

