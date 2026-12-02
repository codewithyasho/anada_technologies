import { useEffect } from 'react';
import { X, FileText } from 'lucide-react';
import { LEGAL_POLICIES } from '../data/anadaData';

export default function LegalModal({ policyKey, onClose }) {
  useEffect(() => {
    if (!policyKey) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [policyKey, onClose]);

  if (!policyKey || !LEGAL_POLICIES[policyKey]) return null;

  const policy = LEGAL_POLICIES[policyKey];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#101B35]/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-white/10 bg-[#101B35] px-6 py-5 text-white">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#20C4D8]">
              <FileText className="h-3.5 w-3.5" />
              <span>LEGAL &amp; COMPLIANCE</span>
            </div>
            <h2 id="legal-modal-title" className="mt-1 font-display text-xl font-bold sm:text-2xl">
              {policy.title}
            </h2>
            <p className="mt-1 text-xs text-slate-300">{policy.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close policy dialog"
            className="rounded-lg border border-white/15 bg-white/5 p-2 text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-5 p-6 sm:p-8">
          <p className="text-sm leading-relaxed text-[#172033]">{policy.intro}</p>

          <div className="space-y-4">
            {policy.sections.map((sec) => (
              <div key={sec.heading} className="rounded-xl border border-slate-200/80 bg-[#F4F7FA]/70 p-4">
                <h3 className="text-sm font-bold text-[#101B35]">{sec.heading}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#687386] sm:text-sm">
                  {sec.body}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-2 text-right">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg bg-[#101B35] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#172B4D] cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
