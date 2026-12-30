/* ============================================================
   معرض الأصيل للسيارات — app.js
   Pure vanilla JS: data, SVG car art, filters, modal, motion
   ============================================================ */
(() => {
  'use strict';

  /* ---------------------------------------------------------
     1. SVG CAR ARTWORK GENERATOR
     Self-contained vector illustrations so every card renders
     instantly with zero external image requests.
  --------------------------------------------------------- */
  let uid = 0;
  const nextId = () => `g${++uid}`;

  const SHAPES = {
    سيدان: {
      body: 'M56 152 L56 138 Q56 127 69 124 L108 115 Q133 87 177 87 L228 87 Q268 87 293 115 L337 125 Q357 129 357 145 L357 152 Q357 161 346 161 L67 161 Q56 161 56 152 Z',
      windows: 'M124 114 Q144 95 177 95 L199 95 L199 114 Z M209 95 L228 95 Q259 95 278 114 L209 114 Z',
      roof: 'M177 87 L228 87',
      wheels: [[106, 161, 27], [301, 161, 27]],
      light: 'M347 137 L357 141 L357 149 L346 147 Z',
      tail: 'M56 138 L64 141 L64 149 L56 148 Z',
      ground: 189
    },
    SUV: {
      body: 'M54 150 L54 126 Q54 116 66 113 L104 106 Q124 74 168 72 L236 72 Q280 72 300 104 L340 114 Q358 118 358 134 L358 148 Q358 158 346 158 L66 158 Q54 158 54 150 Z',
      windows: 'M120 104 Q136 82 168 81 L198 81 L198 104 Z M208 81 L236 81 Q266 82 284 104 L208 104 Z',
      roof: 'M168 72 L236 72',
      wheels: [[106, 158, 30], [302, 158, 30]],
      light: 'M346 126 L358 130 L358 140 L345 137 Z',
      tail: 'M54 122 L63 125 L63 136 L54 134 Z',
      ground: 190
    },
    هاتشباك: {
      body: 'M62 152 L62 136 Q62 126 74 123 L104 115 Q124 88 164 87 L206 87 Q244 87 268 115 L330 126 Q352 130 352 146 L352 152 Q352 161 340 161 L74 161 Q62 161 62 152 Z',
      windows: 'M118 113 Q134 95 164 95 L184 95 L184 113 Z M194 95 L206 95 Q236 95 254 113 L194 113 Z',
      roof: 'M164 87 L206 87',
      wheels: [[104, 161, 26], [296, 161, 26]],
      light: 'M340 138 L352 142 L352 150 L339 148 Z',
      tail: 'M62 134 L70 137 L70 147 L62 146 Z',
      ground: 189
    },
    كوبيه: {
      body: 'M48 154 L48 141 Q48 131 62 128 L104 121 Q128 92 172 90 L222 90 Q266 92 296 122 L344 132 Q362 136 362 150 L362 154 Q362 163 350 163 L60 163 Q48 163 48 154 Z',
      windows: 'M124 120 Q146 99 172 98 L196 98 L196 120 Z M206 98 L222 98 Q254 99 276 120 L206 120 Z',
      roof: 'M172 90 L222 90',
      wheels: [[102, 163, 25], [306, 163, 25]],
      light: 'M352 142 L362 146 L362 154 L350 151 Z',
      tail: 'M48 138 L56 141 L56 150 L48 150 Z',
      ground: 190
    },
    'بيك أب': {
      body: 'M54 150 L54 124 Q54 114 66 111 L102 104 Q120 74 162 73 L214 73 Q244 73 258 100 L258 108 L342 116 Q358 119 358 134 L358 148 Q358 158 346 158 L66 158 Q54 158 54 150 Z',
      windows: 'M116 102 Q132 82 162 81 L188 81 L188 102 Z M198 81 L214 81 Q234 82 244 102 L198 102 Z',
      roof: 'M162 73 L214 73',
      wheels: [[104, 158, 29], [300, 158, 29]],
      light: 'M346 126 L358 130 L358 140 L345 137 Z',
      tail: 'M54 120 L63 123 L63 134 L54 132 Z',
      ground: 190
    }
  };

  function carSVG(opts = {}) {
    const {
      color = '#c9ccd4',
      type = 'سيدان',
      accent = '#e6b34a',
      big = false
    } = opts;

    const paint = ensureContrast(color);
    const s = SHAPES[type] || SHAPES['سيدان'];
    const g = nextId();
    const bodyId = `bd-${g}`;
    const glassId = `gl-${g}`;
    const rimId = `rm-${g}`;
    const glowId = `gw-${g}`;

    const wheels = s.wheels.map(([cx, cy, r]) => `
      <g>
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="#0b0b0d"/>
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="rgba(255,255,255,.10)" stroke-width="1.5"/>
        <circle cx="${cx}" cy="${cy}" r="${r * 0.58}" fill="url(#${rimId})"/>
        <circle cx="${cx}" cy="${cy}" r="${r * 0.58}" fill="none" stroke="rgba(0,0,0,.45)" stroke-width="1.2"/>
        ${Array.from({ length: 6 }).map((_, i) => {
          const a = (i * Math.PI) / 3;
          const x1 = cx + Math.cos(a) * r * 0.16, y1 = cy + Math.sin(a) * r * 0.16;
          const x2 = cx + Math.cos(a) * r * 0.52, y2 = cy + Math.sin(a) * r * 0.52;
          return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="rgba(0,0,0,.38)" stroke-width="1.6" stroke-linecap="round"/>`;
        }).join('')}
        <circle cx="${cx}" cy="${cy}" r="${r * 0.14}" fill="#1b1b20"/>
      </g>`).join('');

    return `
<svg viewBox="0 0 420 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="سيارة">
  <defs>
    <linearGradient id="${bodyId}" x1="0" y1="0" x2="0.25" y2="1">
      <stop offset="0%" stop-color="${lighten(paint, 34)}"/>
      <stop offset="42%" stop-color="${paint}"/>
      <stop offset="100%" stop-color="${darken(paint, 42)}"/>
    </linearGradient>
    <linearGradient id="${glassId}" x1="0" y1="0" x2="0.4" y2="1">
      <stop offset="0%" stop-color="#9fb6d6" stop-opacity=".55"/>
      <stop offset="55%" stop-color="#2a3648" stop-opacity=".9"/>
      <stop offset="100%" stop-color="#10161f"/>
    </linearGradient>
    <radialGradient id="${rimId}" cx="0.5" cy="0.45" r="0.6">
      <stop offset="0%" stop-color="#e8e9ee"/>
      <stop offset="55%" stop-color="#a9adb8"/>
      <stop offset="100%" stop-color="#5c606b"/>
    </radialGradient>
    <radialGradient id="${glowId}" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="${accent}" stop-opacity=".30"/>
      <stop offset="100%" stop-color="${accent}" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <!-- ambient glow -->
  <ellipse cx="210" cy="150" rx="190" ry="86" fill="url(#${glowId})"/>

  <!-- ground shadow -->
  <ellipse cx="208" cy="${s.ground + 4}" rx="146" ry="11" fill="#000" opacity=".55"/>

  <!-- body -->
  <path d="${s.body}" fill="url(#${bodyId})"/>
  <path d="${s.body}" fill="none" stroke="rgba(255,255,255,.16)" stroke-width="1.4"/>

  <!-- windows -->
  <g fill="url(#${glassId})" stroke="rgba(255,255,255,.16)" stroke-width="1">
    ${s.windows.split(' M').map((p, i) => `<path d="${i ? 'M' + p : p}"/>`).join('')}
  </g>

  <!-- roof highlight -->
  <path d="${s.roof}" stroke="rgba(255,255,255,.4)" stroke-width="1.6" stroke-linecap="round" fill="none"/>

  <!-- body crease -->
  <path d="M86 ${s.ground - 22} L330 ${s.ground - 26}" stroke="rgba(255,255,255,.13)" stroke-width="1.4" stroke-linecap="round"/>

  <!-- lights -->
  <path d="${s.light}" fill="#fff8e2"/>
  <path d="${s.light}" fill="${accent}" opacity=".35"/>
  <path d="${s.tail}" fill="#ff4d5e"/>

  <!-- door line + handle -->
  <path d="M200 ${s.ground - 52} L200 ${s.ground - 8}" stroke="rgba(0,0,0,.30)" stroke-width="1.4"/>
  <rect x="176" y="${s.ground - 44}" width="15" height="3.4" rx="1.7" fill="rgba(255,255,255,.34)"/>
  <rect x="212" y="${s.ground - 44}" width="15" height="3.4" rx="1.7" fill="rgba(255,255,255,.34)"/>

  <!-- mirror -->
  <path d="M198 ${s.ground - 66} l-14 -5 l1 7 l13 2 z" fill="${darken(paint, 40)}"/>

  ${wheels}

  <!-- gloss sweep -->
  <path d="${s.body}" fill="none" stroke="rgba(255,255,255,.10)" stroke-width="14" opacity=".35"/>
</svg>`;
  }

  /* small colour helpers */
  function parseColor(c) {
    if (c.startsWith('rgb')) return c.match(/\d+/g).map(Number).slice(0, 3);
    const h = c.replace('#', '');
    const n = h.length === 3 ? h.split('').map(x => x + x).join('') : h;
    return [parseInt(n.slice(0, 2), 16), parseInt(n.slice(2, 4), 16), parseInt(n.slice(4, 6), 16)];
  }
  function lighten(c, amt) {
    const [r, g, b] = parseColor(c);
    return `rgb(${Math.min(255, r + amt)},${Math.min(255, g + amt)},${Math.min(255, b + amt)})`;
  }
  function darken(c, amt) {
    const [r, g, b] = parseColor(c);
    return `rgb(${Math.max(0, r - amt)},${Math.max(0, g - amt)},${Math.max(0, b - amt)})`;
  }
  /* keep near-black paint readable against the dark stage */
  function ensureContrast(c) {
    const [r, g, b] = parseColor(c);
    const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    if (lum >= 64) return c;
    const k = ((64 - lum) / 64) * 0.62;
    const mix = v => Math.round(v + (152 - v) * k);
    return `rgb(${mix(r)},${mix(g)},${mix(b)})`;
  }

  /* ---------------------------------------------------------
     2. INVENTORY DATA
  --------------------------------------------------------- */
  const CARS = [
    /* ---------- للبيع ---------- */
    { id: 's1', mode: 'sale', brand: 'مرسيدس', name: 'مرسيدس C200', trim: 'AMG Line · فل أوبشن', type: 'سيدان', year: 2024, km: '12,000', gear: 'أوتوماتيك', fuel: 'بنزين', seats: 5, price: 1850000, old: 1920000, color: '#c9ccd4', badge: 'وارد الخليج', tag: 'gold', feat: ['فتحة سقف بانوراما', 'كاميرا 360', 'مقاعد جلد طبيعي', 'نظام صوت Burmester', 'حساسات ركن أمامية وخلفية', 'ضمان سنة'] },
    { id: 's2', mode: 'sale', brand: 'بي إم دبليو', name: 'بي إم دبليو 320i', trim: 'Sport Line', type: 'سيدان', year: 2023, km: '28,500', gear: 'أوتوماتيك', fuel: 'بنزين', seats: 5, price: 1650000, color: '#2f5ea8', badge: 'فحص كامل', tag: 'green', feat: ['شاشة 10.25 بوصة', 'مقاعد رياضية', 'إضاءة LED محيطية', 'Apple CarPlay', 'عجلات 18 بوصة'] },
    { id: 's3', mode: 'sale', brand: 'تويوتا', name: 'تويوتا كورولا', trim: 'Elite · 1.6', type: 'سيدان', year: 2024, km: '9,800', gear: 'أوتوماتيك', fuel: 'بنزين', seats: 5, price: 1150000, color: '#f0f1f4', badge: 'زيرو كيلو', tag: 'blue', feat: ['حساسات خلفية', 'شاشة وسائط', 'كاميرا خلفية', 'مثبت سرعة', 'مفتاح ذكي'] },
    { id: 's4', mode: 'sale', brand: 'هيونداي', name: 'هيونداي توسان', trim: 'Smart Plus', type: 'SUV', year: 2024, km: '15,200', gear: 'أوتوماتيك', fuel: 'بنزين', seats: 5, price: 1480000, color: '#3f6f5a', badge: 'الأكثر طلبًا', tag: 'gold', feat: ['فتحة سقف', 'مقاعد مدفأة', 'شاشة 10 بوصة', 'كاميرا خلفية', 'حساسات ركن'] },
    { id: 's5', mode: 'sale', brand: 'كيا', name: 'كيا سبورتاج', trim: 'GT Line', type: 'SUV', year: 2023, km: '34,100', gear: 'أوتوماتيك', fuel: 'بنزين', seats: 5, price: 1390000, old: 1450000, color: '#8a1f2c', badge: 'سعر مخفض', tag: 'blue', feat: ['فتحة سقف بانوراما', 'شاشة 12.3 بوصة', 'مقاعد جلد', 'نظام صوت JBL', 'حساسات 360'] },
    { id: 's6', mode: 'sale', brand: 'نيسان', name: 'نيسان صني', trim: 'Super Saloon', type: 'سيدان', year: 2023, km: '42,000', gear: 'أوتوماتيك', fuel: 'بنزين', seats: 5, price: 620000, color: '#b9bcc4', badge: 'مناسب للبداية', tag: 'green', feat: ['تكييف قوي', 'كاميرا خلفية', 'حساسات ركن', 'بلوتوث', 'مرايا كهرباء'] },
    { id: 's7', mode: 'sale', brand: 'شيفروليه', name: 'شيفروليه كابتيفا', trim: 'LT · 7 راكب', type: 'SUV', year: 2022, km: '51,300', gear: 'أوتوماتيك', fuel: 'بنزين', seats: 7, price: 1050000, color: '#3b4a5c', badge: 'عائلية', tag: 'blue', feat: ['7 مقاعد', 'تكييف خلفي', 'كاميرا خلفية', 'شاشة لمس', 'حساسات'] },
    { id: 's8', mode: 'sale', brand: 'أودي', name: 'أودي A5', trim: 'S Line · كوبيه', type: 'كوبيه', year: 2023, km: '18,700', gear: 'أوتوماتيك', fuel: 'بنزين', seats: 4, price: 2400000, color: '#16181d', badge: 'نسخة نادرة', tag: 'gold', feat: ['محرك 252 حصان', 'Quattro دفع رباعي', 'مقاعد رياضية', 'نظام صوت Bang & Olufsen', 'فتحة سقف'] },
    { id: 's9', mode: 'sale', brand: 'لاند روفر', name: 'لاند روفر ديسكفري', trim: 'HSE', type: 'SUV', year: 2022, km: '63,400', gear: 'أوتوماتيك', fuel: 'بنزين', seats: 7, price: 3100000, color: '#e8e6e1', badge: 'فحص كامل', tag: 'green', feat: ['تعليق هوائي', '7 مقاعد', 'فتحة سقف', 'نظام صوت Meridian', 'كاميرا 360'] },
    { id: 's10', mode: 'sale', brand: 'فيات', name: 'فيات تيبو', trim: '1.4 T-Jet', type: 'سيدان', year: 2023, km: '26,900', gear: 'أوتوماتيك', fuel: 'بنزين', seats: 5, price: 690000, color: '#c02636', badge: 'أقساط متاحة', tag: 'blue', feat: ['محرك تيربو', 'شاشة 7 بوصة', 'حساسات خلفية', 'تكييف تاتش', 'مثبت سرعة'] },
    { id: 's11', mode: 'sale', brand: 'ميتسوبيشي', name: 'ميتسوبيشي L200', trim: 'دوبل كابينة', type: 'بيك أب', year: 2023, km: '38,600', gear: 'يدوي', fuel: 'ديزل', seats: 5, price: 980000, color: '#5a6470', badge: 'شغل شاق', tag: 'green', feat: ['دفع رباعي', 'صندوق 1.5 طن', 'كابينة مزدوجة', 'تعليق مقوى', 'هيكل حماية'] },
    { id: 's12', mode: 'sale', brand: 'فولكس فاجن', name: 'جولف GTI', trim: '2.0 TSI', type: 'هاتشباك', year: 2022, km: '31,200', gear: 'أوتوماتيك', fuel: 'بنزين', seats: 5, price: 1250000, color: '#d94a1e', badge: 'رياضية', tag: 'gold', feat: ['محرك 245 حصان', 'فتيس DSG', 'مقاعد GTI', 'نظام صوت Dynaudio', 'جنوط 18'] },
    { id: 's13', mode: 'sale', brand: 'تسلا', name: 'تسلا موديل 3', trim: 'Long Range', type: 'سيدان', year: 2024, km: '7,400', gear: 'أوتوماتيك', fuel: 'كهرباء', seats: 5, price: 2150000, color: '#7a8a9a', badge: 'كهربائية', tag: 'blue', feat: ['مدى 620 كم', 'Autopilot', 'شحن سريع', 'سقف زجاجي بانورامي', 'شاشة 15 بوصة'] },

    /* ---------- للإيجار ---------- */
    { id: 'r1', mode: 'rent', brand: 'تويوتا', name: 'تويوتا ياريس', trim: 'اقتصادية · يومي', type: 'هاتشباك', year: 2024, km: '250 كم/يوم', gear: 'أوتوماتيك', fuel: 'بنزين', seats: 5, price: 1200, color: '#dfe2e8', badge: 'الأكثر إيجارًا', tag: 'gold', feat: ['تكييف', 'بلوتوث', 'حساسات ركن', 'تأمين شامل', 'توصيل مجاني داخل القاهرة'] },
    { id: 'r2', mode: 'rent', brand: 'هيونداي', name: 'هيونداي إلنترا', trim: 'عائلية · يومي', type: 'سيدان', year: 2023, km: '250 كم/يوم', gear: 'أوتوماتيك', fuel: 'بنزين', seats: 5, price: 1600, color: '#3c5a8f', badge: 'متاحة الآن', tag: 'green', feat: ['كاميرا خلفية', 'شاشة لمس', 'تأمين شامل', 'كرسي أطفال متاح', 'توصيل المطار'] },
    { id: 'r3', mode: 'rent', brand: 'كيا', name: 'كيا سيراتو', trim: 'سيدان · يومي', type: 'سيدان', year: 2024, km: '250 كم/يوم', gear: 'أوتوماتيك', fuel: 'بنزين', seats: 5, price: 1500, color: '#9aa3ad', badge: 'جديدة', tag: 'blue', feat: ['CarPlay', 'حساسات 360', 'تأمين شامل', 'صيانة دورية', 'استبدال فوري'] },
    { id: 'r4', mode: 'rent', brand: 'بي إم دبليو', name: 'بي إم دبليو 520i', trim: 'فخمة · يومي', type: 'سيدان', year: 2023, km: '200 كم/يوم', gear: 'أوتوماتيك', fuel: 'بنزين', seats: 5, price: 4500, color: '#1a1c22', badge: 'VIP', tag: 'gold', feat: ['سائق اختياري', 'مقاعد جلد', 'فتحة سقف', 'تأمين شامل', 'توصيل لأي مكان'] },
    { id: 'r5', mode: 'rent', brand: 'مرسيدس', name: 'مرسيدس V-Class', trim: 'فان · عائلي', type: 'SUV', year: 2023, km: '300 كم/يوم', gear: 'أوتوماتيك', fuel: 'ديزل', seats: 8, price: 6000, color: '#2b2f36', badge: '8 مقاعد', tag: 'blue', feat: ['8 مقاعد جلد', 'شاشات خلفية', 'سائق اختياري', 'تكييف منفصل', 'مساحة أمتعة كبيرة'] },
    { id: 'r6', mode: 'rent', brand: 'لاند روفر', name: 'رينج روفر إيفوك', trim: 'SUV · يومي', type: 'SUV', year: 2022, km: '200 كم/يوم', gear: 'أوتوماتيك', fuel: 'بنزين', seats: 5, price: 5500, color: '#e6e4df', badge: 'فخمة', tag: 'gold', feat: ['دفع رباعي', 'فتحة سقف', 'نظام صوت Meridian', 'تأمين شامل', 'توصيل مجاني'] },
    { id: 'r7', mode: 'rent', brand: 'شيفروليه', name: 'شيفروليه أوبترا', trim: 'اقتصادية · يومي', type: 'سيدان', year: 2023, km: '300 كم/يوم', gear: 'أوتوماتيك', fuel: 'بنزين', seats: 5, price: 1300, color: '#6d7a86', badge: 'أفضل سعر', tag: 'green', feat: ['تكييف', 'كاميرا خلفية', 'تأمين شامل', 'بنزين ممتلئ', 'بدون مقدم'] },
    { id: 'r8', mode: 'rent', brand: 'نيسان', name: 'نيسان X-Trail', trim: 'SUV · أسبوعي', type: 'SUV', year: 2023, km: '250 كم/يوم', gear: 'أوتوماتيك', fuel: 'بنزين', seats: 7, price: 2800, color: '#41504a', badge: '7 مقاعد', tag: 'blue', feat: ['7 مقاعد', 'دفع رباعي', 'كاميرا 360', 'تأمين شامل', 'توصيل الساحل'] }
  ];

  const BRANDS = ['مرسيدس', 'بي إم دبليو', 'أودي', 'تويوتا', 'هيونداي', 'كيا', 'نيسان', 'شيفروليه', 'لاند روفر', 'فيات', 'ميتسوبيشي', 'فولكس فاجن', 'تسلا'];

  /* ---------------------------------------------------------
     3. STATE
  --------------------------------------------------------- */
  const state = {
    mode: 'sale',
    q: '',
    brand: 'all',
    type: 'all',
    sort: 'featured',
    favs: new Set(JSON.parse(localStorage.getItem('aseel_favs') || '[]'))
  };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  const fmt = n => n.toLocaleString('en-US');

  /* ---------------------------------------------------------
     4. RENDER INVENTORY
  --------------------------------------------------------- */
  const grid = $('#carGrid');
  const emptyState = $('#emptyState');
  const resultsCount = $('#resultsCount');

  function filtered() {
    let list = CARS.filter(c => c.mode === state.mode);

    if (state.q) {
      const q = state.q.trim().toLowerCase();
      list = list.filter(c =>
        (c.name + ' ' + c.brand + ' ' + c.trim + ' ' + c.type).toLowerCase().includes(q)
      );
    }
    if (state.brand !== 'all') list = list.filter(c => c.brand === state.brand);
    if (state.type !== 'all') list = list.filter(c => c.type === state.type);

    const sorters = {
      priceAsc: (a, b) => a.price - b.price,
      priceDesc: (a, b) => b.price - a.price,
      yearDesc: (a, b) => b.year - a.year,
      featured: () => 0
    };
    return [...list].sort(sorters[state.sort] || sorters.featured);
  }

  const specIcon = {
    year: '<svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
    km: '<svg viewBox="0 0 24 24"><path d="M4 18a8 8 0 1 1 16 0"/><path d="M12 18l4-5"/></svg>',
    gear: '<svg viewBox="0 0 24 24"><path d="M6 5v14M12 5v14M18 5v6a3 3 0 0 1-3 3h-3"/><circle cx="6" cy="19" r="1.4"/><circle cx="12" cy="19" r="1.4"/></svg>'
  };

  function cardHTML(car, i) {
    const isFav = state.favs.has(car.id);
    const priceLabel = car.mode === 'rent'
      ? `<b>${fmt(car.price)} <small style="font-size:11px">ج.م</small></b><small>/ يوم</small>`
      : `<b>${fmt(car.price)} <small style="font-size:11px">ج.م</small></b>${car.old ? `<small><s>${fmt(car.old)}</s></small>` : '<small>سعر نهائي شامل</small>'}`;

    return `
    <article class="card" data-id="${car.id}" style="animation-delay:${Math.min(i * 55, 420)}ms">
      <div class="card__media">
        <div class="card__badges">
          <span class="badge badge--${car.tag || 'gold'}">${car.badge || 'متاحة'}</span>
          <span class="badge">${car.year}</span>
        </div>
        <button class="card__fav ${isFav ? 'is-on' : ''}" data-fav="${car.id}" aria-label="أضف للمفضلة">
          <svg viewBox="0 0 24 24"><path d="M12 20s-7-4.6-7-9.4A4.1 4.1 0 0 1 12 7a4.1 4.1 0 0 1 7 3.6C19 15.4 12 20 12 20z"/></svg>
        </button>
        ${carSVG({ color: car.color, type: car.type })}
      </div>

      <div class="card__body">
        <div class="card__titleRow">
          <div>
            <h3 class="card__title">${car.name}</h3>
            <div class="card__trim">${car.trim}</div>
          </div>
          <span class="card__type">${car.type}</span>
        </div>

        <div class="specs">
          <div class="spec">${specIcon.year}<b>${car.year}</b><small>الموديل</small></div>
          <div class="spec">${specIcon.km}<b>${car.km}</b><small>${car.mode === 'rent' ? 'الحد اليومي' : 'عداد'}</small></div>
          <div class="spec">${specIcon.gear}<b>${car.gear}</b><small>${car.fuel}</small></div>
        </div>

        <div class="card__foot">
          <div class="price">${priceLabel}</div>
          <div class="card__actions">
            <button class="iconBtn" data-open="${car.id}" aria-label="التفاصيل" title="التفاصيل">
              <svg viewBox="0 0 24 24"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="12" r="2.6" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>
            </button>
            <button class="iconBtn" data-book="${car.id}" aria-label="${car.mode === 'rent' ? 'احجز' : 'احجز تجربة'}" title="${car.mode === 'rent' ? 'احجز العربية' : 'احجز تجربة قيادة'}" style="background:linear-gradient(135deg,var(--gold-2),var(--gold));color:#141005;border-color:transparent">
              <svg viewBox="0 0 24 24"><path d="M14 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </button>
          </div>
        </div>
      </div>
    </article>`;
  }

  function render() {
    const list = filtered();
    grid.innerHTML = list.map(cardHTML).join('');
    emptyState.hidden = list.length > 0;

    const word = state.mode === 'sale' ? 'سيارة متاحة للبيع' : 'سيارة متاحة للإيجار';
    resultsCount.innerHTML = `<b>${list.length}</b> ${word}`;
    $('#modeHint').textContent = state.mode === 'sale'
      ? 'أسعار الكاش شاملة الضريبة'
      : 'السعر لليوم · يشمل التأمين والصيانة';
  }

  /* ---------------------------------------------------------
     5. FILTER WIRING
  --------------------------------------------------------- */
  function buildBrandOptions() {
    const sel = $('#brandFilter');
    sel.innerHTML = '<option value="all">كل الماركات</option>' +
      BRANDS.map(b => `<option value="${b}">${b}</option>`).join('');
  }

  $('#searchInput').addEventListener('input', e => {
    state.q = e.target.value;
    render();
  });
  $('#brandFilter').addEventListener('change', e => { state.brand = e.target.value; render(); });
  $('#typeFilter').addEventListener('change', e => { state.type = e.target.value; render(); });
  $('#sortFilter').addEventListener('change', e => { state.sort = e.target.value; render(); });

  $$('.segmented__btn').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('.segmented__btn').forEach(b => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      state.mode = btn.dataset.mode;
      $('.segmented').dataset.active = state.mode;
      render();
    });
  });

  function resetFilters() {
    state.q = ''; state.brand = 'all'; state.type = 'all'; state.sort = 'featured';
    $('#searchInput').value = '';
    $('#brandFilter').value = 'all';
    $('#typeFilter').value = 'all';
    $('#sortFilter').value = 'featured';
    render();
  }
  $('#resetFilters').addEventListener('click', resetFilters);
  $('#emptyReset').addEventListener('click', resetFilters);

  /* ---------------------------------------------------------
     6. CARD ACTIONS (delegated)
  --------------------------------------------------------- */
  grid.addEventListener('click', e => {
    const fav = e.target.closest('[data-fav]');
    if (fav) {
      const id = fav.dataset.fav;
      if (state.favs.has(id)) state.favs.delete(id); else state.favs.add(id);
      localStorage.setItem('aseel_favs', JSON.stringify([...state.favs]));
      fav.classList.toggle('is-on');
      toast(state.favs.has(id) ? 'تمت الإضافة للمفضلة' : 'تم الحذف من المفضلة');
      return;
    }

    const open = e.target.closest('[data-open]');
    if (open) { openModal(open.dataset.open); return; }

    const book = e.target.closest('[data-book]');
    if (book) { bookCar(book.dataset.book); return; }

    const card = e.target.closest('.card');
    if (card) openModal(card.dataset.id);
  });

  /* ---------------------------------------------------------
     7. MODAL
  --------------------------------------------------------- */
  const modal = $('#modal');
  const modalBody = $('#modalBody');
  let lastFocus = null;

  function openModal(id) {
    const car = CARS.find(c => c.id === id);
    if (!car) return;

    const priceBlock = car.mode === 'rent'
      ? `<b>${fmt(car.price)} ج.م</b><small>لليوم · شامل التأمين</small>`
      : `<b>${fmt(car.price)} ج.م</b><small>سعر نهائي${car.old ? ' · كان ' + fmt(car.old) : ''}</small>`;

    modalBody.innerHTML = `
      <div class="mHero">
        ${carSVG({ color: car.color, type: car.type, big: true })}
        <div class="mHero__price">${priceBlock}</div>
      </div>
      <div class="mBody">
        <h3 id="modalTitle">${car.name}</h3>
        <div class="mSub">${car.trim} · ${car.brand} · ${car.type}</div>

        <div class="mSpecs">
          <div class="spec">${specIcon.year}<b>${car.year}</b><small>الموديل</small></div>
          <div class="spec">${specIcon.km}<b>${car.km}</b><small>${car.mode === 'rent' ? 'الحد اليومي' : 'العداد'}</small></div>
          <div class="spec">${specIcon.gear}<b>${car.gear}</b><small>${car.fuel}</small></div>
          <div class="spec">
            <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.4"/><path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6"/></svg>
            <b>${car.seats}</b><small>مقاعد</small>
          </div>
        </div>

        <div class="mFeat">
          ${car.feat.map(f => `<span>${f}</span>`).join('')}
        </div>

        <div class="mCta">
          <button class="btn btn--gold" data-book="${car.id}">
            ${car.mode === 'rent' ? 'احجز العربية' : 'احجز تجربة قيادة'}
            <svg viewBox="0 0 24 24"><path d="M14 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
          <a href="tel:+201000000000" class="btn btn--ghost">كلمنا دلوقتي</a>
        </div>

        <div class="mNote">
          ${car.mode === 'rent'
            ? 'السعر يشمل التأمين والصيانة. مطلوب رخصة قيادة سارية وبطاقة رقم قومي، وتأمين مسترد 3,000 ج.م.'
            : 'كل عربية بتعدي فحص 120 نقطة، ومعاها ضمان سنة على الموتور والفتيس وإمكانية استرجاع خلال 7 أيام.'}
        </div>
      </div>`;

    lastFocus = document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
    $('.modal__close').focus();
  }

  function closeModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
    if (lastFocus) lastFocus.focus();
  }

  modal.addEventListener('click', e => {
    if (e.target.closest('[data-close]')) { closeModal(); return; }
    const book = e.target.closest('[data-book]');
    if (book) { closeModal(); bookCar(book.dataset.book); }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
  });

  /* ---------------------------------------------------------
     8. BOOK / CONTACT PREFILL
  --------------------------------------------------------- */
  function bookCar(id) {
    const car = CARS.find(c => c.id === id);
    if (!car) return;
    const msg = $('#cMsg');
    const interest = $('#cInterest');
    interest.value = car.mode === 'rent' ? 'إيجار سيارة' : 'شراء سيارة';
    msg.value = car.mode === 'rent'
      ? `مهتم بإيجار ${car.name} (${car.year}) — يا ريت تعرفني بالتفاصيل والتوفر.`
      : `مهتم بـ ${car.name} (${car.year}) — عايز أعرف تفاصيل الفحص وإمكانية تجربة القيادة.`;

    $('#contact').scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => { $('#cName').focus({ preventScroll: true }); }, 700);
    toast('جهزنا الاستمارة ليك');
  }

  /* ---------------------------------------------------------
     9. CONTACT FORM
  --------------------------------------------------------- */
  $('#contactForm').addEventListener('submit', e => {
    e.preventDefault();
    const name = $('#cName');
    const phone = $('#cPhone');
    let ok = true;

    [name, phone].forEach(inp => {
      const field = inp.closest('.field');
      const bad = inp === name ? inp.value.trim().length < 2 : !/^0?1[0-9]{9}$/.test(inp.value.replace(/\s/g, ''));
      field.classList.toggle('is-error', bad);
      if (bad) ok = false;
    });

    if (!ok) { toast('راجع الاسم ورقم الموبايل'); return; }

    const btn = e.target.querySelector('button[type="submit"]');
    const original = btn.innerHTML;
    btn.innerHTML = 'بنبعت…';
    btn.disabled = true;

    setTimeout(() => {
      btn.innerHTML = 'تم ✓';
      toast('وصلنا طلبك، هنكلمك في أقرب وقت');
      setTimeout(() => {
        btn.innerHTML = original;
        btn.disabled = false;
        e.target.reset();
      }, 2200);
    }, 900);
  });

  /* ---------------------------------------------------------
     10. TOAST
  --------------------------------------------------------- */
  let toastTimer;
  function toast(text) {
    const t = $('#toast');
    $('#toastText').textContent = text;
    t.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('is-show'), 2600);
  }

  /* ---------------------------------------------------------
     11. HERO + SCENE ART
  --------------------------------------------------------- */
  $('#heroCar').innerHTML = carSVG({ color: '#c9ccd4', type: 'سيدان', big: true });
  $('#whyScene').innerHTML = carSVG({ color: '#2f5ea8', type: 'SUV', big: true });

  /* marquee brands */
  const mRow = BRANDS.map(b => `<span>${b}</span>`).join('');
  $('#marqueeRow').innerHTML = mRow;
  $('#marqueeRow2').innerHTML = mRow;

  /* ---------------------------------------------------------
     12. SCROLL REVEAL
  --------------------------------------------------------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.classList.add('is-in');
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  $$('.reveal').forEach(el => io.observe(el));

  /* re-observe cards after each render */
  const gridObserver = new MutationObserver(() => {
    /* cards animate via CSS on insert */
  });
  gridObserver.observe(grid, { childList: true });

  /* ---------------------------------------------------------
     13. COUNTERS
  --------------------------------------------------------- */
  const counterIO = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target;
      const target = +el.dataset.target;
      const suffix = el.dataset.suffix || '';
      const dur = 1500;
      const start = performance.now();

      const step = now => {
        const p = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      counterIO.unobserve(el);
    });
  }, { threshold: 0.6 });
  $$('.counter').forEach(el => counterIO.observe(el));

  /* fallback: if the observer never fires, show the final numbers */
  setTimeout(() => {
    $$('.counter').forEach(el => {
      if (el.textContent.trim() === '0') el.textContent = el.dataset.target + (el.dataset.suffix || '');
    });
  }, 3500);

  /* ---------------------------------------------------------
     14. NAV BEHAVIOUR
  --------------------------------------------------------- */
  const nav = $('#nav');
  const progress = $('#scrollProgress');
  const navLinks = $$('.nav__links a');
  const sections = ['top', 'inventory', 'services', 'why', 'contact']
    .map(id => document.getElementById(id)).filter(Boolean);

  function onScroll() {
    const y = window.scrollY;
    nav.classList.toggle('is-stuck', y > 30);

    const h = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = h > 0 ? (y / h) * 100 + '%' : '0%';

    let current = sections[0];
    sections.forEach(sec => {
      if (sec.getBoundingClientRect().top <= 120) current = sec;
    });
    navLinks.forEach(a => a.classList.toggle('is-current', a.getAttribute('href') === '#' + current.id));
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* mobile menu */
  const burger = $('#burger');
  const links = $('#navLinks');
  burger.addEventListener('click', () => {
    const open = links.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(open));
  });
  navLinks.forEach(a => a.addEventListener('click', () => {
    links.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
  }));

  /* ---------------------------------------------------------
     15. HERO CARD TILT
  --------------------------------------------------------- */
  const heroCard = $('#heroCard');
  if (heroCard && window.matchMedia('(hover:hover)').matches) {
    const hero = $('.hero');
    hero.addEventListener('mousemove', e => {
      const r = heroCard.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = (e.clientX - cx) / r.width;
      const dy = (e.clientY - cy) / r.height;
      heroCard.style.transform =
        `perspective(1100px) rotateY(${dx * 7}deg) rotateX(${-dy * 7}deg) translateY(-4px)`;
    });
    hero.addEventListener('mouseleave', () => {
      heroCard.style.transform = 'perspective(1100px) rotateY(0) rotateX(0) translateY(0)';
    });
  }

  /* ---------------------------------------------------------
     16. BOOT
  --------------------------------------------------------- */
  buildBrandOptions();
  render();
  $('#year').textContent = new Date().getFullYear();

  window.addEventListener('load', () => {
    setTimeout(() => $('#loader').classList.add('is-done'), 450);
  });
  /* safety: never trap the page behind the loader */
  setTimeout(() => $('#loader').classList.add('is-done'), 3000);
})();
