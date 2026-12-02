import React from 'react';
import {
  Compass,
  UserCheck,
  Layers,
  Scale,
  Sparkles,
  Award,
} from 'lucide-react';
import { WHY_CHOOSE_ITEMS, WhyChooseItem } from '../data/studioData';
import { useLanguage } from '../i18n/LanguageContext';
import { ScrollReveal } from './ScrollReveal';

const ICON_MAP: Record<WhyChooseItem['iconName'], React.ReactNode> = {
  compass: <Compass className="w-5 h-5" />,
  userCheck: <UserCheck className="w-5 h-5" />,
  layers: <Layers className="w-5 h-5" />,
  scale: <Scale className="w-5 h-5" />,
  sparkles: <Sparkles className="w-5 h-5" />,
  award: <Award className="w-5 h-5" />,
};

export const WhyChooseUsSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="py-20 sm:py-28 bg-[#20201E] text-[#F5F0E8] overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal
          variant="fade-up"
          duration={0.65}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14"
        >
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.2em] uppercase text-[#B89B68] font-semibold mb-3">
              {t.whyChoose.eyebrow}
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.35rem)] leading-[1.1] tracking-tight font-medium text-[#FFFFFF]">
              {t.whyChoose.title}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#D8C9B5]/85 max-w-md leading-relaxed">
            {t.whyChoose.subtitle}
          </p>
        </ScrollReveal>

        {/* 6 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const loc = t.whyChoose.items[idx];
            const title = loc?.title ?? item.title;
            const description = loc?.description ?? item.description;

            return (
              <ScrollReveal
                key={item.index}
                variant="fade-up"
                duration={0.6}
                delay={(idx % 3) * 90}
                className="h-full"
              >
                <article className="h-full p-7 sm:p-8 rounded-xl border border-white/10 bg-[#252421] flex flex-col justify-between gap-5 card-lift-glow-dark">
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-6">
                      <div className="w-10 h-10 rounded-md bg-white/5 border border-[#B89B68]/40 text-[#B89B68] flex items-center justify-center">
                        {ICON_MAP[item.iconName]}
                      </div>
                      <span className="font-mono tabular-nums text-xs text-[#A99A89]">
                        {item.index}
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl font-medium text-[#FFFFFF] mb-3">
                      {title}
                    </h3>

                    <p className="text-sm text-[#D8C9B5]/85 leading-relaxed">
                      {description}
                    </p>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
