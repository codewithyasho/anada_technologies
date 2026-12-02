import { useEffect, useState } from 'react';
import { X, CheckCircle2, Phone, Mail, MapPin, ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '../data/anadaData';

export default function ContactModal({ open, mode, prefillSubject, onClose }) {
  const [form, setForm] = useState({
    name: '',
    organization: '',
    email: '',
    phone: '',
    interest: prefillSubject || 'AEPS / DMT / BBPS Rails',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      interest: prefillSubject || (mode === 'partner' ? 'Partner / White-Label Network' : 'AEPS / DMT / BBPS Rails'),
    }));
    setSubmitted(false);
  }, [prefillSubject, mode, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#101B35]/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 bg-[#101B35] px-6 py-5 text-white">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#20C4D8]">
              {mode === 'partner' ? 'PARTNER ONBOARDING' : 'SALES & ENGINEERING'}
            </span>
            <h2 id="contact-modal-title" className="mt-1 font-display text-2xl font-bold">
              {mode === 'partner' ? 'Become an AnadaTech Partner' : 'Talk to Our Fintech Team'}
            </h2>
            <p className="mt-1 text-xs text-slate-300">
              {COMPANY_INFO.legalName} &bull; {COMPANY_INFO.location}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact dialog"
            className="rounded-lg border border-white/15 bg-white/5 p-2 text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          {submitted ? (
            <div className="py-8 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#00B8B0]/15 text-[#00B8B0]">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-[#101B35]">
                Inquiry Received
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#687386]">
                Thank you, <span className="font-semibold text-[#172033]">{form.name}</span>. Our
                team in Pune will connect with you regarding{' '}
                <span className="font-semibold text-[#172033]">{form.interest}</span>. You can
                also reach us directly at{' '}
                <a
                  href={`mailto:${COMPANY_INFO.emailHello}`}
                  className="font-semibold text-[#00B8B0] underline"
                >
                  {COMPANY_INFO.emailHello}
                </a>{' '}
                or {COMPANY_INFO.phone}.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 rounded-lg bg-[#101B35] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#172B4D] cursor-pointer"
              >
                Back to Website
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-[#172033]">
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#172033] focus:border-[#00B8B0] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-org" className="block text-xs font-semibold text-[#172033]">
                    Company / Network Name *
                  </label>
                  <input
                    id="contact-org"
                    type="text"
                    required
                    value={form.organization}
                    onChange={(e) => setForm({ ...form, organization: e.target.value })}
                    placeholder="NBFC, Fintech, or Distributor"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#172033] focus:border-[#00B8B0] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-[#172033]">
                    Work Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="name@company.com"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#172033] focus:border-[#00B8B0] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-phone" className="block text-xs font-semibold text-[#172033]">
                    Phone Number *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 XXXXX XXXXX"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#172033] focus:border-[#00B8B0] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-interest" className="block text-xs font-semibold text-[#172033]">
                  Solution of Interest
                </label>
                <select
                  id="contact-interest"
                  value={form.interest}
                  onChange={(e) => setForm({ ...form, interest: e.target.value })}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#172033] focus:border-[#00B8B0] focus:outline-none"
                >
                  <option>AEPS / DMT / BBPS Rails</option>
                  <option>Partner / White-Label Network</option>
                  <option>Micro ATM &amp; Android POS Devices</option>
                  <option>CMS Doorstep Collection</option>
                  <option>Verification APIs (Aadhaar / PAN / GST / MCA)</option>
                  <option>Nidhi CRM / SaaS Platform</option>
                  <option>Fintech Website Development</option>
                  {prefillSubject && <option>{prefillSubject}</option>}
                </select>
              </div>

              <div>
                <label htmlFor="contact-msg" className="block text-xs font-semibold text-[#172033]">
                  Project / Volume Requirements
                </label>
                <textarea
                  id="contact-msg"
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share your expected agent network size, API flow, or hardware needs..."
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#172033] focus:border-[#00B8B0] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#00B8B0] to-[#20C4D8] px-5 py-3 text-sm font-semibold text-white shadow-md shadow-[#00B8B0]/20 hover:opacity-95 cursor-pointer"
              >
                <span>Submit Request</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          )}

          {/* Direct Contact Footer inside Modal */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 text-xs text-[#687386]">
            <span className="inline-flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5 text-[#00B8B0]" />
              {COMPANY_INFO.phone}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5 text-[#00B8B0]" />
              {COMPANY_INFO.emailHello}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#00B8B0]" />
              {COMPANY_INFO.location}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
