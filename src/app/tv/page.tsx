"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Crown, Flame, Megaphone, QrCode, Swords, Table2, Trophy } from "lucide-react";
import { TvDisplayMode } from "@/data/arena-data";
import { useArena } from "@/lib/arena-context";

const MODES: TvDisplayMode[] = ["leaderboard", "challenge", "bidding", "tables", "announcement"];

export default function TvDisplayPage() {
  const {
    activeBranch,
    players,
    tables,
    challenges,
    bids,
    tvMode,
    setTvMode,
    tvAnnouncement,
    tvAutoRotate,
    setTvAutoRotate,
    settings,
    gateRoomCode,
  } = useArena();

  useEffect(() => {
    if (!tvAutoRotate) return;
    const ms = Math.max(5, settings.screenRotationSeconds) * 1000;
    const id = setInterval(() => {
      const idx = MODES.indexOf(tvMode);
      setTvMode(MODES[(idx + 1) % MODES.length]);
    }, ms);
    return () => clearInterval(id);
  }, [tvAutoRotate, tvMode, setTvMode, settings.screenRotationSeconds]);

  const ranked = [...players].filter((p) => !p.leaderboardOptOut).sort((a, b) => b.xp - a.xp);
  const topChallenge = challenges.find((c) => c.status === "accepted") ?? challenges[0];
  const challenger = players.find((p) => p.id === topChallenge?.challengerId) ?? players[0];
  const opponent = players.find((p) => p.id === (topChallenge?.opponentId ?? "u003")) ?? players[1];
  const branchTables = tables.filter((t) => t.branchId === activeBranch.id);

  return (
    <div className="min-h-screen bg-[#070a10] p-6 text-white md:p-10">
      {/* Broadcast Header */}
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div className="flex items-center gap-3.5">
          <img
            src="/assets/images/company_logo.png"
            alt="T Sports Broadcast"
            className="h-12 w-12 rounded-md border border-[hsl(var(--primary-bright))]/50 object-cover"
          />
          <div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[hsl(var(--status-live))]" />
              <span className="text-xs font-bold tracking-widest text-[hsl(var(--primary-bright))] uppercase">
                55&quot; STADIUM TV DISPLAY · {activeBranch.name}
              </span>
            </div>
            <h1 className="font-heading text-2xl font-bold">
              T SPORTS — NO MAN SHOW ARENA WALL
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {MODES.map((m) => (
            <button
              key={m}
              onClick={() => setTvMode(m)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold uppercase transition ${
                tvMode === m ? "bg-[hsl(var(--primary-bright))] text-white" : "bg-white/10 text-slate-300 hover:bg-white/15"
              }`}
            >
              {m}
            </button>
          ))}
          <button
            onClick={() => setTvAutoRotate(!tvAutoRotate)}
            className="rounded-lg border border-white/20 px-3 py-1.5 text-xs font-semibold"
          >
            Auto: {tvAutoRotate ? `ON (${settings.screenRotationSeconds}s)` : "OFF"}
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-1 rounded-lg border border-white/20 px-3 py-1.5 text-xs text-slate-300 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Exit
          </Link>
        </div>
      </div>

      {/* Main Broadcast Stage */}
      <div className="mx-auto mt-6 grid max-w-7xl grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
        <div className="lg:col-span-9">
          {tvMode === "leaderboard" && (
            <div className="h-full rounded-lg border border-white/10 bg-[#111723] p-6">
              <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-amber-400 uppercase">
                <Trophy className="h-4 w-4" /> Branch Standings
              </div>
              <div className="mt-5 space-y-3">
                {ranked.slice(0, 7).map((p, idx) => (
                  <div
                    key={p.id}
                    className={`flex items-center justify-between rounded-md border p-4 ${
                      idx === 0
                        ? "border-amber-400/50 bg-amber-400/10"
                        : "border-white/10 bg-white/[0.03]"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span className="font-heading w-8 text-2xl font-bold text-[hsl(var(--primary-bright))]">
                        #{idx + 1}
                      </span>
                      <img src={p.avatar} alt={p.displayName} className="h-12 w-12 rounded-full object-cover" />
                      <div>
                        <div className="font-heading text-xl font-bold">{p.displayName}</div>
                        <div className="text-xs text-slate-400">
                          {p.wins}W – {p.losses}L {p.isChampion ? "· Reigning Champion" : ""}
                        </div>
                      </div>
                    </div>
                    <div className="font-heading text-2xl font-bold text-amber-400">
                      {p.xp.toLocaleString()} XP
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tvMode === "challenge" && (
            <div className="flex h-full flex-col justify-center rounded-lg border border-white/10 bg-[#111723] p-6 text-center">
              <div>
                <span className="inline-flex items-center gap-2 rounded-md bg-[hsl(var(--status-crimson))]/20 px-4 py-1 text-xs font-bold text-[hsl(var(--status-crimson))] uppercase">
                  <Swords className="h-4 w-4" /> Featured Challenge Match · {topChallenge?.xpStake ?? 200} XP Pot
                </span>
              </div>
              <div className="mt-8 grid grid-cols-1 items-center gap-8 md:grid-cols-11">
                <div className="md:col-span-5">
                  <img src={challenger.avatar} alt={challenger.displayName} className="mx-auto h-32 w-32 rounded-full border-4 border-[hsl(var(--primary-bright))] object-cover" />
                  <h2 className="font-heading mt-4 text-3xl font-bold">{challenger.displayName}</h2>
                  <p className="text-lg font-bold text-[hsl(var(--primary-bright))]">{challenger.xp.toLocaleString()} XP</p>
                </div>
                <div className="font-heading text-5xl font-bold text-[hsl(var(--status-crimson))] md:col-span-1">VS</div>
                <div className="md:col-span-5">
                  <img src={opponent.avatar} alt={opponent.displayName} className="mx-auto h-32 w-32 rounded-full border-4 border-amber-400 object-cover" />
                  <h2 className="font-heading mt-4 text-3xl font-bold">{opponent.displayName}</h2>
                  <p className="text-lg font-bold text-amber-400">{opponent.xp.toLocaleString()} XP</p>
                </div>
              </div>
            </div>
          )}

          {tvMode === "bidding" && (
            <div className="h-full rounded-lg border border-white/10 bg-[#111723] p-6">
              <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-amber-400 uppercase">
                <Crown className="h-4 w-4" /> Champion Bidding Board
              </div>
              <div className="mt-5 space-y-3">
                {bids.slice(0, 3).map((b, idx) => {
                  const p = players.find((pl) => pl.id === b.playerId);
                  return (
                    <div key={b.id} className="flex items-center justify-between rounded-md border border-white/10 bg-white/[0.03] p-5">
                      <div className="flex items-center gap-4">
                        <span className="font-heading text-3xl font-bold text-amber-400">#{idx + 1}</span>
                        <img src={p?.avatar ?? "/assets/images/avatars/dp_user.png"} alt={p?.displayName ?? "Bidder"} className="h-12 w-12 rounded-full object-cover" />
                        <div>
                          <div className="font-heading text-xl font-bold">{p?.displayName}</div>
                          <div className="text-xs text-slate-400">{b.message}</div>
                        </div>
                      </div>
                      <div className="font-heading text-3xl font-bold text-amber-400">
                        {b.amountXp} XP
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {tvMode === "tables" && (
            <div className="h-full rounded-lg border border-white/10 bg-[#111723] p-6">
              <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-[hsl(var(--primary-bright))] uppercase">
                <Table2 className="h-4 w-4" /> Court Occupancy Wall
              </div>
              <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-3">
                {branchTables.map((t) => (
                  <div
                    key={t.id}
                    className={`rounded-md border p-4 ${
                      t.status === "free"
                        ? "border-[hsl(var(--status-live))]/50 bg-[hsl(var(--status-live))]/10"
                        : "border-white/10 bg-white/[0.04]"
                    }`}
                  >
                    <div className="font-heading text-lg font-bold">{t.name}</div>
                    <div className="mt-1 text-xs font-bold uppercase text-slate-300">{t.status}</div>
                    <div className="mt-2 text-[11px] text-slate-400">{t.group}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tvMode === "announcement" && (
            <div className="flex h-full flex-col justify-center rounded-lg border border-[hsl(var(--primary-bright))]/40 bg-[#111723] p-6">
              <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-[hsl(var(--primary-bright))] uppercase">
                <Megaphone className="h-4 w-4" /> Venue Announcement
              </div>
              <h2 className="font-heading mt-4 text-4xl leading-snug font-bold">
                {tvAnnouncement}
              </h2>
            </div>
          )}
        </div>

        {/* Right Broadcast Sidebar */}
        <div className="flex flex-col gap-6 lg:col-span-3">
          <div className="rounded-lg border border-white/10 bg-[#111723] p-6 text-center">
            <div className="mx-auto w-fit rounded-md bg-white p-3">
              <QrCode className="h-28 w-28 text-slate-900" />
            </div>
            <div className="font-heading mt-4 text-lg font-bold">Scan to Walk In</div>
            <p className="mt-1 text-xs text-slate-400">
              RM {settings.walkInSessionFee.toFixed(0)} Walk-In or RM {settings.membershipMonthlyFee.toFixed(0)}/mo (+ RM {settings.membershipVisitFee.toFixed(2)}/visit) · Gate Code {gateRoomCode}
            </p>
          </div>

          <div className="flex flex-1 flex-col justify-between rounded-lg border border-white/10 bg-[#111723] p-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase">
                <Flame className="h-4 w-4" /> Venue Telemetry
              </div>
              <div className="mt-3 space-y-2 text-xs text-slate-300">
                <div>Climate: {activeBranch.telemetry.tempC}°C · {activeBranch.telemetry.humidityPct}% RH</div>
                <div>Lighting: {activeBranch.telemetry.lightingLux} Lux ITTF</div>
                <div>Vision: {activeBranch.telemetry.aiCamerasOnline}</div>
              </div>
            </div>
            <div className="mt-4 border-t border-white/10 pt-3 text-[11px] text-slate-400">
              Open 24 Hours · 365 Days Autonomous
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
