import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { siteConfig } from '../config/siteConfig';

interface IntroSplashProps {
  onComplete: () => void;
}

export function IntroSplash({ onComplete }: IntroSplashProps) {
  const shouldSkip = () => {
    if (typeof window === 'undefined') return true;
    if (window.navigator?.webdriver) return true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
    try {
      if (window.sessionStorage.getItem('tvh_intro_seen') === '1') return true;
    } catch {
      // ignore storage errors
    }
    return false;
  };

  const [visible, setVisible] = useState(() => !shouldSkip());

  useEffect(() => {
    if (!visible) {
      onComplete();
      return;
    }

    try {
      window.sessionStorage.setItem('tvh_intro_seen', '1');
    } catch {
      // ignore
    }

    const holdTime = siteConfig.brand.introDurationMs;

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, holdTime);

    return () => {
      window.clearTimeout(timer);
    };
  }, [visible, onComplete]);

  const letters = siteConfig.brand.shortName.split('');

  return (
    <AnimatePresence
      onExitComplete={() => {
        document.body.style.overflow = '';
        document.documentElement.style.overflow = '';
        onComplete();
      }}
    >
      {visible && (
        <motion.div
          key="intro-splash"
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0C0C0C] select-none overflow-hidden"
          aria-label="Intro screen"
        >
          {/* Subtle warm red glow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute h-[200px] w-[200px] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(220,59,62,0.28) 0%, rgba(184,46,49,0.08) 50%, rgba(12,12,12,0) 78%)',
              filter: 'blur(28px)',
            }}
          />

          {/* Compact, refined TVH Wordmark */}
          <div className="relative flex items-center justify-center overflow-hidden px-6">
            <div className="flex items-baseline gap-1.5">
              {letters.map((char, i) => (
                <motion.span
                  key={`${char}-${i}`}
                  initial={{ opacity: 0, y: 18, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.15 + i * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="font-display text-4xl sm:text-5xl md:text-6xl leading-none tracking-[0.14em] text-[#DC3B3E]"
                  style={{
                    textShadow: '0 0 26px rgba(220, 59, 62, 0.4)',
                  }}
                >
                  {char}
                </motion.span>
              ))}
            </div>
          </div>

          {/* Thin red sweep line */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.75, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 h-[1.5px] w-20 origin-center bg-gradient-to-r from-transparent via-[#DC3B3E] to-transparent"
          />

          <motion.p
            initial={{ opacity: 0, letterSpacing: '0.38em' }}
            animate={{ opacity: 0.75, letterSpacing: '0.28em' }}
            transition={{ duration: 0.7, delay: 0.75, ease: 'easeOut' }}
            className="mt-3 text-[9px] sm:text-[10px] font-medium uppercase text-[#9A968F]"
          >
            THE VISUAL HOUSE
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
