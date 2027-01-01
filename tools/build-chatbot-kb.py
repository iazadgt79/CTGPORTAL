#!/usr/bin/env python3
"""
Sync the chatbot's local knowledge data from the site's own sources.

Sources (single source of truth = the published site):
  - index.html      : hotel (#hotel), hospital (#hospital) and directory
                      (#directory, data-category cards) listings
  - emergency.html  : emergency cards (name / location / phone)
  - *-guide.html    : 15 guide pages (title + meta description)
  - upazila-*.html  : 16 upazila pages (title + meta description)
  - js/data.js      : searchIndex entries (places, culture, services)

Output: js/chatbot-data.js  (window.ctgBotData, lazy-loaded with chatbot-kb.js)
Run after any content update:  python3 tools/build-chatbot-kb.py
Idempotent: same sources -> same output (no timestamps in file).
"""
import html as htmlmod
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

def clean(s):
    s = re.sub(r'<[^>]+>', ' ', s or '')
    s = htmlmod.unescape(s)
    return re.sub(r'\s+', ' ', s).strip()

def section(html_text, sec_id):
    m = re.search(rf'<section id="{sec_id}"[^>]*>(.*?)</section>', html_text, re.S)
    return m.group(1) if m else ''

def parse_cards(fragment, default_cat):
    """info-card blocks -> entries. Splits on card starts; title/type/rows/tel."""
    out = []
    starts = [m.start() for m in re.finditer(r'class="info-card[ "]', fragment)]
    for i, st in enumerate(starts):
        block = fragment[st: starts[i + 1] if i + 1 < len(starts) else len(fragment)]
        if 'directory-summary-card' in block[:200]:
            continue
        tm = re.search(r'info-card-title">(.*?)</div>', block, re.S)
        if not tm:
            continue
        title = clean(tm.group(1))
        typ = clean((re.search(r'info-card-type">(.*?)</div>', block, re.S) or [None, ''])[1])
        rows = [clean(r) for r in re.findall(r'info-row">(.*?)</div>', block, re.S)]
        rows = [r for r in rows if r]
        cat_m = re.search(r'data-category="([^"]+)"', block[:300])
        area_m = re.search(r'data-area="([^"]+)"', block[:300])
        tels = []
        for t in re.findall(r'href="tel:([+0-9]+)"', block):
            if t not in tels:
                tels.append(t)
        text = ' · '.join([x for x in [typ] + rows if x])
        if tels and not any(t[-6:] in text.replace('-', '').replace(' ', '') for t in tels):
            text += ' · ফোন: ' + ', '.join(tels)
        kw = ' '.join([title, typ, area_m.group(1) if area_m else ''])
        out.append({
            'cat': cat_m.group(1) if cat_m else default_cat,
            'title': title,
            'text': text[:520],
            'kw': kw[:220],
        })
    return out

def parse_emergency(html_text):
    out = []
    for block in re.split(r'class="emergency-card', html_text)[1:]:
        nm = re.search(r'em-name">(.*?)</div>', block, re.S)
        if not nm:
            continue
        name = clean(nm.group(1))
        loc = clean((re.search(r'em-location">(.*?)</div>', block, re.S) or [None, ''])[1])
        phone = clean((re.search(r'em-phone-display[^>]*>(.*?)</div>', block, re.S) or [None, ''])[1])
        # dedupe repeated number in display ("০১৩২০-০৫৭৯৯৮, ০১৩২০-০৫৭৯৯৮")
        parts = []
        for p in phone.split(','):
            p = p.strip()
            if p and p not in parts:
                parts.append(p)
        phone = ', '.join(parts)
        text = ' · '.join(x for x in [loc, ('ফোন: ' + phone) if phone else ''] if x)
        out.append({'cat': 'emergency', 'title': name, 'text': text[:420],
                    'kw': (name + ' জরুরি নম্বর হটলাইন emergency')[:220]})
    return out

