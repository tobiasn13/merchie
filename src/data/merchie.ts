export type TabName = "merchant" | "voucher" | "qr" | "stamp" | "merchant-detail";

export interface Category {
  id: string;
  label: string;
  iconSrc: string;
}

export interface VoucherOffer {
  id: string;
  merchant: string;
  initials: string;
  logo?: string;
  thumb?: string;
  avatarColor: string;
  category: string;
  offer: string;
  offerSub: string;
  title: string;
  tag: string;
  distanceKm: number;
  dateRange: string;
  dateGroup: "week" | "ending" | "month";
  height: "tall" | "medium" | "compact";
  bg: string;
  textColor: string;
  darkTag: boolean;
  description: string;
}

export interface Milestone {
  at: number;
  reward: string;
  short: string;
  grand?: boolean;
}

export interface StampHistoryItem {
  stamp: string;
  item: string;
  dayTime: string;
  amount: string;
  earned: string;
}

export interface StampCardData {
  id: string;
  merchant: string;
  voucherMerchant: string;
  subtitle: string;
  location: string;
  hours: string;
  code: string;
  icon: string;
  logo: string;
  storeBg: string;
  stamps: number;
  total: number;
  gradient: string;
  milestones: Milestone[];
  reward: string;
  history: StampHistoryItem[];
  claimedMilestones: number[];
}

export interface EarnedVoucher {
  id: string;
  merchant: string;
  logo?: string;
  title: string;
  source: string;
  validUntil: string;
  type: "earned" | "saved";
}

export const CATEGORIES: Category[] = [
  { id: "all", label: "All", iconSrc: "/assets/icons/all.png" },
  { id: "reclub", label: "Reclub", iconSrc: "/assets/icons/reclub.png" },
  { id: "carwash", label: "Carwash", iconSrc: "/assets/icons/carwash.png" },
  { id: "coffee", label: "Coffee", iconSrc: "/assets/icons/coffee.png" },
  { id: "dining", label: "Dining", iconSrc: "/assets/icons/dining.png" },
  { id: "bakery", label: "Bakery", iconSrc: "/assets/icons/bakery.png" },
  { id: "wellness", label: "Wellness", iconSrc: "/assets/icons/wellness.png" },
  { id: "retail", label: "Retail", iconSrc: "/assets/icons/retail.png" },
];

export const DISTANCE_OPTIONS = [
  { label: "< 2 km", maxKm: 2, active: true },
  { label: "< 5 km", maxKm: 5, active: true },
  { label: "< 1 km", maxKm: 1, active: true },
  { label: "All distance", maxKm: 999, active: false },
];

export const DATE_OPTIONS = [
  { label: "12–18 Dec", group: "all", active: false },
  { label: "This Week", group: "week", active: true },
  { label: "Ending Soon", group: "ending", active: true },
];

