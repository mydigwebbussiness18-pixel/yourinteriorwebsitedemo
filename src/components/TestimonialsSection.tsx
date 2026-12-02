import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/studioData';

export const TestimonialsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const current = TESTIMONIALS[activeIndex];

  return (
    <section className="py-20 sm:py-28 bg-[#FAF8F5] border-b border-[#E2DAD0] text-[#181615]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-[#8A6D43] font-semibold mb-3">
              Client Perspectives
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] leading-[1.1] tracking-tight font-medium text-[#181615]">
              Stories of Spaces Transformed
            </h2>
          </div>
          <span className="text-xs text-[#6E655E]">
            Sample Client Feedback · Demonstration Content
          </span>
        </div>

        {/* Slider Frame */}
        <div className="bg-[#F7F4EF] border border-[#E2DAD0] rounded-xl p-6 sm:p-10 lg:p-12">
          <Quote className="w-8 h-8 text-[#B89768] mb-6 opacity-80" aria-hidden="true" />

          <div className="min-h-[190px] sm:min-h-[160px] flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="w-full"
              >
                <blockquote className="font-serif text-xl sm:text-2xl lg:text-[1.75rem] leading-relaxed text-[#181615] font-normal mb-8">
                  “{current.quote}”
                </blockquote>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-6 border-t border-[#E2DAD0]">
                  <div className="flex items-center gap-4">
                    {/* Bespoke Monogram Client Seal */}
                    <div className="w-12 h-12 rounded-full bg-[#181615] text-[#D4B98C] font-serif text-lg flex items-center justify-center shrink-0">
                      {current.initials}
                    </div>
                    <div>
                      <div className="text-base font-semibold text-[#181615]">
                        {current.name}
                      </div>
                      <div className="text-xs text-[#6E655E]">
                        {current.role} · {current.projectType} · {current.location}
                      </div>
                    </div>
                  </div>

                  <div className="text-xs font-medium text-[#8A6D43]">
                    {current.outcome}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Slider Controls */}
          <div className="mt-8 pt-6 border-t border-[#E2DAD0] flex items-center justify-between">
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`View testimonial ${idx + 1} from ${item.name}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === activeIndex
                      ? 'w-8 bg-[#181615]'
                      : 'w-3 bg-[#D7CEC2] hover:bg-[#B89768]'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={handlePrev}
                className="w-11 h-11 rounded-md border border-[#D7CEC2] bg-[#FAF8F5] hover:bg-[#181615] hover:text-[#FAF8F5] hover:border-[#181615] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={handleNext}
                className="w-11 h-11 rounded-md border border-[#D7CEC2] bg-[#FAF8F5] hover:bg-[#181615] hover:text-[#FAF8F5] hover:border-[#181615] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
