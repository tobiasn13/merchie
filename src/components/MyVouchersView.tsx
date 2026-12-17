"use client";

import React from "react";
import { assetUrl } from "@/lib/asset";
import type { EarnedVoucher } from "@/data/merchie";

interface MyVouchersViewProps {
  vouchers: EarnedVoucher[];
  onUseVoucher: (merchant: string) => void;
}

export function MyVouchersView({ vouchers, onUseVoucher }: MyVouchersViewProps) {
  return (
    <section className="animate-fade-slide" aria-label="My Vouchers">
      <div className="px-5 pt-[18px] pb-3.5">
        <h1 className="text-[30px] font-extrabold tracking-[-0.04em] leading-[1.1]">
          My Vouchers
        </h1>
        <p className="mt-1 text-[13.5px] font-medium text-[#6E6E73]">
          Rewards unlocked from your stamps &amp; saved promos
        </p>
      </div>

      <div className="px-5 pt-1 pb-5 flex flex-col gap-3">
        {vouchers.length === 0 ? (
          <div className="text-center py-12 px-5 text-[#6E6E73] text-[14px] font-medium">
            No vouchers yet. Collect stamps or save promos to see them here.
          </div>
        ) : (
          vouchers.map((ev) => (
            <article
              key={ev.id}
              className="bg-white rounded-[22px] border border-[#111113]/[0.06] shadow-[0_4px_14px_rgba(0,0,0,0.045)] p-4 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  {ev.logo && (
                    <img
                      src={assetUrl(ev.logo)}
                      alt={ev.merchant}
                      className="w-9 h-9 object-contain shrink-0 drop-shadow-[0_2px_5px_rgba(0,0,0,0.16)]"
                    />
                  )}
                  <div className="min-w-0">
                    <div className="text-[12px] font-bold text-[#6E6E73]">
                      {ev.merchant}
                    </div>
                    <div className="text-[16px] font-extrabold tracking-[-0.025em] text-[#111113] mt-0.5 truncate">
                      {ev.title}
                    </div>
                  </div>
                </div>
                <span
                  className={`px-[9px] py-1 rounded-full text-[10.5px] font-extrabold whitespace-nowrap shrink-0 ${
                    ev.type === "saved"
                      ? "bg-[#EFF6FF] text-[#1D4ED8]"
                      : "bg-[#FEF9C3] text-[#854D0E]"
                  }`}
                >
                  {ev.source}
                </span>
              </div>

              <div className="border-t-[1.5px] border-dashed border-[#111113]/10" />

              <div className="flex items-center justify-between gap-2.5">
                <span className="text-[12px] font-semibold text-[#8E8E93]">
                  {ev.validUntil}
                </span>
                <button
                  type="button"
                  onClick={() => onUseVoucher(ev.merchant)}
                  className="px-4 py-2 rounded-full bg-[#111113] text-white text-[12px] font-bold transition-transform active:scale-95"
                >
                  Use Voucher
                </button>
              </div>
            </article>
          ))
        )}
      </div>
    </section>
  );
}
