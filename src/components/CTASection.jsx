import { ArrowRight, PhoneCall } from 'lucide-react';
import Reveal from './Reveal';
import { COMPANY_INFO } from '../data/anadaData';

export default function CTASection({ onOpenContact }) {
  return (
    <section id="contact" className="relative overflow-hidden bg-[#101B35] py-20 text-white">
      <div className="bg-tech-grid absolute inset-0 opacity-50" />
      <div className="pointer-events-none absolute -top-24 left-1/3 h-80 w-80 rounded-full bg-[#00B8B0]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-1/4 h-80 w-80 rounded-full bg-[#20C4D8]/15 blur-3xl" />

      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#20C4D8]/30 bg-white/5 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#20C4D8]">
            LET&apos;S GROW TOGETHER
          </span>

          <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Let&apos;s Build{' '}
            <span className="text-gradient-teal">Smart Fintech</span> Together.
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Whether you&apos;re a fintech, NBFC, or agent network — Anada Technologies has
            API-first rails, verification infrastructure, and ready-to-deploy devices built for you.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onOpenContact('sales')}
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#00B8B0] to-[#20C4D8] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#00B8B0]/25 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#00B8B0]/35 cursor-pointer"
            >
              <span>Talk to Sales</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => onOpenContact('partner')}
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:border-[#20C4D8] hover:bg-white/10 cursor-pointer"
            >
              <span>Become a Partner</span>
            </button>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-300 sm:text-sm">
            <a
              href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-2 hover:text-[#20C4D8] transition-colors"
            >
              <PhoneCall className="h-4 w-4 text-[#00B8B0]" />
              <span>{COMPANY_INFO.phone}</span>
            </a>
            <span className="hidden sm:inline text-slate-600">|</span>
            <a
              href={`mailto:${COMPANY_INFO.emailHello}`}
              className="hover:text-[#20C4D8] transition-colors"
            >
              {COMPANY_INFO.emailHello}
            </a>
            <span className="hidden sm:inline text-slate-600">|</span>
            <span>{COMPANY_INFO.location}</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
