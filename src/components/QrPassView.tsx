"use client";

import React, { useMemo, useState } from "react";
import { assetUrl } from "@/lib/asset";

interface QrPassViewProps {
  onCopyId: () => void;
  onSimulateScan: () => void;
}

export function QrPassView({ onCopyId, onSimulateScan }: QrPassViewProps) {
  const [mode, setMode] = useState<"show" | "scan">("show");

  const qrCells = useMemo(() => {
    const size = 15;
    const cells: { x: number; y: number; w: number; rx: number }[] = [];
    const isFinder = (r: number, c: number) =>
      (r < 5 && c < 5) || (r < 5 && c >= size - 5) || (r >= size - 5 && c < 5);

    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (isFinder(r, c)) {
          const localR = r >= size - 5 ? r - (size - 5) : r;
          const localC = c >= size - 5 ? c - (size - 5) : c;
          const border = localR === 0 || localR === 4 || localC === 0 || localC === 4;
          const center = localR === 2 && localC === 2;
          if (border || center) cells.push({ x: c, y: r, w: 0.92, rx: 0.18 });
        } else {
          const hash = (r * 31 + c * 17 + 7) % 5;
          if (hash === 0 || hash === 2) cells.push({ x: c, y: r, w: 0.88, rx: 0.2 });
        }
      }
    }
    return cells;
  }, []);

  return (
    <section className="animate-fade-slide" aria-label="QR Code">
      <div className="px-5 pt-[18px] pb-3.5">
        <h1 className="text-[30px] font-extrabold tracking-[-0.04em] leading-[1.1]">
          Merchie Pass
        </h1>
        <p className="mt-1 text-[13.5px] font-medium text-[#6E6E73]">
          Scan at cashier to earn stamps &amp; redeem
        </p>
      </div>

      {/* Segmented Control */}
      <div role="tablist" className="mx-5 mt-1 mb-[18px] p-1 bg-[#111113]/[0.06] rounded-[14px] flex gap-1">
        <button
          type="button"
          onClick={() => setMode("show")}
          className={`flex-1 h-9 rounded-[10px] text-[13px] font-semibold transition-all ${
            mode === "show"
              ? "bg-white text-[#111113] shadow-[0_2px_8px_rgba(0,0,0,0.07)]"
              : "text-[#6E6E73]"
          }`}
        >
          My QR
        </button>
        <button
          type="button"
          onClick={() => setMode("scan")}
          className={`flex-1 h-9 rounded-[10px] text-[13px] font-semibold transition-all ${
            mode === "scan"
              ? "bg-white text-[#111113] shadow-[0_2px_8px_rgba(0,0,0,0.07)]"
              : "text-[#6E6E73]"
          }`}
        >
          Scan Merchant
        </button>
      </div>

      {mode === "show" ? (
        <div className="px-5 animate-fade-slide">
          <div className="bg-white rounded-[28px] p-[22px] border border-[#111113]/[0.06] shadow-[0_12px_32px_rgba(0,0,0,0.075)]">
            <div className="flex items-center justify-between mb-5">
              <img
                src={assetUrl("/assets/merchie-logo.png")}
                alt="Merchie"
                className="h-7 w-auto object-contain block"
              />
              <span className="px-2.5 py-[5px] rounded-full bg-[#FFF6DC] text-[#9A6700] text-[10.5px] font-extrabold tracking-[0.04em]">
                GOLD TIER
              </span>
            </div>

            <div className="bg-[#FAFAFC] border border-[#111113]/[0.06] rounded-[22px] p-[22px] flex flex-col items-center gap-3">
              <div className="w-44 h-44 bg-white p-2.5 rounded-2xl shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
                <svg viewBox="0 0 15 15" className="w-full h-full" aria-hidden="true">
                  {qrCells.map((cell, i) => (
                    <rect
                      key={i}
                      x={cell.x}
                      y={cell.y}
                      width={cell.w}
                      height={cell.w}
                      rx={cell.rx}
                      fill="#111113"
                    />
                  ))}
                </svg>
              </div>
              <span className="text-[11.5px] font-semibold text-[#8E8E93]">
                Auto-brightness active
              </span>
            </div>

            <div className="flex justify-between mt-[18px]">
              <div>
                <span className="block text-[10.5px] font-bold tracking-[0.05em] text-[#8E8E93] mb-[3px]">
                  MEMBER
                </span>
                <strong className="text-[15px] font-bold tracking-[-0.02em]">
                  Toby Pratama
                </strong>
              </div>
              <div className="text-right">
                <span className="block text-[10.5px] font-bold tracking-[0.05em] text-[#8E8E93] mb-[3px]">
                  TOTAL POINTS
                </span>
                <strong className="text-[15px] font-bold tracking-[-0.02em] tabular-nums">
                  1,420 pts
                </strong>
              </div>
            </div>

            <div className="my-4 border-t border-dashed border-[#111113]/12" />

            <div className="flex items-center justify-between">
              <span className="text-[12.5px] font-semibold text-[#6E6E73] tabular-nums">
                ID: MRC-8841-TOBY
              </span>
              <button
                type="button"
                onClick={onCopyId}
                className="px-3 py-1.5 rounded-full bg-[#F5F5F7] text-[12px] font-bold text-[#111113]"
              >
                Copy ID
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="px-5 animate-fade-slide">
          <div className="bg-[#141416] rounded-[28px] p-[22px] text-white shadow-[0_12px_32px_rgba(0,0,0,0.075)]">
            <div
              className="relative h-[280px] rounded-[20px] flex items-end justify-center p-5 overflow-hidden"
              style={{
                background: "radial-gradient(circle at center, #25252B, #101012)",
              }}
            >
              <span className="absolute top-[26px] left-[26px] w-7 h-7 border-t-[3px] border-l-[3px] border-white rounded-tl-[10px]" />
              <span className="absolute top-[26px] right-[26px] w-7 h-7 border-t-[3px] border-r-[3px] border-white rounded-tr-[10px]" />
              <span className="absolute bottom-12 left-[26px] w-7 h-7 border-b-[3px] border-l-[3px] border-white rounded-bl-[10px]" />
              <span className="absolute bottom-12 right-[26px] w-7 h-7 border-b-[3px] border-r-[3px] border-white rounded-br-[10px]" />
              <div
                className="absolute left-[34px] right-[34px] h-0.5 animate-scan-beam"
                style={{
                  background: "linear-gradient(90deg, transparent, #1FA958, transparent)",
                  boxShadow: "0 0 12px #1FA958",
                }}
              />
              <p className="text-[12.5px] font-medium text-white/70 text-center">
                Point camera at merchant&apos;s Merchie QR stand
              </p>
            </div>
            <button
              type="button"
              onClick={onSimulateScan}
              className="w-full mt-4 h-[46px] rounded-[14px] bg-white text-[#111113] text-[13.5px] font-bold transition-transform active:scale-[0.97]"
            >
              Simulate Stamp Scan (+1 Stamp)
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
