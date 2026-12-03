import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#121212]/85 backdrop-blur-md border-b border-white/10 py-3.5'
          : 'bg-gradient-to-b from-[#121212]/90 to-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        {/* Horizontal Editorial Wordmark */}
        <a
          href="#top"
          className="group flex items-baseline gap-1.5 whitespace-nowrap leading-none focus:outline-none"
          aria-label="TVH — The Visual House Home"
        >
          <span className="font-display text-lg tracking-[0.06em] text-[#DC3B3E]">
            THE
          </span>
          <span className="font-display text-lg tracking-[0.06em] text-[#EAE6DF] group-hover:text-white transition-colors">
            VISUAL HOUSE
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Primary navigation">
          {siteConfig.nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-[11px] font-medium uppercase tracking-[0.2em] text-[#9A968F] transition-colors hover:text-[#EAE6DF] after:absolute after:-bottom-1.5 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#DC3B3E] after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href={siteConfig.nav.ctaHref}
            className="rounded-sm bg-[#DC3B3E] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#EAE6DF] transition-all duration-300 hover:bg-[#B82E31] hover:shadow-[0_0_24px_rgba(220,59,62,0.4)]"
          >
            {siteConfig.nav.ctaLabel}
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center rounded-sm border border-white/15 bg-[#181818] p-2 text-[#EAE6DF] hover:border-[#DC3B3E] transition-colors"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#121212]/95 backdrop-blur-xl px-6 py-6">
          <nav className="flex flex-col gap-5" aria-label="Mobile navigation">
            {siteConfig.nav.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="text-xs font-medium uppercase tracking-[0.2em] text-[#9A968F] hover:text-[#EAE6DF] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href={siteConfig.nav.ctaHref}
              onClick={handleLinkClick}
              className="mt-1 inline-flex items-center justify-center rounded-sm bg-[#DC3B3E] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#EAE6DF] hover:bg-[#B82E31] transition-colors"
            >
              {siteConfig.nav.ctaLabel}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
