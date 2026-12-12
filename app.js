// ==================== DATA & ISOMETRIC ICONS ====================
const CATEGORIES = [
  {
    id: 'all',
    label: 'All',
    svg: `
      <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
        <path d="M16 4L27 10.2V21.8L16 28L5 21.8V10.2L16 4Z" fill="#F2F2F7" stroke="#111113" stroke-width="1.4" stroke-linejoin="round"/>
        <path d="M16 4L27 10.2L16 16.4L5 10.2L16 4Z" fill="#FFFFFF"/>
        <path d="M16 16.4V28L27 21.8V10.2L16 16.4Z" fill="#E2E4EC"/>
        <path d="M16 4L27 10.2V21.8L16 28L5 21.8V10.2L16 4Z" stroke="#111113" stroke-width="1.4" stroke-linejoin="round"/>
        <path d="M16 16.4V28M16 16.4L5 10.2M16 16.4L27 10.2" stroke="#111113" stroke-width="1.2"/>
        <circle cx="16" cy="10.2" r="2.2" fill="#E84A3A"/>
      </svg>`
  },
  {
    id: 'reclub',
    label: 'Reclub',
    svg: `
      <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
        <path d="M19.5 6.5C22.8 6.5 25.5 9.2 25.5 12.6C25.5 16.3 22.3 19.4 18.6 19.4C15.1 19.4 12.8 16.8 12.8 13.4C12.8 9.6 15.8 6.5 19.5 6.5Z" fill="#D9F99D" stroke="#111113" stroke-width="1.4" stroke-linejoin="round"/>
        <path d="M14.2 17.8L8.4 23.6L10.3 25.5L16.1 19.7" fill="#1C1C1E" stroke="#111113" stroke-width="1.3" stroke-linejoin="round"/>
        <circle cx="17.2" cy="11.2" r="0.9" fill="#111113"/>
        <circle cx="20.4" cy="10.4" r="0.9" fill="#111113"/>
        <circle cx="18.6" cy="13.8" r="0.9" fill="#111113"/>
        <circle cx="21.6" cy="13.2" r="0.9" fill="#111113"/>
        <circle cx="23.5" cy="22.5" r="2.8" fill="#FACC15" stroke="#111113" stroke-width="1.2"/>
      </svg>`
  },
  {
    id: 'carwash',
    label: 'Carwash',
    svg: `
      <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
        <path d="M6 17.5L11.5 13.5L21.5 13.5L26 17.5V22L16 26L6 22V17.5Z" fill="#BAE6FD" stroke="#111113" stroke-width="1.3" stroke-linejoin="round"/>
        <path d="M9.5 14L12.5 9.8H20.5L23.5 14" fill="#E0F2FE" stroke="#111113" stroke-width="1.3" stroke-linejoin="round"/>
        <circle cx="11" cy="22" r="2" fill="#111113"/>
        <circle cx="21.5" cy="22" r="2" fill="#111113"/>
        <circle cx="10" cy="7.5" r="1.8" fill="#FFFFFF" stroke="#0284C7" stroke-width="1.1"/>
        <circle cx="15" cy="6" r="2.2" fill="#FFFFFF" stroke="#0284C7" stroke-width="1.1"/>
        <circle cx="20.5" cy="7.5" r="1.5" fill="#FFFFFF" stroke="#0284C7" stroke-width="1.1"/>
      </svg>`
  },
  {
    id: 'coffee',
    label: 'Coffee',
    svg: `
      <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
        <ellipse cx="16" cy="23.5" rx="10" ry="4.2" fill="#E5E5EA" stroke="#111113" stroke-width="1.3"/>
        <path d="M9.5 12.5H21.5V19.5C21.5 22 18.8 23.5 15.5 23.5C12.2 23.5 9.5 22 9.5 19.5V12.5Z" fill="#FFFFFF" stroke="#111113" stroke-width="1.4" stroke-linejoin="round"/>
        <ellipse cx="15.5" cy="12.5" rx="6" ry="2.5" fill="#7A4B2A" stroke="#111113" stroke-width="1.3"/>
        <path d="M21.5 14C23.5 14 24.5 15.2 24.5 16.8C24.5 18.4 23.3 19.5 21.5 19.5" stroke="#111113" stroke-width="1.4" stroke-linecap="round"/>
        <path d="M13 8C13 6.8 14 6.5 14 5.5M17 8C17 6.8 18 6.5 18 5.5" stroke="#8E8E93" stroke-width="1.3" stroke-linecap="round"/>
      </svg>`
  },
  {
    id: 'dining',
    label: 'Dining',
    svg: `
      <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
        <path d="M6 17L16 11.5L26 17V22L16 27.5L6 22V17Z" fill="#F7D186" stroke="#111113" stroke-width="1.3" stroke-linejoin="round"/>
        <path d="M16 11.5L26 17L16 22.5L6 17L16 11.5Z" fill="#FBE6B2" stroke="#111113" stroke-width="1.3" stroke-linejoin="round"/>
        <path d="M8 14.5C8 10.5 11.6 7.5 16 7.5C20.4 7.5 24 10.5 24 14.5" fill="#E84A3A" stroke="#111113" stroke-width="1.3"/>
        <path d="M7 16.5L16 21L25 16.5" stroke="#1FA958" stroke-width="2" stroke-linecap="round"/>
      </svg>`
  },
  {
    id: 'bakery',
    label: 'Bakery',
    svg: `
      <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
        <path d="M6 15L16 9.5L26 15V22.5L16 28L6 22.5V15Z" fill="#F5CFA0" stroke="#111113" stroke-width="1.3" stroke-linejoin="round"/>
        <path d="M16 9.5L26 15L16 20.5L6 15L16 9.5Z" fill="#FCE5C5" stroke="#111113" stroke-width="1.3" stroke-linejoin="round"/>
        <path d="M16 20.5V28" stroke="#111113" stroke-width="1.3"/>
        <path d="M11 12.5C12.5 10.2 19.5 10.2 21 12.5" stroke="#B67638" stroke-width="1.6" stroke-linecap="round"/>
        <circle cx="16" cy="14.5" r="1.5" fill="#E84A3A"/>
      </svg>`
  },
  {
    id: 'wellness',
    label: 'Wellness',
    svg: `
      <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
        <path d="M11 11L16 8.5L21 11V22.5L16 25L11 22.5V11Z" fill="#CBEAD6" stroke="#111113" stroke-width="1.3" stroke-linejoin="round"/>
        <path d="M16 8.5L21 11L16 13.5L11 11L16 8.5Z" fill="#E8F7ED" stroke="#111113" stroke-width="1.3"/>
        <path d="M16 13.5V25" stroke="#111113" stroke-width="1.2"/>
        <rect x="14" y="5.5" width="4" height="3.5" rx="1" fill="#1FA958" stroke="#111113" stroke-width="1.2"/>
      </svg>`
  },
  {
    id: 'retail',
    label: 'Retail',
    svg: `
      <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
        <path d="M8 11.5L16 8L24 11.5L25 23.5L16 27.5L7 23.5L8 11.5Z" fill="#DCE8FF" stroke="#111113" stroke-width="1.3" stroke-linejoin="round"/>
        <path d="M16 15V27.5" stroke="#111113" stroke-width="1.2"/>
        <path d="M8 11.5L16 15L24 11.5" stroke="#111113" stroke-width="1.2"/>
        <path d="M12.5 10C12.5 7.2 19.5 7.2 19.5 10" stroke="#0071E3" stroke-width="1.6" stroke-linecap="round"/>
      </svg>`
  }
];

