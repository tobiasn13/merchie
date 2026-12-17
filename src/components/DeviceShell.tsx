"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { assetUrl } from "@/lib/asset";
import type { TabName } from "@/data/merchie";

interface DeviceShellProps {
  activeTab: TabName;
  highlightTab: TabName;
  voucherCount: number;
  stampCount: number;
  toast: string | null;
  viewportRef: React.RefObject<HTMLDivElement | null>;
  onSelectTab: (tab: Exclude<TabName, "merchant-detail">) => void;
  children: React.ReactNode;
}

export function DeviceShell({
  activeTab,
  highlightTab,
  voucherCount,
  stampCount,
  toast,
  viewportRef,
  onSelectTab,
  children,
}: DeviceShellProps) {
  const [headerVisible, setHeaderVisible] = useState(true);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    let lastScrollTop = el.scrollTop;

    const handleScroll = () => {
      const current = el.scrollTop;
      if (current <= 10) {
        setHeaderVisible(true);
      } else if (current > lastScrollTop + 4 && current > 28) {
        setHeaderVisible(false);
      } else if (current < lastScrollTop - 4) {
        setHeaderVisible(true);
      }
      lastScrollTop = current;
    };

    el.addEventListener("scroll", handleScroll, { passive: true });
    return () => el.removeEventListener("scroll", handleScroll);
  }, [viewportRef]);

  useEffect(() => {
    setHeaderVisible(true);
  }, [activeTab]);
  return (
    <div
      className="min-h-screen flex items-center justify-center sm:p-5"
      style={{
        background:
          "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.9), transparent 55%), radial-gradient(circle at 80% 80%, rgba(215,222,235,0.55), transparent 55%), #EAEAEF",
      }}
    >
      <div
        role="application"
        aria-label="Merchie Mobile App"
        className="relative w-full h-dvh sm:h-[852px] sm:max-h-[calc(100vh-40px)] sm:max-w-[402px] bg-[#F5F5F7] sm:rounded-[48px] sm:border-[6px] sm:border-[#1C1C1E] overflow-hidden flex flex-col sm:shadow-[0_32px_80px_rgba(17,17,19,0.16),0_4px_16px_rgba(17,17,19,0.06)]"
      >
        {/* iOS Status Bar */}
        <header
          aria-hidden="true"
          className="relative z-20 h-[46px] px-[26px] pt-3 flex items-center justify-between bg-[#F5F5F7] shrink-0"
        >
          <span className="text-[14px] font-bold tracking-[-0.02em] tabular-nums">
            9:41
          </span>
          <div className="absolute left-1/2 top-[10px] -translate-x-1/2 w-[108px] h-7 bg-[#111113] rounded-full flex items-center justify-end pr-[9px]">
            <span
              className="w-[9px] h-[9px] rounded-full"
              style={{
                background:
                  "radial-gradient(circle at 35% 35%, #2D3E5E, #0B0D14 70%)",
                boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.08)",
              }}
            />
          </div>
          <div className="flex items-center gap-1.5 text-[#111113]">
            <svg width="16" height="11" viewBox="0 0 16 11" fill="none">
              <rect x="0.5" y="7" width="2.5" height="3.5" rx="0.8" fill="currentColor" />
              <rect x="4.5" y="5" width="2.5" height="5.5" rx="0.8" fill="currentColor" />
              <rect x="8.5" y="2.8" width="2.5" height="7.7" rx="0.8" fill="currentColor" />
              <rect x="12.5" y="0.5" width="2.5" height="10" rx="0.8" fill="currentColor" />
            </svg>
            <svg width="15" height="11" viewBox="0 0 15 11" fill="none">
              <path
                d="M7.5 8.8a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2Zm-3.2-2a4.6 4.6 0 0 1 6.4 0 .65.65 0 0 0 .92-.92 5.9 5.9 0 0 0-8.24 0 .65.65 0 0 0 .92.92Zm-2.6-2.6a8.3 8.3 0 0 1 11.6 0 .65.65 0 1 0 .92-.92 9.6 9.6 0 0 0-13.44 0 .65.65 0 0 0 .92.92Z"
                fill="currentColor"
              />
            </svg>
            <div className="relative w-[22px] h-[11px] border-[1.4px] border-current rounded-[3.5px] p-[1.5px]">
              <div className="w-[82%] h-full bg-current rounded-[1.5px]" />
              <span className="absolute -right-[3.2px] top-1/2 -translate-y-1/2 w-[1.8px] h-1 bg-current rounded-r-[1px]" />
            </div>
          </div>
        </header>

        {/* Scrollable Main Viewport */}
        <main
          ref={viewportRef}
          className="flex-1 overflow-y-auto overflow-x-hidden pb-[112px] no-scrollbar"
        >
          {/* Smart Sticky Brand Header across all views */}
          <div
            className={`sticky top-0 z-25 bg-[#F5F5F7]/88 backdrop-blur-xl border-b border-[#111113]/[0.05] px-5 flex items-center justify-between overflow-hidden transition-all duration-300 ease-out ${
              headerVisible
                ? "h-[46px] opacity-100 translate-y-0"
                : "h-0 opacity-0 -translate-y-3 border-b-0"
            }`}
          >
            <img
              src={assetUrl("/assets/merchie-logo.png")}
              alt="Merchie"
              className="h-[25px] w-auto object-contain block"
            />
            <Link
              href="/merchant"
              className="px-2.5 py-1 rounded-full bg-[#111113]/[0.06] text-[10.5px] font-bold text-[#111113] hover:bg-[#111113]/[0.1] transition-colors"
            >
              Merchant App →
            </Link>
          </div>

          {children}
        </main>

        {/* Floating Frosted-Glass Bottom Navigation Bar */}
        <nav
          aria-label="Main Navigation"
          className="absolute left-4 right-4 bottom-4 h-[68px] px-2.5 rounded-[28px] bg-white/84 backdrop-blur-2xl backdrop-saturate-[180%] border border-white/70 shadow-[0_12px_34px_rgba(0,0,0,0.1),0_1px_3px_rgba(0,0,0,0.05)] flex items-center justify-around z-30"
        >
          <button
            type="button"
            onClick={() => onSelectTab("merchant")}
            className={`flex flex-col items-center justify-center gap-[3px] min-w-[56px] h-full transition-all active:scale-95 ${
              highlightTab === "merchant" ? "text-[#111113]" : "text-[#8E8E93]"
            }`}
          >
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 9l1.5-5h15L21 9" />
              <path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0" />
              <path d="M5 12v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8" />
            </svg>
            <span className="text-[11px] font-bold tracking-[-0.01em]">Merchant</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectTab("voucher")}
            className={`flex flex-col items-center justify-center gap-[3px] min-w-[56px] h-full transition-all active:scale-95 ${
              highlightTab === "voucher" ? "text-[#111113]" : "text-[#8E8E93]"
            }`}
          >
            <div className="relative flex items-center justify-center">
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
                <path d="M13 5v2M13 17v2M13 11v2" />
              </svg>
              <span className="absolute -top-1 -right-2 min-w-4 h-4 px-1 rounded-full bg-[#E84A3A] text-white text-[10px] font-extrabold flex items-center justify-center border-2 border-white">
                {voucherCount}
              </span>
            </div>
            <span className="text-[11px] font-bold tracking-[-0.01em]">Voucher</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectTab("qr")}
            className={`-mt-[18px] flex flex-col items-center justify-center gap-[3px] min-w-[56px] h-full transition-all active:scale-95 ${
              highlightTab === "qr" ? "text-[#111113]" : "text-[#8E8E93]"
            }`}
          >
            <span
              className={`w-[50px] h-[50px] rounded-[18px] text-white flex items-center justify-center shadow-[0_8px_20px_rgba(17,17,19,0.28)] transition-all ${
                highlightTab === "qr" ? "bg-[#0071E3] -translate-y-0.5" : "bg-[#111113]"
              }`}
            >
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="7" height="7" rx="1.5" />
                <rect x="14" y="3" width="7" height="7" rx="1.5" />
                <rect x="3" y="14" width="7" height="7" rx="1.5" />
                <path d="M14 14h3v3h-3zM19 14h2v2M14 19h2v2M19 19h2v2" />
              </svg>
            </span>
            <span className="text-[11px] font-bold tracking-[-0.01em]">QR</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectTab("stamp")}
            className={`flex flex-col items-center justify-center gap-[3px] min-w-[56px] h-full transition-all active:scale-95 ${
              highlightTab === "stamp" ? "text-[#111113]" : "text-[#8E8E93]"
            }`}
          >
            <div className="relative flex items-center justify-center">
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="5" width="18" height="14" rx="3" />
                <path d="M7 10h2.5M12 10h2.5M7 14h2.5M12 14h2.5" />
                <circle cx="17.5" cy="12" r="1.5" fill="currentColor" stroke="none" />
              </svg>
              <span className="absolute -top-1 -right-2 min-w-4 h-4 px-1 rounded-full bg-[#E84A3A] text-white text-[10px] font-extrabold flex items-center justify-center border-2 border-white">
                {stampCount}
              </span>
            </div>
            <span className="text-[11px] font-bold tracking-[-0.01em]">Stamp</span>
          </button>
        </nav>

        {/* Toast Feedback */}
        <div
          role="status"
          aria-live="polite"
          className={`absolute top-[58px] left-1/2 -translate-x-1/2 bg-[#111113]/90 backdrop-blur-md text-white px-4 py-[9px] rounded-full text-[12.5px] font-semibold whitespace-nowrap z-50 pointer-events-none transition-all duration-300 ${
            toast ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
          }`}
        >
          {toast}
        </div>
      </div>
    </div>
  );
}
