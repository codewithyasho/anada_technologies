import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ArrowUpRight, Store, Landmark, Users, Terminal, Network } from 'lucide-react';
import Reveal from './Reveal';
import { ECOSYSTEM_PARTNERS } from '../data/anadaData';

const PARTNER_ICONS = {
  'retailers-agents': Store,
  'nbfcs-mfis': Landmark,
  'nidhi-coops': Users,
  'fintech-startups': Terminal,
  'distributors-resellers': Network,
};

export default function EcosystemSection({ onOpenContact }) {
  const scrollRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollByCard = (direction) => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild?.getBoundingClientRect().width || 320;
    const gap = 24;
    el.scrollBy({ left: direction * (cardWidth + gap), behavior: 'smooth' });
  };

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = (el.firstElementChild?.getBoundingClientRect().width || 320) + 24;
    const idx = Math.round(el.scrollLeft / cardWidth);
    setActiveIndex(Math.min(Math.max(idx, 0), ECOSYSTEM_PARTNERS.length - 1));
  };

  const scrollToIndex = (idx) => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = (el.firstElementChild?.getBoundingClientRect().width || 320) + 24;
    el.scrollTo({ left: idx * cardWidth, behavior: 'smooth' });
  };

  return (
    <section
      id="ecosystem"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFFFFF] via-[#F4F7FA] to-[#FFFFFF] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.16em] text-[#00B8B0]">
              ECOSYSTEM &amp; SECTORS
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#101B35] sm:text-4xl">
              Built for Every Layer of Bharat&apos;s Financial Network
            </h2>
            <p className="mt-3 text-base text-[#687386]">
              Tailored API rails, pre-configured hardware, and white-label workflows serving
              retailers, NBFCs, Nidhi firms, fintechs, and enterprise distributors.
            </p>
          </div>

          {/* Carousel Controls */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Previous partner sector"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-[#101B35] shadow-sm transition-colors hover:border-[#00B8B0] hover:text-[#00B8B0] cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Next partner sector"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-[#101B35] shadow-sm transition-colors hover:border-[#00B8B0] hover:text-[#00B8B0] cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </Reveal>

        {/* Horizontal Swipeable Carousel */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4"
        >
          {ECOSYSTEM_PARTNERS.map((partner) => {
            const Icon = PARTNER_ICONS[partner.id] || Store;
            return (
              <div
                key={partner.id}
                className="group flex w-[85%] shrink-0 snap-start flex-col justify-between rounded-xl border border-slate-200/90 bg-white p-6 shadow-[0_6px_24px_rgba(16,27,53,0.04)] transition-all duration-300 hover:border-[#00B8B0]/50 hover:shadow-[0_14px_32px_rgba(16,27,53,0.08)] sm:w-[46%] lg:w-[31%]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#101B35] to-[#172B4D] text-[#20C4D8]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-[#00B8B0]/10 px-3 py-1 text-[11px] font-semibold text-[#00B8B0]">
                      {partner.tag}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold text-[#101B35]">
                    {partner.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#687386]">
                    {partner.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <div className="flex flex-wrap gap-2">
                    {partner.highlights.map((hl) => (
                      <span
                        key={hl}
                        className="rounded-md bg-[#F4F7FA] px-2.5 py-1 text-[11px] font-medium text-[#172B4D]"
                      >
                        {hl}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenContact('partner', partner.title)}
                    className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#101B35] group-hover:text-[#00B8B0] transition-colors cursor-pointer"
                  >
                    <span>Partner With Us</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pagination Indicators */}
        <div className="mt-4 flex items-center justify-center gap-2">
          {ECOSYSTEM_PARTNERS.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => scrollToIndex(idx)}
              aria-label={`Go to ${p.title}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                activeIndex === idx ? 'w-6 bg-[#00B8B0]' : 'w-2 bg-slate-300 hover:bg-slate-400'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
