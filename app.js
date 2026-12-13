// ==================== DATA & ISOMETRIC ICONS ====================
const CATEGORIES = [
  {
    id: 'all',
    label: 'All',
    svg: `<img class="cat-iso-img" src="assets/icons/all.png" alt="All" />`
  },
  {
    id: 'reclub',
    label: 'Reclub',
    svg: `<img class="cat-iso-img" src="assets/icons/reclub.png" alt="Reclub" />`
  },
  {
    id: 'carwash',
    label: 'Carwash',
    svg: `<img class="cat-iso-img" src="assets/icons/carwash.png" alt="Carwash" />`
  },
  {
    id: 'coffee',
    label: 'Coffee',
    svg: `<img class="cat-iso-img" src="assets/icons/coffee.png" alt="Coffee" />`
  },
  {
    id: 'dining',
    label: 'Dining',
    svg: `<img class="cat-iso-img" src="assets/icons/dining.png" alt="Dining" />`
  },
  {
    id: 'bakery',
    label: 'Bakery',
    svg: `<img class="cat-iso-img" src="assets/icons/bakery.png" alt="Bakery" />`
  },
  {
    id: 'wellness',
    label: 'Wellness',
    svg: `<img class="cat-iso-img" src="assets/icons/wellness.png" alt="Wellness" />`
  },
  {
    id: 'retail',
    label: 'Retail',
    svg: `<img class="cat-iso-img" src="assets/icons/retail.png" alt="Retail" />`
  }
];

