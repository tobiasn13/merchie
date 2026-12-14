"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  DATE_OPTIONS,
  DISTANCE_OPTIONS,
  INITIAL_EARNED_VOUCHERS,
  INITIAL_STAMP_CARDS,
  VOUCHERS,
  type EarnedVoucher,
  type StampCardData,
  type TabName,
  type VoucherOffer,
} from "@/data/merchie";
import { DeviceShell } from "./DeviceShell";
import { MerchantDetailView } from "./MerchantDetailView";
import { MerchantHomeView } from "./MerchantHomeView";
import { MyVouchersView } from "./MyVouchersView";
import { QrPassView } from "./QrPassView";
import { StampWalletView } from "./StampWalletView";
import { VoucherSheet } from "./VoucherSheet";

export function MerchieApp() {
  const [activeTab, setActiveTab] = useState<TabName>("merchant");
  const [previousTab, setPreviousTab] = useState<Exclude<TabName, "merchant-detail">>("stamp");
  const [detailIdentifier, setDetailIdentifier] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [distanceIndex, setDistanceIndex] = useState<number>(0);
  const [dateIndex, setDateIndex] = useState<number>(0);
  const [savedIds, setSavedIds] = useState<Set<string>>(() => new Set(["v1"]));
  const [stampCards, setStampCards] = useState<StampCardData[]>(() =>
    INITIAL_STAMP_CARDS.map((c) => ({ ...c, claimedMilestones: [...c.claimedMilestones] }))
  );
  const [earnedVouchers, setEarnedVouchers] = useState<EarnedVoucher[]>(
    INITIAL_EARNED_VOUCHERS
  );
  const [activeVoucher, setActiveVoucher] = useState<VoucherOffer | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 2200);
  };

  const scrollTop = () => {
    viewportRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  };

  const switchTab = (tab: Exclude<TabName, "merchant-detail">) => {
    setActiveTab(tab);
    scrollTop();
  };

  const openMerchantDetail = (identifier: string) => {
    if (activeTab !== "merchant-detail") {
      setPreviousTab(activeTab);
    }
    setDetailIdentifier(identifier);
    setActiveTab("merchant-detail");
    scrollTop();
  };

  const filteredVouchers = useMemo(() => {
    const distOpt = DISTANCE_OPTIONS[distanceIndex];
    const dateOpt = DATE_OPTIONS[dateIndex];
    return VOUCHERS.filter((v) => {
      const matchCat = selectedCategory === "all" || v.category === selectedCategory;
      const matchDist = v.distanceKm <= distOpt.maxKm;
      const matchDate = dateOpt.group === "all" || v.dateGroup === dateOpt.group;
      return matchCat && matchDist && matchDate;
    });
  }, [selectedCategory, distanceIndex, dateIndex]);

  const allMyVouchers = useMemo<EarnedVoucher[]>(() => {
    const savedList = Array.from(savedIds)
      .map((id) => VOUCHERS.find((v) => v.id === id))
      .filter((v): v is VoucherOffer => Boolean(v))
      .map((v) => ({
        id: `sv-${v.id}`,
        merchant: v.merchant,
        logo: v.logo,
        title: `${v.offer} — ${v.offerSub}`,
        source: "Saved Promo",
        validUntil: v.dateRange,
        type: "saved" as const,
      }));
    return [...earnedVouchers, ...savedList];
  }, [earnedVouchers, savedIds]);

  const handleClaimMilestone = (cardId: string, at: number) => {
    const targetCard = stampCards.find((c) => c.id === cardId);
    if (!targetCard || targetCard.claimedMilestones.includes(at)) return;
    const ms = targetCard.milestones.find((m) => m.at === at);
    const rewardTitle = ms ? ms.reward : "Milestone Perk";

    setStampCards((prev) =>
      prev.map((c) =>
        c.id === cardId
          ? { ...c, claimedMilestones: [...c.claimedMilestones, at] }
          : c
      )
    );
    setEarnedVouchers((prev) => [
      {
        id: `ev-${Date.now()}`,
        merchant: targetCard.merchant,
        logo: targetCard.logo,
        title: rewardTitle,
        source: `Earned • ${at} Cap Milestone`,
        validUntil: "Valid until 31 Dec",
        type: "earned",
      },
      ...prev,
    ]);
    showToast(`Added to My Vouchers: ${rewardTitle}!`);
  };

  const handleCardAction = (cardId: string) => {
    const targetCard = stampCards.find((c) => c.id === cardId);
    if (!targetCard) return;
    if (targetCard.stamps >= targetCard.total) {
      setEarnedVouchers((prev) => [
        {
          id: `ev-${Date.now()}`,
          merchant: targetCard.merchant,
          logo: targetCard.logo,
          title: targetCard.reward,
          source: "Earned • Grand Reward",
          validUntil: "Valid until 31 Dec",
          type: "earned",
        },
        ...prev,
      ]);
      setStampCards((prev) =>
        prev.map((c) =>
          c.id === cardId ? { ...c, stamps: 0, claimedMilestones: [] } : c
        )
      );
      showToast("Grand Reward added to My Vouchers!");
    } else {
      switchTab("qr");
      showToast(`Ready to stamp at ${targetCard.merchant}`);
    }
  };

  const handleSimulateScan = () => {
    const first = stampCards[0];
    if (first && first.stamps < first.total) {
      setStampCards((prev) =>
        prev.map((c, i) => (i === 0 ? { ...c, stamps: c.stamps + 1 } : c))
      );
      showToast(`+1 Stamp added to ${first.merchant}!`);
    } else if (first) {
      showToast(`${first.merchant} card is already full!`);
    }
    switchTab("stamp");
  };

  const highlightTab: TabName =
    activeTab === "merchant-detail" ? previousTab : activeTab;

  return (
    <DeviceShell
      activeTab={activeTab}
      highlightTab={highlightTab}
      voucherCount={allMyVouchers.length}
      stampCount={stampCards.length}
      toast={toast}
      viewportRef={viewportRef}
      onSelectTab={switchTab}
    >
      {activeTab === "merchant" && (
        <MerchantHomeView
          selectedCategory={selectedCategory}
          distanceIndex={distanceIndex}
          dateIndex={dateIndex}
          savedIds={savedIds}
          vouchers={filteredVouchers}
          onSelectCategory={setSelectedCategory}
          onCycleDistance={() =>
            setDistanceIndex((prev) => (prev + 1) % DISTANCE_OPTIONS.length)
          }
          onCycleDate={() =>
            setDateIndex((prev) => (prev + 1) % DATE_OPTIONS.length)
          }
          onOpenVoucher={setActiveVoucher}
          onProfileClick={() =>
            showToast("Toby Pratama • Gold Member (1,420 pts)")
          }
        />
      )}

      {activeTab === "voucher" && (
        <MyVouchersView
          vouchers={allMyVouchers}
          onUseVoucher={(merchant) => {
            switchTab("qr");
            showToast(`Show QR to redeem at ${merchant}`);
          }}
        />
      )}

      {activeTab === "qr" && (
        <QrPassView
          onCopyId={() => {
            if (navigator.clipboard) {
              navigator.clipboard.writeText("MRC-8841-TOBY").catch(() => {});
            }
            showToast("Member ID copied");
          }}
          onSimulateScan={handleSimulateScan}
        />
      )}

      {activeTab === "stamp" && (
        <StampWalletView
          cards={stampCards}
          onOpenMerchant={openMerchantDetail}
          onClaimMilestone={handleClaimMilestone}
          onCardAction={handleCardAction}
          onAddCardHint={() => {
            switchTab("qr");
            showToast("Scan merchant QR to add a new card");
          }}
        />
      )}

      {activeTab === "merchant-detail" && (
        <MerchantDetailView
          identifier={detailIdentifier}
          stampCards={stampCards}
          onBack={() => switchTab(previousTab)}
          onShowQr={(merchantName) => {
            switchTab("qr");
            showToast(`Show QR at ${merchantName}`);
          }}
          onClaimMilestone={handleClaimMilestone}
          onOpenVoucher={setActiveVoucher}
        />
      )}

      <VoucherSheet
        voucher={activeVoucher}
        isSaved={activeVoucher ? savedIds.has(activeVoucher.id) : false}
        onClose={() => setActiveVoucher(null)}
        onToggleSave={(v) => {
          setSavedIds((prev) => {
            const next = new Set(prev);
            if (next.has(v.id)) {
              next.delete(v.id);
              showToast("Removed from saved");
            } else {
              next.add(v.id);
              showToast("Voucher saved to My Vouchers");
            }
            return next;
          });
          setActiveVoucher(null);
        }}
        onUseWithQr={(v) => {
          setActiveVoucher(null);
          switchTab("qr");
          showToast(`Show QR at ${v.merchant}`);
        }}
        onOpenMerchant={(merchantName) => {
          setActiveVoucher(null);
          openMerchantDetail(merchantName);
        }}
      />
    </DeviceShell>
  );
}