def parse_pages(pattern, cat):
    out = []
    for f in sorted(ROOT.glob(pattern)):
        t = f.read_text(encoding='utf-8')
        title = clean((re.search(r'<title>(.*?)</title>', t, re.S) or [None, f.stem])[1])
        title = re.split(r'\s*[|—-]\s*চট্টগ্রাম পোর্টাল', title)[0].strip()
        desc = ''
        dm = re.search(r'<meta name="description" content="([^"]+)"', t)
        if dm:
            desc = clean(dm.group(1))
        slug = f.stem.replace('-guide', '').replace('upazila-', '').replace('-', ' ')
        out.append({'cat': cat, 'title': title,
                    'text': (desc + f' · বিস্তারিত: /{f.name}')[:520],
                    'kw': (title + ' ' + slug)[:220]})
    return out

def parse_search_index():
    t = (ROOT / 'js/data.js').read_text(encoding='utf-8')
    m = re.search(r'const searchIndex = \[(.*)\];?\s*$', t, re.S)
    body = m.group(1) if m else ''
    out = []
    for obj in re.findall(r'\{\s*title:.*?\}', body, re.S):
        def field(name):
            fm = re.search(rf'{name}:\s*"((?:[^"\\]|\\.)*)"', obj)
            return fm.group(1).replace('\\"', '"') if fm else ''
        title, desc, typ, kw = field('title'), field('desc'), field('type'), field('keywords')
        if not title:
            continue
        out.append({'cat': field('category') or 'place', 'title': title,
                    'text': ' · '.join(x for x in [typ, desc] if x)[:420],
                    'kw': (title + ' ' + kw)[:260]})
    return out

def norm_key(title):
    return re.sub(r'[^0-9a-z\u0980-\u09FF]+', '', title.lower())

def main():
    index = (ROOT / 'index.html').read_text(encoding='utf-8')
    emergency = (ROOT / 'emergency.html').read_text(encoding='utf-8')

    groups = [
        ('hotel', parse_cards(section(index, 'hotel'), 'hotel')),
        ('hospital', parse_cards(section(index, 'hospital'), 'hospital')),
        ('directory', parse_cards(section(index, 'directory'), 'directory')),
        ('emergency', parse_emergency(emergency)),
        ('guide', parse_pages('*-guide.html', 'guide')),
        ('upazila', parse_pages('upazila-*.html', 'upazila')),
        ('search', parse_search_index()),
    ]

    entries, seen = [], {}
    for gname, items in groups:
        kept = 0
        for e in items:
            k = norm_key(e['title'])
            if k in seen:
                # keep the richer text (more facts / phone) for same title,
                # but merge keywords so Bangla/English aliases survive dedupe
                prev = entries[seen[k]]
                merged_kw = (prev['kw'] + ' ' + e['kw'])[:320]
                if len(e['text']) > len(prev['text']):
                    e = dict(e, kw=merged_kw)
                    entries[seen[k]] = e
                else:
                    prev['kw'] = merged_kw
                continue
            seen[k] = len(entries)
            entries.append(e)
            kept += 1
        print(f'{gname}: {len(items)} found, {kept} new')

    # compact array form: [cat, title, text, kw]
    data = [[e['cat'], e['title'], e['text'], e['kw']] for e in entries]
    payload = json.dumps(data, ensure_ascii=False, separators=(',', ':'))
    out = (
        '/**\n'
        ' * GENERATED by tools/build-chatbot-kb.py — do not edit by hand.\n'
        ' * Synced from index.html / emergency.html / guide+upazila pages / js/data.js searchIndex.\n'
        ' * Re-run: python3 tools/build-chatbot-kb.py\n'
        ' * Format: [category, title, text, keywords]\n'
        ' */\n'
        f'window.ctgBotData = {payload};\n'
    )
    dest = ROOT / 'js/chatbot-data.js'
    dest.write_text(out, encoding='utf-8')
    from collections import Counter
    print('total entries:', len(entries), dict(Counter(e['cat'] for e in entries)))
    print('written:', dest, len(out.encode('utf-8')), 'bytes')

if __name__ == '__main__':
    sys.exit(main())
