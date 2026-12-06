import { useState } from 'react';
import { motion } from 'framer-motion';
import { siteConfig } from '../../config/siteConfig';
import {
  STUDIOS,
  type CategoryConfig,
  type MediaAsset,
  type StudioConfig,
} from '../../TVH-visuals/getAssets';
import { trackEvent } from '../../seo/seoConfig';
import { GenreRow } from './GenreRow';
import { SlideshowModal, type ActiveSlideshow } from './SlideshowModal';
import './showcase.css';

export function NetflixShowcase() {
  const [activeSlideshow, setActiveSlideshow] = useState<ActiveSlideshow | null>(null);

  const handleSelectCategory = (
    studio: StudioConfig,
    category: CategoryConfig,
    assets: MediaAsset[],
    triggerEl: HTMLElement
  ) => {
    trackEvent('portfolio_open', {
      studio: studio.title,
      category: category.title,
    });
    setActiveSlideshow({ studio, category, assets, triggerEl });
  };

  return (
    <section
      id="work"
      className="relative overflow-hidden bg-[#141414] py-16 sm:py-20 border-t border-white/5"
    >
      {/* Section Header */}
      <div className="tvh-showcase-container mb-10">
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

      {/* Studio Genre Rows */}
      <div className="flex flex-col gap-10 sm:gap-12">
        {STUDIOS.map((studio) => (
          <GenreRow
            key={studio.id}
            studio={studio}
            onSelectCategory={handleSelectCategory}
          />
        ))}
      </div>

      {/* Popup Slideshow Modal */}
      <SlideshowModal
        active={activeSlideshow}
        onClose={() => setActiveSlideshow(null)}
      />
    </section>
  );
}
