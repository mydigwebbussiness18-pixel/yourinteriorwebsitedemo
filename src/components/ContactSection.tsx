import React, { useEffect, useState } from 'react';
import {
  Phone,
  Mail,
  MessageCircle,
  MapPin,
  Clock,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react';
import { BUSINESS_INFO, SERVICES } from '../data/studioData';
import { useLanguage } from '../i18n/LanguageContext';
import { ScrollReveal } from './ScrollReveal';

interface ContactSectionProps {
  preselectedProjectType: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  preselectedProjectType,
}) => {
  const { t } = useLanguage();
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [projectTypeId, setProjectTypeId] = useState(SERVICES[0].id);
  const [propertyLocation, setPropertyLocation] = useState('');
  const [budgetIndex, setBudgetIndex] = useState(0);
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [preparedWhatsAppUrl, setPreparedWhatsAppUrl] = useState('');
  const [preparedPreview, setPreparedPreview] = useState('');

  useEffect(() => {
    if (preselectedProjectType) {
      const byId = SERVICES.find((s) => s.id === preselectedProjectType);
      const byTitle = SERVICES.find((s) => s.title === preselectedProjectType);
      if (byId) {
        setProjectTypeId(byId.id);
      } else if (byTitle) {
        setProjectTypeId(byTitle.id);
      }
      setPreparedWhatsAppUrl('');
    }
  }, [preselectedProjectType]);

  const selectedServiceLabel =
    t.services.items[projectTypeId]?.title ??
    SERVICES.find((s) => s.id === projectTypeId)?.title ??
    SERVICES[0].title;

  const selectedBudgetLabel =
    t.contact.budgetOptions[budgetIndex] ?? t.contact.budgetOptions[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanName = fullName.trim();
    const cleanPhone = phone.trim();
    const cleanEmail = email.trim();
    const cleanLocation = propertyLocation.trim();
    const cleanMessage = message.trim();

    if (cleanName.length < 2) {
      setErrorMsg(t.contact.errors.name);
      return;
    }
    if (!/^[+\d\s()-]{7,18}$/.test(cleanPhone)) {
      setErrorMsg(t.contact.errors.phone);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMsg(t.contact.errors.email);
      return;
    }
    if (cleanLocation.length < 2) {
      setErrorMsg(t.contact.errors.location);
      return;
    }

    const formattedText = [
      t.contact.whatsappGreeting,
      t.contact.whatsappEnquiryIntro,
      ``,
      `• ${t.contact.whatsappFields.name}: ${cleanName}`,
      `• ${t.contact.whatsappFields.phone}: ${cleanPhone}`,
      `• ${t.contact.whatsappFields.email}: ${cleanEmail}`,
      `• ${t.contact.whatsappFields.projectType}: ${selectedServiceLabel}`,
      `• ${t.contact.whatsappFields.location}: ${cleanLocation}`,
      `• ${t.contact.whatsappFields.budget}: ${selectedBudgetLabel}`,
      `• ${t.contact.whatsappFields.message}: ${
        cleanMessage || t.contact.whatsappDefaultMessage
      }`,
    ].join('\n');

    const waUrl = `https://wa.me/${BUSINESS_INFO.whatsappDigits}?text=${encodeURIComponent(
      formattedText
    )}`;

    setPreparedPreview(formattedText);
    setPreparedWhatsAppUrl(waUrl);

    const anchor = document.createElement('a');
    anchor.href = waUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 bg-[#F5F0E8] text-[#20201E] overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Verified Business Details & Direct Channels */}
          <ScrollReveal variant="fade-right" duration={0.7} className="lg:col-span-5 min-w-0 space-y-8">
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-[#B89B68] font-semibold mb-3">
                {t.contact.eyebrow}
              </p>
              <h2 className="font-serif text-[clamp(2rem,3.6vw,3.3rem)] leading-[1.08] tracking-tight font-medium text-[#20201E] mb-4">
                {t.contact.title}
              </h2>
              <p className="text-base text-[#20201E]/80 leading-relaxed">
                {t.contact.subtitle}
              </p>
            </div>

            {/* Verified Studio Details */}
            <div className="bg-[#FFFFFF] border border-[#D8C9B5] rounded-xl p-6 space-y-5">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#B89B68] font-semibold mb-1">
                  {t.contact.studioLabel}
                </p>
                <p className="font-serif text-xl font-medium text-[#20201E]">
                  {BUSINESS_INFO.name}
                </p>
                <p className="text-xs text-[#A99A89]">
                  {t.contact.categoryLabel} · {t.contact.founderRoleLabel}:{' '}
                  <a
                    href={BUSINESS_INFO.founderInstagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#20201E] font-medium hover:text-[#B89B68] transition-colors underline decoration-[#D8C9B5] underline-offset-2"
                  >
                    {BUSINESS_INFO.founder} ({BUSINESS_INFO.founderInstagramHandle})
                  </a>
                </p>
              </div>

              <div className="pt-4 border-t border-[#D8C9B5] space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#B89B68] shrink-0 mt-1" />
                  <div>
                    <p className="font-medium text-[#20201E]">
                      {t.contact.addressLabel}
                    </p>
                    <p className="text-xs text-[#20201E]/75 leading-relaxed mt-0.5">
                      {t.contact.addressValue}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#B89B68] shrink-0 mt-1" />
                  <div className="min-w-0">
                    <p className="font-medium text-[#20201E]">
                      {t.contact.emailLabel}
                    </p>
                    <div className="flex flex-col gap-0.5 mt-0.5">
                      <a
                        href={BUSINESS_INFO.emailHref}
                        className="text-xs text-[#20201E]/85 font-medium hover:text-[#B89B68] transition-colors break-all"
                      >
                        {BUSINESS_INFO.email}
                      </a>
                      <a
                        href={BUSINESS_INFO.secondaryEmailHref}
                        className="text-xs text-[#20201E]/70 hover:text-[#B89B68] transition-colors break-all"
                      >
                        {BUSINESS_INFO.secondaryEmail}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#B89B68] shrink-0 mt-1" />
                  <div>
                    <p className="font-medium text-[#20201E]">
                      {t.contact.hoursLabel}
                    </p>
                    <p className="text-xs text-[#20201E]/75 mt-0.5 tabular-nums">
                      {BUSINESS_INFO.businessHours}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Action Buttons */}
            <div className="space-y-3">
              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsappDigits}?text=${encodeURIComponent(
                  t.contact.whatsappDirectInquiry
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 rounded-lg bg-[#20201E] text-[#FFFFFF] hover:bg-[#B89B68] hover:text-[#20201E] transition-colors text-sm font-semibold"
              >
                <span className="inline-flex items-center gap-3 min-w-0">
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span className="break-words">
                    {t.contact.whatsappBtnLabel} ({BUSINESS_INFO.phoneDisplay})
                  </span>
                </span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="flex items-center justify-center gap-2.5 px-4 py-3.5 rounded-lg bg-[#FFFFFF] border border-[#D8C9B5] hover:border-[#B89B68] text-[#20201E] transition-colors text-xs font-semibold uppercase tracking-wider"
                >
                  <Phone className="w-4 h-4 text-[#B89B68] shrink-0" />
                  <span className="tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
                </a>

                <a
                  href={BUSINESS_INFO.emailHref}
                  className="flex items-center justify-center gap-2.5 px-4 py-3.5 rounded-lg bg-[#FFFFFF] border border-[#D8C9B5] hover:border-[#B89B68] text-[#20201E] transition-colors text-xs font-semibold uppercase tracking-wider text-center"
                >
                  <Mail className="w-4 h-4 text-[#B89B68] shrink-0" />
                  <span>{t.contact.emailStudioBtn}</span>
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2.5 px-4 py-3.5 rounded-lg bg-[#FFFFFF] border border-[#D8C9B5] hover:border-[#B89B68] text-[#20201E] transition-colors text-xs font-semibold uppercase tracking-wider text-center"
                >
                  <span>{t.contact.instagramBtn}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#B89B68] shrink-0" />
                </a>

                <a
                  href={BUSINESS_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2.5 px-4 py-3.5 rounded-lg bg-[#FFFFFF] border border-[#D8C9B5] hover:border-[#B89B68] text-[#20201E] transition-colors text-xs font-semibold uppercase tracking-wider text-center"
                >
                  <span>{t.contact.facebookBtn}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#B89B68] shrink-0" />
                </a>
              </div>

              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 rounded-lg bg-[#FFFFFF] border border-[#D8C9B5] hover:border-[#B89B68] text-[#20201E] transition-colors text-xs font-semibold uppercase tracking-wider"
              >
                <span className="inline-flex items-center gap-2.5 min-w-0">
                  <MapPin className="w-4 h-4 text-[#B89B68] shrink-0" />
                  <span className="break-words">{t.contact.googleMapsBtn}</span>
                </span>
                <ExternalLink className="w-3.5 h-3.5 text-[#B89B68] shrink-0" />
              </a>
            </div>
          </ScrollReveal>

          {/* Right Column: WhatsApp-Connected Enquiry Form */}
          <ScrollReveal
            variant="fade-left"
            duration={0.75}
            delay={100}
            className="lg:col-span-7 min-w-0 bg-[#FFFFFF] border border-[#D8C9B5] rounded-xl p-5 sm:p-10"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="mb-6">
                <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#20201E] mb-1.5">
                  {t.contact.formTitle}
                </h3>
                <p className="text-xs text-[#A99A89]">
                  {t.contact.formSubtitleBeforePhone}
                  {BUSINESS_INFO.phoneDisplay}
                  {t.contact.formSubtitleAfterPhone}
                </p>
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="p-3.5 rounded-lg bg-[#FDF2F2] border border-[#E5B4B4] text-xs font-medium text-[#8B2626]"
                >
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#20201E]/80 mb-2"
                  >
                    {t.contact.labels.fullName}
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={t.contact.placeholders.fullName}
                    className="w-full px-4 py-3 rounded-lg bg-[#F5F0E8]/60 border border-[#D8C9B5] text-base sm:text-sm text-[#20201E] placeholder:text-[#A99A89] focus:outline-none focus:border-[#B89B68]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-phone"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#20201E]/80 mb-2"
                  >
                    {t.contact.labels.phone}
                  </label>
                  <input
                    id="enquiry-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t.contact.placeholders.phone}
                    className="w-full px-4 py-3 rounded-lg bg-[#F5F0E8]/60 border border-[#D8C9B5] text-base sm:text-sm text-[#20201E] placeholder:text-[#A99A89] focus:outline-none focus:border-[#B89B68]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="enquiry-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#20201E]/80 mb-2"
                  >
                    {t.contact.labels.email}
                  </label>
                  <input
                    id="enquiry-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.contact.placeholders.email}
                    className="w-full px-4 py-3 rounded-lg bg-[#F5F0E8]/60 border border-[#D8C9B5] text-base sm:text-sm text-[#20201E] placeholder:text-[#A99A89] focus:outline-none focus:border-[#B89B68]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-location"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#20201E]/80 mb-2"
                  >
                    {t.contact.labels.location}
                  </label>
                  <input
                    id="enquiry-location"
                    type="text"
                    required
                    value={propertyLocation}
                    onChange={(e) => setPropertyLocation(e.target.value)}
                    placeholder={t.contact.placeholders.location}
                    className="w-full px-4 py-3 rounded-lg bg-[#F5F0E8]/60 border border-[#D8C9B5] text-base sm:text-sm text-[#20201E] placeholder:text-[#A99A89] focus:outline-none focus:border-[#B89B68]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="enquiry-project-type"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#20201E]/80 mb-2"
                  >
                    {t.contact.labels.projectType}
                  </label>
                  <select
                    id="enquiry-project-type"
                    value={projectTypeId}
                    onChange={(e) => setProjectTypeId(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg bg-[#F5F0E8]/60 border border-[#D8C9B5] text-base sm:text-sm text-[#20201E] focus:outline-none focus:border-[#B89B68]"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.id}>
                        {t.services.items[s.id]?.title ?? s.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-budget"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#20201E]/80 mb-2"
                  >
                    {t.contact.labels.budget}
                  </label>
                  <select
                    id="enquiry-budget"
                    value={budgetIndex}
                    onChange={(e) => setBudgetIndex(Number(e.target.value))}
                    className="w-full px-4 py-3 rounded-lg bg-[#F5F0E8]/60 border border-[#D8C9B5] text-base sm:text-sm text-[#20201E] focus:outline-none focus:border-[#B89B68]"
                  >
                    {t.contact.budgetOptions.map((range, idx) => (
                      <option key={range} value={idx}>
                        {range}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="enquiry-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#20201E]/80 mb-2"
                >
                  {t.contact.labels.message}
                </label>
                <textarea
                  id="enquiry-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.contact.placeholders.message}
                  className="w-full px-4 py-3 rounded-lg bg-[#F5F0E8]/60 border border-[#D8C9B5] text-base sm:text-sm text-[#20201E] placeholder:text-[#A99A89] focus:outline-none focus:border-[#B89B68] resize-y"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-4 bg-[#20201E] hover:bg-[#B89B68] text-[#FFFFFF] hover:text-[#20201E] text-xs font-semibold tracking-wider uppercase rounded-lg transition-colors duration-200 whitespace-normal text-center leading-snug cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89B68]"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>{t.contact.submitBtn}</span>
              </button>

              {preparedWhatsAppUrl && (
                <div className="mt-5 p-4 sm:p-5 rounded-xl bg-[#F5F0E8] border border-[#B89B68] space-y-3">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-[#B89B68] shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#20201E]">
                        {t.contact.preparedTitle}
                      </p>
                      <p className="text-xs text-[#20201E]/75 leading-relaxed mt-0.5">
                        {t.contact.preparedDescBeforePhone}
                        <strong className="tabular-nums">
                          {BUSINESS_INFO.phoneDisplay}
                        </strong>
                        {t.contact.preparedDescAfterPhone}
                      </p>
                    </div>
                  </div>

                  <pre className="text-[11px] font-mono bg-[#FFFFFF] border border-[#D8C9B5] rounded-lg p-3 whitespace-pre-wrap break-words overflow-x-auto max-w-full text-[#20201E]/85">
                    {preparedPreview}
                  </pre>

                  <a
                    href={preparedWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#20201E] hover:bg-[#B89B68] text-[#FFFFFF] hover:text-[#20201E] text-xs font-semibold uppercase tracking-wider rounded-md transition-colors whitespace-normal sm:whitespace-nowrap text-center"
                  >
                    <span>{t.contact.openWhatsappBtn}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </div>
              )}
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
