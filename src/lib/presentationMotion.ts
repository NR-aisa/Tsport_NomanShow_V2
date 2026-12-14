import type { Variants } from 'framer-motion';

export const TRANSITION_DURATION_S = 0.45;
export const TRANSITION_EASE: [number, number, number, number] = [0.4, 0, 0.2, 1];
export const TRANSITION_PERSPECTIVE_PX = 1200;

export const presentationEase: [number, number, number, number] = [0.22, 1, 0.36, 1];

export type TransitionStyle = 'authored' | 'slide' | 'fade' | 'zoom' | 'flip' | 'rise';
export type StepMotionStyle = 'default' | 'lift' | 'slide' | 'parallax';

const AUTHORED_STYLES_BY_SLIDE: TransitionStyle[] = [
  'fade',
  'rise',
  'zoom',
  'slide',
  'slide',
  'slide',
  'slide',
  'rise',
  'flip',
  'slide',
  'slide',
  'zoom',
  'rise',
  'fade',
];

export function resolveSlideTransitionStyle(
  slideIndex: number,
  selected: TransitionStyle,
  applyToWholeDeck: boolean
): Exclude<TransitionStyle, 'authored'> {
  if (selected !== 'authored' && applyToWholeDeck) {
    return selected;
  }
  if (selected !== 'authored') {
    return selected;
  }
  const authored = AUTHORED_STYLES_BY_SLIDE[slideIndex] || 'slide';
  return authored === 'authored' ? 'slide' : authored;
}

export function getSlideTransitionVariants(
  style: Exclude<TransitionStyle, 'authored'>,
  reduceMotion = false
): Variants {
  const dur = reduceMotion ? 0.01 : TRANSITION_DURATION_S;
  const exitDur = reduceMotion ? 0.01 : 0.32;

  if (reduceMotion || style === 'fade') {
    return {
      enter: { opacity: 0 },
      center: { opacity: 1, transition: { duration: dur, ease: TRANSITION_EASE } },
      exit: { opacity: 0, transition: { duration: exitDur, ease: TRANSITION_EASE } },
    };
  }

  switch (style) {
    case 'zoom':
      return {
        enter: (dir: number) => ({ scale: dir >= 0 ? 0.85 : 1.15, opacity: 0 }),
        center: {
          scale: 1,
          opacity: 1,
          transition: { duration: dur, ease: TRANSITION_EASE },
        },
        exit: (dir: number) => ({
          scale: dir >= 0 ? 1.15 : 0.85,
          opacity: 0,
          transition: { duration: exitDur, ease: TRANSITION_EASE },
        }),
      };
    case 'flip':
      return {
        enter: (dir: number) => ({ rotateY: dir >= 0 ? 45 : -45, scale: 0.92, opacity: 0 }),
        center: {
          rotateY: 0,
          scale: 1,
          opacity: 1,
          transition: { duration: dur, ease: TRANSITION_EASE },
        },
        exit: (dir: number) => ({
          rotateY: dir >= 0 ? -45 : 45,
          scale: 0.92,
          opacity: 0,
          transition: { duration: exitDur, ease: TRANSITION_EASE },
        }),
      };
    case 'rise':
      return {
        enter: (dir: number) => ({ y: dir >= 0 ? 80 : -80, scale: 0.96, opacity: 0 }),
        center: {
          y: 0,
          scale: 1,
          opacity: 1,
          transition: { duration: dur, ease: TRANSITION_EASE },
        },
        exit: (dir: number) => ({
          y: dir >= 0 ? -80 : 80,
          scale: 0.96,
          opacity: 0,
          transition: { duration: exitDur, ease: TRANSITION_EASE },
        }),
      };
    case 'slide':
    default:
      return {
        enter: (dir: number) => ({ x: dir >= 0 ? '100%' : '-100%', opacity: 0 }),
        center: {
          x: 0,
          opacity: 1,
          transition: { duration: dur, ease: TRANSITION_EASE },
        },
        exit: (dir: number) => ({
          x: dir >= 0 ? '-100%' : '100%',
          opacity: 0,
          transition: { duration: exitDur, ease: TRANSITION_EASE },
        }),
      };
  }
}

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay, ease: presentationEase },
  }),
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: (delay = 0) => ({
    opacity: 1,
    transition: { duration: 0.45, delay, ease: presentationEase },
  }),
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: (delay = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, delay, ease: presentationEase },
  }),
};

export const slideTransitionVariants: Variants = getSlideTransitionVariants('slide', false);
