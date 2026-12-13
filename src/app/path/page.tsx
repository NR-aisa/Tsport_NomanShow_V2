"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Check,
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

interface SubLevel {
  id: string;
  code: string;
  title: string;
  xpReq: number;
  xpReward: number;
}

interface PathNode {
  level: number;
  title: string;
  xpReq: number;
  reward: string;
  desc: string;
  offsetPct: number;
  hasChest?: boolean;
  isBoss?: boolean;
  subLevels: SubLevel[];
}

const SUB_RING_POSITIONS = [
  { left: "27%", top: "27%" }, // Sub 1: top-left
  { left: "73%", top: "27%" }, // Sub 2: top-right
  { left: "73%", top: "73%" }, // Sub 3: bottom-right
  { left: "27%", top: "73%" }, // Sub 4: bottom-left
];

const PATH_NODES: PathNode[] = [
  {
    level: 1,
    title: "Turnstile Rookie",
    xpReq: 1000,
    reward: "+50 XP Badge",
    desc: "Scan in via DuitNow QR and claim your first smart court.",
    offsetPct: 50,
    subLevels: [
      { id: "1.1", code: "1.1", title: "Scan DuitNow Turnstile", xpReq: 850, xpReward: 25 },
      { id: "1.2", code: "1.2", title: "Claim First Smart Court", xpReq: 900, xpReward: 25 },
      { id: "1.3", code: "1.3", title: "Log 20-Ball Warmup", xpReq: 950, xpReward: 25 },
      { id: "1.4", code: "1.4", title: "Rookie Exit Verified", xpReq: 1000, xpReward: 50 },
    ],
  },
  {
    level: 2,
    title: "Midnight Regular",
    xpReq: 1400,
    reward: "Free DHS 3-Star Ball",
    desc: "Complete 3 autonomous sessions and log a friendly rally.",
    offsetPct: 28,
    subLevels: [
      { id: "2.1", code: "2.1", title: "Off-Peak Night Entry", xpReq: 1100, xpReward: 40 },
      { id: "2.2", code: "2.2", title: "Log Friendly Rally", xpReq: 1200, xpReward: 40 },
      { id: "2.3", code: "2.3", title: "Complete 3 Check-Ins", xpReq: 1300, xpReward: 50 },
      { id: "2.4", code: "2.4", title: "Unlock DHS 3-Star", xpReq: 1400, xpReward: 60 },
    ],
  },
  {
    level: 3,
    title: "Arena Challenger",
    xpReq: 1500,
    reward: "Daily Chest (+200 XP)",
    desc: "Enter a 200 XP ranked match on the Challenge Board.",
    offsetPct: 72,
    hasChest: true,
    subLevels: [
      { id: "3.1", code: "3.1", title: "Accept Challenge Post", xpReq: 1425, xpReward: 40 },
      { id: "3.2", code: "3.2", title: "Play 100 XP Set", xpReq: 1450, xpReward: 50 },
      { id: "3.3", code: "3.3", title: "Ping Seek Opponent", xpReq: 1475, xpReward: 50 },
      { id: "3.4", code: "3.4", title: "Clear Ranked Gate", xpReq: 1500, xpReward: 80 },
    ],
  },
  {
    level: 4,
    title: "3 Damansara Elite",
    xpReq: 1850,
    reward: "VIP Glass Priority",
    desc: "Win a ranked 1v1 set at 3 Damansara (Level 2) to climb toward Platinum.",
    offsetPct: 30,
    subLevels: [
      { id: "4.1", code: "4.1", title: "Win Court 01–04 Match", xpReq: 1500, xpReward: 60 },
      { id: "4.2", code: "4.2", title: "200 XP Ranked Victory", xpReq: 1620, xpReward: 80 },
      { id: "4.3", code: "4.3", title: "Defeat Top-5 Seed", xpReq: 1740, xpReward: 90 },
      { id: "4.4", code: "4.4", title: "Claim VIP Glass Slot", xpReq: 1850, xpReward: 120 },
    ],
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
    subLevels: [
      { id: "5.1", code: "5.1", title: "5-Win Division Streak", xpReq: 1940, xpReward: 80 },
      { id: "5.2", code: "5.2", title: "Top-3 Ladder Challenge", xpReq: 2030, xpReward: 100 },
      { id: "5.3", code: "5.3", title: "Place Live Auction Bid", xpReq: 2120, xpReward: 120 },
      { id: "5.4", code: "5.4", title: "Light 55\" TV Crown", xpReq: 2200, xpReward: 200 },
    ],
  },
];

