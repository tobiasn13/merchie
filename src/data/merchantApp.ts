export type MerchantTabName = "dashboard" | "offers" | "scan" | "customers" | "settings";

export interface MerchantActivity {
  id: string;
  customerName: string;
  customerInitials: string;
  memberId: string;
  item: string;
  dayTime: string;
  amount: string;
  stampsIssued: number;
  type: "stamp" | "redeem";
}

export interface MerchantOfferRule {
  id: string;
  title: string;
  stampsRequired: number;
  minSpend: string;
  categoryTag: string;
  active: boolean;
  claimedCount: number;
  isGrand?: boolean;
}

export interface MerchantCustomer {
  id: string;
  name: string;
  initials: string;
  tier: "Gold" | "Silver" | "Member";
  stamps: number;
  totalStamps: number;
  totalSpend: string;
  lastVisit: string;
}

export const MERCHANT_PROFILE = {
  name: "Berkelana Padel Club",
  shortName: "Berkelana",
  location: "Kemang, Jakarta",
  hours: "06:00 – 23:00",
  logo: "/assets/merchants/berkelana-padel.png",
  storeBg: "/assets/stores/reclub-store.jpg",
};

export const INITIAL_MERCHANT_ACTIVITIES: MerchantActivity[] = [
  {
    id: "ma1",
    customerName: "Toby Pratama",
    customerInitials: "TP",
    memberId: "MRC-8841-TOBY",
    item: "Court 2 Booking (2 Hours)",
    dayTime: "Hari ini • 19:00",
    amount: "Rp 440.000",
    stampsIssued: 1,
    type: "stamp",
  },
  {
    id: "ma2",
    customerName: "Nadia Kusuma",
    customerInitials: "NK",
    memberId: "MRC-3392-NADA",
    item: "Redeemed: Free 1-Hr Padel Session",
    dayTime: "Hari ini • 17:45",
    amount: "5 Cap Milestone",
    stampsIssued: 0,
    type: "redeem",
  },
  {
    id: "ma3",
    customerName: "Raka Wijaya",
    customerInitials: "RW",
    memberId: "MRC-5104-RAKA",
    item: "Off-Peak Match + Ball Tube",
    dayTime: "Hari ini • 14:20",
    amount: "Rp 290.000",
    stampsIssued: 1,
    type: "stamp",
  },
  {
    id: "ma4",
    customerName: "Sasha Putri",
    customerInitials: "SP",
    memberId: "MRC-7712-SASH",
    item: "Evening Open Play (2 Slots)",
    dayTime: "Kemarin • 20:10",
    amount: "Rp 370.000",
    stampsIssued: 2,
    type: "stamp",
  },
];

export const INITIAL_MERCHANT_OFFERS: MerchantOfferRule[] = [
  {
    id: "mo1",
    title: "Free 1-Hr Padel Session",
    stampsRequired: 5,
    minSpend: "@Rp 200rb",
    categoryTag: "5 CAP MILESTONE",
    active: true,
    claimedCount: 38,
  },
  {
    id: "mo2",
    title: "Free Private Coach + Court",
    stampsRequired: 8,
    minSpend: "@Rp 200rb",
    categoryTag: "8 CAP GRAND",
    active: true,
    claimedCount: 14,
    isGrand: true,
  },
  {
    id: "mo3",
    title: "Free Pro Racket Rental",
    stampsRequired: 3,
    minSpend: "@Rp 100rb",
    categoryTag: "3 CAP PERK",
    active: true,
    claimedCount: 64,
  },
];

export const INITIAL_MERCHANT_CUSTOMERS: MerchantCustomer[] = [
  {
    id: "mc1",
    name: "Toby Pratama",
    initials: "TP",
    tier: "Gold",
    stamps: 4,
    totalStamps: 8,
    totalSpend: "Rp 1.135.000",
    lastVisit: "Hari ini • 19:00",
  },
  {
    id: "mc2",
    name: "Nadia Kusuma",
    initials: "NK",
    tier: "Gold",
    stamps: 5,
    totalStamps: 8,
    totalSpend: "Rp 1.480.000",
    lastVisit: "Hari ini • 17:45",
  },
  {
    id: "mc3",
    name: "Raka Wijaya",
    initials: "RW",
    tier: "Silver",
    stamps: 3,
    totalStamps: 8,
    totalSpend: "Rp 790.000",
    lastVisit: "Hari ini • 14:20",
  },
  {
    id: "mc4",
    name: "Sasha Putri",
    initials: "SP",
    tier: "Member",
    stamps: 2,
    totalStamps: 8,
    totalSpend: "Rp 370.000",
    lastVisit: "Kemarin • 20:10",
  },
];
