"use client";

import React from "react";
import Link from "next/link";
import {
  Bell,
  Clock,
  Coins,
  Crown,
  Flame,
  LogOut,
  MapPin,
  QrCode,
  Radar,
  Route,
  Swords,
  Table2,
  Trophy,
  User,
} from "lucide-react";
import { useArena } from "@/lib/arena-context";

export default function PlayerDashboardPage() {
  const {
    currentUser,
    activeBranch,
    tables,
    activeTableId,
    sessionSecondsRemaining,
    checkoutSession,
    unreadCount,
    setInboxOpen,
    gateRoomCode,
    challenges,
  } = useArena();

  const activeTable = tables.find((t) => t.id === activeTableId);
  const hrs = String(Math.floor(sessionSecondsRemaining / 3600)).padStart(2, "0");
  const mins = String(Math.floor((sessionSecondsRemaining % 3600) / 60)).padStart(2, "0");
  const secs = String(sessionSecondsRemaining % 60).padStart(2, "0");

  const openChallengeCount = challenges.filter((c) => c.status === "open").length;

  const quickActions = [
    { href: "/tables", title: "10-Table Radar", desc: "Switch or claim any free court", icon: Table2 },
    { href: "/challenges", title: `Challenge Board (${openChallengeCount})`, desc: "Accept or post 200 / 500 XP matches", icon: Swords },
    { href: "/seek", title: "Seek Opponent", desc: "Ping nearby players for instant rallies", icon: Radar },
    { href: "/leaderboard", title: "League Leaderboard", desc: "Check Olympic Podium & branch ranks", icon: Trophy },
    { href: "/bidding", title: "Champion Bidding", desc: "Bid XP to face the Branch Champion", icon: Crown },
    { href: "/xp-store", title: "XP Store & Loans", desc: "Top up XP or manage social XP loans", icon: Coins },
    { href: "/path", title: "Progression Path", desc: "Daily quests, streaks & milestone chests", icon: Route },
    { href: "/profile", title: "My Profile & PDPA", desc: "Stats, fines & leaderboard privacy toggle", icon: User },
  ];

  return (
    <section className="py-12 md:py-20">
      <div className="arefin-container space-y-10">
        {/* Top Session & Player HUD */}
        <div className="atto-card grid grid-cols-1 items-center gap-8 rounded-3xl p-8 lg:grid-cols-12">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center lg:col-span-7">
            <img
              src={currentUser.avatar}
              alt={currentUser.displayName}
              className="h-20 w-20 rounded-2xl border-2 border-[hsl(var(--primary-bright))] object-cover"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#14bb3e]/15 px-3 py-0.5 text-xs font-bold text-[#14bb3e] uppercase">
                  {currentUser.membership === "active" ? "Monthly Member" : "Walk-In Player"}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-[hsl(var(--muted-foreground))]">
                  <MapPin className="h-3.5 w-3.5 text-[hsl(var(--primary-bright))]" />
                  {activeBranch.name}
                </span>
              </div>
              <h1 className="font-heading mt-2 text-3xl font-bold">{currentUser.name}</h1>
              <div className="mt-2 flex flex-wrap gap-5 text-sm">
                <span className="font-bold text-amber-400">
                  {currentUser.xp.toLocaleString()} XP
                </span>
                <span className="inline-flex items-center gap-1 text-[hsl(var(--muted-foreground))]">
                  <Flame className="h-4 w-4 text-amber-400" /> {currentUser.wins}W · {currentUser.losses}L
                </span>
                <span className="font-mono text-xs text-[hsl(var(--muted-foreground))]">
                  GATE PASS: {gateRoomCode}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--surface-section))] p-5 lg:col-span-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[hsl(var(--primary-bright))] uppercase">
                <Clock className="h-4 w-4" />
                {activeTable ? `Active on ${activeTable.name}` : "No Table Claimed"}
              </div>
              <button
                onClick={() => setInboxOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[hsl(var(--border))] px-2.5 py-1 text-xs font-semibold hover:border-[hsl(var(--primary-bright))]"
              >
                <Bell className="h-3.5 w-3.5 text-[hsl(var(--primary-bright))]" />
                Inbox ({unreadCount})
              </button>
            </div>

            <div className="font-heading text-3xl font-bold tracking-tight tabular-nums">
              {activeTable ? `${hrs}:${mins}:${secs}` : "00:00:00"}
            </div>

            <div className="flex flex-wrap gap-2.5">
              {activeTable ? (
                <button
                  onClick={checkoutSession}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-red-500/40 bg-red-500/10 px-4 text-xs font-semibold text-red-300 hover:bg-red-500/20"
                >
                  <LogOut className="h-4 w-4" /> End Session &amp; Check Out
                </button>
              ) : (
                <Link
                  href="/tables"
                  className="btn-brand inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl px-4 text-xs"
                >
                  Claim Free Table
                </Link>
              )}
              <Link
                href="/pass"
                className="btn-brand-outline inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl px-4 text-xs"
              >
                <QrCode className="h-4 w-4" /> Gate QR
              </Link>
            </div>
          </div>
        </div>

        {/* 8 Player Hub Modules */}
        <div>
          <p className="text-xs font-semibold tracking-widest text-[hsl(var(--primary-bright))] uppercase">
            Player Workspace
          </p>
          <h2 className="font-heading mt-1 text-2xl font-bold">
            Arena Controls &amp; Gamification
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {quickActions.map((act) => {
              const Icon = act.icon;
              return (
                <Link
                  key={act.href}
                  href={act.href}
                  className="atto-card flex flex-col justify-between rounded-2xl p-6"
                >
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[hsl(var(--primary-bright))]/15 text-[hsl(var(--primary-bright))]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="atto-card-title font-heading mt-4 text-lg font-bold">
                      {act.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[hsl(var(--muted-foreground))]">
                      {act.desc}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