export const VOUCHERS: VoucherOffer[] = [
  {
    id: "v1",
    merchant: "Sore Espresso",
    initials: "SE",
    logo: "/assets/merchants/sore-espresso.png",
    thumb: "/assets/vouchers/sore-thumb.jpg",
    avatarColor: "#1C1C1E",
    category: "coffee",
    offer: "Free Aren Latte",
    offerSub: "with 3 stamps @50rb",
    title: "Plus Grand: Free 5x Coffee Pass at 10 stamps",
    tag: "3 STAMPS",
    distanceKm: 0.4,
    dateRange: "12–18 Dec",
    dateGroup: "week",
    height: "tall",
    bg: "linear-gradient(155deg, #F6EFE6 0%, #EADBC8 100%)",
    textColor: "#1C1C1E",
    darkTag: false,
    description: "Collect 3 stamps with minimum Rp 50.000 per visit to unlock a complimentary Iced Aren Latte at Sore Espresso Senopati.",
  },
  {
    id: "v2",
    merchant: "Burgerz Town",
    initials: "BZ",
    logo: "/assets/merchants/burgerz.png",
    thumb: "/assets/vouchers/burgerz-thumb.jpg",
    avatarColor: "#E84A3A",
    category: "dining",
    offer: "Free Cheese Burger",
    offerSub: "with 3 stamps @75rb",
    title: "Plus Grand: Free Double Smash Meal at 8 stamps",
    tag: "3 STAMPS",
    distanceKm: 0.8,
    dateRange: "Until 15 Dec",
    dateGroup: "ending",
    height: "medium",
    bg: "linear-gradient(155deg, #E84A3A 0%, #C73527 100%)",
    textColor: "#FFFFFF",
    darkTag: true,
    description: "Flash your Merchie QR on every order min. Rp 75.000. On your 3rd stamp, claim a Free Cheese Burger!",
  },
  {
    id: "v3",
    merchant: "Matcha Bar",
    initials: "MB",
    logo: "/assets/merchants/matcha-bar.png",
    thumb: "/assets/vouchers/matcha-thumb.jpg",
    avatarColor: "#1FA958",
    category: "wellness",
    offer: "Free Matcha Soft Serve",
    offerSub: "with 4 stamps @65rb",
    title: "Plus Grand: Free Ceremonial Matcha Tin at 8 stamps",
    tag: "4 STAMPS",
    distanceKm: 1.2,
    dateRange: "12–24 Dec",
    dateGroup: "month",
    height: "compact",
    bg: "linear-gradient(155deg, #E4F5EA 0%, #C7EAD4 100%)",
    textColor: "#103B22",
    darkTag: false,
    description: "Minimum spend Rp 65.000 per stamp at Matcha Bar SCBD to unlock Free Matcha Soft Serve at 4 stamps.",
  },
  {
    id: "v4",
    merchant: "Maison Croissant",
    initials: "MC",
    logo: "/assets/merchants/maison-croissant.png",
    thumb: "/assets/vouchers/croissant-thumb.jpg",
    avatarColor: "#B86B28",
    category: "bakery",
    offer: "Free Almond Croissant",
    offerSub: "with 4 stamps @50rb",
    title: "Plus Grand: Free Artisan Pastry Box at 8 stamps",
    tag: "4 STAMPS",
    distanceKm: 0.6,
    dateRange: "Until 14 Dec",
    dateGroup: "ending",
    height: "tall",
    bg: "linear-gradient(155deg, #1E1E22 0%, #34343B 100%)",
    textColor: "#FFFFFF",
    darkTag: true,
    description: "Collect 4 stamps (min. Rp 50.000/visit) to get a complimentary Almond Croissant.",
  },
  {
    id: "v5",
    merchant: "Kitsune Studio",
    initials: "KS",
    logo: "/assets/merchants/kitsune-studio.png",
    thumb: "/assets/vouchers/kitsune-thumb.jpg",
    avatarColor: "#0071E3",
    category: "retail",
    offer: "Free Canvas Tote",
    offerSub: "with 5 stamps @150rb",
    title: "Collect stamps on lifestyle & desk essentials",
    tag: "5 STAMPS",
    distanceKm: 1.7,
    dateRange: "12–18 Dec",
    dateGroup: "week",
    height: "medium",
    bg: "linear-gradient(155deg, #EAF1FF 0%, #D4E3FF 100%)",
    textColor: "#0D2B5E",
    darkTag: false,
    description: "Earn 1 stamp per Rp 150.000 spend and redeem a signature Kitsune Canvas Tote at 5 stamps.",
  },
  {
    id: "v6",
    merchant: "Ramen Ya!",
    initials: "RY",
    avatarColor: "#D95D39",
    category: "dining",
    offer: "Free Tori Paitan Bowl",
    offerSub: "with 5 stamps @80rb",
    title: "Plus Free Gyoza (4 pcs) at 3 stamps",
    tag: "5 STAMPS",
    distanceKm: 1.9,
    dateRange: "12–18 Dec",
    dateGroup: "week",
    height: "compact",
    bg: "linear-gradient(155deg, #FFF2E6 0%, #FFE0C2 100%)",
    textColor: "#5C240A",
    darkTag: false,
    description: "Scan your Merchie Pass after dining (min. Rp 80.000) to unlock Gyoza at 3 stamps and Free Bowl at 5 stamps.",
  },
  {
    id: "v7",
    merchant: "Glow Lab Spa",
    initials: "GL",
    avatarColor: "#6E56CF",
    category: "wellness",
    offer: "Free Express Facial",
    offerSub: "with 4 stamps @200rb",
    title: "45-min hydration therapy unlocked at 4th visit",
    tag: "4 STAMPS",
    distanceKm: 2.8,
    dateRange: "12–30 Dec",
    dateGroup: "month",
    height: "tall",
    bg: "linear-gradient(155deg, #EFEAFF 0%, #DFD4FF 100%)",
    textColor: "#2E1E6B",
    darkTag: false,
    description: "Collect 4 treatment stamps (min. Rp 200.000/visit) for a complimentary Express Hydration Facial.",
  },
  {
    id: "v8",
    merchant: "Kopi Tuku",
    initials: "KT",
    avatarColor: "#4A3428",
    category: "coffee",
    offer: "Free Es Kopi Tetangga",
    offerSub: "with 5 stamps @30rb",
    title: "Collect 1 stamp per order min. Rp 30.000",
    tag: "5 STAMPS",
    distanceKm: 0.3,
    dateRange: "12–18 Dec",
    dateGroup: "week",
    height: "medium",
    bg: "linear-gradient(155deg, #F3F4F6 0%, #E5E7EB 100%)",
    textColor: "#111113",
    darkTag: false,
    description: "Earn 1 stamp per transaction min. Rp 30.000 at Kopi Tuku Cipete & Senopati.",
  },
  {
    id: "v9",
    merchant: "Berkelana Padel Club",
    initials: "BP",
    logo: "/assets/merchants/berkelana-padel.png",
    thumb: "/assets/vouchers/reclub-thumb.jpg",
    avatarColor: "#141416",
    category: "reclub",
    offer: "Free 1-Hr Padel Session",
    offerSub: "with 5 stamps @200rb",
    title: "Plus Grand: Free Private Coach + Court at 8 stamps",
    tag: "5 STAMPS",
    distanceKm: 1.1,
    dateRange: "12–20 Dec",
    dateGroup: "week",
    height: "tall",
    bg: "linear-gradient(155deg, #141416 0%, #27272A 100%)",
    textColor: "#FFFFFF",
    darkTag: true,
    description: "Collect 5 court stamps (min. Rp 200.000/session) to unlock a Free 1-Hour Padel Session at Berkelana Padel Club.",
  },
  {
    id: "v10",
    merchant: "Padel House SCBD",
    initials: "PH",
    avatarColor: "#4D7C0F",
    category: "reclub",
    offer: "Free Pro Racket Rental",
    offerSub: "with 3 stamps @100rb",
    title: "Carbon racket + fresh ball tube for your match",
    tag: "3 STAMPS",
    distanceKm: 1.4,
    dateRange: "Until 16 Dec",
    dateGroup: "ending",
    height: "compact",
    bg: "linear-gradient(155deg, #ECFCCB 0%, #D9F99D 100%)",
    textColor: "#1A2E05",
    darkTag: false,
    description: "Show your Merchie Pass at the pro shop counter on every Rp 100.000 booking.",
  },
  {
    id: "v11",
    merchant: "HydroGloss Wash",
    initials: "HG",
    logo: "/assets/merchants/hydrogloss.png",
    thumb: "/assets/vouchers/carwash-thumb.jpg",
    avatarColor: "#0284C7",
    category: "carwash",
    offer: "Free Interior Vacuum",
    offerSub: "with 4 stamps @100rb",
    title: "Plus Grand: Free Full Ceramic Coating at 8 stamps",
    tag: "4 STAMPS",
    distanceKm: 0.7,
    dateRange: "12–18 Dec",
    dateGroup: "week",
    height: "medium",
    bg: "linear-gradient(155deg, #E0F2FE 0%, #BAE6FD 100%)",
    textColor: "#0C4A6E",
    darkTag: false,
    description: "Collect 4 carwash stamps (min. Rp 100.000/wash) to unlock Free Interior Vacuum & Wax.",
  },
  {
    id: "v12",
    merchant: "Sparkle Auto Spa",
    initials: "SA",
    avatarColor: "#0369A1",
    category: "carwash",
    offer: "Free Steam Sanitize",
    offerSub: "with 3 stamps @120rb",
    title: "Deep cabin sanitize + leather conditioning",
    tag: "3 STAMPS",
    distanceKm: 1.5,
    dateRange: "12–28 Dec",
    dateGroup: "month",
    height: "tall",
    bg: "linear-gradient(155deg, #0EA5E9 0%, #0369A1 100%)",
    textColor: "#FFFFFF",
    darkTag: true,
    description: "Valid for all sedan & SUV classes. Collect 3 stamps min. Rp 120.000 per visit.",
  },
];

