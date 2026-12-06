import { useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import { CustomCursor } from './components/CustomCursor';
import { IntroSplash } from './components/IntroSplash';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ServicesIndexPage } from './pages/ServicesIndexPage';
import { PillarPage } from './pages/PillarPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { BlogIndexPage } from './pages/BlogIndexPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { NotFoundPage } from './pages/NotFoundPage';

export function App({ isServer = false }: { isServer?: boolean }) {
  const [introDone, setIntroDone] = useState(isServer);
  const { pathname, hash } = useLocation();

  // Scroll to top or hash on route change
  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  useEffect(() => {
    if (!introDone || typeof window === 'undefined') return;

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
        {!isServer && <CustomCursor />}

        {/* 1. Intro Splash Curtain (home only, non-blocking for bots/SSR) */}
        {!isServer && pathname === '/' && (
          <IntroSplash onComplete={() => setIntroDone(true)} />
        )}

        {/* Sticky Navbar */}
        <Navbar />

        <main>
          <Routes>
            <Route path="/" element={<HomePage introDone={introDone} />} />
            <Route path="/services" element={<ServicesIndexPage />} />
            <Route path="/services/" element={<ServicesIndexPage />} />
            <Route path="/services/static-visual" element={<PillarPage pillarId="static-visual" />} />
            <Route path="/services/static-visual/" element={<PillarPage pillarId="static-visual" />} />
            <Route path="/services/motion-studio" element={<PillarPage pillarId="motion-studio" />} />
            <Route path="/services/motion-studio/" element={<PillarPage pillarId="motion-studio" />} />
            <Route path="/services/creative-management" element={<PillarPage pillarId="creative-management" />} />
            <Route path="/services/creative-management/" element={<PillarPage pillarId="creative-management" />} />
            <Route path="/services/:slug" element={<ServiceDetailPage />} />
            <Route path="/services/:slug/" element={<ServiceDetailPage />} />

            <Route path="/portfolio" element={<PortfolioPage />} />
            <Route path="/portfolio/" element={<PortfolioPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/about/" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/contact/" element={<ContactPage />} />

            <Route path="/blog" element={<BlogIndexPage />} />
            <Route path="/blog/" element={<BlogIndexPage />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
            <Route path="/blog/:slug/" element={<BlogPostPage />} />

            <Route path="/404.html" element={<NotFoundPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
