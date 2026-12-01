"use client";

import React from "react";
import Link from "next/link";
import { Bell, CheckCheck, ShieldAlert, Sparkles, Swords, Trophy, X } from "lucide-react";
import { useArena } from "@/lib/arena-context";

export function NotificationsDrawer() {
  const {
    notifications,
    inboxOpen,
    setInboxOpen,
    markNotificationRead,
    markAllNotificationsRead,
  } = useArena();

  if (!inboxOpen) return null;

  const iconFor = (kind: string) => {
    switch (kind) {
      case "challenge":
        return <Swords className="h-4 w-4 text-[hsl(var(--status-crimson))]" />;
      case "bid":
        return <Trophy className="h-4 w-4 text-[hsl(var(--status-gold))]" />;
      case "fine":
        return <ShieldAlert className="h-4 w-4 text-red-400" />;
      default:
        return <Sparkles className="h-4 w-4 text-[hsl(var(--primary-bright))]" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm">
      <div className="h-full w-full max-w-md overflow-y-auto border-l border-[hsl(var(--border))] bg-[hsl(var(--surface-section))] p-6 text-[hsl(var(--foreground))]">
        <div className="flex items-center justify-between border-b border-[hsl(var(--border))] pb-4">
          <div className="flex items-center gap-2.5">
            <div className="btn-brand flex h-9 w-9 items-center justify-center rounded-xl">
              <Bell className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-heading text-lg font-bold">Notifications & Inbox</h2>
              <p className="text-xs text-[hsl(var(--muted-foreground))]">
                Challenges, champion bids, offers & fine alerts
              </p>
            </div>
          </div>
          <button
            onClick={() => setInboxOpen(false)}
            className="rounded-lg p-2 text-[hsl(var(--muted-foreground))] hover:bg-white/10"
            aria-label="Close notifications"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 flex justify-end">
          <button
            onClick={markAllNotificationsRead}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[hsl(var(--primary-bright))] hover:underline"
          >
            <CheckCheck className="h-3.5 w-3.5" /> Mark all read
          </button>
        </div>

        <div className="mt-3 space-y-3">
          {notifications.map((n) => (
            <Link
              key={n.id}
              href={n.href}
              onClick={() => {
                markNotificationRead(n.id);
                setInboxOpen(false);
              }}
              className={`atto-card block rounded-xl p-4 ${
                !n.read ? "border-[hsl(var(--primary-bright))]/40" : "opacity-80"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <div className="mt-0.5 rounded-lg bg-white/5 p-2">
                    {iconFor(n.kind)}
                  </div>
                  <div>
                    <div className="atto-card-title text-sm font-semibold">
                      {n.title}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[hsl(var(--muted-foreground))]">
                      {n.body}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 text-[11px] text-[hsl(var(--muted-foreground))]">
                  {n.timestamp}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
