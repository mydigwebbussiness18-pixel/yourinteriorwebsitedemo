import React, { useState } from 'react';
import { MessageCircle, X, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

export const FloatingWhatsApp: React.FC = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="mb-3 w-72 bg-[#FAF8F5] border border-[#E2DAD0] rounded-xl shadow-2xl overflow-hidden text-[#181615]"
          >
            <div className="bg-[#181615] text-[#FAF8F5] px-4 py-3 flex items-center justify-between">
              <div>
                <p className="font-serif text-base font-medium">
                  STUDIO ÉLÉGANCE
                </p>
                <p className="text-[11px] text-[#D4B98C]">
                  Design Concierge Desk
                </p>
              </div>
              <button
                type="button"
                aria-label="Close WhatsApp widget"
                onClick={() => setOpen(false)}
                className="w-8 h-8 rounded-md text-[#EAE3D8] hover:bg-white/10 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 space-y-3">
              <p className="text-xs text-[#4A433D] leading-relaxed">
                Planning a luxury home, villa, or executive office? Connect with
                our design team on WhatsApp for an initial briefing.
              </p>

              <a
                href="https://wa.me/919820000000?text=Hello%20Studio%20Elegance%2C%20I%20would%20like%20to%20discuss%20an%20interior%20design%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#181615] hover:bg-[#4A3728] text-[#FAF8F5] text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors"
              >
                <span>Start WhatsApp Chat</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#D4B98C]" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        aria-label="Open WhatsApp Consultation"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center gap-2.5 h-12 px-4 rounded-full bg-[#181615] hover:bg-[#4A3728] text-[#FAF8F5] border border-[#B89768]/50 shadow-xl transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89768]"
      >
        <MessageCircle className="w-5 h-5 text-[#D4B98C]" />
        <span className="hidden sm:inline text-xs font-semibold tracking-wider uppercase whitespace-nowrap">
          WhatsApp
        </span>
      </button>
    </div>
  );
};
