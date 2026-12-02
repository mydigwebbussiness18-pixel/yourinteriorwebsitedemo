import React from 'react';
import { BUSINESS_INFO } from '../data/studioData';
import { useLanguage } from '../i18n/LanguageContext';

export const FloatingWhatsApp: React.FC = () => {
  const { t } = useLanguage();

  const waUrl = `https://wa.me/${BUSINESS_INFO.whatsappDigits}?text=${encodeURIComponent(
    t.floatingWhatsapp.prefillMessage
  )}`;

  return (
    <div className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40">
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${t.floatingWhatsapp.openAria} (${BUSINESS_INFO.phoneDisplay})`}
        title={`${t.floatingWhatsapp.buttonLabel} · ${BUSINESS_INFO.phoneDisplay}`}
        className="group relative inline-flex items-center gap-2.5 h-12 w-12 sm:w-auto sm:pl-2 sm:pr-4 rounded-full bg-[#20201E] hover:bg-[#2B2A27] text-[#F5F0E8] border border-[#B89B68]/65 hover:border-[#B89B68] shadow-[0_12px_30px_rgba(32,32,30,0.28)] transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89B68] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F0E8] justify-center"
      >
        {/* Subtle Ambient Pulse Ring */}
        <span
          aria-hidden="true"
          className="whatsapp-pulse-ring pointer-events-none absolute -inset-[3px] rounded-full border border-[#25D366]/55"
        />

        {/* Recognizable WhatsApp Brand Icon Badge */}
        <span className="relative z-10 w-8 h-8 sm:w-8 sm:h-8 rounded-full bg-[#25D366] text-[#FFFFFF] flex items-center justify-center shrink-0 shadow-inner transition-transform duration-300 group-hover:scale-105">
          <svg
            aria-hidden="true"
            className="w-[18px] h-[18px]"
            viewBox="0 0 32 32"
            fill="currentColor"
          >
            <path d="M16.004 3.2c-7.06 0-12.8 5.736-12.8 12.796 0 2.256.592 4.456 1.716 6.396L3.1 28.996l6.764-1.776a12.74 12.74 0 0 0 6.14 1.568h.004c7.056 0 12.796-5.74 12.796-12.796 0-3.42-1.332-6.632-3.752-9.048A12.71 12.71 0 0 0 16.004 3.2zm7.448 18.212c-.312.88-1.824 1.68-2.52 1.78-.644.092-1.464.132-2.364-.152-.544-.176-1.244-.408-2.14-.796-3.768-1.628-6.228-5.416-6.416-5.668-.188-.252-1.532-2.04-1.532-3.892 0-1.852.968-2.76 1.312-3.136.344-.376.752-.472 1-.472.252 0 .5.004.72.012.232.012.544-.088.852.652.312.752 1.064 2.604 1.156 2.792.096.188.16.408.032.66-.124.252-.188.408-.376.628-.188.22-.396.488-.564.656-.188.188-.384.392-.164.768.22.376.976 1.612 2.096 2.612 1.44 1.284 2.652 1.684 3.028 1.872.376.188.596.156.816-.096.22-.252.936-1.096 1.188-1.472.252-.376.5-.312.844-.188.344.128 2.188 1.032 2.564 1.22.376.188.624.284.716.44.096.156.096.908-.216 1.788z" />
          </svg>
        </span>

        {/* Desktop & Tablet Clean Label */}
        <span className="relative z-10 hidden sm:inline text-xs font-semibold tracking-wider uppercase whitespace-nowrap text-[#F5F0E8] group-hover:text-[#D8C9B5] transition-colors">
          {t.floatingWhatsapp.buttonLabel}
        </span>
      </a>
    </div>
  );
};