const VOUCHERS = [
  {
    id: 'v1',
    merchant: 'Sore Espresso',
    initials: 'SE',
    avatarColor: '#1C1C1E',
    category: 'coffee',
    offer: 'Buy 1 Get 1',
    offerSub: 'Iced Oat Latte',
    title: 'Morning ritual deal for dine-in & takeaway',
    tag: 'HOT DEAL',
    distanceKm: 0.4,
    dateRange: '12–18 Dec',
    dateGroup: 'week',
    height: 'tall',
    bg: 'linear-gradient(155deg, #F6EFE6 0%, #EADBC8 100%)',
    textColor: '#1C1C1E',
    darkTag: false,
    description: 'Enjoy a complimentary Iced Oat Latte with every signature espresso purchase before 12:00 PM at Sore Espresso Senopati.'
  },
  {
    id: 'v2',
    merchant: 'Burgerz Town',
    initials: 'BZ',
    avatarColor: '#E84A3A',
    category: 'dining',
    offer: '30% OFF',
    offerSub: 'Smash Combo',
    title: 'Double cheese smash + truffle fries',
    tag: 'MEMBER',
    distanceKm: 0.8,
    dateRange: 'Until 15 Dec',
    dateGroup: 'ending',
    height: 'medium',
    bg: 'linear-gradient(155deg, #E84A3A 0%, #C73527 100%)',
    textColor: '#FFFFFF',
    darkTag: true,
    description: 'Flash your Merchie QR at the counter to unlock 30% off any Smash Combo. Valid all day.'
  },
  {
    id: 'v3',
    merchant: 'Matcha Bar',
    initials: 'MB',
    avatarColor: '#1FA958',
    category: 'wellness',
    offer: 'Rp 25.000',
    offerSub: 'Instant Cashback',
    title: 'Ceremonial Uji Matcha & hojicha series',
    tag: 'NEW',
    distanceKm: 1.2,
    dateRange: '12–24 Dec',
    dateGroup: 'month',
    height: 'compact',
    bg: 'linear-gradient(155deg, #E4F5EA 0%, #C7EAD4 100%)',
    textColor: '#103B22',
    darkTag: false,
    description: 'Minimum spend Rp 75.000 to receive Rp 25.000 instant voucher discount at Matcha Bar SCBD.'
  },
  {
    id: 'v4',
    merchant: 'Maison Croissant',
    initials: 'MC',
    avatarColor: '#B86B28',
    category: 'bakery',
    offer: 'Free Pastry',
    offerSub: 'With Any Coffee',
    title: 'Freshly baked almond croissant every afternoon',
    tag: 'ENDING SOON',
    distanceKm: 0.6,
    dateRange: 'Until 14 Dec',
    dateGroup: 'ending',
    height: 'tall',
    bg: 'linear-gradient(155deg, #1E1E22 0%, #34343B 100%)',
    textColor: '#FFFFFF',
    darkTag: true,
    description: 'Get one complimentary Butter or Almond Croissant with any barista drink between 2 PM – 6 PM.'
  },
  {
    id: 'v5',
    merchant: 'Kitsune Studio',
    initials: 'KS',
    avatarColor: '#0071E3',
    category: 'retail',
    offer: '20% OFF',
    offerSub: 'Lifestyle Goods',
    title: 'Minimalist tote, tumbler & desk essentials',
    tag: 'CURATED',
    distanceKm: 1.7,
    dateRange: '12–18 Dec',
    dateGroup: 'week',
    height: 'medium',
    bg: 'linear-gradient(155deg, #EAF1FF 0%, #D4E3FF 100%)',
    textColor: '#0D2B5E',
    darkTag: false,
    description: 'Exclusive Merchie Gold perk for all in-store accessories and seasonal drops.'
  },
  {
    id: 'v6',
    merchant: 'Ramen Ya!',
    initials: 'RY',
    avatarColor: '#D95D39',
    category: 'dining',
    offer: '2x Stamps',
    offerSub: 'Weekend Boost',
    title: 'Earn double loyalty stamps on signature tori paitan',
    tag: 'BOOST',
    distanceKm: 1.9,
    dateRange: '12–18 Dec',
    dateGroup: 'week',
    height: 'compact',
    bg: 'linear-gradient(155deg, #FFF2E6 0%, #FFE0C2 100%)',
    textColor: '#5C240A',
    darkTag: false,
    description: 'Scan your Merchie Pass after dining to earn 2x stamps toward your free bowl.'
  },
  {
    id: 'v7',
    merchant: 'Glow Lab Spa',
    initials: 'GL',
    avatarColor: '#6E56CF',
    category: 'wellness',
    offer: '40% OFF',
    offerSub: 'Express Facial',
    title: '45-min hydration therapy for first-time visitors',
    tag: 'VIP',
    distanceKm: 2.8,
    dateRange: '12–30 Dec',
    dateGroup: 'month',
    height: 'tall',
    bg: 'linear-gradient(155deg, #EFEAFF 0%, #DFD4FF 100%)',
    textColor: '#2E1E6B',
    darkTag: false,
    description: 'Book your slot via merchant counter and show this Merchie voucher for 40% off.'
  },
  {
    id: 'v8',
    merchant: 'Kopi Tuku',
    initials: 'KT',
    avatarColor: '#4A3428',
    category: 'coffee',
    offer: 'Rp 10.000',
    offerSub: 'Off Tetangga',
    title: 'Classic Es Kopi Susu Tetangga',
    tag: 'DAILY',
    distanceKm: 0.3,
    dateRange: '12–18 Dec',
    dateGroup: 'week',
    height: 'medium',
    bg: 'linear-gradient(155deg, #F3F4F6 0%, #E5E7EB 100%)',
    textColor: '#111113',
    darkTag: false,
    description: 'Valid for 1x daily redemption at Kopi Tuku Cipete & Senopati.'
  },
  {
    id: 'v9',
    merchant: 'Reclub Padel Club',
    initials: 'RP',
    avatarColor: '#0A66C2',
    category: 'reclub',
    offer: 'Free 1 Hour',
    offerSub: 'Court Session',
    title: 'Book 2 hours off-peak court & get 1 hour free',
    tag: 'PADEL',
    distanceKm: 1.1,
    dateRange: '12–20 Dec',
    dateGroup: 'week',
    height: 'tall',
    bg: 'linear-gradient(155deg, #0A66C2 0%, #074487 100%)',
    textColor: '#FFFFFF',
    darkTag: true,
    description: 'Valid for morning & afternoon off-peak padel courts (07:00 – 15:00) at Reclub Kemang.'
  },
  {
    id: 'v10',
    merchant: 'Padel House SCBD',
    initials: 'PH',
    avatarColor: '#4D7C0F',
    category: 'reclub',
    offer: '25% OFF',
    offerSub: 'Racket & Balls',
    title: 'Pro carbon racket rental + fresh ball tube',
    tag: 'RECLUB',
    distanceKm: 1.4,
    dateRange: 'Until 16 Dec',
    dateGroup: 'ending',
    height: 'compact',
    bg: 'linear-gradient(155deg, #ECFCCB 0%, #D9F99D 100%)',
    textColor: '#1A2E05',
    darkTag: false,
    description: 'Show your Merchie Pass at the pro shop counter before your match.'
  },
  {
    id: 'v11',
    merchant: 'HydroGloss Wash',
    initials: 'HG',
    avatarColor: '#0284C7',
    category: 'carwash',
    offer: 'Free Wax',
    offerSub: 'Hydrophobic Coat',
    title: 'Complimentary carnauba wax on every full wash',
    tag: 'CARWASH',
    distanceKm: 0.7,
    dateRange: '12–18 Dec',
    dateGroup: 'week',
    height: 'medium',
    bg: 'linear-gradient(155deg, #E0F2FE 0%, #BAE6FD 100%)',
    textColor: '#0C4A6E',
    darkTag: false,
    description: 'Includes snow foam wash, underbody rinse, vacuum, and hydrophobic wax finish.'
  },
  {
    id: 'v12',
    merchant: 'Sparkle Auto Spa',
    initials: 'SA',
    avatarColor: '#0369A1',
    category: 'carwash',
    offer: 'Rp 30.000',
    offerSub: 'Interior Detail',
    title: 'Deep steam sanitize + leather conditioning',
    tag: 'WEEKEND',
    distanceKm: 1.5,
    dateRange: '12–28 Dec',
    dateGroup: 'month',
    height: 'tall',
    bg: 'linear-gradient(155deg, #0EA5E9 0%, #0369A1 100%)',
    textColor: '#FFFFFF',
    darkTag: true,
    description: 'Valid for all sedan & SUV classes. Redeemable via Merchie QR at Sparkle Auto Spa.'
  }
];

