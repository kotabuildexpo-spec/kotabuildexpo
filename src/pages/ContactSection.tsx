import { Instagram, Mail, Phone } from 'lucide-react';
import { EVENT_INFO } from '../data/expoData';

export default function ContactSection() {
  return (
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
  );
}
