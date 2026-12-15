import React from 'react';
import { motion } from 'framer-motion';
import { Ticket, QrCode, Zap, MonitorPlay, MapPin, Mail, Phone, CalendarCheck } from 'lucide-react';
import { fadeUp } from '../lib/presentationMotion';
import { DeviceMockupFrame } from '../components/presentation/DeviceMockupFrame';
import { KineticCallout } from '../components/presentation/KineticCallout';
import { GuardrailBadge } from '../components/presentation/GuardrailBadge';
import { LiveRouteLink } from '../components/presentation/LiveRouteLink';
import { playSlideTransitionSound } from '../lib/presentationSound';

export const Slide06WalkInFlow: React.FC = () => (
  <div className="w-full h-full grid grid-cols-12 gap-10 items-center px-20 py-14">
    <div className="col-span-6 space-y-6">
      <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0.05} className="inline-flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-[var(--pres-accent)]">
        <Ticket className="w-4 h-4" /> 05 • Walk-In / Non-Registered Guest
        <LiveRouteLink variant="header-link" route="/plan?mode=walkin" label="/plan" />
      </motion.div>
      <motion.h2 variants={fadeUp} initial="hidden" animate="visible" custom={0.12} className="font-heading font-bold text-5xl text-white leading-tight">
        Instant 3-Hour Session Pass
      </motion.h2>
      <div className="space-y-4">
        <KineticCallout stepNumber="01" title="Zero-Account Entry" detail="Guests skip registration and land directly on /plan?mode=walkin." delay={0.2} route="/plan?mode=walkin" routeLabel="/plan" />
        <KineticCallout stepNumber="02" title="Flat RM 17 / 3 Hours Pass" detail="Single-visit pass at RM 17 / 3 hrs—or join Monthly Membership (RM 90/mo + RM 0.90/check-in)." delay={0.3} />
        <KineticCallout stepNumber="03" title="Direct to DuitNow QR" detail="Seamless checkout into Digital Turnstile Pass without friction." delay={0.4} route="/payment" routeLabel="/payment" />
      </div>
    </div>
    <div className="col-span-6 flex justify-center">
      <DeviceMockupFrame type="mobile" src="/captures/mobile-plan-walkin.png" caption="Scrollable Mobile View (/plan?mode=walkin)" />
    </div>
  </div>
);

export const Slide07AccessGuardrails: React.FC = () => (
  <div className="w-full h-full grid grid-cols-12 gap-10 items-center px-20 py-14">
    <div className="col-span-5 space-y-5">
      <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0.05} className="inline-flex items-center gap-3 flex-wrap text-sm font-bold uppercase tracking-widest text-[var(--pres-accent)]">
        <QrCode className="w-4 h-4" /> 06 • Smart Access & Guardrails
        <LiveRouteLink variant="header-link" route="/payment" label="/payment" />
        <LiveRouteLink variant="header-link" route="/pass" label="/pass" />
      </motion.div>
      <motion.h2 variants={fadeUp} initial="hidden" animate="visible" custom={0.12} className="font-heading font-bold text-5xl text-white leading-tight">
        Automated Payment & Gate Unlock
      </motion.h2>
      <GuardrailBadge variant="danger" title="Outstanding Fine Block" description="Players with unpaid fines (outstandingFine > 0) are blocked at /plan until settled." route="/plan" routeLabel="/plan" />
      <GuardrailBadge variant="warning" title="5-Min Timer & 3-Attempt Lockout" description="DuitNow QR / Stripe checkout enforces a 5-minute countdown and 3-attempt safety lock." route="/payment" routeLabel="/payment" />
      <GuardrailBadge variant="success" title="Digital Turnstile Pass (/pass)" description="Generates QR + gateRoomCode and triggers toggleGateUnlock() at the door." route="/pass" routeLabel="/pass" />
    </div>
    <div className="col-span-7 grid grid-cols-2 gap-6">
      <DeviceMockupFrame type="mobile" src="/captures/mobile-payment.png" caption="Mobile Payment (/payment)" />
      <DeviceMockupFrame type="mobile" src="/captures/mobile-pass.png" caption="Mobile Turnstile Pass (/pass)" />
    </div>
  </div>
);

