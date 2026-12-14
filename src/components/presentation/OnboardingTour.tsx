import React, { useEffect, useState } from 'react';
import { Maximize2, ChevronLeft, ChevronRight, X } from 'lucide-react';

const TOUR_STORAGE_KEY = 'riseup.tour.v1';

interface TourStep {
  id: string;
  title: string;
  body: string;
  targetId?: string;
  shortcut?: string;
}

const TOUR_STEPS: TourStep[] = [
  {
    id: 'welcome',
    title: 'Welcome to T Sports Flow Deck',
    body: 'This interactive presentation is built for fullscreen walkthroughs. Enter fullscreen to begin, or take 30 seconds to learn navigation.',
  },
  {
    id: 'controller',
    title: 'Your navigation pill',
    body: 'Everything you need lives in the top-right pill. Hover or pin it any time to reveal Share, Themes, Camera, Sound, and Presenter tools.',
    targetId: 'controller-pill',
  },
  {
    id: 'prev-next',
    title: 'Move between slides',
    body: 'Click Previous/Next, use Arrow keys, or press Space to advance through all 14 slides.',
    targetId: 'controller-next',
    shortcut: '← → Space',
  },
  {
    id: 'counter',
    title: 'Jump to any slide',
    body: 'Click the slide counter and enter any slide number, or type digits 2–9 followed by Enter.',
    targetId: 'controller-counter',
    shortcut: '2–9, Enter',
  },
  {
    id: 'fullscreen',
    title: 'Go fullscreen',
    body: 'Best presented edge-to-edge on stage or 55" TV displays. Press F any time to toggle fullscreen.',
    targetId: 'controller-fullscreen',
    shortcut: 'F',
  },
  {
    id: 'sound',
    title: 'Sound on, off, or in between',
    body: 'Open the speaker panel to mute, drag the volume slider, pick 0/30/50/80/100% presets, or test audio cues.',
    targetId: 'controller-sound',
    shortcut: 'M',
  },
  {
    id: 'overview-grid',
    title: 'See all slides at once',
    body: 'Press G (or open Overview from the menu) to browse, filter, and jump to any slide cleanly.',
    shortcut: 'G',
  },
  {
    id: 'slide-jumper',
    title: 'Quick slide jumper',
    body: 'Press J to open the centered top jumper and search slides by name or number.',
    shortcut: 'J',
  },
  {
    id: 'theme',
    title: 'Switch the theme',
    body: 'Press T to open the theme palette and switch across 10 curated dark and light presets or import custom JSON.',
    shortcut: 'T',
  },
  {
    id: 'bottom-dots',
    title: 'Visual slide map',
    body: 'Click any track dot along the bottom bar to jump between Frontend (FE) and Backend (BE) modules.',
    targetId: 'bottom-dots',
  },
  {
    id: 'shortcuts',
    title: 'Full shortcut map',
    body: 'Press / any time to open the complete deck and webcam keyboard reference.',
    shortcut: '/',
  },
  {
    id: 'finish',
    title: "You're all set",
    body: 'Replay this tour any time from Presenter Menu → Take the tour, or press / for shortcuts.',
  },
];

function readTourCompleted(): boolean {
  try {
    const raw = localStorage.getItem(TOUR_STORAGE_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw) as { version?: number; completed?: boolean };
    return parsed?.version === 1 && parsed?.completed === true;
  } catch {
    return false;
  }
}

function saveTourCompleted(): void {
  try {
    localStorage.setItem(
      TOUR_STORAGE_KEY,
      JSON.stringify({
        version: 1,
        completed: true,
        completedAt: new Date().toISOString(),
        lastStepId: null,
      })
    );
  } catch {}
}

interface OnboardingTourProps {
  previewMode?: boolean;
  introVisible?: boolean;
  onExpandPill?: (expanded: boolean) => void;
  onModalChange?: (open: boolean) => void;
}

