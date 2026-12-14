import React from 'react';
import { ExternalLink } from 'lucide-react';

export const LIVE_APP_BASE_URL = 'https://tsport-nomanshow-v2.vercel.app';

interface LiveRouteLinkProps {
  route: string;
  label?: string;
}

export const LiveRouteLink: React.FC<LiveRouteLinkProps> = ({ route, label }) => {
  const href = `${LIVE_APP_BASE_URL}${route}`;
  const displayLabel = label || `Open ${route}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open live ${displayLabel} in new tab`}
      onPointerDown={(e) => e.stopPropagation()}
      onClick={(e) => e.stopPropagation()}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.stopPropagation();
        }
      }}
      className="group/live shrink-0 whitespace-nowrap inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[var(--pres-accent)]/60 bg-[var(--pres-accent)]/15 text-[var(--pres-accent)] hover:bg-[var(--pres-accent)] hover:!text-black hover:border-[var(--pres-accent)] hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d0e12] focus-visible:bg-[var(--pres-accent)] focus-visible:!text-black text-xs font-mono font-semibold shadow-sm hover:shadow-[0_6px_18px_var(--pres-accent-glow)] transition-all duration-200 cursor-pointer"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 group-hover/live:bg-emerald-700 group-focus-visible/live:bg-emerald-700 shrink-0" />
      <span>{displayLabel}</span>
      <ExternalLink className="w-3.5 h-3.5 transition-transform duration-200 group-hover/live:translate-x-0.5 group-hover/live:-translate-y-0.5" />
    </a>
  );
};
