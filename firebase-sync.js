// Al Naqwa Fragrances — Real-Time Storefront Sync & Owner Authentication
// Keeps products, reviews, FAQs, and public store settings instantly live for all visitors.

import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
} from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js';
import {
  getFirestore,
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  deleteDoc,
  onSnapshot,
  query,
  orderBy,
} from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js';

const OWNER_EMAIL = 'rayedgaming1902@gmail.com';

const PUBLIC_SETTING_KEYS = [
  'brandName', 'arabicName', 'motto',
  'heroEyebrow', 'heroHeadline', 'heroSubheadline',
  'collectionLabel', 'collectionTitle', 'collectionSubtitle',
  'craftLabel', 'craftTitle', 'craftSubtitle',
  'craftCard1Value', 'craftCard1Title', 'craftCard1Desc',
  'craftCard2Value', 'craftCard2Title', 'craftCard2Desc',
  'craftCard3Value', 'craftCard3Title', 'craftCard3Desc',
  'benchmarkLabel', 'benchmarkTitle', 'benchmarkDesc',
  'benchmarkMarketLabel', 'benchmarkMarketText', 'benchmarkMarketPercent',
  'localPoint1', 'localPoint2', 'localPoint3',
  'benchmarkBrandLabel', 'benchmarkBrandText', 'benchmarkBrandPercent',
  'naqwaPoint1', 'naqwaPoint2', 'naqwaPoint3',
  'showTrustBar', 'trust1Title', 'trust1Desc', 'trust2Title', 'trust2Desc',
  'trust3Title', 'trust3Desc', 'trust4Title', 'trust4Desc',
  'showReviews', 'reviewsLabel', 'reviewsTitle', 'reviewsSubtitle',
  'showFaq', 'faqLabel', 'faqTitle', 'faqSubtitle',
  'priveLabel', 'priveTitle', 'priveDesc', 'priveButtonText',
  'footerTagline',
  'whatsappNumber', 'facebookHandle', 'facebookUrl', 'instagramHandle', 'instagramUrl',
  'deliveryInsideDhaka', 'deliveryOutsideDhaka',
  'freeShipEnabled', 'freeShipThreshold',
  'showWaFab', 'waFabLabel', 'waFabMessage',
  'showNavbarStudio', 'customLogoDataUrl',
];

const OperationType = {
  CREATE: 'create',
  UPDATE: 'update',
  DELETE: 'delete',
  LIST: 'list',
  GET: 'get',
  WRITE: 'write',
};

let app = null;
let auth = null;
let db = null;
let initPromise = null;
let unsubscribers = [];
let privateUnsub = null;
let publicConfigExists = false;
let existingProductIds = new Set();
let existingReviewIds = new Set();
let existingFaqIds = new Set();
let createdAtByProduct = new Map();
let ownerIdByProduct = new Map();
let createdAtByReview = new Map();
let ownerIdByReview = new Map();
let createdAtByFaq = new Map();
let ownerIdByFaq = new Map();
let configOwnerId = null;
let privateOwnerId = null;