const VOUCHERS = [
  {
    id: 'v1',
    merchant: 'Sore Espresso',
    initials: 'SE',
    logo: 'assets/merchants/sore-espresso.png',
    thumb: 'assets/vouchers/sore-thumb.jpg',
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
    logo: 'assets/merchants/burgerz.png',
    thumb: 'assets/vouchers/burgerz-thumb.jpg',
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
    logo: 'assets/merchants/matcha-bar.png',
    thumb: 'assets/vouchers/matcha-thumb.jpg',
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
    logo: 'assets/merchants/maison-croissant.png',
    thumb: 'assets/vouchers/croissant-thumb.jpg',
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
    logo: 'assets/merchants/kitsune-studio.png',
    thumb: 'assets/vouchers/kitsune-thumb.jpg',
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
    merchant: 'Berkelana Padel Club',
    initials: 'BP',
    logo: 'assets/merchants/berkelana-padel.png',
    thumb: 'assets/vouchers/reclub-thumb.jpg',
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
    bg: 'linear-gradient(155deg, #141416 0%, #27272A 100%)',
    textColor: '#FFFFFF',
    darkTag: true,
    description: 'Valid for morning & afternoon off-peak padel courts (07:00 – 15:00) at Berkelana Padel Club.'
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
    logo: 'assets/merchants/hydrogloss.png',
    thumb: 'assets/vouchers/carwash-thumb.jpg',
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
    voucherMerchant: 'Burgerz Town',
    subtitle: 'BEST IN TOWN',
    location: 'Senopati • 0.8 km',
    hours: 'Open 10:00 – 22:00',
    code: '020',
    icon: '🍔',
    logo: 'assets/merchants/burgerz.png',
    storeBg: 'assets/stores/burgerz-store.jpg',
    stamps: 5,
    total: 8,
    gradient: 'linear-gradient(155deg, #E84A3A 0%, #C62E20 100%)',
    milestones: [
      { at: 3, reward: 'Free Cheese Burger', short: 'Free Burger' },
      { at: 8, reward: 'Free Double Smash Meal', short: 'Grand 🏆', grand: true }
    ],
    reward: 'Free Double Smash Meal',
    history: [
      { stamp: '#5', item: 'Double Smash Combo', dayTime: 'Sabtu, 12 Des • 19:42', amount: 'Rp 148.000', earned: '+1 Stamp' },
      { stamp: '#4', item: 'Truffle Cheese Burger', dayTime: 'Rabu, 9 Des • 13:15', amount: 'Rp 98.000', earned: '+1 Stamp' },
      { stamp: '#3', item: 'Classic Smash + Shake', dayTime: 'Minggu, 6 Des • 20:05', amount: 'Rp 125.000', earned: '+1 Stamp' },
      { stamp: '#1–2', item: 'Family Box (4 Burgers)', dayTime: 'Selasa, 1 Des • 18:30', amount: 'Rp 310.000', earned: '+2 Stamps' }
    ]
  },
  {
    id: 'sc2',
    merchant: 'SORE ESPRESSO',
    voucherMerchant: 'Sore Espresso',
    subtitle: 'SPECIALTY COFFEE',
    location: 'Senopati • 0.4 km',
    hours: 'Open 07:00 – 21:00',
    code: '104',
    icon: '☕',
    logo: 'assets/merchants/sore-espresso.png',
    storeBg: 'assets/stores/sore-store.jpg',
    stamps: 7,
    total: 10,
    gradient: 'linear-gradient(155deg, #1E1E22 0%, #34343A 100%)',
    milestones: [
      { at: 5, reward: 'Free Butter Croissant', short: 'Free Croissant' },
      { at: 10, reward: 'Free 5x Coffee Pass', short: 'Grand 🏆', grand: true }
    ],
    reward: 'Free 5x Coffee Pass',
    history: [
      { stamp: '#7', item: 'Iced Oat Latte (2x)', dayTime: 'Sabtu, 12 Des • 09:18', amount: 'Rp 96.000', earned: '+1 Stamp' },
      { stamp: '#6', item: 'Manual Brew V60', dayTime: 'Kamis, 10 Des • 16:40', amount: 'Rp 55.000', earned: '+1 Stamp' },
      { stamp: '#5', item: 'Dirty Matcha + Espresso', dayTime: 'Senin, 7 Des • 08:45', amount: 'Rp 88.000', earned: '+1 Stamp' },
      { stamp: '#4', item: 'Hot Cappuccino', dayTime: 'Jumat, 4 Des • 10:12', amount: 'Rp 45.000', earned: '+1 Stamp' }
    ]
  },
  {
    id: 'sc3',
    merchant: 'MATCHA BAR',
    voucherMerchant: 'Matcha Bar',
    subtitle: 'CEREMONIAL TEA',
    location: 'SCBD • 1.2 km',
    hours: 'Open 09:00 – 21:30',
    code: '088',
    icon: '🍵',
    logo: 'assets/merchants/matcha-bar.png',
    storeBg: 'assets/stores/matcha-store.jpg',
    stamps: 4,
    total: 8,
    gradient: 'linear-gradient(155deg, #1FA958 0%, #158042 100%)',
    milestones: [
      { at: 4, reward: 'Free Matcha Soft Serve', short: 'Free Soft Serve' },
      { at: 8, reward: 'Free Ceremonial Matcha Tin', short: 'Grand 🏆', grand: true }
    ],
    reward: 'Free Ceremonial Matcha Tin',
    history: [
      { stamp: '#4', item: 'Uji Matcha Oat Latte', dayTime: 'Jumat, 11 Des • 15:22', amount: 'Rp 78.000', earned: '+1 Stamp' },
      { stamp: '#3', item: 'Hojicha Cream Foam', dayTime: 'Selasa, 8 Des • 14:05', amount: 'Rp 68.000', earned: '+1 Stamp' },
      { stamp: '#1–2', item: 'Ceremonial Set + Wagashi', dayTime: 'Sabtu, 5 Des • 11:50', amount: 'Rp 165.000', earned: '+2 Stamps' }
    ]
  },
  {
    id: 'sc4',
    merchant: 'MAISON CROISSANT',
    voucherMerchant: 'Maison Croissant',
    subtitle: 'ARTISAN BAKERY',
    location: 'Gunawarman • 0.6 km',
    hours: 'Open 07:30 – 20:00',
    code: '015',
    icon: '🥐',
    logo: 'assets/merchants/maison-croissant.png',
    storeBg: 'assets/stores/croissant-store.jpg',
    stamps: 8,
    total: 8,
    gradient: 'linear-gradient(155deg, #C77D32 0%, #9E5C1B 100%)',
    milestones: [
      { at: 4, reward: 'Free Almond Croissant', short: 'Free Croissant' },
      { at: 8, reward: 'Free Artisan Pastry Box (6 pcs)', short: 'Grand 🏆', grand: true }
    ],
    reward: 'Free Artisan Pastry Box (6 pcs)',
    history: [
      { stamp: '#8', item: 'Pain au Chocolat & Flat White', dayTime: 'Sabtu, 12 Des • 10:35', amount: 'Rp 92.000', earned: '+1 Stamp' },
      { stamp: '#7', item: 'Almond Croissant (2x)', dayTime: 'Rabu, 9 Des • 16:15', amount: 'Rp 86.000', earned: '+1 Stamp' },
      { stamp: '#6', item: 'Kouign-Amann', dayTime: 'Minggu, 6 Des • 09:05', amount: 'Rp 48.000', earned: '+1 Stamp' }
    ]
  },
  {
    id: 'sc5',
    merchant: 'BERKELANA PADEL CLUB',
    voucherMerchant: 'Berkelana Padel Club',
    subtitle: 'COURT & LOUNGE',
    location: 'Kemang • 1.1 km',
    hours: 'Open 06:00 – 23:00',
    code: '209',
    icon: '🎾',
    logo: 'assets/merchants/berkelana-padel.png',
    storeBg: 'assets/stores/reclub-store.jpg',
    stamps: 4,
    total: 8,
    gradient: 'linear-gradient(155deg, #141416 0%, #27272A 100%)',
    milestones: [
      { at: 5, reward: 'Free 1-Hour Padel Session', short: 'Free 1 Hour' },
      { at: 8, reward: 'Free Private Coach + Court', short: 'Grand 🏆', grand: true }
    ],
    reward: 'Free Private Coach + Court',
    history: [
      { stamp: '#4', item: 'Court 2 Booking (2 Hours)', dayTime: 'Sabtu, 12 Des • 19:00', amount: 'Rp 440.000', earned: '+1 Stamp' },
      { stamp: '#3', item: 'Off-Peak Match + Ball Tube', dayTime: 'Rabu, 9 Des • 14:00', amount: 'Rp 290.000', earned: '+1 Stamp' },
      { stamp: '#2', item: 'Evening Open Play', dayTime: 'Minggu, 6 Des • 20:00', amount: 'Rp 185.000', earned: '+1 Stamp' },
      { stamp: '#1', item: 'Court 1 Booking (1 Hour)', dayTime: 'Kamis, 3 Des • 17:30', amount: 'Rp 220.000', earned: '+1 Stamp' }
    ]
  },
  {
    id: 'sc6',
    merchant: 'HYDROGLOSS',
    voucherMerchant: 'HydroGloss Wash',
    subtitle: 'PREMIUM CARWASH',
    location: 'Wijaya • 0.7 km',
    hours: 'Open 08:00 – 20:00',
    code: '064',
    icon: '🫧',
    logo: 'assets/merchants/hydrogloss.png',
    storeBg: 'assets/stores/hydrogloss-store.jpg',
    stamps: 6,
    total: 8,
    gradient: 'linear-gradient(155deg, #0EA5E9 0%, #0369A1 100%)',
    milestones: [
      { at: 4, reward: 'Free Interior Vacuum', short: 'Free Vacuum' },
      { at: 8, reward: 'Free Full Ceramic Coating', short: 'Grand 🏆', grand: true }
    ],
    reward: 'Free Full Ceramic Coating',
    history: [
      { stamp: '#6', item: 'Snow Foam + Hydrophobic Wax', dayTime: 'Sabtu, 12 Des • 11:20', amount: 'Rp 145.000', earned: '+1 Stamp' },
      { stamp: '#5', item: 'Full Wash & Undercarriage', dayTime: 'Sabtu, 5 Des • 10:15', amount: 'Rp 120.000', earned: '+1 Stamp' },
      { stamp: '#4', item: 'Express Wash + Interior', dayTime: 'Minggu, 29 Nov • 14:40', amount: 'Rp 110.000', earned: '+1 Stamp' }
    ]
  }
];

