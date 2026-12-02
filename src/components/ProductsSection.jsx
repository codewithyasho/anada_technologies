import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight, Check } from 'lucide-react';
import Reveal from './Reveal';
import { PRODUCTS } from '../data/anadaData';

export default function ProductsSection({ onOpenContact }) {
  const scrollRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollByCard = (direction) => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild?.getBoundingClientRect().width || 340;
    el.scrollBy({ left: direction * (cardWidth + 24), behavior: 'smooth' });
  };

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = (el.firstElementChild?.getBoundingClientRect().width || 340) + 24;
    const idx = Math.round(el.scrollLeft / cardWidth);
    setActiveIndex(Math.min(Math.max(idx, 0), PRODUCTS.length - 1));
  };

  const scrollToIndex = (idx) => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = (el.firstElementChild?.getBoundingClientRect().width || 340) + 24;
    el.scrollTo({ left: idx * cardWidth, behavior: 'smooth' });
  };

  return (
    <section id="products" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.16em] text-[#00B8B0]">
              PRODUCTS &amp; HARDWARE
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#101B35] sm:text-4xl">
              Pre-Provisioned Devices &amp; Enterprise Software Platforms
            </h2>
            <p className="mt-3 text-base text-[#687386]">
              Ready-to-deploy Android POS terminals, Mantra biometric scanners, Nidhi CRM, dynamic
              UPI QR collection, and hosted SaaS infrastructure.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Previous product"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-[#101B35] shadow-sm transition-colors hover:border-[#00B8B0] hover:text-[#00B8B0] cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Next product"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-[#101B35] shadow-sm transition-colors hover:border-[#00B8B0] hover:text-[#00B8B0] cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </Reveal>

        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4"
        >
          {PRODUCTS.map((product) => (
            <article
              key={product.id}
              className="group flex w-[88%] shrink-0 snap-start flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-[0_6px_24px_rgba(16,27,53,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#00B8B0]/50 hover:shadow-[0_18px_40px_rgba(16,27,53,0.1)] sm:w-[48%] lg:w-[31.5%]"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#101B35]">
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101B35]/70 via-transparent to-transparent" />
                <span className="absolute top-3.5 left-3.5 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold text-[#101B35] backdrop-blur-sm">
                  {product.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-lg font-bold text-[#101B35] group-hover:text-[#00B8B0] transition-colors">
                  {product.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#687386]">
                  {product.description}
                </p>

                <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-4">
                  {product.specs.map((spec) => (
                    <li key={spec} className="flex items-center gap-2 text-xs text-[#172033]">
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#00B8B0]" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-5">
                  <button
                    type="button"
                    onClick={() => onOpenContact('sales', product.title)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-[#F4F7FA] px-4 py-2.5 text-xs font-semibold text-[#101B35] transition-all group-hover:border-[#00B8B0] group-hover:bg-[#00B8B0] group-hover:text-white cursor-pointer"
                  >
                    <span>Request Demo / Quote</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-center gap-2">
          {PRODUCTS.map((prod, idx) => (
            <button
              key={prod.id}
              type="button"
              onClick={() => scrollToIndex(idx)}
              aria-label={`View ${prod.title}`}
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
