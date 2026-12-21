/**
 * Emergency Directory Scripts (js/emergency.js)
 * Externalized for strict Content-Security-Policy (script-src 'self') & delegated event handling.
 */
(function () {
  const themeBtn = document.getElementById('themeBtn');
  const body = document.body;
  const savedTheme = localStorage.getItem('ctg_theme') || 'light';
  body.setAttribute('data-theme', savedTheme);
  if (themeBtn) themeBtn.textContent = savedTheme === 'dark' ? 'লাইট মোড' : 'ডার্ক মোড';

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const isDark = body.getAttribute('data-theme') === 'dark';
      const newTheme = isDark ? 'light' : 'dark';
      body.setAttribute('data-theme', newTheme);
      localStorage.setItem('ctg_theme', newTheme);
      themeBtn.textContent = newTheme === 'dark' ? 'লাইট মোড' : 'ডার্ক মোড';
    });
  }

  const backToTopBtn = document.getElementById('backToTop');
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      backToTopBtn.classList.toggle('visible', window.scrollY > 300);
    });
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toastMsg');
  let toastTimer;

  function showToast(msg) {
    if (!toast || !toastMsg) return;
    toastMsg.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3400);
  }

  function copyNumber(num, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(num)
        .then(() => showToast(`${label} (${num}) নম্বরটি কপি হয়েছে!`))
        .catch(() => showToast(`নম্বর: ${num}`));
    } else {
      showToast(`নম্বর: ${num}`);
    }
  }

  const filterBtns = document.querySelectorAll('.em-filter-btn');
  const sections = document.querySelectorAll('.em-category-sec');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.cat;
      sections.forEach(sec => {
        sec.style.display = (cat === 'all' || sec.dataset.section === cat) ? 'block' : 'none';
      });
    });
  });

  const searchInput = document.getElementById('emergencySearchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase().trim();
      const allCards = document.querySelectorAll('.emergency-card, .national-card');

      if (!query) {
        const activeFilter = document.querySelector('.em-filter-btn.active')?.dataset?.cat || 'all';
        sections.forEach(sec => {
          sec.style.display = (activeFilter === 'all' || sec.dataset.section === activeFilter) ? 'block' : 'none';
        });
        allCards.forEach(card => { card.style.display = 'flex'; });
        return;
      }

      sections.forEach(sec => { sec.style.display = 'block'; });
      allCards.forEach(card => {
        const text = card.textContent.toLowerCase();
        card.style.display = text.includes(query) ? 'flex' : 'none';
      });
    });
  }

  const feedbackModal = document.getElementById('feedbackModal');
  const fbTargetInput = document.getElementById('fbTarget');

  function openFeedback(targetName = '') {
    if (!feedbackModal) return;
    const oldNotice = document.getElementById('feedbackEmailNotice');
    if (oldNotice) oldNotice.remove();
    feedbackModal.classList.add('open');
    feedbackModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (fbTargetInput) {
      fbTargetInput.value = targetName;
      document.getElementById('fbDetails')?.focus();
    }
  }

  function closeFeedback() {
    if (!feedbackModal) return;
    feedbackModal.classList.remove('open');
    feedbackModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (feedbackModal) {
    feedbackModal.addEventListener('click', (e) => {
      if (e.target === feedbackModal) closeFeedback();
    });
  }

  const feedbackForm = document.getElementById('feedbackForm');
  if (feedbackForm) {
    feedbackForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const target = (document.getElementById('fbTarget')?.value || '').trim();
      const details = (document.getElementById('fbDetails')?.value || '').trim();
      const contact = (document.getElementById('fbContact')?.value || '').trim();
      const ts = new Date().toISOString();

      try {
        const stored = JSON.parse(localStorage.getItem('ctg_user_feedback') || '[]');
        stored.push({ target, details, contact, timestamp: ts });
        localStorage.setItem('ctg_user_feedback', JSON.stringify(stored.slice(-30)));
      } catch (err) {
        console.warn(err);
      }

      const subject = encodeURIComponent(`[CTG PORTAL জরুরি সংশোধন] ${target || 'জরুরি হটলাইন'}`);
      const mailBody = encodeURIComponent(
        `প্রতিষ্ঠান/থানা: ${target}\nসংশোধন বিবরণ:\n${details}\n\nযোগাযোগ: ${contact || 'উল্লেখ নেই'}\nসময়: ${ts}`
      );
      const mailtoHref = `mailto:ctgportal@gtouchbd.com?subject=${subject}&body=${mailBody}`;

      let noticeEl = document.getElementById('feedbackEmailNotice');
      if (!noticeEl) {
        noticeEl = document.createElement('div');
        noticeEl.id = 'feedbackEmailNotice';
        noticeEl.style.cssText = 'margin-top:12px; padding:10px 12px; border-radius:6px; background:rgba(31,92,88,0.1); border:1px solid var(--karnaphuli-teal); font-size:.84rem; line-height:1.5;';
        feedbackForm.insertAdjacentElement('afterend', noticeEl);
      }
      noticeEl.innerHTML = '';
      const bold = document.createElement('b');
      bold.textContent = 'নোটটি আপনার এই ব্রাউজারে সেভ হয়েছে';
      noticeEl.appendChild(bold);
      noticeEl.appendChild(document.createTextNode(' (সার্ভারে স্বয়ংক্রিয়ভাবে যায়নি)। সরাসরি অ্যাডমিনকে পাঠাতে নিচের বাটনে চাপুন:'));

      const row = document.createElement('div');
      row.style.cssText = 'margin-top:8px; display:flex; gap:8px; flex-wrap:wrap;';
      const mailLink = document.createElement('a');
      mailLink.href = mailtoHref;
      mailLink.className = 'chat-nav-btn teal';
      mailLink.textContent = 'ইমেইল অ্যাপে পাঠান ↗';
      const closeBtn = document.createElement('button');
      closeBtn.type = 'button';
      closeBtn.className = 'chat-nav-btn';
      closeBtn.dataset.action = 'closeFeedback';
      closeBtn.textContent = 'বন্ধ করুন';
      row.appendChild(mailLink);
      row.appendChild(closeBtn);
      noticeEl.appendChild(row);

      showToast(`"${target}" খসড়া ব্রাউজারে সেভ হয়েছে — ইমেইলে পাঠাতে বাটন ব্যবহার করুন।`);
      feedbackForm.reset();
    });
  }

  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action]');
    if (!el) return;
    const act = el.dataset.action;
    if (act === 'copyNumber') {
      copyNumber(el.dataset.copyNum || '', el.dataset.copyLabel || '');
    } else if (act === 'openFeedback') {
      openFeedback(el.dataset.feedbackTarget || '');
    } else if (act === 'closeFeedback') {
      closeFeedback();
    } else if (act === 'langNotice') {
      showToast('জরুরি ডিরেক্টরি বর্তমানে বাংলায় প্রদর্শিত হচ্ছে।');
    }
  });

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js')
        .catch(err => console.warn('[PWA] SW register error:', err));
    });
  }
})();
