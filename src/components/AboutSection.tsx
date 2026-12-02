import React from 'react';
import { ExternalLink } from 'lucide-react';
import { BUSINESS_INFO, STUDIO_ASSETS } from '../data/studioData';
import { useLanguage } from '../i18n/LanguageContext';
import { ResilientMedia } from './VisualAssetCard';
import { ScrollReveal } from './ScrollReveal';

export const AboutSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section
      id="about"
      className="py-20 sm:py-28 bg-[#F5F0E8] text-[#20201E] overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Asymmetric 2-Column Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <ScrollReveal
            variant="fade-right"
            duration={0.7}
            className="lg:col-span-6 min-w-0 flex flex-col justify-between py-2"
          >
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-[#B89B68] font-semibold mb-4">
                {t.about.eyebrow}
              </p>
              <h2 className="font-serif text-[clamp(2rem,3.6vw,3.35rem)] leading-[1.1] tracking-tight text-[#20201E] font-medium mb-6">
                {t.about.title}
              </h2>
              <p className="text-base text-[#20201E]/85 leading-relaxed mb-5">
                {t.about.para1BeforeFounder}
                <strong className="font-semibold text-[#20201E]">
                  {BUSINESS_INFO.founder}
                </strong>
                {t.about.para1AfterFounder}
              </p>
              <p className="text-base text-[#20201E]/80 leading-relaxed mb-8">
                {t.about.para2}
              </p>
            </div>

            {/* Studio Craft Pillars separated by clean hairlines */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8 border-t border-[#D8C9B5]">
              {t.about.pillars.map((pillar) => (
                <div key={pillar.title}>
                  <h3 className="font-serif text-xl font-medium text-[#20201E] mb-1.5">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#20201E]/75 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* Right Original Studio Brand Card (16:9 uncropped, zero text overlays) */}
          <ScrollReveal
            variant="fade-left"
            duration={0.75}
            delay={120}
            className="lg:col-span-6 min-w-0 space-y-4"
          >
            <div className="w-full aspect-[16/9] rounded-xl overflow-hidden bg-[#FFFFFF] border border-[#D8C9B5] shadow-[0_14px_40px_rgba(32,32,30,0.06)] animate-float-slow">
              <ResilientMedia
                src={STUDIO_ASSETS.brandCard}
                alt="SHILLJA DESIGN STUDIO — Studio Identity Card"
                fit="contain"
                className="w-full h-full"
              />
            </div>

            <div
              className="w-full aspect-[4/5] max-w-md mx-auto lg:max-w-none lg:w-4/5 lg:ml-auto rounded-xl overflow-hidden bg-[#FFFFFF] border border-[#D8C9B5] shadow-[0_14px_40px_rgba(32,32,30,0.05)] animate-float-medium"
              style={{ animationDelay: '0.8s' }}
            >
              <ResilientMedia
                src={STUDIO_ASSETS.sampadSlide2}
                alt="Project Sampad Primero — A calm contemporary bedroom design by Shillja Design Studio"
                fit="contain"
                className="w-full h-full"
              />
            </div>
          </ScrollReveal>
        </div>

        {/* Dedicated Founder Profile Block */}
        <ScrollReveal variant="fade-up" duration={0.75} className="mt-14 sm:mt-16">
          <div className="bg-[#FFFFFF] border border-[#D8C9B5] rounded-xl p-5 sm:p-8 lg:p-10 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center card-lift-glow">
            <div className="md:col-span-5 lg:col-span-4">
              <div
                className="w-full max-w-[320px] mx-auto md:max-w-none aspect-square rounded-xl overflow-hidden bg-[#F5F0E8] border border-[#D8C9B5] animate-float-slow"
                style={{ animationDelay: '1.4s' }}
              >
                <ResilientMedia
                  src={STUDIO_ASSETS.founderPhoto}
                  alt={`${BUSINESS_INFO.founder} — ${t.about.founderRole} at ${BUSINESS_INFO.name}`}
                  fit="cover"
                  className="w-full h-full object-center"
                />
              </div>
            </div>

            <div className="md:col-span-7 lg:col-span-8 min-w-0 space-y-4">
              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-[#B89B68] font-semibold mb-2">
                  {t.about.founderRole} · {BUSINESS_INFO.name}
                </p>
                <h3 className="font-serif text-3xl sm:text-4xl font-medium text-[#20201E] leading-tight">
                  {BUSINESS_INFO.founder}
                </h3>
              </div>

              <p className="text-sm sm:text-base text-[#20201E]/80 leading-relaxed max-w-2xl">
                {t.about.founderBioBeforeFounder}
                {BUSINESS_INFO.name}
                {t.about.founderBioBetween}
                {BUSINESS_INFO.founder}
                {t.about.founderBioAfter}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={BUSINESS_INFO.founderInstagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-4 sm:px-5 py-3 rounded-md bg-[#20201E] hover:bg-[#B89B68] text-[#FFFFFF] hover:text-[#20201E] text-xs font-semibold uppercase tracking-wider transition-colors whitespace-normal sm:whitespace-nowrap text-center leading-snug"
                >
                  <svg
                    className="w-4 h-4 shrink-0"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                  <span>{t.about.founderInstagramCta}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>

                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 rounded-md border border-[#D8C9B5] hover:border-[#B89B68] bg-[#F5F0E8]/60 text-[#20201E] text-xs font-semibold uppercase tracking-wider transition-colors whitespace-normal sm:whitespace-nowrap text-center leading-snug"
                >
                  <span>{t.about.studioInstagramCta}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#B89B68] shrink-0" />
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Full-Width Verified Studio Highlights Strip */}
        <div className="mt-14 pt-12 border-t border-[#D8C9B5] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {t.about.highlights.map((item, idx) => (
            <ScrollReveal
              key={item.label}
              variant="fade-up"
              duration={0.6}
              delay={idx * 90}
              className="space-y-1.5"
            >
              <div className="text-xs tracking-[0.18em] uppercase text-[#B89B68] font-semibold">
                {item.label}
              </div>
              <div className="font-serif text-2xl sm:text-[1.7rem] font-medium text-[#20201E] leading-snug">
                {item.value}
              </div>
              <p className="text-xs text-[#20201E]/70 leading-relaxed">
                {item.detail}
              </p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
