"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Camera,
  Check,
  Clock,
  Flame,
  Lightbulb,
  LockOpen,
  MapPin,
  MonitorPlay,
  QrCode,
  ShieldCheck,
  Sparkles,
  Thermometer,
  Trophy,
  Users,
  Zap,
} from "lucide-react";
import { DualCtaPill } from "@/components/DualCtaPill";
import { useArena } from "@/lib/arena-context";

const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    tag: "DIGITAL ENTRY PASS",
    title: "Buy Your Pass in 15 Seconds",
    desc: "Choose a RM 17 Walk-In pass or RM 90/month Unlimited Membership (~90 sen/day) via DuitNow QR or Card—zero reception counters or queues.",
    stats: [
      { value: "RM 0.90", label: "MEMBER PER VISIT" },
      { value: "15 sec", label: "CHECKOUT TIME" },
    ],
    ctaLabel: "Select a Pass",
    href: "/plan",
    image: "/assets/images/arena_modern_courts.jpg",
    cardStyle: {
      bg: "#FFFFFF",
      text: "#0B1120",
      muted: "#475569",
      border: "rgba(15,23,42,0.10)",
      tagColor: "#1051d4",
    },
  },
  {
    step: "02",
    tag: "OPTICAL TURNSTILE",
    title: "Scan Dynamic QR at the Gate",
    desc: "Mall closed at 2 AM? No problem. Your encrypted gate pass and room code KX8VQS unlock the optical speed gates in 0.3 seconds.",
    stats: [
      { value: "0.3 sec", label: "GATE UNLOCK" },
      { value: "24/7", label: "AUTONOMOUS ACCESS" },
    ],
    ctaLabel: "Preview Gate Pass",
    href: "/pass",
    image: "/assets/images/arena_table_equipment.jpg",
    cardStyle: {
      bg: "#1E293B",
      text: "#F8FAFC",
      muted: "#94A3B8",
      border: "rgba(255,255,255,0.14)",
      tagColor: "#f9a816",
    },
  },
  {
    step: "03",
    tag: "SMART COURT AUTOMATION",
    title: "Claim Table & Auto-Power 500 Lux",
    desc: "Pick any free court on the live radar. Overhead Philips Hue ITTF lighting ramps to 500 Lux automatically while climate stays locked at 22.4°C.",
    stats: [
      { value: "500 Lux", label: "ITTF LIGHTING" },
      { value: "22.4°C", label: "CLIMATE CONTROL" },
    ],
    ctaLabel: "View Live 10 Courts",
    href: "/tables",
    image: "/assets/images/arena_match_intensity.jpg",
    cardStyle: {
      bg: "#1d4ed8",
      text: "#FFFFFF",
      muted: "#DBEAFE",
      border: "rgba(255,255,255,0.22)",
      tagColor: "#fde047",
    },
  },
  {
    step: "04",
    tag: "AI SCORE & 55\" TV DISPLAY",
    title: "Play Ranked Matches & Climb the League",
    desc: "Overhead AI cameras track rallies, sync Mortal Kombat-style 1v1 challenge cards to the 55\" Stadium TV, and settle XP pots automatically.",
    stats: [
      { value: "10/10", label: "AI CAMERAS LIVE" },
      { value: "55\"", label: "STADIUM BROADCAST" },
    ],
    ctaLabel: "Explore Challenges",
    href: "/challenges",
    image: "/assets/images/arena_championship_rally.jpg",
    cardStyle: {
      bg: "#090D16",
      text: "#F8FAFC",
      muted: "#94A3B8",
      border: "rgba(255,255,255,0.14)",
      tagColor: "#f13b60",
    },
  },
];

