import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { WhyChooseTVH } from '../components/WhyChooseTVH';
import { FinalCTA } from '../components/FinalCTA';
import { SeoHead } from '../seo/SeoHead';
import { buildBreadcrumbSchema, buildOrganizationSchema } from '../seo/schema';

export function AboutPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about/' },
  ];

  return (
    <>
      <SeoHead
        title="About The Visual House (TVH) | One-Stop Creative Partner in India"
        description="Learn about The Visual House (TVH)—a single creative destination for Static Visual design, Motion Studio video editing, and Creative Management in India and worldwide."
        path="/about/"
        schemas={[buildBreadcrumbSchema(breadcrumbs), buildOrganizationSchema()]}
      />

      <section className="bg-[#121212] pt-28 pb-16 sm:pt-36 sm:pb-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Breadcrumbs items={breadcrumbs} />

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="mb-3 flex items-center gap-3">
                <span className="h-[2px] w-7 bg-[#DC3B3E]" />
                <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#DC3B3E]">
                  ABOUT THE VISUAL HOUSE
                </span>
              </div>
              <h1 className="font-display text-4xl sm:text-6xl leading-[0.96] tracking-[0.02em] text-white uppercase">
                ONE CREATIVE HOUSE.{' '}
                <span className="text-[#DC3B3E]">ZERO VENDOR CHAOS.</span>
              </h1>
              <p className="mt-5 text-base leading-relaxed text-[#9A968F]">
                The Visual House (TVH) was built around a straightforward observation: businesses and creators spend too much time searching for separate freelancers—one person for graphic design, another for Instagram Reels, another for YouTube edits, and someone else to plan and publish social media content.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#9A968F]">
                TVH brings those creative disciplines together under one roof across three focused pillars: <strong className="text-[#EAE6DF]">Static Visual</strong>, <strong className="text-[#EAE6DF]">Motion Studio</strong>, and <strong className="text-[#EAE6DF]">Creative Management</strong>. You get consistent quality, clear communication, and flexible creative support tailored to what your brand actually needs—whether you are in India or working with us internationally.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/services/"
                  className="inline-flex items-center gap-2 rounded-sm bg-[#DC3B3E] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white hover:bg-[#B82E31] transition-colors"
                >
                  Explore Our Services
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/portfolio/"
                  className="inline-flex items-center gap-2 rounded-sm border border-white/20 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#EAE6DF] hover:border-[#DC3B3E] transition-colors"
                >
                  See Our Work
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-lg border border-white/10 bg-[#141414]">
                <picture>
                  <source srcSet="/images/founder-tvh.webp" type="image/webp" />
                  <img
                    src="/images/founder-tvh.jpg"
                    alt="Founder and Creative Director of The Visual House (TVH)"
                    width={1115}
                    height={1652}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/5] w-full object-cover object-[50%_18%]"
                  />
                </picture>
              </div>
            </div>
          </div>
        </div>
      </section>

      <WhyChooseTVH />
      <FinalCTA />
    </>
  );
}
