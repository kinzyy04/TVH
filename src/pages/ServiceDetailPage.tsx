import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { getServiceBySlug, SERVICES } from '../data/servicesData';
import { getBlogPostBySlug } from '../data/blogData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FinalCTA } from '../components/FinalCTA';
import { SeoHead } from '../seo/SeoHead';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildServiceSchema,
} from '../seo/schema';
import { NotFoundPage } from './NotFoundPage';

interface ServiceDetailPageProps {
  forcedSlug?: string;
}

export function ServiceDetailPage({ forcedSlug }: ServiceDetailPageProps) {
  const params = useParams<{ slug: string }>();
  const slug = forcedSlug || params.slug || '';
  const service = getServiceBySlug(slug);

  if (!service) {
    return <NotFoundPage />;
  }

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services/' },
    { name: service.pillarName, path: service.pillarPath },
    { name: service.shortName, path: service.path },
  ];

  const relatedServices = service.relatedServiceSlugs
    .map((s) => SERVICES.find((item) => item.slug === s))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const relatedArticles = service.relatedBlogSlugs
    .map((s) => getBlogPostBySlug(s))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const defaultFormService =
    service.pillarId === 'static-visual'
      ? 'The Static Visual'
      : service.pillarId === 'motion-studio'
        ? 'The Motion Visual'
        : 'Management';

  return (
    <>
      <SeoHead
        title={service.seoTitle}
        description={service.metaDescription}
        path={service.path}
        schemas={[
          buildBreadcrumbSchema(breadcrumbs),
          buildServiceSchema({
            name: service.name,
            description: service.metaDescription,
            path: service.path,
            serviceType: service.primaryKeyword,
          }),
          ...(service.faqs.length > 0 ? [buildFaqSchema(service.faqs)] : []),
        ]}
      />

      <section className="bg-[#121212] pt-28 pb-16 sm:pt-36 sm:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Breadcrumbs items={breadcrumbs} />

          {/* Hero */}
          <div className="max-w-3xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[2px] w-7 bg-[#DC3B3E]" />
              <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#DC3B3E]">
                {service.pillarName.toUpperCase()}
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-6xl leading-[0.96] tracking-[0.02em] text-white uppercase">
              {service.h1}
            </h1>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#9A968F]">
              {service.subheadline}
            </p>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#EAE6DF]/85">
              {service.intro}
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-sm bg-[#DC3B3E] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white hover:bg-[#B82E31] transition-colors"
              >
                {service.ctaLabel}
              </a>
              <Link
                to="/portfolio/"
                className="inline-flex items-center justify-center rounded-sm border border-white/20 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#EAE6DF] hover:border-[#DC3B3E] transition-colors"
              >
                See Relevant Work
              </Link>
            </div>
          </div>

          {/* Deliverables, Who Needs It, Problems Solved */}
          <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="rounded-lg border border-white/10 bg-[#141414] p-6">
              <h2 className="font-display text-2xl tracking-[0.02em] text-white">
                WHAT YOU RECEIVE
              </h2>
              <ul className="mt-4 space-y-3">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#EAE6DF]/90">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#DC3B3E]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-white/10 bg-[#141414] p-6">
              <h2 className="font-display text-2xl tracking-[0.02em] text-white">
                WHO THIS IS FOR
              </h2>
              <ul className="mt-4 space-y-3">
                {service.whoNeedsIt.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#9A968F]">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#DC3B3E]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-white/10 bg-[#141414] p-6">
              <h2 className="font-display text-2xl tracking-[0.02em] text-white">
                PROBLEMS WE SOLVE
              </h2>
              <ul className="mt-4 space-y-3">
                {service.problemsSolved.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#9A968F]">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#DC3B3E]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Workflow */}
          <div className="mt-14">
            <h2 className="font-display text-3xl sm:text-4xl tracking-[0.02em] text-white">
              HOW THE PROCESS WORKS
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {service.workflow.map((step) => (
                <div
                  key={step.step}
                  className="rounded-lg border border-white/10 bg-[#141414] p-5"
                >
                  <span className="font-display text-3xl text-[#DC3B3E]">{step.step}</span>
                  <h3 className="mt-2 font-display text-xl tracking-[0.02em] text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#9A968F]">{step.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* FAQs */}
          {service.faqs.length > 0 && (
            <div className="mt-14">
              <h2 className="font-display text-3xl sm:text-4xl tracking-[0.02em] text-white">
                FREQUENTLY ASKED QUESTIONS
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                {service.faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="rounded-lg border border-white/10 bg-[#141414] p-6"
                  >
                    <h3 className="font-display text-xl tracking-[0.02em] text-white">
                      {faq.question}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#9A968F]">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Related Services & Guides */}
          <div className="mt-14 grid grid-cols-1 gap-8 border-t border-white/10 pt-10 lg:grid-cols-2">
            {relatedServices.length > 0 && (
              <div>
                <h2 className="font-display text-2xl tracking-[0.02em] text-white">
                  RELATED SERVICES
                </h2>
                <div className="mt-4 flex flex-wrap gap-3">
                  {relatedServices.map((rel) => (
                    <Link
                      key={rel.slug}
                      to={rel.path}
                      className="inline-flex items-center gap-2 rounded-sm border border-white/15 bg-[#141414] px-4 py-2.5 text-xs font-medium text-[#EAE6DF] hover:border-[#DC3B3E] hover:text-[#DC3B3E] transition-colors"
                    >
                      {rel.shortName}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {relatedArticles.length > 0 && (
              <div>
                <h2 className="font-display text-2xl tracking-[0.02em] text-white">
                  HELPFUL GUIDES
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {relatedArticles.map((art) => (
                    <li key={art.slug}>
                      <Link
                        to={art.path}
                        className="inline-flex items-center gap-2 text-sm text-[#9A968F] hover:text-[#DC3B3E] transition-colors"
                      >
                        <ArrowRight className="h-3.5 w-3.5 text-[#DC3B3E]" />
                        {art.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      <FinalCTA defaultService={defaultFormService} />
    </>
  );
}
