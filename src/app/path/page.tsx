"use client";

import React, { useState } from "react";
import { CheckCircle2, Flame, Gift, Star } from "lucide-react";
import { useArena } from "@/lib/arena-context";

const MILESTONES = [
  { level: 1, title: "Turnstile Rookie", xpReq: 1000, reward: "+50 XP Badge" },
  { level: 2, title: "Midnight Regular", xpReq: 1500, reward: "Free DHS Ball Pack" },
  { level: 3, title: "Arena Challenger", xpReq: 1800, reward: "+100 XP Loot Chest" },
  { level: 4, title: "3 Damansara Elite", xpReq: 2100, reward: "VIP Glass Priority" },
  { level: 5, title: "Branch Champion", xpReq: 2500, reward: "55\" TV Crown Banner" },
];

export default function GamificationPathPage() {
  const { currentUser, adjustPlayerXp } = useArena();
  const [claimedQuests, setClaimedQuests] = useState<string[]>([]);

  const quests = [
    { id: "q1", title: "Scan In via DuitNow QR", reward: 100 },
    { id: "q2", title: "Complete 1 Ranked Challenge Match", reward: 200 },
    { id: "q3", title: "Seek Opponent Radar Ping", reward: 75 },
  ];

  const claimQuest = (id: string, reward: number) => {
    if (claimedQuests.includes(id)) return;
    setClaimedQuests((prev) => [...prev, id]);
    adjustPlayerXp(currentUser.id, reward);
  };

  return (
    <section className="py-12 md:py-20">
      <div className="arefin-container space-y-10">
        <div className="atto-card flex flex-wrap items-center justify-between gap-6 rounded-3xl p-8">
          <div>
            <p className="text-xs font-semibold tracking-widest text-[hsl(var(--primary-bright))] uppercase">
              Progression Ladder &amp; Daily Quests
            </p>
            <h1 className="font-heading mt-2 text-3xl font-bold">
              Your Arena Mastery Path
            </h1>
            <p className="mt-1 text-sm text-[hsl(var(--muted-foreground))]">
              Current standing: <strong className="text-[#14bb3e]">{currentUser.xp.toLocaleString()} XP</strong> · 7-Day Streak active
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-2xl border border-amber-500/30 bg-amber-500/10 px-5 py-3 text-amber-400">
            <Flame className="h-5 w-5" />
            <span className="font-heading text-lg font-bold">7-Day Streak</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Progression Ladder */}
          <div className="space-y-4 lg:col-span-7">
            <h2 className="font-heading text-xl font-bold">Rank Milestones</h2>
            {MILESTONES.map((m) => {
              const unlocked = currentUser.xp >= m.xpReq;
              return (
                <div
                  key={m.level}
                  className={`atto-card flex items-center justify-between rounded-2xl p-5 ${
                    unlocked ? "!border-[#14bb3e]/50" : "opacity-75"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl font-heading text-lg font-bold ${
                        unlocked ? "bg-[#14bb3e] text-black" : "bg-white/10 text-[hsl(var(--muted-foreground))]"
                      }`}
                    >
                      {unlocked ? <Star className="h-5 w-5" /> : m.level}
                    </div>
                    <div>
                      <h3 className="atto-card-title font-heading text-base font-bold">
                        {m.title}
                      </h3>
                      <div className="text-xs text-[hsl(var(--muted-foreground))]">
                        Target: {m.xpReq.toLocaleString()} XP · Reward: {m.reward}
                      </div>
                    </div>
                  </div>
                  <span className={`text-xs font-bold uppercase ${unlocked ? "text-[#14bb3e]" : "text-[hsl(var(--muted-foreground))]"}`}>
                    {unlocked ? "Unlocked" : "Locked"}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Daily Quests */}
          <div className="space-y-4 lg:col-span-5">
            <h2 className="font-heading text-xl font-bold">Daily XP Quests</h2>
            {quests.map((q) => {
              const claimed = claimedQuests.includes(q.id);
              return (
                <div key={q.id} className="atto-card flex items-center justify-between gap-4 rounded-2xl p-5">
                  <div>
                    <div className="flex items-center gap-2 text-sm font-bold">
                      <Gift className="h-4 w-4 text-amber-400" /> {q.title}
                    </div>
                    <div className="mt-1 text-xs font-semibold text-[#14bb3e]">
                      +{q.reward} XP Reward
                    </div>
                  </div>
                  <button
                    onClick={() => claimQuest(q.id, q.reward)}
                    disabled={claimed}
                    className={`min-h-[40px] rounded-xl px-4 text-xs font-semibold ${
                      claimed ? "bg-[#14bb3e]/15 text-[#14bb3e]" : "btn-brand"
                    }`}
                  >
                    {claimed ? (
                      <span className="inline-flex items-center gap-1">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Claimed
                      </span>
                    ) : (
                      "Claim XP"
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
