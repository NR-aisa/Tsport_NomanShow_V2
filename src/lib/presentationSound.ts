const SOUND_STORAGE_KEY = 'riseup-presentation-sound';
const VOLUME_STORAGE_KEY = 'riseup.soundVolume';

let audioCtx: AudioContext | null = null;
let globalReducedMotion = false;
let lastSoundPlayedAt = 0;
const listeners = new Set<(state: { muted: boolean; volume: number }) => void>();

function readInitialMuted(): boolean {
  if (typeof window === 'undefined') return false;
  const val = localStorage.getItem(SOUND_STORAGE_KEY);
  return val === 'false';
}

function readInitialVolume(): number {
  if (typeof window === 'undefined') return 100;
  const raw = localStorage.getItem(VOLUME_STORAGE_KEY);
  if (raw === null) return readInitialMuted() ? 0 : 100;
  const parsed = parseInt(raw, 10);
  return Number.isNaN(parsed) ? 100 : Math.max(0, Math.min(100, parsed));
}

let cachedMuted = readInitialMuted();
let cachedVolume = readInitialVolume();

function notify() {
  const snapshot = { muted: cachedMuted, volume: cachedVolume };
  listeners.forEach((fn) => fn(snapshot));
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function setGlobalReducedMotion(reduce: boolean): void {
  globalReducedMotion = reduce;
}

export function isMotionReduced(): boolean {
  if (globalReducedMotion) return true;
  if (
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  ) {
    return true;
  }
  return false;
}

export function isSoundEnabled(): boolean {
  return !cachedMuted && cachedVolume > 0;
}

export function isSoundMuted(): boolean {
  return cachedMuted;
}

export function getSoundVolume(): number {
  return cachedVolume;
}

export function subscribeSound(
  cb: (state: { muted: boolean; volume: number }) => void
): () => void {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

export function setSoundMuted(muted: boolean): boolean {
  cachedMuted = muted;
  if (!muted && cachedVolume === 0) {
    cachedVolume = 100;
    try {
      localStorage.setItem(VOLUME_STORAGE_KEY, '100');
    } catch {}
  }
  try {
    localStorage.setItem(SOUND_STORAGE_KEY, String(!muted));
  } catch {}
  notify();
  return !cachedMuted && cachedVolume > 0;
}

export function setSoundVolume(volumePercent: number): void {
  const clamped = Math.max(0, Math.min(100, Math.round(volumePercent)));
  cachedVolume = clamped;
  cachedMuted = clamped === 0;
  try {
    localStorage.setItem(VOLUME_STORAGE_KEY, String(clamped));
    localStorage.setItem(SOUND_STORAGE_KEY, String(!cachedMuted));
  } catch {}
  notify();
}

export function toggleSound(): boolean {
  return setSoundMuted(!cachedMuted);
}

/** Next slide audio cue (< 0.5s with ducking throttle). */
export function playSlideTransitionSound(bypassMute = false) {
  if (!bypassMute && !isSoundEnabled()) return;
  const nowMs = Date.now();
  if (!bypassMute && nowMs - lastSoundPlayedAt < 90) return;
  lastSoundPlayedAt = nowMs;

  const ctx = getAudioContext();
  if (!ctx) return;
  const gainScale = bypassMute && cachedVolume === 0 ? 1 : Math.max(0.05, cachedVolume / 100);
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(320, now);
  osc.frequency.exponentialRampToValueAtTime(520, now + 0.09);
  gain.gain.setValueAtTime(0.04 * gainScale, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.12);
}

/** Distinct Prev slide audio cue (< 0.5s descending pitch). */
export function playPrevSlideSound() {
  if (!isSoundEnabled()) return;
  const nowMs = Date.now();
  if (nowMs - lastSoundPlayedAt < 90) return;
  lastSoundPlayedAt = nowMs;

  const ctx = getAudioContext();
  if (!ctx) return;
  const gainScale = Math.max(0.05, cachedVolume / 100);
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(460, now);
  osc.frequency.exponentialRampToValueAtTime(280, now + 0.09);
  gain.gain.setValueAtTime(0.035 * gainScale, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.12);
}

/** Synthesised cinematic whoosh on camera fullscreen/stage exit (respects mute, volume & reduced-motion). */
export function playCameraExitWhoosh() {
  if (!isSoundEnabled() || isMotionReduced()) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const gainScale = Math.max(0.05, cachedVolume / 100);
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(480, now);
  osc.frequency.exponentialRampToValueAtTime(140, now + 0.18);
  gain.gain.setValueAtTime(0.06 * gainScale, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.2);
}