export const Slide08PlayArena: React.FC = () => {
  const [activeScreen, setActiveScreen] = React.useState('/captures/mobile-path.png');

  const items = [
    {
      step: '01',
      title: 'Arena Mastery Path (/path)',
      detail: 'Sub-level rings, daily quests, practice drills, XP store, and live progression.',
      route: '/path',
      screen: '/captures/mobile-path.png',
    },
    {
      step: '02',
      title: 'Live Court Radar (/tables)',
      detail: 'Filter Free / Occupied courts per branch; claiming a table triggers 500 Lux IoT lighting.',
      route: '/tables',
      screen: '/captures/mobile-tables.png',
    },
    {
      step: '03',
      title: 'Mobile Navbar & Menu',
      detail: 'Quick-access navigation to Courts, Challenges, Path, XP Store, and Profile.',
      route: '/challenges',
      screen: '/captures/mobile-navbar.png',
    },
  ];

  return (
    <div className="w-full h-full grid grid-cols-12 gap-10 items-center px-20 py-14">
      <div className="col-span-6 space-y-6">
        <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0.05} className="inline-flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-[var(--pres-accent)]">
          <Zap className="w-4 h-4" /> 07 • Play, Gamification & Navigation
          <LiveRouteLink variant="header-link" route="/path" label="/path" />
        </motion.div>
        <motion.h2 variants={fadeUp} initial="hidden" animate="visible" custom={0.12} className="font-heading font-bold text-5xl text-white leading-tight">
          IoT Courts, XP & Navigation
        </motion.h2>
        <div className="space-y-4">
          {items.map((item) => {
            const isActive = activeScreen === item.screen;
            return (
              <div
                key={item.step}
                onMouseEnter={() => setActiveScreen(item.screen)}
                onFocus={() => setActiveScreen(item.screen)}
                onClick={() => setActiveScreen(item.screen)}
                className={`cursor-pointer flex items-stretch overflow-hidden rounded-2xl border transition-colors duration-200 ${
                  isActive
                    ? 'bg-[var(--pres-bg-card)] border-[var(--pres-accent)] shadow-[0_0_24px_var(--pres-accent-glow)]'
                    : 'bg-[var(--pres-bg-card)] border-white/10 hover:border-white/30'
                }`}
              >
                <div className="flex-1 min-w-0 flex items-start gap-4 p-5">
                  <div className="shrink-0 w-11 h-11 rounded-xl bg-[var(--pres-accent)]/15 border border-[var(--pres-accent)]/40 flex items-center justify-center font-heading font-bold text-lg text-[var(--pres-accent)]">
                    {item.step}
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-heading font-bold text-xl text-white mb-1">{item.title}</h4>
                    <p className="text-base text-[var(--pres-text-muted)] leading-relaxed">{item.detail}</p>
                  </div>
                </div>
                <LiveRouteLink variant="card-bay" route={item.route} label={item.route} />
              </div>
            );
          })}
        </div>
      </div>
      <div className="col-span-6 flex justify-center">
        <DeviceMockupFrame type="mobile" src={activeScreen} caption="Hover any card to switch screen • Scroll to explore" />
      </div>
    </div>
  );
};

export const Slide09CommandTV: React.FC = () => (
  <div className="w-full h-full flex flex-col justify-center px-20 py-14">
    <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0.05} className="inline-flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-[var(--pres-accent)] mb-2">
      <MonitorPlay className="w-4 h-4" /> 08 • Venue Command & 55" Broadcast
      <LiveRouteLink variant="header-link" route="/admin" label="/admin" />
      <LiveRouteLink variant="header-link" route="/tv" label="/tv" />
    </motion.div>
    <motion.h2 variants={fadeUp} initial="hidden" animate="visible" custom={0.12} className="font-heading font-bold text-5xl text-white mb-10">
      Full Operator Control & Live TV Mode
    </motion.h2>
    <div className="grid grid-cols-2 gap-10 items-start">
      <DeviceMockupFrame type="desktop" src="/captures/admin.png" highlightRoute="/admin" caption="Admin Command — IoT Lights, Fines, XP, Refunds & Dynamic Settings" />
      <DeviceMockupFrame type="tv" src="/captures/tv.png" highlightRoute="/tv" caption='55" Venue TV Broadcast — Live Leaderboard & Announcements' />
    </div>
  </div>
);

