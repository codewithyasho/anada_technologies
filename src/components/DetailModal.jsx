import { useEffect } from 'react';
import { X, CheckCircle2, ShieldCheck, ArrowRight, HelpCircle, Clock } from 'lucide-react';

export default function DetailModal({ item, type, onClose, onOpenContact }) {
  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#101B35]/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Navy Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-white/10 bg-[#101B35] px-6 py-5 text-white">
          <div>
            <span className="inline-block rounded-full bg-[#00B8B0]/20 px-3 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#20C4D8]">
              {type === 'rail' ? item.heroTag || 'Fintech Rail' : 'Verification & KYB API'}
            </span>
            <h2 id="detail-modal-title" className="mt-2 font-display text-2xl font-bold">
              {item.title}
            </h2>
            <p className="mt-1 text-sm text-slate-300">{item.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg border border-white/15 bg-white/5 p-2 text-slate-300 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-7 p-6 sm:p-8">
          {item.description && (
            <p className="text-sm leading-relaxed text-[#172033] sm:text-base">
              {item.description}
            </p>
          )}

          {item.servicesList && (
            <div className="rounded-xl border border-slate-200/80 bg-[#F4F7FA] p-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#101B35]">
                Supported Capabilities
              </h3>
              <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {item.servicesList.map((svc) => (
                  <li key={svc} className="flex items-start gap-2 text-sm text-[#172033]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00B8B0]" />
                    <span>{svc}</span>
                  </li>
                ))}
              </ul>
              {item.footnote && (
                <p className="mt-3 text-xs italic text-[#687386]">{item.footnote}</p>
              )}
            </div>
          )}

          {/* How It Works */}
          {item.howItWorks && (
            <div>
              <h3 className="font-display text-base font-bold text-[#101B35]">How It Works</h3>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {item.howItWorks.map((step) => (
                  <div
                    key={step.step}
                    className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-xs"
                  >
                    <div className="text-xs font-bold text-[#00B8B0]">{step.step}</div>
                    <p className="mt-1 text-xs leading-relaxed text-[#687386] sm:text-sm">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Key Features */}
          {item.features && (
            <div>
              <h3 className="font-display text-base font-bold text-[#101B35]">Key Features</h3>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {item.features.map((feat) => (
                  <div
                    key={feat.title}
                    className="rounded-xl border border-slate-200/70 bg-[#F4F7FA]/60 p-4"
                  >
                    <h4 className="text-sm font-bold text-[#101B35]">{feat.title}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#687386]">{feat.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Compliance & Settlement */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {item.compliance && (
              <div className="rounded-xl border border-slate-200/80 p-4">
                <div className="flex items-center gap-2 text-sm font-bold text-[#101B35]">
                  <ShieldCheck className="h-4 w-4 text-[#00B8B0]" />
                  <span>Eligibility &amp; Compliance</span>
                </div>
                <ul className="mt-2.5 space-y-1.5 text-xs text-[#687386]">
                  {item.compliance.map((c) => (
                    <li key={c} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00B8B0]" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {item.settlement && (
              <div className="rounded-xl border border-slate-200/80 p-4">
                <div className="flex items-center gap-2 text-sm font-bold text-[#101B35]">
                  <Clock className="h-4 w-4 text-[#00B8B0]" />
                  <span>Settlement &amp; MIS</span>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#687386]">
                  {item.settlement}
                </p>
              </div>
            )}
          </div>

          {/* FAQs */}
          {item.faqs && item.faqs.length > 0 && (
            <div>
              <h3 className="flex items-center gap-2 font-display text-base font-bold text-[#101B35]">
                <HelpCircle className="h-4 w-4 text-[#00B8B0]" />
                <span>Frequently Asked Questions</span>
              </h3>
              <div className="mt-3 space-y-2.5">
                {item.faqs.map((faq) => (
                  <div
                    key={faq.q}
                    className="rounded-xl border border-slate-200/80 bg-white p-4"
                  >
                    <h4 className="text-sm font-semibold text-[#101B35]">{faq.q}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#687386]">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Footer CTA */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-[#101B35] p-5 text-white">
            <div>
              <div className="text-sm font-bold">Ready to integrate {item.shortName || item.title}?</div>
              <div className="text-xs text-slate-300">
                Get sandbox credentials, volume slabs, and onboarding assistance.
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenContact('partner', item.title);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#00B8B0] to-[#20C4D8] px-4 py-2.5 text-xs font-semibold text-white cursor-pointer"
            >
              <span>Become a Partner</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
