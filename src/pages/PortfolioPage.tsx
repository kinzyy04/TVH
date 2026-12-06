import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { STUDIOS, type CategoryConfig, type MediaAsset, type StudioConfig } from '../TVH-visuals/getAssets';
import { SlideshowModal, type ActiveSlideshow } from '../components/showcase/SlideshowModal';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FinalCTA } from '../components/FinalCTA';
import { SeoHead } from '../seo/SeoHead';
import { buildBreadcrumbSchema } from '../seo/schema';
import { trackEvent } from '../seo/seoConfig';

const STUDIO_TO_SERVICE_PATH: Record<string, string> = {
  'static-studio': '/services/static-visual/',
  'motion-studio': '/services/motion-studio/',
  'management-studio': '/services/creative-management/',
  'web-studio': '/services/',
};

export function PortfolioPage() {
  const [selectedStudioId, setSelectedStudioId] = useState<string>('all');
  const [activeSlideshow, setActiveSlideshow] = useState<ActiveSlideshow | null>(null);

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Portfolio', path: '/portfolio/' },
  ];

  const visibleStudios =
    selectedStudioId === 'all'
      ? STUDIOS
      : STUDIOS.filter((s) => s.id === selectedStudioId);

  const handleOpen = (
    studio: StudioConfig,
    category: CategoryConfig,
    assets: MediaAsset[],
    triggerEl: HTMLElement
  ) => {
    trackEvent('portfolio_open', {
      studio: studio.title,
      category: category.title,
      location: 'portfolio_page',
    });
    setActiveSlideshow({ studio, category, assets, triggerEl });
  };

  return (
    <>
      <SeoHead
        title="Creative Portfolio | Video Editing, Design & Branding — The Visual House"
        description="Explore selected work by The Visual House (TVH) across Static Visual graphic design, Motion Studio Reels & video editing, Creative Management, and Web experiences."
        path="/portfolio/"
        schemas={[buildBreadcrumbSchema(breadcrumbs)]}
      />

      <section className="bg-[#121212] pt-28 pb-16 sm:pt-36 sm:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Breadcrumbs items={breadcrumbs} />

          <div className="max-w-3xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[2px] w-7 bg-[#DC3B3E]" />
              <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#DC3B3E]">
                SELECTED WORK
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-6xl leading-[0.95] tracking-[0.02em] text-white uppercase">
              CRAFTED TO <span className="text-[#DC3B3E]">STOP THE SCROLL.</span>
            </h1>
            <p className="mt-4 text-base text-[#9A968F]">
              Browse our work across Static Visual, Motion Studio, Creative Management, and Web. Select any category to view samples and project deliverables.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="mt-8 flex flex-wrap gap-2.5" role="group" aria-label="Filter portfolio by studio">
            <button
              type="button"
              onClick={() => setSelectedStudioId('all')}
              className={`rounded-sm px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] transition-colors ${
                selectedStudioId === 'all'
                  ? 'bg-[#DC3B3E] text-white'
                  : 'border border-white/15 bg-[#141414] text-[#9A968F] hover:border-[#DC3B3E] hover:text-white'
              }`}
            >
              All Studios
            </button>
            {STUDIOS.map((studio) => (
              <button
                key={studio.id}
                type="button"
                onClick={() => setSelectedStudioId(studio.id)}
                className={`rounded-sm px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] transition-colors ${
                  selectedStudioId === studio.id
                    ? 'bg-[#DC3B3E] text-white'
                    : 'border border-white/15 bg-[#141414] text-[#9A968F] hover:border-[#DC3B3E] hover:text-white'
                }`}
              >
                {studio.title}
              </button>
            ))}
          </div>

          {/* Crawlable Portfolio Grid */}
          <div className="mt-12 space-y-14">
            {visibleStudios.map((studio) => (
              <section key={studio.id} aria-labelledby={`studio-${studio.id}`}>
                <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-white/10 pb-4">
                  <div>
                    <h2
                      id={`studio-${studio.id}`}
                      className="font-display text-3xl sm:text-4xl tracking-[0.02em] text-white"
                    >
                      {studio.title}
                    </h2>
                    <p className="mt-1 text-sm text-[#9A968F]">{studio.tagline}</p>
                  </div>
                  <Link
                    to={STUDIO_TO_SERVICE_PATH[studio.id] || '/services/'}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#DC3B3E] hover:text-white transition-colors"
                  >
                    Explore {studio.title} Services
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {studio.categories.map((category) => {
                    const cover = category.assets[0];
                    return (
                      <article
                        key={`${studio.id}-${category.folder}`}
                        className="group overflow-hidden rounded-lg border border-white/10 bg-[#141414] transition-all hover:border-[#DC3B3E]/70"
                      >
                        <button
                          type="button"
                          onClick={(e) =>
                            handleOpen(studio, category, category.assets, e.currentTarget)
                          }
                          className="block w-full text-left focus:outline-none"
                        >
                          <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                            {cover ? (
                              cover.type === 'video' ? (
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
                                  alt={`${category.title} — ${studio.title} portfolio by The Visual House`}
                                  width={640}
                                  height={400}
                                  loading="lazy"
                                  decoding="async"
                                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                                />
                              )
                            ) : (
                              <div className="flex h-full w-full items-center justify-center bg-[#181818] p-6">
                                <span className="font-display text-3xl tracking-[0.06em] text-white/15">
                                  {category.number}
                                </span>
                              </div>
                            )}
                          </div>

                          <div className="p-5">
                            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#DC3B3E]">
                              {studio.title} · {category.number}
                            </span>
                            <h3 className="mt-1 font-display text-2xl tracking-[0.02em] text-white group-hover:text-[#DC3B3E] transition-colors">
                              {category.title}
                            </h3>
                            <p className="mt-1.5 text-xs text-[#9A968F]">
                              {category.serviceInfo
                                ? category.serviceInfo.tagline
                                : category.assets.length > 0
                                  ? `${category.assets.length} visual ${category.assets.length === 1 ? 'sample' : 'samples'} — click to preview`
                                  : 'Custom project showcase'}
                            </p>
                          </div>
                        </button>
                      </article>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      <SlideshowModal active={activeSlideshow} onClose={() => setActiveSlideshow(null)} />
      <FinalCTA />
    </>
  );
}
