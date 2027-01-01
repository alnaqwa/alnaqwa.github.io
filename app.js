/* ==========================================================================
   AL NAQWA FRAGRANCES — Storefront & Owner Studio Application
   Pure modular Vanilla JS (zero build step, GitHub Pages ready)
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'al_naqwa_store_v1';
  const CART_KEY = 'al_naqwa_cart_v1';
  const ZONE_KEY = 'al_naqwa_zone_v1';
  const OWNER_SESSION_KEY = 'al_naqwa_owner_unlocked';

  const DEFAULT_STORE = {
    version: 4,
    updatedAt: null,
    settings: {
      brandName: 'AL NAQWA FRAGRANCES',
      arabicName: 'النقوة',
      motto: '• THE PUREST • THE FINEST •',
      heroEyebrow: 'Dhaka, Bangladesh • Haute Parfumerie',
      heroHeadline: '25%± CONCENTRATED EXTRAIT DE PARFUM',
      heroSubheadline:
        "Hand-blended with top-tier oils and matured for 14 days for lasting longevity and unmistakable projection in Bangladesh's climate. Zero fillers. Zero shortcuts.",
      collectionLabel: 'The Boutique',
      collectionTitle: 'Signature Collection',
      collectionSubtitle: 'Small-batch creations crafted for distinction & enduring sillage.',
      craftLabel: 'Our Craft & Concentration',
      craftTitle: 'The Craft of Purity',
      craftSubtitle:
        'Engineered without shortcuts for humid summers, evening gatherings, and enduring skin presence.',
      craftCard1Value: '25%±',
      craftCard1Title: '25%± Pure Extrait Sprays',
      craftCard1Desc:
        'Far beyond mass-market 10%–15% watered-down sprays; built to project effortlessly and linger on fabric for 24+ hours.',
      craftCard2Value: 'IPM',
      craftCard2Title: 'Pure & Non-Greasy Attar Oils',
      craftCard2Desc:
        'High-grade oils blended with cosmetic IPM for a silky, zero-stain roll-on finish.',
      craftCard3Value: '14 Days',
      craftCard3Title: '14-Day Small-Batch Maceration',
      craftCard3Desc:
        'Every batch rests in darkness so notes fuse into a smooth, seamless trail.',
      benchmarkLabel: 'The Standard Compared',
      benchmarkTitle: 'Local Fragrances vs Al Naqwa',
      benchmarkDesc:
        'See what truly separates ordinary market sprays from our small-batch concentrated extrait.',
      benchmarkMarketLabel: 'Local Fragrances',
      benchmarkMarketText: '5% – 15% Oil',
      benchmarkMarketPercent: 30,
      localPoint1: '5%–15% oil concentration',
      localPoint2: 'Low-grade essential oils',
      localPoint3: 'Lower longevity',
      benchmarkBrandLabel: 'Why Al Naqwa',
      benchmarkBrandText: '25%± Oil',
      benchmarkBrandPercent: 63,
      naqwaPoint1: '25%± oil concentration',
      naqwaPoint2: 'Premium-grade essential oils',
      naqwaPoint3: 'Higher longevity',
      showTrustBar: true,
      trust1Title: 'Cash on Delivery',
      trust1Desc: 'All across Bangladesh',
      trust2Title: 'Fast 24–48h Dispatch',
      trust2Desc: 'Hand-packed in Dhaka',
      trust3Title: 'Zero-Stain IPM Blend',
      trust3Desc: 'Safe on white Panjabis',
      trust4Title: 'Check Before Paying',
      trust4Desc: 'Inspect parcel on arrival',
      showReviews: true,
      reviewsLabel: 'Client Impressions',
      reviewsTitle: 'Voices of Distinction',
      reviewsSubtitle: 'Real feedback from fragrance enthusiasts across Bangladesh.',
      showFaq: true,
      faqLabel: 'Good to Know',
      faqTitle: 'Frequently Asked',
      faqSubtitle:
        'Everything you need to know about our concentration, attars, delivery, and Pioneer Circle.',
      priveLabel: 'The Al Naqwa Privé Circle • Pioneer Customers Only',
      priveTitle: 'Buy 5, Receive Your 6th Fragrance Free — For Life',
      priveDesc:
        'Exclusively for our pioneer customers. Every qualifying purchase of our 6ml+ pure attars and 30ml+ concentrated extrait sprays counts toward your lifetime Privé Circle record. Complete five purchases, and your sixth bottle is our gift to you.',
      priveButtonText: 'Begin Your Collection',
      footerTagline: 'Dhaka, Bangladesh • Cash on Delivery Nationwide • 25%± Extrait & Pure Attars',
      whatsappNumber: '8801754036841',
      facebookHandle: 'al naqwa',
      facebookUrl: 'https://www.facebook.com/share/1FXmxPirNz/',
      instagramHandle: 'al naqwa',
      instagramUrl: 'https://www.instagram.com/alnaq_wa?hvrq=OXV3aW44ZzkxbzAx',
      deliveryInsideDhaka: 60,
      deliveryOutsideDhaka: 120,
      freeShipEnabled: true,
      freeShipThreshold: 2000,
      showWaFab: true,
      waFabLabel: 'Help Me Choose',
      waFabMessage: 'Assalamu Alaikum! I need help choosing a fragrance from Al Naqwa.',
      webhookEnabled: false,
      webhookUrl: '',
      showNavbarStudio: false,
      pinEnabled: true,
      ownerPin: '1234',
      customLogoDataUrl: null,
    },
    products: [],
    reviews: [],
    faqs: [
      {
        id: 'faq-1',
        question: 'How long do Al Naqwa 25%± Extrait Sprays last?',
        answer:
          "Our sprays are crafted with 25%± premium perfume oil and matured for 14 days. In Bangladesh's humid climate, expect strong initial projection and lasting skin longevity, with the scent lingering on fabric for 24+ hours.",
      },
      {
        id: 'faq-2',
        question: 'Will your roll-on attar oils stain white Panjabis or shirts?',
        answer:
          'No. Our pure attars are blended with cosmetic-grade Isopropyl Myristate (IPM), giving a silky, non-greasy glide that absorbs smoothly into skin without leaving heavy oil marks on clothing.',
      },
      {
        id: 'faq-3',
        question: 'How fast is Cash on Delivery inside and outside Dhaka?',
        answer:
          'Orders inside Dhaka are typically delivered within 24–48 hours. Nationwide deliveries outside Dhaka arrive in 2–4 business days via courier. You can inspect your parcel before completing payment.',
      },
      {
        id: 'faq-4',
        question: 'How does the Pioneer 5 + 1 Free offer work?',
        answer:
          'Exclusively for our pioneer customers: every qualifying purchase of 6ml+ pure attars or 30ml+ concentrated extrait sprays counts toward your lifetime record. After 5 completed purchases, your 6th fragrance is completely free.',
      },
    ],
  };

  const SHEETS_SCRIPT_TEMPLATE = `// Paste into Extensions -> Apps Script in your Google Sheet, then Deploy -> Web app (Anyone)
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Date', 'Channel', 'Customer Name', 'Mobile', 'Address', 'Zone', 'Items', 'Subtotal', 'Delivery', 'Grand Total', 'Note']);
  }
  var data = JSON.parse(e.postData.contents);
  sheet.appendRow([
    new Date(),
    data.channel || 'WhatsApp',
    data.name || '',
    data.phone || '',
    data.address || '',
    data.zone || '',
    (data.items || []).map(function(i){ return i.name + ' (' + i.size + ') x' + i.qty; }).join(', '),
    data.subtotal || 0,
    data.deliveryFee || 0,
    data.grandTotal || 0,
    data.note || ''
  ]);
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}`;

  /* ---- Runtime State ---- */
  let store = structuredClone(DEFAULT_STORE);
  let cart = []; // [{ productId, size, qty }]
  let selectedSizes = {}; // { [productId]: variantIndex }
  let deliveryZone = 'inside'; // 'inside' | 'outside'
  let activeCategory = 'All';
  let ownerUnlocked = false;
  let pinBuffer = '';
  let currentProductImage = ''; // Data URL or external URL inside Product Modal
  let currentReviewPhoto = ''; // Data URL or external URL inside Review Modal
  let revealObserver = null;

  /* ---- Utility Helpers ---- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function deepClone(obj) {
    return typeof structuredClone === 'function'
      ? structuredClone(obj)
      : JSON.parse(JSON.stringify(obj));
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function sanitizeUrl(url, allowEmpty = true) {
    let raw = String(url ?? '').trim();
    if (!raw) return allowEmpty ? '' : '#';
    if (/^data:image\/(png|jpe?g|webp|gif);base64,/i.test(raw)) return raw;
    if (/^\.\/[a-zA-Z0-9._\-/]+$/.test(raw)) return raw;
    // Block dangerous schemes explicitly
    if (/^(javascript|vbscript|file):/i.test(raw)) return allowEmpty ? '' : '#';
    // If user pasted a bare domain like "facebook.com/page" or "www.instagram.com/name",
    // prepend https:// so it never resolves onto our own GitHub Pages origin!
    if (!/^https?:\/\//i.test(raw) && !raw.startsWith('/') && /^[a-z0-9-]+(\.[a-z0-9-]+)+([/?#:].*)?$/i.test(raw)) {
      raw = `https://${raw}`;
    }
    try {
      const parsed = new URL(raw, window.location.origin);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        return parsed.href;
      }
    } catch {
      return allowEmpty ? '' : '#';
    }
    return allowEmpty ? '' : '#';
  }

  function normalizeSocialUrl(url, platform = 'facebook') {
    let raw = String(url ?? '').trim();
    if (!raw) {
      return platform === 'instagram'
        ? DEFAULT_STORE.settings.instagramUrl
        : DEFAULT_STORE.settings.facebookUrl;
    }

    if (/^(javascript|vbscript|file|data):/i.test(raw)) {
      return '#';
    }

    // Heal previously corrupted links like "https://alnaqwa.github.io/facebook.com/..."
    // or "https://alnaqwa.github.io/@handle" created by the older relative URL bug
    const originPrefix = window.location.origin;
    if (raw.startsWith(originPrefix + '/')) {
      const remainder = raw.slice(originPrefix.length + 1).trim();
      if (
        /^(www\.|m\.|l\.|web\.)?(facebook|fb|m\.me|instagram|instagr\.am)/i.test(remainder) ||
        remainder.startsWith('@')
      ) {
        raw = remainder;
      }
    }

    // Strip leading @ for plain handles (e.g., "@alnaqwa")
    if (raw.startsWith('@')) {
      const handle = raw.slice(1).trim().replace(/^\/+|\/+$/g, '');
      if (!handle) {
        return platform === 'instagram'
          ? DEFAULT_STORE.settings.instagramUrl
          : DEFAULT_STORE.settings.facebookUrl;
      }
      return platform === 'instagram'
        ? `https://www.instagram.com/${encodeURIComponent(handle)}/`
        : `https://www.facebook.com/${encodeURIComponent(handle)}`;
    }

    // Bare username without dots or slashes (e.g., "alnaqwa" or "al_naqwa")
    if (!/^https?:\/\//i.test(raw) && !raw.includes('.') && !raw.includes('/') && !raw.includes('?')) {
      const clean = raw.replace(/\s+/g, '');
      if (!clean) {
        return platform === 'instagram'
          ? DEFAULT_STORE.settings.instagramUrl
          : DEFAULT_STORE.settings.facebookUrl;
      }
      return platform === 'instagram'
        ? `https://www.instagram.com/${encodeURIComponent(clean)}/`
        : `https://www.facebook.com/${encodeURIComponent(clean)}`;
    }

    // Protocol-less domain URL like "facebook.com/my-page", "fb.com/...", "instagram.com/..."
    if (!/^https?:\/\//i.test(raw)) {
      if (raw.startsWith('//')) {
        raw = `https:${raw}`;
      } else {
        raw = `https://${raw.replace(/^\/+/, '')}`;
      }
    }

    return sanitizeUrl(raw, false);
  }

  function normalizeBdWhatsapp(raw) {
    const digits = String(raw ?? '').replace(/\D/g, '');
    if (!digits) return '';
    if (digits.length === 11 && digits.startsWith('01')) return `88${digits}`;
    return digits;
  }

  function formatBDT(amount) {
    const num = Math.max(0, Math.round(Number(amount) || 0));
    return `৳${num.toLocaleString('en-IN')}`;
  }

  function generateId() {
    return 'alq-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7);
  }

  function showToast(message, type = 'gold') {
    const container = $('#toastContainer');
    if (!container) return;

    const borderClass =
      type === 'error'
        ? 'border-red-400/50 bg-[#1a0d0d]/95 text-red-200'
        : type === 'success'
        ? 'border-gold/55 bg-emerald/95 text-goldLight'
        : 'border-gold/40 bg-espresso/95 text-ivory';

    const toast = document.createElement('div');
    toast.className = `pointer-events-auto w-auto max-w-full px-4 py-2.5 rounded-full border backdrop-blur-xl shadow-2xl text-xs tracking-wide text-center transition-all duration-300 opacity-0 translate-y-2 ${borderClass}`;
    toast.textContent = message;
    container.appendChild(toast);

    requestAnimationFrame(() => {
      toast.classList.remove('opacity-0', 'translate-y-2');
    });

    setTimeout(() => {
      toast.classList.add('opacity-0', 'translate-y-2');
      setTimeout(() => toast.remove(), 320);
    }, 3200);
  }

  async function copyText(text, fallbackTitle = 'Copy Text', fallbackDesc = '') {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      // Fallback below
    }

    // Legacy execCommand attempt
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      if (ok) return true;
    } catch {
      // Open manual modal below
    }

    openCopyFallbackModal(fallbackTitle, fallbackDesc || 'Select and copy the text below:', text);
    return false;
  }

  function openCopyFallbackModal(title, desc, content) {
    $('#copyFallbackTitle').textContent = title;
    $('#copyFallbackDesc').textContent = desc;
    $('#copyFallbackArea').value = content;
    openModal('copyFallbackModal');
    setTimeout(() => {
      const area = $('#copyFallbackArea');
      area.focus();
      area.select();
    }, 80);
  }

  /* ---- Persistence ---- */
  function mergeStoreData(raw) {
    const base = deepClone(DEFAULT_STORE);
    if (!raw || typeof raw !== 'object') return base;
    if (raw.settings && typeof raw.settings === 'object') {
      base.settings = { ...base.settings, ...raw.settings };
      if ((Number(raw.version) || 1) < 4) {
        const swapIfDefault = (key, oldValues) => {
          if (oldValues.includes(base.settings[key])) {
            base.settings[key] = DEFAULT_STORE.settings[key];
          }
        };
        swapIfDefault('heroHeadline', [
          '35%–40% ULTRA-CONCENTRATED EXTRAIT DE PARFUM',
          '25% CONCENTRATED EXTRAIT DE PARFUM',
        ]);
        swapIfDefault('heroSubheadline', [
          "Hand-blended with top-tier oils and matured for 14 days for 16+ hour longevity and unmistakable projection in Bangladesh's climate. Zero fillers. Zero shortcuts.",
        ]);
        swapIfDefault('craftCard1Value', ['35%–40%', '25%']);
        swapIfDefault('craftCard1Title', ['35%–40% Pure Extrait Sprays', '25% Pure Extrait Sprays']);
        swapIfDefault('benchmarkLabel', ['Concentration Benchmark']);
        swapIfDefault('benchmarkTitle', ['Why Oil Ratio Matters']);
        swapIfDefault('benchmarkDesc', [
          'Pure perfume oil density defines sillage, longevity, and depth in tropical warmth.',
        ]);
        swapIfDefault('benchmarkMarketLabel', ['Standard Market Spray (EDT / EDP)']);
        swapIfDefault('benchmarkMarketText', ['10% – 15% Oil']);
        swapIfDefault('benchmarkBrandLabel', [
          'Al Naqwa Ultra-Concentrated Extrait',
          'Al Naqwa Concentrated Extrait',
        ]);
        swapIfDefault('benchmarkBrandText', ['35% – 40% Oil', '25% Oil']);
        swapIfDefault('priveLabel', ['The Al Naqwa Privé Circle']);
        swapIfDefault('priveTitle', ['Buy 4, Receive Your 5th Fragrance Free — For Life']);
        swapIfDefault('priveDesc', [
          'Every qualifying purchase of our 6ml+ pure attars and 30ml+ ultra-concentrated extrait sprays counts toward your lifetime Privé Circle record. Collect four, and your fifth bottle is our gift to you.',
          'Every qualifying purchase of our 6ml+ pure attars and 30ml+ concentrated extrait sprays counts toward your lifetime Privé Circle record. Collect four, and your fifth bottle is our gift to you.',
        ]);
        swapIfDefault('footerTagline', [
          'Dhaka, Bangladesh • Cash on Delivery Nationwide • 35%–40% Extrait & Pure Attars',
          'Dhaka, Bangladesh • Cash on Delivery Nationwide • 25% Extrait & Pure Attars',
        ]);
      }
      base.settings.deliveryInsideDhaka = Math.max(0, Number(base.settings.deliveryInsideDhaka) || 0);
      base.settings.deliveryOutsideDhaka = Math.max(0, Number(base.settings.deliveryOutsideDhaka) || 0);
      base.settings.freeShipEnabled = raw.settings.freeShipEnabled !== false;
      base.settings.freeShipThreshold = Math.max(0, Number(raw.settings.freeShipThreshold ?? 2000) || 2000);
      base.settings.showTrustBar = raw.settings.showTrustBar !== false;
      base.settings.showReviews = raw.settings.showReviews !== false;
      base.settings.showFaq = raw.settings.showFaq !== false;
      base.settings.showWaFab = raw.settings.showWaFab !== false;
      base.settings.showNavbarStudio = raw.settings.showNavbarStudio === true;
      base.settings.webhookEnabled = raw.settings.webhookEnabled === true;
      base.settings.webhookUrl = sanitizeUrl(raw.settings.webhookUrl || '', true);
      if (!base.settings.whatsappNumber || base.settings.whatsappNumber === '8801XXXXXXXXX') {
        base.settings.whatsappNumber = DEFAULT_STORE.settings.whatsappNumber;
      }
      base.settings.whatsappNumber = normalizeBdWhatsapp(base.settings.whatsappNumber) || DEFAULT_STORE.settings.whatsappNumber;
      if (
        !base.settings.facebookUrl ||
        base.settings.facebookUrl === 'https://www.facebook.com/search/top?q=al%20naqwa' ||
        base.settings.facebookUrl === '#'
      ) {
        base.settings.facebookUrl = DEFAULT_STORE.settings.facebookUrl;
      }
      if (
        !base.settings.instagramUrl ||
        base.settings.instagramUrl === 'https://www.instagram.com/' ||
        base.settings.instagramUrl === 'https://www.instagram.com' ||
        base.settings.instagramUrl === '#'
      ) {
        base.settings.instagramUrl = DEFAULT_STORE.settings.instagramUrl;
      }
      base.settings.facebookUrl = normalizeSocialUrl(base.settings.facebookUrl, 'facebook');
      base.settings.instagramUrl = normalizeSocialUrl(base.settings.instagramUrl, 'instagram');
      base.settings.benchmarkMarketPercent = Math.min(100, Math.max(5, Number(base.settings.benchmarkMarketPercent) || 30));
      base.settings.benchmarkBrandPercent = Math.min(100, Math.max(5, Number(base.settings.benchmarkBrandPercent) || 63));
      base.settings.pinEnabled = raw.settings.pinEnabled !== false;
      base.settings.ownerPin = String(raw.settings.ownerPin || '1234').replace(/\D/g, '') || '1234';
    }
    if (Array.isArray(raw.products)) {
      base.products = raw.products
        .filter((p) => p && typeof p === 'object' && p.name)
        .map((p) => {
          const baseSize = String(p.size || '30ml').trim();
          const basePrice = Math.max(0, Math.round(Number(p.price) || 0));
          const baseCompare = p.compareAtPrice
            ? Math.max(0, Math.round(Number(p.compareAtPrice) || 0))
            : null;
          const variants = Array.isArray(p.variants)
            ? p.variants
                .filter((v) => v && v.size && Number(v.price) > 0)
                .map((v) => ({
                  size: String(v.size).trim(),
                  price: Math.max(0, Math.round(Number(v.price) || 0)),
                  compareAtPrice: v.compareAtPrice
                    ? Math.max(0, Math.round(Number(v.compareAtPrice) || 0))
                    : null,
                }))
            : [];
          return {
            id: String(p.id || generateId()),
            name: String(p.name).trim(),
            category: ['Ultra Extrait Spray', 'Pure Attar', 'Luxury Combo'].includes(p.category)
              ? p.category
              : 'Ultra Extrait Spray',
            concentration: String(p.concentration || '25%± Extrait').trim(),
            size: baseSize,
            price: basePrice,
            compareAtPrice: baseCompare,
            variants,
            moods: String(p.moods || '').trim(),
            longevityScore: Math.min(10, Math.max(1, Number(p.longevityScore) || 8)),
            longevityText: String(p.longevityText || '').trim(),
            projectionScore: Math.min(10, Math.max(1, Number(p.projectionScore) || 8)),
            projectionText: String(p.projectionText || '').trim(),
            topNotes: String(p.topNotes || '').trim(),
            heartNotes: String(p.heartNotes || '').trim(),
            baseNotes: String(p.baseNotes || '').trim(),
            description: String(p.description || '').trim(),
            image: sanitizeUrl(p.image || '', true),
            tag: String(p.tag || '').trim(),
            createdAt: p.createdAt || new Date().toISOString(),
          };
        });
    }
    if (Array.isArray(raw.reviews)) {
      base.reviews = raw.reviews
        .filter((r) => r && typeof r === 'object' && r.name && r.text)
        .map((r) => ({
          id: String(r.id || 'rev-' + generateId()),
          name: String(r.name).trim(),
          area: String(r.area || '').trim(),
          product: String(r.product || '').trim(),
          rating: Math.min(5, Math.max(1, Math.round(Number(r.rating) || 5))),
          text: String(r.text).trim(),
          photo: sanitizeUrl(r.photo || '', true),
        }));
    }
    if (Array.isArray(raw.faqs)) {
      base.faqs = raw.faqs
        .filter((f) => f && typeof f === 'object' && f.question && f.answer)
        .map((f) => ({
          id: String(f.id || 'faq-' + generateId()),
          question: String(f.question).trim(),
          answer: String(f.answer).trim(),
        }));
    }
    base.updatedAt = raw.updatedAt || null;
    return base;
  }

  function getProductVariants(product) {
    const primary = {
      size: product.size || '30ml',
      price: Math.max(0, Number(product.price) || 0),
      compareAtPrice: product.compareAtPrice ? Math.max(0, Number(product.compareAtPrice) || 0) : null,
    };
    const extras = Array.isArray(product.variants)
      ? product.variants.filter((v) => v && v.size && v.size !== primary.size)
      : [];
    return [primary, ...extras];
  }

  function getActiveVariant(product) {
    const list = getProductVariants(product);
    const idx = Number(selectedSizes[product.id]) || 0;
    return list[Math.min(idx, list.length - 1)] || list[0];
  }

  function saveStore() {
    store.updatedAt = new Date().toISOString();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
      updateStorageMeter();
      return true;
    } catch (err) {
      if (err && (err.name === 'QuotaExceededError' || err.code === 22)) {
        showToast('Device storage is full. Remove a photo or export JSON backup.', 'error');
      } else {
        showToast('Unable to save changes on this browser.', 'error');
      }
      return false;
    }
  }

  function saveStoreCache() {
    store.updatedAt = new Date().toISOString();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
      updateStorageMeter();
    } catch {
      // Cloud database is the source of truth; ignore local cache quota errors
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
      localStorage.setItem(ZONE_KEY, deliveryZone);
    } catch {
      // Non-fatal
    }
  }

  async function loadInitialData() {
    // Load local cart & zone
    try {
      const savedCart = localStorage.getItem(CART_KEY);
      if (savedCart) {
        const parsed = JSON.parse(savedCart);
        if (Array.isArray(parsed)) cart = parsed;
      }
      const savedZone = localStorage.getItem(ZONE_KEY);
      if (savedZone === 'inside' || savedZone === 'outside') deliveryZone = savedZone;
      ownerUnlocked = false;
    } catch {
      // Ignore storage access errors
    }

    // 1. Prefer owner's localStorage customizations on this device
    try {
      const localRaw = localStorage.getItem(STORAGE_KEY);
      if (localRaw) {
        store = mergeStoreData(JSON.parse(localRaw));
        pruneCart();
        return;
      }
    } catch {
      // Fallback to store-data.json
    }

    // 2. Otherwise load published store-data.json from GitHub Pages repo root
    try {
      const resp = await fetch('./store-data.json', { cache: 'no-store' });
      if (resp.ok) {
        const json = await resp.json();
        store = mergeStoreData(json);
        pruneCart();
        return;
      }
    } catch {
      // File:// or offline fallback
    }

    store = deepClone(DEFAULT_STORE);
    pruneCart();
  }

  function pruneCart() {
    const prodMap = new Map(store.products.map((p) => [p.id, p]));
    cart = cart
      .filter((item) => item && prodMap.has(item.productId) && Number(item.qty) > 0)
      .map((item) => {
        const prod = prodMap.get(item.productId);
        const variants = getProductVariants(prod);
        const matched = item.size ? variants.find((v) => v.size === item.size) : null;
        return {
          productId: item.productId,
          size: matched ? matched.size : variants[0].size,
          qty: Math.floor(Number(item.qty)),
        };
      });
    saveCart();
  }

  function updateStorageMeter() {
    const usageText = $('#storageUsageText');
    const usageBar = $('#storageUsageBar');
    if (!usageText || !usageBar) return;
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || '';
      const bytes = new Blob([raw]).size;
      const kb = Math.round(bytes / 1024);
      const maxKb = 5120;
      const pct = Math.min(100, Math.max(2, Math.round((kb / maxKb) * 100)));
      usageText.textContent = kb >= 1024 ? `${(kb / 1024).toFixed(2)} MB / ~5 MB` : `${kb} KB / ~5 MB`;
      usageBar.style.width = `${pct}%`;
    } catch {
      usageText.textContent = 'Unavailable';
    }
  }

  /* ---- Image Compression (Tablet Gallery Friendly) ---- */
  function compressImageFile(file, options = {}) {
    const { maxDim = 860, quality = 0.78, preserveTransparency = false } = options;
    return new Promise((resolve, reject) => {
      if (!file || !file.type.startsWith('image/')) {
        reject(new Error('Please select a valid image file.'));
        return;
      }
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Could not read image file.'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('Could not decode selected image.'));
        img.onload = () => {
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            if (width >= height) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            } else {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);

          if (preserveTransparency && file.type === 'image/png') {
            resolve(canvas.toDataURL('image/png'));
            return;
          }

          // Prefer WebP when supported for crisp small payloads
          const webp = canvas.toDataURL('image/webp', quality);
          if (webp.startsWith('data:image/webp')) {
            resolve(webp);
          } else {
            resolve(canvas.toDataURL('image/jpeg', quality));
          }
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  /* ---- Modal Helpers ---- */
  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('hidden');
    el.classList.add('flex');
    document.body.classList.add('overflow-hidden');
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add('hidden');
    el.classList.remove('flex');
    if (!hasAnyOpenOverlay()) {
      document.body.classList.remove('overflow-hidden');
    }
  }

  function hasAnyOpenOverlay() {
    const drawerOpen = !$('#cartDrawer').classList.contains('translate-x-full');
    const modalOpen = [
      'pinModal',
      'productModal',
      'settingsModal',
      'detailModal',
      'copyFallbackModal',
      'reviewModal',
      'faqModal',
    ].some((id) => {
      const el = document.getElementById(id);
      return el && !el.classList.contains('hidden');
    });
    return drawerOpen || modalOpen;
  }

  /* ---- Brand & Settings Rendering ---- */
  function applyBrandSettings() {
    const s = store.settings;
    const d = DEFAULT_STORE.settings;
    const setText = (sel, val, fallback) => {
      const el = $(sel);
      if (el) el.textContent = val || fallback;
    };

    // Hero
    setText('#heroEyebrowDisplay', s.heroEyebrow, d.heroEyebrow);
    setText('#heroHeadlineDisplay', s.heroHeadline, d.heroHeadline);
    setText('#heroSubheadlineDisplay', s.heroSubheadline, d.heroSubheadline);

    // Collection Header
    setText('#collectionLabelDisplay', s.collectionLabel, d.collectionLabel);
    setText('#collectionTitleDisplay', s.collectionTitle, d.collectionTitle);
    setText('#collectionSubtitleDisplay', s.collectionSubtitle, d.collectionSubtitle);

    // Craft of Purity & 3 Cards
    setText('#craftLabelDisplay', s.craftLabel, d.craftLabel);
    setText('#craftTitleDisplay', s.craftTitle, d.craftTitle);
    setText('#craftSubtitleDisplay', s.craftSubtitle, d.craftSubtitle);

    setText('#craftCard1ValueDisplay', s.craftCard1Value, d.craftCard1Value);
    setText('#craftCard1TitleDisplay', s.craftCard1Title, d.craftCard1Title);
    setText('#craftCard1DescDisplay', s.craftCard1Desc, d.craftCard1Desc);

    setText('#craftCard2ValueDisplay', s.craftCard2Value, d.craftCard2Value);
    setText('#craftCard2TitleDisplay', s.craftCard2Title, d.craftCard2Title);
    setText('#craftCard2DescDisplay', s.craftCard2Desc, d.craftCard2Desc);

    setText('#craftCard3ValueDisplay', s.craftCard3Value, d.craftCard3Value);
    setText('#craftCard3TitleDisplay', s.craftCard3Title, d.craftCard3Title);
    setText('#craftCard3DescDisplay', s.craftCard3Desc, d.craftCard3Desc);

    // Two-Table Comparison Section
    setText('#benchmarkLabelDisplay', s.benchmarkLabel, d.benchmarkLabel);
    setText('#benchmarkTitleDisplay', s.benchmarkTitle, d.benchmarkTitle);
    setText('#benchmarkDescDisplay', s.benchmarkDesc, d.benchmarkDesc);
    setText('#benchmarkMarketLabelDisplay', s.benchmarkMarketLabel, d.benchmarkMarketLabel);
    setText('#benchmarkMarketTextDisplay', s.benchmarkMarketText, d.benchmarkMarketText);
    setText('#localPoint1Display', s.localPoint1, d.localPoint1);
    setText('#localPoint2Display', s.localPoint2, d.localPoint2);
    setText('#localPoint3Display', s.localPoint3, d.localPoint3);
    setText('#benchmarkBrandLabelDisplay', s.benchmarkBrandLabel, d.benchmarkBrandLabel);
    setText('#benchmarkBrandTextDisplay', s.benchmarkBrandText, d.benchmarkBrandText);
    setText('#naqwaPoint1Display', s.naqwaPoint1, d.naqwaPoint1);
    setText('#naqwaPoint2Display', s.naqwaPoint2, d.naqwaPoint2);
    setText('#naqwaPoint3Display', s.naqwaPoint3, d.naqwaPoint3);

    const marketBar = $('#benchmarkMarketBar');
    if (marketBar) marketBar.style.width = `${Math.min(100, Math.max(5, Number(s.benchmarkMarketPercent) || 30))}%`;
    const brandBar = $('#benchmarkBrandBar');
    if (brandBar) brandBar.style.width = `${Math.min(100, Math.max(5, Number(s.benchmarkBrandPercent) || 63))}%`;

    // Privé Circle Loyalty Banner
    setText('#priveLabelDisplay', s.priveLabel, d.priveLabel);
    setText('#priveTitleDisplay', s.priveTitle, d.priveTitle);
    setText('#priveDescDisplay', s.priveDesc, d.priveDesc);
    setText('#priveButtonDisplay', s.priveButtonText, d.priveButtonText);

    // Trust & Guarantee Bar
    const trustBar = $('#trustBar');
    if (trustBar) trustBar.classList.toggle('hidden', s.showTrustBar === false);
    setText('#trust1TitleDisplay', s.trust1Title, d.trust1Title);
    setText('#trust1DescDisplay', s.trust1Desc, d.trust1Desc);
    setText('#trust2TitleDisplay', s.trust2Title, d.trust2Title);
    setText('#trust2DescDisplay', s.trust2Desc, d.trust2Desc);
    setText('#trust3TitleDisplay', s.trust3Title, d.trust3Title);
    setText('#trust3DescDisplay', s.trust3Desc, d.trust3Desc);
    setText('#trust4TitleDisplay', s.trust4Title, d.trust4Title);
    setText('#trust4DescDisplay', s.trust4Desc, d.trust4Desc);

    // Reviews & FAQ Headers + Visibility
    const reviewsSec = $('#reviews');
    if (reviewsSec) reviewsSec.classList.toggle('hidden', s.showReviews === false && !ownerUnlocked);
    setText('#reviewsLabelDisplay', s.reviewsLabel, d.reviewsLabel);
    setText('#reviewsTitleDisplay', s.reviewsTitle, d.reviewsTitle);
    setText('#reviewsSubtitleDisplay', s.reviewsSubtitle, d.reviewsSubtitle);

    const faqSec = $('#faq');
    if (faqSec) faqSec.classList.toggle('hidden', s.showFaq === false && !ownerUnlocked);
    setText('#faqLabelDisplay', s.faqLabel, d.faqLabel);
    setText('#faqTitleDisplay', s.faqTitle, d.faqTitle);
    setText('#faqSubtitleDisplay', s.faqSubtitle, d.faqSubtitle);

    // Floating WhatsApp Quick-Chat Button
    const waFab = $('#waFab');
    if (waFab) waFab.classList.toggle('hidden', s.showWaFab === false);
    setText('#waFabLabel', s.waFabLabel, d.waFabLabel);

    // Footer
    setText('#footerMottoDisplay', s.motto, d.motto);
    setText('#footerTaglineDisplay', s.footerTagline, d.footerTagline);

    const fbHandle = s.facebookHandle || 'al naqwa';
    const igHandle = s.instagramHandle || 'al naqwa';
    $('#footerFbHandle').textContent = fbHandle;
    $('#footerIgHandle').textContent = igHandle;
    $('#footerFbLink').href = normalizeSocialUrl(s.facebookUrl, 'facebook');
    $('#footerIgLink').href = normalizeSocialUrl(s.instagramUrl, 'instagram');

    $('#zoneInsideFeeLabel').textContent = formatBDT(s.deliveryInsideDhaka);
    $('#zoneOutsideFeeLabel').textContent = formatBDT(s.deliveryOutsideDhaka);

    // Apply custom logo or crisp default transparent logo PNGs everywhere
    const customLogo = sanitizeUrl(s.customLogoDataUrl || '', true);
    $$('[data-brand-logo]').forEach((img) => {
      const kind = img.getAttribute('data-brand-logo');
      if (customLogo) {
        img.src = customLogo;
        img.classList.add('logo-custom-blend');
      } else {
        if (kind === 'crest-light') img.src = './logo-crest-light.png';
        else if (kind === 'full-light') img.src = './logo-light.png';
        else img.src = kind === 'crest' ? './logo-crest.png' : './logo.png';
        img.classList.remove('logo-custom-blend');
      }
    });

    const settingsPreview = $('#settingsLogoPreview');
    if (settingsPreview) {
      settingsPreview.src = customLogo || './logo.png';
      settingsPreview.classList.toggle('logo-custom-blend', Boolean(customLogo));
    }

    // Also update document year
    $('#yearSpan').textContent = String(new Date().getFullYear());
  }

  function applyOwnerModeUI() {
    const toolbar = $('#ownerToolbar');
    const toggleBtn = $('#ownerToggleBtn');
    const toggleLabel = $('#ownerToggleLabel');
    const lockIcon = $('#ownerLockIcon');
    const showNavBtn = ownerUnlocked || store.settings.showNavbarStudio === true;

    toggleBtn.classList.toggle('hidden', !showNavBtn);
    toggleBtn.classList.toggle('flex', showNavBtn);

    if (ownerUnlocked) {
      document.documentElement.dataset.ownerOpen = 'true';
      toolbar.classList.remove('hidden');
      toggleBtn.classList.add('border-gold/75', 'bg-gold/15', 'text-goldLight');
      toggleBtn.classList.remove('border-gold/25', 'bg-espresso/60', 'text-sand');
      toggleLabel.textContent = 'Editing';
      lockIcon.innerHTML =
        '<path stroke-linecap="round" stroke-linejoin="round" d="M13.5 10.5V6.75a4.5 4.5 0 119 0v3.75M3.75 21.75h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H3.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />';
    } else {
      delete document.documentElement.dataset.ownerOpen;
      toolbar.classList.add('hidden');
      toggleBtn.classList.remove('border-gold/75', 'bg-gold/15', 'text-goldLight');
      toggleBtn.classList.add('border-gold/25', 'bg-espresso/60', 'text-sand');
      toggleLabel.textContent = 'Studio';
      lockIcon.innerHTML =
        '<path stroke-linecap="round" stroke-linejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />';
    }

    const reviewsSec = $('#reviews');
    if (reviewsSec) reviewsSec.classList.toggle('hidden', store.settings.showReviews === false && !ownerUnlocked);
    const faqSec = $('#faq');
    if (faqSec) faqSec.classList.toggle('hidden', store.settings.showFaq === false && !ownerUnlocked);

    renderProducts();
    renderReviews();
    renderFaqs();
  }

  /* ---- Logo Helper for Templates ---- */
  function getLogoSrc(kind = 'full') {
    const custom = sanitizeUrl(store.settings.customLogoDataUrl || '', true);
    if (custom) return { src: custom, isCustom: true };
    return { src: kind === 'crest' ? './logo-crest.png' : './logo.png', isCustom: false };
  }

  /* ---- Product Catalog Rendering ---- */
  function getFilteredProducts() {
    if (activeCategory === 'All') return store.products;
    return store.products.filter((p) => p.category === activeCategory);
  }

  function renderProducts() {
    const container = $('#productGridContainer');
    const ownerMeta = $('#catalogOwnerMeta');
    const countText = $('#catalogCountText');
    const allProducts = store.products;
    const filtered = getFilteredProducts();
    const logo = getLogoSrc('full');
    const logoCls = logo.isCustom ? 'logo-custom-blend' : 'logo-blend';

    // Show subtle Owner Meta bar when unlocked and catalog has items
    if (ownerUnlocked && allProducts.length > 0) {
      ownerMeta.classList.remove('hidden');
      countText.textContent = `Showing ${filtered.length} of ${allProducts.length} fragrance${
        allProducts.length === 1 ? '' : 's'
      }`;
    } else {
      ownerMeta.classList.add('hidden');
    }

    // Blank Storefront Empty State
    if (allProducts.length === 0) {
      const fbUrl = normalizeSocialUrl(store.settings.facebookUrl, 'facebook');
      const fbHandle = escapeHtml(store.settings.facebookHandle || 'al naqwa');
      container.innerHTML = `
        <div class="velvet-surface rounded-3xl border border-gold/25 max-w-2xl mx-auto p-10 sm:p-14 text-center relative overflow-hidden">
          <div class="absolute inset-3 rounded-2xl border border-gold/12 pointer-events-none"></div>
          <div class="relative z-10 flex flex-col items-center">
            <div class="relative mb-6">
              <div class="hero-logo-halo absolute -inset-6 rounded-full opacity-75"></div>
              <img
                src="${escapeHtml(logo.src)}"
                alt="Al Naqwa Fragrances"
                class="relative w-36 sm:w-44 h-auto object-contain ${logoCls}"
              />
            </div>

            ${
              ownerUnlocked
                ? `
              <p class="text-[10px] tracking-[0.34em] uppercase text-goldLight/90 mb-2">Owner Studio Ready</p>
              <h3 class="font-display text-2xl sm:text-3xl tracking-[0.1em] uppercase text-ivory mb-3">
                Your Collection Awaits
              </h3>
              <p class="text-sm text-sand max-w-md leading-relaxed font-light mb-8">
                Start adding your ultra-concentrated extrait sprays, pure attars, and luxury combos. Upload photos straight from your tablet gallery and edit prices anytime.
              </p>
              <button
                type="button"
                id="emptyAddFirstBtn"
                class="btn-gold px-8 py-3.5 rounded-full text-xs font-semibold tracking-[0.2em] uppercase cursor-pointer"
              >
                + Add Your First Fragrance
              </button>
            `
                : `
              <p class="text-[10px] tracking-[0.34em] uppercase text-goldLight/90 mb-2">Private Release</p>
              <h3 class="font-display text-2xl sm:text-3xl tracking-[0.1em] uppercase text-ivory mb-3">
                New Collection Arriving Soon
              </h3>
              <p class="text-sm text-sand max-w-md leading-relaxed font-light mb-8">
                Our next small batch of ${escapeHtml(store.settings.craftCard1Value || '25%±')} extrait de parfum and pure IPM-blended attar oils is currently maturing in darkness. Reserve early or explore our craft below.
              </p>
              <div class="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
                <a
                  href="#craft"
                  class="btn-gold w-full sm:w-auto px-7 py-3 rounded-full text-[11px] font-semibold tracking-[0.2em] uppercase text-center"
                >
                  Explore Our Craft
                </a>
                <a
                  href="${escapeHtml(fbUrl)}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn-gold-outline w-full sm:w-auto px-7 py-3 rounded-full text-[11px] tracking-[0.18em] uppercase text-center"
                >
                  Follow ${fbHandle}
                </a>
              </div>
            `
            }
          </div>
        </div>
      `;
      const addFirstBtn = $('#emptyAddFirstBtn');
      if (addFirstBtn) addFirstBtn.addEventListener('click', () => openProductModal());
      return;
    }

    // Category Filter Empty State
    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="velvet-surface rounded-3xl border border-gold/20 max-w-xl mx-auto p-10 text-center">
          <img src="${escapeHtml(logo.src)}" alt="Al Naqwa" class="w-24 h-auto mx-auto mb-5 opacity-75 ${logoCls}" />
          <h3 class="font-display text-xl tracking-[0.1em] uppercase text-ivory mb-2">No ${escapeHtml(activeCategory)} Yet</h3>
          <p class="text-sm text-sand font-light mb-6">Explore another category or add a new release in Owner Studio.</p>
          <div class="flex flex-wrap justify-center gap-3">
            <button type="button" id="resetCatBtn" class="btn-gold-outline px-6 py-2.5 rounded-full text-[11px] tracking-[0.18em] uppercase cursor-pointer">
              View All Fragrances
            </button>
            ${
              ownerUnlocked
                ? `<button type="button" id="catEmptyAddBtn" class="btn-gold px-6 py-2.5 rounded-full text-[11px] font-semibold tracking-[0.18em] uppercase cursor-pointer">+ Add Fragrance</button>`
                : ''
            }
          </div>
        </div>
      `;
      $('#resetCatBtn').addEventListener('click', () => setCategory('All'));
      const catAddBtn = $('#catEmptyAddBtn');
      if (catAddBtn) {
        catAddBtn.addEventListener('click', () => openProductModal(null, activeCategory));
      }
      return;
    }

    // Product Editorial Grid
    container.innerHTML = `
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        ${filtered.map((product) => renderProductCard(product, logo)).join('')}
      </div>
    `;

    // Bind card events
    $$('[data-quickview]', container).forEach((el) => {
      el.addEventListener('click', () => openDetailModal(el.getAttribute('data-quickview')));
    });

    $$('[data-add-cart]', container).forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const pid = btn.getAttribute('data-add-cart');
        const product = store.products.find((p) => p.id === pid);
        const variant = product ? getActiveVariant(product) : null;
        addToCart(pid, variant ? variant.size : null);
      });
    });

    $$('[data-select-size]', container).forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const pid = btn.getAttribute('data-product-id');
        const idx = Number(btn.getAttribute('data-select-size')) || 0;
        const product = store.products.find((p) => p.id === pid);
        if (!product) return;
        const variants = getProductVariants(product);
        const activeVar = variants[idx] || variants[0];
        selectedSizes[pid] = idx;

        const card = btn.closest('.product-card');
        if (!card) return;
        $$('[data-select-size]', card).forEach((b) => {
          const isActive = Number(b.getAttribute('data-select-size')) === idx;
          b.classList.toggle('active', isActive);
          b.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        });
        const sizeLabel = $('.card-active-size', card);
        if (sizeLabel) sizeLabel.textContent = activeVar.size;
        const priceEl = $('.card-active-price', card);
        if (priceEl) priceEl.textContent = formatBDT(activeVar.price);
        const cmpEl = $('.card-active-compare', card);
        if (cmpEl) {
          const hasDisc = activeVar.compareAtPrice && activeVar.compareAtPrice > activeVar.price;
          cmpEl.textContent = hasDisc ? formatBDT(activeVar.compareAtPrice) : '';
          cmpEl.classList.toggle('hidden', !hasDisc);
        }
        const addBtn = $('[data-add-cart]', card);
        if (addBtn && variants.length > 1) {
          addBtn.textContent = `Add ${activeVar.size}`;
        }
      });
    });

    $$('[data-edit-product]', container).forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        openProductModal(btn.getAttribute('data-edit-product'));
      });
    });

    $$('[data-delete-prompt]', container).forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.getAttribute('data-delete-prompt');
        const confirmRow = $(`[data-delete-row="${CSS.escape(id)}"]`, container);
        if (confirmRow) confirmRow.classList.remove('hidden');
        btn.classList.add('hidden');
      });
    });

    $$('[data-delete-cancel]', container).forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.getAttribute('data-delete-cancel');
        const confirmRow = $(`[data-delete-row="${CSS.escape(id)}"]`, container);
        const promptBtn = $(`[data-delete-prompt="${CSS.escape(id)}"]`, container);
        if (confirmRow) confirmRow.classList.add('hidden');
        if (promptBtn) promptBtn.classList.remove('hidden');
      });
    });

    $$('[data-delete-confirm]', container).forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        deleteProduct(btn.getAttribute('data-delete-confirm'));
      });
    });
  }

  function renderProductCard(product, logo) {
    const safeImg = sanitizeUrl(product.image, true);
    const variants = getProductVariants(product);
    const activeIdx = Math.min(Number(selectedSizes[product.id]) || 0, variants.length - 1);
    const activeVar = variants[activeIdx] || variants[0];
    const hasDiscount = activeVar.compareAtPrice && activeVar.compareAtPrice > activeVar.price;
    const notesSummary = [product.topNotes, product.heartNotes, product.baseNotes]
      .filter(Boolean)
      .join(' · ');
    const moods = String(product.moods || '')
      .split(',')
      .map((m) => m.trim())
      .filter(Boolean)
      .slice(0, 3);
    const logoCls = logo.isCustom ? 'logo-custom-blend' : 'logo-blend';

    return `
      <article class="product-card rounded-2xl overflow-hidden flex flex-col group">
        <!-- Image / Velvet Logo Placeholder -->
        <button
          type="button"
          data-quickview="${escapeHtml(product.id)}"
          class="relative aspect-[4/5] w-full overflow-hidden velvet-surface block text-left cursor-pointer"
          aria-label="Inspect ${escapeHtml(product.name)}"
        >
          ${
            safeImg
              ? `<img src="${escapeHtml(safeImg)}" alt="${escapeHtml(product.name)}" loading="lazy" class="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]" />`
              : `
                <div class="w-full h-full flex flex-col items-center justify-center p-8">
                  <div class="absolute inset-4 rounded-xl border border-gold/12 pointer-events-none"></div>
                  <img src="${escapeHtml(logo.src)}" alt="Al Naqwa Fragrances" class="w-36 sm:w-40 h-auto object-contain opacity-90 transition-transform duration-500 group-hover:scale-[1.05] ${logoCls}" />
                </div>
              `
          }

          <!-- Subtle Top/Bottom Gradient Vignette for Badge Readability -->
          <div class="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/55 to-transparent pointer-events-none"></div>
          ${
            product.longevityText
              ? `<div class="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/65 to-transparent pointer-events-none"></div>
                 <span class="absolute bottom-3 left-3.5 px-2.5 py-0.5 rounded-full bg-obsidian/70 backdrop-blur-md border border-gold/25 text-[10px] text-ivory/90 tracking-wide">
                   &#9201; ${escapeHtml(product.longevityText)}
                 </span>`
              : ''
          }

          <!-- Concentration Badge -->
          ${
            product.concentration
              ? `<span class="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-obsidian/75 backdrop-blur-md border border-gold/30 text-[10px] tracking-[0.14em] uppercase text-goldLight font-medium">${escapeHtml(product.concentration)}</span>`
              : ''
          }

          <!-- Optional Tag -->
          ${
            product.tag
              ? `<span class="absolute top-3.5 right-3.5 px-3 py-1 rounded-full bg-gold/90 text-obsidian text-[10px] tracking-[0.12em] uppercase font-semibold">${escapeHtml(product.tag)}</span>`
              : ''
          }
        </button>

        <!-- Card Body -->
        <div class="p-5 sm:p-6 flex-1 flex flex-col">
          <div class="flex items-center justify-between gap-2 text-[10px] tracking-[0.22em] uppercase text-sand/80 mb-2">
            <span>${escapeHtml(product.category)}</span>
            <span class="card-active-size text-goldLight/90 tabular-nums">${escapeHtml(activeVar.size)}</span>
          </div>

          <button
            type="button"
            data-quickview="${escapeHtml(product.id)}"
            class="text-left cursor-pointer"
          >
            <h3 class="font-display text-xl tracking-[0.06em] uppercase text-ivory group-hover:text-goldLight transition-colors leading-snug">
              ${escapeHtml(product.name)}
            </h3>
          </button>

          ${
            notesSummary
              ? `<p class="font-editorial italic text-[15px] text-sand mt-1.5 line-clamp-1">${escapeHtml(notesSummary)}</p>`
              : product.description
              ? `<p class="text-xs text-sand mt-2 font-light leading-relaxed line-clamp-2">${escapeHtml(product.description)}</p>`
              : ''
          }

          ${
            moods.length > 0
              ? `<div class="flex flex-wrap gap-1.5 mt-3">
                   ${moods
                     .map((m) => `<span class="mood-chip px-2 py-0.5 rounded-full text-[9px] uppercase">${escapeHtml(m)}</span>`)
                     .join('')}
                 </div>`
              : ''
          }

          ${
            variants.length > 1
              ? `<div class="mt-4" role="group" aria-label="Choose bottle size and price">
                   <p class="text-[9px] tracking-[0.22em] uppercase text-sand/70 mb-2">Select Size &amp; Price</p>
                   <div class="grid grid-cols-2 gap-2">
                     ${variants
                       .map((v, i) => {
                         const vDisc = v.compareAtPrice && v.compareAtPrice > v.price;
                         return `
                           <button
                             type="button"
                             data-product-id="${escapeHtml(product.id)}"
                             data-select-size="${i}"
                             aria-pressed="${i === activeIdx ? 'true' : 'false'}"
                             class="size-card ${i === activeIdx ? 'active' : ''} cursor-pointer"
                           >
                             <span class="flex items-center gap-1.5 w-full">
                               <span class="size-card-dot" aria-hidden="true"></span>
                               <span class="size-card-ml text-xs leading-none">${escapeHtml(v.size)}</span>
                             </span>
                             <span class="flex flex-wrap items-baseline gap-x-1.5 gap-y-0 pl-[17px] mt-0.5 leading-tight">
                               <span class="size-card-price text-xs font-medium">${formatBDT(v.price)}</span>
                               ${
                                 vDisc
                                   ? `<span class="text-[10px] text-sand/50 line-through tabular-nums">${formatBDT(v.compareAtPrice)}</span>`
                                   : ''
                               }
                             </span>
                           </button>
                         `;
                       })
                       .join('')}
                   </div>
                 </div>`
              : ''
          }

          <div class="mt-auto pt-5 flex items-end justify-between gap-3">
            <div>
              <span class="card-active-price block font-display text-xl text-goldLight tracking-wide tabular-nums">${formatBDT(activeVar.price)}</span>
              <span class="card-active-compare ${hasDiscount ? '' : 'hidden'} block text-xs text-sand/55 line-through tabular-nums">${hasDiscount ? formatBDT(activeVar.compareAtPrice) : ''}</span>
            </div>

            <button
              type="button"
              data-add-cart="${escapeHtml(product.id)}"
              class="btn-gold px-4 sm:px-5 py-2.5 rounded-full text-[10px] sm:text-[11px] font-semibold tracking-[0.16em] uppercase cursor-pointer shrink-0"
            >
              ${variants.length > 1 ? `Add ${escapeHtml(activeVar.size)}` : 'Add to Bag'}
            </button>
          </div>

          <!-- Owner Edit Controls -->
          ${
            ownerUnlocked
              ? `
                <div class="mt-4 pt-3.5 border-t border-gold/15 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    data-edit-product="${escapeHtml(product.id)}"
                    class="flex-1 py-2 rounded-lg border border-gold/25 bg-espresso/60 text-[11px] tracking-[0.14em] uppercase text-goldLight hover:border-gold/60 hover:bg-gold/10 transition-colors cursor-pointer"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    data-delete-prompt="${escapeHtml(product.id)}"
                    class="px-3.5 py-2 rounded-lg border border-red-400/25 bg-obsidian/60 text-[11px] tracking-[0.12em] uppercase text-red-300 hover:bg-red-500/15 transition-colors cursor-pointer"
                  >
                    Delete
                  </button>
                  <div data-delete-row="${escapeHtml(product.id)}" class="hidden flex items-center gap-1.5">
                    <button
                      type="button"
                      data-delete-cancel="${escapeHtml(product.id)}"
                      class="px-2.5 py-2 rounded-lg border border-gold/20 text-[10px] uppercase text-sand cursor-pointer"
                    >
                      No
                    </button>
                    <button
                      type="button"
                      data-delete-confirm="${escapeHtml(product.id)}"
                      class="px-2.5 py-2 rounded-lg bg-red-600 text-[10px] font-semibold uppercase text-white cursor-pointer"
                    >
                      Yes
                    </button>
                  </div>
                </div>
              `
              : ''
          }
        </div>
      </article>
    `;
  }

  function setCategory(cat) {
    activeCategory = cat;
    $$('#categoryTabs .cat-tab').forEach((tab) => {
      const isMatch = tab.getAttribute('data-cat') === cat;
      tab.classList.toggle('active', isMatch);
      tab.setAttribute('aria-selected', isMatch ? 'true' : 'false');
    });
    renderProducts();
  }

  /* ---- Product Quick-View Scent Pyramid Modal ---- */
  function openDetailModal(productId) {
    const product = store.products.find((p) => p.id === productId);
    if (!product) return;
    const logo = getLogoSrc('full');
    const logoCls = logo.isCustom ? 'logo-custom-blend' : 'logo-blend';
    const safeImg = sanitizeUrl(product.image, true);
    const variants = getProductVariants(product);
    let activeIdx = Math.min(Number(selectedSizes[product.id]) || 0, variants.length - 1);
    const activeVar = variants[activeIdx] || variants[0];
    const hasDiscount = activeVar.compareAtPrice && activeVar.compareAtPrice > activeVar.price;
    const moods = String(product.moods || '')
      .split(',')
      .map((m) => m.trim())
      .filter(Boolean);
    const longPct = Math.min(100, Math.max(10, (Number(product.longevityScore) || 8) * 10));
    const projPct = Math.min(100, Math.max(10, (Number(product.projectionScore) || 8) * 10));

    $('#detailModalBody').innerHTML = `
      <div class="grid grid-cols-1 md:grid-cols-12">
        <div class="md:col-span-5 relative aspect-[4/5] md:aspect-auto md:min-h-[480px] velvet-surface overflow-hidden">
          ${
            safeImg
              ? `<img src="${escapeHtml(safeImg)}" alt="${escapeHtml(product.name)}" class="w-full h-full object-cover" />`
              : `
                <div class="w-full h-full flex items-center justify-center p-10">
                  <img src="${escapeHtml(logo.src)}" alt="Al Naqwa Fragrances" class="w-40 h-auto object-contain ${logoCls}" />
                </div>
              `
          }
          ${
            product.concentration
              ? `<span class="absolute top-4 left-4 px-3 py-1 rounded-full bg-obsidian/80 backdrop-blur-md border border-gold/35 text-[10px] tracking-[0.14em] uppercase text-goldLight">${escapeHtml(product.concentration)}</span>`
              : ''
          }
        </div>

        <div class="md:col-span-7 p-6 sm:p-8 flex flex-col">
          <div class="flex items-start justify-between gap-4 mb-4">
            <div>
              <p class="text-[10px] tracking-[0.26em] uppercase text-gold/90">
                ${escapeHtml(product.category)} &bull; <span id="detailSizeText">${escapeHtml(activeVar.size)}</span>
              </p>
              <h3 class="font-display text-2xl sm:text-3xl tracking-[0.08em] uppercase text-ivory mt-1.5 leading-tight">
                ${escapeHtml(product.name)}
              </h3>
              ${
                product.tag
                  ? `<span class="inline-block mt-2 px-2.5 py-0.5 rounded-full border border-gold/35 bg-gold/10 text-[10px] tracking-[0.14em] uppercase text-goldLight">${escapeHtml(product.tag)}</span>`
                  : ''
              }
            </div>
            <button type="button" id="closeDetailBtn" class="w-9 h-9 rounded-full border border-gold/25 text-sand hover:text-goldLight flex items-center justify-center shrink-0 cursor-pointer" aria-label="Close details">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>

          ${
            moods.length > 0
              ? `<div class="flex flex-wrap gap-1.5 mb-4">
                   ${moods.map((m) => `<span class="mood-chip px-2.5 py-1 rounded-full text-[10px] uppercase">${escapeHtml(m)}</span>`).join('')}
                 </div>`
              : ''
          }

          ${
            product.description
              ? `<p class="text-sm text-sand leading-[1.75] font-light mb-5">${escapeHtml(product.description)}</p>`
              : ''
          }

          ${
            variants.length > 1
              ? `
                <div class="mb-5">
                  <p class="text-[10px] tracking-[0.24em] uppercase text-sand/80 mb-2">Choose Bottle Size &amp; Price</p>
                  <div class="grid grid-cols-2 ${variants.length >= 3 ? 'sm:grid-cols-3' : ''} gap-2.5" id="detailSizeGroup">
                    ${variants
                      .map((v, i) => {
                        const vDisc = v.compareAtPrice && v.compareAtPrice > v.price;
                        return `
                          <button
                            type="button"
                            data-detail-size="${i}"
                            aria-pressed="${i === activeIdx ? 'true' : 'false'}"
                            class="size-card ${i === activeIdx ? 'active' : ''} cursor-pointer"
                          >
                            <span class="flex items-center gap-1.5 w-full">
                              <span class="size-card-dot" aria-hidden="true"></span>
                              <span class="size-card-ml text-xs sm:text-sm leading-none">${escapeHtml(v.size)}</span>
                            </span>
                            <span class="flex items-baseline gap-1.5 pl-[17px] mt-1">
                              <span class="size-card-price text-xs sm:text-sm font-medium">${formatBDT(v.price)}</span>
                              ${
                                vDisc
                                  ? `<span class="text-[10px] text-sand/50 line-through tabular-nums">${formatBDT(v.compareAtPrice)}</span>`
                                  : ''
                              }
                            </span>
                          </button>
                        `;
                      })
                      .join('')}
                  </div>
                </div>
              `
              : ''
          }

          <!-- Longevity & Projection Strength Meters -->
          <div class="rounded-2xl border border-gold/18 bg-obsidian/55 p-4 space-y-3 mb-4">
            <p class="text-[10px] tracking-[0.28em] uppercase text-goldLight">Performance Profile</p>
            <div>
              <div class="flex items-center justify-between text-[11px] mb-1.5">
                <span class="text-sand uppercase tracking-wider">Longevity</span>
                <span class="text-ivory font-medium">${escapeHtml(product.longevityText || `${product.longevityScore || 8}/10`)}</span>
              </div>
              <div class="perf-bar-track">
                <div class="perf-bar-fill detail-perf-bar" style="width: ${longPct}%"></div>
              </div>
            </div>
            <div>
              <div class="flex items-center justify-between text-[11px] mb-1.5">
                <span class="text-sand uppercase tracking-wider">Projection</span>
                <span class="text-ivory font-medium">${escapeHtml(product.projectionText || `${product.projectionScore || 8}/10`)}</span>
              </div>
              <div class="perf-bar-track">
                <div class="perf-bar-fill detail-perf-bar" style="width: ${projPct}%"></div>
              </div>
            </div>
          </div>

          ${
            product.topNotes || product.heartNotes || product.baseNotes
              ? `
                <div class="rounded-2xl border border-gold/18 bg-obsidian/55 p-4 space-y-2.5 mb-5">
                  <p class="text-[10px] tracking-[0.28em] uppercase text-goldLight">Olfactory Pyramid</p>
                  ${
                    product.topNotes
                      ? `<div class="flex items-start justify-between gap-4 text-xs border-b border-gold/10 pb-2">
                          <span class="text-sand/80 uppercase tracking-wider shrink-0">Top</span>
                          <span class="text-ivory text-right font-editorial text-[15px] leading-snug">${escapeHtml(product.topNotes)}</span>
                        </div>`
                      : ''
                  }
                  ${
                    product.heartNotes
                      ? `<div class="flex items-start justify-between gap-4 text-xs border-b border-gold/10 pb-2">
                          <span class="text-sand/80 uppercase tracking-wider shrink-0">Heart</span>
                          <span class="text-ivory text-right font-editorial text-[15px] leading-snug">${escapeHtml(product.heartNotes)}</span>
                        </div>`
                      : ''
                  }
                  ${
                    product.baseNotes
                      ? `<div class="flex items-start justify-between gap-4 text-xs">
                          <span class="text-sand/80 uppercase tracking-wider shrink-0">Base</span>
                          <span class="text-ivory text-right font-editorial text-[15px] leading-snug">${escapeHtml(product.baseNotes)}</span>
                        </div>`
                      : ''
                  }
                </div>
              `
              : ''
          }

          <div class="mt-auto pt-4 border-t border-gold/15 flex flex-wrap items-center justify-between gap-4">
            <div id="detailPriceWrap">
              <span id="detailPriceText" class="font-display text-2xl sm:text-3xl text-goldLight tabular-nums">${formatBDT(activeVar.price)}</span>
              <span id="detailCompareText" class="${hasDiscount ? '' : 'hidden'} ml-2 text-sm text-sand/55 line-through tabular-nums">${hasDiscount ? formatBDT(activeVar.compareAtPrice) : ''}</span>
            </div>
            <button type="button" id="detailAddBtn" class="btn-gold px-7 py-3.5 rounded-full text-xs font-semibold tracking-[0.18em] uppercase cursor-pointer">
              Add to Bag
            </button>
          </div>
        </div>
      </div>
    `;

    $$('[data-detail-size]', $('#detailModalBody')).forEach((btn) => {
      btn.addEventListener('click', () => {
        activeIdx = Number(btn.getAttribute('data-detail-size')) || 0;
        selectedSizes[product.id] = activeIdx;
        const v = variants[activeIdx];
        const disc = v.compareAtPrice && v.compareAtPrice > v.price;
        $('#detailSizeText').textContent = v.size;
        $('#detailPriceText').textContent = formatBDT(v.price);
        const cmpEl = $('#detailCompareText');
        cmpEl.textContent = disc ? formatBDT(v.compareAtPrice) : '';
        cmpEl.classList.toggle('hidden', !disc);
        $$('[data-detail-size]', $('#detailModalBody')).forEach((b) =>
          b.classList.toggle('active', Number(b.getAttribute('data-detail-size')) === activeIdx)
        );
        renderProducts();
      });
    });

    $('#closeDetailBtn').addEventListener('click', () => closeModal('detailModal'));
    $('#detailAddBtn').addEventListener('click', () => {
      const v = variants[activeIdx] || variants[0];
      addToCart(product.id, v.size);
      closeModal('detailModal');
    });

    openModal('detailModal');
    // Trigger smooth bar fill animation after modal paint
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        $$('.detail-perf-bar', $('#detailModalBody')).forEach((bar) => bar.classList.add('animate-in'));
      });
    });
  }

  /* ---- Owner Studio Google Sign-In Logic ---- */
  function showSignInModalError(msg, fallbackUrl = null) {
    const errEl = $('#pinErrorText');
    if (errEl) errEl.textContent = msg || '';
    const openLink = $('#ownerOpenBrowserLink');
    if (openLink) {
      if (fallbackUrl) {
        openLink.href = fallbackUrl;
        openLink.classList.remove('hidden');
      } else {
        openLink.classList.add('hidden');
      }
    }
  }

  function handleOwnerToggleClick() {
    if (ownerUnlocked) {
      openSettingsModal();
      return;
    }
    showSignInModalError('');
    if (window.self !== window.top && window.AlNaqwaCloud) {
      showSignInModalError(
        'Popups are restricted in preview frames. Open in your browser to sign in.',
        window.AlNaqwaCloud.getStandaloneUrl()
      );
    }
    openModal('pinModal');
  }

  async function handleOwnerGoogleSignIn() {
    const btn = $('#ownerGoogleSignInBtn');
    const cloud = window.AlNaqwaCloud;
    if (!cloud) {
      showSignInModalError('Live sync is still loading. Please try again in a moment.');
      return;
    }
    if (btn) {
      btn.disabled = true;
      btn.style.opacity = '0.7';
    }
    showSignInModalError('');
    try {
      const res = await cloud.signInOwner();
      if (res.redirecting) return;
      if (!res.ok) {
        showSignInModalError(res.message || 'Sign-in did not complete.', res.needsBrowser ? res.fallbackUrl : null);
        return;
      }
      closeModal('pinModal');
      unlockOwnerStudio(res.email);
      try {
        const seeded = await cloud.seedIfNeeded(store);
        if (seeded.seededProducts > 0) {
          showToast(`Synced ${seeded.seededProducts} saved product(s) live for all visitors!`, 'success');
        }
      } catch (err) {
        console.warn('Initial seed check:', err?.message || err);
      }
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.style.opacity = '';
      }
    }
  }

  function unlockOwnerStudio(email = null) {
    ownerUnlocked = true;
    const emailEl = $('#ownerAccountEmail');
    if (emailEl && email) emailEl.textContent = email;
    applyOwnerModeUI();
    showToast('Owner Studio unlocked — live sync active', 'success');
  }

  async function lockOwnerStudio() {
    try {
      if (window.AlNaqwaCloud?.isOwnerSignedIn?.()) {
        await window.AlNaqwaCloud.signOutOwner();
      }
    } catch {
      // Ignore sign-out warning
    }
    ownerUnlocked = false;
    try {
      sessionStorage.removeItem(OWNER_SESSION_KEY);
    } catch {
      // Ignore
    }
    applyOwnerModeUI();
    showToast('Signed out of Owner Studio');
  }

  function handleCloudWriteError(err, fallbackMsg = 'Could not save changes.') {
    const authRes = err?.authResult;
    if (authRes) {
      showSignInModalError(authRes.message || 'Please sign in as the store owner.', authRes.needsBrowser ? authRes.fallbackUrl : null);
      openModal('pinModal');
      showToast(authRes.message || 'Owner sign-in required.', 'error');
      return;
    }
    const msg = err instanceof Error ? err.message : fallbackMsg;
    if (msg.includes('too large')) {
      showToast(msg, 'error');
    } else if (msg.includes('Missing or insufficient permissions')) {
      showToast('Permission denied. Please sign in with the owner Gmail account.', 'error');
    } else {
      showToast(fallbackMsg, 'error');
    }
  }

  /* ---- Product Add / Edit / Delete Modal ---- */
  function syncVariantsHeader() {
    const list = $('#prodVariantsList');
    const header = $('#prodVariantsHeader');
    if (!list || !header) return;
    header.classList.toggle('hidden', list.children.length === 0);
  }

  function addVariantEditorRow(variant = {}) {
    const list = $('#prodVariantsList');
    if (!list) return;
    const row = document.createElement('div');
    row.className = 'variant-row grid grid-cols-12 gap-2 items-center';
    row.innerHTML = `
      <input type="text" class="luxury-input text-xs col-span-4 var-size" placeholder="e.g., 50ml" value="${escapeHtml(variant.size || '')}" />
      <input type="number" min="0" inputmode="numeric" class="luxury-input text-xs col-span-4 tabular-nums var-price" placeholder="Price (৳)" value="${variant.price ? escapeHtml(variant.price) : ''}" />
      <input type="number" min="0" inputmode="numeric" class="luxury-input text-xs col-span-3 tabular-nums var-compare" placeholder="Old ৳" value="${variant.compareAtPrice ? escapeHtml(variant.compareAtPrice) : ''}" />
      <button type="button" class="col-span-1 h-9 rounded-lg border border-red-400/25 text-red-300 hover:bg-red-500/15 flex items-center justify-center cursor-pointer var-remove" aria-label="Remove size">&times;</button>
    `;
    $('.var-remove', row).addEventListener('click', () => {
      row.remove();
      syncVariantsHeader();
    });
    list.appendChild(row);
    syncVariantsHeader();
    return row;
  }

  function openProductModal(productId = null, defaultCategory = null) {
    const form = $('#productForm');
    form.reset();
    $('#prodNameError').classList.add('hidden');
    $('#prodPriceError').classList.add('hidden');
    $('#prodName').classList.remove('input-error');
    $('#prodPrice').classList.remove('input-error');
    $('#prodDeleteConfirmWrap').classList.add('hidden');
    $('#prodDeletePromptBtn').classList.remove('hidden');
    const varList = $('#prodVariantsList');
    if (varList) varList.innerHTML = '';
    syncVariantsHeader();

    if (productId) {
      const p = store.products.find((item) => item.id === productId);
      if (!p) return;
      $('#productModalTitle').textContent = 'Edit Fragrance';
      $('#saveProductBtn').textContent = 'Update Fragrance';
      $('#prodId').value = p.id;
      $('#prodName').value = p.name;
      $('#prodCategory').value = p.category;
      $('#prodTag').value = p.tag || '';
      $('#prodConcentration').value = p.concentration || '';
      $('#prodSize').value = p.size || '';
      $('#prodPrice').value = p.price;
      $('#prodComparePrice').value = p.compareAtPrice || '';
      $('#prodMoods').value = p.moods || '';
      $('#prodLongevityScore').value = Math.min(10, Math.max(1, Number(p.longevityScore) || 8));
      $('#prodLongevityScoreVal').textContent = `${$('#prodLongevityScore').value} / 10`;
      $('#prodLongevityText').value = p.longevityText || '8–10 hrs';
      $('#prodProjectionScore').value = Math.min(10, Math.max(1, Number(p.projectionScore) || 8));
      $('#prodProjectionScoreVal').textContent = `${$('#prodProjectionScore').value} / 10`;
      $('#prodProjectionText').value = p.projectionText || 'Strong';
      $('#prodTopNotes').value = p.topNotes || '';
      $('#prodHeartNotes').value = p.heartNotes || '';
      $('#prodBaseNotes').value = p.baseNotes || '';
      $('#prodDescription').value = p.description || '';
      if (Array.isArray(p.variants)) {
        p.variants.forEach((v) => addVariantEditorRow(v));
      }
      currentProductImage = p.image || '';
      $('#prodImageUrl').value = currentProductImage && !currentProductImage.startsWith('data:') ? currentProductImage : '';
      $('#prodDeleteArea').classList.remove('hidden');
    } else {
      $('#productModalTitle').textContent = 'Add Fragrance';
      $('#saveProductBtn').textContent = 'Save Fragrance';
      $('#prodId').value = '';
      $('#prodCategory').value =
        defaultCategory && defaultCategory !== 'All' ? defaultCategory : 'Ultra Extrait Spray';
      $('#prodConcentration').value =
        $('#prodCategory').value === 'Pure Attar' ? 'Pure Attar Oil' : '25%± Extrait';
      $('#prodSize').value = $('#prodCategory').value === 'Pure Attar' ? '12ml' : '30ml';
      $('#prodMoods').value = '';
      $('#prodLongevityScore').value = 8;
      $('#prodLongevityScoreVal').textContent = '8 / 10';
      $('#prodLongevityText').value = '8–10 hrs';
      $('#prodProjectionScore').value = 8;
      $('#prodProjectionScoreVal').textContent = '8 / 10';
      $('#prodProjectionText').value = 'Strong';
      currentProductImage = '';
      $('#prodImageUrl').value = '';
      $('#prodDeleteArea').classList.add('hidden');
    }

    renderProductImagePreview();
    openModal('productModal');
  }

  function renderProductImagePreview() {
    const preview = $('#prodImagePreview');
    const clearBtn = $('#clearProdImageBtn');
    const safeImg = sanitizeUrl(currentProductImage, true);
    if (safeImg) {
      preview.innerHTML = `<img src="${escapeHtml(safeImg)}" alt="Product preview" class="w-full h-full object-cover" />`;
      clearBtn.classList.remove('hidden');
    } else {
      const logo = getLogoSrc('full');
      const logoCls = logo.isCustom ? 'logo-custom-blend' : 'logo-blend';
      preview.innerHTML = `<img src="${escapeHtml(logo.src)}" alt="Placeholder crest" class="w-28 h-auto object-contain opacity-85 ${logoCls}" />`;
      clearBtn.classList.add('hidden');
    }
  }

  async function handleSaveProduct(e) {
    if (e && typeof e.preventDefault === 'function') e.preventDefault();
    const name = $('#prodName').value.trim();

    // Collect extra size variants first so we can auto-promote if default price was left blank
    const variants = [];
    $$('#prodVariantsList .variant-row').forEach((row) => {
      const vSize = $('.var-size', row)?.value.trim() || '';
      const vPrice = Number($('.var-price', row)?.value);
      const vCompare = Number($('.var-compare', row)?.value);
      if (vSize && Number.isFinite(vPrice) && vPrice > 0) {
        variants.push({
          size: vSize,
          price: Math.round(vPrice),
          compareAtPrice: Number.isFinite(vCompare) && vCompare > 0 ? Math.round(vCompare) : null,
        });
      }
    });

    let baseSize = $('#prodSize').value.trim() || '30ml';
    let priceRaw = Number($('#prodPrice').value);
    let compareVal = Number($('#prodComparePrice').value);

    // If user put prices inside Multiple Bottle Sizes & left default price blank, promote the first row
    if ((!Number.isFinite(priceRaw) || priceRaw <= 0) && variants.length > 0) {
      const first = variants.shift();
      baseSize = first.size;
      priceRaw = first.price;
      compareVal = first.compareAtPrice || 0;
    }

    let firstInvalidEl = null;
    if (!name) {
      $('#prodName').classList.add('input-error');
      $('#prodNameError').textContent = 'Please enter a fragrance name.';
      $('#prodNameError').classList.remove('hidden');
      firstInvalidEl = firstInvalidEl || $('#prodName');
    } else {
      $('#prodName').classList.remove('input-error');
      $('#prodNameError').classList.add('hidden');
    }

    if (!Number.isFinite(priceRaw) || priceRaw <= 0) {
      $('#prodPrice').classList.add('input-error');
      $('#prodPriceError').textContent = 'Please enter a valid price in BDT.';
      $('#prodPriceError').classList.remove('hidden');
      firstInvalidEl = firstInvalidEl || $('#prodPrice');
    } else {
      $('#prodPrice').classList.remove('input-error');
      $('#prodPriceError').classList.add('hidden');
    }
    if (firstInvalidEl) {
      firstInvalidEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      firstInvalidEl.focus({ preventScroll: true });
      showToast('Please fill in the fragrance name and price.', 'error');
      return;
    }

    const urlInput = $('#prodImageUrl').value.trim();
    const finalImage = currentProductImage || sanitizeUrl(urlInput, true);

    const payload = {
      id: $('#prodId').value || generateId(),
      name,
      category: $('#prodCategory').value,
      concentration: $('#prodConcentration').value.trim() || '25%± Extrait',
      size: baseSize,
      price: Math.round(priceRaw),
      compareAtPrice: Number.isFinite(compareVal) && compareVal > 0 ? Math.round(compareVal) : null,
      variants,
      moods: $('#prodMoods').value.trim(),
      longevityScore: Math.min(10, Math.max(1, Number($('#prodLongevityScore').value) || 8)),
      longevityText: $('#prodLongevityText').value.trim(),
      projectionScore: Math.min(10, Math.max(1, Number($('#prodProjectionScore').value) || 8)),
      projectionText: $('#prodProjectionText').value.trim(),
      topNotes: $('#prodTopNotes').value.trim(),
      heartNotes: $('#prodHeartNotes').value.trim(),
      baseNotes: $('#prodBaseNotes').value.trim(),
      description: $('#prodDescription').value.trim(),
      image: sanitizeUrl(finalImage, true),
      tag: $('#prodTag').value.trim(),
      createdAt: new Date().toISOString(),
    };

    const existingIdx = store.products.findIndex((p) => p.id === payload.id);
    if (existingIdx >= 0) {
      payload.createdAt = store.products[existingIdx].createdAt;
    }

    const saveBtn = $('#saveProductBtn');
    const prevBtnText = saveBtn ? saveBtn.textContent : '';
    if (saveBtn) {
      saveBtn.disabled = true;
      saveBtn.textContent = 'Saving Live...';
    }

    try {
      if (!window.AlNaqwaCloud) {
        throw new Error('Live sync is still loading. Please try again in a moment.');
      }
      await window.AlNaqwaCloud.saveProduct(payload);
    } catch (err) {
      handleCloudWriteError(err, 'Could not save fragrance live. Please try again.');
      return;
    } finally {
      if (saveBtn) {
        saveBtn.disabled = false;
        saveBtn.textContent = prevBtnText || 'Save Fragrance';
      }
    }

    if (existingIdx >= 0) {
      store.products[existingIdx] = payload;
    } else {
      store.products.unshift(payload);
    }

    saveStoreCache();
    closeModal('productModal');

    // Never hide a newly added/updated product behind a different category filter tab
    if (activeCategory !== 'All' && activeCategory !== payload.category) {
      activeCategory = 'All';
      $$('#categoryTabs .cat-tab').forEach((tab) => {
        const isAll = tab.getAttribute('data-cat') === 'All';
        tab.classList.toggle('active', isAll);
        tab.setAttribute('aria-selected', isAll ? 'true' : 'false');
      });
    }

    renderProducts();
    renderCart();

    if (existingIdx < 0) {
      const col = $('#collection');
      if (col) {
        setTimeout(() => col.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120);
      }
      showToast(`"${name}" is now LIVE for all visitors!`, 'success');
    } else {
      showToast(`Updated "${name}" live for all visitors!`, 'success');
    }
  }

  async function deleteProduct(id) {
    const idx = store.products.findIndex((p) => p.id === id);
    if (idx < 0) return;
    const removedName = store.products[idx].name;
    try {
      if (!window.AlNaqwaCloud) {
        throw new Error('Live sync is still loading.');
      }
      await window.AlNaqwaCloud.deleteProduct(id);
    } catch (err) {
      handleCloudWriteError(err, 'Could not delete fragrance.');
      return;
    }
    store.products.splice(idx, 1);
    cart = cart.filter((item) => item.productId !== id);
    saveCart();
    saveStoreCache();
    closeModal('productModal');
    renderProducts();
    renderCart();
    showToast(`Deleted "${removedName}" live`);
  }

  /* ---- Store Settings Modal ---- */
  function openSettingsModal(defaultTab = 'brand', focusFieldId = null) {
    const s = store.settings;
    const d = DEFAULT_STORE.settings;
    const setVal = (sel, val, fallback = '') => {
      const el = $(sel);
      if (el) el.value = val ?? fallback;
    };

    // Brand & Hero
    setVal('#setHeroEyebrow', s.heroEyebrow, d.heroEyebrow);
    setVal('#setHeroHeadline', s.heroHeadline, d.heroHeadline);
    setVal('#setHeroSubheadline', s.heroSubheadline, d.heroSubheadline);
    setVal('#setMotto', s.motto, d.motto);

    // Page Text
    setVal('#setCollectionLabel', s.collectionLabel, d.collectionLabel);
    setVal('#setCollectionTitle', s.collectionTitle, d.collectionTitle);
    setVal('#setCollectionSubtitle', s.collectionSubtitle, d.collectionSubtitle);

    setVal('#setCraftLabel', s.craftLabel, d.craftLabel);
    setVal('#setCraftTitle', s.craftTitle, d.craftTitle);
    setVal('#setCraftSubtitle', s.craftSubtitle, d.craftSubtitle);

    setVal('#setCraftCard1Value', s.craftCard1Value, d.craftCard1Value);
    setVal('#setCraftCard1Title', s.craftCard1Title, d.craftCard1Title);
    setVal('#setCraftCard1Desc', s.craftCard1Desc, d.craftCard1Desc);

    setVal('#setCraftCard2Value', s.craftCard2Value, d.craftCard2Value);
    setVal('#setCraftCard2Title', s.craftCard2Title, d.craftCard2Title);
    setVal('#setCraftCard2Desc', s.craftCard2Desc, d.craftCard2Desc);

    setVal('#setCraftCard3Value', s.craftCard3Value, d.craftCard3Value);
    setVal('#setCraftCard3Title', s.craftCard3Title, d.craftCard3Title);
    setVal('#setCraftCard3Desc', s.craftCard3Desc, d.craftCard3Desc);

    setVal('#setBenchmarkLabel', s.benchmarkLabel, d.benchmarkLabel);
    setVal('#setBenchmarkTitle', s.benchmarkTitle, d.benchmarkTitle);
    setVal('#setBenchmarkDesc', s.benchmarkDesc, d.benchmarkDesc);
    setVal('#setBenchmarkMarketLabel', s.benchmarkMarketLabel, d.benchmarkMarketLabel);
    setVal('#setBenchmarkMarketText', s.benchmarkMarketText, d.benchmarkMarketText);
    const marketPct = Math.min(100, Math.max(5, Number(s.benchmarkMarketPercent) || 30));
    setVal('#setBenchmarkMarketPercent', marketPct);
    const marketPctVal = $('#setBenchmarkMarketPercentVal');
    if (marketPctVal) marketPctVal.textContent = `${marketPct}%`;
    setVal('#setLocalPoint1', s.localPoint1, d.localPoint1);
    setVal('#setLocalPoint2', s.localPoint2, d.localPoint2);
    setVal('#setLocalPoint3', s.localPoint3, d.localPoint3);

    setVal('#setBenchmarkBrandLabel', s.benchmarkBrandLabel, d.benchmarkBrandLabel);
    setVal('#setBenchmarkBrandText', s.benchmarkBrandText, d.benchmarkBrandText);
    const brandPct = Math.min(100, Math.max(5, Number(s.benchmarkBrandPercent) || 63));
    setVal('#setBenchmarkBrandPercent', brandPct);
    const brandPctVal = $('#setBenchmarkBrandPercentVal');
    if (brandPctVal) brandPctVal.textContent = `${brandPct}%`;
    setVal('#setNaqwaPoint1', s.naqwaPoint1, d.naqwaPoint1);
    setVal('#setNaqwaPoint2', s.naqwaPoint2, d.naqwaPoint2);
    setVal('#setNaqwaPoint3', s.naqwaPoint3, d.naqwaPoint3);

    setVal('#setPriveLabel', s.priveLabel, d.priveLabel);
    setVal('#setPriveTitle', s.priveTitle, d.priveTitle);
    setVal('#setPriveDesc', s.priveDesc, d.priveDesc);
    setVal('#setPriveButtonText', s.priveButtonText, d.priveButtonText);
    setVal('#setFooterTagline', s.footerTagline, d.footerTagline);

    // Trust Bar
    $('#setShowTrustBar').checked = s.showTrustBar !== false;
    setVal('#setTrust1Title', s.trust1Title, d.trust1Title);
    setVal('#setTrust1Desc', s.trust1Desc, d.trust1Desc);
    setVal('#setTrust2Title', s.trust2Title, d.trust2Title);
    setVal('#setTrust2Desc', s.trust2Desc, d.trust2Desc);
    setVal('#setTrust3Title', s.trust3Title, d.trust3Title);
    setVal('#setTrust3Desc', s.trust3Desc, d.trust3Desc);
    setVal('#setTrust4Title', s.trust4Title, d.trust4Title);
    setVal('#setTrust4Desc', s.trust4Desc, d.trust4Desc);

    // Reviews & FAQ Headings + Visibility
    $('#setShowReviews').checked = s.showReviews !== false;
    setVal('#setReviewsLabel', s.reviewsLabel, d.reviewsLabel);
    setVal('#setReviewsTitle', s.reviewsTitle, d.reviewsTitle);
    setVal('#setReviewsSubtitle', s.reviewsSubtitle, d.reviewsSubtitle);
    $('#setShowFaq').checked = s.showFaq !== false;
    setVal('#setFaqLabel', s.faqLabel, d.faqLabel);
    setVal('#setFaqTitle', s.faqTitle, d.faqTitle);
    setVal('#setFaqSubtitle', s.faqSubtitle, d.faqSubtitle);

    // Contact, Free Shipping, Floating WhatsApp, Webhook & Security
    $('#setWhatsapp').value = s.whatsappNumber || '';
    $('#setFbHandle').value = s.facebookHandle || '';
    $('#setFbUrl').value = s.facebookUrl || '';
    const testFb = $('#testFbLink');
    if (testFb) testFb.href = normalizeSocialUrl(s.facebookUrl, 'facebook');
    $('#setIgHandle').value = s.instagramHandle || '';
    $('#setIgUrl').value = s.instagramUrl || '';
    const testIg = $('#testIgLink');
    if (testIg) testIg.href = normalizeSocialUrl(s.instagramUrl, 'instagram');
    $('#setInsideDhaka').value = s.deliveryInsideDhaka;
    $('#setOutsideDhaka').value = s.deliveryOutsideDhaka;
    $('#setFreeShipEnabled').checked = s.freeShipEnabled !== false;
    $('#setFreeShipThreshold').value = s.freeShipThreshold ?? 2000;
    $('#setShowWaFab').checked = s.showWaFab !== false;
    setVal('#setWaFabLabel', s.waFabLabel, d.waFabLabel);
    setVal('#setWaFabMessage', s.waFabMessage, d.waFabMessage);
    $('#setWebhookEnabled').checked = s.webhookEnabled === true;
    $('#setWebhookUrl').value = s.webhookUrl || '';
    $('#setShowNavbarStudio').checked = s.showNavbarStudio === true;
    const ownerEmailEl = $('#ownerAccountEmail');
    if (ownerEmailEl) {
      ownerEmailEl.textContent = window.AlNaqwaCloud?.getCurrentUserEmail?.() || 'Owner account';
    }
    $('#clearCatalogConfirm').classList.add('hidden');
    $('#clearCatalogBtn').classList.remove('hidden');

    const preview = $('#settingsLogoPreview');
    const customLogo = sanitizeUrl(s.customLogoDataUrl || '', true);
    preview.src = customLogo || './logo.png';
    preview.classList.toggle('logo-custom-blend', Boolean(customLogo));

    renderSettingsReviewsList();
    renderSettingsFaqList();
    switchSettingsTab(defaultTab);
    updateStorageMeter();
    openModal('settingsModal');

    if (focusFieldId) {
      setTimeout(() => {
        const target = document.getElementById(focusFieldId);
        if (!target) return;
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        target.classList.remove('field-highlight');
        void target.offsetWidth;
        target.classList.add('field-highlight');
        target.focus({ preventScroll: true });
      }, 120);
    }
  }

  function switchSettingsTab(tab) {
    $$('[data-settings-tab]').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-settings-tab') === tab);
    });
    $$('.settings-pane').forEach((pane) => {
      pane.classList.toggle('hidden', pane.id !== `settingsPane-${tab}`);
    });
  }

  async function handleSaveSettings() {
    const d = DEFAULT_STORE.settings;
    const getText = (sel, fallback) => {
      const el = $(sel);
      const val = el ? el.value.trim() : '';
      return val || fallback;
    };

    // Brand & Hero
    store.settings.heroEyebrow = getText('#setHeroEyebrow', d.heroEyebrow);
    store.settings.heroHeadline = getText('#setHeroHeadline', d.heroHeadline);
    store.settings.heroSubheadline = getText('#setHeroSubheadline', d.heroSubheadline);
    store.settings.motto = getText('#setMotto', d.motto);

    // Page Text
    store.settings.collectionLabel = getText('#setCollectionLabel', d.collectionLabel);
    store.settings.collectionTitle = getText('#setCollectionTitle', d.collectionTitle);
    store.settings.collectionSubtitle = getText('#setCollectionSubtitle', d.collectionSubtitle);

    store.settings.craftLabel = getText('#setCraftLabel', d.craftLabel);
    store.settings.craftTitle = getText('#setCraftTitle', d.craftTitle);
    store.settings.craftSubtitle = getText('#setCraftSubtitle', d.craftSubtitle);

    store.settings.craftCard1Value = getText('#setCraftCard1Value', d.craftCard1Value);
    store.settings.craftCard1Title = getText('#setCraftCard1Title', d.craftCard1Title);
    store.settings.craftCard1Desc = getText('#setCraftCard1Desc', d.craftCard1Desc);

    store.settings.craftCard2Value = getText('#setCraftCard2Value', d.craftCard2Value);
    store.settings.craftCard2Title = getText('#setCraftCard2Title', d.craftCard2Title);
    store.settings.craftCard2Desc = getText('#setCraftCard2Desc', d.craftCard2Desc);

    store.settings.craftCard3Value = getText('#setCraftCard3Value', d.craftCard3Value);
    store.settings.craftCard3Title = getText('#setCraftCard3Title', d.craftCard3Title);
    store.settings.craftCard3Desc = getText('#setCraftCard3Desc', d.craftCard3Desc);

    store.settings.benchmarkLabel = getText('#setBenchmarkLabel', d.benchmarkLabel);
    store.settings.benchmarkTitle = getText('#setBenchmarkTitle', d.benchmarkTitle);
    store.settings.benchmarkDesc = getText('#setBenchmarkDesc', d.benchmarkDesc);
    store.settings.benchmarkMarketLabel = getText('#setBenchmarkMarketLabel', d.benchmarkMarketLabel);
    store.settings.benchmarkMarketText = getText('#setBenchmarkMarketText', d.benchmarkMarketText);
    store.settings.benchmarkMarketPercent = Math.min(
      100,
      Math.max(5, Number($('#setBenchmarkMarketPercent')?.value) || d.benchmarkMarketPercent)
    );
    store.settings.localPoint1 = getText('#setLocalPoint1', d.localPoint1);
    store.settings.localPoint2 = getText('#setLocalPoint2', d.localPoint2);
    store.settings.localPoint3 = getText('#setLocalPoint3', d.localPoint3);
    store.settings.benchmarkBrandLabel = getText('#setBenchmarkBrandLabel', d.benchmarkBrandLabel);
    store.settings.benchmarkBrandText = getText('#setBenchmarkBrandText', d.benchmarkBrandText);
    store.settings.benchmarkBrandPercent = Math.min(
      100,
      Math.max(5, Number($('#setBenchmarkBrandPercent')?.value) || d.benchmarkBrandPercent)
    );
    store.settings.naqwaPoint1 = getText('#setNaqwaPoint1', d.naqwaPoint1);
    store.settings.naqwaPoint2 = getText('#setNaqwaPoint2', d.naqwaPoint2);
    store.settings.naqwaPoint3 = getText('#setNaqwaPoint3', d.naqwaPoint3);

    store.settings.priveLabel = getText('#setPriveLabel', d.priveLabel);
    store.settings.priveTitle = getText('#setPriveTitle', d.priveTitle);
    store.settings.priveDesc = getText('#setPriveDesc', d.priveDesc);
    store.settings.priveButtonText = getText('#setPriveButtonText', d.priveButtonText);
    store.settings.footerTagline = getText('#setFooterTagline', d.footerTagline);

    // Trust Bar
    store.settings.showTrustBar = $('#setShowTrustBar').checked;
    store.settings.trust1Title = getText('#setTrust1Title', d.trust1Title);
    store.settings.trust1Desc = getText('#setTrust1Desc', d.trust1Desc);
    store.settings.trust2Title = getText('#setTrust2Title', d.trust2Title);
    store.settings.trust2Desc = getText('#setTrust2Desc', d.trust2Desc);
    store.settings.trust3Title = getText('#setTrust3Title', d.trust3Title);
    store.settings.trust3Desc = getText('#setTrust3Desc', d.trust3Desc);
    store.settings.trust4Title = getText('#setTrust4Title', d.trust4Title);
    store.settings.trust4Desc = getText('#setTrust4Desc', d.trust4Desc);

    // Reviews & FAQ Headings + Visibility
    store.settings.showReviews = $('#setShowReviews').checked;
    store.settings.reviewsLabel = getText('#setReviewsLabel', d.reviewsLabel);
    store.settings.reviewsTitle = getText('#setReviewsTitle', d.reviewsTitle);
    store.settings.reviewsSubtitle = getText('#setReviewsSubtitle', d.reviewsSubtitle);
    store.settings.showFaq = $('#setShowFaq').checked;
    store.settings.faqLabel = getText('#setFaqLabel', d.faqLabel);
    store.settings.faqTitle = getText('#setFaqTitle', d.faqTitle);
    store.settings.faqSubtitle = getText('#setFaqSubtitle', d.faqSubtitle);

    // Contact, Free Shipping, Floating WhatsApp, Webhook & Security
    store.settings.whatsappNumber = normalizeBdWhatsapp($('#setWhatsapp').value) || DEFAULT_STORE.settings.whatsappNumber;
    store.settings.facebookHandle = $('#setFbHandle').value.trim() || 'al naqwa';
    store.settings.facebookUrl = normalizeSocialUrl($('#setFbUrl').value.trim(), 'facebook');
    store.settings.instagramHandle = $('#setIgHandle').value.trim() || 'al naqwa';
    store.settings.instagramUrl = normalizeSocialUrl($('#setIgUrl').value.trim(), 'instagram');
    store.settings.deliveryInsideDhaka = Math.max(0, Math.round(Number($('#setInsideDhaka').value) || 0));
    store.settings.deliveryOutsideDhaka = Math.max(0, Math.round(Number($('#setOutsideDhaka').value) || 0));
    store.settings.freeShipEnabled = $('#setFreeShipEnabled').checked;
    store.settings.freeShipThreshold = Math.max(0, Math.round(Number($('#setFreeShipThreshold').value) || 0));
    store.settings.showWaFab = $('#setShowWaFab').checked;
    store.settings.waFabLabel = getText('#setWaFabLabel', d.waFabLabel);
    store.settings.waFabMessage = getText('#setWaFabMessage', d.waFabMessage);
    store.settings.webhookEnabled = $('#setWebhookEnabled').checked;
    store.settings.webhookUrl = sanitizeUrl($('#setWebhookUrl').value.trim(), true);
    store.settings.showNavbarStudio = $('#setShowNavbarStudio').checked;

    store.version = 6;

    const saveBtn = $('#saveSettingsBtn');
    const prevText = saveBtn ? saveBtn.textContent : '';
    if (saveBtn) {
      saveBtn.disabled = true;
      saveBtn.textContent = 'Saving Live...';
    }
    try {
      if (!window.AlNaqwaCloud) {
        throw new Error('Live sync is still loading.');
      }
      await window.AlNaqwaCloud.savePublicSettings(store.settings);
      await window.AlNaqwaCloud.savePrivateSettings({
        webhookEnabled: store.settings.webhookEnabled,
        webhookUrl: store.settings.webhookUrl,
      });
    } catch (err) {
      handleCloudWriteError(err, 'Could not save settings live.');
      return;
    } finally {
      if (saveBtn) {
        saveBtn.disabled = false;
        saveBtn.textContent = prevText || 'Save Settings';
      }
    }

    saveStoreCache();
    applyBrandSettings();
    applyOwnerModeUI();
    renderCart();
    closeModal('settingsModal');
    showToast('Settings saved live for all visitors!', 'success');
  }

  /* ---- Verified Customer Reviews (CRUD + Render) ---- */
  function renderReviews() {
    const container = $('#reviewsContainer');
    const ownerBar = $('#reviewsOwnerBar');
    const countText = $('#reviewsCountText');
    if (!container) return;

    const reviews = Array.isArray(store.reviews) ? store.reviews : [];
    if (ownerBar) {
      ownerBar.classList.toggle('hidden', !ownerUnlocked || reviews.length === 0);
      if (countText) {
        countText.textContent = `${reviews.length} customer review${reviews.length === 1 ? '' : 's'}${
          store.settings.showReviews === false ? ' (hidden from visitors)' : ''
        }`;
      }
    }

    if (reviews.length === 0) {
      const logo = getLogoSrc('crest');
      const logoCls = logo.isCustom ? 'logo-custom-blend' : 'logo-blend';
      container.innerHTML = `
        <div class="velvet-surface rounded-3xl border border-gold/20 max-w-xl mx-auto p-9 sm:p-11 text-center">
          <img src="${escapeHtml(logo.src)}" alt="Al Naqwa" class="w-16 h-auto mx-auto mb-4 opacity-70 ${logoCls}" />
          ${
            ownerUnlocked
              ? `
                <h3 class="font-display text-lg tracking-[0.1em] uppercase text-ivory mb-2">Add Real Customer Reviews</h3>
                <p class="text-xs text-sand font-light max-w-sm mx-auto mb-6">Share verified feedback and bottle photos from Facebook, WhatsApp, or Instagram to build buyer trust.</p>
                <button type="button" id="emptyAddReviewBtn" class="btn-gold px-6 py-2.5 rounded-full text-[11px] font-semibold tracking-[0.16em] uppercase cursor-pointer">
                  + Add Your First Review
                </button>
              `
              : `
                <h3 class="font-display text-lg tracking-[0.1em] uppercase text-ivory mb-2">Pioneer Reviews Coming Soon</h3>
                <p class="text-xs text-sand font-light max-w-sm mx-auto">Be among the first to experience Al Naqwa 25%&plusmn; extrait de parfum and share your impression with our community.</p>
              `
          }
        </div>
      `;
      const btn = $('#emptyAddReviewBtn');
      if (btn) btn.addEventListener('click', () => openReviewModal());
      return;
    }

    container.innerHTML = `
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        ${reviews
          .map((r, idx) => {
            const stars = Array.from({ length: 5 }, (_, sIdx) =>
              sIdx < (Number(r.rating) || 5)
                ? '<span class="star-filled">&#9733;</span>'
                : '<span class="text-sand/30">&#9733;</span>'
            ).join('');
            const safePhoto = sanitizeUrl(r.photo || '', true);
            const delayCls = idx % 3 === 1 ? 'reveal-delay-1' : idx % 3 === 2 ? 'reveal-delay-2' : '';
            return `
              <article class="review-card rounded-2xl p-6 sm:p-7 flex flex-col reveal ${delayCls} visible">
                <div class="flex items-center justify-between gap-2 mb-4">
                  <div class="text-base tracking-wider leading-none" aria-label="${r.rating} out of 5 stars">${stars}</div>
                  <span class="text-[9px] tracking-[0.2em] uppercase text-goldLight/80 border border-gold/25 bg-gold/10 px-2.5 py-0.5 rounded-full">Verified</span>
                </div>
                <p class="font-editorial italic text-[17px] text-ivory/95 leading-[1.65] flex-1">
                  &ldquo;${escapeHtml(r.text)}&rdquo;
                </p>
                ${
                  safePhoto
                    ? `<img src="${escapeHtml(safePhoto)}" alt="Review photo by ${escapeHtml(r.name)}" loading="lazy" class="mt-4 h-36 w-full object-cover rounded-xl border border-gold/18" />`
                    : ''
                }
                <div class="gold-divider my-4"></div>
                <div class="flex items-end justify-between gap-2">
                  <div>
                    <p class="font-display text-xs tracking-[0.12em] uppercase text-goldLight font-medium">${escapeHtml(r.name)}</p>
                    <p class="text-[11px] text-sand mt-0.5">${[r.area, r.product].filter(Boolean).map(escapeHtml).join(' · ') || 'Al Naqwa Client'}</p>
                  </div>
                  ${
                    ownerUnlocked
                      ? `<div class="flex items-center gap-1.5 shrink-0">
                           <button type="button" data-edit-rev="${escapeHtml(r.id)}" class="px-2.5 py-1 rounded-lg border border-gold/25 text-[10px] uppercase text-goldLight hover:bg-gold/10 cursor-pointer">Edit</button>
                           <button type="button" data-del-rev="${escapeHtml(r.id)}" class="px-2.5 py-1 rounded-lg border border-red-400/25 text-[10px] uppercase text-red-300 hover:bg-red-500/15 cursor-pointer">Del</button>
                         </div>`
                      : ''
                  }
                </div>
              </article>
            `;
          })
          .join('')}
      </div>
    `;

    $$('[data-edit-rev]', container).forEach((b) =>
      b.addEventListener('click', () => openReviewModal(b.getAttribute('data-edit-rev')))
    );
    $$('[data-del-rev]', container).forEach((b) =>
      b.addEventListener('click', () => deleteReview(b.getAttribute('data-del-rev')))
    );
  }

  function setReviewStarUI(rating) {
    const val = Math.min(5, Math.max(1, Math.round(Number(rating) || 5)));
    $('#revRating').value = String(val);
    $$('#revStarsPicker .star-pick').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.getAttribute('data-star')) <= val);
    });
  }

  function renderReviewPhotoPreview() {
    const box = $('#revPhotoPreview');
    if (!box) return;
    const safe = sanitizeUrl(currentReviewPhoto, true);
    if (!safe) {
      box.classList.add('hidden');
      box.innerHTML = '';
      return;
    }
    box.classList.remove('hidden');
    box.innerHTML = `
      <img src="${escapeHtml(safe)}" alt="Review preview" class="w-14 h-14 rounded-lg object-cover border border-gold/25" />
      <button type="button" id="clearRevPhotoBtn" class="text-[11px] text-red-400 hover:underline cursor-pointer">Remove photo</button>
    `;
    $('#clearRevPhotoBtn').addEventListener('click', () => {
      currentReviewPhoto = '';
      $('#revPhotoUrl').value = '';
      renderReviewPhotoPreview();
    });
  }

  function openReviewModal(reviewId = null) {
    $('#reviewForm').reset();
    if (reviewId) {
      const r = store.reviews.find((it) => it.id === reviewId);
      if (!r) return;
      $('#reviewModalTitle').textContent = 'Edit Review';
      $('#revId').value = r.id;
      $('#revName').value = r.name;
      $('#revArea').value = r.area || '';
      $('#revProduct').value = r.product || '';
      $('#revText').value = r.text;
      setReviewStarUI(r.rating || 5);
      currentReviewPhoto = r.photo || '';
      $('#revPhotoUrl').value = currentReviewPhoto && !currentReviewPhoto.startsWith('data:') ? currentReviewPhoto : '';
    } else {
      $('#reviewModalTitle').textContent = 'Add Review';
      $('#revId').value = '';
      setReviewStarUI(5);
      currentReviewPhoto = '';
      $('#revPhotoUrl').value = '';
    }
    renderReviewPhotoPreview();
    openModal('reviewModal');
  }

  async function handleSaveReview(e) {
    e.preventDefault();
    const name = $('#revName').value.trim();
    const text = $('#revText').value.trim();
    if (!name || !text) {
      showToast('Please enter customer name and review quote.', 'error');
      return;
    }
    const urlInput = $('#revPhotoUrl').value.trim();
    const finalPhoto = currentReviewPhoto || sanitizeUrl(urlInput, true);
    const payload = {
      id: $('#revId').value || 'rev-' + generateId(),
      name,
      area: $('#revArea').value.trim(),
      product: $('#revProduct').value.trim(),
      rating: Math.min(5, Math.max(1, Number($('#revRating').value) || 5)),
      text,
      photo: sanitizeUrl(finalPhoto, true),
    };
    const idx = store.reviews.findIndex((r) => r.id === payload.id);
    if (idx >= 0) payload.createdAt = store.reviews[idx].createdAt;

    try {
      if (!window.AlNaqwaCloud) throw new Error('Live sync is still loading.');
      await window.AlNaqwaCloud.saveReview(payload);
    } catch (err) {
      handleCloudWriteError(err, 'Could not save review live.');
      return;
    }

    if (idx >= 0) store.reviews[idx] = payload;
    else store.reviews.unshift(payload);

    saveStoreCache();
    closeModal('reviewModal');
    renderReviews();
    renderSettingsReviewsList();
    showToast(idx >= 0 ? 'Review updated live!' : 'Review added live!', 'success');
  }

  async function deleteReview(id) {
    try {
      if (!window.AlNaqwaCloud) throw new Error('Live sync is still loading.');
      await window.AlNaqwaCloud.deleteReview(id);
    } catch (err) {
      handleCloudWriteError(err, 'Could not delete review.');
      return;
    }
    store.reviews = store.reviews.filter((r) => r.id !== id);
    saveStoreCache();
    renderReviews();
    renderSettingsReviewsList();
    showToast('Review removed live');
  }

  function renderSettingsReviewsList() {
    const el = $('#settingsReviewsList');
    if (!el) return;
    if (!store.reviews.length) {
      el.innerHTML = `<p class="text-[11px] text-sand/70 py-2">No reviews added yet. Tap &ldquo;+ Add Review&rdquo; above to add real buyer feedback.</p>`;
      return;
    }
    el.innerHTML = store.reviews
      .map(
        (r) => `
          <div class="flex items-center justify-between gap-2 px-3 py-2 rounded-xl border border-gold/15 bg-espresso/45 text-xs">
            <div class="min-w-0">
              <p class="text-ivory font-medium truncate">${escapeHtml(r.name)} <span class="text-goldLight ml-1">${'★'.repeat(r.rating || 5)}</span></p>
              <p class="text-[11px] text-sand truncate">${escapeHtml(r.text)}</p>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              <button type="button" data-s-edit-rev="${escapeHtml(r.id)}" class="px-2.5 py-1 rounded-lg border border-gold/25 text-[10px] text-goldLight cursor-pointer">Edit</button>
              <button type="button" data-s-del-rev="${escapeHtml(r.id)}" class="px-2.5 py-1 rounded-lg border border-red-400/25 text-[10px] text-red-300 cursor-pointer">Del</button>
            </div>
          </div>
        `
      )
      .join('');
    $$('[data-s-edit-rev]', el).forEach((b) =>
      b.addEventListener('click', () => openReviewModal(b.getAttribute('data-s-edit-rev')))
    );
    $$('[data-s-del-rev]', el).forEach((b) =>
      b.addEventListener('click', () => deleteReview(b.getAttribute('data-s-del-rev')))
    );
  }

  /* ---- Luxury FAQ Accordion (CRUD + Render) ---- */
  function renderFaqs() {
    const container = $('#faqContainer');
    const ownerBar = $('#faqOwnerBar');
    const countText = $('#faqCountText');
    if (!container) return;

    const faqs = Array.isArray(store.faqs) ? store.faqs : [];
    if (ownerBar) {
      ownerBar.classList.toggle('hidden', !ownerUnlocked);
      if (countText) {
        countText.textContent = `${faqs.length} FAQ item${faqs.length === 1 ? '' : 's'}${
          store.settings.showFaq === false ? ' (hidden from visitors)' : ''
        }`;
      }
    }

    if (!faqs.length) {
      container.innerHTML = `<p class="text-center text-xs text-sand/70 py-6">No FAQ questions yet.</p>`;
      return;
    }

    container.innerHTML = faqs
      .map(
        (f, i) => `
          <div class="faq-item rounded-2xl overflow-hidden ${i === 0 ? 'open' : ''}" data-faq-item="${escapeHtml(f.id)}">
            <button
              type="button"
              class="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
              data-faq-toggle="${escapeHtml(f.id)}"
              aria-expanded="${i === 0 ? 'true' : 'false'}"
            >
              <span class="font-display text-sm sm:text-base tracking-[0.06em] text-ivory leading-snug">${escapeHtml(f.question)}</span>
              <span class="faq-icon text-gold text-xl font-light leading-none shrink-0" aria-hidden="true">+</span>
            </button>
            <div class="faq-answer-wrap">
              <div class="faq-answer-inner">
                <div class="px-5 sm:px-6 pb-5 pt-0 text-sm text-sand leading-[1.8] font-light border-t border-gold/10 mt-1 pt-3.5">
                  ${escapeHtml(f.answer)}
                  ${
                    ownerUnlocked
                      ? `<div class="mt-4 flex items-center gap-2">
                           <button type="button" data-edit-faq="${escapeHtml(f.id)}" class="px-3 py-1 rounded-lg border border-gold/25 text-[10px] uppercase text-goldLight hover:bg-gold/10 cursor-pointer">Edit</button>
                           <button type="button" data-del-faq="${escapeHtml(f.id)}" class="px-3 py-1 rounded-lg border border-red-400/25 text-[10px] uppercase text-red-300 hover:bg-red-500/15 cursor-pointer">Delete</button>
                         </div>`
                      : ''
                  }
                </div>
              </div>
            </div>
          </div>
        `
      )
      .join('');

    $$('[data-faq-toggle]', container).forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        const isOpen = item.classList.toggle('open');
        btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
    });

    $$('[data-edit-faq]', container).forEach((b) =>
      b.addEventListener('click', (e) => {
        e.stopPropagation();
        openFaqModal(b.getAttribute('data-edit-faq'));
      })
    );
    $$('[data-del-faq]', container).forEach((b) =>
      b.addEventListener('click', (e) => {
        e.stopPropagation();
        deleteFaq(b.getAttribute('data-del-faq'));
      })
    );
  }

  function openFaqModal(faqId = null) {
    $('#faqForm').reset();
    if (faqId) {
      const f = store.faqs.find((it) => it.id === faqId);
      if (!f) return;
      $('#faqModalTitle').textContent = 'Edit FAQ';
      $('#faqId').value = f.id;
      $('#faqQuestion').value = f.question;
      $('#faqAnswer').value = f.answer;
    } else {
      $('#faqModalTitle').textContent = 'Add FAQ';
      $('#faqId').value = '';
    }
    openModal('faqModal');
  }

  async function handleSaveFaq(e) {
    e.preventDefault();
    const question = $('#faqQuestion').value.trim();
    const answer = $('#faqAnswer').value.trim();
    if (!question || !answer) {
      showToast('Please enter both question and answer.', 'error');
      return;
    }
    const payload = { id: $('#faqId').value || 'faq-' + generateId(), question, answer };
    const idx = store.faqs.findIndex((f) => f.id === payload.id);
    const sortOrder = idx >= 0 ? idx : store.faqs.length;
    if (idx >= 0) payload.createdAt = store.faqs[idx].createdAt;

    try {
      if (!window.AlNaqwaCloud) throw new Error('Live sync is still loading.');
      await window.AlNaqwaCloud.saveFaq(payload, sortOrder);
    } catch (err) {
      handleCloudWriteError(err, 'Could not save FAQ live.');
      return;
    }

    if (idx >= 0) store.faqs[idx] = payload;
    else store.faqs.push(payload);

    saveStoreCache();
    closeModal('faqModal');
    renderFaqs();
    renderSettingsFaqList();
    showToast(idx >= 0 ? 'FAQ updated live!' : 'FAQ added live!', 'success');
  }

  async function deleteFaq(id) {
    try {
      if (!window.AlNaqwaCloud) throw new Error('Live sync is still loading.');
      await window.AlNaqwaCloud.deleteFaq(id);
    } catch (err) {
      handleCloudWriteError(err, 'Could not delete FAQ.');
      return;
    }
    store.faqs = store.faqs.filter((f) => f.id !== id);
    saveStoreCache();
    renderFaqs();
    renderSettingsFaqList();
    showToast('FAQ removed live');
  }

  function renderSettingsFaqList() {
    const el = $('#settingsFaqList');
    if (!el) return;
    if (!store.faqs.length) {
      el.innerHTML = `<p class="text-[11px] text-sand/70 py-2">No FAQ items added yet.</p>`;
      return;
    }
    el.innerHTML = store.faqs
      .map(
        (f) => `
          <div class="flex items-center justify-between gap-2 px-3 py-2 rounded-xl border border-gold/15 bg-espresso/45 text-xs">
            <p class="text-ivory font-medium truncate min-w-0">${escapeHtml(f.question)}</p>
            <div class="flex items-center gap-1.5 shrink-0">
              <button type="button" data-s-edit-faq="${escapeHtml(f.id)}" class="px-2.5 py-1 rounded-lg border border-gold/25 text-[10px] text-goldLight cursor-pointer">Edit</button>
              <button type="button" data-s-del-faq="${escapeHtml(f.id)}" class="px-2.5 py-1 rounded-lg border border-red-400/25 text-[10px] text-red-300 cursor-pointer">Del</button>
            </div>
          </div>
        `
      )
      .join('');
    $$('[data-s-edit-faq]', el).forEach((b) =>
      b.addEventListener('click', () => openFaqModal(b.getAttribute('data-s-edit-faq')))
    );
    $$('[data-s-del-faq]', el).forEach((b) =>
      b.addEventListener('click', () => deleteFaq(b.getAttribute('data-s-del-faq')))
    );
  }

  function buildPublishJson() {
    // Public GitHub Pages JSON omits personal PIN so it is never committed publicly
    const clean = deepClone(store);
    clean.updatedAt = new Date().toISOString();
    clean.settings.ownerPin = '1234';
    return JSON.stringify(clean, null, 2);
  }

  function exportStoreJson() {
    const data = JSON.stringify({ ...store, updatedAt: new Date().toISOString() }, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `al-naqwa-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('Backup JSON downloaded', 'success');
  }

  function handleImportJson(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.products)) {
          throw new Error('Invalid backup format.');
        }
        const merged = mergeStoreData(parsed);
        if (!window.AlNaqwaCloud) throw new Error('Live sync is still loading.');
        await window.AlNaqwaCloud.importFullStore(merged);
        store = merged;
        pruneCart();
        saveStoreCache();
        applyBrandSettings();
        renderProducts();
        renderCart();
        openSettingsModal('backup');
        showToast(`Imported ${store.products.length} fragrance(s) live for all visitors!`, 'success');
      } catch (err) {
        if (err?.authResult || String(err?.message || '').includes('too large')) {
          handleCloudWriteError(err, 'Could not import backup live.');
        } else {
          showToast('Invalid JSON file. Please choose a valid Al Naqwa backup.', 'error');
        }
      }
    };
    reader.readAsText(file);
  }

  /* ---- Slide-Out Cart & Bangladesh COD Checkout ---- */
  function openCart() {
    renderCart();
    const overlay = $('#cartOverlay');
    const drawer = $('#cartDrawer');
    overlay.classList.remove('hidden');
    requestAnimationFrame(() => {
      overlay.classList.remove('opacity-0');
      drawer.classList.remove('translate-x-full');
    });
    document.body.classList.add('overflow-hidden');
  }

  function closeCart() {
    const overlay = $('#cartOverlay');
    const drawer = $('#cartDrawer');
    overlay.classList.add('opacity-0');
    drawer.classList.add('translate-x-full');
    setTimeout(() => {
      overlay.classList.add('hidden');
      if (!hasAnyOpenOverlay()) document.body.classList.remove('overflow-hidden');
    }, 280);
  }

  function getCartItemPrice(item) {
    const p = store.products.find((pr) => pr.id === item.productId);
    if (!p) return 0;
    const variants = getProductVariants(p);
    const v = variants.find((vr) => vr.size === item.size) || variants[0];
    return v ? v.price : 0;
  }

  function addToCart(productId, selectedSize = null) {
    const product = store.products.find((p) => p.id === productId);
    if (!product) return;
    const variants = getProductVariants(product);
    const matched = selectedSize
      ? variants.find((v) => v.size === selectedSize)
      : getActiveVariant(product);
    const size = matched ? matched.size : variants[0].size;

    const existing = cart.find((item) => item.productId === productId && item.size === size);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ productId, size, qty: 1 });
    }
    saveCart();
    renderCart();
    // Play crisp badge bump micro-animation
    const badge = $('#cartBadge');
    if (badge) {
      badge.classList.remove('badge-bump');
      void badge.offsetWidth;
      badge.classList.add('badge-bump');
    }
    openCart();
    showToast(`Added "${product.name}" (${size}) to bag`, 'success');
  }

  function updateCartQty(idx, delta) {
    if (idx < 0 || idx >= cart.length) return;
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) {
      cart.splice(idx, 1);
    }
    saveCart();
    renderCart();
  }

  function getCartTotals() {
    const subtotal = cart.reduce((sum, item) => sum + getCartItemPrice(item) * item.qty, 0);
    const freeEnabled = store.settings.freeShipEnabled !== false;
    const threshold = Math.max(0, Number(store.settings.freeShipThreshold) || 0);
    const unlockedFreeInside = freeEnabled && threshold > 0 && subtotal >= threshold;
    const baseDelivery =
      deliveryZone === 'inside'
        ? Number(store.settings.deliveryInsideDhaka) || 0
        : Number(store.settings.deliveryOutsideDhaka) || 0;
    const deliveryFee = deliveryZone === 'inside' && unlockedFreeInside ? 0 : baseDelivery;
    return {
      subtotal,
      deliveryFee,
      baseDelivery,
      unlockedFreeInside,
      freeEnabled,
      threshold,
      grandTotal: subtotal + deliveryFee,
      totalCount: cart.reduce((sum, item) => sum + item.qty, 0),
    };
  }

  function renderCart() {
    const itemsEl = $('#cartItemsContainer');
    const checkoutSec = $('#cartCheckoutSection');
    const footerActions = $('#cartFooterActions');
    const badge = $('#cartBadge');

    const { subtotal, deliveryFee, unlockedFreeInside, freeEnabled, threshold, grandTotal, totalCount } =
      getCartTotals();
    badge.textContent = String(totalCount);

    // Sync zone selector buttons
    $('#zoneInsideBtn').classList.toggle('active', deliveryZone === 'inside');
    $('#zoneOutsideBtn').classList.toggle('active', deliveryZone === 'outside');
    $('#zoneInsideFeeLabel').textContent = unlockedFreeInside
      ? 'FREE'
      : formatBDT(store.settings.deliveryInsideDhaka);
    $('#zoneOutsideFeeLabel').textContent = formatBDT(store.settings.deliveryOutsideDhaka);

    // Free Delivery Progress Bar
    const freeBox = $('#freeShipBox');
    if (freeBox) {
      if (!freeEnabled || threshold <= 0) {
        freeBox.classList.add('hidden');
      } else {
        freeBox.classList.remove('hidden');
        const pct = Math.min(100, Math.round((subtotal / threshold) * 100));
        const fill = $('#freeShipFill');
        const msg = $('#freeShipMessage');
        const fsBadge = $('#freeShipBadge');
        if (fill) {
          fill.style.width = `${pct}%`;
          fill.classList.toggle('unlocked', unlockedFreeInside);
        }
        if (unlockedFreeInside) {
          if (msg) msg.textContent = 'FREE Delivery Inside Dhaka unlocked!';
          if (fsBadge) fsBadge.textContent = 'Unlocked';
        } else {
          const remaining = Math.max(0, threshold - subtotal);
          if (msg) msg.textContent = `Add ${formatBDT(remaining)} more for FREE Dhaka delivery`;
          if (fsBadge) fsBadge.textContent = `${pct}%`;
        }
      }
    }

    if (cart.length === 0) {
      const logo = getLogoSrc('crest');
      const logoCls = logo.isCustom ? 'logo-custom-blend' : 'logo-blend';
      itemsEl.innerHTML = `
        <div class="py-16 text-center flex flex-col items-center">
          <img src="${escapeHtml(logo.src)}" alt="Al Naqwa" class="w-20 h-auto opacity-45 mb-5 ${logoCls}" />
          <p class="font-display text-base tracking-[0.14em] uppercase text-ivory/85">Your bag is empty</p>
          <p class="text-xs text-sand mt-2 font-light max-w-xs">Select a ${escapeHtml(store.settings.craftCard1Value || '25%±')} extrait spray, pure attar oil, or gift combo to begin your order.</p>
          <button type="button" id="emptyCartBrowseBtn" class="btn-gold-outline mt-6 px-6 py-2.5 rounded-full text-[11px] tracking-[0.18em] uppercase cursor-pointer">
            Explore Collection
          </button>
        </div>
      `;
      const browseBtn = $('#emptyCartBrowseBtn');
      if (browseBtn) {
        browseBtn.addEventListener('click', () => {
          closeCart();
          document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
        });
      }
      checkoutSec.classList.add('hidden');
      footerActions.classList.add('hidden');
      return;
    }

    const logo = getLogoSrc('crest');
    const logoCls = logo.isCustom ? 'logo-custom-blend' : 'logo-blend';

    itemsEl.innerHTML = cart
      .map((item, idx) => {
        const p = store.products.find((pr) => pr.id === item.productId);
        if (!p) return '';
        const unitPrice = getCartItemPrice(item);
        const safeImg = sanitizeUrl(p.image, true);
        return `
          <div class="flex gap-3.5 p-3 rounded-2xl border border-gold/18 bg-espresso/55">
            <div class="w-16 h-20 rounded-xl overflow-hidden velvet-surface border border-gold/15 shrink-0 flex items-center justify-center">
              ${
                safeImg
                  ? `<img src="${escapeHtml(safeImg)}" alt="${escapeHtml(p.name)}" class="w-full h-full object-cover" />`
                  : `<img src="${escapeHtml(logo.src)}" alt="Al Naqwa" class="w-11 h-auto opacity-85 ${logoCls}" />`
              }
            </div>
            <div class="flex-1 min-w-0 flex flex-col justify-between">
              <div class="flex items-start justify-between gap-2">
                <div class="min-w-0">
                  <h4 class="font-display text-sm tracking-[0.06em] uppercase text-ivory truncate">${escapeHtml(p.name)}</h4>
                  <p class="text-[11px] text-sand mt-0.5">${escapeHtml(item.size || p.size)} &bull; ${escapeHtml(p.concentration)}</p>
                </div>
                <button
                  type="button"
                  data-cart-remove-idx="${idx}"
                  class="text-sand/60 hover:text-red-400 transition-colors p-0.5 cursor-pointer"
                  aria-label="Remove ${escapeHtml(p.name)}"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
              <div class="flex items-center justify-between gap-2 mt-2">
                <div class="inline-flex items-center rounded-full border border-gold/25 bg-obsidian/70">
                  <button type="button" data-cart-dec-idx="${idx}" class="w-7 h-7 flex items-center justify-center text-sand hover:text-goldLight cursor-pointer" aria-label="Decrease quantity">&minus;</button>
                  <span class="px-2 text-xs text-ivory tabular-nums">${item.qty}</span>
                  <button type="button" data-cart-inc-idx="${idx}" class="w-7 h-7 flex items-center justify-center text-sand hover:text-goldLight cursor-pointer" aria-label="Increase quantity">+</button>
                </div>
                <span class="text-sm font-semibold text-goldLight tabular-nums">${formatBDT(unitPrice * item.qty)}</span>
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    // Bind qty & remove controls by index (handles multiple sizes of same perfume)
    $$('[data-cart-inc-idx]', itemsEl).forEach((btn) =>
      btn.addEventListener('click', () => updateCartQty(Number(btn.getAttribute('data-cart-inc-idx')), 1))
    );
    $$('[data-cart-dec-idx]', itemsEl).forEach((btn) =>
      btn.addEventListener('click', () => updateCartQty(Number(btn.getAttribute('data-cart-dec-idx')), -1))
    );
    $$('[data-cart-remove-idx]', itemsEl).forEach((btn) =>
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-cart-remove-idx'));
        cart.splice(idx, 1);
        saveCart();
        renderCart();
      })
    );

    $('#cartSubtotalText').textContent = formatBDT(subtotal);
    $('#cartDeliveryLabel').textContent =
      deliveryZone === 'inside'
        ? unlockedFreeInside
          ? 'Delivery (Inside Dhaka — FREE)'
          : 'Delivery (Inside Dhaka)'
        : 'Delivery (Outside Dhaka)';
    $('#cartDeliveryText').textContent = deliveryFee === 0 ? 'FREE' : formatBDT(deliveryFee);
    $('#cartGrandTotalText').textContent = formatBDT(grandTotal);

    checkoutSec.classList.remove('hidden');
    footerActions.classList.remove('hidden');
  }

  function validateCodForm() {
    const nameEl = $('#codName');
    const phoneEl = $('#codPhone');
    const addrEl = $('#codAddress');
    const noteEl = $('#codNote');

    const name = nameEl.value.trim();
    const phone = phoneEl.value.replace(/[\s\-]/g, '');
    const address = addrEl.value.trim();
    const note = noteEl.value.trim();

    let valid = true;

    if (name.length < 2) {
      nameEl.classList.add('input-error');
      $('#codNameError').textContent = 'Please enter your full name.';
      $('#codNameError').classList.remove('hidden');
      valid = false;
    } else {
      nameEl.classList.remove('input-error');
      $('#codNameError').classList.add('hidden');
    }

    if (!/^01[3-9]\d{8}$/.test(phone)) {
      phoneEl.classList.add('input-error');
      $('#codPhoneError').textContent = 'Enter a valid 11-digit BD number (01XXXXXXXXX).';
      $('#codPhoneError').classList.remove('hidden');
      valid = false;
    } else {
      phoneEl.classList.remove('input-error');
      $('#codPhoneError').classList.add('hidden');
    }

    if (address.length < 6) {
      addrEl.classList.add('input-error');
      $('#codAddressError').textContent = 'Please provide your full delivery address.';
      $('#codAddressError').classList.remove('hidden');
      valid = false;
    } else {
      addrEl.classList.remove('input-error');
      $('#codAddressError').classList.add('hidden');
    }

    if (!valid) {
      showToast('Please complete the required delivery fields.', 'error');
      return null;
    }

    return { name, phone, address, note };
  }

  function buildOrderSummary(customer) {
    const { subtotal, deliveryFee, grandTotal } = getCartTotals();
    const zoneLabel = deliveryZone === 'inside' ? 'Inside Dhaka' : 'Outside Dhaka';

    const lines = [
      'AL NAQWA FRAGRANCES (النقوة)',
      'New Cash on Delivery (COD) Order',
      '────────────────────────',
      ...cart
        .map((item, idx) => {
          const p = store.products.find((pr) => pr.id === item.productId);
          if (!p) return '';
          const unitPrice = getCartItemPrice(item);
          return `${idx + 1}. ${p.name} (${item.size || p.size}, ${p.concentration}) × ${item.qty} = ${formatBDT(
            unitPrice * item.qty
          )}`;
        })
        .filter(Boolean),
      '────────────────────────',
      `Subtotal: ${formatBDT(subtotal)}`,
      `Delivery (${zoneLabel}): ${deliveryFee === 0 ? 'FREE' : formatBDT(deliveryFee)}`,
      `Grand Total (COD): ${formatBDT(grandTotal)}`,
      '',
      'Customer Details:',
      `Name: ${customer.name}`,
      `Mobile: ${customer.phone}`,
      `Address: ${customer.address}`,
    ];
    if (customer.note) lines.push(`Note: ${customer.note}`);
    lines.push('', '• THE PUREST • THE FINEST •');

    return lines.join('\n');
  }

  function buildOrderWebhookPayload(customer, channel) {
    const { subtotal, deliveryFee, grandTotal } = getCartTotals();
    const zoneLabel = deliveryZone === 'inside' ? 'Inside Dhaka' : 'Outside Dhaka';
    return {
      source: 'Al Naqwa Fragrances Storefront',
      timestamp: new Date().toISOString(),
      channel,
      name: customer.name,
      phone: customer.phone,
      address: customer.address,
      zone: zoneLabel,
      note: customer.note || '',
      subtotal,
      deliveryFee,
      grandTotal,
      items: cart
        .map((item) => {
          const p = store.products.find((pr) => pr.id === item.productId);
          if (!p) return null;
          return {
            name: p.name,
            size: item.size || p.size,
            concentration: p.concentration,
            qty: item.qty,
            unitPrice: getCartItemPrice(item),
          };
        })
        .filter(Boolean),
    };
  }

  function sendOrderWebhook(payload, forceUrl = null) {
    const enabled = forceUrl ? true : store.settings.webhookEnabled === true;
    const url = sanitizeUrl(forceUrl || store.settings.webhookUrl || '', true);
    if (!enabled || !url) return;

    const isAppsScript = /script\.google\.com/i.test(url);
    try {
      fetch(url, {
        method: 'POST',
        mode: isAppsScript ? 'no-cors' : 'cors',
        headers: isAppsScript
          ? { 'Content-Type': 'text/plain;charset=utf-8' }
          : { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
        keepalive: true,
      }).catch(() => {
        // Silent fire-and-forget so checkout is never blocked
      });
    } catch {
      // Ignore
    }
  }

  function handleWaFabClick() {
    const message =
      store.settings.waFabMessage ||
      'Assalamu Alaikum! I need help choosing a fragrance from Al Naqwa.';
    const waDigits = normalizeBdWhatsapp(store.settings.whatsappNumber);
    if (!waDigits || waDigits.length < 11) {
      openCopyFallbackModal(
        'WhatsApp Number Not Set Yet',
        'Set your real WhatsApp number in Owner Studio → Settings → Contact & Delivery so customers can message you directly. Greeting preview:',
        message
      );
      return;
    }
    window.open(`https://wa.me/${waDigits}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  }

  function handleWhatsappCheckout() {
    if (cart.length === 0) return;
    const customer = validateCodForm();
    if (!customer) return;

    const summary = buildOrderSummary(customer);
    sendOrderWebhook(buildOrderWebhookPayload(customer, 'WhatsApp'));

    const waDigits = normalizeBdWhatsapp(store.settings.whatsappNumber);
    if (!waDigits || waDigits.length < 11) {
      openCopyFallbackModal(
        'Set WhatsApp Number First',
        'Please set your real WhatsApp number (e.g., 88017XXXXXXXX) inside Owner Studio → Settings → Contact & Delivery. Your order summary is ready to copy below:',
        summary
      );
      return;
    }

    const url = `https://wa.me/${waDigits}?text=${encodeURIComponent(summary)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    showToast('Opening WhatsApp with your COD order', 'success');
  }

  async function handleMessengerCheckout() {
    if (cart.length === 0) return;
    const customer = validateCodForm();
    if (!customer) return;

    const summary = buildOrderSummary(customer);
    sendOrderWebhook(buildOrderWebhookPayload(customer, 'Messenger'));

    const copied = await copyText(
      summary,
      'Order Summary Ready',
      `Copy this summary and paste it into the "${store.settings.facebookHandle || 'al naqwa'}" Facebook Messenger chat:`
    );
    const fbUrl = normalizeSocialUrl(store.settings.facebookUrl, 'facebook');
    if (copied) {
      showToast(`Order copied! Opening "${store.settings.facebookHandle || 'al naqwa'}"`, 'success');
      setTimeout(() => window.open(fbUrl, '_blank', 'noopener,noreferrer'), 350);
    }
  }

  /* ---- Subtle Ambient Golden Dust Motes ---- */
  function initEmberCanvas() {
    const canvas = $('#emberCanvas');
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let motes = [];
    let rafId = null;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 640 ? 20 : 34;
      motes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.6 + 0.5,
        vy: Math.random() * 0.22 + 0.08,
        vx: (Math.random() - 0.5) * 0.14,
        alpha: Math.random() * 0.42 + 0.12,
        phase: Math.random() * Math.PI * 2,
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      for (const m of motes) {
        m.y -= m.vy;
        m.x += m.vx + Math.sin(m.phase) * 0.06;
        m.phase += 0.012;
        if (m.y < -8) {
          m.y = height + 8;
          m.x = Math.random() * width;
        }
        if (m.x < -8) m.x = width + 8;
        if (m.x > width + 8) m.x = -8;

        const twinkle = m.alpha * (0.7 + 0.3 * Math.sin(m.phase * 1.8));
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(230, 200, 122, ${twinkle.toFixed(3)})`;
        ctx.fill();
      }
      rafId = requestAnimationFrame(draw);
    }

    resize();
    draw();
    window.addEventListener('resize', () => {
      cancelAnimationFrame(rafId);
      resize();
      draw();
    });
  }

  /* ---- Scroll Reveal, Progress Bar & Navbar Scrolled State ---- */
  function initScrollEffects() {
    const header = $('#siteHeader');
    const progressBar = $('#scrollProgressBar');
    const onScroll = () => {
      const y = window.scrollY;
      header.classList.toggle('scrolled', y > 36);
      if (progressBar) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0;
        progressBar.style.width = `${pct.toFixed(2)}%`;
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    const reveals = $$('.reveal, .reveal-scale');
    if ('IntersectionObserver' in window) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 }
      );
      reveals.forEach((el) => revealObserver.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add('visible'));
    }
  }

  /* ---- Cinematic 1.2s Preloader ---- */
  function initPreloader() {
    const preloader = $('#preloader');
    const triggerHeroReady = () => {
      document.documentElement.classList.add('page-ready');
    };
    if (!preloader) {
      triggerHeroReady();
      return;
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const delay = reduced ? 120 : 1200;
    const hide = () => {
      preloader.classList.add('preloader-hidden');
      triggerHeroReady();
      setTimeout(() => preloader.remove(), 520);
    };
    setTimeout(hide, delay);
  }

  /* ---- Event Wiring ---- */
  function bindEvents() {
    // Mobile menu
    const mobileMenuBtn = $('#mobileMenuBtn');
    const mobileNav = $('#mobileNav');
    mobileMenuBtn.addEventListener('click', () => {
      const open = mobileNav.classList.toggle('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', open ? 'false' : 'true');
    });
    $$('a', mobileNav).forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.classList.add('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });

    // Category tabs
    $$('#categoryTabs .cat-tab').forEach((tab) => {
      tab.addEventListener('click', () => setCategory(tab.getAttribute('data-cat')));
    });

    // Owner Studio triggers
    $('#ownerToggleBtn').addEventListener('click', handleOwnerToggleClick);
    $('#footerOwnerBtn').addEventListener('click', handleOwnerToggleClick);
    $('#toolbarAddProductBtn').addEventListener('click', () => openProductModal(null, activeCategory));
    $('#inlineAddProductBtn').addEventListener('click', () => openProductModal(null, activeCategory));
    $('#toolbarSettingsBtn').addEventListener('click', () => openSettingsModal('brand'));
    $('#toolbarLockBtn').addEventListener('click', lockOwnerStudio);

    // Cart Drawer triggers
    $('#openCartBtn').addEventListener('click', openCart);
    $('#closeCartBtn').addEventListener('click', closeCart);
    $('#cartOverlay').addEventListener('click', closeCart);

    // Delivery Zone toggle
    $('#zoneInsideBtn').addEventListener('click', () => {
      deliveryZone = 'inside';
      saveCart();
      renderCart();
    });
    $('#zoneOutsideBtn').addEventListener('click', () => {
      deliveryZone = 'outside';
      saveCart();
      renderCart();
    });

    // COD checkout buttons
    $('#whatsappCheckoutBtn').addEventListener('click', handleWhatsappCheckout);
    $('#messengerCheckoutBtn').addEventListener('click', handleMessengerCheckout);

    // Clear inline COD errors on type
    $('#codPhone').addEventListener('input', (e) => {
      e.target.value = e.target.value.replace(/\D/g, '').slice(0, 11);
      e.target.classList.remove('input-error');
      $('#codPhoneError').classList.add('hidden');
    });
    $('#codName').addEventListener('input', (e) => {
      e.target.classList.remove('input-error');
      $('#codNameError').classList.add('hidden');
    });
    $('#codAddress').addEventListener('input', (e) => {
      e.target.classList.remove('input-error');
      $('#codAddressError').classList.add('hidden');
    });

    // Owner Studio Google Sign-In / Sign-Out
    const googleSignInBtn = $('#ownerGoogleSignInBtn');
    if (googleSignInBtn) {
      googleSignInBtn.addEventListener('click', handleOwnerGoogleSignIn);
    }
    const ownerSignOutBtn = $('#ownerSignOutBtn');
    if (ownerSignOutBtn) {
      ownerSignOutBtn.addEventListener('click', async () => {
        closeModal('settingsModal');
        await lockOwnerStudio();
      });
    }

    // Escape close for modals/drawer
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!$('#pinModal').classList.contains('hidden')) return closeModal('pinModal');
        if (!$('#copyFallbackModal').classList.contains('hidden')) return closeModal('copyFallbackModal');
        if (!$('#reviewModal').classList.contains('hidden')) return closeModal('reviewModal');
        if (!$('#faqModal').classList.contains('hidden')) return closeModal('faqModal');
        if (!$('#productModal').classList.contains('hidden')) return closeModal('productModal');
        if (!$('#settingsModal').classList.contains('hidden')) return closeModal('settingsModal');
        if (!$('#detailModal').classList.contains('hidden')) return closeModal('detailModal');
        if (!$('#cartDrawer').classList.contains('translate-x-full')) closeCart();
      }
    });

    // Generic modal close buttons & backdrop click
    $$('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.getAttribute('data-close-modal')));
    });
    ['pinModal', 'productModal', 'settingsModal', 'detailModal', 'copyFallbackModal', 'reviewModal', 'faqModal'].forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('click', (e) => {
        if (e.target === el) closeModal(id);
      });
    });

    // Product Form & Image Upload (bind button click directly for mobile/WebView reliability)
    $('#productForm').addEventListener('submit', handleSaveProduct);
    const saveProdBtn = $('#saveProductBtn');
    if (saveProdBtn) saveProdBtn.addEventListener('click', handleSaveProduct);
    $('#prodImageFile').addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        currentProductImage = await compressImageFile(file, { maxDim: 720, quality: 0.72 });
        $('#prodImageUrl').value = '';
        renderProductImagePreview();
        showToast('Photo ready & optimized for mobile', 'success');
      } catch (err) {
        showToast(err.message || 'Image upload failed.', 'error');
      }
      e.target.value = '';
    });
    $('#prodImageUrl').addEventListener('input', (e) => {
      currentProductImage = sanitizeUrl(e.target.value.trim(), true);
      renderProductImagePreview();
    });
    $('#clearProdImageBtn').addEventListener('click', () => {
      currentProductImage = '';
      $('#prodImageUrl').value = '';
      renderProductImagePreview();
    });

    // Quick-tap preset chips inside Product Modal
    $$('[data-fill]').forEach((chip) => {
      chip.addEventListener('click', () => {
        const target = document.getElementById(chip.getAttribute('data-fill'));
        if (target) target.value = chip.getAttribute('data-val');
      });
    });

    // Inline delete inside Product Modal
    $('#prodDeletePromptBtn').addEventListener('click', () => {
      $('#prodDeletePromptBtn').classList.add('hidden');
      $('#prodDeleteConfirmWrap').classList.remove('hidden');
    });
    $('#prodDeleteCancelBtn').addEventListener('click', () => {
      $('#prodDeleteConfirmWrap').classList.add('hidden');
      $('#prodDeletePromptBtn').classList.remove('hidden');
    });
    $('#prodDeleteConfirmBtn').addEventListener('click', () => {
      const id = $('#prodId').value;
      if (id) deleteProduct(id);
    });

    // Settings Modal tabs & actions
    $$('[data-settings-tab]').forEach((tab) => {
      tab.addEventListener('click', () => switchSettingsTab(tab.getAttribute('data-settings-tab')));
    });
    $('#saveSettingsBtn').addEventListener('click', handleSaveSettings);

    // Live benchmark bar length % readouts inside Page Text tab
    const marketRange = $('#setBenchmarkMarketPercent');
    const marketRangeVal = $('#setBenchmarkMarketPercentVal');
    if (marketRange && marketRangeVal) {
      marketRange.addEventListener('input', () => {
        marketRangeVal.textContent = `${marketRange.value}%`;
      });
    }
    const brandRange = $('#setBenchmarkBrandPercent');
    const brandRangeVal = $('#setBenchmarkBrandPercentVal');
    if (brandRange && brandRangeVal) {
      brandRange.addEventListener('input', () => {
        brandRangeVal.textContent = `${brandRange.value}%`;
      });
    }

    // Tap-to-edit directly on page sections when Owner Studio is unlocked
    $$('[data-edit-target]').forEach((el) => {
      el.addEventListener('click', (e) => {
        if (!ownerUnlocked) return;
        // Let navigation anchor links inside an editable banner still jump when not unlocked;
        // while unlocked, tap opens the editor for that banner
        e.preventDefault();
        e.stopPropagation();
        const fieldId = el.getAttribute('data-edit-target');
        const tab = el.getAttribute('data-edit-tab') || 'content';
        openSettingsModal(tab, fieldId);
      });
    });

    // Custom brand logo upload / reset
    $('#brandLogoInput').addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const dataUrl = await compressImageFile(file, {
          maxDim: 560,
          quality: 0.78,
          preserveTransparency: true,
        });
        const nextSettings = { ...store.settings, customLogoDataUrl: dataUrl };
        if (!window.AlNaqwaCloud) throw new Error('Live sync is still loading.');
        await window.AlNaqwaCloud.savePublicSettings(nextSettings);
        store.settings.customLogoDataUrl = dataUrl;
        saveStoreCache();
        applyBrandSettings();
        renderProducts();
        renderCart();
        showToast('Brand logo updated live across the site!', 'success');
      } catch (err) {
        handleCloudWriteError(err, err.message || 'Logo upload failed.');
      }
      e.target.value = '';
    });

    $('#resetLogoBtn').addEventListener('click', async () => {
      try {
        const nextSettings = { ...store.settings, customLogoDataUrl: null };
        if (!window.AlNaqwaCloud) throw new Error('Live sync is still loading.');
        await window.AlNaqwaCloud.savePublicSettings(nextSettings);
        store.settings.customLogoDataUrl = null;
        saveStoreCache();
        applyBrandSettings();
        renderProducts();
        renderCart();
        showToast('Restored default Al Naqwa logo live');
      } catch (err) {
        handleCloudWriteError(err, 'Could not reset logo.');
      }
    });

    // Export / Import / Copy Publish JSON
    $('#exportJsonBtn').addEventListener('click', exportStoreJson);
    $('#importJsonInput').addEventListener('change', (e) => {
      handleImportJson(e.target.files?.[0]);
      e.target.value = '';
    });
    $('#copyPublishJsonBtn').addEventListener('click', async () => {
      const json = buildPublishJson();
      const copied = await copyText(
        json,
        'Store Data JSON Backup',
        'Copy this JSON as a personal backup of your live catalog:'
      );
      if (copied) {
        showToast('Store data JSON copied!', 'success');
      }
    });

    // Clear all products inline confirm
    $('#clearCatalogBtn').addEventListener('click', () => {
      $('#clearCatalogBtn').classList.add('hidden');
      $('#clearCatalogConfirm').classList.remove('hidden');
    });
    $('#clearCatalogCancelBtn').addEventListener('click', () => {
      $('#clearCatalogConfirm').classList.add('hidden');
      $('#clearCatalogBtn').classList.remove('hidden');
    });
    $('#clearCatalogYesBtn').addEventListener('click', async () => {
      try {
        if (!window.AlNaqwaCloud) throw new Error('Live sync is still loading.');
        await window.AlNaqwaCloud.clearAllProducts();
      } catch (err) {
        handleCloudWriteError(err, 'Could not clear products.');
        return;
      }
      store.products = [];
      cart = [];
      saveCart();
      saveStoreCache();
      renderProducts();
      renderCart();
      $('#clearCatalogConfirm').classList.add('hidden');
      $('#clearCatalogBtn').classList.remove('hidden');
      showToast('All products cleared live');
    });

    // Copy Fallback Modal button
    $('#copyFallbackBtn').addEventListener('click', async () => {
      const area = $('#copyFallbackArea');
      area.select();
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(area.value);
        } else {
          document.execCommand('copy');
        }
        showToast('Copied to clipboard', 'success');
      } catch {
        showToast('Long-press the text and tap Copy', 'gold');
      }
    });

    // ---- v5 Event Listeners ----

    // Multi-size variant rows in Product Modal
    const addVariantBtn = $('#addVariantRowBtn');
    if (addVariantBtn) {
      addVariantBtn.addEventListener('click', () => {
        const row = addVariantEditorRow();
        row?.querySelector('.var-size')?.focus();
      });
    }
    $$('[data-add-preset-size]').forEach((chip) => {
      chip.addEventListener('click', () => {
        const presetSize = (chip.getAttribute('data-add-preset-size') || '').trim();
        if (!presetSize) return;
        const baseSize = ($('#prodSize')?.value || '').trim().toLowerCase();
        const existingRow = $$('#prodVariantsList .variant-row').find(
          (r) => ($('.var-size', r)?.value || '').trim().toLowerCase() === presetSize.toLowerCase()
        );
        if (existingRow) {
          $('.var-price', existingRow)?.focus();
          return;
        }
        if (baseSize === presetSize.toLowerCase()) {
          showToast(`${presetSize} is already your default size above`, 'gold');
          $('#prodPrice')?.focus();
          return;
        }
        const row = addVariantEditorRow({ size: presetSize });
        row?.querySelector('.var-price')?.focus();
      });
    });

    // Live Test link previews for Facebook & Instagram URLs in Settings
    const setFbInput = $('#setFbUrl');
    const testFbAnchor = $('#testFbLink');
    if (setFbInput && testFbAnchor) {
      setFbInput.addEventListener('input', () => {
        testFbAnchor.href = normalizeSocialUrl(setFbInput.value.trim(), 'facebook');
      });
    }
    const setIgInput = $('#setIgUrl');
    const testIgAnchor = $('#testIgLink');
    if (setIgInput && testIgAnchor) {
      setIgInput.addEventListener('input', () => {
        testIgAnchor.href = normalizeSocialUrl(setIgInput.value.trim(), 'instagram');
      });
    }

    // Mood quick-append chips in Product Modal
    $$('[data-append-mood]').forEach((chip) => {
      chip.addEventListener('click', () => {
        const input = $('#prodMoods');
        if (!input) return;
        const mood = (chip.getAttribute('data-append-mood') || '').trim();
        if (!mood) return;
        const existing = input.value
          .split(',')
          .map((m) => m.trim())
          .filter(Boolean);
        if (!existing.some((m) => m.toLowerCase() === mood.toLowerCase())) {
          existing.push(mood);
          input.value = existing.join(', ');
        }
      });
    });

    // Longevity & Projection strength slider readouts
    const longRange = $('#prodLongevityScore');
    const longRangeVal = $('#prodLongevityScoreVal');
    if (longRange && longRangeVal) {
      longRange.addEventListener('input', () => {
        longRangeVal.textContent = `${longRange.value} / 10`;
      });
    }
    const projRange = $('#prodProjectionScore');
    const projRangeVal = $('#prodProjectionScoreVal');
    if (projRange && projRangeVal) {
      projRange.addEventListener('input', () => {
        projRangeVal.textContent = `${projRange.value} / 10`;
      });
    }

    // Customer Reviews CRUD
    const inlineAddReviewBtn = $('#inlineAddReviewBtn');
    if (inlineAddReviewBtn) inlineAddReviewBtn.addEventListener('click', () => openReviewModal());
    const settingsAddReviewBtn = $('#settingsAddReviewBtn');
    if (settingsAddReviewBtn) settingsAddReviewBtn.addEventListener('click', () => openReviewModal());
    const reviewForm = $('#reviewForm');
    if (reviewForm) reviewForm.addEventListener('submit', handleSaveReview);

    $$('#revStarsPicker .star-pick').forEach((btn) => {
      btn.addEventListener('click', () => {
        setReviewStarUI(btn.getAttribute('data-star'));
      });
    });

    const revPhotoFile = $('#revPhotoFile');
    if (revPhotoFile) {
      revPhotoFile.addEventListener('change', async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
          currentReviewPhoto = await compressImageFile(file, { maxDim: 720, quality: 0.76 });
          const urlEl = $('#revPhotoUrl');
          if (urlEl) urlEl.value = '';
          renderReviewPhotoPreview();
          showToast('Review photo ready', 'success');
        } catch (err) {
          showToast(err.message || 'Photo upload failed.', 'error');
        }
        e.target.value = '';
      });
    }
    const revPhotoUrl = $('#revPhotoUrl');
    if (revPhotoUrl) {
      revPhotoUrl.addEventListener('input', (e) => {
        currentReviewPhoto = sanitizeUrl(e.target.value.trim(), true);
        renderReviewPhotoPreview();
      });
    }

    // FAQ CRUD
    const inlineAddFaqBtn = $('#inlineAddFaqBtn');
    if (inlineAddFaqBtn) inlineAddFaqBtn.addEventListener('click', () => openFaqModal());
    const settingsAddFaqBtn = $('#settingsAddFaqBtn');
    if (settingsAddFaqBtn) settingsAddFaqBtn.addEventListener('click', () => openFaqModal());
    const faqForm = $('#faqForm');
    if (faqForm) faqForm.addEventListener('submit', handleSaveFaq);

    // Floating WhatsApp "Help Me Choose" button
    const waFab = $('#waFab');
    if (waFab) waFab.addEventListener('click', handleWaFabClick);

    // Automatic Order Log Webhook actions
    const copySheetsBtn = $('#copySheetsScriptBtn');
    if (copySheetsBtn) {
      copySheetsBtn.addEventListener('click', async () => {
        const copied = await copyText(
          SHEETS_SCRIPT_TEMPLATE,
          'Google Sheets Order Script',
          'In Google Sheets, open Extensions → Apps Script, paste this code, click Deploy → New deployment → Web app (Anyone), and paste the Web App URL into the Order Log box:'
        );
        if (copied) {
          showToast('Google Sheets script copied!', 'success');
        }
      });
    }

    const testWebhookBtn = $('#testWebhookBtn');
    if (testWebhookBtn) {
      testWebhookBtn.addEventListener('click', () => {
        const rawUrl = ($('#setWebhookUrl')?.value || '').trim();
        const url = sanitizeUrl(rawUrl, true);
        if (!url) {
          showToast('Paste your Google Sheets / Formspree URL first.', 'error');
          return;
        }
        sendOrderWebhook(
          {
            source: 'Al Naqwa Test',
            timestamp: new Date().toISOString(),
            channel: 'Test',
            name: 'Test Order',
            phone: '01700000000',
            address: 'Dhaka Test Address',
            zone: 'Inside Dhaka',
            note: 'Webhook test from Owner Studio',
            subtotal: 1000,
            deliveryFee: 60,
            grandTotal: 1060,
            items: [
              {
                name: 'Test Fragrance',
                size: '30ml',
                concentration: '25%± Extrait',
                qty: 1,
                unitPrice: 1000,
              },
            ],
          },
          url
        );
        showToast('Test order sent! Check your sheet or inbox.', 'success');
      });
    }
  }

  /* ---- Real-Time Cloud Sync Wiring ---- */
  function waitForCloudModule(timeoutMs = 5000) {
    if (window.AlNaqwaCloud) return Promise.resolve(window.AlNaqwaCloud);
    return new Promise((resolve) => {
      const start = Date.now();
      const timer = setInterval(() => {
        if (window.AlNaqwaCloud) {
          clearInterval(timer);
          resolve(window.AlNaqwaCloud);
        } else if (Date.now() - start >= timeoutMs) {
          clearInterval(timer);
          resolve(null);
        }
      }, 40);
    });
  }

  async function initLiveCloudSync() {
    const cloud = await waitForCloudModule();
    if (!cloud) return;

    let cloudProductsLoaded = false;
    let cloudReviewsLoaded = false;
    let cloudFaqsLoaded = false;

    try {
      await cloud.init({
        onAuthChange({ isOwner, email }) {
          ownerUnlocked = Boolean(isOwner);
          const emailEl = $('#ownerAccountEmail');
          if (emailEl) emailEl.textContent = email || 'Owner account';
          applyOwnerModeUI();
          if (isOwner) {
            closeModal('pinModal');
            // Seed default settings/FAQs & migrate any localStorage items on first owner login
            cloud.seedIfNeeded(store).catch((err) => {
              console.warn('Seed skipped:', err?.message || err);
            });
          }
        },
        onPublicSettings(remoteSettings) {
          if (!remoteSettings) return;
          store = mergeStoreData({
            ...store,
            settings: { ...store.settings, ...remoteSettings },
          });
          applyBrandSettings();
          applyOwnerModeUI();
          renderCart();
          saveStoreCache();
        },
        onPrivateSettings(priv) {
          if (!priv) return;
          store.settings.webhookEnabled = Boolean(priv.webhookEnabled);
          store.settings.webhookUrl = sanitizeUrl(priv.webhookUrl || '', true);
          saveStoreCache();
        },
        onProducts(list) {
          cloudProductsLoaded = true;
          store.products = mergeStoreData({ ...store, products: list }).products;
          pruneCart();
          renderProducts();
          renderCart();
          saveStoreCache();
        },
        onReviews(list) {
          cloudReviewsLoaded = true;
          store.reviews = mergeStoreData({ ...store, reviews: list }).reviews;
          renderReviews();
          renderSettingsReviewsList();
          saveStoreCache();
        },
        onFaqs(list) {
          cloudFaqsLoaded = true;
          if (list.length > 0 || cloudProductsLoaded || cloudReviewsLoaded) {
            store.faqs = list.length > 0 ? mergeStoreData({ ...store, faqs: list }).faqs : store.faqs;
          }
          renderFaqs();
          renderSettingsFaqList();
          if (cloudFaqsLoaded) saveStoreCache();
        },
      });
    } catch (err) {
      console.warn('Live cloud sync unavailable:', err?.message || err);
    }
  }

  /* ---- Bootstrap ---- */
  async function init() {
    initPreloader();
    await loadInitialData();
    applyBrandSettings();
    applyOwnerModeUI();
    renderCart();
    bindEvents();
    initScrollEffects();
    initEmberCanvas();
    initLiveCloudSync();

    // Secret ?studio URL parameter opens Owner Studio sign-in modal directly
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.has('studio') && !ownerUnlocked) {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        setTimeout(() => {
          if (!ownerUnlocked) handleOwnerToggleClick();
        }, reduced ? 220 : 1350);
      }
    } catch {
      // Ignore URL parsing issues
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
