"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Clock, MapPin, ShieldCheck } from "lucide-react";
import { useArena } from "@/lib/arena-context";

export function SiteFooter() {
  const pathname = usePathname();
  const { activeBranch } = useArena();

  if (pathname === "/tv") return null;

  return (
    <footer className="border-t border-[hsl(var(--hairline))] bg-[hsl(var(--background-deepest))] py-16 text-[hsl(var(--foreground))]">
      <div className="arefin-container">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <img
                src="/assets/images/company_logo.png"
                alt="T Sports Logo"
                width={36}
                height={36}
                className="h-9 w-9 rounded-lg object-cover"
              />
              <span className="font-heading text-base font-bold">
                T SPORTS <span className="text-[hsl(var(--primary-bright))]">V2</span>
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">
              Your game. Your table. No staff needed. Malaysia&apos;s autonomous
              24/7 table-sports arena powered by DuitNow QR, 500 Lux smart lighting,
              and live 55&quot; TV broadcasts.
            </p>
          </div>

          <div>
            <h3 className="font-heading text-sm font-bold tracking-wider uppercase">
              Player Flows
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[hsl(var(--muted-foreground))]">
              <li><Link href="/entry" className="hover:text-[hsl(var(--primary-bright))]">Entry Gate &amp; Check-In</Link></li>
              <li><Link href="/plan" className="hover:text-[hsl(var(--primary-bright))]">Membership &amp; Walk-In Passes</Link></li>
              <li><Link href="/tables" className="hover:text-[hsl(var(--primary-bright))]">10-Table Arena Radar</Link></li>
              <li><Link href="/challenges" className="hover:text-[hsl(var(--primary-bright))]">1v1 XP Challenges</Link></li>
              <li><Link href="/leaderboard" className="hover:text-[hsl(var(--primary-bright))]">League Leaderboard</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-bold tracking-wider uppercase">
              Arena Systems
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[hsl(var(--muted-foreground))]">
              <li><Link href="/dashboard" className="hover:text-[hsl(var(--primary-bright))]">Player Home Dashboard</Link></li>
              <li><Link href="/seek" className="hover:text-[hsl(var(--primary-bright))]">Seek Opponent Radar</Link></li>
              <li><Link href="/bidding" className="hover:text-[hsl(var(--primary-bright))]">Champion Bidding</Link></li>
              <li><Link href="/xp-store" className="hover:text-[hsl(var(--primary-bright))]">XP Store &amp; Social Loans</Link></li>
              <li><Link href="/tv" className="hover:text-[hsl(var(--primary-bright))]">55&quot; Stadium TV Display</Link></li>
              <li><Link href="/admin" className="hover:text-[hsl(var(--primary-bright))]">Multi-Tenant Admin Console</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-bold tracking-wider uppercase">
              Flagship &amp; Compliance
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[hsl(var(--muted-foreground))]">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[hsl(var(--primary-bright))]" />
                <span>{activeBranch.address}</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-[hsl(var(--primary-bright))]" />
                <span>Open 24 Hours / 7 Days</span>
              </li>
              <li className="flex items-start gap-2">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[hsl(var(--primary-bright))]" />
                <span>PDPA 2010 Malaysia Compliant · RM 200 Contractual Overstay Enforcement</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[hsl(var(--hairline))] pt-8 text-xs text-[hsl(var(--muted-foreground))] sm:flex-row">
          <p>© {new Date().getFullYear()} T Sports Sdn. Bhd. (JOMNITTAKU — No Man Show). All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/register" className="hover:text-[hsl(var(--primary-bright))]">PDPA Privacy Notice</Link>
            <Link href="/profile" className="hover:text-[hsl(var(--primary-bright))]">Leaderboard Privacy Opt-Out</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
