import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { ScaledSlide } from './components/presentation/ScaledSlide';
import { SlideNavigation } from './components/presentation/SlideNavigation';
import { OverviewGrid } from './components/presentation/OverviewGrid';
import { SmashIntroOverlay } from './components/presentation/SmashIntroOverlay';
import { MobileRotatePrompt } from './components/presentation/MobileRotatePrompt';
import { slideTransitionVariants } from './lib/presentationMotion';
import { isSoundEnabled, toggleSound, subscribeSound, playSlideTransitionSound } from './lib/presentationSound';
import { THEME_PRESETS, isBuilderEnabled, isPreviewMode } from './themes/presets';
import {
  Slide01Cover,
  Slide02ProblemVision,
  Slide03EntryGate,
  Slide04MemberFlow,
  Slide05RegisterFlow,
} from './slides/SlidesPart1';
import {
  Slide06WalkInFlow,
  Slide08PlayArena,
  Slide10ShowcaseClose,
} from './slides/SlidesPart2';
import { MindMapSlide } from './slides/MindMapSlide';
import {
  SlideFE06TV,
  SlideBE01Guardrails,
  SlideBE02IoTGate,
  SlideBE03XPEngine,
  SlideBE04Admin,
} from './slides/BackendSlides';
import { SLIDE_TITLES } from './data/flowTree';