const STAMP_CARDS = [
  {
    id: 'sc1',
    merchant: 'BURGERZ',
    subtitle: 'BEST IN TOWN',
    code: '020',
    icon: '🍔',
    stamps: 5,
    total: 8,
    gradient: 'linear-gradient(155deg, #E84A3A 0%, #C62E20 100%)',
    reward: 'Free Double Smash Burger'
  },
  {
    id: 'sc2',
    merchant: 'SORE ESPRESSO',
    subtitle: 'SPECIALTY COFFEE',
    code: '104',
    icon: '☕',
    stamps: 7,
    total: 10,
    gradient: 'linear-gradient(155deg, #1E1E22 0%, #34343A 100%)',
    reward: 'Free Any Artisan Drink'
  },
  {
    id: 'sc3',
    merchant: 'MATCHA BAR',
    subtitle: 'CEREMONIAL TEA',
    code: '088',
    icon: '🍵',
    stamps: 4,
    total: 8,
    gradient: 'linear-gradient(155deg, #1FA958 0%, #158042 100%)',
    reward: 'Free Uji Matcha Latte'
  },
  {
    id: 'sc4',
    merchant: 'MAISON CROISSANT',
    subtitle: 'ARTISAN BAKERY',
    code: '015',
    icon: '🥐',
    stamps: 8,
    total: 8,
    gradient: 'linear-gradient(155deg, #C77D32 0%, #9E5C1B 100%)',
    reward: 'Reward Ready to Redeem!'
  },
  {
    id: 'sc5',
    merchant: 'RECLUB PADEL',
    subtitle: 'COURT & CLUB',
    code: '209',
    icon: '🎾',
    stamps: 4,
    total: 8,
    gradient: 'linear-gradient(155deg, #0A66C2 0%, #074487 100%)',
    reward: 'Free 1-Hour Court Session'
  },
  {
    id: 'sc6',
    merchant: 'HYDROGLOSS',
    subtitle: 'PREMIUM CARWASH',
    code: '064',
    icon: '🫧',
    stamps: 6,
    total: 8,
    gradient: 'linear-gradient(155deg, #0EA5E9 0%, #0369A1 100%)',
    reward: 'Free Full Ceramic Wash'
  }
];

