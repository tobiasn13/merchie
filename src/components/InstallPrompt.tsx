"use client";

import React, { useEffect, useState } from "react";
import { assetUrl } from "@/lib/asset";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

const DISMISS_KEY = "merchie-install-dismissed";

let cachedDeferredPrompt: BeforeInstallPromptEvent | null = null;

function isStandaloneMode(): boolean {
  if (typeof window === "undefined") return false;
  const nav = window.navigator as Navigator & { standalone?: boolean };
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    window.matchMedia("(display-mode: fullscreen)").matches ||
    nav.standalone === true ||
    document.referrer.includes("android-app://")
  );
}

function detectPlatform(): "ios" | "android" | "desktop" {
  if (typeof window === "undefined") return "desktop";
  const ua = window.navigator.userAgent || "";
  const isIOS =
    /iPad|iPhone|iPod/.test(ua) ||
    (window.navigator.platform === "MacIntel" &&
      window.navigator.maxTouchPoints > 1);
  if (isIOS) return "ios";
  if (/Android/i.test(ua)) return "android";
  return "desktop";
}

export function InstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(cachedDeferredPrompt);
  const [visible, setVisible] = useState(false);
  const [showGuide, setShowGuide] = useState(false);
  const [platform, setPlatform] = useState<"ios" | "android" | "desktop">("desktop");
  const [installing, setInstalling] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (isStandaloneMode()) return;

    setPlatform(detectPlatform());

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      const promptEvent = e as BeforeInstallPromptEvent;
      cachedDeferredPrompt = promptEvent;
      setDeferredPrompt(promptEvent);
    };

    const handleAppInstalled = () => {
      cachedDeferredPrompt = null;
      setDeferredPrompt(null);
      setVisible(false);
      setShowGuide(false);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstall);
    window.addEventListener("appinstalled", handleAppInstalled);

    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      const dismissed = window.sessionStorage.getItem(DISMISS_KEY) === "1";
      if (!dismissed) {
        timer = setTimeout(() => {
          if (!isStandaloneMode()) {
            setVisible(true);
          }
        }, 350);
      }
    } catch {
      timer = setTimeout(() => setVisible(true), 350);
    }

    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  const handleDismiss = () => {
    setVisible(false);
    setShowGuide(false);
    try {
      window.sessionStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // Ignore storage errors in private mode
    }
  };

  const handleInstallClick = async () => {
    const promptEvent = deferredPrompt || cachedDeferredPrompt;
    if (promptEvent) {
      setInstalling(true);
      try {
        await promptEvent.prompt();
        const choice = await promptEvent.userChoice;
        if (choice.outcome === "accepted") {
          cachedDeferredPrompt = null;
          setDeferredPrompt(null);
          setVisible(false);
        }
      } catch {
        setShowGuide(true);
      } finally {
        setInstalling(false);
      }
      return;
    }

    setShowGuide(true);
  };

  if (!visible && !showGuide) return null;

  return (
    <>
      {/* Top Install Notification Banner */}
      {visible && !showGuide && (
        <div
          role="dialog"
          aria-label="Install Merchie App"
          className="absolute left-3 right-3 z-40 animate-notif-drop"
          style={{ top: "calc(env(safe-area-inset-top, 0px) + 10px)" }}
        >
          <div className="flex items-center gap-3 p-2.5 pl-3 rounded-[22px] bg-white/95 backdrop-blur-2xl border border-[#111113]/[0.08] shadow-[0_14px_36px_rgba(17,17,19,0.16),0_2px_8px_rgba(17,17,19,0.06)]">
            <div className="w-11 h-11 rounded-[13px] bg-white border border-[#111113]/[0.08] shadow-[0_2px_8px_rgba(17,17,19,0.08)] flex items-center justify-center shrink-0 overflow-hidden">
              <img
                src={assetUrl("/icons/icon-192.png")}
                alt="Merchie"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-extrabold text-[#111113] leading-tight tracking-[-0.015em] truncate">
                Install Merchie
              </p>
              <p className="text-[11px] font-medium text-[#6E6E73] leading-snug mt-0.5 truncate">
                Buka full screen di layar utama
              </p>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handleInstallClick}
                disabled={installing}
                className="px-3.5 py-2 rounded-full bg-[#111113] text-white text-[11.5px] font-bold tracking-[-0.01em] hover:bg-[#2C2C2E] active:scale-95 transition-all disabled:opacity-60 cursor-pointer"
              >
                {installing ? "..." : "Install"}
              </button>
              <button
                type="button"
                onClick={handleDismiss}
                aria-label="Tutup notifikasi install"
                className="w-7 h-7 rounded-full bg-[#111113]/[0.06] text-[#6E6E73] hover:bg-[#111113]/[0.1] hover:text-[#111113] flex items-center justify-center transition-colors active:scale-92 cursor-pointer"
              >
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                >
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Install Guide Sheet (for iOS Safari & browsers without native prompt) */}
      {showGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Cara Install Merchie"
          className="absolute inset-0 z-50 flex items-end justify-center bg-[#111113]/40 backdrop-blur-[3px] animate-fade-slide"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="w-full bg-white rounded-t-[30px] px-5 pt-3 shadow-[0_-12px_40px_rgba(0,0,0,0.16)]"
            style={{
              paddingBottom: "calc(env(safe-area-inset-bottom, 0px) + 24px)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1 rounded-full bg-[#111113]/15 mx-auto mb-4" />

            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-[14px] bg-white border border-[#111113]/[0.08] shadow-sm flex items-center justify-center overflow-hidden shrink-0">
                <img
                  src={assetUrl("/icons/icon-192.png")}
                  alt="Merchie"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="text-[16px] font-extrabold text-[#111113] tracking-[-0.02em]">
                  Install App Full Screen
                </h2>
                <p className="text-[12px] text-[#6E6E73] font-medium">
                  Pasang Merchie ke Home Screen tanpa address bar
                </p>
              </div>
            </div>

            <div className="space-y-2.5 mb-5">
              {platform === "ios" ? (
                <>
                  <div className="flex items-center gap-3 p-3 rounded-[16px] bg-[#F5F5F7]">
                    <span className="w-8 h-8 rounded-[10px] bg-white text-[#0071E3] shadow-xs flex items-center justify-center shrink-0">
                      <svg
                        width="17"
                        height="17"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M12 3v12" />
                        <path d="m8 7 4-4 4 4" />
                        <path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" />
                      </svg>
                    </span>
                    <p className="text-[12.5px] text-[#111113] leading-snug">
                      <span className="font-bold">1. Tap tombol Share</span> di bagian bawah browser Safari.
                    </p>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-[16px] bg-[#F5F5F7]">
                    <span className="w-8 h-8 rounded-[10px] bg-white text-[#111113] shadow-xs flex items-center justify-center shrink-0">
                      <svg
                        width="17"
                        height="17"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect x="3" y="3" width="18" height="18" rx="4" />
                        <path d="M12 8v8M8 12h8" />
                      </svg>
                    </span>
                    <p className="text-[12.5px] text-[#111113] leading-snug">
                      <span className="font-bold">2. Pilih &ldquo;Add to Home Screen&rdquo;</span> lalu tap{" "}
                      <span className="font-bold">Add</span>.
                    </p>
                  </div>
                </>
              ) : platform === "android" ? (
                <>
                  <div className="flex items-center gap-3 p-3 rounded-[16px] bg-[#F5F5F7]">
                    <span className="w-8 h-8 rounded-[10px] bg-white text-[#111113] shadow-xs flex items-center justify-center shrink-0 font-extrabold text-[16px]">
                      ⋮
                    </span>
                    <p className="text-[12.5px] text-[#111113] leading-snug">
                      <span className="font-bold">1. Tap menu ⋮</span> di pojok kanan atas Chrome.
                    </p>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-[16px] bg-[#F5F5F7]">
                    <span className="w-8 h-8 rounded-[10px] bg-white text-[#0071E3] shadow-xs flex items-center justify-center shrink-0">
                      <svg
                        width="17"
                        height="17"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M12 3v12m0 0-4-4m4 4 4-4" />
                        <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
                      </svg>
                    </span>
                    <p className="text-[12.5px] text-[#111113] leading-snug">
                      <span className="font-bold">2. Pilih &ldquo;Install app&rdquo;</span> atau{" "}
                      <span className="font-bold">&ldquo;Add to Home screen&rdquo;</span>.
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex items-center gap-3 p-3 rounded-[16px] bg-[#F5F5F7]">
                    <span className="w-8 h-8 rounded-[10px] bg-white text-[#0071E3] shadow-xs flex items-center justify-center shrink-0">
                      <svg
                        width="17"
                        height="17"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M12 3v12m0 0-4-4m4 4 4-4" />
                        <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
                      </svg>
                    </span>
                    <p className="text-[12.5px] text-[#111113] leading-snug">
                      <span className="font-bold">Desktop Chrome / Edge:</span> Klik ikon{" "}
                      <span className="font-bold">Install</span> di kanan address bar.
                    </p>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-[16px] bg-[#F5F5F7]">
                    <span className="w-8 h-8 rounded-[10px] bg-white text-[#111113] shadow-xs flex items-center justify-center shrink-0">
                      <svg
                        width="17"
                        height="17"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect x="5" y="2" width="14" height="20" rx="3" />
                        <path d="M12 18h.01" />
                      </svg>
                    </span>
                    <p className="text-[12.5px] text-[#111113] leading-snug">
                      <span className="font-bold">HP (iOS / Android):</span> Buka di Safari / Chrome lalu pilih{" "}
                      <span className="font-bold">Add to Home Screen</span>.
                    </p>
                  </div>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={handleDismiss}
              className="w-full py-3 rounded-[16px] bg-[#111113] text-white text-[13.5px] font-bold active:scale-[0.98] transition-transform cursor-pointer"
            >
              Mengerti
            </button>
          </div>
        </div>
      )}
    </>
  );
}
