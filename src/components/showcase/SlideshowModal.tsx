import { useCallback, useEffect, useId, useRef, useState, type TouchEvent } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { CategoryConfig, MediaAsset, StudioConfig } from '../../TVH-visuals/getAssets';

export interface ActiveSlideshow {
  studio: StudioConfig;
  category: CategoryConfig;
  assets: MediaAsset[];
  triggerEl: HTMLElement | null;
}

interface SlideshowModalProps {
  active: ActiveSlideshow | null;
  onClose: () => void;
}

export function SlideshowModal({ active, onClose }: SlideshowModalProps) {
  const titleId = useId();
  const shouldReduceMotion = useReducedMotion();

  const [currentIndex, setCurrentIndex] = useState(0);
  const backdropRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const skipFocusReturnRef = useRef(false);

  const serviceInfo = active?.category.serviceInfo;
  const assets = active?.assets ?? [];
  const total = assets.length;
  const currentAsset = assets[currentIndex];

  const pauseCurrentVideo = useCallback(() => {
    if (videoRef.current && !videoRef.current.paused) {
      videoRef.current.pause();
    }
  }, []);

  const handleClose = useCallback(() => {
    pauseCurrentVideo();
    onClose();
  }, [onClose, pauseCurrentVideo]);

  const handleScrollToContact = useCallback(() => {
    skipFocusReturnRef.current = true;
    handleClose();
    requestAnimationFrame(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    });
  }, [handleClose]);

  const goTo = useCallback(
    (nextIndex: number) => {
      if (total <= 1) return;
      pauseCurrentVideo();
      setCurrentIndex(((nextIndex % total) + total) % total);
    },
    [pauseCurrentVideo, total]
  );

  const goPrev = useCallback(() => goTo(currentIndex - 1), [currentIndex, goTo]);
  const goNext = useCallback(() => goTo(currentIndex + 1), [currentIndex, goTo]);

  // Reset slide index whenever a new category is opened
  useEffect(() => {
    if (active) {
      skipFocusReturnRef.current = false;
      setCurrentIndex(0);
    }
  }, [active]);

  // Pause video on unmount or when leaving slide
  useEffect(() => {
    return () => {
      pauseCurrentVideo();
    };
  }, [currentIndex, pauseCurrentVideo]);

  // Preload neighbouring images
  useEffect(() => {
    if (!active || total <= 1) return;
    const neighbors = [
      assets[(currentIndex - 1 + total) % total],
      assets[(currentIndex + 1) % total],
    ];
    for (const item of neighbors) {
      if (item && item.type === 'image') {
        const img = new Image();
        img.src = item.url;
      }
    }
  }, [active, assets, currentIndex, total]);

  // Scroll lock (documentElement + body + non-passive backdrop listeners for Lenis)
  useEffect(() => {
    if (!active) return;

    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    const backdrop = backdropRef.current;
    const preventScroll = (e: Event) => {
      const target = e.target as Node | null;
      if (dialogRef.current && target && dialogRef.current.contains(target)) {
        return;
      }
      e.preventDefault();
    };

    backdrop?.addEventListener('wheel', preventScroll, { passive: false });
    backdrop?.addEventListener('touchmove', preventScroll, { passive: false });

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      backdrop?.removeEventListener('wheel', preventScroll);
      backdrop?.removeEventListener('touchmove', preventScroll);
    };
  }, [active]);

  // Focus management: move focus in on open, trap Tab, return focus to opening card on close
  useEffect(() => {
    if (!active) return;
    const triggerEl = active.triggerEl;

    const frameId = requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleClose();
        return;
      }

      if (e.key === 'ArrowLeft' && total > 1) {
        e.preventDefault();
        goPrev();
        return;
      }

      if (e.key === 'ArrowRight' && total > 1) {
        e.preventDefault();
        goNext();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), video[controls], [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      cancelAnimationFrame(frameId);
      document.removeEventListener('keydown', handleKeyDown);
      if (!skipFocusReturnRef.current && triggerEl && triggerEl.isConnected) {
        triggerEl.focus();
      }
    };
  }, [active, goNext, goPrev, handleClose, total]);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || touchStartY.current === null || total <= 1) {
      touchStartX.current = null;
      touchStartY.current = null;
      return;
    }

    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;

    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      if (dx > 0) {
        goPrev();
      } else {
        goNext();
      }
    }
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {active && (
        <motion.div
          ref={backdropRef}
          key="tvh-showcase-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
          onClick={handleClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/85 p-2 sm:p-6 backdrop-blur-md"
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            data-lenis-prevent
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="tvh-modal-dialog relative flex flex-col overflow-hidden rounded-lg border border-white/10 bg-[#141414] text-[#EAE6DF] shadow-2xl"
          >
            {/* Modal Header */}
            <div className="flex shrink-0 items-center justify-between gap-4 border-b border-white/10 bg-[#0A0A0A] px-4 py-3 sm:px-6 sm:py-4">
              <div className="min-w-0">
                <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9A968F]">
                  {active.studio.title}
                </span>
                <h3
                  id={titleId}
                  className="truncate font-display text-2xl sm:text-3xl tracking-[0.02em] text-white"
                >
                  {active.category.title}
                </h3>
              </div>

              <div className="flex shrink-0 items-center gap-3 sm:gap-4">
                {total > 1 && (
                  <span className="text-xs font-medium tracking-wider text-[#9A968F]">
                    {currentIndex + 1} / {total}
                  </span>
                )}
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={handleClose}
                  aria-label="Close slideshow"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#181818] text-[#EAE6DF] transition-colors hover:border-[#DC3B3E] hover:text-[#DC3B3E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DC3B3E]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Stage */}
            {serviceInfo ? (
              <div
                data-lenis-prevent
                className="flex-1 min-h-0 overflow-y-auto px-6 py-8 sm:px-10 sm:py-10"
              >
                <div className="mx-auto flex min-h-full max-w-4xl flex-col justify-center">
                  <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start md:gap-12">
                    <div className="md:col-span-5">
                      <span
                        aria-hidden="true"
                        className="block font-display text-6xl sm:text-7xl leading-none tracking-[0.02em] text-white/[0.07] select-none"
                      >
                        {active.category.number}
                      </span>
                      <p className="mt-3 font-display text-2xl sm:text-3xl md:text-[2rem] leading-[1.15] tracking-[0.02em] text-white">
                        {serviceInfo.tagline}
                      </p>
                    </div>

                    <div className="md:col-span-7">
                      <p className="max-w-[60ch] text-[17px] sm:text-[18px] leading-relaxed text-[#C8C3BA]">
                        {serviceInfo.body}
                      </p>

                      {serviceInfo.points.length > 0 && (
                        <ul className="mt-6 max-w-[60ch] space-y-3">
                          {serviceInfo.points.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-3 text-sm sm:text-[15px] leading-relaxed text-[#EAE6DF]/90"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-[0.6em] h-[2px] w-3 shrink-0 bg-[#DC3B3E]"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {serviceInfo.cta ? (
                        <div className="mt-8">
                          <button
                            type="button"
                            onClick={handleScrollToContact}
                            className="inline-flex items-center gap-2 rounded-sm bg-[#DC3B3E] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#c52f32] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DC3B3E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141414]"
                          >
                            {serviceInfo.cta.label}
                            <ArrowUpRight className="h-4 w-4" />
                          </button>
                        </div>
                      ) : (
                        <div className="mt-8 flex max-w-[60ch] flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                          <p className="text-xs sm:text-sm text-[#9A968F]">
                            Interested in this? Let us know.
                          </p>
                          <button
                            type="button"
                            onClick={handleScrollToContact}
                            className="inline-flex items-center gap-1.5 rounded-sm border border-white/20 bg-transparent px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#EAE6DF] transition-colors hover:border-[#DC3B3E] hover:text-[#DC3B3E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DC3B3E]"
                          >
                            Start a project
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ) : total === 0 ? (
              <div className="flex flex-1 min-h-0 flex-col items-center justify-center gap-4 px-6 py-8 text-center">
                <span
                  aria-hidden="true"
                  className="font-display text-6xl leading-none text-white/[0.06] select-none"
                >
                  {active.category.number}
                </span>
                <p className="text-sm sm:text-base text-[#9A968F]">
                  Mockups for this category are being added.
                </p>
                <button
                  type="button"
                  onClick={handleClose}
                  className="rounded-sm border border-white/15 bg-[#181818] px-5 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#EAE6DF] transition-colors hover:border-[#DC3B3E] hover:text-[#DC3B3E]"
                >
                  Close
                </button>
              </div>
            ) : (
              <>
                <div
                  onTouchStart={handleTouchStart}
                  onTouchEnd={handleTouchEnd}
                  className="relative flex flex-1 min-h-0 items-center justify-center overflow-hidden bg-black px-3 py-3 sm:px-14 sm:py-5"
                >
                  {total > 1 && (
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous mockup"
                      className="flex absolute left-2 sm:left-3 top-1/2 z-10 h-8 w-8 sm:h-10 sm:w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#121212]/90 text-[#EAE6DF] transition-colors hover:border-[#DC3B3E] hover:text-[#DC3B3E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DC3B3E]"
                    >
                      <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
                    </button>
                  )}

                  {currentAsset && currentAsset.type === 'video' ? (
                    <video
                      ref={videoRef}
                      key={currentAsset.url}
                      src={currentAsset.url}
                      controls
                      playsInline
                      className="max-h-full max-w-full w-auto h-auto rounded object-contain"
                    />
                  ) : currentAsset ? (
                    <img
                      key={currentAsset.url}
                      src={currentAsset.url}
                      alt={`${active.category.title} — ${currentIndex + 1} of ${total}`}
                      className="max-h-full max-w-full w-auto h-auto rounded object-contain select-none"
                    />
                  ) : null}

                  {total > 1 && (
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next mockup"
                      className="flex absolute right-2 sm:right-3 top-1/2 z-10 h-8 w-8 sm:h-10 sm:w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#121212]/90 text-[#EAE6DF] transition-colors hover:border-[#DC3B3E] hover:text-[#DC3B3E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DC3B3E]"
                    >
                      <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
                    </button>
                  )}
                </div>

                {/* Thumbnail Strip */}
                {total > 1 && (
                  <div className="tvh-modal-thumbnails shrink-0 overflow-x-auto border-t border-white/10 bg-[#0A0A0A] px-4 py-3">
                    <div className="mx-auto flex w-max items-center gap-2">
                      {assets.map((asset, index) => {
                        const isActive = index === currentIndex;
                        return (
                          <button
                            key={asset.url}
                            type="button"
                            onClick={() => goTo(index)}
                            aria-label={`View mockup ${index + 1}`}
                            aria-current={isActive ? 'true' : undefined}
                            className={`relative h-11 w-16 shrink-0 overflow-hidden rounded border transition-all ${
                              isActive
                                ? 'border-[#DC3B3E] ring-1 ring-[#DC3B3E]'
                                : 'border-white/10 opacity-55 hover:opacity-100'
                            }`}
                          >
                            {asset.type === 'video' ? (
                              <video
                                src={asset.url}
                                muted
                                playsInline
                                preload="metadata"
                                aria-hidden="true"
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <img
                                src={asset.url}
                                alt=""
                                loading="lazy"
                                decoding="async"
                                className="h-full w-full object-cover"
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
