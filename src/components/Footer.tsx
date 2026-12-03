import { siteConfig } from '../config/siteConfig';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#121212] py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 sm:flex-row sm:px-8">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <span className="font-display text-2xl tracking-[0.08em] text-[#DC3B3E]">
            {siteConfig.brand.shortName}
          </span>
          <span className="text-xs text-[#9A968F]">{siteConfig.footer.copyright}</span>
        </div>

        {/* Nav + Socials */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-[#9A968F]">
          {siteConfig.nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
          <span className="hidden sm:inline-block h-3 w-[1px] bg-white/15" />
          {siteConfig.footer.socials.map((soc) => (
            <a
              key={soc.label}
              href={soc.href}
              target={soc.href.startsWith('http') ? '_blank' : undefined}
              rel={soc.href.startsWith('http') ? 'noreferrer' : undefined}
              className="hover:text-[#DC3B3E] transition-colors"
            >
              {soc.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
