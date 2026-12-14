import React, { useEffect, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { FLOW_SLIDES } from '../../data/flowTree';

interface OverviewGridProps {
  titles: string[];
  current: number;
  onSelect: (index: number) => void;
  onClose: () => void;
}

export const OverviewGrid: React.FC<OverviewGridProps> = ({
  titles,
  current,
  onSelect,
  onClose,
}) => {
  const [query, setQuery] = useState('');
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => {
      searchRef.current?.focus();
    }, 30);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === '/' && document.activeElement !== searchRef.current) {
        e.preventDefault();
        searchRef.current?.focus();
        searchRef.current?.select();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        if (query && document.activeElement === searchRef.current) {
          setQuery('');
        } else {
          onClose();
        }
      }
    };

    window.addEventListener('keydown', onKey, true);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKey, true);
    };
  }, [onClose, query]);

  const trimmed = query.trim().toLowerCase();
  const filtered = FLOW_SLIDES.filter((node) => {
    if (!trimmed) return true;
    const text = `${node.index + 1} ${node.code} ${node.title} ${node.track} ${node.route || ''}`.toLowerCase();
    return text.includes(trimmed);
  });

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Slide overview"
      onClick={onClose}
      onWheel={(e) => e.stopPropagation()}
      onTouchMove={(e) => e.stopPropagation()}
      className="fixed inset-0 z-[110] bg-black/88 backdrop-blur-md flex flex-col p-6 md:p-10 min-h-0 overflow-hidden"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex flex-wrap items-center justify-between gap-4 mb-6 max-w-6xl w-full mx-auto shrink-0"
      >
        <div>
          <h2 className="text-2xl font-heading font-bold text-white">Slide Overview</h2>
          <p className="text-xs md:text-sm text-white/60">
            T Sports No Man Show V2 · {filtered.length}/{titles.length} shown
          </p>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="flex items-center gap-2 flex-1 sm:w-64 h-10 px-3 rounded-xl bg-white/10 border border-white/15">
            <Search className="w-4 h-4 text-white/50 shrink-0" />
            <input
              ref={searchRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.stopPropagation()}
              placeholder="Search slides or routes ( / )"
              aria-label="Search overview slides"
              className="w-full bg-transparent text-xs text-white placeholder:text-white/45 outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="text-white/50 hover:text-white text-[11px] font-mono cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close slide overview"
            className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div
        onClick={(e) => e.stopPropagation()}
        style={{ touchAction: 'pan-y' }}
        className="flex-1 min-h-0 overflow-y-auto overscroll-contain max-w-6xl w-full mx-auto pr-1"
      >
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-12 text-center text-sm text-white/60">
            No slides match &quot;{query.trim()}&quot;.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 pb-6">
            {filtered.map((node) => {
              const isCurrent = node.index === current;
              return (
                <button
                  key={node.index}
                  type="button"
                  onKeyDown={(e) => e.stopPropagation()}
                  onClick={() => {
                    onSelect(node.index);
                    onClose();
                  }}
                  className={`text-left p-5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                    isCurrent
                      ? 'border-[var(--pres-accent)] bg-[var(--pres-bg-card)] shadow-[0_0_24px_var(--pres-accent-glow)]'
                      : 'border-white/10 bg-[var(--pres-bg-surface)] hover:border-white/30'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-bold text-[var(--pres-accent)]">
                        SLIDE {String(node.index + 1).padStart(2, '0')}
                      </span>
                      {isCurrent && (
                        <span className="px-2 py-0.5 rounded-md bg-[var(--pres-accent)] text-black text-[10px] font-bold uppercase">
                          Current
                        </span>
                      )}
                    </div>
                    <div className="text-sm font-semibold text-white leading-snug">
                      {node.title}
                    </div>
                  </div>
                  <div className="mt-3 pt-2 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-white/45">
                    <span>{node.code}</span>
                    <span>{node.route || node.track.toUpperCase()}</span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
