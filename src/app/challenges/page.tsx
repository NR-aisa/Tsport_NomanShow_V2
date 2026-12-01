"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Plus, ShieldAlert, Swords } from "lucide-react";
import { useArena } from "@/lib/arena-context";

export default function ChallengesPage() {
  const router = useRouter();
  const { challenges, players, tables, currentUser, acceptChallenge } = useArena();
  const [tierFilter, setTierFilter] = useState<"all" | "friendly" | "standard" | "high">("all");
  const [errorMsg, setErrorMsg] = useState("");

  const filtered = challenges.filter((c) =>
    tierFilter === "all" ? true : c.betTier === tierFilter
  );

  const handleAccept = (id: string) => {
    const res = acceptChallenge(id);
    if (!res.ok) {
      setErrorMsg(res.error ?? "Unable to accept challenge.");
      return;
    }
    router.push("/challenges/accepted");
  };

  return (
    <section className="py-12 md:py-20">
      <div className="arefin-container space-y-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-widest text-[hsl(var(--primary-bright))] uppercase">
              1v1 Zero-Sum Arena · Balance: {currentUser.xp.toLocaleString()} XP
            </p>
            <h1 className="font-heading mt-2 text-3xl font-bold md:text-4xl">
              Challenge Board
            </h1>
            <p className="mt-2 text-sm text-[hsl(var(--muted-foreground))]">
              Accept an open match or post your own stake. XP balance is validated live upon acceptance.
            </p>
          </div>
          <Link href="/challenges/post" className="btn-brand inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm">
            <Plus className="h-4 w-4" /> Post a Challenge
          </Link>
        </div>

        <div className="flex flex-wrap gap-2">
          {(["all", "friendly", "standard", "high"] as const).map((tier) => (
            <button
              key={tier}
              onClick={() => setTierFilter(tier)}
              className={`min-h-[44px] rounded-xl px-4 text-xs font-semibold uppercase ${
                tierFilter === tier
                  ? "btn-brand"
                  : "border border-[hsl(var(--border))] bg-[hsl(var(--card))] text-[hsl(var(--muted-foreground))]"
              }`}
            >
              {tier}
            </button>
          ))}
        </div>

        {errorMsg && (
          <div className="flex items-center gap-2 rounded-xl border border-red-500/40 bg-red-500/10 p-4 text-xs text-red-300">
            <ShieldAlert className="h-4 w-4 shrink-0" /> {errorMsg}
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {filtered.map((ch) => {
            const challenger = players.find((p) => p.id === ch.challengerId);
            const table = tables.find((t) => t.id === ch.tableId);
            return (
              <article key={ch.id} className="atto-card flex flex-col justify-between rounded-2xl p-6">
                <div>
                  <div className="flex items-center justify-between">
                    <span className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase ${
                      ch.xpStake >= 500
                        ? "bg-[hsl(var(--status-crimson))]/15 text-[hsl(var(--status-crimson))]"
                        : ch.xpStake > 0
                        ? "bg-[hsl(var(--status-gold))]/15 text-[hsl(var(--status-gold))]"
                        : "bg-[hsl(var(--primary-bright))]/15 text-[hsl(var(--primary-bright))]"
                    }`}>
                      {ch.xpStake === 0 ? "Friendly (0 XP)" : `${ch.xpStake} XP Stake`}
                    </span>
                    <span className="text-xs text-[hsl(var(--muted-foreground))]">
                      {table?.name ?? "Court"} · {ch.createdMinutesAgo}m ago
                    </span>
                  </div>

                  <div className="mt-5 flex items-center gap-3">
                    <img
                      src={challenger?.avatar ?? "/assets/images/avatars/dp_user.png"}
                      alt={challenger?.displayName ?? "Challenger"}
                      className="h-12 w-12 rounded-full border border-[hsl(var(--primary-bright))] object-cover"
                    />
                    <div>
                      <h2 className="atto-card-title font-heading text-lg font-bold">
                        {challenger?.displayName ?? "Arena Player"}
                      </h2>
                      <div className="text-xs text-[hsl(var(--muted-foreground))]">
                        {challenger?.xp.toLocaleString()} XP · {challenger?.wins}W-{challenger?.losses}L
                      </div>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">
                    &ldquo;{ch.note}&rdquo;
                  </p>
                </div>

                <div className="mt-6">
                  {ch.status === "open" ? (
                    <button
                      onClick={() => handleAccept(ch.id)}
                      className="btn-brand flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl text-sm"
                    >
                      <Swords className="h-4 w-4" /> Accept Challenge
                    </button>
                  ) : (
                    <Link
                      href="/challenges/accepted"
                      className="btn-brand-outline flex min-h-[44px] w-full items-center justify-center rounded-xl text-xs"
                    >
                      View {ch.status.toUpperCase()} Matchup
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
