"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { assetUrl } from "@/lib/asset";
import { InstallPrompt } from "@/components/InstallPrompt";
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
      className="min-h-dvh flex items-center justify-center sm:p-5"
      style={{
        background:
          "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.9), transparent 55%), radial-gradient(circle at 80% 80%, rgba(215,222,235,0.55), transparent 55%), #EAEAEF",
      }}
    >
      <div
        role="application"
        aria-label="Merchie Mobile App"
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
          {/* Smart Sticky Brand Header across all views */}
          <div
            className={`sticky top-0 z-25 bg-[#F5F5F7]/88 backdrop-blur-xl border-b border-[#111113]/[0.05] px-5 flex items-center justify-between overflow-hidden transition-all duration-300 ease-out ${
              headerVisible
                ? "h-[56px] opacity-100 translate-y-0"
                : "h-0 opacity-0 -translate-y-3 border-b-0"
            }`}
          >
            <img
              src={assetUrl("/assets/merchie-logo.png")}
              alt="Merchie"
              className="h-[34px] w-auto object-contain block"
            />
            <Link
              href="/merchant"
              className="px-2.5 py-1 rounded-full bg-[#111113]/[0.06] text-[10.5px] font-bold text-[#111113] hover:bg-[#111113]/[0.1] transition-colors shrink-0"
            >
              Merchant App →
            </Link>
          </div>

          {children}
        </main>

        {/* Floating Frosted-Glass Bottom Navigation Bar */}
        <nav
          aria-label="Main Navigation"
          className="fixed sm:absolute left-4 right-4 h-[68px] px-2.5 rounded-[28px] bg-white/84 backdrop-blur-2xl backdrop-saturate-[180%] border border-white/70 shadow-[0_12px_34px_rgba(0,0,0,0.1),0_1px_3px_rgba(0,0,0,0.05)] flex items-center justify-around z-30"
          style={{ bottom: "max(16px, env(safe-area-inset-bottom, 0px))" }}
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
