"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Bell,
  CheckCircle2,
  Clock,
  Coins,
  Crown,
  Flame,
  Gift,
  LogOut,
  MapPin,
  QrCode,
  Radar,
  Route,
  ShieldAlert,
  Sparkles,
  Swords,
  Table2,
  Trophy,
  User,
  Zap,
} from "lucide-react";
import { useArena } from "@/lib/arena-context";

export default function PlayerDashboardPage() {
  const router = useRouter();
  const {
    currentUser,
    players,
    activeBranch,
    getEffectiveFees,
    settings,
    setSelectedPlan,
    tables,
    activeTableId,
    sessionSecondsRemaining,
    checkoutSession,
    unreadCount,
    setInboxOpen,
    gateRoomCode,
    challenges,
    acceptChallenge,
    adjustPlayerXp,
  } = useArena();

  const fees = getEffectiveFees();

  const [chestOpened, setChestOpened] = useState(false);
  const [challengeErr, setChallengeErr] = useState("");

  const activeTable = tables.find((t) => t.id === activeTableId);
  const hrs = String(Math.floor(sessionSecondsRemaining / 3600)).padStart(2, "0");
  const mins = String(Math.floor((sessionSecondsRemaining % 3600) / 60)).padStart(2, "0");
  const secs = String(sessionSecondsRemaining % 60).padStart(2, "0");

  const playerLevel = Math.max(1, Math.floor(currentUser.xp / 150) + 1);
  const levelFloorXp = (playerLevel - 1) * 150;
  const levelProgressPct = Math.min(100, Math.round(((currentUser.xp - levelFloorXp) / 150) * 100));

  const openChallenges = challenges.filter((c) => c.status === "open");
  const top3 = [...players]
    .filter((p) => !p.leaderboardOptOut)
    .sort((a, b) => b.xp - a.xp)
    .slice(0, 3);

  const handleOpenChest = () => {
    if (chestOpened) return;
    setChestOpened(true);
    adjustPlayerXp(currentUser.id, 200);
  };

  const handleQuickAccept = (id: string) => {
    const res = acceptChallenge(id);
    if (!res.ok) {
      setChallengeErr(res.error ?? "Cannot accept match.");
      return;
    }
    router.push("/challenges/accepted");
  };

  const heroTiles = [
    {
      href: "/path",
      title: "MASTERY PATH",
      subtitle: "Duolingo S-Curve",
      badge: `LVL ${playerLevel}`,
      accent: "#3b82f6",
      icon: Route,
    },
    {
      href: "/challenges",
      title: "CHALLENGES",
      subtitle: "Bet & Win XP",
      badge: `${openChallenges.length} OPEN`,
      accent: "#f13b60",
      icon: Swords,
    },
    {
      href: "/leaderboard",
      title: "LEADERBOARD",
      subtitle: "Arena TV Rank",
      badge: `TOP: ${top3[0]?.xp ?? 2340} XP`,
      accent: "#f9a816",
      icon: Trophy,
    },
    {
      href: "/seek",
      title: "SEEK PLAYER",
      subtitle: "Find Teammate",
      badge: "RADAR ON",
      accent: "#3b82f6",
      icon: Radar,
    },
    {
      href: "/bidding",
      title: "STAR BIDDING",
      subtitle: "Play Champion",
      badge: "AUCTION LIVE",
      accent: "#a855f7",
      icon: Crown,
    },
  ];

  const utilityLinks = [
    { href: "/tables", label: "10-Table Radar", icon: Table2 },
    { href: "/path", label: "S-Curve Mastery Path", icon: Route },
    { href: "/xp-store", label: "XP Store & Loans", icon: Coins },
    { href: "/profile", label: "My Profile & PDPA", icon: User },
  ];

  return (
    <section className="hero-spotlight py-12 md:py-16">
      <div className="arefin-container space-y-8">
        {/* 1. GAMIFIED PLAYER COMMAND HUD */}
        <div className="atto-card grid grid-cols-1 items-center gap-8 rounded-3xl p-7 md:p-9 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-4">
              <img
                src={currentUser.avatar}
                alt={currentUser.displayName}
                className="h-20 w-20 rounded-2xl border-2 border-[#f9a816] object-cover"
              />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[hsl(var(--primary-bright))]/15 px-3 py-0.5 text-[11px] font-bold text-[hsl(var(--primary-bright))] uppercase">
                    NO-MAN HUB · LVL {playerLevel}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-bold text-amber-400">
                    <Flame className="h-3.5 w-3.5" /> 7-Day Streak
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-[hsl(var(--muted-foreground))]">
                    <MapPin className="h-3.5 w-3.5 text-[hsl(var(--primary-bright))]" />
                    {activeBranch.name}
                  </span>
                </div>
                <h1 className="font-heading mt-2 text-3xl font-bold">
                  Good evening, {currentUser.name}
                </h1>
                <div className="mt-1.5 flex flex-wrap gap-4 text-xs text-[hsl(var(--muted-foreground))]">
                  <span className="font-bold text-amber-400">
                    {currentUser.xp.toLocaleString()} XP
                  </span>
                  <span>
                    Record: {currentUser.wins}W – {currentUser.losses}L
                  </span>
                  <span className="font-mono">PASS: {gateRoomCode}</span>
                </div>
              </div>
            </div>

            {/* Level XP Progress Bar + Direct S-Curve Path CTA */}
            <div className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--surface-section))] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold">
                  Level {playerLevel} → Level {playerLevel + 1}
                </span>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-amber-400">
                    {currentUser.xp - levelFloorXp} / 150 XP ({levelProgressPct}%)
                  </span>
                  <Link
                    href="/path"
                    className="inline-flex items-center gap-1 rounded-lg bg-[hsl(var(--primary-bright))]/15 px-2.5 py-1 text-[11px] font-bold text-[hsl(var(--primary-bright))] hover:bg-[hsl(var(--primary-bright))] hover:text-white"
                  >
                    <Route className="h-3 w-3" /> Open S-Curve Path →
                  </Link>
                </div>
              </div>
              <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-black/40">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#2f73f0] to-[#f9a816] transition-all duration-500"
                  style={{ width: `${levelProgressPct}%` }}
                />
              </div>
            </div>
          </div>

          {/* Right: Active Court Timer & Daily Loot Chest */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--surface-section))] p-5">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[hsl(var(--status-live))] uppercase">
                  <Clock className="h-4 w-4" />
                  {activeTable ? `Active on ${activeTable.name}` : "No Table Claimed"}
                </span>
                <button
                  onClick={() => setInboxOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[hsl(var(--border))] px-2.5 py-1 text-xs font-semibold hover:border-[hsl(var(--primary-bright))]"
                >
                  <Bell className="h-3.5 w-3.5 text-[hsl(var(--primary-bright))]" /> Inbox ({unreadCount})
                </button>
              </div>
              <div className="font-heading mt-2 text-3xl font-bold tabular-nums">
                {activeTable ? `${hrs}:${mins}:${secs}` : "00:00:00"}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {activeTable ? (
                  <button
                    onClick={checkoutSession}
                    className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded-xl border border-red-500/40 bg-red-500/10 px-4 text-xs font-semibold text-red-300 hover:bg-red-500/20"
                  >
                    <LogOut className="h-4 w-4" /> Check Out
                  </button>
                ) : (
                  <Link
                    href="/tables"
                    className="btn-brand inline-flex min-h-[40px] flex-1 items-center justify-center rounded-xl px-4 text-xs"
                  >
                    Claim Table
                  </Link>
                )}
                <Link
                  href="/pass"
                  className="btn-brand-outline inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl px-4 text-xs"
                >
                  <QrCode className="h-4 w-4" /> Gate QR
                </Link>
              </div>
            </div>

            {/* Daily Quest Loot Chest */}
            <div className="flex items-center justify-between gap-4 rounded-2xl border border-amber-500/35 bg-amber-500/10 p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-400/20 text-amber-400">
                  <Gift className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-amber-300 uppercase">
                    Daily Check-In Chest
                  </div>
                  <div className="text-xs text-[hsl(var(--muted-foreground))]">
                    {chestOpened ? "+200 XP Credited!" : "Tap to claim +200 bonus XP"}
                  </div>
                </div>
              </div>
              <button
                onClick={handleOpenChest}
                disabled={chestOpened}
                className={`min-h-[40px] shrink-0 rounded-xl px-4 text-xs font-bold ${
                  chestOpened
                    ? "bg-[hsl(var(--primary-bright))]/20 text-[hsl(var(--primary-bright))]"
                    : "bg-amber-400 text-black hover:bg-amber-300"
                }`}
              >
                {chestOpened ? (
                  <span className="inline-flex items-center gap-1">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Opened
                  </span>
                ) : (
                  "Open +200 XP"
                )}
              </button>
            </div>
          </div>
        </div>

        {/* 2. SECOND LAYER: PRICING STATEMENT & INSTANT CHECK-IN */}
        <div className="atto-card rounded-3xl p-6 md:p-8">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-widest text-[hsl(var(--primary-bright))] uppercase">
                Layer 2 · Dynamic Pricing Statement &amp; Check-In
              </p>
              <h2 className="font-heading mt-1 text-2xl font-bold">
                Choose Your Pass &amp; Check In Now
              </h2>
              <p className="mt-1 text-xs text-[hsl(var(--muted-foreground))]">
                Rates update dynamically per branch ({activeBranch.name}). Overstay fine policy: RM {settings.overstayFineAmount.toFixed(0)}.
              </p>
            </div>
            <Link href="/plan" className="text-xs font-semibold text-[hsl(var(--primary-bright))] hover:underline">
              Compare All Plan Details →
            </Link>
          </div>

          <div className="-mx-1 mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-1 pb-2 md:mx-0 md:mt-6 md:grid md:grid-cols-3 md:gap-4 md:overflow-visible md:px-0 md:pb-0">
            <div className="w-[82%] shrink-0 snap-center rounded-2xl border border-[hsl(var(--primary-bright))]/50 bg-[hsl(var(--surface-section))] p-5 md:w-auto">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[hsl(var(--primary-bright))] uppercase">
                  {currentUser.membership === "active" ? "Active Member Check-In" : "Monthly Unlimited"}
                </span>
                <span className="rounded-full bg-[hsl(var(--primary-bright))]/15 px-2.5 py-0.5 text-[10px] font-bold text-[hsl(var(--primary-bright))]">
                  ~90 sen / day
                </span>
              </div>
              <div className="font-heading mt-3 text-2xl font-bold">
                RM {currentUser.membership === "active" ? fees.visitFee.toFixed(2) : fees.monthlyFee.toFixed(0)}
                <span className="ml-1.5 text-xs font-normal text-[hsl(var(--muted-foreground))]">
                  {currentUser.membership === "active" ? "/ visit" : `/ mo + RM ${fees.visitFee.toFixed(2)}/visit`}
                </span>
              </div>
              <button
                onClick={() => {
                  setSelectedPlan("membership");
                  router.push("/payment");
                }}
                className="btn-brand mt-4 flex min-h-[40px] w-full items-center justify-center rounded-xl text-xs"
              >
                {currentUser.membership === "active" ? `Check In (RM ${fees.visitFee.toFixed(2)})` : "Join & Check In"}
              </button>
            </div>

            <div className="w-[82%] shrink-0 snap-center rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--surface-section))] p-5 md:w-auto">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-amber-400 uppercase">Walk-In Guest Pass</span>
                <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold">
                  {settings.walkInDurationMinutes / 60} Hours
                </span>
              </div>
              <div className="font-heading mt-3 text-2xl font-bold">
                RM {fees.walkInFee.toFixed(0)}
                <span className="ml-1.5 text-xs font-normal text-[hsl(var(--muted-foreground))]">
                  / single session
                </span>
              </div>
              <button
                onClick={() => {
                  setSelectedPlan("walkin");
                  router.push("/payment");
                }}
                className="btn-brand-outline mt-4 flex min-h-[40px] w-full items-center justify-center rounded-xl text-xs"
              >
                Walk-In Check-In (RM {fees.walkInFee.toFixed(0)})
              </button>
            </div>

            <div className="w-[82%] shrink-0 snap-center rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--surface-section))] p-5 md:w-auto">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#f9a816] uppercase">VIP Annual Tournament</span>
                <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[10px] font-bold text-amber-400">
                  Save RM 230
                </span>
              </div>
              <div className="font-heading mt-3 text-2xl font-bold">
                RM {fees.vipAnnualFee.toFixed(0)}
                <span className="ml-1.5 text-xs font-normal text-[hsl(var(--muted-foreground))]">
                  / year
                </span>
              </div>
              <button
                onClick={() => {
                  setSelectedPlan("vip");
                  router.push("/payment");
                }}
                className="btn-brand-outline mt-4 flex min-h-[40px] w-full items-center justify-center rounded-xl text-xs"
              >
                Upgrade to VIP
              </button>
            </div>
          </div>
        </div>

        {/* 3. V1 GAMIFIED ACTION TILES */}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-5 lg:gap-4">
          {heroTiles.map((tile, idx) => {
            const Icon = tile.icon;
            return (
              <Link
                key={tile.href}
                href={tile.href}
                className={`atto-card rounded-2xl p-4 sm:p-6 ${
                  idx === heroTiles.length - 1 ? "col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-xl"
                    style={{ backgroundColor: `${tile.accent}22`, color: tile.accent }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span
                    className="rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase"
                    style={{ backgroundColor: `${tile.accent}1f`, color: tile.accent }}
                  >
                    {tile.badge}
                  </span>
                </div>
                <h2 className="atto-card-title font-heading mt-4 text-lg font-bold">
                  {tile.title}
                </h2>
                <p className="mt-1 text-xs text-[hsl(var(--muted-foreground))]">
                  {tile.subtitle}
                </p>
              </Link>
            );
          })}
        </div>

        {/* 3. INLINE OPEN CHALLENGES + MINI PODIUM */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="atto-card rounded-2xl p-5 sm:p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-semibold tracking-widest text-[#f13b60] uppercase">
                  Active Arena Pots
                </p>
                <h2 className="font-heading mt-1 text-lg font-bold sm:text-xl">
                  Open 1v1 Challenges
                </h2>
              </div>
              <Link href="/challenges/post" className="btn-brand shrink-0 whitespace-nowrap rounded-xl px-4 py-2 text-xs">
                + Post Match
              </Link>
            </div>

            {challengeErr && (
              <div className="mt-4 flex items-center gap-2 rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-xs text-red-300">
                <ShieldAlert className="h-4 w-4 shrink-0" /> {challengeErr}
              </div>
            )}

            <div className="mt-5 space-y-3">
              {openChallenges.map((c) => {
                const ch = players.find((p) => p.id === c.challengerId);
                return (
                  <div
                    key={c.id}
                    className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--surface-section))] p-4"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={ch?.avatar ?? "/assets/images/avatars/dp_user.png"}
                        alt={ch?.displayName ?? "Player"}
                        className="h-10 w-10 rounded-full object-cover"
                      />
                      <div>
                        <div className="text-sm font-bold">{ch?.displayName}</div>
                        <div className="text-xs text-[hsl(var(--muted-foreground))]">
                          {c.note}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="rounded-full bg-[#f13b60]/15 px-3 py-1 text-xs font-bold text-[#f13b60]">
                        {c.xpStake === 0 ? "Friendly" : `${c.xpStake} XP`}
                      </span>
                      <button
                        onClick={() => handleQuickAccept(c.id)}
                        className="btn-brand min-h-[38px] rounded-xl px-4 text-xs"
                      >
                        Accept
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="atto-card rounded-2xl p-6">
              <div className="flex items-center justify-between">
                <h2 className="font-heading text-xl font-bold">Top 3 Rivals</h2>
                <Link href="/leaderboard" className="text-xs font-semibold text-[hsl(var(--primary-bright))] hover:underline">
                  Full Ranks →
                </Link>
              </div>
              <div className="mt-4 space-y-2.5">
                {top3.map((p, idx) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--surface-section))] px-4 py-3"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-heading text-sm font-bold text-amber-400">
                        #{idx + 1}
                      </span>
                      <img src={p.avatar} alt={p.displayName} className="h-8 w-8 rounded-full object-cover" />
                      <span className="text-sm font-semibold">{p.displayName}</span>
                    </div>
                    <span className="font-heading text-sm font-bold text-amber-400">
                      {p.xp.toLocaleString()} XP
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {utilityLinks.map((u) => {
                const Icon = u.icon;
                return (
                  <Link
                    key={u.href}
                    href={u.href}
                    className="atto-card flex items-center gap-2.5 rounded-xl p-4 text-xs font-semibold"
                  >
                    <Icon className="h-4 w-4 text-[hsl(var(--primary-bright))]" />
                    <span>{u.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
