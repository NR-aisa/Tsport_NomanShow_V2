import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  FileText,
  Maximize2,
  RefreshCw,
  RotateCcw,
  X,
} from 'lucide-react';
import { FLOW_SLIDES } from '../../data/flowTree';
import {
  DECK_SYNC_CHANNEL,
  SYNC_PROTOCOL_VERSION,
  createSyncClientId,
  parseDeckSyncMessage,
} from '../../lib/syncProtocol';

type SyncStatus = 'connecting' | 'live' | 'stale' | 'unsupported';

const SPEAKER_NOTES: string[] = [
  'Open on the T Sports No Man Show flagship pitch: 24/7 autonomous smart table-tennis arena with zero staff.',
  'Walk through the 3 core player barriers solved by self-service gates, XP stakes, and habit loops.',
  'Let the audience pick either Frontend UX (left) or Backend/IoT Architecture (right), or follow sequentially.',
  'Highlight the 3D Entry Gate options: Returning Member (/login), New Player (/register), or Walk-In Guest (/plan?mode=walkin).',
  'Demonstrate Returning Member 2-step Phone (+60) | Email OTP login and Monthly RM 90/mo (~90 sen/day over 24/7 hours).',
  'Show PDPA 2010 opt-in compliance and instant 1500 Starter XP minting upon registration.',
  'Emphasize zero-account Walk-In Guest Pass (RM 17 / 3 hrs) leading directly to DuitNow QR payment.',
  'Click through /path Ring of Sub-Levels, /tables 500 Lux IoT triggers, and challenge navigation.',
  'Showcase the 55-inch TV Court Occupancy Wall (3-col web / 2-col mobile) + live crowd announcements.',
  'Explain dynamic pricing guardrails: fine blocking at /plan and 300s / 3-attempt payment lockouts.',
  'Demonstrate digital turnstile QR + PIN generation and automated 500 Lux court activation.',
  'Cover zero-sum XP challenge wagering and live Champion Auction bidding.',
  'Show operator remote governance: table overrides, lighting, fines/refunds, and dynamic pricing.',
  'Wrap up with live deployment links and RiseupAsia contact channels.',
];

function formatTimer(ms: number): string {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const h = String(Math.floor(totalSec / 3600)).padStart(2, '0');
  const m = String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0');
  const s = String(totalSec % 60).padStart(2, '0');
  return `${h}:${m}:${s}`;
}

