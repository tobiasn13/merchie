"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { assetUrl } from "@/lib/asset";
import { InstallPrompt } from "@/components/InstallPrompt";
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
      className="min-h-dvh flex items-center justify-center sm:p-5"
      style={{
        background:
          "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.9), transparent 55%), radial-gradient(circle at 80% 80%, rgba(215,222,235,0.55), transparent 55%), #EAEAEF",
      }}
    >
      <div
        role="application"
        aria-label="Merchie Business App"
        className="fixed inset-0 sm:relative sm:inset-auto w-full sm:h-[852px] sm:max-h-[calc(100vh-40px)] sm:max-w-[402px] bg-[#F5F5F7] sm:rounded-[40px] sm:border-[6px] sm:border-[#1C1C1E] overflow-hidden flex flex-col sm:shadow-[0_32px_80px_rgba(17,17,19,0.16),0_4px_16px_rgba(17,17,19,0.06)]"
      >
        {/* Top Safe Area Spacer for Full-Screen PWA */}
        <div
          aria-hidden="true"
          className="bg-[#F5F5F7] shrink-0 sm:h-2"
          style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
        />

        {/* Scrollable Main Viewport */}
        <main
          ref={viewportRef}
          className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-y-contain no-scrollbar"
          style={{
            paddingBottom: "calc(112px + env(safe-area-inset-bottom, 0px))",
            WebkitOverflowScrolling: "touch",
          }}
        >
          {/* Smart Sticky Brand Header across all Merchant views */}
          <div
            className={`sticky top-0 z-25 bg-[#F5F5F7]/88 backdrop-blur-xl border-b border-[#111113]/[0.05] px-5 flex items-center justify-between overflow-hidden transition-all duration-300 ease-out ${
              headerVisible
                ? "h-[56px] opacity-100 translate-y-0"
                : "h-0 opacity-0 -translate-y-3 border-b-0"
            }`}
          >
            <div className="flex items-center gap-2">
              <img
                src={assetUrl("/assets/merchie-logo.png")}
                alt="Merchie"
                className="h-[30px] w-auto object-contain block"
              />
              <span className="px-2 py-0.5 rounded-full bg-[#111113] text-white text-[9.5px] font-extrabold tracking-[0.04em]">
                BUSINESS
              </span>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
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
          className="fixed sm:absolute left-4 right-4 h-[68px] px-2.5 rounded-[28px] bg-white/84 backdrop-blur-2xl backdrop-saturate-[180%] border border-white/70 shadow-[0_12px_34px_rgba(0,0,0,0.1),0_1px_3px_rgba(0,0,0,0.05)] flex items-center justify-around z-30"
          style={{ bottom: "max(16px, env(safe-area-inset-bottom, 0px))" }}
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

        {/* Install App Notification Banner */}
        <InstallPrompt />

        {/* Toast Feedback */}
        <div
          role="status"
          aria-live="polite"
          className={`absolute left-1/2 -translate-x-1/2 bg-[#111113]/90 backdrop-blur-md text-white px-4 py-[9px] rounded-full text-[12.5px] font-semibold whitespace-nowrap z-50 pointer-events-none transition-all duration-300 ${
            toast ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
          }`}
          style={{ top: "calc(env(safe-area-inset-top, 0px) + 58px)" }}
        >
          {toast}
        </div>
      </div>
    </div>
  );
}