// ==================== STATE ====================
const state = {
  activeTab: 'merchant',
  selectedCategory: 'all',
  distanceIndex: 0, // 0: < 2 km, 1: < 5 km, 2: < 1 km, 3: All
  dateIndex: 0,     // 0: All Dates, 1: 12-18 Dec, 2: Ending Soon
  savedIds: new Set(['v1']),
  stampCards: STAMP_CARDS.map((c) => ({ ...c }))
};

const DISTANCE_OPTIONS = [
  { label: '< 2 km', maxKm: 2, active: true },
  { label: '< 5 km', maxKm: 5, active: true },
  { label: '< 1 km', maxKm: 1, active: true },
  { label: 'All distance', maxKm: 999, active: false }
];

const DATE_OPTIONS = [
  { label: '12–18 Dec', group: 'all', active: false },
  { label: 'This Week', group: 'week', active: true },
  { label: 'Ending Soon', group: 'ending', active: true }
];

// ==================== DOM ELEMENTS ====================
const categoryCarousel = document.getElementById('categoryCarousel');
const masonryGrid = document.getElementById('masonryGrid');
const promoCountEl = document.getElementById('promoCount');
const distanceFilterBtn = document.getElementById('distanceFilterBtn');
const distanceLabel = document.getElementById('distanceLabel');
const dateFilterBtn = document.getElementById('dateFilterBtn');
const dateLabel = document.getElementById('dateLabel');
const stampCardsStack = document.getElementById('stampCardsStack');
const stampNavBadge = document.getElementById('stampNavBadge');
const sheetBackdrop = document.getElementById('voucherSheetBackdrop');
const sheetContent = document.getElementById('sheetContent');
const toastEl = document.getElementById('toast');

