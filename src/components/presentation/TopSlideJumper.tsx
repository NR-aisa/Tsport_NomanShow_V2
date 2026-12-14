import React, { useEffect, useRef, useState } from 'react';
import { Search, X, CornerDownLeft } from 'lucide-react';
import { FLOW_SLIDES } from '../../data/flowTree';

interface TopSlideJumperProps {
  open: boolean;
  current: number;
  onSelect: (index: number) => void;
  onClose: () => void;
}

export const TopSlideJumper: React.FC<TopSlideJumperProps> = ({
  open,
  current,
  onSelect,
  onClose,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      const t = window.setTimeout(() => {
        inputRef.current?.focus();
        inputRef.current?.select();
      }, 20);
      return () => window.clearTimeout(t);
    }
  }, [open]);

  if (!open) return null;

  const trimmed = query.trim().toLowerCase();
  const matches = FLOW_SLIDES.filter((s) => {
    if (!trimmed) return true;
    const oneBased = String(s.index + 1);
    const padded = oneBased.padStart(2, '0');
    const haystack = `${oneBased} ${padded} ${s.code} ${s.title} ${s.shortLabel}`.toLowerCase();
    return haystack.includes(trimmed);
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numeric = parseInt(trimmed, 10);
    if (!Number.isNaN(numeric) && String(numeric) === trimmed) {
      const targetIdx = Math.max(0, Math.min(FLOW_SLIDES.length - 1, numeric - 1));
      onSelect(targetIdx);
      onClose();
      return;
    }
    if (matches.length > 0) {
      onSelect(matches[0].index);
      onClose();
    }
  };

  return (
    <div
      data-tour-id="slide-jumper"
      className="fixed top-4 left-1/2 -translate-x-1/2 z-[125] w-[min(92vw,420px)] rounded-2xl border border-white/15 bg-[#141721]/95 backdrop-blur-xl shadow-2xl overflow-hidden"
    >
      <form onSubmit={handleSubmit} className="flex items-center gap-2 px-3.5 py-2.5 border-b border-white/10">
        <Search className="w-4 h-4 text-[var(--pres-accent)] shrink-0" />
        <input
          ref={inputRef}
          type="text"
          aria-label="Quick slide jumper"
          placeholder="Jump to slide number or name…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            e.stopPropagation();
            if (e.key === 'Escape') {
              e.preventDefault();
              if (query) setQuery('');
              else onClose();
            }
          }}
          className="flex-1 bg-transparent text-xs text-white placeholder:text-white/45 outline-none"
        />
        <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-mono text-white/45">
          <CornerDownLeft className="w-3 h-3" /> Enter
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close top slide jumper"
          className="p-1 rounded-full text-white/60 hover:bg-white/10 hover:text-white cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </form>

      <div className="max-h-60 overflow-y-auto p-1.5 space-y-0.5 overscroll-contain">
        {matches.length === 0 ? (
          <div className="px-3 py-4 text-center text-xs text-white/50">
            No matching slides
          </div>
        ) : (
          matches.map((s) => {
            const active = s.index === current;
            return (
              <button
                key={s.index}
                type="button"
                onClick={() => {
                  onSelect(s.index);
                  onClose();
                }}
                className={`w-full flex items-center justify-between px-3 py-1.5 rounded-xl text-left text-xs transition cursor-pointer ${
                  active
                    ? 'bg-[var(--pres-accent)]/20 text-[var(--pres-accent)] font-semibold border border-[var(--pres-accent)]/40'
                    : 'text-white/80 hover:bg-white/10'
                }`}
              >
                <span className="flex items-center gap-2 truncate">
                  <span className="font-mono text-[11px] opacity-70 w-6">
                    {String(s.index + 1).padStart(2, '0')}
                  </span>
                  <span className="truncate">{s.title}</span>
                </span>
                <span className="font-mono text-[10px] text-white/45 shrink-0">{s.code}</span>
              </button>
            );
          })
        )}
      </div>
    </div>
  );
};
