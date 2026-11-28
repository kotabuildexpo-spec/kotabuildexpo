import {
  Calendar,
  Check,
  Clock,
  ExternalLink,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Users,
} from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { EVENT_INFO, EXHIBITOR_CATEGORIES } from '../data/expoData';

interface BookingVenueContactFooterProps {
  selectedCategory: string;
}

export default function BookingVenueContactFooter({
  selectedCategory,
}: BookingVenueContactFooterProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState(selectedCategory);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedInfo, setSubmittedInfo] = useState<{
    name: string;
    company: string;
    category: string;
    mailtoHref: string;
    waHref: string;
  } | null>(null);

  useEffect(() => {
    if (selectedCategory) {
      setCategory(selectedCategory);
    }
  }, [selectedCategory]);

  function validateForm(): string | null {
    if (!name.trim() || !company.trim() || !phone.trim() || !email.trim() || !category.trim()) {
      return 'Please complete all required fields so our team can share your stall quotation.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      return 'Please enter a valid email address.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      return 'Please enter a valid 10-digit phone or WhatsApp number.';
    }
    return null;
  }

  function buildWhatsAppUrl() {
    const text =
      `Hello Kota Build Expo 2027 Team,\n\nI would like to book an exhibition stall:\n` +
      `Name: ${name.trim() || 'Exhibitor'}\n` +
      `Company: ${company.trim() || 'N/A'}\n` +
      `Phone: ${phone.trim() || 'N/A'}\n` +
      `Email: ${email.trim() || 'N/A'}\n` +
      `Category: ${category || 'General Enquiry'}`;
    return `https://wa.me/${EVENT_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const err = validateForm();
    if (err) {
      setErrorMsg(err);
      setSubmittedInfo(null);
      return;
    }

    setErrorMsg('');
    const subject = `Stall Booking Enquiry - ${company.trim()} (${category})`;
    const body =
      `Stall Booking Enquiry — KOTA BUILD EXPO 2027\n\n` +
      `Name: ${name.trim()}\n` +
      `Company: ${company.trim()}\n` +
      `Phone: ${phone.trim()}\n` +
      `Email: ${email.trim()}\n` +
      `Category: ${category}\n\n` +
      `Please share stall availability, floor plan, and tariff details.`;

    const mailtoHref = `mailto:${EVENT_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const waHref = buildWhatsAppUrl();

    setSubmittedInfo({
      name: name.trim(),
      company: company.trim(),
      category,
      mailtoHref,
      waHref,
    });

    // Trigger organizer email client cleanly
    window.location.href = mailtoHref;
  }

  function handleDirectWhatsApp() {
    const err = validateForm();
    if (err) {
      setErrorMsg(err);
      return;
    }
    setErrorMsg('');
    window.open(buildWhatsAppUrl(), '_blank', 'noopener,noreferrer');
  }

  return (
    <>
      {/* 6. STALL BOOKING SECTION */}
      <section
        id="stall-booking"
        className="py-20 lg:py-24 bg-arch-slate border-y border-[#1256A0]/12"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="rounded-3xl overflow-hidden border border-[#1256A0]/20 shadow-[0_26px_64px_rgba(7,27,58,0.16)] grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Executive Info Panel */}
            <div className="lg:col-span-5 bg-[#071B3A] text-white p-8 sm:p-11 flex flex-col justify-between relative overflow-hidden">
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle at 0% 0%, rgba(38,139,255,0.28), transparent 60%)',
                }}
              />

              <div className="relative z-10">
                <p className="text-sm font-semibold text-[#69B4FF] mb-2">Exhibitor Registration</p>
                <h2
                  className="font-display font-extrabold text-white tracking-tight mb-4"
                  style={{ fontSize: 'clamp(1.7rem, 2.8vw, 2.3rem)', textWrap: 'balance' }}
                >
                  BOOK YOUR EXHIBITION STALL NOW!
                </h2>
                <p className="text-sm sm:text-base text-[#EAF4FF]/85 leading-relaxed mb-7">
                  Showcase your projects, building materials, and interior solutions to 15,000+
                  verified buyers, builders, architects, and trade dealers at{' '}
                  <strong className="text-white">City Park, Art Hill, Kota</strong>.
                </p>

                <ul className="space-y-3.5 mb-8 text-sm text-[#EAF4FF]/90">
                  {[
                    'Prime corner, island & shell-scheme stall configurations',
                    'High-footfall placement across 16+ dedicated industry zones',
                    'Omni-channel expo promotion across print, outdoor & digital media',
                    'Dedicated exhibitor desk for floor plans & custom branding',
                  ].map((perk) => (
                    <li key={perk} className="flex items-start gap-3">
                      <span className="w-5 h-5 rounded-full bg-[#268BFF]/25 border border-[#268BFF]/55 text-[#8AC4FF] flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative z-10">
                <a
                  href={`https://wa.me/${EVENT_INFO.whatsappNumber}?text=${encodeURIComponent(
                    'Hello Kota Build Expo 2027 Team, I would like to enquire about booking an exhibition stall.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-white bg-[#128C7E] hover:bg-[#0E7468] shadow-lg transition-colors duration-200 whitespace-nowrap"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Instant WhatsApp Enquiry</span>
                </a>
              </div>
            </div>

            {/* Right Interactive Enquiry Form */}
            <div className="lg:col-span-7 bg-white p-8 sm:p-11">
              <h3 className="font-display font-extrabold text-2xl text-[#071B3A] mb-1.5">
                Exhibitor Stall Enquiry Form
              </h3>
              <p className="text-sm text-slate-600 mb-6">
                Submit your details below to receive the exhibition layout plan and stall tariffs.
              </p>

              <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4" noValidate>
                <div>
                  <label htmlFor="stall-name" className="block text-xs font-bold text-[#071B3A] mb-1.5">
                    Name *
                  </label>
                  <input
                    id="stall-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-[#1256A0]/20 bg-[#F8FBFF] text-[#071B3A] text-sm focus:outline-none focus:border-[#268BFF] focus:bg-white focus:ring-3 focus:ring-[#268BFF]/15 transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="stall-company" className="block text-xs font-bold text-[#071B3A] mb-1.5">
                    Company Name *
                  </label>
                  <input
                    id="stall-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Company or brand name"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-[#1256A0]/20 bg-[#F8FBFF] text-[#071B3A] text-sm focus:outline-none focus:border-[#268BFF] focus:bg-white focus:ring-3 focus:ring-[#268BFF]/15 transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="stall-phone" className="block text-xs font-bold text-[#071B3A] mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    id="stall-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXXXXXXX"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-[#1256A0]/20 bg-[#F8FBFF] text-[#071B3A] text-sm focus:outline-none focus:border-[#268BFF] focus:bg-white focus:ring-3 focus:ring-[#268BFF]/15 transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="stall-email" className="block text-xs font-bold text-[#071B3A] mb-1.5">
                    Email *
                  </label>
                  <input
                    id="stall-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-[#1256A0]/20 bg-[#F8FBFF] text-[#071B3A] text-sm focus:outline-none focus:border-[#268BFF] focus:bg-white focus:ring-3 focus:ring-[#268BFF]/15 transition-all"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="stall-category" className="block text-xs font-bold text-[#071B3A] mb-1.5">
                    Category *
                  </label>
                  <select
                    id="stall-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-[#1256A0]/20 bg-[#F8FBFF] text-[#071B3A] text-sm focus:outline-none focus:border-[#268BFF] focus:bg-white focus:ring-3 focus:ring-[#268BFF]/15 transition-all"
                  >
                    <option value="">Select Exhibitor Category</option>
                    {EXHIBITOR_CATEGORIES.map((cat) => (
                      <option key={cat.id} value={cat.name}>
                        {cat.name}
                      </option>
                    ))}
                    <option value="Multiple / Other Category">Multiple / Other Category</option>
                  </select>
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="sm:col-span-2 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm font-medium"
                  >
                    {errorMsg}
                  </div>
                )}

                <div className="sm:col-span-2 flex flex-wrap gap-3 pt-2">
                  <button
                    type="submit"
                    className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-[#268BFF] to-[#1256A0] hover:from-[#3A99FF] hover:to-[#1765BA] shadow-[0_10px_24px_rgba(38,139,255,0.28)] transition-all duration-200 cursor-pointer whitespace-nowrap"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Stall Enquiry</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleDirectWhatsApp}
                    className="flex-1 min-w-[180px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white bg-[#071B3A] hover:bg-[#1256A0] transition-colors duration-200 cursor-pointer whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send via WhatsApp</span>
                  </button>
                </div>

                {submittedInfo && (
                  <div
                    role="status"
                    className="sm:col-span-2 mt-2 p-4 rounded-xl bg-[#EAF4FF] border border-[#268BFF]/35 text-[#071B3A] text-sm"
                  >
                    <p className="font-semibold mb-2">
                      Thank you, {submittedInfo.name}. Your stall enquiry for{' '}
                      <span className="text-[#1256A0]">{submittedInfo.company}</span> (
                      {submittedInfo.category}) has been prepared for{' '}
                      <span className="font-mono text-xs">{EVENT_INFO.email}</span>.
                    </p>
                    <div className="flex flex-wrap gap-2.5">
                      <a
                        href={submittedInfo.mailtoHref}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#1256A0] text-white hover:bg-[#071B3A] transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        Open Email Client
                      </a>
                      <a
                        href={submittedInfo.waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#128C7E] text-white hover:bg-[#0E7468] transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        Send via WhatsApp
                      </a>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 7. EVENT DETAILS & INTERACTIVE MAP */}
      <section id="event-details" className="py-20 lg:py-24 bg-arch-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <p className="text-sm font-semibold text-[#1256A0] mb-2">Venue &amp; Schedule</p>
            <h2
              className="font-display font-extrabold text-[#071B3A] tracking-tight mb-3"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.65rem)', textWrap: 'balance' }}
            >
              Event Details &amp; Location
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Visit Kota&apos;s iconic City Park, Art Hill for two dedicated days of property
              showcases, material sourcing, and industry networking.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 bg-white rounded-2xl border border-[#1256A0]/15 p-8 shadow-[0_14px_34px_rgba(7,27,58,0.08)] flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold text-[#1256A0] mb-1">Official Event Schedule</p>
                <h3 className="font-display font-extrabold text-2xl text-[#071B3A] mb-6">
                  {EVENT_INFO.name}
                </h3>

                <div className="space-y-5 mb-8">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#EAF4FF] text-[#1256A0] flex items-center justify-center shrink-0">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-slate-500">Event Dates</div>
                      <div className="font-display font-bold text-[#071B3A] text-base">
                        {EVENT_INFO.dates}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#EAF4FF] text-[#1256A0] flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-slate-500">Exhibition Timings</div>
                      <div className="font-display font-bold text-[#071B3A] text-base">
                        {EVENT_INFO.timings}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#EAF4FF] text-[#1256A0] flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-slate-500">Venue Address</div>
                      <div className="font-display font-bold text-[#071B3A] text-base">
                        {EVENT_INFO.venue}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#EAF4FF] text-[#1256A0] flex items-center justify-center shrink-0">
                      <Users className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-slate-500">Admission</div>
                      <div className="font-display font-bold text-[#071B3A] text-base">
                        Open to Builders, Architects, Trade &amp; Homebuyers
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <a
                href={EVENT_INFO.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-[#268BFF] to-[#1256A0] hover:from-[#3A99FF] hover:to-[#1765BA] transition-all duration-200 whitespace-nowrap"
              >
                <span>Open Directions in Google Maps</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            <div className="lg:col-span-7 min-h-[420px] rounded-2xl overflow-hidden border border-[#1256A0]/15 bg-[#EAF4FF] shadow-[0_14px_34px_rgba(7,27,58,0.08)]">
              <iframe
                title="City Park, Art Hill, Kota, Rajasthan, India Location Map"
                src={EVENT_INFO.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="w-full h-full min-h-[420px] border-0"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 8. CONTACT SECTION */}
      <section id="contact" className="py-20 lg:py-24 bg-arch-slate border-t border-[#1256A0]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <p className="text-sm font-semibold text-[#1256A0] mb-2">Organizing Committee</p>
            <h2
              className="font-display font-extrabold text-[#071B3A] tracking-tight mb-3"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.65rem)', textWrap: 'balance' }}
            >
              Contact Information
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Reach out for stall reservations, sponsorship packages, floor plans, or visitor
              information.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <a
              href="tel:+919785594000"
              className="group bg-white rounded-2xl border border-[#1256A0]/12 p-7 text-center flex flex-col items-center hover:border-[#268BFF] hover:shadow-[0_12px_30px_rgba(7,27,58,0.09)] transition-all duration-200"
            >
              <div className="w-12 h-12 rounded-xl bg-[#EAF4FF] text-[#1256A0] group-hover:bg-[#1256A0] group-hover:text-white flex items-center justify-center mb-4 transition-colors">
                <Phone className="w-5 h-5" />
              </div>
              <span className="text-xs font-semibold text-slate-500 mb-1">Primary Phone</span>
              <strong className="font-display text-base text-[#071B3A] tabular-nums">
                +91 9785594000
              </strong>
              <span className="text-xs font-semibold text-[#1256A0] mt-2">Tap to Call →</span>
            </a>

            <a
              href="tel:+917340016167"
              className="group bg-white rounded-2xl border border-[#1256A0]/12 p-7 text-center flex flex-col items-center hover:border-[#268BFF] hover:shadow-[0_12px_30px_rgba(7,27,58,0.09)] transition-all duration-200"
            >
              <div className="w-12 h-12 rounded-xl bg-[#EAF4FF] text-[#1256A0] group-hover:bg-[#1256A0] group-hover:text-white flex items-center justify-center mb-4 transition-colors">
                <Phone className="w-5 h-5" />
              </div>
              <span className="text-xs font-semibold text-slate-500 mb-1">Exhibition Desk</span>
              <strong className="font-display text-base text-[#071B3A] tabular-nums">
                +91 7340016167
              </strong>
              <span className="text-xs font-semibold text-[#1256A0] mt-2">Tap to Call →</span>
            </a>

            <a
              href={`mailto:${EVENT_INFO.email}?subject=${encodeURIComponent(
                'Enquiry - Kota Build Expo 2027'
              )}`}
              className="group bg-white rounded-2xl border border-[#1256A0]/12 p-7 text-center flex flex-col items-center hover:border-[#268BFF] hover:shadow-[0_12px_30px_rgba(7,27,58,0.09)] transition-all duration-200"
            >
              <div className="w-12 h-12 rounded-xl bg-[#EAF4FF] text-[#1256A0] group-hover:bg-[#1256A0] group-hover:text-white flex items-center justify-center mb-4 transition-colors">
                <Mail className="w-5 h-5" />
              </div>
              <span className="text-xs font-semibold text-slate-500 mb-1">Official Email</span>
              <strong className="font-display text-base text-[#071B3A] break-all">
                {EVENT_INFO.email}
              </strong>
              <span className="text-xs font-semibold text-[#1256A0] mt-2">Send Email →</span>
            </a>

            <a
              href={EVENT_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white rounded-2xl border border-[#1256A0]/12 p-7 text-center flex flex-col items-center hover:border-[#268BFF] hover:shadow-[0_12px_30px_rgba(7,27,58,0.09)] transition-all duration-200"
            >
              <div className="w-12 h-12 rounded-xl bg-[#EAF4FF] text-[#1256A0] group-hover:bg-[#1256A0] group-hover:text-white flex items-center justify-center mb-4 transition-colors">
                <Instagram className="w-5 h-5" />
              </div>
              <span className="text-xs font-semibold text-slate-500 mb-1">Instagram</span>
              <strong className="font-display text-base text-[#071B3A]">
                {EVENT_INFO.instagramHandle}
              </strong>
              <span className="text-xs font-semibold text-[#1256A0] mt-2">Follow Updates →</span>
            </a>
          </div>
        </div>
      </section>

      {/* 9. FOOTER */}
      <footer className="bg-arch-navy text-[#EAF4FF]/85 pt-16 pb-8 border-t border-[#268BFF]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
            <div>
              <div className="font-display font-extrabold text-lg text-white mb-1">
                {EVENT_INFO.name}
              </div>
              <p className="text-sm font-semibold text-[#69B4FF] mb-3">{EVENT_INFO.tagline}</p>
              <p className="text-sm text-[#EAF4FF]/70 leading-relaxed">
                Kota, Rajasthan&apos;s flagship trade exhibition for Real Estate, Construction,
                Building Materials &amp; Interior Design.
              </p>
            </div>

            <div>
              <h4 className="font-display font-bold text-white text-sm mb-4">Quick Links</h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a href="#about" className="hover:text-[#69B4FF] transition-colors">
                    About The Expo
                  </a>
                </li>
                <li>
                  <a href="#categories" className="hover:text-[#69B4FF] transition-colors">
                    Exhibitor Categories
                  </a>
                </li>
                <li>
                  <a href="#why-visit" className="hover:text-[#69B4FF] transition-colors">
                    Why Visit
                  </a>
                </li>
                <li>
                  <a href="#gallery" className="hover:text-[#69B4FF] transition-colors">
                    Exhibition Gallery
                  </a>
                </li>
                <li>
                  <a href="#stall-booking" className="hover:text-[#69B4FF] transition-colors">
                    Book Your Stall
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-display font-bold text-white text-sm mb-4">Event Details</h4>
              <ul className="space-y-2.5 text-sm text-[#EAF4FF]/80">
                <li className="font-semibold text-white">{EVENT_INFO.name}</li>
                <li>{EVENT_INFO.dates}</li>
                <li>{EVENT_INFO.venue}</li>
                <li>{EVENT_INFO.timings}</li>
              </ul>
            </div>

            <div>
              <h4 className="font-display font-bold text-white text-sm mb-4">
                Contact &amp; Social
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a href="tel:+919785594000" className="hover:text-[#69B4FF] transition-colors">
                    +91 9785594000
                  </a>
                </li>
                <li>
                  <a href="tel:+917340016167" className="hover:text-[#69B4FF] transition-colors">
                    +91 7340016167
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${EVENT_INFO.email}`}
                    className="hover:text-[#69B4FF] transition-colors break-all"
                  >
                    {EVENT_INFO.email}
                  </a>
                </li>
              </ul>
              <a
                href={EVENT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/8 border border-white/15 text-white text-sm font-semibold hover:bg-[#1256A0] transition-colors"
              >
                <Instagram className="w-4 h-4" />
                <span>{EVENT_INFO.instagramHandle}</span>
              </a>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-[#EAF4FF]/65">
            <span>Copyright © 2027 Kota Build Expo.</span>
            <span>Real Estate · Construction · Interiors</span>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Enquiry Button */}
      <a
        href={`https://wa.me/${EVENT_INFO.whatsappNumber}?text=${encodeURIComponent(
          'Hello Kota Build Expo 2027, I would like details regarding stall booking and event participation.'
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Enquiry"
        className="fixed right-4 bottom-4 sm:right-6 sm:bottom-6 z-40 inline-flex items-center gap-2 px-4 py-3 sm:px-5 sm:py-3 rounded-full bg-[#128C7E] hover:bg-[#0E7468] text-white font-semibold text-sm shadow-[0_12px_28px_rgba(18,140,126,0.42)] transition-transform duration-200 hover:-translate-y-0.5"
      >
        <MessageCircle className="w-5 h-5 shrink-0" />
        <span className="hidden sm:inline whitespace-nowrap">WhatsApp Enquiry</span>
      </a>
    </>
  );
}
