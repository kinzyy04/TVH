import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { CategoryConfig, MediaAsset, StudioConfig } from '../../TVH-visuals/getAssets';
import { CategoryCard } from './CategoryCard';
import { MoreServicesCard } from './MoreServicesCard';

interface GenreRowProps {
  studio: StudioConfig;
  onSelectCategory: (
    studio: StudioConfig,
    category: CategoryConfig,
    assets: MediaAsset[],
    triggerEl: HTMLElement
  ) => void;
}

export function GenreRow({ studio, onSelectCategory }: GenreRowProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollButtons = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanScrollLeft(scrollLeft > 4);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    el.scrollLeft = 0;
    updateScrollButtons();

    let lastWidth = window.innerWidth;
    const handleResize = () => {
      if (window.innerWidth !== lastWidth) {
        lastWidth = window.innerWidth;
        el.scrollLeft = 0;
      }
      updateScrollButtons();
    };

    el.addEventListener('scroll', updateScrollButtons, { passive: true });
    window.addEventListener('resize', handleResize);
    const observer = new ResizeObserver(updateScrollButtons);
    observer.observe(el);

    return () => {
      el.removeEventListener('scroll', updateScrollButtons);
      window.removeEventListener('resize', handleResize);
      observer.disconnect();
    };
  }, [updateScrollButtons]);

  const scrollByViewport = (direction: 'left' | 'right') => {
    const el = scrollerRef.current;
    if (!el) return;
    const distance = Math.max(el.clientWidth * 0.8, 280);
    el.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  };

  return (
    <div>
      {/* Row Header */}
      <div className="tvh-showcase-container mb-2">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="h-[2px] w-5 bg-[#DC3B3E]" />
              <h3 className="font-display text-2xl sm:text-3xl tracking-[0.02em] text-white">
                {studio.title}
              </h3>
            </div>
            <p className="mt-1 text-xs sm:text-sm text-[#9A968F]">{studio.tagline}</p>
          </div>

          <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#9A968F]">
            {studio.categories.length} categories
          </span>
        </div>
      </div>

      {/* Horizontal Slider */}
      <div className="group/row relative">
        {/* Soft Left/Right Edge-Fade Masks */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 left-0 z-10 w-6 sm:w-16 bg-gradient-to-r from-[#141414] to-transparent transition-opacity duration-200 ${
            canScrollLeft ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 right-0 z-10 w-6 sm:w-16 bg-gradient-to-l from-[#141414] to-transparent transition-opacity duration-200 ${
            canScrollRight ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Desktop Left Arrow */}
        {canScrollLeft && (
          <button
            type="button"
            onClick={() => scrollByViewport('left')}
            aria-label={`Scroll ${studio.title} left`}
            className="hidden md:flex absolute left-3 top-1/2 z-20 h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#121212]/90 text-[#EAE6DF] backdrop-blur-sm opacity-0 transition-all duration-200 group-hover/row:opacity-100 focus-visible:opacity-100 hover:border-[#DC3B3E] hover:text-[#DC3B3E] hover:shadow-[0_0_18px_rgba(220,59,62,0.3)]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        {/* Desktop Right Arrow */}
        {canScrollRight && (
          <button
            type="button"
            onClick={() => scrollByViewport('right')}
            aria-label={`Scroll ${studio.title} right`}
            className="hidden md:flex absolute right-3 top-1/2 z-20 h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#121212]/90 text-[#EAE6DF] backdrop-blur-sm opacity-0 transition-all duration-200 group-hover/row:opacity-100 focus-visible:opacity-100 hover:border-[#DC3B3E] hover:text-[#DC3B3E] hover:shadow-[0_0_18px_rgba(220,59,62,0.3)]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}

        <div
          ref={scrollerRef}
          className="tvh-showcase-scroller flex gap-4 sm:gap-5 overflow-x-auto py-4"
        >
          {studio.categories.map((category) => (
            <CategoryCard
              key={`${studio.folder}/${category.folder}`}
              category={category}
              assets={category.assets}
              onOpen={(triggerEl) => onSelectCategory(studio, category, category.assets, triggerEl)}
            />
          ))}
          <MoreServicesCard />
        </div>
      </div>
    </div>
  );
}