// ==================== STATE ====================
const state = {
  activeTab: 'merchant',
  selectedCategory: 'all',
  distanceIndex: 0, // 0: < 2 km, 1: < 5 km, 2: < 1 km, 3: All
  dateIndex: 0,     // 0: All Dates, 1: 12-18 Dec, 2: Ending Soon
  savedIds: new Set(['v1']),
  stampCards: STAMP_CARDS.map((c) => ({ ...c, claimedMilestones: [] })),
  earnedVouchers: [
    {
      id: 'ev-init-1',
      merchant: 'MATCHA BAR',
      logo: 'assets/merchants/matcha-bar.png',
      title: 'Free Matcha Soft Serve',
      source: 'Earned • 4 Cap Milestone',
      validUntil: 'Valid until 31 Dec',
      type: 'earned'
    },
    {
      id: 'ev-init-2',
      merchant: 'HYDROGLOSS',
      logo: 'assets/merchants/hydrogloss.png',
      title: 'Free Interior Vacuum',
      source: 'Earned • 4 Cap Milestone',
      validUntil: 'Valid until 31 Dec',
      type: 'earned'
    }
  ]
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
const myVouchersList = document.getElementById('myVouchersList');
const voucherNavBadge = document.getElementById('voucherNavBadge');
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
  const visualStyle = v.thumb
    ? `background-image: url('${v.thumb}'); color: #FFFFFF;`
    : `background: ${v.bg}; color: ${v.textColor};`;
  const avatarHTML = v.logo
    ? `<span class="merchant-avatar has-logo"><img src="${v.logo}" alt="${v.merchant}" /></span>`
    : `<span class="merchant-avatar" style="background: ${v.avatarColor};">${v.initials}</span>`;

  return `
    <button class="voucher-card" data-id="${v.id}" style="animation-delay: ${index * 40}ms" type="button">
      <div class="voucher-visual ${v.height} ${v.thumb ? 'has-thumb' : ''}" style="${visualStyle}">
        <div class="voucher-badge-row">
          <span class="voucher-tag ${v.darkTag && !v.thumb ? 'dark' : ''}">${v.tag}</span>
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
          ${avatarHTML}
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
    const milestones = card.milestones || [];
    const claimed = card.claimedMilestones || [];

    const slots = Array.from({ length: card.total }, (_, i) => {
      const slotNum = i + 1;
      const filled = i < card.stamps;
      const ms = milestones.find((m) => m.at === slotNum);
      const isUnlocked = ms && card.stamps >= ms.at && !claimed.includes(ms.at);
      const isClaimed = ms && claimed.includes(ms.at);

      const classes = [
        'stamp-slot',
        filled ? 'filled' : '',
        ms ? 'milestone-target' : '',
        isUnlocked ? 'milestone-unlocked' : ''
      ].filter(Boolean).join(' ');

      const pinHTML = ms
        ? `<span class="milestone-pin ${isClaimed ? 'claimed' : ''}">${isClaimed ? '✓' : ms.grand ? '★' : `${ms.at}x`}</span>`
        : '';

      const innerHTML = filled
        ? card.icon
        : ms
          ? `<span class="milestone-gift-ghost">${ms.grand ? '🏆' : '🎁'}</span>`
          : '';

      return `<div class="${classes}">${innerHTML}${pinHTML}</div>`;
    }).join('');

    // Determine active milestone banner: prioritize unlocked unclaimed mid-way reward, otherwise next upcoming milestone
    const claimableMs = milestones.find((m) => !m.grand && card.stamps >= m.at && !claimed.includes(m.at));
    const nextMs = milestones.find((m) => card.stamps < m.at);
    const grandMs = milestones.find((m) => m.grand);

    let milestoneBarHTML = '';
    if (claimableMs) {
      milestoneBarHTML = `
        <div class="stamp-milestone-bar">
          <div class="stamp-milestone-text">
            <span class="stamp-milestone-kicker">🎁 ${claimableMs.at} Cap Unlocked</span>
            <span class="stamp-milestone-reward">${claimableMs.reward}</span>
          </div>
          <button class="milestone-claim-btn" data-claim-card="${card.id}" data-claim-at="${claimableMs.at}" type="button">Claim</button>
        </div>
      `;
    } else if (nextMs) {
      const left = nextMs.at - card.stamps;
      milestoneBarHTML = `
        <div class="stamp-milestone-bar">
          <div class="stamp-milestone-text">
            <span class="stamp-milestone-kicker">${nextMs.grand ? '🏆 Grand Reward' : `🎁 Next Milestone (${nextMs.at} Cap)`}</span>
            <span class="stamp-milestone-reward">${left} more → ${nextMs.reward}</span>
          </div>
        </div>
      `;
    } else if (grandMs) {
      milestoneBarHTML = `
        <div class="stamp-milestone-bar">
          <div class="stamp-milestone-text">
            <span class="stamp-milestone-kicker">🏆 Grand Reward Ready</span>
            <span class="stamp-milestone-reward">${grandMs.reward}</span>
          </div>
        </div>
      `;
    }

    return `
      <article class="stamp-card" data-open-merchant="${card.id}" style="background: ${card.gradient};">
        ${card.storeBg ? `<div class="stamp-card-bg" style="background-image: url('${card.storeBg}');"></div>` : ''}
        <div class="stamp-card-header">
          <div class="stamp-brand">
            <div class="stamp-logo-badge ${card.logo ? 'has-logo' : ''}">
              ${card.logo ? `<img src="${card.logo}" alt="${card.merchant}" />` : card.icon}
            </div>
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

        ${milestoneBarHTML}

        <div class="stamp-card-footer">
          <span>${isComplete ? 'All stamps collected!' : `Remaining: ${remaining}  •  Stamps: ${String(card.stamps).padStart(2, '0')}`}</span>
          <button class="stamp-action-pill" data-card-id="${card.id}" type="button">
            ${isComplete ? 'Redeem' : 'Show QR'}
          </button>
        </div>
      </article>
    `;
  }).join('');

  stampCardsStack.querySelectorAll('.stamp-card').forEach((cardEl) => {
    cardEl.addEventListener('click', (e) => {
      if (e.target.closest('.milestone-claim-btn') || e.target.closest('.stamp-action-pill')) return;
      openMerchantDetail(cardEl.dataset.openMerchant);
    });
  });

  stampCardsStack.querySelectorAll('.milestone-claim-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = state.stampCards.find((c) => c.id === btn.dataset.claimCard);
      const at = Number(btn.dataset.claimAt);
      if (!card) return;
      const ms = (card.milestones || []).find((m) => m.at === at);
      if (!card.claimedMilestones.includes(at)) {
        card.claimedMilestones.push(at);
        addEarnedVoucher(card, ms ? ms.reward : 'Milestone Perk', `Earned • ${at} Cap Milestone`);
      }
      renderStampCards();
      renderMyVouchers();
      showToast(`Added to My Vouchers: ${ms ? ms.reward : 'Perk'}!`);
    });
  });

  stampCardsStack.querySelectorAll('.stamp-action-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = state.stampCards.find((c) => c.id === btn.dataset.cardId);
      if (!card) return;
      if (card.stamps >= card.total) {
        addEarnedVoucher(card, card.reward, 'Earned • Grand Reward');
        card.stamps = 0;
        card.claimedMilestones = [];
        renderStampCards();
        renderMyVouchers();
        showToast(`Grand Reward added to My Vouchers!`);
      } else {
        switchTab('qr');
        showToast(`Ready to stamp at ${card.merchant}`);
      }
    });
  });
}

function addEarnedVoucher(card, title, source) {
  state.earnedVouchers.unshift({
    id: `ev-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    merchant: card.merchant,
    logo: card.logo,
    title,
    source,
    validUntil: 'Valid until 31 Dec',
    type: 'earned'
  });
}

