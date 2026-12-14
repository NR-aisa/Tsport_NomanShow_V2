import React from 'react';
import { ExternalLink } from 'lucide-react';

export const LIVE_APP_BASE_URL = 'https://tsport-nomanshow-v2.vercel.app';

interface LiveRouteLinkProps {
  route: string;
  label?: string;
  variant?: 'card-bay' | 'header-link';
}

/**
 * Tactile divided route launcher used across slides and split cards.
 * Uses pure color/border/opacity transitions (no transform/scale on hover).
 */
export const LiveRouteLink: React.FC<LiveRouteLinkProps> = ({
  route,
  label,
  variant = 'header-link',
}) => {
  const href = `${LIVE_APP_BASE_URL}${route}`;
  const cleanRoute = route.split('?')[0];
  const displayLabel = label || cleanRoute;

  const stopEvents = (e: React.SyntheticEvent) => {
    e.stopPropagation();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.stopPropagation();
    }
  };

  if (variant === 'card-bay') {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open live ${displayLabel} in new tab`}
        onPointerDown={stopEvents}
        onClick={stopEvents}
        onKeyDown={handleKeyDown}
        className="group/bay self-stretch shrink-0 w-[164px] flex flex-col items-center justify-center gap-1 border-l border-white/10 bg-white/[0.03] px-4 text-white/80 hover:bg-[var(--pres-accent)] hover:text-black hover:border-[var(--pres-accent)] active:bg-[var(--pres-accent-dark)] active:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white focus-visible:bg-[var(--pres-accent)] focus-visible:text-black transition-colors duration-200 cursor-pointer select-none"
      >
        <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-widest text-white/45 group-hover/bay:text-black/75 group-focus-visible/bay:text-black/75 transition-colors duration-200">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 group-hover/bay:bg-black/80 group-focus-visible/bay:bg-black/80" />
          Open Live
        </span>
        <span className="inline-flex items-center gap-1.5 text-sm font-mono font-bold tracking-tight">
          <span>{displayLabel}</span>
          <ExternalLink className="w-3.5 h-3.5 opacity-80 group-hover/bay:opacity-100" />
        </span>
      </a>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open live ${displayLabel} in new tab`}
      onPointerDown={stopEvents}
      onClick={stopEvents}
      onKeyDown={handleKeyDown}
      className="group/hdr shrink-0 whitespace-nowrap inline-flex items-stretch overflow-hidden rounded-lg border border-white/15 bg-white/[0.04] text-xs font-mono font-semibold text-white/85 divide-x divide-white/15 hover:border-[var(--pres-accent)] hover:bg-[var(--pres-accent)] hover:text-black hover:divide-black/20 active:bg-[var(--pres-accent-dark)] active:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d0e12] focus-visible:bg-[var(--pres-accent)] focus-visible:text-black transition-colors duration-200 cursor-pointer"
    >
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white/60 group-hover/hdr:text-black/75 group-focus-visible/hdr:text-black/75 transition-colors duration-200">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 group-hover/hdr:bg-black/80 shrink-0" />
        Live
      </span>
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1">
        <span>{displayLabel}</span>
        <ExternalLink className="w-3 h-3 opacity-80 group-hover/hdr:opacity-100" />
      </span>
    </a>
  );
};