// ==================== RENDERERS ====================
function renderCategories() {
  categoryCarousel.innerHTML = CATEGORIES.map((cat) => `
    <button
      class="cat-item ${state.selectedCategory === cat.id ? 'active' : ''}"
      data-cat="${cat.id}"
      role="tab"
      aria-selected="${state.selectedCategory === cat.id}"
      type="button"
    >
      <div class="cat-iso-wrap">${cat.svg}</div>
      <span class="cat-label">${cat.label}</span>
    </button>
  `).join('');

  categoryCarousel.querySelectorAll('.cat-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.selectedCategory = btn.dataset.cat;
      renderCategories();
      renderMasonry();
    });
  });
}

function getFilteredVouchers() {
  const distOpt = DISTANCE_OPTIONS[state.distanceIndex];
  const dateOpt = DATE_OPTIONS[state.dateIndex];

  return VOUCHERS.filter((v) => {
    const matchCat = state.selectedCategory === 'all' || v.category === state.selectedCategory;
    const matchDist = v.distanceKm <= distOpt.maxKm;
    const matchDate = dateOpt.group === 'all' || v.dateGroup === dateOpt.group;
    return matchCat && matchDist && matchDate;
  });
}

function createVoucherCardHTML(v, index) {
  const isSaved = state.savedIds.has(v.id);
  return `
    <button class="voucher-card" data-id="${v.id}" style="animation-delay: ${index * 40}ms" type="button">
      <div class="voucher-visual ${v.height}" style="background: ${v.bg}; color: ${v.textColor};">
        <div class="voucher-badge-row">
          <span class="voucher-tag ${v.darkTag ? 'dark' : ''}">${v.tag}</span>
          <span class="voucher-save-dot" aria-hidden="true">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="${isSaved ? '#E84A3A' : 'none'}" stroke="${isSaved ? '#E84A3A' : 'currentColor'}" stroke-width="2.2">
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
            </svg>
          </span>
        </div>
        <div class="voucher-hero-offer">
          <div class="voucher-offer-value">${v.offer}</div>
          <div class="voucher-offer-sub">${v.offerSub}</div>
        </div>
      </div>
      <div class="voucher-body">
        <div class="voucher-merchant-row">
          <span class="merchant-avatar" style="background: ${v.avatarColor};">${v.initials}</span>
          <span class="merchant-name">${v.merchant}</span>
        </div>
        <p class="voucher-title">${v.title}</p>
        <div class="voucher-meta">
          <span class="meta-chip">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3">
              <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10Z"/>
              <circle cx="12" cy="11" r="2"/>
            </svg>
            ${v.distanceKm.toFixed(1)} km
          </span>
          <span class="meta-chip">${v.dateRange}</span>
        </div>
      </div>
    </button>
  `;
}