export const PresenterView: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>(() =>
    typeof BroadcastChannel === 'undefined' ? 'unsupported' : 'connecting'
  );
  const [showNotes, setShowNotes] = useState(true);
  const [timerRunning, setTimerRunning] = useState(true);
  const [elapsedMs, setElapsedMs] = useState(0);

  const clientIdRef = useRef(createSyncClientId('presenter'));
  const channelRef = useRef<BroadcastChannel | null>(null);
  const lastSeqRef = useRef(-1);
  const lastInboundAtRef = useRef(0);
  const pendingNavTimerRef = useRef<number | null>(null);
  const timerStartRef = useRef(Date.now());
  const accumulatedMsRef = useRef(0);

  const openAndRequestState = useCallback(() => {
    if (typeof BroadcastChannel === 'undefined') {
      setSyncStatus('unsupported');
      return;
    }
    try {
      channelRef.current?.close();
    } catch {}
    const ch = new BroadcastChannel(DECK_SYNC_CHANNEL);
    channelRef.current = ch;
    lastSeqRef.current = -1;
    setSyncStatus('connecting');

    ch.onmessage = (event: MessageEvent) => {
      const msg = parseDeckSyncMessage(event.data);
      if (!msg) return;
      if ('from' in msg && msg.from === clientIdRef.current) return;

      if (msg.type === 'state') {
        if (msg.seq < lastSeqRef.current) return;
        lastSeqRef.current = msg.seq;
        lastInboundAtRef.current = Date.now();
        setCurrent(Math.max(0, Math.min(FLOW_SLIDES.length - 1, msg.n - 1)));
        setSyncStatus('live');
        if (pendingNavTimerRef.current !== null) {
          window.clearTimeout(pendingNavTimerRef.current);
          pendingNavTimerRef.current = null;
        }
      } else if (msg.type === 'slide') {
        lastInboundAtRef.current = Date.now();
        setCurrent(Math.max(0, Math.min(FLOW_SLIDES.length - 1, msg.n - 1)));
        setSyncStatus('live');
      }
    };

    ch.postMessage({
      type: 'request-state',
      v: SYNC_PROTOCOL_VERSION,
      from: clientIdRef.current,
    });
  }, []);

  const requestResync = useCallback(() => {
    try {
      channelRef.current?.postMessage({
        type: 'request-state',
        v: SYNC_PROTOCOL_VERSION,
        from: clientIdRef.current,
      });
    } catch {
      openAndRequestState();
    }
  }, [openAndRequestState]);

  const sendNav = useCallback(
    (dir: 'next' | 'prev' | 'jump', targetSlide?: number) => {
      const payload = {
        type: 'nav' as const,
        v: SYNC_PROTOCOL_VERSION,
        dir,
        n: targetSlide,
        from: clientIdRef.current,
      };
      try {
        channelRef.current?.postMessage(payload);
      } catch {
        openAndRequestState();
      }

      if (pendingNavTimerRef.current !== null) window.clearTimeout(pendingNavTimerRef.current);
      pendingNavTimerRef.current = window.setTimeout(() => {
        try {
          channelRef.current?.postMessage(payload);
        } catch {}
        pendingNavTimerRef.current = window.setTimeout(() => {
          pendingNavTimerRef.current = null;
          requestResync();
        }, 600);
      }, 600);
    },
    [openAndRequestState, requestResync]
  );

  // Lifecycle & backoff retries (400 / 800 / 1600 / 3200 / 5000 ms) + 2500ms stale watchdog
  useEffect(() => {
    openAndRequestState();
    const backoffs = [400, 800, 1600, 3200, 5000];
    const retryTimers = backoffs.map((ms) =>
      window.setTimeout(() => {
        if (lastInboundAtRef.current === 0) requestResync();
      }, ms)
    );

    const watchdog = window.setInterval(() => {
      if (lastInboundAtRef.current > 0 && Date.now() - lastInboundAtRef.current > 7500) {
        setSyncStatus('stale');
        requestResync();
      }
    }, 1000);

    const onFocus = () => requestResync();
    const onVisible = () => {
      if (document.visibilityState === 'visible') openAndRequestState();
    };
    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onVisible);

    return () => {
      retryTimers.forEach((t) => window.clearTimeout(t));
      window.clearInterval(watchdog);
      window.removeEventListener('focus', onFocus);
      document.removeEventListener('visibilitychange', onVisible);
      channelRef.current?.close();
    };
  }, [openAndRequestState, requestResync]);

  // 250ms HH:MM:SS timer
  useEffect(() => {
    if (!timerRunning) return;
    timerStartRef.current = Date.now();
    const id = window.setInterval(() => {
      setElapsedMs(accumulatedMsRef.current + (Date.now() - timerStartRef.current));
    }, 250);
    return () => {
      accumulatedMsRef.current += Date.now() - timerStartRef.current;
      window.clearInterval(id);
    };
  }, [timerRunning]);

  const toggleTimer = useCallback(() => setTimerRunning((r) => !r), []);
  const resetTimer = useCallback(() => {
    accumulatedMsRef.current = 0;
    timerStartRef.current = Date.now();
    setElapsedMs(0);
  }, []);

  // Presenter keys: ArrowRight/Space/Enter = next, ArrowLeft/Backspace = prev, R = resync, N/S = notes, T = timer, F = fullscreen, Esc = exit
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        sendNav('next');
      } else if (e.key === 'ArrowLeft' || e.key === 'Backspace') {
        e.preventDefault();
        sendNav('prev');
      } else if (e.key.toLowerCase() === 'r') {
        e.preventDefault();
        requestResync();
      } else if (e.key.toLowerCase() === 'n' || e.key.toLowerCase() === 's') {
        e.preventDefault();
        setShowNotes((v) => !v);
      } else if (e.key.toLowerCase() === 't') {
        e.preventDefault();
        toggleTimer();
      } else if (e.key.toLowerCase() === 'f') {
        e.preventDefault();
        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen?.().catch(() => {});
        } else {
          document.exitFullscreen?.().catch(() => {});
        }
      } else if (e.key === 'Escape') {
        if (document.fullscreenElement) {
          document.exitFullscreen?.().catch(() => {});
        } else {
          window.close();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [sendNav, requestResync, toggleTimer]);

  const activeSlide = FLOW_SLIDES[current];
  const nextSlide = FLOW_SLIDES[current + 1] || null;

  const badgeColors =
    syncStatus === 'live'
      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
      : syncStatus === 'connecting'
      ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
      : 'bg-red-500/20 text-red-300 border-red-500/40';

  return (
    <div className="min-h-screen bg-[#0d0e12] text-white flex flex-col p-5 md:p-7 gap-5">
      {/* Header */}
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div className="flex items-center gap-3">
          <span className="font-heading text-sm md:text-base font-bold tracking-wider uppercase text-[var(--pres-accent)]">
            PRESENTER — T Sports No Man Show V2
          </span>
          <span className={`px-2.5 py-0.5 rounded-full border text-[11px] font-mono uppercase ${badgeColors}`}>
            {syncStatus}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 font-mono text-sm">
            <Clock className="w-4 h-4 text-[var(--pres-accent)]" />
            <span>{formatTimer(elapsedMs)}</span>
          </div>
          <button
            type="button"
            onClick={toggleTimer}
            className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold cursor-pointer"
          >
            {timerRunning ? 'Pause (T)' : 'Resume (T)'}
          </button>
          <button
            type="button"
            onClick={resetTimer}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset timer
          </button>
          <button
            type="button"
            onClick={requestResync}
            title="Manual resync (R)"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Sync (R)
          </button>
          <button
            type="button"
            onClick={() => document.documentElement.requestFullscreen?.().catch(() => {})}
            aria-label="Fullscreen presenter view"
            className="p-2 rounded-xl bg-white/10 hover:bg-white/15 cursor-pointer"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              if (window.opener) window.close();
              else window.location.href = `/${current + 1}`;
            }}
            aria-label="Close presenter view"
            className="p-2 rounded-xl bg-white/10 hover:bg-red-500/30 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </header>

      {syncStatus === 'unsupported' && (
        <div className="rounded-xl border border-red-500/40 bg-red-500/15 px-4 py-3 text-xs text-red-200">
          BroadcastChannel not supported — this window cannot drive the audience deck.
        </div>
      )}

      {/* Main Split Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 min-h-0">
        {/* Current Slide Card */}
        <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-white/15 bg-[#141721] p-6">
          <div>
            <div className="flex items-center justify-between text-xs font-mono text-[var(--pres-accent)] uppercase">
              <span>Current Slide · {current + 1} / {FLOW_SLIDES.length}</span>
              <span>{activeSlide.code}</span>
            </div>
            <h1 className="font-heading text-2xl md:text-4xl font-bold mt-4 text-white">
              {activeSlide.title}
            </h1>
            {activeSlide.route && (
              <div className="mt-3 inline-block px-3 py-1 rounded-lg bg-white/5 border border-white/10 font-mono text-xs text-sky-400">
                Web Route: {activeSlide.route}
              </div>
            )}
          </div>

          <div className="flex items-center justify-between gap-4 pt-6 border-t border-white/10 mt-6">
            <button
              type="button"
              onClick={() => sendNav('prev')}
              disabled={current <= 0}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 disabled:opacity-35 text-sm font-semibold cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" /> Previous
            </button>
            <span className="text-xs font-mono text-white/50">
              In presenter view: F fullscreen · S notes · Esc exit
            </span>
            <button
              type="button"
              onClick={() => sendNav('next')}
              disabled={current >= FLOW_SLIDES.length - 1}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[var(--pres-accent)] text-black hover:brightness-110 disabled:opacity-35 text-sm font-bold cursor-pointer"
            >
              Next <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Next Up + Speaker Notes */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          <div className="rounded-2xl border border-white/15 bg-[#141721] p-5">
            <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-white/50">
              NEXT UP
            </div>
            {nextSlide ? (
              <div className="mt-2">
                <div className="text-xs font-mono text-[var(--pres-accent)]">
                  Slide {current + 2} · {nextSlide.code}
                </div>
                <div className="font-heading text-lg font-bold mt-1">{nextSlide.title}</div>
              </div>
            ) : (
              <div className="mt-2 text-sm text-white/50">End of presentation</div>
            )}
          </div>

          <div className="flex-1 rounded-2xl border border-white/15 bg-[#141721] p-5 flex flex-col">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <span className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[var(--pres-accent)]">
                <FileText className="w-4 h-4" /> SPEAKER NOTES
              </span>
              <button
                type="button"
                onClick={() => setShowNotes((v) => !v)}
                className="text-xs text-white/60 hover:text-white cursor-pointer"
              >
                {showNotes ? 'Hide (S)' : 'Show (S)'}
              </button>
            </div>
            {showNotes && (
              <p className="mt-4 text-sm md:text-base leading-relaxed text-white/85">
                {SPEAKER_NOTES[current] || 'Present slide cleanly.'}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
