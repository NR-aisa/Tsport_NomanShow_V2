"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  Building2,
  Menu,
  MonitorPlay,
  Palette,
  ShieldCheck,
  X,
} from "lucide-react";
import { useArena } from "@/lib/arena-context";
import { DualCtaPill } from "@/components/DualCtaPill";

const DESKTOP_LINKS = [
  { href: "/", label: "Overview" },
  { href: "/tables", label: "10 Courts" },
  { href: "/challenges", label: "Challenges" },
  { href: "/leaderboard", label: "League" },
  { href: "/dashboard", label: "Player Hub" },
  { href: "/admin", label: "Admin" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const {
    branches,
    activeBranchId,
    setActiveBranchId,
    tables,
    unreadCount,
    setInboxOpen,
    setThemeDrawerOpen,
  } = useArena();

  if (pathname === "/tv") return null;

  const branchTables = tables.filter((t) => t.branchId === activeBranchId);
  const freeCount = branchTables.filter((t) => t.status === "free").length;

  return (
    <header className="sticky top-0 z-40 border-b border-[hsl(var(--border))] bg-[hsl(var(--background))]/90 backdrop-blur-md">
      <div className="arefin-container flex h-20 items-center justify-between gap-4">
        {/* Brand + Live Free Courts Badge */}
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2.5 whitespace-nowrap">
            <img
              src="/assets/images/company_logo.png"
              alt="T Sports — No Man Show"
              width={40}
              height={40}
              className="h-10 w-10 rounded-xl border border-[hsl(var(--border))] object-cover"
            />
            <div>
              <span className="font-heading block text-base font-bold tracking-tight">
                T SPORTS{" "}
                <span className="text-[hsl(var(--primary-bright))]">NO MAN SHOW</span>
              </span>
              <span className="block text-[11px] font-medium tracking-wider text-[hsl(var(--muted-foreground))] uppercase">
                24/7 Autonomous Arena
              </span>
            </div>
          </Link>

          <span className="hidden items-center gap-1.5 rounded-full border border-[hsl(var(--primary-bright))]/35 bg-[hsl(var(--primary-bright))]/10 px-2.5 py-1 text-[11px] font-semibold text-[hsl(var(--primary-bright))] xl:inline-flex">
            <span className="h-2 w-2 rounded-full bg-[hsl(var(--primary-bright))]" />
            {freeCount}/{branchTables.length} FREE
          </span>
        </div>

        {/* Desktop Nav (>= 1024px per 09-responsive-qa.md) */}
        <nav className="hidden items-center gap-5 lg:flex" aria-label="Main navigation">
          {DESKTOP_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium whitespace-nowrap transition-colors ${
                  active
                    ? "text-[hsl(var(--primary-bright))]"
                    : "text-[hsl(var(--foreground))]/85 hover:text-[hsl(var(--primary-bright))]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Utility + Signature Dual-CTA Pill */}
        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-1 rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-2.5 py-1.5 xl:flex">
            <Building2 className="h-3.5 w-3.5 text-[hsl(var(--primary-bright))]" />
            <select
              value={activeBranchId}
              onChange={(e) => setActiveBranchId(e.target.value)}
              aria-label="Select active branch"
              className="bg-transparent text-xs font-medium text-[hsl(var(--foreground))] outline-none"
            >
              {branches.map((b) => (
                <option key={b.id} value={b.id} className="bg-slate-900 text-white">
                  {b.name}
                </option>
              ))}
            </select>
          </div>

          <Link
            href="/tv"
            className="hidden h-10 items-center gap-1.5 rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-3 text-xs font-semibold hover:border-[hsl(var(--primary-bright))] md:inline-flex"
            title="55-inch Venue TV Broadcast"
          >
            <MonitorPlay className="h-3.5 w-3.5 text-[hsl(var(--primary-bright))]" />
            <span>55&quot; TV</span>
          </Link>

          <button
            onClick={() => setInboxOpen(true)}
            className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--card))] hover:border-[hsl(var(--primary-bright))]"
            aria-label="Open notifications inbox"
          >
            <Bell className="h-4 w-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[hsl(var(--primary-bright))] text-[10px] font-bold text-black">
                {unreadCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setThemeDrawerOpen(true)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--card))] hover:border-[hsl(var(--primary-bright))]"
            aria-label="Open live color studio"
            title="Live Color & Surface Studio"
          >
            <Palette className="h-4 w-4 text-[hsl(var(--primary-bright))]" />
          </button>

          <div className="hidden sm:block">
            <DualCtaPill compact />
          </div>

          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--card))] lg:hidden"
            aria-label="Toggle mobile navigation"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel (< 1024px) */}
      {mobileOpen && (
        <div className="border-t border-[hsl(var(--border))] bg-[hsl(var(--surface-section))] px-6 py-5 lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            {DESKTOP_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex min-h-[44px] items-center rounded-lg px-3.5 text-sm font-medium ${
                  pathname === item.href
                    ? "bg-[hsl(var(--primary-bright))] font-semibold text-black"
                    : "bg-[hsl(var(--card))] text-[hsl(var(--foreground))]"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/tv"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center gap-2 rounded-lg bg-[hsl(var(--card))] px-3.5 text-sm font-medium"
            >
              <MonitorPlay className="h-4 w-4 text-[hsl(var(--primary-bright))]" />
              55&quot; TV Feed
            </Link>
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center gap-2 rounded-lg bg-[hsl(var(--card))] px-3.5 text-sm font-medium"
            >
              <ShieldCheck className="h-4 w-4 text-[hsl(var(--primary-bright))]" />
              Admin Console
            </Link>
          </div>
          <div className="mt-4 flex justify-center sm:hidden">
            <DualCtaPill compact />
          </div>
        </div>
      )}
    </header>
  );
}
