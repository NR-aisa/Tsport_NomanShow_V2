"use client";

import React from "react";
import Link from "next/link";
import { Award, Coins, EyeOff, ShieldCheck, Wallet } from "lucide-react";
import { useArena } from "@/lib/arena-context";

export default function ProfilePage() {
  const {
    currentUser,
    toggleLeaderboardOptOut,
    loans,
    transactions,
    issueOrWaiveFine,
  } = useArena();

  const myTx = transactions.filter((t) => t.playerId === currentUser.id);
  const myLoans = loans.filter(
    (l) => l.borrowerId === currentUser.id || l.lenderId === currentUser.id
  );

  return (
    <section className="py-12 md:py-20">
      <div className="arefin-container space-y-8">
        <div className="atto-card flex flex-col justify-between gap-6 rounded-3xl p-8 md:flex-row md:items-center">
          <div className="flex items-center gap-5">
            <img
              src={currentUser.avatar}
              alt={currentUser.displayName}
              className="h-20 w-20 rounded-2xl border-2 border-[hsl(var(--primary-bright))] object-cover"
            />
            <div>
              <span className="rounded-full bg-[hsl(var(--primary-bright))]/15 px-3 py-0.5 text-xs font-bold text-[hsl(var(--primary-bright))] uppercase">
                {currentUser.membership} Membership
              </span>
              <h1 className="font-heading mt-2 text-3xl font-bold">{currentUser.name}</h1>
              <p className="mt-1 text-xs text-[hsl(var(--muted-foreground))]">
                {currentUser.phone} · {currentUser.email} · IC ****{currentUser.icLast4}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--surface-section))] px-5 py-3">
              <div className="text-[11px] text-[hsl(var(--muted-foreground))] uppercase">XP Balance</div>
              <div className="font-heading text-2xl font-bold text-amber-400">
                {currentUser.xp.toLocaleString()} XP
              </div>
            </div>
            <Link href="/xp-store" className="btn-brand inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 text-sm">
              <Coins className="h-4 w-4" /> Buy / Loan XP
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* PDPA Privacy Toggle (§9.3) */}
          <div className="atto-card rounded-2xl p-6">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-widest text-[hsl(var(--primary-bright))] uppercase">
              <ShieldCheck className="h-4 w-4" /> PDPA 2010 Privacy Controls
            </div>
            <h2 className="font-heading mt-2 text-xl font-bold">
              Public Leaderboard Visibility
            </h2>
            <p className="mt-2 text-sm text-[hsl(var(--muted-foreground))]">
              Opt out anytime to stay ranked internally while hiding your display name and photo from public leaderboards and the 55&quot; Venue TV.
            </p>
            <label className="mt-5 flex min-h-[44px] cursor-pointer items-center justify-between rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--surface-section))] px-4 py-3">
              <span className="flex items-center gap-2 text-sm font-medium">
                <EyeOff className="h-4 w-4 text-[hsl(var(--muted-foreground))]" />
                Hide me from public leaderboards
              </span>
              <input
                type="checkbox"
                checked={!!currentUser.leaderboardOptOut}
                onChange={toggleLeaderboardOptOut}
                className="h-5 w-5 accent-[hsl(var(--primary-bright))]"
              />
            </label>
          </div>

          {/* Fines & Social Loans */}
          <div className="atto-card rounded-2xl p-6">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-widest text-amber-400 uppercase">
              <Wallet className="h-4 w-4" /> Account Standing &amp; Loans
            </div>
            <h2 className="font-heading mt-2 text-xl font-bold">
              Fines &amp; Social XP Loans
            </h2>
            <div className="mt-4 flex items-center justify-between rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--surface-section))] p-4">
              <div>
                <div className="text-xs text-[hsl(var(--muted-foreground))]">Outstanding Fine</div>
                <div className="font-heading text-xl font-bold">
                  RM {currentUser.outstandingFine.toFixed(2)}
                </div>
              </div>
              {currentUser.outstandingFine > 0 ? (
                <button
                  onClick={() => issueOrWaiveFine(currentUser.id, "pay")}
                  className="btn-brand rounded-xl px-4 py-2 text-xs"
                >
                  Pay Fine Now
                </button>
              ) : (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[hsl(var(--status-live))]">
                  <Award className="h-4 w-4" /> Clear Standing
                </span>
              )}
            </div>

            <div className="mt-4 space-y-2 text-xs">
              {myLoans.map((l) => (
                <div key={l.id} className="flex items-center justify-between rounded-xl border border-[hsl(var(--border))] px-4 py-3">
                  <span>{l.amountXp} XP Loan · {l.note}</span>
                  <span className="font-bold text-amber-400">{l.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Transaction History */}
        <div className="atto-card rounded-2xl p-6">
          <h2 className="font-heading text-xl font-bold">Recent Payments</h2>
          <div className="mt-4 space-y-2">
            {myTx.map((t) => (
              <div key={t.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--surface-section))] px-4 py-3 text-sm">
                <div>
                  <span className="font-semibold">{t.type}</span>{" "}
                  <span className="text-xs text-[hsl(var(--muted-foreground))]">via {t.method}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-xs text-[hsl(var(--muted-foreground))]">{t.timestamp}</span>
                  <span className="font-heading font-bold text-[hsl(var(--status-gold))]">
                    RM {t.amountRm.toFixed(2)}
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
