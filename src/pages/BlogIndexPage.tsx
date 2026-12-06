import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '../data/blogData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FinalCTA } from '../components/FinalCTA';
import { SeoHead } from '../seo/SeoHead';
import { buildBreadcrumbSchema } from '../seo/schema';

const CATEGORIES = ['All', 'Video Editing', 'Graphic Design', 'Social Media Management'] as const;

export function BlogIndexPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog/' },
  ];

  const posts =
    selectedCategory === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === selectedCategory);

  return (
    <>
      <SeoHead
        title="Creative Strategy & Video Editing Blog | The Visual House (TVH)"
        description="Practical guides on video editing in India, Instagram Reels, content repurposing, social media design, and social media management by The Visual House."
        path="/blog/"
        schemas={[buildBreadcrumbSchema(breadcrumbs)]}
      />

      <section className="bg-[#121212] pt-28 pb-16 sm:pt-36 sm:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Breadcrumbs items={breadcrumbs} />

          <div className="max-w-3xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[2px] w-7 bg-[#DC3B3E]" />
              <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#DC3B3E]">
                TVH EDITORIAL
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-6xl leading-[0.95] tracking-[0.02em] text-white uppercase">
              GUIDES FOR BETTER{' '}
              <span className="text-[#DC3B3E]">CONTENT &amp; DESIGN.</span>
            </h1>
            <p className="mt-4 text-base text-[#9A968F]">
              Practical playbooks on video editing, Instagram Reels, graphic design, and social media workflows for Indian and global brands.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-2.5" role="group" aria-label="Filter articles by topic">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-sm px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] transition-colors ${
                  selectedCategory === cat
                    ? 'bg-[#DC3B3E] text-white'
                    : 'border border-white/15 bg-[#141414] text-[#9A968F] hover:border-[#DC3B3E] hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <article
                key={post.slug}
                className="group flex flex-col justify-between rounded-lg border border-white/10 bg-[#141414] p-6 transition-all hover:border-[#DC3B3E]/70"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#9A968F]">
                    <span className="text-[#DC3B3E] font-semibold">{post.category}</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h2 className="mt-3 font-display text-2xl leading-[1.08] tracking-[0.02em] text-white group-hover:text-[#DC3B3E] transition-colors">
                    <Link to={post.path}>{post.title}</Link>
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#9A968F]">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-[#9A968F]">
                  <time dateTime={post.publishedDate}>{post.publishedDate}</time>
                  <Link
                    to={post.path}
                    className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-[0.16em] text-[#DC3B3E]"
                  >
                    Read Guide
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
