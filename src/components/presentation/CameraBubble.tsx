import React, { useEffect, useRef, useState } from 'react';
import {
  X,
  Maximize2,
  Minimize2,
  Plus,
  Minus,
  Circle,
  Square,
  Sparkles,
  ChevronDown,
  Focus,
} from 'lucide-react';

export type CameraMode = 'on' | 'tray' | 'fullscreen' | 'stage';
export type CameraShape = 'rect' | 'circle';

export const CAMERA_SIZE_STEPS = [
  { label: 'S', width: 240, height: 135, circleSize: 160 },
  { label: 'M', width: 320, height: 180, circleSize: 220 },
  { label: 'L', width: 480, height: 270, circleSize: 300 },
  { label: 'XL', width: 720, height: 405, circleSize: 400 },
] as const;

interface CameraBubbleProps {
  stream: MediaStream;
  mode?: CameraMode;
  sizeIndex?: number;
  shape?: CameraShape;
  halo?: boolean;
  autoFrame?: boolean;
  cinematicIdx?: number;
  onClose: () => void;
  onToggleMinimize: () => void;
  onStepSizeUp: () => void;
  onStepSizeDown: () => void;
  onToggleShape: () => void;
  onToggleHalo: () => void;
  onToggleAutoFrame: () => void;
  onToggleFullscreenMode: () => void;
}

/**
 * Presenter webcam overlay bubble (implements spec §12 & §15).
 * Supports floating draggable sizes (S/M/L/XL via +/-), circle/rectangle frame (O),
 * minimise tray (M), fullscreen/stage (P / 1), auto-frame zoom (Shift+F / F), and vignette halo (H).
 */
