"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { assetUrl } from "@/lib/asset";
import type { MerchantTabName } from "@/data/merchantApp";

interface MerchantShellProps {
  activeTab: MerchantTabName;
  offersCount: number;
  customersCount: number;
  toast: string | null;
  viewportRef: React.RefObject<HTMLDivElement | null>;
  onSelectTab: (tab: MerchantTabName) => void;
  children: React.ReactNode;
}

export function MerchantShell({
  activeTab,
  offersCount,
  customersCount,
  toast,
  viewportRef,
  onSelectTab,
  children,
}: MerchantShellProps) {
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
        aria-label="Merchie Business App"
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
          {/* Smart Sticky Brand Header across all Merchant views */}
          <div
            className={`sticky top-0 z-25 bg-[#F5F5F7]/88 backdrop-blur-xl border-b border-[#111113]/[0.05] px-5 flex items-center justify-between overflow-hidden transition-all duration-300 ease-out ${
              headerVisible
                ? "h-[46px] opacity-100 translate-y-0"
                : "h-0 opacity-0 -translate-y-3 border-b-0"
            }`}
          >
            <div className="flex items-center gap-2">
              <img
                src={assetUrl("/assets/merchie-logo.png")}
                alt="Merchie"
                className="h-[25px] w-auto object-contain block"
              />
              <span className="px-2 py-0.5 rounded-full bg-[#111113] text-white text-[9.5px] font-extrabold tracking-[0.04em]">
                BUSINESS
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <Link
                href="/"
                className="px-2.5 py-1 rounded-full bg-[#111113]/[0.06] text-[10.5px] font-bold text-[#111113] hover:bg-[#111113]/[0.1] transition-colors"
              >
                Customer App →
              </Link>
              <button
                type="button"
                onClick={() => onSelectTab(activeTab === "settings" ? "dashboard" : "settings")}
                aria-label="Brand & Visual Settings"
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-all active:scale-92 ${
                  activeTab === "settings"
                    ? "bg-[#111113] text-white"
                    : "bg-[#111113]/[0.06] text-[#111113] hover:bg-[#111113]/[0.1]"
                }`}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </button>
            </div>
          </div>

          {children}
        </main>

        {/* Floating Frosted-Glass Merchant Bottom Navigation */}
        <nav
          aria-label="Merchant Navigation"
          className="absolute left-4 right-4 bottom-4 h-[68px] px-2.5 rounded-[28px] bg-white/84 backdrop-blur-2xl backdrop-saturate-[180%] border border-white/70 shadow-[0_12px_34px_rgba(0,0,0,0.1),0_1px_3px_rgba(0,0,0,0.05)] flex items-center justify-around z-30"
        >
          <button
            type="button"
            onClick={() => onSelectTab("dashboard")}
            className={`flex flex-col items-center justify-center gap-[3px] min-w-[56px] h-full transition-all active:scale-95 ${
              activeTab === "dashboard" ? "text-[#111113]" : "text-[#8E8E93]"
            }`}
          >
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="7" height="9" rx="2" />
              <rect x="14" y="3" width="7" height="5" rx="2" />
              <rect x="14" y="12" width="7" height="9" rx="2" />
              <rect x="3" y="16" width="7" height="5" rx="2" />
            </svg>
            <span className="text-[11px] font-bold tracking-[-0.01em]">Home</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectTab("offers")}
            className={`flex flex-col items-center justify-center gap-[3px] min-w-[56px] h-full transition-all active:scale-95 ${
              activeTab === "offers" ? "text-[#111113]" : "text-[#8E8E93]"
            }`}
          >
            <div className="relative flex items-center justify-center">
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
                <path d="M13 5v2M13 17v2M13 11v2" />
              </svg>
              <span className="absolute -top-1 -right-2 min-w-4 h-4 px-1 rounded-full bg-[#111113] text-white text-[10px] font-extrabold flex items-center justify-center border-2 border-white">
                {offersCount}
              </span>
            </div>
            <span className="text-[11px] font-bold tracking-[-0.01em]">Offers</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectTab("scan")}
            className={`-mt-[18px] flex flex-col items-center justify-center gap-[3px] min-w-[56px] h-full transition-all active:scale-95 ${
              activeTab === "scan" ? "text-[#111113]" : "text-[#8E8E93]"
            }`}
          >
            <span
              className={`w-[50px] h-[50px] rounded-[18px] text-white flex items-center justify-center shadow-[0_8px_20px_rgba(17,17,19,0.28)] transition-all ${
                activeTab === "scan" ? "bg-[#0071E3] -translate-y-0.5" : "bg-[#111113]"
              }`}
            >
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2" />
                <path d="M7 12h10" />
              </svg>
            </span>
            <span className="text-[11px] font-bold tracking-[-0.01em]">Scan QR</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectTab("customers")}
            className={`flex flex-col items-center justify-center gap-[3px] min-w-[56px] h-full transition-all active:scale-95 ${
              activeTab === "customers" ? "text-[#111113]" : "text-[#8E8E93]"
            }`}
          >
            <div className="relative flex items-center justify-center">
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
              <span className="absolute -top-1 -right-2 min-w-4 h-4 px-1 rounded-full bg-[#1FA958] text-white text-[10px] font-extrabold flex items-center justify-center border-2 border-white">
                {customersCount}
              </span>
            </div>
            <span className="text-[11px] font-bold tracking-[-0.01em]">Members</span>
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
