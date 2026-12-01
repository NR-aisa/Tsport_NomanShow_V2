"use client";

import React, { useState } from "react";
import { CheckCircle2, Flame, Gift, Lock, Sparkles, Star, Swords } from "lucide-react";
import { useArena } from "@/lib/arena-context";

const PATH_NODES = [
  { level: 1, title: "Turnstile Rookie", xpReq: 1000, reward: "+50 XP Badge", align: "center" as const },
  { level: 2, title: "Midnight Regular", xpReq: 1400, reward: "Free DHS 3-Star Ball", align: "left" as const },
  { level: 3, title: "Arena Challenger", xpReq: 1500, reward: "Daily Chest (+200 XP)", align: "right" as const, hasChest: true },
  { level: 4, title: "3 Damansara Elite", xpReq: 1850, reward: "VIP Glass Priority", align: "left" as const },
  { level: 5, title: "Branch Champion", xpReq: 2200, reward: "55\" TV Crown Banner", align: "center" as const, hasChest: true },
];

export default function GamificationPathPage() {
  const { currentUser, adjustPlayerXp } = useArena();
  const [activeTab, setActiveTab] = useState<"path" | "quests" | "practice">("path");
  const [claimedChests, setClaimedChests] = useState<number[]>([]);
  const [claimedQuests, setClaimedQuests] = useState<string[]>([]);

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
  };

  const claimQuest = (id: string, reward: number) => {
    if (claimedQuests.includes(id)) return;
    setClaimedQuests((prev) => [...prev, id]);
    adjustPlayerXp(currentUser.id, reward);
  };

  const activeNodeIdx = PATH_NODES.findIndex((n) => currentUser.xp < n.xpReq);
  const currentIdx = activeNodeIdx === -1 ? PATH_NODES.length - 1 : activeNodeIdx;

  return (
    <section className="hero-spotlight py-12 md:py-20">
      <div className="arefin-container space-y-8">
        <div className="atto-card flex flex-wrap items-center justify-between gap-6 rounded-3xl p-8">
          <div>
            <p className="text-xs font-semibold tracking-widest text-[#f9a816] uppercase">
              Duolingo-Style Arena Progression
            </p>
            <h1 className="font-heading mt-2 text-3xl font-bold">
              Mastery Path, Quests &amp; Loot Chests
            </h1>
            <p className="mt-1 text-sm text-[hsl(var(--muted-foreground))]">
              Balance: <strong className="text-amber-400">{currentUser.xp.toLocaleString()} XP</strong> · Unlock chests and daily milestones as you climb.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 rounded-2xl border border-amber-500/35 bg-amber-500/10 px-4 py-2.5 text-amber-400">
              <Flame className="h-5 w-5" />
              <span className="font-heading text-base font-bold">7-Day Streak</span>
            </div>
          </div>
        </div>

        {/* Sub-Tabs */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: "path" as const, label: "S-Curve Path" },
            { id: "quests" as const, label: "Daily Quests" },
            { id: "practice" as const, label: "Practice Drills" },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`min-h-[44px] rounded-xl px-5 text-xs font-semibold uppercase ${
                activeTab === t.id
                  ? "btn-brand"
                  : "border border-[hsl(var(--border))] bg-[hsl(var(--card))]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* TAB 1: S-CURVE TRAIL */}
        {activeTab === "path" && (
          <div className="atto-card relative mx-auto max-w-2xl rounded-3xl p-8 md:p-12">
            <div className="space-y-10">
              {PATH_NODES.map((node, idx) => {
                const unlocked = currentUser.xp >= node.xpReq;
                const isCurrent = idx === currentIdx;
                const alignClass =
                  node.align === "left"
                    ? "md:mr-auto md:ml-8"
                    : node.align === "right"
                    ? "md:ml-auto md:mr-8"
                    : "mx-auto";
                const chestClaimed = claimedChests.includes(node.level);

                return (
                  <div key={node.level} className={`relative flex max-w-sm flex-col items-center text-center ${alignClass}`}>
                    {isCurrent && (
                      <span className="mb-2 animate-bounce rounded-full bg-[#f9a816] px-3 py-0.5 text-[10px] font-bold text-black uppercase">
                        Current Target
                      </span>
                    )}

                    <div
                      className={`flex h-20 w-20 items-center justify-center rounded-full border-4 shadow-lg transition ${
                        unlocked
                          ? "border-[#19bd52] bg-[#19bd52] text-black"
                          : isCurrent
                          ? "border-[#f9a816] bg-[#f9a816]/20 text-[#f9a816]"
                          : "border-[hsl(var(--border))] bg-[hsl(var(--surface-section))] text-[hsl(var(--muted-foreground))]"
                      }`}
                    >
                      {unlocked ? (
                        <Star className="h-8 w-8 fill-current" />
                      ) : isCurrent ? (
                        <Sparkles className="h-8 w-8" />
                      ) : (
                        <Lock className="h-7 w-7" />
                      )}
                    </div>

                    <h2 className="font-heading mt-3 text-lg font-bold">{node.title}</h2>
                    <p className="text-xs text-[hsl(var(--muted-foreground))]">
                      {node.xpReq.toLocaleString()} XP · {node.reward}
                    </p>

                    {node.hasChest && (
                      <button
                        onClick={() => openChest(node.level)}
                        disabled={chestClaimed}
                        className={`mt-3 inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold ${
                          chestClaimed
                            ? "bg-[#19bd52]/15 text-[#19bd52]"
                            : "bg-amber-400 text-black hover:bg-amber-300"
                        }`}
                      >
                        <Gift className="h-3.5 w-3.5" />
                        {chestClaimed ? "Chest Opened (+200 XP)" : "Open Milestone Chest (+200 XP)"}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 2: DAILY QUESTS */}
        {activeTab === "quests" && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {quests.map((q) => {
              const claimed = claimedQuests.includes(q.id);
              return (
                <div key={q.id} className="atto-card flex flex-col justify-between rounded-2xl p-6">
                  <div>
                    <Gift className="h-6 w-6 text-amber-400" />
                    <h2 className="atto-card-title font-heading mt-3 text-lg font-bold">{q.title}</h2>
                    <div className="mt-1 text-xs font-bold text-[#19bd52]">+{q.reward} XP</div>
                  </div>
                  <button
                    onClick={() => claimQuest(q.id, q.reward)}
                    disabled={claimed}
                    className={`mt-5 min-h-[44px] rounded-xl text-xs font-semibold ${
                      claimed ? "bg-[#19bd52]/15 text-[#19bd52]" : "btn-brand"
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

        {/* TAB 3: PRACTICE DRILLS */}
        {activeTab === "practice" && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {drills.map((d) => (
              <div key={d.id} className="atto-card flex flex-col justify-between rounded-2xl p-6">
                <div>
                  <Swords className="h-6 w-6 text-[#19bd52]" />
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