const liquidWavePoints = (level: number, phase: number): string[] => {
  const pts: string[] = [];
  for (let x = 0; x <= 100; x += 5) {
    const waveAmp = level <= 0 || level >= 100 ? 0 : 5;
    const y = level + Math.sin((x / 100) * Math.PI * 3 + phase) * waveAmp;
    pts.push(`${x}% ${y.toFixed(2)}%`);
  }
  return pts;
};

const liquidButtonPolygon = (level: number, phase: number): string => {
  const pts = liquidWavePoints(level, phase);
  return `polygon(${pts.join(', ')}, 100% 105%, 0% 105%)`;
};

const liquidInverseButtonPolygon = (level: number, phase: number): string => {
  const pts = liquidWavePoints(level, phase);
  return `polygon(0% -5%, 100% -5%, ${[...pts].reverse().join(', ')})`;
};

const LIQUID_IDLE_CLIP = liquidButtonPolygon(104, 0);
const LIQUID_INVERSE_IDLE_CLIP = liquidInverseButtonPolygon(104, 0);

const LIQUID_RISE_FRAMES = Array.from({ length: 14 }, (_, i) => {
  const progress = i / 13;
  return liquidButtonPolygon(104 - 108 * progress, progress * Math.PI * 4);
});

const LIQUID_INVERSE_RISE_FRAMES = Array.from({ length: 14 }, (_, i) => {
  const progress = i / 13;
  return liquidInverseButtonPolygon(104 - 108 * progress, progress * Math.PI * 4);
});

const LiquidWaterButton: React.FC<{
  href: string;
  label: string;
  onClickSound?: () => void;
}> = ({ href, label, onClickSound }) => {
  const [hovered, setHovered] = React.useState(false);

  const renderContent = (isWhite: boolean) => (
    <span
      className={`inline-flex items-center justify-center gap-2.5 ${
        isWhite ? 'text-white' : 'text-[#0b0b0e]'
      }`}
      style={
        isWhite
          ? { textShadow: '0 1px 1px rgba(120, 60, 0, 0.45), 0 2px 5px rgba(90, 42, 0, 0.25)' }
          : undefined
      }
    >
      <span>{label}</span>
    </span>
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      onClick={() => onClickSound?.()}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className="relative overflow-hidden inline-flex items-center justify-center bg-white text-[#0b0b0e] font-heading transition-all active:scale-95 border border-white/85 hover:border-[#FFAD01] cursor-pointer px-8 py-3.5 rounded-xl text-[20px] font-bold"
      style={{
        boxShadow: hovered
          ? '0 10px 28px rgba(255, 173, 1, 0.38)'
          : '0 8px 24px rgba(255, 255, 255, 0.16)',
      }}
    >
      <span className="opacity-0 select-none inline-flex items-center justify-center gap-2.5">
        <span>{label}</span>
      </span>

      <motion.span
        aria-hidden="true"
        initial={{ clipPath: LIQUID_INVERSE_IDLE_CLIP }}
        animate={{
          clipPath: hovered ? LIQUID_INVERSE_RISE_FRAMES : LIQUID_INVERSE_IDLE_CLIP,
        }}
        transition={{
          duration: hovered ? 0.65 : 0.38,
          ease: [0.25, 1, 0.5, 1],
        }}
        className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
      >
        {renderContent(false)}
      </motion.span>

      <motion.span
        aria-hidden="true"
        initial={{ clipPath: LIQUID_IDLE_CLIP }}
        animate={{
          clipPath: hovered ? LIQUID_RISE_FRAMES : LIQUID_IDLE_CLIP,
        }}
        transition={{
          duration: hovered ? 0.65 : 0.38,
          ease: [0.25, 1, 0.5, 1],
        }}
        className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
        style={{
          background:
            'linear-gradient(180deg, #FFE066 0%, #FFAD01 45%, #E69300 100%)',
        }}
      >
        {renderContent(true)}
      </motion.span>
    </a>
  );
};

