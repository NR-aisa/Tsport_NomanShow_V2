export type TrackKind = 'intro' | 'fe' | 'be' | 'close';

export interface FlowSlideNode {
  index: number;
  code: string;
  title: string;
  shortLabel: string;
  track: TrackKind;
  route?: string;
}

export const FLOW_SLIDES: FlowSlideNode[] = [
  { index: 0, code: 'START', title: 'Cover — T Sports No Man Show V2', shortLabel: 'Cover', track: 'intro' },
  { index: 1, code: 'MINDSET', title: 'Why No Man Show Exists?', shortLabel: 'Mindset', track: 'intro' },
  { index: 2, code: 'MAP', title: 'Flow Mind Map — Choose Frontend or Backend', shortLabel: 'Mind Map', track: 'intro' },

  // Frontend Track (FE)
  { index: 3, code: 'FE 01', title: 'Entry Gate & 3D App View', shortLabel: 'Entry Gate', track: 'fe', route: '/entry' },
  { index: 4, code: 'FE 02', title: 'Story A — Returning Member', shortLabel: 'Member (A)', track: 'fe', route: '/login' },
  { index: 5, code: 'FE 03', title: 'Story B — New Player Registration', shortLabel: 'Register (B)', track: 'fe', route: '/register' },
  { index: 6, code: 'FE 04', title: 'Story C — Walk-In Guest Pass', shortLabel: 'Walk-In (C)', track: 'fe', route: '/plan?mode=walkin' },
  { index: 7, code: 'FE 05', title: 'Play, Gamification & Navbar', shortLabel: 'Gamification', track: 'fe', route: '/path' },
  { index: 8, code: 'FE 06', title: '55" Venue TV Broadcast', shortLabel: '55" TV', track: 'fe', route: '/tv' },

  // Backend Track (BE)
  { index: 9, code: 'BE 01', title: 'Dynamic Pricing & Guardrails', shortLabel: 'Guardrails', track: 'be', route: '/payment' },
  { index: 10, code: 'BE 02', title: 'Turnstile & 500 Lux IoT Engine', shortLabel: 'IoT & Gate', track: 'be', route: '/pass' },
  { index: 11, code: 'BE 03', title: 'XP Economy & Champion Bidding', shortLabel: 'XP Engine', track: 'be', route: '/bidding' },
  { index: 12, code: 'BE 04', title: 'Admin Command Center', shortLabel: 'Admin', track: 'be', route: '/admin' },

  // Closing
  { index: 13, code: 'END', title: 'Contact — RiseupAsia', shortLabel: 'Contact', track: 'close' },
];

export const FE_SLIDES = FLOW_SLIDES.filter((s) => s.track === 'fe');
export const BE_SLIDES = FLOW_SLIDES.filter((s) => s.track === 'be');
export const SLIDE_TITLES = FLOW_SLIDES.map((s) => `${s.code} · ${s.title}`);
