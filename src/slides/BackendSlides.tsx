import React from 'react';
import { motion } from 'framer-motion';
import { MonitorPlay, ShieldAlert, Cpu, Coins, Settings } from 'lucide-react';
import { fadeUp } from '../lib/presentationMotion';
import { DeviceMockupFrame } from '../components/presentation/DeviceMockupFrame';
import { KineticCallout } from '../components/presentation/KineticCallout';
import { GuardrailBadge } from '../components/presentation/GuardrailBadge';
import { LiveRouteLink } from '../components/presentation/LiveRouteLink';

export const SlideFE06TV: React.FC = () => (
  <div className="w-full h-full grid grid-cols-12 gap-10 items-center px-20 py-14">
    <div className="col-span-6 space-y-6">
      <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0.05} className="inline-flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-sky-400">
        <MonitorPlay className="w-4 h-4" /> FE 06 • 55" Venue TV Broadcast
        <LiveRouteLink variant="header-link" route="/tv" label="/tv" />
      </motion.div>
      <motion.h2 variants={fadeUp} initial="hidden" animate="visible" custom={0.12} className="font-heading font-bold text-5xl text-white leading-tight">
        Big-Screen Arena Live Feed
      </motion.h2>
      <div className="space-y-4">
        <KineticCallout stepNumber="01" title="Live Weekly Leaderboard" detail="Displays top XP contenders, win streaks, and branch rankings in real time." delay={0.2} route="/leaderboard" routeLabel="/leaderboard" />
        <KineticCallout stepNumber="02" title="Court Radar & Announcements" detail="Shows T1–T10 table occupancy plus live admin broadcast tickers." delay={0.3} route="/tv" routeLabel="/tv" />
        <KineticCallout stepNumber="03" title="Match Face-Off Callouts" detail="Highlights active challenge face-offs to build crowd energy." delay={0.4} route="/challenges" routeLabel="/challenges" />
      </div>
    </div>
    <div className="col-span-6">
      <DeviceMockupFrame type="tv" src="/captures/tv.png" highlightRoute="/tv" caption='55" Venue TV Broadcast Mode' />
    </div>
  </div>
);

export const SlideBE01Guardrails: React.FC = () => (
  <div className="w-full h-full grid grid-cols-12 gap-10 items-center px-20 py-14">
    <div className="col-span-6 space-y-5">
      <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0.05} className="inline-flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-[var(--pres-accent)]">
        <ShieldAlert className="w-4 h-4" /> BE 01 • Pricing & Guardrails
        <LiveRouteLink variant="header-link" route="/payment" label="/payment" />
      </motion.div>
      <motion.h2 variants={fadeUp} initial="hidden" animate="visible" custom={0.12} className="font-heading font-bold text-5xl text-white leading-tight">
        Dynamic Fee & Safety Rules
      </motion.h2>
      <GuardrailBadge variant="danger" title="Outstanding Fine Enforcement" description="If currentUser.outstandingFine > 0, /plan blocks entry until settled." route="/plan" routeLabel="/plan" />
      <GuardrailBadge variant="warning" title="5-Min Timer & 3-Attempt Lockout" description="DuitNow QR / Stripe checkout enforces a 300s countdown and 3-attempt safety lock." route="/payment" routeLabel="/payment" />
      <GuardrailBadge variant="success" title="2-Option Rate Engine" description="Walk-In Guest (RM 17 / 3 hours) vs. Monthly Membership (RM 90/mo + RM 0.90/check-in, 24/7 ~90 sen/day)." route="/plan?mode=walkin" routeLabel="/plan" />
    </div>
    <div className="col-span-6 flex justify-center">
      <DeviceMockupFrame type="mobile" src="/captures/mobile-payment.png" caption="Dynamic Fee Checkout (/payment)" />
    </div>
  </div>
);

