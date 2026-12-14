import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SkipForward } from 'lucide-react';
import { presentationEase } from '../../lib/presentationMotion';
import { playSlideTransitionSound } from '../../lib/presentationSound';
import { Ball3DCanvas } from './Ball3DCanvas';
import { startBackgroundPreload } from '../../lib/assetPreloader';

interface SmashIntroOverlayProps {
  onComplete: () => void;
}

type IntroPhase = 'video' | 'ball' | 'crash' | 'logo' | 'title' | 'dock';

export const SmashIntroOverlay: React.FC<SmashIntroOverlayProps> = ({ onComplete }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [phase, setPhase] = useState<IntroPhase>('video');

  useEffect(() => {
    startBackgroundPreload();
  }, []);

  const startBallRollout = () => {
    if (phase !== 'video') return;
    setPhase('ball');
  };

  useEffect(() => {
    if (phase !== 'title') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        setPhase('dock');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase]);

  useEffect(() => {
    if (phase === 'ball') {
      // Ball rolls out slowly for 2.2s, then crashes into logo
      const t1 = setTimeout(() => {
        setPhase('crash');
        playSlideTransitionSound();
      }, 2200);
      return () => clearTimeout(t1);
    }
    if (phase === 'crash') {
      const t2 = setTimeout(() => {
        setPhase('logo');
      }, 420);
      return () => clearTimeout(t2);
    }
    if (phase === 'logo') {
      const t3 = setTimeout(() => {
        setPhase('title');
        playSlideTransitionSound();
      }, 650);
      return () => clearTimeout(t3);
    }
    if (phase === 'dock') {
      const t5 = setTimeout(() => {
        onComplete();
      }, 650);
      return () => clearTimeout(t5);
    }
  }, [phase, onComplete]);

  const handleTimeUpdate = () => {
    const v = videoRef.current;
    if (!v || !v.duration || phase !== 'video') return;
    const cutPoint = Math.min(5.6, v.duration * 0.56);
    if (v.currentTime >= cutPoint) {
      v.pause();
      startBallRollout();
    }
  };

  const showVideo = phase === 'video' || phase === 'ball';

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: phase === 'dock' ? 0 : 1 }}
        transition={{ duration: 0.6, ease: presentationEase }}
        onClick={() => {
          if (phase === 'title') setPhase('dock');
        }}
        className={`fixed inset-0 z-[200] bg-[#0d0e12] flex items-center justify-center overflow-hidden ${
          phase === 'title' ? 'cursor-pointer' : ''
        }`}
      >
        {showVideo && (
          <motion.video
            ref={videoRef}
            src="/videos/smash-intro.mp4"
            preload="auto"
            autoPlay
            muted
            playsInline
            onLoadStart={() => startBackgroundPreload()}
            onTimeUpdate={handleTimeUpdate}
            onEnded={startBallRollout}
            animate={
              phase === 'ball'
                ? { x: -160, opacity: 0, filter: 'brightness(0.1)' }
                : { x: 0, opacity: 1, filter: 'brightness(1)' }
            }
            transition={{ duration: 0.35, ease: presentationEase }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}

        {(phase === 'ball' || phase === 'crash') && (
          <motion.div
            animate={
              phase === 'crash'
                ? { scale: 0.35, opacity: 0, rotate: 180 }
                : { scale: 1, opacity: 1, rotate: 0 }
            }
            transition={{ duration: 0.42, ease: presentationEase }}
            className="absolute inset-0 z-10 pointer-events-none"
          >
            <Ball3DCanvas />
          </motion.div>
        )}

        {phase === 'crash' && (
          <motion.div
            initial={{ scale: 0.3, opacity: 0.9 }}
            animate={{ scale: 1.8, opacity: 0 }}
            transition={{ duration: 0.42, ease: presentationEase }}
            className="absolute w-56 h-56 rounded-full bg-[radial-gradient(circle,#FFAE00_0%,rgba(255,174,0,0.4)_50%,transparent_75%)] z-20 pointer-events-none"
          />
        )}

        {(phase === 'crash' || phase === 'logo' || phase === 'title' || phase === 'dock') && (
          <motion.div
            initial={{ scale: 1.08, y: 0 }}
            animate={
              phase === 'dock'
                ? { scale: 0.72, y: -220, opacity: 0 }
                : { scale: 1, y: 0, opacity: 1 }
            }
            transition={{ duration: 0.65, ease: presentationEase }}
            className="relative z-20 flex flex-col items-center text-center"
          >
            <motion.div
              initial={{ scale: 0.25, opacity: 0, rotate: -90 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ duration: 0.5, ease: presentationEase }}
              className="w-32 h-32 rounded-3xl bg-[#141721] border border-[#FFAE00]/45 flex items-center justify-center shadow-[0_0_20px_rgba(255,174,0,0.16)] mb-8 overflow-hidden p-3"
            >
              <img src="/logo.png" alt="NOman Show Logo" className="w-full h-full object-contain" />
            </motion.div>

            {(phase === 'title' || phase === 'dock') && (
              <motion.h1
                initial={{ opacity: 0, y: 24, letterSpacing: '0.12em' }}
                animate={{ opacity: 1, y: 0, letterSpacing: '-0.02em' }}
                transition={{ duration: 0.55, ease: presentationEase }}
                className="font-cover font-extrabold text-7xl tracking-tight drop-shadow-[0_4px_12px_rgba(37,99,235,0.28)]"
              >
                <span className="text-white">T SPORTS </span>
                <span className="animate-blue-text">NO MAN SHOW</span>
              </motion.h1>
            )}
          </motion.div>
        )}

        <button
          onClick={onComplete}
          className="absolute bottom-8 right-8 z-30 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/70 hover:bg-black/90 border border-white/20 text-white/85 text-sm font-medium backdrop-blur-md cursor-pointer transition"
        >
          Skip Intro <SkipForward className="w-4 h-4 text-[var(--pres-accent)]" />
        </button>
      </motion.div>
    </AnimatePresence>
  );
};
