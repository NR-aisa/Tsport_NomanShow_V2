export interface SlideAssetBundle {
  images: string[];
  videos: string[];
  models: string[];
}

export const SLIDE_ASSETS: Record<number, SlideAssetBundle> = {
  0: {
    images: ['/logo.png', '/riseup-asia-logo.png'],
    videos: ['/videos/smash-intro.mp4'],
    models: ['/models/tt-ball-3d.obj'],
  },
  1: { images: [], videos: [], models: [] },
  2: { images: [], videos: [], models: [] },
  3: {
    images: [
      '/captures/mobile-landing-full.png',
      '/captures/mobile-login.png',
      '/captures/mobile-register.png',
      '/captures/mobile-plan-walkin.png',
      '/captures/mobile-entry.png',
    ],
    videos: [],
    models: ['/models/iphone-3d.mtl', '/models/iphone-3d.obj'],
  },
  4: {
    images: ['/captures/mobile-login.png'],
    videos: [],
    models: [],
  },
  5: {
    images: ['/captures/mobile-register.png'],
    videos: [],
    models: [],
  },
  6: {
    images: ['/captures/mobile-plan-walkin.png'],
    videos: [],
    models: [],
  },
  7: {
    images: [
      '/captures/mobile-path.png',
      '/captures/mobile-tables.png',
      '/captures/mobile-navbar.png',
    ],
    videos: [],
    models: [],
  },
  8: {
    images: ['/captures/tv.png'],
    videos: [],
    models: [],
  },
  9: {
    images: ['/captures/mobile-payment.png'],
    videos: [],
    models: [],
  },
  10: {
    images: ['/captures/mobile-pass.png'],
    videos: [],
    models: [],
  },
  11: {
    images: ['/captures/mobile-tables.png'],
    videos: [],
    models: [],
  },
  12: {
    images: ['/captures/admin.png'],
    videos: [],
    models: [],
  },
  13: {
    images: ['/qr-code.png', '/riseup-asia-logo.png'],
    videos: [],
    models: [],
  },
};

export const PRIORITY_IMAGES: string[] = [
  '/logo.png',
  '/riseup-asia-logo.png',
  '/captures/mobile-landing-full.png',
  '/captures/mobile-login.png',
  '/captures/mobile-register.png',
  '/captures/mobile-plan-walkin.png',
];

export const SECONDARY_IMAGES: string[] = [
  '/captures/mobile-entry.png',
  '/captures/mobile-path.png',
  '/captures/mobile-tables.png',
  '/captures/mobile-navbar.png',
  '/captures/tv.png',
  '/captures/mobile-payment.png',
  '/captures/mobile-pass.png',
  '/captures/admin.png',
  '/captures/entry.png',
  '/captures/login.png',
  '/captures/register.png',
  '/captures/plan-walkin.png',
  '/captures/pass.png',
  '/captures/payment.png',
  '/captures/tables.png',
  '/qr-code.png',
];

export const MODELS_TO_PRELOAD: string[] = [
  '/models/tt-ball-3d.obj',
  '/models/iphone-3d.mtl',
  '/models/iphone-3d.obj',
];

export const SLIDE_VIDEOS_TO_PRELOAD: string[] = [
  '/videos/entry-flow.webm',
  '/videos/login-flow.webm',
  '/videos/register-flow.webm',
  '/videos/walkin-flow.webm',
  '/videos/payment-pass-flow.webm',
  '/videos/tables-flow.webm',
];
