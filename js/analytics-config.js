/* CTG Portal — Analytics / Search Console configuration.
 *
 * মালিকের জন্য নির্দেশ:
 * 1) Google Analytics (GA4) প্রপার্টি বানিয়ে Measurement ID (G-XXXXXXXXXX) পেলে
 *    নিচের GA_MEASUREMENT_ID-তে বসান। ID না বসানো পর্যন্ত কোনো ট্র্যাকিং চলবে না।
 * 2) Google Search Console-এ সাইট যোগ করে HTML tag যাচাই পদ্ধতি বেছে নিলে
 *    যে meta ট্যাগ পাবেন, সেটা index.html-এর <head>-এ মন্তব্য করা জায়গায় বসান।
 *    (DNS যাচাই করলে meta ট্যাগ লাগবে না।)
 */
(function () {
  var GA_MEASUREMENT_ID = ''; // <-- এখানে আসল GA4 ID বসান, যেমন 'G-ABC123XYZ0'
  if (!GA_MEASUREMENT_ID) return;
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_MEASUREMENT_ID;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', GA_MEASUREMENT_ID);
})();
