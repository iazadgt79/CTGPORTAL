/* CTG Portal — share bar for guide/upazila/advertise pages.
   Adds Facebook / WhatsApp / copy-link buttons using the page's own URL and title. */
(function () {
  function init() {
    var main = document.querySelector('main');
    if (!main || document.querySelector('.share-bar')) return;
    var url = encodeURIComponent(window.location.href);
    var title = encodeURIComponent(document.title);
    var bar = document.createElement('div');
    bar.className = 'share-bar';
    bar.innerHTML =
      '<span class="share-label">শেয়ার করুন:</span>' +
      '<a class="share-btn share-fb" target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=' + url + '">ফেসবুক</a>' +
      '<a class="share-btn share-wa" target="_blank" rel="noopener" href="https://wa.me/?text=' + title + '%20' + url + '">WhatsApp</a>' +
      '<button type="button" class="share-btn share-copy">লিংক কপি</button>';
    var copyBtn = bar.querySelector('.share-copy');
    copyBtn.addEventListener('click', function () {
      var done = function () { copyBtn.textContent = 'কপি হয়েছে ✓'; };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(window.location.href).then(done, done);
      } else {
        var ta = document.createElement('textarea');
        ta.value = window.location.href;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (e) { /* ignore */ }
        document.body.removeChild(ta);
        done();
      }
    });
    main.appendChild(bar);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