export const CameraBubble: React.FC<CameraBubbleProps> = ({
  stream,
  mode = 'on',
  sizeIndex = 1,
  shape = 'rect',
  halo = false,
  autoFrame = false,
  cinematicIdx = 0,
  onClose,
  onToggleMinimize,
  onStepSizeUp,
  onStepSizeDown,
  onToggleShape,
  onToggleHalo,
  onToggleAutoFrame,
  onToggleFullscreenMode,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [playFailed, setPlayFailed] = useState(false);
  const dragRef = useRef<{ startX: number; startY: number; origX: number; origY: number } | null>(null);

  useEffect(() => {
    setPlayFailed(false);
    const v = videoRef.current;
    if (v) {
      v.srcObject = stream;
      v.play().catch(() => setPlayFailed(true));
    }
    return () => {
      if (v) v.srcObject = null;
    };
  }, [stream, mode]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (mode === 'fullscreen' || mode === 'stage') return;
    if ((e.target as HTMLElement).closest('button')) return;
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: offset.x,
      origY: offset.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d) return;
    setOffset({
      x: d.origX + e.clientX - d.startX,
      y: d.origY + e.clientY - d.startY,
    });
  };

  const onPointerUp = () => {
    dragRef.current = null;
  };

  const clampedIdx = Math.max(0, Math.min(CAMERA_SIZE_STEPS.length - 1, sizeIndex));
  const step = CAMERA_SIZE_STEPS[clampedIdx];
  const isFullscreenOrStage = mode === 'fullscreen' || mode === 'stage';
  const isTray = mode === 'tray';
  const isCircle = shape === 'circle' && !isFullscreenOrStage;

  // Compact tray chip when soft-minimised (M)
  if (isTray) {
    return (
      <div
        className="fixed bottom-16 right-6 z-[300] pointer-events-auto select-none flex items-center gap-2 rounded-full bg-[#141721]/95 border border-white/20 px-3.5 py-2 shadow-2xl backdrop-blur-md"
        data-webcam-surface="tray"
        aria-label="Camera minimised tray"
      >
        <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
        <button
          type="button"
          onClick={onToggleMinimize}
          className="text-[12px] font-semibold text-white hover:text-[var(--pres-accent)] transition-colors cursor-pointer"
          title="Restore camera (M)"
        >
          Restore camera
        </button>
        <button
          type="button"
          onClick={onClose}
          aria-label="Stop camera"
          title="Stop camera (I)"
          className="ml-1 flex h-5 w-5 items-center justify-center rounded-full text-white/60 hover:bg-white/10 hover:text-white cursor-pointer"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    );
  }

  const surfaceWidth = isFullscreenOrStage
    ? mode === 'stage'
      ? '100vw'
      : 'min(92vw, 1280px)'
    : isCircle
      ? `${step.circleSize}px`
      : `${step.width}px`;

  const surfaceHeight = isFullscreenOrStage
    ? mode === 'stage'
      ? '100vh'
      : 'min(84vh, 720px)'
    : isCircle
      ? `${step.circleSize}px`
      : `${step.height}px`;

  const cinematicFrameClass =
    cinematicIdx === 1
      ? 'border-2 border-[var(--pres-accent)] shadow-[0_0_50px_var(--pres-accent-glow)]'
      : cinematicIdx === 2
        ? 'border-2 border-white/40 ring-4 ring-white/10 shadow-[0_28px_80px_rgba(0,0,0,0.85)]'
        : halo
          ? 'border-2 border-[var(--pres-accent)] shadow-[0_0_45px_var(--pres-accent-glow),0_20px_60px_rgba(0,0,0,0.75)]'
          : 'border border-white/20 shadow-[0_20px_60px_rgba(0,0,0,0.6)]';

  const controlPill = (
    <div
      className={`${
        isFullscreenOrStage
          ? 'fixed top-4 right-4 z-[330] opacity-100'
          : 'absolute bottom-0 translate-y-1/2 left-1/2 -translate-x-1/2 z-30 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100'
      } flex items-center gap-0.5 whitespace-nowrap rounded-full bg-black/85 px-2 py-1 backdrop-blur-md border border-white/20 shadow-[0_8px_24px_rgba(0,0,0,0.65)] transition-opacity duration-200`}
    >
      {!isFullscreenOrStage && (
        <>
          <button
            type="button"
            onClick={onStepSizeDown}
            disabled={clampedIdx <= 0}
            aria-label="Zoom camera out"
            title="Decrease camera size (-)"
            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white/80 hover:bg-white/15 hover:text-white disabled:opacity-35 cursor-pointer"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <span className="px-1 text-[10px] font-mono font-bold text-[var(--pres-accent)] select-none">
            {step.label}
          </span>
          <button
            type="button"
            onClick={onStepSizeUp}
            disabled={clampedIdx >= CAMERA_SIZE_STEPS.length - 1}
            aria-label="Zoom camera in"
            title="Increase camera size (+)"
            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white/80 hover:bg-white/15 hover:text-white disabled:opacity-35 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
          <span className="mx-0.5 h-3.5 w-px bg-white/15 shrink-0" />
          <button
            type="button"
            onClick={onToggleShape}
            aria-label="Toggle circle frame"
            title="Toggle circle/rectangle frame (O)"
            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white/80 hover:bg-white/15 hover:text-white cursor-pointer"
          >
            {isCircle ? <Square className="h-3 w-3" /> : <Circle className="h-3 w-3" />}
          </button>
        </>
      )}
      <button
        type="button"
        onClick={onToggleAutoFrame}
        aria-label="Toggle auto-frame face zoom"
        title="Auto-frame face zoom (Shift+F / F)"
        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-colors cursor-pointer ${
          autoFrame
            ? 'text-[var(--pres-accent)] bg-white/15'
            : 'text-white/80 hover:bg-white/15 hover:text-white'
        }`}
      >
        <Focus className="h-3 w-3" />
      </button>
      <button
        type="button"
        onClick={onToggleHalo}
        aria-label="Toggle halo glow"
        title="Toggle vignette halo (H)"
        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-colors cursor-pointer ${
          halo
            ? 'text-[var(--pres-accent)] bg-white/15'
            : 'text-white/80 hover:bg-white/15 hover:text-white'
        }`}
      >
        <Sparkles className="h-3 w-3" />
      </button>
      <button
        type="button"
        onClick={onToggleMinimize}
        aria-label="Minimise camera"
        title="Minimise camera (M)"
        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white/80 hover:bg-white/15 hover:text-white cursor-pointer"
      >
        <ChevronDown className="h-3.5 w-3.5" />
      </button>
      <button
        type="button"
        onClick={onToggleFullscreenMode}
        aria-label={isFullscreenOrStage ? 'Exit camera fullscreen' : 'Camera fullscreen'}
        title={isFullscreenOrStage ? 'Exit camera fullscreen ([ or Esc)' : 'Camera fullscreen (P)'}
        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white/80 hover:bg-white/15 hover:text-white cursor-pointer"
      >
        {isFullscreenOrStage ? (
          <Minimize2 className="h-3.5 w-3.5" />
        ) : (
          <Maximize2 className="h-3.5 w-3.5" />
        )}
      </button>
      <button
        type="button"
        onClick={onClose}
        aria-label="Stop camera"
        title="Stop camera (I)"
        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white/80 hover:bg-red-500/80 hover:text-white cursor-pointer"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );

  return (
    <div
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      data-webcam-surface={mode}
      aria-label="Camera preview"
      className={
        isFullscreenOrStage
          ? 'fixed inset-0 z-[320] flex items-center justify-center bg-black/80 backdrop-blur-md pointer-events-auto select-none'
          : 'fixed z-[300] cursor-grab active:cursor-grabbing select-none pointer-events-auto group'
      }
      style={
        isFullscreenOrStage
          ? undefined
          : {
              right: Math.max(24, 24 - offset.x),
              bottom: Math.max(24, 96 - offset.y),
              padding: halo ? '14px' : '0px',
              borderRadius: isCircle ? '9999px' : '24px',
              background: halo
                ? 'radial-gradient(circle, var(--pres-accent-glow) 0%, rgba(0,0,0,0) 72%)'
                : undefined,
            }
      }
    >
      <div className="relative inline-block">
        <div
          className={`relative overflow-hidden bg-black transition-[width,height,border-radius] duration-200 ${
            isCircle ? 'rounded-full' : mode === 'stage' ? 'rounded-none' : 'rounded-2xl'
          } ${cinematicFrameClass}`}
          style={{ width: surfaceWidth, height: surfaceHeight }}
        >
          <video
            ref={videoRef}
            autoPlay
            muted
            playsInline
            className={`h-full w-full object-cover pointer-events-none transition-transform duration-300 ${
              autoFrame ? '-scale-x-[1.22] scale-y-[1.22]' : '-scale-x-100'
            }`}
          />

          {playFailed && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/70 px-4 text-center text-[13px] text-white/80">
              Video preview failed to start
            </div>
          )}

          <div
            className={`pointer-events-none absolute flex items-center gap-1.5 transition-opacity duration-200 ${
              isFullscreenOrStage
                ? 'bottom-4 left-5 opacity-100'
                : isCircle
                  ? 'bottom-3 left-1/2 -translate-x-1/2 group-hover:opacity-0 group-focus-within:opacity-0'
                  : 'bottom-2 left-3 group-hover:opacity-0 group-focus-within:opacity-0'
            }`}
          >
            <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-[11px] font-semibold uppercase tracking-wider text-white/75 drop-shadow whitespace-nowrap">
              {autoFrame ? 'Auto-frame' : 'Camera on'}
            </span>
          </div>
        </div>

        {/* Rendered outside overflow-hidden frame so circle mode never slices off control buttons */}
        {controlPill}
      </div>
    </div>
  );
};
