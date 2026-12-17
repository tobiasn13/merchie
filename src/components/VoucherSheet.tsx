"use client";

import React from "react";
import { assetUrl } from "@/lib/asset";
import type { VoucherOffer } from "@/data/merchie";

interface VoucherSheetProps {
  voucher: VoucherOffer | null;
  isSaved: boolean;
  onClose: () => void;
  onToggleSave: (v: VoucherOffer) => void;
  onUseWithQr: (v: VoucherOffer) => void;
  onOpenMerchant: (merchantName: string) => void;
}

export function VoucherSheet({
  voucher,
  isSaved,
  onClose,
  onToggleSave,
  onUseWithQr,
  onOpenMerchant,
}: VoucherSheetProps) {
  if (!voucher) return null;

  const isLightBg = !voucher.thumb && voucher.textColor !== "#FFFFFF";

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="absolute inset-0 bg-[#111113]/36 backdrop-blur-[4px] z-40 flex items-end animate-fade-slide"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full bg-white rounded-t-[30px] px-[22px] pt-2.5 pb-7 shadow-[0_-12px_40px_rgba(0,0,0,0.14)]">
        <div className="w-[38px] h-[4.5px] rounded-full bg-[#111113]/14 mx-auto mb-4" />

        <div
          className="rounded-[20px] p-[18px] mb-4 bg-cover bg-center"
          style={
            voucher.thumb
              ? {
                  backgroundImage: `linear-gradient(to top, rgba(17,17,19,0.78), rgba(17,17,19,0.22)), url('${assetUrl(voucher.thumb)}')`,
                  color: "#FFFFFF",
                }
              : { background: voucher.bg, color: voucher.textColor }
          }
        >
          <div className="text-[26px] font-extrabold tracking-[-0.04em] mb-1">
            {voucher.offer} — {voucher.offerSub}
          </div>
          <button
            type="button"
            onClick={() => onOpenMerchant(voucher.merchant)}
            className={`inline-flex items-center gap-1.5 text-[13.5px] font-bold underline underline-offset-3 ${
              isLightBg ? "text-[#111113]" : "text-white/92"
            }`}
          >
            {voucher.merchant} →
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2.5 mb-4">
          <div className="bg-[#F5F5F7] rounded-[14px] px-3 py-[11px]">
            <span className="block text-[11px] font-semibold text-[#8E8E93] mb-0.5">
              Distance
            </span>
            <strong className="text-[13px] font-bold text-[#111113]">
              {voucher.distanceKm.toFixed(1)} km away
            </strong>
          </div>
          <div className="bg-[#F5F5F7] rounded-[14px] px-3 py-[11px]">
            <span className="block text-[11px] font-semibold text-[#8E8E93] mb-0.5">
              Promo Period
            </span>
            <strong className="text-[13px] font-bold text-[#111113]">
              {voucher.dateRange}
            </strong>
          </div>
        </div>

        <p className="text-[13.5px] leading-[1.5] text-[#6E6E73] mb-5">
          {voucher.description}
        </p>

        <div className="flex gap-2.5">
          <button
            type="button"
            onClick={() => onToggleSave(voucher)}
            className="h-12 px-[18px] rounded-2xl bg-[#F5F5F7] text-[#111113] text-[14px] font-bold"
          >
            {isSaved ? "Saved" : "Save"}
          </button>
          <button
            type="button"
            onClick={() => onUseWithQr(voucher)}
            className="flex-1 h-12 rounded-2xl bg-[#111113] text-white text-[14px] font-bold tracking-[-0.01em]"
          >
            Use with QR Pass
          </button>
        </div>
      </div>
    </div>
  );
}