export const OnboardingTour: React.FC<OnboardingTourProps> = ({
  previewMode = false,
  introVisible = false,
  onExpandPill,
  onModalChange,
}) => {
  const [active, setActive] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);

  // Auto-start 800ms after mount unless suppressed (stored complete, phone viewport, preview)
  useEffect(() => {
    if (previewMode || introVisible || typeof window === 'undefined') return;
    const isPhone =
      window.innerWidth < 768 || (window.innerWidth <= 900 && window.innerHeight <= 500);
    if (isPhone || readTourCompleted()) return;

    const t = window.setTimeout(() => {
      setStepIdx(0);
      setActive(true);
    }, 800);
    return () => window.clearTimeout(t);
  }, [previewMode, introVisible]);

  // Listen for manual Replay / Take the tour event (bypasses stored completion & phone check)
  useEffect(() => {
    const onStart = () => {
      setStepIdx(0);
      setActive(true);
    };
    window.addEventListener('riseup:tour-start', onStart);
    return () => window.removeEventListener('riseup:tour-start', onStart);
  }, []);

  useEffect(() => {
    onModalChange?.(active);
    if (!active) {
      onExpandPill?.(false);
      return;
    }
    const step = TOUR_STEPS[stepIdx];
    const needsExpanded = ['prev-next', 'counter', 'fullscreen', 'sound'].includes(step.id);
    onExpandPill?.(needsExpanded);
  }, [active, stepIdx, onExpandPill, onModalChange]);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        saveTourCompleted();
        setActive(false);
      } else if (
        e.key === 'ArrowRight' ||
        e.key === 'ArrowDown' ||
        e.key === 'PageDown' ||
        e.key === ' ' ||
        e.key === 'Enter'
      ) {
        e.preventDefault();
        e.stopPropagation();
        if (stepIdx >= TOUR_STEPS.length - 1) {
          saveTourCompleted();
          setActive(false);
        } else {
          setStepIdx((i) => i + 1);
        }
      } else if (
        e.key === 'ArrowLeft' ||
        e.key === 'ArrowUp' ||
        e.key === 'PageUp' ||
        e.key === 'Backspace'
      ) {
        e.preventDefault();
        e.stopPropagation();
        setStepIdx((i) => Math.max(0, i - 1));
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [active, stepIdx]);

  if (!active) return null;

  const step = TOUR_STEPS[stepIdx];
  const isFirst = stepIdx === 0;
  const isLast = stepIdx === TOUR_STEPS.length - 1;

  const closeTour = () => {
    saveTourCompleted();
    setActive(false);
  };

  const handleEnterFullscreen = () => {
    document.documentElement.requestFullscreen?.().catch(() => {});
    saveTourCompleted();
    setActive(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Guided onboarding tour"
      className="fixed inset-x-0 bottom-16 z-[340] flex justify-center px-4 pointer-events-none"
    >
      <div className="pointer-events-auto w-full max-w-[420px] rounded-2xl border border-[var(--pres-accent)]/50 bg-[#141721]/95 backdrop-blur-xl p-5 shadow-2xl text-white">
        <div className="flex items-center justify-between gap-3 mb-2">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono font-bold text-[var(--pres-accent)]">
              {String(stepIdx + 1).padStart(2, '0')}/{TOUR_STEPS.length}
            </span>
            {step.shortcut && (
              <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-[10px] font-mono text-white/80">
                {step.shortcut}
              </kbd>
            )}
          </div>
          <button
            type="button"
            onClick={closeTour}
            className="inline-flex items-center gap-1 text-[11px] text-white/60 hover:text-white cursor-pointer"
          >
            Skip tour <X className="w-3.5 h-3.5" />
          </button>
        </div>

        <h3 className="font-heading text-base font-bold text-white">{step.title}</h3>
        <p className="mt-1.5 text-xs leading-relaxed text-white/75">{step.body}</p>

        {/* Progress Dots */}
        <div className="flex items-center gap-1 mt-4 mb-4">
          {TOUR_STEPS.map((t, i) => (
            <span
              key={t.id}
              className={`h-1.5 rounded-full transition-all ${
                i === stepIdx ? 'w-5 bg-[var(--pres-accent)]' : 'w-1.5 bg-white/20'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center justify-between gap-2">
          <div>
            {!isFirst && (
              <button
                type="button"
                onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-medium cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" /> Back
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            {isFirst && (
              <button
                type="button"
                onClick={handleEnterFullscreen}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/20 bg-white/5 hover:bg-white/15 text-xs font-semibold cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" /> Enter Full Screen
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                if (isLast) closeTour();
                else setStepIdx((i) => i + 1);
              }}
              className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-[var(--pres-accent)] text-black text-xs font-bold hover:brightness-110 cursor-pointer"
            >
              {isLast ? 'Finish' : 'Next'} {!isLast && <ChevronRight className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
