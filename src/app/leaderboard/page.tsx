"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Crown, Flame, Swords, Trophy } from "lucide-react";
import { useArena } from "@/lib/arena-context";

export default function LeaderboardPage() {
  const { players, currentUser, activeBranchId, activeBranch } = useArena();
  const [scope, setScope] = useState<"all" | "branch">("all");
  const [windowMode, setWindowMode] = useState<"weekly" | "alltime">("weekly");

  const ranked = [...players]
    .filter((p) => !p.leaderboardOptOut && (scope === "all" || p.branchId === activeBranchId))
    .sort((a, b) => b.xp - a.xp);

  const podium = ranked.slice(0, 3);

  return (
    <section className="py-12 md:py-20">
      <div className="arefin-container space-y-10">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-widest text-[hsl(var(--primary-bright))] uppercase">
              Arena Rankings · {scope === "branch" ? activeBranch.name : "All Malaysian Branches"}
            </p>
            <h1 className="font-heading mt-2 text-3xl font-bold md:text-4xl">
              League Leaderboard
            </h1>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setScope(scope === "all" ? "branch" : "all")}
              className="min-h-[44px] rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-4 text-xs font-semibold"
            >
              Scope: {scope === "all" ? "All Branches" : activeBranch.code}
            </button>
            <button
              onClick={() => setWindowMode(windowMode === "weekly" ? "alltime" : "weekly")}
              className="btn-brand min-h-[44px] rounded-xl px-4 text-xs"
            >
              {windowMode === "weekly" ? "This Week" : "All Time"}
            </button>
          </div>
        </div>

        {/* Olympic Podium */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {podium.map((p, idx) => (
            <div key={p.id} className="atto-card flex flex-col items-center rounded-2xl p-8 text-center">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase text-amber-400">
                {idx === 0 ? <Crown className="h-4 w-4" /> : <Trophy className="h-4 w-4" />}
                Rank #{idx + 1}
              </div>
              <img
                src={p.avatar}
                alt={p.displayName}
                className="mt-4 h-20 w-20 rounded-full border-2 border-[hsl(var(--primary-bright))] object-cover"
              />
              <h2 className="atto-card-title font-heading mt-4 text-xl font-bold">
                {p.displayName}
              </h2>
              <div className="mt-1 font-heading text-2xl font-bold text-[hsl(var(--primary-bright))]">
                {p.xp.toLocaleString()} XP
              </div>
              <div className="mt-2 inline-flex items-center gap-1 text-xs text-[hsl(var(--muted-foreground))]">
                <Flame className="h-3.5 w-3.5 text-amber-400" /> {p.wins}W · {p.losses}L
              </div>
            </div>
          ))}
        </div>

        {/* Full Standings Table */}
        <div className="atto-card overflow-hidden rounded-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[hsl(var(--border))] bg-[hsl(var(--surface-section))] text-xs uppercase text-[hsl(var(--muted-foreground))]">
                <tr>
                  <th className="px-6 py-4">Rank</th>
                  <th className="px-6 py-4">Player</th>
                  <th className="px-6 py-4">Record</th>
                  <th className="px-6 py-4">XP</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[hsl(var(--border))]">
                {ranked.map((p, idx) => {
                  const isMe = p.id === currentUser.id;
                  return (
                    <tr
                      key={p.id}
                      className={isMe ? "bg-[hsl(var(--primary-bright))]/10" : "hover:bg-white/[0.02]"}
                    >
                      <td className="px-6 py-4 font-heading font-bold">#{idx + 1}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img src={p.avatar} alt={p.displayName} className="h-9 w-9 rounded-full object-cover" />
                          <div>
                            <div className="font-semibold">
                              {p.displayName} {isMe && <span className="text-xs text-[hsl(var(--primary-bright))]">(You)</span>}
                            </div>
                            {p.isChampion && (
                              <span className="text-[10px] font-bold text-amber-400 uppercase">
                                Branch Champion
                              </span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-xs text-[hsl(var(--muted-foreground))]">
                        {p.wins}W – {p.losses}L
                      </td>
                      <td className="px-6 py-4 font-heading font-bold text-[hsl(var(--status-gold))]">
                        {p.xp.toLocaleString()} XP
                      </td>
                      <td className="px-6 py-4 text-right">
                        {!isMe && (
                          <Link
                            href="/challenges/post"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[hsl(var(--border))] px-3 py-1.5 text-xs font-semibold hover:border-[hsl(var(--status-crimson))]"
                          >
                            <Swords className="h-3.5 w-3.5 text-[hsl(var(--status-crimson))]" /> Challenge
                          </Link>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
