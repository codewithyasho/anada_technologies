import { ArrowRight, CreditCard, Plane, Building2, Code } from 'lucide-react';
import Reveal from './Reveal';
import { FINTECH_RAILS, ADDITIONAL_SERVICES } from '../data/anadaData';

const EXTRA_ICONS = {
  'prepaid-cards': CreditCard,
  'travel-booking': Plane,
  'hotel-booking': Building2,
  'website-dev': Code,
};

export default function FintechRailsSection({ onSelectRail, onOpenContact }) {
  return (
    <section id="fintech-rails" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.16em] text-[#00B8B0]">
              UNIFIED FINTECH RAILS
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#101B35] sm:text-4xl">
              AEPS, DMT, Micro ATM, BBPS, CMS &amp; Cross-Border Rails
            </h2>
            <p className="mt-3 text-base text-[#687386]">
              End-to-end digital payment infrastructure built for retail networks, NBFCs, MFIs, and
              enterprise aggregators — complete with T+0/T+1 settlement and white-label portals.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenContact('partner')}
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-[#101B35] transition-colors hover:border-[#00B8B0] hover:text-[#00B8B0] md:self-auto cursor-pointer"
          >
            <span>Request API &amp; SLA Sheet</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </Reveal>

        {/* Staggered Editorial Grid */}
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3 lg:pb-6">
          {FINTECH_RAILS.map((rail, idx) => (
            <Reveal
              key={rail.id}
              delay={idx * 70}
              className={idx % 3 === 1 ? 'lg:translate-y-6' : ''}
            >
              <article
                onClick={() => onSelectRail(rail)}
                className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-[0_6px_24px_rgba(16,27,53,0.04)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#00B8B0]/50 hover:shadow-[0_18px_40px_rgba(16,27,53,0.1)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#101B35]">
                  <img
                    src={rail.image}
                    alt={rail.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101B35]/75 via-[#101B35]/15 to-transparent" />
                  <span className="absolute top-3.5 left-3.5 rounded-full border border-white/20 bg-[#101B35]/75 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#20C4D8] backdrop-blur-sm">
                    {rail.heroTag}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-bold text-[#101B35] group-hover:text-[#00B8B0] transition-colors">
                      {rail.title}
                    </h3>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#687386] line-clamp-3">
                    {rail.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                    <span className="text-xs font-semibold text-[#172B4D]">
                      View Workflow &amp; Specs
                    </span>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F4F7FA] text-[#101B35] transition-all duration-200 group-hover:bg-[#00B8B0] group-hover:text-white group-hover:translate-x-0.5">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Additional Services Strip from services.html */}
        <Reveal className="mt-14 rounded-2xl border border-slate-200/80 bg-[#F4F7FA] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-lg font-bold text-[#101B35]">
                Additional Portal &amp; Engineering Services
              </h3>
              <p className="text-sm text-[#687386]">
                Expand your agent and enterprise offerings from a single unified platform.
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ADDITIONAL_SERVICES.map((svc) => {
              const Icon = EXTRA_ICONS[svc.id] || CreditCard;
              return (
                <div
                  key={svc.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-white p-4 transition-all hover:border-[#00B8B0]/40 hover:shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#00B8B0]/10 text-[#00B8B0]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className="rounded-md bg-[#F4F7FA] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#687386]">
                        {svc.tag}
                      </span>
                    </div>
                    <h4 className="mt-3 text-sm font-bold text-[#101B35]">{svc.title}</h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#687386]">{svc.description}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenContact('sales', svc.title)}
                    className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#00B8B0] hover:text-[#101B35] transition-colors cursor-pointer"
                  >
                    <span>Inquire Now</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
