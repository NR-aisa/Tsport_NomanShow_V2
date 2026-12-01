"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Building2,
  MonitorPlay,
  Palette,
  ShieldCheck,
  Sparkles,
  Trophy,
} from "lucide-react";
import { useArena } from "@/lib/arena-context";

const NAV_ITEMS = [
  { href: "/", label: "Overview & Entry", icon: Sparkles },
  { href: "/arena", label: "Player Arena", icon: Trophy },
  { href: "/tv", label: "TV Display", icon: MonitorPlay },
  { href: "/admin", label: "Admin Console", icon: ShieldCheck },
];

export function Navbar() {
  const pathname = usePathname();
  const {
    branches,
    activeBranchId,
    setActiveBranchId,
    currentUser,
    setThemeDrawerOpen,
  } = useArena();

  if (pathname === "/tv") return null;

  return (
    <header className="arena-glass sticky top-0 z-40 border-b border-[var(--border-subtle)]">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-3">
          <img
            src="/assets/images/company_logo.png"
            alt="T Sports No Man Show"
            className="h-9 w-9 rounded-xl border border-[var(--border-strong)] object-cover"
          />
          <div>
            <div className="font-display text-sm font-bold tracking-tight sm:text-base">
              T SPORTS <span className="text-gradient">V2</span>
            </div>
            <div className="text-[10px] font-medium tracking-wider text-[var(--text-secondary)] uppercase">
              No Man Show Arena
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  active
                    ? "arena-cta"
                    : "text-[var(--text-secondary)] hover:bg-white/5 hover:text-[var(--text-primary)]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          {/* Multi-tenant branch switcher */}
          <div className="hidden items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-black/20 px-2.5 py-1.5 sm:flex">
            <Building2 className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
            <select
              value={activeBranchId}
              onChange={(e) => setActiveBranchId(e.target.value)}
              className="bg-transparent text-xs font-medium text-[var(--text-primary)] outline-none"
              aria-label="Select branch"
            >
              {branches.map((b) => (
                <option key={b.id} value={b.id} className="bg-slate-900 text-white">
                  {b.name}
                </option>
              ))}
            </select>
          </div>

          {/* Live XP Pill */}
          <Link
            href="/arena"
            className="hidden items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-black/20 px-2.5 py-1.5 sm:flex"
          >
            <img
              src={currentUser.avatar}
              alt={currentUser.displayName}
              className="h-5 w-5 rounded-full object-cover"
            />
            <span className="text-xs font-bold text-[var(--accent-gold)]">
              {currentUser.xp.toLocaleString()} XP
            </span>
          </Link>

          {/* Live Theme & Gradient Studio trigger */}
          <button
            onClick={() => setThemeDrawerOpen(true)}
            className="flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-white/5 px-3 py-1.5 text-xs font-semibold transition hover:bg-white/10"
            title="Open Live Color & Gradient Studio"
          >
            <Palette className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
            <span className="hidden sm:inline">Colors</span>
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <div className="flex items-center gap-1 overflow-x-auto border-t border-[var(--border-subtle)] px-4 py-2 md:hidden">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold ${
                active ? "arena-cta" : "text-[var(--text-secondary)]"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {item.label}
            </Link>
          );
        })}
      </div>
    </header>
  );
}
