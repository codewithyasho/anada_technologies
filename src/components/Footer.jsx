import { useState } from 'react';
import { Mail, MapPin, Phone, ArrowRight, CheckCircle2 } from 'lucide-react';
import { COMPANY_INFO, FINTECH_RAILS, VERIFICATION_APIS } from '../data/anadaData';

export default function Footer({ onSelectRail, onSelectApi, onOpenContact, onOpenLegal }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#101827] text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="inline-flex rounded-xl bg-white px-3.5 py-2 shadow-sm">
              <img
                src={COMPANY_INFO.logoLight}
                alt={COMPANY_INFO.legalName}
                className="h-9 w-auto object-contain"
              />
            </div>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              AnadaTech is building smart infrastructure for modern fintech — combining payments,
              verification APIs, and field-ready devices across India.
            </p>

            <div className="mt-6 space-y-2.5 text-sm">
              <div className="flex items-start gap-2.5 text-slate-300">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#00B8B0]" />
                <span>{COMPANY_INFO.location}</span>
              </div>
              <a
                href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-2.5 text-slate-300 hover:text-[#20C4D8] transition-colors"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#00B8B0]" />
                <span>{COMPANY_INFO.phone}</span>
              </a>
              <a
                href={`mailto:${COMPANY_INFO.emailHello}`}
                className="flex items-center gap-2.5 text-slate-300 hover:text-[#20C4D8] transition-colors"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#00B8B0]" />
                <span>
                  {COMPANY_INFO.emailHello} &bull; {COMPANY_INFO.emailSupport}
                </span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#home" className="text-slate-400 hover:text-[#20C4D8] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="text-slate-400 hover:text-[#20C4D8] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#why-anada"
                  className="text-slate-400 hover:text-[#20C4D8] transition-colors"
                >
                  Why AnadaTech
                </a>
              </li>
              <li>
                <a
                  href="#products"
                  className="text-slate-400 hover:text-[#20C4D8] transition-colors"
                >
                  Products &amp; Devices
                </a>
              </li>
              <li>
                <a
                  href="#testimonials"
                  className="text-slate-400 hover:text-[#20C4D8] transition-colors"
                >
                  Testimonials
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenContact('partner')}
                  className="text-slate-400 hover:text-[#20C4D8] transition-colors cursor-pointer"
                >
                  Become a Partner
                </button>
              </li>
            </ul>
          </div>

          {/* Fintech Rails */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Fintech Rails &amp; APIs
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 text-sm">
              {FINTECH_RAILS.map((rail) => (
                <li key={rail.id}>
                  <button
                    type="button"
                    onClick={() => onSelectRail(rail)}
                    className="text-left text-slate-400 hover:text-[#20C4D8] transition-colors cursor-pointer"
                  >
                    {rail.title}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => onSelectApi(VERIFICATION_APIS[0])}
                  className="text-left text-slate-400 hover:text-[#20C4D8] transition-colors cursor-pointer"
                >
                  Aadhaar / PAN / KYC APIs
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter & Updates */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Partner Updates
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Stay in the know with AnadaTech API releases, settlement updates, and partner news.
            </p>

            {subscribed ? (
              <div className="mt-4 flex items-center gap-2 rounded-lg border border-[#00B8B0]/40 bg-[#00B8B0]/10 p-3 text-xs text-[#20C4D8]">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>Subscribed! We&apos;ll share AnadaTech product updates with you.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-4 flex flex-col gap-2.5">
                <label htmlFor="newsletter-email" className="sr-only">
                  Work email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your work email"
                  className="w-full rounded-lg border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder-slate-400 focus:border-[#00B8B0] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#00B8B0] to-[#20C4D8] px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-95 cursor-pointer"
                >
                  <span>Subscribe</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {COMPANY_INFO.legalName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-[#20C4D8] transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-[#20C4D8] transition-colors cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('cookies')}
              className="hover:text-[#20C4D8] transition-colors cursor-pointer"
            >
              Cookie Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('refunds')}
              className="hover:text-[#20C4D8] transition-colors cursor-pointer"
            >
              Refund &amp; Cancellation Policy
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
