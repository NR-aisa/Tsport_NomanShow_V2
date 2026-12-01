"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  DoorOpen,
  Lightbulb,
  Lock,
  QrCode,
  ShieldAlert,
} from "lucide-react";
import { useArena } from "@/lib/arena-context";

export default function GatePassPage() {
  const {
    currentUser,
    activeBranch,
    gateRoomCode,
    gateUnlocked,
    toggleGateUnlock,
    settings,
  } = useArena();

  return (
    <section className="hero-spotlight py-16 md:py-24">
      <div className="arefin-container">
        <div className="mx-auto max-w-2xl">
          <div className="atto-card rounded-3xl p-8 md:p-10">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 rounded-full bg-[hsl(var(--status-live))]/15 px-3.5 py-1 text-xs font-bold text-[hsl(var(--status-live))]">
                <CheckCircle2 className="h-4 w-4" /> PAYMENT CONFIRMED · ENTRY READY
              </span>
              <span className="font-mono text-xs text-[hsl(var(--muted-foreground))]">
                {activeBranch.code}
              </span>
            </div>

            <h1 className="font-heading mt-5 text-3xl font-bold">
              Digital Turnstile Pass
            </h1>
            <p className="mt-2 text-sm text-[hsl(var(--muted-foreground))]">
              Scan this QR at the Zone B optical gate or enter Room Code{" "}
              <strong className="font-mono text-[hsl(var(--foreground))]">{gateRoomCode}</strong>.
            </p>

            {/* Gate Ticket Card */}
            <div className="mt-7 grid grid-cols-1 items-center gap-6 rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--surface-section))] p-6 sm:grid-cols-12">
              <div className="flex flex-col items-center sm:col-span-5">
                <div className="rounded-2xl bg-white p-3.5 shadow">
                  <QrCode className="h-32 w-32 text-slate-900" />
                </div>
                <div className="mt-3 font-mono text-xs font-bold tracking-widest text-[hsl(var(--primary-bright))]">
                  PASS: {gateRoomCode}
                </div>
              </div>

              <div className="space-y-4 sm:col-span-7">
                <div>
                  <div className="text-[11px] text-[hsl(var(--muted-foreground))] uppercase">
                    Player
                  </div>
                  <div className="font-heading text-lg font-bold">{currentUser.name}</div>
                </div>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-3">
                    <div className="text-[hsl(var(--muted-foreground))]">Door Status</div>
                    <div className={`mt-1 font-bold ${gateUnlocked ? "text-[hsl(var(--status-live))]" : "text-amber-400"}`}>
                      {gateUnlocked ? "UNLOCKED (0.3s)" : "READY TO SCAN"}
                    </div>
                  </div>
                  <div className="rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-3">
                    <div className="text-[hsl(var(--muted-foreground))]">Court Lighting</div>
                    <div className="mt-1 flex items-center gap-1 font-bold text-[hsl(var(--status-gold))]">
                      <Lightbulb className="h-3.5 w-3.5" /> 500 Lux Ready
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={toggleGateUnlock}
                  className="btn-brand flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl text-sm"
                >
                  {gateUnlocked ? (
                    <>
                      <Lock className="h-4 w-4" /> Gate Open — Tap to Relock
                    </>
                  ) : (
                    <>
                      <DoorOpen className="h-4 w-4" /> Simulate Optical Gate Scan
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs text-amber-200">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
              <span>
                Overstay enforcement: Please check out on your Player Dashboard before your session ends to avoid an automated RM {settings.overstayFineAmount.toFixed(0)} fine.
              </span>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/tables" className="btn-brand inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm">
                Select Your Table <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/dashboard" className="btn-brand-outline inline-flex min-h-[44px] flex-1 items-center justify-center rounded-xl px-5 py-3 text-sm">
                Go to Player Dashboard
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
