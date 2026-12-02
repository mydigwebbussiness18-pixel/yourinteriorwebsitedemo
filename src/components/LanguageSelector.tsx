import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import { LANGUAGE_OPTIONS, Language } from '../i18n/types';

interface LanguageSelectorProps {
  scrolled: boolean;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  scrolled,
}) => {
  const { language, setLanguage, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const currentOption =
    LANGUAGE_OPTIONS.find((opt) => opt.code === language) ?? LANGUAGE_OPTIONS[0];

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  const handleSelect = (code: Language) => {
    setLanguage(code);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const handleTriggerKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      setOpen(true);
      const selectedIdx = LANGUAGE_OPTIONS.findIndex(
        (opt) => opt.code === language
      );
      window.setTimeout(() => {
        optionRefs.current[Math.max(0, selectedIdx)]?.focus();
      }, 20);
    }
  };

  const handleOptionKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    const lastIdx = LANGUAGE_OPTIONS.length - 1;
    let targetIdx: number | null = null;

    if (e.key === 'ArrowDown') {
      targetIdx = idx === lastIdx ? 0 : idx + 1;
    } else if (e.key === 'ArrowUp') {
      targetIdx = idx === 0 ? lastIdx : idx - 1;
    } else if (e.key === 'Home') {
      targetIdx = 0;
    } else if (e.key === 'End') {
      targetIdx = lastIdx;
    }

    if (targetIdx !== null) {
      e.preventDefault();
      optionRefs.current[targetIdx]?.focus();
    }
  };

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls="header-language-listbox"
        aria-label={`${t.meta.selectLanguageAria}: ${currentOption.nativeName}`}
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={handleTriggerKeyDown}
        className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-md border text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89B68] ${
          scrolled
            ? 'border-[#D8C9B5] bg-[#FFFFFF]/80 text-[#20201E] hover:border-[#B89B68] hover:bg-[#FFFFFF]'
            : 'border-white/25 bg-[#20201E]/40 text-[#F5F0E8] hover:border-[#B89B68] hover:bg-[#20201E]/70'
        }`}
      >
        <Globe className="w-3.5 h-3.5 text-[#B89B68] shrink-0" />
        <span className="lg:hidden uppercase font-mono text-[11px]">
          {currentOption.shortLabel}
        </span>
        <span className="hidden lg:inline">{currentOption.nativeName}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 opacity-75 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="header-language-listbox"
            role="listbox"
            aria-label={t.meta.languageMenuLabel}
            initial={{ opacity: 0, y: 6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.97 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="absolute right-0 mt-2 w-48 max-w-[calc(100vw-1.5rem)] rounded-lg bg-[#FFFFFF] border border-[#D8C9B5] shadow-[0_18px_40px_rgba(32,32,30,0.16)] py-1.5 z-[70] text-[#20201E]"
          >
            <div className="px-3 py-1.5 border-b border-[#D8C9B5]/60 mb-1">
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#A99A89]">
                {t.meta.languageMenuLabel}
              </span>
            </div>

            {LANGUAGE_OPTIONS.map((option, idx) => {
              const isSelected = option.code === language;
              return (
                <button
                  key={option.code}
                  ref={(el) => {
                    optionRefs.current[idx] = el;
                  }}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  lang={option.code}
                  onClick={() => handleSelect(option.code)}
                  onKeyDown={(e) => handleOptionKeyDown(e, idx)}
                  className={`w-full px-3 py-2.5 text-left flex items-center justify-between gap-2 text-xs transition-colors cursor-pointer focus-visible:outline-none focus-visible:bg-[#F5F0E8] ${
                    isSelected
                      ? 'bg-[#F5F0E8] text-[#20201E] font-semibold'
                      : 'text-[#20201E]/85 hover:bg-[#F5F0E8]/60'
                  }`}
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <span className="text-sm leading-none">
                      {option.nativeName}
                    </span>
                    {option.code !== 'en' && (
                      <span className="text-[11px] text-[#A99A89] font-normal">
                        {option.englishName}
                      </span>
                    )}
                  </span>

                  <span className="flex items-center gap-1.5 shrink-0">
                    <span className="text-[10px] font-mono uppercase text-[#A99A89]">
                      {option.code}
                    </span>
                    {isSelected && (
                      <Check className="w-3.5 h-3.5 text-[#B89B68]" />
                    )}
                  </span>
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
