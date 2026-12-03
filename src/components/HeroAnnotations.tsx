import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { siteConfig } from '../config/siteConfig';

// EDIT HERE: the text shown next to the arrows
const ARROWS = [
  { label: 'Krinjal Agrawal', sub: '' },
  { label: '2nd Year Student', sub: 'IIT Delhi' },
];

// Start after IntroSplash (introDurationMs + 0.85s exit) + ~1.1s hero settle
const BASE_DELAY = siteConfig.brand.introDurationMs / 1000 + 0.85 + 1.1;
const INTRO_EXIT_MS = siteConfig.brand.introDurationMs + 850;

export function HeroAnnotations() {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-10%' });

  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 767px)').matches : false
  );
  const [introReady, setIntroReady] = useState(false);
  const [narrowScale, setNarrowScale] = useState(1);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    setIsMobile(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => setIntroReady(true), INTRO_EXIT_MS);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const updateScale = () => {
      const width = el.getBoundingClientRect().width;
      setNarrowScale(width > 0 && width < 300 ? Math.max(0.7, width / 300) : 1);
    };
    updateScale();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const shouldAnimate = Boolean(prefersReducedMotion || !isMobile || (isInView && introReady));

  const arrow1Delay = isMobile ? 0.15 : BASE_DELAY;
  const arrow2Delay = arrow1Delay + 0.5;
  const idleStartDelay = arrow1Delay + 2.1;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 select-none drop-shadow-[0_2px_8px_rgba(0,0,0,0.88)]"
      style={
        narrowScale < 1
          ? { transform: `scale(${narrowScale})`, transformOrigin: 'center center' }
          : undefined
      }
    >
      {/* Arrow 1: Upper-left of portrait, pointing toward head/shoulder */}
      <motion.div
        className="absolute top-[6%] left-[max(16px,5%)] md:top-[13%] md:left-[18%] lg:top-[14%] lg:left-[19%] xl:left-[23%] origin-top-left md:scale-[0.82] lg:scale-100"
        animate={
          prefersReducedMotion || !shouldAnimate
            ? { y: 0 }
            : {
                y: [0, -4, 0],
                transition: {
                  delay: idleStartDelay,
                  duration: 4.6,
                  ease: 'easeInOut',
                  repeat: Infinity,
                },
              }
        }
      >
        <div className="flex flex-col items-start">
          {/* Label at arrow tail */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            animate={shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.45, delay: arrow1Delay + 0.75, ease: [0.22, 1, 0.36, 1] }
            }
            className="mb-1 flex flex-col items-start"
          >
            <span className="font-display text-[clamp(12px,3.4vw,20px)] md:text-[19px] lg:text-[21px] font-semibold uppercase leading-none tracking-[0.12em] text-[#EAE6DF] whitespace-nowrap">
              {ARROWS[0].label}
            </span>
            {ARROWS[0].sub && (
              <span className="mt-0.5 text-[11px] tracking-[0.06em] text-[#9A968F]">
                {ARROWS[0].sub}
              </span>
            )}
            <span className="mt-1 h-[1.5px] w-6 md:w-9 rounded-full bg-[#DC3B3E]/85" />
          </motion.div>

          {/* Hand-drawn curved arrow curving down-right toward head */}
          <svg
            viewBox="0 0 126 74"
            fill="none"
            className="ml-3 md:ml-6 w-[clamp(70px,23vw,126px)] h-auto md:w-[126px] md:h-[74px] overflow-visible"
          >
            {/* Main curved shaft */}
            <motion.path
              d="M 4 6 C 32 8, 54 24, 74 44 C 88 58, 102 64, 116 66"
              stroke="#EAE6DF"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="stroke-[1.9] md:stroke-[2] lg:stroke-[2.4]"
              initial={prefersReducedMotion ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
              animate={shouldAnimate ? { pathLength: 1, opacity: 0.94 } : { pathLength: 0, opacity: 0 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : {
                      pathLength: { duration: 0.95, delay: arrow1Delay, ease: 'easeInOut' },
                      opacity: { duration: 0.15, delay: arrow1Delay },
                    }
              }
            />
            {/* Hand-drawn arrowhead (two short curved strokes) */}
            <motion.path
              d="M 105 57 C 110 62, 114 64, 118 66 C 112 69, 107 71, 102 73"
              stroke="#EAE6DF"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="stroke-[1.9] md:stroke-[2] lg:stroke-[2.4]"
              initial={prefersReducedMotion ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
              animate={shouldAnimate ? { pathLength: 1, opacity: 0.94 } : { pathLength: 0, opacity: 0 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : {
                      pathLength: { duration: 0.3, delay: arrow1Delay + 0.85, ease: 'easeOut' },
                      opacity: { duration: 0.1, delay: arrow1Delay + 0.85 },
                    }
              }
            />
          </svg>
        </div>
      </motion.div>

      {/* Arrow 2: Lower-right of portrait, pointing up-left toward torso/arm */}
      <motion.div
        className="absolute bottom-[13%] right-[max(16px,5%)] md:bottom-[34%] md:right-[5%] lg:bottom-[35%] lg:right-[5%] origin-bottom-right md:scale-[0.82] lg:scale-100"
        animate={
          prefersReducedMotion || !shouldAnimate
            ? { y: 0 }
            : {
                y: [0, 4, 0],
                transition: {
                  delay: idleStartDelay + 1.1,
                  duration: 5.0,
                  ease: 'easeInOut',
                  repeat: Infinity,
                },
              }
        }
      >
        <div className="flex flex-col items-end">
          {/* Hand-drawn curved arrow curving up-left toward torso */}
          <svg
            viewBox="0 0 136 82"
            fill="none"
            className="mr-3 md:mr-6 w-[clamp(74px,24vw,136px)] h-auto md:w-[136px] md:h-[82px] overflow-visible"
          >
            {/* Main curved shaft */}
            <motion.path
              d="M 126 76 C 102 68, 86 48, 64 32 C 44 18, 26 14, 10 12"
              stroke="#EAE6DF"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="stroke-[1.9] md:stroke-[2] lg:stroke-[2.4]"
              initial={prefersReducedMotion ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
              animate={shouldAnimate ? { pathLength: 1, opacity: 0.94 } : { pathLength: 0, opacity: 0 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : {
                      pathLength: { duration: 0.95, delay: arrow2Delay, ease: 'easeInOut' },
                      opacity: { duration: 0.15, delay: arrow2Delay },
                    }
              }
            />
            {/* Hand-drawn arrowhead (two short curved strokes) */}
            <motion.path
              d="M 22 6 C 16 9, 12 11, 8 12 C 13 16, 17 20, 20 24"
              stroke="#EAE6DF"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="stroke-[1.9] md:stroke-[2] lg:stroke-[2.4]"
              initial={prefersReducedMotion ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
              animate={shouldAnimate ? { pathLength: 1, opacity: 0.94 } : { pathLength: 0, opacity: 0 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : {
                      pathLength: { duration: 0.3, delay: arrow2Delay + 0.85, ease: 'easeOut' },
                      opacity: { duration: 0.1, delay: arrow2Delay + 0.85 },
                    }
              }
            />
          </svg>

          {/* Label at arrow tail */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            animate={shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.45, delay: arrow2Delay + 0.75, ease: [0.22, 1, 0.36, 1] }
            }
            className="mt-1 flex flex-col items-end text-right"
          >
            <span className="text-[clamp(10px,2.8vw,13px)] md:text-[13px] lg:text-[14px] font-medium leading-tight tracking-[0.02em] text-[#EAE6DF] whitespace-nowrap">
              {ARROWS[1].label}
            </span>
            {ARROWS[1].sub && (
              <span className="mt-0.5 text-[clamp(9px,2.4vw,11px)] md:text-[11px] lg:text-[12px] font-normal tracking-[0.08em] uppercase text-[#9A968F] whitespace-nowrap">
                {ARROWS[1].sub}
              </span>
            )}
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
