import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { IMAGES } from '../data/studioData';
import { AmbientArchitectureCanvas } from './AmbientArchitectureCanvas';

interface HeroSectionProps {
  onExploreProjects: () => void;
  onFreeConsultation: () => void;
}

const HERO_SLIDES = [
  {
    src: IMAGES.heroLiving,
    alt: 'Double-height luxury modern living room with travertine hearth and champagne brass chandelier',
    caption: '01 · Contemporary Villa Residence, Alibaug',
  },
  {
    src: IMAGES.villaCourtyard,
    alt: 'Sunlit limestone and walnut timber luxury villa courtyard lounge',
    caption: '02 · Courtyard Sanctuary, Jubilee Hills',
  },
  {
    src: IMAGES.diningApartment,
    alt: 'Sculptural travertine dining room with champagne brass linear lighting',
    caption: '03 · Lateral Penthouse Gallery, Worli Sea Face',
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreProjects,
  onFreeConsultation,
}) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [scrollOffset, setScrollOffset] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = Math.min(window.scrollY, window.innerHeight);
      setScrollOffset(y * 0.25);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden flex items-end lg:items-center bg-[#181615] text-[#F7F4EF]"
    >
      {/* Cross-fading full-bleed architectural photography with subtle parallax */}
      <div
        className="absolute inset-0 will-change-transform"
        style={{ transform: `translate3d(0, ${scrollOffset}px, 0) scale(1.06)` }}
      >
        {HERO_SLIDES.map((slide, idx) => (
          <img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            referrerPolicy="no-referrer"
            loading={idx === 0 ? 'eager' : 'lazy'}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-out ${
              idx === activeSlide ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
      </div>

      {/* Measured contrast scrim for WCAG AA legibility */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#181615]/88 via-[#181615]/48 to-[#181615]/35"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#181615]/75 via-[#181615]/30 to-transparent"
        aria-hidden="true"
      />

      {/* Subtle Three.js Floating Architectural Sculpture & Light Motes */}
      <AmbientArchitectureCanvas className="absolute inset-0 z-10" />

      {/* Main Hero Content */}
      <div className="relative z-20 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-32 pb-20 sm:pb-24 lg:py-32">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs sm:text-sm tracking-[0.22em] uppercase text-[#D4B98C] font-medium mb-5"
          >
            Architectural Interiors · Bespoke Residences · Turnkey Execution
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-[clamp(2.65rem,5.5vw,4.75rem)] leading-[1.06] tracking-tight text-[#FAF8F5] font-medium mb-6"
            style={{ textWrap: 'balance' }}
          >
            Designing Spaces. Creating Experiences.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="text-base sm:text-lg text-[#EAE3D8]/90 leading-relaxed max-w-2xl mb-10"
          >
            Transforming ordinary spaces into extraordinary living experiences
            through timeless design and exceptional craftsmanship.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.44, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={onExploreProjects}
              className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#B89768] hover:bg-[#D4B98C] text-[#181615] text-sm font-semibold tracking-wider uppercase rounded-md transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF8F5]"
            >
              <span>Explore Our Projects</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onFreeConsultation}
              className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#181615]/60 hover:bg-[#F7F4EF] text-[#FAF8F5] hover:text-[#181615] border border-[#F7F4EF]/35 text-sm font-semibold tracking-wider uppercase rounded-md transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B98C]"
            >
              <span>Get a Free Consultation</span>
            </button>
          </motion.div>
        </div>

        {/* Bottom slide selector & scroll cue */}
        <div className="mt-16 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.caption}
                  type="button"
                  aria-label={`View slide ${idx + 1}: ${slide.caption}`}
                  onClick={() => setActiveSlide(idx)}
                  className={`h-1 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === activeSlide
                      ? 'w-10 bg-[#D4B98C]'
                      : 'w-4 bg-white/30 hover:bg-white/60'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-[#EAE3D8]/85 tracking-wide">
              {HERO_SLIDES[activeSlide].caption}
            </span>
          </div>

          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="hidden sm:inline-flex items-center gap-2 text-xs tracking-widest uppercase text-[#EAE3D8]/80 hover:text-[#D4B98C] transition-colors"
          >
            <span>Scroll to Explore</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};
