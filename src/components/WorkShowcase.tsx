import { motion } from 'framer-motion';
import { siteConfig, type PortfolioCardItem } from '../config/siteConfig';
import { BrollArtwork } from './BrollArtwork';

interface MarqueeRowProps {
  items: readonly PortfolioCardItem[];
  direction: 'left' | 'right' | 'left-slow';
}

function MarqueeRow({ items, direction }: MarqueeRowProps) {
  const trackClass =
    direction === 'left'
      ? 'marquee-track-left'
      : direction === 'right'
        ? 'marquee-track-right'
        : 'marquee-track-left-slow';

  // Duplicate items twice for seamless infinite loop
  const loopItems = [...items, ...items];

  return (
    <div className="marquee-row relative w-full overflow-hidden py-1.5">
      <div className={trackClass}>
        {loopItems.map((item, idx) => (
          <div
            key={`${item.id}-${idx}`}
            data-cursor="expand"
            className="group relative mx-2.5 w-[230px] sm:w-[270px] shrink-0 overflow-hidden rounded-lg border border-white/10 bg-[#141414] transition-all duration-300 hover:scale-[1.03] hover:border-[#DC3B3E] hover:shadow-[0_0_24px_rgba(220,59,62,0.28)]"
          >
            {/* Visual Mockup Frame */}
            <div className="aspect-[16/10] w-full overflow-hidden bg-black">
              <BrollArtwork item={item} />
            </div>

            {/* Card Footer */}
            <div className="flex items-center justify-between border-t border-white/5 bg-[#0A0A0A] px-3 py-2">
              <span className="truncate text-xs font-medium text-white group-hover:text-[#DC3B3E] transition-colors">
                {item.title}
              </span>
              <span className="ml-2 shrink-0 text-[10px] uppercase tracking-wider text-[#9A968F]">
                {item.category}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function WorkShowcase() {
  return (
    <section
      id="work"
      className="relative overflow-hidden bg-[#141414] py-16 sm:py-20 border-t border-white/5"
    >
      {/* Section Header */}
      <div className="mx-auto mb-10 max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4"
        >
          <div>
            <div className="mb-2 flex items-center gap-3">
              <span className="h-[2px] w-7 bg-[#DC3B3E]" />
              <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#DC3B3E]">
                {siteConfig.work.label}
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl tracking-[0.02em] text-white">
              {siteConfig.work.headline}
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[#9A968F]">{siteConfig.work.subline}</p>
        </motion.div>
      </div>

      {/* Edge Fade Masks */}
      <div className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-28 bg-gradient-to-r from-[#141414] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-28 bg-gradient-to-l from-[#141414] to-transparent"
        />

        {/* 3 Opposite-Direction Infinite B-Roll Strips */}
        <div className="flex flex-col gap-3.5">
          <MarqueeRow items={siteConfig.work.row1} direction="left" />
          <MarqueeRow items={siteConfig.work.row2} direction="right" />
          <MarqueeRow items={siteConfig.work.row3} direction="left-slow" />
        </div>
      </div>
    </section>
  );
}
