"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Swords, Trophy } from "lucide-react";
import { useArena } from "@/lib/arena-context";

export default function ChallengeAcceptedPage() {
  const {
    challenges,
    acceptedChallenge,
    players,
    tables,
    currentUser,
    gateRoomCode,
    completeMatch,
  } = useArena();

  const match =
    acceptedChallenge ??
    challenges.find((c) => c.status !== "open") ??
    challenges[0];

  const challenger = players.find((p) => p.id === match?.challengerId) ?? players[0];
  const opponent = players.find((p) => p.id === (match?.opponentId ?? currentUser.id)) ?? currentUser;
  const table = tables.find((t) => t.id === match?.tableId);

  const [countdown, setCountdown] = useState(299);

  useEffect(() => {
    const id = setInterval(() => setCountdown((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, []);

  const mm = String(Math.floor(countdown / 60)).padStart(2, "0");
  const ss = String(countdown % 60).padStart(2, "0");
  const winner = players.find((p) => p.id === match?.winnerId);

  return (
    <section className="hero-spotlight py-14 md:py-24">
      <div className="arefin-container">
        <div className="atto-card overflow-hidden rounded-3xl p-8 md:p-12">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[hsl(var(--border))] pb-6">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#14bb3e]/15 px-3.5 py-1 text-xs font-bold text-[#14bb3e] uppercase">
                <Swords className="h-3.5 w-3.5" /> Synced to 55&quot; Venue TV
              </span>
              <h1 className="font-heading mt-3 text-3xl font-bold md:text-4xl">
                Official 1v1 Arena Matchup
              </h1>
            </div>
            <div className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--surface-section))] px-5 py-3 text-right">
              <div className="text-[11px] text-[hsl(var(--muted-foreground))] uppercase">
                {table?.name ?? "Table 04"} · Room {gateRoomCode}
              </div>
              <div className="font-heading text-2xl font-bold text-[hsl(var(--primary-bright))] tabular-nums">
                {mm}:{ss}
              </div>
            </div>
          </div>

          {/* Mortal Kombat Style Face-Off */}
          <div className="mt-10 grid grid-cols-1 items-center gap-8 md:grid-cols-11">
            <div className="flex flex-col items-center rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--surface-section))] p-6 text-center md:col-span-5">
              <img
                src={challenger.avatar}
                alt={challenger.displayName}
                className="h-24 w-24 rounded-full border-4 border-[#14bb3e] object-cover"
              />
              <p className="mt-4 text-xs font-semibold tracking-widest text-[#14bb3e] uppercase">
                Challenger
              </p>
              <h2 className="font-heading mt-1 text-2xl font-bold">{challenger.displayName}</h2>
              <p className="mt-1 text-sm text-[hsl(var(--muted-foreground))]">
                {challenger.xp.toLocaleString()} XP · {challenger.wins}W-{challenger.losses}L
              </p>
            </div>

            <div className="flex flex-col items-center justify-center md:col-span-1">
              <div className="font-heading text-4xl font-bold text-[#14bb3e]">VS</div>
              <span className="mt-2 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-bold text-amber-400">
                {match?.xpStake ?? 0} XP
              </span>
            </div>

            <div className="flex flex-col items-center rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--surface-section))] p-6 text-center md:col-span-5">
              <img
                src={opponent.avatar}
                alt={opponent.displayName}
                className="h-24 w-24 rounded-full border-4 border-amber-400 object-cover"
              />
              <p className="mt-4 text-xs font-semibold tracking-widest text-amber-400 uppercase">
                Accepter
              </p>
              <h2 className="font-heading mt-1 text-2xl font-bold">{opponent.displayName}</h2>
              <p className="mt-1 text-sm text-[hsl(var(--muted-foreground))]">
                {opponent.xp.toLocaleString()} XP · {opponent.wins}W-{opponent.losses}L
              </p>
            </div>
          </div>

          {/* Zero-Sum Settlement Controls */}
          <div className="mt-10 rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--surface-section))] p-6">
            {match?.status === "completed" && winner ? (
              <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-6 w-6 text-[#14bb3e]" />
                  <div>
                    <div className="font-heading text-lg font-bold">
                      Match Settled: {winner.displayName} Won (+{match.xpStake} XP)
                    </div>
                    <p className="text-xs text-[hsl(var(--muted-foreground))]">
                      Zero-sum XP transfer completed and leaderboard updated live.
                    </p>
                  </div>
                </div>
                <Link href="/leaderboard" className="btn-brand rounded-xl px-5 py-2.5 text-sm">
                  View Updated Ranks
                </Link>
              </div>
            ) : (
              <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
                <div>
                  <div className="font-heading text-base font-bold">
                    Record Match Outcome (Zero-Sum XP Transfer)
                  </div>
                  <p className="mt-1 text-xs text-[hsl(var(--muted-foreground))]">
                    Winner gains {match?.xpStake ?? 0} XP; loser forfeits {match?.xpStake ?? 0} XP.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => match && completeMatch(match.id, challenger.id)}
                    className="btn-brand inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 text-xs"
                  >
                    <Trophy className="h-4 w-4" /> {challenger.displayName} Wins
                  </button>
                  <button
                    onClick={() => match && completeMatch(match.id, opponent.id)}
                    className="btn-brand-outline inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 text-xs"
                  >
                    <Trophy className="h-4 w-4" /> {opponent.displayName} Wins
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
