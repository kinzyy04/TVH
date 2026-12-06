import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PILLARS, SERVICES } from '../data/servicesData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FinalCTA } from '../components/FinalCTA';
import { SeoHead } from '../seo/SeoHead';
import { buildBreadcrumbSchema } from '../seo/schema';

export function ServicesIndexPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services/' },
  ];

  return (
    <>
      <SeoHead
        title="Creative Services in India | Video Editing, Design & Social Media — TVH"
        description="Explore all creative services at The Visual House (TVH): Static Visual graphic design, Motion Studio video editing and motion graphics, and Creative Management in India."
        path="/services/"
        schemas={[buildBreadcrumbSchema(breadcrumbs)]}
      />

      <section className="bg-[#121212] pt-28 pb-16 sm:pt-36 sm:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Breadcrumbs items={breadcrumbs} />

          <div className="max-w-3xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[2px] w-7 bg-[#DC3B3E]" />
              <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#DC3B3E]">
                SERVICES — THE VISUAL HOUSE
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-[0.02em] text-white uppercase">
              CREATIVE SERVICES BUILT{' '}
              <span className="text-[#DC3B3E]">UNDER ONE ROOF.</span>
            </h1>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#9A968F]">
              Instead of coordinating separate freelancers for graphic design, video editing, and social media management, TVH brings Static Visual, Motion Studio, and Creative Management together in one streamlined creative partner—serving brands and creators across India and internationally.
            </p>
          </div>

          {/* 3 Core Pillars */}
          <div className="mt-14 space-y-12">
            {PILLARS.map((pillar, idx) => {
              const pillarServices = SERVICES.filter((s) => s.pillarId === pillar.id);
              return (
                <div
                  key={pillar.id}
                  className="rounded-lg border border-white/10 bg-[#141414] p-6 sm:p-10"
                >
                  <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-white/10 pb-6">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#DC3B3E]">
                        0{idx + 1} / CORE PILLAR
                      </span>
                      <h2 className="mt-1 font-display text-3xl sm:text-4xl tracking-[0.02em] text-white">
                        {pillar.name}
                      </h2>
                      <p className="mt-2 max-w-2xl text-sm text-[#9A968F]">
                        {pillar.subheadline}
                      </p>
                    </div>
                    <Link
                      to={pillar.path}
                      className="inline-flex shrink-0 items-center gap-2 rounded-sm border border-white/20 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#EAE6DF] hover:border-[#DC3B3E] hover:text-[#DC3B3E] transition-colors"
                    >
                      Explore {pillar.name}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {pillarServices.map((srv) => (
                      <Link
                        key={srv.slug}
                        to={srv.path}
                        className="group flex flex-col justify-between rounded-md border border-white/10 bg-[#121212] p-5 transition-all hover:border-[#DC3B3E]/70"
                      >
                        <div>
                          <h3 className="font-display text-2xl tracking-[0.02em] text-white group-hover:text-[#DC3B3E] transition-colors">
                            {srv.name}
                          </h3>
                          <p className="mt-2 text-xs leading-relaxed text-[#9A968F]">
                            {srv.subheadline}
                          </p>
                        </div>
                        <span className="mt-4 inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#DC3B3E]">
                          View Service
                          <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
