import type { MouseEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import type { CategoryConfig, MediaAsset } from '../../TVH-visuals/getAssets';

interface CategoryCardProps {
  category: CategoryConfig;
  assets: MediaAsset[];
  onOpen: (triggerEl: HTMLElement) => void;
}

export function CategoryCard({ category, assets, onOpen }: CategoryCardProps) {
  const cover = assets[0];
  const hasAssets = assets.length > 0;
  const serviceInfo = category.serviceInfo;
  const countLabel = `${assets.length} ${assets.length === 1 ? 'work' : 'works'}`;

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    onOpen(e.currentTarget);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      data-cursor="expand"
      aria-label={serviceInfo ? `Open ${category.title} details` : `Open ${category.title} mockups`}
      className="tvh-showcase-snap-item group relative aspect-[16/10] w-[260px] sm:w-[290px] md:w-[310px] shrink-0 overflow-hidden rounded-lg border border-white/10 bg-[#141414] text-left transition-all duration-300 hover:scale-[1.04] hover:border-[#DC3B3E] hover:shadow-[0_0_24px_rgba(220,59,62,0.28)] focus:outline-none focus-visible:border-[#DC3B3E] focus-visible:ring-2 focus-visible:ring-[#DC3B3E]/50"
    >
      {serviceInfo ? (
        /* Text-Only Service Card */
        <div className="relative flex h-full w-full flex-col justify-between bg-[#141414] p-3.5 sm:p-4">
          <div className="flex items-start justify-between">
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#DC3B3E]">
              {category.number}
            </span>
            <span
              aria-hidden="true"
              className="font-display text-4xl sm:text-5xl leading-none tracking-[0.02em] text-white/[0.06] select-none"
            >
              {category.number}
            </span>
          </div>

          <div className="min-w-0">
            <h4 className="truncate font-display text-lg sm:text-xl leading-tight tracking-[0.02em] text-[#EAE6DF] transition-colors group-hover:text-[#DC3B3E]">
              {category.title}
            </h4>
            <p className="mt-1 line-clamp-2 text-xs leading-snug text-[#9A968F]">
              {serviceInfo.tagline}
            </p>
            <span className="mt-2 inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#DC3B3E]">
              READ MORE
              <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5" />
            </span>
          </div>
        </div>
      ) : hasAssets && cover ? (
        <>
          <div className="absolute inset-0 bg-black">
            {cover.type === 'video' ? (
              <video
                src={cover.url}
                muted
                playsInline
                preload="metadata"
                aria-hidden="true"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            ) : (
              <img
                src={cover.url}
                alt={`${category.title} creative work by The Visual House`}
                width={640}
                height={400}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            )}
          </div>

          {/* Readable Bottom Scrim */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/55 to-transparent"
          />

          {/* Bottom Overlay */}
          <div className="relative z-10 flex h-full flex-col justify-end p-4">
            <div className="flex items-end justify-between gap-2">
              <div className="min-w-0">
                <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#DC3B3E]">
                  {category.number}
                </span>
                <h4 className="mt-0.5 truncate font-display text-lg sm:text-xl tracking-[0.02em] text-[#EAE6DF] transition-colors group-hover:text-[#DC3B3E]">
                  {category.title}
                </h4>
              </div>
              <span className="shrink-0 text-[10px] font-medium uppercase tracking-wider text-[#9A968F]">
                {countLabel}
              </span>
            </div>
          </div>
        </>
      ) : (
        /* Branded Empty-State Placeholder */
        <div className="relative flex h-full w-full flex-col justify-between bg-[#141414] p-4">
          <div className="flex items-start justify-between">
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#DC3B3E]">
              {category.number}
            </span>
            <span
              aria-hidden="true"
              className="font-display text-5xl leading-none tracking-[0.02em] text-white/[0.06] select-none"
            >
              {category.number}
            </span>
          </div>

          <div>
            <h4 className="line-clamp-2 font-display text-lg sm:text-xl leading-tight tracking-[0.02em] text-[#EAE6DF] transition-colors group-hover:text-[#DC3B3E]">
              {category.title}
            </h4>
            <span className="mt-1.5 inline-block text-[10px] font-medium uppercase tracking-[0.2em] text-[#9A968F]">
              Coming soon
            </span>
          </div>
        </div>
      )}
    </button>
  );
}
