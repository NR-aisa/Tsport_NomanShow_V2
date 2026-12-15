import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, UserCheck, UserPlus, Sparkles, Zap, Trophy } from 'lucide-react';
import { fadeUp } from '../lib/presentationMotion';
import { DeviceMockupFrame } from '../components/presentation/DeviceMockupFrame';
import { IPhone3DMockup } from '../components/presentation/IPhone3DMockup';
import { KineticCallout } from '../components/presentation/KineticCallout';
import { LiveRouteLink } from '../components/presentation/LiveRouteLink';

export const Slide01Cover: React.FC<{ onStart?: () => void }> = ({ onStart }) => (
  <div className="w-full h-full flex flex-col justify-center items-center text-center px-20 relative">
    <div className="w-full max-w-4xl mx-auto flex flex-col items-center text-center">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        custom={0.02}
        className="flex flex-col items-center mb-6"
      >
        <div className="w-20 h-20 rounded-2xl bg-[#141721] border border-[#FFAE00]/45 flex items-center justify-center shadow-[0_0_16px_rgba(255,174,0,0.15)] mb-4 overflow-hidden p-2">
          <img src="/logo.png" alt="NOman Show Logo" className="w-full h-full object-contain" />
        </div>
        <h1 className="font-cover font-extrabold text-5xl tracking-tight text-center drop-shadow-[0_4px_12px_rgba(37,99,235,0.28)]">
          <span className="text-white">T SPORTS </span>
          <span className="animate-blue-text">NO MAN SHOW</span>
        </h1>
      </motion.div>
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        custom={0.14}
        className="px-5 py-2 rounded-full border border-[var(--pres-accent)]/40 bg-[var(--pres-accent)]/10 text-[var(--pres-accent)] text-sm font-semibold tracking-widest uppercase mb-6"
      >
        Autonomous 24/7 Table-Sports Arena
      </motion.div>
      <motion.p
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        custom={0.24}
        className="text-2xl text-[var(--pres-text-muted)] max-w-3xl mx-auto leading-relaxed"
      >
        From Entry Gate to 500 Lux Court Play—how Returning Members, New Players, and Walk-In Guests experience a zero-staff autonomous arena.
      </motion.p>
      {onStart && (
        <motion.button
          type="button"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.34}
          onClick={onStart}
          className="mt-10 inline-flex items-center justify-center gap-3 px-9 py-4 rounded-full bg-[var(--pres-accent)] text-black font-heading font-bold text-lg hover:brightness-110 active:brightness-95 transition-colors duration-200 cursor-pointer shadow-[0_0_30px_var(--pres-accent-glow)]"
        >
          <span>Start Flow Walkthrough</span>
          <ArrowRight className="w-5 h-5 shrink-0" />
        </motion.button>
      )}
    </div>
  </div>
);

const MINDSET_CARDS = [
  {
    icon: Zap,
    tag: '01 • Zero-Friction Autonomy',
    title: '"Just Let Me Play"',
    problem: 'Traditional halls force counter queues, cash handling, and manual booking.',
    solution: 'Self-service Entry Gate, DuitNow QR, & instant 500 Lux court unlock in seconds.',
  },
  {
    icon: Trophy,
    tag: '02 • Stakes & Status',
    title: '"Every Match Matters"',
    problem: 'Casual rallies feel repetitive with no real stakes or recognition.',
    solution: 'Zero-sum XP challenges, Champion Auction bidding, & live 55" TV Leaderboard.',
  },
  {
    icon: Sparkles,
    tag: '03 • Progression & Habit Loop',
    title: '"Level Up & Return"',
    problem: 'One-time walk-ins leave and never build a habit or loyalty.',
    solution: '1500 Starter XP, daily quests, & rank tiers (/path) turn guests into members.',
  },
];

