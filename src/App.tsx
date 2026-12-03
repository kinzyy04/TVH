import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import { CustomCursor } from './components/CustomCursor';
import { IntroSplash } from './components/IntroSplash';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { NetflixShowcase } from './components/showcase/NetflixShowcase';
import { StatsSection } from './components/StatsSection';
import { WhyChooseTVH } from './components/WhyChooseTVH';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';

export function App() {
  const [introDone, setIntroDone] = useState(false);

  useEffect(() => {
    if (!introDone) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    // Smooth anchor navigation with Lenis
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const el = document.querySelector(href);
      if (el) {
        e.preventDefault();
        lenis.scrollTo(el as HTMLElement, { offset: -20 });
      }
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('click', handleAnchorClick);
      lenis.destroy();
    };
  }, [introDone]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#121212] text-[#EAE6DF]">
        {/* Subtle Film Grain Overlay */}
        <div aria-hidden="true" className="film-grain" />

        {/* Custom Cinematic Cursor */}
        <CustomCursor />

        {/* 1. Intro Splash Curtain */}
        <IntroSplash onComplete={() => setIntroDone(true)} />

        {/* Sticky Navbar */}
        <Navbar />

        <main>
          {/* 2. Hero Split Panel */}
          <Hero introDone={introDone} />

          {/* 3. Work Showcase: Horizontal Rolling B-Roll Strips */}
          <NetflixShowcase />

          {/* 4. TVH in Numbers */}
          <StatsSection />

          {/* 5. Why Choose TVH */}
          <WhyChooseTVH />

          {/* 6. Final CTA */}
          <FinalCTA />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
