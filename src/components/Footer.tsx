import { Link } from 'react-router-dom';
import { siteConfig } from '../config/siteConfig';
import { trackEvent } from '../seo/seoConfig';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#121212] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-4">
            <Link to="/" className="inline-flex items-baseline gap-1.5">
              <span className="font-display text-2xl tracking-[0.08em] text-[#DC3B3E]">
                THE
              </span>
              <span className="font-display text-2xl tracking-[0.08em] text-[#EAE6DF]">
                VISUAL HOUSE
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-[#9A968F]">
              A single destination for Static Visual design, Motion Studio video editing, and Creative Management—built for brands and creators in India and worldwide.
            </p>
            <div className="mt-5 flex flex-wrap gap-4 text-xs text-[#9A968F]">
              {siteConfig.footer.socials.map((soc) => (
                <a
                  key={soc.label}
                  href={soc.href}
                  target={soc.href.startsWith('http') ? '_blank' : undefined}
                  rel={soc.href.startsWith('http') ? 'noreferrer' : undefined}
                  onClick={() =>
                    trackEvent('contact_channel_click', {
                      channel: soc.label.toLowerCase(),
                      location: 'footer',
                    })
                  }
                  className="hover:text-[#DC3B3E] transition-colors"
                >
                  {soc.label}
                </a>
              ))}
            </div>
          </div>

          {/* Core Studios */}
          <div className="md:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white">
              Studios
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-[#9A968F]">
              <li>
                <Link to="/services/" className="hover:text-white transition-colors">
                  All Creative Services
                </Link>
              </li>
              <li>
                <Link to="/services/motion-studio/" className="hover:text-white transition-colors">
                  Motion Studio
                </Link>
              </li>
              <li>
                <Link to="/services/static-visual/" className="hover:text-white transition-colors">
                  Static Visual Studio
                </Link>
              </li>
              <li>
                <Link to="/services/creative-management/" className="hover:text-white transition-colors">
                  Creative Management
                </Link>
              </li>
            </ul>
          </div>

          {/* Dedicated Services */}
          <div className="md:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white">
              Popular Services
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-[#9A968F]">
              <li>
                <Link to="/services/video-editing/" className="hover:text-white transition-colors">
                  Video Editing Services
                </Link>
              </li>
              <li>
                <Link to="/services/reel-editing/" className="hover:text-white transition-colors">
                  Instagram Reel Editing
                </Link>
              </li>
              <li>
                <Link to="/services/youtube-video-editing/" className="hover:text-white transition-colors">
                  YouTube Video Editing
                </Link>
              </li>
              <li>
                <Link to="/services/graphic-design/" className="hover:text-white transition-colors">
                  Graphic Design Services
                </Link>
              </li>
              <li>
                <Link to="/services/social-media-management/" className="hover:text-white transition-colors">
                  Social Media Management
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Resources */}
          <div className="md:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white">
              Explore
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-[#9A968F]">
              <li>
                <Link to="/portfolio/" className="hover:text-white transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link to="/blog/" className="hover:text-white transition-colors">
                  Editorial Blog
                </Link>
              </li>
              <li>
                <Link to="/about/" className="hover:text-white transition-colors">
                  About TVH
                </Link>
              </li>
              <li>
                <Link to="/contact/" className="hover:text-white transition-colors">
                  Start a Project
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <span className="text-xs text-[#9A968F]">{siteConfig.footer.copyright}</span>
          <span className="text-[11px] text-[#9A968F]/75">
            Serving Brands &amp; Creators Across India &amp; Worldwide
          </span>
        </div>
      </div>
    </footer>
  );
}
