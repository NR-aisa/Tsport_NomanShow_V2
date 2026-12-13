import React, { useState, useRef, useEffect } from 'react';
import { GitBranch, ChevronDown, ChevronRight, Check } from 'lucide-react';
import { FLOW_SLIDES, FE_SLIDES, BE_SLIDES } from '../../data/flowTree';

interface CornerTreeMapProps {
  current: number;
  visited: number[];
  onGoTo: (index: number) => void;
}

export const CornerTreeMap: React.FC<CornerTreeMapProps> = ({
  current,
  visited,
  onGoTo,
}) => {
  const [collapsed, setCollapsed] = useState(true);
  const treeRef = useRef<HTMLDivElement>(null);
  const activeNode = FLOW_SLIDES[current];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCollapsed(true);
      } else if (e.key === '1' && (e.ctrlKey || e.metaKey) && !e.altKey) {
        e.preventDefault();
        setCollapsed((c) => !c);
      }
    };
    const onToggleOutline = () => setCollapsed((c) => !c);
    const onOutside = (e: MouseEvent) => {
      if (treeRef.current && !treeRef.current.contains(e.target as Node)) {
        setCollapsed(true);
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
  }, []);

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
            ? `bg-white/15 text-white font-semibold border border-white/25`
            : isVisited
            ? 'text-white/85 hover:bg-white/10'
            : 'text-white/45 hover:bg-white/5 hover:text-white/75'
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
    <div ref={treeRef} className="fixed top-16 left-4 md:top-20 md:left-16 z-40 w-[205px] md:w-[235px] rounded-2xl border border-white/12 bg-[#141721]/92 backdrop-blur-md shadow-2xl overflow-hidden">
      <button
        type="button"
        onClick={() => setCollapsed((c) => !c)}
        className="w-full flex items-center justify-between px-3 py-2 text-left hover:bg-white/5 transition cursor-pointer"
      >
        <div className="flex items-center gap-2 min-w-0">
          <GitBranch className="w-3.5 h-3.5 text-[var(--pres-accent)] shrink-0" />
          <span className="text-[11px] font-heading font-bold uppercase tracking-wider text-white truncate">
            {activeNode?.code || 'FLOW'} • Tree
          </span>
        </div>
        {collapsed ? (
          <ChevronRight className="w-3.5 h-3.5 text-white/60 shrink-0" />
        ) : (
          <ChevronDown className="w-3.5 h-3.5 text-white/60 shrink-0" />
        )}
      </button>

      {!collapsed && (
        <div className="px-2.5 pb-2.5 pt-1 border-t border-white/10 space-y-2 max-h-[60vh] overflow-y-auto [&::-webkit-scrollbar]:hidden">
          {/* Root / Intro */}
          <div className="space-y-0.5">
            {renderNodeButton(0, '01', 'Cover', 'bg-[var(--pres-accent)]')}
            {renderNodeButton(1, '02', 'Mindset', 'bg-[var(--pres-accent)]')}
            {renderNodeButton(2, '03', 'Mind Map Hub', 'bg-[var(--pres-accent)]')}
          </div>

          {/* Frontend Branch */}
          <div className="pl-2 border-l border-sky-400/40 space-y-0.5">
            <div className="px-1.5 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider text-sky-400">
              Frontend (FE)
            </div>
            {FE_SLIDES.map((s) =>
              renderNodeButton(s.index, s.code.replace('FE ', ''), s.shortLabel, 'bg-sky-400')
            )}
          </div>

          {/* Backend Branch */}
          <div className="pl-2 border-l border-[var(--pres-accent)]/40 space-y-0.5">
            <div className="px-1.5 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--pres-accent)]">
              Backend (BE)
            </div>
            {BE_SLIDES.map((s) =>
              renderNodeButton(s.index, s.code.replace('BE ', ''), s.shortLabel, 'bg-[var(--pres-accent)]')
            )}
          </div>

          {/* Close */}
          <div className="pt-0.5">
            {renderNodeButton(13, 'END', 'Contact', 'bg-[var(--pres-accent)]')}
          </div>
        </div>
      )}
    </div>
  );
};
