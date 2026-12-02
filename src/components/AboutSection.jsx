import { ArrowRight, Shield, Lightbulb, Globe2, LifeBuoy } from 'lucide-react';
import Reveal from './Reveal';
import { CORE_VALUES } from '../data/anadaData';

const VALUE_ICONS = {
  trust: Shield,
  innovation: Lightbulb,
  reach: Globe2,
  support: LifeBuoy,
};

export default function AboutSection({ onOpenContact }) {
  return (
    <section id="about" className="relative bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Company Visual */}
          <Reveal className="lg:col-span-5">
            <div className="relative">
              <div className="absolute -top-4 -left-4 h-24 w-24 rounded-2xl bg-[#00B8B0]/12" />
              <div className="absolute -bottom-4 -right-4 h-32 w-32 rounded-2xl bg-[#101B35]/6" />
              <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-[#F4F7FA] shadow-[0_20px_50px_rgba(16,27,53,0.08)]">
                <img
                  src="/assets/about-image.png"
                  alt="Anada Technologies fintech engineering and operations team"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="border-t border-slate-200/70 bg-white px-5 py-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#00B8B0]">
                        Pune, Maharashtra, India
                      </p>
                      <p className="text-sm font-bold text-[#101B35]">
                        Anada Technologies Private Limited
                      </p>
                    </div>
                    <img
                      src="/images/small_logo.jpeg"
                      alt="AnadaTech Shield Emblem"
                      className="h-10 w-10 rounded-lg object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: Company Narrative & Core Values */}
          <Reveal className="lg:col-span-7" delay={100}>
            <span className="inline-block text-xs font-bold uppercase tracking-[0.16em] text-[#00B8B0]">
              WHO WE ARE
            </span>

            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#101B35] sm:text-4xl">
              Empowering Bharat&apos;s Digital Financial Ecosystem
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#687386]">
              Anada Technologies Private Limited is building secure, scalable, and smart fintech
              infrastructure to empower retailers, agents, NBFCs, and enterprises with modern
              payment and verification services.
            </p>
            <p className="mt-3 text-base leading-relaxed text-[#687386]">
              From AEPS, DMT, BBPS, CMS, and UPI collections to API-based identity verifications and
              pre-configured hardware, we make financial inclusion easier and faster with real-time
              settlement and bank-grade compliance.
            </p>

            {/* 4 Core Values */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {CORE_VALUES.map((val) => {
                const Icon = VALUE_ICONS[val.id] || Shield;
                return (
                  <div
                    key={val.id}
                    className="flex items-start gap-3.5 rounded-xl border border-slate-200/80 bg-[#F4F7FA]/60 p-4 transition-colors hover:border-[#00B8B0]/40 hover:bg-white"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#101B35] text-[#20C4D8]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#172033]">{val.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#687386]">{val.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#fintech-rails"
                className="inline-flex items-center gap-2 rounded-lg bg-[#101B35] px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-[#172B4D] hover:-translate-y-0.5"
              >
                <span>Explore Infrastructure</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => onOpenContact('partner')}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-[#172033] transition-colors hover:border-[#00B8B0] hover:text-[#00B8B0] cursor-pointer"
              >
                <span>Become a Partner</span>
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
