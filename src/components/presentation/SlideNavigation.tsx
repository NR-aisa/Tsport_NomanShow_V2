import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Share2,
  Palette,
  Video,
  VideoOff,
  Volume2,
  Volume1,
  VolumeX,
  Menu,
  ChevronsRight,
  Maximize2,
  Minimize2,
  Check,
  Copy,
  Grid,
  ListOrdered,
  RotateCcw,
  Download,
  Keyboard,
  ShieldAlert,
  Loader2,
  X,
} from 'lucide-react';
import {
  playSlideTransitionSound,
  playCameraExitWhoosh,
  getSoundVolume,
  setSoundVolume,
  setSoundMuted,
  isSoundMuted,
  subscribeSound,
} from '../../lib/presentationSound';
import {
  CameraBubble,
  CAMERA_SIZE_STEPS,
  type CameraMode,
  type CameraShape,
} from './CameraBubble';
import type { ThemePreset } from '../../themes/presets';
import { buildLlmGuideMarkdown } from '../../lib/llmGuide';
import { FLOW_SLIDES, FE_SLIDES, BE_SLIDES, type FlowSlideNode } from '../../data/flowTree';
import { CornerTreeMap } from './CornerTreeMap';

type PanelName = 'share' | 'theme' | 'sound' | 'presenter' | null;
type CameraErrorType = 'denied' | 'notfound' | 'other' | null;

interface SlideNavigationProps {
  current: number;
  total: number;
  titles: string[];
  visited: number[];
  builderEnabled: boolean;
  onPrev: () => void;
  onNext: () => void;
  onGoTo: (index: number) => void;
  onToggleOverview: () => void;
  onReplayIntro: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  activeTheme: ThemePreset;
  themes: ThemePreset[];
  onSelectTheme: (id: string) => void;
  onCameraActiveChange?: (active: boolean) => void;
  onModalOpenChange?: (open: boolean) => void;
  hasJumpBuffer?: boolean;
}

