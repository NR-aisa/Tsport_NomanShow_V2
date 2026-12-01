"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Flame,
  Gift,
  Lock,
  Sparkles,
  Star,
  Swords,
  Trophy,
  Zap,
} from "lucide-react";
import { useArena } from "@/lib/arena-context";

const PATH_NODES = [
  {
    level: 1,
    title: "Turnstile Rookie",
    xpReq: 1000,
    reward: "+50 XP Badge",
    desc: "Scan in via DuitNow QR and claim your first smart court.",
    offsetPct: 50,
  },
  {
    level: 2,
    title: "Midnight Regular",
    xpReq: 1400,
    reward: "Free DHS 3-Star Ball",
    desc: "Complete 3 autonomous sessions and log a friendly rally.",
    offsetPct: 28,
  },
  {
    level: 3,
    title: "Arena Challenger",
    xpReq: 1500,
    reward: "Daily Chest (+200 XP)",
    desc: "Enter a 200 XP ranked match on the Challenge Board.",
    offsetPct: 72,
    hasChest: true,
  },
  {
    level: 4,
    title: "3 Damansara Elite",
    xpReq: 1850,
    reward: "VIP Glass Priority",
    desc: "Win a ranked 1v1 set at 3 Damansara (Level 2) to climb toward Platinum.",
    offsetPct: 30,
  },
  {
    level: 5,
    title: "Branch Champion",
    xpReq: 2200,
    reward: "55\" TV Crown Banner",
    desc: "Clear the Boss Gate and place a live Champion Auction bid.",
    offsetPct: 50,
    hasChest: true,
    isBoss: true,
  },
];

