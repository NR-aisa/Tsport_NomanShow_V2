import { useState, useEffect, useCallback, useRef, lazy, Suspense } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { ScaledSlide } from './components/presentation/ScaledSlide';
import { SlideNavigation } from './components/presentation/SlideNavigation';
import { TopSlideJumper } from './components/presentation/TopSlideJumper';
import { OnboardingTour } from './components/presentation/OnboardingTour';
import { PresenterView } from './components/presentation/PresenterView';
import { SmashIntroOverlay } from './components/presentation/SmashIntroOverlay';
import { MobileRotatePrompt } from './components/presentation/MobileRotatePrompt';
import {
  getSlideTransitionVariants,
  resolveSlideTransitionStyle,
  TRANSITION_PERSPECTIVE_PX,
  type TransitionStyle,
  type StepMotionStyle,
} from './lib/presentationMotion';
import {
  isSoundEnabled,
  toggleSound,
  subscribeSound,
  playSlideTransitionSound,
  playPrevSlideSound,
  setGlobalReducedMotion,
  isMotionReduced,
} from './lib/presentationSound';
import { startBackgroundPreload, preloadSlideWindow } from './lib/assetPreloader';
import {
  DECK_SYNC_CHANNEL,
  SYNC_PROTOCOL_VERSION,
  createSyncClientId,
  parseDeckSyncMessage,
} from './lib/syncProtocol';
import {
  THEME_PRESETS,
  isBuilderEnabled,
  isPreviewMode,
  type ThemePreset,
} from './themes/presets';
import { SLIDE_TITLES } from './data/flowTree';

const OverviewGrid = lazy(() =>
  import('./components/presentation/OverviewGrid').then((m) => ({ default: m.OverviewGrid }))
);
const MindMapSlide = lazy(() =>
  import('./slides/MindMapSlide').then((m) => ({ default: m.MindMapSlide }))
);
const Slide01Cover = lazy(() =>
  import('./slides/SlidesPart1').then((m) => ({ default: m.Slide01Cover }))
);
const Slide02ProblemVision = lazy(() =>
  import('./slides/SlidesPart1').then((m) => ({ default: m.Slide02ProblemVision }))
);
const Slide03EntryGate = lazy(() =>
  import('./slides/SlidesPart1').then((m) => ({ default: m.Slide03EntryGate }))
);
const Slide04MemberFlow = lazy(() =>
  import('./slides/SlidesPart1').then((m) => ({ default: m.Slide04MemberFlow }))
);
const Slide05RegisterFlow = lazy(() =>
  import('./slides/SlidesPart1').then((m) => ({ default: m.Slide05RegisterFlow }))
);
const Slide06WalkInFlow = lazy(() =>
  import('./slides/SlidesPart2').then((m) => ({ default: m.Slide06WalkInFlow }))
);
const Slide08PlayArena = lazy(() =>
  import('./slides/SlidesPart2').then((m) => ({ default: m.Slide08PlayArena }))
);
const Slide10ShowcaseClose = lazy(() =>
  import('./slides/SlidesPart2').then((m) => ({ default: m.Slide10ShowcaseClose }))
);
const SlideFE06TV = lazy(() =>
  import('./slides/BackendSlides').then((m) => ({ default: m.SlideFE06TV }))
);
const SlideBE01Guardrails = lazy(() =>
  import('./slides/BackendSlides').then((m) => ({ default: m.SlideBE01Guardrails }))
);
const SlideBE02IoTGate = lazy(() =>
  import('./slides/BackendSlides').then((m) => ({ default: m.SlideBE02IoTGate }))
);
const SlideBE03XPEngine = lazy(() =>
  import('./slides/BackendSlides').then((m) => ({ default: m.SlideBE03XPEngine }))
);
const SlideBE04Admin = lazy(() =>
  import('./slides/BackendSlides').then((m) => ({ default: m.SlideBE04Admin }))
);

function isExportEnabled(search: string): boolean {
  const params = new URLSearchParams(search);
  if (!params.has('export')) return false;
  const val = (params.get('export') || '').trim().toLowerCase();
  return !['0', 'false', 'no', 'off'].includes(val);
}