export function App() {
  const builderEnabled = isBuilderEnabled(window.location.search);
  const previewMode = isPreviewMode(window.location.search);

  const [current, setCurrent] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    const s = Number(params.get('slide'));
    return !Number.isNaN(s) && s >= 1 && s <= SLIDE_TITLES.length ? s - 1 : 0;
  });
  const [direction, setDirection] = useState(1);
  const [showOverview, setShowOverview] = useState(false);
  const [soundOn, setSoundOn] = useState(() => isSoundEnabled());
  const [themeId, setThemeId] = useState(() => {
    const urlTheme = new URLSearchParams(window.location.search).get('theme');
    if (urlTheme && THEME_PRESETS.some((t) => t.id === urlTheme)) return urlTheme;
    const saved = localStorage.getItem('riseup.theme.v1');
    if (saved && THEME_PRESETS.some((t) => t.id === saved)) return saved;
    return 'bright-gold';
  });
  const [showIntro, setShowIntro] = useState(() => {
    if (previewMode) return false;
    const params = new URLSearchParams(window.location.search);
    const s = Number(params.get('slide'));
    // Skip intro when deep-linking directly to slide 2+
    return Number.isNaN(s) || s <= 1;
  });
  const [slide2Step, setSlide2Step] = useState(0);
  const [visited, setVisited] = useState<number[]>([current]);
  const [jumpBuffer, setJumpBuffer] = useState('');
  const [cameraActive, setCameraActive] = useState(false);
  const [shellModalOpen, setShellModalOpen] = useState(false);
  const [isMobilePortrait, setIsMobilePortrait] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 && window.innerHeight > window.innerWidth : false
  );

  useEffect(() => {
    return subscribeSound(({ muted, volume }) => {
      setSoundOn(!muted && volume > 0);
    });
  }, []);

  useEffect(() => {
    const checkOrientation = () => {
      setIsMobilePortrait(window.innerWidth < 768 && window.innerHeight > window.innerWidth);
    };
    window.addEventListener('resize', checkOrientation);
    window.addEventListener('orientationchange', checkOrientation);
    return () => {
      window.removeEventListener('resize', checkOrientation);
      window.removeEventListener('orientationchange', checkOrientation);
    };
  }, []);

  const activeTheme = THEME_PRESETS.find((t) => t.id === themeId) || THEME_PRESETS[0];

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', activeTheme.id);
    root.setAttribute('data-appearance', activeTheme.appearance);
    Object.entries(activeTheme.vars).forEach(([k, v]) => {
      root.style.setProperty(k, v);
    });
    localStorage.setItem('riseup.theme.v1', activeTheme.id);
  }, [activeTheme]);

  useEffect(() => {
    const url = new URL(window.location.href);
    url.searchParams.set('slide', String(current + 1));
    window.history.replaceState({}, '', url.toString());
  }, [current]);

  const goTo = useCallback(
    (index: number) => {
      if (index < 0 || index >= SLIDE_TITLES.length || index === current) return;
      setDirection(index > current ? 1 : -1);
      setCurrent(index);
      setVisited((v) => (v.includes(index) ? v : [...v, index]));
      playSlideTransitionSound();
    },
    [current]
  );

  const next = useCallback(() => {
    if (current === 1 && slide2Step < 3) {
      setSlide2Step((s) => s + 1);
      playSlideTransitionSound();
    } else {
      if (current === 0) setSlide2Step(0);
      goTo(current + 1);
    }
  }, [current, slide2Step, goTo]);

  const prev = useCallback(() => {
    if (current === 0 && !previewMode) {
      setShowIntro(true);
    } else if (current === 1 && slide2Step > 0) {
      setSlide2Step((s) => s - 1);
      playSlideTransitionSound();
    } else {
      if (current === 2) setSlide2Step(3);
      goTo(current - 1);
    }
  }, [current, slide2Step, previewMode, goTo]);

  useEffect(() => {
    if (!jumpBuffer) return;
    const t = window.setTimeout(() => setJumpBuffer(''), 2000);
    return () => window.clearTimeout(t);
  }, [jumpBuffer]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (showIntro || shellModalOpen) return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target?.isContentEditable) return;
      if ((tag === 'BUTTON' || tag === 'A') && (e.key === 'Enter' || e.key === ' ')) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      if (showOverview) {
        if (e.key === 'Escape' || e.key.toLowerCase() === 'g') {
          e.preventDefault();
          setShowOverview(false);
        }
        return;
      }

      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ' || e.key === 'PageDown') {
        e.preventDefault();
        setJumpBuffer('');
        next();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        setJumpBuffer('');
        prev();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (jumpBuffer) {
          const num = parseInt(jumpBuffer, 10);
          setJumpBuffer('');
          if (!Number.isNaN(num)) {
            goTo(Math.max(0, Math.min(SLIDE_TITLES.length - 1, num - 1)));
          }
        } else {
          next();
        }
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        if (jumpBuffer) {
          setJumpBuffer((b) => b.slice(0, -1));
        } else {
          prev();
        }
      } else if (e.key === 'Home') {
        setJumpBuffer('');
        goTo(0);
      } else if (e.key === 'End') {
        setJumpBuffer('');
        goTo(SLIDE_TITLES.length - 1);
      } else if (
        (jumpBuffer && e.key >= '0' && e.key <= '9') ||
        (!jumpBuffer && e.key >= (cameraActive ? '2' : '1') && e.key <= '9')
      ) {
        setJumpBuffer((b) => (b + e.key).slice(0, 4));
      } else if (e.key.toLowerCase() === 'g' && !previewMode) {
        setShowOverview((v) => !v);
      } else if (e.key.toLowerCase() === 'm' && !cameraActive) {
        setSoundOn(toggleSound());
      } else if (e.key === 'Escape') {
        setJumpBuffer('');
        setShowOverview(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [next, prev, goTo, previewMode, jumpBuffer, showIntro, showOverview, cameraActive, shellModalOpen]);

  // 50px touch swipe navigation for mobile
  useEffect(() => {
    let startX = 0;
    const onTouchStart = (e: TouchEvent) => {
      startX = e.touches[0].clientX;
    };
    const onTouchEnd = (e: TouchEvent) => {
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) >= 50) {
        if (dx < 0) next();
        else prev();
      }
    };
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [next, prev]);

  // Debounced mouse wheel slide navigation (ignoring scrollable phone mockups & 3D canvas)
  useEffect(() => {
    let lastWheel = 0;
    const onWheel = (e: WheelEvent) => {
      if (showIntro || showOverview || shellModalOpen) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-scrollable-frame="true"], canvas')) return;
      const now = Date.now();
      if (now - lastWheel < 550) return;
      if (Math.abs(e.deltaY) >= 40) {
        lastWheel = now;
        if (e.deltaY > 0) next();
        else prev();
      }
    };
    window.addEventListener('wheel', onWheel, { passive: true });
    return () => window.removeEventListener('wheel', onWheel);
  }, [next, prev, showIntro, showOverview, shellModalOpen]);

  const renderSlide = () => {
    switch (current) {
      case 0:
        return <Slide01Cover onStart={next} />;
      case 1:
        return <Slide02ProblemVision subStep={slide2Step} />;
      case 2:
        return <MindMapSlide onSelectSlide={goTo} visited={visited} />;
      case 3:
        return <Slide03EntryGate />;
      case 4:
        return <Slide04MemberFlow />;
      case 5:
        return <Slide05RegisterFlow />;
      case 6:
        return <Slide06WalkInFlow />;
      case 7:
        return <Slide08PlayArena />;
      case 8:
        return <SlideFE06TV />;
      case 9:
        return <SlideBE01Guardrails />;
      case 10:
        return <SlideBE02IoTGate />;
      case 11:
        return <SlideBE03XPEngine />;
      case 12:
        return <SlideBE04Admin />;
      case 13:
        return <Slide10ShowcaseClose onRestart={() => goTo(0)} />;
      default:
        return null;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      {!previewMode && <MobileRotatePrompt isPortrait={isMobilePortrait} />}
      {showIntro && !previewMode && <SmashIntroOverlay onComplete={() => setShowIntro(false)} />}
      <ScaledSlide>
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={current}
            custom={direction}
            variants={slideTransitionVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="w-full h-full"
          >
            {renderSlide()}
          </motion.div>
        </AnimatePresence>
      </ScaledSlide>

      {!previewMode && (
        <SlideNavigation
          current={current}
          total={SLIDE_TITLES.length}
          titles={SLIDE_TITLES}
          visited={visited}
          builderEnabled={builderEnabled}
          onPrev={prev}
          onNext={next}
          onGoTo={goTo}
          onToggleOverview={() => setShowOverview((v) => !v)}
          onReplayIntro={() => {
            goTo(0);
            setShowIntro(true);
          }}
          soundEnabled={soundOn}
          onToggleSound={() => setSoundOn(toggleSound())}
          activeTheme={activeTheme}
          themes={THEME_PRESETS}
          onSelectTheme={(id) => setThemeId(id)}
          onCameraActiveChange={setCameraActive}
          onModalOpenChange={setShellModalOpen}
          hasJumpBuffer={Boolean(jumpBuffer)}
        />
      )}

      {jumpBuffer && !previewMode && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-[120] px-4 py-1.5 rounded-full bg-[#141721]/95 border border-[var(--pres-accent)]/50 text-xs font-mono text-white shadow-xl">
          Jump to slide: <span className="text-[var(--pres-accent)] font-bold">{jumpBuffer}</span> (Enter)
        </div>
      )}

      {showOverview && !previewMode && (
        <OverviewGrid
          titles={SLIDE_TITLES}
          current={current}
          onSelect={goTo}
          onClose={() => setShowOverview(false)}
        />
      )}
    </MotionConfig>
  );
}

export default App;
