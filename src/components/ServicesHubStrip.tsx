import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PILLARS, SERVICES } from '../data/servicesData';

export function ServicesHubStrip() {
  return (
    <section
      id="services"
      className="relative bg-[#121212] py-16 sm:py-24 border-t border-white/5"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-3">
              <span className="h-[2px] w-7 bg-[#DC3B3E]" />
              <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#DC3B3E]">
                WHAT WE DO
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl leading-[0.95] tracking-[0.02em] text-white">
              THREE CREATIVE PILLARS.{' '}
              <span className="text-[#DC3B3E]">ONE ROOF.</span>
            </h2>
          </div>

          <Link
            to="/services/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#EAE6DF] hover:text-[#DC3B3E] transition-colors"
          >
            Explore All Services
            <ArrowRight className="h-4 w-4 text-[#DC3B3E]" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {PILLARS.map((pillar, idx) => {
            const pillarServices = SERVICES.filter((s) =>
              pillar.serviceSlugs.includes(s.slug)
            ).slice(0, 4);

            return (
              <article
                key={pillar.id}
                className="group flex flex-col justify-between rounded-lg border border-white/10 bg-[#141414] p-6 sm:p-7 transition-all duration-300 hover:border-[#DC3B3E]/70"
              >
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#DC3B3E]">
                    0{idx + 1} / PILLAR
                  </span>
                  <h3 className="mt-2 font-display text-3xl tracking-[0.02em] text-white">
                    <Link to={pillar.path} className="hover:text-[#DC3B3E] transition-colors">
                      {pillar.name}
                    </Link>
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#9A968F]">
                    {pillar.subheadline}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-white/10 pt-4">
                    {pillarServices.map((srv) => (
                      <li key={srv.slug}>
                        <Link
                          to={srv.path}
                          className="inline-flex items-center gap-2 text-xs font-medium text-[#EAE6DF]/90 hover:text-[#DC3B3E] transition-colors"
                        >
                          <span className="h-1 w-1 rounded-full bg-[#DC3B3E]" aria-hidden="true" />
                          {srv.shortName}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to={pillar.path}
                  className="mt-6 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DC3B3E] hover:text-white transition-colors"
                >
                  View {pillar.name}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
