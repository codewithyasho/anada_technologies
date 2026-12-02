import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Cpu,
  ShieldCheck,
  Zap,
  Headphones,
  CheckCircle2,
} from 'lucide-react';
import { HERO_SLIDES } from '../data/anadaData';

export default function HeroSection({ onOpenContact }) {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);

    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[activeSlide];

  const handleAction = (cta) => {
    if (cta.action) {
      onOpenContact(cta.action === 'partner' ? 'partner' : 'sales');
      return;
    }
    const target = document.querySelector(cta.target);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#101B35] text-white"
    >
      {/* Background photograph with dark navy overlay */}
      <div className="absolute inset-0">
        {HERO_SLIDES.map((item, idx) => (
          <img
            key={item.id}
            src={item.image}
            alt={item.imageAlt}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
              idx === activeSlide ? 'opacity-25 scale-100' : 'opacity-0 scale-105'
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-[#101B35] via-[#101B35]/92 to-[#172B4D]/82" />
        <div className="bg-tech-grid absolute inset-0 opacity-60" />
      </div>

      {/* Subtle ambient teal/cyan glows */}
      <div className="animate-ambient pointer-events-none absolute -top-28 -left-24 h-96 w-96 rounded-full bg-[#00B8B0]/20 blur-3xl" />
      <div className="animate-ambient pointer-events-none absolute -bottom-24 right-0 h-[420px] w-[420px] rounded-full bg-[#20C4D8]/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Content */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#20C4D8]/30 bg-white/5 px-3.5 py-1.5 backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-[#00B8B0]" />
              <span className="text-[11px] font-semibold tracking-[0.14em] text-[#20C4D8] uppercase">
                {slide.badge}
              </span>
            </div>

            <h1 className="mt-6 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[54px] lg:leading-[1.1]">
              {slide.headlineStart}
              <span className="text-gradient-teal">{slide.headlineHighlight}</span>
              {slide.headlineEnd}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {slide.description}
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => handleAction(slide.primaryCta)}
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#00B8B0] to-[#20C4D8] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#00B8B0]/25 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#00B8B0]/35 cursor-pointer"
              >
                <span>{slide.primaryCta.label}</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => handleAction(slide.secondaryCta)}
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:border-[#20C4D8]/60 hover:bg-white/10 cursor-pointer"
              >
                <span>{slide.secondaryCta.label}</span>
              </button>
            </div>

            {/* Carousel Indicators */}
            <div className="mt-10 flex items-center gap-4">
              <div className="flex items-center gap-2">
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`Show slide ${idx + 1}: ${s.headlineHighlight}`}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === activeSlide
                        ? 'w-8 bg-gradient-to-r from-[#00B8B0] to-[#20C4D8]'
                        : 'w-2.5 bg-white/25 hover:bg-white/50'
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                  }
                  aria-label="Previous hero slide"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 hover:border-[#00B8B0] hover:text-white transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
                  aria-label="Next hero slide"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 hover:border-[#00B8B0] hover:text-white transition-colors cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
              <span className="hidden sm:inline text-xs text-slate-400">
                0{activeSlide + 1} / 0{HERO_SLIDES.length} — {slide.spotlightLabel}
              </span>
            </div>
          </div>

          {/* Right Composition: Glass Visual + Floating Capability Cards */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Main Glass Frame */}
              <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#172B4D]/60 p-3 shadow-2xl backdrop-blur-md">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#101B35]">
                  <img
                    src={slide.image}
                    alt={slide.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101B35]/90 via-[#101B35]/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-xl border border-white/15 bg-[#101B35]/80 px-4 py-3 backdrop-blur-md">
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-[#20C4D8]">
                        {slide.spotlightLabel}
                      </div>
                      <div className="text-sm font-bold text-white">{slide.spotlightTitle}</div>
                    </div>
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#00B8B0]" />
                  </div>
                </div>

                {/* 4 Glassmorphic Enterprise Pillar Cards */}
                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  <div className="animate-float-slow rounded-xl border border-white/10 bg-white/5 p-3 backdrop-blur-md">
                    <div className="flex items-center gap-2 text-[#20C4D8]">
                      <ShieldCheck className="h-4 w-4 shrink-0" />
                      <span className="text-xs font-semibold text-white">Bank-Grade Security</span>
                    </div>
                    <p className="mt-1 text-[11px] text-slate-300">AES encryption & KYC compliance</p>
                  </div>

                  <div className="animate-float-delayed rounded-xl border border-white/10 bg-white/5 p-3 backdrop-blur-md">
                    <div className="flex items-center gap-2 text-[#00B8B0]">
                      <Zap className="h-4 w-4 shrink-0" />
                      <span className="text-xs font-semibold text-white">T+0 Settlement</span>
                    </div>
                    <p className="mt-1 text-[11px] text-slate-300">Same-day settlement windows</p>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-white/5 p-3 backdrop-blur-md">
                    <div className="flex items-center gap-2 text-[#20C4D8]">
                      <Cpu className="h-4 w-4 shrink-0" />
                      <span className="text-xs font-semibold text-white">Developer APIs</span>
                    </div>
                    <p className="mt-1 text-[11px] text-slate-300">Sandbox & real-time webhooks</p>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-white/5 p-3 backdrop-blur-md">
                    <div className="flex items-center gap-2 text-[#00B8B0]">
                      <Headphones className="h-4 w-4 shrink-0" />
                      <span className="text-xs font-semibold text-white">24×7 Support</span>
                    </div>
                    <p className="mt-1 text-[11px] text-slate-300">On-call ops & device telemetry</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
