import React, { useState, useRef, useEffect } from 'react';
import { GitBranch, ChevronDown, ChevronRight, Check, Search, X } from 'lucide-react';
import { FLOW_SLIDES, FE_SLIDES, BE_SLIDES } from '../../data/flowTree';

interface CornerTreeMapProps {
  current: number;
  visited: number[];
  onGoTo: (index: number) => void;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export const CornerTreeMap: React.FC<CornerTreeMapProps> = ({
  current,
  visited,
  onGoTo,
  open,
  onOpenChange,
}) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const [query, setQuery] = useState('');
  const treeRef = useRef<HTMLDivElement>(null);

  const isOpen = open !== undefined ? open : internalOpen;
  const setOpenState = (next: boolean | ((prev: boolean) => boolean)) => {
    const resolved = typeof next === 'function' ? next(isOpen) : next;
    if (onOpenChange) onOpenChange(resolved);
    else setInternalOpen(resolved);
  };

  const activeNode = FLOW_SLIDES[current];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setOpenState(false);
      } else if (e.key === '1' && (e.ctrlKey || e.metaKey) && !e.altKey) {
        e.preventDefault();
        setOpenState((c) => !c);
      }
    };
    const onToggleOutline = () => setOpenState((c) => !c);
    const onOutside = (e: MouseEvent) => {
      if (isOpen && treeRef.current && !treeRef.current.contains(e.target as Node)) {
        setOpenState(false);
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('riseup:toggle-outline', onToggleOutline);
    document.addEventListener('mousedown', onOutside);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('riseup:toggle-outline', onToggleOutline);
      document.removeEventListener('mousedown', onOutside);
    };
  }, [isOpen]);

  const trimmed = query.trim().toLowerCase();
  const filteredSlides = FLOW_SLIDES.filter((s) => {
    if (!trimmed) return true;
    const oneBased = String(s.index + 1);
    const padded = oneBased.padStart(2, '0');
    const haystack = `${oneBased} ${padded} ${s.code} ${s.shortLabel} ${s.title}`.toLowerCase();
    return haystack.includes(trimmed);
  });

  const renderNodeButton = (idx: number, code: string, label: string, accentClass: string) => {
    const isActive = current === idx;
    const isVisited = visited.includes(idx);
    return (
      <button
        key={idx}
        type="button"
        onClick={() => onGoTo(idx)}
        className={`w-full flex items-center justify-between gap-2 px-2 py-1 rounded-lg text-[11px] transition cursor-pointer ${
          isActive
            ? 'bg-[var(--pres-accent)]/20 text-[var(--pres-accent)] font-semibold border border-[var(--pres-accent)]/40'
            : isVisited
            ? 'text-white/85 hover:bg-white/10'
            : 'text-white/50 hover:bg-white/5 hover:text-white/80'
        }`}
      >
        <span className="flex items-center gap-1.5 truncate">
          <span
            className={`w-1.5 h-1.5 rounded-full shrink-0 ${
              isActive ? accentClass : isVisited ? 'bg-white' : 'bg-white/25'
            }`}
          />
          <span className="font-mono text-[10px] opacity-70">{code}</span>
          <span className="truncate">{label}</span>
        </span>
        {isVisited && !isActive && <Check className="w-3 h-3 text-white/50 shrink-0" />}
      </button>
    );
  };

  return (
    <div
      ref={treeRef}
      className="fixed top-16 left-4 md:top-[74px] md:left-[calc(var(--pres-stage-left,0px)+80px*var(--pres-stage-scale,1))] z-40 w-[235px] md:w-[270px] rounded-2xl border border-white/12 bg-[#141721]/95 backdrop-blur-md shadow-2xl overflow-hidden"
    >
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => setOpenState((c) => !c)}
          aria-label={isOpen ? 'Close slide outline' : 'Open slide outline'}
          className="flex-1 flex items-center justify-between px-3 py-2 text-left hover:bg-white/5 transition cursor-pointer min-w-0"
        >
          <div className="flex items-center gap-2 min-w-0">
            <GitBranch className="w-3.5 h-3.5 text-[var(--pres-accent)] shrink-0" />
            <span className="text-[11px] font-heading font-bold uppercase tracking-wider text-white truncate">
              {isOpen ? `SLIDES (${FLOW_SLIDES.length})` : `${activeNode?.code || 'FLOW'} • Tree`}
            </span>
          </div>
          {isOpen ? (
            <ChevronDown className="w-3.5 h-3.5 text-white/60 shrink-0" />
          ) : (
            <ChevronRight className="w-3.5 h-3.5 text-white/60 shrink-0" />
          )}
        </button>
        {isOpen && (
          <button
            type="button"
            onClick={() => setOpenState(false)}
            aria-label="Close slide outline"
            className="p-2 text-white/60 hover:text-white hover:bg-white/10 transition cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {isOpen && (
        <div className="border-t border-white/10">
          {/* Spec §03 Search Filter */}
          <div className="p-2 border-b border-white/10">
            <div className="flex items-center gap-2 h-9 px-2.5 rounded-lg bg-white/5 border border-white/10">
              <Search className="w-3.5 h-3.5 text-white/45 shrink-0" />
              <input
                type="text"
                placeholder="Search slides…"
                aria-label="Search slides"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  e.stopPropagation();
                  if (e.key === 'Escape') {
                    e.preventDefault();
                    if (query) setQuery('');
                    else setOpenState(false);
                  } else if (e.key === 'Enter' && filteredSlides.length > 0) {
                    e.preventDefault();
                    onGoTo(filteredSlides[0].index);
                  }
                }}
                className="w-full bg-transparent text-xs text-white placeholder:text-white/40 outline-none"
              />
            </div>
          </div>

          <div className="px-2.5 py-2 space-y-2 max-h-[52vh] overflow-y-auto overscroll-contain [&::-webkit-scrollbar]:hidden">
            {trimmed ? (
              filteredSlides.length === 0 ? (
                <div className="py-5 text-center text-xs text-white/50">No matching slides</div>
              ) : (
                <div className="space-y-0.5">
                  {filteredSlides.map((s) =>
                    renderNodeButton(
                      s.index,
                      String(s.index + 1).padStart(2, '0'),
                      s.shortLabel,
                      s.track === 'fe' ? 'bg-sky-400' : 'bg-[var(--pres-accent)]'
                    )
                  )}
                </div>
              )
            ) : (
              <>
                <div className="space-y-0.5">
                  {renderNodeButton(0, '01', 'Cover', 'bg-[var(--pres-accent)]')}
                  {renderNodeButton(1, '02', 'Mindset', 'bg-[var(--pres-accent)]')}
                  {renderNodeButton(2, '03', 'Mind Map Hub', 'bg-[var(--pres-accent)]')}
                </div>

                <div className="pl-2 border-l border-sky-400/40 space-y-0.5">
                  <div className="px-1.5 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider text-sky-400">
                    Frontend (FE)
                  </div>
                  {FE_SLIDES.map((s) =>
                    renderNodeButton(s.index, s.code.replace('FE ', ''), s.shortLabel, 'bg-sky-400')
                  )}
                </div>

                <div className="pl-2 border-l border-[var(--pres-accent)]/40 space-y-0.5">
                  <div className="px-1.5 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--pres-accent)]">
                    Backend (BE)
                  </div>
                  {BE_SLIDES.map((s) =>
                    renderNodeButton(
                      s.index,
                      s.code.replace('BE ', ''),
                      s.shortLabel,
                      'bg-[var(--pres-accent)]'
                    )
                  )}
                </div>

                <div className="pt-0.5">
                  {renderNodeButton(13, 'END', 'Contact', 'bg-[var(--pres-accent)]')}
                </div>
              </>
            )}
          </div>

          <div className="px-3 py-1.5 border-t border-white/10 text-[10px] font-mono uppercase tracking-wider text-white/45 flex items-center justify-between">
            <span>
              {trimmed
                ? `${filteredSlides.length} of ${FLOW_SLIDES.length} match`
                : `${FLOW_SLIDES.length} SLIDES · CTRL+1 TO TOGGLE`}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