export const Slide02ProblemVision: React.FC<{ subStep?: number }> = ({ subStep = 0 }) => (
  <div className="w-full h-full flex flex-col justify-center px-20 py-16">
    <motion.div
      animate={
        subStep === 0
          ? { y: 0, scale: 1.15, opacity: 1, filter: 'blur(0px)' }
          : { y: -50, scale: 0.78, opacity: 0.6, filter: 'blur(1.2px)' }
      }
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="text-center mx-auto mb-6 origin-center"
    >
      <span className="inline-block px-4 py-1.5 rounded-full border border-[var(--pres-accent)]/40 bg-[var(--pres-accent)]/10 font-body text-xs font-bold uppercase tracking-widest text-[var(--pres-accent)] mb-4">
        01 • Player Mindset & Gamification
      </span>
      <h2 className="font-heading font-bold text-[72px] leading-tight text-white tracking-tight drop-shadow-[0_4px_14px_rgba(0,0,0,0.65)]">
        Why <span className="text-[var(--pres-accent)]">No Man Show</span> Exists?
      </h2>
    </motion.div>

    {subStep > 0 && (
      <div className="flex justify-center gap-8 w-full">
        {MINDSET_CARDS.slice(0, subStep).map((card) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.tag}
              layout
              initial={{ opacity: 0, y: 28, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="w-[520px] p-8 rounded-3xl bg-[var(--pres-bg-card)] border border-white/10 shadow-xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 text-[var(--pres-accent)] font-body text-xs font-bold uppercase tracking-widest mb-4">
                  <Icon className="w-5 h-5" /> {card.tag}
                </div>
                <h3 className="font-heading font-bold text-[30px] text-white mb-5">{card.title}</h3>
                <p className="font-body text-[20px] text-red-300/80 mb-4 leading-relaxed">
                  <span className="font-semibold text-red-400">Old Way:</span> {card.problem}
                </p>
              </div>
              <p className="font-body text-[20px] text-white/90 pt-4 border-t border-white/10 leading-relaxed">
                <span className="font-semibold text-[var(--pres-accent)]">V2 Arena:</span> {card.solution}
              </p>
            </motion.div>
          );
        })}
      </div>
    )}
  </div>
);

export const Slide03EntryGate: React.FC = () => {
  const [activeScreen, setActiveScreen] = React.useState('/captures/mobile-landing-full.png');

  const paths = [
    {
      step: '01',
      title: 'Returning Member',
      detail: 'Already registered? Tap Member Check-In → /login (2-step +60 OTP).',
      route: '/login',
      screen: '/captures/mobile-login.png',
      delay: 1.35,
    },
    {
      step: '02',
      title: 'New Player',
      detail: 'First time here? Register via /register & unlock 1500 Starter XP.',
      route: '/register',
      screen: '/captures/mobile-register.png',
      delay: 1.55,
    },
    {
      step: '03',
      title: 'Walk-In Guest',
      detail: 'No account needed. Jump straight to /plan?mode=walkin (RM17).',
      route: '/plan?mode=walkin',
      screen: '/captures/mobile-plan-walkin.png',
      delay: 1.75,
    },
  ];

  return (
    <div className="w-full h-full grid grid-cols-12 gap-10 items-center px-20 py-14">
      <div className="col-span-6 space-y-6">
        <motion.span
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 1.05, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-[var(--pres-accent)]"
        >
          <span>02 • Entry Gate (/entry)</span>
          <LiveRouteLink variant="header-link" route="/entry" label="/entry" />
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, x: -36 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55, delay: 1.18, ease: [0.22, 1, 0.36, 1] }}
          className="font-heading font-bold text-5xl text-white leading-tight"
        >
          Three Paths.<br />Zero Confusion.
        </motion.h2>
        <div className="space-y-4 pt-2">
          {paths.map((p) => {
            const isActive = activeScreen === p.screen;
            return (
              <motion.div
                key={p.step}
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.48, delay: p.delay, ease: [0.22, 1, 0.36, 1] }}
                onMouseEnter={() => setActiveScreen(p.screen)}
                onFocus={() => setActiveScreen(p.screen)}
                onClick={() => setActiveScreen(p.screen)}
                className={`cursor-pointer flex items-stretch overflow-hidden rounded-2xl border transition-colors duration-200 ${
                  isActive
                    ? 'bg-[var(--pres-bg-card)] border-[var(--pres-accent)] shadow-[0_0_24px_var(--pres-accent-glow)]'
                    : 'bg-[var(--pres-bg-card)] border-white/10 hover:border-[var(--pres-accent)]/50'
                }`}
              >
                <div className="flex-1 min-w-0 flex items-start gap-4 p-5">
                  <div className="shrink-0 w-11 h-11 rounded-xl bg-[var(--pres-accent)]/15 border border-[var(--pres-accent)]/40 flex items-center justify-center font-heading font-bold text-lg text-[var(--pres-accent)]">
                    {p.step}
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-heading font-bold text-xl text-white mb-1">{p.title}</h4>
                    <p className="text-base text-[var(--pres-text-muted)] leading-relaxed">{p.detail}</p>
                  </div>
                </div>
                <LiveRouteLink variant="card-bay" route={p.route} label={p.route.split('?')[0]} />
              </motion.div>
            );
          })}
        </div>
      </div>
      <motion.div
        initial={{ opacity: 0, x: 220 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
        className="col-span-6 flex justify-center"
      >
        <IPhone3DMockup screenSrc={activeScreen} />
      </motion.div>
    </div>
  );
};

