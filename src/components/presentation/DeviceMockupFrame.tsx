import React from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { presentationEase } from '../../lib/presentationMotion';

interface DeviceMockupFrameProps {
  type?: 'desktop' | 'mobile' | 'tv';
  src?: string;
  videoSrc?: string;
  caption?: string;
  highlightRoute?: string;
  className?: string;
}

export const DeviceMockupFrame: React.FC<DeviceMockupFrameProps> = ({
  type = 'desktop',
  src,
  videoSrc,
  caption,
  highlightRoute,
  className = '',
}) => {
  const isMobile = type === 'mobile';
  const isTV = type === 'tv';

  const mediaClass = isMobile
    ? 'w-full h-auto block'
    : 'w-full object-cover object-top h-auto max-h-[640px]';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.55, ease: presentationEase }}
      className={`flex flex-col items-center ${className}`}
    >
      <div
        className={`relative overflow-hidden bg-[#12141a] shadow-2xl ${
          isMobile
            ? 'rounded-[50px] p-2 w-[430px] border-[3px] border-[#3a3f4b]'
            : isTV
            ? 'rounded-xl p-3 border-2 border-white/15 w-full'
            : 'rounded-2xl p-2.5 border border-white/10 w-full'
        }`}
      >
        {!isMobile && (
          <div className="flex items-center justify-between px-3 py-1.5 mb-2 rounded-lg bg-black/40 border border-white/5">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
            </div>
            {highlightRoute && (
              <span className="text-xs font-mono text-[var(--pres-accent)] tracking-wide">
                {highlightRoute}
              </span>
            )}
            <span className="text-[10px] uppercase tracking-widest text-white/40 flex items-center gap-1">
              {videoSrc && <Play className="w-2.5 h-2.5 text-[var(--pres-accent)] fill-current" />}
              {isTV ? '55" VENUE TV' : 'WEB APP'}
            </span>
          </div>
        )}

        <div
          data-scrollable-frame={isMobile ? 'true' : undefined}
          className={`relative rounded-[40px] bg-black ${
            isMobile
              ? 'h-[820px] overflow-y-auto overflow-x-hidden [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]'
              : 'overflow-hidden'
          }`}
        >
          {isMobile && (
            <div className="sticky top-2.5 left-1/2 -translate-x-1/2 w-24 h-6 rounded-full bg-black border border-white/10 z-20 mx-auto -mb-6 pointer-events-none" />
          )}
          {videoSrc ? (
            <video src={videoSrc} autoPlay loop muted playsInline className={mediaClass} />
          ) : (
            <motion.img
              src={src}
              alt={caption || highlightRoute || 'App preview'}
              initial={{ scale: 1.03 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.0, ease: presentationEase }}
              className={mediaClass}
            />
          )}
        </div>
      </div>
      {caption && (
        <p className="mt-3 text-sm font-medium text-[var(--pres-text-muted)]">{caption}</p>
      )}
    </motion.div>
  );
};
