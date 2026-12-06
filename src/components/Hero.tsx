import { useState } from 'react';
import { motion } from 'framer-motion';
import { Camera } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { HeroAnnotations } from './HeroAnnotations';

interface HeroProps {
  introDone: boolean;
}

export function Hero({ introDone }: HeroProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const reveal = {
    hidden: { opacity: 0, y: 18 },
    visible: (delay: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
    }),
  };

  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-[#111111] pt-20 pb-0 lg:flex-row lg:items-center"
    >
      {/* Bottom-left warm crimson ambient glow matching reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-24 h-[460px] w-[460px] rounded-full opacity-45 blur-[130px]"
        style={{
          background: 'radial-gradient(circle, #8E1E1E 0%, #4A0D0E 48%, transparent 78%)',
        }}
      />

      {/* Right-side warm studio backlight behind subject */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[18%] right-[6%] h-[460px] w-[460px] rounded-full opacity-35 blur-[130px]"
        style={{
          background: 'radial-gradient(circle, #DC3B3E 0%, #8A1E20 45%, transparent 75%)',
        }}
      />

      {/* Main Container */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-6 sm:px-10 lg:grid-cols-12 lg:min-h-[calc(100vh-5rem)]">
        {/* LEFT COLUMN */}
        <div className="lg:col-span-6 flex flex-col items-start py-10 lg:py-0">
          {/* Eyebrow */}
          <motion.div
            custom={0.05}
            initial={false}
            animate={introDone ? 'visible' : 'visible'}
            variants={reveal}
            className="mb-6 flex items-center gap-3.5"
          >
            <span className="h-[1px] w-7 bg-[#DC3B3E]" />
            <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#9A968F]">
              THE VISUAL HOUSE — YOUR CREATIVE PARTNER
            </span>
          </motion.div>

          {/* Stacked Condensed Headline — Barlow Condensed with crisp spacing */}
          <motion.h1
            custom={0.14}
            initial={false}
            animate={introDone ? 'visible' : 'visible'}
            variants={reveal}
            className="font-display font-extrabold text-[3rem] sm:text-[3.9rem] lg:text-[4.35rem] xl:text-[4.75rem] leading-[1.05] tracking-[0.025em] uppercase text-[#EAE6DF] space-y-1"
          >
            <span className="block">YOUR ONLY</span>
            <span className="block text-[#DC3B3E]">HOUSE</span>
            <span className="block">FOR ALL</span>
            <span className="block">CREATIVE NEEDS.</span>
          </motion.h1>

          {/* Supporting Copy */}
          <motion.div
            custom={0.22}
            initial={false}
            animate={introDone ? 'visible' : 'visible'}
            variants={reveal}
            className="mt-7 max-w-md space-y-2 text-[13px] sm:text-sm leading-[1.65] text-[#9A968F]"
          >
            <p>{siteConfig.hero.differentiator}</p>
          </motion.div>

          {/* Dual CTAs */}
          <motion.div
            custom={0.3}
            initial={false}
            animate={introDone ? 'visible' : 'visible'}
            variants={reveal}
            className="mt-7 flex flex-wrap items-center gap-4"
          >
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-[3px] bg-[#DC3B3E] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#EAE6DF] transition-all duration-300 hover:bg-[#B82E31] hover:shadow-[0_0_24px_rgba(220,59,62,0.4)]"
            >
              {siteConfig.hero.primaryCta}
            </a>

            <a
              href="#work"
              className="inline-flex items-center justify-center rounded-[3px] border border-white/20 bg-transparent px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#EAE6DF] transition-all duration-300 hover:border-[#DC3B3E]/70 hover:bg-[#DC3B3E]/10"
            >
              {siteConfig.hero.secondaryCta}
            </a>
          </motion.div>

          {/* Subtle Services Strip */}
          <motion.p
            custom={0.36}
            initial={false}
            animate={introDone ? 'visible' : 'visible'}
            variants={reveal}
            className="mt-7 text-[11px] tracking-[0.06em] text-[#9A968F]/75"
          >
            Video Editing &nbsp;·&nbsp; Graphic Design &nbsp;·&nbsp; Motion &nbsp;·&nbsp; Web &nbsp;·&nbsp; Branding
          </motion.p>
        </div>

        {/* RIGHT COLUMN SPACER (preserves 6-col text layout on desktop) */}
        <div className="hidden lg:block lg:col-span-6" />
      </div>

      {/* RIGHT-SIDE FULL-BLEED STUDIO PORTRAIT — Linear Edge Blend */}
      {!imgFailed ? (
        <motion.div
          custom={0.2}
          initial={false}
          animate={introDone ? 'visible' : 'visible'}
          variants={reveal}
          className="pointer-events-none relative mt-4 h-[460px] w-full overflow-hidden sm:h-[540px] lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:z-[2] lg:h-full lg:w-[60%] xl:w-[56%]"
          style={{
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, rgba(0, 0, 0, 0.45) 18%, black 42%)',
            maskImage:
              'linear-gradient(to right, transparent 0%, rgba(0, 0, 0, 0.45) 18%, black 42%)',
          }}
        >
          <picture className="block h-full w-full">
            <source
              srcSet="/images/founder-tvh-720.webp 720w, /images/founder-tvh.webp 1115w"
              sizes="(max-width: 1023px) 100vw, 56vw"
              type="image/webp"
            />
            <img
              src={siteConfig.hero.founderImageFallback}
              alt="Founder and Creative Director of The Visual House (TVH)"
              width={1115}
              height={1652}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover object-[50%_18%]"
              style={{
                filter: 'brightness(0.84) contrast(1.06) saturate(0.88)',
              }}
            />
          </picture>
          {/* Seamless linear blends on left, right, top, and bottom edges */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#121212] via-[#121212]/45 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-28 bg-gradient-to-l from-[#121212]/75 via-[#121212]/25 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#121212]/80 via-[#121212]/25 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#121212] via-[#121212]/45 to-transparent"
          />
          <HeroAnnotations />
        </motion.div>
      ) : (
        <div className="relative z-10 flex h-64 w-full flex-col items-center justify-center px-6 text-center lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[50%]">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#DC3B3E]/15 text-[#DC3B3E]">
            <Camera className="h-5 w-5" />
          </div>
          <span className="font-display text-2xl tracking-[0.14em] text-[#EAE6DF]/70">
            PHOTO HERE
          </span>
        </div>
      )}
    </section>
  );
}
