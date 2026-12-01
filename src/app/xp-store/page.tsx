"use client";

import React, { useState } from "react";
import { AlertTriangle, CheckCircle2, Coins, HandCoins } from "lucide-react";
import { XP_BUNDLES } from "@/data/arena-data";
import { useArena } from "@/lib/arena-context";

export default function XpStorePage() {
  const {
    currentUser,
    players,
    loans,
    buyXpBundle,
    requestOrIssueLoan,
    repayLoan,
  } = useArena();

  const [method, setMethod] = useState<"DuitNow QR" | "Card (Stripe)">("DuitNow QR");
  const [targetId, setTargetId] = useState(players[2]?.id ?? "u004");
  const [loanAmount, setLoanAmount] = useState(200);
  const [loanNote, setLoanNote] = useState("For tonight's Standard ladder entry");
  const [banner, setBanner] = useState("");

  const others = players.filter((p) => p.id !== currentUser.id);

  const handleBuy = (xp: number, priceRm: number, label: string) => {
    buyXpBundle(xp, priceRm, method);
    setBanner(`Credited +${xp.toLocaleString()} XP (${label}) via ${method}.`);
  };

  const handleLoan = (e: React.FormEvent) => {
    e.preventDefault();
    const res = requestOrIssueLoan(targetId, loanAmount, loanNote);
    if (!res.ok) {
      setBanner(res.error ?? "Loan failed.");
      return;
    }
    setBanner(`Issued ${loanAmount} XP social loan.`);
  };

  const handleRepay = (loanId: string) => {
    const res = repayLoan(loanId);
    setBanner(res.ok ? "Social XP loan marked REPAID." : res.error ?? "Unable to repay.");
  };

  return (
    <section className="py-12 md:py-20">
      <div className="arefin-container space-y-10">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-widest text-[hsl(var(--primary-bright))] uppercase">
              XP Economy · Balance: {currentUser.xp.toLocaleString()} XP
            </p>
            <h1 className="font-heading mt-2 text-3xl font-bold md:text-4xl">
              XP Store &amp; Social XP Loans
            </h1>
          </div>

          <div className="flex gap-2">
            {(["DuitNow QR", "Card (Stripe)"] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMethod(m)}
                className={`min-h-[44px] rounded-xl px-4 text-xs font-semibold ${
                  method === m ? "btn-brand" : "border border-[hsl(var(--border))] bg-[hsl(var(--card))]"
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        {banner && (
          <div className="flex items-center gap-2 rounded-xl border border-[hsl(var(--primary-bright))]/40 bg-[hsl(var(--primary-bright))]/10 p-4 text-xs font-semibold text-[hsl(var(--primary-bright))]">
            <CheckCircle2 className="h-4 w-4 shrink-0" /> {banner}
          </div>
        )}

        {/* XP Bundles */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {XP_BUNDLES.map((b) => (
            <div key={b.id} className="atto-card flex flex-col justify-between rounded-2xl p-7">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-widest text-[hsl(var(--primary-bright))] uppercase">
                    {b.label}
                  </span>
                  <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-bold text-amber-400">
                    {b.bonus}
                  </span>
                </div>
                <div className="font-heading mt-4 text-3xl font-bold text-amber-400">
                  {b.xp.toLocaleString()} XP
                </div>
                <div className="mt-1 text-sm text-[hsl(var(--muted-foreground))]">
                  RM {b.priceRm.toFixed(2)} via {method}
                </div>
              </div>
              <button
                onClick={() => handleBuy(b.xp, b.priceRm, b.label)}
                className="btn-brand mt-6 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl text-sm"
              >
                <Coins className="h-4 w-4" /> Top Up RM {b.priceRm}
              </button>
            </div>
          ))}
        </div>

        {/* Social XP Loans (§7.5) */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <form onSubmit={handleLoan} className="atto-card space-y-4 rounded-2xl p-6 lg:col-span-5">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-widest text-[hsl(var(--primary-bright))] uppercase">
              <HandCoins className="h-4 w-4" /> Lend XP to a Rival
            </div>
            <h2 className="font-heading text-xl font-bold">Issue Social XP Loan</h2>
            <div className="flex items-start gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-200">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
              <span>
                Social feature notice: T Sports tracks outstanding balances for transparency but does not legally enforce XP loans.
              </span>
            </div>
            <div>
              <label htmlFor="loan-player" className="block text-xs font-semibold uppercase">
                Recipient Player
              </label>
              <select
                id="loan-player"
                value={targetId}
                onChange={(e) => setTargetId(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-4 py-2.5 text-sm"
              >
                {others.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.displayName} ({p.xp} XP)
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="loan-amt" className="block text-xs font-semibold uppercase">
                Amount (XP)
              </label>
              <input
                id="loan-amt"
                type="number"
                min={50}
                max={currentUser.xp}
                value={loanAmount}
                onChange={(e) => setLoanAmount(Number(e.target.value))}
                className="mt-1.5 w-full rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-4 py-2.5 text-sm"
              />
            </div>
            <input
              type="text"
              value={loanNote}
              onChange={(e) => setLoanNote(e.target.value)}
              aria-label="Loan note"
              className="w-full rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-4 py-2.5 text-sm"
            />
            <button type="submit" className="btn-brand min-h-[44px] w-full rounded-xl text-sm">
              Transfer {loanAmount} XP Loan
            </button>
          </form>

          <div className="atto-card rounded-2xl p-6 lg:col-span-7">
            <h2 className="font-heading text-xl font-bold">Active &amp; Past XP Loans</h2>
            <div className="mt-4 space-y-3">
              {loans.map((l) => {
                const lender = players.find((p) => p.id === l.lenderId);
                const borrower = players.find((p) => p.id === l.borrowerId);
                return (
                  <div key={l.id} className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--surface-section))] p-4">
                    <div>
                      <div className="text-sm font-semibold">
                        {lender?.displayName} → {borrower?.displayName} ({l.amountXp} XP)
                      </div>
                      <div className="mt-0.5 text-xs text-[hsl(var(--muted-foreground))]">
                        {l.note} · {l.createdAt}
                      </div>
                    </div>
                    {l.status === "OUTSTANDING" ? (
                      <button
                        onClick={() => handleRepay(l.id)}
                        className="btn-brand min-h-[40px] rounded-lg px-4 text-xs"
                      >
                        Repay {l.amountXp} XP
                      </button>
                    ) : (
                      <span className="rounded-full bg-[hsl(var(--primary-bright))]/15 px-3 py-1 text-xs font-bold text-[hsl(var(--primary-bright))]">
                        REPAID
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
