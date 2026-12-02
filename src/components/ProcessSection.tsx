import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PROCESS_STEPS } from '../data/studioData';
import { useLanguage } from '../i18n/LanguageContext';
import { ScrollReveal } from './ScrollReveal';

export const ProcessSection: React.FC = () => {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="process"
      className="py-20 sm:py-28 bg-[#F5F0E8] text-[#20201E] overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal
          variant="fade-up"
          duration={0.65}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14"
        >
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.2em] uppercase text-[#B89B68] font-semibold mb-3">
              {t.process.eyebrow}
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.35rem)] leading-[1.1] tracking-tight font-medium text-[#20201E]">
              {t.process.title}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#20201E]/75 max-w-md leading-relaxed">
            {t.process.subtitle}
          </p>
        </ScrollReveal>

        {/* Desktop Connecting Timeline Progress Indicator */}
        <div className="hidden lg:block relative mb-10 px-6">
          <div className="h-[1px] w-full bg-[#D8C9B5] relative">
            <motion.div
              className="absolute top-0 left-0 h-[2px] bg-[#B89B68]"
              animate={{
                width: `${((activeIndex + 1) / PROCESS_STEPS.length) * 100}%`,
              }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
        </div>

        {/* 6-Step Interactive Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROCESS_STEPS.map((item, idx) => {
            const isActive = idx === activeIndex;
            const loc = t.process.steps[idx];
            const stepTitle = loc?.title ?? item.title;
            const stepDesc = loc?.description ?? item.description;

            return (
              <ScrollReveal
                key={item.step}
                variant="fade-up"
                duration={0.6}
                delay={(idx % 3) * 90}
                className="h-full"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full h-full text-left p-7 rounded-xl border cursor-pointer flex flex-col justify-between card-lift-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89B68] ${
                    isActive
                      ? 'bg-[#FFFFFF] border-[#B89B68] shadow-[0_12px_32px_rgba(32,32,30,0.06)]'
                      : 'bg-[#FFFFFF]/80 border-[#D8C9B5] hover:bg-[#FFFFFF]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-5">
                      <span
                        className={`w-11 h-11 rounded-full font-mono tabular-nums text-sm font-medium flex items-center justify-center border transition-colors ${
                          isActive
                            ? 'bg-[#20201E] text-[#F5F0E8] border-[#20201E]'
                            : 'bg-[#F5F0E8] text-[#B89B68] border-[#D8C9B5]'
                        }`}
                      >
                        {item.step}
                      </span>
                      <span className="h-px flex-1 bg-[#D8C9B5]/80" aria-hidden="true" />
                    </div>

                    <h3 className="font-serif text-2xl font-medium text-[#20201E] mb-2.5 leading-snug">
                      {item.step} – {stepTitle}
                    </h3>

                    <p className="text-sm text-[#20201E]/75 leading-relaxed">
                      {stepDesc}
                    </p>
                  </div>
                </button>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
