import { Mail, MessageCircle } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FinalCTA } from '../components/FinalCTA';
import { SeoHead } from '../seo/SeoHead';
import { buildBreadcrumbSchema } from '../seo/schema';
import { CONTACT_EMAIL, PHONE_DISPLAY, WHATSAPP_URL, trackEvent } from '../seo/seoConfig';

export function ContactPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Contact', path: '/contact/' },
  ];

  return (
    <>
      <SeoHead
        title="Contact The Visual House (TVH) | Start Your Creative Project"
        description="Get in touch with The Visual House (TVH) for video editing, Instagram Reel editing, graphic design, motion graphics, or social media management. Based in India, serving worldwide."
        path="/contact/"
        schemas={[buildBreadcrumbSchema(breadcrumbs)]}
      />

      <section className="bg-[#121212] pt-28 pb-10 sm:pt-36 sm:pb-12">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Breadcrumbs items={breadcrumbs} />

          <div className="max-w-3xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[2px] w-7 bg-[#DC3B3E]" />
              <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#DC3B3E]">
                CONTACT TVH
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-6xl leading-[0.95] tracking-[0.02em] text-white uppercase">
              TELL US WHAT YOU{' '}
              <span className="text-[#DC3B3E]">NEED.</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#9A968F]">
              Whether you need a single campaign creative, weekly video editing, or ongoing social media management, share a brief below or message us directly on WhatsApp or Email.
            </p>

            <div className="mt-6 flex flex-wrap gap-4 text-sm text-[#EAE6DF]">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                onClick={() =>
                  trackEvent('contact_channel_click', {
                    channel: 'whatsapp',
                    location: 'contact_header',
                  })
                }
                className="inline-flex items-center gap-2 rounded-sm border border-white/15 bg-[#141414] px-4 py-2.5 hover:border-[#DC3B3E] hover:text-[#DC3B3E] transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-[#DC3B3E]" />
                WhatsApp: {PHONE_DISPLAY}
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                onClick={() =>
                  trackEvent('contact_channel_click', {
                    channel: 'email',
                    location: 'contact_header',
                  })
                }
                className="inline-flex items-center gap-2 rounded-sm border border-white/15 bg-[#141414] px-4 py-2.5 hover:border-[#DC3B3E] hover:text-[#DC3B3E] transition-colors"
              >
                <Mail className="h-4 w-4 text-[#DC3B3E]" />
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
