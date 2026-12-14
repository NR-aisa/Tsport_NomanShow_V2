import {
  SLIDE_ASSETS,
  PRIORITY_IMAGES,
  SECONDARY_IMAGES,
  MODELS_TO_PRELOAD,
  SLIDE_VIDEOS_TO_PRELOAD,
} from '../data/slideAssets';

const warmedUrls = new Set<string>();
const pendingUrls = new Set<string>();
let backgroundStarted = false;
let chunkPreloadPromise: Promise<unknown> | null = null;

function preloadImage(url: string): Promise<void> {
  if (!url || warmedUrls.has(url) || pendingUrls.has(url) || typeof window === 'undefined') {
    return Promise.resolve();
  }
  pendingUrls.add(url);
  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      pendingUrls.delete(url);
      warmedUrls.add(url);
      if (typeof img.decode === 'function') {
        img.decode().catch(() => {}).finally(() => resolve());
      } else {
        resolve();
      }
    };
    img.onerror = () => {
      pendingUrls.delete(url);
      resolve();
    };
    img.src = url;
  });
}

function prefetchBinaryOrVideo(url: string): Promise<void> {
  if (!url || warmedUrls.has(url) || pendingUrls.has(url) || typeof window === 'undefined') {
    return Promise.resolve();
  }
  pendingUrls.add(url);
  return fetch(url, { priority: 'low' as RequestPriority })
    .then((res) => {
      if (res.ok) return res.arrayBuffer().then(() => undefined);
      return undefined;
    })
    .catch(() => {})
    .finally(() => {
      pendingUrls.delete(url);
      warmedUrls.add(url);
    });
}

/** Prefetch lazy slide chunks while the intro video plays so transitions never wait on JS modules. */
export function preloadSlideModules(): Promise<unknown> {
  if (chunkPreloadPromise) return chunkPreloadPromise;
  chunkPreloadPromise = Promise.allSettled([
    import('../slides/SlidesPart1'),
    import('../slides/MindMapSlide'),
    import('../slides/SlidesPart2'),
    import('../slides/BackendSlides'),
    import('../components/presentation/IPhone3DMockup'),
    import('../components/presentation/OverviewGrid'),
  ]);
  return chunkPreloadPromise;
}

/**
 * Staged background preloader triggered as soon as the first intro video starts loading:
 * Stage 1: priority slide images, 3D model files, and lazy slide JS modules.
 * Stage 2: remaining capture screenshots and flow videos sequentially during idle time.
 */
export function startBackgroundPreload(): void {
  if (backgroundStarted || typeof window === 'undefined') return;
  backgroundStarted = true;

  preloadSlideModules().catch(() => {});

  // Stage 1: high-value landing/early-slide screenshots & 3D mesh files
  PRIORITY_IMAGES.forEach((src) => {
    preloadImage(src).catch(() => {});
  });
  MODELS_TO_PRELOAD.forEach((src) => {
    prefetchBinaryOrVideo(src).catch(() => {});
  });

  // Stage 2: queue remaining images & slide videos sequentially on idle frames
  const schedule = (fn: () => void) => {
    const w = window as unknown as { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number };
    if (typeof w.requestIdleCallback === 'function') {
      w.requestIdleCallback(fn, { timeout: 1500 });
    } else {
      window.setTimeout(fn, 250);
    }
  };

  schedule(async () => {
    for (const img of SECONDARY_IMAGES) {
      await preloadImage(img);
    }
    for (const vid of SLIDE_VIDEOS_TO_PRELOAD) {
      await prefetchBinaryOrVideo(vid);
    }
  });
}

/** Spec §09 §5.6 warm-window: warm current slide + next 2 slides + previous slide. */
export function preloadSlideWindow(currentIndex: number, totalSlides: number): void {
  if (typeof window === 'undefined') return;
  const windowIndices = [currentIndex, currentIndex + 1, currentIndex + 2, currentIndex - 1].filter(
    (idx) => idx >= 0 && idx < totalSlides
  );

  windowIndices.forEach((idx) => {
    const bundle = SLIDE_ASSETS[idx];
    if (!bundle) return;
    bundle.images.forEach((img) => {
      preloadImage(img).catch(() => {});
    });
    bundle.models.forEach((model) => {
      prefetchBinaryOrVideo(model).catch(() => {});
    });
    bundle.videos.forEach((vid) => {
      prefetchBinaryOrVideo(vid).catch(() => {});
    });
  });
}