export default function GamificationPathPage() {
  const { currentUser, adjustPlayerXp, activeBranch } = useArena();
  const [activeTab, setActiveTab] = useState<"path" | "quests" | "practice">("path");
  const [claimedChests, setClaimedChests] = useState<number[]>([]);
  const [claimedQuests, setClaimedQuests] = useState<string[]>([]);
  const [celebrationMsg, setCelebrationMsg] = useState("");

  const quests = [
    { id: "q1", title: "Scan In via DuitNow QR", reward: 100 },
    { id: "q2", title: "Complete 1 Ranked Challenge Match", reward: 200 },
    { id: "q3", title: "Seek Opponent Radar Ping", reward: 75 },
  ];

  const drills = [
    { id: "d1", title: "Backhand Loop Consistency (50 Rallies)", xp: 60 },
    { id: "d2", title: "Fast Serve Return Drill (15 Mins)", xp: 80 },
    { id: "d3", title: "Zero-Fault Match Warmup", xp: 50 },
  ];

  const openChest = (level: number) => {
    if (claimedChests.includes(level)) return;
    setClaimedChests((prev) => [...prev, level]);
    adjustPlayerXp(currentUser.id, 200);
    setCelebrationMsg("Chest Unlocked! +200 XP credited to your arena wallet.");
  };

  const claimQuest = (id: string, reward: number) => {
    if (claimedQuests.includes(id)) return;
    setClaimedQuests((prev) => [...prev, id]);
    adjustPlayerXp(currentUser.id, reward);
    setCelebrationMsg(`Quest Completed! +${reward} XP credited.`);
  };

  const activeNodeIdx = PATH_NODES.findIndex((n) => currentUser.xp < n.xpReq);
  const currentIdx = activeNodeIdx === -1 ? PATH_NODES.length - 1 : activeNodeIdx;
  const activeNode = PATH_NODES[currentIdx];

  return (
    <section className="hero-spotlight py-12 md:py-16">
      <div className="arefin-container space-y-6">
        {/* Duolingo-Style Top Status Bar */}
        <div className="atto-card flex flex-wrap items-center justify-between gap-4 rounded-2xl p-5">
          <div className="flex items-center gap-3">
            <img
              src={currentUser.avatar}
              alt={currentUser.displayName}
              className="h-11 w-11 rounded-full border-2 border-[hsl(var(--primary-bright))] object-cover"
            />
            <div>
              <div className="text-xs font-semibold text-[hsl(var(--muted-foreground))] uppercase">
                {activeBranch.name}
              </div>
              <h1 className="font-heading text-xl font-bold md:text-2xl">
                Duolingo-Style Mastery Path
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5 rounded-xl border border-amber-500/35 bg-amber-500/10 px-3.5 py-2 text-xs font-bold text-amber-400">
              <Flame className="h-4 w-4" /> 7-Day Streak
            </div>
            <div className="flex items-center gap-1.5 rounded-xl border border-[hsl(var(--primary-bright))]/40 bg-[hsl(var(--primary-bright))]/10 px-3.5 py-2 text-xs font-bold text-[hsl(var(--primary-bright))]">
              <Star className="h-4 w-4 fill-current" /> {currentUser.xp.toLocaleString()} XP
            </div>
            <div className="flex items-center gap-1.5 rounded-xl border border-[#f13b60]/40 bg-[#f13b60]/10 px-3.5 py-2 text-xs font-bold text-[#f13b60]">
              <Zap className="h-4 w-4" /> Energy 25/25
            </div>
          </div>
        </div>

        {/* Sub-Nav Tabs: The Path | Quests & Chests | Skill Drills */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: "path" as const, label: "The Path" },
            { id: "quests" as const, label: "Quests & Chests" },
            { id: "practice" as const, label: "Skill Drills" },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`min-h-[44px] rounded-xl px-5 text-xs font-bold uppercase transition ${
                activeTab === t.id
                  ? "btn-brand border-b-4 border-[#1051d4]"
                  : "border border-[hsl(var(--border))] bg-[hsl(var(--card))]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {celebrationMsg && (
          <div className="flex items-center gap-2 rounded-xl border border-[hsl(var(--primary-bright))]/50 bg-[hsl(var(--primary-bright))]/15 p-4 text-xs font-bold text-[hsl(var(--primary-bright))]">
            <Sparkles className="h-4 w-4 shrink-0" /> {celebrationMsg}
          </div>
        )}

        {/* TAB 1: WINDING S-CURVE PATH + DESKTOP SIDEBAR (58% / 42% V1 Parity) */}
        {activeTab === "path" && (
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            {/* LEFT 58% — S-Curve Animated Trail */}
            <div className="atto-card rounded-3xl p-6 md:p-8 lg:col-span-7">
              {/* Unit Header Banner */}
              <div className="flex items-center justify-between rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--surface-section))] p-5">
                <div>
                  <p className="text-[11px] font-bold tracking-widest text-[hsl(var(--primary-bright))] uppercase">
                    SECTION 3 · DIVISION 1
                  </p>
                  <h2 className="font-heading mt-1 text-lg font-bold">
                    ROAD TO PLATINUM DIVISION
                  </h2>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                  <BookOpen className="h-5 w-5 text-white" />
                </div>
              </div>

              {/* Winding S-Curve Nodes with Curved SVG Connectors */}
              <div className="relative mx-auto mt-10 max-w-md py-4">
                {/* Curved S-Path SVG Backdrop */}
                <svg
                  viewBox="0 0 400 720"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M 200 50 C 200 115, 112 115, 112 195 C 112 275, 288 275, 288 355 C 288 435, 120 435, 120 515 C 120 595, 200 595, 200 665"
                    fill="none"
                    stroke="rgba(255,255,255,0.14)"
                    strokeWidth="8"
                    strokeDasharray="12 10"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 200 50 C 200 115, 112 115, 112 195 C 112 275, 288 275, 288 355"
                    fill="none"
                    stroke="#2f73f0"
                    strokeWidth="8"
                    strokeLinecap="round"
                  />
                </svg>

                <div className="relative z-10 space-y-12">
                  {PATH_NODES.map((node, idx) => {
                    const unlocked = currentUser.xp >= node.xpReq;
                    const isCurrent = idx === currentIdx;
                    const chestClaimed = claimedChests.includes(node.level);

                    return (
                      <div
                        key={node.level}
                        className="relative flex flex-col items-center"
                        style={{
                          marginLeft:
                            node.offsetPct === 28
                              ? "-36%"
                              : node.offsetPct === 30
                              ? "-32%"
                              : node.offsetPct === 72
                              ? "36%"
                              : "0%",
                        }}
                      >
                        {/* Floating Crisp "START" Badge (No Heavy Glow/Shadow) */}
                        {isCurrent && (
                          <div className="mb-2 rounded-xl border border-[#f9a816] bg-[#f9a816] px-3 py-1 text-[11px] font-extrabold text-black uppercase">
                            Start Here · {node.xpReq} XP
                          </div>
                        )}

                        <div className="relative flex items-center justify-center">
                          {/* Tactile 3D Duolingo Node Button (Crisp Border, Zero Glow Halo) */}
                          <button
                            type="button"
                            onClick={() => node.hasChest && openChest(node.level)}
                            className={`relative flex h-20 w-20 items-center justify-center rounded-full border-b-[6px] transition active:translate-y-1 active:border-b-2 ${
                              unlocked
                                ? "border-[#1051d4] bg-[#2f73f0] text-white"
                                : isCurrent
                                ? "border-[#b47409] bg-[#f9a816] text-black ring-2 ring-[#f9a816]/60"
                                : "border-slate-800 bg-[hsl(var(--surface-section))] text-[hsl(var(--muted-foreground))]"
                            }`}
                            title={node.title}
                          >
                            {node.isBoss ? (
                              <Trophy className="h-8 w-8" />
                            ) : unlocked ? (
                              <Star className="h-8 w-8 fill-current" />
                            ) : isCurrent ? (
                              <Sparkles className="h-8 w-8" />
                            ) : (
                              <Lock className="h-7 w-7" />
                            )}
                          </button>
                        </div>

                        <div className="mt-2 rounded-xl bg-[hsl(var(--background))]/90 px-3 py-1.5 text-center backdrop-blur-sm">
                          <div className="font-heading text-sm font-bold">{node.title}</div>
                          <div className="text-[11px] text-[hsl(var(--muted-foreground))]">
                            {node.xpReq.toLocaleString()} XP · {node.reward}
                          </div>
                        </div>

                        {node.hasChest && (
                          <button
                            onClick={() => openChest(node.level)}
                            disabled={chestClaimed}
                            className={`mt-2 inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold ${
                              chestClaimed
                                ? "bg-[hsl(var(--primary-bright))]/15 text-[hsl(var(--primary-bright))]"
                                : "border-b-2 border-amber-700 bg-amber-400 text-black hover:bg-amber-300"
                            }`}
                          >
                            <Gift className="h-3.5 w-3.5" />
                            {chestClaimed ? "Chest Opened (+200 XP)" : "Open Chest (+200 XP)"}
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* RIGHT 42% — Active Node & Matchmaker Sidebar */}
            <div className="space-y-5 lg:col-span-5">
              <div className="atto-card rounded-3xl !border-[hsl(var(--primary-bright))]/40 p-7">
                <div className="flex items-center justify-between">
                  <span className="rounded-md bg-[hsl(var(--primary-bright))]/15 px-2.5 py-1 text-[11px] font-bold text-[hsl(var(--primary-bright))] uppercase">
                    ACTIVE NODE • 0{activeNode.level}
                  </span>
                  <span className="text-xs font-bold text-amber-400">
                    {activeNode.reward}
                  </span>
                </div>
                <h2 className="font-heading mt-4 text-2xl font-bold">{activeNode.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">
                  {activeNode.desc}
                </p>
                <Link
                  href="/challenges"
                  className="btn-brand mt-6 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl text-sm"
                >
                  Start Ranked Match (+200 XP) <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="atto-card rounded-3xl p-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-heading text-lg font-bold">Boss Gate Trophy</h3>
                  <Trophy className="h-6 w-6 text-amber-400" />
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[hsl(var(--muted-foreground))]">
                  Reach 2,200 XP to unlock Champion Auction privileges and light up the 55&quot; Stadium TV Crown Banner.
                </p>
                <Link
                  href="/bidding"
                  className="btn-brand-outline mt-4 inline-flex min-h-[40px] w-full items-center justify-center rounded-xl text-xs"
                >
                  Preview Champion Auction →
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: QUESTS & CHESTS */}
        {activeTab === "quests" && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {quests.map((q) => {
              const claimed = claimedQuests.includes(q.id);
              return (
                <div key={q.id} className="atto-card flex flex-col justify-between rounded-2xl p-6">
                  <div>
                    <Gift className="h-6 w-6 text-amber-400" />
                    <h2 className="atto-card-title font-heading mt-3 text-lg font-bold">{q.title}</h2>
                    <div className="mt-1 text-xs font-bold text-[hsl(var(--status-gold))]">+{q.reward} XP</div>
                  </div>
                  <button
                    onClick={() => claimQuest(q.id, q.reward)}
                    disabled={claimed}
                    className={`mt-5 min-h-[44px] rounded-xl text-xs font-semibold ${
                      claimed ? "bg-[hsl(var(--primary-bright))]/15 text-[hsl(var(--primary-bright))]" : "btn-brand"
                    }`}
                  >
                    {claimed ? (
                      <span className="inline-flex items-center gap-1">
                        <CheckCircle2 className="h-4 w-4" /> Claimed
                      </span>
                    ) : (
                      "Claim Quest XP"
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {/* TAB 3: SKILL DRILLS */}
        {activeTab === "practice" && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {drills.map((d) => (
              <div key={d.id} className="atto-card flex flex-col justify-between rounded-2xl p-6">
                <div>
                  <Swords className="h-6 w-6 text-[hsl(var(--status-crimson))]" />
                  <h2 className="atto-card-title font-heading mt-3 text-lg font-bold">{d.title}</h2>
                  <p className="mt-1 text-xs text-amber-400">+{d.xp} Practice XP</p>
                </div>
                <button
                  onClick={() => claimQuest(d.id, d.xp)}
                  disabled={claimedQuests.includes(d.id)}
                  className="btn-brand-outline mt-5 min-h-[44px] rounded-xl text-xs"
                >
                  {claimedQuests.includes(d.id) ? "Completed" : "Log Practice Drill"}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
