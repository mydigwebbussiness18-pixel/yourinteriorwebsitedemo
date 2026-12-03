import React from 'react';
import { Phone, Mail, MapPin, Clock, ArrowUp, ExternalLink } from 'lucide-react';
import { BUSINESS_INFO, SERVICES } from '../data/studioData';
import { useLanguage } from '../i18n/LanguageContext';

interface FooterProps {
  onSelectService: (serviceId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectService }) => {
  const { t } = useLanguage();

  const quickLinks = [
    { label: t.nav.links.home, href: '#home' },
    { label: t.nav.links.about, href: '#about' },
    { label: t.nav.links.services, href: '#services' },
    { label: t.nav.links.projects, href: '#projects' },
    { label: t.nav.links.beforeAfter, href: '#before-after' },
    { label: t.footer.visualizationLink, href: '#visualization' },
    { label: t.nav.links.process, href: '#process' },
    { label: t.nav.links.testimonials, href: '#testimonials' },
    { label: t.footer.faqLink, href: '#faq' },
    { label: t.nav.links.contact, href: '#contact' },
  ];

  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#20201E] text-[#F5F0E8] overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Studio Identity */}
          <div className="lg:col-span-4 min-w-0 space-y-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#home');
              }}
              className="inline-flex items-center gap-3.5 group max-w-full"
            >
              <img
                src={BUSINESS_INFO.logoUrl}
                alt="SHILLJA DESIGN STUDIO Logo"
                loading="lazy"
                decoding="async"
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg object-cover border border-[#B89B68]/50 shadow-md shrink-0"
              />
              <div className="min-w-0">
                <span className="font-serif text-lg sm:text-2xl tracking-[0.1em] sm:tracking-[0.14em] text-[#FFFFFF] font-semibold block leading-tight">
                  {BUSINESS_INFO.name}
                </span>
                <span className="text-[11px] tracking-[0.16em] sm:tracking-[0.18em] uppercase text-[#B89B68] mt-1 block">
                  {t.footer.category}
                </span>
              </div>
            </a>
            <p className="text-sm text-[#D8C9B5]/85 leading-relaxed max-w-sm">
              {t.footer.description}
            </p>
            <p className="text-xs uppercase tracking-[0.16em] text-[#B89B68]">
              {t.footer.founderRole}:{' '}
              <a
                href={BUSINESS_INFO.founderInstagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#FFFFFF] underline decoration-[#B89B68]/40 underline-offset-4 transition-colors"
              >
                {BUSINESS_INFO.founder} ({BUSINESS_INFO.founderInstagramHandle})
              </a>
            </p>

            {/* Social & Maps Links */}
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.nav.instagramAria}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md border border-white/15 text-xs font-medium text-[#F5F0E8] hover:border-[#B89B68] hover:text-[#B89B68] transition-colors"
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
                <span>{t.footer.instagramBtn}</span>
              </a>

              <a
                href={BUSINESS_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SHILLJA DESIGN STUDIO on Facebook"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md border border-white/15 text-xs font-medium text-[#F5F0E8] hover:border-[#B89B68] hover:text-[#B89B68] transition-colors"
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
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
                <span>{t.footer.facebookBtn}</span>
              </a>

              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SHILLJA DESIGN STUDIO on Google Maps"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md border border-white/15 text-xs font-medium text-[#F5F0E8] hover:border-[#B89B68] hover:text-[#B89B68] transition-colors"
              >
                <MapPin className="w-4 h-4" />
                <span>{t.footer.googleMapsBtn}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B89B68] mb-4">
              {t.footer.navigationHeading}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.href);
                    }}
                    className="text-[#D8C9B5]/80 hover:text-[#FFFFFF] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B89B68] mb-4">
              {t.footer.servicesHeading}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.slice(0, 7).map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectService(service.id);
                      scrollTo('#contact');
                    }}
                    className="text-left text-[#D8C9B5]/80 hover:text-[#FFFFFF] transition-colors cursor-pointer"
                  >
                    {t.services.items[service.id]?.title ?? service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified Contact Details */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B89B68] mb-4">
              {t.footer.contactHeading}
            </h3>
            <div className="space-y-3.5 text-sm text-[#D8C9B5]/85">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#B89B68] shrink-0 mt-0.5" />
                <span>{t.contact.addressValue}</span>
              </div>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="flex items-center gap-3 hover:text-white transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#B89B68] shrink-0" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#B89B68] shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1 min-w-0">
                  <a
                    href={BUSINESS_INFO.emailHref}
                    className="hover:text-white transition-colors break-all"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                  <a
                    href={BUSINESS_INFO.secondaryEmailHref}
                    className="text-xs text-[#D8C9B5]/65 hover:text-white transition-colors break-all"
                  >
                    {BUSINESS_INFO.secondaryEmail}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3 tabular-nums">
                <Clock className="w-4 h-4 text-[#B89B68] shrink-0" />
                <span>{BUSINESS_INFO.businessHours}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back-to-Top Bar */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A99A89]">
          <p>
            © {new Date().getFullYear()} {BUSINESS_INFO.name}.{' '}
            {t.footer.rightsReserved}
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-white/15 text-[#F5F0E8] hover:border-[#B89B68] hover:text-[#B89B68] transition-colors cursor-pointer"
          >
            <span>{t.footer.backToTop}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
