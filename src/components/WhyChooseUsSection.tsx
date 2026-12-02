import React from 'react';
import { motion } from 'motion/react';
import { WHY_CHOOSE_ITEMS } from '../data/studioData';

export const WhyChooseUsSection: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 bg-[#181615] text-[#F7F4EF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.2em] uppercase text-[#D4B98C] font-semibold mb-3">
              Why Choose Us
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.1] tracking-tight font-medium text-[#FAF8F5]">
              Precision, Transparency, and Architectural Craft
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#EAE3D8]/75 max-w-md leading-relaxed">
            Luxury interiors demand equal rigor in site engineering, procurement
            honesty, and aesthetic restraint.
          </p>
        </div>

        {/* 6 Pillars Grid separated by clean hairline borders */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-white/10">
          {WHY_CHOOSE_ITEMS.map((item, idx) => (
            <motion.div
              key={item.index}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: (idx % 3) * 0.08 }}
              className="p-8 border-r border-b border-white/10 flex flex-col justify-between gap-6 hover:bg-[#221F1D] transition-colors duration-200"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-5">
                  <span className="font-mono tabular-nums text-xs text-[#D4B98C]">
                    {item.index}
                  </span>
                  <span className="text-xs text-[#EAE3D8]/60 tracking-wide">
                    {item.metric}
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-medium text-[#FAF8F5] mb-3">
                  {item.title}
                </h3>

                <p className="text-sm text-[#EAE3D8]/80 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