function renderMasonry() {
  const items = getFilteredVouchers();
  promoCountEl.textContent = `${items.length} ${items.length === 1 ? 'promo' : 'promos'}`;

  if (items.length === 0) {
    masonryGrid.innerHTML = `<div class="empty-state">No promos match this filter yet. Try expanding your distance or date.</div>`;
    return;
  }

  // Distribute into 2 balanced Pinterest columns based on card visual weight
  const col1 = [];
  const col2 = [];
  let h1 = 0;
  let h2 = 0;
  const weight = { tall: 3, medium: 2, compact: 1.4 };

  items.forEach((item, idx) => {
    const html = createVoucherCardHTML(item, idx);
    if (h1 <= h2) {
      col1.push(html);
      h1 += weight[item.height];
    } else {
      col2.push(html);
      h2 += weight[item.height];
    }
  });

  masonryGrid.innerHTML = `
    <div class="masonry-col">${col1.join('')}</div>
    <div class="masonry-col">${col2.join('')}</div>
  `;

  masonryGrid.querySelectorAll('.voucher-card').forEach((card) => {
    card.addEventListener('click', () => {
      const voucher = VOUCHERS.find((v) => v.id === card.dataset.id);
      if (voucher) openVoucherSheet(voucher);
    });
  });
}

function renderStampCards() {
  stampNavBadge.textContent = state.stampCards.length;

  stampCardsStack.innerHTML = state.stampCards.map((card) => {
    const remaining = Math.max(0, card.total - card.stamps);
    const isComplete = remaining === 0;
    const slots = Array.from({ length: card.total }, (_, i) => {
      const filled = i < card.stamps;
      return `<div class="stamp-slot ${filled ? 'filled' : ''}">${filled ? card.icon : ''}</div>`;
    }).join('');

    return `
      <article class="stamp-card" style="background: ${card.gradient};">
        <div class="stamp-card-header">
          <div class="stamp-brand">
            <div class="stamp-logo-badge">${card.icon}</div>
            <div>
              <div class="stamp-merchant-title">${card.merchant}</div>
              <div class="stamp-merchant-sub">${card.subtitle}</div>
            </div>
          </div>
          <span class="stamp-card-code">${card.code}</span>
        </div>

        <div class="stamp-grid" style="grid-template-columns: repeat(${card.total <= 8 ? 4 : 5}, 1fr);">
          ${slots}
        </div>

        <div class="stamp-card-footer">
          <span>${isComplete ? card.reward : `Remaining: ${remaining}  •  Stamps: ${String(card.stamps).padStart(2, '0')}`}</span>
          <button class="stamp-action-pill" data-card-id="${card.id}" type="button">
            ${isComplete ? 'Redeem' : 'Show QR'}
          </button>
        </div>
      </article>
    `;
  }).join('');

  stampCardsStack.querySelectorAll('.stamp-action-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = state.stampCards.find((c) => c.id === btn.dataset.cardId);
      if (!card) return;
      if (card.stamps >= card.total) {
        card.stamps = 0;
        renderStampCards();
        showToast(`Redeemed ${card.reward} at ${card.merchant}!`);
      } else {
        switchTab('qr');
        showToast(`Ready to stamp at ${card.merchant}`);
      }
    });
  });
}

