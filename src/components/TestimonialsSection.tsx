import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Star, ExternalLink } from 'lucide-react';
import { BUSINESS_INFO, EDITABLE_REVIEW_SLOTS } from '../data/studioData';
import { useLanguage } from '../i18n/LanguageContext';
import { ScrollReveal } from './ScrollReveal';

export const TestimonialsSection: React.FC = () => {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex(
      (prev) =>
        (prev - 1 + EDITABLE_REVIEW_SLOTS.length) % EDITABLE_REVIEW_SLOTS.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % EDITABLE_REVIEW_SLOTS.length);
  };

  const currentSlot = EDITABLE_REVIEW_SLOTS[activeIndex];
  const locSlot = t.testimonials.slots[activeIndex];

  return (
    <section
      id="testimonials"
      className="py-20 sm:py-28 bg-[#FFFFFF] text-[#20201E] overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Verified Google Rating Summary */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <ScrollReveal variant="fade-right" duration={0.65} className="max-w-2xl">
            <p className="text-xs tracking-[0.2em] uppercase text-[#B89B68] font-semibold mb-3">
              {t.testimonials.eyebrow}
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,3.15rem)] leading-[1.1] tracking-tight font-medium text-[#20201E]">
              {t.testimonials.title}
            </h2>
          </ScrollReveal>

          {/* Verified Google Business Rating Summary Card */}
          <ScrollReveal variant="fade-left" duration={0.65} delay={100} className="shrink-0 min-w-0 max-w-full">
            <div className="bg-[#F5F0E8] border border-[#D8C9B5] rounded-xl px-5 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-6">
              <div className="min-w-0">
                <div className="flex items-center gap-1 text-[#B89B68] mb-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#B89B68]" />
                  ))}
                </div>
                <p className="text-sm font-semibold text-[#20201E] tabular-nums">
                  {BUSINESS_INFO.googleRating} {t.testimonials.starsSuffix} ·{' '}
                  {BUSINESS_INFO.googleReviewCount} {t.testimonials.reviewsLabel}
                </p>
                <p className="text-xs text-[#A99A89]">
                  {t.testimonials.listedPrefix}
                  {BUSINESS_INFO.name}
                  {t.testimonials.listedSuffix}
                </p>
              </div>

              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#20201E] hover:bg-[#B89B68] text-[#FFFFFF] hover:text-[#20201E] text-xs font-semibold uppercase tracking-wider rounded-md transition-colors whitespace-normal sm:whitespace-nowrap text-center shrink-0"
              >
                <span>{t.testimonials.googleReviewsCta}</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </ScrollReveal>
        </div>

        {/* Editable Authentic Review Carousel */}
        <ScrollReveal variant="zoom-in" duration={0.7}>
          <div className="bg-[#F5F0E8] border border-[#D8C9B5] rounded-xl p-5 sm:p-10 lg:p-12">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="flex items-center gap-1 text-[#B89B68]" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#B89B68]" />
                ))}
              </div>
              <span className="text-xs font-mono text-[#A99A89]">
                {t.testimonials.editableBadge}
              </span>
            </div>

            <div className="min-h-[150px] flex items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${currentSlot.id}-${t.testimonials.editableBadge}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full"
                >
                  <p className="font-serif text-xl sm:text-2xl lg:text-[1.7rem] leading-relaxed text-[#20201E] mb-8">
                    “{locSlot?.placeholderNote ?? currentSlot.placeholderNote}”
                  </p>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-[#D8C9B5]">
                    <div>
                      <div className="text-base font-semibold text-[#20201E]">
                        {locSlot?.slotLabel ?? currentSlot.slotLabel}
                      </div>
                      <div className="text-xs text-[#A99A89]">
                        {locSlot?.projectTag ?? currentSlot.projectTag}
                      </div>
                    </div>

                    <a
                      href={BUSINESS_INFO.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#B89B68] hover:text-[#20201E] transition-colors"
                    >
                      <span>{t.testimonials.readGoogleCta}</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Carousel Controls */}
            <div className="mt-8 pt-6 border-t border-[#D8C9B5] flex items-center justify-between">
              <div className="flex items-center gap-2">
                {EDITABLE_REVIEW_SLOTS.map((slot, idx) => (
                  <button
                    key={slot.id}
                    type="button"
                    aria-label={`${locSlot?.slotLabel || 'Review'} ${idx + 1}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === activeIndex
                        ? 'w-8 bg-[#20201E]'
                        : 'w-3 bg-[#D8C9B5] hover:bg-[#B89B68]'
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label={t.testimonials.prevReviewAria}
                  onClick={handlePrev}
                  className="w-11 h-11 rounded-md border border-[#D8C9B5] bg-[#FFFFFF] hover:bg-[#20201E] hover:text-[#FFFFFF] hover:border-[#20201E] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label={t.testimonials.nextReviewAria}
                  onClick={handleNext}
                  className="w-11 h-11 rounded-md border border-[#D8C9B5] bg-[#FFFFFF] hover:bg-[#20201E] hover:text-[#FFFFFF] hover:border-[#20201E] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
