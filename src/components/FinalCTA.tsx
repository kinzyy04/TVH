import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Loader2, Mail, MessageCircle } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { trackEvent } from '../seo/seoConfig';

interface FinalCTAProps {
  defaultService?: string;
}

export function FinalCTA({ defaultService }: FinalCTAProps = {}) {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState<string>(defaultService || siteConfig.cta.services[0]);
  const [details, setDetails] = useState('');

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`Project Inquiry from ${name.trim()} — ${service}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nContact Number: ${phone.trim()}\nInterested In: ${service}\n\nProject Brief:\n${details.trim() || 'No additional brief provided.'}`
    );
    return `mailto:${siteConfig.cta.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || submitting) return;

    setSubmitting(true);
    setError(null);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: '047c9a77-946e-4ceb-a4cf-7afab962287a',
          subject: `New Project Inquiry: ${name.trim()} — ${service}`,
          from_name: 'The Visual House Website',
          name: name.trim(),
          'Contact Number': phone.trim(),
          'Interested In': service,
          'Project Brief': details.trim() || 'No additional brief provided.',
        }),
      });

      const data = await response.json().catch(() => null);
      if (!response.ok || !data?.success) {
        throw new Error(data?.message || 'Failed to send inquiry.');
      }

      trackEvent('generate_lead', {
        service_category: service,
        method: 'web3forms',
      });
      setSubmitted(true);
    } catch (err) {
      const message =
        err instanceof Error && err.message
          ? err.message
          : 'Could not send automatically right now. Please try again or send via your email app.';
      setError(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#151515] py-20 sm:py-28 border-t border-white/5"
    >
      {/* Ambient Red Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-[140px]"
        style={{
          background: 'radial-gradient(circle, #DC3B3E 0%, #B82E31 45%, transparent 75%)',
        }}
      />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-center">
        {/* Left Headline & Direct Channels */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <div className="mb-3 flex items-center gap-3">
            <span className="h-[2px] w-7 bg-[#DC3B3E]" />
            <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#DC3B3E]">
              {siteConfig.cta.label}
            </span>
          </div>

          <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[0.92] tracking-[0.02em] text-white">
            LET&apos;S MAKE SOMETHING{' '}
            <span className="text-[#DC3B3E]">UNFORGETTABLE.</span>
          </h2>

          <p className="mt-4 max-w-md text-sm sm:text-base text-[#9A968F]">
            {siteConfig.cta.subline}
          </p>

          {/* Direct Links */}
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`mailto:${siteConfig.cta.email}`}
              onClick={() => trackEvent('contact_channel_click', { channel: 'email', location: 'cta' })}
              className="inline-flex items-center gap-2 rounded-sm border border-white/15 bg-[#141414] px-4 py-2.5 text-xs font-medium text-white transition-all hover:border-[#DC3B3E] hover:text-[#DC3B3E]"
            >
              <Mail className="h-4 w-4 text-[#DC3B3E]" />
              {siteConfig.cta.email}
            </a>
            <a
              href={siteConfig.cta.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackEvent('contact_channel_click', { channel: 'whatsapp', location: 'cta' })}
              className="inline-flex items-center gap-2 rounded-sm border border-white/15 bg-[#141414] px-4 py-2.5 text-xs font-medium text-white transition-all hover:border-[#DC3B3E] hover:text-[#DC3B3E]"
            >
              <MessageCircle className="h-4 w-4 text-[#DC3B3E]" />
              WhatsApp
            </a>
          </div>
        </motion.div>

        {/* Right Compact Project Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <div className="rounded-lg border border-white/10 bg-[#141414] p-6 sm:p-8 shadow-[0_0_40px_rgba(0,0,0,0.65)]">
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <CheckCircle2 className="h-12 w-12 text-[#DC3B3E] mb-4" />
                <h3 className="font-display text-3xl tracking-wide text-white">
                  BRIEF RECEIVED.
                </h3>
                <p className="mt-2 max-w-sm text-sm text-[#9A968F]">
                  Thanks, {name}. Our team will get back to you within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setPhone('');
                    setDetails('');
                  }}
                  className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#DC3B3E] hover:underline"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="tvh-name" className="block text-[11px] uppercase tracking-[0.18em] text-[#9A968F] mb-1.5">
                      Your Name
                    </label>
                    <input
                      id="tvh-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Mercer"
                      className="w-full rounded-sm border border-white/15 bg-[#121212] px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-[#DC3B3E] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="tvh-phone" className="block text-[11px] uppercase tracking-[0.18em] text-[#9A968F] mb-1.5">
                      Contact Number
                    </label>
                    <input
                      id="tvh-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full rounded-sm border border-white/15 bg-[#121212] px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-[#DC3B3E] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="tvh-service" className="block text-[11px] uppercase tracking-[0.18em] text-[#9A968F] mb-1.5">
                    What Do You Need?
                  </label>
                  <select
                    id="tvh-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full rounded-sm border border-white/15 bg-[#121212] px-3.5 py-2.5 text-sm text-white focus:border-[#DC3B3E] focus:outline-none"
                  >
                    {siteConfig.cta.services.map((srv) => (
                      <option key={srv} value={srv}>
                        {srv}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="tvh-details" className="block text-[11px] uppercase tracking-[0.18em] text-[#9A968F] mb-1.5">
                    Project Brief
                  </label>
                  <textarea
                    id="tvh-details"
                    rows={3}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Timeline, deliverables, or links..."
                    className="w-full resize-none rounded-sm border border-white/15 bg-[#121212] px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-[#DC3B3E] focus:outline-none"
                  />
                </div>

                {error && (
                  <div className="rounded-sm border border-[#DC3B3E]/40 bg-[#DC3B3E]/10 px-3.5 py-2.5 text-xs text-white/90">
                    <p>{error}</p>
                    <a
                      href={buildMailtoHref()}
                      className="mt-1 inline-block font-semibold text-[#DC3B3E] underline hover:text-white"
                    >
                      Open pre-filled email instead →
                    </a>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="group flex w-full items-center justify-center gap-2 rounded-sm bg-[#DC3B3E] px-6 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-white transition-all duration-300 hover:bg-[#B82E31] hover:shadow-[0_0_28px_rgba(220,59,62,0.45)] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {submitting ? (
                    <>
                      Sending...
                      <Loader2 className="h-4 w-4 animate-spin" />
                    </>
                  ) : (
                    <>
                      {siteConfig.cta.buttonText}
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