export const INITIAL_STAMP_CARDS: StampCardData[] = [
  {
    id: "sc1",
    merchant: "BURGERZ",
    voucherMerchant: "Burgerz Town",
    subtitle: "BEST IN TOWN",
    location: "Senopati • 0.8 km",
    hours: "Open 10:00 – 22:00",
    code: "020",
    icon: "🍔",
    logo: "/assets/merchants/burgerz.png",
    storeBg: "/assets/stores/burgerz-store.jpg",
    stamps: 5,
    total: 8,
    gradient: "linear-gradient(155deg, #E84A3A 0%, #C62E20 100%)",
    milestones: [
      { at: 3, reward: "Free Cheese Burger", short: "Free Burger" },
      { at: 8, reward: "Free Double Smash Meal", short: "Grand 🏆", grand: true },
    ],
    reward: "Free Double Smash Meal",
    claimedMilestones: [],
    history: [
      { stamp: "#5", item: "Double Smash Combo", dayTime: "Sabtu, 12 Des • 19:42", amount: "Rp 148.000", earned: "+1 Stamp" },
      { stamp: "#4", item: "Truffle Cheese Burger", dayTime: "Rabu, 9 Des • 13:15", amount: "Rp 98.000", earned: "+1 Stamp" },
      { stamp: "#3", item: "Classic Smash + Shake", dayTime: "Minggu, 6 Des • 20:05", amount: "Rp 125.000", earned: "+1 Stamp" },
      { stamp: "#1–2", item: "Family Box (4 Burgers)", dayTime: "Selasa, 1 Des • 18:30", amount: "Rp 310.000", earned: "+2 Stamps" },
    ],
  },
  {
    id: "sc2",
    merchant: "SORE ESPRESSO",
    voucherMerchant: "Sore Espresso",
    subtitle: "SPECIALTY COFFEE",
    location: "Senopati • 0.4 km",
    hours: "Open 07:00 – 21:00",
    code: "104",
    icon: "☕",
    logo: "/assets/merchants/sore-espresso.png",
    storeBg: "/assets/stores/sore-store.jpg",
    stamps: 7,
    total: 10,
    gradient: "linear-gradient(155deg, #1E1E22 0%, #34343A 100%)",
    milestones: [
      { at: 5, reward: "Free Butter Croissant", short: "Free Croissant" },
      { at: 10, reward: "Free 5x Coffee Pass", short: "Grand 🏆", grand: true },
    ],
    reward: "Free 5x Coffee Pass",
    claimedMilestones: [],
    history: [
      { stamp: "#7", item: "Iced Oat Latte (2x)", dayTime: "Sabtu, 12 Des • 09:18", amount: "Rp 96.000", earned: "+1 Stamp" },
      { stamp: "#6", item: "Manual Brew V60", dayTime: "Kamis, 10 Des • 16:40", amount: "Rp 55.000", earned: "+1 Stamp" },
      { stamp: "#5", item: "Dirty Matcha + Espresso", dayTime: "Senin, 7 Des • 08:45", amount: "Rp 88.000", earned: "+1 Stamp" },
      { stamp: "#4", item: "Hot Cappuccino", dayTime: "Jumat, 4 Des • 10:12", amount: "Rp 45.000", earned: "+1 Stamp" },
    ],
  },
  {
    id: "sc3",
    merchant: "MATCHA BAR",
    voucherMerchant: "Matcha Bar",
    subtitle: "CEREMONIAL TEA",
    location: "SCBD • 1.2 km",
    hours: "Open 09:00 – 21:30",
    code: "088",
    icon: "🍵",
    logo: "/assets/merchants/matcha-bar.png",
    storeBg: "/assets/stores/matcha-store.jpg",
    stamps: 4,
    total: 8,
    gradient: "linear-gradient(155deg, #1FA958 0%, #158042 100%)",
    milestones: [
      { at: 4, reward: "Free Matcha Soft Serve", short: "Free Soft Serve" },
      { at: 8, reward: "Free Ceremonial Matcha Tin", short: "Grand 🏆", grand: true },
    ],
    reward: "Free Ceremonial Matcha Tin",
    claimedMilestones: [],
    history: [
      { stamp: "#4", item: "Uji Matcha Oat Latte", dayTime: "Jumat, 11 Des • 15:22", amount: "Rp 78.000", earned: "+1 Stamp" },
      { stamp: "#3", item: "Hojicha Cream Foam", dayTime: "Selasa, 8 Des • 14:05", amount: "Rp 68.000", earned: "+1 Stamp" },
      { stamp: "#1–2", item: "Ceremonial Set + Wagashi", dayTime: "Sabtu, 5 Des • 11:50", amount: "Rp 165.000", earned: "+2 Stamps" },
    ],
  },
  {
    id: "sc4",
    merchant: "MAISON CROISSANT",
    voucherMerchant: "Maison Croissant",
    subtitle: "ARTISAN BAKERY",
    location: "Gunawarman • 0.6 km",
    hours: "Open 07:30 – 20:00",
    code: "015",
    icon: "🥐",
    logo: "/assets/merchants/maison-croissant.png",
    storeBg: "/assets/stores/croissant-store.jpg",
    stamps: 8,
    total: 8,
    gradient: "linear-gradient(155deg, #C77D32 0%, #9E5C1B 100%)",
    milestones: [
      { at: 4, reward: "Free Almond Croissant", short: "Free Croissant" },
      { at: 8, reward: "Free Artisan Pastry Box (6 pcs)", short: "Grand 🏆", grand: true },
    ],
    reward: "Free Artisan Pastry Box (6 pcs)",
    claimedMilestones: [],
    history: [
      { stamp: "#8", item: "Pain au Chocolat & Flat White", dayTime: "Sabtu, 12 Des • 10:35", amount: "Rp 92.000", earned: "+1 Stamp" },
      { stamp: "#7", item: "Almond Croissant (2x)", dayTime: "Rabu, 9 Des • 16:15", amount: "Rp 86.000", earned: "+1 Stamp" },
      { stamp: "#6", item: "Kouign-Amann", dayTime: "Minggu, 6 Des • 09:05", amount: "Rp 48.000", earned: "+1 Stamp" },
    ],
  },
  {
    id: "sc5",
    merchant: "BERKELANA PADEL CLUB",
    voucherMerchant: "Berkelana Padel Club",
    subtitle: "COURT & LOUNGE",
    location: "Kemang • 1.1 km",
    hours: "Open 06:00 – 23:00",
    code: "209",
    icon: "🎾",
    logo: "/assets/merchants/berkelana-padel.png",
    storeBg: "/assets/stores/reclub-store.jpg",
    stamps: 4,
    total: 8,
    gradient: "linear-gradient(155deg, #141416 0%, #27272A 100%)",
    milestones: [
      { at: 5, reward: "Free 1-Hour Padel Session", short: "Free 1 Hour" },
      { at: 8, reward: "Free Private Coach + Court", short: "Grand 🏆", grand: true },
    ],
    reward: "Free Private Coach + Court",
    claimedMilestones: [],
    history: [
      { stamp: "#4", item: "Court 2 Booking (2 Hours)", dayTime: "Sabtu, 12 Des • 19:00", amount: "Rp 440.000", earned: "+1 Stamp" },
      { stamp: "#3", item: "Off-Peak Match + Ball Tube", dayTime: "Rabu, 9 Des • 14:00", amount: "Rp 290.000", earned: "+1 Stamp" },
      { stamp: "#2", item: "Evening Open Play", dayTime: "Minggu, 6 Des • 20:00", amount: "Rp 185.000", earned: "+1 Stamp" },
      { stamp: "#1", item: "Court 1 Booking (1 Hour)", dayTime: "Kamis, 3 Des • 17:30", amount: "Rp 220.000", earned: "+1 Stamp" },
    ],
  },
  {
    id: "sc6",
    merchant: "HYDROGLOSS",
    voucherMerchant: "HydroGloss Wash",
    subtitle: "PREMIUM CARWASH",
    location: "Wijaya • 0.7 km",
    hours: "Open 08:00 – 20:00",
    code: "064",
    icon: "🫧",
    logo: "/assets/merchants/hydrogloss.png",
    storeBg: "/assets/stores/hydrogloss-store.jpg",
    stamps: 6,
    total: 8,
    gradient: "linear-gradient(155deg, #0EA5E9 0%, #0369A1 100%)",
    milestones: [
      { at: 4, reward: "Free Interior Vacuum", short: "Free Vacuum" },
      { at: 8, reward: "Free Full Ceramic Coating", short: "Grand 🏆", grand: true },
    ],
    reward: "Free Full Ceramic Coating",
    claimedMilestones: [],
    history: [
      { stamp: "#6", item: "Snow Foam + Hydrophobic Wax", dayTime: "Sabtu, 12 Des • 11:20", amount: "Rp 145.000", earned: "+1 Stamp" },
      { stamp: "#5", item: "Full Wash & Undercarriage", dayTime: "Sabtu, 5 Des • 10:15", amount: "Rp 120.000", earned: "+1 Stamp" },
      { stamp: "#4", item: "Express Wash + Interior", dayTime: "Minggu, 29 Nov • 14:40", amount: "Rp 110.000", earned: "+1 Stamp" },
    ],
  },
];

export const INITIAL_EARNED_VOUCHERS: EarnedVoucher[] = [
  {
    id: "ev-init-1",
    merchant: "MATCHA BAR",
    logo: "/assets/merchants/matcha-bar.png",
    title: "Free Matcha Soft Serve",
    source: "Earned • 4 Cap Milestone",
    validUntil: "Valid until 31 Dec",
    type: "earned",
  },
  {
    id: "ev-init-2",
    merchant: "HYDROGLOSS",
    logo: "/assets/merchants/hydrogloss.png",
    title: "Free Interior Vacuum",
    source: "Earned • 4 Cap Milestone",
    validUntil: "Valid until 31 Dec",
    type: "earned",
  },
];
