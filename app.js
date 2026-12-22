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
      priveLabel: 'The Al Naqwa Privé Circle • Pioneer Customers Only',
      priveTitle: 'Buy 5, Receive Your 6th Fragrance Free — For Life',
      priveDesc:
        'Exclusively for our pioneer customers. Every qualifying purchase of our 6ml+ pure attars and 30ml+ concentrated extrait sprays counts toward your lifetime Privé Circle record. Complete five purchases, and your sixth bottle is our gift to you.',
      priveButtonText: 'Begin Your Collection',
      footerTagline: 'Dhaka, Bangladesh • Cash on Delivery Nationwide • 25%± Extrait & Pure Attars',
      whatsappNumber: '8801XXXXXXXXX',
      facebookHandle: 'al naqwa',
      facebookUrl: 'https://www.facebook.com/search/top?q=al%20naqwa',
      instagramHandle: 'al naqwa',
      instagramUrl: 'https://www.instagram.com/',
      deliveryInsideDhaka: 60,
      deliveryOutsideDhaka: 120,
      pinEnabled: true,
      ownerPin: '1234',
      customLogoDataUrl: null,
    },
    products: [],
  };

  /* ---- Runtime State ---- */
  let store = structuredClone(DEFAULT_STORE);
  let cart = []; // [{ productId, qty }]
  let deliveryZone = 'inside'; // 'inside' | 'outside'
  let activeCategory = 'All';
  let ownerUnlocked = false;
  let pinBuffer = '';
  let currentProductImage = ''; // Data URL or external URL inside Product Modal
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
    const raw = String(url ?? '').trim();
    if (!raw) return allowEmpty ? '' : '#';
    if (/^data:image\/(png|jpe?g|webp|gif);base64,/i.test(raw)) return raw;
    if (/^\.\/[a-zA-Z0-9._\-/]+$/.test(raw)) return raw;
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
      base.settings.benchmarkMarketPercent = Math.min(100, Math.max(5, Number(base.settings.benchmarkMarketPercent) || 30));
      base.settings.benchmarkBrandPercent = Math.min(100, Math.max(5, Number(base.settings.benchmarkBrandPercent) || 63));
      base.settings.pinEnabled = raw.settings.pinEnabled !== false;
      base.settings.ownerPin = String(raw.settings.ownerPin || '1234').replace(/\D/g, '') || '1234';
    }
    if (Array.isArray(raw.products)) {
      base.products = raw.products
        .filter((p) => p && typeof p === 'object' && p.name)
        .map((p) => ({
          id: String(p.id || generateId()),
          name: String(p.name).trim(),
          category: ['Ultra Extrait Spray', 'Pure Attar', 'Luxury Combo'].includes(p.category)
            ? p.category
            : 'Ultra Extrait Spray',
          concentration: String(p.concentration || '25%± Extrait').trim(),
          size: String(p.size || '30ml').trim(),
          price: Math.max(0, Math.round(Number(p.price) || 0)),
          compareAtPrice: p.compareAtPrice ? Math.max(0, Math.round(Number(p.compareAtPrice) || 0)) : null,
          topNotes: String(p.topNotes || '').trim(),
          heartNotes: String(p.heartNotes || '').trim(),
          baseNotes: String(p.baseNotes || '').trim(),
          description: String(p.description || '').trim(),
          image: sanitizeUrl(p.image || '', true),
          tag: String(p.tag || '').trim(),
          createdAt: p.createdAt || new Date().toISOString(),
        }));
    }
    base.updatedAt = raw.updatedAt || null;
    return base;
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
      ownerUnlocked = sessionStorage.getItem(OWNER_SESSION_KEY) === '1';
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
    const validIds = new Set(store.products.map((p) => p.id));
    cart = cart
      .filter((item) => item && validIds.has(item.productId) && Number(item.qty) > 0)
      .map((item) => ({ productId: item.productId, qty: Math.floor(Number(item.qty)) }));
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
    const modalOpen = ['pinModal', 'productModal', 'settingsModal', 'detailModal', 'copyFallbackModal'].some(
      (id) => !document.getElementById(id).classList.contains('hidden')
    );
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

    // Footer
    setText('#footerMottoDisplay', s.motto, d.motto);
    setText('#footerTaglineDisplay', s.footerTagline, d.footerTagline);

    const fbHandle = s.facebookHandle || 'al naqwa';
    const igHandle = s.instagramHandle || 'al naqwa';
    $('#footerFbHandle').textContent = fbHandle;
    $('#footerIgHandle').textContent = igHandle;
    $('#footerFbLink').href = sanitizeUrl(s.facebookUrl, false);
    $('#footerIgLink').href = sanitizeUrl(s.instagramUrl, false);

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
        img.src = kind === 'crest' ? './logo-crest.png' : './logo.png';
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

    renderProducts();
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
      const fbUrl = sanitizeUrl(store.settings.facebookUrl, false);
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
        addToCart(btn.getAttribute('data-add-cart'));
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
    const hasDiscount = product.compareAtPrice && product.compareAtPrice > product.price;
    const notesSummary = [product.topNotes, product.heartNotes, product.baseNotes]
      .filter(Boolean)
      .join(' · ');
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
              ? `<img src="${escapeHtml(safeImg)}" alt="${escapeHtml(product.name)}" loading="lazy" class="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" />`
              : `
                <div class="w-full h-full flex flex-col items-center justify-center p-8">
                  <div class="absolute inset-4 rounded-xl border border-gold/12 pointer-events-none"></div>
                  <img src="${escapeHtml(logo.src)}" alt="Al Naqwa Fragrances" class="w-36 sm:w-40 h-auto object-contain opacity-90 transition-transform duration-500 group-hover:scale-[1.04] ${logoCls}" />
                </div>
              `
          }

          <!-- Subtle Top Gradient Vignette for Badge Readability -->
          <div class="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/55 to-transparent pointer-events-none"></div>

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
            <span class="text-goldLight/90 tabular-nums">${escapeHtml(product.size)}</span>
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

          <div class="mt-auto pt-5 flex items-end justify-between gap-3">
            <div>
              <span class="block font-display text-xl text-goldLight tracking-wide tabular-nums">${formatBDT(product.price)}</span>
              ${
                hasDiscount
                  ? `<span class="block text-xs text-sand/55 line-through tabular-nums">${formatBDT(product.compareAtPrice)}</span>`
                  : ''
              }
            </div>

            <button
              type="button"
              data-add-cart="${escapeHtml(product.id)}"
              class="btn-gold px-4 sm:px-5 py-2.5 rounded-full text-[10px] sm:text-[11px] font-semibold tracking-[0.16em] uppercase cursor-pointer shrink-0"
            >
              Add to Bag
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
    const hasDiscount = product.compareAtPrice && product.compareAtPrice > product.price;

    $('#detailModalBody').innerHTML = `
      <div class="grid grid-cols-1 md:grid-cols-12">
        <div class="md:col-span-5 relative aspect-[4/5] md:aspect-auto md:min-h-[460px] velvet-surface overflow-hidden">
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
                ${escapeHtml(product.category)} &bull; ${escapeHtml(product.size)}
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
            product.description
              ? `<p class="text-sm text-sand leading-[1.8] font-light mb-6">${escapeHtml(product.description)}</p>`
              : ''
          }

          ${
            product.topNotes || product.heartNotes || product.baseNotes
              ? `
                <div class="rounded-2xl border border-gold/18 bg-obsidian/55 p-4 sm:p-5 space-y-3 mb-6">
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
            <div>
              <span class="font-display text-2xl sm:text-3xl text-goldLight tabular-nums">${formatBDT(product.price)}</span>
              ${
                hasDiscount
                  ? `<span class="ml-2 text-sm text-sand/55 line-through tabular-nums">${formatBDT(product.compareAtPrice)}</span>`
                  : ''
              }
            </div>
            <button type="button" id="detailAddBtn" class="btn-gold px-7 py-3.5 rounded-full text-xs font-semibold tracking-[0.18em] uppercase cursor-pointer">
              Add to Bag
            </button>
          </div>
        </div>
      </div>
    `;

    $('#closeDetailBtn').addEventListener('click', () => closeModal('detailModal'));
    $('#detailAddBtn').addEventListener('click', () => {
      addToCart(product.id);
      closeModal('detailModal');
    });

    openModal('detailModal');
  }

  /* ---- Owner Studio PIN Logic ---- */
  function handleOwnerToggleClick() {
    if (ownerUnlocked) {
      openSettingsModal();
      return;
    }
    if (!store.settings.pinEnabled) {
      unlockOwnerStudio();
      return;
    }
    pinBuffer = '';
    $('#pinErrorText').textContent = '';
    renderPinDots();
    openModal('pinModal');
  }

  function renderPinDots() {
    const targetLen = Math.max(4, String(store.settings.ownerPin || '1234').length);
    $('#pinDots').innerHTML = Array.from({ length: targetLen }, (_, idx) => {
      const filled = idx < pinBuffer.length;
      return `<span class="w-3.5 h-3.5 rounded-full border transition-all duration-150 ${
        filled ? 'bg-gold border-gold scale-110 shadow-[0_0_12px_rgba(212,175,55,0.6)]' : 'border-gold/35 bg-transparent'
      }"></span>`;
    }).join('');
  }

  function pressPinDigit(digit) {
    const targetPin = String(store.settings.ownerPin || '1234');
    if (pinBuffer.length >= targetPin.length) return;
    pinBuffer += digit;
    $('#pinErrorText').textContent = '';
    renderPinDots();

    if (pinBuffer.length === targetPin.length) {
      setTimeout(() => {
        if (pinBuffer === targetPin) {
          closeModal('pinModal');
          unlockOwnerStudio();
        } else {
          $('#pinErrorText').textContent = 'Incorrect PIN. Please try again.';
          pinBuffer = '';
          renderPinDots();
        }
      }, 120);
    }
  }

  function unlockOwnerStudio() {
    ownerUnlocked = true;
    try {
      sessionStorage.setItem(OWNER_SESSION_KEY, '1');
    } catch {
      // Ignore
    }
    applyOwnerModeUI();
    showToast('Owner Studio unlocked', 'success');
  }

  function lockOwnerStudio() {
    ownerUnlocked = false;
    try {
      sessionStorage.removeItem(OWNER_SESSION_KEY);
    } catch {
      // Ignore
    }
    applyOwnerModeUI();
    showToast('Owner Studio locked');
  }

  /* ---- Product Add / Edit / Delete Modal ---- */
  function openProductModal(productId = null, defaultCategory = null) {
    const form = $('#productForm');
    form.reset();
    $('#prodNameError').classList.add('hidden');
    $('#prodPriceError').classList.add('hidden');
    $('#prodName').classList.remove('input-error');
    $('#prodPrice').classList.remove('input-error');
    $('#prodDeleteConfirmWrap').classList.add('hidden');
    $('#prodDeletePromptBtn').classList.remove('hidden');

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
      $('#prodTopNotes').value = p.topNotes || '';
      $('#prodHeartNotes').value = p.heartNotes || '';
      $('#prodBaseNotes').value = p.baseNotes || '';
      $('#prodDescription').value = p.description || '';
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

  function handleSaveProduct(e) {
    e.preventDefault();
    const name = $('#prodName').value.trim();
    const priceRaw = Number($('#prodPrice').value);

    let valid = true;
    if (!name) {
      $('#prodName').classList.add('input-error');
      $('#prodNameError').textContent = 'Please enter a fragrance name.';
      $('#prodNameError').classList.remove('hidden');
      valid = false;
    } else {
      $('#prodName').classList.remove('input-error');
      $('#prodNameError').classList.add('hidden');
    }

    if (!Number.isFinite(priceRaw) || priceRaw <= 0) {
      $('#prodPrice').classList.add('input-error');
      $('#prodPriceError').textContent = 'Please enter a valid price in BDT.';
      $('#prodPriceError').classList.remove('hidden');
      valid = false;
    } else {
      $('#prodPrice').classList.remove('input-error');
      $('#prodPriceError').classList.add('hidden');
    }
    if (!valid) return;

    const urlInput = $('#prodImageUrl').value.trim();
    const finalImage = currentProductImage || sanitizeUrl(urlInput, true);
    const compareVal = Number($('#prodComparePrice').value);

    const payload = {
      id: $('#prodId').value || generateId(),
      name,
      category: $('#prodCategory').value,
      concentration: $('#prodConcentration').value.trim() || '25%± Extrait',
      size: $('#prodSize').value.trim() || '30ml',
      price: Math.round(priceRaw),
      compareAtPrice: Number.isFinite(compareVal) && compareVal > 0 ? Math.round(compareVal) : null,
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
      store.products[existingIdx] = payload;
    } else {
      store.products.unshift(payload);
    }

    if (!saveStore()) return;
    closeModal('productModal');
    renderProducts();
    renderCart();
    showToast(existingIdx >= 0 ? `Updated "${name}"` : `Added "${name}" to collection`, 'success');
  }

  function deleteProduct(id) {
    const idx = store.products.findIndex((p) => p.id === id);
    if (idx < 0) return;
    const removedName = store.products[idx].name;
    store.products.splice(idx, 1);
    cart = cart.filter((item) => item.productId !== id);
    saveCart();
    saveStore();
    closeModal('productModal');
    renderProducts();
    renderCart();
    showToast(`Deleted "${removedName}"`);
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

    // Contact & Security
    $('#setWhatsapp').value = s.whatsappNumber || '';
    $('#setFbHandle').value = s.facebookHandle || '';
    $('#setFbUrl').value = s.facebookUrl || '';
    $('#setIgHandle').value = s.instagramHandle || '';
    $('#setIgUrl').value = s.instagramUrl || '';
    $('#setInsideDhaka').value = s.deliveryInsideDhaka;
    $('#setOutsideDhaka').value = s.deliveryOutsideDhaka;
    $('#setPinEnabled').checked = Boolean(s.pinEnabled);
    $('#setNewPin').value = '';
    $('#setConfirmPin').value = '';
    $('#setPinError').classList.add('hidden');
    $('#clearCatalogConfirm').classList.add('hidden');
    $('#clearCatalogBtn').classList.remove('hidden');

    const preview = $('#settingsLogoPreview');
    const customLogo = sanitizeUrl(s.customLogoDataUrl || '', true);
    preview.src = customLogo || './logo.png';
    preview.classList.toggle('logo-custom-blend', Boolean(customLogo));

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

  function handleSaveSettings() {
    const d = DEFAULT_STORE.settings;
    const getText = (sel, fallback) => {
      const el = $(sel);
      const val = el ? el.value.trim() : '';
      return val || fallback;
    };

    const newPin = $('#setNewPin').value.trim();
    const confirmPin = $('#setConfirmPin').value.trim();
    if (newPin || confirmPin) {
      if (!/^\d{4,6}$/.test(newPin)) {
        switchSettingsTab('security');
        $('#setPinError').textContent = 'PIN must be 4 to 6 digits.';
        $('#setPinError').classList.remove('hidden');
        return;
      }
      if (newPin !== confirmPin) {
        switchSettingsTab('security');
        $('#setPinError').textContent = 'PIN confirmation does not match.';
        $('#setPinError').classList.remove('hidden');
        return;
      }
      store.settings.ownerPin = newPin;
    }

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

    // Contact & Security
    store.settings.whatsappNumber = $('#setWhatsapp').value.replace(/\D/g, '') || '8801XXXXXXXXX';
    store.settings.facebookHandle = $('#setFbHandle').value.trim() || 'al naqwa';
    store.settings.facebookUrl = sanitizeUrl($('#setFbUrl').value.trim(), false);
    store.settings.instagramHandle = $('#setIgHandle').value.trim() || 'al naqwa';
    store.settings.instagramUrl = sanitizeUrl($('#setIgUrl').value.trim(), false);
    store.settings.deliveryInsideDhaka = Math.max(0, Math.round(Number($('#setInsideDhaka').value) || 0));
    store.settings.deliveryOutsideDhaka = Math.max(0, Math.round(Number($('#setOutsideDhaka').value) || 0));
    store.settings.pinEnabled = $('#setPinEnabled').checked;

    if (!saveStore()) return;
    applyBrandSettings();
    renderProducts();
    renderCart();
    closeModal('settingsModal');
    showToast('Store settings saved', 'success');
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
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.products)) {
          throw new Error('Invalid backup format.');
        }
        store = mergeStoreData(parsed);
        pruneCart();
        if (!saveStore()) return;
        applyBrandSettings();
        renderProducts();
        renderCart();
        openSettingsModal('backup');
        showToast(`Imported ${store.products.length} fragrance(s)`, 'success');
      } catch {
        showToast('Invalid JSON file. Please choose a valid Al Naqwa backup.', 'error');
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

  function addToCart(productId) {
    const product = store.products.find((p) => p.id === productId);
    if (!product) return;
    const existing = cart.find((item) => item.productId === productId);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ productId, qty: 1 });
    }
    saveCart();
    renderCart();
    openCart();
    showToast(`Added "${product.name}" to bag`, 'success');
  }

  function updateCartQty(productId, delta) {
    const idx = cart.findIndex((item) => item.productId === productId);
    if (idx < 0) return;
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) {
      cart.splice(idx, 1);
    }
    saveCart();
    renderCart();
  }

  function getCartTotals() {
    const subtotal = cart.reduce((sum, item) => {
      const p = store.products.find((pr) => pr.id === item.productId);
      return sum + (p ? p.price * item.qty : 0);
    }, 0);
    const deliveryFee =
      deliveryZone === 'inside'
        ? Number(store.settings.deliveryInsideDhaka) || 0
        : Number(store.settings.deliveryOutsideDhaka) || 0;
    return {
      subtotal,
      deliveryFee,
      grandTotal: subtotal + deliveryFee,
      totalCount: cart.reduce((sum, item) => sum + item.qty, 0),
    };
  }

  function renderCart() {
    const itemsEl = $('#cartItemsContainer');
    const checkoutSec = $('#cartCheckoutSection');
    const footerActions = $('#cartFooterActions');
    const badge = $('#cartBadge');

    const { subtotal, deliveryFee, grandTotal, totalCount } = getCartTotals();
    badge.textContent = String(totalCount);

    // Sync zone selector buttons
    $('#zoneInsideBtn').classList.toggle('active', deliveryZone === 'inside');
    $('#zoneOutsideBtn').classList.toggle('active', deliveryZone === 'outside');
    $('#zoneInsideFeeLabel').textContent = formatBDT(store.settings.deliveryInsideDhaka);
    $('#zoneOutsideFeeLabel').textContent = formatBDT(store.settings.deliveryOutsideDhaka);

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
      .map((item) => {
        const p = store.products.find((pr) => pr.id === item.productId);
        if (!p) return '';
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
                  <p class="text-[11px] text-sand mt-0.5">${escapeHtml(p.size)} &bull; ${escapeHtml(p.concentration)}</p>
                </div>
                <button
                  type="button"
                  data-cart-remove="${escapeHtml(p.id)}"
                  class="text-sand/60 hover:text-red-400 transition-colors p-0.5 cursor-pointer"
                  aria-label="Remove ${escapeHtml(p.name)}"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
              <div class="flex items-center justify-between gap-2 mt-2">
                <div class="inline-flex items-center rounded-full border border-gold/25 bg-obsidian/70">
                  <button type="button" data-cart-dec="${escapeHtml(p.id)}" class="w-7 h-7 flex items-center justify-center text-sand hover:text-goldLight cursor-pointer" aria-label="Decrease quantity">&minus;</button>
                  <span class="px-2 text-xs text-ivory tabular-nums">${item.qty}</span>
                  <button type="button" data-cart-inc="${escapeHtml(p.id)}" class="w-7 h-7 flex items-center justify-center text-sand hover:text-goldLight cursor-pointer" aria-label="Increase quantity">+</button>
                </div>
                <span class="text-sm font-semibold text-goldLight tabular-nums">${formatBDT(p.price * item.qty)}</span>
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    // Bind qty & remove controls
    $$('[data-cart-inc]', itemsEl).forEach((btn) =>
      btn.addEventListener('click', () => updateCartQty(btn.getAttribute('data-cart-inc'), 1))
    );
    $$('[data-cart-dec]', itemsEl).forEach((btn) =>
      btn.addEventListener('click', () => updateCartQty(btn.getAttribute('data-cart-dec'), -1))
    );
    $$('[data-cart-remove]', itemsEl).forEach((btn) =>
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-cart-remove');
        cart = cart.filter((it) => it.productId !== id);
        saveCart();
        renderCart();
      })
    );

    $('#cartSubtotalText').textContent = formatBDT(subtotal);
    $('#cartDeliveryLabel').textContent =
      deliveryZone === 'inside' ? 'Delivery (Inside Dhaka)' : 'Delivery (Outside Dhaka)';
    $('#cartDeliveryText').textContent = formatBDT(deliveryFee);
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
      ...cart.map((item, idx) => {
        const p = store.products.find((pr) => pr.id === item.productId);
        if (!p) return '';
        return `${idx + 1}. ${p.name} (${p.size}, ${p.concentration}) × ${item.qty} = ${formatBDT(
          p.price * item.qty
        )}`;
      }).filter(Boolean),
      '────────────────────────',
      `Subtotal: ${formatBDT(subtotal)}`,
      `Delivery (${zoneLabel}): ${formatBDT(deliveryFee)}`,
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

  function handleWhatsappCheckout() {
    if (cart.length === 0) return;
    const customer = validateCodForm();
    if (!customer) return;

    const summary = buildOrderSummary(customer);
    const waDigits = String(store.settings.whatsappNumber || '').replace(/\D/g, '');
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
    const copied = await copyText(
      summary,
      'Order Summary Ready',
      `Copy this summary and paste it into the "${store.settings.facebookHandle || 'al naqwa'}" Facebook Messenger chat:`
    );
    const fbUrl = sanitizeUrl(store.settings.facebookUrl, false);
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

  /* ---- Scroll Reveal & Navbar Scrolled State ---- */
  function initScrollEffects() {
    const header = $('#siteHeader');
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const reveals = $$('.reveal');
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
        { threshold: 0.12 }
      );
      reveals.forEach((el) => revealObserver.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add('visible'));
    }
  }

  /* ---- Cinematic 1.2s Preloader ---- */
  function initPreloader() {
    const preloader = $('#preloader');
    if (!preloader) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const delay = reduced ? 120 : 1200;
    const hide = () => {
      preloader.classList.add('preloader-hidden');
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

    // PIN keypad clicks
    $$('[data-pin-key]').forEach((btn) => {
      btn.addEventListener('click', () => pressPinDigit(btn.getAttribute('data-pin-key')));
    });
    $$('[data-pin-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const action = btn.getAttribute('data-pin-action');
        if (action === 'clear') pinBuffer = '';
        if (action === 'back') pinBuffer = pinBuffer.slice(0, -1);
        $('#pinErrorText').textContent = '';
        renderPinDots();
      });
    });

    // Keyboard support for PIN modal + Escape close for modals/drawer
    document.addEventListener('keydown', (e) => {
      if (!$('#pinModal').classList.contains('hidden')) {
        if (/^\d$/.test(e.key)) {
          pressPinDigit(e.key);
        } else if (e.key === 'Backspace') {
          pinBuffer = pinBuffer.slice(0, -1);
          renderPinDots();
        } else if (e.key === 'Escape') {
          closeModal('pinModal');
        }
        return;
      }

      if (e.key === 'Escape') {
        if (!$('#copyFallbackModal').classList.contains('hidden')) return closeModal('copyFallbackModal');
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
    ['pinModal', 'productModal', 'settingsModal', 'detailModal', 'copyFallbackModal'].forEach((id) => {
      const el = document.getElementById(id);
      el.addEventListener('click', (e) => {
        if (e.target === el) closeModal(id);
      });
    });

    // Product Form & Image Upload
    $('#productForm').addEventListener('submit', handleSaveProduct);
    $('#prodImageFile').addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        currentProductImage = await compressImageFile(file, { maxDim: 860, quality: 0.78 });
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
          maxDim: 720,
          quality: 0.85,
          preserveTransparency: true,
        });
        store.settings.customLogoDataUrl = dataUrl;
        if (saveStore()) {
          applyBrandSettings();
          renderProducts();
          renderCart();
          showToast('Brand logo updated across the site', 'success');
        }
      } catch (err) {
        showToast(err.message || 'Logo upload failed.', 'error');
      }
      e.target.value = '';
    });

    $('#resetLogoBtn').addEventListener('click', () => {
      store.settings.customLogoDataUrl = null;
      if (saveStore()) {
        applyBrandSettings();
        renderProducts();
        renderCart();
        showToast('Restored default Al Naqwa logo');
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
        'Ready-to-Publish store-data.json',
        'Copy this JSON and save it into store-data.json in your GitHub repository to publish your catalog to all visitors:'
      );
      if (copied) {
        showToast('Ready-to-publish JSON copied! Paste into store-data.json', 'success');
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
    $('#clearCatalogYesBtn').addEventListener('click', () => {
      store.products = [];
      cart = [];
      saveCart();
      saveStore();
      renderProducts();
      renderCart();
      $('#clearCatalogConfirm').classList.add('hidden');
      $('#clearCatalogBtn').classList.remove('hidden');
      showToast('All products cleared');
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
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
