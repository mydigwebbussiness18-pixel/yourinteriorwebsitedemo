import React, { useEffect, useState } from 'react';
import {
  Phone,
  Mail,
  MessageCircle,
  MapPin,
  CheckCircle2,
  ArrowRight,
  Clock,
} from 'lucide-react';
import { SERVICES } from '../data/studioData';

interface ContactSectionProps {
  preselectedProjectType: string;
}

const BUDGET_RANGES = [
  '₹25 Lakhs – ₹50 Lakhs',
  '₹50 Lakhs – ₹1 Crore',
  '₹1 Crore – ₹2.5 Crores',
  '₹2.5 Crores+',
];

export const ContactSection: React.FC<ContactSectionProps> = ({
  preselectedProjectType,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState('Residential Interior Design');
  const [budget, setBudget] = useState(BUDGET_RANGES[1]);
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedProjectType) {
      setProjectType(preselectedProjectType);
      setSubmitted(false);
    }
  }, [preselectedProjectType]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!/^[+\d\s()-]{7,18}$/.test(trimmedPhone)) {
      setErrorMsg('Please enter a valid contact phone number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setSubmitted(true);
  };

  const resetForm = () => {
    setName('');
    setPhone('');
    setEmail('');
    setMessage('');
    setErrorMsg('');
    setSubmitted(false);
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-[#F7F4EF] text-[#181615]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Studio Info, Direct Action Buttons & Architectural Map */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-[#8A6D43] font-semibold mb-3">
                Private Consultation
              </p>
              <h2 className="font-serif text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.1] tracking-tight font-medium text-[#181615] mb-4">
                Begin a Conversation With Our Studio
              </h2>
              <p className="text-sm sm:text-base text-[#4A433D] leading-relaxed">
                Share your floorplan, timeline, and aspirations. Our principal
                architects respond within one business day to schedule a private
                atelier or virtual briefing.
              </p>
            </div>

            {/* Direct Contact Action Buttons */}
            <div className="space-y-3">
              <a
                href="https://wa.me/919820000000?text=Hello%20Studio%20Elegance%2C%20I%20would%20like%20to%20schedule%20an%20interior%20design%20consultation."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-between px-5 py-3.5 rounded-lg bg-[#181615] text-[#FAF8F5] hover:bg-[#4A3728] transition-colors text-sm font-medium"
              >
                <span className="inline-flex items-center gap-3">
                  <MessageCircle className="w-4 h-4 text-[#D4B98C]" />
                  <span>WhatsApp Consultation</span>
                </span>
                <ArrowRight className="w-4 h-4 text-[#D4B98C]" />
              </a>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href="tel:+919820000000"
                  className="flex items-center gap-3 px-4 py-3.5 rounded-lg bg-[#FAF8F5] border border-[#E2DAD0] hover:border-[#B89768] text-[#181615] transition-colors text-sm font-medium"
                >
                  <Phone className="w-4 h-4 text-[#8A6D43] shrink-0" />
                  <span className="truncate">+91 98200 00000</span>
                </a>

                <a
                  href="mailto:atelier@studioelegance.demo"
                  className="flex items-center gap-3 px-4 py-3.5 rounded-lg bg-[#FAF8F5] border border-[#E2DAD0] hover:border-[#B89768] text-[#181615] transition-colors text-sm font-medium"
                >
                  <Mail className="w-4 h-4 text-[#8A6D43] shrink-0" />
                  <span className="truncate">atelier@studioelegance.demo</span>
                </a>
              </div>
            </div>

            {/* Studio Locations & Hours */}
            <div className="pt-6 border-t border-[#E2DAD0] grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm">
              <div>
                <div className="flex items-center gap-2 font-semibold text-[#181615] mb-1">
                  <MapPin className="w-4 h-4 text-[#8A6D43]" />
                  <span>Mumbai Atelier (Demo)</span>
                </div>
                <p className="text-xs text-[#6E655E] leading-relaxed">
                  Level 14, Sea Face Pavilion, Worli, Mumbai 400018
                </p>
              </div>
              <div>
                <div className="flex items-center gap-2 font-semibold text-[#181615] mb-1">
                  <Clock className="w-4 h-4 text-[#8A6D43]" />
                  <span>Studio Hours</span>
                </div>
                <p className="text-xs text-[#6E655E] leading-relaxed">
                  Mon – Sat · 10:00 AM – 7:00 PM (By Appointment)
                </p>
              </div>
            </div>

            {/* Architectural Google Maps Location Placeholder Card */}
            <div className="relative rounded-xl overflow-hidden border border-[#E2DAD0] bg-[#EFEAE1] h-52">
              <svg
                className="w-full h-full"
                viewBox="0 0 480 220"
                preserveAspectRatio="xMidYMid slice"
                aria-label="Architectural map preview of Worli Sea Face Studio"
              >
                <rect width="480" height="220" fill="#EFEAE1" />
                {/* Subtle coastline & urban grid */}
                <path
                  d="M 0 180 Q 110 140 185 110 T 340 30 L 0 0 Z"
                  fill="#E5DDD0"
                />
                <g stroke="#D5CBBD" strokeWidth="1.2" fill="none">
                  <line x1="120" y1="0" x2="220" y2="220" />
                  <line x1="210" y1="0" x2="310" y2="220" />
                  <line x1="0" y1="75" x2="480" y2="95" />
                  <line x1="0" y1="145" x2="480" y2="155" />
                  <circle cx="255" cy="112" r="38" strokeDasharray="3 3" stroke="#B89768" />
                </g>
                {/* Studio Pin */}
                <circle cx="255" cy="112" r="14" fill="#181615" />
                <circle cx="255" cy="112" r="5" fill="#D4B98C" />
              </svg>

              <div className="absolute inset-x-3 bottom-3 bg-[#FAF8F5]/95 border border-[#E2DAD0] rounded-lg px-4 py-2.5 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-[#181615]">
                    Studio Élégance · Worli Sea Face
                  </p>
                  <p className="text-[11px] text-[#6E655E]">
                    Interactive Map Placeholder · Mumbai, India
                  </p>
                </div>
                <a
                  href="https://maps.google.com/?q=Worli+Sea+Face+Mumbai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[#8A6D43] hover:text-[#181615] whitespace-nowrap shrink-0"
                >
                  Open Maps
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Consultation Request Form */}
          <div className="lg:col-span-7 bg-[#FAF8F5] border border-[#E2DAD0] rounded-xl p-6 sm:p-10">
            {submitted ? (
              <div className="py-12 text-center max-w-md mx-auto">
                <div className="w-14 h-14 rounded-full bg-[#EFEAE1] border border-[#B89768] text-[#8A6D43] flex items-center justify-center mx-auto mb-5">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="font-serif text-3xl font-medium text-[#181615] mb-3">
                  Consultation Request Received
                </h3>
                <p className="text-sm text-[#4A433D] leading-relaxed mb-6">
                  Thank you, <strong className="text-[#181615]">{name}</strong>.
                  Our senior design desk has logged your inquiry for{' '}
                  <strong className="text-[#181615]">{projectType}</strong> (
                  {budget}) and will contact you shortly.
                </p>
                <p className="text-xs text-[#6E655E] mb-6">
                  Note: This is a presentation demonstration form; no personal data
                  is transmitted externally.
                </p>
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-6 py-3 bg-[#181615] text-[#FAF8F5] text-xs font-semibold uppercase tracking-wider rounded-md hover:bg-[#4A3728] transition-colors cursor-pointer"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="mb-6">
                  <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#181615] mb-1">
                    Request a Design Consultation
                  </h3>
                  <p className="text-xs text-[#6E655E]">
                    Complimentary initial spatial review for residential and commercial commissions.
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
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#4A433D] mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Ananya Deshmukh"
                      className="w-full px-4 py-3 rounded-lg bg-[#F7F4EF] border border-[#D7CEC2] text-sm text-[#181615] placeholder:text-[#9A9086] focus:outline-none focus:border-[#B89768]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#4A433D] mb-2"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98200 00000"
                      className="w-full px-4 py-3 rounded-lg bg-[#F7F4EF] border border-[#D7CEC2] text-sm text-[#181615] placeholder:text-[#9A9086] focus:outline-none focus:border-[#B89768]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#4A433D] mb-2"
                  >
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full px-4 py-3 rounded-lg bg-[#F7F4EF] border border-[#D7CEC2] text-sm text-[#181615] placeholder:text-[#9A9086] focus:outline-none focus:border-[#B89768]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-project-type"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#4A433D] mb-2"
                    >
                      Project Type
                    </label>
                    <select
                      id="contact-project-type"
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg bg-[#F7F4EF] border border-[#D7CEC2] text-sm text-[#181615] focus:outline-none focus:border-[#B89768]"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                      <option value="Custom Architectural Project">
                        Custom Architectural Project
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-budget"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#4A433D] mb-2"
                    >
                      Budget Range
                    </label>
                    <select
                      id="contact-budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg bg-[#F7F4EF] border border-[#D7CEC2] text-sm text-[#181615] focus:outline-none focus:border-[#B89768]"
                    >
                      {BUDGET_RANGES.map((range) => (
                        <option key={range} value={range}>
                          {range}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#4A433D] mb-2"
                  >
                    Project Brief & Timeline
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share property location, approximate sq. ft., and preferred handover timeline..."
                    className="w-full px-4 py-3 rounded-lg bg-[#F7F4EF] border border-[#D7CEC2] text-sm text-[#181615] placeholder:text-[#9A9086] focus:outline-none focus:border-[#B89768] resize-y"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#181615] hover:bg-[#4A3728] text-[#FAF8F5] text-xs font-semibold tracking-wider uppercase rounded-lg transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89768]"
                >
                  <span>Schedule Free Consultation</span>
                  <ArrowRight className="w-4 h-4 text-[#D4B98C]" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
