import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BUSINESS_INFO } from '../data/studioData';
import { useLanguage } from '../i18n/LanguageContext';
import { LanguageSelector } from './LanguageSelector';

interface NavbarProps {
  onConsultationClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onConsultationClick }) => {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#home');

  const navLinks = [
    { label: t.nav.links.home, href: '#home' },
    { label: t.nav.links.about, href: '#about' },
    { label: t.nav.links.services, href: '#services' },
    { label: t.nav.links.projects, href: '#projects' },
    { label: t.nav.links.beforeAfter, href: '#before-after' },
    { label: t.nav.links.process, href: '#process' },
    { label: t.nav.links.testimonials, href: '#testimonials' },
    { label: t.nav.links.contact, href: '#contact' },
  ];

  useEffect(() => {
    let rafId: number | null = null;

    const updateScrolled = () => {
      rafId = null;
      const isNowScrolled = window.scrollY > 40;
      setScrolled((prev) => (prev === isNowScrolled ? prev : isNowScrolled));
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateScrolled);
    };

    updateScrolled();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Track active section indicator smoothly with a single shared observer
  useEffect(() => {
    const sectionIds = [
      'home',
      'about',
      'services',
      'projects',
      'before-after',
      'process',
      'testimonials',
      'contact',
    ];

    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.target.id) {
            setActiveHref(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });

    return () => obs.disconnect();
  }, []);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    setActiveHref(href);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#F5F0E8]/96 border-b border-[#D8C9B5] text-[#20201E] py-3.5 shadow-[0_4px_24px_rgba(32,32,30,0.07)]'
          : 'bg-gradient-to-b from-[#20201E]/75 to-transparent text-[#FFFFFF] py-5'
      }`}
    >
      <div className="max-w-[1480px] mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-4 xl:gap-5">
        {/* Zone 1: Brand Logo & Wordmark (kept verbatim per brand guidelines) */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('#home');
          }}
          className="inline-flex items-center gap-2 sm:gap-3 font-serif text-[12px] min-[390px]:text-[13px] sm:text-lg xl:text-xl 2xl:text-2xl tracking-[0.04em] min-[390px]:tracking-[0.06em] sm:tracking-[0.12em] 2xl:tracking-[0.14em] font-semibold whitespace-nowrap min-w-0 shrink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89B68] rounded-sm"
        >
          <img
            src={BUSINESS_INFO.logoUrl}
            alt="SHILLJA DESIGN STUDIO Logo"
            decoding="async"
            className="w-8 h-8 sm:w-10 sm:h-10 xl:w-11 xl:h-11 rounded-md object-cover border border-[#B89B68]/50 shadow-sm shrink-0"
          />
          <span className="truncate">SHILLJA DESIGN STUDIO</span>
        </a>

        {/* Zone 2: Desktop Single-Line Navigation Links with Active Indicator */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-3 2xl:gap-5 text-[11.5px] 2xl:text-[13px] font-medium"
        >
          {navLinks.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89B68] rounded-sm ${
                  scrolled
                    ? isActive
                      ? 'text-[#20201E] font-semibold'
                      : 'text-[#20201E]/75 hover:text-[#20201E]'
                    : isActive
                      ? 'text-[#FFFFFF] font-semibold'
                      : 'text-[#F5F0E8]/85 hover:text-[#FFFFFF]'
                }`}
              >
                <span>{link.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[1.5px] transition-transform duration-200 origin-left ${
                    scrolled ? 'bg-[#B89B68]' : 'bg-[#D8C9B5]'
                  } ${isActive ? 'scale-x-100' : 'scale-x-0'}`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language Selector + Instagram Icon + Primary CTA + Always-Visible Mobile Menu Toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <LanguageSelector scrolled={scrolled} />

          <a
            href={BUSINESS_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.nav.instagramAria}
            className={`hidden sm:inline-flex w-9 h-9 xl:w-10 xl:h-10 rounded-md items-center justify-center transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89B68] ${
              scrolled
                ? 'text-[#20201E] hover:bg-[#D8C9B5]/40'
                : 'text-[#FFFFFF] hover:bg-white/10'
            }`}
          >
            <svg
              className="w-4 h-4"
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
          </a>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onConsultationClick();
            }}
            className={`hidden md:inline-flex items-center justify-center px-3 xl:px-4 py-2.5 text-xs font-semibold tracking-wider uppercase rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89B68] ${
              scrolled
                ? 'bg-[#20201E] text-[#FFFFFF] hover:bg-[#B89B68] hover:text-[#20201E]'
                : 'bg-[#F5F0E8] text-[#20201E] hover:bg-[#B89B68] hover:text-[#FFFFFF]'
            }`}
          >
            {t.nav.consultation}
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? t.nav.closeMenuAria : t.nav.openMenuAria}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`xl:hidden inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89B68] ${
              scrolled
                ? 'text-[#20201E] hover:bg-[#D8C9B5]/40'
                : 'text-[#FFFFFF] hover:bg-white/10'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="xl:hidden bg-[#F5F0E8] text-[#20201E] border-b border-[#D8C9B5] shadow-xl max-h-[82vh] overflow-y-auto"
          >
            <nav className="max-w-7xl mx-auto px-4 py-5 flex flex-col gap-1">
              {navLinks.map((link) => {
                const isActive = activeHref === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.href);
                    }}
                    className={`px-3.5 py-3 text-base font-medium rounded-md transition-colors flex items-center justify-between ${
                      isActive
                        ? 'bg-[#D8C9B5]/45 text-[#20201E] font-semibold'
                        : 'text-[#20201E]/85 hover:bg-[#D8C9B5]/25'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="text-xs font-mono text-[#B89B68]">
                        {t.nav.activeBadge}
                      </span>
                    )}
                  </a>
                );
              })}

              <div className="mt-3 pt-3 border-t border-[#D8C9B5] flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onConsultationClick();
                  }}
                  className="w-full py-3.5 px-5 text-sm font-semibold tracking-wider uppercase bg-[#20201E] text-[#FFFFFF] rounded-md hover:bg-[#B89B68] hover:text-[#20201E] transition-colors cursor-pointer"
                >
                  {t.nav.consultation}
                </button>
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={BUSINESS_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 px-3 text-center text-xs font-semibold tracking-wider uppercase border border-[#D8C9B5] rounded-md text-[#20201E] hover:border-[#B89B68] transition-colors"
                  >
                    {t.nav.instagram}
                  </a>
                  <a
                    href={BUSINESS_INFO.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 px-3 text-center text-xs font-semibold tracking-wider uppercase border border-[#D8C9B5] rounded-md text-[#20201E] hover:border-[#B89B68] transition-colors"
                  >
                    {t.nav.facebook}
                  </a>
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