function renderMyVouchers() {
  const savedList = Array.from(state.savedIds).map((id) => {
    const v = VOUCHERS.find((item) => item.id === id);
    if (!v) return null;
    return {
      id: `sv-${v.id}`,
      merchant: v.merchant,
      logo: v.logo,
      title: `${v.offer} — ${v.offerSub}`,
      source: 'Saved Promo',
      validUntil: v.dateRange,
      type: 'saved'
    };
  }).filter(Boolean);

  const allVouchers = [...state.earnedVouchers, ...savedList];
  voucherNavBadge.textContent = allVouchers.length;

  if (allVouchers.length === 0) {
    myVouchersList.innerHTML = `<div class="empty-state">No vouchers yet. Collect stamps or save promos to see them here.</div>`;
    return;
  }

  myVouchersList.innerHTML = allVouchers.map((ev) => `
    <article class="earned-voucher-card">
      <div class="earned-voucher-top">
        <div class="earned-voucher-brand">
          ${ev.logo ? `<img class="earned-voucher-logo" src="${ev.logo}" alt="${ev.merchant}" />` : ''}
          <div>
            <div class="earned-voucher-merchant">${ev.merchant}</div>
            <div class="earned-voucher-title">${ev.title}</div>
          </div>
        </div>
        <span class="earned-source-pill ${ev.type === 'saved' ? 'saved' : ''}">${ev.source}</span>
      </div>
      <div class="earned-voucher-divider"></div>
      <div class="earned-voucher-bottom">
        <span class="earned-voucher-valid">${ev.validUntil}</span>
        <button class="use-voucher-btn" data-use-voucher="${ev.id}" data-voucher-merchant="${ev.merchant}" type="button">Use Voucher</button>
      </div>
    </article>
  `).join('');

  myVouchersList.querySelectorAll('.use-voucher-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      switchTab('qr');
      showToast(`Show QR to redeem at ${btn.dataset.voucherMerchant}`);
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

function openMerchantDetail(identifier) {
  const prevTab = state.activeTab === 'merchant-detail' ? (state.previousTab || 'stamp') : state.activeTab;
  state.previousTab = prevTab;

  const card = state.stampCards.find(
    (c) =>
      c.id === identifier ||
      c.merchant.toLowerCase() === String(identifier).toLowerCase() ||
      (c.voucherMerchant && c.voucherMerchant.toLowerCase() === String(identifier).toLowerCase())
  );

  const relatedVouchers = VOUCHERS.filter((v) => {
    if (card) {
      return (
        v.merchant.toLowerCase() === card.merchant.toLowerCase() ||
        (card.voucherMerchant && v.merchant.toLowerCase() === card.voucherMerchant.toLowerCase())
      );
    }
    return v.merchant.toLowerCase() === String(identifier).toLowerCase();
  });

  const primaryVoucher = relatedVouchers[0];
  const name = card ? card.merchant : (primaryVoucher ? primaryVoucher.merchant : String(identifier));
  const logo = card?.logo || primaryVoucher?.logo || '';
  const initials = primaryVoucher?.initials || name.slice(0, 2).toUpperCase();
  const avatarColor = primaryVoucher?.avatarColor || '#1C1C1E';
  const heroBg = card?.storeBg || primaryVoucher?.thumb || '';
  const location = card?.location || (primaryVoucher ? `Jakarta Selatan • ${primaryVoucher.distanceKm.toFixed(1)} km` : 'Jakarta Selatan');
  const hours = card?.hours || 'Open 09:00 – 21:00';
  const gradient = card?.gradient || 'linear-gradient(155deg, #141416 0%, #27272A 100%)';

  const logoHTML = logo
    ? `<img class="detail-logo" src="${logo}" alt="${name}" />`
    : `<div class="detail-logo-fallback" style="background: ${avatarColor};">${initials}</div>`;

  // Stamp Recap Section — Borderless Serpentine ("Ular Tangga") Board
  let recapHTML = '';
  if (card) {
    const milestones = card.milestones || [];
    const claimed = card.claimedMilestones || [];
    const claimableMs = milestones.find((m) => !m.grand && card.stamps >= m.at && !claimed.includes(m.at));
    const nextMs = milestones.find((m) => card.stamps < m.at);
    const grandMs = milestones.find((m) => m.grand);

    // Build 4-column serpentine rows (Row 0: 1..4 L->R, Row 1: 5..8 R->L, Row 2: 9..10 L->R)
    const perRow = 4;
    const rows = [];
    for (let start = 0; start < card.total; start += perRow) {
      const rowIndex = Math.floor(start / perRow);
      const isReverse = rowIndex % 2 === 1;
      const slice = [];
      for (let j = start; j < Math.min(start + perRow, card.total); j++) {
        const slotNum = j + 1;
        const ms = milestones.find((m) => m.at === slotNum);
        const isFilled = slotNum <= card.stamps;
        const isNextOne = slotNum === card.stamps + 1;
        const isClaimed = ms && claimed.includes(ms.at);
        const linkEarned = slotNum < card.stamps;

        let nodeHTML = '';
        if (ms) {
          const shortLabel = isClaimed ? `✓ ${ms.short || ms.reward}` : (ms.short || ms.reward);
          const msClasses = [
            'snake-node',
            'milestone',
            isClaimed ? 'claimed' : '',
            !isFilled && !isNextOne ? 'locked-far' : ''
          ].filter(Boolean).join(' ');
          nodeHTML = `
            <div class="${msClasses}">
              <span class="snake-ms-label">${shortLabel}</span>
              <span class="snake-ms-sub">${ms.at} Cap</span>
            </div>
          `;
        } else if (isFilled) {
          nodeHTML = `
            <div class="snake-node earned">
              <span class="snake-node-icon">${card.icon}</span>
              <span class="snake-node-step">${slotNum}</span>
            </div>
          `;
        } else {
          nodeHTML = `
            <div class="snake-node ${isNextOne ? 'next-one' : 'upcoming'}">
              <span class="snake-node-num">${slotNum}</span>
            </div>
          `;
        }

        slice.push(`<div class="snake-cell ${linkEarned ? 'earned-link' : ''}">${nodeHTML}</div>`);
      }

      // Pad partial last row so grid alignment stays crisp
      while (slice.length < perRow) {
        slice.push(`<div class="snake-cell" style="visibility:hidden;"></div>`);
      }

      rows.push(`<div class="snake-row ${isReverse ? 'reverse' : ''}">${slice.join('')}</div>`);

      // Add vertical turn connector if there is another row below
      if (start + perRow < card.total) {
        const turnSide = isReverse ? 'left' : 'right';
        const turnActive = card.stamps >= start + perRow;
        rows.push(`
          <div class="snake-turn ${turnSide}">
            <div class="snake-turn-line ${turnActive ? 'active' : ''}"></div>
          </div>
        `);
      }
    }

    // Nudge pill ("Buy 1 more to get ...")
    let nudgeHTML = '';
    if (claimableMs) {
      nudgeHTML = `<span class="snake-nudge-pill ready">🎁 ${claimableMs.at} Cap Unlocked!</span>`;
    } else if (nextMs) {
      const left = nextMs.at - card.stamps;
      nudgeHTML = `<span class="snake-nudge-pill">Buy ${left} more to get ${nextMs.reward}</span>`;
    } else if (grandMs) {
      nudgeHTML = `<span class="snake-nudge-pill ready">🏆 ${grandMs.reward} Ready!</span>`;
    }

    // Action bar when a mid-way milestone can be claimed right now
    let ctaBarHTML = '';
    if (claimableMs) {
      ctaBarHTML = `
        <div class="snake-cta-bar">
          <div class="snake-cta-text">
            🎁 ${claimableMs.reward}
            <span>Unlocked at ${claimableMs.at} stamps — claim to My Vouchers</span>
          </div>
          <button class="milestone-claim-btn" id="detailClaimBtn" type="button">Claim</button>
        </div>
      `;
    } else if (nextMs && nextMs.at - card.stamps === 1) {
      ctaBarHTML = `
        <div class="snake-cta-bar">
          <div class="snake-cta-text">
            Almost there! Buy 1 more to get ${nextMs.reward}
            <span>Show your QR at cashier on your next visit</span>
          </div>
          <button class="use-voucher-btn" id="detailQuickQrBtn" type="button">Show QR</button>
        </div>
      `;
    }

    recapHTML = `
      <div>
        <div class="detail-section-header">
          <h2 class="detail-section-title">Stamp Journey</h2>
          <span class="detail-section-sub">Card #${card.code}</span>
        </div>
        <div class="snake-summary-row">
          <div class="snake-count">${card.stamps} <span>/ ${card.total} Stamps</span></div>
          ${nudgeHTML}
        </div>
        <div class="snake-board">
          ${rows.join('')}
        </div>
        ${ctaBarHTML}
      </div>
    `;
  }

  // Merchant Offers Banners
  const offersList = relatedVouchers.length > 0 ? relatedVouchers : [
    {
      id: 'default-offer',
      merchant: name,
      offer: 'Member Perk',
      offerSub: 'Earn 1 Stamp per Visit',
      tag: 'LOYALTY',
      dateRange: 'Ongoing',
      bg: gradient,
      thumb: heroBg,
      distanceKm: primaryVoucher?.distanceKm || 1.0,
      description: `Scan your Merchie QR at ${name} to collect stamps and unlock milestone rewards.`
    }
  ];

  const offersHTML = `
    <div>
      <div class="detail-section-header">
        <h2 class="detail-section-title">Merchant Offers</h2>
        <span class="detail-section-sub">${offersList.length} ${offersList.length === 1 ? 'voucher' : 'vouchers'}</span>
      </div>
      <div class="detail-offers-scroll">
        ${offersList.map((o) => `
          <button
            class="detail-offer-banner ${o.thumb ? 'has-thumb' : ''}"
            data-offer-id="${o.id}"
            style="${o.thumb ? `background-image: url('${o.thumb}');` : `background: ${o.bg};`}"
            type="button"
          >
            <span class="detail-offer-tag">${o.tag} • ${o.dateRange}</span>
            <div>
              <div class="detail-offer-main">${o.offer}</div>
              <div class="detail-offer-sub">${o.offerSub}</div>
            </div>
          </button>
        `).join('')}
      </div>
    </div>
  `;

  // Stamp & Transaction History
  const historyList = card?.history || [
    { stamp: '#1', item: 'In-Store Purchase', dayTime: 'Sabtu, 12 Des • 14:20', amount: 'Rp 85.000', earned: '+1 Stamp' }
  ];

  const historyHTML = `
    <div>
      <div class="detail-section-header">
        <h2 class="detail-section-title">Stamp History</h2>
        <span class="detail-section-sub">${historyList.length} transactions</span>
      </div>
      <div class="history-card">
        ${historyList.map((h) => `
          <div class="history-row">
            <div class="history-left">
              <div class="history-stamp-num">${h.stamp}</div>
              <div>
                <div class="history-title">${h.item}</div>
                <div class="history-datetime">${h.dayTime}</div>
              </div>
            </div>
            <div class="history-right">
              <div class="history-amount">${h.amount}</div>
              <span class="history-earned">${h.earned}</span>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  const detailEl = document.getElementById('view-merchant-detail');
  detailEl.innerHTML = `
    <div class="detail-hero" style="${heroBg ? `background-image: url('${heroBg}');` : `background: ${gradient};`}">
      <div class="detail-topbar">
        <button class="detail-back-btn" id="detailBackBtn" type="button">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="m15 18-6-6 6-6"/>
          </svg>
          Back
        </button>
        <button class="detail-qr-pill" id="detailShowQrBtn" type="button">Show QR</button>
      </div>
      <div class="detail-identity">
        ${logoHTML}
        <div>
          <h1 class="detail-name">${name}</h1>
          <p class="detail-meta-line">${location} • ${hours}</p>
        </div>
      </div>
    </div>
    <div class="detail-body">
      ${recapHTML}
      ${offersHTML}
      ${historyHTML}
    </div>
  `;

  // Switch view without clearing nav highlight
  state.activeTab = 'merchant-detail';
  document.querySelectorAll('.tab-view').forEach((v) => v.classList.remove('active'));
  detailEl.classList.add('active');
  document.getElementById('appViewport').scrollTo({ top: 0, behavior: 'smooth' });

  document.getElementById('detailBackBtn').addEventListener('click', () => {
    switchTab(state.previousTab || 'stamp');
  });

  document.getElementById('detailShowQrBtn').addEventListener('click', () => {
    switchTab('qr');
    showToast(`Ready to stamp at ${name}`);
  });

  const claimBtn = document.getElementById('detailClaimBtn');
  if (claimBtn && card) {
    claimBtn.addEventListener('click', () => {
      const claimableMs = (card.milestones || []).find((m) => !m.grand && card.stamps >= m.at && !(card.claimedMilestones || []).includes(m.at));
      if (claimableMs) {
        card.claimedMilestones.push(claimableMs.at);
        addEarnedVoucher(card, claimableMs.reward, `Earned • ${claimableMs.at} Cap Milestone`);
        renderStampCards();
        renderMyVouchers();
        openMerchantDetail(card.id);
        showToast(`Added to My Vouchers: ${claimableMs.reward}!`);
      }
    });
  }

  const quickQrBtn = document.getElementById('detailQuickQrBtn');
  if (quickQrBtn) {
    quickQrBtn.addEventListener('click', () => {
      switchTab('qr');
      showToast(`Show QR at ${name}`);
    });
  }

  detailEl.querySelectorAll('.detail-offer-banner').forEach((banner) => {
    banner.addEventListener('click', () => {
      const v = VOUCHERS.find((item) => item.id === banner.dataset.offerId);
      if (v) openVoucherSheet(v);
    });
  });
}

function openVoucherSheet(v) {
  const isSaved = state.savedIds.has(v.id);
  const heroStyle = v.thumb
    ? `background-image: linear-gradient(to top, rgba(17,17,19,0.78), rgba(17,17,19,0.22)), url('${v.thumb}'); background-size: cover; background-position: center; color: #FFFFFF;`
    : `background: ${v.bg}; color: ${v.textColor};`;
  sheetContent.innerHTML = `
    <div class="sheet-hero" style="${heroStyle}">
      <div class="sheet-offer" id="sheetTitle">${v.offer} — ${v.offerSub}</div>
      <button class="sheet-merchant-btn ${!v.thumb && v.textColor !== '#FFFFFF' ? 'dark-text' : ''}" id="sheetMerchantBtn" type="button">
        ${v.merchant} →
      </button>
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

  document.getElementById('sheetMerchantBtn').addEventListener('click', () => {
    closeVoucherSheet();
    openMerchantDetail(v.merchant);
  });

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
    renderMyVouchers();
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
renderMyVouchers();
renderQRPattern();
