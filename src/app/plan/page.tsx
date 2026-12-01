"use client";

import React, { Suspense, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Check, Crown, ShieldAlert, Sparkles, Zap } from "lucide-react";
import { useArena } from "@/lib/arena-context";

function PlanSelectionContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const modeParam = searchParams.get("mode");

  const {
    currentUser,
    selectedPlan,
    setSelectedPlan,
    getEffectiveFees,
    settings,
    issueOrWaiveFine,
  } = useArena();

  const fees = getEffectiveFees();
  const isActiveMember = currentUser.membership === "active";

  useEffect(() => {
    if (modeParam === "walkin" || modeParam === "membership" || modeParam === "vip") {
      setSelectedPlan(modeParam);
    }
  }, [modeParam, setSelectedPlan]);

  const handleProceed = () => {
    if (currentUser.outstandingFine > 0) return;
    router.push("/payment");
  };

  return (
    <section className="hero-spotlight py-16 md:py-24">
      <div className="arefin-container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.16em] text-[hsl(var(--primary-bright))] uppercase">
            Dynamic Branch Rates · Step 2 of 4
          </p>
          <h1
            className="font-heading mt-3 font-bold tracking-tight"
            style={{ fontSize: "var(--fs-h1)", lineHeight: 1.1 }}
          >
            Select Your Session Pass
          </h1>
          <p className="mt-3 text-base text-[hsl(var(--muted-foreground))]">
            Signed in as <strong className="text-[hsl(var(--foreground))]">{currentUser.displayName}</strong> ·{" "}
            {isActiveMember
              ? "Active Member detected — highlighted emerald check-in unlocked!"
              : "Choose Walk-In or subscribe for 90 sen/day access."}
          </p>
        </div>

        {/* Fine Enforcement Block per business_spec.md §2.3 & §6.6 */}
        {currentUser.outstandingFine > 0 && (
          <div className="mx-auto mt-8 max-w-3xl rounded-2xl border border-red-500/40 bg-red-500/10 p-5 text-sm">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
                <div>
                  <div className="font-bold text-red-300">
                    Outstanding Overstay Fine: RM {currentUser.outstandingFine.toFixed(2)}
                  </div>
                  <p className="mt-1 text-xs text-red-200/80">
                    Bookings are paused until your overstay fine is settled.
                  </p>
                </div>
              </div>
              <button
                onClick={() => issueOrWaiveFine(currentUser.id, "pay")}
                className="btn-brand shrink-0 rounded-xl px-4 py-2 text-xs"
              >
                Pay Fine Now (DuitNow QR)
              </button>
            </div>
          </div>
        )}

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Membership Plan — Highlighted Cobalt/Gold */}
          <button
            type="button"
            onClick={() => setSelectedPlan("membership")}
            className={`atto-card flex flex-col justify-between rounded-2xl p-8 text-left ${
              selectedPlan === "membership"
                ? "!border-2 !border-[hsl(var(--primary-bright))]"
                : isActiveMember
                ? "!border-[hsl(var(--primary-bright))]/50"
                : ""
            }`}
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[hsl(var(--primary-bright))]/15 px-3 py-1 text-[11px] font-bold text-[hsl(var(--primary-bright))] uppercase">
                  <Sparkles className="h-3.5 w-3.5" />
                  {isActiveMember ? "Active Member · Check-In" : "Best Value"}
                </span>
                {selectedPlan === "membership" && (
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[hsl(var(--primary-bright))] text-white">
                    <Check className="h-4 w-4" />
                  </span>
                )}
              </div>

              <h2 className="atto-card-title font-heading mt-4 text-2xl font-bold">
                {isActiveMember ? "Member Visit Check-In" : "Monthly Membership"}
              </h2>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="font-heading text-4xl font-bold text-[hsl(var(--status-gold))]">
                  RM {isActiveMember ? fees.visitFee.toFixed(2) : fees.monthlyFee.toFixed(0)}
                </span>
                <span className="text-xs text-[hsl(var(--muted-foreground))]">
                  {isActiveMember
                    ? "per check-in (Save RM 16.10 vs walk-in)"
                    : `/ month + RM ${fees.visitFee.toFixed(2)} / visit`}
                </span>
              </div>

              <ul className="mt-6 space-y-2.5 text-sm text-[hsl(var(--muted-foreground))]">
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-[hsl(var(--primary-bright))]" /> 24/7 unlimited turnstile entry</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-[hsl(var(--primary-bright))]" /> Full XP Challenge &amp; Bidding access</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-[hsl(var(--primary-bright))]" /> Free DHS paddle &amp; ball gear</li>
              </ul>
            </div>
          </button>

          {/* Walk-In Plan */}
          <button
            type="button"
            onClick={() => setSelectedPlan("walkin")}
            className={`atto-card flex flex-col justify-between rounded-2xl p-8 text-left ${
              selectedPlan === "walkin" ? "!border-2 !border-[hsl(var(--primary-bright))]" : ""
            }`}
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[hsl(var(--border))] px-3 py-1 text-[11px] font-semibold uppercase">
                  <Zap className="h-3.5 w-3.5 text-amber-400" /> Walk-In Pass
                </span>
                {selectedPlan === "walkin" && (
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[hsl(var(--primary-bright))] text-white">
                    <Check className="h-4 w-4" />
                  </span>
                )}
              </div>

              <h2 className="atto-card-title font-heading mt-4 text-2xl font-bold">
                Single Visit Walk-In
              </h2>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="font-heading text-4xl font-bold">
                  RM {fees.walkInFee.toFixed(0)}
                </span>
                <span className="text-xs text-[hsl(var(--muted-foreground))]">
                  / {settings.walkInDurationMinutes / 60} hours
                </span>
              </div>

              <ul className="mt-6 space-y-2.5 text-sm text-[hsl(var(--muted-foreground))]">
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-[hsl(var(--primary-bright))]" /> No recurring subscription</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-[hsl(var(--primary-bright))]" /> Live session countdown timer</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-[hsl(var(--primary-bright))]" /> RM {settings.overstayFineAmount.toFixed(0)} overstay policy applies</li>
              </ul>
            </div>
          </button>

          {/* VIP Annual */}
          <button
            type="button"
            onClick={() => setSelectedPlan("vip")}
            className={`atto-card flex flex-col justify-between rounded-2xl p-8 text-left ${
              selectedPlan === "vip" ? "!border-2 !border-[hsl(var(--status-gold))]" : ""
            }`}
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-1 text-[11px] font-bold text-amber-400 uppercase">
                  <Crown className="h-3.5 w-3.5" /> Annual VIP
                </span>
                {selectedPlan === "vip" && (
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[hsl(var(--status-gold))] text-black">
                    <Check className="h-4 w-4" />
                  </span>
                )}
              </div>

              <h2 className="atto-card-title font-heading mt-4 text-2xl font-bold">
                VIP Tournament Pass
              </h2>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="font-heading text-4xl font-bold">
                  RM {fees.vipAnnualFee.toFixed(0)}
                </span>
                <span className="text-xs text-[hsl(var(--muted-foreground))]">
                  / year
                </span>
              </div>

              <ul className="mt-6 space-y-2.5 text-sm text-[hsl(var(--muted-foreground))]">
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-[hsl(var(--status-gold))]" /> Dedicated smart gear locker</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-[hsl(var(--status-gold))]" /> 5 free guest passes / month</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-[hsl(var(--status-gold))]" /> Free cash tournament entries</li>
              </ul>
            </div>
          </button>
        </div>

        <div className="mt-10 flex justify-center">
          <button
            onClick={handleProceed}
            disabled={currentUser.outstandingFine > 0}
            className="btn-brand inline-flex min-h-[48px] items-center gap-2 rounded-xl px-8 py-3.5 text-sm disabled:opacity-50"
          >
            Proceed to DuitNow / Card Checkout <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

export default function PlanPage() {
  return (
    <Suspense fallback={<div className="arefin-container py-20 text-sm">Loading plans...</div>}>
      <PlanSelectionContent />
    </Suspense>
  );
}
