import React from 'react';
import { X } from 'lucide-react';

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
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Slide overview"
      onClick={onClose}
      className="fixed inset-0 z-[110] bg-black/85 backdrop-blur-md flex flex-col p-10 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex items-center justify-between mb-8 max-w-6xl w-full mx-auto"
      >
        <div>
          <h2 className="text-2xl font-heading font-bold text-white">Slide Overview</h2>
          <p className="text-sm text-white/60">T Sport Norman Show V2 — Flow Presentation</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close slide overview"
          className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
      <div
        onClick={(e) => e.stopPropagation()}
        className="grid grid-cols-2 md:grid-cols-5 gap-5 max-w-6xl w-full mx-auto"
      >
        {titles.map((title, idx) => (
          <button
            key={idx}
            onClick={() => {
              onSelect(idx);
              onClose();
            }}
            className={`text-left p-5 rounded-xl border transition-all cursor-pointer ${
              idx === current
                ? 'border-[var(--pres-accent)] bg-[var(--pres-bg-card)] shadow-[0_0_24px_var(--pres-accent-glow)]'
                : 'border-white/10 bg-[var(--pres-bg-surface)] hover:border-white/30'
            }`}
          >
            <div className="text-xs font-bold text-[var(--pres-accent)] mb-2">
              SLIDE {String(idx + 1).padStart(2, '0')}
            </div>
            <div className="text-sm font-semibold text-white">{title}</div>
          </button>
        ))}
      </div>
    </div>
  );
};
