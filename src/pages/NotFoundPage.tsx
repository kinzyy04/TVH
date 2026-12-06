import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SeoHead } from '../seo/SeoHead';

export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="404 — Page Not Found | The Visual House (TVH)"
        description="The page you are looking for could not be found on The Visual House (TVH). Explore our creative services, portfolio, or get in touch."
        path="/404/"
        noindex
      />

      <section className="flex min-h-[75vh] items-center bg-[#121212] pt-28 pb-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.28em] text-[#DC3B3E]">
            ERROR 404
          </span>
          <h1 className="mt-3 font-display text-5xl sm:text-7xl tracking-[0.02em] text-white uppercase">
            SCENE NOT FOUND.
          </h1>
          <p className="mt-4 text-base text-[#9A968F]">
            The page you requested does not exist or may have moved. Head back to the homepage or explore our services below.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-sm bg-[#DC3B3E] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white hover:bg-[#B82E31] transition-colors"
            >
              Back to Home
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/services/"
              className="inline-flex items-center gap-2 rounded-sm border border-white/20 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#EAE6DF] hover:border-[#DC3B3E] transition-colors"
            >
              View Services
            </Link>
            <Link
              to="/contact/"
              className="inline-flex items-center gap-2 rounded-sm border border-white/20 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#EAE6DF] hover:border-[#DC3B3E] transition-colors"
            >
              Contact TVH
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
