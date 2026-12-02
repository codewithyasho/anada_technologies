import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import Reveal from './Reveal';
import { TESTIMONIALS } from '../data/anadaData';

export default function TestimonialsSection() {
  const scrollRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollByCard = (direction) => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild?.getBoundingClientRect().width || 320;
    el.scrollBy({ left: direction * (cardWidth + 20), behavior: 'smooth' });
  };

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = (el.firstElementChild?.getBoundingClientRect().width || 320) + 20;
    const idx = Math.round(el.scrollLeft / cardWidth);
    setActiveIndex(Math.min(Math.max(idx, 0), TESTIMONIALS.length - 1));
  };

  return (
    <section id="testimonials" className="bg-[#F4F7FA] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.16em] text-[#00B8B0]">
              WHAT OUR CUSTOMERS SAY
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#101B35] sm:text-4xl">
              Trusted by Partners, Agents &amp; Enterprises Across India
            </h2>
            <p className="mt-3 text-base text-[#687386]">
              Real feedback from retailers, NBFC ops teams, distributors, and API integrators
              running on AnadaTech rails.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Previous testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-[#101B35] shadow-sm transition-colors hover:border-[#00B8B0] hover:text-[#00B8B0] cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Next testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-[#101B35] shadow-sm transition-colors hover:border-[#00B8B0] hover:text-[#00B8B0] cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </Reveal>

        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4"
        >
          {TESTIMONIALS.map((item) => {
            const initials = item.name
              .split(' ')
              .map((n) => n[0])
              .join('')
              .slice(0, 2);
            return (
              <div
                key={item.name}
                className="flex w-[84%] shrink-0 snap-start flex-col justify-between rounded-xl border border-slate-200/80 bg-white p-6 shadow-[0_4px_20px_rgba(16,27,53,0.04)] sm:w-[46%] lg:w-[31%]"
              >
                <div>
                  <Quote className="h-6 w-6 text-[#00B8B0]/45" />
                  <p className="mt-4 text-sm leading-relaxed text-[#172033]">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#101B35] to-[#172B4D] text-xs font-bold text-[#20C4D8]">
                    {initials}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#101B35]">{item.name}</div>
                    <div className="text-xs text-[#687386]">{item.role}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-3 flex items-center justify-center gap-1.5">
          {TESTIMONIALS.map((t, idx) => (
            <span
              key={t.name}
              className={`h-1.5 rounded-full transition-all ${
                activeIndex === idx ? 'w-5 bg-[#00B8B0]' : 'w-1.5 bg-slate-300'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
