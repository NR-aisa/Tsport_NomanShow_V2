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
  { href: "/path", label: "Path" },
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
    <header className="sticky top-0 z-40 border-b border-[hsl(var(--border))] bg-[hsl(var(--background))]/95 backdrop-blur-md">
      <div className="arefin-container flex h-16 items-center justify-between gap-3 md:h-20">
        {/* Brand + Live Free Courts Badge */}
        <div className="flex min-w-0 shrink-0 items-center gap-3">
          <Link href="/" className="flex min-w-0 items-center gap-2.5">
            <img
              src="/assets/images/company_logo.png"
              alt="T Sports — No Man Show"
              width={38}
              height={38}
              className="h-9 w-9 shrink-0 rounded-xl border border-[hsl(var(--border))] object-cover"
            />
            <div className="min-w-0">
              <span className="font-heading block truncate text-sm font-bold tracking-tight sm:text-base">
                T SPORTS{" "}
                <span className="hidden text-[hsl(var(--primary-bright))] sm:inline">
                  NO MAN SHOW
                </span>
              </span>
              <span className="hidden text-[10px] font-medium tracking-wider text-[hsl(var(--muted-foreground))] uppercase sm:block">
                24/7 Autonomous Arena
              </span>
            </div>
          </Link>

          <span className="hidden shrink-0 items-center gap-1.5 rounded-full border border-[hsl(var(--status-live))]/40 bg-[hsl(var(--status-live))]/10 px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap text-[hsl(var(--status-live))] 2xl:inline-flex">
            <span className="h-2 w-2 rounded-full bg-[hsl(var(--status-live))]" />
            {freeCount}/{branchTables.length} FREE
          </span>
        </div>

        {/* Desktop Nav (>= 1280px so 1024px tablet/small laptop keeps full CTA pill unclipped) */}
        <nav className="hidden items-center gap-3.5 xl:flex xl:gap-4" aria-label="Main navigation">
          {DESKTOP_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[13px] font-medium whitespace-nowrap transition-colors ${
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

        {/* Right Utility + Dual-CTA Pill */}
        <div className="flex shrink-0 items-center gap-1.5">
          <div className="hidden max-w-[138px] items-center gap-1 rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-2 py-1.5 2xl:flex">
            <Building2 className="h-3.5 w-3.5 shrink-0 text-[hsl(var(--primary-bright))]" />
            <select
              value={activeBranchId}
              onChange={(e) => setActiveBranchId(e.target.value)}
              aria-label="Select active branch"
              className="w-full truncate bg-transparent text-xs font-medium text-[hsl(var(--foreground))] outline-none"
            >
              {branches.map((b) => (
                <option key={b.id} value={b.id} className="bg-slate-900 text-white">
                  {b.code}
                </option>
              ))}
            </select>
          </div>

          <Link
            href="/tv"
            className="hidden h-10 shrink-0 items-center gap-1.5 rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-3 text-xs font-semibold whitespace-nowrap hover:border-[hsl(var(--primary-bright))] md:inline-flex"
            title="55-inch Venue TV Broadcast"
          >
            <MonitorPlay className="h-3.5 w-3.5 text-[hsl(var(--primary-bright))]" />
            <span>55&quot; TV</span>
          </Link>

          <button
            onClick={() => setInboxOpen(true)}
            className="relative hidden h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--card))] hover:border-[hsl(var(--primary-bright))] sm:flex"
            aria-label="Open notifications inbox"
          >
            <Bell className="h-4 w-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[hsl(var(--status-crimson))] text-[10px] font-bold text-white">
                {unreadCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setThemeDrawerOpen(true)}
            className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--card))] hover:border-[hsl(var(--primary-bright))] sm:flex"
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
            className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--card))] xl:hidden"
            aria-label="Toggle mobile navigation"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            {!mobileOpen && unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-[hsl(var(--status-crimson))] sm:hidden" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Panel (< 1280px) */}
      {mobileOpen && (
        <div className="border-t border-[hsl(var(--border))] bg-[hsl(var(--surface-section))] px-6 py-5 xl:hidden">
          <div className="mb-3 grid grid-cols-2 gap-2 sm:hidden">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setInboxOpen(true);
              }}
              className="flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--card))] text-xs font-semibold"
            >
              <Bell className="h-3.5 w-3.5 text-[hsl(var(--status-crimson))]" />
              Inbox ({unreadCount})
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setThemeDrawerOpen(true);
              }}
              className="flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--card))] text-xs font-semibold"
            >
              <Palette className="h-3.5 w-3.5 text-[hsl(var(--primary-bright))]" />
              Color Studio
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {DESKTOP_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex min-h-[44px] items-center rounded-lg px-3.5 text-sm font-medium ${
                  pathname === item.href
                    ? "bg-[hsl(var(--primary-bright))] font-semibold text-white"
                    : "bg-[hsl(var(--card))] text-[hsl(var(--foreground))]"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/tv"
              onClick={() => setMobileOpen(false)}
              className="col-span-2 flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[hsl(var(--card))] px-3.5 text-sm font-medium"
            >
              <MonitorPlay className="h-4 w-4 text-[hsl(var(--primary-bright))]" />
              55&quot; Stadium TV Wall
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