export default function HomePage() {
  const { activeBranch, tables, players, getEffectiveFees, settings } = useArena();
  const fees = getEffectiveFees();

  const branchTables = tables.filter((t) => t.branchId === activeBranch.id);
  const displayTables = branchTables.length >= 4 ? branchTables : tables.slice(0, 10);
  const freeCount = displayTables.filter((t) => t.status === "free").length;
  const [selectedCourtId, setSelectedCourtId] = useState<string>(displayTables[3]?.id ?? displayTables[0]?.id ?? "t04");

  const inspectedTable = displayTables.find((t) => t.id === selectedCourtId) ?? displayTables[0];
  const inspectedPlayer = players.find((p) => p.id === inspectedTable?.currentPlayerId);

  const podium = [...players]
    .filter((p) => !p.leaderboardOptOut)
    .sort((a, b) => b.xp - a.xp)
    .slice(0, 3);

  return (
    <div>
      {/* ============== 1A. MOBILE & TABLET VIDEO-FIRST HERO (< 1024px) ============== */}
      <section className="border-b border-[hsl(var(--hairline))] bg-[hsl(var(--background))] pt-4 pb-8 lg:hidden">
        <div className="arefin-container space-y-5">
          {/* Top Video Showcase Stage (with photo layer underneath so visual is instant) */}
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[hsl(var(--card-border))] bg-[hsl(var(--card))]">
            <img
              src="/assets/images/arena_live_rally.jpg"
              alt="T Sports table tennis rally"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <video
              src="/assets/videos/arena_highlight.mp4"
              poster="/assets/images/arena_live_rally.jpg"
              autoPlay
              loop
              muted
              playsInline
              className="relative z-10 h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-black/75 via-transparent to-black/25" />
            <div className="absolute right-3 bottom-3 left-3 z-30 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-black/75 px-2.5 py-1 text-[10px] font-semibold text-white">
                <span className="h-2 w-2 rounded-full bg-[hsl(var(--status-live))]" />
                {freeCount}/{displayTables.length} Courts Free
              </span>
              <span className="rounded-full bg-black/75 px-2.5 py-1 font-mono text-[10px] font-semibold text-[hsl(var(--status-gold))]">
                500 LUX · {activeBranch.code}
              </span>
            </div>
          </div>

          {/* Crisp Visual-First Copy (Zero Paragraph Wall) */}
          <div className="space-y-3">
            <p className="text-[11px] font-semibold tracking-[0.16em] text-[hsl(var(--primary-bright))] uppercase">
              24/7 Unmanned Table Tennis
            </p>
            <h1 className="font-heading text-[2rem] leading-[1.08] font-bold tracking-tight">
              Play Anytime.{" "}
              <span className="text-[hsl(var(--primary-bright))]">Zero Staff.</span>
            </h1>
            <p className="text-sm text-[hsl(var(--muted-foreground))]">
              {activeBranch.name} · 10 ITTF courts · RM {fees.walkInFee.toFixed(0)} Walk-In
            </p>

            {/* Primary App Action Row */}
            <div className="grid grid-cols-2 gap-2.5 pt-2">
              <Link
                href="/entry"
                className="btn-brand flex min-h-[46px] items-center justify-center rounded-xl px-4 text-sm"
              >
                Enter Arena
              </Link>
              <Link
                href="/plan?mode=walkin"
                className="btn-brand-outline flex min-h-[46px] items-center justify-center rounded-xl px-4 text-sm"
              >
                Walk-In RM {fees.walkInFee.toFixed(0)}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============== 1B. DESKTOP FULL-BLEED BLENDED CINEMA HERO (>= 1024px) ============== */}
      <section className="relative hidden min-h-[640px] items-center overflow-hidden border-b border-[hsl(var(--hairline))] bg-[hsl(var(--background))] py-24 lg:flex lg:min-h-[680px]">
        {/* Full-Section Blended Highlight Video */}
        <div className="pointer-events-none absolute inset-0 z-0">
          <img
            src="/assets/images/arena_live_rally.jpg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover opacity-55"
          />
          <video
            src="/assets/videos/arena_highlight.mp4"
            poster="/assets/images/arena_live_rally.jpg"
            autoPlay
            loop
            muted
            playsInline
            className="relative h-full w-full object-cover object-center opacity-70"
          />
          {/* Left-to-right readability scrim blending into full canvas */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, hsl(var(--background)) 0%, hsl(var(--background) / 0.92) 38%, hsl(var(--background) / 0.56) 68%, hsl(var(--background) / 0.28) 100%)",
            }}
          />
          {/* Top and bottom seamless canvas edge blend */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, hsl(var(--background) / 0.72) 0%, transparent 22%, transparent 72%, hsl(var(--background)) 100%)",
            }}
          />
        </div>

        <div className="arefin-container relative z-10 w-full">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            {/* LEFT — Crisp Typography & Dual-CTA over blended backdrop */}
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold tracking-[0.16em] text-[hsl(var(--primary-bright))] uppercase">
                Malaysia&apos;s First 24/7 Unmanned Table-Sports Arena
              </p>

              <h1
                className="font-heading mt-4 font-bold tracking-tight"
                style={{ fontSize: "var(--fs-h1)", lineHeight: 1.08 }}
              >
                Play Anytime.{" "}
                <span className="keyword-hover text-[hsl(var(--primary-bright))]">
                  Zero Staff
                </span>
                .{" "}
                <span className="block">Pure Table Action.</span>
              </h1>

              <p
                className="mt-5 max-w-2xl text-[hsl(var(--foreground))]/80"
                style={{ fontSize: "var(--fs-lede)", lineHeight: 1.65 }}
              >
                Walk in at 2 AM or challenge rivals after work at{" "}
                <strong className="font-semibold text-[hsl(var(--foreground))]">
                  {activeBranch.name}
                </strong>
                . Scan your DuitNow QR pass at the turnstile, claim one of{" "}
                <strong className="font-semibold text-[hsl(var(--foreground))]">
                  10 ITTF courts
                </strong>
                , and step under automated 500 Lux lighting.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <DualCtaPill />
                <Link
                  href="/tv"
                  className="btn-brand-outline inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm"
                >
                  <MonitorPlay className="h-4 w-4 text-[hsl(var(--primary-bright))]" />
                  Open 55&quot; TV Display
                </Link>
              </div>

              {/* Quick Live Badges */}
              <div className="mt-8 flex flex-wrap items-center gap-5 text-xs font-medium text-[hsl(var(--foreground))]/75">
                <span className="inline-flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[hsl(var(--status-live))]" />
                  <strong className="text-[hsl(var(--foreground))]">
                    {freeCount} of {displayTables.length} Courts Free
                  </strong>{" "}
                  Right Now
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Zap className="h-3.5 w-3.5 text-[hsl(var(--status-gold))]" />
                  Happy Hour: 50 sen/hr rates
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5 text-[hsl(var(--primary-bright))]" />
                  248 Active Arena Players
                </span>
              </div>
            </div>

            {/* RIGHT BOTTOM — Subtle Blended Venue Showcase Caption */}
            <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
              <div className="inline-flex flex-wrap items-center gap-3 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))]/80 px-4 py-3 backdrop-blur-md">
                <div>
                  <div className="text-[10px] font-semibold tracking-wider text-[hsl(var(--status-gold))] uppercase">
                    Arena Showcase · {activeBranch.code}
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-[hsl(var(--foreground))]/85">
                    10 ITTF Courts · 500 Lux
                  </div>
                </div>
                <Link
                  href="/tables"
                  className="rounded-lg bg-[hsl(var(--card))] px-3 py-1.5 text-xs font-semibold text-[hsl(var(--foreground))] transition hover:bg-[hsl(var(--primary-bright))] hover:text-white"
                >
                  Court Radar →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============== 2. GAP-PX PRECISION LIVE TELEMETRY TICKER ============== */}
      <section className="bg-[hsl(var(--surface-section))] py-7 lg:py-10" aria-label="Arena specifications at a glance">
        <div className="arefin-container">
          <div className="gap-px-grid grid-cols-2 lg:grid-cols-5">
            {[
              { value: "24/7", label: "UNMANNED ACCESS", accent: "text-[hsl(var(--primary-bright))]", hideMobile: false },
              { value: "10", label: "ITTF COURTS", accent: "text-[hsl(var(--foreground))]", hideMobile: false },
              { value: "0.3s", label: "TURNSTILE QR GATE", accent: "text-[hsl(var(--primary-bright))]", hideMobile: false },
              { value: `RM ${fees.visitFee.toFixed(2)}`, label: "MEMBER PER VISIT", accent: "text-[hsl(var(--status-gold))]", hideMobile: false },
              { value: `${activeBranch.telemetry.lightingLux} Lux`, label: "AUTO SMART LIGHTING", accent: "text-[hsl(var(--status-crimson))]", hideMobile: true },
            ].map((stat) => (
              <div
                key={stat.label}
                className={`bg-[hsl(var(--card-bg))] p-4 sm:p-6 transition-colors hover:bg-[hsl(var(--card-bg-hover))] ${
                  stat.hideMobile ? "hidden lg:block" : ""
                }`}
              >
                <div className={`font-heading text-xl font-bold sm:text-2xl md:text-3xl ${stat.accent}`}>
                  {stat.value}
                </div>
                <div className="mt-1 text-[10px] font-semibold tracking-widest text-[hsl(var(--muted-foreground))] uppercase sm:text-[11px]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============== 2B. TRANSPARENT 3-TIER PRICING MATRIX (LAYER 2) ============== */}
      <section className="border-t border-[hsl(var(--hairline))] bg-[hsl(var(--background))] py-12 md:py-20 lg:py-24" id="pricing">
        <div className="arefin-container">
          <div className="mx-auto mb-8 max-w-2xl text-center lg:mb-14">
            <p className="text-xs font-semibold tracking-[0.16em] text-[hsl(var(--status-gold))] uppercase">
              Transparent Dynamic Rates
            </p>
            <h2
              className="font-heading mt-2 font-bold tracking-tight lg:mt-3"
              style={{ fontSize: "var(--fs-h2)" }}
            >
              Passes Built for Casual &amp; Competitive Play
            </h2>
            <p className="mt-2 hidden text-base text-[hsl(var(--muted-foreground))] sm:block">
              All rates are configurable live per branch. Overstay contractual fine: RM {settings.overstayFineAmount.toFixed(0)}.
            </p>
          </div>

          <div className="-mx-2 flex snap-x snap-mandatory gap-4 overflow-x-auto px-2 pt-4 pb-2 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-8 lg:overflow-visible lg:px-0 lg:pt-0 lg:pb-0">
            {/* Walk-In */}
            <div className="atto-card flex w-[82%] shrink-0 snap-center flex-col justify-between rounded-2xl p-6 sm:w-[58%] lg:w-auto lg:p-8">
              <div>
                <p className="text-xs font-semibold tracking-widest text-[hsl(var(--muted-foreground))] uppercase">
                  Ad-Hoc Session
                </p>
                <h3 className="atto-card-title font-heading mt-2 text-2xl font-bold">
                  Walk-In Guest Pass
                </h3>
                <div className="mt-4 flex items-baseline gap-2 lg:mt-5">
                  <span className="font-heading text-3xl font-bold lg:text-4xl">
                    RM {fees.walkInFee.toFixed(0)}
                  </span>
                  <span className="text-sm text-[hsl(var(--muted-foreground))]">
                    / {settings.walkInDurationMinutes / 60} hours
                  </span>
                </div>
                <ul className="mt-5 space-y-2.5 text-xs text-[hsl(var(--muted-foreground))] sm:text-sm lg:mt-6 lg:space-y-3">
                  <li className="flex items-center gap-2.5"><Check className="h-4 w-4 shrink-0 text-[hsl(var(--primary-bright))]" /> Instant DuitNow QR or Card entry</li>
                  <li className="flex items-center gap-2.5"><Check className="h-4 w-4 shrink-0 text-[hsl(var(--primary-bright))]" /> Full 500 Lux court access</li>
                  <li className="flex items-center gap-2.5"><Check className="h-4 w-4 shrink-0 text-[hsl(var(--primary-bright))]" /> Digital scoreboard &amp; 1500 XP start</li>
                </ul>
              </div>
              <Link
                href="/plan?mode=walkin"
                className="btn-brand-outline mt-6 inline-flex min-h-[44px] items-center justify-center rounded-xl px-5 py-3 text-sm lg:mt-8"
              >
                Book Walk-In Pass
              </Link>
            </div>

            {/* Monthly Unlimited (Most Popular) */}
            <div className="atto-card relative flex w-[84%] shrink-0 snap-center flex-col justify-between rounded-2xl !border-2 !border-[hsl(var(--status-gold))] p-6 sm:w-[60%] lg:w-auto lg:p-8">
              <span className="absolute -top-3.5 left-6 rounded-full bg-[hsl(var(--status-gold))] px-3 py-1 text-[11px] font-bold tracking-wider text-black uppercase lg:left-8">
                Most Popular · ~90 sen / day
              </span>
              <div>
                <p className="text-xs font-semibold tracking-widest text-[hsl(var(--status-gold))] uppercase">
                  24/7 Unlimited Access
                </p>
                <h3 className="atto-card-title font-heading mt-2 text-2xl font-bold">
                  Monthly Membership
                </h3>
                <div className="mt-4 flex items-baseline gap-2 lg:mt-5">
                  <span className="font-heading text-3xl font-bold text-[hsl(var(--status-gold))] lg:text-4xl">
                    RM {fees.monthlyFee.toFixed(0)}
                  </span>
                  <span className="text-sm text-[hsl(var(--muted-foreground))]">
                    / month + RM {fees.visitFee.toFixed(2)} / visit
                  </span>
                </div>
                <ul className="mt-5 space-y-2.5 text-xs text-[hsl(var(--muted-foreground))] sm:text-sm lg:mt-6 lg:space-y-3">
                  <li className="flex items-center gap-2.5"><Check className="h-4 w-4 shrink-0 text-[hsl(var(--status-gold))]" /> Unlimited 24/7 turnstile entry</li>
                  <li className="flex items-center gap-2.5"><Check className="h-4 w-4 shrink-0 text-[hsl(var(--status-gold))]" /> Free DHS paddle &amp; 3-star ball rentals</li>
                  <li className="flex items-center gap-2.5"><Check className="h-4 w-4 shrink-0 text-[hsl(var(--status-gold))]" /> 50% Happy Hour &amp; full XP Challenges</li>
                  <li className="hidden items-center gap-2.5 sm:flex"><Check className="h-4 w-4 shrink-0 text-[hsl(var(--status-gold))]" /> Priority Champion Bidding queue</li>
                </ul>
              </div>
              <Link
                href="/plan?mode=membership"
                className="btn-brand mt-6 inline-flex min-h-[44px] items-center justify-center rounded-xl px-5 py-3 text-sm lg:mt-8"
              >
                Join Membership
              </Link>
            </div>

            {/* VIP Annual */}
            <div className="atto-card flex w-[82%] shrink-0 snap-center flex-col justify-between rounded-2xl p-6 sm:w-[58%] lg:w-auto lg:p-8">
              <div>
                <p className="text-xs font-semibold tracking-widest text-[hsl(var(--status-crimson))] uppercase">
                  Pro &amp; League Tier
                </p>
                <h3 className="atto-card-title font-heading mt-2 text-2xl font-bold">
                  Annual VIP Tournament
                </h3>
                <div className="mt-4 flex items-baseline gap-2 lg:mt-5">
                  <span className="font-heading text-3xl font-bold lg:text-4xl">
                    RM {fees.vipAnnualFee.toFixed(0)}
                  </span>
                  <span className="text-sm text-[hsl(var(--muted-foreground))]">
                    / year (Save RM 230)
                  </span>
                </div>
                <ul className="mt-5 space-y-2.5 text-xs text-[hsl(var(--muted-foreground))] sm:text-sm lg:mt-6 lg:space-y-3">
                  <li className="flex items-center gap-2.5"><Check className="h-4 w-4 shrink-0 text-[hsl(var(--status-crimson))]" /> Everything in Monthly Unlimited</li>
                  <li className="flex items-center gap-2.5"><Check className="h-4 w-4 shrink-0 text-[hsl(var(--status-crimson))]" /> Dedicated smart gear locker</li>
                  <li className="flex items-center gap-2.5"><Check className="h-4 w-4 shrink-0 text-[hsl(var(--status-crimson))]" /> 5 free guest passes every month</li>
                  <li className="hidden items-center gap-2.5 sm:flex"><Check className="h-4 w-4 shrink-0 text-[hsl(var(--status-crimson))]" /> Official jersey &amp; tournament entries</li>
                </ul>
              </div>
              <Link
                href="/plan?mode=vip"
                className="btn-brand-outline mt-6 inline-flex min-h-[44px] items-center justify-center rounded-xl px-5 py-3 text-sm lg:mt-8"
              >
                Choose VIP Annual
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============== 3. HOW "NO MAN SHOW" WORKS (STADIUM FROST + FOLDABLE STICKY DECK) ============== */}
      <section className="contrast-band border-y border-[hsl(var(--hairline))] py-14 md:py-24 lg:py-28" id="how-it-works">
        <div className="arefin-container">
          <div className="mx-auto mb-10 max-w-3xl text-center lg:mb-14">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#1051d4] uppercase">
              Autonomous 4-Step Experience
            </p>
            <h2
              className="font-heading mt-3 font-bold tracking-tight"
              style={{ fontSize: "var(--fs-h2)", lineHeight: 1.18 }}
            >
              How <span className="keyword-hover text-[#1051d4]">&ldquo;No Man Show&rdquo;</span> Works
            </h2>
            <p className="mt-3 hidden text-base leading-relaxed text-[hsl(var(--muted-foreground))] sm:block">
              The web app is your receptionist, gate key, light switch, and referee—designed so you spend zero seconds waiting.
            </p>
          </div>

          <div className="sss-stack">
            {HOW_IT_WORKS_STEPS.map((item, idx) => (
              <div
                key={item.step}
                className="sss-sticky-wrapper"
                style={{
                  ["--sss-top" as string]: `${92 + idx * 20}px`,
                  zIndex: idx + 1,
                }}
              >
                <article
                  className="sss-card grid grid-cols-1 border md:grid-cols-2"
                  style={{
                    backgroundColor: item.cardStyle.bg,
                    color: item.cardStyle.text,
                    borderColor: item.cardStyle.border,
                  }}
                >
                  <div className="flex flex-col justify-between p-6 md:p-10">
                    <div>
                      <div className="flex items-center gap-3">
                        <span
                          className="font-heading text-2xl font-bold md:text-3xl"
                          style={{ color: item.cardStyle.tagColor }}
                        >
                          {item.step}
                        </span>
                        <span
                          className="text-xs font-semibold tracking-widest uppercase"
                          style={{ color: item.cardStyle.tagColor }}
                        >
                          {item.tag}
                        </span>
                      </div>
                      <h3 className="font-heading mt-2 text-xl font-bold md:mt-3 md:text-3xl">
                        {item.title}
                      </h3>
                      <p
                        className="mt-2 line-clamp-2 max-w-xl text-sm leading-relaxed sm:line-clamp-none md:mt-3 md:text-base"
                        style={{ color: item.cardStyle.muted }}
                      >
                        {item.desc}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-end justify-between gap-4 border-t pt-4 md:mt-8 md:gap-6 md:pt-6" style={{ borderColor: item.cardStyle.border }}>
                      <div className="flex gap-6 md:gap-8">
                        {item.stats.map((st) => (
                          <div key={st.label}>
                            <div className="font-heading text-lg font-bold md:text-xl">{st.value}</div>
                            <div
                              className="text-[10px] font-semibold tracking-wider uppercase md:text-[11px]"
                              style={{ color: item.cardStyle.muted }}
                            >
                              {st.label}
                            </div>
                          </div>
                        ))}
                      </div>
                      <Link
                        href={item.href}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-black/90 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[hsl(var(--primary-darker))]"
                      >
                        {item.ctaLabel}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>

                  <div className="order-first relative min-h-[190px] md:order-last md:min-h-[240px]">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============== 4. "ARE YOU FEELING THE ENERGY?" VIBE & CULTURE BENTO ============== */}
      <section className="py-12 md:py-24 lg:py-28">
        <div className="arefin-container">
          <div className="mb-8 flex flex-col justify-between gap-3 md:mb-12 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-[hsl(var(--status-crimson))] uppercase">
                Arena Atmosphere
              </p>
              <h2
                className="font-heading mt-2 font-bold tracking-tight"
                style={{ fontSize: "var(--fs-h2)" }}
              >
                Built for Midnight Rallies &amp;{" "}
                <span className="keyword-hover text-[hsl(var(--status-crimson))]">
                  Tournament Focus
                </span>
              </h2>
            </div>
            <Link
              href="/entry"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[hsl(var(--status-crimson))] hover:underline"
            >
              Book your first session <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="-mx-2 flex snap-x snap-mandatory gap-4 overflow-x-auto px-2 pb-2 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0">
            {[
              {
                img: "/assets/images/arena_live_rally.jpg",
                tag: "ITTF REGULATION",
                tagColor: "text-[hsl(var(--primary-bright))]",
                title: "Anti-Glare Stadium Flooring & 500 Lux",
                body: "Every court uses tournament-grade matte surfaces with automated overhead broadcast lighting.",
              },
              {
                img: "/assets/images/arena_tournament_hall.jpg",
                tag: "COMPETITIVE LADDER",
                tagColor: "text-[hsl(var(--status-crimson))]",
                title: "XP Wagers & Mortal Kombat Match Reveals",
                body: "Challenge players on neighboring tables for 200 or 500 XP and light up the 55\" TV wall.",
              },
              {
                img: "/assets/images/arena_paddles_closeup.jpg",
                tag: "ZERO GEAR NEEDED",
                tagColor: "text-[hsl(var(--status-gold))]",
                title: "Complimentary DHS Paddles & 3-Star Balls",
                body: "Members unlock complimentary gear lockers on check-in—show up straight from work or at 2 AM.",
              },
            ].map((card) => (
              <article key={card.title} className="atto-card w-[82%] shrink-0 snap-center overflow-hidden rounded-2xl sm:w-[58%] md:w-auto">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={card.img}
                    alt={card.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <p className={`text-[11px] font-semibold tracking-widest uppercase ${card.tagColor}`}>
                    {card.tag}
                  </p>
                  <h3 className="atto-card-title font-heading mt-2 text-xl font-bold">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">
                    {card.body}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============== 5. LIVE 10-COURT ARCHITECTURAL FLOORPLAN ============== */}
      <section className="border-y border-[hsl(var(--hairline))] bg-[hsl(var(--surface-section))] py-20 md:py-28" id="courts">
        <div className="arefin-container">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-[hsl(var(--primary-bright))] uppercase">
                Live Architectural Radar · {activeBranch.name}
              </p>
              <h2
                className="font-heading mt-2 font-bold tracking-tight"
                style={{ fontSize: "var(--fs-h2)" }}
              >
                {freeCount} of {displayTables.length} Courts{" "}
                <span className="keyword-hover text-[hsl(var(--primary-bright))]">
                  Available Tonight
                </span>
              </h2>
            </div>
            <Link href="/tables" className="btn-brand inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm">
              Open Full Table Radar <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* 2x5 Court Grid */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-5 lg:col-span-8">
              {displayTables.map((t) => {
                const selected = inspectedTable?.id === t.id;
                const badgeColor =
                  t.status === "free"
                    ? "bg-[hsl(var(--status-live))]/15 text-[hsl(var(--status-live))] border-[hsl(var(--status-live))]/40"
                    : t.status === "occupied"
                    ? "bg-[hsl(var(--status-crimson))]/15 text-[hsl(var(--status-crimson))] border-[hsl(var(--status-crimson))]/40"
                    : t.status === "reserved"
                    ? "bg-amber-500/15 text-amber-400 border-amber-500/40"
                    : "bg-slate-500/15 text-slate-400 border-slate-500/40";

                return (
                  <button
                    key={t.id}
                    onClick={() => setSelectedCourtId(t.id)}
                    className={`atto-card flex min-h-[116px] flex-col justify-between rounded-xl p-4 text-left ${
                      selected ? "!border-2 !border-[hsl(var(--primary-bright))]" : ""
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="font-heading whitespace-nowrap text-sm font-bold">{t.name}</span>
                      <span className={`shrink-0 rounded-full border px-1.5 py-0.5 text-[9px] font-semibold uppercase ${badgeColor}`}>
                        {t.status}
                      </span>
                    </div>
                    <div>
                      <div className="text-[11px] text-[hsl(var(--muted-foreground))]">{t.group}</div>
                      <div className="mt-1 text-xs font-medium">
                        {t.status === "occupied" ? `${t.minutesElapsed ?? 20}m elapsed` : t.sport}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Inspected Court Card */}
            {inspectedTable && (
              <div className="atto-card flex flex-col justify-between rounded-2xl p-6 lg:col-span-4">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold tracking-widest text-[hsl(var(--primary-bright))] uppercase">
                      {inspectedTable.group}
                    </span>
                    <span className="rounded-md bg-white/5 px-2 py-1 font-mono text-xs">
                      {inspectedTable.lightOn ? "500 LUX ON" : "STANDBY"}
                    </span>
                  </div>
                  <h3 className="font-heading mt-3 text-2xl font-bold">{inspectedTable.name}</h3>
                  <p className="mt-2 text-sm text-[hsl(var(--muted-foreground))]">
                    {inspectedTable.status === "free"
                      ? "Ready for immediate walk-in or member claim. Smart lighting activates automatically upon scan."
                      : inspectedTable.status === "occupied"
                      ? `Currently occupied by ${inspectedPlayer?.displayName ?? "Active Player"} (${inspectedTable.minutesElapsed ?? 15} / ${inspectedTable.sessionLimitMinutes} min).`
                      : `Court status: ${inspectedTable.status.toUpperCase()}.`}
                  </p>
                </div>

                <div className="mt-6 space-y-2.5 border-t border-[hsl(var(--border))] pt-5">
                  <Link
                    href={inspectedTable.status === "free" ? "/tables" : "/challenges"}
                    className="btn-brand flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl text-sm"
                  >
                    {inspectedTable.status === "free" ? "Claim This Court" : "Challenge This Court"}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ============== 7. NIGHT ACCESS ("MALL CLOSED?") + OLYMPIC PODIUM & 55" TV ============== */}
      <section className="py-20 md:py-28">
        <div className="arefin-container space-y-16">
          {/* Night Access Banner */}
          <div className="atto-card grid grid-cols-1 items-center gap-8 rounded-3xl p-8 md:p-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-widest text-[hsl(var(--primary-bright))] uppercase">
                After-Hours Protocol · 10 PM – 10 AM
              </p>
              <h2 className="font-heading mt-3 text-2xl font-bold md:text-4xl">
                Mall Closed?{" "}
                <span className="text-[hsl(var(--primary-bright))]">No Problem.</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[hsl(var(--muted-foreground))] md:text-base">
                Use the dedicated Zone B Night Elevator straight from Basement Parking to Level 2. Scan your active digital QR pass at the optical gate—security lighting and your table turn on automatically.
              </p>
              <div className="mt-6 flex flex-wrap gap-4 text-xs font-medium">
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-[hsl(var(--border))] px-3 py-2">
                  <LockOpen className="h-4 w-4 text-[hsl(var(--primary-bright))]" /> Zone B Elevator Access
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-[hsl(var(--border))] px-3 py-2">
                  <QrCode className="h-4 w-4 text-[hsl(var(--primary-bright))]" /> Dynamic Gate QR + KX8VQS
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-[hsl(var(--border))] px-3 py-2">
                  <ShieldCheck className="h-4 w-4 text-[hsl(var(--primary-bright))]" /> 24/7 CCTV + AI Safety Monitor
                </span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 lg:col-span-5">
              {[
                { icon: Thermometer, val: `${activeBranch.telemetry.tempC}°C`, lbl: "Central HVAC" },
                { icon: Lightbulb, val: `${activeBranch.telemetry.lightingLux} Lux`, lbl: "ITTF Lighting" },
                { icon: Camera, val: activeBranch.telemetry.aiCamerasOnline, lbl: "AI Cameras" },
                { icon: Activity, val: `${activeBranch.telemetry.humidityPct}% RH`, lbl: "Humidity Lock" },
              ].map((iot) => {
                const Icon = iot.icon;
                return (
                  <div key={iot.lbl} className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] p-4">
                    <Icon className="h-4 w-4 text-[hsl(var(--primary-bright))]" />
                    <div className="font-heading mt-2 text-xl font-bold">{iot.val}</div>
                    <div className="text-[11px] text-[hsl(var(--muted-foreground))] uppercase">{iot.lbl}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Olympic Podium & 55" Stadium TV Teaser */}
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-widest text-[hsl(var(--status-gold))] uppercase">
                Arena League &amp; 55&quot; Stadium TV
              </p>
              <h2
                className="font-heading mt-3 font-bold tracking-tight"
                style={{ fontSize: "var(--fs-h2)" }}
              >
                Climb the{" "}
                <span className="keyword-hover text-[hsl(var(--status-gold))]">
                  Olympic Podium
                </span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[hsl(var(--muted-foreground))] md:text-base">
                Every player starts at {settings.xpStartingBalance} XP. Win zero-sum 1v1 challenge pots, bid for the Branch Crown, and watch your name broadcast live across the venue&apos;s 55&quot; display wall.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/leaderboard" className="btn-brand inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm">
                  <Trophy className="h-4 w-4" /> Full Leaderboard
                </Link>
                <Link href="/tv" className="btn-brand-outline inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm">
                  <MonitorPlay className="h-4 w-4" /> Launch 55&quot; TV
                </Link>
              </div>
            </div>

            <div className="-mx-2 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-2 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:col-span-7">
              {podium.map((p, idx) => (
                <div key={p.id} className="atto-card flex w-[72%] shrink-0 snap-center flex-col items-center rounded-2xl p-6 text-center sm:w-auto">
                  <span
                    className={`mb-3 rounded-full px-3 py-1 text-[11px] font-bold uppercase ${
                      idx === 0
                        ? "bg-amber-400/20 text-amber-400"
                        : idx === 1
                        ? "bg-slate-300/20 text-slate-300"
                        : "bg-orange-400/20 text-orange-400"
                    }`}
                  >
                    #{idx + 1} {idx === 0 ? "Champion" : idx === 1 ? "Silver" : "Bronze"}
                  </span>
                  <img
                    src={p.avatar}
                    alt={p.displayName}
                    className={`h-16 w-16 rounded-full border-2 object-cover ${
                      idx === 0
                        ? "border-amber-400"
                        : idx === 1
                        ? "border-slate-300"
                        : "border-orange-400"
                    }`}
                  />
                  <h3 className="atto-card-title font-heading mt-3 text-lg font-bold">
                    {p.displayName}
                  </h3>
                  <div className="mt-1 text-sm font-bold text-[hsl(var(--status-gold))]">
                    {p.xp.toLocaleString()} XP
                  </div>
                  <div className="mt-2 inline-flex items-center gap-1 text-xs text-[hsl(var(--muted-foreground))]">
                    <Flame className="h-3.5 w-3.5 text-amber-400" /> {p.wins}W · {p.losses}L
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Venue & Amenities Bar */}
          <div className="gap-px-grid grid-cols-1 sm:grid-cols-3">
            {[
              {
                icon: MapPin,
                title: activeBranch.name,
                desc: `${activeBranch.address} · Zone B Lift & Grab Drop-Off`,
              },
              {
                icon: Clock,
                title: "Open 24 Hours / 365 Days",
                desc: "Self check-in via DuitNow QR or Stripe/Wise card anytime",
              },
              {
                icon: Sparkles,
                title: "Amenities & Gear Included",
                desc: "Hot showers, digital smart lockers, vending, DHS paddles & balls",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="bg-[hsl(var(--card-bg))] p-6">
                  <Icon className="h-5 w-5 text-[hsl(var(--primary-bright))]" />
                  <h3 className="font-heading mt-3 text-base font-bold">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[hsl(var(--muted-foreground))]">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