export const Slide04MemberFlow: React.FC = () => (
  <div className="w-full h-full grid grid-cols-12 gap-10 items-center px-20 py-14">
    <div className="col-span-6 space-y-6">
      <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0.05} className="inline-flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-[var(--pres-accent)]">
        <UserCheck className="w-4 h-4" /> 03 • Registered Member Flow
        <LiveRouteLink variant="header-link" route="/login" label="/login" />
      </motion.div>
      <motion.h2 variants={fadeUp} initial="hidden" animate="visible" custom={0.12} className="font-heading font-bold text-5xl text-white leading-tight">
        Fast OTP Check-In & Member Perks
      </motion.h2>
      <div className="space-y-4">
        <KineticCallout stepNumber="A" title="Phone (+60) | Email OTP (/login)" detail="Switch between Malaysian +60 phone or email tabs to verify 6-digit OTP." delay={0.2} route="/login" routeLabel="/login" />
        <KineticCallout stepNumber="B" title="Monthly Membership (/plan)" detail="RM 90 / month · + RM 0.90 / check-in (Open 24/7, ~90 sen/day active-play value)." delay={0.3} route="/plan" routeLabel="/plan" />
        <KineticCallout stepNumber="C" title="Full Arena Access" detail="Retains XP balance, leaderboard rank, challenges, and match history." delay={0.4} route="/dashboard" routeLabel="/dashboard" />
      </div>
    </div>
    <div className="col-span-6 flex justify-center">
      <DeviceMockupFrame type="mobile" src="/captures/mobile-login.png" caption="Scrollable Mobile View (/login)" />
    </div>
  </div>
);

export const Slide05RegisterFlow: React.FC = () => (
  <div className="w-full h-full grid grid-cols-12 gap-10 items-center px-20 py-14">
    <div className="col-span-6 space-y-6">
      <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0.05} className="inline-flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-[var(--pres-accent)]">
        <UserPlus className="w-4 h-4" /> 04 • New Player Registration
        <LiveRouteLink variant="header-link" route="/register" label="/register" />
      </motion.div>
      <motion.h2 variants={fadeUp} initial="hidden" animate="visible" custom={0.12} className="font-heading font-bold text-5xl text-white leading-tight">
        Compliant Onboarding + Starter XP
      </motion.h2>
      <div className="space-y-4">
        <KineticCallout stepNumber="01" title="Identity & Avatar (/register)" detail="Collects full name (per IC), +60 phone, email, IC last 4 digits, DOB, and avatar." delay={0.2} route="/register" routeLabel="/register" />
        <KineticCallout stepNumber="02" title="Mandatory PDPA 2010 Consent" detail="Unchecked-by-default Privacy Statement & Fine Policy checkbox enforced." delay={0.3} />
        <KineticCallout stepNumber="03" title="1500 Starter XP Unlocked" detail="New players immediately receive starting XP before choosing their plan." delay={0.4} route="/plan" routeLabel="/plan" />
      </div>
    </div>
    <div className="col-span-6 flex justify-center">
      <DeviceMockupFrame type="mobile" src="/captures/mobile-register.png" caption="Scrollable Mobile View (/register)" />
    </div>
  </div>
);
