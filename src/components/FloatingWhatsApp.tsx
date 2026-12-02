import React, { useState } from 'react';
import { MessageCircle, X, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BUSINESS_INFO } from '../data/studioData';
import { useLanguage } from '../i18n/LanguageContext';

export const FloatingWhatsApp: React.FC = () => {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);

  const waUrl = `https://wa.me/${BUSINESS_INFO.whatsappDigits}?text=${encodeURIComponent(
    t.floatingWhatsapp.prefillMessage
  )}`;

  return (
    <div className="fixed bottom-5 left-5 z-40 flex flex-col items-start">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="mb-3 w-72 max-w-[calc(100vw-2.5rem)] bg-[#FFFFFF] border border-[#D8C9B5] rounded-xl shadow-2xl overflow-hidden text-[#20201E]"
          >
            <div className="bg-[#20201E] text-[#FFFFFF] px-4 py-3 flex items-center justify-between">
              <div>
                <p className="font-serif text-base font-medium">
                  {BUSINESS_INFO.name}
                </p>
                <p className="text-[11px] text-[#D8C9B5] tabular-nums">
                  {BUSINESS_INFO.phoneDisplay} · {BUSINESS_INFO.businessHours}
                </p>
              </div>
              <button
                type="button"
                aria-label={t.floatingWhatsapp.closeAria}
                onClick={() => setOpen(false)}
                className="w-8 h-8 rounded-md text-[#F5F0E8] hover:bg-white/10 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 space-y-3">
              <p className="text-xs text-[#20201E]/80 leading-relaxed">
                {t.floatingWhatsapp.promptBeforeStudio}
                {BUSINESS_INFO.name}
                {t.floatingWhatsapp.promptAfterStudio}
              </p>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#20201E] hover:bg-[#B89B68] text-[#FFFFFF] hover:text-[#20201E] text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors"
              >
                <span>{t.floatingWhatsapp.startChatBtn}</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        aria-label={t.floatingWhatsapp.openAria}
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center gap-2.5 h-12 px-4 rounded-full bg-[#20201E] hover:bg-[#B89B68] text-[#FFFFFF] hover:text-[#20201E] border border-[#B89B68]/60 shadow-xl transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89B68]"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline text-xs font-semibold tracking-wider uppercase whitespace-nowrap">
          {t.floatingWhatsapp.buttonLabel}
        </span>
      </button>
    </div>
  );
};
