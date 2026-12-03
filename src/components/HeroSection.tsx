import React, { lazy, Suspense, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { IMAGES } from '../data/studioData';
import { useLanguage } from '../i18n/LanguageContext';

const AmbientArchitectureCanvas = lazy(() =>
  import('./AmbientArchitectureCanvas').then((m) => ({
    default: m.AmbientArchitectureCanvas,
  }))
);

interface HeroSectionProps {
  onExploreProjects: () => void;
  onGetConsultation: () => void;
}

const SLIDE_IMAGES = [
  IMAGES.heroLiving,
  IMAGES.villaCourtyard,
  IMAGES.diningApartment,
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreProjects,
  onGetConsultation,
}) => {
  const { t } = useLanguage();
  const [activeSlide, setActiveSlide] = useState(0);
  const sectionRef = React.useRef<HTMLElement | null>(null);
  const parallaxRef = React.useRef<HTMLDivElement | null>(null);
  const floatRef = React.useRef<HTMLDivElement | null>(null);
  const isHeroVisibleRef = React.useRef(true);

  useEffect(() => {
    const interval = window.setInterval(() => {
      if (!isHeroVisibleRef.current || document.hidden) return;
      setActiveSlide((prev) => (prev + 1) % SLIDE_IMAGES.length);
    }, 6500);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const targetEl = parallaxRef.current;
    const floatEl = floatRef.current;
    if (!sectionEl || !targetEl) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let rafId: number | null = null;
    let isVisible = true;

    const applyParallax = () => {
      rafId = null;
      if (!isVisible || prefersReducedMotion) return;
      const y = Math.min(window.scrollY, window.innerHeight);
      targetEl.style.transform = `translate3d(0, ${(y * 0.2).toFixed(1)}px, 0) scale(1.07)`;
    };

    const onScroll = () => {
      if (!isVisible || prefersReducedMotion || rafId !== null) return;
      rafId = window.requestAnimationFrame(applyParallax);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        isHeroVisibleRef.current = isVisible;
        if (floatEl) {
          floatEl.style.animationPlayState = isVisible ? 'running' : 'paused';
        }
        targetEl.style.willChange = isVisible ? 'transform' : 'auto';
        if (isVisible && !prefersReducedMotion && rafId === null) {
          rafId = window.requestAnimationFrame(applyParallax);
        }
      },
      { threshold: 0 }
    );

    observer.observe(sectionEl);
    if (!prefersReducedMotion) {
      applyParallax();
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen w-full overflow-hidden flex items-end lg:items-center bg-[#20201E] text-[#FFFFFF]"
    >
      {/* Full-Screen Interior Photography with Cross-Fade, Parallax & Gentle Float */}
      <div
        ref={parallaxRef}
        className="absolute inset-0 will-change-transform"
        style={{ transform: 'translate3d(0, 0, 0) scale(1.07)' }}
      >
        <div ref={floatRef} className="relative w-full h-full animate-float-hero">
          {SLIDE_IMAGES.map((src, idx) => (
            <img
              key={src}
              src={src}
              alt={t.hero.slides[idx]?.alt || ''}
              referrerPolicy="no-referrer"
              loading={idx === 0 ? 'eager' : 'lazy'}
              decoding="async"
              fetchPriority={idx === 0 ? 'high' : 'low'}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-out ${
                idx === activeSlide ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Subtle Dark Overlay for Text Readability */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#20201E]/90 via-[#20201E]/50 to-[#20201E]/35"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#20201E]/78 via-[#20201E]/32 to-transparent"
        aria-hidden="true"
      />

      {/* Subtle Three.js Architectural Geometry (lazy-loaded after hero paint) */}
      <Suspense fallback={null}>
        <AmbientArchitectureCanvas className="absolute inset-0 z-10" />
      </Suspense>

      {/* Editorial Hero Content */}
      <div className="relative z-20 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-24 pb-12 sm:pt-28 sm:pb-16 lg:py-24 xl:py-28">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs sm:text-sm tracking-[0.22em] uppercase text-[#D8C9B5] font-medium mb-4 sm:mb-5"
          >
            {t.hero.eyebrow}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-[clamp(2.15rem,5vw,4.65rem)] leading-[1.08] tracking-tight text-[#FFFFFF] font-medium mb-5 sm:mb-6"
            style={{ textWrap: 'balance' }}
          >
            {t.hero.headlineLine1}
            <br />
            {t.hero.headlineLine2}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="text-base sm:text-lg text-[#F5F0E8]/90 leading-relaxed max-w-2xl mb-8 sm:mb-10"
          >
            {t.hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.44, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-4"
          >
            <button
              type="button"
              onClick={onExploreProjects}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-4 bg-[#B89B68] hover:bg-[#D8C9B5] text-[#20201E] text-sm font-semibold tracking-wider uppercase rounded-md transition-colors duration-200 whitespace-normal sm:whitespace-nowrap text-center shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
            >
              <span>{t.hero.exploreCta}</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>

            <button
              type="button"
              onClick={onGetConsultation}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-4 bg-[#20201E]/65 hover:bg-[#F5F0E8] text-[#FFFFFF] hover:text-[#20201E] border border-[#F5F0E8]/40 text-sm font-semibold tracking-wider uppercase rounded-md transition-colors duration-200 whitespace-normal sm:whitespace-nowrap text-center shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89B68]"
            >
              <span>{t.hero.consultationCta}</span>
            </button>
          </motion.div>
        </div>

        {/* Bottom Slide Controls & Scroll-Down Animation */}
        <div className="mt-10 sm:mt-14 pt-5 sm:pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 min-w-0">
            <div className="flex items-center gap-2 shrink-0">
              {SLIDE_IMAGES.map((src, idx) => (
                <button
                  key={src}
                  type="button"
                  aria-label={t.hero.slides[idx]?.caption || `Slide ${idx + 1}`}
                  onClick={() => setActiveSlide(idx)}
                  className={`h-1 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === activeSlide
                      ? 'w-10 bg-[#B89B68]'
                      : 'w-4 bg-white/30 hover:bg-white/60'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-[#F5F0E8]/85 tracking-wide min-w-0">
              {t.hero.slides[activeSlide]?.caption}
            </span>
          </div>

          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 text-xs tracking-widest uppercase text-[#F5F0E8]/85 hover:text-[#B89B68] transition-colors"
          >
            <span>{t.hero.scrollDown}</span>
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex"
            >
              <ArrowDown className="w-3.5 h-3.5" />
            </motion.span>
          </a>
        </div>
      </div>
    </section>
  );
};
