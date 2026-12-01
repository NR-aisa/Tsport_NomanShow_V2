"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { DualCtaPill } from "@/components/DualCtaPill";
import { useArena } from "@/lib/arena-context";

export function GlobalCTABand() {
  const pathname = usePathname();
  const { activeBranch, getEffectiveFees } = useArena();
  const fees = getEffectiveFees();

  if (pathname === "/tv" || pathname === "/admin") return null;

  return (
    <section
      className="border-t border-[hsl(var(--hairline))] bg-[hsl(var(--surface-section))] py-16 md:py-20"
      aria-label="Start playing tonight"
    >
      <div className="arefin-container">
        <div className="atto-card flex flex-col items-start justify-between gap-8 rounded-2xl p-8 md:flex-row md:items-center md:p-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-[hsl(var(--primary-bright))] uppercase">
              24/7 Unmanned Access · {activeBranch.name}
            </p>
            <h2
              className="font-heading mt-3 font-bold tracking-tight"
              style={{ fontSize: "var(--fs-h2)", lineHeight: 1.18 }}
            >
              Step onto an ITTF court in under{" "}
              <span className="keyword-hover text-[hsl(var(--primary-bright))]">
                30 seconds
              </span>
              .
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[hsl(var(--muted-foreground))] md:text-base">
              Walk in anytime for RM {fees.walkInFee.toFixed(0)} or unlock 24/7
              unlimited entry from RM {fees.monthlyFee.toFixed(0)}/month + RM{" "}
              {fees.visitFee.toFixed(2)} per visit via DuitNow QR.
            </p>
          </div>
          <DualCtaPill />
        </div>
      </div>
    </section>
  );
}
