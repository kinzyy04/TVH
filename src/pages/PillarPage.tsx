import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SERVICES, getPillarById, type PillarId } from '../data/servicesData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FinalCTA } from '../components/FinalCTA';
import { SeoHead } from '../seo/SeoHead';
import { buildBreadcrumbSchema, buildServiceSchema } from '../seo/schema';

interface PillarPageProps {
  pillarId: PillarId;
}

export function PillarPage({ pillarId }: PillarPageProps) {
  const pillar = getPillarById(pillarId);
  if (!pillar) return null;

  const pillarServices = SERVICES.filter((s) => pillar.serviceSlugs.includes(s.slug));
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services/' },
    { name: pillar.name, path: pillar.path },
  ];

  return (
    <>
      <SeoHead
        title={pillar.seoTitle}
        description={pillar.metaDescription}
        path={pillar.path}
        schemas={[
          buildBreadcrumbSchema(breadcrumbs),
          buildServiceSchema({
            name: `${pillar.name} — The Visual House`,
            description: pillar.metaDescription,
            path: pillar.path,
            serviceType: pillar.primaryKeyword,
          }),
        ]}
      />

      <section className="bg-[#121212] pt-28 pb-16 sm:pt-36 sm:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Breadcrumbs items={breadcrumbs} />

          <div className="max-w-3xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[2px] w-7 bg-[#DC3B3E]" />
              <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#DC3B3E]">
                TVH PILLAR / {pillar.name.toUpperCase()}
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-6xl leading-[0.96] tracking-[0.02em] text-white uppercase">
              {pillar.h1}
            </h1>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#9A968F]">
              {pillar.subheadline}
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-sm bg-[#DC3B3E] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white hover:bg-[#B82E31] transition-colors"
              >
                {pillar.ctaLabel}
              </a>
              <Link
                to="/portfolio/"
                className="inline-flex items-center justify-center rounded-sm border border-white/20 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#EAE6DF] hover:border-[#DC3B3E] transition-colors"
              >
                View Portfolio
              </Link>
            </div>
          </div>

          {/* Overview + Highlights */}
          <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6 rounded-lg border border-white/10 bg-[#141414] p-6 sm:p-8">
              <h2 className="font-display text-2xl sm:text-3xl tracking-[0.02em] text-white">
                WHAT {pillar.name.toUpperCase()} COVERS
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#9A968F]">
                {pillar.overview}
              </p>
            </div>

            <div className="lg:col-span-6 rounded-lg border border-white/10 bg-[#141414] p-6 sm:p-8">
              <h2 className="font-display text-2xl sm:text-3xl tracking-[0.02em] text-white">
                CORE CAPABILITIES
              </h2>
              <ul className="mt-4 space-y-3">
                {pillar.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#EAE6DF]/90">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#DC3B3E]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Dedicated Services in this Pillar */}
          <div className="mt-14">
            <h2 className="font-display text-3xl sm:text-4xl tracking-[0.02em] text-white">
              DEDICATED {pillar.name.toUpperCase()} SERVICES
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {pillarServices.map((srv) => (
                <Link
                  key={srv.slug}
                  to={srv.path}
                  className="group flex flex-col justify-between rounded-lg border border-white/10 bg-[#141414] p-6 transition-all hover:border-[#DC3B3E]/70"
                >
                  <div>
                    <h3 className="font-display text-2xl tracking-[0.02em] text-white group-hover:text-[#DC3B3E] transition-colors">
                      {srv.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#9A968F]">
                      {srv.subheadline}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DC3B3E]">
                    Explore Service
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
