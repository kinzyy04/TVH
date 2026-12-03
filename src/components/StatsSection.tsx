import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { siteConfig, type StatItem } from '../config/siteConfig';

function AnimatedCounter({ item }: { item: StatItem }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setCount(item.value);
      return;
    }

    const duration = 1400;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * item.value));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, item.value]);

  const formatted = item.formatComma ? count.toLocaleString('en-US') : String(count);

  return (
    <div ref={ref} className="flex flex-col items-center text-center px-1 sm:px-3 py-2">
      <div
        className="font-display text-5xl sm:text-6xl lg:text-[4.25rem] leading-none tracking-[0.02em] text-[#DC3B3E]"
        style={{ textShadow: '0 0 28px rgba(220, 59, 62, 0.28)' }}
      >
        {formatted}
        <span>{item.suffix}</span>
      </div>
      <p className="mt-2 text-xs sm:text-sm font-medium tracking-wide text-[#9A968F]">
        {item.label}
      </p>
    </div>
  );
}

export function StatsSection() {
  const items = siteConfig.stats.items;

  return (
    <section className="relative bg-[#121212] py-16 sm:py-20 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-5 items-start sm:items-center"
        >
          {items.map((item, idx) => (
            <div
              key={item.label}
              className={`relative flex items-center justify-center ${
                idx < 2 ? 'col-span-3' : 'col-span-2'
              } sm:col-span-1`}
            >
              <AnimatedCounter item={item} />
              {/* Thin red vertical divider on desktop */}
              {idx < items.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden lg:block absolute right-0 top-1/2 h-12 w-[1px] -translate-y-1/2 bg-gradient-to-b from-transparent via-[#DC3B3E]/55 to-transparent"
                />
              )}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
