"use client";

import React from "react";
import Link from "next/link";
import {
  CATEGORIES,
  DATE_OPTIONS,
  DISTANCE_OPTIONS,
  type VoucherOffer,
} from "@/data/merchie";

interface MerchantHomeViewProps {
  selectedCategory: string;
  distanceIndex: number;
  dateIndex: number;
  savedIds: Set<string>;
  vouchers: VoucherOffer[];
  onSelectCategory: (id: string) => void;
  onCycleDistance: () => void;
  onCycleDate: () => void;
  onOpenVoucher: (v: VoucherOffer) => void;
  onProfileClick: () => void;
}

const HEIGHT_CLASS: Record<VoucherOffer["height"], string> = {
  tall: "min-h-[176px]",
  medium: "min-h-[146px]",
  compact: "min-h-[120px]",
};

const WEIGHT: Record<VoucherOffer["height"], number> = {
  tall: 3,
  medium: 2,
  compact: 1.4,
};

export function MerchantHomeView({
  selectedCategory,
  distanceIndex,
  dateIndex,
  savedIds,
  vouchers,
  onSelectCategory,
  onCycleDistance,
  onCycleDate,
  onOpenVoucher,
  onProfileClick,
}: MerchantHomeViewProps) {
  const distOpt = DISTANCE_OPTIONS[distanceIndex];
  const dateOpt = DATE_OPTIONS[dateIndex];

  const col1: { v: VoucherOffer; idx: number }[] = [];
  const col2: { v: VoucherOffer; idx: number }[] = [];
  let h1 = 0;
  let h2 = 0;

  vouchers.forEach((v, idx) => {
    if (h1 <= h2) {
      col1.push({ v, idx });
      h1 += WEIGHT[v.height];
    } else {
      col2.push({ v, idx });
      h2 += WEIGHT[v.height];
    }
  });

  const renderCard = (v: VoucherOffer, idx: number) => {
    const isSaved = savedIds.has(v.id);
    return (
      <button
        key={v.id}
        type="button"
        onClick={() => onOpenVoucher(v)}
        style={{ animationDelay: `${idx * 40}ms` }}
        className="w-full text-left animate-card-pop transition-transform active:scale-[0.97]"
      >
        <div
          className={`relative w-full p-2.5 rounded-[20px] shadow-[0_4px_14px_rgba(0,0,0,0.045)] flex flex-col justify-start overflow-hidden bg-cover bg-center ${HEIGHT_CLASS[v.height]}`}
          style={
            v.thumb
              ? { backgroundImage: `url('${v.thumb}')` }
              : { background: v.bg, color: v.textColor }
          }
        >
          <div className="flex items-center justify-between gap-1.5 z-10">
            <span
              className={`inline-flex items-center px-[9px] py-1 rounded-full text-[10.5px] font-bold tracking-[0.01em] backdrop-blur-md ${
                v.darkTag && !v.thumb
                  ? "bg-[#111113]/15 text-white"
                  : "bg-white/85 text-[#111113]"
              }`}
            >
              {v.tag}
            </span>
            <span
              aria-hidden="true"
              className="w-[26px] h-[26px] rounded-full bg-white/85 backdrop-blur-md flex items-center justify-center text-[#111113]"
            >
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill={isSaved ? "#E84A3A" : "none"}
                stroke={isSaved ? "#E84A3A" : "currentColor"}
                strokeWidth="2.2"
              >
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
              </svg>
            </span>
          </div>
        </div>

        <div className="pt-[9px] px-0.5 pb-1">
          <div className="flex items-center justify-between gap-1.5 mb-[3px]">
            <div className="flex items-center gap-1.5 min-w-0">
              {v.logo ? (
                <img
                  src={v.logo}
                  alt={v.merchant}
                  className="w-[22px] h-[22px] object-contain shrink-0 drop-shadow-[0_2px_4px_rgba(0,0,0,0.16)]"
                />
              ) : (
                <span
                  className="w-[22px] h-[22px] rounded-[7px] flex items-center justify-center text-[10px] font-extrabold text-white shrink-0"
                  style={{ background: v.avatarColor }}
                >
                  {v.initials}
                </span>
              )}
              <span className="text-[12.5px] font-bold text-[#111113] tracking-[-0.015em] truncate">
                {v.merchant}
              </span>
            </div>
            <span className="text-[11px] font-semibold text-[#6E6E73] whitespace-nowrap shrink-0 tabular-nums">
              {v.distanceKm.toFixed(1)} km
            </span>
          </div>
          <div className="text-[14px] font-extrabold text-[#111113] tracking-[-0.025em] leading-[1.25]">
            {v.offer}
          </div>
          <div className="text-[12px] font-bold text-[#0071E3] tracking-[-0.01em] mb-[3px]">
            {v.offerSub}
          </div>
          <p className="text-[12px] font-medium text-[#6E6E73] leading-[1.35] tracking-[-0.01em] mb-1">
            {v.title}
          </p>
          <div className="text-[11.5px] font-semibold text-[#8E8E93] tabular-nums">
            {v.dateRange}
          </div>
        </div>
      </button>
    );
  };

  return (
    <section className="animate-fade-slide" aria-label="Merchant Home">
      {/* Top Greeting Header */}
      <div className="px-5 pt-[18px] pb-3.5 flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-[7px] mb-1.5">
            <img
              src="/assets/merchie-logo.png"
              alt="Merchie"
              className="h-[17px] w-auto object-contain block"
            />
            <span className="text-[10px] text-[#8E8E93]">•</span>
            <div className="inline-flex items-center gap-[5px] text-[12px] font-semibold text-[#6E6E73] tracking-[-0.01em]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1FA958] shadow-[0_0_0_3px_rgba(31,169,88,0.16)]" />
              <span>Senopati, Jakarta</span>
            </div>
            <Link
              href="/merchant"
              className="ml-1 px-2 py-0.5 rounded-full bg-[#111113]/[0.06] text-[10px] font-bold text-[#111113] hover:bg-[#111113]/[0.1]"
            >
              Merchant App →
            </Link>
          </div>
          <h1 className="text-[32px] font-extrabold tracking-[-0.04em] leading-[1.08] text-[#111113]">
            Hi Toby
          </h1>
          <p className="mt-1 text-[13.5px] font-medium text-[#6E6E73] tracking-[-0.01em]">
            Discover curated perks around you
          </p>
        </div>

        <button
          type="button"
          onClick={onProfileClick}
          aria-label="Toby's Profile"
          className="relative w-11 h-11 rounded-full bg-gradient-to-br from-[#1D1D1F] to-[#3A3A3C] text-white flex items-center justify-center shadow-[0_4px_14px_rgba(0,0,0,0.045)] shrink-0 mt-1.5 transition-transform active:scale-93"
        >
          <span className="text-[16px] font-bold tracking-[-0.02em]">T</span>
          <span
            title="Gold Member"
            className="absolute right-0 bottom-0 w-3 h-3 rounded-full bg-[#F5B82E] border-[2.5px] border-[#F5F5F7]"
          />
        </button>
      </div>

      {/* Airbnb-style Borderless 3D Category Carousel */}
      <div className="mt-1 border-b border-[#111113]/[0.06]">
        <div
          role="tablist"
          aria-label="Merchant Categories"
          className="flex gap-2 overflow-x-auto px-5 pt-1.5 snap-x snap-proximity no-scrollbar"
        >
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectCategory(cat.id)}
                className={`relative snap-start flex flex-col items-center gap-1.5 px-2 pt-1.5 pb-3 min-w-[76px] rounded-2xl shrink-0 transition-all active:scale-94 ${
                  active ? "opacity-100" : "opacity-60 hover:opacity-90"
                }`}
              >
                <div
                  className={`w-[60px] h-[60px] flex items-center justify-center transition-transform ${
                    active ? "-translate-y-0.5 scale-[1.06]" : ""
                  }`}
                >
                  <img
                    src={cat.iconSrc}
                    alt={cat.label}
                    className="w-[58px] h-[58px] object-contain mix-blend-multiply pointer-events-none"
                  />
                </div>
                <span
                  className={`text-[11.5px] tracking-[-0.01em] whitespace-nowrap ${
                    active ? "text-[#111113] font-bold" : "text-[#6E6E73] font-semibold"
                  }`}
                >
                  {cat.label}
                </span>
                {active && (
                  <span className="absolute bottom-0 left-4 right-4 h-[2.5px] rounded-full bg-[#111113]" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Distance & Promo Date Filter Bar */}
      <div className="px-5 pt-3.5 pb-3 flex items-center justify-between gap-2.5">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onCycleDistance}
            className={`inline-flex items-center gap-1.5 h-[34px] px-3 rounded-full text-[12.5px] font-semibold tracking-[-0.015em] tabular-nums shadow-[0_1px_3px_rgba(0,0,0,0.04)] border transition-all active:scale-95 ${
              distOpt.active && distanceIndex !== 0
                ? "bg-[#111113] text-white border-[#111113]"
                : "bg-white text-[#111113] border-[#111113]/[0.06]"
            }`}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10Z" />
              <circle cx="12" cy="11" r="2.2" />
            </svg>
            <span>{distOpt.label}</span>
            <svg className="opacity-55" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>

          <button
            type="button"
            onClick={onCycleDate}
            className={`inline-flex items-center gap-1.5 h-[34px] px-3 rounded-full text-[12.5px] font-semibold tracking-[-0.015em] tabular-nums shadow-[0_1px_3px_rgba(0,0,0,0.04)] border transition-all active:scale-95 ${
              dateOpt.active
                ? "bg-[#111113] text-white border-[#111113]"
                : "bg-white text-[#111113] border-[#111113]/[0.06]"
            }`}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="4" />
              <path d="M16 2v4M8 2v4M3 10h18" />
            </svg>
            <span>{dateOpt.label}</span>
            <svg className="opacity-55" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
        </div>
        <span className="text-[12px] font-semibold text-[#8E8E93] tabular-nums whitespace-nowrap">
          {vouchers.length} {vouchers.length === 1 ? "promo" : "promos"}
        </span>
      </div>

      {/* Pinterest-style 2-Column Masonry Grid */}
      <div className="px-5 pt-0.5 pb-4">
        {vouchers.length === 0 ? (
          <div className="text-center py-12 px-5 text-[#6E6E73] text-[14px] font-medium">
            No promos match this filter yet. Try expanding your distance or date.
          </div>
        ) : (
          <div className="flex items-start gap-3">
            <div className="flex-1 min-w-0 flex flex-col gap-3">
              {col1.map(({ v, idx }) => renderCard(v, idx))}
            </div>
            <div className="flex-1 min-w-0 flex flex-col gap-3">
              {col2.map(({ v, idx }) => renderCard(v, idx))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
