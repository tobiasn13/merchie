"use client";

import React from "react";
import { assetUrl } from "@/lib/asset";
import { VOUCHERS, type StampCardData, type VoucherOffer } from "@/data/merchie";

interface MerchantDetailViewProps {
  identifier: string;
  stampCards: StampCardData[];
  onBack: () => void;
  onShowQr: (merchantName: string) => void;
  onClaimMilestone: (cardId: string, at: number) => void;
  onOpenVoucher: (v: VoucherOffer) => void;
}

export function MerchantDetailView({
  identifier,
  stampCards,
  onBack,
  onShowQr,
  onClaimMilestone,
  onOpenVoucher,
}: MerchantDetailViewProps) {
  const card = stampCards.find(
    (c) =>
      c.id === identifier ||
      c.merchant.toLowerCase() === identifier.toLowerCase() ||
      c.voucherMerchant.toLowerCase() === identifier.toLowerCase()
  );

  const relatedVouchers = VOUCHERS.filter((v) => {
    if (card) {
      return (
        v.merchant.toLowerCase() === card.merchant.toLowerCase() ||
        v.merchant.toLowerCase() === card.voucherMerchant.toLowerCase()
      );
    }
    return v.merchant.toLowerCase() === identifier.toLowerCase();
  });

  const primaryVoucher = relatedVouchers[0];
  const name = card ? card.merchant : primaryVoucher?.merchant || identifier;
  const logo = card?.logo || primaryVoucher?.logo;
  const initials = primaryVoucher?.initials || name.slice(0, 2).toUpperCase();
  const avatarColor = primaryVoucher?.avatarColor || "#1C1C1E";
  const heroBg = card?.storeBg || primaryVoucher?.thumb || "";
  const location =
    card?.location ||
    (primaryVoucher
      ? `Jakarta Selatan • ${primaryVoucher.distanceKm.toFixed(1)} km`
      : "Jakarta Selatan");
  const hours = card?.hours || "Open 09:00 – 21:00";
  const gradient =
    card?.gradient || "linear-gradient(155deg, #141416 0%, #27272A 100%)";

  const offersList: VoucherOffer[] =
    relatedVouchers.length > 0
      ? relatedVouchers
      : [
          {
            id: "default-offer",
            merchant: name,
            initials,
            avatarColor,
            category: "all",
            offer: "Member Perk",
            offerSub: "Earn 1 Stamp per Visit",
            title: "Collect stamps on every visit",
            tag: "LOYALTY",
            distanceKm: primaryVoucher?.distanceKm || 1.0,
            dateRange: "Ongoing",
            dateGroup: "week",
            height: "medium",
            bg: gradient,
            textColor: "#FFFFFF",
            darkTag: true,
            thumb: heroBg,
            description: `Scan your Merchie QR at ${name} to collect stamps and unlock milestone rewards.`,
          },
        ];

  const historyList = card?.history || [
    {
      stamp: "#1",
      item: "In-Store Purchase",
      dayTime: "Sabtu, 12 Des • 14:20",
      amount: "Rp 85.000",
      earned: "+1 Stamp",
    },
  ];

  // Serpentine ("Ular Tangga") 4-column board calculation
  const renderSerpentineBoard = (c: StampCardData) => {
    const milestones = c.milestones || [];
    const claimed = c.claimedMilestones || [];
    const claimableMs = milestones.find(
      (m) => !m.grand && c.stamps >= m.at && !claimed.includes(m.at)
    );
    const nextMs = milestones.find((m) => c.stamps < m.at);
    const grandMs = milestones.find((m) => m.grand);

    const perRow = 4;
    const rows: React.ReactNode[] = [];

    for (let start = 0; start < c.total; start += perRow) {
      const rowIndex = Math.floor(start / perRow);
      const isReverse = rowIndex % 2 === 1;
      const cells: React.ReactNode[] = [];

      for (let j = start; j < Math.min(start + perRow, c.total); j++) {
        const slotNum = j + 1;
        const ms = milestones.find((m) => m.at === slotNum);
        const isFilled = slotNum <= c.stamps;
        const isNextOne = slotNum === c.stamps + 1;
        const isClaimed = ms && claimed.includes(ms.at);
        const linkEarned = slotNum < c.stamps;
        const isLastInRow = j === Math.min(start + perRow, c.total) - 1;

        cells.push(
          <div
            key={slotNum}
            className="relative flex-1 flex items-center justify-center"
          >
            {!isLastInRow && (
              <span
                className={`absolute top-1/2 -translate-y-1/2 h-[3px] w-full z-0 ${
                  isReverse ? "right-1/2" : "left-1/2"
                } ${linkEarned ? "bg-[#111113]" : "bg-[#111113]/10"}`}
              />
            )}

            {ms ? (
              <div
                className={`relative z-10 min-w-[68px] max-w-[82px] h-[52px] px-2.5 rounded-[26px] border-2 flex flex-col items-center justify-center text-center ${
                  isClaimed
                    ? "bg-[#DCFCE7] border-[#22C55E] text-[#15803D] shadow-[0_4px_12px_rgba(34,197,94,0.18)]"
                    : "bg-[#FDE047] border-[#FACC15] text-[#111113] shadow-[0_6px_16px_rgba(234,179,8,0.25)]"
                } ${!isFilled && !isNextOne && !isClaimed ? "opacity-65" : ""}`}
              >
                <span className="text-[10.5px] font-extrabold leading-[1.15] tracking-[-0.02em]">
                  {isClaimed ? `✓ ${ms.short}` : ms.short}
                </span>
                <span className="text-[8.5px] font-bold opacity-72 mt-[1px]">
                  {ms.at} Cap
                </span>
              </div>
            ) : isFilled ? (
              <div className="relative z-10 w-14 h-14 rounded-full bg-white border-2 border-[#111113] shadow-[0_6px_16px_rgba(17,17,19,0.1)] flex items-center justify-center">
                <span className="text-[26px] leading-none">{c.icon}</span>
                <span className="absolute -bottom-1 -right-0.5 w-[18px] h-[18px] rounded-full bg-[#111113] text-white text-[9.5px] font-extrabold flex items-center justify-center border-2 border-[#F5F5F7]">
                  {slotNum}
                </span>
              </div>
            ) : (
              <div
                className={`relative z-10 w-14 h-14 rounded-full flex items-center justify-center ${
                  isNextOne
                    ? "bg-white/55 border-2 border-dashed border-[#111113]/35 opacity-68"
                    : "bg-white/38 border-[1.8px] border-dashed border-[#111113]/20 opacity-45"
                }`}
              >
                <span className="text-[13px] font-extrabold text-[#6E6E73]">
                  {slotNum}
                </span>
              </div>
            )}
          </div>
        );
      }

      while (cells.length < perRow) {
        cells.push(
          <div key={`pad-${cells.length}`} className="flex-1 invisible" />
        );
      }

      rows.push(
        <div
          key={`row-${rowIndex}`}
          className={`flex items-center justify-between ${
            isReverse ? "flex-row-reverse" : ""
          }`}
        >
          {cells}
        </div>
      );

      if (start + perRow < c.total) {
        const turnActive = c.stamps >= start + perRow;
        rows.push(
          <div
            key={`turn-${rowIndex}`}
            className={`h-7 flex px-[11%] ${
              isReverse ? "justify-start" : "justify-end"
            }`}
          >
            <div
              className={`w-[3px] h-full rounded-full ${
                turnActive ? "bg-[#111113]" : "bg-[#111113]/12"
              }`}
            />
          </div>
        );
      }
    }

    return (
      <div>
        <div className="flex items-center justify-between mb-2.5">
          <h2 className="text-[15px] font-extrabold tracking-[-0.02em] text-[#111113]">
            Stamp Journey
          </h2>
          <span className="text-[12px] font-semibold text-[#8E8E93]">
            Card #{c.code}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2.5 mb-3.5">
          <div className="text-[24px] font-extrabold tracking-[-0.04em] text-[#111113] tabular-nums">
            {c.stamps}{" "}
            <span className="text-[13.5px] font-semibold text-[#6E6E73]">
              / {c.total} Stamps
            </span>
          </div>
          {claimableMs ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#DCFCE7] text-[#15803D] text-[11.5px] font-bold">
              🎁 {claimableMs.at} Cap Unlocked!
            </span>
          ) : nextMs ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FEF9C3] text-[#854D0E] text-[11.5px] font-bold">
              Buy {nextMs.at - c.stamps} more to get {nextMs.reward}
            </span>
          ) : grandMs ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#DCFCE7] text-[#15803D] text-[11.5px] font-bold">
              🏆 {grandMs.reward} Ready!
            </span>
          ) : null}
        </div>

        <div className="flex flex-col pt-1.5 pb-1">{rows}</div>

        {claimableMs ? (
          <div className="mt-3.5 px-3.5 py-3 rounded-2xl bg-white border border-[#111113]/[0.06] shadow-[0_1px_3px_rgba(0,0,0,0.04)] flex items-center justify-between gap-2.5">
            <div className="text-[12.5px] font-bold text-[#111113]">
              🎁 {claimableMs.reward}
              <span className="block text-[11px] font-medium text-[#6E6E73] mt-0.5">
                Unlocked at {claimableMs.at} stamps — claim to My Vouchers
              </span>
            </div>
            <button
              type="button"
              onClick={() => onClaimMilestone(c.id, claimableMs.at)}
              className="px-3 py-1.5 rounded-full bg-[#FDE047] text-[#111113] text-[11px] font-extrabold shrink-0 shadow-[0_2px_8px_rgba(0,0,0,0.16)] active:scale-95"
            >
              Claim
            </button>
          </div>
        ) : nextMs && nextMs.at - c.stamps === 1 ? (
          <div className="mt-3.5 px-3.5 py-3 rounded-2xl bg-white border border-[#111113]/[0.06] shadow-[0_1px_3px_rgba(0,0,0,0.04)] flex items-center justify-between gap-2.5">
            <div className="text-[12.5px] font-bold text-[#111113]">
              Almost there! Buy 1 more to get {nextMs.reward}
              <span className="block text-[11px] font-medium text-[#6E6E73] mt-0.5">
                Show your QR at cashier on your next visit
              </span>
            </div>
            <button
              type="button"
              onClick={() => onShowQr(name)}
              className="px-4 py-2 rounded-full bg-[#111113] text-white text-[12px] font-bold shrink-0 active:scale-95"
            >
              Show QR
            </button>
          </div>
        ) : null}
      </div>
    );
  };

  return (
    <section className="animate-fade-slide" aria-label="Merchant Detail">
      {/* Hero Banner */}
      <div
        className="relative h-[196px] bg-cover bg-center flex flex-col justify-between px-5 pt-4 pb-[18px] text-white"
        style={
          heroBg
            ? { backgroundImage: `url('${assetUrl(heroBg)}')` }
            : { background: gradient }
        }
      >
        <div
          className="absolute inset-0 z-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(17,17,19,0.48) 0%, rgba(17,17,19,0.28) 40%, rgba(17,17,19,0.84) 100%)",
          }}
        />

        <div className="relative z-10 flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-[5px] h-[34px] pl-[9px] pr-[13px] rounded-full bg-white/22 backdrop-blur-md text-white text-[13px] font-bold border border-white/22 active:scale-94"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="m15 18-6-6 6-6" />
            </svg>
            Back
          </button>
          <button
            type="button"
            onClick={() => onShowQr(name)}
            className="h-[34px] px-[13px] rounded-full bg-white text-[#111113] text-[12px] font-bold shadow-[0_4px_12px_rgba(0,0,0,0.16)]"
          >
            Show QR
          </button>
        </div>

        <div className="relative z-10 flex items-center gap-3.5">
          {logo ? (
            <img
              src={assetUrl(logo)}
              alt={name}
              className="w-[54px] h-[54px] object-contain shrink-0 drop-shadow-[0_4px_10px_rgba(0,0,0,0.35)]"
            />
          ) : (
            <div
              className="w-[50px] h-[50px] rounded-2xl flex items-center justify-center text-[18px] font-extrabold text-white shrink-0 shadow-[0_4px_12px_rgba(0,0,0,0.25)]"
              style={{ background: avatarColor }}
            >
              {initials}
            </div>
          )}
          <div>
            <h1 className="text-[22px] font-extrabold tracking-[-0.03em] leading-[1.12]">
              {name}
            </h1>
            <p className="mt-1 text-[12px] font-semibold text-white/82">
              {location} • {hours}
            </p>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="px-5 pt-[18px] pb-6 flex flex-col gap-[22px]">
        {card && renderSerpentineBoard(card)}

        {/* Merchant Offers */}
        <div>
          <div className="flex items-center justify-between mb-2.5">
            <h2 className="text-[15px] font-extrabold tracking-[-0.02em] text-[#111113]">
              Merchant Offers
            </h2>
            <span className="text-[12px] font-semibold text-[#8E8E93]">
              {offersList.length} {offersList.length === 1 ? "voucher" : "vouchers"}
            </span>
          </div>
          <div className="flex gap-3 overflow-x-auto -mx-5 px-5 pt-0.5 pb-1.5 snap-x snap-proximity no-scrollbar">
            {offersList.map((o) => (
              <button
                key={o.id}
                type="button"
                onClick={() => onOpenVoucher(o)}
                style={
                  o.thumb
                    ? { backgroundImage: `url('${assetUrl(o.thumb)}')` }
                    : { background: o.bg }
                }
                className="relative snap-start min-w-[248px] max-w-[260px] min-h-[132px] rounded-[20px] p-4 text-white overflow-hidden bg-cover bg-center shadow-[0_4px_14px_rgba(0,0,0,0.045)] text-left shrink-0 flex flex-col justify-between transition-transform active:scale-[0.97]"
              >
                {o.thumb && (
                  <div
                    className="absolute inset-0 z-0"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(17,17,19,0.82), rgba(17,17,19,0.35))",
                    }}
                  />
                )}
                <span className="relative z-10 self-start px-2 py-[3px] rounded-full bg-white/22 backdrop-blur-md text-[10px] font-extrabold tracking-[0.03em]">
                  {o.tag} • {o.dateRange}
                </span>
                <div className="relative z-10 mt-3">
                  <div className="text-[19px] font-extrabold tracking-[-0.03em]">
                    {o.offer}
                  </div>
                  <div className="text-[12px] font-semibold opacity-88 mt-0.5">
                    {o.offerSub}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Stamp History */}
        <div>
          <div className="flex items-center justify-between mb-2.5">
            <h2 className="text-[15px] font-extrabold tracking-[-0.02em] text-[#111113]">
              Stamp History
            </h2>
            <span className="text-[12px] font-semibold text-[#8E8E93]">
              {historyList.length} transactions
            </span>
          </div>
          <div className="bg-white rounded-[22px] border border-[#111113]/[0.06] shadow-[0_1px_3px_rgba(0,0,0,0.04)] overflow-hidden divide-y divide-[#111113]/[0.06]">
            {historyList.map((h, i) => (
              <div
                key={i}
                className="flex items-center justify-between gap-3 px-4 py-3.5"
              >
                <div className="flex items-center gap-[11px] min-w-0">
                  <div className="w-[34px] h-[34px] rounded-[11px] bg-[#F5F5F7] text-[#111113] text-[11.5px] font-extrabold flex items-center justify-center shrink-0 tabular-nums">
                    {h.stamp}
                  </div>
                  <div className="min-w-0">
                    <div className="text-[13px] font-bold text-[#111113] tracking-[-0.01em] truncate">
                      {h.item}
                    </div>
                    <div className="mt-0.5 text-[11.5px] font-medium text-[#8E8E93] tabular-nums">
                      {h.dayTime}
                    </div>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-[13px] font-bold text-[#111113] tabular-nums">
                    {h.amount}
                  </div>
                  <span className="mt-0.5 inline-block px-[7px] py-0.5 rounded-full bg-[#E8F7ED] text-[#158042] text-[10.5px] font-bold">
                    {h.earned}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