export const SlideBE02IoTGate: React.FC = () => (
  <div className="w-full h-full grid grid-cols-12 gap-10 items-center px-20 py-14">
    <div className="col-span-6 space-y-6">
      <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0.05} className="inline-flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-[var(--pres-accent)]">
        <Cpu className="w-4 h-4" /> BE 02 • Turnstile & IoT Engine
        <LiveRouteLink variant="header-link" route="/pass" label="/pass" />
      </motion.div>
      <motion.h2 variants={fadeUp} initial="hidden" animate="visible" custom={0.12} className="font-heading font-bold text-5xl text-white leading-tight">
        Automated Door & 500 Lux Control
      </motion.h2>
      <div className="space-y-4">
        <KineticCallout stepNumber="01" title="Turnstile QR + gateRoomCode" detail="Generates time-bound QR + PIN and executes toggleGateUnlock()." delay={0.2} route="/pass" routeLabel="/pass" />
        <KineticCallout stepNumber="02" title="500 Lux Table Power Sync" detail="Claiming a free court in /tables activates overhead 500 Lux IoT lighting." delay={0.3} route="/tables" routeLabel="/tables" />
        <KineticCallout stepNumber="03" title="Multi-Branch Isolation" detail="Each branch (PJ Flagship, etc.) maintains independent court & gate state." delay={0.4} />
      </div>
    </div>
    <div className="col-span-6 flex justify-center">
      <DeviceMockupFrame type="mobile" src="/captures/mobile-pass.png" caption="Digital Turnstile Pass & Room Code (/pass)" />
    </div>
  </div>
);

export const SlideBE03XPEngine: React.FC = () => (
  <div className="w-full h-full grid grid-cols-12 gap-10 items-center px-20 py-14">
    <div className="col-span-6 space-y-6">
      <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0.05} className="inline-flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-[var(--pres-accent)]">
        <Coins className="w-4 h-4" /> BE 03 • XP Economy & Auctions
        <LiveRouteLink variant="header-link" route="/bidding" label="/bidding" />
      </motion.div>
      <motion.h2 variants={fadeUp} initial="hidden" animate="visible" custom={0.12} className="font-heading font-bold text-5xl text-white leading-tight">
        Zero-Sum XP & Champion Bids
      </motion.h2>
      <div className="space-y-4">
        <KineticCallout stepNumber="01" title="1500 Starter XP Minting" detail="Issued once upon PDPA-verified registration to seed player engagement." delay={0.2} route="/register" routeLabel="/register" />
        <KineticCallout stepNumber="02" title="Zero-Sum Challenge Ledger" detail="Wagered XP transfers atomically from loser to winner on match verification." delay={0.3} route="/challenges" routeLabel="/challenges" />
        <KineticCallout stepNumber="03" title="Champion Bidding & XP Loans" detail="Players bid XP for top challenger slots or borrow via governed XP loans." delay={0.4} route="/bidding" routeLabel="/bidding" />
      </div>
    </div>
    <div className="col-span-6 flex justify-center">
      <DeviceMockupFrame type="mobile" src="/captures/mobile-tables.png" caption="Live Court & Challenge Engine (/tables)" />
    </div>
  </div>
);

export const SlideBE04Admin: React.FC = () => (
  <div className="w-full h-full grid grid-cols-12 gap-10 items-center px-20 py-14">
    <div className="col-span-6 space-y-6">
      <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0.05} className="inline-flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-[var(--pres-accent)]">
        <Settings className="w-4 h-4" /> BE 04 • Admin Command Center
        <LiveRouteLink variant="header-link" route="/admin" label="/admin" />
      </motion.div>
      <motion.h2 variants={fadeUp} initial="hidden" animate="visible" custom={0.12} className="font-heading font-bold text-5xl text-white leading-tight">
        Full Remote Governance
      </motion.h2>
      <div className="space-y-4">
        <KineticCallout stepNumber="01" title="Live Table & IoT Override" detail="Toggle court lights, release occupied tables, or trigger maintenance locks." delay={0.2} route="/admin" routeLabel="/admin" />
        <KineticCallout stepNumber="02" title="User Fines, XP & Refunds" detail="Issue or clear fines, adjust XP balances, suspend accounts, and refund payments." delay={0.3} />
        <KineticCallout stepNumber="03" title="Dynamic Pricing & TV Tickers" detail="Adjust RM90/mo, RM0.90/visit & RM17/3h rates and broadcast to 55-inch TVs." delay={0.4} route="/tv" routeLabel="/tv" />
      </div>
    </div>
    <div className="col-span-6">
      <DeviceMockupFrame type="desktop" src="/captures/admin.png" highlightRoute="/admin" caption="Operator Command Console — Multi-Branch Control" />
    </div>
  </div>
);
