"use client";

import React from "react";
import Link from "next/link";
import { useArena } from "@/lib/arena-context";

export function DualCtaPill({ compact = false }: { compact?: boolean }) {
  const { getEffectiveFees } = useArena();
  const fees = getEffectiveFees();

  return (
    <div className="dual-cta-pill shrink-0">
      <Link
        href="/plan?mode=walkin"
        className={`dual-cta-left ${compact ? "!py-2 !pr-4 !pl-3 !text-xs" : ""}`}
      >
        Walk-In RM {fees.walkInFee.toFixed(0)}
      </Link>
      <span className="dual-cta-or" aria-hidden="true">
        Or
      </span>
      <Link
        href="/entry"
        className={`dual-cta-right ${compact ? "!py-2 !pr-3 !pl-4 !text-xs" : ""}`}
      >
        Enter Arena
      </Link>
    </div>
  );
}
