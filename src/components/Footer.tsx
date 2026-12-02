import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import { SERVICES } from '../data/studioData';

interface FooterProps {
  onSelectService: (title: string) => void;
}

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Studio', href: '#about' },
  { label: 'Our Services', href: '#services' },
  { label: 'Project Portfolio', href: '#projects' },
  { label: 'Design Process', href: '#process' },
  { label: 'Consultation', href: '#contact' },
];

export const Footer: React.FC<FooterProps> = ({ onSelectService }) => {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#181615] text-[#EAE3D8] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Introduction */}
          <div className="lg:col-span-4 space-y-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#home');
              }}
              className="font-serif text-2xl tracking-[0.18em] text-[#FAF8F5] font-semibold inline-block"
            >
              STUDIO ÉLÉGANCE
            </a>
            <p className="text-sm text-[#EAE3D8]/75 leading-relaxed max-w-sm">
              An international luxury interior architecture and turnkey design
              practice crafting calm, sculptural residences and signature
              commercial spaces.
            </p>

            {/* Social Icons: Instagram, Facebook, Pinterest */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-md border border-white/15 flex items-center justify-center text-[#EAE3D8] hover:border-[#D4B98C] hover:text-[#D4B98C] transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-md border border-white/15 flex items-center justify-center text-[#EAE3D8] hover:border-[#D4B98C] hover:text-[#D4B98C] transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>

              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Pinterest"
                className="w-10 h-10 rounded-md border border-white/15 flex items-center justify-center text-[#EAE3D8] hover:border-[#D4B98C] hover:text-[#D4B98C] transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M8 20l4-9" />
                  <path d="M10.7 14c.437 1.263 1.43 2 2.55 2c2.071 0 3.75-1.554 3.75-4a5 5 0 1 0-9.7 1.7" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4B98C] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.href);
                    }}
                    className="text-[#EAE3D8]/75 hover:text-[#FAF8F5] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4B98C] mb-4">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectService(service.title);
                      scrollTo('#contact');
                    }}
                    className="text-left text-[#EAE3D8]/75 hover:text-[#FAF8F5] transition-colors cursor-pointer"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4B98C] mb-4">
              Contact Atelier
            </h3>
            <div className="space-y-3 text-sm text-[#EAE3D8]/80">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#D4B98C] shrink-0 mt-0.5" />
                <span>
                  Level 14, Sea Face Pavilion, Worli, Mumbai 400018 (Demo Studio)
                </span>
              </div>
              <a
                href="tel:+919820000000"
                className="flex items-center gap-3 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-[#D4B98C] shrink-0" />
                <span>+91 98200 00000</span>
              </a>
              <a
                href="mailto:atelier@studioelegance.demo"
                className="flex items-center gap-3 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-[#D4B98C] shrink-0" />
                <span>atelier@studioelegance.demo</span>
              </a>
            </div>
          </div>
        </div>

        {/* Quiet Bottom Legal Bar */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#EAE3D8]/60">
          <p>
            © {new Date().getFullYear()} STUDIO ÉLÉGANCE. Fictional Client Presentation Demo.
          </p>
          <p>Luxury Interior Architecture · Mumbai &amp; New Delhi</p>
        </div>
      </div>
    </footer>
  );
};