function renderQRPattern() {
  // Crisp deterministic 15x15 QR-like SVG matrix
  const size = 15;
  const cells = [];
  const isFinder = (r, c) =>
    (r < 5 && c < 5) || (r < 5 && c >= size - 5) || (r >= size - 5 && c < 5);

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (isFinder(r, c)) {
        const localR = r >= size - 5 ? r - (size - 5) : r;
        const localC = c >= size - 5 ? c - (size - 5) : c;
        const border = localR === 0 || localR === 4 || localC === 0 || localC === 4;
        const center = localR === 2 && localC === 2;
        if (border || center) {
          cells.push(`<rect x="${c}" y="${r}" width="0.92" height="0.92" rx="0.18" fill="#111113"/>`);
        }
      } else {
        const hash = (r * 31 + c * 17 + 7) % 5;
        if (hash === 0 || hash === 2) {
          cells.push(`<rect x="${c}" y="${r}" width="0.88" height="0.88" rx="0.2" fill="#111113"/>`);
        }
      }
    }
  }

  document.getElementById('qrSvgContainer').innerHTML = `
    <svg viewBox="0 0 ${size} ${size}" width="100%" height="100%" aria-hidden="true">
      ${cells.join('')}
    </svg>
  `;
}

// ==================== INTERACTIONS ====================
function switchTab(tabName) {
  state.activeTab = tabName;
  document.querySelectorAll('.tab-view').forEach((v) => v.classList.remove('active'));
  document.getElementById(`view-${tabName}`).classList.add('active');

  document.querySelectorAll('.nav-item').forEach((btn) => {
    const isActive = btn.dataset.tab === tabName;
    btn.classList.toggle('active', isActive);
    if (isActive) btn.setAttribute('aria-current', 'page');
    else btn.removeAttribute('aria-current');
  });

  document.getElementById('appViewport').scrollTo({ top: 0, behavior: 'smooth' });
}

