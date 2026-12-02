import { ShieldCheck, Code2, Clock, Activity } from 'lucide-react';
import Reveal from './Reveal';
import { WHY_CHOOSE_FEATURES } from '../data/anadaData';

const FEATURE_ICONS = {
  security: ShieldCheck,
  developer: Code2,
  settlement: Clock,
  uptime: Activity,
};

export default function WhyChooseSection() {
  return (
    <section id="why-anada" className="relative overflow-hidden bg-[#101B35] py-20 text-white lg:py-24">
      {/* Subtle teal and cyan ambient lighting */}
      <div className="bg-tech-grid absolute inset-0 opacity-45" />
      <div className="pointer-events-none absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-[#00B8B0]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-1/4 h-80 w-80 rounded-full bg-[#20C4D8]/12 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.16em] text-[#20C4D8]">
            WHY CHOOSE ANADATECH
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Enterprise Fintech Infrastructure Built for{' '}
            <span className="text-gradient-teal">Speed &amp; Compliance</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Engineered with bank-grade encryption, transparent settlement cycles, developer-friendly
            APIs, and proactive operational monitoring for mission-critical financial networks.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_FEATURES.map((item, idx) => {
            const Icon = FEATURE_ICONS[item.id] || ShieldCheck;
            return (
              <Reveal key={item.id} delay={idx * 80}>
                <div className="group flex h-full flex-col rounded-xl border border-white/10 bg-[#172B4D]/55 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#00B8B0]/50 hover:bg-[#172B4D]/85">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#00B8B0]/20 to-[#20C4D8]/20 text-[#20C4D8] ring-1 ring-[#20C4D8]/30 transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-6 w-6" />
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.summary}</p>

                  <ul className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs text-slate-300">
                    {item.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00B8B0]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