function readInitialSlideIndex(): number {
  const pathMatch = window.location.pathname.match(/^\/(\d+)\/?$/);
  if (pathMatch) {
    const num = parseInt(pathMatch[1], 10);
    if (!Number.isNaN(num) && num >= 1 && num <= SLIDE_TITLES.length) return num - 1;
  }
  const params = new URLSearchParams(window.location.search);
  const s = Number(params.get('slide'));
  return !Number.isNaN(s) && s >= 1 && s <= SLIDE_TITLES.length ? s - 1 : 0;
}

function loadCustomThemes(): ThemePreset[] {
  try {
    const raw = localStorage.getItem('riseup.themes.custom.v1');
    if (!raw) return [];
    const parsed = JSON.parse(raw) as ThemePreset[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function App() {
  if (typeof window !== 'undefined' && window.location.pathname === '/presenter') {
    return <PresenterView />;
  }
  return <DeckApp />;
}

function DeckApp() {
  const builderEnabled = isBuilderEnabled(window.location.search);
  const previewMode = isPreviewMode(window.location.search);
  const exportEnabled = isExportEnabled(window.location.search);

  const [current, setCurrent] = useState<number>(() => readInitialSlideIndex());
  const [direction, setDirection] = useState(1);
  const [showOverview, setShowOverview] = useState(false);
  const [topJumperOpen, setTopJumperOpen] = useState(false);
  const [outlineOpen, setOutlineOpen] = useState(false);
  const [tourModalOpen, setTourModalOpen] = useState(false);
  const [tourExpandedPill, setTourExpandedPill] = useState(false);
  const [soundOn, setSoundOn] = useState(() => isSoundEnabled());

  const [customThemes, setCustomThemes] = useState<ThemePreset[]>(() => loadCustomThemes());
  const allThemes = [...THEME_PRESETS, ...customThemes];

  const [themeId, setThemeId] = useState(() => {
    const urlTheme = new URLSearchParams(window.location.search).get('theme');
    if (urlTheme) return urlTheme;
    const saved = localStorage.getItem('riseup.theme.v1');
    return saved || 'bright-gold';
  });

  const [transitionStyle, setTransitionStyle] = useState<TransitionStyle>('authored');
  const [applyTransitionToAll, setApplyTransitionToAll] = useState(false);
  const [stepMotion, setStepMotion] = useState<StepMotionStyle>('default');
  const [reduceMotion, setReduceMotion] = useState<boolean>(() => isMotionReduced());

  const [showIntro, setShowIntro] = useState(() => {
    if (previewMode) return false;
    return readInitialSlideIndex() === 0;
  });
  const [slide2Step, setSlide2Step] = useState(0);
  const [visited, setVisited] = useState<number[]>([current]);
  const [jumpBuffer, setJumpBuffer] = useState('');
  const [cameraActive, setCameraActive] = useState(false);
  const [shellModalOpen, setShellModalOpen] = useState(false);
  const [isMobilePortrait, setIsMobilePortrait] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 && window.innerHeight > window.innerWidth : false
  );

  // Sync reduced motion flag into audio/motion runtime
  useEffect(() => {
    setGlobalReducedMotion(reduceMotion);
  }, [reduceMotion]);

  // Kick off background asset & slide chunk preloading immediately on app mount
  useEffect(() => {
    startBackgroundPreload();
  }, []);

  // Warm current + next 2 + previous slide assets whenever slide changes
  useEffect(() => {
    preloadSlideWindow(current, SLIDE_TITLES.length);
  }, [current]);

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

  const activeTheme = allThemes.find((t) => t.id === themeId) || THEME_PRESETS[0];

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', activeTheme.id);
    root.setAttribute('data-appearance', activeTheme.appearance);
    Object.entries(activeTheme.vars).forEach(([k, v]) => {
      root.style.setProperty(k, v);
    });
    localStorage.setItem('riseup.theme.v1', activeTheme.id);
  }, [activeTheme]);

  // Canonical /{N} path sync preserving query flags (Spec §07 §3)
  useEffect(() => {
    if (window.location.pathname === '/presenter') return;
    const url = new URL(window.location.href);
    url.pathname = `/${current + 1}`;
    url.searchParams.delete('slide');
    window.history.replaceState({}, '', url.toString());
  }, [current]);

  const handleImportTheme = useCallback((imported: ThemePreset) => {
    setCustomThemes((prev) => {
      const next = [...prev.filter((t) => t.id !== imported.id), imported];
      try {
        localStorage.setItem('riseup.themes.custom.v1', JSON.stringify(next));
      } catch {}
      return next;
    });
    setThemeId(imported.id);
  }, []);

  const goTo = useCallback(
    (index: number) => {
      if (index < 0 || index >= SLIDE_TITLES.length || index === current) return;
      const forward = index > current;
      setDirection(forward ? 1 : -1);
      setCurrent(index);
      setVisited((v) => (v.includes(index) ? v : [...v, index]));
      if (forward) playSlideTransitionSound();
      else playPrevSlideSound();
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
      playPrevSlideSound();
    } else {
      if (current === 2) setSlide2Step(3);
      goTo(current - 1);
    }
  }, [current, slide2Step, previewMode, goTo]);

  // Audience BroadcastChannel Bridge (Spec §12 §2)
  const syncChannelRef = useRef<BroadcastChannel | null>(null);
  const clientIdRef = useRef(createSyncClientId('audience'));
  const seqRef = useRef(0);
  const stateRef = useRef({ current, themeId, next, prev, goTo });
  stateRef.current = { current, themeId, next, prev, goTo };

  const broadcastState = useCallback(() => {
    const ch = syncChannelRef.current;
    if (!ch) return;
    seqRef.current += 1;
    try {
      ch.postMessage({
        type: 'state',
        v: SYNC_PROTOCOL_VERSION,
        n: stateRef.current.current + 1,
        theme: stateRef.current.themeId,
        seq: seqRef.current,
        from: clientIdRef.current,
      });
    } catch {}
  }, []);

  useEffect(() => {
    if (typeof BroadcastChannel === 'undefined') return;
    const ch = new BroadcastChannel(DECK_SYNC_CHANNEL);
    syncChannelRef.current = ch;

    ch.onmessage = (event: MessageEvent) => {
      const msg = parseDeckSyncMessage(event.data);
      if (!msg) return;
      if ('from' in msg && msg.from === clientIdRef.current) return;

      if (msg.type === 'request-state') {
        broadcastState();
      } else if (msg.type === 'nav') {
        if (msg.dir === 'next') stateRef.current.next();
        else if (msg.dir === 'prev') stateRef.current.prev();
        else if (msg.dir === 'jump' && typeof msg.n === 'number') {
          stateRef.current.goTo(Math.max(0, Math.min(SLIDE_TITLES.length - 1, msg.n - 1)));
        }
        window.setTimeout(broadcastState, 20);
      } else if (msg.type === 'theme') {
        setThemeId(msg.id);
      }
    };

    broadcastState();
    const hb = window.setInterval(broadcastState, 5000);
    const onRestore = () => broadcastState();
    window.addEventListener('pageshow', onRestore);
    window.addEventListener('online', onRestore);
    document.addEventListener('visibilitychange', onRestore);

    return () => {
      window.clearInterval(hb);
      window.removeEventListener('pageshow', onRestore);
      window.removeEventListener('online', onRestore);
      document.removeEventListener('visibilitychange', onRestore);
      ch.close();
      syncChannelRef.current = null;
    };
  }, [broadcastState]);

  useEffect(() => {
    broadcastState();
  }, [current, themeId, broadcastState]);

  useEffect(() => {
    if (!jumpBuffer) return;
    const t = window.setTimeout(() => setJumpBuffer(''), 2000);
    return () => window.clearTimeout(t);
  }, [jumpBuffer]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (showIntro || shellModalOpen || tourModalOpen || topJumperOpen) return;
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
  }, [
    next,
    prev,
    goTo,
    previewMode,
    jumpBuffer,
    showIntro,
    showOverview,
    cameraActive,
    shellModalOpen,
    tourModalOpen,
    topJumperOpen,
  ]);

  // 50px touch swipe navigation for mobile
  useEffect(() => {
    let startX = 0;
    const onTouchStart = (e: TouchEvent) => {
      startX = e.touches[0].clientX;
    };
    const onTouchEnd = (e: TouchEvent) => {
      if (showIntro || showOverview || shellModalOpen || tourModalOpen) return;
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
  }, [next, prev, showIntro, showOverview, shellModalOpen, tourModalOpen]);

  // Debounced mouse wheel slide navigation (ignoring scrollable phone mockups & 3D canvas)
  useEffect(() => {
    let lastWheel = 0;
    const onWheel = (e: WheelEvent) => {
      if (showIntro || showOverview || shellModalOpen || tourModalOpen || topJumperOpen) return;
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
  }, [next, prev, showIntro, showOverview, shellModalOpen, tourModalOpen, topJumperOpen]);

  const activeVariants = getSlideTransitionVariants(
    resolveSlideTransitionStyle(current, transitionStyle, applyTransitionToAll),
    reduceMotion
  );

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
    <MotionConfig reducedMotion={reduceMotion ? 'always' : 'user'}>
      {!previewMode && !shellModalOpen && !showOverview && (
        <MobileRotatePrompt isPortrait={isMobilePortrait} />
      )}
      {showIntro && !previewMode && <SmashIntroOverlay onComplete={() => setShowIntro(false)} />}

      <ScaledSlide>
        <div
          className="w-full h-full relative"
          style={{ perspective: `${TRANSITION_PERSPECTIVE_PX}px` }}
        >
          <AnimatePresence mode="sync" custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              variants={activeVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="absolute inset-0 w-full h-full"
            >
              <Suspense fallback={null}>{renderSlide()}</Suspense>
            </motion.div>
          </AnimatePresence>
        </div>
      </ScaledSlide>

      {!previewMode && (
        <>
          <TopSlideJumper
            open={topJumperOpen}
            current={current}
            onSelect={goTo}
            onClose={() => setTopJumperOpen(false)}
          />

          <SlideNavigation
            current={current}
            total={SLIDE_TITLES.length}
            titles={SLIDE_TITLES}
            visited={visited}
            builderEnabled={builderEnabled}
            exportEnabled={exportEnabled}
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
            themes={allThemes}
            onSelectTheme={(id) => setThemeId(id)}
            onImportTheme={handleImportTheme}
            transitionStyle={transitionStyle}
            onChangeTransitionStyle={setTransitionStyle}
            applyTransitionToAll={applyTransitionToAll}
            onToggleApplyTransitionToAll={() => setApplyTransitionToAll((v) => !v)}
            stepMotion={stepMotion}
            onChangeStepMotion={setStepMotion}
            reduceMotion={reduceMotion}
            onToggleReduceMotion={() => setReduceMotion((v) => !v)}
            topJumperOpen={topJumperOpen}
            onToggleTopJumper={() => setTopJumperOpen((v) => !v)}
            outlineOpen={outlineOpen}
            onOutlineOpenChange={setOutlineOpen}
            forceExpanded={tourExpandedPill}
            onCameraActiveChange={setCameraActive}
            onModalOpenChange={setShellModalOpen}
            hasJumpBuffer={Boolean(jumpBuffer)}
          />

          <OnboardingTour
            previewMode={previewMode}
            introVisible={showIntro}
            onExpandPill={setTourExpandedPill}
            onModalChange={setTourModalOpen}
          />
        </>
      )}

      {jumpBuffer && !previewMode && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-[120] px-4 py-1.5 rounded-full bg-[#141721]/95 border border-[var(--pres-accent)]/50 text-xs font-mono text-white shadow-xl">
          Jump to slide: <span className="text-[var(--pres-accent)] font-bold">{jumpBuffer}</span> (Enter)
        </div>
      )}

      {showOverview && !previewMode && (
        <Suspense fallback={null}>
          <OverviewGrid
            titles={SLIDE_TITLES}
            current={current}
            onSelect={goTo}
            onClose={() => setShowOverview(false)}
          />
        </Suspense>
      )}
    </MotionConfig>
  );
}

export default App;
