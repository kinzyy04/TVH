import { Link, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { getBlogPostBySlug } from '../data/blogData';
import { SERVICES } from '../data/servicesData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FinalCTA } from '../components/FinalCTA';
import { SeoHead } from '../seo/SeoHead';
import { buildArticleSchema, buildBreadcrumbSchema } from '../seo/schema';
import { NotFoundPage } from './NotFoundPage';

interface BlogPostPageProps {
  forcedSlug?: string;
}

export function BlogPostPage({ forcedSlug }: BlogPostPageProps) {
  const params = useParams<{ slug: string }>();
  const slug = forcedSlug || params.slug || '';
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return <NotFoundPage />;
  }

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog/' },
    { name: post.title, path: post.path },
  ];

  const relatedServices = post.relatedServiceSlugs
    .map((s) => SERVICES.find((srv) => srv.slug === s))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <>
      <SeoHead
        title={post.seoTitle}
        description={post.metaDescription}
        path={post.path}
        ogType="article"
        schemas={[
          buildBreadcrumbSchema(breadcrumbs),
          buildArticleSchema({
            headline: post.title,
            description: post.metaDescription,
            path: post.path,
            datePublished: post.publishedDate,
            dateModified: post.modifiedDate,
            keywords: post.keywords,
          }),
        ]}
      />

      <article className="bg-[#121212] pt-28 pb-16 sm:pt-36 sm:pb-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <Breadcrumbs items={breadcrumbs} />

          <header className="border-b border-white/10 pb-8">
            <div className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.18em] text-[#9A968F]">
              <span className="font-semibold text-[#DC3B3E]">{post.category}</span>
              <span>·</span>
              <time dateTime={post.publishedDate}>{post.publishedDate}</time>
              <span>·</span>
              <span>{post.readTime}</span>
            </div>

            <h1 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl leading-[0.98] tracking-[0.02em] text-white uppercase">
              {post.title}
            </h1>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#9A968F]">
              {post.excerpt}
            </p>
            <p className="mt-4 text-xs text-[#9A968F]/80">
              By The Visual House (TVH) Editorial
            </p>
          </header>

          {/* Article Body */}
          <div className="mt-10 space-y-10">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-2xl sm:text-3xl tracking-[0.02em] text-white">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-4 text-sm sm:text-base leading-relaxed text-[#EAE6DF]/85">
                  {section.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="mt-4 space-y-2.5 pl-4">
                    {section.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm sm:text-base text-[#9A968F]">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#DC3B3E]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Natural Service CTA */}
          <div className="mt-12 rounded-lg border border-[#DC3B3E]/40 bg-[#141414] p-6 sm:p-8">
            <h2 className="font-display text-2xl sm:text-3xl tracking-[0.02em] text-white">
              READY TO PUT THIS INTO ACTION?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#9A968F]">{post.ctaText}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                to={post.ctaServicePath}
                className="inline-flex items-center gap-2 rounded-sm bg-[#DC3B3E] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white hover:bg-[#B82E31] transition-colors"
              >
                Explore This Service
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact/"
                className="inline-flex items-center gap-2 rounded-sm border border-white/20 px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#EAE6DF] hover:border-[#DC3B3E] transition-colors"
              >
                Discuss Your Project
              </Link>
            </div>
          </div>

          {/* Related Services */}
          {relatedServices.length > 0 && (
            <div className="mt-10 border-t border-white/10 pt-8">
              <h2 className="font-display text-2xl tracking-[0.02em] text-white">
                RELATED TVH SERVICES
              </h2>
              <div className="mt-4 flex flex-wrap gap-3">
                {relatedServices.map((srv) => (
                  <Link
                    key={srv.slug}
                    to={srv.path}
                    className="inline-flex items-center gap-2 rounded-sm border border-white/15 bg-[#141414] px-4 py-2.5 text-xs font-medium text-[#EAE6DF] hover:border-[#DC3B3E] hover:text-[#DC3B3E] transition-colors"
                  >
                    {srv.name}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>

      <FinalCTA />
    </>
  );
}