function handleFirestoreError(error, operationType, path) {
  const u = auth?.currentUser;
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    operationType,
    path,
    authInfo: {
      userId: u?.uid || null,
      email: u?.email || null,
      emailVerified: u?.emailVerified || null,
      isAnonymous: u?.isAnonymous || null,
      tenantId: u?.tenantId || null,
      providerInfo: (u?.providerData || []).map((p) => ({
        providerId: p.providerId || null,
        email: p.email || null,
      })),
    },
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

function getStandaloneUrl() {
  const standaloneUrl = new URL(window.location.href);
  if (standaloneUrl.hostname === '127.0.0.1') {
    standaloneUrl.hostname = 'localhost';
  }
  return standaloneUrl;
}

async function ensureInit() {
  if (initPromise) return initPromise;
  initPromise = (async () => {
    const resp = await fetch('./firebase-applet-config.json', { cache: 'no-store' });
    if (!resp.ok) throw new Error('Cloud configuration unavailable.');
    const config = await resp.json();
    app = initializeApp(config);
    auth = getAuth(app);
    db = getFirestore(app, config.firestoreDatabaseId);
    return { app, auth, db, config };
  })();
  return initPromise;
}

function isOwnerUser(user) {
  return Boolean(
    user &&
      user.email &&
      user.email.toLowerCase() === OWNER_EMAIL.toLowerCase() &&
      user.emailVerified === true
  );
}

function getCurrentOwner() {
  if (!auth) return null;
  return isOwnerUser(auth.currentUser) ? auth.currentUser : null;
}

function clampStr(val, maxLen) {
  return String(val ?? '').trim().slice(0, maxLen);
}

function sanitizeImageForCloud(val, maxLen) {
  const raw = String(val ?? '').trim();
  if (!raw) return '';
  if (raw.length > maxLen) {
    throw new Error('Selected photo is too large. Please pick a smaller image or compress it.');
  }
  if (
    /^https:\/\//i.test(raw) ||
    /^http:\/\//i.test(raw) ||
    /^\.\/[a-zA-Z0-9._/-]+$/.test(raw) ||
    /^data:image\/(png|jpe?g|webp|gif);base64,/i.test(raw)
  ) {
    return raw;
  }
  return '';
}

function sanitizeSocialForCloud(val) {
  const raw = String(val ?? '').trim().slice(0, 500);
  if (!raw || raw === '#') return raw;
  if (/^https?:\/\//i.test(raw)) return raw;
  return '';
}

function buildProductPayload(product, ownerUid, existingCreatedAt = null, existingOwnerId = null) {
  const now = new Date().toISOString();
  const safeVariants = Array.isArray(product.variants)
    ? product.variants
        .filter((v) => v && v.size && Number(v.price) > 0)
        .slice(0, 12)
        .map((v) => ({
          size: clampStr(v.size, 40),
          price: Math.max(1, Math.min(1000000, Math.round(Number(v.price)))),
          compareAtPrice:
            v.compareAtPrice && Number(v.compareAtPrice) > 0
              ? Math.min(1000000, Math.round(Number(v.compareAtPrice)))
              : null,
        }))
    : [];

  const category = ['Ultra Extrait Spray', 'Pure Attar', 'Luxury Combo'].includes(product.category)
    ? product.category
    : 'Ultra Extrait Spray';

  return {
    id: clampStr(product.id, 80),
    ownerId: existingOwnerId || ownerUid,
    name: clampStr(product.name, 140),
    category,
    concentration: clampStr(product.concentration || '25%± Extrait', 60),
    size: clampStr(product.size || '30ml', 40),
    price: Math.max(1, Math.min(1000000, Math.round(Number(product.price) || 1))),
    compareAtPrice:
      product.compareAtPrice && Number(product.compareAtPrice) > 0
        ? Math.min(1000000, Math.round(Number(product.compareAtPrice)))
        : null,
    variants: safeVariants,
    moods: clampStr(product.moods || '', 240),
    longevityScore: Math.min(10, Math.max(1, Number(product.longevityScore) || 8)),
    longevityText: clampStr(product.longevityText || '', 60),
    projectionScore: Math.min(10, Math.max(1, Number(product.projectionScore) || 8)),
    projectionText: clampStr(product.projectionText || '', 60),
    topNotes: clampStr(product.topNotes || '', 300),
    heartNotes: clampStr(product.heartNotes || '', 300),
    baseNotes: clampStr(product.baseNotes || '', 300),
    description: clampStr(product.description || '', 1500),
    image: sanitizeImageForCloud(product.image || '', 750000),
    tag: clampStr(product.tag || '', 60),
    createdAt: existingCreatedAt || product.createdAt || now,
    updatedAt: now,
  };
}

function buildReviewPayload(review, ownerUid, existingCreatedAt = null, existingOwnerId = null) {
  const now = new Date().toISOString();
  return {
    id: clampStr(review.id, 80),
    ownerId: existingOwnerId || ownerUid,
    name: clampStr(review.name, 100),
    area: clampStr(review.area || '', 100),
    product: clampStr(review.product || '', 140),
    rating: Math.min(5, Math.max(1, Math.round(Number(review.rating) || 5))),
    text: clampStr(review.text, 1200),
    photo: sanitizeImageForCloud(review.photo || '', 550000),
    createdAt: existingCreatedAt || review.createdAt || now,
    updatedAt: now,
  };
}

function buildFaqPayload(faq, sortOrder, ownerUid, existingCreatedAt = null, existingOwnerId = null) {
  const now = new Date().toISOString();
  return {
    id: clampStr(faq.id, 80),
    ownerId: existingOwnerId || ownerUid,
    question: clampStr(faq.question, 300),
    answer: clampStr(faq.answer, 1500),
    sortOrder: Math.max(0, Math.min(10000, Math.round(Number(sortOrder) || 0))),
    createdAt: existingCreatedAt || faq.createdAt || now,
    updatedAt: now,
  };
}

const PUBLIC_STRING_LIMITS = {
  brandName: 120,
  arabicName: 60,
  motto: 160,
  heroEyebrow: 160,
  heroHeadline: 200,
  heroSubheadline: 600,
  collectionLabel: 100,
  collectionTitle: 160,
  collectionSubtitle: 400,
  craftLabel: 100,
  craftTitle: 160,
  craftSubtitle: 400,
  craftCard1Value: 60,
  craftCard1Title: 140,
  craftCard1Desc: 600,
  craftCard2Value: 60,
  craftCard2Title: 140,
  craftCard2Desc: 600,
  craftCard3Value: 60,
  craftCard3Title: 140,
  craftCard3Desc: 600,
  benchmarkLabel: 100,
  benchmarkTitle: 160,
  benchmarkDesc: 400,
  benchmarkMarketLabel: 120,
  benchmarkMarketText: 80,
  localPoint1: 160,
  localPoint2: 160,
  localPoint3: 160,
  benchmarkBrandLabel: 120,
  benchmarkBrandText: 80,
  naqwaPoint1: 160,
  naqwaPoint2: 160,
  naqwaPoint3: 160,
  trust1Title: 80,
  trust1Desc: 160,
  trust2Title: 80,
  trust2Desc: 160,
  trust3Title: 80,
  trust3Desc: 160,
  trust4Title: 80,
  trust4Desc: 160,
  reviewsLabel: 100,
  reviewsTitle: 160,
  reviewsSubtitle: 400,
  faqLabel: 100,
  faqTitle: 160,
  faqSubtitle: 400,
  priveLabel: 140,
  priveTitle: 200,
  priveDesc: 800,
  priveButtonText: 80,
  footerTagline: 300,
  whatsappNumber: 24,
  facebookHandle: 100,
  instagramHandle: 100,
  waFabLabel: 60,
  waFabMessage: 500,
};

function buildPublicConfigPayload(settings, ownerUid) {
  const out = {
    ownerId: configOwnerId || ownerUid,
    updatedAt: new Date().toISOString(),
  };

  for (const key of PUBLIC_SETTING_KEYS) {
    if (!(key in settings)) continue;
    const val = settings[key];
    if (key === 'customLogoDataUrl') {
      out[key] = val ? sanitizeImageForCloud(val, 550000) : null;
    } else if (key === 'facebookUrl' || key === 'instagramUrl') {
      out[key] = sanitizeSocialForCloud(val);
    } else if (
      key === 'showTrustBar' ||
      key === 'showReviews' ||
      key === 'showFaq' ||
      key === 'freeShipEnabled' ||
      key === 'showWaFab' ||
      key === 'showNavbarStudio'
    ) {
      out[key] = Boolean(val);
    } else if (key === 'benchmarkMarketPercent' || key === 'benchmarkBrandPercent') {
      out[key] = Math.min(100, Math.max(1, Number(val) || 30));
    } else if (key === 'deliveryInsideDhaka' || key === 'deliveryOutsideDhaka') {
      out[key] = Math.min(50000, Math.max(0, Math.round(Number(val) || 0)));
    } else if (key === 'freeShipThreshold') {
      out[key] = Math.min(1000000, Math.max(0, Math.round(Number(val) || 0)));
    } else {
      out[key] = clampStr(val, PUBLIC_STRING_LIMITS[key] || 160);
    }
  }
  return out;
}

window.AlNaqwaCloud = {
  OWNER_EMAIL,
  ready: false,
  getStandaloneUrl: () => getStandaloneUrl().toString(),
  isOwnerSignedIn: () => Boolean(getCurrentOwner()),
  getCurrentUserEmail: () => auth?.currentUser?.email || null,

  async init(callbacks = {}) {
    await ensureInit();
    this.ready = true;

    // Track owner auth state
    onAuthStateChanged(auth, async (user) => {
      if (privateUnsub) {
        privateUnsub();
        privateUnsub = null;
      }

      if (isOwnerUser(user)) {
        // Subscribe to owner-only private settings (webhook config)
        const privRef = doc(db, 'storePrivate', 'owner');
        privateUnsub = onSnapshot(
          privRef,
          (snap) => {
            if (snap.exists()) {
              const data = snap.data();
              privateOwnerId = data.ownerId || user.uid;
              callbacks.onPrivateSettings?.(data);
            }
          },
          (err) => {
            console.warn('Private settings read skipped:', err?.message || err);
          }
        );

        callbacks.onAuthChange?.({ isOwner: true, email: user.email, uid: user.uid });
      } else {
        privateOwnerId = null;
        callbacks.onAuthChange?.({ isOwner: false, email: user?.email || null, uid: user?.uid || null });
      }
    });

    // Attach public real-time storefront listeners (instant auto-updates for ALL visitors)
    unsubscribers.forEach((u) => u());
    unsubscribers = [];

    const cfgRef = doc(db, 'storeConfig', 'public');
    unsubscribers.push(
      onSnapshot(
        cfgRef,
        (snap) => {
          publicConfigExists = snap.exists();
          if (snap.exists()) {
            const data = snap.data();
            configOwnerId = data.ownerId || null;
            callbacks.onPublicSettings?.(data);
          } else {
            callbacks.onPublicSettings?.(null);
          }
        },
        (err) => handleFirestoreError(err, OperationType.GET, 'storeConfig/public')
      )
    );

    const prodQ = query(collection(db, 'products'), orderBy('createdAt', 'desc'));
    unsubscribers.push(
      onSnapshot(
        prodQ,
        (snap) => {
          existingProductIds = new Set();
          createdAtByProduct = new Map();
          ownerIdByProduct = new Map();
          const list = [];
          snap.forEach((d) => {
            const data = d.data();
            existingProductIds.add(d.id);
            if (data.createdAt) createdAtByProduct.set(d.id, data.createdAt);
            if (data.ownerId) ownerIdByProduct.set(d.id, data.ownerId);
            list.push({ ...data, id: d.id });
          });
          callbacks.onProducts?.(list);
        },
        (err) => handleFirestoreError(err, OperationType.LIST, 'products')
      )
    );

    const revQ = query(collection(db, 'reviews'), orderBy('createdAt', 'desc'));
    unsubscribers.push(
      onSnapshot(
        revQ,
        (snap) => {
          existingReviewIds = new Set();
          createdAtByReview = new Map();
          ownerIdByReview = new Map();
          const list = [];
          snap.forEach((d) => {
            const data = d.data();
            existingReviewIds.add(d.id);
            if (data.createdAt) createdAtByReview.set(d.id, data.createdAt);
            if (data.ownerId) ownerIdByReview.set(d.id, data.ownerId);
            list.push({ ...data, id: d.id });
          });
          callbacks.onReviews?.(list);
        },
        (err) => handleFirestoreError(err, OperationType.LIST, 'reviews')
      )
    );

    const faqQ = query(collection(db, 'faqs'), orderBy('sortOrder', 'asc'));
    unsubscribers.push(
      onSnapshot(
        faqQ,
        (snap) => {
          existingFaqIds = new Set();
          createdAtByFaq = new Map();
          ownerIdByFaq = new Map();
          const list = [];
          snap.forEach((d) => {
            const data = d.data();
            existingFaqIds.add(d.id);
            if (data.createdAt) createdAtByFaq.set(d.id, data.createdAt);
            if (data.ownerId) ownerIdByFaq.set(d.id, data.ownerId);
            list.push({ ...data, id: d.id });
          });
          callbacks.onFaqs?.(list);
        },
        (err) => handleFirestoreError(err, OperationType.LIST, 'faqs')
      )
    );
  },

  async signInOwner() {
    await ensureInit();
    // Normalize 127.0.0.1 -> localhost before popup sign-in
    const standaloneUrl = getStandaloneUrl();
    if (window.location.hostname === '127.0.0.1') {
      window.location.replace(standaloneUrl.toString());
      return { ok: false, redirecting: true };
    }

    try {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      const res = await signInWithPopup(auth, provider);
      if (!isOwnerUser(res.user)) {
        const email = res.user?.email || 'this account';
        await signOut(auth);
        return {
          ok: false,
          wrongAccount: true,
          message: `Signed in as ${email}. Please sign in with the store owner Gmail (${OWNER_EMAIL}).`,
        };
      }
      return { ok: true, email: res.user.email, uid: res.user.uid };
    } catch (err) {
      const code = err?.code || '';
      const needsBrowser =
        window.self !== window.top ||
        [
          'auth/popup-blocked',
          'auth/popup-closed-by-user',
          'auth/cancelled-popup-request',
          'auth/unauthorized-domain',
        ].includes(code);
      return {
        ok: false,
        code,
        needsBrowser,
        fallbackUrl: standaloneUrl.toString(),
        message:
          code === 'auth/popup-blocked'
            ? 'Popup blocked by browser. Open in your main browser to sign in.'
            : code === 'auth/unauthorized-domain'
            ? 'This domain is not yet authorized for sign-in. Wait a minute and reload.'
            : code === 'auth/popup-closed-by-user'
            ? 'Sign-in window closed before completing.'
            : err?.message || 'Unable to sign in right now.',
      };
    }
  },

  async signOutOwner() {
    await ensureInit();
    await signOut(auth);
  },

  async requireOwner() {
    await ensureInit();
    const current = getCurrentOwner();
    if (current) return current;
    const res = await this.signInOwner();
    if (!res.ok) {
      const err = new Error(res.message || 'Owner sign-in required.');
      err.authResult = res;
      throw err;
    }
    return getCurrentOwner();
  },

  async seedIfNeeded(localStore) {
    const owner = getCurrentOwner();
    if (!owner) return { seededConfig: false, seededProducts: 0, seededFaqs: 0 };
    let seededConfig = false;
    let seededProducts = 0;
    let seededFaqs = 0;

    const [cfgSnap, faqSnap, prodSnap, revSnap] = await Promise.all([
      getDoc(doc(db, 'storeConfig', 'public')),
      getDocs(collection(db, 'faqs')),
      getDocs(collection(db, 'products')),
      getDocs(collection(db, 'reviews')),
    ]);

    if (!cfgSnap.exists()) {
      await this.savePublicSettings(localStore.settings || {});
      seededConfig = true;
    } else {
      configOwnerId = cfgSnap.data().ownerId || configOwnerId;
      publicConfigExists = true;
    }

    if (faqSnap.empty && Array.isArray(localStore.faqs) && localStore.faqs.length > 0) {
      for (let i = 0; i < localStore.faqs.length; i++) {
        await this.saveFaq(localStore.faqs[i], i);
        seededFaqs++;
      }
    }

    // Migrate any products the owner previously saved in localStorage on this device
    if (prodSnap.empty && Array.isArray(localStore.products) && localStore.products.length > 0) {
      for (const p of localStore.products) {
        await this.saveProduct(p);
        seededProducts++;
      }
    }

    // Migrate any reviews previously saved in localStorage on this device
    if (revSnap.empty && Array.isArray(localStore.reviews) && localStore.reviews.length > 0) {
      for (const r of localStore.reviews) {
        await this.saveReview(r);
      }
    }

    return { seededConfig, seededProducts, seededFaqs };
  },

  async savePublicSettings(settings) {
    const owner = await this.requireOwner();
    const payload = buildPublicConfigPayload(settings, owner.uid);
    try {
      await setDoc(doc(db, 'storeConfig', 'public'), payload);
      configOwnerId = payload.ownerId;
      publicConfigExists = true;
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'storeConfig/public');
    }
  },

  async savePrivateSettings(privateSettings) {
    const owner = await this.requireOwner();
    const payload = {
      ownerId: privateOwnerId || owner.uid,
      updatedAt: new Date().toISOString(),
      webhookEnabled: Boolean(privateSettings.webhookEnabled),
      webhookUrl: sanitizeSocialForCloud(privateSettings.webhookUrl || ''),
    };
    try {
      await setDoc(doc(db, 'storePrivate', 'owner'), payload);
      privateOwnerId = payload.ownerId;
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'storePrivate/owner');
    }
  },

  async saveProduct(product) {
    const owner = await this.requireOwner();
    const isUpdate = existingProductIds.has(product.id);
    const payload = buildProductPayload(
      product,
      owner.uid,
      isUpdate ? createdAtByProduct.get(product.id) : null,
      isUpdate ? ownerIdByProduct.get(product.id) : null
    );
    const path = `products/${payload.id}`;
    try {
      await setDoc(doc(db, 'products', payload.id), payload);
      existingProductIds.add(payload.id);
      createdAtByProduct.set(payload.id, payload.createdAt);
      ownerIdByProduct.set(payload.id, payload.ownerId);
    } catch (err) {
      handleFirestoreError(err, isUpdate ? OperationType.UPDATE : OperationType.CREATE, path);
    }
  },

  async deleteProduct(productId) {
    await this.requireOwner();
    const path = `products/${productId}`;
    try {
      await deleteDoc(doc(db, 'products', productId));
      existingProductIds.delete(productId);
      createdAtByProduct.delete(productId);
      ownerIdByProduct.delete(productId);
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    }
  },

  async saveReview(review) {
    const owner = await this.requireOwner();
    const isUpdate = existingReviewIds.has(review.id);
    const payload = buildReviewPayload(
      review,
      owner.uid,
      isUpdate ? createdAtByReview.get(review.id) : null,
      isUpdate ? ownerIdByReview.get(review.id) : null
    );
    const path = `reviews/${payload.id}`;
    try {
      await setDoc(doc(db, 'reviews', payload.id), payload);
      existingReviewIds.add(payload.id);
      createdAtByReview.set(payload.id, payload.createdAt);
      ownerIdByReview.set(payload.id, payload.ownerId);
    } catch (err) {
      handleFirestoreError(err, isUpdate ? OperationType.UPDATE : OperationType.CREATE, path);
    }
  },

  async deleteReview(reviewId) {
    await this.requireOwner();
    const path = `reviews/${reviewId}`;
    try {
      await deleteDoc(doc(db, 'reviews', reviewId));
      existingReviewIds.delete(reviewId);
      createdAtByReview.delete(reviewId);
      ownerIdByReview.delete(reviewId);
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    }
  },

  async saveFaq(faq, sortOrder = 0) {
    const owner = await this.requireOwner();
    const isUpdate = existingFaqIds.has(faq.id);
    const payload = buildFaqPayload(
      faq,
      sortOrder,
      owner.uid,
      isUpdate ? createdAtByFaq.get(faq.id) : null,
      isUpdate ? ownerIdByFaq.get(faq.id) : null
    );
    const path = `faqs/${payload.id}`;
    try {
      await setDoc(doc(db, 'faqs', payload.id), payload);
      existingFaqIds.add(payload.id);
      createdAtByFaq.set(payload.id, payload.createdAt);
      ownerIdByFaq.set(payload.id, payload.ownerId);
    } catch (err) {
      handleFirestoreError(err, isUpdate ? OperationType.UPDATE : OperationType.CREATE, path);
    }
  },

  async deleteFaq(faqId) {
    await this.requireOwner();
    const path = `faqs/${faqId}`;
    try {
      await deleteDoc(doc(db, 'faqs', faqId));
      existingFaqIds.delete(faqId);
      createdAtByFaq.delete(faqId);
      ownerIdByFaq.delete(faqId);
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    }
  },

  async importFullStore(newStore) {
    const owner = await this.requireOwner();
    await this.savePublicSettings(newStore.settings || {});
    if (newStore.settings && ('webhookUrl' in newStore.settings || 'webhookEnabled' in newStore.settings)) {
      await this.savePrivateSettings({
        webhookEnabled: Boolean(newStore.settings.webhookEnabled),
        webhookUrl: newStore.settings.webhookUrl || '',
      });
    }
    if (Array.isArray(newStore.products)) {
      for (const p of newStore.products) {
        await this.saveProduct({ ...p, id: p.id || `alq-${Date.now()}-${Math.random().toString(36).slice(2, 6)}` });
      }
    }
    if (Array.isArray(newStore.reviews)) {
      for (const r of newStore.reviews) {
        await this.saveReview({ ...r, id: r.id || `rev-${Date.now()}-${Math.random().toString(36).slice(2, 6)}` });
      }
    }
    if (Array.isArray(newStore.faqs)) {
      for (let i = 0; i < newStore.faqs.length; i++) {
        const f = newStore.faqs[i];
        await this.saveFaq({ ...f, id: f.id || `faq-${i + 1}` }, i);
      }
    }
    return owner.uid;
  },

  async clearAllProducts() {
    await this.requireOwner();
    const snap = await getDocs(collection(db, 'products'));
    const tasks = [];
    snap.forEach((d) => tasks.push(deleteDoc(doc(db, 'products', d.id))));
    await Promise.all(tasks);
    existingProductIds.clear();
    createdAtByProduct.clear();
    ownerIdByProduct.clear();
  },
};
