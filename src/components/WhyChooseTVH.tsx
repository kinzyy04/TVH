import { motion } from 'framer-motion';
import { Clock, SearchCheck, TrendingUp, Users } from 'lucide-react';
import { siteConfig, type WhyTvhItem } from '../config/siteConfig';

function CardIcon({ name }: { name: WhyTvhItem['icon'] }) {
  const cls = 'h-5 w-5 text-[#DC3B3E]';
  switch (name) {
    case 'users':
      return <Users className={cls} />;
    case 'clock':
      return <Clock className={cls} />;
    case 'search-check':
      return <SearchCheck className={cls} />;
    case 'trending-up':
      return <TrendingUp className={cls} />;
  }
}

export function WhyChooseTVH() {
  return (
    <section
      id="why-tvh"
      className="relative bg-[#151515] py-16 sm:py-24 border-t border-white/5"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 sm:mb-12 max-w-2xl"
        >
          <div className="mb-2 flex items-center gap-3">
            <span className="h-[2px] w-7 bg-[#DC3B3E]" />
            <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#DC3B3E]">
              {siteConfig.whyTvh.label}
            </span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl leading-[0.95] tracking-[0.02em] text-white">
            {siteConfig.whyTvh.headline}
          </h2>
        </motion.div>

        {/* Compact 4-Card Bento Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.whyTvh.cards.map((card, idx) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative flex flex-col overflow-hidden rounded-lg border border-white/10 bg-[#141414] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#DC3B3E]/70 hover:shadow-[0_0_32px_rgba(220,59,62,0.22)]"
            >
              {/* Top subtle red corner glow on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 h-28 w-28 rounded-full bg-[#DC3B3E] opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-20"
              />

              <div className="mb-6 flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-[#DC3B3E]/35 bg-black">
                <CardIcon name={card.icon} />
              </div>

              <div className="flex flex-1 flex-col">
                <h3 className="font-display text-2xl leading-[1.1] tracking-[0.03em] text-white group-hover:text-[#DC3B3E] transition-colors">
                  {card.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#9A968F]">{card.line}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
