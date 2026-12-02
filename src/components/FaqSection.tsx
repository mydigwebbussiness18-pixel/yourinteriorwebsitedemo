import React, { useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BUSINESS_INFO, FAQ_ITEMS } from '../data/studioData';
import { useLanguage } from '../i18n/LanguageContext';
import { ScrollReveal } from './ScrollReveal';

export const FaqSection: React.FC = () => {
  const { t } = useLanguage();
  const [openIds, setOpenIds] = useState<string[]>([FAQ_ITEMS[0].id]);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const allExpanded = openIds.length === FAQ_ITEMS.length;

  const toggleItem = (id: string) => {
    setOpenIds((prev) =>
      prev.length === 1 && prev[0] === id ? [] : [id]
    );
  };

  const handleToggleAll = () => {
    setOpenIds(allExpanded ? [] : FAQ_ITEMS.map((item) => item.id));
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    const lastIdx = FAQ_ITEMS.length - 1;
    let nextIdx: number | null = null;

    if (e.key === 'ArrowDown') {
      nextIdx = idx === lastIdx ? 0 : idx + 1;
    } else if (e.key === 'ArrowUp') {
      nextIdx = idx === 0 ? lastIdx : idx - 1;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = lastIdx;
    }

    if (nextIdx !== null) {
      e.preventDefault();
      triggerRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-20 sm:py-28 bg-[#F5F0E8] text-[#20201E] overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Editorial Intro */}
          <ScrollReveal
            variant="fade-right"
            duration={0.65}
            className="lg:col-span-5 lg:sticky lg:top-28"
          >
            <p className="text-xs tracking-[0.2em] uppercase text-[#B89B68] font-semibold mb-3">
              {t.faq.eyebrow}
            </p>
            <h2
              id="faq-heading"
              className="font-serif text-[clamp(2rem,3.4vw,3.15rem)] leading-[1.1] tracking-tight font-medium text-[#20201E] mb-5"
            >
              {t.faq.title}
            </h2>
            <p className="text-sm sm:text-base text-[#20201E]/75 leading-relaxed mb-8">
              {t.faq.subtitle}
            </p>

            <div className="bg-[#FFFFFF] border border-[#D8C9B5] rounded-xl p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-[#D8C9B5]/80 pb-3.5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A99A89]">
                  {t.faq.studioHoursLabel}
                </span>
                <span className="text-sm font-medium text-[#20201E] tabular-nums">
                  {BUSINESS_INFO.businessHours}
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-[#D8C9B5]/80 pb-3.5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A99A89]">
                  {t.faq.directContactLabel}
                </span>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="text-sm font-medium text-[#20201E] hover:text-[#B89B68] transition-colors tabular-nums"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .querySelector('#contact')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#20201E] hover:bg-[#B89B68] text-[#F5F0E8] hover:text-[#20201E] text-xs font-semibold uppercase tracking-[0.15em] rounded-md transition-colors text-center"
              >
                <span>{t.faq.askProjectCta}</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </ScrollReveal>

          {/* Right Interactive Accordion List */}
          <div className="lg:col-span-7 min-w-0">
            <ScrollReveal
              variant="fade-up"
              duration={0.55}
              className="flex flex-wrap items-center justify-between gap-2 mb-5 pb-3 border-b border-[#D8C9B5]"
            >
              <span className="text-xs font-mono uppercase tracking-[0.14em] text-[#A99A89] tabular-nums">
                {openIds.length} {t.faq.ofWord} {FAQ_ITEMS.length}{' '}
                {t.faq.expandedWord}
              </span>
              <button
                type="button"
                onClick={handleToggleAll}
                className="text-xs font-semibold uppercase tracking-[0.16em] text-[#20201E]/80 hover:text-[#B89B68] transition-colors cursor-pointer py-1 px-2 -mr-2 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89B68]"
              >
                {allExpanded ? t.faq.collapseAll : t.faq.expandAll}
              </button>
            </ScrollReveal>

            <div className="space-y-4">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIds.includes(item.id);
                const triggerId = `faq-trigger-${item.id}`;
                const panelId = `faq-panel-${item.id}`;
                const loc = t.faq.items[idx];
                const category = loc?.category ?? item.category;
                const question = loc?.question ?? item.question;
                const answer = loc?.answer ?? item.answer;

                return (
                  <ScrollReveal
                    key={item.id}
                    variant="fade-up"
                    duration={0.6}
                    delay={idx * 70}
                  >
                    <div
                      className={`rounded-xl border transition-all duration-300 ${
                        isOpen
                          ? 'bg-[#FFFFFF] border-[#B89B68] shadow-[0_14px_34px_-12px_rgba(32,32,30,0.12)]'
                          : 'bg-[#FFFFFF]/85 border-[#D8C9B5] hover:bg-[#FFFFFF] hover:border-[#B89B68]/70'
                      }`}
                    >
                      <h3 className="m-0">
                        <button
                          ref={(el) => {
                            triggerRefs.current[idx] = el;
                          }}
                          id={triggerId}
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => toggleItem(item.id)}
                          onKeyDown={(e) => handleKeyDown(e, idx)}
                          className="w-full text-left px-4 sm:px-7 py-4 sm:py-6 flex items-start sm:items-center justify-between gap-3 sm:gap-4 cursor-pointer rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89B68]"
                        >
                          <div className="flex items-start gap-3 sm:gap-5 min-w-0">
                            <span
                              className={`font-mono text-xs tabular-nums pt-1 sm:pt-0.5 shrink-0 transition-colors duration-300 ${
                                isOpen ? 'text-[#B89B68]' : 'text-[#A99A89]'
                              }`}
                            >
                              {item.index}
                            </span>
                            <div className="min-w-0">
                              <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A99A89] mb-1 break-words">
                                {category}
                              </span>
                              <span className="block font-serif text-lg sm:text-[1.35rem] leading-snug font-medium text-[#20201E] break-words">
                                {question}
                              </span>
                            </div>
                          </div>

                          {/* Animated Plus / Minus Icon */}
                          <span
                            aria-hidden="true"
                            className={`relative w-9 h-9 rounded-full border shrink-0 flex items-center justify-center transition-all duration-300 mt-0.5 sm:mt-0 ${
                              isOpen
                                ? 'bg-[#20201E] border-[#20201E] text-[#F5F0E8]'
                                : 'bg-[#F5F0E8] border-[#D8C9B5] text-[#20201E]'
                            }`}
                          >
                            <span className="absolute w-3.5 h-[1.5px] bg-current rounded-full transition-transform duration-300" />
                            <span
                              className={`absolute w-[1.5px] h-3.5 bg-current rounded-full transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                                isOpen
                                  ? 'rotate-90 opacity-0 scale-y-0'
                                  : 'rotate-0 opacity-100 scale-y-100'
                              }`}
                            />
                          </span>
                        </button>
                      </h3>

                      {/* Smooth Height & Opacity Panel */}
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        aria-hidden={!isOpen}
                        className={`grid transition-[grid-template-rows,opacity] duration-350 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                          isOpen
                            ? 'grid-rows-[1fr] opacity-100'
                            : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="px-5 sm:px-7 pb-6 pt-1 sm:pl-[4.25rem]">
                            <div className="pt-4 border-t border-[#D8C9B5]/65">
                              <p className="text-sm sm:text-[15px] text-[#20201E]/80 leading-relaxed">
                                {answer}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
