"use client";

import React, { useState } from "react";
import { Check, Radio, Radar, Send } from "lucide-react";
import { useArena } from "@/lib/arena-context";

export default function SeekPlayerPage() {
  const { players, currentUser, activeBranch, toggleSeekingOpponent } = useArena();
  const [invitedIds, setInvitedIds] = useState<string[]>([]);
  const [minXp, setMinXp] = useState<number>(0);

  const available = players.filter(
    (p) => p.id !== currentUser.id && p.xp >= minXp && !p.suspended
  );

  const sendInvite = (id: string) => {
    setInvitedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  return (
    <section className="py-12 md:py-20">
      <div className="arefin-container space-y-8">
        <div className="atto-card flex flex-col justify-between gap-6 rounded-3xl p-8 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-semibold tracking-widest text-[hsl(var(--primary-bright))] uppercase">
              In-Venue Radar · {activeBranch.name}
            </p>
            <h1 className="font-heading mt-2 text-3xl font-bold">
              Seek Opponent &amp; Team-Up
            </h1>
            <p className="mt-2 text-sm text-[hsl(var(--muted-foreground))]">
              Broadcast your availability to players inside the branch or send a direct rally invite.
            </p>
          </div>
          <button
            onClick={toggleSeekingOpponent}
            className={`inline-flex min-h-[48px] items-center gap-2 rounded-xl px-6 text-sm font-semibold transition ${
              currentUser.seekingOpponent ? "btn-brand" : "btn-brand-outline"
            }`}
          >
            <Radio className="h-4 w-4" />
            {currentUser.seekingOpponent ? "Radar Ping Active (Live)" : "Broadcast Availability"}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="flex items-center gap-1.5 text-xs font-semibold uppercase text-[hsl(var(--muted-foreground))]">
            <Radar className="h-4 w-4 text-[hsl(var(--primary-bright))]" /> Filter by XP:
          </span>
          {[0, 1400, 1600].map((val) => (
            <button
              key={val}
              onClick={() => setMinXp(val)}
              className={`min-h-[40px] rounded-xl px-4 text-xs font-semibold ${
                minXp === val
                  ? "btn-brand"
                  : "border border-[hsl(var(--border))] bg-[hsl(var(--card))]"
              }`}
            >
              {val === 0 ? "All Players" : `${val}+ XP`}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {available.map((p) => {
            const invited = invitedIds.includes(p.id);
            return (
              <div key={p.id} className="atto-card flex flex-col justify-between rounded-2xl p-6">
                <div className="flex items-center gap-3.5">
                  <img
                    src={p.avatar}
                    alt={p.displayName}
                    className="h-12 w-12 rounded-full border border-[hsl(var(--primary-bright))] object-cover"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="atto-card-title font-heading text-lg font-bold">
                        {p.displayName}
                      </h2>
                      {p.seekingOpponent && (
                        <span className="rounded-full bg-[hsl(var(--primary-bright))]/15 px-2 py-0.5 text-[10px] font-bold text-[hsl(var(--primary-bright))]">
                          SEEKING
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-[hsl(var(--muted-foreground))]">
                      {p.xp.toLocaleString()} XP · {p.wins}W-{p.losses}L
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => sendInvite(p.id)}
                  disabled={invited}
                  className={`mt-5 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl text-xs font-semibold ${
                    invited
                      ? "bg-[hsl(var(--primary-bright))]/15 text-[hsl(var(--primary-bright))]"
                      : "btn-brand"
                  }`}
                >
                  {invited ? (
                    <>
                      <Check className="h-4 w-4" /> Invite Sent
                    </>
                  ) : (
                    <>
                      <Send className="h-3.5 w-3.5" /> Send Match Ping
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
