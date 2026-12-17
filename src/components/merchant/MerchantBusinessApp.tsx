"use client";

import React, { useRef, useState } from "react";
import { assetUrl } from "@/lib/asset";
import {
  INITIAL_MERCHANT_ACTIVITIES,
  INITIAL_MERCHANT_CUSTOMERS,
  INITIAL_MERCHANT_OFFERS,
  MERCHANT_PROFILE,
  type MerchantActivity,
  type MerchantCustomer,
  type MerchantOfferRule,
  type MerchantTabName,
} from "@/data/merchantApp";
import { MerchantShell } from "./MerchantShell";

export function MerchantBusinessApp() {
  const [activeTab, setActiveTab] = useState<MerchantTabName>("dashboard");
  const [activities, setActivities] = useState<MerchantActivity[]>(
    INITIAL_MERCHANT_ACTIVITIES
  );
  const [offers, setOffers] = useState<MerchantOfferRule[]>(
    INITIAL_MERCHANT_OFFERS
  );
  const [customers, setCustomers] = useState<MerchantCustomer[]>(
    INITIAL_MERCHANT_CUSTOMERS
  );
  const [scanAmount, setScanAmount] = useState<string>("Rp 220.000");
  const [scanItem, setScanItem] = useState<string>("Court 1 Booking (1 Hour)");
  const [showNewOfferModal, setShowNewOfferModal] = useState(false);
  const [newOfferTitle, setNewOfferTitle] = useState("");
  const [newOfferStamps, setNewOfferStamps] = useState("4");
  const [newOfferMinSpend, setNewOfferMinSpend] = useState("@Rp 150rb");
  const [bannerAdImg, setBannerAdImg] = useState<string>("/assets/vouchers/reclub-thumb.jpg");
  const [stampGraphic, setStampGraphic] = useState<string>("🎾");
  const [stampCustomImg, setStampCustomImg] = useState<string | null>(null);
  const [profileBgImg, setProfileBgImg] = useState<string>(MERCHANT_PROFILE.storeBg);
  const [toast, setToast] = useState<string | null>(null);

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    onSuccess: (url: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    onSuccess(url);
  };

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 2300);
  };

  const switchTab = (tab: MerchantTabName) => {
    setActiveTab(tab);
    viewportRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  };

  const stampsTodayCount = activities.reduce((acc, a) => acc + a.stampsIssued, 0) + 24;
  const redeemedCount = activities.filter((a) => a.type === "redeem").length + 5;

  const handleIssueStampToToby = () => {
    const newAct: MerchantActivity = {
      id: `ma-${Date.now()}`,
      customerName: "Toby Pratama",
      customerInitials: "TP",
      memberId: "MRC-8841-TOBY",
      item: scanItem || "Court Booking",
      dayTime: "Baru saja",
      amount: scanAmount || "Rp 220.000",
      stampsIssued: 1,
      type: "stamp",
    };
    setActivities((prev) => [newAct, ...prev]);
    setCustomers((prev) =>
      prev.map((c) =>
        c.id === "mc1"
          ? {
              ...c,
              stamps: Math.min(c.totalStamps, c.stamps + 1),
              lastVisit: "Baru saja",
            }
          : c
      )
    );
    showToast("+1 Stamp issued to Toby Pratama!");
    switchTab("dashboard");
  };

  const handleToggleOffer = (id: string) => {
    setOffers((prev) =>
      prev.map((o) => (o.id === id ? { ...o, active: !o.active } : o))
    );
    showToast("Offer status updated");
  };

  const handleCreateOffer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newOfferTitle.trim()) return;
    const req = Math.max(1, Number(newOfferStamps) || 3);
    setOffers((prev) => [
      {
        id: `mo-${Date.now()}`,
        title: newOfferTitle.trim(),
        stampsRequired: req,
        minSpend: newOfferMinSpend.trim() || "@Rp 100rb",
        categoryTag: `${req} CAP PERK`,
        active: true,
        claimedCount: 0,
      },
      ...prev,
    ]);
    setNewOfferTitle("");
    setShowNewOfferModal(false);
    showToast("New stamp offer published!");
  };

  return (
    <MerchantShell
      activeTab={activeTab}
      offersCount={offers.filter((o) => o.active).length}
      customersCount={customers.length}
      toast={toast}
      viewportRef={viewportRef}
      onSelectTab={switchTab}
    >
      {/* ==================== TAB 1: DASHBOARD ==================== */}
      {activeTab === "dashboard" && (
        <section className="animate-fade-slide" aria-label="Merchant Dashboard">
          {/* Header */}
          <div className="px-5 pt-3.5 pb-3.5 flex items-start justify-between gap-3">
            <div>
              <h1 className="text-[30px] font-extrabold tracking-[-0.04em] leading-[1.08] text-[#111113]">
                {MERCHANT_PROFILE.shortName}
              </h1>
              <p className="mt-1 text-[13px] font-medium text-[#6E6E73] flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1FA958]" />
                {MERCHANT_PROFILE.location} • {MERCHANT_PROFILE.hours}
              </p>
            </div>

            <img
              src={assetUrl(MERCHANT_PROFILE.logo)}
              alt={MERCHANT_PROFILE.name}
              className="w-12 h-12 object-contain shrink-0 mt-1 drop-shadow-[0_3px_8px_rgba(0,0,0,0.22)]"
            />
          </div>

          {/* Quick Store Hero Card */}
          <div className="px-5 mb-4">
            <div
              className="relative rounded-[24px] p-4 text-white overflow-hidden bg-cover bg-center shadow-[0_10px_28px_rgba(17,17,19,0.12)]"
              style={{
                backgroundImage: `linear-gradient(135deg, rgba(20,20,22,0.88), rgba(20,20,22,0.58)), url('${assetUrl(profileBgImg)}')`,
              }}
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <span className="text-[10.5px] font-bold uppercase tracking-[0.05em] text-white/75">
                    Quick Action
                  </span>
                  <div className="text-[17px] font-extrabold tracking-[-0.02em] mt-0.5">
                    Ready to Stamp Customers
                  </div>
                  <p className="text-[12px] text-white/80 mt-0.5">
                    Scan customer QR or input visit amount
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => switchTab("scan")}
                  className="px-4 py-2.5 rounded-full bg-white text-[#111113] text-[12px] font-extrabold shrink-0 shadow-[0_4px_12px_rgba(0,0,0,0.2)] active:scale-95 transition-transform"
                >
                  Scan QR
                </button>
              </div>
            </div>
          </div>

          {/* 2-Column Apple Bento KPI Grid */}
          <div className="px-5 grid grid-cols-2 gap-3 mb-5">
            <div className="bg-white rounded-[22px] p-4 border border-[#111113]/[0.06] shadow-[0_4px_14px_rgba(0,0,0,0.04)]">
              <span className="text-[11px] font-bold text-[#8E8E93] uppercase tracking-[0.03em]">
                Stamps Today
              </span>
              <div className="text-[28px] font-extrabold tracking-[-0.04em] text-[#111113] mt-1 tabular-nums">
                {stampsTodayCount}
              </div>
              <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-[#E8F7ED] text-[#158042] text-[10.5px] font-bold">
                +18% vs yesterday
              </span>
            </div>

            <div className="bg-white rounded-[22px] p-4 border border-[#111113]/[0.06] shadow-[0_4px_14px_rgba(0,0,0,0.04)]">
              <span className="text-[11px] font-bold text-[#8E8E93] uppercase tracking-[0.03em]">
                Rewards Claimed
              </span>
              <div className="text-[28px] font-extrabold tracking-[-0.04em] text-[#111113] mt-1 tabular-nums">
                {redeemedCount}
              </div>
              <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-[#FEF9C3] text-[#854D0E] text-[10.5px] font-bold">
                5 Cap popular
              </span>
            </div>

            <div className="bg-white rounded-[22px] p-4 border border-[#111113]/[0.06] shadow-[0_4px_14px_rgba(0,0,0,0.04)]">
              <span className="text-[11px] font-bold text-[#8E8E93] uppercase tracking-[0.03em]">
                Active Members
              </span>
              <div className="text-[26px] font-extrabold tracking-[-0.04em] text-[#111113] mt-1 tabular-nums">
                184
              </div>
              <span className="text-[11px] font-semibold text-[#6E6E73]">
                42 Gold Tier
              </span>
            </div>

            <div className="bg-white rounded-[22px] p-4 border border-[#111113]/[0.06] shadow-[0_4px_14px_rgba(0,0,0,0.04)]">
              <span className="text-[11px] font-bold text-[#8E8E93] uppercase tracking-[0.03em]">
                Tracked Spend
              </span>
              <div className="text-[21px] font-extrabold tracking-[-0.03em] text-[#111113] mt-1.5 tabular-nums">
                Rp 6.8jt
              </div>
              <span className="text-[11px] font-semibold text-[#6E6E73]">
                Today&apos;s check-ins
              </span>
            </div>
          </div>

          {/* Recent Customer Check-ins */}
          <div className="px-5 pb-4">
            <div className="flex items-center justify-between mb-2.5">
              <h2 className="text-[15px] font-extrabold tracking-[-0.02em] text-[#111113]">
                Recent Activity
              </h2>
              <span className="text-[12px] font-semibold text-[#8E8E93]">
                Live feed
              </span>
            </div>

            <div className="bg-white rounded-[22px] border border-[#111113]/[0.06] shadow-[0_1px_3px_rgba(0,0,0,0.04)] overflow-hidden divide-y divide-[#111113]/[0.06]">
              {activities.map((act) => (
                <div
                  key={act.id}
                  className="flex items-center justify-between gap-3 px-4 py-3.5"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-full bg-[#111113] text-white text-[12px] font-extrabold flex items-center justify-center shrink-0">
                      {act.customerInitials}
                    </div>
                    <div className="min-w-0">
                      <div className="text-[13px] font-bold text-[#111113] truncate">
                        {act.customerName}
                      </div>
                      <div className="text-[11.5px] font-medium text-[#6E6E73] truncate">
                        {act.item}
                      </div>
                      <div className="text-[10.5px] font-semibold text-[#8E8E93]">
                        {act.dayTime}
                      </div>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-[12.5px] font-bold text-[#111113] tabular-nums">
                      {act.amount}
                    </div>
                    <span
                      className={`mt-1 inline-block px-2 py-0.5 rounded-full text-[10.5px] font-bold ${
                        act.type === "redeem"
                          ? "bg-[#FEF9C3] text-[#854D0E]"
                          : "bg-[#E8F7ED] text-[#158042]"
                      }`}
                    >
                      {act.type === "redeem"
                        ? "Redeemed"
                        : `+${act.stampsIssued} Stamp`}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ==================== TAB 5: BRAND & VISUAL SETTINGS ==================== */}
      {activeTab === "settings" && (
        <section className="animate-fade-slide" aria-label="Brand & Visual Settings">
          <div className="px-5 pt-[18px] pb-3.5 flex items-center justify-between">
            <div>
              <h1 className="text-[28px] font-extrabold tracking-[-0.04em] leading-[1.1]">
                Brand Studio
              </h1>
              <p className="mt-1 text-[13px] font-medium text-[#6E6E73]">
                Customize Banner Ads, Stamp Graphic &amp; Profile Bg
              </p>
            </div>
            <button
              type="button"
              onClick={() => switchTab("dashboard")}
              className="px-3 py-1.5 rounded-full bg-white border border-[#111113]/[0.08] text-[12px] font-bold text-[#111113]"
            >
              Done
            </button>
          </div>

          <div className="px-5 pb-6 flex flex-col gap-4">
            {/* Live Stamp Card Preview */}
            <div>
              <div className="text-[12px] font-bold text-[#6E6E73] mb-2">
                Live Stamp Card Preview
              </div>
              <div
                className="relative rounded-[24px] p-4 text-white overflow-hidden shadow-[0_10px_28px_rgba(0,0,0,0.12)]"
                style={{
                  background: "linear-gradient(155deg, #141416 0%, #27272A 100%)",
                }}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center opacity-[0.24] mix-blend-luminosity pointer-events-none"
                  style={{ backgroundImage: `url('${assetUrl(profileBgImg)}')` }}
                />
                <div className="relative z-10 flex items-center gap-2.5 mb-3">
                  <img
                    src={assetUrl(MERCHANT_PROFILE.logo)}
                    alt={MERCHANT_PROFILE.name}
                    className="w-8 h-8 object-contain drop-shadow-[0_2px_6px_rgba(0,0,0,0.3)]"
                  />
                  <div>
                    <div className="text-[13px] font-extrabold tracking-[-0.02em]">
                      BERKELANA PADEL CLUB
                    </div>
                    <div className="text-[10px] font-semibold opacity-75">
                      COURT &amp; LOUNGE
                    </div>
                  </div>
                </div>
                <div className="relative z-10 grid grid-cols-4 gap-2">
                  {[1, 2, 3, 4].map((n) => (
                    <div
                      key={n}
                      className={`aspect-square rounded-full flex items-center justify-center ${
                        n <= 3
                          ? "border-[1.6px] border-white/90 bg-white/25 backdrop-blur-md"
                          : "border-[1.6px] border-dashed border-white/40"
                      }`}
                    >
                      {n <= 3 &&
                        (stampCustomImg ? (
                          <img
                            src={stampCustomImg}
                            alt="Stamp"
                            className="w-6 h-6 object-contain"
                          />
                        ) : (
                          <span className="text-[20px]">{stampGraphic}</span>
                        ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 1. Banner Ads Image */}
            <div className="bg-white rounded-[22px] p-4 border border-[#111113]/[0.06] shadow-[0_4px_14px_rgba(0,0,0,0.04)]">
              <div className="flex items-center justify-between mb-2.5">
                <div>
                  <div className="text-[14px] font-extrabold text-[#111113]">
                    Banner Ads
                  </div>
                  <div className="text-[11.5px] font-medium text-[#8E8E93]">
                    Displayed on Customer Home &amp; Offers
                  </div>
                </div>
                <label className="px-3 py-1.5 rounded-full bg-[#111113] text-white text-[11.5px] font-bold cursor-pointer active:scale-95">
                  Upload
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      handleFileChange(e, (url) => {
                        setBannerAdImg(url);
                        showToast("Banner Ads updated!");
                      })
                    }
                  />
                </label>
              </div>
              <div
                className="h-28 rounded-2xl bg-cover bg-center mb-2.5 border border-[#111113]/[0.06]"
                style={{ backgroundImage: `url('${assetUrl(bannerAdImg)}')` }}
              />
              <div className="flex gap-2">
                {[
                  "/assets/vouchers/reclub-thumb.jpg",
                  "/assets/vouchers/sore-thumb.jpg",
                  "/assets/vouchers/burgerz-thumb.jpg",
                ].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      setBannerAdImg(preset);
                      showToast("Banner preset selected");
                    }}
                    className={`w-12 h-12 rounded-xl bg-cover bg-center border-2 transition-all ${
                      bannerAdImg === preset
                        ? "border-[#111113] scale-105"
                        : "border-transparent opacity-70"
                    }`}
                    style={{ backgroundImage: `url('${assetUrl(preset)}')` }}
                  />
                ))}
              </div>
            </div>

            {/* 2. Grafis Stamp */}
            <div className="bg-white rounded-[22px] p-4 border border-[#111113]/[0.06] shadow-[0_4px_14px_rgba(0,0,0,0.04)]">
              <div className="flex items-center justify-between mb-2.5">
                <div>
                  <div className="text-[14px] font-extrabold text-[#111113]">
                    Grafis Stamp
                  </div>
                  <div className="text-[11.5px] font-medium text-[#8E8E93]">
                    Icon or custom PNG inside each stamp slot
                  </div>
                </div>
                <label className="px-3 py-1.5 rounded-full bg-[#111113] text-white text-[11.5px] font-bold cursor-pointer active:scale-95">
                  Upload PNG
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      handleFileChange(e, (url) => {
                        setStampCustomImg(url);
                        showToast("Custom stamp graphic uploaded!");
                      })
                    }
                  />
                </label>
              </div>
              <div className="flex flex-wrap gap-2">
                {["🎾", "⚡", "🔥", "🏆", "🍔", "☕", "🫧"].map((icon) => {
                  const selected = !stampCustomImg && stampGraphic === icon;
                  return (
                    <button
                      key={icon}
                      type="button"
                      onClick={() => {
                        setStampCustomImg(null);
                        setStampGraphic(icon);
                        showToast(`Stamp graphic set to ${icon}`);
                      }}
                      className={`w-11 h-11 rounded-2xl text-[22px] flex items-center justify-center border transition-all ${
                        selected
                          ? "bg-[#111113] border-[#111113] scale-105 shadow-sm"
                          : "bg-[#F5F5F7] border-[#111113]/[0.06]"
                      }`}
                    >
                      {icon}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Background Profile / Store */}
            <div className="bg-white rounded-[22px] p-4 border border-[#111113]/[0.06] shadow-[0_4px_14px_rgba(0,0,0,0.04)]">
              <div className="flex items-center justify-between mb-2.5">
                <div>
                  <div className="text-[14px] font-extrabold text-[#111113]">
                    Background Profile
                  </div>
                  <div className="text-[11.5px] font-medium text-[#8E8E93]">
                    Storefront / interior photo behind profile &amp; card
                  </div>
                </div>
                <label className="px-3 py-1.5 rounded-full bg-[#111113] text-white text-[11.5px] font-bold cursor-pointer active:scale-95">
                  Upload
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      handleFileChange(e, (url) => {
                        setProfileBgImg(url);
                        showToast("Profile background updated!");
                      })
                    }
                  />
                </label>
              </div>
              <div
                className="h-28 rounded-2xl bg-cover bg-center mb-2.5 border border-[#111113]/[0.06]"
                style={{ backgroundImage: `url('${assetUrl(profileBgImg)}')` }}
              />
              <div className="flex gap-2">
                {[
                  "/assets/stores/reclub-store.jpg",
                  "/assets/stores/sore-store.jpg",
                  "/assets/stores/burgerz-store.jpg",
                ].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      setProfileBgImg(preset);
                      showToast("Store background selected");
                    }}
                    className={`w-12 h-12 rounded-xl bg-cover bg-center border-2 transition-all ${
                      profileBgImg === preset
                        ? "border-[#111113] scale-105"
                        : "border-transparent opacity-70"
                    }`}
                    style={{ backgroundImage: `url('${assetUrl(preset)}')` }}
                  />
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                showToast("All brand visuals saved!");
                switchTab("dashboard");
              }}
              className="w-full h-12 rounded-2xl bg-[#111113] text-white text-[14px] font-bold shadow-[0_8px_20px_rgba(17,17,19,0.18)] active:scale-[0.98]"
            >
              Save &amp; Apply Changes
            </button>
          </div>
        </section>
      )}

      {/* ==================== TAB 2: OFFERS & MILESTONES ==================== */}
      {activeTab === "offers" && (
        <section className="animate-fade-slide" aria-label="Manage Stamp Offers">
          <div className="px-5 pt-[18px] pb-3.5 flex items-center justify-between">
            <div>
              <h1 className="text-[30px] font-extrabold tracking-[-0.04em] leading-[1.1]">
                Stamp Offers
              </h1>
              <p className="mt-1 text-[13.5px] font-medium text-[#6E6E73]">
                Configure milestone &amp; grand rewards
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowNewOfferModal(true)}
              aria-label="Create new offer"
              className="w-[38px] h-[38px] rounded-full bg-[#111113] text-white flex items-center justify-center shadow-[0_4px_14px_rgba(0,0,0,0.08)] active:scale-92"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </button>
          </div>

          <div className="px-5 pt-1 pb-5 flex flex-col gap-3">
            {offers.map((offer) => (
              <div
                key={offer.id}
                className="bg-white rounded-[22px] p-4 border border-[#111113]/[0.06] shadow-[0_4px_14px_rgba(0,0,0,0.04)] flex flex-col gap-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold tracking-[0.03em] mb-1.5 ${
                        offer.isGrand
                          ? "bg-[#111113] text-[#FDE047]"
                          : "bg-[#FEF9C3] text-[#854D0E]"
                      }`}
                    >
                      {offer.categoryTag}
                    </span>
                    <div className="text-[17px] font-extrabold tracking-[-0.025em] text-[#111113]">
                      {offer.title}
                    </div>
                    <div className="text-[12.5px] font-bold text-[#0071E3] mt-0.5">
                      with {offer.stampsRequired} stamps {offer.minSpend}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleToggleOffer(offer.id)}
                    aria-label={`Toggle ${offer.title}`}
                    className={`w-12 h-7 rounded-full p-1 transition-colors shrink-0 ${
                      offer.active ? "bg-[#1FA958]" : "bg-[#D1D1D6]"
                    }`}
                  >
                    <span
                      className={`block w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                        offer.active ? "translate-x-5" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>

                <div className="pt-2.5 border-t border-dashed border-[#111113]/10 flex items-center justify-between text-[12px] font-semibold text-[#6E6E73]">
                  <span>{offer.claimedCount}x redeemed by members</span>
                  <span className={offer.active ? "text-[#158042]" : "text-[#8E8E93]"}>
                    {offer.active ? "● Live on Customer App" : "Paused"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ==================== TAB 5: BRAND & VISUAL SETTINGS ==================== */}
      {activeTab === "settings" && (
        <section className="animate-fade-slide" aria-label="Brand & Visual Settings">
          <div className="px-5 pt-[18px] pb-3.5 flex items-center justify-between">
            <div>
              <h1 className="text-[28px] font-extrabold tracking-[-0.04em] leading-[1.1]">
                Brand Studio
              </h1>
              <p className="mt-1 text-[13px] font-medium text-[#6E6E73]">
                Customize Banner Ads, Stamp Graphic &amp; Profile Bg
              </p>
            </div>
            <button
              type="button"
              onClick={() => switchTab("dashboard")}
              className="px-3 py-1.5 rounded-full bg-white border border-[#111113]/[0.08] text-[12px] font-bold text-[#111113]"
            >
              Done
            </button>
          </div>

          <div className="px-5 pb-6 flex flex-col gap-4">
            {/* Live Stamp Card Preview */}
            <div>
              <div className="text-[12px] font-bold text-[#6E6E73] mb-2">
                Live Stamp Card Preview
              </div>
              <div
                className="relative rounded-[24px] p-4 text-white overflow-hidden shadow-[0_10px_28px_rgba(0,0,0,0.12)]"
                style={{
                  background: "linear-gradient(155deg, #141416 0%, #27272A 100%)",
                }}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center opacity-[0.24] mix-blend-luminosity pointer-events-none"
                  style={{ backgroundImage: `url('${assetUrl(profileBgImg)}')` }}
                />
                <div className="relative z-10 flex items-center gap-2.5 mb-3">
                  <img
                    src={assetUrl(MERCHANT_PROFILE.logo)}
                    alt={MERCHANT_PROFILE.name}
                    className="w-8 h-8 object-contain drop-shadow-[0_2px_6px_rgba(0,0,0,0.3)]"
                  />
                  <div>
                    <div className="text-[13px] font-extrabold tracking-[-0.02em]">
                      BERKELANA PADEL CLUB
                    </div>
                    <div className="text-[10px] font-semibold opacity-75">
                      COURT &amp; LOUNGE
                    </div>
                  </div>
                </div>
                <div className="relative z-10 grid grid-cols-4 gap-2">
                  {[1, 2, 3, 4].map((n) => (
                    <div
                      key={n}
                      className={`aspect-square rounded-full flex items-center justify-center ${
                        n <= 3
                          ? "border-[1.6px] border-white/90 bg-white/25 backdrop-blur-md"
                          : "border-[1.6px] border-dashed border-white/40"
                      }`}
                    >
                      {n <= 3 &&
                        (stampCustomImg ? (
                          <img
                            src={stampCustomImg}
                            alt="Stamp"
                            className="w-6 h-6 object-contain"
                          />
                        ) : (
                          <span className="text-[20px]">{stampGraphic}</span>
                        ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 1. Banner Ads Image */}
            <div className="bg-white rounded-[22px] p-4 border border-[#111113]/[0.06] shadow-[0_4px_14px_rgba(0,0,0,0.04)]">
              <div className="flex items-center justify-between mb-2.5">
                <div>
                  <div className="text-[14px] font-extrabold text-[#111113]">
                    Banner Ads
                  </div>
                  <div className="text-[11.5px] font-medium text-[#8E8E93]">
                    Displayed on Customer Home &amp; Offers
                  </div>
                </div>
                <label className="px-3 py-1.5 rounded-full bg-[#111113] text-white text-[11.5px] font-bold cursor-pointer active:scale-95">
                  Upload
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      handleFileChange(e, (url) => {
                        setBannerAdImg(url);
                        showToast("Banner Ads updated!");
                      })
                    }
                  />
                </label>
              </div>
              <div
                className="h-28 rounded-2xl bg-cover bg-center mb-2.5 border border-[#111113]/[0.06]"
                style={{ backgroundImage: `url('${assetUrl(bannerAdImg)}')` }}
              />
              <div className="flex gap-2">
                {[
                  "/assets/vouchers/reclub-thumb.jpg",
                  "/assets/vouchers/sore-thumb.jpg",
                  "/assets/vouchers/burgerz-thumb.jpg",
                ].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      setBannerAdImg(preset);
                      showToast("Banner preset selected");
                    }}
                    className={`w-12 h-12 rounded-xl bg-cover bg-center border-2 transition-all ${
                      bannerAdImg === preset
                        ? "border-[#111113] scale-105"
                        : "border-transparent opacity-70"
                    }`}
                    style={{ backgroundImage: `url('${assetUrl(preset)}')` }}
                  />
                ))}
              </div>
            </div>

            {/* 2. Grafis Stamp */}
            <div className="bg-white rounded-[22px] p-4 border border-[#111113]/[0.06] shadow-[0_4px_14px_rgba(0,0,0,0.04)]">
              <div className="flex items-center justify-between mb-2.5">
                <div>
                  <div className="text-[14px] font-extrabold text-[#111113]">
                    Grafis Stamp
                  </div>
                  <div className="text-[11.5px] font-medium text-[#8E8E93]">
                    Icon or custom PNG inside each stamp slot
                  </div>
                </div>
                <label className="px-3 py-1.5 rounded-full bg-[#111113] text-white text-[11.5px] font-bold cursor-pointer active:scale-95">
                  Upload PNG
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      handleFileChange(e, (url) => {
                        setStampCustomImg(url);
                        showToast("Custom stamp graphic uploaded!");
                      })
                    }
                  />
                </label>
              </div>
              <div className="flex flex-wrap gap-2">
                {["🎾", "⚡", "🔥", "🏆", "🍔", "☕", "🫧"].map((icon) => {
                  const selected = !stampCustomImg && stampGraphic === icon;
                  return (
                    <button
                      key={icon}
                      type="button"
                      onClick={() => {
                        setStampCustomImg(null);
                        setStampGraphic(icon);
                        showToast(`Stamp graphic set to ${icon}`);
                      }}
                      className={`w-11 h-11 rounded-2xl text-[22px] flex items-center justify-center border transition-all ${
                        selected
                          ? "bg-[#111113] border-[#111113] scale-105 shadow-sm"
                          : "bg-[#F5F5F7] border-[#111113]/[0.06]"
                      }`}
                    >
                      {icon}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Background Profile / Store */}
            <div className="bg-white rounded-[22px] p-4 border border-[#111113]/[0.06] shadow-[0_4px_14px_rgba(0,0,0,0.04)]">
              <div className="flex items-center justify-between mb-2.5">
                <div>
                  <div className="text-[14px] font-extrabold text-[#111113]">
                    Background Profile
                  </div>
                  <div className="text-[11.5px] font-medium text-[#8E8E93]">
                    Storefront / interior photo behind profile &amp; card
                  </div>
                </div>
                <label className="px-3 py-1.5 rounded-full bg-[#111113] text-white text-[11.5px] font-bold cursor-pointer active:scale-95">
                  Upload
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      handleFileChange(e, (url) => {
                        setProfileBgImg(url);
                        showToast("Profile background updated!");
                      })
                    }
                  />
                </label>
              </div>
              <div
                className="h-28 rounded-2xl bg-cover bg-center mb-2.5 border border-[#111113]/[0.06]"
                style={{ backgroundImage: `url('${assetUrl(profileBgImg)}')` }}
              />
              <div className="flex gap-2">
                {[
                  "/assets/stores/reclub-store.jpg",
                  "/assets/stores/sore-store.jpg",
                  "/assets/stores/burgerz-store.jpg",
                ].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      setProfileBgImg(preset);
                      showToast("Store background selected");
                    }}
                    className={`w-12 h-12 rounded-xl bg-cover bg-center border-2 transition-all ${
                      profileBgImg === preset
                        ? "border-[#111113] scale-105"
                        : "border-transparent opacity-70"
                    }`}
                    style={{ backgroundImage: `url('${assetUrl(preset)}')` }}
                  />
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                showToast("All brand visuals saved!");
                switchTab("dashboard");
              }}
              className="w-full h-12 rounded-2xl bg-[#111113] text-white text-[14px] font-bold shadow-[0_8px_20px_rgba(17,17,19,0.18)] active:scale-[0.98]"
            >
              Save &amp; Apply Changes
            </button>
          </div>
        </section>
      )}

      {/* ==================== TAB 3: CASHIER SCAN QR ==================== */}
      {activeTab === "scan" && (
        <section className="animate-fade-slide" aria-label="Cashier Scan QR">
          <div className="px-5 pt-[18px] pb-3.5">
            <h1 className="text-[30px] font-extrabold tracking-[-0.04em] leading-[1.1]">
              Scan Customer
            </h1>
            <p className="mt-1 text-[13.5px] font-medium text-[#6E6E73]">
              Scan Merchie Pass to issue stamps or redeem
            </p>
          </div>

          <div className="px-5">
            <div className="bg-[#141416] rounded-[28px] p-5 text-white shadow-[0_12px_32px_rgba(0,0,0,0.12)]">
              <div
                className="relative h-[220px] rounded-[20px] flex items-end justify-center p-4 overflow-hidden"
                style={{
                  background: "radial-gradient(circle at center, #25252B, #101012)",
                }}
              >
                <span className="absolute top-5 left-5 w-7 h-7 border-t-[3px] border-l-[3px] border-white rounded-tl-[10px]" />
                <span className="absolute top-5 right-5 w-7 h-7 border-t-[3px] border-r-[3px] border-white rounded-tr-[10px]" />
                <span className="absolute bottom-10 left-5 w-7 h-7 border-b-[3px] border-l-[3px] border-white rounded-bl-[10px]" />
                <span className="absolute bottom-10 right-5 w-7 h-7 border-b-[3px] border-r-[3px] border-white rounded-br-[10px]" />
                <div
                  className="absolute left-8 right-8 h-0.5 animate-scan-beam"
                  style={{
                    background: "linear-gradient(90deg, transparent, #0071E3, transparent)",
                    boxShadow: "0 0 12px #0071E3",
                  }}
                />
                <p className="text-[12px] font-medium text-white/75 text-center">
                  Detected: Toby Pratama (MRC-8841-TOBY)
                </p>
              </div>

              <div className="mt-4 flex flex-col gap-2.5">
                <div>
                  <label className="block text-[11px] font-bold text-white/65 mb-1">
                    Transaction Item
                  </label>
                  <input
                    type="text"
                    value={scanItem}
                    onChange={(e) => setScanItem(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl bg-white/10 border border-white/15 text-[13px] font-semibold text-white outline-none focus:border-white/40"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-white/65 mb-1">
                    Transaction Amount (Min. Rp 200rb)
                  </label>
                  <input
                    type="text"
                    value={scanAmount}
                    onChange={(e) => setScanAmount(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl bg-white/10 border border-white/15 text-[13px] font-semibold text-white outline-none focus:border-white/40 tabular-nums"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={handleIssueStampToToby}
                className="w-full mt-4 h-[46px] rounded-[14px] bg-white text-[#111113] text-[13.5px] font-extrabold transition-transform active:scale-[0.97]"
              >
                Issue +1 Stamp to Toby
              </button>
            </div>
          </div>
        </section>
      )}

      {/* ==================== TAB 5: BRAND & VISUAL SETTINGS ==================== */}
      {activeTab === "settings" && (
        <section className="animate-fade-slide" aria-label="Brand & Visual Settings">
          <div className="px-5 pt-[18px] pb-3.5 flex items-center justify-between">
            <div>
              <h1 className="text-[28px] font-extrabold tracking-[-0.04em] leading-[1.1]">
                Brand Studio
              </h1>
              <p className="mt-1 text-[13px] font-medium text-[#6E6E73]">
                Customize Banner Ads, Stamp Graphic &amp; Profile Bg
              </p>
            </div>
            <button
              type="button"
              onClick={() => switchTab("dashboard")}
              className="px-3 py-1.5 rounded-full bg-white border border-[#111113]/[0.08] text-[12px] font-bold text-[#111113]"
            >
              Done
            </button>
          </div>

          <div className="px-5 pb-6 flex flex-col gap-4">
            {/* Live Stamp Card Preview */}
            <div>
              <div className="text-[12px] font-bold text-[#6E6E73] mb-2">
                Live Stamp Card Preview
              </div>
              <div
                className="relative rounded-[24px] p-4 text-white overflow-hidden shadow-[0_10px_28px_rgba(0,0,0,0.12)]"
                style={{
                  background: "linear-gradient(155deg, #141416 0%, #27272A 100%)",
                }}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center opacity-[0.24] mix-blend-luminosity pointer-events-none"
                  style={{ backgroundImage: `url('${assetUrl(profileBgImg)}')` }}
                />
                <div className="relative z-10 flex items-center gap-2.5 mb-3">
                  <img
                    src={assetUrl(MERCHANT_PROFILE.logo)}
                    alt={MERCHANT_PROFILE.name}
                    className="w-8 h-8 object-contain drop-shadow-[0_2px_6px_rgba(0,0,0,0.3)]"
                  />
                  <div>
                    <div className="text-[13px] font-extrabold tracking-[-0.02em]">
                      BERKELANA PADEL CLUB
                    </div>
                    <div className="text-[10px] font-semibold opacity-75">
                      COURT &amp; LOUNGE
                    </div>
                  </div>
                </div>
                <div className="relative z-10 grid grid-cols-4 gap-2">
                  {[1, 2, 3, 4].map((n) => (
                    <div
                      key={n}
                      className={`aspect-square rounded-full flex items-center justify-center ${
                        n <= 3
                          ? "border-[1.6px] border-white/90 bg-white/25 backdrop-blur-md"
                          : "border-[1.6px] border-dashed border-white/40"
                      }`}
                    >
                      {n <= 3 &&
                        (stampCustomImg ? (
                          <img
                            src={stampCustomImg}
                            alt="Stamp"
                            className="w-6 h-6 object-contain"
                          />
                        ) : (
                          <span className="text-[20px]">{stampGraphic}</span>
                        ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 1. Banner Ads Image */}
            <div className="bg-white rounded-[22px] p-4 border border-[#111113]/[0.06] shadow-[0_4px_14px_rgba(0,0,0,0.04)]">
              <div className="flex items-center justify-between mb-2.5">
                <div>
                  <div className="text-[14px] font-extrabold text-[#111113]">
                    Banner Ads
                  </div>
                  <div className="text-[11.5px] font-medium text-[#8E8E93]">
                    Displayed on Customer Home &amp; Offers
                  </div>
                </div>
                <label className="px-3 py-1.5 rounded-full bg-[#111113] text-white text-[11.5px] font-bold cursor-pointer active:scale-95">
                  Upload
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      handleFileChange(e, (url) => {
                        setBannerAdImg(url);
                        showToast("Banner Ads updated!");
                      })
                    }
                  />
                </label>
              </div>
              <div
                className="h-28 rounded-2xl bg-cover bg-center mb-2.5 border border-[#111113]/[0.06]"
                style={{ backgroundImage: `url('${assetUrl(bannerAdImg)}')` }}
              />
              <div className="flex gap-2">
                {[
                  "/assets/vouchers/reclub-thumb.jpg",
                  "/assets/vouchers/sore-thumb.jpg",
                  "/assets/vouchers/burgerz-thumb.jpg",
                ].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      setBannerAdImg(preset);
                      showToast("Banner preset selected");
                    }}
                    className={`w-12 h-12 rounded-xl bg-cover bg-center border-2 transition-all ${
                      bannerAdImg === preset
                        ? "border-[#111113] scale-105"
                        : "border-transparent opacity-70"
                    }`}
                    style={{ backgroundImage: `url('${assetUrl(preset)}')` }}
                  />
                ))}
              </div>
            </div>

            {/* 2. Grafis Stamp */}
            <div className="bg-white rounded-[22px] p-4 border border-[#111113]/[0.06] shadow-[0_4px_14px_rgba(0,0,0,0.04)]">
              <div className="flex items-center justify-between mb-2.5">
                <div>
                  <div className="text-[14px] font-extrabold text-[#111113]">
                    Grafis Stamp
                  </div>
                  <div className="text-[11.5px] font-medium text-[#8E8E93]">
                    Icon or custom PNG inside each stamp slot
                  </div>
                </div>
                <label className="px-3 py-1.5 rounded-full bg-[#111113] text-white text-[11.5px] font-bold cursor-pointer active:scale-95">
                  Upload PNG
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      handleFileChange(e, (url) => {
                        setStampCustomImg(url);
                        showToast("Custom stamp graphic uploaded!");
                      })
                    }
                  />
                </label>
              </div>
              <div className="flex flex-wrap gap-2">
                {["🎾", "⚡", "🔥", "🏆", "🍔", "☕", "🫧"].map((icon) => {
                  const selected = !stampCustomImg && stampGraphic === icon;
                  return (
                    <button
                      key={icon}
                      type="button"
                      onClick={() => {
                        setStampCustomImg(null);
                        setStampGraphic(icon);
                        showToast(`Stamp graphic set to ${icon}`);
                      }}
                      className={`w-11 h-11 rounded-2xl text-[22px] flex items-center justify-center border transition-all ${
                        selected
                          ? "bg-[#111113] border-[#111113] scale-105 shadow-sm"
                          : "bg-[#F5F5F7] border-[#111113]/[0.06]"
                      }`}
                    >
                      {icon}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Background Profile / Store */}
            <div className="bg-white rounded-[22px] p-4 border border-[#111113]/[0.06] shadow-[0_4px_14px_rgba(0,0,0,0.04)]">
              <div className="flex items-center justify-between mb-2.5">
                <div>
                  <div className="text-[14px] font-extrabold text-[#111113]">
                    Background Profile
                  </div>
                  <div className="text-[11.5px] font-medium text-[#8E8E93]">
                    Storefront / interior photo behind profile &amp; card
                  </div>
                </div>
                <label className="px-3 py-1.5 rounded-full bg-[#111113] text-white text-[11.5px] font-bold cursor-pointer active:scale-95">
                  Upload
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      handleFileChange(e, (url) => {
                        setProfileBgImg(url);
                        showToast("Profile background updated!");
                      })
                    }
                  />
                </label>
              </div>
              <div
                className="h-28 rounded-2xl bg-cover bg-center mb-2.5 border border-[#111113]/[0.06]"
                style={{ backgroundImage: `url('${assetUrl(profileBgImg)}')` }}
              />
              <div className="flex gap-2">
                {[
                  "/assets/stores/reclub-store.jpg",
                  "/assets/stores/sore-store.jpg",
                  "/assets/stores/burgerz-store.jpg",
                ].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      setProfileBgImg(preset);
                      showToast("Store background selected");
                    }}
                    className={`w-12 h-12 rounded-xl bg-cover bg-center border-2 transition-all ${
                      profileBgImg === preset
                        ? "border-[#111113] scale-105"
                        : "border-transparent opacity-70"
                    }`}
                    style={{ backgroundImage: `url('${assetUrl(preset)}')` }}
                  />
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                showToast("All brand visuals saved!");
                switchTab("dashboard");
              }}
              className="w-full h-12 rounded-2xl bg-[#111113] text-white text-[14px] font-bold shadow-[0_8px_20px_rgba(17,17,19,0.18)] active:scale-[0.98]"
            >
              Save &amp; Apply Changes
            </button>
          </div>
        </section>
      )}

      {/* ==================== TAB 4: LOYALTY MEMBERS ==================== */}
      {activeTab === "customers" && (
        <section className="animate-fade-slide" aria-label="Loyalty Members">
          <div className="px-5 pt-[18px] pb-3.5">
            <h1 className="text-[30px] font-extrabold tracking-[-0.04em] leading-[1.1]">
              Members
            </h1>
            <p className="mt-1 text-[13.5px] font-medium text-[#6E6E73]">
              Customers collecting stamps at {MERCHANT_PROFILE.shortName}
            </p>
          </div>

          <div className="px-5 pt-1 pb-5 flex flex-col gap-3">
            {customers.map((c) => {
              const pct = Math.round((c.stamps / c.totalStamps) * 100);
              return (
                <div
                  key={c.id}
                  className="bg-white rounded-[22px] p-4 border border-[#111113]/[0.06] shadow-[0_4px_14px_rgba(0,0,0,0.04)]"
                >
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-10 h-10 rounded-full bg-[#111113] text-white text-[13px] font-extrabold flex items-center justify-center">
                        {c.initials}
                      </div>
                      <div>
                        <div className="text-[14px] font-extrabold text-[#111113] flex items-center gap-1.5">
                          {c.name}
                          <span className="px-2 py-0.5 rounded-full bg-[#FFF6DC] text-[#9A6700] text-[9.5px] font-extrabold">
                            {c.tier}
                          </span>
                        </div>
                        <div className="text-[11.5px] font-medium text-[#8E8E93]">
                          Last visit: {c.lastVisit}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[13px] font-extrabold text-[#111113] tabular-nums">
                        {c.stamps}/{c.totalStamps}
                      </div>
                      <div className="text-[10.5px] font-semibold text-[#8E8E93]">
                        Stamps
                      </div>
                    </div>
                  </div>

                  <div className="w-full h-2 rounded-full bg-[#F5F5F7] overflow-hidden mb-2.5">
                    <div
                      className="h-full rounded-full bg-[#111113] transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-[11.5px] font-semibold text-[#6E6E73]">
                    <span>Lifetime spend: {c.totalSpend}</span>
                    <button
                      type="button"
                      onClick={() => switchTab("scan")}
                      className="text-[#0071E3] font-bold"
                    >
                      + Issue Stamp
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* ==================== TAB 5: BRAND & VISUAL SETTINGS ==================== */}
      {activeTab === "settings" && (
        <section className="animate-fade-slide" aria-label="Brand & Visual Settings">
          <div className="px-5 pt-[18px] pb-3.5 flex items-center justify-between">
            <div>
              <h1 className="text-[28px] font-extrabold tracking-[-0.04em] leading-[1.1]">
                Brand Studio
              </h1>
              <p className="mt-1 text-[13px] font-medium text-[#6E6E73]">
                Customize Banner Ads, Stamp Graphic &amp; Profile Bg
              </p>
            </div>
            <button
              type="button"
              onClick={() => switchTab("dashboard")}
              className="px-3 py-1.5 rounded-full bg-white border border-[#111113]/[0.08] text-[12px] font-bold text-[#111113]"
            >
              Done
            </button>
          </div>

          <div className="px-5 pb-6 flex flex-col gap-4">
            {/* Live Stamp Card Preview */}
            <div>
              <div className="text-[12px] font-bold text-[#6E6E73] mb-2">
                Live Stamp Card Preview
              </div>
              <div
                className="relative rounded-[24px] p-4 text-white overflow-hidden shadow-[0_10px_28px_rgba(0,0,0,0.12)]"
                style={{
                  background: "linear-gradient(155deg, #141416 0%, #27272A 100%)",
                }}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center opacity-[0.24] mix-blend-luminosity pointer-events-none"
                  style={{ backgroundImage: `url('${assetUrl(profileBgImg)}')` }}
                />
                <div className="relative z-10 flex items-center gap-2.5 mb-3">
                  <img
                    src={assetUrl(MERCHANT_PROFILE.logo)}
                    alt={MERCHANT_PROFILE.name}
                    className="w-8 h-8 object-contain drop-shadow-[0_2px_6px_rgba(0,0,0,0.3)]"
                  />
                  <div>
                    <div className="text-[13px] font-extrabold tracking-[-0.02em]">
                      BERKELANA PADEL CLUB
                    </div>
                    <div className="text-[10px] font-semibold opacity-75">
                      COURT &amp; LOUNGE
                    </div>
                  </div>
                </div>
                <div className="relative z-10 grid grid-cols-4 gap-2">
                  {[1, 2, 3, 4].map((n) => (
                    <div
                      key={n}
                      className={`aspect-square rounded-full flex items-center justify-center ${
                        n <= 3
                          ? "border-[1.6px] border-white/90 bg-white/25 backdrop-blur-md"
                          : "border-[1.6px] border-dashed border-white/40"
                      }`}
                    >
                      {n <= 3 &&
                        (stampCustomImg ? (
                          <img
                            src={stampCustomImg}
                            alt="Stamp"
                            className="w-6 h-6 object-contain"
                          />
                        ) : (
                          <span className="text-[20px]">{stampGraphic}</span>
                        ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 1. Banner Ads Image */}
            <div className="bg-white rounded-[22px] p-4 border border-[#111113]/[0.06] shadow-[0_4px_14px_rgba(0,0,0,0.04)]">
              <div className="flex items-center justify-between mb-2.5">
                <div>
                  <div className="text-[14px] font-extrabold text-[#111113]">
                    Banner Ads
                  </div>
                  <div className="text-[11.5px] font-medium text-[#8E8E93]">
                    Displayed on Customer Home &amp; Offers
                  </div>
                </div>
                <label className="px-3 py-1.5 rounded-full bg-[#111113] text-white text-[11.5px] font-bold cursor-pointer active:scale-95">
                  Upload
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      handleFileChange(e, (url) => {
                        setBannerAdImg(url);
                        showToast("Banner Ads updated!");
                      })
                    }
                  />
                </label>
              </div>
              <div
                className="h-28 rounded-2xl bg-cover bg-center mb-2.5 border border-[#111113]/[0.06]"
                style={{ backgroundImage: `url('${assetUrl(bannerAdImg)}')` }}
              />
              <div className="flex gap-2">
                {[
                  "/assets/vouchers/reclub-thumb.jpg",
                  "/assets/vouchers/sore-thumb.jpg",
                  "/assets/vouchers/burgerz-thumb.jpg",
                ].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      setBannerAdImg(preset);
                      showToast("Banner preset selected");
                    }}
                    className={`w-12 h-12 rounded-xl bg-cover bg-center border-2 transition-all ${
                      bannerAdImg === preset
                        ? "border-[#111113] scale-105"
                        : "border-transparent opacity-70"
                    }`}
                    style={{ backgroundImage: `url('${assetUrl(preset)}')` }}
                  />
                ))}
              </div>
            </div>

            {/* 2. Grafis Stamp */}
            <div className="bg-white rounded-[22px] p-4 border border-[#111113]/[0.06] shadow-[0_4px_14px_rgba(0,0,0,0.04)]">
              <div className="flex items-center justify-between mb-2.5">
                <div>
                  <div className="text-[14px] font-extrabold text-[#111113]">
                    Grafis Stamp
                  </div>
                  <div className="text-[11.5px] font-medium text-[#8E8E93]">
                    Icon or custom PNG inside each stamp slot
                  </div>
                </div>
                <label className="px-3 py-1.5 rounded-full bg-[#111113] text-white text-[11.5px] font-bold cursor-pointer active:scale-95">
                  Upload PNG
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      handleFileChange(e, (url) => {
                        setStampCustomImg(url);
                        showToast("Custom stamp graphic uploaded!");
                      })
                    }
                  />
                </label>
              </div>
              <div className="flex flex-wrap gap-2">
                {["🎾", "⚡", "🔥", "🏆", "🍔", "☕", "🫧"].map((icon) => {
                  const selected = !stampCustomImg && stampGraphic === icon;
                  return (
                    <button
                      key={icon}
                      type="button"
                      onClick={() => {
                        setStampCustomImg(null);
                        setStampGraphic(icon);
                        showToast(`Stamp graphic set to ${icon}`);
                      }}
                      className={`w-11 h-11 rounded-2xl text-[22px] flex items-center justify-center border transition-all ${
                        selected
                          ? "bg-[#111113] border-[#111113] scale-105 shadow-sm"
                          : "bg-[#F5F5F7] border-[#111113]/[0.06]"
                      }`}
                    >
                      {icon}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Background Profile / Store */}
            <div className="bg-white rounded-[22px] p-4 border border-[#111113]/[0.06] shadow-[0_4px_14px_rgba(0,0,0,0.04)]">
              <div className="flex items-center justify-between mb-2.5">
                <div>
                  <div className="text-[14px] font-extrabold text-[#111113]">
                    Background Profile
                  </div>
                  <div className="text-[11.5px] font-medium text-[#8E8E93]">
                    Storefront / interior photo behind profile &amp; card
                  </div>
                </div>
                <label className="px-3 py-1.5 rounded-full bg-[#111113] text-white text-[11.5px] font-bold cursor-pointer active:scale-95">
                  Upload
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      handleFileChange(e, (url) => {
                        setProfileBgImg(url);
                        showToast("Profile background updated!");
                      })
                    }
                  />
                </label>
              </div>
              <div
                className="h-28 rounded-2xl bg-cover bg-center mb-2.5 border border-[#111113]/[0.06]"
                style={{ backgroundImage: `url('${assetUrl(profileBgImg)}')` }}
              />
              <div className="flex gap-2">
                {[
                  "/assets/stores/reclub-store.jpg",
                  "/assets/stores/sore-store.jpg",
                  "/assets/stores/burgerz-store.jpg",
                ].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      setProfileBgImg(preset);
                      showToast("Store background selected");
                    }}
                    className={`w-12 h-12 rounded-xl bg-cover bg-center border-2 transition-all ${
                      profileBgImg === preset
                        ? "border-[#111113] scale-105"
                        : "border-transparent opacity-70"
                    }`}
                    style={{ backgroundImage: `url('${assetUrl(preset)}')` }}
                  />
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                showToast("All brand visuals saved!");
                switchTab("dashboard");
              }}
              className="w-full h-12 rounded-2xl bg-[#111113] text-white text-[14px] font-bold shadow-[0_8px_20px_rgba(17,17,19,0.18)] active:scale-[0.98]"
            >
              Save &amp; Apply Changes
            </button>
          </div>
        </section>
      )}

      {/* ==================== NEW OFFER BOTTOM SHEET ==================== */}
      {showNewOfferModal && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowNewOfferModal(false);
          }}
          className="absolute inset-0 bg-[#111113]/36 backdrop-blur-[4px] z-40 flex items-end animate-fade-slide"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handleCreateOffer}
            className="w-full bg-white rounded-t-[30px] px-[22px] pt-2.5 pb-7 shadow-[0_-12px_40px_rgba(0,0,0,0.14)]"
          >
            <div className="w-[38px] h-[4.5px] rounded-full bg-[#111113]/14 mx-auto mb-4" />
            <h2 className="text-[20px] font-extrabold tracking-[-0.03em] mb-3.5">
              New Stamp Offer
            </h2>

            <div className="flex flex-col gap-3 mb-5">
              <div>
                <label className="block text-[11.5px] font-bold text-[#6E6E73] mb-1">
                  Reward Title
                </label>
                <input
                  type="text"
                  placeholder="e.g. Free Iced Matcha / Free 1-Hr Court"
                  value={newOfferTitle}
                  onChange={(e) => setNewOfferTitle(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-2xl bg-[#F5F5F7] text-[13.5px] font-semibold text-[#111113] outline-none"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[11.5px] font-bold text-[#6E6E73] mb-1">
                    Stamps Needed
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="12"
                    value={newOfferStamps}
                    onChange={(e) => setNewOfferStamps(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-2xl bg-[#F5F5F7] text-[13.5px] font-semibold text-[#111113] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11.5px] font-bold text-[#6E6E73] mb-1">
                    Min. Spend
                  </label>
                  <input
                    type="text"
                    value={newOfferMinSpend}
                    onChange={(e) => setNewOfferMinSpend(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-2xl bg-[#F5F5F7] text-[13.5px] font-semibold text-[#111113] outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => setShowNewOfferModal(false)}
                className="h-12 px-5 rounded-2xl bg-[#F5F5F7] text-[#111113] text-[14px] font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 h-12 rounded-2xl bg-[#111113] text-white text-[14px] font-bold"
              >
                Publish Offer
              </button>
            </div>
          </form>
        </div>
      )}
    </MerchantShell>
  );
}
