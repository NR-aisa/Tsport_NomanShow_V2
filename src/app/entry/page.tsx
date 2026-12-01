"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, KeyRound, QrCode, UserPlus, Zap } from "lucide-react";
import { useArena } from "@/lib/arena-context";

export default function EntryGatePage() {
  const { activeBranch, getEffectiveFees, settings } = useArena();
  const fees = getEffectiveFees();

  const paths = [
    {
      tag: "RETURNING MEMBER",
      title: "Member Check-In",
      desc: `Already subscribed? Sign in with your Malaysian +60 phone or email to pay the RM ${fees.visitFee.toFixed(2)} per-visit check-in and unlock the turnstile.`,
      badge: `RM ${fees.visitFee.toFixed(2)} / visit`,
      href: "/login",
      cta: "Sign In as Member",
      icon: KeyRound,
      primary: false,
    },
    {
      tag: "FIRST-TIME PLAYER",
      title: "New Player Registration",
      desc: `Create your arena profile with PDPA 2010 consent, claim ${settings.xpStartingBalance} starting XP, and pick a Monthly Unlimited or Walk-In pass.`,
      badge: `+${settings.xpStartingBalance} Starting XP`,
      href: "/register",
      cta: "Register & Play",
      icon: UserPlus,
      primary: true,
    },
    {
      tag: "INSTANT ACCESS",
      title: "Walk-In Guest Pass",
      desc: `No subscription needed. Grab a ${settings.walkInDurationMinutes / 60}-hour session pass via DuitNow QR or Card and step onto any free table.`,
      badge: `RM ${fees.walkInFee.toFixed(0)} / 3 hours`,
      href: "/plan?mode=walkin",
      cta: "Continue as Guest",
      icon: Zap,
      primary: false,
    },
  ];

  return (
    <section className="hero-spotlight py-16 md:py-24">
      <div className="arefin-container">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[hsl(var(--primary-bright))]/35 bg-[hsl(var(--primary-bright))]/10 px-3.5 py-1 text-xs font-semibold text-[hsl(var(--primary-bright))] uppercase">
            <QrCode className="h-3.5 w-3.5" /> Venue Entrance Gate · {activeBranch.code}
          </span>
          <h1
            className="font-heading mt-4 font-bold tracking-tight"
            style={{ fontSize: "var(--fs-h1)", lineHeight: 1.1 }}
          >
            Choose How You Enter Tonight
          </h1>
          <p className="mt-4 text-base text-[hsl(var(--muted-foreground))]">
            Zero reception desk at {activeBranch.name}. Pick your entry route below to generate your turnstile pass.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {paths.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="atto-card flex flex-col justify-between rounded-2xl p-8">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[hsl(var(--primary-bright))]/15 text-[hsl(var(--primary-bright))]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="rounded-full border border-[hsl(var(--border))] px-3 py-1 text-xs font-semibold text-[hsl(var(--primary-bright))]">
                      {item.badge}
                    </span>
                  </div>
                  <p className="mt-6 text-xs font-semibold tracking-widest text-[hsl(var(--muted-foreground))] uppercase">
                    {item.tag}
                  </p>
                  <h2 className="atto-card-title font-heading mt-1 text-2xl font-bold">
                    {item.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">
                    {item.desc}
                  </p>
                </div>

                <Link
                  href={item.href}
                  className={`mt-8 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm ${
                    item.primary ? "btn-brand" : "btn-brand-outline"
                  }`}
                >
                  {item.cta}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