export const SlideNavigation: React.FC<SlideNavigationProps> = ({
  current,
  total,
  titles,
  visited,
  builderEnabled,
  onPrev,
  onNext,
  onGoTo,
  onToggleOverview,
  onReplayIntro,
  soundEnabled,
  onToggleSound,
  activeTheme,
  themes,
  onSelectTheme,
  onCameraActiveChange,
  onModalOpenChange,
  hasJumpBuffer = false,
}) => {
  const [hoveredPill, setHoveredPill] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [activePanel, setActivePanel] = useState<PanelName>(null);
  const [latchedPanel, setLatchedPanel] = useState<PanelName>(null);
  const [editingCounter, setEditingCounter] = useState(false);
  const [counterInput, setCounterInput] = useState(String(current + 1));
  const [copiedMode, setCopiedMode] = useState<'slide' | 'deck' | 'guide' | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Full Presenter Webcam Module State (Spec §12 & §15)
  const [camStream, setCamStream] = useState<MediaStream | null>(null);
  const [camRequesting, setCamRequesting] = useState(false);
  const [camError, setCamError] = useState<CameraErrorType>(null);
  const [camMode, setCamMode] = useState<CameraMode>('on');
  const [camSizeIdx, setCamSizeIdx] = useState<number>(1);
  const [camShape, setCamShape] = useState<CameraShape>('rect');
  const [camHalo, setCamHalo] = useState<boolean>(false);
  const [camAutoFrame, setCamAutoFrame] = useState<boolean>(false);
  const [camCinematicIdx, setCamCinematicIdx] = useState<number>(0);

  // Unified volume & mute sync (Spec §08)
  const [soundVolume, setLocalSoundVolume] = useState<number>(() => getSoundVolume());
  const [soundMuted, setLocalSoundMuted] = useState<boolean>(() => isSoundMuted());

  // Display toggles + Keyboard map
  const [showSoundChip, setShowSoundChip] = useState(true);
  const [showKeyboardMap, setShowKeyboardMap] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const pillContainerRef = useRef<HTMLDivElement>(null);
  const counterInputRef = useRef<HTMLInputElement>(null);
  const camStreamRef = useRef<MediaStream | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  const isExpanded = hoveredPill || pinned || activePanel !== null || editingCounter;

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2200);
  }, []);

  useEffect(() => {
    setCounterInput(String(current + 1));
  }, [current]);

  useEffect(() => {
    return subscribeSound(({ muted, volume }) => {
      setLocalSoundMuted(muted);
      setLocalSoundVolume(volume);
    });
  }, []);

  useEffect(() => {
    onCameraActiveChange?.(Boolean(camStream));
  }, [camStream, onCameraActiveChange]);

  useEffect(() => {
    onModalOpenChange?.(showKeyboardMap || editingCounter);
  }, [showKeyboardMap, editingCounter, onModalOpenChange]);

  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  useEffect(() => {
    camStreamRef.current = camStream;
  }, [camStream]);

  // Cleanup live camera tracks only when SlideNavigation unmounts
  useEffect(() => {
    return () => {
      camStreamRef.current?.getTracks().forEach((t) => t.stop());
    };
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  const stopCamera = useCallback(() => {
    setCamStream((prev) => {
      prev?.getTracks().forEach((t) => t.stop());
      return null;
    });
    setCamMode('on');
    setCamAutoFrame(false);
    setCamError(null);
  }, []);

  const startCamera = useCallback(async (initialMode: CameraMode = 'on') => {
    setCamError(null);
    setCamRequesting(true);
    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error('unsupported');
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 640 }, height: { ideal: 480 } },
        audio: false,
      });
      stream.getVideoTracks()[0]?.addEventListener('ended', () => {
        setCamStream(null);
        setCamMode('on');
        setCamAutoFrame(false);
      });
      setCamRequesting(false);
      setCamError(null);
      setCamMode(initialMode);
      setCamStream(stream);
    } catch (err) {
      setCamRequesting(false);
      const name = (err as { name?: string } | null)?.name;
      setCamError(
        name === 'NotAllowedError'
          ? 'denied'
          : name === 'NotFoundError' || name === 'OverconstrainedError'
            ? 'notfound'
            : 'other'
      );
    }
  }, []);

  const handleToggleCamera = useCallback(async () => {
    setActivePanel(null);
    setLatchedPanel(null);
    if (camStream) {
      stopCamera();
      return;
    }
    await startCamera('on');
  }, [camStream, stopCamera, startCamera]);

  const exitCameraExpandedMode = useCallback(() => {
    setCamMode((prev) => {
      if (prev === 'fullscreen' || prev === 'stage') {
        playCameraExitWhoosh();
        return 'on';
      }
      return prev;
    });
  }, []);

  const openCounterJumper = useCallback(() => {
    setActivePanel(null);
    setLatchedPanel(null);
    setCounterInput(String(current + 1));
    setEditingCounter(true);
    window.setTimeout(() => {
      counterInputRef.current?.focus();
      counterInputRef.current?.select();
    }, 10);
  }, [current]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      const isEditable =
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        tag === 'SELECT' ||
        target?.isContentEditable;

      if (editingCounter) {
        if (e.key === 'Escape') {
          e.preventDefault();
          setEditingCounter(false);
          setCounterInput(String(current + 1));
        }
        return;
      }

      if (isEditable) return;

      const hasMod = e.ctrlKey || e.metaKey || e.altKey;

      if (e.key === 'Escape') {
        if (showKeyboardMap) {
          e.preventDefault();
          setShowKeyboardMap(false);
        } else if (activePanel || latchedPanel) {
          e.preventDefault();
          setActivePanel(null);
          setLatchedPanel(null);
        } else if (camStream && (camMode === 'fullscreen' || camMode === 'stage')) {
          e.preventDefault();
          exitCameraExpandedMode();
        } else if (camError) {
          e.preventDefault();
          setCamError(null);
        }
        return;
      }

      if (hasMod) return;

      const lower = e.key.toLowerCase();

      if (e.key === '/' || e.key === '?') {
        e.preventDefault();
        setActivePanel(null);
        setLatchedPanel(null);
        setShowKeyboardMap((v) => !v);
        return;
      }

      // Isolate all other shortcuts while Keyboard Map is open
      if (showKeyboardMap) return;

      if (e.shiftKey && lower === 'f' && camStream) {
        e.preventDefault();
        setCamAutoFrame((v) => !v);
      } else if (lower === 'f') {
        e.preventDefault();
        if (camStream && (camMode === 'fullscreen' || camMode === 'stage')) {
          setCamAutoFrame((v) => !v);
        } else {
          toggleFullscreen();
        }
      } else if (lower === 't') {
        e.preventDefault();
        setLatchedPanel((p) => {
          const next = p === 'theme' ? null : 'theme';
          setActivePanel(next);
          return next;
        });
      } else if (lower === 'j') {
        e.preventDefault();
        window.requestAnimationFrame(() => openCounterJumper());
      } else if (lower === 'i' || lower === 'c') {
        e.preventDefault();
        handleToggleCamera();
      } else if (lower === 'm' && camStream) {
        e.preventDefault();
        setCamMode((prev) => (prev === 'tray' ? 'on' : 'tray'));
      } else if (lower === 'p') {
        e.preventDefault();
        if (!camStream) {
          startCamera('fullscreen');
        } else if (camMode === 'fullscreen') {
          exitCameraExpandedMode();
        } else {
          setCamMode('fullscreen');
        }
      } else if (e.key === '[' && camStream) {
        e.preventDefault();
        exitCameraExpandedMode();
      } else if (e.key === ']' && camStream) {
        e.preventDefault();
        setCamCinematicIdx((prev) => (prev + 1) % 3);
      } else if ((e.key === '+' || e.key === '=') && camStream) {
        e.preventDefault();
        setCamSizeIdx((prev) => Math.min(CAMERA_SIZE_STEPS.length - 1, prev + 1));
      } else if ((e.key === '-' || e.key === '_') && camStream) {
        e.preventDefault();
        setCamSizeIdx((prev) => Math.max(0, prev - 1));
      } else if (lower === 'o' && camStream) {
        e.preventDefault();
        setCamShape((prev) => (prev === 'rect' ? 'circle' : 'rect'));
      } else if (lower === 'h' && camStream) {
        e.preventDefault();
        setCamHalo((prev) => !prev);
      } else if (e.key === '1' && camStream && !hasJumpBuffer) {
        e.preventDefault();
        if (camMode === 'stage') {
          exitCameraExpandedMode();
        } else {
          setCamMode('stage');
        }
      }
    };

    const onOutside = (e: MouseEvent) => {
      if (pillContainerRef.current && !pillContainerRef.current.contains(e.target as Node)) {
        setActivePanel(null);
        setLatchedPanel(null);
        setEditingCounter(false);
      }
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onOutside);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onOutside);
    };
  }, [
    editingCounter,
    current,
    showKeyboardMap,
    activePanel,
    latchedPanel,
    camStream,
    camMode,
    camError,
    hasJumpBuffer,
    toggleFullscreen,
    openCounterJumper,
    handleToggleCamera,
    startCamera,
    exitCameraExpandedMode,
  ]);

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handlePillEnter = () => {
    clearCloseTimer();
    setHoveredPill(true);
  };

  const handlePillLeave = () => {
    setHoveredPill(false);
    if (!latchedPanel) {
      clearCloseTimer();
      closeTimerRef.current = window.setTimeout(() => {
        setActivePanel(null);
      }, 200);
    }
  };

  const openPanelOnHover = (panel: Exclude<PanelName, null>) => {
    clearCloseTimer();
    if (latchedPanel && latchedPanel !== panel) {
      setLatchedPanel(null);
    }
    setActivePanel(panel);
  };

  const toggleLatchPanel = (panel: Exclude<PanelName, null>) => {
    clearCloseTimer();
    if (latchedPanel === panel) {
      setLatchedPanel(null);
      setActivePanel(null);
    } else {
      setLatchedPanel(panel);
      setActivePanel(panel);
    }
  };

  const handleCopy = (mode: 'slide' | 'deck') => {
    const url =
      mode === 'slide'
        ? window.location.href
        : `${window.location.origin}${window.location.pathname}`;
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopiedMode(mode);
    setTimeout(() => setCopiedMode(null), 1500);
  };

  const handleDownloadLlmGuide = () => {
    const md = buildLlmGuideMarkdown(titles, activeTheme);
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'noman-show-v2-llm-guide.md';
    a.click();
    URL.revokeObjectURL(url);
    showToast('LLM guide downloaded');
  };

  const handleCopyLlmGuide = () => {
    const md = buildLlmGuideMarkdown(titles, activeTheme);
    navigator.clipboard?.writeText(md).catch(() => {});
    setCopiedMode('guide');
    setTimeout(() => setCopiedMode(null), 1500);
    showToast('LLM guide copied');
  };

  const handleExportThemeJson = () => {
    const manifest = {
      manifestVersion: 1,
      exportedAt: new Date().toISOString(),
      theme: activeTheme,
    };
    const blob = new Blob([JSON.stringify(manifest, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `riseup-theme-${activeTheme.id}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Theme JSON exported');
  };

  const handleCounterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseInt(counterInput, 10);
    if (!Number.isNaN(parsed)) {
      const clamped = Math.max(1, Math.min(total, parsed));
      onGoTo(clamped - 1);
    }
    setEditingCounter(false);
  };

  return (
    <>
      {/* Top-Left RiseupAsia Brand Header */}
      <div className="fixed top-4 left-4 md:top-6 md:left-16 z-50">
        <button
          type="button"
          onClick={() => onGoTo(0)}
          className="cursor-pointer transition-transform duration-200 hover:scale-105 active:scale-95 focus:outline-none"
          aria-label="Return to Home Cover"
        >
          <img
            src="/riseup-asia-logo.png"
            alt="Riseup Asia"
            className="h-8 md:h-[46px] w-auto object-contain"
          />
        </button>
      </div>

      {/* Spec §6: Persistent Top-Left Corner Tree View */}
      <CornerTreeMap current={current} visited={visited} onGoTo={onGoTo} />

      {/* Top-Right Controller Pill + Anchored Panels */}
      <div
        ref={pillContainerRef}
        onMouseEnter={handlePillEnter}
        onMouseLeave={handlePillLeave}
        data-tour-id="controller-pill"
        className="fixed top-4 right-3 md:top-5 md:right-6 z-50 flex flex-col items-end max-w-[calc(100vw-24px)]"
      >
        <div className="flex items-center gap-1 md:gap-1.5 px-2.5 md:px-3 py-1.5 md:py-2 rounded-full border border-white/15 bg-[#141721]/92 backdrop-blur-md shadow-2xl max-w-full overflow-x-auto [&::-webkit-scrollbar]:hidden">
          <button
            type="button"
            onClick={() => {
              setActivePanel(null);
              setLatchedPanel(null);
              onPrev();
            }}
            aria-label="Previous"
            className="p-1.5 rounded-full hover:bg-white/10 transition cursor-pointer shrink-0"
          >
            <ChevronLeft className="w-4 h-4 text-white/85" />
          </button>

          {editingCounter ? (
            <form onSubmit={handleCounterSubmit} className="flex items-center px-1 shrink-0 whitespace-nowrap">
              <input
                ref={counterInputRef}
                type="text"
                inputMode="numeric"
                aria-label="Jump to slide number"
                value={counterInput}
                onChange={(e) => setCounterInput(e.target.value.replace(/\D/g, ''))}
                onBlur={handleCounterSubmit}
                className="w-9 text-center text-xs font-mono font-semibold bg-white/10 text-white rounded px-1 py-0.5 outline-none border border-[var(--pres-accent)]"
              />
              <span className="text-xs font-mono text-white/60 ml-1 whitespace-nowrap">/ {total}</span>
            </form>
          ) : (
            <button
              type="button"
              data-tour-id="controller-counter"
              onClick={(e) => {
                e.stopPropagation();
                openCounterJumper();
              }}
              aria-label={`Slide ${current + 1} of ${total}. Click to jump.`}
              className="text-xs font-mono font-semibold text-white/85 tabular-nums px-1.5 py-0.5 rounded hover:bg-white/10 cursor-text whitespace-nowrap shrink-0"
            >
              {current + 1} / {total}
            </button>
          )}

          <button
            type="button"
            data-tour-id="controller-next"
            onClick={() => {
              setActivePanel(null);
              setLatchedPanel(null);
              onNext();
            }}
            disabled={current >= total - 1}
            aria-label="Next"
            className="p-1.5 rounded-full hover:bg-white/10 disabled:opacity-30 transition cursor-pointer"
          >
            <ChevronRight className="w-4 h-4 text-white/85" />
          </button>

          {isExpanded && (
            <>
              <div className="w-px h-4 bg-white/15 mx-1" />

              <button
                type="button"
                onMouseEnter={() => openPanelOnHover('share')}
                onClick={() => toggleLatchPanel('share')}
                aria-label="Share"
                className={`p-1.5 rounded-full transition cursor-pointer ${
                  latchedPanel === 'share' ? 'bg-[var(--pres-accent)] text-black' : 'hover:bg-white/10 text-white/80'
                }`}
              >
                <Share2 className="w-4 h-4" />
              </button>

              <button
                type="button"
                onMouseEnter={() => openPanelOnHover('theme')}
                onClick={() => toggleLatchPanel('theme')}
                aria-label="Theme palette"
                className={`p-1.5 rounded-full transition cursor-pointer ${
                  latchedPanel === 'theme' ? 'bg-[var(--pres-accent)] text-black' : 'hover:bg-white/10 text-white/80'
                }`}
              >
                <Palette className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handleToggleCamera}
                aria-label={
                  camRequesting
                    ? 'Requesting camera…'
                    : camError
                      ? 'Camera blocked — retry'
                      : camStream
                        ? camMode === 'tray'
                          ? 'Restore camera'
                          : camMode === 'fullscreen' || camMode === 'stage'
                            ? 'Camera active'
                            : 'Hide camera'
                        : 'Start camera'
                }
                title={
                  camRequesting
                    ? 'Requesting camera…'
                    : camError
                      ? 'Camera unavailable — click to retry (I)'
                      : camStream
                        ? 'Stop camera (I)'
                        : 'Start camera (I)'
                }
                className={`p-1.5 rounded-full transition cursor-pointer ${
                  camError
                    ? 'bg-red-500/20 text-red-400'
                    : camRequesting
                      ? 'bg-[var(--pres-accent)]/20 text-[var(--pres-accent)]'
                      : camStream
                        ? 'bg-emerald-500/20 text-emerald-400 ring-1 ring-emerald-400/50'
                        : 'hover:bg-white/10 text-white/80'
                }`}
              >
                {camRequesting ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : camError ? (
                  <VideoOff className="w-4 h-4" />
                ) : (
                  <Video className="w-4 h-4" />
                )}
              </button>

              {showSoundChip && (
                <button
                  type="button"
                  data-tour-id="controller-sound"
                  onMouseEnter={() => openPanelOnHover('sound')}
                  onClick={() => toggleLatchPanel('sound')}
                  aria-label="Sound settings"
                  className={`p-1.5 rounded-full transition cursor-pointer ${
                    latchedPanel === 'sound'
                      ? 'bg-[var(--pres-accent)] text-black'
                      : soundMuted || !soundEnabled
                        ? 'bg-[var(--pres-accent)]/20 text-[var(--pres-accent)]'
                        : 'hover:bg-white/10 text-white/80'
                  }`}
                >
                  {soundMuted || !soundEnabled || soundVolume === 0 ? (
                    <VolumeX className="w-4 h-4" />
                  ) : soundVolume < 50 ? (
                    <Volume1 className="w-4 h-4" />
                  ) : (
                    <Volume2 className="w-4 h-4" />
                  )}
                </button>
              )}

              <div className="w-px h-4 bg-white/15 mx-1" />

              <button
                type="button"
                onMouseEnter={() => openPanelOnHover('presenter')}
                onClick={() => toggleLatchPanel('presenter')}
                aria-label="Presenter menu"
                className={`p-1.5 rounded-full transition cursor-pointer ${
                  latchedPanel === 'presenter' ? 'bg-[var(--pres-accent)] text-black' : 'hover:bg-white/10 text-white/80'
                }`}
              >
                <Menu className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setPinned((p) => !p)}
                aria-label={pinned ? 'Unpin controller (stays expanded)' : 'Pin controller'}
                className={`p-1.5 rounded-full transition cursor-pointer ${
                  pinned ? 'bg-white/15 text-[var(--pres-accent)]' : 'hover:bg-white/10 text-white/80'
                }`}
              >
                <ChevronsRight className={`w-4 h-4 transition-transform ${pinned ? 'rotate-180' : ''}`} />
              </button>
            </>
          )}

          <button
            type="button"
            data-tour-id="controller-fullscreen"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            className="p-1.5 rounded-full hover:bg-white/10 transition cursor-pointer text-white/80"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>

        {/* Share Panel */}
        {activePanel === 'share' && (
          <div className="mt-2.5 min-w-[260px] p-4 rounded-2xl border border-white/15 bg-[#141721]/95 backdrop-blur-xl shadow-2xl space-y-2.5 text-sm">
            <div className="text-xs font-semibold uppercase tracking-wider text-white/50">Share Deck</div>
            <button
              onClick={() => handleCopy('slide')}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white cursor-pointer"
            >
              <span>Copy link to Slide {current + 1}</span>
              {copiedMode === 'slide' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-white/60" />}
            </button>
            <button
              onClick={() => handleCopy('deck')}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white cursor-pointer"
            >
              <span>Copy deck start URL</span>
              {copiedMode === 'deck' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-white/60" />}
            </button>
          </div>
        )}

        {/* Theme Panel (Spec 06: 10 palettes, stays open on selection) */}
        {activePanel === 'theme' && (
          <div className="mt-2.5 w-[290px] p-4 rounded-2xl border border-white/15 bg-[#141721]/95 backdrop-blur-xl shadow-2xl space-y-2 text-sm">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-white/60">Themes</span>
              <span className="text-[11px] text-white/40">{themes.length} palettes</span>
            </div>
            <div className="max-h-[300px] overflow-y-auto space-y-1 pr-1">
              {themes.map((t) => (
                <button
                  key={t.id}
                  onClick={() => {
                    onSelectTheme(t.id);
                    showToast(`Theme set to ${t.label}`);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-left cursor-pointer ${
                    activeTheme.id === t.id
                      ? 'bg-[var(--pres-accent)]/20 text-[var(--pres-accent)] border border-[var(--pres-accent)]/40'
                      : 'bg-white/5 hover:bg-white/10 text-white/85'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div className="flex -space-x-1">
                      {t.swatch.slice(0, 3).map((hex, i) => (
                        <span key={i} className="w-3 h-3 rounded-full border border-black/40" style={{ backgroundColor: hex }} />
                      ))}
                    </div>
                    <span className="text-xs font-medium">{t.label}</span>
                  </div>
                  {activeTheme.id === t.id && <Check className="w-3.5 h-3.5" />}
                </button>
              ))}
            </div>
            <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-2">
              <button
                onClick={handleExportThemeJson}
                className="flex-1 px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-white/80 cursor-pointer"
              >
                Export JSON
              </button>
            </div>
          </div>
        )}

        {/* Sound Panel (Spec §08: unified volume + 5 presets + preview bypass) */}
        {activePanel === 'sound' && (
          <div className="mt-2.5 w-[250px] p-4 rounded-2xl border border-white/15 bg-[#141721]/95 backdrop-blur-xl shadow-2xl space-y-3 text-sm">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-white/60">Sound</span>
              <button
                type="button"
                onClick={onToggleSound}
                className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full transition-colors cursor-pointer ${
                  soundMuted || soundVolume === 0
                    ? 'bg-red-500/20 text-red-300 border border-red-500/40'
                    : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                }`}
              >
                {soundMuted || soundVolume === 0 ? 'Muted' : 'Active'}
              </button>
            </div>

            <div>
              <div className="flex items-center justify-between text-[11px] text-white/60 mb-1 font-mono">
                <span>VOLUME</span>
                <span className="text-white font-bold">{soundMuted ? '0%' : `${soundVolume}%`}</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={soundMuted ? 0 : soundVolume}
                onChange={(e) => setSoundVolume(parseInt(e.target.value, 10))}
                aria-label="Presentation volume slider"
                className="w-full accent-[var(--pres-accent)] cursor-pointer bg-white/20 h-1.5 rounded-lg"
              />
            </div>

            <div className="grid grid-cols-5 gap-1">
              {[0, 30, 50, 80, 100].map((preset) => {
                const isSelected = soundMuted ? preset === 0 : soundVolume === preset;
                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      if (preset === 0) {
                        setSoundMuted(true);
                      } else {
                        setSoundVolume(preset);
                        playSlideTransitionSound();
                      }
                    }}
                    className={`py-1 text-[11px] font-mono font-medium rounded-md transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[var(--pres-accent)] text-black font-bold shadow-sm'
                        : 'bg-white/5 text-white/70 hover:bg-white/15 hover:text-white'
                    }`}
                  >
                    {preset}%
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => playSlideTransitionSound(true)}
              className="w-full px-3 py-2 rounded-xl bg-[var(--pres-accent)] text-black text-xs font-semibold hover:brightness-110 cursor-pointer"
            >
              Test sound (preview)
            </button>
          </div>
        )}

        {/* Presenter Menu (Spec 11 + Spec 13 Builder Gate) */}
        {activePanel === 'presenter' && (
          <div className="mt-2.5 w-[270px] p-4 rounded-2xl border border-white/15 bg-[#141721]/95 backdrop-blur-xl shadow-2xl space-y-2 text-sm">
            <div className="text-xs font-semibold uppercase tracking-wider text-white/50 mb-1">Presenter Menu</div>
            <button
              type="button"
              onClick={() => {
                setActivePanel(null);
                setLatchedPanel(null);
                onToggleOverview();
              }}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white cursor-pointer"
            >
              <span className="flex items-center gap-2"><Grid className="w-4 h-4 text-[var(--pres-accent)]" /> Overview</span>
              <span className="text-xs font-mono text-white/40">G</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setActivePanel(null);
                setLatchedPanel(null);
                window.dispatchEvent(new CustomEvent('riseup:toggle-outline'));
              }}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white cursor-pointer"
            >
              <span className="flex items-center gap-2"><ListOrdered className="w-4 h-4 text-[var(--pres-accent)]" /> Tree outline</span>
              <span className="text-xs font-mono text-white/40">Ctrl+1</span>
            </button>

            <button
              type="button"
              onClick={handleToggleCamera}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <Video className={`w-4 h-4 ${camStream ? 'text-emerald-400' : 'text-[var(--pres-accent)]'}`} />
                {camStream ? 'Stop camera' : 'Start camera'}
              </span>
              <span className="text-xs font-mono text-white/40">I</span>
            </button>

            <button
              type="button"
              onClick={() => setShowSoundChip((v) => !v)}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white cursor-pointer"
            >
              <span>Show sound</span>
              <span className="text-xs text-white/60">{showSoundChip ? 'ON' : 'OFF'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setActivePanel(null);
                setLatchedPanel(null);
                onReplayIntro();
              }}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 text-[var(--pres-accent)]" />
              <span>Replay 3D Ball Intro</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setActivePanel(null);
                setLatchedPanel(null);
                setShowKeyboardMap(true);
              }}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white cursor-pointer"
            >
              <span className="flex items-center gap-2"><Keyboard className="w-4 h-4 text-[var(--pres-accent)]" /> Keyboard map</span>
              <span className="text-xs font-mono text-white/40">/</span>
            </button>

            {builderEnabled && (
              <div className="pt-2 border-t border-white/10 space-y-1.5">
                <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--pres-accent)]">
                  IMPORT / EXPORT (Builder)
                </div>
                <button
                  type="button"
                  onClick={handleDownloadLlmGuide}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white cursor-pointer"
                >
                  <Download className="w-4 h-4 text-[var(--pres-accent)]" />
                  <span>Download LLM guide (.md)</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopyLlmGuide}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white cursor-pointer"
                >
                  <span>Copy LLM guide</span>
                  {copiedMode === 'guide' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-white/60" />}
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Live Presenter Camera Overlay Module (Spec §12 & §15) */}
      {camStream && (
        <CameraBubble
          stream={camStream}
          mode={camMode}
          sizeIndex={camSizeIdx}
          shape={camShape}
          halo={camHalo}
          autoFrame={camAutoFrame}
          cinematicIdx={camCinematicIdx}
          onClose={stopCamera}
          onToggleMinimize={() => setCamMode((m) => (m === 'tray' ? 'on' : 'tray'))}
          onStepSizeUp={() => setCamSizeIdx((i) => Math.min(CAMERA_SIZE_STEPS.length - 1, i + 1))}
          onStepSizeDown={() => setCamSizeIdx((i) => Math.max(0, i - 1))}
          onToggleShape={() => setCamShape((s) => (s === 'rect' ? 'circle' : 'rect'))}
          onToggleHalo={() => setCamHalo((h) => !h)}
          onToggleAutoFrame={() => setCamAutoFrame((a) => !a)}
          onToggleFullscreenMode={() =>
            setCamMode((m) => {
              if (m === 'fullscreen' || m === 'stage') {
                playCameraExitWhoosh();
                return 'on';
              }
              return 'fullscreen';
            })
          }
        />
      )}

      {/* Presenter Webcam Status / Failure Banner (Spec §12 §3: requesting or denied/notfound/other) */}
      {(camRequesting || camError !== null) && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[310] w-[calc(100%-48px)] max-w-[460px] rounded-2xl border border-white/15 bg-[#141721]/95 backdrop-blur-xl px-4 py-3.5 shadow-2xl text-white"
        >
          {camRequesting ? (
            <div className="flex items-start gap-3">
              <Loader2 className="w-5 h-5 shrink-0 text-[var(--pres-accent)] animate-spin mt-0.5" />
              <div>
                <div className="font-heading text-sm font-bold text-white">
                  Waiting for camera permission…
                </div>
                <p className="text-xs text-white/70 mt-0.5 leading-relaxed">
                  Check your browser for a permission prompt at the address bar. Allow camera access to start the presenter overlay.
                </p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-3">
                <ShieldAlert className="w-5 h-5 shrink-0 text-red-400 mt-0.5" />
                <div>
                  <div className="font-heading text-sm font-bold text-white">
                    {camError === 'denied' ? 'Camera permission denied' : 'Camera unavailable'}
                  </div>
                  <p className="text-xs text-white/70 mt-0.5 leading-relaxed">
                    {camError === 'denied'
                      ? 'Camera permission was denied. Allow camera access in your browser, then try again.'
                      : camError === 'notfound'
                        ? 'No camera found on this device.'
                        : 'Could not start the camera.'}
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={handleToggleCamera}
                  className="px-3.5 py-1.5 rounded-full bg-[var(--pres-accent)] text-black text-xs font-bold hover:brightness-110 cursor-pointer"
                >
                  Try again
                </button>
                <button
                  type="button"
                  onClick={() => setCamError(null)}
                  className="px-3.5 py-1.5 rounded-full border border-white/20 text-white/80 hover:text-white text-xs font-semibold cursor-pointer"
                >
                  Dismiss
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-16 left-1/2 -translate-x-1/2 z-[100] px-4 py-2 rounded-full bg-[#141721] border border-white/15 text-xs font-medium text-white shadow-xl">
          {toast}
        </div>
      )}

      {/* Keyboard Shortcuts Modal (Spec §15 full map) */}
      {showKeyboardMap && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Keyboard shortcuts"
          onClick={() => setShowKeyboardMap(false)}
          className="fixed inset-0 z-[500] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[85vh] overflow-y-auto [&::-webkit-scrollbar]:hidden rounded-2xl border border-white/15 bg-[#141721] p-6 text-white shadow-2xl space-y-5"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <h3 className="font-heading font-bold text-lg">Keyboard Shortcuts</h3>
                <p className="text-xs text-white/55">
                  Bare <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white/80 font-mono">1</kbd> toggles camera stage-fill when camera is on; use{' '}
                  <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white/80 font-mono">2–9</kbd> to jump or{' '}
                  <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white/80 font-mono">Ctrl+1</kbd> for tree outline.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowKeyboardMap(false)}
                aria-label="Close shortcuts dialog"
                className="p-1.5 rounded-full hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
              <div className="space-y-2">
                <div className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-[var(--pres-accent)]">
                  Deck Navigation & Overlays
                </div>
                <div className="flex justify-between py-1 px-2 rounded bg-white/[0.03]"><span className="text-white/80">Next Slide</span><span className="font-mono text-[var(--pres-accent)]">→ / Space / Enter / PgDn</span></div>
                <div className="flex justify-between py-1 px-2 rounded bg-white/[0.03]"><span className="text-white/80">Previous Slide</span><span className="font-mono text-[var(--pres-accent)]">← / Backspace / PgUp</span></div>
                <div className="flex justify-between py-1 px-2 rounded bg-white/[0.03]"><span className="text-white/80">First / Last Slide</span><span className="font-mono text-[var(--pres-accent)]">Home / End</span></div>
                <div className="flex justify-between py-1 px-2 rounded bg-white/[0.03]"><span className="text-white/80">Quick Slide Jump</span><span className="font-mono text-[var(--pres-accent)]">2–9 + Enter / J</span></div>
                <div className="flex justify-between py-1 px-2 rounded bg-white/[0.03]"><span className="text-white/80">Slide Overview Grid</span><span className="font-mono text-[var(--pres-accent)]">G</span></div>
                <div className="flex justify-between py-1 px-2 rounded bg-white/[0.03]"><span className="text-white/80">Corner Tree Outline</span><span className="font-mono text-[var(--pres-accent)]">Ctrl+1</span></div>
                <div className="flex justify-between py-1 px-2 rounded bg-white/[0.03]"><span className="text-white/80">Theme Palette</span><span className="font-mono text-[var(--pres-accent)]">T</span></div>
                <div className="flex justify-between py-1 px-2 rounded bg-white/[0.03]"><span className="text-white/80">Mute / Unmute Sound</span><span className="font-mono text-[var(--pres-accent)]">M (cam off)</span></div>
                <div className="flex justify-between py-1 px-2 rounded bg-white/[0.03]"><span className="text-white/80">Toggle Fullscreen</span><span className="font-mono text-[var(--pres-accent)]">F</span></div>
                <div className="flex justify-between py-1 px-2 rounded bg-white/[0.03]"><span className="text-white/80">Close Overlay / Exit</span><span className="font-mono text-[var(--pres-accent)]">Esc</span></div>
              </div>

              <div className="space-y-2">
                <div className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-[var(--pres-accent)]">
                  Presenter Camera Module
                </div>
                <div className="flex justify-between py-1 px-2 rounded bg-white/[0.03]"><span className="text-white/80">Start / Stop Camera</span><span className="font-mono text-[var(--pres-accent)]">I / C</span></div>
                <div className="flex justify-between py-1 px-2 rounded bg-white/[0.03]"><span className="text-white/80">Minimise / Restore Tray</span><span className="font-mono text-[var(--pres-accent)]">M</span></div>
                <div className="flex justify-between py-1 px-2 rounded bg-white/[0.03]"><span className="text-white/80">Camera Fullscreen</span><span className="font-mono text-[var(--pres-accent)]">P</span></div>
                <div className="flex justify-between py-1 px-2 rounded bg-white/[0.03]"><span className="text-white/80">Exit Fullscreen / Cinematic</span><span className="font-mono text-[var(--pres-accent)]">[ / ]</span></div>
                <div className="flex justify-between py-1 px-2 rounded bg-white/[0.03]"><span className="text-white/80">Stage-Fill Toggle</span><span className="font-mono text-[var(--pres-accent)]">1 (cam on)</span></div>
                <div className="flex justify-between py-1 px-2 rounded bg-white/[0.03]"><span className="text-white/80">Size Step Up / Down</span><span className="font-mono text-[var(--pres-accent)]">+ / − (S → XL)</span></div>
                <div className="flex justify-between py-1 px-2 rounded bg-white/[0.03]"><span className="text-white/80">Circle / Rectangle Frame</span><span className="font-mono text-[var(--pres-accent)]">O</span></div>
                <div className="flex justify-between py-1 px-2 rounded bg-white/[0.03]"><span className="text-white/80">Vignette Halo Glow</span><span className="font-mono text-[var(--pres-accent)]">H</span></div>
                <div className="flex justify-between py-1 px-2 rounded bg-white/[0.03]"><span className="text-white/80">Auto-Frame Face Zoom</span><span className="font-mono text-[var(--pres-accent)]">Shift+F / F</span></div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Dual Frontend & Backend Progress Sliders + Hover Tooltips */}
      <div className="fixed bottom-3 md:bottom-4 left-1/2 -translate-x-1/2 z-50 max-w-[calc(100vw-16px)] overflow-x-auto [&::-webkit-scrollbar]:hidden flex items-center gap-1.5 md:gap-4 px-2.5 md:px-5 py-1.5 md:py-2.5 rounded-2xl border border-white/10 bg-[#141721]/92 backdrop-blur-md shadow-2xl">
        {/* Intro / Mind Map Quick Dots */}
        <div className="flex items-center gap-1 md:gap-1.5 pr-1.5 md:pr-3 border-r border-white/10 shrink-0">
          {FLOW_SLIDES.filter((s) => s.track === 'intro').map((node: FlowSlideNode) => {
            const isActive = node.index === current;
            const isVisited = visited.includes(node.index);
            return (
              <button
                key={node.index}
                type="button"
                onClick={() => onGoTo(node.index)}
                className="group/dot relative flex items-center justify-center p-1 cursor-pointer"
              >
                <span
                  className={`h-2.5 rounded-full transition-all ${
                    isActive
                      ? 'w-6 bg-white'
                      : isVisited
                      ? 'w-2.5 bg-white/80'
                      : 'w-2.5 bg-white/25 hover:bg-white/50'
                  }`}
                />
                <span className="pointer-events-none opacity-0 group-hover/dot:opacity-100 transition-opacity absolute bottom-full mb-2.5 px-2.5 py-1 rounded-lg bg-[#0d0e12] border border-white/15 text-[11px] font-medium text-white whitespace-nowrap shadow-xl">
                  {node.code} · {node.shortLabel}
                </span>
              </button>
            );
          })}
        </div>

        {/* Track 1: Frontend (FE) Slider Line */}
        <div className="flex items-center gap-1.5 md:gap-2.5 shrink-0">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-sky-400">
            FE
          </span>
          <div className="relative flex items-center gap-1 md:gap-2">
            <div className="absolute left-1 right-1 h-[2px] bg-sky-400/25 rounded-full pointer-events-none" />
            {FE_SLIDES.map((node) => {
              const isActive = node.index === current;
              const isVisited = visited.includes(node.index);
              return (
                <button
                  key={node.index}
                  type="button"
                  onClick={() => onGoTo(node.index)}
                  className="group/dot relative z-10 flex items-center justify-center p-0.5 cursor-pointer"
                >
                  <span
                    className={`h-2.5 rounded-full transition-all ${
                      isActive
                        ? 'w-7 bg-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.6)]'
                        : isVisited
                        ? 'w-2.5 bg-white hover:scale-125'
                        : 'w-2.5 bg-[#2a3346] border border-sky-400/40 hover:bg-sky-400/60'
                    }`}
                  />
                  <span className="pointer-events-none opacity-0 group-hover/dot:opacity-100 transition-opacity absolute bottom-full mb-2.5 px-2.5 py-1 rounded-lg bg-[#0d0e12] border border-sky-400/40 text-[11px] font-medium text-white whitespace-nowrap shadow-xl">
                    {node.code} · {node.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="w-px h-4 bg-white/10" />

        {/* Track 2: Backend (BE) Slider Line */}
        <div className="flex items-center gap-1.5 md:gap-2.5 shrink-0">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--pres-accent)]">
            BE
          </span>
          <div className="relative flex items-center gap-1 md:gap-2">
            <div className="absolute left-1 right-1 h-[2px] bg-[var(--pres-accent)]/25 rounded-full pointer-events-none" />
            {BE_SLIDES.map((node) => {
              const isActive = node.index === current;
              const isVisited = visited.includes(node.index);
              return (
                <button
                  key={node.index}
                  type="button"
                  onClick={() => onGoTo(node.index)}
                  className="group/dot relative z-10 flex items-center justify-center p-0.5 cursor-pointer"
                >
                  <span
                    className={`h-2.5 rounded-full transition-all ${
                      isActive
                        ? 'w-7 bg-[var(--pres-accent)] shadow-[0_0_12px_var(--pres-accent-glow)]'
                        : isVisited
                        ? 'w-2.5 bg-white hover:scale-125'
                        : 'w-2.5 bg-[#2d281a] border border-[var(--pres-accent)]/40 hover:bg-[var(--pres-accent)]/60'
                    }`}
                  />
                  <span className="pointer-events-none opacity-0 group-hover/dot:opacity-100 transition-opacity absolute bottom-full mb-2.5 px-2.5 py-1 rounded-lg bg-[#0d0e12] border border-[var(--pres-accent)]/40 text-[11px] font-medium text-white whitespace-nowrap shadow-xl">
                    {node.code} · {node.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Contact Dot */}
        <div className="pl-1.5 md:pl-3 border-l border-white/10 flex items-center shrink-0">
          <button
            type="button"
            onClick={() => onGoTo(FLOW_SLIDES.length - 1)}
            className="group/dot relative flex items-center justify-center p-1 cursor-pointer"
          >
            <span
              className={`h-2.5 rounded-full transition-all ${
                current === FLOW_SLIDES.length - 1
                  ? 'w-6 bg-[var(--pres-accent)]'
                  : visited.includes(FLOW_SLIDES.length - 1)
                  ? 'w-2.5 bg-white/80'
                  : 'w-2.5 bg-white/25 hover:bg-white/50'
              }`}
            />
            <span className="pointer-events-none opacity-0 group-hover/dot:opacity-100 transition-opacity absolute bottom-full mb-2.5 px-2.5 py-1 rounded-lg bg-[#0d0e12] border border-white/15 text-[11px] font-medium text-white whitespace-nowrap shadow-xl">
              END · Contact
            </span>
          </button>
        </div>
      </div>

      {/* Dual Thin Progress Bars along bottom viewport edge (FE top-half, BE bottom-half) */}
      <div className="fixed bottom-0 left-0 right-0 h-[4px] bg-white/10 z-50 flex flex-col">
        <div
          className="h-[2px] bg-sky-400 transition-all duration-300"
          style={{
            width: `${
              (FE_SLIDES.filter((s) => visited.includes(s.index) || s.index === current).length /
                FE_SLIDES.length) *
              100
            }%`,
          }}
        />
        <div
          className="h-[2px] bg-[var(--pres-accent)] transition-all duration-300"
          style={{
            width: `${
              (BE_SLIDES.filter((s) => visited.includes(s.index) || s.index === current).length /
                BE_SLIDES.length) *
              100
            }%`,
          }}
        />
      </div>
    </>
  );
};
