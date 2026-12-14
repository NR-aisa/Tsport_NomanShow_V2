import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MonitorSmartphone, Server, ArrowRight } from 'lucide-react';
import { FE_SLIDES, BE_SLIDES } from '../data/flowTree';
import { presentationEase } from '../lib/presentationMotion';

interface MindMapSlideProps {
  onSelectSlide: (index: number) => void;
  visited: number[];
}

export const MindMapSlide: React.FC<MindMapSlideProps> = ({ onSelectSlide, visited }) => {
  const [hoveredBranch, setHoveredBranch] = useState<'fe' | 'be' | null>(null);

  return (
    <div className="w-full h-full flex flex-col justify-center px-20 py-12 relative overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: presentationEase }}
        className="text-center mb-12"
      >
        <h2 className="font-heading font-bold text-[68px] leading-tight text-white tracking-tight">
          Where Do You Want to Explore?
        </h2>
        <p className="mt-3 text-2xl text-[var(--pres-text-muted)] font-body">
          Pick <span className="text-sky-400 font-semibold">Frontend Experience</span> or{' '}
          <span className="text-[var(--pres-accent)] font-semibold">Backend Engine</span>—or jump directly into any node.
        </p>
      </motion.div>

      <div className="grid grid-cols-12 gap-6 items-center max-w-[1780px] w-full mx-auto relative">
        {/* LEFT BRANCH: FRONTEND */}
        <motion.div
          initial={{ opacity: 0, x: -36 }}
          animate={{
            opacity: hoveredBranch === 'be' ? 0.65 : 1,
            x: 0,
            scale: hoveredBranch === 'fe' ? 1.015 : 1,
          }}
          transition={{ duration: 0.45, delay: 0.35, ease: presentationEase }}
          onMouseEnter={() => setHoveredBranch('fe')}
          onMouseLeave={() => setHoveredBranch(null)}
          className="col-span-5 p-9 rounded-3xl bg-[var(--pres-bg-card)] border border-sky-400/40 shadow-xl transition-shadow"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-13 h-13 rounded-2xl bg-sky-400/15 border border-sky-400/40 flex items-center justify-center text-sky-400">
                <MonitorSmartphone className="w-7 h-7" />
              </div>
              <div>
                <div className="text-sm font-mono uppercase tracking-widest text-sky-400">Track 01</div>
                <h3 className="font-heading font-bold text-[32px] leading-tight text-white">Frontend Experience</h3>
              </div>
            </div>
            <button
              onClick={() => onSelectSlide(FE_SLIDES[0].index)}
              className="px-5 py-2.5 rounded-xl bg-sky-400 text-black font-heading font-bold text-base inline-flex items-center gap-2 hover:brightness-110 transition cursor-pointer"
            >
              Start FE <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-3">
            {FE_SLIDES.map((s, idx) => {
              const isVisited = visited.includes(s.index);
              return (
                <motion.button
                  key={s.index}
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35, delay: 0.48 + idx * 0.06, ease: presentationEase }}
                  whileHover={{ x: 6 }}
                  onClick={() => onSelectSlide(s.index)}
                  className="w-full flex items-center justify-between px-5 py-3.5 rounded-2xl bg-white/[0.04] hover:bg-sky-400/15 border border-white/10 hover:border-sky-400/50 text-left transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-sm text-sky-400 font-bold w-14">{s.code}</span>
                    <span className="text-[19px] font-medium text-white">{s.title}</span>
                  </div>
                  {isVisited && <span className="w-2.5 h-2.5 rounded-full bg-white" title="Visited" />}
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* CENTER ROOT NODE + ANIMATED SVG BRANCH LINES */}
        <div className="col-span-2 flex flex-col items-center justify-center relative h-[340px]">
          <svg
            viewBox="0 0 260 120"
            className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
          >
            <motion.path
              d="M 130 60 C 80 60, 50 60, -20 60"
              fill="none"
              stroke="#38bdf8"
              strokeWidth={hoveredBranch === 'fe' ? 3 : 2}
              strokeOpacity={hoveredBranch === 'be' ? 0.25 : 0.75}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.55, delay: 0.15, ease: presentationEase }}
            />
            <circle r="4" fill="#38bdf8">
              <animateMotion dur="2s" repeatCount="indefinite" path="M 130 60 C 80 60, 50 60, -20 60" />
            </circle>

            <motion.path
              d="M 130 60 C 180 60, 210 60, 280 60"
              fill="none"
              stroke="#FFAE00"
              strokeWidth={hoveredBranch === 'be' ? 3 : 2}
              strokeOpacity={hoveredBranch === 'fe' ? 0.25 : 0.75}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.55, delay: 0.15, ease: presentationEase }}
            />
            <circle r="4" fill="#FFAE00">
              <animateMotion dur="2s" repeatCount="indefinite" path="M 130 60 C 180 60, 210 60, 280 60" />
            </circle>
          </svg>

          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: presentationEase }}
            className="relative z-10 w-52 h-52 rounded-full bg-[#141721] border-2 border-[var(--pres-accent)] shadow-[0_0_40px_var(--pres-accent-glow)] flex flex-col items-center justify-center text-center p-5"
          >
            <motion.div
              animate={{ scale: [1, 1.12, 1], opacity: [0.35, 0.08, 0.35] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-0 rounded-full border-2 border-[var(--pres-accent)] pointer-events-none"
            />
            <img src="/logo.png" alt="T Sports" className="w-16 h-16 object-contain mb-2" />
            <div className="font-heading font-bold text-base text-white leading-tight">NO MAN SHOW</div>
            <div className="text-xs font-mono text-[var(--pres-accent)] mt-1">FLOW HUB</div>
          </motion.div>
        </div>

        {/* RIGHT BRANCH: BACKEND */}
        <motion.div
          initial={{ opacity: 0, x: 36 }}
          animate={{
            opacity: hoveredBranch === 'fe' ? 0.65 : 1,
            x: 0,
            scale: hoveredBranch === 'be' ? 1.015 : 1,
          }}
          transition={{ duration: 0.45, delay: 0.35, ease: presentationEase }}
          onMouseEnter={() => setHoveredBranch('be')}
          onMouseLeave={() => setHoveredBranch(null)}
          className="col-span-5 p-9 rounded-3xl bg-[var(--pres-bg-card)] border border-[var(--pres-accent)]/45 shadow-xl transition-shadow"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-13 h-13 rounded-2xl bg-[var(--pres-accent)]/15 border border-[var(--pres-accent)]/40 flex items-center justify-center text-[var(--pres-accent)]">
                <Server className="w-7 h-7" />
              </div>
              <div>
                <div className="text-sm font-mono uppercase tracking-widest text-[var(--pres-accent)]">Track 02</div>
                <h3 className="font-heading font-bold text-[32px] leading-tight text-white">Backend & Engine</h3>
              </div>
            </div>
            <button
              onClick={() => onSelectSlide(BE_SLIDES[0].index)}
              className="px-5 py-2.5 rounded-xl bg-[var(--pres-accent)] text-black font-heading font-bold text-base inline-flex items-center gap-2 hover:brightness-110 transition cursor-pointer"
            >
              Start BE <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-3">
            {BE_SLIDES.map((s, idx) => {
              const isVisited = visited.includes(s.index);
              return (
                <motion.button
                  key={s.index}
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35, delay: 0.48 + idx * 0.06, ease: presentationEase }}
                  whileHover={{ x: 6 }}
                  onClick={() => onSelectSlide(s.index)}
                  className="w-full flex items-center justify-between px-5 py-3.5 rounded-2xl bg-white/[0.04] hover:bg-[var(--pres-accent)]/15 border border-white/10 hover:border-[var(--pres-accent)]/50 text-left transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-sm text-[var(--pres-accent)] font-bold w-14">{s.code}</span>
                    <span className="text-[19px] font-medium text-white">{s.title}</span>
                  </div>
                  {isVisited && <span className="w-2.5 h-2.5 rounded-full bg-white" title="Visited" />}
                </motion.button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
};