const RING_RADIUS = 60;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export default function GamificationPathPage() {
  const { currentUser, adjustPlayerXp, activeBranch } = useArena();
  const [activeTab, setActiveTab] = useState<"path" | "quests" | "practice">("path");
  const [claimedChests, setClaimedChests] = useState<number[]>([]);
  const [claimedQuests, setClaimedQuests] = useState<string[]>([]);
  const [completedSubs, setCompletedSubs] = useState<string[]>([]);
  const [selectedLevel, setSelectedLevel] = useState<number | null>(null);
  const [selectedSubId, setSelectedSubId] = useState<string | null>(null);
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

  const isSubDone = (sub: SubLevel) =>
    currentUser.xp >= sub.xpReq || completedSubs.includes(sub.id);

  const isNodeComplete = (node: PathNode) =>
    currentUser.xp >= node.xpReq || node.subLevels.every(isSubDone);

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

  const completeSubLevel = (node: PathNode, sub: SubLevel) => {
    if (isSubDone(sub)) return;
    setCompletedSubs((prev) => [...prev, sub.id]);
    adjustPlayerXp(currentUser.id, sub.xpReward);
    setSelectedLevel(node.level);
    setSelectedSubId(sub.id);
    setCelebrationMsg(
      `Sub-Level ${sub.code} (${sub.title}) completed! +${sub.xpReward} XP credited.`
    );
  };

  const activeNodeIdx = PATH_NODES.findIndex((n) => !isNodeComplete(n));
  const currentIdx = activeNodeIdx === -1 ? PATH_NODES.length - 1 : activeNodeIdx;
  const currentProgressionNode = PATH_NODES[currentIdx];

  const inspectedNode =
    PATH_NODES.find((n) => n.level === selectedLevel) ?? currentProgressionNode;
  const inspectedNextSub =
    inspectedNode.subLevels.find((s) => !isSubDone(s)) ??
    inspectedNode.subLevels[inspectedNode.subLevels.length - 1];
  const focusedSub =
    inspectedNode.subLevels.find((s) => s.id === selectedSubId) ?? inspectedNextSub;

  const inspectedDoneCount = inspectedNode.subLevels.filter(isSubDone).length;

  return (
    <section className="hero-spotlight py-12 md:py-16">
      <div className="arefin-container space-y-6">
        {/* Top Status Bar */}
        <div className="atto-card flex flex-wrap items-center justify-between gap-4 rounded-lg p-5">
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
            <div className="flex items-center gap-1.5 rounded-md border border-amber-500/35 bg-amber-500/10 px-3.5 py-2 text-xs font-bold text-amber-400">
              <Flame className="h-4 w-4" /> 7-Day Streak
            </div>
            <div className="flex items-center gap-1.5 rounded-md border border-[hsl(var(--primary-bright))]/40 bg-[hsl(var(--primary-bright))]/10 px-3.5 py-2 text-xs font-bold text-[hsl(var(--primary-bright))]">
              <Star className="h-4 w-4 fill-current" /> {currentUser.xp.toLocaleString()} XP
            </div>
            <div className="flex items-center gap-1.5 rounded-md border border-[#f13b60]/40 bg-[#f13b60]/10 px-3.5 py-2 text-xs font-bold text-[#f13b60]">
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
              className={`min-h-[44px] rounded-md px-5 text-xs font-bold uppercase transition ${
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
          <div className="flex items-center gap-2 rounded-md border border-[hsl(var(--primary-bright))]/50 bg-[hsl(var(--primary-bright))]/15 p-4 text-xs font-bold text-[hsl(var(--primary-bright))]">
            <Sparkles className="h-4 w-4 shrink-0" /> {celebrationMsg}
          </div>
        )}

        {/* TAB 1: WINDING S-CURVE PATH + DESKTOP SIDEBAR */}
        {activeTab === "path" && (
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            {/* LEFT — S-Curve Animated Trail with Main-Level Border Circling Sub-Level Rings */}
            <div className="atto-card rounded-lg p-6 md:p-8 lg:col-span-7">
              <div className="flex items-center justify-between rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--surface-section))] p-5">
                <div>
                  <p className="text-[11px] font-bold tracking-widest text-[hsl(var(--primary-bright))] uppercase">
                    SECTION 3 · DIVISION 1
                  </p>
                  <h2 className="font-heading mt-1 text-lg font-bold">
                    ROAD TO PLATINUM DIVISION
                  </h2>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-md bg-white/10">
                  <BookOpen className="h-5 w-5 text-white" />
                </div>
              </div>

              <div className="relative mx-auto mt-10 max-w-md py-4">
                {/* Curved S-Path SVG Backdrop */}
                <svg
                  viewBox="0 0 400 880"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M 200 65 C 200 145, 118 145, 118 245 C 118 345, 282 345, 282 440 C 282 535, 124 535, 124 635 C 124 735, 200 735, 200 815"
                    fill="none"
                    stroke="rgba(255,255,255,0.14)"
                    strokeWidth="6"
                    strokeDasharray="10 10"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 200 65 C 200 145, 118 145, 118 245 C 118 345, 282 345, 282 440 C 282 535, 124 535, 124 635"
                    fill="none"
                    stroke="#2f73f0"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                </svg>

                <div className="relative z-10 space-y-10">
                  {PATH_NODES.map((node, idx) => {
                    const unlocked = isNodeComplete(node);
                    const isCurrent = idx === currentIdx && !unlocked;
                    const chestClaimed = claimedChests.includes(node.level);
                    const doneSubCount = node.subLevels.filter(isSubDone).length;
                    const firstPendingIdx = node.subLevels.findIndex((s) => !isSubDone(s));
                    const progressFraction = doneSubCount / node.subLevels.length;
                    const ringOffset = RING_CIRCUMFERENCE * (1 - progressFraction);
                    const isInspected = inspectedNode.level === node.level;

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
                        {isCurrent && (
                          <div className="mb-2 rounded-md border border-[#f9a816] bg-[#f9a816] px-3 py-1 text-[11px] font-extrabold text-black uppercase">
                            Active Level · {doneSubCount}/{node.subLevels.length} Sub-Levels
                          </div>
                        )}

                        {/* Main Level Outer Border Circle Enclosing the Ring of Sub-Levels */}
                        <div
                          className={`relative flex h-[132px] w-[132px] items-center justify-center rounded-full border-2 bg-[hsl(var(--background))] transition-[border-color] duration-300 ${
                            unlocked
                              ? "border-[#2f73f0]"
                              : isCurrent
                              ? "border-[#f9a816]"
                              : isInspected
                              ? "border-white/50"
                              : "border-[hsl(var(--border))]"
                          }`}
                        >
                          {/* Circular Sub-Level Progress Track & Orbital Connector */}
                          <svg
                            viewBox="0 0 132 132"
                            className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
                            aria-hidden="true"
                          >
                            {/* Orbital track uniting the 4 sub-level circles */}
                            <circle
                              cx="66"
                              cy="66"
                              r="43"
                              fill="none"
                              stroke="rgba(255,255,255,0.12)"
                              strokeWidth="1.5"
                              strokeDasharray="4 4"
                            />
                            {/* Outer rim progress arc inside the main level border */}
                            <circle
                              cx="66"
                              cy="66"
                              r={RING_RADIUS}
                              fill="none"
                              stroke="rgba(255,255,255,0.08)"
                              strokeWidth="3"
                            />
                            {doneSubCount > 0 && (
                              <circle
                                cx="66"
                                cy="66"
                                r={RING_RADIUS}
                                fill="none"
                                stroke={unlocked ? "#2f73f0" : "#f9a816"}
                                strokeWidth="3.5"
                                strokeDasharray={RING_CIRCUMFERENCE}
                                strokeDashoffset={ringOffset}
                                strokeLinecap="round"
                              />
                            )}
                          </svg>

                          {/* Ring of 4 Sub-Level Nodes Circled Inside Main Level Border */}
                          {node.subLevels.map((sub, sIdx) => {
                            const subDone = isSubDone(sub);
                            const isNextSub =
                              !subDone &&
                              sIdx === firstPendingIdx &&
                              (isCurrent || unlocked || idx === currentIdx);
                            const isSubSelected = focusedSub.id === sub.id;
                            const pos = SUB_RING_POSITIONS[sIdx];

                            return (
                              <button
                                key={sub.id}
                                type="button"
                                onClick={() => {
                                  setSelectedLevel(node.level);
                                  setSelectedSubId(sub.id);
                                }}
                                style={{ left: pos.left, top: pos.top }}
                                title={`${sub.code} · ${sub.title}`}
                                aria-label={`Sub-level ${sub.code}: ${sub.title}`}
                                className={`absolute z-20 flex h-[26px] w-[26px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border text-[10px] font-bold transition duration-300 ${
                                  subDone
                                    ? "border-[#1051d4] bg-[#2f73f0] text-white"
                                    : isNextSub
                                    ? "border-[#b47409] bg-[#f9a816] text-black"
                                    : "border-[hsl(var(--border))] bg-[hsl(var(--card))] text-[hsl(var(--muted-foreground))]"
                                } ${isSubSelected ? "ring-2 ring-white" : ""}`}
                              >
                                {subDone ? <Check className="h-3.5 w-3.5" /> : sIdx + 1}
                              </button>
                            );
                          })}

                          {/* Main Level Center Core */}
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedLevel(node.level);
                              const next =
                                node.subLevels.find((s) => !isSubDone(s)) ?? node.subLevels[0];
                              setSelectedSubId(next.id);
                              if (node.hasChest && unlocked) openChest(node.level);
                            }}
                            className={`relative z-10 flex h-[52px] w-[52px] items-center justify-center rounded-full border-b-4 transition active:translate-y-0.5 active:border-b-2 ${
                              unlocked
                                ? "border-[#1051d4] bg-[#2f73f0] text-white"
                                : isCurrent
                                ? "border-[#b47409] bg-[#f9a816] text-black"
                                : "border-slate-800 bg-[hsl(var(--surface-section))] text-[hsl(var(--muted-foreground))]"
                            }`}
                            title={`Level ${node.level}: ${node.title}`}
                          >
                            {node.isBoss ? (
                              <Trophy className="h-5 w-5" />
                            ) : unlocked ? (
                              <Star className="h-5 w-5 fill-current" />
                            ) : isCurrent ? (
                              <Sparkles className="h-5 w-5" />
                            ) : (
                              <Lock className="h-4 w-4" />
                            )}
                          </button>
                        </div>

                        <div className="mt-2 rounded-md border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-3 py-1.5 text-center">
                          <div className="font-heading text-sm font-bold">
                            L{node.level} · {node.title}
                          </div>
                          <div className="text-[11px] text-[hsl(var(--muted-foreground))]">
                            {node.xpReq.toLocaleString()} XP · {doneSubCount}/{node.subLevels.length} Sub-Levels
                          </div>
                        </div>

                        {node.hasChest && (
                          <button
                            onClick={() => openChest(node.level)}
                            disabled={chestClaimed}
                            className={`mt-2 inline-flex items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-bold ${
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

            {/* RIGHT — Active Level & Ring Sub-Levels Inspector */}
            <div className="space-y-5 lg:col-span-5">
              <div className="atto-card rounded-lg !border-[hsl(var(--primary-bright))]/40 p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md bg-[hsl(var(--primary-bright))]/15 px-2.5 py-1 text-[11px] font-bold text-[hsl(var(--primary-bright))] uppercase">
                    MAIN LEVEL · 0{inspectedNode.level}
                  </span>
                  <span className="text-xs font-bold text-amber-400">
                    {inspectedDoneCount}/{inspectedNode.subLevels.length} Sub-Levels · {inspectedNode.reward}
                  </span>
                </div>

                <h2 className="font-heading mt-4 text-2xl font-bold">{inspectedNode.title}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">
                  {inspectedNode.desc}
                </p>

                {/* Sub-Levels Checklist */}
                <div className="mt-5 space-y-2.5">
                  <div className="text-[11px] font-bold tracking-wider text-[hsl(var(--muted-foreground))] uppercase">
                    Ring Sub-Levels (Inside Main Level Border)
                  </div>
                  {inspectedNode.subLevels.map((sub, sIdx) => {
                    const done = isSubDone(sub);
                    const isFocused = focusedSub.id === sub.id;
                    const firstPending = inspectedNode.subLevels.findIndex((s) => !isSubDone(s));
                    const canCompleteNow = !done && sIdx === firstPending;

                    return (
                      <div
                        key={sub.id}
                        onClick={() => setSelectedSubId(sub.id)}
                        className={`flex cursor-pointer items-center justify-between gap-3 rounded-md border p-3 transition duration-300 ${
                          isFocused
                            ? "border-[hsl(var(--primary-bright))] bg-[hsl(var(--surface-section))]"
                            : "border-[hsl(var(--border))] bg-[hsl(var(--background))]"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                              done
                                ? "bg-[#2f73f0] text-white"
                                : canCompleteNow
                                ? "bg-[#f9a816] text-black"
                                : "border border-[hsl(var(--border))] bg-[hsl(var(--card))] text-[hsl(var(--muted-foreground))]"
                            }`}
                          >
                            {done ? <Check className="h-3.5 w-3.5" /> : sub.code}
                          </span>
                          <div>
                            <div className="text-xs font-bold">{sub.title}</div>
                            <div className="text-[11px] text-[hsl(var(--muted-foreground))]">
                              {sub.xpReq.toLocaleString()} XP Target · +{sub.xpReward} XP
                            </div>
                          </div>
                        </div>

                        {done ? (
                          <span className="rounded-md bg-[#2f73f0]/15 px-2.5 py-1 text-[10px] font-bold text-[#2f73f0] uppercase">
                            Done
                          </span>
                        ) : canCompleteNow ? (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              completeSubLevel(inspectedNode, sub);
                            }}
                            className="btn-brand rounded-md px-3 py-1.5 text-[11px] whitespace-nowrap"
                          >
                            Complete +{sub.xpReward} XP
                          </button>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[hsl(var(--muted-foreground))]">
                            <Lock className="h-3 w-3" /> Locked
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>

                <Link
                  href="/challenges"
                  className="btn-brand mt-5 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md text-sm"
                >
                  Start Ranked Match (+200 XP) <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="atto-card rounded-lg p-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-heading text-lg font-bold">Boss Gate Trophy</h3>
                  <Trophy className="h-6 w-6 text-amber-400" />
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[hsl(var(--muted-foreground))]">
                  Reach 2,200 XP to unlock Champion Auction privileges and light up the 55&quot; Stadium TV Crown Banner.
                </p>
                <Link
                  href="/bidding"
                  className="btn-brand-outline mt-4 inline-flex min-h-[40px] w-full items-center justify-center rounded-md text-xs"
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
                <div key={q.id} className="atto-card flex flex-col justify-between rounded-lg p-6">
                  <div>
                    <Gift className="h-6 w-6 text-amber-400" />
                    <h2 className="atto-card-title font-heading mt-3 text-lg font-bold">{q.title}</h2>
                    <div className="mt-1 text-xs font-bold text-[hsl(var(--status-gold))]">+{q.reward} XP</div>
                  </div>
                  <button
                    onClick={() => claimQuest(q.id, q.reward)}
                    disabled={claimed}
                    className={`mt-5 min-h-[44px] rounded-md text-xs font-semibold ${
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
              <div key={d.id} className="atto-card flex flex-col justify-between rounded-lg p-6">
                <div>
                  <Swords className="h-6 w-6 text-[hsl(var(--status-crimson))]" />
                  <h2 className="atto-card-title font-heading mt-3 text-lg font-bold">{d.title}</h2>
                  <p className="mt-1 text-xs text-amber-400">+{d.xp} Practice XP</p>
                </div>
                <button
                  onClick={() => claimQuest(d.id, d.xp)}
                  disabled={claimedQuests.includes(d.id)}
                  className="btn-brand-outline mt-5 min-h-[44px] rounded-md text-xs"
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
