"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, ShieldAlert, Swords } from "lucide-react";
import { useArena } from "@/lib/arena-context";

export default function PostChallengePage() {
  const router = useRouter();
  const { tables, activeBranch, settings, currentUser, postChallenge } = useArena();
  const branchTables = tables.filter((t) => t.branchId === activeBranch.id);

  const [betTier, setBetTier] = useState<"friendly" | "standard" | "high">("standard");
  const [tableId, setTableId] = useState(branchTables[0]?.id ?? "t01");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");

  const stake =
    betTier === "friendly"
      ? 0
      : betTier === "standard"
      ? settings.betTierStandardXp
      : settings.betTierHighXp;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = postChallenge({ tableId, betTier, xpStake: stake, note });
    if (!res.ok) {
      setError(res.error ?? "Failed to post challenge.");
      return;
    }
    router.push("/challenges");
  };

  return (
    <section className="hero-spotlight py-16 md:py-24">
      <div className="arefin-container">
        <div className="mx-auto max-w-xl">
          <div className="atto-card rounded-3xl p-8 md:p-10">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[hsl(var(--primary-bright))]/15 text-[hsl(var(--primary-bright))]">
              <Swords className="h-5 w-5" />
            </div>
            <h1 className="font-heading mt-4 text-3xl font-bold">
              Create Custom Challenge
            </h1>
            <p className="mt-2 text-sm text-[hsl(var(--muted-foreground))]">
              Available XP: <strong className="text-amber-400">{currentUser.xp.toLocaleString()} XP</strong>. Broadcasts to the Challenge Board and 55&quot; Venue TV.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <div>
                <span className="block text-xs font-semibold uppercase">Select Stake Tier</span>
                <div className="mt-2 grid grid-cols-3 gap-2.5">
                  {[
                    { id: "friendly" as const, label: "Friendly", xp: "0 XP" },
                    { id: "standard" as const, label: "Standard", xp: `${settings.betTierStandardXp} XP` },
                    { id: "high" as const, label: "High Stakes", xp: `${settings.betTierHighXp} XP` },
                  ].map((t) => (
                    <button
                      type="button"
                      key={t.id}
                      onClick={() => setBetTier(t.id)}
                      className={`rounded-xl border p-3 text-center transition ${
                        betTier === t.id
                          ? "border-[#14bb3e] bg-[#14bb3e]/15 text-[#14bb3e]"
                          : "border-[hsl(var(--border))]"
                      }`}
                    >
                      <div className="text-xs font-bold">{t.label}</div>
                      <div className="mt-0.5 font-mono text-xs">{t.xp}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="ch-table" className="block text-xs font-semibold uppercase">
                  Reserved Court
                </label>
                <select
                  id="ch-table"
                  value={tableId}
                  onChange={(e) => setTableId(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-4 py-2.5 text-sm outline-none"
                >
                  {branchTables.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name} ({t.group} · {t.status})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="ch-note" className="block text-xs font-semibold uppercase">
                  Challenge Note
                </label>
                <textarea
                  id="ch-note"
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Best of 5 sets — meet at Table 02!"
                  className="mt-1.5 w-full rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] p-3.5 text-sm outline-none focus:border-[hsl(var(--primary-bright))]"
                />
              </div>

              {error && (
                <div className="flex items-center gap-2 rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-xs text-red-300">
                  <ShieldAlert className="h-4 w-4 shrink-0" /> {error}
                </div>
              )}

              <button type="submit" className="btn-brand flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl text-sm">
                Publish Challenge ({stake} XP) <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
