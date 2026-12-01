"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Lightbulb, Sparkles, Swords, Users } from "lucide-react";
import { useArena } from "@/lib/arena-context";

export default function TablesPage() {
  const { activeBranch, tables, players, activeTableId, claimTable } = useArena();
  const [filter, setFilter] = useState<"all" | "free" | "occupied">("all");

  const branchTables = tables.filter((t) => t.branchId === activeBranch.id);
  const shown = branchTables.filter((t) =>
    filter === "all" ? true : t.status === filter
  );

  return (
    <section className="py-12 md:py-20">
      <div className="arefin-container space-y-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-widest text-[hsl(var(--primary-bright))] uppercase">
              Live Court Radar · {activeBranch.name}
            </p>
            <h1 className="font-heading mt-2 text-3xl font-bold md:text-4xl">
              Arena Table Selection
            </h1>
            <p className="mt-2 text-sm text-[hsl(var(--muted-foreground))]">
              Tap any green table to claim it and automatically trigger 500 Lux court lighting.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {(["all", "free", "occupied"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`min-h-[44px] rounded-xl px-4 text-xs font-semibold uppercase transition ${
                  filter === f
                    ? "btn-brand"
                    : "border border-[hsl(var(--border))] bg-[hsl(var(--card))] text-[hsl(var(--muted-foreground))]"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {shown.map((t) => {
            const occupant = players.find((p) => p.id === t.currentPlayerId);
            const isMine = activeTableId === t.id;
            const statusClasses =
              t.status === "free"
                ? "bg-[hsl(var(--status-live))]/15 text-[hsl(var(--status-live))] border-[hsl(var(--status-live))]/40"
                : t.status === "occupied"
                ? "bg-[hsl(var(--status-crimson))]/15 text-[hsl(var(--status-crimson))] border-[hsl(var(--status-crimson))]/40"
                : t.status === "reserved"
                ? "bg-amber-500/15 text-amber-400 border-amber-500/40"
                : "bg-slate-500/15 text-slate-400 border-slate-500/40";

            return (
              <div
                key={t.id}
                className={`atto-card flex flex-col justify-between rounded-2xl p-5 ${
                  isMine ? "!border-2 !border-[hsl(var(--primary-bright))]" : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-heading text-lg font-bold">{t.name}</span>
                    <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase ${statusClasses}`}>
                      {isMine ? "YOUR TABLE" : t.status}
                    </span>
                  </div>
                  <div className="mt-1 text-xs text-[hsl(var(--muted-foreground))]">
                    {t.group} · {t.sport}
                  </div>

                  <div className="mt-4 flex items-center gap-2 text-xs text-[hsl(var(--muted-foreground))]">
                    <Lightbulb className={`h-3.5 w-3.5 ${t.lightOn ? "text-amber-400" : ""}`} />
                    {t.lightOn ? "500 Lux Active" : "Lights Standby"}
                  </div>

                  {occupant && (
                    <div className="mt-3 flex items-center gap-2 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--surface-section))] p-2.5">
                      <img
                        src={occupant.avatar}
                        alt={occupant.displayName}
                        className="h-7 w-7 rounded-full object-cover"
                      />
                      <div className="min-w-0">
                        <div className="truncate text-xs font-semibold">{occupant.displayName}</div>
                        <div className="text-[10px] text-[hsl(var(--muted-foreground))]">
                          {t.minutesElapsed ?? 1}m / {t.sessionLimitMinutes}m
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-5">
                  {t.status === "free" ? (
                    <button
                      onClick={() => claimTable(t.id)}
                      className="btn-brand flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl text-xs"
                    >
                      <Sparkles className="h-3.5 w-3.5" /> Claim Court
                    </button>
                  ) : isMine ? (
                    <div className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[hsl(var(--primary-bright))]/15 text-xs font-bold text-[hsl(var(--primary-bright))]">
                      <CheckCircle2 className="h-4 w-4" /> Checked In
                    </div>
                  ) : t.status === "occupied" ? (
                    <Link
                      href="/challenges"
                      className="btn-brand-outline flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl text-xs"
                    >
                      <Swords className="h-3.5 w-3.5" /> Challenge Player
                    </Link>
                  ) : (
                    <div className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[hsl(var(--border))] text-xs text-[hsl(var(--muted-foreground))]">
                      <Users className="h-3.5 w-3.5" /> {t.status}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
