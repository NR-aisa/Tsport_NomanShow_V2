import React from 'react';
import { ExternalLink } from 'lucide-react';

export const LIVE_APP_BASE_URL = 'https://tsport-nomanshow-v2.vercel.app';

interface LiveRouteLinkProps {
  route: string;
  label?: string;
}

export const LiveRouteLink: React.FC<LiveRouteLinkProps> = ({ route, label }) => {
  const href = `${LIVE_APP_BASE_URL}${route}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => e.stopPropagation()}
      className="shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-white/12 bg-white/[0.04] text-white/75 hover:border-[var(--pres-accent)]/60 hover:bg-[var(--pres-accent)]/10 hover:text-[var(--pres-accent)] text-[11px] font-mono font-medium transition-colors"
    >
      <span>{label || `Open ${route}`}</span>
      <ExternalLink className="w-3.5 h-3.5" />
    </a>
  );
};
