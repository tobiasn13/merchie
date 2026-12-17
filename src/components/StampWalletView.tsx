"use client";

import React from "react";
import { assetUrl } from "@/lib/asset";
import type { StampCardData } from "@/data/merchie";

interface StampWalletViewProps {
  cards: StampCardData[];
  onOpenMerchant: (cardId: string) => void;
  onClaimMilestone: (cardId: string, at: number) => void;
  onCardAction: (cardId: string) => void;
  onAddCardHint: () => void;
}

export function StampWalletView({
  cards,
  onOpenMerchant,
  onClaimMilestone,
  onCardAction,
  onAddCardHint,
}: StampWalletViewProps) {
  return (
    <section className="animate-fade-slide" aria-label="Stamp Cards">
      <div className="px-5 pt-[18px] pb-3.5 flex items-center justify-between">
        <div>
          <h1 className="text-[30px] font-extrabold tracking-[-0.04em] leading-[1.1]">
            Wallet
          </h1>
          <p className="mt-1 text-[13.5px] font-medium text-[#6E6E73]">
            Your digital loyalty stamp cards
          </p>
        </div>
        <button
          type="button"
          onClick={onAddCardHint}
          aria-label="Add loyalty card"
          className="w-[38px] h-[38px] rounded-full bg-[#111113] text-white flex items-center justify-center shadow-[0_4px_14px_rgba(0,0,0,0.045)] transition-transform active:scale-92"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </button>
      </div>

      <div className="px-5 pt-1 pb-5 flex flex-col gap-3.5">
        {cards.map((card) => {
          const remaining = Math.max(0, card.total - card.stamps);
          const isComplete = remaining === 0;
          const milestones = card.milestones || [];
          const claimed = card.claimedMilestones || [];

          const claimableMs = milestones.find(
            (m) => !m.grand && card.stamps >= m.at && !claimed.includes(m.at)
          );
          const nextMs = milestones.find((m) => card.stamps < m.at);
          const grandMs = milestones.find((m) => m.grand);

          return (
            <article
              key={card.id}
              onClick={() => onOpenMerchant(card.id)}
              style={{ background: card.gradient }}
              className="relative rounded-[26px] p-5 text-white shadow-[0_12px_32px_rgba(0,0,0,0.075)] overflow-hidden cursor-pointer transition-transform active:scale-[0.985]"
            >
              {card.storeBg && (
                <div
                  className="absolute inset-0 bg-cover bg-center opacity-[0.22] mix-blend-luminosity pointer-events-none z-0"
                  style={{ backgroundImage: `url('${assetUrl(card.storeBg)}')` }}
                />
              )}

              <div className="relative z-10 flex items-center justify-between mb-[18px]">
                <div className="flex items-center gap-2.5">
                  <div className="w-[38px] h-[38px] flex items-center justify-center">
                    <img
                      src={assetUrl(card.logo)}
                      alt={card.merchant}
                      className="w-full h-full object-contain drop-shadow-[0_3px_6px_rgba(0,0,0,0.28)]"
                    />
                  </div>
                  <div>
                    <div className="text-[16px] font-extrabold tracking-[-0.02em]">
                      {card.merchant}
                    </div>
                    <div className="text-[11px] font-semibold opacity-82">
                      {card.subtitle}
                    </div>
                  </div>
                </div>
                <span className="text-[13px] font-bold opacity-85 tabular-nums">
                  {card.code}
                </span>
              </div>

              <div
                className="relative z-10 grid gap-2.5 mb-4"
                style={{
                  gridTemplateColumns: `repeat(${card.total <= 8 ? 4 : 5}, 1fr)`,
                }}
              >
                {Array.from({ length: card.total }, (_, i) => {
                  const slotNum = i + 1;
                  const filled = i < card.stamps;
                  const ms = milestones.find((m) => m.at === slotNum);
                  const isUnlocked = ms && card.stamps >= ms.at && !claimed.includes(ms.at);
                  const isClaimed = ms && claimed.includes(ms.at);

                  return (
                    <div
                      key={slotNum}
                      className={`relative aspect-square rounded-full flex items-center justify-center text-[26px] transition-all ${
                        filled
                          ? "border-[1.8px] border-white/95 bg-white/28 backdrop-blur-md shadow-[0_4px_10px_rgba(0,0,0,0.14)]"
                          : ms
                          ? "border-[1.8px] border-dashed border-[#FDE047]/80 bg-[#FDE047]/12"
                          : "border-[1.8px] border-dashed border-white/45"
                      } ${
                        isUnlocked
                          ? "border-[#FDE047] shadow-[0_0_0_2px_rgba(253,224,71,0.65),0_6px_14px_rgba(0,0,0,0.2)]"
                          : ""
                      }`}
                    >
                      {filled ? (
                        card.icon
                      ) : ms ? (
                        <span className="text-[14px] opacity-80">
                          {ms.grand ? "🏆" : "🎁"}
                        </span>
                      ) : null}

                      {ms && (
                        <span
                          className={`absolute -top-[5px] -right-1 px-[5px] py-[1.5px] rounded-full text-[9px] font-extrabold leading-[1.2] shadow-[0_2px_6px_rgba(0,0,0,0.22)] ${
                            isClaimed
                              ? "bg-white/90 text-[#1FA958]"
                              : "bg-[#FDE047] text-[#111113]"
                          }`}
                        >
                          {isClaimed ? "✓" : ms.grand ? "★" : `${ms.at}x`}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              {(claimableMs || nextMs || grandMs) && (
                <div className="relative z-10 flex items-center justify-between gap-2 px-3 py-[9px] mb-3 rounded-[14px] bg-white/16 backdrop-blur-md border border-white/20">
                  <div className="flex flex-col gap-[1px] min-w-0">
                    <span className="text-[10px] font-bold uppercase tracking-[0.04em] opacity-82">
                      {claimableMs
                        ? `🎁 ${claimableMs.at} Cap Unlocked`
                        : nextMs
                        ? nextMs.grand
                          ? "🏆 Grand Reward"
                          : `🎁 Next Milestone (${nextMs.at} Cap)`
                        : "🏆 Grand Reward Ready"}
                    </span>
                    <span className="text-[12.5px] font-bold tracking-[-0.01em] truncate">
                      {claimableMs
                        ? claimableMs.reward
                        : nextMs
                        ? `${nextMs.at - card.stamps} more → ${nextMs.reward}`
                        : grandMs?.reward}
                    </span>
                  </div>
                  {claimableMs && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onClaimMilestone(card.id, claimableMs.at);
                      }}
                      className="px-[11px] py-[5px] rounded-full bg-[#FDE047] text-[#111113] text-[11px] font-extrabold shrink-0 shadow-[0_2px_8px_rgba(0,0,0,0.16)] transition-transform active:scale-94"
                    >
                      Claim
                    </button>
                  )}
                </div>
              )}

              <div className="relative z-10 flex items-center justify-between pt-3 border-t border-white/18 text-[12px] font-semibold tabular-nums">
                <span>
                  {isComplete
                    ? "All stamps collected!"
                    : `Remaining: ${remaining}  •  Stamps: ${String(card.stamps).padStart(2, "0")}`}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onCardAction(card.id);
                  }}
                  className="px-3 py-1.5 rounded-full bg-white text-[#111113] text-[11.5px] font-bold transition-transform active:scale-94"
                >
                  {isComplete ? "Redeem" : "Show QR"}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