function openVoucherSheet(v) {
  const isSaved = state.savedIds.has(v.id);
  sheetContent.innerHTML = `
    <div class="sheet-hero" style="background: ${v.bg}; color: ${v.textColor};">
      <div class="sheet-offer" id="sheetTitle">${v.offer} — ${v.offerSub}</div>
      <div class="sheet-merchant">${v.merchant}</div>
    </div>
    <div class="sheet-details">
      <div class="sheet-detail-box">
        <span>Distance</span>
        <strong>${v.distanceKm.toFixed(1)} km away</strong>
      </div>
      <div class="sheet-detail-box">
        <span>Promo Period</span>
        <strong>${v.dateRange}</strong>
      </div>
    </div>
    <p class="sheet-desc">${v.description}</p>
    <div class="sheet-cta-row">
      <button class="btn-secondary" id="sheetSaveBtn" type="button">${isSaved ? 'Saved' : 'Save'}</button>
      <button class="btn-primary" id="sheetUseBtn" type="button">Use with QR Pass</button>
    </div>
  `;

  sheetBackdrop.classList.add('open');
  sheetBackdrop.setAttribute('aria-hidden', 'false');

  document.getElementById('sheetSaveBtn').addEventListener('click', () => {
    if (state.savedIds.has(v.id)) {
      state.savedIds.delete(v.id);
      showToast('Removed from saved');
    } else {
      state.savedIds.add(v.id);
      showToast('Voucher saved to your list');
    }
    closeVoucherSheet();
    renderMasonry();
  });

  document.getElementById('sheetUseBtn').addEventListener('click', () => {
    closeVoucherSheet();
    switchTab('qr');
    showToast(`Show QR at ${v.merchant}`);
  });
}

function closeVoucherSheet() {
  sheetBackdrop.classList.remove('open');
  sheetBackdrop.setAttribute('aria-hidden', 'true');
}

let toastTimer;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
}

// ==================== EVENT LISTENERS ====================
document.querySelectorAll('.nav-item').forEach((btn) => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});

distanceFilterBtn.addEventListener('click', () => {
  state.distanceIndex = (state.distanceIndex + 1) % DISTANCE_OPTIONS.length;
  const opt = DISTANCE_OPTIONS[state.distanceIndex];
  distanceLabel.textContent = opt.label;
  distanceFilterBtn.classList.toggle('filtered', opt.active && state.distanceIndex !== 0);
  renderMasonry();
});

dateFilterBtn.addEventListener('click', () => {
  state.dateIndex = (state.dateIndex + 1) % DATE_OPTIONS.length;
  const opt = DATE_OPTIONS[state.dateIndex];
  dateLabel.textContent = opt.label;
  dateFilterBtn.classList.toggle('filtered', opt.active);
  renderMasonry();
});

document.querySelectorAll('.segment-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const mode = btn.dataset.qrMode;
    document.querySelectorAll('.segment-btn').forEach((b) => b.classList.toggle('active', b === btn));
    document.getElementById('qrModeShow').classList.toggle('active', mode === 'show');
    document.getElementById('qrModeScan').classList.toggle('active', mode === 'scan');
  });
});

document.getElementById('copyIdBtn').addEventListener('click', () => {
  if (navigator.clipboard) navigator.clipboard.writeText('MRC-8841-TOBY').catch(() => {});
  showToast('Member ID copied');
});

document.getElementById('simulateScanBtn').addEventListener('click', () => {
  const target = state.stampCards[0];
  if (target.stamps < target.total) {
    target.stamps += 1;
    renderStampCards();
    showToast(`+1 Stamp added to ${target.merchant}!`);
  } else {
    showToast(`${target.merchant} card is already full!`);
  }
  switchTab('stamp');
});

document.getElementById('profileBtn').addEventListener('click', () => {
  showToast('Toby Pratama • Gold Member (1,420 pts)');
});

document.getElementById('addCardHintBtn').addEventListener('click', () => {
  switchTab('qr');
  showToast('Scan merchant QR to add a new card');
});

sheetBackdrop.addEventListener('click', (e) => {
  if (e.target === sheetBackdrop) closeVoucherSheet();
});

// ==================== INIT ====================
renderCategories();
renderMasonry();
renderStampCards();
renderQRPattern();
