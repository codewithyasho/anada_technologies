import { ArrowRight, Building, FileCheck2, ShieldCheck } from 'lucide-react';
import Reveal from './Reveal';
import { VERIFICATION_APIS } from '../data/anadaData';

export default function VerificationApisSection({ onSelectApi }) {
  return (
    <section id="verification-apis" className="bg-[#F4F7FA] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.16em] text-[#00B8B0]">
            VERIFICATION &amp; COMPLIANCE APIS
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#101B35] sm:text-4xl">
            Instant KYC &amp; Corporate KYB Verification Suite
          </h2>
          <p className="mt-3 text-base text-[#687386]">
            Aadhaar, PAN, GST, Driving License, ITR, MCA &amp; Passport verification APIs with
            consent-first logging, PII masking, bulk CSV queues, and webhooks.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {VERIFICATION_APIS.map((api, idx) => (
            <Reveal
              key={api.id}
              delay={idx * 60}
              className={idx === VERIFICATION_APIS.length - 1 ? 'sm:col-span-2 lg:col-span-1' : ''}
            >
              <article
                onClick={() => onSelectApi(api)}
                className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-[0_4px_20px_rgba(16,27,53,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#00B8B0]/50 hover:shadow-[0_14px_34px_rgba(16,27,53,0.09)]"
              >
                {api.image ? (
                  <div className="relative aspect-[16/9] overflow-hidden bg-[#101B35]">
                    <img
                      src={api.image}
                      alt={api.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#101B35]/70 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-3.5 rounded-md bg-[#101B35]/85 px-2.5 py-1 text-[11px] font-semibold text-[#20C4D8] backdrop-blur-sm">
                      REST API • Sandbox Ready
                    </span>
                  </div>
                ) : (
                  <div className="relative flex aspect-[16/9] items-center justify-between overflow-hidden bg-gradient-to-br from-[#101B35] to-[#172B4D] p-6 text-white">
                    <div className="bg-tech-grid absolute inset-0 opacity-50" />
                    <div className="relative z-10">
                      <span className="inline-block rounded-md bg-[#00B8B0]/20 px-2.5 py-1 text-[11px] font-semibold text-[#20C4D8] ring-1 ring-[#20C4D8]/30">
                        REST API • Enterprise KYB
                      </span>
                      <div className="mt-3 font-display text-2xl font-extrabold text-white">
                        {api.shortName} API
                      </div>
                    </div>
                    <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-[#20C4D8] backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                      {api.id === 'mca' ? (
                        <Building className="h-7 w-7" />
                      ) : (
                        <FileCheck2 className="h-7 w-7" />
                      )}
                    </div>
                  </div>
                )}

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-[#00B8B0]" />
                    <h3 className="font-display text-lg font-bold text-[#101B35] group-hover:text-[#00B8B0] transition-colors">
                      {api.title}
                    </h3>
                  </div>

                  <p className="mt-2 text-sm leading-relaxed text-[#687386]">{api.subtitle}</p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {api.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-[#F4F7FA] px-2.5 py-1 text-[11px] font-medium text-[#172B4D]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex items-center justify-between pt-5">
                    <span className="text-xs font-semibold text-[#00B8B0]">Read API Overview</span>
                    <ArrowRight className="h-4 w-4 text-[#00B8B0] transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
