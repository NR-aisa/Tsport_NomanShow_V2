export interface ThemePreset {
  id: string;
  label: string;
  description: string;
  appearance: 'dark' | 'light';
  swatch: [string, string, string, string];
  vars: {
    '--pres-bg': string;
    '--pres-bg-surface': string;
    '--pres-bg-card': string;
    '--pres-accent': string;
    '--pres-accent-glow': string;
    '--pres-text': string;
    '--pres-text-muted': string;
    '--pres-border': string;
  };
}

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: 'bright-gold',
    label: 'Bright Gold',
    description: 'Riseup signature — vivid amber on near-black, max contrast.',
    appearance: 'dark',
    swatch: ['#0A0A14', '#FFAD01', '#FFF1D6', '#E85D3A'],
    vars: {
      '--pres-bg': '#0A0A14',
      '--pres-bg-surface': '#141721',
      '--pres-bg-card': '#1a1f2c',
      '--pres-accent': '#FFAE00',
      '--pres-accent-glow': 'rgba(255, 174, 0, 0.25)',
      '--pres-text': '#ffffff',
      '--pres-text-muted': '#9ca3af',
      '--pres-border': 'rgba(255, 255, 255, 0.08)',
    },
  },
  {
    id: 'noir-gold',
    label: 'Noir & Gold',
    description: 'Muted gold on noir black — calmer, editorial.',
    appearance: 'dark',
    swatch: ['#0D0D0D', '#C9A84C', '#F5E6C0', '#9B6B3F'],
    vars: {
      '--pres-bg': '#0D0D0D',
      '--pres-bg-surface': '#141416',
      '--pres-bg-card': '#1b1b1f',
      '--pres-accent': '#C9A84C',
      '--pres-accent-glow': 'rgba(201, 168, 76, 0.22)',
      '--pres-text': '#F5E6C0',
      '--pres-text-muted': '#a1a1aa',
      '--pres-border': 'rgba(255, 255, 255, 0.08)',
    },
  },
  {
    id: 'vscode-dark',
    label: 'VS Code Dark+',
    description: 'Editor-classic — azure accent on charcoal.',
    appearance: 'dark',
    swatch: ['#1E1E1E', '#0A84FF', '#D4D4D4', '#CE9178'],
    vars: {
      '--pres-bg': '#1E1E1E',
      '--pres-bg-surface': '#252526',
      '--pres-bg-card': '#2d2d30',
      '--pres-accent': '#0A84FF',
      '--pres-accent-glow': 'rgba(10, 132, 255, 0.25)',
      '--pres-text': '#D4D4D4',
      '--pres-text-muted': '#9ca3af',
      '--pres-border': 'rgba(255, 255, 255, 0.1)',
    },
  },
  {
    id: 'dracula',
    label: 'Dracula',
    description: 'Dark vampire purple, pink ember, mint cream.',
    appearance: 'dark',
    swatch: ['#282A36', '#BD93F9', '#F8F8F2', '#FF79C6'],
    vars: {
      '--pres-bg': '#282A36',
      '--pres-bg-surface': '#21222C',
      '--pres-bg-card': '#343746',
      '--pres-accent': '#BD93F9',
      '--pres-accent-glow': 'rgba(189, 147, 249, 0.25)',
      '--pres-text': '#F8F8F2',
      '--pres-text-muted': '#b4b8d0',
      '--pres-border': 'rgba(255, 255, 255, 0.1)',
    },
  },
  {
    id: 'monokai',
    label: 'Monokai',
    description: 'Lime green on warm black, amber ember.',
    appearance: 'dark',
    swatch: ['#272822', '#A6E22E', '#F8F8F2', '#FD971F'],
    vars: {
      '--pres-bg': '#272822',
      '--pres-bg-surface': '#1e1f1c',
      '--pres-bg-card': '#34352e',
      '--pres-accent': '#A6E22E',
      '--pres-accent-glow': 'rgba(166, 226, 46, 0.22)',
      '--pres-text': '#F8F8F2',
      '--pres-text-muted': '#a6a89c',
      '--pres-border': 'rgba(255, 255, 255, 0.1)',
    },
  },
  {
    id: 'github-light',
    label: 'GitHub Light',
    description: 'Daytime — blue accent on white, AA-tuned.',
    appearance: 'light',
    swatch: ['#FFFFFF', '#0969DA', '#1F2328', '#CF222E'],
    vars: {
      '--pres-bg': '#FFFFFF',
      '--pres-bg-surface': '#F6F8FA',
      '--pres-bg-card': '#1F2328',
      '--pres-accent': '#0969DA',
      '--pres-accent-glow': 'rgba(9, 105, 218, 0.18)',
      '--pres-text': '#1F2328',
      '--pres-text-muted': '#57606a',
      '--pres-border': 'rgba(31, 35, 40, 0.12)',
    },
  },
  {
    id: 'paper-ink',
    label: 'Paper & Ink',
    description: 'Warm cream paper, espresso ink — print-friendly.',
    appearance: 'light',
    swatch: ['#FAF6EC', '#8A5A0E', '#1F1A12', '#C04A24'],
    vars: {
      '--pres-bg': '#FAF6EC',
      '--pres-bg-surface': '#F2ECE0',
      '--pres-bg-card': '#1F1A12',
      '--pres-accent': '#8A5A0E',
      '--pres-accent-glow': 'rgba(138, 90, 14, 0.18)',
      '--pres-text': '#1F1A12',
      '--pres-text-muted': '#5c5346',
      '--pres-border': 'rgba(31, 26, 18, 0.12)',
    },
  },
  {
    id: 'macos-sonoma',
    label: 'macOS Sonoma',
    description: 'System blue on graphite, sunset ember.',
    appearance: 'dark',
    swatch: ['#1D1D1F', '#0A84FF', '#F5F5F7', '#FF6F3C'],
    vars: {
      '--pres-bg': '#1D1D1F',
      '--pres-bg-surface': '#262629',
      '--pres-bg-card': '#2e2e32',
      '--pres-accent': '#0A84FF',
      '--pres-accent-glow': 'rgba(10, 132, 255, 0.22)',
      '--pres-text': '#F5F5F7',
      '--pres-text-muted': '#a1a1a6',
      '--pres-border': 'rgba(255, 255, 255, 0.1)',
    },
  },
  {
    id: 'windows-11',
    label: 'Windows 11',
    description: 'Fluent — cyan-blue accent, mica surfaces.',
    appearance: 'dark',
    swatch: ['#202020', '#60CDFF', '#FFFFFF', '#0078D4'],
    vars: {
      '--pres-bg': '#202020',
      '--pres-bg-surface': '#292929',
      '--pres-bg-card': '#323232',
      '--pres-accent': '#60CDFF',
      '--pres-accent-glow': 'rgba(96, 205, 255, 0.22)',
      '--pres-text': '#FFFFFF',
      '--pres-text-muted': '#a3a3a3',
      '--pres-border': 'rgba(255, 255, 255, 0.1)',
    },
  },
  {
    id: 'navy-blue',
    label: 'Navy Blue',
    description: 'Deep navy with cyan/orange data-viz palette.',
    appearance: 'dark',
    swatch: ['#1A2840', '#06B6D4', '#F1F5F9', '#F59E0B'],
    vars: {
      '--pres-bg': '#1A2840',
      '--pres-bg-surface': '#13203b',
      '--pres-bg-card': '#223354',
      '--pres-accent': '#06B6D4',
      '--pres-accent-glow': 'rgba(6, 182, 212, 0.24)',
      '--pres-text': '#F1F5F9',
      '--pres-text-muted': '#94a3b8',
      '--pres-border': 'rgba(255, 255, 255, 0.1)',
    },
  },
];

export function isBuilderEnabled(search: string): boolean {
  const params = new URLSearchParams(search);
  if (!params.has('builder')) return false;
  const val = (params.get('builder') || '').trim().toLowerCase();
  return !['0', 'false', 'no', 'off'].includes(val);
}

export function isPreviewMode(search: string): boolean {
  const params = new URLSearchParams(search);
  if (!params.has('preview')) return false;
  const val = (params.get('preview') || '').trim().toLowerCase();
  return !['0', 'false', 'no', 'off'].includes(val);
}
