import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BUSINESS_INFO } from '../data/studioData';
import { useLanguage } from '../i18n/LanguageContext';

export const Preloader: React.FC = () => {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) {
      setVisible(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 160);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.25, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[100] bg-[#20201E] flex flex-col items-center justify-center px-6 pointer-events-none"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-center"
          >
            <img
              src={BUSINESS_INFO.logoUrl}
              alt="SHILLJA DESIGN STUDIO Logo"
              decoding="async"
              className="w-24 h-24 rounded-xl object-cover border border-[#B89B68]/50 shadow-2xl mx-auto mb-5"
            />
            <span className="font-serif text-2xl sm:text-4xl tracking-[0.2em] text-[#F5F0E8] font-medium block">
              SHILLJA DESIGN STUDIO
            </span>
            <span className="text-[11px] tracking-[0.28em] uppercase text-[#B89B68] mt-2 block">
              {t.preloader.subtitle}
            </span>
            <div className="mt-4 w-32 h-px bg-[#B89B68]/35 mx-auto overflow-hidden">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="w-full h-full bg-[#B89B68]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