export const Slide10ShowcaseClose: React.FC<{ onRestart: () => void }> = () => (
  <div className="relative w-[1920px] h-[1080px] overflow-hidden text-white font-sans flex items-center justify-center">
    <div className="relative z-10 w-full max-w-[1320px] px-12 flex items-center justify-center gap-24">
      {/* LEFT: QR Code Card */}
      <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0.08} className="flex flex-col items-center gap-5 shrink-0">
        <div className="p-4 rounded-[30px] bg-[#141418] border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.75)]">
          <div className="bg-white rounded-[22px] p-5">
            <img
              src="/qr-code.png"
              alt="QR code to connect with RiseupAsia"
              className="w-[420px] h-[420px] object-contain block"
            />
          </div>
        </div>
        <span className="text-[20px] text-white/50 font-medium tracking-wide">
          Scan to connect
        </span>
      </motion.div>

      {/* RIGHT: RiseupAsia Contact Info & Direct Actions */}
      <div className="flex flex-col justify-center">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.05}
          className="text-[16px] font-mono font-semibold tracking-[0.28em] uppercase text-white/50 mb-3"
        >
          LET&apos;S BUILD TOGETHER
        </motion.div>

        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.1}
          className="font-heading text-[64px] font-black tracking-tight leading-none mb-4"
        >
          <span className="text-white">Riseup</span>
          <span className="text-[var(--pres-accent)]">Asia</span>
        </motion.h1>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.14}
          className="w-20 h-[4px] rounded-full bg-[var(--pres-accent)] mb-6"
        />

        <div className="space-y-6 mb-10">
          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0.18} className="flex items-start gap-5">
            <div className="w-12 h-12 rounded-xl bg-[var(--pres-accent)]/15 border border-[var(--pres-accent)]/30 text-[var(--pres-accent)] flex items-center justify-center shrink-0">
              <MapPin className="w-6 h-6" />
            </div>
            <div className="text-[22px] text-white/80 leading-snug font-normal">
              30 N Gould St, STE R, Sheridan,
              <br />
              Wyoming 82801, United States
            </div>
          </motion.div>

          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0.24} className="flex items-center gap-5">
            <div className="w-12 h-12 rounded-xl bg-[var(--pres-accent)]/15 border border-[var(--pres-accent)]/30 text-[var(--pres-accent)] flex items-center justify-center shrink-0">
              <Mail className="w-6 h-6" />
            </div>
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=info@riseup-asia.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[22px] text-white/80 hover:text-[var(--pres-accent)] transition-colors"
            >
              info@riseup-asia.com
            </a>
          </motion.div>

          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0.30} className="flex items-center gap-5">
            <div className="w-12 h-12 rounded-xl bg-[var(--pres-accent)]/15 border border-[var(--pres-accent)]/30 text-[var(--pres-accent)] flex items-center justify-center shrink-0">
              <Phone className="w-6 h-6" />
            </div>
            <LiquidWaterButton
              href="https://call.rasia.pro/riseup-offical-v1"
              label="Call Now"
              onClickSound={() => playSlideTransitionSound()}
            />
          </motion.div>

          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0.36} className="flex items-center gap-5">
            <div className="w-12 h-12 rounded-xl bg-[var(--pres-accent)]/15 border border-[var(--pres-accent)]/30 text-[var(--pres-accent)] flex items-center justify-center shrink-0">
              <CalendarCheck className="w-6 h-6" />
            </div>
            <LiquidWaterButton
              href="https://meet.rasia.pro/intro-call"
              label="Schedule a Call"
              onClickSound={() => playSlideTransitionSound()}
            />
          </motion.div>
        </div>

        <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0.42} className="flex items-center gap-6 text-white/50">
          <a
            href="https://www.linkedin.com/company/riseup-asia/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="RiseupAsia LinkedIn"
            className="hover:text-[var(--pres-accent)] transition-colors"
          >
            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
          </a>
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=info@riseup-asia.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Email RiseupAsia"
            className="hover:text-[var(--pres-accent)] transition-colors"
          >
            <Mail className="w-8 h-8" strokeWidth={1.75} />
          </a>
          <a
            href="https://github.com/riseup-asia"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="RiseupAsia GitHub"
            className="hover:text-[var(--pres-accent)] transition-colors"
          >
            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
          </a>
        </motion.div>
      </div>
    </div>
  </div>
);
