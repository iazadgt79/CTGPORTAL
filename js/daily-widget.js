/**
 * CTG Portal — Daily widget: Chattogram prayer times (local astronomical
 * calculation, no external API — CSP-safe) + live weather (Open-Meteo,
 * already allowed in _headers connect-src).
 *
 * Prayer method: University of Islamic Sciences, Karachi (Fajr 18°, Isha 18°),
 * Hanafi Asr (shadow factor 2) — the convention most mosques in Bangladesh
 * follow. Coordinates: 22.3569°N, 91.7832°E, Asia/Dhaka (UTC+6, no DST).
 * Times are calculated estimates; a mosque's jamaat time may differ.
 */
(function () {
  'use strict';
  var LAT = 22.3569, LNG = 91.7832, TZ = 6; // Asia/Dhaka
  var FAJR_ANGLE = 18, ISHA_ANGLE = 18, ASR_FACTOR = 2; // Karachi + Hanafi

  var rad = Math.PI / 180;
  function sin(d) { return Math.sin(d * rad); }
  function cos(d) { return Math.cos(d * rad); }
  function tan(d) { return Math.tan(d * rad); }
  function asin(x) { return Math.asin(x) / rad; }
  function acos(x) { return Math.acos(x) / rad; }
  function atan2(y, x) { return Math.atan2(y, x) / rad; }
  function fixAngle(a) { a = a % 360; return a < 0 ? a + 360 : a; }
  function fixHour(h) { h = h % 24; return h < 0 ? h + 24 : h; }

  // Julian day for a Gregorian date (at noon UTC basis used by solar calc)
  function julianDay(y, m, d) {
    if (m <= 2) { y -= 1; m += 12; }
    var A = Math.floor(y / 100), B = 2 - A + Math.floor(A / 4);
    return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5;
  }

  // Sun declination (deg) and equation of time (hours) for Julian day
  function sunPosition(jd) {
    var D = jd - 2451545.0;
    var g = fixAngle(357.529 + 0.98560028 * D);
    var q = fixAngle(280.459 + 0.98564736 * D);
    var L = fixAngle(q + 1.915 * sin(g) + 0.020 * sin(2 * g));
    var e = 23.439 - 0.00000036 * D;
    var RA = fixHour(atan2(cos(e) * sin(L), cos(L)) / 15);
    var decl = asin(sin(e) * sin(L));
    var eqt = q / 15 - RA;
    if (eqt > 12) eqt -= 24; else if (eqt < -12) eqt += 24;
    return { declination: decl, equation: eqt };
  }

  // Hour angle (in hours) when sun reaches `angle` degrees below horizon
  // (negative angle = above horizon, used for Asr altitude)
  function hourAngle(angle, decl) {
    var cosH = (-sin(angle) - sin(decl) * sin(LAT)) / (cos(decl) * cos(LAT));
    if (cosH < -1 || cosH > 1) return NaN;
    return acos(cosH) / 15;
  }

  function prayerTimes(date) {
    var jd = julianDay(date.getFullYear(), date.getMonth() + 1, date.getDate()) - LNG / (15 * 24);
    // Two-pass refinement: recompute sun position at each event's approx time
    function compute(guess) {
      var sun = sunPosition(jd + guess / 24);
      var noon = fixHour(12 - sun.equation);
      var asrAlt = Math.atan(1 / (ASR_FACTOR + tan(Math.abs(LAT - sun.declination)))) / rad;
      return {
        fajr: noon - hourAngle(FAJR_ANGLE, sun.declination),
        sunrise: noon - hourAngle(0.833, sun.declination),
        dhuhr: noon,
        asr: noon + hourAngle(-asrAlt, sun.declination),
        maghrib: noon + hourAngle(0.833, sun.declination),
        isha: noon + hourAngle(ISHA_ANGLE, sun.declination)
      };
    }
    var t = compute(12);
    // refine each with its own sun position
    Object.keys(t).forEach(function (k) {
      var sun = sunPosition(jd + t[k] / 24);
      var noon = fixHour(12 - sun.equation);
      var asrAlt = Math.atan(1 / (ASR_FACTOR + tan(Math.abs(LAT - sun.declination)))) / rad;
      if (k === 'fajr') t[k] = noon - hourAngle(FAJR_ANGLE, sun.declination);
      else if (k === 'sunrise') t[k] = noon - hourAngle(0.833, sun.declination);
      else if (k === 'dhuhr') t[k] = noon;
      else if (k === 'asr') t[k] = noon + hourAngle(-asrAlt, sun.declination);
      else if (k === 'maghrib') t[k] = noon + hourAngle(0.833, sun.declination);
      else if (k === 'isha') t[k] = noon + hourAngle(ISHA_ANGLE, sun.declination);
    });
    // Convert local solar time to clock time (Asia/Dhaka)
    var offset = TZ - LNG / 15;
    Object.keys(t).forEach(function (k) { t[k] = fixHour(t[k] + offset); });
    return t;
  }

  var BN = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  function bnNum(s) { return String(s).replace(/\d/g, function (d) { return BN[+d]; }); }
  function fmt(h) {
    if (!isFinite(h)) return '—';
    var mins = Math.round(h * 60);
    var hh = Math.floor(mins / 60) % 24, mm = mins % 60;
    var suffix = hh < 12 ? 'সকাল' : (hh < 16 ? 'দুপুর' : (hh < 19 ? 'বিকাল' : 'রাত'));
    var h12 = hh % 12; if (h12 === 0) h12 = 12;
    return bnNum(h12 + ':' + (mm < 10 ? '0' : '') + mm) + ' ' + suffix;
  }

  function dhakaNow() {
    // Current wall-clock in Asia/Dhaka regardless of visitor timezone
    return new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Dhaka' }));
  }

  function renderPrayer() {
    var el = document.getElementById('prayerTimesList');
    if (!el) return;
    var now = dhakaNow();
    var t = prayerTimes(now);
    var items = [
      ['ফজর', t.fajr], ['সূর্যোদয়', t.sunrise], ['যোহর', t.dhuhr],
      ['আসর (হানাফি)', t.asr], ['মাগরিব', t.maghrib], ['এশা', t.isha]
    ];
    var nowH = now.getHours() + now.getMinutes() / 60;
    var nextIdx = -1;
    for (var i = 0; i < items.length; i++) {
      if (i === 1) continue; // sunrise is a marker, not a prayer
      if (items[i][1] > nowH) { nextIdx = i; break; }
    }
    el.innerHTML = items.map(function (it, i) {
      return '<div class="prayer-item' + (i === nextIdx ? ' next' : '') + '">' +
        '<span class="prayer-name">' + it[0] + (i === nextIdx ? ' · পরবর্তী' : '') + '</span>' +
        '<span class="prayer-time">' + fmt(it[1]) + '</span></div>';
    }).join('');
    var dateEl = document.getElementById('prayerDateLine');
    if (dateEl) {
      var months = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'];
      dateEl.textContent = 'আজ ' + bnNum(now.getDate()) + ' ' + months[now.getMonth()] + ' ' + bnNum(now.getFullYear()) + ' · চট্টগ্রাম';
    }
  }

  var WMO = {
    0: 'পরিষ্কার আকাশ', 1: 'প্রায় পরিষ্কার', 2: 'আংশিক মেঘলা', 3: 'মেঘলা',
    45: 'কুয়াশা', 48: 'কুয়াশা', 51: 'হালকা গুঁড়ি বৃষ্টি', 53: 'গুঁড়ি বৃষ্টি', 55: 'ঘন গুঁড়ি বৃষ্টি',
    61: 'হালকা বৃষ্টি', 63: 'বৃষ্টি', 65: 'ভারী বৃষ্টি', 80: 'বৃষ্টির ঝাপটা', 81: 'বৃষ্টির ঝাপটা',
    82: 'ভারী বৃষ্টির ঝাপটা', 95: 'বজ্রসহ বৃষ্টি', 96: 'বজ্রসহ বৃষ্টি', 99: 'বজ্রসহ বৃষ্টি'
  };

  function renderWeather() {
    var el = document.getElementById('dailyWeatherBody');
    if (!el || typeof fetch !== 'function') return;
    var url = 'https://api.open-meteo.com/v1/forecast?latitude=' + LAT + '&longitude=' + LNG +
      '&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,rain' +
      '&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Asia%2FDhaka&forecast_days=1';
    fetch(url).then(function (r) {
      if (!r.ok) throw new Error('weather ' + r.status);
      return r.json();
    }).then(function (d) {
      var c = d.current || {}, dy = d.daily || {};
      var cond = WMO[c.weather_code] || 'আবহাওয়া';
      var rows = [
        ['অনুভূত তাপমাত্রা', bnNum(Math.round(c.apparent_temperature)) + '°C'],
        ['আর্দ্রতা', bnNum(Math.round(c.relative_humidity_2m)) + '%'],
        ['বাতাস', bnNum(Math.round(c.wind_speed_10m)) + ' কিমি/ঘণ্টা'],
        ['বৃষ্টি (বর্তমান)', bnNum(c.rain != null ? c.rain : 0) + ' মিমি']
      ];
      if (dy.temperature_2m_max && dy.temperature_2m_max.length) {
        rows.push(['আজ সর্বোচ্চ / সর্বনিম্ন', bnNum(Math.round(dy.temperature_2m_max[0])) + '°C / ' + bnNum(Math.round(dy.temperature_2m_min[0])) + '°C']);
      }
      if (dy.precipitation_probability_max && dy.precipitation_probability_max[0] != null) {
        rows.push(['বৃষ্টির সম্ভাবনা (আজ)', bnNum(dy.precipitation_probability_max[0]) + '%']);
      }
      el.innerHTML = '<div class="daily-weather-main"><span class="daily-weather-temp">' +
        bnNum(Math.round(c.temperature_2m)) + '°C</span><span class="daily-weather-cond">' + cond + '</span></div>' +
        rows.map(function (r) {
          return '<div class="prayer-item"><span class="prayer-name">' + r[0] + '</span><span class="prayer-time">' + r[1] + '</span></div>';
        }).join('');
      if (window.ctgI18n) window.ctgI18n.refresh();
    }).catch(function () {
      el.innerHTML = '<p class="daily-widget-note">এই মুহূর্তে লাইভ আবহাওয়া পাওয়া যাচ্ছে না। কিছুক্ষণ পর আবার চেষ্টা করুন।</p>';
    });
  }

  if (typeof document !== 'undefined') {
    document.addEventListener('ctg:langchange', function () {
      renderPrayer();
      if (window.ctgI18n) window.ctgI18n.refresh();
    });
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () { renderPrayer(); renderWeather(); });
    } else { renderPrayer(); renderWeather(); }
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { prayerTimes: prayerTimes, fmt: fmt };
  }
})();
